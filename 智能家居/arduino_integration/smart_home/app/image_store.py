from __future__ import annotations

import logging
from pathlib import Path
from typing import BinaryIO
from urllib.parse import unquote
from uuid import uuid4

from PIL import Image, UnidentifiedImageError

from . import database, services
from .errors import AppError

logger = logging.getLogger(__name__)


class ImageStore:
    ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}

    def __init__(self, root: Path, db_path: Path, max_bytes: int, max_pixels: int) -> None:
        self.root = root.resolve()
        self.db_path = db_path
        self.max_bytes = max_bytes
        self.max_pixels = max_pixels

    @staticmethod
    def sanitize_filename(filename: str | None) -> str:
        name = Path(unquote(filename or "upload.jpg")).name
        name = "".join("_" if char in '<>:"/\\|?*' or ord(char) < 32 else char for char in name).strip()
        return name if name and name not in {".", ".."} else "upload.jpg"

    def contains(self, path: str | Path) -> bool:
        try:
            Path(path).resolve().relative_to(self.root)
            return True
        except ValueError:
            return False

    def discard(self, stored: dict) -> bool:
        path = Path(stored["file_path"])
        if not self.contains(path) or not path.is_file():
            return False
        try:
            path.unlink()
            return True
        except OSError:
            logger.exception("Could not remove image file %s", path.name)
            return False

    def validate(self, path: Path) -> None:
        try:
            with Image.open(path) as image:
                if image.format not in {"JPEG", "PNG"}:
                    raise AppError(400, "Only JPEG and PNG image content is allowed")
                if image.width * image.height > self.max_pixels:
                    raise AppError(413, "Image pixel dimensions exceed the configured limit")
                image.verify()
        except Image.DecompressionBombError as exc:
            raise AppError(413, "Image pixel dimensions exceed the configured limit") from exc
        except (UnidentifiedImageError, OSError, SyntaxError, ValueError) as exc:
            raise AppError(400, "Invalid image content") from exc

    def stage_upload(self, stream: BinaryIO, filename: str | None) -> dict:
        safe_name = self.sanitize_filename(filename)
        if Path(safe_name).suffix.lower() not in self.ALLOWED_EXTENSIONS:
            raise AppError(400, "Only image files are allowed: .jpeg, .jpg, .png.")
        self.root.mkdir(parents=True, exist_ok=True)
        target_name = f"{services.utc_now_iso().replace(':', '-')}-{uuid4().hex}-{safe_name}"
        path = self.root / target_name
        stored = {"filename": safe_name, "file_path": str(path), "file_url": f"/uploads/{target_name}"}
        try:
            total = 0
            with path.open("xb") as output:
                while chunk := stream.read(64 * 1024):
                    total += len(chunk)
                    if total > self.max_bytes:
                        raise AppError(413, "Image file exceeds the configured byte limit")
                    output.write(chunk)
            self.validate(path)
            return stored
        except BaseException:
            self.discard(stored)
            raise

    def record(self, stored: dict, conn) -> dict:
        return {**stored, "image_id": database.add_image(conn, stored["filename"], stored["file_path"])}

    def save_upload(self, stream: BinaryIO, filename: str | None) -> dict:
        stored = self.stage_upload(stream, filename)
        try:
            with database.transaction(self.db_path) as conn:
                return self.record(stored, conn)
        except BaseException:
            self.discard(stored)
            raise

    def save_generated(self, filename: str, content: bytes) -> dict:
        from io import BytesIO

        return self.save_upload(BytesIO(content), filename)
