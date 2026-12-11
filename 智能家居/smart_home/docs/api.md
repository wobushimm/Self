# Smart Home Demo API

Base URL during local development: `http://127.0.0.1:8000`

## Health

`GET /api/health`

Returns backend status.

## States

`GET /api/states`

Returns all current device states.

`GET /api/states/{entity_id}`

Returns one device state, such as `sensor.indoor_temperature`.

## Sensor Upload

`POST /api/sensors/temperature`

```json
{"value": 31.5}
```

If the temperature is at least `30.0C`, the demo automatically turns on `fan.air_conditioner`.

`POST /api/sensors/opening`

```json
{"kind": "door", "value": "open"}
```

`kind` can be `door` or `window`. `value` can be `open` or `closed`.

## Remote Control

`POST /api/services/light/set`

```json
{"power": "on", "brightness": 80}
```

`POST /api/services/fan/set`

```json
{"power": "on"}
```

`POST /api/services/opening/set`

```json
{"kind": "door", "value": "closed"}
```

`kind` can be `door` or `window`. `value` can be `open` or `closed`. This endpoint is used by the GUI as a remote-control command and records source `gui`; `/api/sensors/opening` remains the hardware/simulator state-upload endpoint.

`POST /api/services/lock/unlock`

```json
{}
```

`POST /api/services/lock/lock`

```json
{}
```

Door lock rules:

- A locked door cannot be reported as `open`.
- An open door cannot be locked or unlocked.

## History

`GET /api/history?limit=30`

Returns recent state history, GUI/automation commands, and face access logs.

## Image Upload and Demo Detection

`POST /api/images/upload`

Send multipart form data with a file field named `file`.
Allowed file extensions are `.jpg`, `.jpeg`, and `.png`.

`POST /api/vision/detect`

```json
{"image_id": 1}
```

`image_id` is required and must come from `/api/images/upload`.

The backend loads YOLO weights from `models/yolo/best.pt` by default and returns object detections such as `drone` and `fire_extinguisher`. It also saves an annotated result image with YOLO boxes, labels, and confidence values when Ultralytics produces a renderable result. If the model file is missing, the endpoint returns `503` with a clear error message.

Example response:

```json
{
  "ok": true,
  "image_id": 1,
  "detections": [
    {"label": "drone", "confidence": 0.94, "bbox": [1, 2, 3, 4]}
  ],
  "model": "models/yolo/best.pt",
  "annotated_image_url": "/uploads/frame-detected-a1b2c3.jpg"
}
```

If the model file is stored elsewhere, set `SMART_HOME_YOLO_MODEL` before starting the backend.
The default YOLO confidence threshold is `0.55`; set `SMART_HOME_YOLO_CONF` before startup to make detection stricter or looser.
`annotated_image_url` is included only when the annotated image file was saved successfully. The YOLO annotation path requires OpenCV from `opencv-python-headless` in `requirements.txt`.

## Orange Pi Camera

Phase 1 keeps the main Smart Home backend and GUI on the PC, while the Orange Pi runs a small camera edge service. The backend connects to `SMART_HOME_CAMERA_EDGE_URL`, defaulting to:

```text
http://192.168.137.100:9100
```

Run this on the Orange Pi:

```bash
python scripts/orangepi_camera_edge.py --host 0.0.0.0 --port 9100 --camera-source 0 --interval 1 --warmup-reads 12
```

`--warmup-reads` discards the first frames after opening the USB camera, which helps avoid black frames while auto exposure is still settling.

`GET /api/camera/status`

Returns camera service state proxied from the Orange Pi.

Example connected response:

```json
{
  "connected": true,
  "message": "Camera frame ready",
  "last_frame_at": "2026-07-09T10:20:30Z",
  "frame_stats": {
    "width": 640,
    "height": 480,
    "channels": 3,
    "mean_brightness": 72.4,
    "min_brightness": 0.0,
    "max_brightness": 238.0,
    "black_frame": false
  }
}
```

If the Orange Pi service is unreachable, the backend still returns a JSON status with `connected: false` so the GUI can show a disconnected placeholder.
When `frame_stats.black_frame` is `true`, OpenCV is receiving a very dark frame from the camera device itself.

`GET /api/camera/frame`

Returns the latest JPEG camera frame. The GUI polls this endpoint about once per second and polls camera status separately so slow status checks do not block live frame refreshes.

`GET /api/camera/detected-frame`

Returns the latest cached YOLO-annotated camera JPEG. The first request starts a backend detection worker. When the worker has not finished its first detection, or when the worker reports an error, the endpoint falls back to the raw camera frame; if the raw frame also cannot be fetched, it returns `503`.

The worker fetches the newest camera frame and runs object detection every `SMART_HOME_CAMERA_DETECTION_INTERVAL` seconds, defaulting to `1.0`. The PC backend also tries to preload YOLO weights at startup to reduce the first detection delay. Set `SMART_HOME_PRELOAD_YOLO=0` before startup to skip that preload.

`GET /api/camera/detections`

Returns the latest cached object-detection metadata for the camera frame. The GUI uses this small JSON response to render result chips below the camera while the image itself comes from `GET /api/camera/detected-frame`.

