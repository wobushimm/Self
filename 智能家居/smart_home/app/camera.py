from __future__ import annotations

import os
import threading
from dataclasses import dataclass
from typing import Any


DEFAULT_CAMERA_EDGE_URL = os.getenv("SMART_HOME_CAMERA_EDGE_URL", "http://192.168.137.100:9100")
_CAMERA_HTTP_CLIENT: Any | None = None
_CAMERA_HTTP_CLIENT_LOCK = threading.Lock()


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
