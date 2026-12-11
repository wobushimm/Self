from __future__ import annotations

import os
import threading
from pathlib import Path
from shutil import copyfileobj
from urllib.parse import unquote
from uuid import uuid4

from fastapi import FastAPI, File, Form, HTTPException, Response, UploadFile
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from . import camera, camera_detection, database, face, schemas, services, vision


PROJECT_ROOT = Path(__file__).resolve().parents[1]
STATIC_DIR = PROJECT_ROOT / "static"
UPLOAD_DIR = PROJECT_ROOT / "uploads"
ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png"}
INVALID_FILENAME_CHARS = set('<>:"/\\|?*')
FACE_ENGINE = None
CAMERA_DETECTION_WORKER: camera_detection.CameraDetectionWorker | None = None
CAMERA_DETECTION_WORKER_LOCK = threading.Lock()

app = FastAPI(
    title="Smart Home Demo API",
    description="First-stage software demo for the smart home project.",
    version="0.1.0",
)
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
# Demo uploads are public so the GUI can preview results; use access control before storing real face data.
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")


@app.on_event("startup")
def startup() -> None:
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    database.init_db()
    database.seed_default_states()
    preload_yolo_model()


@app.on_event("shutdown")
def shutdown() -> None:
    reset_camera_detection_worker()


def env_flag_enabled(name: str, default: bool = True) -> bool:
    value = os.getenv(name)
    if value is None:
        return default
    return value.strip().lower() not in {"0", "false", "no", "off"}


def preload_yolo_model() -> None:
    if not env_flag_enabled("SMART_HOME_PRELOAD_YOLO", default=True):
        return
    try:
        vision.load_yolo_model()
    except (vision.YoloModelNotFound, vision.YoloDependencyMissing) as exc:
        print(f"YOLO preload skipped: {exc}")
    except Exception as exc:
        print(f"YOLO preload failed: {exc}")


def camera_detection_interval_seconds() -> float:
    try:
        return max(0.1, float(os.getenv("SMART_HOME_CAMERA_DETECTION_INTERVAL", "1.0")))
    except ValueError:
        return 1.0


def create_camera_detection_worker() -> camera_detection.CameraDetectionWorker:
    return camera_detection.CameraDetectionWorker(
        vision.RUNTIME_CACHE_DIR / "camera_detection",
        fetch_frame=lambda: camera.fetch_camera_frame(),
        detect_objects=lambda image_path, annotated_image_path=None: vision.detect_objects(
            image_path,
            annotated_image_path=annotated_image_path,
        ),
        interval_seconds=camera_detection_interval_seconds(),
    )


def get_camera_detection_worker() -> camera_detection.CameraDetectionWorker:
    global CAMERA_DETECTION_WORKER
    with CAMERA_DETECTION_WORKER_LOCK:
        if CAMERA_DETECTION_WORKER is None:
            CAMERA_DETECTION_WORKER = create_camera_detection_worker()
        return CAMERA_DETECTION_WORKER


def reset_camera_detection_worker() -> None:
    global CAMERA_DETECTION_WORKER
    with CAMERA_DETECTION_WORKER_LOCK:
        worker = CAMERA_DETECTION_WORKER
        CAMERA_DETECTION_WORKER = None
    stop = getattr(worker, "stop", None)
    if callable(stop):
        stop()


def persist_state_and_history(state: dict, source: str) -> None:
    database.upsert_state(database.DEFAULT_DB_PATH, state)
    database.add_history(
        database.DEFAULT_DB_PATH,
        state["entity_id"],
        state["value"],
        state.get("attributes", {}),
        source,
    )


def current_states() -> dict[str, dict]:
    database.init_db()
    database.seed_default_states()
    return database.get_states()


def sanitize_upload_filename(filename: str | None) -> str:
    safe_name = Path(unquote(filename or "upload.jpg")).name
    sanitized = "".join(
        "_" if character in INVALID_FILENAME_CHARS or ord(character) < 32 else character
        for character in safe_name
    ).strip()
    return sanitized if sanitized and sanitized not in {".", ".."} else "upload.jpg"


