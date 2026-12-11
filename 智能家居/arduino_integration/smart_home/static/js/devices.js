import { createScope } from "./lifecycle.js";
import { labels, stateIconClass, translateValue, escapeHtml } from "./format.js";

export function createDeviceController({ document, api, ui, timers = globalThis }) {
  const bindings = createScope();
  const stateGrid = document.querySelector("#stateGrid"), lastUpdated = document.querySelector("#lastUpdated");
  const brightnessInput = document.querySelector("#brightnessInput"), brightnessValue = document.querySelector("#brightnessValue");
  const showToast = ui.showToast;
  const setTimeout = timers.setTimeout.bind(timers), clearTimeout = timers.clearTimeout.bind(timers);
  let scope = null, latestStates = {}, stateRequestToken = 0;
  let hardwareStatus = null;
  let brightnessUpdateTimer = null, lightActionVersion = 0, desiredLightPower = null;
  const deviceCommandQueues = new Map();
  function displayValue(state) {
    if (hardwareStatus?.adapter?.name === "arduino-uno-a") {
      const device = hardwareStatus.devices?.[state.entity_id];
      if (["binary_sensor.front_door", "binary_sensor.window"].includes(state.entity_id)) return "未安装位置传感器";
      if (!hardwareStatus.adapter.available || !device?.reported || device.reported.stale) return "暂无有效数据";
      if (["sensor.indoor_temperature", "sensor.indoor_humidity"].includes(state.entity_id) && hardwareStatus.adapter.dht_valid === false) return "传感器读取失败";
    }
    if (state.entity_id === "light.living_room") {
      return `${translateValue(state.entity_id, state.value)} ${state.attributes.brightness}%`;
    }
    return translateValue(state.entity_id, state.value);
  }

  function valueClass(state) {
    if (state.attributes?.lock_conflict) return "status-alert";
    if (state.entity_id === "sensor.indoor_temperature" && Number(state.value) >= 30) {
      return "status-alert";
    }
    return `status-${state.value}`;
  }

  function temperatureBarWidth(value) {
    const min = -20;
    const max = 60;
    const pct = ((Number(value) - min) / (max - min)) * 100;
    return `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`;
  }

  function renderHardwareStatus(entityId) {
    if (!hardwareStatus) return '<p class="device-feedback">硬件反馈暂不可用</p>';
    const device = hardwareStatus.devices?.[entityId];
    const report = device?.reported;
    const source = { hardware: "硬件反馈", simulated: "模拟反馈", sensor_upload: "上报反馈" };
    const stale = report && (report.stale || Date.now() - new Date(report.observed_at).getTime() > 30000);
    const servo = report?.attributes?.feedback_kind === "servo_command";
    const feedback = report ? `${servo ? "舵机指令状态（未验证机械位置）" : source[report.source] || "反馈"}：${translateValue(entityId, report.value)}${stale ? "（已过期）" : ""}` : "硬件反馈：未知";
    const statuses = { pending: "待执行", running: "执行中", succeeded: "执行已确认", failed: "执行失败", unknown: "执行结果未知", expired: "命令已过期", superseded: "已被新命令替代" };
    const command = device?.command;
    const intent = device?.desired ? `期望：${translateValue(entityId, device.desired.value)} · ` : "";
    const simulated = command?.adapter_mode === "simulated" || (!command?.adapter_mode && hardwareStatus.adapter?.mode === "simulated");
    if (hardwareStatus.adapter?.name === "arduino-uno-a") statuses.succeeded = "固件已执行";
    const execution = command ? ` · ${simulated ? "模拟" : ""}${statuses[command.status] || "执行状态未知"}${device.blocked_by ? "（等待前一命令反馈）" : ""}` : "";
    const mode = report?.attributes?.mode;
    const automation = mode ? (mode === "A" ? " · 本地自动模式" : " · 手动模式，30秒后恢复自动") : "";
    return `<p class="device-feedback">${escapeHtml(intent + feedback + execution + automation)}</p>`;
  }

  function renderStates(states, { updated = true } = {}) {
    latestStates = states;
    if (!deviceCommandQueues.has("light.living_room") && states["light.living_room"]?.value === desiredLightPower) {
      desiredLightPower = null;
    }
    const ordered = [
      "sensor.indoor_temperature",
      "sensor.indoor_humidity", "binary_sensor.presence", "binary_sensor.pir", "sensor.darkness", "sensor.light_raw",
      "fan.air_conditioner",
      "light.living_room",
      "binary_sensor.front_door",
      "lock.front_door",
      "binary_sensor.window",
    ];
    stateGrid.innerHTML = ordered
      .map((entityId) => {
        const state = states[entityId];
        if (!state) return "";
        const isTemp = entityId === "sensor.indoor_temperature";
        const tempBar = isTemp
          ? `<div class="temp-bar"><div class="temp-bar-fill" style="width: ${temperatureBarWidth(state.value)}"></div></div>`
          : "";
        return `
          <article class="state-card">
            <div class="state-card-header">
              <strong><i class="ph ${stateIconClass(entityId)}"></i> ${escapeHtml(labels[entityId] || state.name)}</strong>
              <span class="state-pulse"></span>
            </div>
            <div class="state-value ${valueClass(state)}">${escapeHtml(displayValue(state))}</div>
            ${tempBar}
            ${renderHardwareStatus(entityId)}
            ${state.attributes?.lock_conflict ? '<p class="state-warning" role="alert">门已打开，但门锁状态仍为锁定，请检查实物与反馈。</p>' : ""}
          </article>
        `;
      })
      .join("");
    if (updated) lastUpdated.textContent = new Date().toLocaleTimeString();
    updateControlAvailability();
  }

  async function refreshStates() {
    const active = scope, token = ++stateRequestToken;
    if (!active?.active) return;
    const current = () => scope === active && active.active && token === stateRequestToken;
    const stateRequest = api("/api/states", { signal: active.signal }).then(data => {
      if (current()) renderStates(data.states);
    });
    const hardwareRequest = api("/api/hardware/status", { signal: active.signal }).then(data => {
      if (current()) { hardwareStatus = data; renderStates(latestStates, { updated: false }); }
    }).catch(() => {
      if (current()) { hardwareStatus = null; renderStates(latestStates, { updated: false }); }
    });
    const [stateResult] = await Promise.allSettled([stateRequest, hardwareRequest]);
    if (stateResult.status === "rejected" && current()) throw stateResult.reason;
  }

  function sendDeviceCommand(entityId, path, body) {
    const previous = deviceCommandQueues.get(entityId) || Promise.resolve();
    const next = previous.catch(() => {}).then(() => api(path, { method: "POST", body: JSON.stringify(body) }));
    deviceCommandQueues.set(entityId, next);
    const clear = () => { if (deviceCommandQueues.get(entityId) === next) deviceCommandQueues.delete(entityId); };
    next.then(clear, clear);
    return next;
  }

  async function controlLight(power) {
    clearTimeout(brightnessUpdateTimer);
    const version = ++lightActionVersion;
    desiredLightPower = power;
    try {
      await sendDeviceCommand("light.living_room", "/api/services/light/set", { power, brightness: Number(brightnessInput.value) });
    } catch (error) {
      if (version === lightActionVersion) desiredLightPower = null;
      throw error;
    }
    if (version !== lightActionVersion) return;
    await refreshStates();
    showToast(power === "on" ? "灯光开启命令已提交" : "灯光关闭命令已提交");
  }

  async function controlFan(power) {
    await api("/api/services/fan/set", {
      method: "POST",
      body: JSON.stringify({ power }),
    });
    await refreshStates();
    showToast(power === "on" ? "风扇开启命令已提交" : "风扇关闭命令已提交");
  }

  async function setOpening(kind, value) {
    await api("/api/services/opening/set", {
      method: "POST",
      body: JSON.stringify({ kind, value }),
    });
    await refreshStates();
    showToast(`${kind === "door" ? "门" : "窗"}控制命令已提交`);
  }

  async function unlockDoor() {
    await api("/api/services/lock/unlock", { method: "POST", body: "{}" });
    await refreshStates();
    showToast("解锁命令已提交");
  }

  async function lockDoor() {
    await api("/api/services/lock/lock", { method: "POST", body: "{}" });
    await refreshStates();
    showToast("上锁命令已提交");
  }

  async function uploadTemperature() {
    const value = Number(document.querySelector("#temperatureInput").value);
    await api("/api/sensors/temperature", {
      method: "POST",
      body: JSON.stringify({ value }),
    });
    await refreshStates();
    showToast("温度已上传");
  }

  function isLightOn() {
    if (desiredLightPower !== null) return desiredLightPower === "on";
    return latestStates["light.living_room"]?.value === "on";
  }

  function scheduleBrightnessUpdate() {
    brightnessValue.textContent = `${brightnessInput.value}%`;
    clearTimeout(brightnessUpdateTimer);
    const brightness = Number(brightnessInput.value);
    if (!isLightOn()) return;
    const version = ++lightActionVersion;
    brightnessUpdateTimer = setTimeout(async () => {
      if (version !== lightActionVersion || !isLightOn()) return;
      try {
        await sendDeviceCommand("light.living_room", "/api/services/light/set", { power: "on", brightness });
        if (version !== lightActionVersion) return;
        await refreshStates();
        showToast("亮度命令已提交");
      } catch (error) { showToast(error.message); }
    }, 220);
  }

  function updateControlAvailability() {
    const doorIsOpen = latestStates["binary_sensor.front_door"]?.value === "open";
    const lockButton = document.querySelector("#lockBtn");
    const unlockButton = document.querySelector("#unlockBtn");

    lockButton.disabled = doorIsOpen;
    unlockButton.disabled = doorIsOpen;
    const serial = hardwareStatus?.adapter?.name === "arduino-uno-a";
    for (const id of ["fanAutoBtn", "lightAutoBtn"]) {
      const button = document.querySelector(`#${id}`);
      if (button) button.disabled = !serial || !hardwareStatus.adapter.available;
    }
    for (const id of ["doorOpenBtn", "doorCloseBtn", "windowOpenBtn", "windowCloseBtn", "temperatureBtn"]) {
      const button = document.querySelector(`#${id}`);
      if (button) { button.disabled = serial; button.title = serial ? "本硬件未提供该功能，数据由Arduino采集" : ""; }
    }
    if (serial) {
      lockButton.disabled = true;
      lockButton.title = "缺少门位反馈；解锁后由A板自动回锁";
      unlockButton.disabled = !hardwareStatus.adapter.available;
    }
  }


  bindings.listen(brightnessInput, "input", scheduleBrightnessUpdate);
  const actions = {
    fanAutoBtn: () => restoreAutomation("fan"), lightAutoBtn: () => restoreAutomation("light"),
    lightOnBtn: () => controlLight("on"), lightOffBtn: () => controlLight("off"),
    fanOnBtn: () => controlFan("on"), fanOffBtn: () => controlFan("off"),
    doorOpenBtn: () => setOpening("door", "open"), doorCloseBtn: () => setOpening("door", "closed"),
    windowOpenBtn: () => setOpening("window", "open"), windowCloseBtn: () => setOpening("window", "closed"),
    unlockBtn: unlockDoor, lockBtn: lockDoor, temperatureBtn: uploadTemperature,
  };
  async function restoreAutomation(device) {
    await api(`/api/hardware/automation/${device}`, { method: "POST", body: "{}" });
    await refreshStates(); showToast("恢复自动模式命令已提交");
  }
  for (const [id, action] of Object.entries(actions)) bindings.listen(document.querySelector(`#${id}`), "click", () => ui.run(action));
  function leave() {
    scope?.stop(); scope = null; stateRequestToken += 1;
    clearTimeout(brightnessUpdateTimer); lightActionVersion += 1;
  }
  return { refresh: refreshStates, controlLight, scheduleBrightnessUpdate,
    enter() { leave(); scope = createScope({ timers, onError: error => showToast(error.message) }); scope.poll(refreshStates, 5000); },
    leave, dispose() { leave(); bindings.stop(); },
  };
}
