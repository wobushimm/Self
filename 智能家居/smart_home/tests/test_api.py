import contextlib
import io
import os
import tempfile
import unittest
from pathlib import Path

from fastapi.testclient import TestClient

from app import database, main


class _FakeFaceEngine:
    def __init__(self, embeddings):
        self.embeddings = list(embeddings)
        self.seen_paths = []

    def extract_embedding(self, image_path):
        self.seen_paths.append(Path(image_path))
        return {
            "embedding": self.embeddings.pop(0),
            "face_bbox": [12, 18, 80, 96],
            "model": "fake-face",
        }


class SmartHomeApiRouteTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.temp_path = Path(self.temp_dir.name)
        self.original_db_path = database.DEFAULT_DB_PATH
        self.original_upload_dir = main.UPLOAD_DIR
        self.original_detect_objects = main.vision.detect_objects
        self.original_face_engine = main.FACE_ENGINE
        self.original_face_backend = os.environ.get("SMART_HOME_FACE_BACKEND")
        self.original_camera_module = getattr(main, "camera", None)
        self.had_camera_module = hasattr(main, "camera")
        main.reset_camera_detection_worker()
        database.DEFAULT_DB_PATH = self.temp_path / "test.db"
        main.UPLOAD_DIR = self.temp_path / "uploads"
        main.UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
        database.init_db(database.DEFAULT_DB_PATH)
        database.seed_default_states(database.DEFAULT_DB_PATH)
        self.client = TestClient(main.app)

    def tearDown(self):
        main.vision.detect_objects = self.original_detect_objects
        main.FACE_ENGINE = self.original_face_engine
        if self.had_camera_module:
            main.camera = self.original_camera_module
        elif hasattr(main, "camera"):
            delattr(main, "camera")
        main.reset_camera_detection_worker()
        main.UPLOAD_DIR = self.original_upload_dir
        if self.original_face_backend is None:
            os.environ.pop("SMART_HOME_FACE_BACKEND", None)
        else:
            os.environ["SMART_HOME_FACE_BACKEND"] = self.original_face_backend
        database.DEFAULT_DB_PATH = self.original_db_path
        self.temp_dir.cleanup()

    def test_camera_status_endpoint_returns_edge_status(self):
        fake_camera = type(
            "FakeCameraModule",
            (),
            {
                "get_camera_status": staticmethod(
                    lambda: {
                        "ok": True,
                        "connected": True,
                        "message": "Camera connected",
                        "last_frame_at": "2026-07-09T12:00:00+00:00",
                    }
                )
            },
        )
        main.camera = fake_camera

        response = self.client.get("/api/camera/status")

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["connected"])
        self.assertEqual(response.json()["message"], "Camera connected")

    def test_camera_frame_endpoint_returns_edge_jpeg(self):
        frame = type("Frame", (), {"content": b"jpeg-bytes", "media_type": "image/jpeg"})()
        fake_camera = type(
            "FakeCameraModule",
            (),
            {"fetch_camera_frame": staticmethod(lambda: frame)},
        )
        main.camera = fake_camera

        response = self.client.get("/api/camera/frame")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.content, b"jpeg-bytes")
        self.assertEqual(response.headers["content-type"], "image/jpeg")

    def test_camera_frame_can_be_submitted_for_face_registration(self):
        frame = type("Frame", (), {"content": b"camera-jpeg", "media_type": "image/jpeg"})()
        fake_camera = type(
            "FakeCameraModule",
            (),
            {"fetch_camera_frame": staticmethod(lambda: frame)},
        )
        main.camera = fake_camera
        main.FACE_ENGINE = _FakeFaceEngine([[1, 0, 0]])

        captured = self.client.get("/api/camera/frame")
        registered = self.client.post(
            "/api/access/faces/register",
            data={"person_name": "Alice", "role": "Owner"},
            files={
                "file": (
                    "camera-frame.jpg",
                    captured.content,
                    captured.headers["content-type"],
                )
            },
        )

        self.assertEqual(captured.status_code, 200)
        self.assertEqual(registered.status_code, 200)
        payload = registered.json()
        self.assertEqual(payload["person"]["person_name"], "Alice")
        self.assertEqual(payload["embedding"]["model"], "fake-face")
        image = database.get_image(database.DEFAULT_DB_PATH, payload["image_id"])
        self.assertEqual(Path(image["file_path"]).read_bytes(), b"camera-jpeg")
        self.assertEqual(database.list_active_face_embeddings(database.DEFAULT_DB_PATH)[0]["embedding"], [1, 0, 0])

    def test_camera_detected_frame_endpoint_returns_latest_worker_frame(self):
        detected = type(
            "DetectedFrame",
            (),
            {"content": b"annotated-jpeg", "media_type": "image/jpeg"},
        )()

        class FakeDetectionWorker:
            def __init__(self):
                self.started = False

            def ensure_running(self):
                self.started = True

            def latest_frame(self):
                return detected

        worker = FakeDetectionWorker()
        main.CAMERA_DETECTION_WORKER = worker

        response = self.client.get("/api/camera/detected-frame")

        self.assertEqual(response.status_code, 200)
        self.assertTrue(worker.started)
        self.assertEqual(response.content, b"annotated-jpeg")
        self.assertEqual(response.headers["content-type"], "image/jpeg")

    def test_camera_detections_endpoint_returns_latest_worker_detections(self):
        detected = type(
            "DetectedFrame",
            (),
            {
                "content": b"annotated-jpeg",
                "media_type": "image/jpeg",
                "detections": [{"label": "drone", "confidence": 0.91, "bbox": [1, 2, 3, 4]}],
                "updated_at": 123.0,
            },
        )()

        class FakeDetectionWorker:
            def __init__(self):
                self.started = False

            def ensure_running(self):
                self.started = True

            def latest_frame(self):
                return detected

            def last_error(self):
                return None

        worker = FakeDetectionWorker()
        main.CAMERA_DETECTION_WORKER = worker

        response = self.client.get("/api/camera/detections")

        self.assertEqual(response.status_code, 200)
        self.assertTrue(worker.started)
        payload = response.json()
        self.assertTrue(payload["ready"])
        self.assertEqual(payload["detections"][0]["label"], "drone")
        self.assertEqual(payload["updated_at"], 123.0)

    def test_camera_detected_frame_endpoint_falls_back_to_raw_frame_until_detection_finishes(self):
        frame = type("Frame", (), {"content": b"raw-jpeg", "media_type": "image/jpeg"})()
        fake_camera = type(
            "FakeCameraModule",
            (),
            {"fetch_camera_frame": staticmethod(lambda: frame)},
        )

        class FakeDetectionWorker:
            def ensure_running(self):
                pass

            def latest_frame(self):
                return None

        main.camera = fake_camera
        main.CAMERA_DETECTION_WORKER = FakeDetectionWorker()

        response = self.client.get("/api/camera/detected-frame")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.content, b"raw-jpeg")
        self.assertEqual(response.headers["content-type"], "image/jpeg")

    def test_camera_detected_frame_endpoint_does_not_serve_stale_frame_after_worker_error(self):
        detected = type(
            "DetectedFrame",
            (),
            {"content": b"old-annotated-jpeg", "media_type": "image/jpeg"},
        )()

        def raise_edge_down():
            raise RuntimeError("edge down")

        fake_camera = type(
            "FakeCameraModule",
            (),
            {"fetch_camera_frame": staticmethod(raise_edge_down)},
        )

        class FakeDetectionWorker:
            def ensure_running(self):
                pass

            def latest_frame(self):
                return detected

            def last_error(self):
                return "Cannot read frame from camera"

        main.camera = fake_camera
        main.CAMERA_DETECTION_WORKER = FakeDetectionWorker()

        response = self.client.get("/api/camera/detected-frame")

        self.assertEqual(response.status_code, 503)
        self.assertIn("edge down", response.json()["detail"])

    def test_preload_yolo_model_loads_weights_without_blocking_startup_on_missing_model(self):
        calls = []
        original_load_yolo_model = main.vision.load_yolo_model

        def fake_load_yolo_model():
            calls.append("load")

        main.vision.load_yolo_model = fake_load_yolo_model
        try:
            main.preload_yolo_model()
        finally:
            main.vision.load_yolo_model = original_load_yolo_model

        self.assertEqual(calls, ["load"])

        def raise_missing_model():
            raise main.vision.YoloModelNotFound("missing model")

        main.vision.load_yolo_model = raise_missing_model
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                main.preload_yolo_model()
        finally:
            main.vision.load_yolo_model = original_load_yolo_model

    def test_shutdown_stops_camera_detection_worker(self):
        class FakeDetectionWorker:
            def __init__(self):
                self.stopped = False

            def stop(self):
                self.stopped = True

        worker = FakeDetectionWorker()
        main.CAMERA_DETECTION_WORKER = worker

        main.shutdown()

        self.assertTrue(worker.stopped)
        self.assertIsNone(main.CAMERA_DETECTION_WORKER)

    def test_camera_analyze_object_mode_fetches_frame_and_records_detection(self):
        frame = type("Frame", (), {"content": b"camera-jpeg", "media_type": "image/jpeg"})()
        fake_camera = type(
            "FakeCameraModule",
            (),
            {"fetch_camera_frame": staticmethod(lambda: frame)},
        )
        main.camera = fake_camera

        def fake_detect_objects(image_path, annotated_image_path=None):
            self.assertTrue(Path(image_path).exists())
            self.assertEqual(Path(image_path).read_bytes(), b"camera-jpeg")
            if annotated_image_path is not None:
                Path(annotated_image_path).write_bytes(b"annotated camera image")
            return [{"label": "drone", "confidence": 0.93, "bbox": [1, 2, 30, 40]}]

        main.vision.detect_objects = fake_detect_objects

        response = self.client.post("/api/camera/analyze", json={"mode": "object"})

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload["mode"], "object")
        self.assertEqual(payload["object_detection"]["detections"][0]["label"], "drone")
        detections = database.list_detections(database.DEFAULT_DB_PATH, payload["image_id"])
        self.assertEqual(detections[0]["confidence"], 0.93)

    def test_camera_upload_analyze_face_mode_recognizes_uploaded_photo(self):
        person_id = database.add_face_person(database.DEFAULT_DB_PATH, "Alice", "Owner")
        database.add_face_embedding(
            database.DEFAULT_DB_PATH,
            person_id,
            [1, 0, 0],
            "fake-face",
            [12, 18, 80, 96],
        )
        main.FACE_ENGINE = _FakeFaceEngine([[1, 0, 0]])

        response = self.client.post(
            "/api/camera/upload-analyze",
            data={"mode": "face"},
            files={"file": ("face.jpg", b"fake image bytes", "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload["mode"], "face")
        self.assertTrue(payload["face_access"]["result"]["authorized"])
        self.assertEqual(payload["face_access"]["result"]["person_name"], "Alice")

    def test_lock_endpoint_is_available(self):
        matching_routes = [
            route
            for route in main.app.routes
            if getattr(route, "path", None) == "/api/services/lock/lock"
        ]

        self.assertTrue(matching_routes)
        self.assertIn("POST", matching_routes[0].methods)

    def test_opening_control_endpoint_updates_window_from_gui(self):
        response = self.client.post(
            "/api/services/opening/set",
            json={"kind": "window", "value": "open"},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload["state"]["entity_id"], "binary_sensor.window")
        self.assertEqual(payload["state"]["value"], "open")
        history = database.list_history(database.DEFAULT_DB_PATH)
        self.assertEqual(history[0]["entity_id"], "binary_sensor.window")
        self.assertEqual(history[0]["source"], "gui")

    def test_opening_control_rejects_opening_locked_door(self):
        response = self.client.post(
            "/api/services/opening/set",
            json={"kind": "door", "value": "open"},
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn("unlock the door", response.json()["detail"])

    def test_upload_rejects_non_image_extension(self):
        response = self.client.post(
            "/api/images/upload",
            files={"file": ("demo.html", b"<script>alert(1)</script>", "text/html")},
        )

        self.assertEqual(response.status_code, 400)
        self.assertIn("Only image files", response.json()["detail"])

    def test_upload_sanitizes_filename(self):
        response = self.client.post(
            "/api/images/upload",
            files={"file": ('bad<>:"|?*.jpg', b"fake image bytes", "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["filename"], "bad_______.jpg")

    def test_upload_and_detect_records_yolo_results(self):
        def fake_detect_objects(image_path, annotated_image_path=None):
            self.assertTrue(Path(image_path).exists())
            if annotated_image_path is not None:
                Path(annotated_image_path).write_bytes(b"annotated image")
            return [{"label": "drone", "confidence": 0.94, "bbox": [1, 2, 3, 4]}]

        main.vision.detect_objects = fake_detect_objects

        upload_response = self.client.post(
            "/api/images/upload",
            files={"file": ("drone.jpg", b"fake image bytes", "image/jpeg")},
        )
        self.assertEqual(upload_response.status_code, 200)
        image_id = upload_response.json()["image_id"]

        detect_response = self.client.post("/api/vision/detect", json={"image_id": image_id})

        self.assertEqual(detect_response.status_code, 200)
        payload = detect_response.json()
        self.assertEqual(payload["detections"][0]["label"], "drone")
        self.assertEqual(payload["model"], "models/yolo/best.pt")
        self.assertTrue(payload["annotated_image_url"].startswith("/uploads/"))
        annotated_name = payload["annotated_image_url"].removeprefix("/uploads/")
        self.assertTrue((main.UPLOAD_DIR / annotated_name).exists())
        detections = database.list_detections(database.DEFAULT_DB_PATH, image_id)
        self.assertEqual(detections[0]["bbox"], [1, 2, 3, 4])

    def test_detect_omits_annotated_url_when_no_file_was_saved(self):
        def fake_detect_objects(_image_path, annotated_image_path=None):
            self.assertIsNotNone(annotated_image_path)
            return []

        main.vision.detect_objects = fake_detect_objects
        image_path = main.UPLOAD_DIR / "empty.jpg"
        image_path.write_bytes(b"fake image bytes")
        image_id = database.add_image(database.DEFAULT_DB_PATH, "empty.jpg", str(image_path))

        response = self.client.post("/api/vision/detect", json={"image_id": image_id})

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["detections"], [])
        self.assertNotIn("annotated_image_url", response.json())

    def test_detect_requires_image_id(self):
        response = self.client.post("/api/vision/detect", json={})

        self.assertEqual(response.status_code, 422)

    def test_detect_reports_missing_yolo_model(self):
        def raise_missing_model(_image_path, annotated_image_path=None):
            raise main.vision.YoloModelNotFound("YOLO model not found at models/yolo/best.pt")

        main.vision.detect_objects = raise_missing_model
        image_path = main.UPLOAD_DIR / "frame.jpg"
        image_path.write_bytes(b"fake image bytes")
        image_id = database.add_image(database.DEFAULT_DB_PATH, "frame.jpg", str(image_path))

        response = self.client.post("/api/vision/detect", json={"image_id": image_id})

        self.assertEqual(response.status_code, 503)
        self.assertIn("YOLO model not found", response.json()["detail"])

    def test_detect_rejects_image_path_outside_uploads(self):
        image_path = self.temp_path / "outside.jpg"
        image_path.write_bytes(b"fake image bytes")
        image_id = database.add_image(database.DEFAULT_DB_PATH, "outside.jpg", str(image_path))

        response = self.client.post("/api/vision/detect", json={"image_id": image_id})

        self.assertEqual(response.status_code, 400)
        self.assertIn("outside upload directory", response.json()["detail"])

    def test_register_face_endpoint_records_person_and_embedding(self):
        main.FACE_ENGINE = _FakeFaceEngine([[1, 0, 0]])

        response = self.client.post(
            "/api/access/faces/register",
            data={"person_name": "Alice", "role": "Owner"},
            files={"file": ("alice.jpg", b"fake image bytes", "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload["person"]["person_name"], "Alice")
        self.assertEqual(payload["person"]["role"], "Owner")
        self.assertEqual(payload["embedding"]["model"], "fake-face")
        people = database.list_face_people(database.DEFAULT_DB_PATH)
        embeddings = database.list_active_face_embeddings(database.DEFAULT_DB_PATH)
        self.assertEqual(people[0]["person_name"], "Alice")
        self.assertEqual(embeddings[0]["embedding"], [1, 0, 0])

    def test_delete_registered_face_removes_person_embedding_and_registration_file(self):
        main.FACE_ENGINE = _FakeFaceEngine([[1, 0, 0]])
        registered = self.client.post(
            "/api/access/faces/register",
            data={"person_name": "Alice", "role": "Owner"},
            files={"file": ("alice.jpg", b"fake image bytes", "image/jpeg")},
        ).json()
        image = database.get_image(database.DEFAULT_DB_PATH, registered["image_id"])

        response = self.client.delete(f"/api/access/faces/{registered['person']['id']}")

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertTrue(payload["ok"])
        self.assertEqual(payload["deleted_person"]["person_name"], "Alice")
        self.assertTrue(payload["deleted_image"]["file_deleted"])
        self.assertFalse(Path(image["file_path"]).exists())
        self.assertEqual(database.list_face_people(database.DEFAULT_DB_PATH), [])
        self.assertEqual(database.list_active_face_embeddings(database.DEFAULT_DB_PATH), [])
        self.assertIsNone(database.get_image(database.DEFAULT_DB_PATH, registered["image_id"]))

        main.FACE_ENGINE = _FakeFaceEngine([[1, 0, 0]])
        recognize = self.client.post(
            "/api/access/face-recognize",
            files={"file": ("door.jpg", b"fake image bytes", "image/jpeg")},
        )

        self.assertFalse(recognize.json()["result"]["authorized"])
        self.assertIn("no registered faces", recognize.json()["result"]["message"])

    def test_delete_registered_face_returns_404_for_unknown_person(self):
        response = self.client.delete("/api/access/faces/999")

        self.assertEqual(response.status_code, 404)

    def test_delete_registered_face_succeeds_when_registration_file_is_missing(self):
        main.FACE_ENGINE = _FakeFaceEngine([[1, 0, 0]])
        registered = self.client.post(
            "/api/access/faces/register",
            data={"person_name": "Alice", "role": "Owner"},
            files={"file": ("alice.jpg", b"fake image bytes", "image/jpeg")},
        ).json()
        image = database.get_image(database.DEFAULT_DB_PATH, registered["image_id"])
        Path(image["file_path"]).unlink()

        response = self.client.delete(f"/api/access/faces/{registered['person']['id']}")

        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.json()["deleted_image"]["file_deleted"])

    def test_delete_registered_face_keeps_file_outside_upload_directory(self):
        outside_file = self.temp_path / "outside.jpg"
        outside_file.write_bytes(b"outside image bytes")
        image_id = database.add_image(database.DEFAULT_DB_PATH, "outside.jpg", str(outside_file))
        person_id = database.add_face_person(database.DEFAULT_DB_PATH, "Alice", "Owner", image_id)

        response = self.client.delete(f"/api/access/faces/{person_id}")

        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.json()["deleted_image"]["file_deleted"])
        self.assertTrue(outside_file.exists())
        self.assertIsNone(database.get_image(database.DEFAULT_DB_PATH, image_id))

    def test_register_face_reports_unsupported_backend_as_503(self):
        os.environ["SMART_HOME_FACE_BACKEND"] = "unsupported"
        main.FACE_ENGINE = None

        response = self.client.post(
            "/api/access/faces/register",
            data={"person_name": "Alice", "role": "Owner"},
            files={"file": ("alice.jpg", b"fake image bytes", "image/jpeg")},
        )

        self.assertEqual(response.status_code, 503)
        self.assertIn("Unsupported SMART_HOME_FACE_BACKEND", response.json()["detail"])

    def test_face_recognize_upload_unlocks_when_registered_face_matches(self):
        person_id = database.add_face_person(database.DEFAULT_DB_PATH, "Alice", "Owner")
        database.add_face_embedding(
            database.DEFAULT_DB_PATH,
            person_id,
            [1, 0, 0],
            "fake-face",
            [12, 18, 80, 96],
        )
        main.FACE_ENGINE = _FakeFaceEngine([[0.99, 0.01, 0]])

        response = self.client.post(
            "/api/access/face-recognize",
            files={"file": ("door.jpg", b"fake image bytes", "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertTrue(payload["result"]["authorized"])
        self.assertEqual(payload["result"]["person_name"], "Alice")
        self.assertTrue(payload["result"]["lock_changed"])
        self.assertEqual(database.get_state("lock.front_door")["value"], "unlocked")
        logs = database.list_face_logs(database.DEFAULT_DB_PATH)
        self.assertEqual(logs[0]["matched_person_id"], person_id)
        self.assertGreater(logs[0]["similarity"], logs[0]["threshold"])

    def test_face_recognize_rejects_when_no_registered_face_matches(self):
        person_id = database.add_face_person(database.DEFAULT_DB_PATH, "Alice", "Owner")
        database.add_face_embedding(
            database.DEFAULT_DB_PATH,
            person_id,
            [1, 0, 0],
            "fake-face",
            [12, 18, 80, 96],
        )
        main.FACE_ENGINE = _FakeFaceEngine([[0, 1, 0]])

        response = self.client.post(
            "/api/access/face-recognize",
            files={"file": ("door.jpg", b"fake image bytes", "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertFalse(payload["result"]["authorized"])
        self.assertEqual(payload["result"]["person_name"], "Unknown")
        self.assertFalse(payload["result"]["lock_changed"])
        self.assertEqual(database.get_state("lock.front_door")["value"], "locked")


if __name__ == "__main__":
    unittest.main()
