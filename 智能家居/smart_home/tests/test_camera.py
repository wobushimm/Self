import unittest
from unittest.mock import Mock
from unittest.mock import patch

from fastapi.testclient import TestClient

from app import camera
from scripts import orangepi_camera_edge


class CameraClientTests(unittest.TestCase):
    def tearDown(self):
        camera.reset_camera_http_client()

    def test_default_http_client_ignores_proxy_environment(self):
        client_factory = Mock(return_value=Mock())
        httpx_module = Mock(Client=client_factory)

        with patch.dict("sys.modules", {"httpx": httpx_module}):
            created = camera.create_camera_http_client()

        self.assertIs(created, client_factory.return_value)
        client_factory.assert_called_once_with(trust_env=False)

    def test_default_http_client_is_reused_for_camera_requests(self):
        client = Mock()
        client.get.return_value = Mock(
            content=b"jpeg-bytes",
            headers={"content-type": "image/jpeg"},
            raise_for_status=Mock(return_value=None),
        )
        factory = Mock(return_value=client)
        original_factory = camera.create_camera_http_client
        camera.create_camera_http_client = factory
        try:
            camera.fetch_camera_frame("http://edge")
            camera.fetch_camera_frame("http://edge")
        finally:
            camera.create_camera_http_client = original_factory

        factory.assert_called_once()
        self.assertEqual(client.get.call_count, 2)

    def test_status_returns_edge_payload_when_service_responds(self):
        response = Mock()
        response.json.return_value = {
            "ok": True,
            "connected": True,
            "message": "Camera connected",
            "last_frame_at": "2026-07-09T12:00:00+00:00",
        }
        response.raise_for_status.return_value = None
        client = Mock()
        client.get.return_value = response

        status = camera.get_camera_status("http://edge/", http_client=client)

        self.assertEqual(client.get.call_args.args[0], "http://edge/api/camera/status")
        self.assertTrue(status["ok"])
        self.assertTrue(status["connected"])
        self.assertEqual(status["message"], "Camera connected")
        self.assertEqual(status["last_frame_at"], "2026-07-09T12:00:00+00:00")

    def test_status_returns_disconnected_payload_when_edge_service_fails(self):
        client = Mock()
        client.get.side_effect = RuntimeError("network down")

        status = camera.get_camera_status("http://edge", http_client=client)

        self.assertFalse(status["ok"])
        self.assertFalse(status["connected"])
        self.assertIn("unavailable", status["message"])
        self.assertIsNone(status["last_frame_at"])

    def test_fetch_camera_frame_returns_jpeg_bytes_and_content_type(self):
        response = Mock()
        response.content = b"jpeg-bytes"
        response.headers = {"content-type": "image/jpeg; charset=binary"}
        response.raise_for_status.return_value = None
        client = Mock()
        client.get.return_value = response

        frame = camera.fetch_camera_frame("http://edge", http_client=client)

        self.assertEqual(client.get.call_args.args[0], "http://edge/api/camera/frame")
        self.assertEqual(frame.content, b"jpeg-bytes")
        self.assertEqual(frame.media_type, "image/jpeg")


class _FakeEncodedImage:
    def __init__(self, data):
        self.data = data

    def tobytes(self):
        return self.data


class _FakeCapture:
    def __init__(self, opened=True, frame=b"frame"):
        self.opened = opened
        self.frame = frame
        self.frames = list(frame) if isinstance(frame, list) else None
        self.released = False
        self.read_count = 0

    def isOpened(self):
        return self.opened

    def read(self):
        self.read_count += 1
        if self.frames is not None:
            if not self.frames:
                return False, None
            frame = self.frames.pop(0)
            return frame is not None, frame
        return self.frame is not None, self.frame

    def release(self):
        self.released = True


class _FakeFrame:
    shape = (480, 640, 3)

    def mean(self):
        return 3.2

    def min(self):
        return 0

    def max(self):
        return 18


class _FakeCv2:
    IMWRITE_JPEG_QUALITY = 1

    def __init__(self, capture):
        self.capture = capture
        self.sources = []
        self.encode_calls = []

    def VideoCapture(self, source):
        self.sources.append(source)
        return self.capture

    def imencode(self, extension, frame, params):
        self.encode_calls.append((extension, frame, params))
        if frame == b"bad-frame":
            return False, None
        return True, _FakeEncodedImage(b"jpeg-bytes")


