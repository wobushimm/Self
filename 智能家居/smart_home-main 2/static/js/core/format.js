export const ENTITY_LABELS = {
  "sensor.indoor_temperature": "温控温度",
  "sensor.indoor_temperature_raw": "真实温度",
  "sensor.indoor_humidity": "湿度",
  "sensor.light_raw": "光敏原始值",
  "sensor.darkness": "环境暗度",
  "binary_sensor.pir": "PIR 信号",
  "binary_sensor.presence": "人员在场",
  "binary_sensor.front_door": "门位置（通用）",
  "binary_sensor.window": "窗位置（通用）",
  "light.living_room": "客厅灯",
  "fan.air_conditioner": "风扇 / 空调",
  "lock.front_door": "门（舵机）",
  "lock.door_access": "PC 门禁锁",
  "keypad.password": "键盘改密",
};

export const OBJECT_LABELS = { drone: "无人机", fire_extinguisher: "灭火器", person: "人" };

export function entityLabel(entityId) {
  return ENTITY_LABELS[entityId] || entityId;
}

export function formatNumber(value, digits = 1) {
  const number = Number(value);
  if (value === null || value === undefined || value === "" || !Number.isFinite(number)) return null;
  return Number.isInteger(number) && digits === 0 ? String(number) : number.toFixed(digits);
}

export function formatValue(entityId, value) {
  if (value === null || value === undefined) return "未知";
  switch (entityId) {
    case "sensor.indoor_temperature":
    case "sensor.indoor_temperature_raw": {
      const text = formatNumber(value, 1);
      return text === null ? "未知" : `${text}℃`;
    }
    case "sensor.indoor_humidity":
    case "sensor.darkness": {
      const text = formatNumber(value, 0);
      return text === null ? "未知" : `${text}%`;
    }
    case "sensor.light_raw": return formatNumber(value, 0) ?? "未知";
    case "binary_sensor.presence": return value === true ? "有人" : value === false ? "无人" : "未知";
    case "binary_sensor.pir": return value === true ? "触发" : value === false ? "未触发" : "未知";
    case "lock.front_door": return { locked: "关闭", unlocked: "打开" }[value] || String(value);
    case "lock.door_access": return { locked: "已上锁", unlocked: "未上锁" }[value] || String(value);
    case "keypad.password": return { succeeded: "修改成功", failed: "修改失败", unknown: "结果未确认" }[value] || String(value);
    default:
      if (typeof value === "boolean") return value ? "是" : "否";
      return { on: "开启", off: "关闭", open: "打开", closed: "关闭" }[value] || String(value);
  }
}

export function formatSource(source) {
  return {
    sensor_upload: "传感器上报", gui: "界面", voice: "语音控制", auto_rule: "自动规则", face_access: "人脸识别",
    arduino: "A 板采集", temperature_demo: "演示温度", hardware: "硬件反馈", simulated: "模拟反馈",
  }[source] || source || "未知来源";
}

export function formatCommand(command) {
  return {
    set: "设置", lock: "关门", unlock: "开门", turn_on: "开启", turn_off: "关闭",
    temperature_demo: "演示温度", auto: "恢复自动",
  }[command] || command;
}

export function formatCommandPayload(command, payload = {}, entityId = "") {
  if (command === "temperature_demo") return `演示温度 ${payload.temperature}℃，保持 ${payload.duration_seconds || 10} 秒`;
  if (command === "auto") return "恢复 A 板自动控制";
  if (entityId === "light.living_room" && command === "set") {
    return payload.power === "on" ? `开灯，亮度 ${payload.brightness ?? 0}%` : "关灯";
  }
  if (entityId === "fan.air_conditioner") {
    if (command === "turn_on" || payload.power === "on") return payload.reason === "temperature_threshold" ? "温度超过阈值，自动开启" : "开启风扇";
    if (command === "turn_off" || payload.power === "off") return "关闭风扇";
  }
  if (entityId === "lock.front_door") {
    const actor = { gui: "界面", voice: "语音控制", auto_close: "关门自动", stranger: "陌生人检测" }[payload.actor] || payload.actor || "";
    return `${command === "unlock" ? "舵机开门" : "舵机关门"}${actor ? `（${actor}）` : ""}`;
  }
  if (payload.kind) return `${payload.kind === "door" ? "门" : "窗"}${formatValue("", payload.value)}`;
  try { return JSON.stringify(payload); } catch { return ""; }
}

export function formatFaceMessage(message = "") {
  if (message === "Access granted") return "允许通行";
  if (message === "Access denied") return "拒绝通行";
  if (message.includes("no registered faces")) return "拒绝：尚无注册人脸";
  if (message.includes("PC door access lock")) return "身份通过，但 PC 门禁已上锁，未开门";
  if (message.includes("already open")) return "身份通过，门已处于打开状态";
  if (message.includes("could not unlock")) return `身份通过，但未能开门：${message.split(":").slice(1).join(":").trim()}`;
  return message;
}

export function formatDecision(decision) {
  return { allow: "允许", reject: "拒绝" }[decision] || decision;
}

const ERROR_TEXT = [
  [/Door access is locked/i, "PC 门禁已上锁，禁止开关门。请先解锁门禁。"],
  [/Arduino automation is not configured/i, "当前适配器不支持恢复 A 板自动模式"],
  [/Door\/window actuators are not available/i, "当前硬件没有门窗执行器"],
  [/position sensors are not installed/i, "当前硬件未安装门窗位置传感器"],
  [/Demo temperature must be between/i, "演示温度必须在 -20～60℃ 之间"],
  [/start_time must not be after end_time/i, "开始时间不能晚于结束时间"],
  [/Unknown entity_id/i, "不支持按该对象筛选"],
  [/person_name is required/i, "请填写姓名"],
  [/close the door before/i, "门位状态为打开，无法执行该操作"],
  [/unlock the door before/i, "请先开门（舵机）再执行"],
];

export function translateError(detail, status) {
  const text = String(detail || "").trim();
  for (const [pattern, message] of ERROR_TEXT) if (message && pattern.test(text)) return message;
  const prefix = {
    400: "请求内容无效", 404: "资源不存在", 409: "操作与当前状态冲突", 413: "文件过大",
    422: "参数校验失败", 503: "服务暂不可用", 504: "等待设备超时",
  }[status] || (status >= 500 ? "服务器错误" : `请求失败（HTTP ${status}）`);
  return text ? `${prefix}：${text}` : prefix;
}

export function toDate(value) {
  if (value === null || value === undefined || value === "") return null;
  const date = typeof value === "number" ? new Date(value < 1e12 ? value * 1000 : value) : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatTime(value, { seconds = true } = {}) {
  const date = toDate(value);
  if (!date) return "—";
  return date.toLocaleTimeString("zh-CN", { hour12: false, hour: "2-digit", minute: "2-digit", second: seconds ? "2-digit" : undefined });
}

export function formatDateTime(value) {
  const date = toDate(value);
  if (!date) return "—";
  return date.toLocaleString("zh-CN", { hour12: false });
}

export function formatAge(seconds) {
  if (!Number.isFinite(seconds)) return "";
  if (seconds < 1.5) return "刚刚";
  if (seconds < 60) return `${Math.round(seconds)} 秒前`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} 分钟前`;
  return `${Math.round(seconds / 3600)} 小时前`;
}

export function percent(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${Math.round(number * 100)}%` : "—";
}
