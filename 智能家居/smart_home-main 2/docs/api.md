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

This endpoint records sensor observations even if the door is logically locked. An open-door/locked-lock conflict sets `state.attributes.lock_conflict` to `true` and returns `warnings: ["door_open_while_locked"]`. The lock state is preserved. A later closed-door observation clears the conflict; the GUI displays the active conflict on the door card. Observations are saved to state history with source `sensor_upload`.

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

`kind` can be `door` or `window`. `value` can be `open` or `closed`. This endpoint records source `gui`; `/api/sensors/opening` remains the hardware/simulator state-upload endpoint. The redesigned GUI no longer calls either opening endpoint (windows were removed from the UI); both are kept for offline compatibility.

`POST /api/services/lock/unlock` — servo **open door** command.

```json
{}
```

`POST /api/services/lock/lock` — servo **close door** command. With the Arduino adapter this sends the firmware-supported `LOCK` command; A still auto-closes about 3 seconds after opening. There is no door-position sensor, so success means the servo command was executed, not that the door position was verified.

```json
{}
```

Door lock rules:

- A GUI command cannot open a locked door. Sensor observations can report an open locked door and produce a conflict warning instead of being rejected.
- An open door cannot be locked or unlocked.
- When the PC door-access lock is `locked`, both endpoints return `409` ("Door access is locked; PC door open/close is disabled").

### PC door-access lock

`POST /api/services/access/lock` and `POST /api/services/access/unlock` (no body) set the persistent entity `lock.door_access` to `locked` / `unlocked` and return `{"ok": true, "state": {...}, "changed": bool}`. New databases default to `unlocked`. The change is stored in `device_states` and state history but never enters the hardware command queue.

While locked:

- GUI open/close (`/api/services/lock/unlock`, `/api/services/lock/lock`) returns `409`.
- An authorized face match does not create an open command; the result contains `access_locked: true` and the message "Access granted, but PC door access lock is active".
- The automatic close after a stranger is detected is skipped.
- The physical keypad still opens the door locally on board A; the PC lock cannot block it (`capabilities.pc_access_lock_blocks_keypad = false`).

## History

`GET /api/history?limit=30`

Returns recent state history, GUI/automation commands, and face access logs.

Optional query parameters:

| Parameter | Meaning |
| --- | --- |
| `start_time` | Inclusive start, ISO 8601 datetime |
| `end_time` | Inclusive end, ISO 8601 datetime |
| `entity_id` | Optional filter, see the whitelist below; omit for all entities |
| `limit` | Maximum rows per list, 1–500, default 30 |

Offset-aware times are converted to UTC; a datetime without a timezone is treated as UTC. The GUI accepts local dates and converts them to UTC before requesting the API, then displays timestamps in the browser's local timezone. Reversed ranges, invalid dates, unsupported entity IDs and invalid limits return `422`. Either time boundary may be omitted.

The response retains `history`, `commands`, and `face_logs`, and adds:

- `summary.count`: number of state-history records across the entire filtered range, before applying `limit`.
- `summary.temperature`: `count`, `min`, `max`, `avg` across matching numeric temperature samples. Empty/non-temperature selections have count 0 and null aggregates.
- `summary.temperature_entity_id`: the temperature entity used for the statistics and trend. Filtering by `sensor.indoor_temperature_raw` uses the real sensor temperature; otherwise (no filter or `sensor.indoor_temperature`) it is the control temperature, which includes demo overrides.
- `temperature_history`: most recent up to 200 matching temperature samples, ordered chronologically for the trend plot. This series is bounded; the summary is computed from the full range.
- `filters`: normalized UTC boundaries and the requested entity ID.

`entity_id` whitelist: the original device entities (`sensor.indoor_temperature`, `binary_sensor.front_door`, `binary_sensor.window`, `light.living_room`, `fan.air_conditioner`, `lock.front_door`), plus `sensor.indoor_temperature_raw`, `sensor.indoor_humidity`, `sensor.light_raw`, `sensor.darkness`, `binary_sensor.pir`, `binary_sensor.presence`, `keypad.password` (result only, never the password) and `lock.door_access`.

Time filtering applies to all three lists. Entity filtering applies to states and commands; face logs are included only for all entities, `lock.front_door` or `lock.door_access`. Rows are ordered by event time with ID as a tie-breaker. The GUI requests `limit=100`, displays the total versus displayed state count, and plots at most 200 temperature samples.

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
python scripts/orangepi_camera_edge.py --host 0.0.0.0 --port 9100 --camera-source 0 --interval 0.1 --jpeg-quality 80 --warmup-reads 12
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

