from __future__ import annotations

from pathlib import Path

from . import database, hardware_store, schemas, services
from .errors import AppError
from .hardware_models import HardwareObservation


def persist_state_and_history(state: dict, source: str, db_path) -> None:
    with database.transaction(db_path) as conn:
        database.upsert_state(conn, state)
        database.add_history(conn, state["entity_id"], state["value"], state.get("attributes", {}), source)


class DeviceService:
    def __init__(self, db_path: database.DatabaseTarget, *, automation_owner="pc") -> None:
        self.db_path = db_path
        self.automation_owner = automation_owner

    def states(self) -> dict:
        return database.get_states(self.db_path)

    def state(self, entity_id: str) -> dict:
        state = database.get_state(entity_id, self.db_path)
        if state is None:
            raise AppError(404, "entity not found")
        return state

    def persist(self, state: dict, source: str) -> None:
        persist_state_and_history(state, source, self.db_path)

    @staticmethod
    def _require_access_unlocked(states: dict) -> None:
        if services.access_locked(states):
            raise AppError(409, "Door access is locked; PC door open/close is disabled")

    def upload_temperature(self, payload: schemas.TemperatureReading, *, observation: HardwareObservation | None = None) -> dict:
        if self.automation_owner == "arduino":
            if not -20 <= payload.value <= 60:
                raise AppError(422, "Demo temperature must be between -20 and 60 Celsius")
            # Queue on the fan so manual/auto/demo requests share execution order.
            # Actual temperature is updated only by A-board telemetry after execution.
            value = round(payload.value, 1)
            def request_demo(states):
                states["fan.air_conditioner"]["attributes"]["demo_temperature"] = value
                return states["fan.air_conditioner"]
            result = self._control(request_demo, "temperature_demo", {"temperature": value, "duration_seconds": 10})
            result["result"] = {"demo_seconds": 10, "temperature": value}
            return result
        with database.transaction(self.db_path) as conn:
            states = database.get_states(conn)
            report = observation or HardwareObservation(entity_id="sensor.indoor_temperature", value=payload.value, source="sensor_upload")
            if not hardware_store.record_observation(conn, report):
                return {"ok": True, "result": {"entity_id": report.entity_id, "value": states[report.entity_id]["value"], "fan_auto_started": False}, "states": states}
            result = services.apply_temperature(states, payload.value)
            persist_state_and_history(states["sensor.indoor_temperature"], "sensor_upload", conn)
            if result["fan_auto_started"]:
                persist_state_and_history(states["fan.air_conditioner"], "auto_rule", conn)
                database.add_command(
                    conn,
                    "fan.air_conditioner",
                    "turn_on",
                    {"reason": "temperature_threshold", "temperature": payload.value},
                    "auto_rule",
                )
            return {"ok": True, "result": result, "states": states}

    def upload_opening(self, payload: schemas.OpeningReading, *, observation: HardwareObservation | None = None) -> dict:
        if self.automation_owner == "arduino":
            raise AppError(409, "Door/window position sensors are not installed")
        with database.transaction(self.db_path) as conn:
            states = database.get_states(conn)
            entity_id = "binary_sensor.front_door" if payload.kind == "door" else "binary_sensor.window"
            report = observation or HardwareObservation(entity_id=entity_id, value=payload.value, source="sensor_upload")
            if not hardware_store.record_observation(conn, report):
                state = states[entity_id]
                return {"ok": True, "state": state, "warnings": ["door_open_while_locked"] if state["attributes"].get("lock_conflict") else []}
            old_door_state = None
            if payload.kind == "door":
                old_door_state = states.get("binary_sensor.front_door", {}).get("value")
            try:
                state = services.observe_opening_state(states, payload.kind, payload.value)
            except ValueError as exc:
                raise AppError(status_code=400, detail=str(exc)) from exc
            persist_state_and_history(state, "sensor_upload", conn)
            if payload.kind == "door" and old_door_state == "open" and payload.value == "closed":
                lock = states["lock.front_door"]
                if lock["value"] != "locked":
                    lock_state = services.lock_door(states, actor="auto_close")
                    persist_state_and_history(lock_state, "auto_rule", conn)
                    database.add_command(conn, "lock.front_door", "lock", {"actor": "auto_close", "reason": "door_closed"}, "auto_rule")
            warnings = ["door_open_while_locked"] if state["attributes"].get("lock_conflict") else []
            return {"ok": True, "state": state, "warnings": warnings}

    def _control(self, mutate, command: str, payload, source: str = "gui") -> dict:
        with database.transaction(self.db_path) as conn:
            states = database.get_states(conn)
            try:
                state = mutate(states)
            except ValueError as exc:
                raise AppError(400, str(exc)) from exc
            persist_state_and_history(state, source, conn)
            data = payload(state) if callable(payload) else payload
            command_id = database.add_command(conn, state["entity_id"], command, data, source)
            return {"ok": True, "state": state, "command_id": command_id}

    def set_light(self, payload: schemas.LightCommand, *, source: str = "gui") -> dict:
        return self._control(lambda states: services.set_light(states, payload.power, payload.brightness), "set",
                             lambda state: {"power": payload.power, "brightness": state["attributes"]["brightness"]},
                             source)

    def set_fan(self, payload: schemas.FanCommand, *, source: str = "gui") -> dict:
        return self._control(lambda states: services.set_fan(states, payload.power), "set", {"power": payload.power}, source)

    def set_opening(self, payload: schemas.OpeningReading, *, source: str = "gui") -> dict:
        if self.automation_owner == "arduino":
            raise AppError(409, "Door/window actuators are not available on this hardware")
        return self._control(lambda states: services.set_opening_state(states, payload.kind, payload.value),
                             "set", {"kind": payload.kind, "value": payload.value}, source)

    def unlock_lock(self, *, source: str = "gui") -> dict:
        def mutate(states):
            self._require_access_unlocked(states)
            return services.unlock_door(states, actor=source)
        return self._control(mutate, "unlock", {"actor": source}, source)

    def lock_lock(self, *, source: str = "gui") -> dict:
        def mutate(states):
            self._require_access_unlocked(states)
            return services.lock_door(states, actor=source)
        return self._control(mutate, "lock", {"actor": source}, source)

    def set_access_lock(self, locked: bool) -> dict:
        with database.transaction(self.db_path) as conn:
            states = database.get_states(conn)
            if services.access_locked(states) == locked:
                return {"ok": True, "state": states[services.ACCESS_LOCK_ENTITY], "changed": False}
            state = services.set_access_lock(states, locked, actor="gui")
            persist_state_and_history(state, "gui", conn)
            return {"ok": True, "state": state, "changed": True}

    def restore_automation(self, device: str, *, source: str = "gui") -> dict:
        if self.automation_owner != "arduino" or device not in {"fan", "light"}:
            raise AppError(409, "Arduino automation is not configured")
        entity = "fan.air_conditioner" if device == "fan" else "light.living_room"
        def mutate(states):
            states[entity]["attributes"]["mode"] = "A"
            return states[entity]
        return self._control(mutate, "auto", {"mode": "auto"}, source)
