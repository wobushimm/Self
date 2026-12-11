import { formatAge, formatSource, formatValue, toDate } from "../core/format.js";

export const SERIAL_ADAPTER = "arduino-uno-a";
export const DHT_ENTITIES = new Set(["sensor.indoor_temperature", "sensor.indoor_temperature_raw", "sensor.indoor_humidity"]);
export const REPORT_STALE_SECONDS = 30;

export function adapterInfo(hardware) {
  const adapter = hardware?.adapter;
  if (!adapter) {
    return { known: false, arduino: false, available: false, mode: null, label: "A 板未知", tone: "muted", capabilities: {}, dhtValid: null, error: null };
  }
  const arduino = adapter.name === SERIAL_ADAPTER;
  let label = "离线演示", tone = "warning";
  if (arduino) [label, tone] = adapter.available ? ["A 板在线", "success"] : ["A 板离线", "danger"];
  else if (adapter.mode === "simulated") [label, tone] = ["模拟适配器", "info"];
  return {
    known: true, arduino, available: Boolean(adapter.available), mode: adapter.mode, name: adapter.name, label, tone,
    capabilities: adapter.capabilities || {}, dhtValid: adapter.dht_valid ?? null, error: adapter.error || null,
  };
}

const COMMAND_STATUS = {
  pending: ["已提交，等待执行", "info"],
  running: ["执行中", "info"],
  succeeded: ["执行已确认", "success"],
  failed: ["执行失败", "danger"],
  unknown: ["结果未确认，不会自动重试", "warning"],
  expired: ["命令已过期，未补发", "warning"],
  superseded: ["已被更新的操作替代", "muted"],
};

export function commandView(device, adapter) {
  const command = device?.command;
  if (!command) return null;
  const simulated = command.adapter_mode === "simulated" || (!command.adapter_mode && adapter.mode === "simulated");
  let [text, tone] = COMMAND_STATUS[command.status] || ["状态未知", "muted"];
  if (command.status === "succeeded" && adapter.arduino) text = "固件已执行（非实测动作）";
  if (simulated) text = `模拟 · ${text}`;
  if (command.status === "failed" && command.error) text += `：${command.error}`;
  if (device.blocked_by) {
    text += "；前一命令结果未确认，后续命令暂停，需人工核对";
    tone = "warning";
  }
  return { status: command.status, text, tone, simulated, blocked: Boolean(device.blocked_by), command: command.command };
}

export function reportAge(report, now = Date.now()) {
  if (!report) return Infinity;
  if (Number.isFinite(report.age_seconds)) return report.age_seconds;
  const observed = toDate(report.observed_at);
  return observed ? Math.max(0, (now - observed.getTime()) / 1000) : Infinity;
}

export function reportView(entityId, device, adapter, now = Date.now()) {
  if (!adapter.known) return { text: "硬件反馈不可用", tone: "muted", fresh: false };
  const report = device?.reported;
  if (!report) return { text: adapter.arduino && !adapter.available ? "A 板离线，无反馈" : "暂无实际反馈", tone: "muted", fresh: false };
  const age = reportAge(report, now);
  const stale = Boolean(report.stale) || age > REPORT_STALE_SECONDS;
  const servo = report.attributes?.feedback_kind === "servo_command";
  const source = servo ? "舵机指令状态" : report.source === "simulated" ? "模拟反馈" : report.source === "hardware" ? "硬件反馈" : formatSource(report.source);
  const offline = adapter.arduino && !adapter.available;
  const suffix = offline ? "（A 板离线，非当前值）" : stale ? "（已过期）" : `（${formatAge(age)}）`;
  return {
    text: `${source}：${formatValue(entityId, report.value)}${suffix}`,
    tone: offline || stale ? "warning" : report.source === "simulated" ? "info" : "success",
    fresh: !offline && !stale, value: report.value, attributes: report.attributes || {}, simulated: report.source === "simulated",
  };
}

export function desiredText(entityId, device) {
  const command = device?.command;
  const desired = device?.desired;
  if (!desired) return null;
  if (command?.command === "temperature_demo") return `演示温度 ${desired.attributes?.demo_temperature ?? "?"}℃`;
  if (command?.command === "auto") return "恢复自动";
  if (entityId === "light.living_room" && desired.value === "on") return `开灯 ${desired.attributes?.brightness ?? ""}%`.trim();
  return formatValue(entityId, desired.value);
}

export function deviceFeedbackRows(entityId, hardware, now = Date.now()) {
  const adapter = adapterInfo(hardware);
  const device = hardware?.devices?.[entityId];
  const report = reportView(entityId, device, adapter, now);
  const command = commandView(device, adapter);
  const desired = desiredText(entityId, device);
  return [
    desired && ["期望", desired],
    ["实际", report.text, report.tone],
    ["命令", command ? command.text : "暂无命令", command?.tone],
  ];
}

export function modeView(entityId, state, hardware) {
  const adapter = adapterInfo(hardware);
  if (!adapter.arduino) return { text: adapter.known ? "软件模式" : "模式未知", tone: "muted" };
  const report = hardware?.devices?.[entityId]?.reported;
  const mode = report?.attributes?.mode ?? state?.attributes?.mode;
  if (!adapter.available || !mode) return { text: "模式未知", tone: "muted" };
  if (mode === "A") {
    if (entityId === "fan.air_conditioner" && state?.attributes?.temperature_source === "demo") return { text: "演示温控", tone: "warning", auto: true };
    return { text: "自动", tone: "primary", auto: true };
  }
  return { text: entityId === "light.living_room" ? "手动（保持）" : "手动（30 秒）", tone: "info", auto: false };
}