Returns a single latest JPEG for snapshots, face enrollment/recognition and the detection sampler. Live playback uses the stream endpoint instead.

`GET /api/camera/stream`

Available on both the edge service and PC backend. Returns `multipart/x-mixed-replace; boundary=frame`, with per-part JPEG Content-Type and Content-Length, `Cache-Control: no-store` and proxy buffering disabled. The edge publishes only newly captured frames from one shared camera capture session. The PC keeps one asynchronous upstream connection per browser player and forwards bytes without accumulating the entire response. Disconnecting closes the upstream response and client. No camera/old edge/mismatched content type returns `503`; an error after streaming begins ends the response so the player can reconnect.

The browser reads the long response with a bounded incremental decoder. It drops queued display frames to favor the newest frame, releases Blob URLs, and cancels streams on navigation, hidden tabs or page unload. Connection EOF, invalid frames and a 10-second read timeout trigger retry via a one-second watchdog. The edge defaults to a 0.1-second capture interval and JPEG quality 80; actual FPS is hardware dependent. Update and restart the edge script as well as the backend before use.

`POST /api/camera/snapshot`

No request fields are needed. Fetches the current raw camera JPEG, saves a uniquely named file in the PC backend's `uploads/`, and records it in the `images` table. Returns `ok`, `image_id`, `filename`, `file_url`, `saved_at`, and `storage`. It does not run YOLO, recognize a face, or change the door lock. The GUI provides a separate capture button in both modes, saved-photo preview, local save time/path and a download link while retaining the live view. Camera connection failures and empty frames return `503` without creating an image record.

`GET /api/camera/detected-frame`

Legacy single-image endpoint, retained for compatibility. Returns the latest cached YOLO-annotated camera JPEG. The first request starts a backend detection worker. When the worker has not finished its first detection, or when the worker reports an error, the endpoint falls back to the raw camera frame; if the raw frame also cannot be fetched, it returns `503`.

The worker fetches the newest camera frame and runs object detection every `SMART_HOME_CAMERA_DETECTION_INTERVAL` seconds, defaulting to `1.0`. The PC backend also tries to preload YOLO weights at startup to reduce the first detection delay. Set `SMART_HOME_PRELOAD_YOLO=0` before startup to skip that preload.

`GET /api/camera/detections`

Returns the latest cached detection metadata: `detections`, `updated_at`, `captured_at` (Unix seconds), `image_width`, `image_height`, `ready`, `error`, and `max_age_seconds`. Bbox coordinates refer to the raw source image dimensions. The browser reads this cached metadata every 0.5 seconds; the YOLO worker cadence remains 1 second by default. Reading cached results does not start another inference per request.

The GUI draws boxes above the raw MJPEG video using an SVG viewBox and matching letterboxing. It retains the last result between detections, replaces all boxes when a new result arrives, and clears them for an empty successful result. Mode changes, camera disconnects, errors or expired results clear the overlay. Results older than `max(5 seconds, 3 * detection interval)` from capture are not marked ready. This display does not track object motion between detections.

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

`mode` can be `object` or `face`. The backend fetches the latest camera frame, stores it under `uploads/`, then routes it through the existing YOLO object-detection or face-recognition flow. The GUI object mode uses raw MJPEG plus a separate detection overlay. Face recognition remains manual through this endpoint; its result contains the stored photo time in `face_access.captured_at` (ISO 8601). The GUI displays the captured photo and result separately without replacing or stopping live video, and prevents duplicate manual recognition requests while one is pending.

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

Uploaded-photo results appear in a separate persistent preview/result panel. They do not replace the live video or its detection overlay. A later analysis replaces the preview.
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

The GUI can also enroll from the Orange Pi camera without a separate API. While the face-management page is active, it plays `GET /api/camera/stream`. Capture fetches a separate single JPEG from `GET /api/camera/frame` and holds it in browser memory for confirmation beside the continuing video; registration submits that JPEG as the `file` field to this endpoint. Retaking or selecting a local file replaces the in-memory capture before registration.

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

## Application boundaries and consistency

The public API contract is preserved by `tests/fixtures/api_contract.json`. Routers delegate to application-scoped services. Device updates commit state, history and command records together. Face inference runs outside the write transaction; authorization and current door/lock state are re-read inside the transaction before a decision is committed. A failed registration rolls back image/person/embedding records and cleans up its staged file.