class EdgeCameraServiceTests(unittest.TestCase):
    def test_parse_camera_source_converts_numeric_source(self):
        self.assertEqual(orangepi_camera_edge.parse_camera_source("0"), 0)
        self.assertEqual(orangepi_camera_edge.parse_camera_source(" 2 "), 2)
        self.assertEqual(
            orangepi_camera_edge.parse_camera_source("rtsp://camera.local/live"),
            "rtsp://camera.local/live",
        )

    def test_capture_frame_reads_camera_and_encodes_jpeg(self):
        capture = _FakeCapture(opened=True, frame=b"raw-frame")
        cv2 = _FakeCv2(capture)

        frame = orangepi_camera_edge.capture_frame_jpeg(0, cv2_module=cv2, jpeg_quality=85)

        self.assertEqual(frame, b"jpeg-bytes")
        self.assertEqual(cv2.sources, [0])
        self.assertEqual(cv2.encode_calls, [(".jpg", b"raw-frame", [cv2.IMWRITE_JPEG_QUALITY, 85])])
        self.assertTrue(capture.released)

    def test_camera_session_discards_warmup_frames_and_reuses_open_capture(self):
        capture = _FakeCapture(opened=True, frame=[b"black-1", b"black-2", b"raw-1", b"raw-2"])
        cv2 = _FakeCv2(capture)

        with orangepi_camera_edge.CameraCaptureSession(
            0,
            cv2_module=cv2,
            jpeg_quality=80,
            warmup_reads=2,
        ) as session:
            first = session.read_jpeg()
            second = session.read_jpeg()

        self.assertEqual(first, b"jpeg-bytes")
        self.assertEqual(second, b"jpeg-bytes")
        self.assertEqual(cv2.sources, [0])
        self.assertEqual(
            cv2.encode_calls,
            [
                (".jpg", b"raw-1", [cv2.IMWRITE_JPEG_QUALITY, 80]),
                (".jpg", b"raw-2", [cv2.IMWRITE_JPEG_QUALITY, 80]),
            ],
        )
        self.assertEqual(capture.read_count, 4)
        self.assertTrue(capture.released)

    def test_camera_session_reports_frame_diagnostics(self):
        capture = _FakeCapture(opened=True, frame=_FakeFrame())
        cv2 = _FakeCv2(capture)

        with orangepi_camera_edge.CameraCaptureSession(
            0,
            cv2_module=cv2,
            warmup_reads=0,
        ) as session:
            captured = session.read_frame()

        self.assertEqual(captured.content, b"jpeg-bytes")
        self.assertEqual(
            captured.stats,
            {
                "width": 640,
                "height": 480,
                "channels": 3,
                "mean_brightness": 3.2,
                "min_brightness": 0.0,
                "max_brightness": 18.0,
                "black_frame": True,
            },
        )

    def test_capture_frame_reports_open_read_and_encode_failures(self):
        cases = [
            (_FakeCapture(opened=False, frame=b"raw-frame"), "Cannot open camera source"),
            (_FakeCapture(opened=True, frame=None), "Cannot read frame from camera"),
            (_FakeCapture(opened=True, frame=b"bad-frame"), "Cannot encode camera frame as JPEG"),
        ]

        for capture, message in cases:
            with self.subTest(message=message):
                with self.assertRaisesRegex(orangepi_camera_edge.CameraCaptureError, message):
                    orangepi_camera_edge.capture_frame_jpeg(0, cv2_module=_FakeCv2(capture))
                self.assertTrue(capture.released)

    def test_edge_app_reports_status_and_serves_latest_frame(self):
        state = orangepi_camera_edge.CameraState()
        state.update_frame(b"jpeg-bytes", {"width": 640, "height": 480})
        client = TestClient(orangepi_camera_edge.create_app(state))

        status_response = client.get("/api/camera/status")
        frame_response = client.get("/api/camera/frame")

        self.assertEqual(status_response.status_code, 200)
        self.assertTrue(status_response.json()["connected"])
        self.assertEqual(status_response.json()["frame_stats"]["width"], 640)
        self.assertEqual(frame_response.status_code, 200)
        self.assertEqual(frame_response.content, b"jpeg-bytes")
        self.assertEqual(frame_response.headers["content-type"], "image/jpeg")

    def test_edge_app_reports_disconnected_when_no_frame_is_available(self):
        state = orangepi_camera_edge.CameraState()
        state.update_error("Cannot open camera source: 0")
        client = TestClient(orangepi_camera_edge.create_app(state))

        status_response = client.get("/api/camera/status")
        frame_response = client.get("/api/camera/frame")

        self.assertEqual(status_response.status_code, 200)
        self.assertFalse(status_response.json()["connected"])
        self.assertIn("Cannot open camera", status_response.json()["message"])
        self.assertEqual(frame_response.status_code, 503)

    def test_edge_state_clears_stale_frame_after_capture_error(self):
        state = orangepi_camera_edge.CameraState()
        state.update_frame(b"old-jpeg", {"width": 640})

        state.update_error("Cannot read frame from camera.")

        self.assertFalse(state.status()["connected"])
        self.assertIsNone(state.frame())

    def test_edge_app_marks_camera_disconnected_when_frame_is_stale(self):
        now = [100.0]
        state = orangepi_camera_edge.CameraState(
            stale_after_seconds=5,
            time_fn=lambda: now[0],
        )
        state.update_frame(b"old-jpeg", {"width": 640})
        now[0] = 106.0
        client = TestClient(orangepi_camera_edge.create_app(state))

        status_response = client.get("/api/camera/status")
        frame_response = client.get("/api/camera/frame")

        self.assertEqual(status_response.status_code, 200)
        self.assertFalse(status_response.json()["connected"])
        self.assertIn("stale", status_response.json()["message"])
        self.assertEqual(frame_response.status_code, 503)


if __name__ == "__main__":
    unittest.main()