```json
{
  "ok": true,
  "ready": true,
  "detections": [
    {"label": "drone", "confidence": 0.91, "bbox": [1, 2, 30, 40]}
  ],
  "updated_at": 123.0
}
```

When the worker is not ready or has an active error, `ready` is `false`, `detections` is an empty list, and `updated_at` is `null`.

`POST /api/camera/analyze`

```json
{"mode": "object"}
```

`mode` can be `object` or `face`. The backend fetches the latest camera frame, stores it under `uploads/`, then routes it through the existing YOLO object-detection or face-recognition flow. The GUI object mode displays `GET /api/camera/detected-frame`; face recognition remains manual from the live camera through this endpoint.

Object response shape:

```json
{
  "ok": true,
  "mode": "object",
  "image_id": 5,
  "file_url": "/uploads/camera-frame-a1b2c3.jpg",
  "object_detection": {
    "ok": true,
    "image_id": 5,
    "detections": [],
    "model": "models/yolo/best.pt",
    "annotated_image_url": "/uploads/camera-frame-detected-a1b2c3.jpg"
  }
}
```

Face response shape:

```json
{
  "ok": true,
  "mode": "face",
  "image_id": 6,
  "file_url": "/uploads/camera-frame-a1b2c3.jpg",
  "face_access": {
    "ok": true,
    "image_id": 6,
    "file_url": "/uploads/camera-frame-a1b2c3.jpg",
    "result": {
      "authorized": true,
      "decision": "allow",
      "person_name": "Alice",
      "similarity": 0.82,
      "message": "Access granted",
      "lock_changed": true
    }
  }
}
```

`POST /api/camera/upload-analyze`

Send multipart form data:

- `mode`: `object` or `face`
- `file`: `.jpg`, `.jpeg`, or `.png`

This endpoint lets the GUI preserve uploaded-photo recognition below the camera. When the camera is connected, uploaded-photo results stay in the camera frame area for about 12 seconds before live polling resumes. When the camera is disconnected, the uploaded-photo result stays visible until the next upload.
In the GUI, uploaded-photo previews can be clicked to open a large-image modal without resizing the main dashboard layout.

## Face Access

`GET /api/access/faces`

Returns active registered people.

`POST /api/access/faces/register`

Send multipart form data:

- `person_name`: required display name
- `role`: optional role, defaults to `Resident`
- `file`: `.jpg`, `.jpeg`, or `.png` face image

The backend stores the uploaded image, extracts an SFace embedding, and saves it in SQLite.

The GUI can also enroll from the Orange Pi camera without a separate API. While the face-management page is active, it previews `GET /api/camera/frame`, holds a captured JPEG in browser memory for confirmation, and submits that JPEG as the `file` field to this endpoint. Retaking or selecting a local file replaces the in-memory capture before registration.

Privacy note: in this demo, uploaded face images are stored under `uploads/` and served by the public `/uploads/` route so the GUI can preview them. Use consenting demo images only, or add authentication/access control before storing real face data.

Example response:

```json
{
  "ok": true,
  "person": {"id": 1, "person_name": "Alice", "role": "Owner", "active": true},
  "image_id": 3,
  "file_url": "/uploads/alice.jpg",
  "embedding": {
    "id": 1,
    "model": "opencv-yunet-sface",
    "face_bbox": [12, 18, 80, 96]
  }
}
```

`DELETE /api/access/faces/{person_id}`

Permanently removes a registered person. The API deletes that person's face embeddings, the registration image's detection records, and its `images` record. It also attempts to remove the registration file only when its resolved path is inside `UPLOAD_DIR`.

Missing files and unsafe image paths do not make the deletion fail. Historical face access logs, device state history, and control commands are retained for audit history. Unknown people return `404`.

Example response:

```json
{
  "ok": true,
  "deleted_person": {
    "id": 4,
    "person_name": "Alice",
    "role": "Owner",
    "image_id": 3,
    "active": true,
    "created_at": "2026-07-10T12:00:00+00:00"
  },
  "deleted_image": {
    "id": 3,
    "filename": "alice.jpg",
    "file_deleted": true
  }
}
```

`POST /api/access/face-recognize`

Send multipart form data with a face image field named `file`.

The backend extracts an embedding from the uploaded image, compares it with active registered embeddings using cosine similarity, and unlocks the front door when the best match is at least `SMART_HOME_FACE_THRESHOLD` (`0.55` by default).

Example response:

```json
{
  "ok": true,
  "image_id": 4,
  "file_url": "/uploads/door.jpg",
  "result": {
    "authorized": true,
    "decision": "allow",
    "person_name": "Alice",
    "role": "Owner",
    "matched_person_id": 1,
    "similarity": 0.82,
    "threshold": 0.55,
    "message": "Access granted",
    "lock_changed": true
  }
}
```

Face model files are expected at:

```text
models/face/face_detection_yunet_2023mar.onnx
models/face/face_recognition_sface_2021dec.onnx
```

Set `SMART_HOME_FACE_DETECTOR_MODEL`, `SMART_HOME_FACE_RECOGNIZER_MODEL`, or `SMART_HOME_FACE_THRESHOLD` to override these defaults.
