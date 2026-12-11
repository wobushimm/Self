from fastapi import APIRouter, File, Form, Response, UploadFile
from fastapi.responses import StreamingResponse

from .. import schemas
from .dependencies import RuntimeDep

router = APIRouter(prefix="/api", tags=["camera"])


@router.get("/camera/status")
def camera_status(runtime: RuntimeDep) -> dict:
    return runtime.cameras.status()


@router.get("/camera/frame")
def camera_frame(runtime: RuntimeDep) -> Response:
    frame = runtime.cameras.frame()
    return Response(content=frame.content, media_type=frame.media_type)


@router.get("/camera/stream")
async def camera_stream(runtime: RuntimeDep) -> StreamingResponse:
    return await runtime.camera.camera_stream_response()


@router.get("/camera/detected-frame")
def camera_detected_frame(runtime: RuntimeDep) -> Response:
    frame = runtime.cameras.detected_frame()
    return Response(content=frame.content, media_type=frame.media_type)


@router.get("/camera/detections")
def camera_detections(runtime: RuntimeDep) -> dict:
    return runtime.cameras.detections()


@router.post("/camera/analyze")
def camera_analyze(payload: schemas.CameraAnalyzeRequest, runtime: RuntimeDep) -> dict:
    return runtime.cameras.analyze(payload.mode)


@router.post("/camera/snapshot")
def camera_snapshot(runtime: RuntimeDep) -> dict:
    return runtime.cameras.snapshot()


@router.post("/camera/upload-analyze")
def camera_upload_analyze(runtime: RuntimeDep, mode: str = Form(...), file: UploadFile = File(...)) -> dict:
    return runtime.cameras.upload_analyze(mode, file.file, file.filename)


@router.post("/images/upload")
def upload_image(runtime: RuntimeDep, file: UploadFile = File(...)) -> dict:
    stored = runtime.image_store.save_upload(file.file, file.filename)
    return {"ok": True, "image_id": stored["image_id"], "filename": stored["filename"], "file_url": stored["file_url"]}


@router.post("/vision/detect")
def detect_objects(payload: schemas.VisionDetectRequest, runtime: RuntimeDep) -> dict:
    return runtime.vision.detect(payload.image_id)