Uploads must contain JPEG or PNG data. Defaults are 10 MiB per file and 20,000,000 pixels; configure `SMART_HOME_MAX_UPLOAD_BYTES` and `SMART_HOME_MAX_IMAGE_PIXELS` before starting the app. Invalid content returns 400; file/pixel limits return 413. Nonfinite temperatures such as NaN and Infinity return 422 without changing state.

`create_app()` reads validated Settings and owns an AppResources container. Tests can create separate apps with independent databases, upload mounts, camera clients and detectors. Schema setup and seeding occur during startup, not normal state requests. Worker shutdown must succeed before its shared camera client is closed. See `docs/refactoring.md` for extension and testing patterns.
## 第四批新增硬件接口

- `GET /api/hardware/status`：适配器状态及每个设备的 `desired`、`reported`、`command`、`blocked_by`。反馈未知为 `null`，反馈与软件期望分别记录，超过 30 秒标记过期。
- `GET /api/hardware/commands/{command_id}`：命令目标与执行状态，未找到返回 404。历史控制命令没有自动回填为待执行记录。
- `POST /api/hardware/observations`：上报 `entity_id`、`value`、`attributes`、带时区的 `observed_at`（可省略）、`source`，可附相关 `command_id`。返回 `accepted` 是否采纳新采样；旧/重复采样不覆盖新值。

默认适配器离线；命令提交成功不等于硬件动作完成。队列与业务事务原子提交，过期或不确定结果不会自动重放。详见 [硬件接入契约](hardware-integration.md)。以上为新增接口，原有接口路径和响应保持。

## 双 Arduino 集成模式

- `POST /api/hardware/keypad/password`：验证当前键盘密码并修改，JSON 含 old_password/new_password 两个字符串，均为 6 位 ASCII 数字。确认新密码在 GUI 完成。成功仅在固件保存及校验后返回 `{"ok":true,"result":"succeeded","audit_recorded":true}`，不解锁。输入错误返回脱敏 422，过大请求 413，旧密码错误/不支持返回 409，离线/存储错误 503，结果不确定 504。请求不落库、不自动重试，历史只记录结果；没有读取密码或忘记密码重置接口。

- `POST /api/hardware/automation/{device}`：device 为 fan 或 light，恢复对应 A 板本地自动模式；进入现有命令队列并等待匹配 ACK。未配置 Arduino 或 device 无效返回 409。
- `GET /api/hardware/status` 的 adapter 补充 port、baudrate、dht_valid、error 和 capabilities；capabilities 提供 fan_manual_override_seconds=30、light_manual_override_seconds=null（持续手动）、temperature_demo_seconds=10，以及门/锁位反馈缺失、ACK 仅为固件执行。
- `GET /api/hardware/status` 可通过 `voice_module` 查看语音模块的 `port`、`baudrate`、`connected` 和串口 `error`。未配置语音串口时该字段为 `null`。`connected` 表示 PC 已打开串口，设备执行结果通过原有命令状态查询。
- 连接后增加 sensor.indoor_humidity、sensor.light_raw、sensor.darkness、binary_sensor.presence、binary_sensor.pir；无有效读数时保持未知或上次有效读数，dht_valid=false 表示当前故障。时间戳是 PC 收到数据的时间。
- Arduino 模式下 `POST /api/sensors/temperature` 下发 10 秒演示温控，范围 -20～60℃、取一位小数，返回 command_id 和 result.demo_seconds=10。计时由 A 板执行；返回只表示提交，温度状态等待遥测确认。当前温控温度提供 temperature_source/demo_remaining_ms/demo_expires_at 属性；sensor.indoor_temperature_raw 单独记录真实温度。历史 source=temperature_demo 表示演示覆盖。
- 门窗模拟上传、HTTP observations 写入、门窗执行器控制仍返回 409。`lock/unlock`、`lock/lock` 分别为舵机开门、关门（发送 `UNLOCK` / `LOCK`），不声称门位已确认；PC 门禁锁上锁时两者返回 409。capabilities 增加 servo_open_close、servo_auto_close_seconds=3、pc_access_lock、pc_access_lock_blocks_keypad=false。
- 摄像头原有 status/frame/stream/snapshot/analyze 路径继续使用。B 未提供新鲜有效图像时 frame/stream 返回 503，不改用本机摄像头。15 秒无新图会过期，同一来源帧不重复推理。

原有离线/HTTP 模式及公开请求模型保持兼容；完整 SH1 和摄像头协议见 [protocol.md](protocol.md)。
