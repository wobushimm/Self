import asyncio
import tempfile
import time
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch

import httpx
from fastapi import HTTPException
from fastapi.testclient import TestClient

from app import camera, camera_detection
from app.config import Settings
from app.runtime import AppResources
from scripts import orangepi_camera_edge as edge


def jpeg(width=640, height=480):
    return b"\xff\xd8\xff\xc0\x00\x11\x08" + height.to_bytes(2, "big") + width.to_bytes(2, "big") + b"\x03" + b"\x01\x11\x00" * 3


class StreamingTests(unittest.IsolatedAsyncioTestCase):
    async def test_edge_sends_new_frames_once_and_stops_after_camera_failure(self):
        state = edge.CameraState()
        state.update_frame(b"first")
        iterator = edge.camera_mjpeg_frames(state)
        first = await anext(iterator)
        self.assertIn(b"Content-Length: 5\r\n\r\nfirst", first)
        pending = asyncio.create_task(anext(iterator))
        await asyncio.sleep(0.04)
        self.assertFalse(pending.done(), "must not resend a frozen frame as new video")
        state.update_frame(b"second")
        self.assertIn(b"second", await asyncio.wait_for(pending, 1))
        state.update_error("offline")
        self.assertEqual(await anext(iterator), b"--frame--\r\n")
        with self.assertRaises(StopAsyncIteration):
            await anext(iterator)

    async def test_edge_stale_frame_ends_stream(self):
        clock = [0.0]
        state = edge.CameraState(stale_after_seconds=1, time_fn=lambda: clock[0])
        state.update_frame(b"first")
        iterator = edge.camera_mjpeg_frames(state)
        await anext(iterator)
        clock[0] = 2
        self.assertEqual(await anext(iterator), b"--frame--\r\n")

    async def test_proxy_forwards_without_buffering_and_closes_upstream(self):
        class Source(httpx.AsyncByteStream):
            closed = False

            async def __aiter__(self):
                yield b"first-packet"
                yield b"second-packet"

            async def aclose(self):
                self.closed = True

        source = Source()
        clients = []
        real_client = httpx.AsyncClient

        def handler(request):
            self.assertEqual(str(request.url), "http://edge/api/camera/stream")
            return httpx.Response(200, headers={"content-type": "multipart/x-mixed-replace; boundary=frame"}, stream=source)

        def factory(**kwargs):
            clients.append(real_client(transport=httpx.MockTransport(handler), **kwargs))
            return clients[-1]

        with patch.object(camera.httpx, "AsyncClient", side_effect=factory):
            response = await camera.camera_stream_response("http://edge")
            self.assertIn("boundary=frame", response.headers["content-type"])
            self.assertEqual(await anext(response.body_iterator), b"first-packet")
            await response.body_iterator.aclose()  # browser navigates away mid-stream
        self.assertTrue(source.closed)
        self.assertTrue(clients[0].is_closed)

    async def test_proxy_rejects_old_edge_or_wrong_content_type_and_releases_client(self):
        real_client = httpx.AsyncClient
        for status, content_type in [(404, "application/json"), (200, "image/jpeg")]:
            clients = []

            def factory(**kwargs):
                client = real_client(transport=httpx.MockTransport(lambda request: httpx.Response(status, headers={"content-type": content_type})), **kwargs)
                clients.append(client)
                return client

            with patch.object(camera.httpx, "AsyncClient", side_effect=factory):
                with self.assertRaises(HTTPException) as caught:
                    await camera.camera_stream_response("http://edge")
            self.assertEqual(caught.exception.status_code, 503)
            self.assertTrue(clients[0].is_closed)

    async def test_proxy_releases_client_if_browser_disconnects_before_body_starts(self):
        real_client = httpx.AsyncClient
        client = real_client(transport=httpx.MockTransport(lambda request: httpx.Response(
            200, headers={"content-type": "multipart/x-mixed-replace; boundary=frame"}, content=b"unused",
        )))
        with patch.object(camera.httpx, "AsyncClient", return_value=client):
            response = await camera.camera_stream_response("http://edge")

        async def send(message):
            raise RuntimeError("browser already closed")

        async def receive():
            return {"type": "http.disconnect"}

        with self.assertRaises(RuntimeError):
            await response({"type": "http", "asgi": {"spec_version": "2.4"}}, receive, send)
        self.assertTrue(client.is_closed)


class DetectionMetadataTests(unittest.TestCase):
    def test_jpeg_dimensions_and_truncation(self):
        self.assertEqual(camera.jpeg_dimensions(jpeg(1280, 720)), (1280, 720))
        for content in [b"", b"not-jpeg", jpeg()[:10], b"\xff\xd8\xff\xc0\x00\x00"]:
            self.assertEqual(camera.jpeg_dimensions(content), (None, None))

    def test_worker_preserves_default_frequency_and_publishes_source_size(self):
        with tempfile.TemporaryDirectory() as temp:
            worker = camera_detection.CameraDetectionWorker(
                Path(temp), fetch_frame=lambda: camera.CameraFrame(jpeg(), "image/jpeg"),
                detect_objects=lambda *args, **kwargs: [],
            )
            result = worker.run_once()
        self.assertEqual(worker.interval_seconds, 1.0)
        self.assertEqual((result.image_width, result.image_height), (640, 480))
        self.assertLessEqual(result.captured_at, result.updated_at)

    def test_detections_keep_last_boxes_until_new_result_then_clear_or_expire(self):
        detected = SimpleNamespace(content=b"", media_type="image/jpeg", detections=[{"label": "drone", "bbox": [1, 2, 3, 4], "confidence": 0.9}], updated_at=time.time(), captured_at=time.time(), image_width=640, image_height=480)
        worker = Mock()
        worker.latest_frame.return_value = detected
        worker.last_error.return_value = None
        with tempfile.TemporaryDirectory() as root:
            runtime = AppResources(Settings(runtime_dir=Path(root), preload_yolo=False))
            runtime.camera_worker = worker
            a = runtime.cameras.detections()
            b = runtime.cameras.detections()
            self.assertEqual(a["detections"], b["detections"])
            self.assertEqual(a["image_width"], 640)
            detected.detections = []
            self.assertEqual(runtime.cameras.detections()["detections"], [])
            detected.captured_at = time.time() - 100
            expired = runtime.cameras.detections()
            self.assertFalse(expired["ready"])
            self.assertEqual(expired["detections"], [])
            self.assertIn("expired", expired["error"])

    def test_edge_stream_returns_503_when_not_connected(self):
        with TestClient(edge.create_app(edge.CameraState())) as client:
            self.assertEqual(client.get("/api/camera/stream").status_code, 503)


if __name__ == "__main__":
    unittest.main()
