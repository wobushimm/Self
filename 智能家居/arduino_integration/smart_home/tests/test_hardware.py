import threading
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from unittest.mock import Mock, patch

from app import database, hardware_store, schemas
from app.hardware import CommandDispatcher, ExecutionResult, OfflineAdapter, SimulatedAdapter
from app.hardware_models import HardwareObservation
from app.runtime import AppResources
from tests.support import IsolatedAppTestCase, TestDetector


class HardwareTests(IsolatedAppTestCase):
    def issue_light(self, power="on", brightness=60):
        response = self.client.post("/api/services/light/set", json={"power": power, "brightness": brightness})
        self.assertEqual(response.status_code, 200)
        with database.db_session(self.db_path) as conn:
            return conn.execute("SELECT MAX(command_id) FROM command_deliveries").fetchone()[0]

    def use_adapter(self, adapter):
        self.runtime.hardware_adapter = adapter
        self.runtime.dispatcher.adapter = adapter

    def test_offline_intent_and_reported_value_are_distinct(self):
        command_id = self.issue_light()
        result = self.client.post("/api/hardware/observations", json={
            "entity_id": "light.living_room", "value": "off", "attributes": {"brightness": 0}})
        self.assertEqual(result.status_code, 200)
        status = self.client.get("/api/hardware/status").json()
        self.assertEqual(status["adapter"]["mode"], "offline")
        device = status["devices"]["light.living_room"]
        self.assertEqual(device["desired"]["value"], "on")
        self.assertEqual(device["reported"]["value"], "off")
        self.assertEqual(device["command"]["status"], "pending")
        self.assertEqual(self.runtime.hardware.command(command_id)["status"], "pending")
        self.assertEqual(self.client.get("/api/states/light.living_room").json()["value"], "on")
        self.assertFalse(self.runtime.dispatcher.dispatch_once())

    def test_new_intent_supersedes_pending_unlock_without_replaying_it(self):
        self.client.post("/api/services/lock/unlock")
        with database.db_session(self.db_path) as conn:
            unlock_id = conn.execute("SELECT MAX(command_id) FROM command_deliveries").fetchone()[0]
        self.client.post("/api/services/lock/lock")
        self.assertEqual(self.runtime.hardware.command(unlock_id)["status"], "superseded")
        adapter = SimulatedAdapter()
        with patch.object(adapter, "execute", wraps=adapter.execute) as execute:
            self.use_adapter(adapter)
            self.assertTrue(self.runtime.dispatcher.dispatch_once())
            self.assertFalse(self.runtime.dispatcher.dispatch_once())
            self.assertEqual(execute.call_count, 1)
            self.assertEqual(execute.call_args.args[0]["command"], "lock")
        reported = self.runtime.hardware.status()["devices"]["lock.front_door"]["reported"]
        self.assertEqual(reported["source"], "simulated")

    def test_expired_command_is_never_executed(self):
        command_id = self.issue_light()
        command = self.runtime.hardware.command(command_id)
        adapter = SimulatedAdapter()
        self.use_adapter(adapter)
        self.runtime.dispatcher.time_fn = lambda: command["expires_at"] + 1
        with patch.object(adapter, "execute", side_effect=AssertionError("expired command executed")):
            self.assertFalse(self.runtime.dispatcher.dispatch_once())
        self.assertEqual(self.runtime.hardware.command(command_id)["status"], "expired")

    def test_delivery_failure_rolls_back_software_state_history_and_command(self):
        with patch.object(hardware_store, "enqueue", side_effect=RuntimeError("queue failed")):
            with self.assertRaisesRegex(RuntimeError, "queue failed"):
                self.runtime.devices.set_light(schemas.LightCommand(power="on", brightness=80))
        self.assertEqual(self.runtime.devices.state("light.living_room")["value"], "off")
        with database.db_session(self.db_path) as conn:
            for table in ("control_commands", "command_deliveries", "state_history"):
                self.assertEqual(conn.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0], 0)

    def test_temperature_observation_and_automatic_fan_queue_roll_back_together(self):
        with patch.object(hardware_store, "enqueue", side_effect=RuntimeError("queue failed")):
            with self.assertRaises(RuntimeError):
                self.runtime.devices.upload_temperature(schemas.TemperatureReading(value=32))
        with database.db_session(self.db_path) as conn:
            self.assertIsNone(hardware_store.observation(conn, "sensor.indoor_temperature"))
        self.assertEqual(self.runtime.devices.state("sensor.indoor_temperature")["value"], 24)

    def test_sensor_reports_drive_existing_rules_and_keep_stale_data_out(self):
        now = datetime.now(timezone.utc)
        report = {"entity_id": "sensor.indoor_temperature", "value": 32, "observed_at": now.isoformat()}
        self.assertTrue(self.client.post("/api/hardware/observations", json=report).json()["accepted"])
        self.assertEqual(self.runtime.devices.state("fan.air_conditioner")["value"], "on")
        report.update(value=10, observed_at=(now - timedelta(seconds=1)).isoformat())
        self.assertFalse(self.client.post("/api/hardware/observations", json=report).json()["accepted"])
        self.assertEqual(self.runtime.devices.state("sensor.indoor_temperature")["value"], 32)
        status = self.runtime.hardware.status()["devices"]
        self.assertEqual(status["sensor.indoor_temperature"]["reported"]["value"], 32)
        self.assertIsNone(status["fan.air_conditioner"]["reported"])
        self.assertEqual(status["fan.air_conditioner"]["command"]["status"], "pending")

    def test_invalid_reports_do_not_write_observations(self):
        invalid = [
            {"entity_id": "unknown", "value": "on"},
            {"entity_id": "light.living_room", "value": "open"},
            {"entity_id": "sensor.indoor_temperature", "value": "NaN"},
            {"entity_id": "light.living_room", "value": "on", "attributes": {"brightness": True}},
            {"entity_id": "light.living_room", "value": "on", "observed_at": "2026-11-14T00:00:00"},
            {"entity_id": "light.living_room", "value": "on", "observed_at": (datetime.now(timezone.utc) + timedelta(days=1)).isoformat()},
        ]
        for report in invalid:
            with self.subTest(report=report):
                self.assertEqual(self.client.post("/api/hardware/observations", json=report).status_code, 422)
        with database.db_session(self.db_path) as conn:
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM hardware_observations").fetchone()[0], 0)

    def test_closed_door_is_rechecked_before_unlock_execution(self):
        self.client.post("/api/services/lock/unlock")
        self.client.post("/api/sensors/opening", json={"kind": "door", "value": "open"})
        self.use_adapter(SimulatedAdapter())
        with patch.object(self.runtime.hardware_adapter, "execute", side_effect=AssertionError("unsafe unlock")):
            self.assertTrue(self.runtime.dispatcher.dispatch_once())
        self.assertEqual(self.runtime.hardware.status()["devices"]["lock.front_door"]["command"]["status"], "failed")

    def test_physical_adapter_requires_fresh_physical_door_feedback(self):
        class Adapter(SimulatedAdapter):
            mode = "hardware"
        adapter = Adapter()
        self.use_adapter(adapter)
        self.client.post("/api/services/lock/unlock")
        with patch.object(adapter, "execute", side_effect=AssertionError("no physical door feedback")):
            self.assertTrue(self.runtime.dispatcher.dispatch_once())
        device = self.runtime.hardware.status()["devices"]["lock.front_door"]
        self.assertEqual(device["command"]["status"], "failed")
        self.assertIsNone(device["reported"])

    def test_timeout_becomes_unknown_and_requires_correlated_feedback_before_next_command(self):
        first = self.issue_light()
        adapter = SimulatedAdapter()
        self.use_adapter(adapter)
        with patch.object(adapter, "execute", side_effect=TimeoutError("no acknowledgement")), self.assertLogs("app.hardware", "ERROR"):
            self.runtime.dispatcher.dispatch_once()
        self.assertEqual(self.runtime.hardware.command(first)["status"], "unknown")
        second = self.issue_light("off")
        self.assertFalse(self.runtime.dispatcher.dispatch_once())
        response = self.client.post("/api/hardware/observations", json={
            "entity_id": "light.living_room", "value": "on", "attributes": {"brightness": 60}, "command_id": first, "source": "simulated"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.runtime.hardware.command(first)["status"], "succeeded")
        self.assertTrue(self.runtime.dispatcher.dispatch_once())
        self.assertEqual(self.runtime.hardware.command(second)["status"], "succeeded")

    def test_duplicate_or_mismatched_ack_does_not_complete_pending_command(self):
        command_id = self.issue_light()
        response = self.client.post("/api/hardware/observations", json={"entity_id": "light.living_room", "value": "on", "command_id": command_id})
        self.assertEqual(response.status_code, 409)
        self.use_adapter(SimulatedAdapter())
        self.runtime.dispatcher.dispatch_once()
        report = self.runtime.hardware.status()["devices"]["light.living_room"]["reported"]
        payload = {key: report[key] for key in ("entity_id", "value", "attributes", "observed_at", "source", "command_id")}
        for _ in range(2):
            self.assertFalse(self.client.post("/api/hardware/observations", json=payload).json()["accepted"])
        payload["entity_id"] = "fan.air_conditioner"
        self.assertEqual(self.client.post("/api/hardware/observations", json=payload).status_code, 422)

    def test_ack_without_readback_does_not_fabricate_observed_state(self):
        command_id = self.issue_light()
        adapter = SimulatedAdapter()
        self.use_adapter(adapter)
        with patch.object(adapter, "execute", return_value=ExecutionResult("succeeded")):
            self.runtime.dispatcher.dispatch_once()
        device = self.runtime.hardware.status()["devices"]["light.living_room"]
        self.assertEqual(device["command"]["status"], "succeeded")
        self.assertIsNone(device["reported"])

    def test_concurrent_dispatchers_execute_a_command_only_once(self):
        self.issue_light()
        adapter = SimulatedAdapter()
        first = CommandDispatcher(self.db_path, adapter)
        second = CommandDispatcher(self.db_path, adapter)
        with patch.object(adapter, "execute", wraps=adapter.execute) as execute, ThreadPoolExecutor(max_workers=2) as executor:
            results = list(executor.map(lambda dispatcher: dispatcher.dispatch_once(), [first, second]))
        self.assertEqual(sum(results), 1)
        self.assertEqual(execute.call_count, 1)

    def test_command_lookup_preserves_missing_record_status(self):
        self.assertEqual(self.client.get("/api/hardware/commands/99999").status_code, 404)

    def test_physical_open_cannot_overtake_an_unconfirmed_unlock(self):
        class Adapter(SimulatedAdapter):
            mode = "hardware"
        adapter = Adapter()
        self.use_adapter(adapter)
        self.client.post("/api/services/lock/unlock")
        self.client.post("/api/services/opening/set", json={"kind": "door", "value": "open"})
        with patch.object(adapter, "execute", side_effect=AssertionError("door opened without physical unlock confirmation")):
            self.assertTrue(self.runtime.dispatcher.dispatch_once())
            self.assertTrue(self.runtime.dispatcher.dispatch_once())
        self.assertEqual(self.runtime.hardware.status()["devices"]["binary_sensor.front_door"]["command"]["status"], "failed")

    def test_physical_adapter_accepts_fresh_door_feedback_and_rejects_simulated_ack(self):
        class Adapter(SimulatedAdapter):
            mode = "hardware"
            def execute(self, command, *, timeout_seconds):
                return ExecutionResult("succeeded", HardwareObservation(entity_id=command["entity_id"],
                    **command["desired"], command_id=command["command_id"], source="hardware"))
        adapter = Adapter()
        self.use_adapter(adapter)
        self.client.post("/api/hardware/observations", json={"entity_id": "binary_sensor.front_door", "value": "closed"})
        self.client.post("/api/services/lock/unlock")
        self.assertTrue(self.runtime.dispatcher.dispatch_once())
        command = self.runtime.hardware.status()["devices"]["lock.front_door"]["command"]
        self.assertEqual(command["status"], "succeeded")
        response = self.client.post("/api/hardware/observations", json={"entity_id": "lock.front_door", "value": "unlocked",
                          "command_id": command["command_id"], "source": "simulated"})
        self.assertEqual(response.status_code, 422)

    def test_restart_preserves_pending_commands_and_does_not_replay_uncertain_execution(self):
        command_id = self.issue_light()
        replacement = AppResources(self.settings, detector=TestDetector())
        replacement.start()
        try:
            self.assertEqual(replacement.hardware.command(command_id)["status"], "pending")
        finally:
            replacement.close()
        with database.transaction(self.db_path) as conn:
            hardware_store.claim(conn, "crashed-owner", "simulator", "simulated", datetime.now(timezone.utc).timestamp())
            conn.execute("UPDATE command_deliveries SET expires_at=? WHERE command_id=?", (datetime.now(timezone.utc).timestamp()-1, command_id))
        self.assertEqual(self.runtime.hardware.command(command_id)["status"], "unknown")
        self.issue_light("off")
        self.use_adapter(SimulatedAdapter())
        with patch.object(self.runtime.hardware_adapter, "execute", side_effect=AssertionError("uncertain execution replayed")):
            self.assertFalse(self.runtime.dispatcher.dispatch_once())
        self.assertIsNotNone(self.runtime.hardware.status()["devices"]["light.living_room"]["blocked_by"])


class ResourceTests(IsolatedAppTestCase):
    def test_shutdown_failure_does_not_close_under_running_hardware_worker(self):
        camera, detector, engine, adapter = Mock(), Mock(), Mock(), Mock()
        runtime = AppResources(self.settings, camera_client=camera, detector=detector, face_engine=engine, hardware_adapter=adapter)
        with patch.object(runtime.dispatcher, "stop", return_value=False):
            with self.assertRaisesRegex(RuntimeError, "did not stop"):
                runtime.close()
        for resource in (camera, detector, engine, adapter):
            resource.close.assert_not_called()
        runtime.close()
        for resource in (camera, detector, engine, adapter):
            resource.close.assert_called_once()

    def test_one_close_failure_does_not_leak_other_resources_or_repeat_successful_closes(self):
        camera, detector, engine, adapter = Mock(), Mock(), Mock(), Mock()
        camera.close.side_effect = [RuntimeError("close failed"), None]
        runtime = AppResources(self.settings, camera_client=camera, detector=detector, face_engine=engine, hardware_adapter=adapter)
        with self.assertLogs("app.runtime", "ERROR"), self.assertRaisesRegex(RuntimeError, "did not close"):
            runtime.close()
        for resource in (detector, engine, adapter):
            resource.close.assert_called_once()
        runtime.close(); runtime.close()
        self.assertEqual(camera.close.call_count, 2)
        for resource in (detector, engine, adapter):
            resource.close.assert_called_once()