export function demoView(states, hardware, now = Date.now()) {
  const adapter = adapterInfo(hardware);
  const attrs = states?.["sensor.indoor_temperature"]?.attributes || {};
  if (!adapter.known) return { active: false, text: "硬件状态未知，无法确认温控来源", progress: 0, badge: ["温控未知", "muted"] };
  if (!adapter.arduino) return { active: false, text: "离线演示：上传的温度只写入软件状态", progress: 0, badge: ["软件演示", "warning"] };
  if (!adapter.available) return { active: false, text: "A 板离线，无法确认温控状态", progress: 0, badge: ["A 板离线", "danger"] };
  if (attrs.temperature_source === "demo") {
    const expires = toDate(attrs.demo_expires_at);
    const remaining = expires ? Math.max(0, expires.getTime() - now) : Number(attrs.demo_remaining_ms) || 0;
    const seconds = Math.ceil(remaining / 1000);
    const dht = adapter.dhtValid === false ? "；真实传感器读取失败" : "；真实传感器继续采集";
    return {
      active: true, seconds, progress: Math.min(1, remaining / 10000),
      text: seconds > 0 ? `演示温度生效中，剩余约 ${seconds} 秒${dht}` : "演示计时已到，等待 A 板遥测确认恢复真实温控",
      badge: ["演示温控", "warning"],
    };
  }
  return { active: false, progress: 0, text: adapter.dhtValid === false ? "真实温控：传感器读取失败，A 板将关闭风扇" : "真实传感器温控", badge: ["真实温控", "primary"] };
}

const METRICS = [
  { key: "temperature", entity: "sensor.indoor_temperature", label: "温控温度", icon: "thermometer" },
  { key: "raw", entity: "sensor.indoor_temperature_raw", label: "真实温度", icon: "thermometer" },
  { key: "humidity", entity: "sensor.indoor_humidity", label: "湿度", icon: "droplet" },
  { key: "presence", entity: "binary_sensor.presence", label: "人员在场", icon: "person", secondary: "binary_sensor.pir" },
  { key: "darkness", entity: "sensor.darkness", label: "环境暗度", icon: "contrast", secondary: "sensor.light_raw" },
];

export function metricViews(states = {}, hardware, now = Date.now()) {
  const adapter = adapterInfo(hardware);
  return METRICS.map(metric => {
    const state = states[metric.entity];
    const view = { ...metric, value: "未接入", unavailable: true, meta: "当前适配器不提供该数据", badge: null };
    if (!state) return view;
    const lastValue = formatValue(metric.entity, state.value);
    const demo = metric.entity === "sensor.indoor_temperature" && state.attributes?.temperature_source === "demo";
    if (adapter.arduino) {
      const report = hardware?.devices?.[metric.entity]?.reported;
      const age = reportAge(report, now);
      if (!adapter.available) return { ...view, value: "A 板离线", meta: state.value == null ? "无历史值" : `最后值 ${lastValue}，非当前数据` };
      if (DHT_ENTITIES.has(metric.entity) && adapter.dhtValid === false && !demo) {
        return { ...view, value: "读取失败", meta: state.value == null ? "等待有效采样" : `最后有效值 ${lastValue}`, badge: ["DHT 故障", "danger"] };
      }
      if (!report || report.stale || age > REPORT_STALE_SECONDS) return { ...view, value: "暂无有效数据", meta: report ? "反馈已过期" : "等待 A 板遥测" };
      view.meta = `A 板采集 · ${formatAge(age)}`;
    } else {
      view.meta = adapter.known ? "软件状态，非实时采集" : "硬件状态未知";
    }
    view.value = lastValue;
    view.unavailable = state.value === null || state.value === undefined;
    if (metric.secondary && states[metric.secondary]) {
      const secondaryLabel = metric.secondary === "binary_sensor.pir" ? "PIR" : "光敏 ADC";
      view.meta = `${secondaryLabel} ${formatValue(metric.secondary, states[metric.secondary].value)} · ${view.meta}`;
    }
    if (metric.entity === "binary_sensor.presence") view.meta += " · 含约 5 秒延时";
    if (metric.entity === "sensor.darkness") view.meta += " · 越大越暗";
    if (demo) {
      view.badge = ["演示温度", "warning"];
      if (adapter.dhtValid === false) view.meta = `演示生效 · 真实传感器读取失败`;
    } else if (metric.entity === "sensor.indoor_temperature" && adapter.arduino) {
      view.badge = ["真实来源", "primary"];
    }
    return view;
  });
}

export function controlState(states = {}, hardware, { pcOnline = true } = {}) {
  const adapter = adapterInfo(hardware);
  const accessLocked = states["lock.door_access"]?.value === "locked";
  const reasons = { device: null, auto: null, door: null, access: null, demo: null };
  if (!pcOnline) Object.keys(reasons).forEach(key => { reasons[key] = "PC 服务未连接"; });
  else {
    if (adapter.arduino && !adapter.available) reasons.device = "A 板离线，命令无法执行";
    reasons.auto = !adapter.arduino ? "仅 Arduino A 板支持自动模式" : reasons.device;
    reasons.demo = reasons.device;
    reasons.door = accessLocked ? "PC 门禁已上锁" : reasons.device;
    if (!states["lock.door_access"]) reasons.access = "后端未提供门禁锁";
  }
  return { adapter, accessLocked, reasons };
}
