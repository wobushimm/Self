import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from app import vision


class _FakeBoxes:
    cls = [0, 1]
    conf = [0.91, 0.82]
    xyxy = [[10.2, 20.0, 100.7, 120.4], [5, 6, 70, 90]]


class _FakeResult:
    names = {0: "drone", 1: "fire_extinguisher"}
    boxes = _FakeBoxes()

    def plot(self):
        return b"annotated pixels"


class _FakeCv2:
    @staticmethod
    def imwrite(path, _image):
        Path(path).write_bytes(b"annotated image")
        return True


class _FakeModel:
    def __init__(self):
        self.called_with = None
        self.called_confidence = None

    def __call__(self, image_path, **kwargs):
        self.called_with = str(image_path)
        self.called_confidence = kwargs.get("conf")
        return [_FakeResult()]


class YoloVisionTests(unittest.TestCase):
    def test_detect_objects_normalizes_yolo_results(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            image_path = Path(temp_dir) / "frame.jpg"
            image_path.write_bytes(b"fake image bytes")
            model = _FakeModel()

            detections = vision.detect_objects(image_path, model=model)

            self.assertEqual(model.called_with, str(image_path))
            self.assertEqual(
                detections,
                [
                    {
                        "label": "drone",
                        "confidence": 0.91,
                        "bbox": [10.2, 20.0, 100.7, 120.4],
                    },
                    {
                        "label": "fire_extinguisher",
                        "confidence": 0.82,
                        "bbox": [5.0, 6.0, 70.0, 90.0],
                    },
                ],
            )

    def test_detect_objects_saves_annotated_image(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            image_path = Path(temp_dir) / "frame.jpg"
            output_path = Path(temp_dir) / "annotated.jpg"
            image_path.write_bytes(b"fake image bytes")

            with patch.dict("sys.modules", {"cv2": _FakeCv2()}):
                detections = vision.detect_objects(
                    image_path,
                    model=_FakeModel(),
                    annotated_image_path=output_path,
                )

            self.assertEqual(detections[0]["label"], "drone")
            self.assertTrue(output_path.exists())
            self.assertGreater(output_path.stat().st_size, 0)

    def test_detect_objects_passes_configured_confidence_threshold_to_model(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            image_path = Path(temp_dir) / "frame.jpg"
            image_path.write_bytes(b"fake image bytes")
            model = _FakeModel()

            with patch.dict(vision.os.environ, {"SMART_HOME_YOLO_CONF": "0.61"}):
                vision.detect_objects(image_path, model=model)

            self.assertEqual(model.called_confidence, 0.61)

    def test_load_model_reports_missing_weight_file(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            model_path = Path(temp_dir) / "missing.pt"

            with self.assertRaises(vision.YoloModelNotFound) as ctx:
                vision.load_yolo_model(model_path=model_path, yolo_class=lambda path: object())

            self.assertIn("models/yolo/best.pt", str(ctx.exception))

    def test_load_model_mentions_custom_model_env_when_set(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            model_path = Path(temp_dir) / "custom.pt"
            original_value = vision.os.environ.get("SMART_HOME_YOLO_MODEL")
            vision.os.environ["SMART_HOME_YOLO_MODEL"] = str(model_path)
            try:
                with self.assertRaises(vision.YoloModelNotFound) as ctx:
                    vision.load_yolo_model(model_path=model_path, yolo_class=lambda path: object())
            finally:
                if original_value is None:
                    vision.os.environ.pop("SMART_HOME_YOLO_MODEL", None)
                else:
                    vision.os.environ["SMART_HOME_YOLO_MODEL"] = original_value

            self.assertIn("Check SMART_HOME_YOLO_MODEL", str(ctx.exception))

    def test_detect_objects_reports_missing_image(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            image_path = Path(temp_dir) / "missing.jpg"

            with self.assertRaises(vision.YoloImageNotFound):
                vision.detect_objects(image_path, model=_FakeModel())


if __name__ == "__main__":
    unittest.main()
