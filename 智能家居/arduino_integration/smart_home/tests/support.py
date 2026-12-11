import io
import tempfile
import unittest
from pathlib import Path

from fastapi.testclient import TestClient
from PIL import Image

from app import vision
from app.config import Settings
from app.main import create_app
from app.runtime import AppResources

_buffer = io.BytesIO()
Image.new("RGB", (16, 9), (70, 100, 130)).save(_buffer, format="JPEG")
JPEG_BYTES = _buffer.getvalue()


class TestDetector:
    def preload(self):
        return None

    def detect_objects(self, *args, **kwargs):
        raise vision.YoloModelNotFound("YOLO model not found at models/yolo/best.pt")


class IsolatedAppTestCase(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp_dir.cleanup)
        self.temp_path = Path(self.temp_dir.name)
        self.db_path = self.db = self.temp_path / "test.db"
        self.uploads = self.temp_path / "uploads"
        self.settings = Settings(db_path=self.db_path, upload_dir=self.uploads,
                                 runtime_dir=self.temp_path / "runtime", preload_yolo=False)
        self.runtime = AppResources(self.settings, detector=TestDetector())
        self.application = create_app(resources=self.runtime)
        self.client = TestClient(self.application)
        self.client.__enter__()
        self.addCleanup(self.client.__exit__, None, None, None)
