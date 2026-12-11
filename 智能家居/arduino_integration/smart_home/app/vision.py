from __future__ import annotations

import os
import tempfile
import threading
from pathlib import Path
from typing import Any

from .config import Settings


PROJECT_ROOT = Path(__file__).resolve().parents[1]
RUNTIME_CACHE_DIR = Path(tempfile.gettempdir()) / "smart_home_runtime"
ULTRALYTICS_CONFIG_DIR = RUNTIME_CACHE_DIR / "ultralytics"
MPL_CONFIG_DIR = RUNTIME_CACHE_DIR / "matplotlib"
DEFAULT_MODEL_PATH = PROJECT_ROOT / "models" / "yolo" / "best.pt"
DEFAULT_MODEL_HINT = "models/yolo/best.pt"
DEFAULT_CONFIDENCE_THRESHOLD = 0.55

_MODEL_CACHE: dict[str, Any] = {}
_MODEL_LOCK = threading.RLock()


def ensure_cache_dir(path: Path) -> Path:
    try:
        path.mkdir(parents=True, exist_ok=True)
    except OSError:
        return Path(tempfile.mkdtemp(prefix=f"smart_home_{path.name}_"))
    return path


def configure_runtime(runtime_dir: Path = RUNTIME_CACHE_DIR) -> None:
    os.environ.setdefault("YOLO_CONFIG_DIR", str(ensure_cache_dir(runtime_dir / "ultralytics")))
    os.environ.setdefault("MPLCONFIGDIR", str(ensure_cache_dir(runtime_dir / "matplotlib")))
    os.environ.setdefault("YOLO_VERBOSE", "False")


class YoloModelNotFound(RuntimeError):
    """Raised when the trained YOLO weight file is not available."""


class YoloDependencyMissing(RuntimeError):
    """Raised when a required YOLO runtime dependency is missing."""


class YoloImageNotFound(RuntimeError):
    """Raised when the uploaded image file cannot be found on disk."""


class YoloAnnotationFailed(RuntimeError):
    """Raised when YOLO detection results cannot be rendered to an image."""


def _to_list(value: Any) -> list[Any]:
    if hasattr(value, "tolist"):
        return value.tolist()
    return list(value)


def load_yolo_model(
    model_path: str | Path = DEFAULT_MODEL_PATH,
    yolo_class: Any | None = None,
    cache: dict[str, Any] | None = None,
) -> Any:
    path = Path(model_path)
    if not path.exists():
        hint = (
            "Check SMART_HOME_YOLO_MODEL or copy trained weights to that path."
            if Settings.from_env().yolo_model != DEFAULT_MODEL_PATH
            else f"Put trained weights at {DEFAULT_MODEL_HINT} or set SMART_HOME_YOLO_MODEL."
        )
        raise YoloModelNotFound(
            f"YOLO model not found at {path}. {hint}"
        )

    cache_key = str(path.resolve())
    active_cache = _MODEL_CACHE if cache is None else cache
    with _MODEL_LOCK:
        if cache_key in active_cache:
            return active_cache[cache_key]
        if yolo_class is None:
            configure_runtime()
            try:
                from ultralytics import YOLO
            except ImportError as exc:
                raise YoloDependencyMissing("ultralytics is not installed. Run: pip install -r requirements.txt") from exc
            yolo_class = YOLO
        model = yolo_class(str(path))
        active_cache[cache_key] = model
        return model


def normalize_yolo_results(results: Any) -> list[dict[str, Any]]:
    detections: list[dict[str, Any]] = []
    for result in results:
        boxes = getattr(result, "boxes", None)
        if boxes is None:
            continue

        names = getattr(result, "names", {}) or {}
        class_ids = _to_list(boxes.cls)
        confidences = _to_list(boxes.conf)
        coordinates = _to_list(boxes.xyxy)

        for class_id, confidence, bbox in zip(class_ids, confidences, coordinates):
            class_index = int(class_id)
            label = names.get(class_index, str(class_index))
            detections.append(
                {
                    "label": label,
                    "confidence": round(float(confidence), 4),
                    "bbox": [round(float(value), 2) for value in bbox],
                }
            )
    return detections


def save_annotated_image(results: list[Any], output_path: str | Path) -> Path | None:
    if not results:
        return None

    plot = getattr(results[0], "plot", None)
    if plot is None:
        raise YoloAnnotationFailed("YOLO result cannot render an annotated image.")

    try:
        import cv2
    except ImportError as exc:
        raise YoloDependencyMissing(
            "opencv-python-headless is not installed. Run: pip install -r requirements.txt"
        ) from exc

    path = Path(output_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    image = plot()
    if not cv2.imwrite(str(path), image):
        raise YoloAnnotationFailed(f"Failed to save annotated image at {path}.")
    return path


def yolo_confidence_threshold() -> float:
    return Settings.from_env().yolo_conf


def detect_objects(
    image_path: str | Path,
    model: Any | None = None,
    model_path: str | Path = DEFAULT_MODEL_PATH,
    annotated_image_path: str | Path | None = None,
    confidence_threshold: float | None = None,
) -> list[dict[str, Any]]:
    path = Path(image_path)
    if not path.exists():
        raise YoloImageNotFound(f"Uploaded image not found at {path}.")

    active_model = model or load_yolo_model(model_path)
    active_confidence_threshold = (
        yolo_confidence_threshold()
        if confidence_threshold is None
        else max(0.0, min(1.0, float(confidence_threshold)))
    )
    results = list(active_model(str(path), conf=active_confidence_threshold))
    if annotated_image_path is not None:
        save_annotated_image(results, annotated_image_path)
    return normalize_yolo_results(results)


def detect_frame(content: bytes, model: Any, confidence_threshold: float) -> tuple[list[dict[str, Any]], bytes]:
    """Decode/predict/annotate in memory; used by continuous sampling, not photo persistence."""
    import cv2
    import numpy as np

    image = cv2.imdecode(np.frombuffer(content, dtype=np.uint8), cv2.IMREAD_COLOR)
    if image is None:
        raise YoloImageNotFound("Camera JPEG cannot be decoded")
    results = list(model(image, conf=confidence_threshold))
    if not results:
        return [], content
    plot = getattr(results[0], "plot", None)
    if plot is None:
        raise YoloAnnotationFailed("YOLO result cannot render an annotated image")
    ok, encoded = cv2.imencode(".jpg", plot())
    if not ok:
        raise YoloAnnotationFailed("Failed to encode annotated camera frame")
    return normalize_yolo_results(results), encoded.tobytes()
