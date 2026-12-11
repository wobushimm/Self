"""Transient credential changes; only non-secret outcomes enter history."""
from __future__ import annotations

import logging
import sqlite3

from . import database
from .errors import AppError
from .hardware import ExecutionResult
from .schemas import KeypadPasswordChange

logger = logging.getLogger(__name__)


class KeypadService:
    def __init__(self, db_path, adapter):
        self.db_path, self.adapter = db_path, adapter

    def change_password(self, payload: KeypadPasswordChange) -> dict:
        change = getattr(self.adapter, "change_keypad_password", None)
        if change is None:
            raise AppError(409, "当前模式不支持修改键盘密码，请连接配套A板")
        try:
            result = change(payload.old_password.get_secret_value(), payload.new_password.get_secret_value())
        except Exception:
            # Transport implementations may put bytes in exception messages.
            # Neither the exception text nor a traceback is safe to log here.
            logger.warning("Keypad password transport outcome is unknown")
            result = ExecutionResult("unknown")
        # Do not call DeviceService._control/add_command: their payloads are
        # persistent and readable through the command/history APIs.
        recorded = True
        try:
            database.add_history(self.db_path, "keypad.password", result.status, {}, "gui")
        except sqlite3.Error:
            recorded = False
            logger.warning("Keypad password outcome could not be recorded")
        if result.status == "succeeded":
            return {"ok": True, "result": "succeeded", "audit_recorded": recorded}
        if result.status == "unknown":
            raise AppError(504, "密码修改结果未确认，请用键盘核对新密码；系统不会自动重试")
        messages = {
            "WRONG_PASSWORD": (409, "当前密码不正确，密码未修改"),
            "BUSY": (409, "已有密码修改正在进行，请等待结果"),
            "OFFLINE": (503, "A板离线，密码未发送"),
            "STORAGE": (503, "A板密码存储校验失败，请检查设备"),
            "INVALID": (409, "A板拒绝修改请求，请检查是否已烧录配套固件"),
        }
        code, detail = messages.get(result.error, (409, "密码修改请求被拒绝"))
        raise AppError(code, detail)
