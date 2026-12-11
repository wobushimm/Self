"""A-board adapter. Telemetry never invokes PC temperature automation."""
from __future__ import annotations

import threading
import time
from datetime import datetime, timezone
from uuid import uuid4

from . import database, hardware_store
from .hardware import ExecutionResult
from .hardware_models import HardwareObservation
from .serial_protocol import LineParser, parse_telemetry
from .serial_transport import SerialTransport

EXTRA_SENSORS = {
    "sensor.indoor_humidity": ("Humidity", "%"),
    "sensor.light_raw": ("Light ADC", "ADC"),
    "sensor.darkness": ("Darkness", "%"),
    "binary_sensor.presence": ("Presence", None),
    "binary_sensor.pir": ("PIR", None),
}


class ArduinoAdapter:
    name, mode = "arduino-uno-a", "hardware"
    # This output-only demo servo has no door/lock position sensors. Unlock may
    # drive the servo; remote lock keeps the existing physical door guard.
    unlock_without_door_feedback = True
    capabilities = {"automation_owner": "arduino", "door_position": False, "lock_position": False,
                    "opening_control": False, "manual_override_seconds": 30,
                    "firmware_ack_only": True}

    def __init__(self, db_path, port, baudrate=115200, *, serial_factory=None):
        self.db_path = db_path
        self.condition = threading.Condition()
        self.parser = LineParser()
        self.last_received = 0.0
        self.last_sequence = None
        self.pending = {}
        self.prefix = uuid4().hex[:8]
        self.last_telemetry = None
        options = {"factory": serial_factory} if serial_factory else {}
        self.transport = SerialTransport(port, baudrate, receive=self._receive,
                                         connected=self._connected, disconnected=self._disconnected, **options)

    @property
    def available(self):
        return self.transport.serial is not None and self.last_received > 0 and 0 <= time.monotonic() - self.last_received < 5

    def start(self):
        with database.transaction(self.db_path) as conn:
            for entity, (name, unit) in EXTRA_SENSORS.items():
                if database.get_state(entity, conn) is None:
                    database.upsert_state(conn, {"entity_id": entity, "domain": entity.split(".")[0],
                                                "name": name, "value": None, "unit": unit,
                                                "attributes": {}, "updated_at": database.utc_now_iso()})
        self.transport.start()

    def _connected(self):
        self.parser = LineParser()
        self.last_sequence = None
        self.last_received = 0.0
        # Also handles opening a port whose DTR does not reset the Uno.
        self.transport.write(f"SH1 CMD {self.prefix}_status STATUS\n".encode("ascii"))

    def _disconnected(self):
        with self.condition:
            self.last_received = 0.0
            for token in self.pending:
                if self.pending[token] is None:
                    self.pending[token] = ("unknown", "Serial connection lost")
            self.condition.notify_all()

    def _receive(self, data):
        for line in self.parser.feed(data):
            parts = line.split()
            if line == "SH1 HELLO A 1":
                self._disconnected()  # Reset invalidates all in-flight outcomes.
                self.last_sequence = None
            elif len(parts) >= 4 and parts[:2] == ["SH1", "ACK"]:
                if parts[3:] == ["OK"]:
                    result = ("succeeded", None)
                elif len(parts) == 5 and parts[3] == "ERR":
                    result = ("failed", parts[4])
                else:
                    continue
                with self.condition:
                    if parts[2] in self.pending and self.pending[parts[2]] is None:
                        self.pending[parts[2]] = result
                        self.condition.notify_all()
            elif parts[:2] == ["SH1", "STATE"]:
                try:
                    report = parse_telemetry(line)
                except (ValueError, OverflowError):
                    continue
                if self.last_sequence is not None:
                    delta = (report.sequence - self.last_sequence) & 0xFFFFFFFF
                    if not 0 < delta < 0x80000000:
                        continue
                self._persist(report)
                self.last_sequence = report.sequence
                self.last_telemetry = report
                self.last_received = time.monotonic()

    def _persist(self, sample):
        now = datetime.now(timezone.utc)
        common = {"board": "uno-a", "uptime_ms": sample.uptime_ms, "sequence": sample.sequence,
                  "timestamp_kind": "pc_received", "dht_valid": sample.valid}
        values = {
            "sensor.light_raw": (sample.light_raw, {}), "sensor.darkness": (sample.darkness, {}),
            "binary_sensor.pir": (sample.pir, {}), "binary_sensor.presence": (sample.present, {}),
            "fan.air_conditioner": ("on" if sample.fan else "off", {"mode": sample.fan_mode, "feedback_kind": "output"}),
            "light.living_room": ("on" if sample.brightness else "off", {"brightness": sample.brightness,
                                     "mode": sample.light_mode, "feedback_kind": "output"}),
            "lock.front_door": ("locked" if sample.locked else "unlocked", {"feedback_kind": "servo_command", "position_verified": False}),
        }
        if sample.valid:
            values.update({"sensor.indoor_temperature": (sample.temperature, {}),
                           "sensor.indoor_humidity": (sample.humidity, {})})
        with database.transaction(self.db_path) as conn:
            for entity, (value, attributes) in values.items():
                state = database.get_state(entity, conn)
                if state is None:
                    continue
                attributes = {**state.get("attributes", {}), **common, **attributes}
                report = HardwareObservation(entity_id=entity, value=value, attributes=attributes, observed_at=now)
                if hardware_store.record_observation(conn, report):
                    changed = state["value"] != value or state.get("attributes", {}).get("mode") != attributes.get("mode")
                    state.update(value=value, attributes=attributes, updated_at=now.isoformat())
                    database.upsert_state(conn, state)
                    if changed:
                        database.add_history(conn, entity, value, attributes, "arduino")

    def execute(self, command, *, timeout_seconds):
        if timeout_seconds <= 0:
            return ExecutionResult("failed", error="Command deadline expired before serial write")
        entity, desired = command["entity_id"], command["desired"]
        if command["command"] == "auto" and entity in {"fan.air_conditioner", "light.living_room"}:
            operation = "FAN_AUTO" if entity.startswith("fan.") else "LIGHT_AUTO"
        elif entity == "fan.air_conditioner":
            operation = f"FAN {int(desired['value'] == 'on')}"
        elif entity == "light.living_room":
            brightness = desired["attributes"].get("brightness", 80) if desired["value"] == "on" else 0
            operation = f"LIGHT {brightness}"
        elif entity == "lock.front_door" and desired["value"] == "unlocked":
            operation = "UNLOCK"
        elif entity == "lock.front_door":
            return ExecutionResult("failed", error="Remote lock requires an actual door-position sensor; local timed servo return remains active")
        else:
            return ExecutionResult("failed", error="Device is not connected to the Arduino hardware")
        if not self.available:
            return ExecutionResult("failed", error="No fresh SH1 telemetry from A board")
        token = f"{self.prefix}_{command['command_id']}"
        deadline = time.monotonic() + timeout_seconds
        with self.condition:
            self.pending[token] = None
        try:
            try:
                self.transport.write(f"SH1 CMD {token} {operation}\n".encode("ascii"))
            except Exception as exc:
                return ExecutionResult("unknown", error=str(exc))
            with self.condition:
                while self.pending[token] is None:
                    remaining = deadline - time.monotonic()
                    if remaining <= 0:
                        return ExecutionResult("unknown", error="No matching firmware ACK; command will not be replayed")
                    self.condition.wait(remaining)
                status, error = self.pending[token]
                return ExecutionResult(status, error=error)
        finally:
            with self.condition:
                self.pending.pop(token, None)

    def diagnostics(self):
        sample = self.last_telemetry
        return {"port": self.transport.port, "baudrate": self.transport.baudrate,
                "error": self.transport.error, "dht_valid": sample.valid if sample else None,
                "capabilities": self.capabilities}

    def close(self):
        self._disconnected()
        self.transport.close()
