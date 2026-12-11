from __future__ import annotations

import math
import hashlib
import shutil
import tempfile
import threading
from pathlib import Path
from typing import Any, Iterable
from uuid import uuid4


PROJECT_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DETECTOR_MODEL_PATH = PROJECT_ROOT / "models/face/face_detection_yunet_2023mar.onnx"
DEFAULT_RECOGNIZER_MODEL_PATH = PROJECT_ROOT / "models/face/face_recognition_sface_2021dec.onnx"
DEFAULT_DETECTOR_MODEL_HINT = "models/face/face_detection_yunet_2023mar.onnx"
DEFAULT_RECOGNIZER_MODEL_HINT = "models/face/face_recognition_sface_2021dec.onnx"
DEFAULT_FACE_THRESHOLD = 0.55
DEFAULT_DETECTION_MAX_DIMENSION = 960
DEFAULT_MODEL_CACHE_DIR = Path(tempfile.gettempdir()) / "smart_home_face_models"
_MODEL_PATH_LOCK = threading.Lock()


class FaceModelNotFound(RuntimeError):
    """Raised when required face model files are not available."""


class FaceDependencyMissing(RuntimeError):
    """Raised when the active face backend cannot import required libraries."""


class FaceImageNotFound(RuntimeError):
    """Raised when an uploaded face image cannot be found or read."""


class FaceDetectionFailed(RuntimeError):
    """Raised when no usable face can be detected in an image."""


def cosine_similarity(left: Iterable[float], right: Iterable[float]) -> float:
    left_values = [float(value) for value in left]
    right_values = [float(value) for value in right]
    if len(left_values) != len(right_values):
        raise ValueError("embedding dimensions must match")

    left_norm = math.sqrt(sum(value * value for value in left_values))
    right_norm = math.sqrt(sum(value * value for value in right_values))
    if left_norm == 0 or right_norm == 0:
        return 0.0

    dot = sum(left_value * right_value for left_value, right_value in zip(left_values, right_values))
    score = dot / (left_norm * right_norm)
    return round(max(-1.0, min(1.0, score)), 6)


def find_best_match(
    probe_embedding: Iterable[float],
    candidates: Iterable[dict[str, Any]],
    threshold: float = DEFAULT_FACE_THRESHOLD,
) -> dict[str, Any]:
    normalized_threshold = float(threshold)
    best_candidate: dict[str, Any] | None = None
    best_similarity: float | None = None

    for candidate in candidates:
        similarity = cosine_similarity(probe_embedding, candidate["embedding"])
        if best_similarity is None or similarity > best_similarity:
            best_similarity = similarity
            best_candidate = candidate

    if best_candidate is None:
        return {
            "matched": False,
            "person_id": None,
            "person_name": "Unknown",
            "role": None,
            "similarity": None,
            "threshold": normalized_threshold,
            "reason": "no_registered_faces",
        }

    matched = best_similarity is not None and best_similarity >= normalized_threshold
    if not matched:
        return {
            "matched": False,
            "person_id": None,
            "person_name": "Unknown",
            "role": None,
            "similarity": best_similarity,
            "threshold": normalized_threshold,
            "reason": "below_threshold",
        }

    return {
        "matched": True,
        "person_id": best_candidate["person_id"],
        "person_name": best_candidate["person_name"],
        "role": best_candidate.get("role"),
        "similarity": best_similarity,
        "threshold": normalized_threshold,
        "reason": "matched",
    }


def read_image_for_opencv(
    image_path: str | Path,
    cv2_module: Any,
    np_module: Any,
) -> Any:
    path = Path(image_path)
    image_buffer = np_module.fromfile(str(path), dtype=np_module.uint8)
    return cv2_module.imdecode(image_buffer, cv2_module.IMREAD_COLOR)


def path_is_ascii(path: str | Path) -> bool:
    try:
        str(path).encode("ascii")
    except UnicodeEncodeError:
        return False
    return True


def prepare_opencv_model_path(
    model_path: str | Path,
    cache_dir: str | Path = DEFAULT_MODEL_CACHE_DIR,
) -> Path:
    path = Path(model_path)
    if path_is_ascii(path):
        return path

    cache = Path(cache_dir)
    if not path_is_ascii(cache):
        raise FaceDependencyMissing(
            "OpenCV cannot load face models from a non-ASCII path. "
            "Set SMART_HOME_FACE_MODEL_CACHE_DIR to an ASCII-only directory, "
            "for example C:\\smart_home_face_models."
        )

    cache.mkdir(parents=True, exist_ok=True)
    info = path.stat()
    identity = f"{path.resolve()}\0{info.st_size}\0{info.st_mtime_ns}".encode("utf-8")
    target = cache / (hashlib.sha256(identity).hexdigest()[:24] + ".onnx")
    with _MODEL_PATH_LOCK:
        if not target.exists():
            staged = cache / f"{target.name}.{uuid4().hex}.tmp"
            try:
                shutil.copyfile(path, staged)
                if not target.exists():
                    try:
                        staged.replace(target)
                    except OSError:
                        if not target.exists():
                            raise
            finally:
                staged.unlink(missing_ok=True)
    return target


def resize_image_for_face_detection(
    image: Any,
    max_dimension: int = DEFAULT_DETECTION_MAX_DIMENSION,
) -> tuple[Any, float]:
    height, width = image.shape[:2]
    longest_side = max(height, width)
    if longest_side <= max_dimension:
        return image, 1.0

    scale = float(max_dimension) / float(longest_side)
    import cv2

    resized = cv2.resize(
        image,
        (max(1, round(width * scale)), max(1, round(height * scale))),
        interpolation=cv2.INTER_AREA,
    )
    return resized, scale


