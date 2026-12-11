"""Durable command intents and observations, separate from legacy demo state."""
from __future__ import annotations

from datetime import datetime, timezone
import time

from . import database
from .hardware_models import HardwareObservation

COMMAND_TTL_SECONDS = 30.0


def initialize(conn) -> None:
    conn.executescript("""
        CREATE TABLE IF NOT EXISTS command_deliveries (
            command_id INTEGER PRIMARY KEY REFERENCES control_commands(id),
            entity_id TEXT NOT NULL,
            desired_value_json TEXT NOT NULL,
            desired_attributes_json TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'pending',
            expires_at REAL NOT NULL,
            started_at REAL,
            finished_at REAL,
            owner TEXT,
            error TEXT,
            adapter TEXT,
            adapter_mode TEXT
        );
        CREATE INDEX IF NOT EXISTS ix_delivery_pending ON command_deliveries(status, command_id);
        CREATE INDEX IF NOT EXISTS ix_delivery_entity ON command_deliveries(entity_id, command_id);
        CREATE TABLE IF NOT EXISTS hardware_observations (
            entity_id TEXT PRIMARY KEY,
            value_json TEXT NOT NULL,
            attributes_json TEXT NOT NULL,
            observed_at TEXT NOT NULL,
            received_at TEXT NOT NULL,
            source TEXT NOT NULL,
            command_id INTEGER
        );
    """)
    database.ensure_column(conn, "command_deliveries", "adapter_mode", "adapter_mode TEXT")


def enqueue(conn, command_id: int, entity_id: str, created_at: str) -> None:
    state = database.get_state(entity_id, conn)
    if state is None or state["domain"] == "sensor":
        return
    # Never replay intermediate pending intentions, especially a superseded unlock.
    conn.execute("UPDATE command_deliveries SET status='superseded', error='Replaced by a newer command' "
                 "WHERE entity_id=? AND status='pending'", (entity_id,))
    expires_at = datetime.fromisoformat(created_at).timestamp() + COMMAND_TTL_SECONDS
    conn.execute("INSERT INTO command_deliveries(command_id,entity_id,desired_value_json,desired_attributes_json,expires_at) "
                 "VALUES(?,?,?,?,?)", (command_id, entity_id, database.encode(state["value"]),
                                       database.encode(state.get("attributes", {})), expires_at))


def delivery(row) -> dict | None:
    if row is None:
        return None
    result = dict(row)
    result["desired"] = {"value": database.decode(result.pop("desired_value_json")),
                         "attributes": database.decode(result.pop("desired_attributes_json"))}
    if "payload_json" in result:
        result["payload"] = database.decode(result.pop("payload_json"))
    result.pop("owner", None)
    if result["expires_at"] <= time.time():
        if result["status"] == "pending":
            result.update(status="expired", error="Command expired before execution")
        elif result["status"] == "running":
            result.update(status="unknown", error="Execution outcome requires reconciliation")
    return result


def get_command(conn, command_id: int) -> dict | None:
    return delivery(conn.execute("SELECT d.*,c.command,c.payload_json,c.source,c.created_at "
                                 "FROM command_deliveries d JOIN control_commands c ON c.id=d.command_id "
                                 "WHERE command_id=?", (command_id,)).fetchone())


def claim(conn, owner: str, adapter: str, adapter_mode: str, now: float) -> dict | None:
    conn.execute("UPDATE command_deliveries SET status='expired',finished_at=?,error='Command expired before execution' "
                 "WHERE status='pending' AND expires_at<=?", (now, now))
    # An uncertain earlier execution blocks further commands for that device until reconciled.
    conn.execute("UPDATE command_deliveries SET status='unknown',error='Execution outcome requires reconciliation' "
                 "WHERE status='running' AND expires_at<=?", (now,))
    row = conn.execute("SELECT d.command_id FROM command_deliveries d WHERE d.status='pending' "
                       "AND NOT EXISTS(SELECT 1 FROM command_deliveries busy WHERE busy.entity_id=d.entity_id "
                       "AND busy.status IN ('running','unknown')) ORDER BY d.command_id LIMIT 1").fetchone()
    if row is None:
        return None
    conn.execute("UPDATE command_deliveries SET status='running',started_at=?,owner=?,adapter=?,adapter_mode=? WHERE command_id=?",
                 (now, owner, adapter, adapter_mode, row[0]))
    return get_command(conn, row[0])


def observation(conn, entity_id: str) -> dict | None:
    row = conn.execute("SELECT * FROM hardware_observations WHERE entity_id=?", (entity_id,)).fetchone()
    if row is None:
        return None
    result = dict(row)
    result["value"] = database.decode(result.pop("value_json"))
    result["attributes"] = database.decode(result.pop("attributes_json"))
    return result


def is_newer(conn, report: HardwareObservation) -> bool:
    previous = observation(conn, report.entity_id)
    return previous is None or report.observed_at > datetime.fromisoformat(previous["observed_at"])


def record_observation(conn, report: HardwareObservation) -> bool:
    if not is_newer(conn, report):
        return False
    conn.execute("INSERT INTO hardware_observations(entity_id,value_json,attributes_json,observed_at,received_at,source,command_id) "
                 "VALUES(?,?,?,?,?,?,?) ON CONFLICT(entity_id) DO UPDATE SET value_json=excluded.value_json, "
                 "attributes_json=excluded.attributes_json,observed_at=excluded.observed_at,received_at=excluded.received_at, "
                 "source=excluded.source,command_id=excluded.command_id",
                 (report.entity_id, database.encode(report.value), database.encode(report.attributes),
                  report.observed_at.astimezone(timezone.utc).isoformat(), database.utc_now_iso(), report.source, report.command_id))
    return True


def matches_target(command: dict, report: HardwareObservation) -> bool:
    if command["desired"]["value"] != report.value:
        return False
    brightness = command["desired"]["attributes"].get("brightness")
    return command["desired"]["value"] == "off" or brightness is None or report.attributes.get("brightness") == brightness
