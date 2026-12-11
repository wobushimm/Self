# Orange Pi Camera Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Connect the Orange Pi USB camera to the Smart Home GUI through a Phase 1 edge-camera service and backend proxy while preserving existing object-detection, face-recognition, and face-registration flows.

**Architecture:** The PC-hosted FastAPI app remains the main API and GUI host. A small Orange Pi edge service exposes camera status and JPEG frames over HTTP. The backend proxies those camera endpoints and routes camera/upload analysis through existing image and face logic.

**Tech Stack:** FastAPI, SQLite, httpx, OpenCV, standard `unittest`, static HTML/CSS/JavaScript.

---

## File Structure

- Create `scripts/orangepi_camera_edge.py`: standalone edge service for the Orange Pi camera.
- Create `app/camera.py`: backend camera client and shared camera helpers.
- Modify `app/schemas.py`: add camera mode request schema.
- Modify `app/main.py`: add camera proxy/analyze routes and reusable image-analysis helpers.
- Modify `app/services.py`: add GUI-safe door/window control helper if needed.
- Modify `static/index.html`: redesign dashboard layout and controls.
- Modify `static/app.js`: add camera polling, mode switching, upload-analysis behavior, and remove old door/window sensor upload flow.
- Modify `static/styles.css`: support new dashboard layout and camera states.
- Update `README.md` and `docs/api.md`: document Phase 1 camera service and GUI use.
- Add or modify tests:
  - `tests/test_camera.py`
  - `tests/test_api.py`
  - `tests/test_static_frontend.py`

---

### Task 1: Add Backend Camera Client

**Files:**
- Create: `app/camera.py`
- Test: `tests/test_camera.py`

- [ ] **Step 1: Write failing tests**

```python
import unittest
from unittest.mock import Mock

from app import camera


class CameraClientTests(unittest.TestCase):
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
        response.headers = {"content-type": "image/jpeg"}
        response.raise_for_status.return_value = None
        client = Mock()
        client.get.return_value = response

        frame = camera.fetch_camera_frame("http://edge", http_client=client)

        self.assertEqual(frame.content, b"jpeg-bytes")
        self.assertEqual(frame.media_type, "image/jpeg")
```

- [ ] **Step 2: Verify RED**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -p test_camera.py
```

Expected: import failure because `app.camera` does not exist.

- [ ] **Step 3: Implement minimal client**

Create `app/camera.py` with:

```python
from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Any


DEFAULT_CAMERA_EDGE_URL = os.getenv("SMART_HOME_CAMERA_EDGE_URL", "http://192.168.137.100:9100")


@dataclass(frozen=True)
class CameraFrame:
    content: bytes
    media_type: str


def normalize_edge_url(edge_url: str | None = None) -> str:
    return (edge_url or DEFAULT_CAMERA_EDGE_URL).rstrip("/")


def get_camera_status(edge_url: str | None = None, http_client: Any | None = None) -> dict[str, Any]:
    if http_client is None:
        import httpx
        with httpx.Client(timeout=2.0) as client:
            return get_camera_status(edge_url, http_client=client)
    try:
        response = http_client.get(f"{normalize_edge_url(edge_url)}/api/camera/status")
        response.raise_for_status()
        payload = response.json()
        return {
            "ok": bool(payload.get("ok", True)),
            "connected": bool(payload.get("connected", False)),
            "message": payload.get("message", "Camera status received"),
            "last_frame_at": payload.get("last_frame_at"),
        }
    except Exception:
        return {
            "ok": False,
            "connected": False,
            "message": "Orange Pi camera service is unavailable",
            "last_frame_at": None,
        }


def fetch_camera_frame(edge_url: str | None = None, http_client: Any | None = None) -> CameraFrame:
    if http_client is None:
        import httpx
        with httpx.Client(timeout=5.0) as client:
            return fetch_camera_frame(edge_url, http_client=client)
    response = http_client.get(f"{normalize_edge_url(edge_url)}/api/camera/frame")
    response.raise_for_status()
    return CameraFrame(
        content=response.content,
        media_type=response.headers.get("content-type", "image/jpeg").split(";")[0],
    )
