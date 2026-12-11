from __future__ import annotations

import argparse
import asyncio
import math
import threading
import time
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Any

from fastapi import FastAPI, HTTPException, Response
from fastapi.responses import StreamingResponse


class CameraCaptureError(RuntimeError):
    """Raised when a camera frame cannot be captured or encoded."""


@dataclass(frozen=True)
class CapturedFrame:
    content: bytes
    stats: dict[str, Any]


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def parse_camera_source(source: str) -> int | str:
    value = source.strip()
    if value.lstrip("-").isdigit():
        return int(value)
    return value


def measure_frame(frame: Any) -> dict[str, Any]:
    shape = getattr(frame, "shape", None) or ()
    height = int(shape[0]) if len(shape) >= 1 else None
    width = int(shape[1]) if len(shape) >= 2 else None
    channels = int(shape[2]) if len(shape) >= 3 else 1

    def read_numeric(method_name: str) -> float | None:
        method = getattr(frame, method_name, None)
        if not callable(method):
            return None
        try:
            return round(float(method()), 2)
        except (TypeError, ValueError):
            return None

    mean_brightness = read_numeric("mean")
    min_brightness = read_numeric("min")
    max_brightness = read_numeric("max")
    return {
        "width": width,
        "height": height,
        "channels": channels,
        "mean_brightness": mean_brightness,
        "min_brightness": min_brightness,
        "max_brightness": max_brightness,
        "black_frame": bool(max_brightness is not None and max_brightness < 25),
    }


def capture_frame_jpeg(
    camera_source: int | str,
    cv2_module: Any | None = None,
    jpeg_quality: int = 90,
) -> bytes:
    if cv2_module is None:
        try:
            import cv2 as cv2_module
        except ImportError as exc:
            raise CameraCaptureError(
                "OpenCV is required for camera capture. Run: pip install opencv-python"
            ) from exc

    capture = cv2_module.VideoCapture(camera_source)
    try:
        if not capture.isOpened():
            raise CameraCaptureError(f"Cannot open camera source: {camera_source!r}")

        ok, frame = capture.read()
        if not ok or frame is None:
            raise CameraCaptureError("Cannot read frame from camera.")

        quality = max(1, min(100, int(jpeg_quality)))
        encoded, image = cv2_module.imencode(
            ".jpg",
            frame,
            [cv2_module.IMWRITE_JPEG_QUALITY, quality],
        )
        if not encoded or image is None:
            raise CameraCaptureError("Cannot encode camera frame as JPEG.")
        return image.tobytes()
    finally:
        release = getattr(capture, "release", None)
        if callable(release):
            release()


class CameraCaptureSession:
    def __init__(
        self,
        camera_source: int | str,
        cv2_module: Any | None = None,
        jpeg_quality: int = 90,
        warmup_reads: int = 8,
    ) -> None:
        self.camera_source = camera_source
        self.cv2_module = cv2_module
        self.jpeg_quality = jpeg_quality
        self.warmup_reads = max(0, int(warmup_reads))
        self.capture: Any | None = None

    def __enter__(self) -> "CameraCaptureSession":
        if self.cv2_module is None:
            try:
                import cv2 as cv2_module
            except ImportError as exc:
                raise CameraCaptureError(
                    "OpenCV is required for camera capture. Run: pip install opencv-python"
                ) from exc
            self.cv2_module = cv2_module

        self.capture = self.cv2_module.VideoCapture(self.camera_source)
        if not self.capture.isOpened():
            self.close()
            raise CameraCaptureError(f"Cannot open camera source: {self.camera_source!r}")

        for _ in range(self.warmup_reads):
            ok, _ = self.capture.read()
            if not ok:
                self.close()
                raise CameraCaptureError("Cannot read warmup frame from camera.")
        return self

    def __exit__(self, exc_type: Any, exc: Any, traceback: Any) -> None:
        self.close()

    def close(self) -> None:
        if self.capture is None:
            return
        release = getattr(self.capture, "release", None)
        if callable(release):
            release()
        self.capture = None

    def read_frame(self) -> CapturedFrame:
        if self.capture is None or self.cv2_module is None:
            raise CameraCaptureError("Camera capture session is not open.")

        ok, frame = self.capture.read()
        if not ok or frame is None:
            raise CameraCaptureError("Cannot read frame from camera.")

        stats = measure_frame(frame)
        quality = max(1, min(100, int(self.jpeg_quality)))
        encoded, image = self.cv2_module.imencode(
            ".jpg",
            frame,
            [self.cv2_module.IMWRITE_JPEG_QUALITY, quality],
        )
        if not encoded or image is None:
            raise CameraCaptureError("Cannot encode camera frame as JPEG.")
        return CapturedFrame(content=image.tobytes(), stats=stats)

    def read_jpeg(self) -> bytes:
        return self.read_frame().content


