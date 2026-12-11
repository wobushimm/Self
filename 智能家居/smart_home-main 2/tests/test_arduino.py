import tempfile
import threading
import time
import unittest
from pathlib import Path

from fastapi.testclient import TestClient

from app import database, hardware_store
from app.arduino import ArduinoAdapter
from app.camera_detection import CameraDetectionWorker
from app.config import Settings
from app.main import create_app
from app.runtime import AppResources
from app.serial_camera import SerialCameraFrame
from app.serial_transport import SerialTransport
from tests.support import JPEG_BYTES, TestDetector
from tests.test_serial_protocol import STATE


class FakePort:
    def __init__(self, write_hook=None):
        self.writes = []
        self.closed = False
        self.write_hook = write_hook
    def write(self, data):
        self.writes.append(data)
        if self.write_hook: self.write_hook(data)
        return len(data)
    def close(self): self.closed = True


class ArduinoTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.db = self.root / "test.db"
        database.init_db(self.db)
        database.seed_default_states(self.db)
        self.adapter = ArduinoAdapter(self.db, None)
        self.adapter.start()
        self.port = FakePort()
        self.adapter.transport.serial = self.port
        self.adapter._receive((STATE + "\n").encode())
        self.addCleanup(self.adapter.close)

    def command(self, entity="light.living_room", value="on", command="set"):
        return {"command_id": 17, "entity_id": entity, "command": command,
                "desired": {"value": value, "attributes": {"brightness": 65}}}

    def test_telemetry_persists_all_sensors_without_pc_fan_rule_or_fake_door(self):
        self.adapter._receive((STATE.replace("STATE 1", "STATE 2").replace("80 1 65", "80 0 65") + "\n").encode())
        states = database.get_states(self.db)
        self.assertEqual(states["sensor.indoor_humidity"]["value"], 60)
        self.assertEqual(states["sensor.light_raw"]["value"], 200)
        self.assertTrue(states["binary_sensor.presence"]["value"])
        self.assertEqual(states["fan.air_conditioner"]["value"], "off")
        self.assertFalse(states["lock.front_door"]["attributes"]["position_verified"])
        with database.db_session(self.db) as conn:
            self.assertIsNone(hardware_store.observation(conn, "binary_sensor.front_door"))
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM control_commands").fetchone()[0], 0)

    def test_bad_duplicate_and_out_of_order_samples_never_replace_good_values(self):
        for line in (STATE.replace("31.0", "40.0"), STATE.replace("STATE 1", "STATE 0"), STATE.replace("31.0", "inf")):
            self.adapter._receive((line + "\n").encode())
        self.assertEqual(database.get_state("sensor.indoor_temperature", self.db)["value"], 31)
        self.adapter._receive(b"SH1 HELLO A 1\n")
        self.adapter._receive((STATE.replace("31.0", "25.0") + "\n").encode())
        self.assertEqual(database.get_state("sensor.indoor_temperature", self.db)["value"], 25)

    def test_matching_ack_and_firmware_error(self):
        def reply(data):
            token = data.decode().split()[2]
            self.adapter._receive(f"SH1 ACK wrong OK\nSH1 ACK {token} OK\n".encode())
        self.port.write_hook = reply
        result = self.adapter.execute(self.command(), timeout_seconds=0.1)
        self.assertEqual(result.status, "succeeded")
        self.assertIsNone(result.observation)  # Never invent physical sensor feedback from ACK.
        self.assertTrue(self.port.writes[-1].endswith(b" LIGHT 65\n"))
        self.port.write_hook = lambda data: self.adapter._receive(f"SH1 ACK {data.decode().split()[2]} ERR INVALID\n".encode())
        self.assertEqual(self.adapter.execute(self.command(), timeout_seconds=0.1).status, "failed")

    def test_timeout_and_partial_write_are_unknown_without_replay(self):
        self.assertEqual(self.adapter.execute(self.command(), timeout_seconds=0).status, "failed")
        self.assertEqual(self.port.writes, [])
        self.assertEqual(self.adapter.execute(self.command(), timeout_seconds=0.01).status, "unknown")
        self.assertEqual(len(self.port.writes), 1)
        self.port.write = lambda data: 2
        self.assertEqual(self.adapter.execute(self.command(), timeout_seconds=0.01).status, "unknown")

    def test_disconnect_unblocks_waiter_and_unsupported_devices_do_not_write(self):
        result = []
        worker = threading.Thread(target=lambda: result.append(self.adapter.execute(self.command(), timeout_seconds=2)))
        worker.start()
        deadline = time.monotonic() + 1
        while not self.port.writes and time.monotonic() < deadline: time.sleep(0.001)
        self.adapter._disconnected(); worker.join(1)
        self.assertFalse(worker.is_alive())
        self.assertEqual(result[0].status, "unknown")
        self.assertEqual(self.adapter.execute(self.command("binary_sensor.window", "open"), timeout_seconds=0.1).status, "failed")

    def test_serial_routes_queue_demo_temperature_but_reject_fake_sensor_observations(self):
        settings = Settings(db_path=self.db, upload_dir=self.root / "uploads", runtime_dir=self.root / "runtime",
                            hardware_backend="arduino", preload_yolo=False)
        runtime = AppResources(settings, hardware_adapter=self.adapter, detector=TestDetector())
        with TestClient(create_app(resources=runtime)) as client:
            runtime.dispatcher.stop()
            self.port.write_hook = lambda data: self.adapter._receive(f"SH1 ACK {data.decode().split()[2]} OK\n".encode())
            response = client.post("/api/sensors/temperature", json={"value": 35.2})
            self.assertEqual(response.status_code, 200)
            self.assertEqual(response.json()["result"]["demo_seconds"], 10)
            self.assertEqual(database.get_state("sensor.indoor_temperature", self.db)["value"], 31)
            runtime.dispatcher.dispatch_once()
            self.assertTrue(self.port.writes[-1].endswith(b" TEMP_DEMO 352\n"))
            self.assertEqual(runtime.hardware.status()["devices"]["fan.air_conditioner"]["command"]["command"], "temperature_demo")
            for invalid in (-20.1, 60.1):
                self.assertEqual(client.post("/api/sensors/temperature", json={"value": invalid}).status_code, 422)
            self.assertEqual(client.post("/api/hardware/observations", json={"entity_id": "sensor.indoor_temperature", "value": 35}).status_code, 409)
            self.assertEqual(client.post("/api/services/opening/set", json={"kind": "door", "value": "open"}).status_code, 409)
            self.assertEqual(client.post("/api/services/lock/lock").status_code, 200)
            runtime.dispatcher.dispatch_once()
            self.assertTrue(self.port.writes[-1].endswith(b" LOCK\n"))
            self.assertEqual(client.post("/api/hardware/observations", json={"entity_id": "binary_sensor.front_door", "value": "closed"}).status_code, 409)
            self.port.write_hook = lambda data: self.adapter._receive(f"SH1 ACK {data.decode().split()[2]} OK\n".encode())
            self.assertEqual(client.post("/api/services/lock/unlock").status_code, 200)
            runtime.dispatcher.dispatch_once()
            self.assertTrue(self.port.writes[-1].endswith(b" UNLOCK\n"))
            self.assertEqual(runtime.hardware.status()["devices"]["lock.front_door"]["command"]["status"], "succeeded")
            writes = len(self.port.writes)
            self.assertEqual(client.post("/api/services/access/lock").json()["state"]["value"], "locked")
            for path in ("/api/services/lock/unlock", "/api/services/lock/lock"):
                self.assertEqual(client.post(path).status_code, 409)
            runtime.dispatcher.dispatch_once()
            self.assertEqual(len(self.port.writes), writes)
            capabilities = runtime.hardware.status()["adapter"]["capabilities"]
            self.assertTrue(capabilities["pc_access_lock"])
            self.assertFalse(capabilities["pc_access_lock_blocks_keypad"])
            self.assertEqual(client.post("/api/services/access/unlock").json()["state"]["value"], "unlocked")
            self.assertEqual(client.post("/api/hardware/automation/fan").status_code, 200)
            runtime.dispatcher.dispatch_once()
            self.assertTrue(self.port.writes[-1].endswith(b" FAN_AUTO\n"))

    def test_demo_receipt_expiry_and_real_temperature_are_distinct(self):
        self.adapter._receive((STATE.replace("STATE 1", "STATE 2") + " 35.0 10000\n").encode())
        state = database.get_state("sensor.indoor_temperature", self.db)
        self.assertEqual(state["value"], 35)
        self.assertEqual(state["attributes"]["temperature_source"], "demo")
        self.assertEqual(database.get_state("sensor.indoor_temperature_raw", self.db)["value"], 31)
        # Ordinary sensor updates must not displace an active demo.
        self.adapter._receive((STATE.replace("STATE 1", "STATE 3").replace("31.0", "26.0") + " 35.0 9000\n").encode())
        self.assertEqual(database.get_state("sensor.indoor_temperature", self.db)["value"], 35)
        self.assertEqual(database.get_state("sensor.indoor_temperature_raw", self.db)["value"], 26)
        self.adapter._receive((STATE.replace("STATE 1", "STATE 4").replace("31.0", "26.0") + " nan 0\n").encode())
        state = database.get_state("sensor.indoor_temperature", self.db)
        self.assertEqual((state["value"], state["attributes"]["temperature_source"]), (26, "sensor"))
        with database.db_session(self.db) as conn:
            rows = conn.execute("SELECT source FROM state_history WHERE entity_id='sensor.indoor_temperature' ORDER BY id").fetchall()
        self.assertIn("temperature_demo", [row[0] for row in rows])
        self.assertEqual(rows[-1][0], "arduino")

    def test_expired_demo_with_broken_dht_does_not_become_a_real_reading(self):
        self.adapter._receive((STATE.replace("STATE 1", "STATE 2") + " 35.0 10000\n").encode())
        bad = STATE.replace("STATE 1", "STATE 3").replace("1 31.0 60.0", "0 nan nan")
        self.adapter._receive((bad + " nan 0\n").encode())
        state = database.get_state("sensor.indoor_temperature", self.db)
        self.assertEqual((state["value"], state["attributes"]["temperature_source"]), (31, "sensor"))
        self.assertFalse(state["attributes"]["dht_valid"])


