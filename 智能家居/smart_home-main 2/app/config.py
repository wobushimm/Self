from __future__ import annotations

import os
import tempfile
from pathlib import Path
from typing import Literal, Mapping

from pydantic import BaseModel, ConfigDict, Field, model_validator


class Settings(BaseModel):
    model_config = ConfigDict(frozen=True, validate_default=True)

    project_root: Path = Path(__file__).resolve().parents[1]
    db_path: Path | None = None
    upload_dir: Path | None = None
    static_dir: Path | None = None
    yolo_model: Path | None = None
    face_detector_model: Path | None = None
    face_recognizer_model: Path | None = None
    runtime_dir: Path = Path(tempfile.gettempdir()) / "smart_home_runtime"
    face_model_cache_dir: Path = Path(tempfile.gettempdir()) / "smart_home_face_models"
    camera_edge_url: str = "http://192.168.137.100:9100"
    hardware_backend: Literal["offline", "arduino"] = "offline"
    camera_backend: Literal["http", "arduino"] = "http"
    serial_a_port: str | None = None
    serial_b_port: str | None = None
    serial_voice_port: str | None = None
    serial_a_baud: int = Field(default=115200, gt=0)
    serial_b_baud: int = Field(default=2000000, gt=0)
    serial_camera_max_age: float = Field(default=15.0, ge=3, allow_inf_nan=False)
    preload_yolo: bool = True
    yolo_conf: float = Field(default=0.55, ge=0, le=1, allow_inf_nan=False)
    detection_interval: float = Field(default=1.0, ge=0.1, allow_inf_nan=False)
    face_threshold: float = Field(default=0.55, ge=-1, le=1, allow_inf_nan=False)
    face_detection_max_dimension: int = Field(default=960, gt=0)
    face_backend: Literal["opencv", "opencv-sface", "yunet-sface"] = "opencv"
    max_upload_bytes: int = Field(default=10 * 1024 * 1024, gt=0)
    max_image_pixels: int = Field(default=20_000_000, gt=0)

    @model_validator(mode="after")
    def resolve_paths(self):
        root = self.project_root.resolve()
        object.__setattr__(self, "project_root", root)
        defaults = {
            "db_path": root / "smart_home.db", "upload_dir": root / "uploads",
            "static_dir": root / "static", "yolo_model": root / "models/yolo/best.pt",
            "face_detector_model": root / "models/face/face_detection_yunet_2023mar.onnx",
            "face_recognizer_model": root / "models/face/face_recognition_sface_2021dec.onnx",
        }
        for name, default in defaults.items():
            value = getattr(self, name) or default
            object.__setattr__(self, name, (root / value).resolve() if not value.is_absolute() else value.resolve())
        for name in ("runtime_dir", "face_model_cache_dir"):
            value = getattr(self, name)
            object.__setattr__(self, name, (root / value).resolve() if not value.is_absolute() else value.resolve())
        if not self.camera_edge_url.startswith(("http://", "https://")):
            raise ValueError("camera_edge_url must start with http:// or https://")
        if self.serial_a_port and self.serial_b_port and self.serial_a_port.upper() == self.serial_b_port.upper():
            raise ValueError("A and B must use different serial ports")
        arduino_ports = {port.upper() for port in (self.serial_a_port, self.serial_b_port) if port}
        if self.serial_voice_port and self.serial_voice_port.upper() in arduino_ports:
            raise ValueError("The voice module must use a separate serial port from A and B")
        return self

    @classmethod
    def from_env(cls, environ: Mapping[str, str] | None = None) -> "Settings":
        env = os.environ if environ is None else environ
        fields = {
            "SMART_HOME_HARDWARE_BACKEND": "hardware_backend", "SMART_HOME_CAMERA_BACKEND": "camera_backend",
            "SMART_HOME_SERIAL_A_PORT": "serial_a_port", "SMART_HOME_SERIAL_B_PORT": "serial_b_port",
            "SMART_HOME_SERIAL_VOICE_PORT": "serial_voice_port",
            "SMART_HOME_SERIAL_A_BAUD": "serial_a_baud", "SMART_HOME_SERIAL_B_BAUD": "serial_b_baud",
            "SMART_HOME_SERIAL_CAMERA_MAX_AGE": "serial_camera_max_age",
            "SMART_HOME_DB_PATH": "db_path", "SMART_HOME_UPLOAD_DIR": "upload_dir",
            "SMART_HOME_YOLO_MODEL": "yolo_model", "SMART_HOME_YOLO_CONF": "yolo_conf",
            "SMART_HOME_CAMERA_EDGE_URL": "camera_edge_url", "SMART_HOME_CAMERA_DETECTION_INTERVAL": "detection_interval",
            "SMART_HOME_FACE_DETECTOR_MODEL": "face_detector_model", "SMART_HOME_FACE_RECOGNIZER_MODEL": "face_recognizer_model",
            "SMART_HOME_FACE_THRESHOLD": "face_threshold", "SMART_HOME_FACE_BACKEND": "face_backend",
            "SMART_HOME_FACE_DETECTION_MAX_DIMENSION": "face_detection_max_dimension",
            "SMART_HOME_FACE_MODEL_CACHE_DIR": "face_model_cache_dir", "SMART_HOME_RUNTIME_DIR": "runtime_dir",
            "SMART_HOME_MAX_UPLOAD_BYTES": "max_upload_bytes", "SMART_HOME_MAX_IMAGE_PIXELS": "max_image_pixels",
        }
        data = {field: env[key] for key, field in fields.items() if env.get(key)}
        if "SMART_HOME_PRELOAD_YOLO" in env:
            data["preload_yolo"] = env["SMART_HOME_PRELOAD_YOLO"]
        return cls(**data)
