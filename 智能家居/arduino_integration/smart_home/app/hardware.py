from __future__ import annotations

import logging
import threading
import time
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Literal, Protocol
from uuid import uuid4

from . import database, hardware_store
from .errors import AppError
from .hardware_models import HardwareObservation

logger = logging.getLogger(__name__)


@dataclass(frozen=True)
class ExecutionResult:
    status: Literal["succeeded", "failed", "unknown"]
    observation: HardwareObservation | None = None
    error: str | None = None


class HardwareAdapter(Protocol):
    name: str
    mode: Literal["hardware", "simulated", "offline"]

    @property
    def available(self) -> bool: ...
    def start(self) -> None: ...
    def execute(self, command: dict, *, timeout_seconds: float) -> ExecutionResult: ...
    def close(self) -> None: ...


class OfflineAdapter:
    name, mode, available = "offline", "offline", False

    def start(self) -> None:
        pass

    def execute(self, command: dict, *, timeout_seconds: float) -> ExecutionResult:
        raise RuntimeError("No hardware adapter configured")

    def close(self) -> None:
        pass


class SimulatedAdapter:
    """Explicit test/demo implementation; its feedback is always labelled simulated."""
    name, mode, available = "simulator", "simulated", True

    def start(self) -> None:
        pass

    def execute(self, command: dict, *, timeout_seconds: float) -> ExecutionResult:
        return ExecutionResult("succeeded", HardwareObservation(
            entity_id=command["entity_id"], **command["desired"], source="simulated", command_id=command["command_id"]))

    def close(self) -> None:
        pass


class CommandDispatcher:
    def __init__(self, db_path, adapter: HardwareAdapter, *, time_fn=time.time, interval=0.25) -> None:
        self.db_path, self.adapter = db_path, adapter
        self.time_fn, self.interval = time_fn, interval
        self.owner = uuid4().hex
        self._lock = threading.Lock()
        self._stop = threading.Event()
        self._thread = None
        self.last_error = None

    def start(self) -> None:
        if self._thread is not None and self._thread.is_alive():
            return
        self._stop.clear()
        self._thread = threading.Thread(target=self._run, daemon=True, name="smart-home-hardware-dispatch")
        self._thread.start()

    def stop(self, timeout=10.0) -> bool:
        self._stop.set()
        if self._thread is not None and self._thread.is_alive():
            self._thread.join(timeout)
        return self._thread is None or not self._thread.is_alive()

    def dispatch_once(self) -> bool:
        with self._lock:
            if not self.adapter.available:
                return False
            with database.transaction(self.db_path) as conn:
                command = hardware_store.claim(conn, self.owner, self.adapter.name, self.adapter.mode, self.time_fn())
            if command is None:
                return False
            try:
                # The adapter must enforce this deadline and interpret success as execution acknowledgement.
                remaining = command["expires_at"] - self.time_fn()
                if remaining <= 0:
                    result = ExecutionResult("failed", error="Command expired before execution")
                else:
                    with database.db_session(self.db_path) as conn:
                        newest = conn.execute("SELECT MAX(command_id) FROM command_deliveries WHERE entity_id=?", (command["entity_id"],)).fetchone()[0]
                        door = database.get_state("binary_sensor.front_door", conn)
                        observed_door = hardware_store.observation(conn, "binary_sensor.front_door")
                        observed_lock = hardware_store.observation(conn, "lock.front_door")
                    if newest != command["command_id"]:
                        with database.transaction(self.db_path) as conn:
                            conn.execute("UPDATE command_deliveries SET status='superseded',finished_at=? WHERE command_id=? AND owner=?",
                                         (self.time_fn(), command["command_id"], self.owner))
                        return True
                    door_closed = door is not None and door["value"] == "closed"
                    if self.adapter.mode == "hardware":
                        door_closed = (door_closed and observed_door is not None and observed_door["source"] == "hardware"
                                       and observed_door["value"] == "closed" and
                                       0 <= self.time_fn() - datetime.fromisoformat(observed_door["observed_at"]).timestamp() <= 30)
                    servo_unlock = (getattr(self.adapter, "unlock_without_door_feedback", False)
                                    and command["command"] == "unlock" and command["desired"]["value"] == "unlocked"
                                    and door is not None and door["value"] == "closed" and observed_door is None)
                    if command["entity_id"] == "lock.front_door" and not door_closed and not servo_unlock:
                        result = ExecutionResult("failed", error="A fresh closed-door observation is required")
                    elif (self.adapter.mode == "hardware" and command["entity_id"] == "binary_sensor.front_door"
                          and command["desired"]["value"] == "open" and not (
                              observed_lock is not None and observed_lock["source"] == "hardware"
                              and observed_lock["value"] == "unlocked" and
                              0 <= self.time_fn() - datetime.fromisoformat(observed_lock["observed_at"]).timestamp() <= 30)):
                        result = ExecutionResult("failed", error="A fresh unlocked-lock observation is required before opening")
                    else:
                        result = self.adapter.execute(command, timeout_seconds=min(5.0, remaining))
                if result.status not in {"succeeded", "failed", "unknown"}:
                    raise ValueError("Invalid adapter execution status")
                if result.observation is not None:
                    report = result.observation
                    if report.entity_id != command["entity_id"] or report.command_id != command["command_id"]:
                        raise ValueError("Adapter observation does not match command")
                    if report.source != self.adapter.mode:
                        raise ValueError("Adapter observation source does not match mode")
                    if result.status == "succeeded" and not hardware_store.matches_target(command, report):
                        result = ExecutionResult("failed", report, "Observed state differs from requested state")
            except Exception as exc:
                logger.exception("Hardware command %s has uncertain outcome", command["command_id"])
                result = ExecutionResult("unknown", error=str(exc))
            with database.transaction(self.db_path) as conn:
                updated = conn.execute("UPDATE command_deliveries SET status=?,error=?,finished_at=? "
                                       "WHERE command_id=? AND owner=? AND status IN ('running','unknown')",
                                       (result.status, result.error, self.time_fn(), command["command_id"], self.owner)).rowcount
                if updated and result.observation is not None:
                    hardware_store.record_observation(conn, result.observation)
            return True

    def _run(self):
        while not self._stop.is_set():
            try:
                self.dispatch_once()
                self.last_error = None
            except Exception as exc:
                self.last_error = str(exc)
                logger.exception("Hardware dispatcher failed")
            self._stop.wait(self.interval)