```

- [ ] **Step 4: Verify GREEN**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -p test_camera.py
```

Expected: tests pass.

- [ ] **Step 5: Commit**

```powershell
git add app/camera.py tests/test_camera.py
git commit -m "feat: add camera edge client"
```

---

### Task 2: Add Orange Pi Edge Camera Service

**Files:**
- Create: `scripts/orangepi_camera_edge.py`
- Test: `tests/test_camera.py`

- [ ] **Step 1: Extend failing tests**

Add tests for parsing camera source and camera capture using fake OpenCV:

```python
from scripts import orangepi_camera_edge


class EdgeCameraServiceTests(unittest.TestCase):
    def test_parse_camera_source_converts_numeric_source(self):
        self.assertEqual(orangepi_camera_edge.parse_camera_source("0"), 0)
        self.assertEqual(orangepi_camera_edge.parse_camera_source("rtsp://cam/live"), "rtsp://cam/live")
```

- [ ] **Step 2: Verify RED**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -p test_camera.py
```

Expected: import failure because `scripts.orangepi_camera_edge` does not exist.

- [ ] **Step 3: Implement edge service**

Create `scripts/orangepi_camera_edge.py` with a small FastAPI app that:

- opens `cv2.VideoCapture(camera_source)`;
- stores latest JPEG bytes and timestamp in memory;
- returns status JSON;
- returns latest JPEG through a FastAPI `Response` whose body is the current JPEG byte buffer and whose media type is `image/jpeg`;
- captures at `--interval`, default `1.0`;
- starts with `uvicorn.run(app, host=args.host, port=args.port)`.

- [ ] **Step 4: Verify GREEN**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -p test_camera.py
```

Expected: tests pass.

- [ ] **Step 5: Commit**

```powershell
git add scripts/orangepi_camera_edge.py tests/test_camera.py
git commit -m "feat: add orange pi camera edge service"
```

---

### Task 3: Add Backend Camera Routes

**Files:**
- Modify: `app/schemas.py`
- Modify: `app/main.py`
- Test: `tests/test_api.py`

- [ ] **Step 1: Write failing API tests**

Add tests that:

- `GET /api/camera/status` returns the mocked camera status;
- `GET /api/camera/frame` returns JPEG bytes;
- `POST /api/camera/analyze` with `mode=object` fetches the camera frame, stores it as an image, runs existing object detection, and returns detections;
- `POST /api/camera/upload-analyze` with `mode=face` reuses face-recognition flow.

- [ ] **Step 2: Verify RED**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest tests.test_api
```

Expected: 404 for new camera routes.

- [ ] **Step 3: Implement minimal backend routes**

Add schema:

```python
class CameraAnalyzeRequest(BaseModel):
    mode: Literal["object", "face"]
```

Add reusable helpers in `app/main.py` with these responsibilities:

- `detect_stored_image(image_id: int) -> dict`: load the image row, validate that its path stays inside `UPLOAD_DIR`, run `vision.detect_objects`, save each detection, include `annotated_image_url` when generated.
- `recognize_saved_face_image(stored: dict) -> dict`: extract the face embedding from `stored["file_path"]`, find the best active face match, apply access rules, write face logs and lock commands, and return the same result shape as `/api/access/face-recognize`.

Add routes with exact public contracts:

- `GET /api/camera/status`: return `camera.get_camera_status()`.
- `GET /api/camera/frame`: return `Response(content=frame.content, media_type=frame.media_type)`.
- `POST /api/camera/analyze`: fetch the latest camera frame, store it as a generated upload, then route by `payload.mode`.
- `POST /api/camera/upload-analyze`: accept multipart `mode` and `file`, store the upload, then route by mode.

- [ ] **Step 4: Verify GREEN**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest tests.test_api
```

