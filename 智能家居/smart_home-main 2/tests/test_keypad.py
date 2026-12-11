import tempfile
import threading
import time
import unittest
from pathlib import Path

from fastapi.testclient import TestClient

from app import database
from app.arduino import ArduinoAdapter
from app.config import Settings
from app.main import create_app
from app.runtime import AppResources
from app.schemas import KeypadPasswordChange
from tests.support import TestDetector
from tests.test_arduino import FakePort
from tests.test_serial_protocol import STATE


class KeypadTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.settings = Settings(db_path=self.root / "test.db", upload_dir=self.root / "uploads",
                                 runtime_dir=self.root / "runtime", hardware_backend="arduino", preload_yolo=False)
        self.adapter = ArduinoAdapter(self.settings.db_path, None)
        self.runtime = AppResources(self.settings, hardware_adapter=self.adapter, detector=TestDetector())
        self.client = TestClient(create_app(resources=self.runtime))
        self.client.__enter__()
        self.addCleanup(self.client.__exit__, None, None, None)
        self.runtime.dispatcher.stop()
        self.port = FakePort()
        self.adapter.transport.serial = self.port
        self.adapter._receive((STATE + "\n").encode())
        self.payload = {"old_password": "123456", "new_password": "000927"}

    def reply(self, suffix="OK"):
        self.port.write_hook = lambda data: self.adapter._receive(f"SH1 ACK {data.decode().split()[2]} {suffix}\n".encode())

    def assert_no_secrets(self, text):
        for pin in self.payload.values():
            self.assertNotIn(pin, text)

    def test_success_waits_for_ack_and_only_audits_metadata(self):
        self.reply()
        response = self.client.post("/api/hardware/keypad/password", json=self.payload)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["result"], "succeeded")
        self.assertEqual(response.headers["cache-control"], "no-store")
        self.assertTrue(self.port.writes[-1].endswith(b" PIN_CHANGE 123456:000927\n"))
        self.assertEqual(len(self.port.writes), 1)
        with database.db_session(self.settings.db_path) as conn:
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM control_commands").fetchone()[0], 0)
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM command_deliveries").fetchone()[0], 0)
            audit = conn.execute("SELECT value_json,attributes_json FROM state_history WHERE entity_id='keypad.password'").fetchall()
            self.assertEqual(len(audit), 1)
            self.assertEqual(audit[0]["value_json"], '"succeeded"')
            self.assert_no_secrets("\n".join(conn.iterdump()))
        for path in ("/api/states", "/api/history", "/api/hardware/status"):
            self.assert_no_secrets(self.client.get(path).text)
        self.assert_no_secrets(response.text)
        self.assert_no_secrets(repr(KeypadPasswordChange(**self.payload)))

    def test_errors_and_validation_never_echo_rejected_input(self):
        self.reply("ERR WRONG_PASSWORD")
        response = self.client.post("/api/hardware/keypad/password", json=self.payload)
        self.assertEqual(response.status_code, 409)
        self.assertIn("当前密码不正确", response.text)
        self.assert_no_secrets(response.text)
        initial_writes = len(self.port.writes)
        for invalid in ("short", 123456, "１２３４５６", "123456\n", None):
            response = self.client.post("/api/hardware/keypad/password", json={**self.payload, "new_password": invalid})
            self.assertEqual(response.status_code, 422)
            self.assert_no_secrets(response.text)
            if isinstance(invalid, str): self.assertNotIn(invalid, response.text)
        response = self.client.post("/api/hardware/keypad/password", content='{"old_password":"123456",bad')
        self.assertEqual(response.status_code, 422)
        self.assert_no_secrets(response.text)
        self.assertEqual(len(self.port.writes), initial_writes)
        response = self.client.post("/api/hardware/keypad/password", content="x" * 1100)
        self.assertEqual(response.status_code, 413)

    def test_storage_error_offline_and_old_firmware(self):
        for code, status in (("STORAGE", 503), ("INVALID", 409)):
            self.reply("ERR " + code)
            response = self.client.post("/api/hardware/keypad/password", json=self.payload)
            self.assertEqual(response.status_code, status)
            self.assert_no_secrets(response.text)
        self.adapter._disconnected()
        writes = len(self.port.writes)
        response = self.client.post("/api/hardware/keypad/password", json=self.payload)
        self.assertEqual(response.status_code, 503)
        self.assertEqual(len(self.port.writes), writes)

    def test_uncertainty_is_not_retried_or_logged_with_bytes(self):
        def broken(data):
            raise OSError(data.decode())
        self.port.write_hook = broken
        response = self.client.post("/api/hardware/keypad/password", json=self.payload)
        self.assertEqual(response.status_code, 504)
        self.assertIn("不会自动重试", response.text)
        self.assert_no_secrets(response.text)
        self.assertEqual(len(self.port.writes), 1)
        with database.db_session(self.settings.db_path) as conn:
            self.assert_no_secrets("\n".join(conn.iterdump()))
        # A transport timeout also sends at most once and releases the waiter.
        self.port.write_hook = None
        result = self.adapter.change_keypad_password("123456", "000927", timeout_seconds=0.01)
        self.assertEqual(result.status, "unknown")
        self.assertEqual(len(self.port.writes), 2)
        self.assertEqual(self.adapter.pending, {})

    def test_duplicate_submission_is_busy_and_disconnect_unblocks(self):
        results = []
        worker = threading.Thread(target=lambda: results.append(self.adapter.change_keypad_password("123456", "000927")))
        worker.start()
        try:
            deadline = time.monotonic() + 1
            while not self.port.writes and time.monotonic() < deadline: time.sleep(0.001)
            result = self.adapter.change_keypad_password("123456", "000927")
            self.assertEqual(result.error, "BUSY")
            self.adapter._disconnected()
        finally:
            worker.join(4)
        self.assertFalse(worker.is_alive())
        self.assertEqual(results[0].status, "unknown")
        self.assertEqual(len(self.port.writes), 1)

    def test_unexpected_adapter_exception_does_not_leak_into_logs(self):
        def broken(*args):
            raise RuntimeError("123456:000927")
        self.adapter.change_keypad_password = broken
        with self.assertLogs("app.keypad_service", level="WARNING") as logs:
            response = self.client.post("/api/hardware/keypad/password", json=self.payload)
        self.assertEqual(response.status_code, 504)
        self.assert_no_secrets(response.text + "\n".join(logs.output))


if __name__ == "__main__":
    unittest.main()
