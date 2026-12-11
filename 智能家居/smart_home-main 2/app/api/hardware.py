from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import ValidationError
from starlette.concurrency import run_in_threadpool

from ..hardware_models import HardwareObservation
from ..errors import AppError
from ..schemas import KeypadPasswordChange
from .dependencies import RuntimeDep

router = APIRouter(prefix="/api/hardware", tags=["hardware"])


@router.post("/keypad/password", openapi_extra={"requestBody": {
    "required": True, "content": {"application/json": {"schema": KeypadPasswordChange.model_json_schema()}}
}})
async def change_keypad_password(request: Request, runtime: RuntimeDep):
    # Standard validation responses include rejected input. Keep this boundary
    # explicit so malformed secrets never appear in error bodies or tracebacks.
    body = bytearray()
    try:
        async for chunk in request.stream():
            body.extend(chunk)
            if len(body) > 1024:
                raise AppError(413, "密码修改请求过大")
        try:
            payload = KeypadPasswordChange.model_validate_json(body)
        except ValidationError:
            raise AppError(422, "当前密码和新密码必须均为6位数字") from None
    finally:
        body[:] = b"\0" * len(body)
        body.clear()
    result = await run_in_threadpool(runtime.keypad.change_password, payload)
    return JSONResponse(result, headers={"Cache-Control": "no-store"})


@router.post("/automation/{device}")
def restore_automation(device: str, runtime: RuntimeDep) -> dict:
    return runtime.devices.restore_automation(device)


@router.get("/status")
def status(runtime: RuntimeDep) -> dict:
    result = runtime.hardware.status()
    result["voice_module"] = runtime.voice_module.status() if runtime.voice_module is not None else None
    return result


@router.get("/commands/{command_id}")
def command(command_id: int, runtime: RuntimeDep) -> dict:
    return runtime.hardware.command(command_id)


@router.post("/observations")
def observation(payload: HardwareObservation, runtime: RuntimeDep) -> dict:
    return runtime.hardware.report(payload)
