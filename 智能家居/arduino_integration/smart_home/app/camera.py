from __future__ import annotations

import threading
from dataclasses import dataclass
from typing import Any

import anyio
import httpx
from fastapi import HTTPException
from fastapi.responses import StreamingResponse


DEFAULT_CAMERA_EDGE_URL = "http://192.168.137.100:9100"
_CAMERA_HTTP_CLIENT: Any | None = None
_CAMERA_HTTP_CLIENT_LOCK = threading.Lock()


class CameraClient:
    """An application-owned client; no connection is created during module import."""

    def __init__(self, edge_url: str) -> None:
        self.edge_url = edge_url
        self._client = None
        self._lock = threading.Lock()

    def _get_client(self):
        with self._lock:
            if self._client is None:
                self._client = create_camera_http_client()
            return self._client

    def get_camera_status(self) -> dict:
        return get_camera_status(self.edge_url, self._get_client())

    def fetch_camera_frame(self):
        return fetch_camera_frame(self.edge_url, self._get_client())

    async def camera_stream_response(self):
        return await camera_stream_response(self.edge_url)

    def close(self) -> None:
        with self._lock:
            client, self._client = self._client, None
        if client is not None:
            client.close()


@dataclass(frozen=True)
class CameraFrame:
    content: bytes
    media_type: str


def normalize_edge_url(edge_url: str | None = None) -> str:
    return (edge_url or DEFAULT_CAMERA_EDGE_URL).rstrip("/")


def create_camera_http_client() -> Any:
    import httpx

    return httpx.Client(trust_env=False)


def get_camera_http_client() -> Any:
    global _CAMERA_HTTP_CLIENT
    if _CAMERA_HTTP_CLIENT is None:
        with _CAMERA_HTTP_CLIENT_LOCK:
            if _CAMERA_HTTP_CLIENT is None:
                _CAMERA_HTTP_CLIENT = create_camera_http_client()
    return _CAMERA_HTTP_CLIENT


def reset_camera_http_client() -> None:
    global _CAMERA_HTTP_CLIENT
    with _CAMERA_HTTP_CLIENT_LOCK:
        client = _CAMERA_HTTP_CLIENT
        _CAMERA_HTTP_CLIENT = None
    close = getattr(client, "close", None)
    if callable(close):
        close()


def get_camera_status(
    edge_url: str | None = None,
    http_client: Any | None = None,
) -> dict[str, Any]:
    if http_client is None:
        try:
            http_client = get_camera_http_client()
        except ImportError:
            return disconnected_status("httpx is not installed.")

    try:
        response = http_client.get(f"{normalize_edge_url(edge_url)}/api/camera/status", timeout=2.0)
        response.raise_for_status()
        payload = response.json()
    except Exception:
        return disconnected_status("Orange Pi camera service is unavailable")

    return {
        "ok": bool(payload.get("ok", True)),
        "connected": bool(payload.get("connected", False)),
        "message": str(payload.get("message", "Camera status received")),
        "last_frame_at": payload.get("last_frame_at"),
        "frame_stats": payload.get("frame_stats"),
    }


def disconnected_status(message: str) -> dict[str, Any]:
    return {
        "ok": False,
        "connected": False,
        "message": message,
        "last_frame_at": None,
    }


def fetch_camera_frame(
    edge_url: str | None = None,
    http_client: Any | None = None,
) -> CameraFrame:
    if http_client is None:
        http_client = get_camera_http_client()

    response = http_client.get(f"{normalize_edge_url(edge_url)}/api/camera/frame", timeout=5.0)
    response.raise_for_status()
    media_type = response.headers.get("content-type", "image/jpeg").split(";")[0]
    return CameraFrame(content=response.content, media_type=media_type)


def jpeg_dimensions(content: bytes) -> tuple[int | None, int | None]:
    """Read JPEG SOF dimensions without decoding pixels or adding an image dependency."""
    if not content.startswith(b"\xff\xd8"):
        return None, None
    offset = 2
    while offset + 4 <= len(content):
        if content[offset] != 0xFF:
            return None, None
        while offset < len(content) and content[offset] == 0xFF:
            offset += 1
        if offset + 3 > len(content):
            break
        marker = content[offset]
        offset += 1
        if marker in {0xD8, 0x01} or 0xD0 <= marker <= 0xD7:
            continue
        if marker in {0xDA, 0xD9}:
            break
        size = int.from_bytes(content[offset:offset + 2], "big")
        if size < 2 or offset + size > len(content):
            break
        if marker in {0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF} and size >= 8:
            height = int.from_bytes(content[offset + 3:offset + 5], "big")
            width = int.from_bytes(content[offset + 5:offset + 7], "big")
            return (width, height) if width and height else (None, None)
        offset += size
    return None, None


class _CameraStreamingResponse(StreamingResponse):
    def __init__(self, content: Any, close: Any, **kwargs: Any) -> None:
        super().__init__(content, **kwargs)
        self._close_stream = close

    async def __call__(self, scope: Any, receive: Any, send: Any) -> None:
        try:
            await super().__call__(scope, receive, send)
        finally:
            # Covers disconnect before the body generator's first iteration, too.
            await self._close_stream()


async def camera_stream_response(edge_url: str | None = None) -> StreamingResponse:
    # A long upstream connection per viewer; viewers share the edge capture session.
    client = httpx.AsyncClient(trust_env=False, timeout=httpx.Timeout(10.0, connect=3.0))
    upstream = None
    closed = False

    async def close():
        nonlocal closed
        if closed:
            return
        closed = True
        with anyio.CancelScope(shield=True):
            try:
                if upstream is not None:
                    await upstream.aclose()
            finally:
                await client.aclose()

    try:
        upstream = await client.send(
            client.build_request("GET", f"{normalize_edge_url(edge_url)}/api/camera/stream"), stream=True,
        )
        upstream.raise_for_status()
        content_type = upstream.headers.get("content-type", "")
        if not content_type.lower().startswith("multipart/x-mixed-replace") or "boundary=" not in content_type.lower():
            raise ValueError("Edge service did not return an MJPEG stream; update the camera edge script")
    except BaseException as exc:
        await close()
        if isinstance(exc, (httpx.HTTPError, ValueError)):
            raise HTTPException(status_code=503, detail=f"Camera stream unavailable: {exc}") from exc
        raise

    async def chunks():
        try:
            async for chunk in upstream.aiter_bytes():
                yield chunk
        except httpx.HTTPError:
            return
        finally:
            await close()

    return _CameraStreamingResponse(chunks(), close=close, media_type=content_type, headers={
        "Cache-Control": "no-store", "X-Accel-Buffering": "no",
    })
