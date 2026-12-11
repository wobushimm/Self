from __future__ import annotations

import logging
import threading
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Callable

from .camera import jpeg_dimensions

logger = logging.getLogger(__name__)


@dataclass(frozen=True)
class DetectedCameraFrame:
    content: bytes
    media_type: str
    detections: list[dict[str, Any]]
    updated_at: float
    image_width: int | None = None
    image_height: int | None = None
    captured_at: float | None = None


class CameraFrameInvalid(RuntimeError):
    """Raised when a camera client returns an object without JPEG frame bytes."""


class CameraDetectionWorker:
    def __init__(
        self,
        work_dir: Path,
        *,
        fetch_frame: Callable[[], Any],
        detect_objects: Callable[..., list[dict[str, Any]]],
        detect_frame: Callable[[bytes], tuple[list[dict[str, Any]], bytes]] | None = None,
        interval_seconds: float = 1.0,
        time_fn: Callable[[], float] = time.time,
    ) -> None:
        self.work_dir = work_dir
        self.fetch_frame = fetch_frame
        self.detect_objects = detect_objects
        self.detect_frame = detect_frame
        self.interval_seconds = max(0.1, interval_seconds)
        self.time_fn = time_fn
        self.raw_frame_path = self.work_dir / "latest-camera-frame.jpg"
        self.annotated_frame_path = self.work_dir / "latest-camera-detected.jpg"
        self._lock = threading.Lock()
        self._stop_event = threading.Event()
        self._thread: threading.Thread | None = None
        self._latest_frame: DetectedCameraFrame | None = None
        self._last_error: str | None = None
        self._last_source_id = None

    def ensure_running(self) -> None:
        with self._lock:
            if self._thread is not None and self._thread.is_alive():
                return
            self._stop_event.clear()
            self._thread = threading.Thread(
                target=self._run_loop,
                name="smart-home-camera-detection",
                daemon=True,
            )
            self._thread.start()

    def stop(self, timeout: float = 10.0) -> bool:
        self._stop_event.set()
        thread = self._thread
        if thread is not None and thread.is_alive():
            thread.join(timeout=timeout)
        stopped = thread is None or not thread.is_alive()
        if stopped:
            with self._lock:
                self._latest_frame = None
                self._last_source_id = None
            try:
                self.raw_frame_path.unlink(missing_ok=True)
                self.annotated_frame_path.unlink(missing_ok=True)
                if self.work_dir.is_dir():
                    self.work_dir.rmdir()
            except OSError:
                logger.warning("Could not remove camera worker cache %s", self.work_dir, exc_info=True)
        return stopped

    def latest_frame(self) -> DetectedCameraFrame | None:
        with self._lock:
            return self._latest_frame

    def last_error(self) -> str | None:
        with self._lock:
            return self._last_error

    def run_once(self) -> DetectedCameraFrame:
        frame = self.fetch_frame()
        source_id = getattr(frame, "frame_id", None)
        if source_id is not None and source_id == self._last_source_id and self._latest_frame is not None:
            with self._lock:
                self._last_error = None
                return self._latest_frame
        captured_at = getattr(frame, "captured_at", None) or self.time_fn()
        if not isinstance(getattr(frame, "content", None), bytes):
            raise CameraFrameInvalid("Camera frame must expose bytes content.")
        if self.detect_frame is not None:
            detections, output = self.detect_frame(frame.content)
            if not isinstance(output, bytes):
                raise CameraFrameInvalid("Detector must return JPEG bytes")
        else:
            # Compatibility for path-only injected detectors; the production detector uses memory.
            self.work_dir.mkdir(parents=True, exist_ok=True)
            self.raw_frame_path.write_bytes(frame.content)
            if self.annotated_frame_path.exists():
                self.annotated_frame_path.unlink()
            detections = self.detect_objects(self.raw_frame_path, annotated_image_path=self.annotated_frame_path)
            output_path = self.annotated_frame_path if self.annotated_frame_path.is_file() else self.raw_frame_path
            output = output_path.read_bytes()
        image_width, image_height = jpeg_dimensions(frame.content)
        detected = DetectedCameraFrame(
            content=output,
            media_type=getattr(frame, "media_type", "image/jpeg"),
            detections=detections,
            updated_at=self.time_fn(),
            image_width=image_width,
            image_height=image_height,
            captured_at=captured_at,
        )
        with self._lock:
            self._latest_frame = detected
            self._last_error = None
            self._last_source_id = source_id
        return detected

    def _run_loop(self) -> None:
        while not self._stop_event.is_set():
            started_at = self.time_fn()
            try:
                self.run_once()
            except Exception as exc:
                with self._lock:
                    self._last_error = str(exc)
            elapsed = max(0.0, self.time_fn() - started_at)
            self._stop_event.wait(max(0.0, self.interval_seconds - elapsed))
