"""Receive fixed command events from the USB voice module and enqueue device actions."""
from __future__ import annotations

import logging

from .device_service import DeviceService
from .schemas import FanCommand, LightCommand
from .serial_protocol import LineParser
from .serial_transport import SerialTransport, open_serial

logger = logging.getLogger(__name__)

VOICE_BAUDRATE = 115200
FAN_COMMANDS = {"FAN_ON": "on", "FAN_OFF": "off"}
LIGHT_COMMANDS = {"LIGHT_ON": "on", "LIGHT_OFF": "off"}


class SerialVoiceModule:
    def __init__(self, port: str, devices: DeviceService, *, serial_factory=open_serial) -> None:
        self.devices = devices
        self._connected()
        self.transport = SerialTransport(port, VOICE_BAUDRATE, receive=self._receive,
                                         connected=self._connected, factory=serial_factory)

    def _connected(self) -> None:
        self.parser = LineParser(limit=32)

    def start(self) -> None:
        self.transport.start()

    def close(self) -> None:
        self.transport.close()

    def status(self) -> dict:
        return {"port": self.transport.port, "baudrate": VOICE_BAUDRATE,
                "connected": self.transport.serial is not None, "error": self.transport.error}

    def _receive(self, data: bytes) -> None:
        for line in self.parser.feed(data):
            if self.transport.stop_event.is_set():
                break
            try:
                if line in FAN_COMMANDS:
                    self.devices.set_fan(FanCommand(power=FAN_COMMANDS[line]), source="voice")
                elif line in LIGHT_COMMANDS:
                    self.devices.set_light(LightCommand(power=LIGHT_COMMANDS[line]), source="voice")
            except Exception:
                logger.exception("Could not queue voice module command %s", line)
