import tempfile
import unittest
from pathlib import Path

from app import camera_detection


class CameraDetectionWorkerTests(unittest.TestCase):
    def test_run_once_publishes_annotated_frame_from_latest_camera_frame(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            frame = type("Frame", (), {"content": b"raw-frame", "media_type": "image/jpeg"})()

            def fetch_frame():
                return frame

            def detect_objects(image_path, annotated_image_path=None):
                self.assertEqual(Path(image_path).read_bytes(), b"raw-frame")
                self.assertIsNotNone(annotated_image_path)
                Path(annotated_image_path).write_bytes(b"annotated-frame")
                return [{"label": "drone", "confidence": 0.91, "bbox": [1, 2, 3, 4]}]

            worker = camera_detection.CameraDetectionWorker(
                Path(temp_dir),
                fetch_frame=fetch_frame,
                detect_objects=detect_objects,
                time_fn=lambda: 123.0,
            )

            detected = worker.run_once()

            self.assertEqual(detected.content, b"annotated-frame")
            self.assertEqual(detected.media_type, "image/jpeg")
            self.assertEqual(detected.detections[0]["label"], "drone")
            self.assertEqual(worker.latest_frame(), detected)

    def test_run_once_uses_raw_frame_when_detector_does_not_save_annotation(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            frame = type("Frame", (), {"content": b"raw-frame", "media_type": "image/jpeg"})()

            def detect_objects(_image_path, annotated_image_path=None):
                self.assertIsNotNone(annotated_image_path)
                return []

            worker = camera_detection.CameraDetectionWorker(
                Path(temp_dir),
                fetch_frame=lambda: frame,
                detect_objects=detect_objects,
            )

            detected = worker.run_once()

            self.assertEqual(detected.content, b"raw-frame")
            self.assertEqual(detected.detections, [])

    def test_run_once_reports_invalid_camera_frame_shape(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            worker = camera_detection.CameraDetectionWorker(
                Path(temp_dir),
                fetch_frame=lambda: object(),
                detect_objects=lambda _image_path, annotated_image_path=None: [],
            )

            with self.assertRaisesRegex(
                camera_detection.CameraFrameInvalid,
                "content",
            ):
                worker.run_once()
