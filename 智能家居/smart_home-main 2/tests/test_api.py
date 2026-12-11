from tests.support import IsolatedAppTestCase, JPEG_BYTES
from app.errors import AppError
import contextlib
import io
import os
import tempfile
import unittest
from pathlib import Path

from fastapi.testclient import TestClient

from app import database, face, vision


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


class SmartHomeApiRouteTests(IsolatedAppTestCase):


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
        self.runtime.camera = fake_camera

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
        self.runtime.camera = fake_camera

        response = self.client.get("/api/camera/frame")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.content, b"jpeg-bytes")
        self.assertEqual(response.headers["content-type"], "image/jpeg")

    def test_camera_frame_can_be_submitted_for_face_registration(self):
        frame = type("Frame", (), {"content": JPEG_BYTES, "media_type": "image/jpeg"})()
        fake_camera = type(
            "FakeCameraModule",
            (),
            {"fetch_camera_frame": staticmethod(lambda: frame)},
        )
        self.runtime.camera = fake_camera
        self.runtime.face_engine = _FakeFaceEngine([[1, 0, 0]])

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
        image = database.get_image(self.db_path, payload["image_id"])
        self.assertEqual(Path(image["file_path"]).read_bytes(), JPEG_BYTES)
        self.assertEqual(database.list_active_face_embeddings(self.db_path)[0]["embedding"], [1, 0, 0])

    def test_camera_detected_frame_endpoint_returns_latest_worker_frame(self):
        detected = type(
            "DetectedFrame",
            (),
            {"content": b"annotated-jpeg", "media_type": "image/jpeg"},
        )()

        class FakeDetectionWorker:
            def stop(self):
                return True

            def last_error(self):
                return None

            def __init__(self):
                self.started = False

            def ensure_running(self):
                self.started = True

            def latest_frame(self):
                return detected

        worker = FakeDetectionWorker()
        self.runtime.camera_worker = worker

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
            def stop(self):
                return True

            def last_error(self):
                return None

            def __init__(self):
                self.started = False

            def ensure_running(self):
                self.started = True

            def latest_frame(self):
                return detected

            def last_error(self):
                return None

        worker = FakeDetectionWorker()
        self.runtime.camera_worker = worker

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
            def stop(self):
                return True

            def last_error(self):
                return None

            def ensure_running(self):
                pass

            def latest_frame(self):
                return None

        self.runtime.camera = fake_camera
        self.runtime.camera_worker = FakeDetectionWorker()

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
            def stop(self):
                return True

            def last_error(self):
                return None

            def ensure_running(self):
                pass

            def latest_frame(self):
                return detected

            def last_error(self):
                return "Cannot read frame from camera"

        self.runtime.camera = fake_camera
        self.runtime.camera_worker = FakeDetectionWorker()

        response = self.client.get("/api/camera/detected-frame")

        self.assertEqual(response.status_code, 503)
        self.assertIn("edge down", response.json()["detail"])

    def test_preload_yolo_model_loads_weights_without_blocking_startup_on_missing_model(self):
        calls = []
        original_load_yolo_model = self.runtime.detector.preload

        def fake_load_yolo_model():
            calls.append("load")

        self.runtime.detector.preload = fake_load_yolo_model
        try:
            self.runtime.preload_yolo()
        finally:
            self.runtime.detector.preload = original_load_yolo_model

        self.assertEqual(calls, ["load"])

        def raise_missing_model():
            raise vision.YoloModelNotFound("missing model")

        self.runtime.detector.preload = raise_missing_model
        try:
            with self.assertLogs("app.runtime", level="WARNING"):
                self.runtime.preload_yolo()
        finally:
            self.runtime.detector.preload = original_load_yolo_model

    def test_shutdown_stops_camera_detection_worker(self):
        class FakeDetectionWorker:
            def stop(self):
                return True

            def last_error(self):
                return None

            def __init__(self):
                self.stopped = False

            def stop(self):
                self.stopped = True

        worker = FakeDetectionWorker()
        self.runtime.camera_worker = worker

        self.runtime.close()

        self.assertTrue(worker.stopped)
        self.assertIsNone(self.runtime.camera_worker)

    def test_camera_analyze_object_mode_fetches_frame_and_records_detection(self):
        frame = type("Frame", (), {"content": JPEG_BYTES, "media_type": "image/jpeg"})()
        fake_camera = type(
            "FakeCameraModule",
            (),
            {"fetch_camera_frame": staticmethod(lambda: frame)},
        )
        self.runtime.camera = fake_camera

        def fake_detect_objects(image_path, annotated_image_path=None):
            self.assertTrue(Path(image_path).exists())
            self.assertEqual(Path(image_path).read_bytes(), JPEG_BYTES)
            if annotated_image_path is not None:
                Path(annotated_image_path).write_bytes(b"annotated camera image")
            return [{"label": "drone", "confidence": 0.93, "bbox": [1, 2, 30, 40]}]

        self.runtime.detector.detect_objects = fake_detect_objects

        response = self.client.post("/api/camera/analyze", json={"mode": "object"})

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload["mode"], "object")
        self.assertEqual(payload["object_detection"]["detections"][0]["label"], "drone")
        detections = database.list_detections(self.db_path, payload["image_id"])
        self.assertEqual(detections[0]["confidence"], 0.93)

    def test_camera_upload_analyze_face_mode_recognizes_uploaded_photo(self):
        person_id = database.add_face_person(self.db_path, "Alice", "Owner")
        database.add_face_embedding(
            self.db_path,
            person_id,
            [1, 0, 0],
            "fake-face",
            [12, 18, 80, 96],
        )
        self.runtime.face_engine = _FakeFaceEngine([[1, 0, 0]])

        response = self.client.post(
            "/api/camera/upload-analyze",
            data={"mode": "face"},
            files={"file": ("face.jpg", JPEG_BYTES, "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload["mode"], "face")
        self.assertTrue(payload["face_access"]["result"]["authorized"])
        self.assertEqual(payload["face_access"]["result"]["person_name"], "Alice")

    def test_lock_endpoint_is_available(self):
        matching_routes = [
            route
            for route in self.application.routes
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
        history = database.list_history(self.db_path)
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
            files={"file": ('bad<>:"|?*.jpg', JPEG_BYTES, "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["filename"], "bad_______.jpg")

    def test_upload_and_detect_records_yolo_results(self):
        def fake_detect_objects(image_path, annotated_image_path=None):
            self.assertTrue(Path(image_path).exists())
            if annotated_image_path is not None:
                Path(annotated_image_path).write_bytes(b"annotated image")
            return [{"label": "drone", "confidence": 0.94, "bbox": [1, 2, 3, 4]}]

        self.runtime.detector.detect_objects = fake_detect_objects

        upload_response = self.client.post(
            "/api/images/upload",
            files={"file": ("drone.jpg", JPEG_BYTES, "image/jpeg")},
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
        self.assertTrue((self.uploads / annotated_name).exists())
        detections = database.list_detections(self.db_path, image_id)
        self.assertEqual(detections[0]["bbox"], [1, 2, 3, 4])

    def test_detect_omits_annotated_url_when_no_file_was_saved(self):
        def fake_detect_objects(_image_path, annotated_image_path=None):
            self.assertIsNotNone(annotated_image_path)
            return []

        self.runtime.detector.detect_objects = fake_detect_objects
        image_path = self.uploads / "empty.jpg"
        image_path.write_bytes(JPEG_BYTES)
        image_id = database.add_image(self.db_path, "empty.jpg", str(image_path))

        response = self.client.post("/api/vision/detect", json={"image_id": image_id})

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["detections"], [])
        self.assertNotIn("annotated_image_url", response.json())

    def test_detect_requires_image_id(self):
        response = self.client.post("/api/vision/detect", json={})

        self.assertEqual(response.status_code, 422)

    def test_detect_reports_missing_yolo_model(self):
        def raise_missing_model(_image_path, annotated_image_path=None):
            raise vision.YoloModelNotFound("YOLO model not found at models/yolo/best.pt")

        self.runtime.detector.detect_objects = raise_missing_model
        image_path = self.uploads / "frame.jpg"
        image_path.write_bytes(JPEG_BYTES)
        image_id = database.add_image(self.db_path, "frame.jpg", str(image_path))

        response = self.client.post("/api/vision/detect", json={"image_id": image_id})

        self.assertEqual(response.status_code, 503)
        self.assertIn("YOLO model not found", response.json()["detail"])

    def test_detect_rejects_image_path_outside_uploads(self):
        image_path = self.temp_path / "outside.jpg"
        image_path.write_bytes(JPEG_BYTES)
        image_id = database.add_image(self.db_path, "outside.jpg", str(image_path))

        response = self.client.post("/api/vision/detect", json={"image_id": image_id})

        self.assertEqual(response.status_code, 400)
        self.assertIn("outside upload directory", response.json()["detail"])

    def test_register_face_endpoint_records_person_and_embedding(self):
        self.runtime.face_engine = _FakeFaceEngine([[1, 0, 0]])

        response = self.client.post(
            "/api/access/faces/register",
            data={"person_name": "Alice", "role": "Owner"},
            files={"file": ("alice.jpg", JPEG_BYTES, "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload["person"]["person_name"], "Alice")
        self.assertEqual(payload["person"]["role"], "Owner")
        self.assertEqual(payload["embedding"]["model"], "fake-face")
        people = database.list_face_people(self.db_path)
        embeddings = database.list_active_face_embeddings(self.db_path)
        self.assertEqual(people[0]["person_name"], "Alice")
        self.assertEqual(embeddings[0]["embedding"], [1, 0, 0])

    def test_delete_registered_face_removes_person_embedding_and_registration_file(self):
        self.runtime.face_engine = _FakeFaceEngine([[1, 0, 0]])
        registered = self.client.post(
            "/api/access/faces/register",
            data={"person_name": "Alice", "role": "Owner"},
            files={"file": ("alice.jpg", JPEG_BYTES, "image/jpeg")},
        ).json()
        image = database.get_image(self.db_path, registered["image_id"])

        response = self.client.delete(f"/api/access/faces/{registered['person']['id']}")

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertTrue(payload["ok"])
        self.assertEqual(payload["deleted_person"]["person_name"], "Alice")
        self.assertTrue(payload["deleted_image"]["file_deleted"])
        self.assertFalse(Path(image["file_path"]).exists())
        self.assertEqual(database.list_face_people(self.db_path), [])
        self.assertEqual(database.list_active_face_embeddings(self.db_path), [])
        self.assertIsNone(database.get_image(self.db_path, registered["image_id"]))

        self.runtime.face_engine = _FakeFaceEngine([[1, 0, 0]])
        recognize = self.client.post(
            "/api/access/face-recognize",
            files={"file": ("door.jpg", JPEG_BYTES, "image/jpeg")},
        )

        self.assertFalse(recognize.json()["result"]["authorized"])
        self.assertIn("no registered faces", recognize.json()["result"]["message"])

    def test_delete_registered_face_returns_404_for_unknown_person(self):
        response = self.client.delete("/api/access/faces/999")

        self.assertEqual(response.status_code, 404)

    def test_delete_registered_face_succeeds_when_registration_file_is_missing(self):
        self.runtime.face_engine = _FakeFaceEngine([[1, 0, 0]])
        registered = self.client.post(
            "/api/access/faces/register",
            data={"person_name": "Alice", "role": "Owner"},
            files={"file": ("alice.jpg", JPEG_BYTES, "image/jpeg")},
        ).json()
        image = database.get_image(self.db_path, registered["image_id"])
        Path(image["file_path"]).unlink()

        response = self.client.delete(f"/api/access/faces/{registered['person']['id']}")

        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.json()["deleted_image"]["file_deleted"])

    def test_delete_registered_face_keeps_file_outside_upload_directory(self):
        outside_file = self.temp_path / "outside.jpg"
        outside_file.write_bytes(b"outside image bytes")
        image_id = database.add_image(self.db_path, "outside.jpg", str(outside_file))
        person_id = database.add_face_person(self.db_path, "Alice", "Owner", image_id)

        response = self.client.delete(f"/api/access/faces/{person_id}")

        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.json()["deleted_image"]["file_deleted"])
        self.assertTrue(outside_file.exists())
        self.assertIsNone(database.get_image(self.db_path, image_id))

    def test_register_face_reports_unavailable_engine_as_503(self):
        class UnavailableEngine:
            def extract_embedding(self, path):
                raise face.FaceDependencyMissing("Unsupported SMART_HOME_FACE_BACKEND")
        self.runtime.face_engine = UnavailableEngine()
        response = self.client.post("/api/access/faces/register", data={"person_name": "Alice"},
                                    files={"file": ("alice.jpg", JPEG_BYTES, "image/jpeg")})
        self.assertEqual(response.status_code, 503)
        self.assertIn("Unsupported SMART_HOME_FACE_BACKEND", response.json()["detail"])

    def test_face_recognize_upload_unlocks_when_registered_face_matches(self):
        person_id = database.add_face_person(self.db_path, "Alice", "Owner")
        database.add_face_embedding(
            self.db_path,
            person_id,
            [1, 0, 0],
            "fake-face",
            [12, 18, 80, 96],
        )
        self.runtime.face_engine = _FakeFaceEngine([[0.99, 0.01, 0]])

        response = self.client.post(
            "/api/access/face-recognize",
            files={"file": ("door.jpg", JPEG_BYTES, "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertTrue(payload["result"]["authorized"])
        self.assertEqual(payload["result"]["person_name"], "Alice")
        self.assertTrue(payload["result"]["lock_changed"])
        self.assertEqual(database.get_state("lock.front_door", self.db_path)["value"], "unlocked")
        logs = database.list_face_logs(self.db_path)
        self.assertEqual(logs[0]["matched_person_id"], person_id)
        self.assertGreater(logs[0]["similarity"], logs[0]["threshold"])

    def test_face_recognize_rejects_when_no_registered_face_matches(self):
        person_id = database.add_face_person(self.db_path, "Alice", "Owner")
        database.add_face_embedding(
            self.db_path,
            person_id,
            [1, 0, 0],
            "fake-face",
            [12, 18, 80, 96],
        )
        self.runtime.face_engine = _FakeFaceEngine([[0, 1, 0]])

        response = self.client.post(
            "/api/access/face-recognize",
            files={"file": ("door.jpg", JPEG_BYTES, "image/jpeg")},
        )

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertFalse(payload["result"]["authorized"])
        self.assertEqual(payload["result"]["person_name"], "Unknown")
        self.assertFalse(payload["result"]["lock_changed"])
        self.assertEqual(database.get_state("lock.front_door", self.db_path)["value"], "locked")

    def test_access_lock_persists_records_history_and_blocks_gui_door_servo(self):
        response = self.client.post("/api/services/access/lock")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["state"]["value"], "locked")
        self.assertTrue(response.json()["state"]["attributes"]["keypad_bypass"])
        self.assertEqual(database.get_state("lock.door_access", self.db_path)["value"], "locked")
        self.assertFalse(self.client.post("/api/services/access/lock").json()["changed"])
        commands = database.list_commands(self.db_path)
        for path in ("/api/services/lock/unlock", "/api/services/lock/lock"):
            blocked = self.client.post(path)
            self.assertEqual(blocked.status_code, 409)
            self.assertIn("Door access is locked", blocked.json()["detail"])
        self.assertEqual(database.list_commands(self.db_path), commands)
        history = self.client.get("/api/history", params={"entity_id": "lock.door_access"}).json()
        self.assertEqual([item["value"] for item in history["history"]], ["locked"])
        self.assertEqual(self.client.post("/api/services/access/unlock").json()["state"]["value"], "unlocked")
        self.assertEqual(self.client.post("/api/services/lock/unlock").status_code, 200)

    def test_access_lock_prevents_face_unlock_and_stranger_servo_close(self):
        person_id = database.add_face_person(self.db_path, "Alice", "Owner")
        database.add_face_embedding(self.db_path, person_id, [1, 0, 0], "fake-face", [12, 18, 80, 96])
        self.client.post("/api/services/access/lock")
        self.runtime.face_engine = _FakeFaceEngine([[0.99, 0.01, 0], [0, 1, 0]])
        allowed = self.client.post("/api/access/face-recognize", files={"file": ("door.jpg", JPEG_BYTES, "image/jpeg")}).json()
        self.assertTrue(allowed["result"]["authorized"])
        self.assertTrue(allowed["result"]["access_locked"])
        self.assertFalse(allowed["result"]["lock_changed"])
        self.assertEqual(database.get_state("lock.front_door", self.db_path)["value"], "locked")
        with database.transaction(self.db_path) as conn:
            state = database.get_state("lock.front_door", conn)
            state["value"] = "unlocked"
            database.upsert_state(conn, state)
        stranger = self.client.post("/api/access/face-recognize", files={"file": ("door.jpg", JPEG_BYTES, "image/jpeg")}).json()
        self.assertTrue(stranger["result"]["access_locked"])
        self.assertNotIn("auto_locked", stranger["result"])
        self.assertEqual(database.list_commands(self.db_path), [])

    def test_history_filters_arduino_entities_and_real_temperature_statistics(self):
        for entity, value in (("sensor.indoor_temperature_raw", 25.0), ("sensor.indoor_temperature_raw", 27.0),
                              ("sensor.indoor_temperature", 35.0), ("sensor.indoor_humidity", 60),
                              ("binary_sensor.presence", True), ("keypad.password", "succeeded")):
            database.add_history(self.db_path, entity, value, {}, "arduino")
        raw = self.client.get("/api/history", params={"entity_id": "sensor.indoor_temperature_raw"}).json()
        self.assertEqual(raw["summary"]["temperature_entity_id"], "sensor.indoor_temperature_raw")
        self.assertEqual(raw["summary"]["temperature"]["count"], 2)
        self.assertEqual(raw["summary"]["temperature"]["avg"], 26.0)
        self.assertEqual([item["value"] for item in raw["temperature_history"]], [25.0, 27.0])
        control = self.client.get("/api/history", params={"entity_id": "sensor.indoor_temperature"}).json()
        self.assertEqual(control["summary"]["temperature_entity_id"], "sensor.indoor_temperature")
        self.assertEqual(control["summary"]["temperature"]["max"], 35.0)
        for entity in ("sensor.indoor_humidity", "binary_sensor.presence", "keypad.password"):
            response = self.client.get("/api/history", params={"entity_id": entity})
            self.assertEqual(response.status_code, 200, entity)
            self.assertEqual(response.json()["summary"]["count"], 1)
            self.assertEqual(response.json()["temperature_history"], [])
        self.assertEqual(self.client.get("/api/history", params={"entity_id": "sensor.unknown"}).status_code, 422)


if __name__ == "__main__":
    unittest.main()
