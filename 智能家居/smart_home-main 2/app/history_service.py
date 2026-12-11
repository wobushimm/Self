from __future__ import annotations

from datetime import datetime, timezone
from pathlib import Path

from . import database, services
from .errors import AppError


class HistoryService:
    def __init__(self, db_path: Path) -> None:
        self.db_path = db_path

    def query(
        self,
        limit: int = 30,
        start_time: datetime | None = None,
        end_time: datetime | None = None,
        entity_id: str | None = None,
    ) -> dict:
        def as_utc(value: datetime | None) -> datetime | None:
            if value is None:
                return None
            return value.replace(tzinfo=timezone.utc) if value.tzinfo is None else value.astimezone(timezone.utc)

        start, end = as_utc(start_time), as_utc(end_time)
        if start is not None and end is not None and start > end:
            raise AppError(status_code=422, detail="start_time must not be after end_time")
        if entity_id is not None and entity_id not in services.HISTORY_ENTITY_IDS:
            raise AppError(status_code=422, detail="Unknown entity_id")
        temperature_entity = "sensor.indoor_temperature_raw" if entity_id == "sensor.indoor_temperature_raw" else "sensor.indoor_temperature"
        filters = {"start_time": start.isoformat() if start else None, "end_time": end.isoformat() if end else None}
        with database.db_session(self.db_path) as conn:
            conn.execute("BEGIN")
            history = database.list_history(db_path=conn, limit=limit, entity_id=entity_id, **filters)
            temperature_history = (
                database.list_history(db_path=conn, limit=200, entity_id=temperature_entity, **filters)[::-1]
                if entity_id in {None, temperature_entity} else []
            )
            summary = database.history_summary(db_path=conn, entity_id=entity_id, temperature_entity_id=temperature_entity, **filters)
            summary["temperature_entity_id"] = temperature_entity
            return {
                "history": history,
                "commands": database.list_commands(db_path=conn, limit=limit, entity_id=entity_id, **filters),
                "face_logs": (database.list_face_logs(db_path=conn, limit=limit, **filters)
                              if entity_id in {None, "lock.front_door", services.ACCESS_LOCK_ENTITY} else []),
                "summary": summary,
                "temperature_history": temperature_history,
                "filters": {**filters, "entity_id": entity_id},
            }