def path_is_inside_directory(path: Path, directory: Path) -> bool:
    try:
        path.resolve().relative_to(directory.resolve())
    except ValueError:
        return False
    return True


def get_face_engine():
    global FACE_ENGINE
    if FACE_ENGINE is None:
        FACE_ENGINE = face.create_face_engine()
    return FACE_ENGINE


def save_uploaded_image(file: UploadFile) -> dict:
    safe_name = sanitize_upload_filename(file.filename)
    if Path(safe_name).suffix.lower() not in ALLOWED_IMAGE_EXTENSIONS:
        allowed = ", ".join(sorted(ALLOWED_IMAGE_EXTENSIONS))
        raise HTTPException(status_code=400, detail=f"Only image files are allowed: {allowed}.")

    target_name = f"{services.utc_now_iso().replace(':', '-')}-{uuid4().hex[:6]}-{safe_name}"
    target_path = UPLOAD_DIR / target_name
    with target_path.open("wb") as output:
        copyfileobj(file.file, output)
    image_id = database.add_image(database.DEFAULT_DB_PATH, safe_name, str(target_path))
    return {
        "image_id": image_id,
        "filename": safe_name,
        "file_path": str(target_path),
        "file_url": f"/uploads/{target_name}",
    }


def save_generated_image(filename: str, content: bytes) -> dict:
    safe_name = sanitize_upload_filename(filename)
    if Path(safe_name).suffix.lower() not in ALLOWED_IMAGE_EXTENSIONS:
        safe_name = f"{safe_name}.jpg"

    target_name = f"{services.utc_now_iso().replace(':', '-')}-{uuid4().hex[:6]}-{safe_name}"
    target_path = UPLOAD_DIR / target_name
    target_path.write_bytes(content)
    image_id = database.add_image(database.DEFAULT_DB_PATH, safe_name, str(target_path))
    return {
        "image_id": image_id,
        "filename": safe_name,
        "file_path": str(target_path),
        "file_url": f"/uploads/{target_name}",
    }


def extract_face_embedding(image_path: str | Path) -> dict:
    try:
        return get_face_engine().extract_embedding(image_path)
    except face.FaceModelNotFound as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except face.FaceDependencyMissing as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except face.FaceImageNotFound as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except face.FaceDetectionFailed as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc


def detect_stored_image(image_id: int) -> dict:
    image = database.get_image(database.DEFAULT_DB_PATH, image_id)
    if image is None:
        raise HTTPException(status_code=404, detail="image not found")

    image_path = Path(image["file_path"])
    if not path_is_inside_directory(image_path, UPLOAD_DIR):
        raise HTTPException(status_code=400, detail="image path is outside upload directory")

    annotated_name = f"{image_path.stem}-detected-{uuid4().hex[:6]}.jpg"
    annotated_path = UPLOAD_DIR / annotated_name
    try:
        detections = vision.detect_objects(image_path, annotated_image_path=annotated_path)
    except vision.YoloModelNotFound as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except vision.YoloDependencyMissing as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except vision.YoloImageNotFound as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except vision.YoloAnnotationFailed as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    for item in detections:
        database.add_detection(
            database.DEFAULT_DB_PATH,
            image_id,
            item["label"],
            item["confidence"],
            item["bbox"],
        )

    response = {
        "ok": True,
        "image_id": image_id,
        "detections": detections,
        "model": vision.DEFAULT_MODEL_HINT,
    }
    if annotated_path.is_file():
        response["annotated_image_url"] = f"/uploads/{annotated_name}"
    return response