class HardwareService:
    def __init__(self, db_path, dispatcher: CommandDispatcher) -> None:
        self.db_path, self.dispatcher = db_path, dispatcher

    def command(self, command_id: int) -> dict:
        with database.db_session(self.db_path) as conn:
            command = hardware_store.get_command(conn, command_id)
        if command is None:
            raise AppError(404, "Hardware command not found")
        return command

    def status(self) -> dict:
        now = datetime.now(timezone.utc)
        with database.db_session(self.db_path) as conn:
            conn.execute("BEGIN")
            devices = {}
            for entity_id in database.get_states(conn):
                row = conn.execute("SELECT * FROM command_deliveries WHERE entity_id=? ORDER BY command_id DESC LIMIT 1", (entity_id,)).fetchone()
                command = hardware_store.delivery(row)
                blocking = conn.execute("SELECT * FROM command_deliveries WHERE entity_id=? AND status IN ('running','unknown') "
                                        "ORDER BY command_id LIMIT 1", (entity_id,)).fetchone()
                reported = hardware_store.observation(conn, entity_id)
                if reported is not None:
                    age = max(0.0, (now - datetime.fromisoformat(reported["observed_at"])).total_seconds())
                    reported.update(age_seconds=round(age, 2), stale=age > 30)
                devices[entity_id] = {"desired": command["desired"] if command else None,
                                      "reported": reported, "command": command,
                                      "blocked_by": hardware_store.delivery(blocking) if blocking and (command is None or blocking["command_id"] != command["command_id"]) else None}
        adapter = self.dispatcher.adapter
        diagnostics = getattr(adapter, "diagnostics", lambda: {})()
        return {"adapter": {"name": adapter.name, "mode": adapter.mode, "available": bool(adapter.available), **diagnostics},
                "devices": devices, "last_error": self.dispatcher.last_error}

    def report(self, report: HardwareObservation) -> dict:
        if getattr(self.dispatcher.adapter, "capabilities", {}).get("automation_owner") == "arduino":
            raise AppError(409, "Arduino observations are read exclusively from serial")
        from .device_service import DeviceService
        from .schemas import OpeningReading, TemperatureReading
        with database.transaction(self.db_path) as conn:
            command = None
            if report.command_id is not None:
                command = hardware_store.get_command(conn, report.command_id)
                if command is None or command["entity_id"] != report.entity_id:
                    raise AppError(422, "Observation command does not match device")
                if command["status"] not in {"running", "unknown", "succeeded", "failed"}:
                    raise AppError(409, "Command has not been dispatched")
                if report.source != command["adapter_mode"]:
                    raise AppError(422, "Observation source does not match command adapter mode")
                if report.observed_at.timestamp() < command["started_at"]:
                    raise AppError(422, "Observation predates command execution")
            accepted = hardware_store.is_newer(conn, report)
            if accepted:
                if report.entity_id == "sensor.indoor_temperature":
                    DeviceService(conn).upload_temperature(TemperatureReading(value=report.value), observation=report)
                elif report.entity_id in {"binary_sensor.front_door", "binary_sensor.window"}:
                    kind = "door" if report.entity_id.endswith("front_door") else "window"
                    DeviceService(conn).upload_opening(OpeningReading(kind=kind, value=report.value), observation=report)
                else:
                    hardware_store.record_observation(conn, report)
                if command and command["status"] in {"running", "unknown"}:
                    success = hardware_store.matches_target(command, report)
                    conn.execute("UPDATE command_deliveries SET status=?,finished_at=?,error=? WHERE command_id=?",
                                 ("succeeded" if success else "failed", now_timestamp(), None if success else "Observed state differs from requested state", report.command_id))
        return {"ok": True, "accepted": accepted, "reported": self.status()["devices"][report.entity_id]["reported"]}


def now_timestamp() -> float:
    return datetime.now(timezone.utc).timestamp()
