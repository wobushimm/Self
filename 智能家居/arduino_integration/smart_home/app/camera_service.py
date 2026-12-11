from __future__ import annotations

import time
from pathlib import Path
from typing import BinaryIO, Callable

from . import database
from .errors import AppError


class CameraService:
    def __init__(self, settings, store, faces, vision, camera_provider: Callable, worker_provider: Callable) -> None:
        self.settings, self.store, self.faces, self.vision = settings, store, faces, vision
        self.camera_provider, self.worker_provider = camera_provider, worker_provider

    def frame(self):
        try:
            frame = self.camera_provider().fetch_camera_frame()
            if not frame.content:
                raise ValueError("Camera returned an empty frame")
            return frame
        except Exception as exc:
            raise AppError(503, str(exc)) from exc

    def status(self) -> dict:
        return self.camera_provider().get_camera_status()

    def detected_frame(self):
        worker = self.worker_provider()
        worker.ensure_running()
        detected = worker.latest_frame()
        if detected is not None and not worker.last_error():
            return detected
        return self.frame()

    def detections(self) -> dict:
        worker = self.worker_provider()
        worker.ensure_running()
        detected = worker.latest_frame()
        error = worker.last_error()
        ready = detected is not None and not error
        captured_at = getattr(detected, "captured_at", None) if detected else None
        max_age = max(5.0, self.settings.detection_interval * 3)
        if self.settings.camera_backend == "arduino":
            max_age = max(max_age, self.settings.serial_camera_max_age)
        if captured_at is not None and time.time() - captured_at > max_age:
            ready, error = False, "Detection result expired"
        return {
            "ok": True, "ready": ready, "detections": detected.detections if ready else [],
            "updated_at": detected.updated_at if ready else None, "captured_at": captured_at if ready else None,
            "image_width": getattr(detected, "image_width", None) if ready else None,
            "image_height": getattr(detected, "image_height", None) if ready else None,
            "error": error, "max_age_seconds": max_age,
        }

    @staticmethod
    def validate_mode(mode: str) -> str:
        value = mode.strip().lower()
        if value not in {"object", "face"}:
            raise AppError(400, "mode must be object or face")
        return value

    def analyze_stored(self, mode: str, stored: dict) -> dict:
        result = {"ok": True, "mode": mode, "image_id": stored["image_id"], "file_url": stored["file_url"]}
        if mode == "object":
            result["object_detection"] = self.vision.detect(stored["image_id"])
        else:
            result["face_access"] = self.faces.recognize(stored)
        return result

    def analyze(self, mode: str) -> dict:
        selected = self.validate_mode(mode)
        frame = self.frame()
        stored = self.store.save_generated("camera-frame.jpg", frame.content)
        return self.analyze_stored(selected, stored)

    def upload_analyze(self, mode: str, stream: BinaryIO, filename: str | None) -> dict:
        selected = self.validate_mode(mode)
        return self.analyze_stored(selected, self.store.save_upload(stream, filename))

    def snapshot(self) -> dict:
        frame = self.frame()
        stored = self.store.save_generated("camera-snapshot.jpg", frame.content)
        image = database.get_image(self.settings.db_path, stored["image_id"])
        return {
            "ok": True, "image_id": stored["image_id"], "filename": Path(stored["file_path"]).name,
            "file_url": stored["file_url"], "saved_at": image["created_at"], "storage": "PC backend uploads/",
        }
