from fastapi import APIRouter

from .. import schemas
from .dependencies import RuntimeDep

router = APIRouter(prefix="/api", tags=["devices"])


@router.get("/states")
def get_states(runtime: RuntimeDep) -> dict:
    return {"states": runtime.devices.states()}


@router.get("/states/{entity_id}")
def get_state(entity_id: str, runtime: RuntimeDep) -> dict:
    return runtime.devices.state(entity_id)


@router.post("/sensors/temperature")
def upload_temperature(payload: schemas.TemperatureReading, runtime: RuntimeDep) -> dict:
    return runtime.devices.upload_temperature(payload)


@router.post("/sensors/opening")
def upload_opening(payload: schemas.OpeningReading, runtime: RuntimeDep) -> dict:
    return runtime.devices.upload_opening(payload)


@router.post("/services/light/set")
def set_light(payload: schemas.LightCommand, runtime: RuntimeDep) -> dict:
    return runtime.devices.set_light(payload)


@router.post("/services/fan/set")
def set_fan(payload: schemas.FanCommand, runtime: RuntimeDep) -> dict:
    return runtime.devices.set_fan(payload)


@router.post("/services/opening/set")
def set_opening(payload: schemas.OpeningReading, runtime: RuntimeDep) -> dict:
    return runtime.devices.set_opening(payload)


@router.post("/services/lock/unlock")
def unlock_lock(runtime: RuntimeDep) -> dict:
    return runtime.devices.unlock_lock()


@router.post("/services/lock/lock")
def lock_lock(runtime: RuntimeDep) -> dict:
    return runtime.devices.lock_lock()


@router.post("/services/access/lock")
def lock_access(runtime: RuntimeDep) -> dict:
    return runtime.devices.set_access_lock(True)


@router.post("/services/access/unlock")
def unlock_access(runtime: RuntimeDep) -> dict:
    return runtime.devices.set_access_lock(False)
