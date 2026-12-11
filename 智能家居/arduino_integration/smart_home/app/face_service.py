from __future__ import annotations

from pathlib import Path
from typing import BinaryIO, Callable

from . import database, face, services
from .device_service import persist_state_and_history
from .errors import AppError
from .image_store import ImageStore


class FaceService:
    def __init__(self, db_path: Path, store: ImageStore, engine_provider: Callable, threshold: float) -> None:
        self.db_path, self.store = db_path, store
        self.engine_provider, self.threshold = engine_provider, threshold

    def extract_embedding(self, image_path: str | Path) -> dict:
        try:
            return self.engine_provider().extract_embedding(image_path)
        except (face.FaceModelNotFound, face.FaceDependencyMissing) as exc:
            raise AppError(503, str(exc)) from exc
        except face.FaceImageNotFound as exc:
            raise AppError(400, str(exc)) from exc
        except face.FaceDetectionFailed as exc:
            raise AppError(422, str(exc)) from exc

    def register(self, person_name: str, role: str, stream: BinaryIO, filename: str | None) -> dict:
        name, role = person_name.strip(), role.strip() or "Resident"
        if not name:
            raise AppError(400, "person_name is required")
        stored = self.store.stage_upload(stream, filename)
        try:
            extracted = self.extract_embedding(stored["file_path"])
            with database.transaction(self.db_path) as conn:
                recorded = self.store.record(stored, conn)
                person_id = database.add_face_person(conn, name, role, image_id=recorded["image_id"])
                embedding_id = database.add_face_embedding(conn, person_id, extracted["embedding"], extracted["model"], extracted.get("face_bbox"))
                person = database.get_face_person(conn, person_id)
        except BaseException:
            self.store.discard(stored)
            raise
        return {
            "ok": True, "person": person, "image_id": recorded["image_id"], "file_url": stored["file_url"],
            "embedding": {"id": embedding_id, "model": extracted["model"], "face_bbox": extracted.get("face_bbox")},
        }

    def recognize(self, stored: dict) -> dict:
        extracted = self.extract_embedding(stored["file_path"])
        with database.transaction(self.db_path) as conn:
            image = database.get_image(conn, stored["image_id"])
            if image is None:
                raise AppError(404, "image not found")
            states = database.get_states(conn)
            candidates = database.list_active_face_embeddings(conn)
            match = face.find_best_match(extracted["embedding"], candidates, threshold=self.threshold)
            result = services.apply_face_access(states, match)
            if result.get("lock_changed"):
                persist_state_and_history(result["lock_state"], "face_access", conn)
                database.add_command(conn, "lock.front_door", "unlock", {"actor": result["person_name"], "reason": "face_authorized"}, "face_access")
            if not result["authorized"] and states["binary_sensor.front_door"]["value"] == "closed" and states["lock.front_door"]["value"] == "unlocked":
                lock_state = services.lock_door(states, actor="stranger")
                persist_state_and_history(lock_state, "auto_rule", conn)
                database.add_command(conn, "lock.front_door", "lock", {"actor": "stranger", "reason": "stranger_detected"}, "auto_rule")
                result["auto_locked"] = True
            database.add_face_log(conn, f"image:{stored['image_id']}", result["person_name"], result["authorized"],
                                  result["decision"], result["message"], similarity=result.get("similarity"),
                                  threshold=result.get("threshold"), matched_person_id=result.get("matched_person_id"))
        return {"ok": True, "image_id": stored["image_id"], "file_url": stored["file_url"],
                "result": result, "captured_at": image["created_at"]}

    def list_people(self) -> dict:
        return {"faces": database.list_face_people(self.db_path)}

    def delete(self, person_id: int) -> dict:
        deleted = database.delete_face_person(self.db_path, person_id)
        if deleted is None:
            raise AppError(404, "face person not found")
        image = deleted["image"]
        image_result = {"id": None, "filename": None, "file_deleted": False}
        if image is not None:
            image_result = {"id": image["id"], "filename": image["filename"], "file_deleted": self.store.discard(image)}
        return {"ok": True, "deleted_person": deleted["person"], "deleted_image": image_result}
