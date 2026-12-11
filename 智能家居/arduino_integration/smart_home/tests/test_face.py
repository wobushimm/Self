import os
import tempfile
import unittest
from pathlib import Path

import numpy as np

from app import face


class _DecodedImage:
    shape = (20, 30, 3)


class _FakeNumpyArray:
    def __init__(self, values):
        self.values = values


class _FakeNumpy:
    uint8 = "uint8"

    @staticmethod
    def fromfile(path, dtype):
        return _FakeNumpyArray([Path(path).read_bytes(), dtype])


class _FakeCv2:
    IMREAD_COLOR = 1

    @staticmethod
    def imdecode(buffer, flags):
        if buffer.values and flags == _FakeCv2.IMREAD_COLOR:
            return _DecodedImage()
        return None


class FaceRecognitionTests(unittest.TestCase):
    def test_installed_opencv_exposes_yunet_and_sface_apis(self):
        import cv2

        self.assertTrue(hasattr(cv2, "FaceDetectorYN_create"))
        self.assertTrue(hasattr(cv2, "FaceRecognizerSF_create"))

    def test_cosine_similarity_scores_same_direction_highest(self):
        self.assertAlmostEqual(face.cosine_similarity([1, 0, 0], [0.8, 0, 0]), 1.0)
        self.assertAlmostEqual(face.cosine_similarity([1, 0, 0], [0, 1, 0]), 0.0)

    def test_find_best_face_match_applies_similarity_threshold(self):
        candidates = [
            {
                "person_id": 1,
                "person_name": "Alice",
                "role": "Owner",
                "embedding": [1, 0, 0],
            },
            {
                "person_id": 2,
                "person_name": "Bob",
                "role": "Family",
                "embedding": [0, 1, 0],
            },
        ]

        match = face.find_best_match([0.9, 0.1, 0], candidates, threshold=0.75)
        miss = face.find_best_match([0.6, 0.4, 0], candidates, threshold=0.9)

        self.assertTrue(match["matched"])
        self.assertEqual(match["person_name"], "Alice")
        self.assertGreater(match["similarity"], 0.75)
        self.assertFalse(miss["matched"])
        self.assertEqual(miss["person_name"], "Unknown")
        self.assertLess(miss["similarity"], 0.9)

    def test_opencv_engine_reports_missing_model_files(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            image_path = Path(temp_dir) / "face.jpg"
            image_path.write_bytes(b"fake image bytes")

            engine = face.OpenCvFaceEngine(
                detector_model_path=Path(temp_dir) / "missing-detector.onnx",
                recognizer_model_path=Path(temp_dir) / "missing-recognizer.onnx",
            )

            with self.assertRaises(face.FaceModelNotFound):
                engine.extract_embedding(image_path)

    def test_read_image_uses_unicode_safe_file_decode(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            image_path = Path(temp_dir) / "微信图片_测试.jpg"
            image_path.write_bytes(b"fake encoded image bytes")

            image = face.read_image_for_opencv(image_path, cv2_module=_FakeCv2, np_module=_FakeNumpy)

            self.assertEqual(image.shape, (20, 30, 3))

    def test_prepare_opencv_model_path_copies_unicode_path_to_ascii_cache(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            source_dir = Path(temp_dir) / "模型"
            source_dir.mkdir()
            source_path = source_dir / "face_detection_yunet_2023mar.onnx"
            source_path.write_bytes(b"fake onnx bytes")
            cache_dir = Path(temp_dir) / "ascii-cache"

            prepared = face.prepare_opencv_model_path(source_path, cache_dir=cache_dir)

            self.assertNotEqual(prepared, source_path)
            self.assertTrue(prepared.exists())
            self.assertEqual(prepared.read_bytes(), b"fake onnx bytes")
            str(prepared).encode("ascii")

    def test_model_cache_distinguishes_same_named_models_and_same_size_updates(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            root = Path(temp_dir)
            first = root / "模型甲" / "face.onnx"
            second = root / "模型乙" / "face.onnx"
            first.parent.mkdir()
            second.parent.mkdir()
            first.write_bytes(b"first")
            second.write_bytes(b"other")
            cache = root / "ascii-cache"

            cached_first = face.prepare_opencv_model_path(first, cache)
            cached_second = face.prepare_opencv_model_path(second, cache)
            self.assertNotEqual(cached_first, cached_second)
            self.assertEqual(cached_first.read_bytes(), b"first")
            self.assertEqual(cached_second.read_bytes(), b"other")
            self.assertEqual(face.prepare_opencv_model_path(first, cache), cached_first)

            previous = first.stat()
            first.write_bytes(b"newer")
            os.utime(first, ns=(previous.st_atime_ns, previous.st_mtime_ns + 1_000_000_000))
            updated = face.prepare_opencv_model_path(first, cache)
            self.assertNotEqual(updated, cached_first)
            self.assertEqual(updated.read_bytes(), b"newer")

    def test_resize_image_for_face_detection_limits_large_images(self):
        image = np.zeros((1706, 1279, 3), dtype=np.uint8)

        resized, scale = face.resize_image_for_face_detection(image, max_dimension=960)

        self.assertLessEqual(max(resized.shape[:2]), 960)
        self.assertAlmostEqual(scale, 960 / 1706)

    def test_scale_detected_face_to_original_restores_coordinates(self):
        detected_face = np.array(
            [
                50.0,
                60.0,
                100.0,
                120.0,
                70.0,
                80.0,
                110.0,
                82.0,
                90.0,
                100.0,
                76.0,
                130.0,
                112.0,
                132.0,
                0.94,
            ],
            dtype=np.float32,
        )

        scaled = face.scale_detected_face_to_original(detected_face, scale=0.5)

        self.assertEqual([round(float(value), 2) for value in scaled[:4]], [100.0, 120.0, 200.0, 240.0])
        self.assertEqual(round(float(scaled[14]), 2), 0.94)


if __name__ == "__main__":
    unittest.main()
