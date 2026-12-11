from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field, FiniteFloat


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


class VisionDetectRequest(BaseModel):
    image_id: int = Field(..., description="Image id returned by /api/images/upload")


class CameraAnalyzeRequest(BaseModel):
    mode: Literal["object", "face"]