def recognize_stored_face_image(stored: dict) -> dict:
    states = current_states()
    extracted = extract_face_embedding(stored["file_path"])
    candidates = database.list_active_face_embeddings(database.DEFAULT_DB_PATH)
    match = face.find_best_match(
        extracted["embedding"],
        candidates,
        threshold=face.DEFAULT_FACE_THRESHOLD,
    )
    result = services.apply_face_access(states, match)
    database.add_face_log(
        database.DEFAULT_DB_PATH,
        f"image:{stored['image_id']}",
        result["person_name"],
        result["authorized"],
        result["decision"],
        result["message"],
        similarity=result.get("similarity"),
        threshold=result.get("threshold"),
        matched_person_id=result.get("matched_person_id"),
    )
    if result.get("lock_changed"):
        lock_state = result["lock_state"]
        persist_state_and_history(lock_state, "face_access")
        database.add_command(
            database.DEFAULT_DB_PATH,
            "lock.front_door",
            "unlock",
            {"actor": result["person_name"], "reason": "face_authorized"},
            "face_access",
        )

    if not result["authorized"]:
        door = states["binary_sensor.front_door"]
        lock = states["lock.front_door"]
        if door["value"] == "closed" and lock["value"] == "unlocked":
            try:
                lock_state = services.lock_door(states, actor="stranger")
                persist_state_and_history(lock_state, "auto_rule")
                database.add_command(
                    database.DEFAULT_DB_PATH,
                    "lock.front_door",
                    "lock",
                    {"actor": "stranger", "reason": "stranger_detected"},
                    "auto_rule",
                )
                result["auto_locked"] = True
            except ValueError as exc:
                print(f"Stranger auto-lock failed: {exc}")

    return {
        "ok": True,
        "image_id": stored["image_id"],
        "file_url": stored["file_url"],
        "result": result,
    }


def validate_camera_mode(mode: str) -> str:
    normalized = mode.strip().lower()
    if normalized not in {"object", "face"}:
        raise HTTPException(status_code=400, detail="mode must be object or face")
    return normalized


@app.get("/")
def index() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/api/health")
def health() -> dict:
    return {"status": "ok", "service": "smart-home-demo"}


@app.get("/api/camera/status")
def camera_status() -> dict:
    return camera.get_camera_status()


@app.get("/api/camera/frame")
def camera_frame() -> Response:
    try:
        frame = camera.fetch_camera_frame()
    except Exception as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    return Response(content=frame.content, media_type=frame.media_type)


@app.get("/api/camera/detected-frame")
def camera_detected_frame() -> Response:
    worker = get_camera_detection_worker()
    worker.ensure_running()
    detected = worker.latest_frame()
    last_error = getattr(worker, "last_error", lambda: None)()
    if detected is not None and not last_error:
        return Response(content=detected.content, media_type=detected.media_type)

    try:
        frame = camera.fetch_camera_frame()
    except Exception as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    return Response(content=frame.content, media_type=frame.media_type)


@app.get("/api/camera/detections")
def camera_detections() -> dict:
    worker = get_camera_detection_worker()
    worker.ensure_running()
    detected = worker.latest_frame()
    last_error = getattr(worker, "last_error", lambda: None)()
    ready = detected is not None and not last_error
    return {
        "ok": True,
        "ready": ready,
        "detections": detected.detections if ready else [],
        "updated_at": detected.updated_at if ready else None,
    }


@app.post("/api/camera/analyze")
def camera_analyze(payload: schemas.CameraAnalyzeRequest) -> dict:
    try:
        frame = camera.fetch_camera_frame()
    except Exception as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    stored = save_generated_image("camera-frame.jpg", frame.content)
    if payload.mode == "object":
        return {
            "ok": True,
            "mode": "object",
            "image_id": stored["image_id"],
            "file_url": stored["file_url"],
            "object_detection": detect_stored_image(stored["image_id"]),
        }

    return {
        "ok": True,
        "mode": "face",
        "image_id": stored["image_id"],
        "file_url": stored["file_url"],
        "face_access": recognize_stored_face_image(stored),
    }


