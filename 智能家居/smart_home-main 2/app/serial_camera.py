"""B-board UART camera, shared by MJPEG viewers, snapshots and inference."""
from __future__ import annotations

import io
import threading
import time
from dataclasses import dataclass

import anyio
from fastapi import HTTPException
from starlette.responses import StreamingResponse

from .serial_protocol import CameraParser
from .serial_transport import SerialTransport


@dataclass(frozen=True)
class SerialCameraFrame:
    content: bytes
    frame_id: int
    captured_at: float  # PC receipt timestamp; Uno does not expose a UTC camera clock.
    media_type: str = "image/jpeg"


def encode_jpeg(frame):
    import numpy as np
    from PIL import Image
    pixels = np.frombuffer(frame.pixels, dtype=">u2").reshape(frame.height, frame.width)
    rgb = np.stack((((pixels >> 11) & 31) * 255 // 31, ((pixels >> 5) & 63) * 255 // 63,
                    (pixels & 31) * 255 // 31), axis=-1).astype("uint8")
    output = io.BytesIO()
    Image.fromarray(rgb).save(output, format="JPEG", quality=85)
    return output.getvalue()


class SerialCameraClient:
    def __init__(self, port, baudrate=2000000, *, max_age=15.0, serial_factory=None):
        self.max_age = max_age
        self.lock = threading.Lock()
        self.parser = CameraParser()
        self.latest = None
        self.frame_id = 0
        self.closed = False
        options = {"factory": serial_factory} if serial_factory else {}
        self.transport = SerialTransport(port, baudrate, receive=self._receive,
                                         connected=self._reset, disconnected=self._reset, **options)

    def start(self):
        self.closed = False
        self.transport.start()

    def _reset(self):
        with self.lock:
            self.parser = CameraParser()
            self.latest = None

    def _receive(self, data):
        for pixels in self.parser.feed(data):
            jpeg = encode_jpeg(pixels)
            with self.lock:
                self.frame_id += 1
                self.latest = SerialCameraFrame(jpeg, self.frame_id, time.time())
        if not self.parser.ready:
            with self.lock:
                self.latest = None

    def fetch_camera_frame(self):
        with self.lock:
            frame = self.latest
        if frame is None or time.time() - frame.captured_at > self.max_age:
            raise RuntimeError("No fresh Arduino B camera frame")
        return frame

    def get_camera_status(self):
        try:
            frame = self.fetch_camera_frame()
            connected, timestamp = True, frame.captured_at
        except RuntimeError:
            connected, timestamp = False, None
        return {"ok": connected, "connected": connected, "last_frame_at": timestamp,
                "message": "Arduino B camera" if connected else "Waiting for Arduino B / fresh frame",
                "source": "arduino", "port": self.transport.port, "baudrate": self.transport.baudrate,
                "timestamp_kind": "pc_received", "error": self.transport.error or self.parser.last_error}

    async def camera_stream_response(self):
        try:
            self.fetch_camera_frame()
        except RuntimeError as exc:
            raise HTTPException(503, str(exc)) from exc
        async def chunks():
            previous = None
            while not self.closed:
                try:
                    frame = self.fetch_camera_frame()
                except RuntimeError:
                    return
                if frame.frame_id != previous:
                    previous = frame.frame_id
                    yield (b"--frame\r\nContent-Type: image/jpeg\r\nContent-Length: " + str(len(frame.content)).encode()
                           + b"\r\n\r\n" + frame.content + b"\r\n")
                await anyio.sleep(0.05)
        return StreamingResponse(chunks(), media_type="multipart/x-mixed-replace; boundary=frame",
                                 headers={"Cache-Control": "no-store", "X-Accel-Buffering": "no"})

    def close(self):
        self.closed = True
        self.transport.close()
        self._reset()
