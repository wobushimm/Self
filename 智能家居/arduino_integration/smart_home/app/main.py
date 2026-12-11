from __future__ import annotations

from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from .api import camera, devices, faces, hardware, history
from .config import Settings
from .errors import AppError
from .runtime import AppResources


def create_app(settings: Settings | None = None, *, resources: AppResources | None = None,
               camera_client=None, detector=None, face_engine=None, hardware_adapter=None) -> FastAPI:
    settings = resources.settings if resources is not None else settings or Settings.from_env()
    runtime = resources or AppResources(settings, camera_client=camera_client, detector=detector, face_engine=face_engine, hardware_adapter=hardware_adapter)

    @asynccontextmanager
    async def lifespan(application: FastAPI):
        try:
            runtime.start()
            yield
        finally:
            runtime.close()

    application = FastAPI(title="Smart Home Demo API", description="Smart home services and camera streaming.",
                          version="0.1.0", lifespan=lifespan)
    application.state.resources = runtime
    application.mount("/static", StaticFiles(directory=settings.static_dir), name="static")
    application.mount("/uploads", StaticFiles(directory=settings.upload_dir, check_dir=False), name="uploads")

    @application.exception_handler(AppError)
    async def application_error(request: Request, error: AppError):
        return JSONResponse(status_code=error.status_code, content={"detail": error.detail})

    @application.get("/")
    def index() -> FileResponse:
        return FileResponse(settings.static_dir / "index.html")

    @application.get("/api/health")
    def health() -> dict:
        return {"status": "ok", "service": "smart-home-demo"}

    for router in (devices.router, camera.router, faces.router, history.router, hardware.router):
        application.include_router(router)
    return application


app = create_app()
