from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, FiniteFloat, SecretStr, field_validator


class TemperatureReading(BaseModel):
    value: FiniteFloat = Field(..., description="Indoor temperature in Celsius")


class OpeningReading(BaseModel):
    kind: Literal["door", "window"]
    value: Literal["open", "closed"]


class LightCommand(BaseModel):
    power: Literal["on", "off"]
    brightness: int | None = Field(default=None, ge=0, le=100)


class FanCommand(BaseModel):
    power: Literal["on", "off"]


class KeypadPasswordChange(BaseModel):
    model_config = ConfigDict(extra="forbid", hide_input_in_errors=True)
    old_password: SecretStr
    new_password: SecretStr

    @field_validator("old_password", "new_password")
    @classmethod
    def six_digits(cls, value: SecretStr) -> SecretStr:
        text = value.get_secret_value()
        if len(text) != 6 or any(char not in "0123456789" for char in text):
            raise ValueError("Password must contain six ASCII digits")
        return value


class VisionDetectRequest(BaseModel):
    image_id: int = Field(..., description="Image id returned by /api/images/upload")


class CameraAnalyzeRequest(BaseModel):
    mode: Literal["object", "face"]
