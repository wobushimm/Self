import io
import json
import tempfile
import threading
import time
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch

from fastapi.testclient import TestClient
from pydantic import ValidationError

from app import database, services, vision
from app.config import Settings
from app.main import create_app
from app.runtime import AppResources
from tests.support import IsolatedAppTestCase, JPEG_BYTES, TestDetector


class ApplicationTests(unittest.TestCase):
    def test_frontend_modules_are_served_as_javascript(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            settings = Settings(db_path=root / "test.db", upload_dir=root / "uploads", preload_yolo=False)
            with TestClient(create_app(settings, detector=TestDetector())) as client:
                js_root = settings.static_dir / "js"
                assets = ["/static/js/" + path.relative_to(js_root).as_posix() for path in js_root.rglob("*.js")]
                self.assertIn("/static/js/main.js", assets)
                self.assertGreater(len(assets), 10)
                for path in assets:
                    with self.subTest(path=path):
                        response = client.get(path)
                        self.assertEqual(response.status_code, 200)
                        self.assertIn(response.headers["content-type"].split(";")[0],
                                      {"text/javascript", "application/javascript"})

    def test_existing_api_contract_is_preserved(self):
        contract = json.loads((Path(__file__).parent / "fixtures/api_contract.json").read_text(encoding="utf-8"))
        schema = create_app(Settings(preload_yolo=False)).openapi()
        new_paths = {"/api/hardware/status", "/api/hardware/commands/{command_id}", "/api/hardware/observations",
                     "/api/hardware/automation/{device}", "/api/hardware/keypad/password",
                     "/api/services/access/lock", "/api/services/access/unlock"}
        self.assertEqual(set(schema["paths"]), set(contract["paths"]) | new_paths)
        for path, methods in contract["paths"].items():
            self.assertEqual(set(schema["paths"][path]), set(methods))
            for method, operation in methods.items():
                for field in ["parameters", "requestBody", "responses"]:
                    self.assertEqual(schema["paths"][path][method].get(field), operation.get(field), (path, method, field))
        for name, definition in contract["schemas"].items():
            self.assertEqual(schema["components"]["schemas"][name], definition, name)
        self.assertEqual(set(schema["components"]["schemas"]) - set(contract["schemas"]), {"HardwareObservation", "JsonValue"})

    def test_applications_have_independent_data_upload_mounts_and_resources(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            a = Settings(db_path=root / "a.db", upload_dir=root / "a", runtime_dir=root / "runtime", preload_yolo=False)
            b = Settings(db_path=root / "b.db", upload_dir=root / "b", runtime_dir=root / "runtime", preload_yolo=False)
            app_a, app_b = create_app(a, detector=TestDetector()), create_app(b, detector=TestDetector())
            with TestClient(app_a) as first, TestClient(app_b) as second:
                self.assertEqual(first.post("/api/services/light/set", json={"power": "on", "brightness": 73}).status_code, 200)
                self.assertEqual(first.get("/api/states/light.living_room").json()["value"], "on")
                self.assertEqual(second.get("/api/states/light.living_room").json()["value"], "off")
                upload = first.post("/api/images/upload", files={"file": ("fixture.jpg", JPEG_BYTES, "image/jpeg")}).json()
                self.assertEqual(first.get(upload["file_url"]).content, JPEG_BYTES)
                self.assertEqual(second.get(upload["file_url"]).status_code, 404)
                self.assertNotEqual(app_a.state.resources.worker_dir, app_b.state.resources.worker_dir)
                self.assertIsNot(app_a.state.resources.detector, app_b.state.resources.detector)

    def test_requests_do_not_reinitialize_schema_and_startup_repairs_partial_seed(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            settings = Settings(db_path=root / "db.sqlite", upload_dir=root / "uploads", preload_yolo=False)
            database.init_db(settings.db_path)
            light = services.default_states()["light.living_room"]
            light["value"] = "on"
            database.upsert_state(settings.db_path, light)
            with TestClient(create_app(settings, detector=TestDetector())) as client:
                with patch.object(database, "init_db", side_effect=AssertionError("DDL during request")):
                    states = client.get("/api/states").json()["states"]
                    self.assertEqual(len(states), 7)
                    self.assertEqual(states["lock.door_access"]["value"], "unlocked")
                    self.assertEqual(states["light.living_room"]["value"], "on")
                    self.assertEqual(client.post("/api/sensors/temperature", json={"value": 25}).status_code, 200)

    def test_resource_shutdown_waits_for_worker_before_closing_client(self):
        camera = Mock()
        worker = Mock()
        worker.stop.return_value = False
        runtime = AppResources(Settings(preload_yolo=False), camera_client=camera, detector=TestDetector())
        runtime.camera_worker = worker
        with self.assertRaisesRegex(RuntimeError, "did not stop"):
            runtime.close()
        camera.close.assert_not_called()
        self.assertIs(runtime.camera_worker, worker)
        with self.assertRaisesRegex(RuntimeError, "stopping"):
            runtime.get_camera_worker()
        worker.stop.return_value = True
        runtime.close()
        runtime.close()
        camera.close.assert_called_once()
        with self.assertRaisesRegex(RuntimeError, "closed"):
            runtime.get_camera_worker()

    def test_cold_model_initialization_is_serialized(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "fake.pt"
            path.write_bytes(b"fixture")
            barrier = threading.Barrier(2)
            created, cache = [], {}

            class FakeModel:
                def __init__(self, model_path):
                    created.append(self)
                    time.sleep(0.03)

            def load():
                barrier.wait(timeout=2)
                return vision.load_yolo_model(path, FakeModel, cache=cache)

            with ThreadPoolExecutor(max_workers=2) as executor:
                first, second = executor.submit(load), executor.submit(load)
                self.assertIs(first.result(timeout=3), second.result(timeout=3))
            self.assertEqual(len(created), 1)


class SettingsTests(unittest.TestCase):
    def test_settings_validate_environment_before_resource_initialization(self):
        for env in [
            {"SMART_HOME_CAMERA_DETECTION_INTERVAL": "inf"}, {"SMART_HOME_CAMERA_DETECTION_INTERVAL": "0"},
            {"SMART_HOME_FACE_THRESHOLD": "NaN"}, {"SMART_HOME_FACE_BACKEND": "unsupported"},
            {"SMART_HOME_MAX_UPLOAD_BYTES": "-1"}, {"SMART_HOME_PRELOAD_YOLO": "typo"},
        ]:
            with self.subTest(env=env), self.assertRaises(ValidationError):
                Settings.from_env(env)

    def test_relative_paths_are_resolved_against_project_root(self):
        with tempfile.TemporaryDirectory() as temp:
            settings = Settings(project_root=Path(temp), db_path=Path("data/test.db"), runtime_dir=Path("runtime"))
            self.assertEqual(settings.db_path, Path(temp) / "data/test.db")
            self.assertEqual(settings.runtime_dir, Path(temp) / "runtime")
            self.assertFalse(Settings.from_env({"SMART_HOME_PRELOAD_YOLO": "false"}).preload_yolo)


class ImageStoreTests(IsolatedAppTestCase):
    def assert_no_saved_images(self):
        self.assertEqual(list(self.uploads.iterdir()), [])
        with database.db_session(self.db_path) as conn:
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM images").fetchone()[0], 0)

    def test_invalid_content_is_rejected_and_removed(self):
        response = self.client.post("/api/images/upload", files={"file": ("fake.jpg", b"not an image", "image/jpeg")})
        self.assertEqual(response.status_code, 400)
        self.assert_no_saved_images()

    def test_bytes_and_pixel_limits_are_enforced_without_orphans(self):
        store = self.runtime.image_store
        for field, value in [("max_bytes", 100), ("max_pixels", 100)]:
            with self.subTest(field=field), patch.object(store, field, value):
                response = self.client.post("/api/images/upload", files={"file": ("fixture.jpg", JPEG_BYTES, "image/jpeg")})
                self.assertEqual(response.status_code, 413)
                self.assert_no_saved_images()

    def test_database_failure_after_file_save_removes_staged_file(self):
        with patch.object(database, "add_image", side_effect=RuntimeError("write failure")):
            with self.assertRaises(RuntimeError):
                self.runtime.image_store.save_upload(io.BytesIO(JPEG_BYTES), "fixture.jpg")
        self.assert_no_saved_images()

    def test_failed_record_deletion_does_not_mask_a_registration_failure(self):
        with patch.object(self.runtime.faces, "extract_embedding", side_effect=RuntimeError("inference failed")), \
             patch.object(Path, "unlink", side_effect=OSError("locked file")), \
             self.assertLogs("app.image_store", level="ERROR"):
            with self.assertRaisesRegex(RuntimeError, "inference failed"):
                self.runtime.faces.register("Alice", "Owner", io.BytesIO(JPEG_BYTES), "fixture.jpg")
        with database.db_session(self.db_path) as conn:
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM face_people").fetchone()[0], 0)


if __name__ == "__main__":
    unittest.main()