@app.post("/api/camera/upload-analyze")
def camera_upload_analyze(
    mode: str = Form(...),
    file: UploadFile = File(...),
) -> dict:
    selected_mode = validate_camera_mode(mode)
    stored = save_uploaded_image(file)
    if selected_mode == "object":
        return {
            "ok": True,
            "mode": "object",
            "image_id": stored["image_id"],
            "file_url": stored["file_url"],
            "object_detection": detect_stored_image(stored["image_id"]),
        }

    return {
        "ok": True,
        "mode": "face",
        "image_id": stored["image_id"],
        "file_url": stored["file_url"],
        "face_access": recognize_stored_face_image(stored),
    }


@app.get("/api/states")
def get_states() -> dict:
    return {"states": current_states()}


@app.get("/api/states/{entity_id}")
def get_state(entity_id: str) -> dict:
    state = database.get_state(entity_id)
    if state is None:
        raise HTTPException(status_code=404, detail="entity not found")
    return state


@app.post("/api/sensors/temperature")
def upload_temperature(payload: schemas.TemperatureReading) -> dict:
    states = current_states()
    result = services.apply_temperature(states, payload.value)
    persist_state_and_history(states["sensor.indoor_temperature"], "sensor_upload")
    if result["fan_auto_started"]:
        persist_state_and_history(states["fan.air_conditioner"], "auto_rule")
        database.add_command(
            database.DEFAULT_DB_PATH,
            "fan.air_conditioner",
            "turn_on",
            {"reason": "temperature_threshold", "temperature": payload.value},
            "auto_rule",
        )
    return {"ok": True, "result": result, "states": states}


@app.post("/api/sensors/opening")
def upload_opening(payload: schemas.OpeningReading) -> dict:
    states = current_states()
    old_door_state = None
    if payload.kind == "door":
        old_door_state = states.get("binary_sensor.front_door", {}).get("value")
    try:
        state = services.set_opening_state(states, payload.kind, payload.value)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    persist_state_and_history(state, "sensor_upload")
    if payload.kind == "door" and old_door_state == "open" and payload.value == "closed":
        lock = states["lock.front_door"]
        if lock["value"] != "locked":
            try:
                lock_state = services.lock_door(states, actor="auto_close")
                persist_state_and_history(lock_state, "auto_rule")
                database.add_command(
                    database.DEFAULT_DB_PATH,
                    "lock.front_door",
                    "lock",
                    {"actor": "auto_close", "reason": "door_closed"},
                    "auto_rule",
                )
            except ValueError as exc:
                print(f"Auto-lock failed: {exc}")
    return {"ok": True, "state": state}


@app.post("/api/services/light/set")
def set_light(payload: schemas.LightCommand) -> dict:
    states = current_states()
    try:
        state = services.set_light(states, payload.power, payload.brightness)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    persist_state_and_history(state, "gui")
    database.add_command(
        database.DEFAULT_DB_PATH,
        state["entity_id"],
        "set",
        {"power": payload.power, "brightness": state["attributes"]["brightness"]},
        "gui",
    )
    return {"ok": True, "state": state}


@app.post("/api/services/fan/set")
def set_fan(payload: schemas.FanCommand) -> dict:
    states = current_states()
    try:
        state = services.set_fan(states, payload.power)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    persist_state_and_history(state, "gui")
    database.add_command(
        database.DEFAULT_DB_PATH,
        state["entity_id"],
        "set",
        {"power": payload.power},
        "gui",
    )
    return {"ok": True, "state": state}


@app.post("/api/services/opening/set")
def set_opening(payload: schemas.OpeningReading) -> dict:
    states = current_states()
    try:
        state = services.set_opening_state(states, payload.kind, payload.value)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    persist_state_and_history(state, "gui")
    database.add_command(
        database.DEFAULT_DB_PATH,
        state["entity_id"],
        "set",
        {"kind": payload.kind, "value": payload.value},
        "gui",
    )
    return {"ok": True, "state": state}