Expected: tests pass.

- [ ] **Step 5: Commit**

```powershell
git add app/main.py app/schemas.py tests/test_api.py
git commit -m "feat: add camera proxy api"
```

---

### Task 4: Add Door and Window Device Controls

**Files:**
- Modify: `app/main.py`
- Modify: `app/schemas.py`
- Test: `tests/test_api.py`

- [ ] **Step 1: Write failing tests**

Add tests for:

- `POST /api/services/opening/set` with `{"kind": "door", "value": "closed"}`;
- locked door cannot be opened;
- successful GUI opening changes are recorded as source `gui`.

- [ ] **Step 2: Verify RED**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest tests.test_api
```

Expected: 404 for `/api/services/opening/set`.

- [ ] **Step 3: Implement minimal route**

Reuse existing `schemas.OpeningReading` and `services.set_opening_state`, but persist with source `gui`.

- [ ] **Step 4: Verify GREEN**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest tests.test_api
```

Expected: tests pass.

- [ ] **Step 5: Commit**

```powershell
git add app/main.py tests/test_api.py
git commit -m "feat: add door and window controls"
```

---

### Task 5: Redesign Static GUI

**Files:**
- Modify: `static/index.html`
- Modify: `static/app.js`
- Modify: `static/styles.css`
- Test: `tests/test_static_frontend.py`

- [ ] **Step 1: Write failing static tests**

Add tests asserting:

- camera panel ids exist: `cameraFrame`, `cameraModeObject`, `cameraModeFace`, `cameraUploadForm`, `cameraResult`;
- old `openingBtn` sensor upload button is absent;
- face registration form remains;
- upload analysis endpoint `/api/camera/upload-analyze` appears in `app.js`;
- camera status/frame polling hooks appear in `app.js`.

- [ ] **Step 2: Verify RED**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest tests.test_static_frontend
```

Expected: missing IDs and endpoint strings.

- [ ] **Step 3: Implement new GUI**

Update layout to:

- left status column;
- right camera panel with image/placeholder;
- mode selector;
- upload-photo analysis form below mode selector;
- result box below upload form;
- lower control area for temperature, fan, door, window, and lock;
- separate face registration section.

Update JS to:

- poll `/api/camera/status` and `/api/camera/frame`;
- display disconnected placeholder;
- use selected mode for camera analysis and upload analysis;
- temporarily show upload analysis image/result and restore camera after 4 seconds;
- call `/api/services/opening/set` for door/window controls.

- [ ] **Step 4: Verify GREEN**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest tests.test_static_frontend
```

Expected: tests pass.

- [ ] **Step 5: Commit**

```powershell
git add static/index.html static/app.js static/styles.css tests/test_static_frontend.py
git commit -m "feat: redesign camera dashboard gui"
```

---

### Task 6: Documentation and Full Verification

**Files:**
- Modify: `README.md`
- Modify: `docs/api.md`

- [ ] **Step 1: Document usage**

Document:

- how to run `scripts/orangepi_camera_edge.py` on Orange Pi;
- `SMART_HOME_CAMERA_EDGE_URL`;
- GUI camera behavior;
- Phase 2 NPU conversion is deferred.

- [ ] **Step 2: Run full test suite**

Run:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests
```

Expected: all tests pass.

- [ ] **Step 3: Commit**

```powershell
git add README.md docs/api.md
git commit -m "docs: document orange pi camera phase one"
```

---

## Self-Review

- Spec coverage: every Phase 1 requirement maps to Tasks 1-6.
- Placeholder scan: Phase 2 NPU work is explicitly excluded, not left as an incomplete Phase 1 placeholder.
- Type consistency: camera mode is consistently `object` or `face`; edge URL is consistently `SMART_HOME_CAMERA_EDGE_URL`.
