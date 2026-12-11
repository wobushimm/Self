from fastapi import APIRouter, File, Form, UploadFile

from .dependencies import RuntimeDep

router = APIRouter(prefix="/api/access", tags=["faces"])


@router.get("/faces")
def list_registered_faces(runtime: RuntimeDep) -> dict:
    return runtime.faces.list_people()


@router.delete("/faces/{person_id}")
def delete_registered_face(person_id: int, runtime: RuntimeDep) -> dict:
    return runtime.faces.delete(person_id)


@router.post("/faces/register")
def register_face(runtime: RuntimeDep, person_name: str = Form(...), role: str = Form("Resident"), file: UploadFile = File(...)) -> dict:
    return runtime.faces.register(person_name, role, file.file, file.filename)


@router.post("/face-recognize")
def face_recognize(runtime: RuntimeDep, file: UploadFile = File(...)) -> dict:
    stored = runtime.image_store.save_upload(file.file, file.filename)
    return runtime.faces.recognize(stored)
