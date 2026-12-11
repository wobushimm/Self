from __future__ import annotations

import json
import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Any

from . import services


PROJECT_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DB_PATH = Path(os.getenv("SMART_HOME_DB_PATH", PROJECT_ROOT / "smart_home.db"))


def utc_now_iso() -> str:
    return services.utc_now_iso()


def resolve_db_path(db_path: str | Path | None = None) -> Path:
    return Path(DEFAULT_DB_PATH if db_path is None else db_path)


def connect(db_path: str | Path | None = None) -> sqlite3.Connection:
    path = resolve_db_path(db_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(path)
    conn.row_factory = sqlite3.Row
    return conn


@contextmanager
def db_session(db_path: str | Path | None = None):
    conn = connect(db_path)
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def encode(value: Any) -> str:
    return json.dumps(value, ensure_ascii=False)


def decode(value: str | None) -> Any:
    if value is None:
        return None
    return json.loads(value)


def init_db(db_path: str | Path | None = None) -> None:
    with db_session(db_path) as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS device_states (
                entity_id TEXT PRIMARY KEY,
                domain TEXT NOT NULL,
                name TEXT NOT NULL,
                value_json TEXT NOT NULL,
                unit TEXT,
                attributes_json TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS state_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                entity_id TEXT NOT NULL,
                value_json TEXT NOT NULL,
                attributes_json TEXT NOT NULL,
                source TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS control_commands (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                entity_id TEXT NOT NULL,
                command TEXT NOT NULL,
                payload_json TEXT NOT NULL,
                source TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS images (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                filename TEXT NOT NULL,
                file_path TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS detection_results (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                image_id INTEGER NOT NULL,
                label TEXT NOT NULL,
                confidence REAL NOT NULL,
                bbox_json TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (image_id) REFERENCES images(id)
            );

            CREATE TABLE IF NOT EXISTS face_people (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                person_name TEXT NOT NULL,
                role TEXT,
                image_id INTEGER,
                active INTEGER NOT NULL DEFAULT 1,
                created_at TEXT NOT NULL,
                FOREIGN KEY (image_id) REFERENCES images(id)
            );

            CREATE TABLE IF NOT EXISTS face_embeddings (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                person_id INTEGER NOT NULL,
                embedding_json TEXT NOT NULL,
                face_bbox_json TEXT,
                model TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (person_id) REFERENCES face_people(id)
            );

            CREATE TABLE IF NOT EXISTS face_access_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name_hint TEXT NOT NULL,
                person_name TEXT NOT NULL,
                authorized INTEGER NOT NULL,
                decision TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            """
        )
        ensure_column(conn, "face_access_logs", "similarity", "similarity REAL")
        ensure_column(conn, "face_access_logs", "threshold", "threshold REAL")
        ensure_column(conn, "face_access_logs", "matched_person_id", "matched_person_id INTEGER")


def ensure_column(conn: sqlite3.Connection, table: str, column: str, definition: str) -> None:
    # Migration identifiers are internal constants from init_db, not request-controlled input.
    existing_columns = {row["name"] for row in conn.execute(f"PRAGMA table_info({table})")}
    if column not in existing_columns:
        conn.execute(f"ALTER TABLE {table} ADD COLUMN {definition}")


def seed_default_states(db_path: str | Path | None = None) -> None:
    existing = get_states(db_path)
    if existing:
        return
    for state in services.default_states().values():
        upsert_state(db_path, state)


def row_to_state(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "entity_id": row["entity_id"],
        "domain": row["domain"],
        "name": row["name"],
        "value": decode(row["value_json"]),
        "unit": row["unit"],
        "attributes": decode(row["attributes_json"]),
        "updated_at": row["updated_at"],
    }


def get_states(db_path: str | Path | None = None) -> dict[str, dict[str, Any]]:
    with db_session(db_path) as conn:
        rows = conn.execute("SELECT * FROM device_states ORDER BY entity_id").fetchall()
    return {row["entity_id"]: row_to_state(row) for row in rows}


def get_state(entity_id: str, db_path: str | Path | None = None) -> dict[str, Any] | None:
    with db_session(db_path) as conn:
        row = conn.execute(
            "SELECT * FROM device_states WHERE entity_id = ?",
            (entity_id,),
        ).fetchone()
    return row_to_state(row) if row else None


def upsert_state(db_path: str | Path | None, state: dict[str, Any]) -> None:
    with db_session(db_path) as conn:
        conn.execute(
            """
            INSERT INTO device_states (
                entity_id, domain, name, value_json, unit, attributes_json, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(entity_id) DO UPDATE SET
                domain = excluded.domain,
                name = excluded.name,
                value_json = excluded.value_json,
                unit = excluded.unit,
                attributes_json = excluded.attributes_json,
                updated_at = excluded.updated_at
            """,
            (
                state["entity_id"],
                state["domain"],
                state["name"],
                encode(state["value"]),
                state.get("unit"),
                encode(state.get("attributes", {})),
                state["updated_at"],
            ),
        )


def add_history(
    db_path: str | Path | None,
    entity_id: str,
    value: Any,
    attributes: dict[str, Any] | None,
    source: str,
) -> int:
    with db_session(db_path) as conn:
        cursor = conn.execute(
            """
            INSERT INTO state_history (
                entity_id, value_json, attributes_json, source, created_at
            ) VALUES (?, ?, ?, ?, ?)
            """,
            (entity_id, encode(value), encode(attributes or {}), source, utc_now_iso()),
        )
        return int(cursor.lastrowid)


def list_history(db_path: str | Path | None = None, limit: int = 50) -> list[dict[str, Any]]:
    with db_session(db_path) as conn:
        rows = conn.execute(
            """
            SELECT * FROM state_history
            ORDER BY id DESC
            LIMIT ?
            """,
            (int(limit),),
        ).fetchall()
    return [
        {
            "id": row["id"],
            "entity_id": row["entity_id"],
            "value": decode(row["value_json"]),
            "attributes": decode(row["attributes_json"]),
            "source": row["source"],
            "created_at": row["created_at"],
        }
        for row in rows
    ]


def add_command(
    db_path: str | Path | None,
    entity_id: str,
    command: str,
    payload: dict[str, Any],
    source: str,
) -> int:
    with db_session(db_path) as conn:
        cursor = conn.execute(
            """
            INSERT INTO control_commands (
                entity_id, command, payload_json, source, created_at
            ) VALUES (?, ?, ?, ?, ?)
            """,
            (entity_id, command, encode(payload), source, utc_now_iso()),
        )
        return int(cursor.lastrowid)


def list_commands(db_path: str | Path | None = None, limit: int = 20) -> list[dict[str, Any]]:
    with db_session(db_path) as conn:
        rows = conn.execute(
            "SELECT * FROM control_commands ORDER BY id DESC LIMIT ?",
            (int(limit),),
        ).fetchall()
    return [
        {
            "id": row["id"],
            "entity_id": row["entity_id"],
            "command": row["command"],
            "payload": decode(row["payload_json"]),
            "source": row["source"],
            "created_at": row["created_at"],
        }
        for row in rows
    ]


def add_image(db_path: str | Path | None, filename: str, file_path: str) -> int:
    with db_session(db_path) as conn:
        cursor = conn.execute(
            "INSERT INTO images (filename, file_path, created_at) VALUES (?, ?, ?)",
            (filename, file_path, utc_now_iso()),
        )
        return int(cursor.lastrowid)


def get_image(db_path: str | Path | None, image_id: int) -> dict[str, Any] | None:
    with db_session(db_path) as conn:
        row = conn.execute(
            "SELECT * FROM images WHERE id = ?",
            (int(image_id),),
        ).fetchone()
    if row is None:
        return None
    return {
        "id": row["id"],
        "filename": row["filename"],
        "file_path": row["file_path"],
        "created_at": row["created_at"],
    }


def add_detection(
    db_path: str | Path | None,
    image_id: int,
    label: str,
    confidence: float,
    bbox: list[int | float],
) -> int:
    with db_session(db_path) as conn:
        cursor = conn.execute(
            """
            INSERT INTO detection_results (
                image_id, label, confidence, bbox_json, created_at
            ) VALUES (?, ?, ?, ?, ?)
            """,
            (image_id, label, float(confidence), encode(bbox), utc_now_iso()),
        )
        return int(cursor.lastrowid)


def list_detections(db_path: str | Path | None, image_id: int) -> list[dict[str, Any]]:
    with db_session(db_path) as conn:
        rows = conn.execute(
            "SELECT * FROM detection_results WHERE image_id = ? ORDER BY id",
            (int(image_id),),
        ).fetchall()
    return [
        {
            "id": row["id"],
            "image_id": row["image_id"],
            "label": row["label"],
            "confidence": row["confidence"],
            "bbox": decode(row["bbox_json"]),
            "created_at": row["created_at"],
        }
        for row in rows
    ]


def add_face_person(
    db_path: str | Path | None,
    person_name: str,
    role: str | None,
    image_id: int | None = None,
) -> int:
    with db_session(db_path) as conn:
        cursor = conn.execute(
            """
            INSERT INTO face_people (person_name, role, image_id, active, created_at)
            VALUES (?, ?, ?, 1, ?)
            """,
            (person_name, role, image_id, utc_now_iso()),
        )
        return int(cursor.lastrowid)


def get_face_person(db_path: str | Path | None, person_id: int) -> dict[str, Any] | None:
    with db_session(db_path) as conn:
        row = conn.execute(
            "SELECT * FROM face_people WHERE id = ?",
            (int(person_id),),
        ).fetchone()
    if row is None:
        return None
    return {
        "id": row["id"],
        "person_name": row["person_name"],
        "role": row["role"],
        "image_id": row["image_id"],
        "active": bool(row["active"]),
        "created_at": row["created_at"],
    }


def list_face_people(db_path: str | Path | None = None) -> list[dict[str, Any]]:
    with db_session(db_path) as conn:
        rows = conn.execute(
            "SELECT * FROM face_people WHERE active = 1 ORDER BY person_name, id"
        ).fetchall()
    return [
        {
            "id": row["id"],
            "person_name": row["person_name"],
            "role": row["role"],
            "image_id": row["image_id"],
            "active": bool(row["active"]),
            "created_at": row["created_at"],
        }
        for row in rows
    ]


def delete_face_person(db_path: str | Path | None, person_id: int) -> dict[str, Any] | None:
    with db_session(db_path) as conn:
        person_row = conn.execute(
            "SELECT * FROM face_people WHERE id = ?",
            (int(person_id),),
        ).fetchone()
        if person_row is None:
            return None

        image = None
        image_id = person_row["image_id"]
        if image_id is not None:
            image_row = conn.execute(
                "SELECT * FROM images WHERE id = ?",
                (int(image_id),),
            ).fetchone()
            if image_row is not None:
                image = {
                    "id": image_row["id"],
                    "filename": image_row["filename"],
                    "file_path": image_row["file_path"],
                    "created_at": image_row["created_at"],
                }

        person = {
            "id": person_row["id"],
            "person_name": person_row["person_name"],
            "role": person_row["role"],
            "image_id": image_id,
            "active": bool(person_row["active"]),
            "created_at": person_row["created_at"],
        }
        conn.execute("DELETE FROM face_embeddings WHERE person_id = ?", (int(person_id),))
        conn.execute("DELETE FROM face_people WHERE id = ?", (int(person_id),))
        if image_id is not None:
            conn.execute("DELETE FROM detection_results WHERE image_id = ?", (int(image_id),))
            conn.execute("DELETE FROM images WHERE id = ?", (int(image_id),))

    return {"person": person, "image": image}


def add_face_embedding(
    db_path: str | Path | None,
    person_id: int,
    embedding: list[int | float],
    model: str,
    face_bbox: list[int | float] | None,
) -> int:
    with db_session(db_path) as conn:
        cursor = conn.execute(
            """
            INSERT INTO face_embeddings (
                person_id, embedding_json, face_bbox_json, model, created_at
            ) VALUES (?, ?, ?, ?, ?)
            """,
            (
                int(person_id),
                encode([float(value) for value in embedding]),
                encode(face_bbox) if face_bbox is not None else None,
                model,
                utc_now_iso(),
            ),
        )
        return int(cursor.lastrowid)


def list_active_face_embeddings(db_path: str | Path | None = None) -> list[dict[str, Any]]:
    with db_session(db_path) as conn:
        rows = conn.execute(
            """
            SELECT
                face_embeddings.id,
                face_embeddings.person_id,
                face_embeddings.embedding_json,
                face_embeddings.face_bbox_json,
                face_embeddings.model,
                face_embeddings.created_at,
                face_people.person_name,
                face_people.role
            FROM face_embeddings
            JOIN face_people ON face_people.id = face_embeddings.person_id
            WHERE face_people.active = 1
            ORDER BY face_people.person_name, face_embeddings.id
            """
        ).fetchall()
    return [
        {
            "id": row["id"],
            "person_id": row["person_id"],
            "person_name": row["person_name"],
            "role": row["role"],
            "embedding": decode(row["embedding_json"]),
            "face_bbox": decode(row["face_bbox_json"]),
            "model": row["model"],
            "created_at": row["created_at"],
        }
        for row in rows
    ]


def add_face_log(
    db_path: str | Path | None,
    name_hint: str,
    person_name: str,
    authorized: bool,
    decision: str,
    message: str,
    similarity: float | None = None,
    threshold: float | None = None,
    matched_person_id: int | None = None,
) -> int:
    with db_session(db_path) as conn:
        cursor = conn.execute(
            """
            INSERT INTO face_access_logs (
                name_hint, person_name, authorized, decision, message,
                similarity, threshold, matched_person_id, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                name_hint,
                person_name,
                int(authorized),
                decision,
                message,
                similarity,
                threshold,
                matched_person_id,
                utc_now_iso(),
            ),
        )
        return int(cursor.lastrowid)


def list_face_logs(db_path: str | Path | None = None, limit: int = 20) -> list[dict[str, Any]]:
    with db_session(db_path) as conn:
        rows = conn.execute(
            "SELECT * FROM face_access_logs ORDER BY id DESC LIMIT ?",
            (int(limit),),
        ).fetchall()
    return [
        {
            "id": row["id"],
            "name_hint": row["name_hint"],
            "person_name": row["person_name"],
            "authorized": bool(row["authorized"]),
            "decision": row["decision"],
            "message": row["message"],
            "similarity": row["similarity"],
            "threshold": row["threshold"],
            "matched_person_id": row["matched_person_id"],
            "created_at": row["created_at"],
        }
        for row in rows
    ]
