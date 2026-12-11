export const labels = {
  "sensor.indoor_humidity": "室内湿度", "sensor.darkness": "环境暗度", "sensor.light_raw": "光敏原始读数",
  "binary_sensor.presence": "人员在场（含延时）", "binary_sensor.pir": "红外原始信号",
  "sensor.indoor_temperature": "室内温度",
  "binary_sensor.front_door": "门状态",
  "binary_sensor.window": "窗状态",
  "light.living_room": "客厅灯",
  "fan.air_conditioner": "风扇/空调",
  "lock.front_door": "门锁",
};

const stateIcons = {
  "sensor.indoor_temperature": "ph-thermometer",
  "binary_sensor.front_door": "ph-door",
  "binary_sensor.window": "ph-windows-logo",
  "light.living_room": "ph-lightbulb",
  "fan.air_conditioner": "ph-fan",
  "lock.front_door": "ph-lock-key",
};

export function stateIconClass(entityId) {
  return stateIcons[entityId] || "ph-circle";
}

export function translateValue(entityId, value) {
  if (value === null || value === undefined) return "未知";
  if (["binary_sensor.presence", "binary_sensor.pir"].includes(entityId)) return value ? "有人" : "无人";
  if (["sensor.indoor_humidity", "sensor.darkness"].includes(entityId)) return `${value}%`;
  if (entityId === "sensor.indoor_temperature") {
    return `${value}°C`;
  }
  if (typeof value === "string") {
    const map = {
      on: "开启",
      off: "关闭",
      open: "打开",
      closed: "关闭",
      locked: "已锁",
      unlocked: "已解锁",
    };
    return map[value.toLowerCase()] || value;
  }
  return value;
}

export function translateCommand(cmd) {
  const map = {
    set: "设置",
    lock: "上锁",
    unlock: "解锁",
    turn_on: "开启",
    turn_off: "关闭",
  };
  return map[cmd] || cmd;
}

export function translateDecision(decision) {
  const map = {
    allow: "允许",
    reject: "拒绝",
  };
  return map[decision] || decision;
}

export function translateSource(source) {
  const map = {
    sensor_upload: "传感器",
    gui: "界面",
    auto_rule: "自动规则",
    face_access: "人脸识别",
  };
  return map[source] || source;
}

export function translateCommandPayload(command, payload, entityId) {
  if (entityId === "light.living_room" && command === "set") {
    return payload.power === "on" ? `开启灯光，亮度 ${payload.brightness || 0}%` : "关闭灯光";
  }
  if (entityId === "fan.air_conditioner") {
    if (command === "turn_on" || (command === "set" && payload.power === "on")) return "开启风扇";
    if (command === "turn_off" || (command === "set" && payload.power === "off")) return "关闭风扇";
  }
  if (entityId === "lock.front_door") {
    if (command === "lock") return "上锁";
    if (command === "unlock") return "解锁";
  }
  if (entityId === "binary_sensor.front_door" || entityId === "binary_sensor.window") {
    return `${payload.kind === "door" ? "门" : "窗"}${translateValue(entityId, payload.value)}`;
  }
  if (payload.actor) {
    const actorMap = {
      gui: "界面",
      auto_close: "关门自动锁",
      stranger: "陌生人检测",
      face_authorized: "人脸识别授权",
    };
    const actor = actorMap[payload.actor] || payload.actor;
    if (command === "lock") return `上锁（${actor}）`;
    if (command === "unlock") return `解锁（${actor}）`;
  }
  if (payload.reason === "temperature_threshold") {
    return "温度超过阈值，自动开启风扇";
  }
  return JSON.stringify(payload);
}

export function translateFaceMessage(message) {
  if (message === "Access granted") return "允许访问";
  if (message === "Access denied") return "拒绝访问";
  if (message.includes("no registered faces")) return "无注册人脸";
  return message;
}

export function formatTimestamp(value) {
  return new Date(value).toLocaleString("zh-CN", { hour12: false });
}

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
