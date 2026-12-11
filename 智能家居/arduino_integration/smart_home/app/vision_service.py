from __future__ import annotations

from pathlib import Path
from typing import Callable
from uuid import uuid4

from . import database, vision
from .errors import AppError
from .image_store import ImageStore


class VisionService:
    def __init__(self, db_path: Path, store: ImageStore, detector_provider: Callable) -> None:
        self.db_path, self.store, self.detector_provider = db_path, store, detector_provider

    def detect(self, image_id: int) -> dict:
        image = database.get_image(self.db_path, image_id)
        if image is None:
            raise AppError(404, "image not found")
        path = Path(image["file_path"])
        if not self.store.contains(path):
            raise AppError(400, "image path is outside upload directory")
        annotated_name = f"{path.stem}-detected-{uuid4().hex}.jpg"
        annotated = self.store.root / annotated_name
        try:
            detections = self.detector_provider().detect_objects(path, annotated_image_path=annotated)
            with database.transaction(self.db_path) as conn:
                for item in detections:
                    database.add_detection(conn, image_id, item["label"], item["confidence"], item["bbox"])
        except (vision.YoloModelNotFound, vision.YoloDependencyMissing, vision.YoloAnnotationFailed) as exc:
            self.store.discard({"file_path": annotated})
            raise AppError(503, str(exc)) from exc
        except vision.YoloImageNotFound as exc:
            raise AppError(404, str(exc)) from exc
        except BaseException:
            self.store.discard({"file_path": annotated})
            raise
        result = {"ok": True, "image_id": image_id, "detections": detections, "model": vision.DEFAULT_MODEL_HINT}
        if annotated.is_file():
            result["annotated_image_url"] = f"/uploads/{annotated_name}"
        return result
