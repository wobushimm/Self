from __future__ import annotations

import os
import tempfile
from pathlib import Path
from typing import Any


PROJECT_ROOT = Path(__file__).resolve().parents[1]
RUNTIME_CACHE_DIR = Path(os.getenv("SMART_HOME_RUNTIME_DIR", Path(tempfile.gettempdir()) / "smart_home_runtime"))
ULTRALYTICS_CONFIG_DIR = RUNTIME_CACHE_DIR / "ultralytics"
MPL_CONFIG_DIR = RUNTIME_CACHE_DIR / "matplotlib"
DEFAULT_MODEL_PATH = Path(os.getenv("SMART_HOME_YOLO_MODEL", PROJECT_ROOT / "models" / "yolo" / "best.pt"))
DEFAULT_MODEL_HINT = "models/yolo/best.pt"
DEFAULT_CONFIDENCE_THRESHOLD = 0.55

_MODEL_CACHE: dict[str, Any] = {}


def ensure_cache_dir(path: Path) -> Path:
    try:
        path.mkdir(parents=True, exist_ok=True)
    except OSError:
        return Path(tempfile.mkdtemp(prefix=f"smart_home_{path.name}_"))
    return path


ULTRALYTICS_CONFIG_DIR = ensure_cache_dir(ULTRALYTICS_CONFIG_DIR)
MPL_CONFIG_DIR = ensure_cache_dir(MPL_CONFIG_DIR)

os.environ.setdefault("YOLO_CONFIG_DIR", str(ULTRALYTICS_CONFIG_DIR))
os.environ.setdefault("YOLO_VERBOSE", "False")
os.environ.setdefault("MPLCONFIGDIR", str(MPL_CONFIG_DIR))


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
) -> Any:
    path = Path(model_path)
    if not path.exists():
        hint = (
            "Check SMART_HOME_YOLO_MODEL or copy trained weights to that path."
            if os.getenv("SMART_HOME_YOLO_MODEL")
            else f"Put trained weights at {DEFAULT_MODEL_HINT} or set SMART_HOME_YOLO_MODEL."
        )
        raise YoloModelNotFound(
            f"YOLO model not found at {path}. {hint}"
        )

    cache_key = str(path.resolve())
    if cache_key in _MODEL_CACHE:
        return _MODEL_CACHE[cache_key]

    if yolo_class is None:
        try:
            from ultralytics import YOLO
        except ImportError as exc:
            raise YoloDependencyMissing(
                "ultralytics is not installed. Run: pip install -r requirements.txt"
            ) from exc
        yolo_class = YOLO

    model = yolo_class(str(path))
    _MODEL_CACHE[cache_key] = model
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
    value = os.getenv("SMART_HOME_YOLO_CONF")
    if value is None:
        return DEFAULT_CONFIDENCE_THRESHOLD
    try:
        threshold = float(value)
    except ValueError:
        return DEFAULT_CONFIDENCE_THRESHOLD
    return max(0.0, min(1.0, threshold))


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