class CameraState:
    def __init__(
        self,
        stale_after_seconds: float = 5.0,
        time_fn: Any | None = None,
    ) -> None:
        self._lock = threading.Lock()
        self._frame: bytes | None = None
        self._sequence = 0
        self._frame_stats: dict[str, Any] | None = None
        self._last_frame_at: str | None = None
        self._last_frame_monotonic: float | None = None
        self._message = "Waiting for camera frame"
        self._connected = False
        self._stale_after_seconds = max(0.1, float(stale_after_seconds))
        self._time_fn = time_fn or time.monotonic

    def update_frame(self, frame: bytes, frame_stats: dict[str, Any] | None = None) -> None:
        with self._lock:
            self._frame = frame
            self._sequence += 1
            self._frame_stats = frame_stats
            self._last_frame_at = utc_now_iso()
            self._last_frame_monotonic = self._time_fn()
            self._message = "Camera connected"
            self._connected = True

    def update_error(self, message: str) -> None:
        with self._lock:
            self._frame = None
            self._frame_stats = None
            self._last_frame_monotonic = None
            self._message = message
            self._connected = False

    def _stale_locked(self) -> bool:
        if not self._connected or self._last_frame_monotonic is None:
            return False
        return self._time_fn() - self._last_frame_monotonic > self._stale_after_seconds

    def status(self) -> dict[str, Any]:
        with self._lock:
            stale = self._stale_locked()
            connected = self._connected and not stale
            message = "Camera frame is stale" if stale else self._message
            return {
                "ok": connected,
                "connected": connected,
                "message": message,
                "last_frame_at": self._last_frame_at,
                "frame_stats": self._frame_stats,
            }

    def frame(self) -> bytes | None:
        with self._lock:
            if self._stale_locked():
                return None
            return self._frame

    def frame_snapshot(self) -> tuple[int, bytes | None]:
        with self._lock:
            return self._sequence, None if self._stale_locked() else self._frame


async def camera_mjpeg_frames(state: CameraState):
    last_sequence = -1
    while True:
        sequence, frame = state.frame_snapshot()
        if frame is None:
            break
        if sequence != last_sequence:
            yield (b"--frame\r\nContent-Type: image/jpeg\r\nContent-Length: "
                   + str(len(frame)).encode("ascii") + b"\r\n\r\n" + frame + b"\r\n")
            last_sequence = sequence
        await asyncio.sleep(0.02)
    yield b"--frame--\r\n"


def create_app(state: CameraState | None = None) -> FastAPI:
    active_state = state or CameraState()
    app = FastAPI(title="Orange Pi Camera Edge Service", version="0.1.0")

    @app.get("/api/camera/status")
    def camera_status() -> dict[str, Any]:
        return active_state.status()

    @app.get("/api/camera/frame")
    def camera_frame() -> Response:
        frame = active_state.frame()
        if frame is None:
            raise HTTPException(status_code=503, detail=active_state.status()["message"])
        return Response(content=frame, media_type="image/jpeg")

    @app.get("/api/camera/stream")
    def camera_stream() -> StreamingResponse:
        if active_state.frame() is None:
            raise HTTPException(status_code=503, detail=active_state.status()["message"])
        return StreamingResponse(
            camera_mjpeg_frames(active_state),
            media_type="multipart/x-mixed-replace; boundary=frame",
            headers={"Cache-Control": "no-store", "X-Accel-Buffering": "no"},
        )

    return app


def capture_loop(
    state: CameraState,
    camera_source: int | str,
    interval: float,
    jpeg_quality: int,
    warmup_reads: int = 8,
) -> None:
    while True:
        try:
            with CameraCaptureSession(
                camera_source,
                jpeg_quality=jpeg_quality,
                warmup_reads=warmup_reads,
            ) as session:
                while True:
                    started = time.monotonic()
                    frame = session.read_frame()
                    state.update_frame(frame.content, frame.stats)
                    time.sleep(max(0.001, float(interval) - (time.monotonic() - started)))
        except CameraCaptureError as exc:
            state.update_error(str(exc))
        time.sleep(max(0.5, float(interval)))


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Serve USB camera frames from Orange Pi AIpro.")
    parser.add_argument("--host", default="0.0.0.0")
    parser.add_argument("--port", type=int, default=9100)
    parser.add_argument("--camera-source", default="0")
    parser.add_argument("--interval", type=float, default=0.1)
    parser.add_argument("--jpeg-quality", type=int, default=80)
    parser.add_argument("--warmup-reads", type=int, default=8)
    args = parser.parse_args(argv)
    if not math.isfinite(args.interval) or args.interval <= 0:
        parser.error("--interval must be a positive finite number")

    state = CameraState()
    source = parse_camera_source(args.camera_source)
    worker = threading.Thread(
        target=capture_loop,
        args=(state, source, args.interval, args.jpeg_quality, args.warmup_reads),
        daemon=True,
    )
    worker.start()

    import uvicorn

    uvicorn.run(create_app(state), host=args.host, port=args.port)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