def scale_detected_face_to_original(face_detection: Any, scale: float) -> Any:
    if scale == 1.0:
        return face_detection
    scaled = face_detection.copy()
    scaled[:14] = scaled[:14] / float(scale)
    return scaled


class OpenCvFaceEngine:
    def __init__(
        self,
        detector_model_path: str | Path = DEFAULT_DETECTOR_MODEL_PATH,
        recognizer_model_path: str | Path = DEFAULT_RECOGNIZER_MODEL_PATH,
        score_threshold: float = 0.9,
        nms_threshold: float = 0.3,
        top_k: int = 5000,
        detection_max_dimension: int = DEFAULT_DETECTION_MAX_DIMENSION,
        model_cache_dir: str | Path = DEFAULT_MODEL_CACHE_DIR,
    ) -> None:
        self.detector_model_path = Path(detector_model_path)
        self.recognizer_model_path = Path(recognizer_model_path)
        self.score_threshold = float(score_threshold)
        self.nms_threshold = float(nms_threshold)
        self.top_k = int(top_k)
        self.detection_max_dimension = int(detection_max_dimension)
        self.model_cache_dir = Path(model_cache_dir)
        self._inference_lock = threading.RLock()
        self._detector = self._recognizer = self._model_fingerprint = None

    @property
    def model_name(self) -> str:
        return "opencv-yunet-sface"

    def _ensure_model_files(self) -> None:
        missing: list[str] = []
        if not self.detector_model_path.exists():
            missing.append(f"{self.detector_model_path} ({DEFAULT_DETECTOR_MODEL_HINT})")
        if not self.recognizer_model_path.exists():
            missing.append(f"{self.recognizer_model_path} ({DEFAULT_RECOGNIZER_MODEL_HINT})")
        if missing:
            raise FaceModelNotFound(
                "Face model file not found. Put YuNet and SFace ONNX files at "
                f"{DEFAULT_DETECTOR_MODEL_HINT} and {DEFAULT_RECOGNIZER_MODEL_HINT}, "
                "or set SMART_HOME_FACE_DETECTOR_MODEL and SMART_HOME_FACE_RECOGNIZER_MODEL. "
                f"Missing: {', '.join(missing)}"
            )

    def extract_embedding(self, image_path: str | Path) -> dict[str, Any]:
        # YuNet input size and SFace buffers are mutable: initialization and inference share a lock.
        with self._inference_lock:
            return self._extract_embedding(image_path)

    def close(self) -> None:
        with self._inference_lock:
            self._detector = self._recognizer = self._model_fingerprint = None

    def _models(self, cv2, size):
        fingerprint = tuple((str(path.resolve()), path.stat().st_size, path.stat().st_mtime_ns)
                            for path in (self.detector_model_path, self.recognizer_model_path))
        fingerprint += (self.score_threshold, self.nms_threshold, self.top_k)
        if fingerprint != self._model_fingerprint:
            detector_path = prepare_opencv_model_path(self.detector_model_path, self.model_cache_dir)
            recognizer_path = prepare_opencv_model_path(self.recognizer_model_path, self.model_cache_dir)
            detector = cv2.FaceDetectorYN_create(str(detector_path), "", size,
                                                 self.score_threshold, self.nms_threshold, self.top_k)
            recognizer = cv2.FaceRecognizerSF_create(str(recognizer_path), "")
            self._detector, self._recognizer = detector, recognizer
            self._model_fingerprint = fingerprint
        return self._detector, self._recognizer

    def _extract_embedding(self, image_path: str | Path) -> dict[str, Any]:
        path = Path(image_path)
        if not path.exists():
            raise FaceImageNotFound(f"Face image not found at {path}.")
        self._ensure_model_files()

        try:
            import cv2
            import numpy as np
        except ImportError as exc:
            raise FaceDependencyMissing(
                "OpenCV and NumPy are required for face recognition. Run: pip install -r requirements.txt"
            ) from exc

        if not hasattr(cv2, "FaceDetectorYN_create") or not hasattr(cv2, "FaceRecognizerSF_create"):
            raise FaceDependencyMissing(
                "The installed OpenCV build does not include YuNet/SFace APIs."
            )

        image = read_image_for_opencv(path, cv2, np)
        if image is None:
            raise FaceImageNotFound(f"Face image cannot be read at {path}.")

        detection_image, detection_scale = resize_image_for_face_detection(
            image,
            max_dimension=self.detection_max_dimension,
        )
        height, width = detection_image.shape[:2]
        detector, recognizer = self._models(cv2, (width, height))
        detector.setInputSize((width, height))
        _, faces = detector.detect(detection_image)
        if faces is None or len(faces) == 0:
            raise FaceDetectionFailed("No face detected in the uploaded image.")

        best_face = max(faces, key=lambda item: float(item[14]) if len(item) > 14 else 0.0)
        best_face = scale_detected_face_to_original(best_face, detection_scale)
        aligned = recognizer.alignCrop(image, best_face)
        embedding = recognizer.feature(aligned).flatten().astype("float32")
        norm = float(np.linalg.norm(embedding))
        if norm > 0:
            embedding = embedding / norm

        return {
            "embedding": [float(value) for value in embedding.tolist()],
            "face_bbox": [round(float(value), 2) for value in best_face[:4]],
            "model": self.model_name,
        }


def create_face_engine(backend: str | None = None, **kwargs: Any) -> OpenCvFaceEngine:
    selected_backend = (backend or "opencv").lower().strip()
    if selected_backend in {"opencv", "opencv-sface", "yunet-sface"}:
        return OpenCvFaceEngine(**kwargs)
    raise FaceDependencyMissing(
        f"Unsupported SMART_HOME_FACE_BACKEND={selected_backend!r}. "
        "Use 'opencv' for the Windows/CPU backend."
    )
