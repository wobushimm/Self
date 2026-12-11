from fastapi import APIRouter

from ..hardware_models import HardwareObservation
from .dependencies import RuntimeDep

router = APIRouter(prefix="/api/hardware", tags=["hardware"])


@router.post("/automation/{device}")
def restore_automation(device: str, runtime: RuntimeDep) -> dict:
    return runtime.devices.restore_automation(device)


@router.get("/status")
def status(runtime: RuntimeDep) -> dict:
    return runtime.hardware.status()


@router.get("/commands/{command_id}")
def command(command_id: int, runtime: RuntimeDep) -> dict:
    return runtime.hardware.command(command_id)


@router.post("/observations")
def observation(payload: HardwareObservation, runtime: RuntimeDep) -> dict:
    return runtime.hardware.report(payload)