@app.post("/api/services/lock/unlock")
def unlock_lock() -> dict:
    states = current_states()
    try:
        state = services.unlock_door(states, actor="gui")
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    persist_state_and_history(state, "gui")
    database.add_command(
        database.DEFAULT_DB_PATH,
        state["entity_id"],
        "unlock",
        {"actor": "gui"},
        "gui",
    )
    return {"ok": True, "state": state}


@app.post("/api/services/lock/lock")
def lock_lock() -> dict:
    states = current_states()
    try:
        state = services.lock_door(states, actor="gui")
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    persist_state_and_history(state, "gui")
    database.add_command(
        database.DEFAULT_DB_PATH,
        state["entity_id"],
        "lock",
        {"actor": "gui"},
        "gui",
    )
    return {"ok": True, "state": state}


@app.get("/api/history")
def list_history(limit: int = 30) -> dict:
    return {
        "history": database.list_history(limit=limit),
        "commands": database.list_commands(limit=limit),
        "face_logs": database.list_face_logs(limit=limit),
    }


@app.post("/api/images/upload")
def upload_image(file: UploadFile = File(...)) -> dict:
    stored = save_uploaded_image(file)
    return {
        "ok": True,
        "image_id": stored["image_id"],
        "filename": stored["filename"],
        "file_url": stored["file_url"],
    }


@app.post("/api/vision/detect")
def detect_objects(payload: schemas.VisionDetectRequest) -> dict:
    return detect_stored_image(payload.image_id)


@app.get("/api/access/faces")
def list_registered_faces() -> dict:
    return {"faces": database.list_face_people(database.DEFAULT_DB_PATH)}


@app.delete("/api/access/faces/{person_id}")
def delete_registered_face(person_id: int) -> dict:
    deleted = database.delete_face_person(database.DEFAULT_DB_PATH, person_id)
    if deleted is None:
        raise HTTPException(status_code=404, detail="face person not found")

    deleted_image = {"id": None, "filename": None, "file_deleted": False}
    image = deleted["image"]
    if image is not None:
        image_path = Path(image["file_path"])
        file_deleted = False
        if path_is_inside_directory(image_path, UPLOAD_DIR) and image_path.is_file():
            try:
                image_path.unlink()
                file_deleted = True
            except OSError:
                pass
        deleted_image = {
            "id": image["id"],
            "filename": image["filename"],
            "file_deleted": file_deleted,
        }

    return {
        "ok": True,
        "deleted_person": deleted["person"],
        "deleted_image": deleted_image,
    }


@app.post("/api/access/faces/register")
def register_face(
    person_name: str = Form(...),
    role: str = Form("Resident"),
    file: UploadFile = File(...),
) -> dict:
    cleaned_name = person_name.strip()
    cleaned_role = role.strip() or "Resident"
    if not cleaned_name:
        raise HTTPException(status_code=400, detail="person_name is required")

    stored = save_uploaded_image(file)
    extracted = extract_face_embedding(stored["file_path"])
    person_id = database.add_face_person(
        database.DEFAULT_DB_PATH,
        cleaned_name,
        cleaned_role,
        image_id=stored["image_id"],
    )
    embedding_id = database.add_face_embedding(
        database.DEFAULT_DB_PATH,
        person_id,
        extracted["embedding"],
        extracted["model"],
        extracted.get("face_bbox"),
    )
    person = database.get_face_person(database.DEFAULT_DB_PATH, person_id)
    return {
        "ok": True,
        "person": person,
        "image_id": stored["image_id"],
        "file_url": stored["file_url"],
        "embedding": {
            "id": embedding_id,
            "model": extracted["model"],
            "face_bbox": extracted.get("face_bbox"),
        },
    }


@app.post("/api/access/face-recognize")
def face_recognize(file: UploadFile = File(...)) -> dict:
    stored = save_uploaded_image(file)
    return recognize_stored_face_image(stored)
