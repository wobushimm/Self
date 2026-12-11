"""Bounded parsers for A's SH1 lines and the supplied LiveOV7670 UART format."""
from __future__ import annotations

import math
from dataclasses import dataclass


class LineParser:
    def __init__(self, limit=256):
        self.limit = limit
        self.buffer = bytearray()
        self.discard = False

    def feed(self, data: bytes) -> list[str]:
        lines = []
        for byte in data:
            if byte == 10:
                if not self.discard:
                    try:
                        lines.append(self.buffer.decode("ascii").rstrip("\r"))
                    except UnicodeDecodeError:
                        pass
                self.buffer.clear()
                self.discard = False
            elif len(self.buffer) >= self.limit:
                self.discard = True
            elif not self.discard:
                self.buffer.append(byte)
        return lines


@dataclass(frozen=True)
class Telemetry:
    sequence: int
    uptime_ms: int
    valid: bool
    temperature: float | None
    humidity: float | None
    pir: bool
    present: bool
    light_raw: int
    darkness: int
    fan: bool
    brightness: int
    locked: bool
    fan_mode: str
    light_mode: str
    demo_temperature: float | None = None
    demo_remaining_ms: int = 0


def parse_telemetry(line: str) -> Telemetry:
    parts = line.split()
    if len(parts) not in {16, 18} or parts[:2] != ["SH1", "STATE"]:
        raise ValueError("Invalid SH1 state layout")
    def integer(index, low, high):
        value = int(parts[index])
        if not low <= value <= high:
            raise ValueError("State field outside range")
        return value
    sequence, uptime = integer(2, 0, 0xFFFFFFFF), integer(3, 0, 0xFFFFFFFF)
    valid = bool(integer(4, 0, 1))
    temp, humidity = float(parts[5]), float(parts[6])
    if valid:
        if not math.isfinite(temp) or not 0 <= temp <= 50 or not math.isfinite(humidity) or not 0 <= humidity <= 100:
            raise ValueError("Invalid DHT sample")
    elif not (math.isnan(temp) and math.isnan(humidity)):
        raise ValueError("Invalid samples must use nan placeholders")
    if parts[14] not in {"A", "M"} or parts[15] not in {"A", "M"}:
        raise ValueError("Invalid automation mode")
    demo, remaining = None, 0
    if len(parts) == 18:
        demo_value = float(parts[16])
        remaining = integer(17, 0, 10000)
        if remaining:
            if not math.isfinite(demo_value) or not -20 <= demo_value <= 60 or parts[14] != "A":
                raise ValueError("Invalid temperature demo")
            demo = demo_value
        elif not math.isnan(demo_value):
            raise ValueError("Inactive demo must use nan")
    return Telemetry(sequence, uptime, valid, temp if valid else None, humidity if valid else None,
                     bool(integer(7, 0, 1)), bool(integer(8, 0, 1)), integer(9, 0, 1023),
                     integer(10, 0, 100), bool(integer(11, 0, 1)), integer(12, 0, 100),
                     bool(integer(13, 0, 1)), parts[14], parts[15], demo, remaining)


@dataclass(frozen=True)
class PixelFrame:
    width: int
    height: int
    pixels: bytes


class CameraParser:
    """Preserves frame context across in-band Vsync debug commands and short reads.

    The modified firmware emits SHCAM READY instead of initialization color bars.
    No frame is trusted until this handshake; reconnect/reset must create a parser.
    """
    def __init__(self, max_pixels=320 * 240):
        self.max_pixels = max_pixels
        self.buffer = bytearray()
        self.pixels = bytearray()
        self.shape = None
        self.expected = 0
        self.ready = False
        self.last_error = None
        self.dropped = 0

    def _drop(self, reason):
        self.shape = None
        self.pixels.clear()
        self.expected = 0
        self.last_error = reason
        self.dropped += 1

    def feed(self, data: bytes) -> list[PixelFrame]:
        # The serial reader feeds <=4096 bytes. Bound also when used with replay files.
        frames = []
        for offset in range(0, len(data), 4096):
            self.buffer.extend(data[offset:offset + 4096])
            frames.extend(self._consume())
        return frames

    def _consume(self):
        frames = []
        while self.buffer:
            if self.buffer[0] == 0:
                if len(self.buffer) < 2:
                    break
                size = self.buffer[1]
                if size == 0:
                    del self.buffer[0]
                    self._drop("Invalid command size")
                    continue
                if len(self.buffer) < size + 3:
                    break
                body = bytes(self.buffer[2:2 + size])
                checksum = self.buffer[2 + size]
                del self.buffer[:size + 3]
                calculated = 0
                for byte in body:
                    calculated ^= byte
                if checksum != calculated:
                    self._drop("Camera command checksum mismatch")
                    continue
                if body[0] == 0x13:
                    message = body[1:].decode("ascii", errors="replace")
                    if message == "SHCAM READY":
                        self._drop("Camera reset")
                        self.ready = True
                        self.last_error = None
                    elif message.startswith("SHCAM ERROR"):
                        self.ready = False
                        self._drop(message)
                    # Vsync/Frame messages are metadata, never pixel bytes.
                elif body[0] == 0x11 and size == 4:
                    if self.shape:
                        self._drop("Incomplete frame replaced")
                    width = body[1] | ((body[3] & 3) << 8)
                    height = body[2] | ((body[3] & 12) << 6)
                    if not self.ready or body[3] >> 4 != 1 or not width or not height or width * height > self.max_pixels:
                        self._drop("Unsupported camera format or missing handshake")
                    else:
                        self.shape = (width, height)
                        self.expected = width * height * 2
                        self.pixels.clear()
                else:
                    self._drop("Unknown camera command")
            else:
                end = self.buffer.find(0)
                end = len(self.buffer) if end < 0 else end
                chunk = self.buffer[:end]
                del self.buffer[:end]
                if self.shape:
                    if len(self.pixels) + len(chunk) > self.expected:
                        self._drop("Camera frame overflow")
                        continue
                    self.pixels.extend(chunk)
                    if len(self.pixels) == self.expected:
                        high, low = self.pixels[::2], self.pixels[1::2]
                        valid = all(bool(b & 0x20) != bool(b & 0x08) for b in high)
                        valid = valid and all(bool(b & 0x20) == bool(b & 0x08) for b in low)
                        if valid:
                            frames.append(PixelFrame(*self.shape, bytes(self.pixels)))
                            self.last_error = None
                            self.shape = None
                            self.pixels.clear()
                        else:
                            self._drop("Camera pixel parity mismatch")
        return frames
