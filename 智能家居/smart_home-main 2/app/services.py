from __future__ import annotations

from copy import deepcopy
from datetime import datetime, timezone
from typing import Any


FAN_AUTO_THRESHOLD_C = 30.0
ACCESS_LOCK_ENTITY = "lock.door_access"
HISTORY_ENTITY_IDS = frozenset({
    "sensor.indoor_temperature", "binary_sensor.front_door", "binary_sensor.window", "light.living_room",
    "fan.air_conditioner", "lock.front_door", ACCESS_LOCK_ENTITY, "sensor.indoor_temperature_raw",
    "sensor.indoor_humidity", "sensor.light_raw", "sensor.darkness", "binary_sensor.pir",
    "binary_sensor.presence", "keypad.password",
})

def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def default_states() -> dict[str, dict[str, Any]]:
    now = utc_now_iso()
    return {
        "sensor.indoor_temperature": {
            "entity_id": "sensor.indoor_temperature",
            "domain": "sensor",
            "name": "Indoor Temperature",
            "value": 24.0,
            "unit": "C",
            "attributes": {"threshold": FAN_AUTO_THRESHOLD_C},
            "updated_at": now,
        },
        "binary_sensor.front_door": {
            "entity_id": "binary_sensor.front_door",
            "domain": "binary_sensor",
            "name": "Front Door",
            "value": "closed",
            "unit": None,
            "attributes": {"kind": "door"},
            "updated_at": now,
        },
        "binary_sensor.window": {
            "entity_id": "binary_sensor.window",
            "domain": "binary_sensor",
            "name": "Window",
            "value": "closed",
            "unit": None,
            "attributes": {"kind": "window"},
            "updated_at": now,
        },
        "light.living_room": {
            "entity_id": "light.living_room",
            "domain": "light",
            "name": "Living Room Light",
            "value": "off",
            "unit": None,
            "attributes": {"brightness": 0},
            "updated_at": now,
        },
        "fan.air_conditioner": {
            "entity_id": "fan.air_conditioner",
            "domain": "fan",
            "name": "Fan / Air Conditioner",
            "value": "off",
            "unit": None,
            "attributes": {"auto": True},
            "updated_at": now,
        },
        "lock.front_door": {
            "entity_id": "lock.front_door",
            "domain": "lock",
            "name": "Front Door Lock",
            "value": "locked",
            "unit": None,
            "attributes": {},
            "updated_at": now,
        },
        ACCESS_LOCK_ENTITY: {
            "entity_id": ACCESS_LOCK_ENTITY,
            "domain": "lock",
            "name": "PC Door Access Lock",
            "value": "unlocked",
            "unit": None,
            "attributes": {"scope": "gui_and_face", "keypad_bypass": True},
            "updated_at": now,
        },
    }


def clone_state(state: dict[str, Any]) -> dict[str, Any]:
    return deepcopy(state)


def access_locked(states: dict[str, dict[str, Any]]) -> bool:
    return states.get(ACCESS_LOCK_ENTITY, {}).get("value") == "locked"


def set_access_lock(states: dict[str, dict[str, Any]], locked: bool, actor: str = "gui") -> dict[str, Any]:
    state = states[ACCESS_LOCK_ENTITY]
    state["value"] = "locked" if locked else "unlocked"
    state["attributes"] = {"scope": "gui_and_face", "keypad_bypass": True, "actor": actor}
    state["updated_at"] = utc_now_iso()
    return clone_state(state)


def apply_temperature(
    states: dict[str, dict[str, Any]],
    value: float,
    threshold: float = FAN_AUTO_THRESHOLD_C,
) -> dict[str, Any]:
    now = utc_now_iso()
    temperature = states["sensor.indoor_temperature"]
    temperature["value"] = round(float(value), 1)
    temperature["attributes"]["threshold"] = threshold
    temperature["updated_at"] = now

    fan_auto_started = False
    if float(value) >= threshold:
        fan = states["fan.air_conditioner"]
        if fan["value"] != "on":
            fan_auto_started = True
        fan["value"] = "on"
        fan["attributes"]["reason"] = "temperature_threshold"
        fan["updated_at"] = now

    return {
        "entity_id": temperature["entity_id"],
        "value": temperature["value"],
        "fan_auto_started": fan_auto_started,
    }


def set_opening_state(
    states: dict[str, dict[str, Any]],
    kind: str,
    value: str,
) -> dict[str, Any]:
    normalized_kind = kind.lower().strip()
    normalized_value = value.lower().strip()
    if normalized_kind not in {"door", "window"}:
        raise ValueError("kind must be door or window")
    if normalized_value not in {"open", "closed"}:
        raise ValueError("value must be open or closed")

    if (
        normalized_kind == "door"
        and normalized_value == "open"
        and states["lock.front_door"]["value"] == "locked"
    ):
        raise ValueError("unlock the door before opening it")

    return observe_opening_state(states, normalized_kind, normalized_value)


