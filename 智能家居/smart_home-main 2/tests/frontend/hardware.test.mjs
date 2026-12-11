import test from "node:test";
import assert from "node:assert/strict";
import { adapterInfo, commandView, controlState, demoView, deviceFeedbackRows, metricViews, modeView, reportView } from "../../static/js/domain/hardware.js";

const NOW = Date.parse("2026-11-18T08:00:00Z");
const arduino = (extra = {}) => ({ adapter: { name: "arduino-uno-a", mode: "serial", available: true, dht_valid: true, capabilities: {}, ...extra }, devices: {} });

test("adapter labels distinguish A board, offline demo and simulation", () => {
  assert.equal(adapterInfo(null).label, "A 板未知");
  assert.equal(adapterInfo(arduino()).label, "A 板在线");
  assert.equal(adapterInfo(arduino({ available: false })).tone, "danger");
  assert.equal(adapterInfo({ adapter: { name: "offline", mode: "offline" } }).label, "离线演示");
  assert.equal(adapterInfo({ adapter: { name: "sim", mode: "simulated" } }).label, "模拟适配器");
});

test("command views never claim the physical action happened", () => {
  const serial = adapterInfo(arduino());
  assert.equal(commandView({ command: { status: "succeeded" } }, serial).text, "固件已执行（非实测动作）");
  assert.match(commandView({ command: { status: "unknown" } }, serial).text, /未确认/);
  assert.equal(commandView({ command: { status: "unknown" } }, serial).tone, "warning");
  const simulated = commandView({ command: { status: "succeeded", adapter_mode: "simulated" } }, adapterInfo({ adapter: { name: "sim", mode: "simulated" } }));
  assert.equal(simulated.simulated, true);
  assert.match(simulated.text, /^模拟/);
  const blocked = commandView({ command: { status: "pending" }, blocked_by: 3 }, serial);
  assert.equal(blocked.blocked, true);
  assert.match(blocked.text, /人工核对/);
  assert.match(commandView({ command: { status: "failed", error: "OFFLINE" } }, serial).text, /OFFLINE/);
  assert.equal(commandView({}, serial), null);
});

test("report views mark stale, offline and servo-only feedback", () => {
  const serial = adapterInfo(arduino());
  const fresh = reportView("light.living_room", { reported: { value: "on", source: "hardware", age_seconds: 2 } }, serial, NOW);
  assert.equal(fresh.fresh, true);
  assert.match(fresh.text, /硬件反馈/);
  assert.equal(reportView("light.living_room", { reported: { value: "on", source: "hardware", age_seconds: 31 } }, serial, NOW).fresh, false);
  const door = reportView("lock.front_door", { reported: { value: "unlocked", source: "hardware", age_seconds: 1, attributes: { feedback_kind: "servo_command" } } }, serial, NOW);
  assert.match(door.text, /舵机指令状态：打开/);
  const offline = reportView("light.living_room", { reported: { value: "on", source: "hardware", age_seconds: 1 } }, adapterInfo(arduino({ available: false })), NOW);
  assert.equal(offline.fresh, false);
  assert.match(offline.text, /非当前值/);
  const rows = deviceFeedbackRows("light.living_room", { ...arduino(), devices: { "light.living_room": {
    desired: { value: "on", attributes: { brightness: 40 } }, command: { status: "pending", command: "set" },
  } } }, NOW);
  assert.deepEqual(rows.map(row => row && row[0]), ["期望", "实际", "命令"]);
  assert.equal(rows[0][1], "开灯 40%");
});

test("mode mapping covers auto, held light and 30 s fan", () => {
  const hw = mode => ({ ...arduino(), devices: { "light.living_room": { reported: { attributes: { mode } } }, "fan.air_conditioner": { reported: { attributes: { mode } } } } });
  assert.equal(modeView("light.living_room", null, hw("A")).text, "自动");
  assert.equal(modeView("light.living_room", null, hw("M")).text, "手动（保持）");
  assert.equal(modeView("fan.air_conditioner", null, hw("M")).text, "手动（30 秒）");
  assert.equal(modeView("fan.air_conditioner", { attributes: { temperature_source: "demo" } }, hw("A")).text, "演示温控");
  assert.equal(modeView("fan.air_conditioner", null, { adapter: { name: "offline" } }).text, "软件模式");
});

test("demo countdown follows A-board telemetry and reports DHT failure", () => {
  const states = { "sensor.indoor_temperature": { value: 31, attributes: { temperature_source: "demo", demo_expires_at: new Date(NOW + 4200).toISOString() } } };
  const demo = demoView(states, arduino(), NOW);
  assert.equal(demo.active, true);
  assert.equal(demo.seconds, 5);
  assert.ok(Math.abs(demo.progress - 0.42) < 1e-9);
  assert.match(demoView(states, arduino(), NOW + 9000).text, /等待 A 板遥测/);
  assert.match(demoView({}, arduino({ dht_valid: false }), NOW).text, /读取失败/);
  assert.equal(demoView({}, { adapter: { name: "offline" } }, NOW).badge[0], "软件演示");
});

test("metrics distinguish fresh, stale, DHT failure and offline", () => {
  const states = {
    "sensor.indoor_temperature": { value: 26.5, attributes: {} }, "sensor.indoor_temperature_raw": { value: 26.5 },
    "sensor.indoor_humidity": { value: 50 }, "binary_sensor.presence": { value: true }, "binary_sensor.pir": { value: false },
    "sensor.darkness": { value: 70 }, "sensor.light_raw": { value: 300 },
  };
  const fresh = { ...arduino(), devices: Object.fromEntries(Object.keys(states).map(id => [id, { reported: { value: states[id].value, age_seconds: 1 } }])) };
  const views = Object.fromEntries(metricViews(states, fresh, NOW).map(view => [view.key, view]));
  assert.equal(views.temperature.value, "26.5℃");
  assert.equal(views.presence.value, "有人");
  assert.match(views.presence.meta, /PIR 未触发/);
  assert.match(views.darkness.meta, /光敏 ADC 300/);
  const dht = Object.fromEntries(metricViews(states, { ...fresh, adapter: { ...fresh.adapter, dht_valid: false } }, NOW).map(view => [view.key, view]));
  assert.equal(dht.raw.value, "读取失败");
  assert.equal(dht.humidity.badge[0], "DHT 故障");
  const offline = metricViews(states, arduino({ available: false }), NOW);
  assert.ok(offline.every(view => view.value === "A 板离线"));
  const stale = metricViews(states, arduino(), NOW);
  assert.ok(stale.every(view => view.value === "暂无有效数据"));
  assert.equal(metricViews({}, null, NOW)[0].value, "未接入");
});

test("access lock disables GUI door control but not the access toggle", () => {
  const locked = controlState({ "lock.door_access": { value: "locked" } }, arduino());
  assert.equal(locked.accessLocked, true);
  assert.equal(locked.reasons.door, "PC 门禁已上锁");
  assert.equal(locked.reasons.access, null);
  assert.equal(locked.reasons.device, null);
  const unlocked = controlState({ "lock.door_access": { value: "unlocked" } }, arduino());
  assert.equal(unlocked.reasons.door, null);
  assert.equal(controlState({}, arduino()).reasons.access, "后端未提供门禁锁");
  assert.equal(controlState({}, arduino({ available: false })).reasons.device, "A 板离线，命令无法执行");
  const offlinePc = controlState({ "lock.door_access": { value: "unlocked" } }, arduino(), { pcOnline: false });
  assert.ok(Object.values(offlinePc.reasons).every(reason => reason === "PC 服务未连接"));
});
