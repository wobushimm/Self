from datetime import datetime
from typing import Annotated

from fastapi import APIRouter, Query

from .dependencies import RuntimeDep

router = APIRouter(prefix="/api", tags=["history"])


@router.get("/history")
def list_history(
    runtime: RuntimeDep,
    limit: Annotated[int, Query(ge=1, le=500)] = 30,
    start_time: datetime | None = None,
    end_time: datetime | None = None,
    entity_id: str | None = None,
) -> dict:
    return runtime.history.query(limit, start_time, end_time, entity_id)
