from __future__ import annotations

import logging
import threading
from uuid import uuid4

from . import camera, camera_detection, database, face, vision
from .camera_service import CameraService
from .config import Settings
from .device_service import DeviceService
from .face_service import FaceService
from .history_service import HistoryService
from .hardware import CommandDispatcher, HardwareService, OfflineAdapter
from .image_store import ImageStore
from .keypad_service import KeypadService
from .serial_transport import open_serial
from .serial_voice import SerialVoiceModule
from .vision_service import VisionService

logger = logging.getLogger(__name__)


class YoloDetector:
    """Serialize access to an application-owned model, including cold initialization."""

    def __init__(self, settings: Settings) -> None:
        self.settings = settings
        self._models = {}
        self._lock = threading.RLock()
        self._runtime_configured = False

    def preload(self):
        with self._lock:
            if not self._runtime_configured:
                vision.configure_runtime(self.settings.runtime_dir)
                self._runtime_configured = True
            return vision.load_yolo_model(self.settings.yolo_model, cache=self._models)

    def detect_objects(self, image_path, annotated_image_path=None):
        with self._lock:
            return vision.detect_objects(image_path, model=self.preload(), annotated_image_path=annotated_image_path,
                                         confidence_threshold=self.settings.yolo_conf)

    def close(self) -> None:
        with self._lock:
            self._models.clear()

    def detect_frame(self, content: bytes):
        with self._lock:
            return vision.detect_frame(content, self.preload(), self.settings.yolo_conf)


class AppResources:
    def __init__(self, settings: Settings, *, camera_client=None, detector=None, face_engine=None,
                 hardware_adapter=None, voice_serial_factory=open_serial) -> None:
        self.settings = settings
        self.camera = camera_client if camera_client is not None else camera.CameraClient(settings.camera_edge_url)
        if camera_client is None and settings.camera_backend == "arduino":
            from .serial_camera import SerialCameraClient
            self.camera = SerialCameraClient(settings.serial_b_port, settings.serial_b_baud, max_age=settings.serial_camera_max_age)
        self.detector = detector if detector is not None else YoloDetector(settings)
        self.face_engine = face_engine
        self.hardware_adapter = hardware_adapter if hardware_adapter is not None else OfflineAdapter()
        if hardware_adapter is None and settings.hardware_backend == "arduino":
            from .arduino import ArduinoAdapter
            self.hardware_adapter = ArduinoAdapter(settings.db_path, settings.serial_a_port, settings.serial_a_baud)
        self.dispatcher = CommandDispatcher(settings.db_path, self.hardware_adapter)
        self.hardware = HardwareService(settings.db_path, self.dispatcher)
        self.keypad = KeypadService(settings.db_path, self.hardware_adapter)
        self.camera_worker = None
        self._lock = threading.RLock()
        self._closed = False
        self._closing = False
        self._started = False
        self._released = set()
        self.worker_dir = settings.runtime_dir / f"camera-{uuid4().hex}"
        self.image_store = ImageStore(settings.upload_dir, settings.db_path, settings.max_upload_bytes, settings.max_image_pixels)
        self.devices = DeviceService(settings.db_path, automation_owner="arduino" if settings.hardware_backend == "arduino" else "pc")
        self.voice_module = (SerialVoiceModule(settings.serial_voice_port, self.devices, serial_factory=voice_serial_factory)
                             if settings.serial_voice_port else None)
        self.faces = FaceService(settings.db_path, self.image_store, self.get_face_engine, settings.face_threshold)
        self.vision = VisionService(settings.db_path, self.image_store, lambda: self.detector)
        self.history = HistoryService(settings.db_path)
        self.cameras = CameraService(settings, self.image_store, self.faces, self.vision, lambda: self.camera, self.get_camera_worker)

    def start(self) -> None:
        with self._lock:
            self._start()

    def _start(self) -> None:
        if self._closing:
            raise RuntimeError("Application resources are still stopping")
        if self._started:
            return
        self._closed = False
        self._released.clear()
        self.settings.upload_dir.mkdir(parents=True, exist_ok=True)
        database.init_db(self.settings.db_path)
        database.seed_default_states(self.settings.db_path)
        self._started = True
        if self.settings.preload_yolo:
            self.preload_yolo()
        start_adapter = getattr(self.hardware_adapter, "start", None)
        if start_adapter is not None:
            start_adapter()
        start_camera = getattr(self.camera, "start", None)
        if start_camera is not None:
            start_camera()
        self.dispatcher.start()
        if self.voice_module is not None:
            self.voice_module.start()

    def preload_yolo(self) -> None:
        try:
            preload = getattr(self.detector, "preload", None)
            if preload is not None:
                preload()
        except Exception:
            logger.warning("YOLO preload unavailable; video and non-YOLO features remain available", exc_info=True)

    def get_face_engine(self):
        with self._lock:
            if self._closed or self._closing:
                raise RuntimeError("Application resources are closed or stopping")
            if self.face_engine is None:
                self.face_engine = face.create_face_engine(
                    self.settings.face_backend, detector_model_path=self.settings.face_detector_model,
                    recognizer_model_path=self.settings.face_recognizer_model,
                    detection_max_dimension=self.settings.face_detection_max_dimension,
                    model_cache_dir=self.settings.face_model_cache_dir,
                )
            return self.face_engine

    def get_camera_worker(self):
        with self._lock:
            if self._closed or self._closing:
                raise RuntimeError("Application camera resources are closed or stopping")
            if self.camera_worker is None:
                self.camera_worker = camera_detection.CameraDetectionWorker(
                    self.worker_dir, fetch_frame=lambda: self.camera.fetch_camera_frame(),
                    detect_objects=lambda image_path, annotated_image_path=None: self.detector.detect_objects(image_path, annotated_image_path=annotated_image_path),
                    detect_frame=getattr(self.detector, "detect_frame", None),
                    interval_seconds=self.settings.detection_interval,
                )
            return self.camera_worker

    def close(self) -> None:
        with self._lock:
            if self._closed:
                return
            self._closing = True
            if self.voice_module is not None:
                self.voice_module.close()
            camera_stopped = self.camera_worker is None or self.camera_worker.stop() is not False
            hardware_stopped = self.dispatcher.stop()
            if not camera_stopped or not hardware_stopped:
                raise RuntimeError("Background worker did not stop; dependent clients and models remain open")
            self.camera_worker = None
            errors = []
            for name, resource in (("face", self.face_engine), ("detector", self.detector),
                                   ("camera", self.camera), ("hardware", self.hardware_adapter)):
                if name in self._released or resource is None:
                    continue
                try:
                    close = getattr(resource, "close", None)
                    if close is not None:
                        close()
                    self._released.add(name)
                except Exception as exc:
                    logger.exception("Could not close %s resource", name)
                    errors.append(exc)
            if errors:
                raise RuntimeError("Some application resources did not close") from errors[0]
            self._closed = True
            self._closing = False
            self._started = False
