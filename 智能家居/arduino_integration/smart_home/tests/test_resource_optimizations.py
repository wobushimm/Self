import tempfile
import threading
import time
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

import numpy as np

from app import camera_detection, database, face, vision
from tests.support import JPEG_BYTES


class FaceReuseTests(unittest.TestCase):
    def test_models_are_reused_and_mutable_inference_is_serialized_and_released(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            detector_path, recognizer_path, image = (root / name for name in ("detector.onnx", "recognizer.onnx", "photo.jpg"))
            for path in (detector_path, recognizer_path, image):
                path.write_bytes(b"fixture")
            state = {"detectors": 0, "recognizers": 0, "active": 0, "maximum": 0}

            class Detector:
                def setInputSize(self, size):
                    self.size = size

                def detect(self, image):
                    state["active"] += 1
                    state["maximum"] = max(state["maximum"], state["active"])
                    time.sleep(.005)
                    state["active"] -= 1
                    return None, np.array([[0.] * 14 + [.99]], dtype=np.float32)

            class Recognizer:
                def alignCrop(self, image, detection):
                    return image

                def feature(self, image):
                    return np.array([[1., 2., 3.]], dtype=np.float32)

            def create_detector(*args):
                state["detectors"] += 1
                return Detector()

            def create_recognizer(*args):
                state["recognizers"] += 1
                return Recognizer()

            cv2 = SimpleNamespace(FaceDetectorYN_create=create_detector, FaceRecognizerSF_create=create_recognizer)
            engine = face.OpenCvFaceEngine(detector_path, recognizer_path)
            with patch.dict("sys.modules", {"cv2": cv2}), patch.object(face, "read_image_for_opencv", return_value=np.zeros((20, 30, 3), dtype=np.uint8)):
                with ThreadPoolExecutor(max_workers=4) as executor:
                    results = list(executor.map(engine.extract_embedding, [image] * 8))
                self.assertTrue(all(result["embedding"] == results[0]["embedding"] for result in results))
                self.assertEqual((state["detectors"], state["recognizers"], state["maximum"]), (1, 1, 1))
                engine.close(); engine.close()
                engine.extract_embedding(image)
                self.assertEqual((state["detectors"], state["recognizers"]), (2, 2))
                recognizer_path.write_bytes(b"changed model")
                engine.extract_embedding(image)
                self.assertEqual((state["detectors"], state["recognizers"]), (3, 3))


class MemoryFrameTests(unittest.TestCase):
    def test_continuous_memory_detection_never_creates_worker_files(self):
        with tempfile.TemporaryDirectory() as temp:
            directory = Path(temp) / "worker"
            def detect_frame(content):
                self.assertEqual(content, JPEG_BYTES)
                return [{"label": "drone", "confidence": .9, "bbox": [1, 2, 3, 4]}], JPEG_BYTES
            worker = camera_detection.CameraDetectionWorker(directory, fetch_frame=lambda: SimpleNamespace(content=JPEG_BYTES),
                        detect_objects=lambda *args, **kwargs: self.fail("path detector used"), detect_frame=detect_frame)
            for _ in range(5):
                result = worker.run_once()
            self.assertFalse(directory.exists())
            self.assertEqual(result.content, JPEG_BYTES)
            self.assertEqual(result.detections[0]["label"], "drone")
            self.assertEqual(worker.interval_seconds, 1.0)

    def test_yolo_memory_path_preserves_confidence_and_normalization(self):
        import cv2
        calls = []
        class Result:
            names = {0: "drone"}
            boxes = SimpleNamespace(cls=[0], conf=[.9], xyxy=[[1, 2, 3, 4]])
            def plot(self):
                return np.zeros((9, 16, 3), dtype=np.uint8)
        def model(image, **options):
            calls.append((image.shape, options))
            return [Result()]
        detections, annotated = vision.detect_frame(JPEG_BYTES, model, .55)
        self.assertEqual(calls, [((9, 16, 3), {"conf": .55})])
        self.assertEqual(detections, [{"label": "drone", "confidence": .9, "bbox": [1., 2., 3., 4.]}])
        self.assertIsNotNone(cv2.imdecode(np.frombuffer(annotated, dtype=np.uint8), cv2.IMREAD_COLOR))
        with self.assertRaises(vision.YoloImageNotFound):
            vision.detect_frame(b"invalid JPEG", model, .55)
        with patch.object(cv2, "imencode", return_value=(False, None)), self.assertRaises(vision.YoloAnnotationFailed):
            vision.detect_frame(JPEG_BYTES, model, .55)


class IndexMigrationTests(unittest.TestCase):
    def test_indexes_match_time_and_device_queries_without_temporary_sort(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "db.sqlite"
            database.init_db(path)
            with database.db_session(path) as conn:
                for table in ("state_history", "control_commands", "face_access_logs"):
                    for entity in (None, "sensor.indoor_temperature") if table != "face_access_logs" else (None,):
                        where, params = database.history_filter("2026-11-01T00:00:00+00:00", "2026-12-01T00:00:00+00:00", entity)
                        plan = " ".join(row[3] for row in conn.execute("EXPLAIN QUERY PLAN SELECT * FROM " + table + where +
                            " ORDER BY julianday(created_at) DESC,id DESC LIMIT 100", params))
                        self.assertIn("USING INDEX ix_", plan)
                        self.assertNotIn("TEMP B-TREE", plan)

    def test_migration_preserves_rows_and_never_requeues_historical_commands(self):
        with tempfile.TemporaryDirectory() as temp:
            path = Path(temp) / "db.sqlite"
            database.init_db(path)
            database.seed_default_states(path)
            database.add_history(path, "sensor.indoor_temperature", 25, {}, "test")
            with database.db_session(path) as conn:
                # A pre-fourth-batch database has no delivery rows for its existing audit history.
                conn.execute("INSERT INTO control_commands(entity_id,command,payload_json,source,created_at) VALUES(?,?,?,?,?)",
                             ("lock.front_door", "unlock", "{}", "gui", "2026-11-01T00:00:00+00:00"))
                conn.execute("DROP TABLE command_deliveries")
                conn.execute("DROP TABLE hardware_observations")
            before = database.list_history(path), database.list_commands(path), database.get_states(path)
            database.init_db(path); database.init_db(path); database.seed_default_states(path)
            after = database.list_history(path), database.list_commands(path), database.get_states(path)
            self.assertEqual(before, after)
            with database.db_session(path) as conn:
                self.assertEqual(conn.execute("SELECT COUNT(*) FROM command_deliveries").fetchone()[0], 0)
