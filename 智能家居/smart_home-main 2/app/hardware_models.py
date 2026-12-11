from __future__ import annotations

import math
from datetime import datetime, timedelta, timezone
from typing import Any, Literal

from pydantic import AwareDatetime, BaseModel, Field, JsonValue, model_validator

from . import services


class HardwareObservation(BaseModel):
    entity_id: str
    value: JsonValue
    attributes: dict[str, JsonValue] = Field(default_factory=dict)
    observed_at: AwareDatetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    source: Literal["hardware", "simulated", "sensor_upload"] = "hardware"
    command_id: int | None = Field(default=None, gt=0)

    @model_validator(mode="after")
    def validate_observation(self):
        defaults = services.default_states()
        extra = {"sensor.indoor_humidity": (0, 100), "sensor.indoor_temperature_raw": (0, 50),
                 "sensor.light_raw": (0, 1023), "sensor.darkness": (0, 100)}
        binary = {"binary_sensor.presence", "binary_sensor.pir"}
        if self.entity_id in binary:
            if type(self.value) is not bool:
                raise ValueError("Presence must be boolean")
        elif self.entity_id in extra:
            low, high = extra[self.entity_id]
            if type(self.value) not in {int, float} or not math.isfinite(self.value) or not low <= self.value <= high:
                raise ValueError("Sensor outside valid range")
        elif self.entity_id not in defaults:
            raise ValueError("Unknown entity_id")
        elif self.entity_id == "sensor.indoor_temperature":
            if isinstance(self.value, bool) or not isinstance(self.value, (int, float)) or not math.isfinite(self.value):
                raise ValueError("Temperature must be a finite number")
        else:
            allowed = {"light": {"on", "off"}, "fan": {"on", "off"},
                       "lock": {"locked", "unlocked"}, "binary_sensor": {"open", "closed"}}
            if not isinstance(self.value, str) or self.value not in allowed[defaults[self.entity_id]["domain"]]:
                raise ValueError("Invalid device value")
        brightness = self.attributes.get("brightness")
        if brightness is not None and (type(brightness) is not int or not 0 <= brightness <= 100):
            raise ValueError("Brightness must be an integer between 0 and 100")
        def finite(value: Any) -> bool:
            if isinstance(value, float):
                return math.isfinite(value)
            if isinstance(value, dict):
                return all(finite(item) for item in value.values())
            if isinstance(value, list):
                return all(finite(item) for item in value)
            return True
        if not finite(self.attributes):
            raise ValueError("Attributes must contain finite JSON values")
        if self.observed_at > datetime.now(timezone.utc) + timedelta(seconds=60):
            raise ValueError("Observation time is too far in the future")
        return self