class LifecycleTests(unittest.TestCase):
    def test_unplug_and_failed_handle_close_do_not_kill_reconnect_loop(self):
        opened, disconnected = [], threading.Event()
        class BrokenPort(FakePort):
            def read(self, size): raise OSError("unplugged")
            def close(self): raise OSError("handle already gone")
        def factory(port, baud):
            opened.append(port)
            return BrokenPort()
        transport = SerialTransport("TEST", 115200, receive=lambda data: None, factory=factory,
                                    disconnected=disconnected.set)
        transport.start()
        self.assertTrue(disconnected.wait(1))
        deadline = time.monotonic() + 2
        while len(opened) < 2 and time.monotonic() < deadline: time.sleep(0.01)
        transport.close()
        self.assertGreaterEqual(len(opened), 2)
        self.assertFalse(transport.thread.is_alive())

    def test_transport_recovers_failed_open_then_stops_and_closes(self):
        received, closed, attempts = threading.Event(), threading.Event(), []
        class Port(FakePort):
            @property
            def in_waiting(self): return 3
            def read(self, size):
                if not received.is_set(): return b"abc"
                time.sleep(0.01); return b""
            def close(self): closed.set()
        def factory(port, baud):
            attempts.append((port, baud))
            if len(attempts) == 1: raise OSError("device missing")
            return Port()
        transport = SerialTransport("TEST", 115200, receive=lambda data: received.set(), factory=factory)
        transport.start()
        self.assertTrue(received.wait(2))
        transport.close()
        self.assertTrue(closed.is_set())
        self.assertIsNone(transport.serial)

    def test_same_frame_is_not_reinferred_or_given_a_new_timestamp(self):
        with tempfile.TemporaryDirectory() as directory:
            frames = [SerialCameraFrame(JPEG_BYTES, 1, 123.0)]
            calls = []
            worker = CameraDetectionWorker(Path(directory), fetch_frame=lambda: frames[0], detect_objects=None,
                                           detect_frame=lambda data: (calls.append(data) or [], data))
            first = worker.run_once()
            self.assertIs(worker.run_once(), first)
            self.assertEqual(len(calls), 1)
            self.assertEqual(first.captured_at, 123.0)
            frames[0] = SerialCameraFrame(JPEG_BYTES, 2, 126.0)
            self.assertEqual(worker.run_once().captured_at, 126.0)
            self.assertEqual(len(calls), 2)

    def test_config_rejects_same_com_port_and_selects_serial_without_fallback(self):
        with self.assertRaises(ValueError): Settings(serial_a_port="COM3", serial_b_port="com3")
        settings = Settings.from_env({"SMART_HOME_HARDWARE_BACKEND": "arduino", "SMART_HOME_CAMERA_BACKEND": "arduino"})
        runtime = AppResources(settings)
        self.assertEqual(type(runtime.camera).__name__, "SerialCameraClient")
        self.assertEqual(type(runtime.hardware_adapter).__name__, "ArduinoAdapter")
        self.assertEqual(runtime.camera.transport.baudrate, 2000000)


if __name__ == "__main__":
    unittest.main()