def observe_opening_state(
    states: dict[str, dict[str, Any]], kind: str, value: str,
) -> dict[str, Any]:
    """Record physical observations even when they conflict with commanded lock state."""
    kind, value = kind.lower().strip(), value.lower().strip()
    if kind not in {"door", "window"}:
        raise ValueError("kind must be door or window")
    if value not in {"open", "closed"}:
        raise ValueError("value must be open or closed")
    entity_id = "binary_sensor.front_door" if kind == "door" else "binary_sensor.window"
    state = states[entity_id]
    state["value"] = value
    state["updated_at"] = utc_now_iso()
    if kind == "door":
        state["attributes"]["lock_conflict"] = (
            value == "open" and states["lock.front_door"]["value"] == "locked"
        )
    return clone_state(state)


def set_light(
    states: dict[str, dict[str, Any]],
    power: str,
    brightness: int | None = None,
) -> dict[str, Any]:
    normalized_power = power.lower().strip()
    if normalized_power not in {"on", "off"}:
        raise ValueError("power must be on or off")

    light = states["light.living_room"]
    light["value"] = normalized_power
    if brightness is not None:
        light["attributes"]["brightness"] = max(0, min(100, int(brightness)))
        if brightness > 0:
            light["attributes"]["brightness_setting"] = light["attributes"]["brightness"]
    elif normalized_power == "off":
        light["attributes"]["brightness"] = 0
    elif light["attributes"].get("brightness", 0) == 0:
        light["attributes"]["brightness"] = light["attributes"].get("brightness_setting", 80)
    if normalized_power == "off" or light["attributes"]["brightness"] == 0:
        light["value"] = "off"
        light["attributes"]["brightness"] = 0
    light["updated_at"] = utc_now_iso()
    return clone_state(light)


def set_fan(states: dict[str, dict[str, Any]], power: str) -> dict[str, Any]:
    normalized_power = power.lower().strip()
    if normalized_power not in {"on", "off"}:
        raise ValueError("power must be on or off")
    fan = states["fan.air_conditioner"]
    fan["value"] = normalized_power
    fan["attributes"]["reason"] = "manual"
    fan["updated_at"] = utc_now_iso()
    return clone_state(fan)


def lock_door(states: dict[str, dict[str, Any]], actor: str = "gui") -> dict[str, Any]:
    door = states["binary_sensor.front_door"]
    if door["value"] == "open":
        raise ValueError("close the door before locking it")

    lock = states["lock.front_door"]
    lock["value"] = "locked"
    lock["attributes"]["actor"] = actor
    lock["updated_at"] = utc_now_iso()
    return clone_state(lock)


def unlock_door(states: dict[str, dict[str, Any]], actor: str = "gui") -> dict[str, Any]:
    door = states["binary_sensor.front_door"]
    if door["value"] == "open":
        raise ValueError("close the door before unlocking it")

    lock = states["lock.front_door"]
    lock["value"] = "unlocked"
    lock["attributes"]["actor"] = actor
    lock["updated_at"] = utc_now_iso()
    return clone_state(lock)


def build_face_access_result(match: dict[str, Any]) -> dict[str, Any]:
    authorized = bool(match.get("matched"))
    if authorized:
        return {
            "authorized": True,
            "decision": "allow",
            "person_name": match["person_name"],
            "role": match.get("role"),
            "matched_person_id": match.get("person_id"),
            "similarity": match.get("similarity"),
            "threshold": match.get("threshold"),
            "message": "Access granted",
        }

    message = "Access denied"
    if match.get("reason") == "no_registered_faces":
        message = "Access denied: no registered faces"
    return {
        "authorized": False,
        "decision": "reject",
        "person_name": "Unknown",
        "role": None,
        "matched_person_id": None,
        "similarity": match.get("similarity"),
        "threshold": match.get("threshold"),
        "message": message,
    }


def apply_face_access(states: dict[str, dict[str, Any]], match: dict[str, Any]) -> dict[str, Any]:
    result = build_face_access_result(match)
    result["lock_changed"] = False
    result["access_locked"] = access_locked(states)

    if not result["authorized"]:
        return result

    lock = states["lock.front_door"]
    if result["access_locked"]:
        result["message"] = "Access granted, but PC door access lock is active"
        result["lock_state"] = clone_state(lock)
        return result

    if states["binary_sensor.front_door"]["value"] == "open":
        result["message"] = "Access granted, but the door is already open"
        result["lock_state"] = clone_state(lock)
        return result

    if lock["value"] == "unlocked":
        result["lock_state"] = clone_state(lock)
        return result

    try:
        result["lock_state"] = unlock_door(states, actor=result["person_name"])
    except ValueError as exc:
        result["message"] = f"Access granted, but could not unlock: {exc}"
        result["lock_state"] = clone_state(lock)
        return result
    result["lock_changed"] = True
    return result
