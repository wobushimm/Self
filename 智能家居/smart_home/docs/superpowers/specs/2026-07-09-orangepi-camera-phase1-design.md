# Orange Pi Camera Phase 1 Design

## Goal

Phase 1 connects the USB camera on the Orange Pi AIpro to the existing Smart Home demo without moving the whole application to the board yet. The browser continues to use the PC-hosted FastAPI app and GUI. The Orange Pi runs a small edge service that exposes the camera status and latest JPEG frame.

NPU `.om` model conversion and native Ascend inference are intentionally deferred to Phase 2. Phase 1 keeps object detection and face recognition on the existing Smart Home backend so the team can validate the full camera and GUI workflow first.

## Architecture

```text
Browser GUI
  -> smart_home FastAPI on PC
    -> Orange Pi edge camera service at SMART_HOME_CAMERA_EDGE_URL
      -> USB camera on Orange Pi
```

The PC backend owns the public API contract, SQLite records, uploads directory, and GUI. The Orange Pi edge service owns only camera capture. The backend calls the edge service through HTTP and exposes local proxy endpoints for the GUI.

The future Phase 3 migration can run both services on the Orange Pi:

```text
Browser GUI
  -> smart_home FastAPI on Orange Pi
    -> edge camera service at http://127.0.0.1:9100
      -> USB camera and local inference
```

That migration should mostly change deployment and `SMART_HOME_CAMERA_EDGE_URL`, not the GUI API.

## Scope

Phase 1 includes:

- Add a small Orange Pi edge camera service script under `scripts/`.
- Add backend camera proxy endpoints:
  - `GET /api/camera/status`
  - `GET /api/camera/frame`
  - `POST /api/camera/analyze`
  - `POST /api/camera/upload-analyze`
- Keep existing uploaded-photo recognition behavior, but make it follow the selected GUI mode.
- Redesign the GUI:
  - left column lists current states;
  - upper-right area shows camera frame, upload result, or disconnected message;
  - camera controls contain mode selection, upload-photo recognition, and result display;
  - lower area contains temperature, fan, door, window, and lock controls;
  - face registration remains a separate upload-photo workflow.
- Remove the old door/window sensor upload form from the GUI.
- Add GUI controls for door/window state as device controls.
- Keep temperature upload.

Phase 1 excludes:

- YOLOv8 `.pt` to ONNX to `.om` conversion.
- Ascend NPU inference implementation.
- Moving the full Smart Home backend to the Orange Pi.
- Authentication and production privacy controls.

## Backend API Details

`GET /api/camera/status` returns a JSON payload shaped for the GUI:

```json
{
  "ok": true,
  "connected": true,
  "message": "Camera connected",
  "last_frame_at": "2026-07-09T12:00:00+00:00"
}
```

If the Orange Pi edge service is unreachable, the endpoint still returns HTTP 200 with:

```json
{
  "ok": false,
  "connected": false,
  "message": "Orange Pi camera service is unavailable",
  "last_frame_at": null
}
```

`GET /api/camera/frame` returns a JPEG from the edge service. If the edge service or camera is unavailable, it returns a clear non-200 response so the GUI can show the disconnected placeholder.

`POST /api/camera/analyze` accepts:

```json
{"mode": "object"}
```

or:

```json
{"mode": "face"}
```

The backend fetches the latest camera frame from the edge service and routes it through the existing image detection or face-recognition logic. This keeps Phase 1 behavior aligned with existing upload APIs.

`POST /api/camera/upload-analyze` accepts multipart form data:

- `mode`: `object` or `face`
- `file`: `.jpg`, `.jpeg`, or `.png`

When mode is `object`, the backend stores the upload and calls existing YOLO detection. When mode is `face`, it stores the upload and calls existing face-recognition logic.

## Edge Service Details

The Orange Pi edge service runs on the board, for example:

```powershell
python scripts/orangepi_camera_edge.py --host 0.0.0.0 --port 9100 --camera-source 0 --interval 1
```

It exposes:

```text
GET /api/camera/status
GET /api/camera/frame
```

The service continuously captures one JPEG frame per interval using OpenCV. If the USB camera cannot be opened or a frame cannot be read, status reports `connected=false` and frame requests return an error response.

## GUI Behavior

The GUI mode selector has two values:

- `object`: camera analysis and uploaded-photo analysis use object detection.
- `face`: camera analysis and uploaded-photo analysis use face recognition.

The camera panel has four display states:

- live camera frame;
- temporary uploaded-photo recognition result;
- disconnected camera placeholder;
- service/model error message.

After uploaded-photo analysis, the GUI temporarily displays the uploaded image or annotated result for 3 to 5 seconds, then resumes showing the live camera frame. If the camera is unavailable when the temporary result expires, the camera panel shows the disconnected placeholder.

Face registration remains separate. It still uses name, role, and uploaded registration photo.

## Configuration

The backend reads the Orange Pi edge service URL from:

```text
SMART_HOME_CAMERA_EDGE_URL
```

Default:

```text
http://192.168.137.100:9100
```

For a future all-on-Orange-Pi deployment, set:

```text
SMART_HOME_CAMERA_EDGE_URL=http://127.0.0.1:9100
```

## Testing Strategy

- Unit-test edge camera capture with fake OpenCV objects.
- Unit-test camera client behavior with fake HTTP responses.
- API-test backend proxy and analysis routes with mocked camera client and mocked existing inference functions.
- Static frontend tests check the new layout hooks and removed old door/window sensor upload controls.
- Full regression command remains:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests
```

## Open Decisions

No open product decisions remain for Phase 1. Phase 2 will separately decide the exact YOLOv8 export path and `.om` post-processing implementation.
