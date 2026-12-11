import { createScope } from "../../core/lifecycle.js";
import { renderFeedback, setBusy, setText, setTone } from "../../core/dom.js";
import { formatValue } from "../../core/format.js";
import {
  adapterInfo, controlState, deviceFeedbackRows, demoView, metricViews, modeView, reportView,
} from "../../domain/hardware.js";
import { createLighting, LIGHT, resolveOnLevel } from "./lighting.js";

const FAN = "fan.air_conditioner", DOOR = "lock.front_door", ACCESS = "lock.door_access";

export function createHomePage({ dom, api, ui, store, queue, timers = globalThis, now = () => Date.now(), pollMs = 1000 }) {
  const $ = dom.$;
  const el = {
    metrics: $("#metricGrid"), adapter: $("#homeAdapter"), alert: $("#homeAlert"), alertText: $("#homeAlertText"),
    lightState: $("#lightState"), lightMode: $("#lightMode"), lightOn: $("#lightOnBtn"), lightOff: $("#lightOffBtn"),
    lightAuto: $("#lightAutoBtn"), slider: $("#brightnessInput"), sliderValue: $("#brightnessValue"), lightFeedback: $("#lightFeedback"),
    fanState: $("#fanState"), fanMode: $("#fanMode"), fanOn: $("#fanOnBtn"), fanOff: $("#fanOffBtn"), fanAuto: $("#fanAutoBtn"),
    fanFeedback: $("#fanFeedback"), demoBadge: $("#demoBadge"), tempForm: $("#temperatureForm"), tempInput: $("#temperatureInput"),
    tempBtn: $("#temperatureBtn"), demoProgress: $("#demoProgress"), demoStatus: $("#demoStatus"), climateFeedback: $("#climateFeedback"),
    doorState: $("#doorState"), doorOpen: $("#doorOpenBtn"), doorClose: $("#doorCloseBtn"), doorNote: $("#doorNote"),
    doorFeedback: $("#doorFeedback"), accessState: $("#accessState"), accessLock: $("#accessLockBtn"), accessUnlock: $("#accessUnlockBtn"),
    accessNote: $("#accessNote"),
  };
  const bindings = createScope();
  const busy = new Set();
  let scope = null, readToken = 0, states = {}, hardware = store.get().hardware ?? null, readError = null, loaded = false;
  let sliderTouchedAt = 0;

  const lighting = createLighting({
    api, queue, timers,
    onSubmitted: async message => { ui.toast.show(message); await refresh(); },
    onError: error => ui.toast.error(error),
  });

  function pill(entityId) {
    if (!loaded) return readError ? ["读取失败", "danger"] : ["读取中", "muted"];
    const adapter = adapterInfo(hardware);
    const state = states[entityId];
    if (!adapter.arduino) {
      if (!state) return ["无数据", "muted"];
      const text = entityId === LIGHT && state.value === "on" ? `开 · ${state.attributes?.brightness ?? 0}%` : formatValue(entityId, state.value);
      return [`${text}（软件）`, "info"];
    }
    const report = reportView(entityId, hardware?.devices?.[entityId], adapter, now());
    if (!adapter.available) return ["A 板离线", "danger"];
    if (!report.fresh) return ["反馈未知", "warning"];
    if (entityId === LIGHT) return report.value === "on" ? [`开 · ${report.attributes.brightness ?? 0}%`, "success"] : ["关闭", "muted"];
    if (entityId === DOOR) return report.value === "unlocked" ? ["打开", "warning"] : ["关闭", "muted"];
    return report.value === "on" ? ["运行中", "success"] : ["关闭", "muted"];
  }

  function renderMetrics() {
    if (!loaded) {
      const [value, meta] = readError ? ["读取失败", readError.message] : ["读取中…", "正在读取 PC 状态"];
      el.metrics?.replaceChildren(...metricViews({}, null, now()).map(view => dom.h("div", { class: "metric is-loading", dataset: { metric: view.key } },
        dom.h("span", { class: "metric-label" }, dom.icon(view.icon), view.label),
        dom.h("strong", { class: "metric-value is-unavailable", text: value }),
        dom.h("span", { class: "metric-meta", text: meta }),
      )));
      return;
    }
    const views = metricViews(states, hardware, now());
    el.metrics?.replaceChildren(...views.map(view => dom.h("div", { class: "metric", dataset: { metric: view.key } },
      dom.h("span", { class: "metric-label" }, dom.icon(view.icon), view.label),
      dom.h("strong", { class: `metric-value${view.unavailable ? " is-unavailable" : ""}`, text: view.value }),
      view.badge && dom.h("span", { class: `badge tone-${view.badge[1]}`, text: view.badge[0] }),
      dom.h("span", { class: "metric-meta", text: view.meta }),
    )));
  }

  function alertText(adapter) {
    if (readError) return `状态读取失败：${readError.message}`;
    if (!loaded) return "";
    if (!hardware) return "硬件反馈暂不可用：以下仅为软件记录，不能作为实物状态。";
    if (adapter.arduino && !adapter.available) return `A 板离线${adapter.error ? `（${adapter.error}）` : ""}：显示最后已知值，控制命令暂不能执行。`;
    if (adapter.arduino && adapter.dhtValid === false) return "温湿度传感器读取失败：真实温湿度不是新采样。";
    if (hardware.last_error) return `命令调度异常：${hardware.last_error}`;
    if (!adapter.arduino) return "离线 / 模拟模式：没有实时硬件采集，命令不会驱动实物。";
    return "";
  }

  function setDisabled(button, reason, key) {
    if (!button) return;
    button.disabled = Boolean(reason) || busy.has(key);
    button.title = reason || "";
    setBusy(button, busy.has(key));
  }

  function render() {
    const pcOnline = store.get().pcOnline !== false;
    const { adapter, accessLocked, reasons } = controlState(states, hardware, { pcOnline });
    if (!loaded) Object.keys(reasons).forEach(key => { reasons[key] = readError ? "状态读取失败，暂不能控制" : "正在读取状态"; });
    renderMetrics();
    setTone(el.adapter, "badge", adapter.tone);
    setText(el.adapter, adapter.known ? adapter.label : "硬件状态未知");
    const message = alertText(adapter);
    if (el.alert) el.alert.hidden = !message;
    setText(el.alertText, message);

    const lightPill = pill(LIGHT), lightMode = modeView(LIGHT, states[LIGHT], hardware);
    setTone(el.lightState, "state-pill", lightPill[1]); setText(el.lightState, lightPill[0]);
    setTone(el.lightMode, "badge", lightMode.tone); setText(el.lightMode, lightMode.text);
    renderFeedback(dom, el.lightFeedback, deviceFeedbackRows(LIGHT, hardware, now()));
    setDisabled(el.lightOn, reasons.device, "light"); setDisabled(el.lightOff, reasons.device, "light");
    setDisabled(el.lightAuto, reasons.auto, "light-auto");
    if (el.slider) { el.slider.disabled = Boolean(reasons.device); el.slider.title = reasons.device || ""; }
    const report = hardware?.devices?.[LIGHT]?.reported;
    if (report?.value === "on" && lighting.idle() && now() - sliderTouchedAt > 2500 && Number(report.attributes?.brightness) > 0) {
      el.slider.value = String(report.attributes.brightness);
      setText(el.sliderValue, `${el.slider.value}%`);
    }

    const fanPill = pill(FAN), fanMode = modeView(FAN, states[FAN], hardware);
    const fanRows = deviceFeedbackRows(FAN, hardware, now());
    setTone(el.fanState, "state-pill", fanPill[1]); setText(el.fanState, fanPill[0]);
    setTone(el.fanMode, "badge", fanMode.tone); setText(el.fanMode, fanMode.text);
    renderFeedback(dom, el.fanFeedback, fanRows);
    setDisabled(el.fanOn, reasons.device, "fan"); setDisabled(el.fanOff, reasons.device, "fan");
    setDisabled(el.fanAuto, reasons.auto, "fan-auto");

    const demo = demoView(states, hardware, now());
    setTone(el.demoBadge, "badge", demo.badge[1]); setText(el.demoBadge, demo.badge[0]);
    setText(el.demoStatus, demo.text);
    if (el.demoProgress) el.demoProgress.style.width = `${Math.round(demo.progress * 100)}%`;
    renderFeedback(dom, el.climateFeedback, [
      ["真实温度", metricViews(states, hardware, now()).find(view => view.key === "raw").value],
      hardware?.devices?.[FAN]?.command?.command === "temperature_demo" ? fanRows[2] : ["命令", "暂无演示命令"],
    ]);
    setDisabled(el.tempBtn, reasons.demo, "demo");

    const doorPill = pill(DOOR);
    setTone(el.doorState, "state-pill", doorPill[1]); setText(el.doorState, doorPill[0]);
    renderFeedback(dom, el.doorFeedback, deviceFeedbackRows(DOOR, hardware, now()));
    setDisabled(el.doorOpen, reasons.door, "door"); setDisabled(el.doorClose, reasons.door, "door");
    setText(el.doorNote, !loaded ? "正在读取门与门禁状态…" : accessLocked ? "PC 门禁已上锁：界面与人脸识别不能开关门，实体键盘仍可本地开门。"
      : adapter.arduino ? "A 板开门约 3 秒后自动关门；状态为舵机指令，不代表门位已实测。" : "离线模式：仅更新软件状态。");
    const access = states[ACCESS];
    setTone(el.accessState, "state-pill", !access ? "muted" : accessLocked ? "danger" : "success");
    setText(el.accessState, access ? formatValue(ACCESS, access.value) : "未知");
    setDisabled(el.accessLock, reasons.access || (accessLocked ? "门禁已处于上锁状态" : null), "access");
    setDisabled(el.accessUnlock, reasons.access || (!accessLocked && access ? "门禁已处于解锁状态" : null), "access");
    for (const [button, active] of [[el.accessLock, accessLocked], [el.accessUnlock, access && !accessLocked]]) button?.classList.toggle("active", Boolean(active));
  }

  async function refresh() {
    const active = scope;
    if (!active?.active) return;
    const token = ++readToken;
    const current = () => scope === active && active.active && token === readToken;
    const stateRead = api.get("/api/states", { signal: active.signal }).then(data => {
      if (!current()) return;
      states = data.states || {}; loaded = true; readError = null;
      store.set({ pcOnline: true, updatedAt: now() });
      render();
    });
    const hardwareRead = api.get("/api/hardware/status", { signal: active.signal }).then(data => {
      if (!current()) return;
      hardware = data; store.set({ hardware: data }); render();
    }).catch(() => {
      if (!current()) return;
      hardware = null; render();
    });
    const [stateResult] = await Promise.allSettled([stateRead, hardwareRead]);
    if (stateResult.status === "rejected" && current() && stateResult.reason?.name !== "AbortError") {
      readError = stateResult.reason;
      if (stateResult.reason?.kind === "network") store.set({ pcOnline: false });
      render();
    }
  }

  async function action(key, task) {
    if (busy.has(key)) return;
    busy.add(key); render();
    try { await task(); }
    finally { busy.delete(key); render(); if (scope?.active) await scope.run(refresh); }
  }

  const submit = (key, entity, path, body, message) => ui.run(() => action(key, async () => {
    await queue.run(entity, () => api.post(path, body));
    ui.toast.show(message);
  }));

  function setLight(power) {
    const level = power === "on" ? resolveOnLevel(el.slider.value, states[LIGHT]?.attributes?.brightness_setting) : Number(el.slider.value);
    if (power === "on") { el.slider.value = String(level); setText(el.sliderValue, `${level}%`); }
    sliderTouchedAt = now();
    ui.run(() => lighting.setPower(power, level));
  }

  function submitTemperature(event) {
    event.preventDefault();
    const value = Number(el.tempInput.value);
    if (el.tempInput.value === "" || !Number.isFinite(value) || value < -20 || value > 60) {
      ui.toast.warn("演示温度必须是 -20～60℃ 之间的数字");
      return;
    }
    const serial = adapterInfo(hardware).arduino;
    submit("demo", FAN, "/api/sensors/temperature", { value: Math.round(value * 10) / 10 },
      serial ? "演示温度已提交，A 板确认后保持 10 秒" : "温度已写入软件状态");
  }

  bindings.listen(el.lightOn, "click", () => setLight("on"));
  bindings.listen(el.lightOff, "click", () => setLight("off"));
  bindings.listen(el.lightAuto, "click", () => ui.run(() => action("light-auto", () => lighting.restoreAuto())));
  bindings.listen(el.slider, "input", () => {
    sliderTouchedAt = now();
    setText(el.sliderValue, `${el.slider.value}%`);
    if (!lighting.slide(el.slider.value)) ui.toast.warn("关灯命令仍在处理，稍后再调节亮度");
  });
  bindings.listen(el.fanOn, "click", () => submit("fan", FAN, "/api/services/fan/set", { power: "on" }, "风扇开启命令已提交（手动保持 30 秒）"));
  bindings.listen(el.fanOff, "click", () => submit("fan", FAN, "/api/services/fan/set", { power: "off" }, "风扇关闭命令已提交（手动保持 30 秒）"));
  bindings.listen(el.fanAuto, "click", () => submit("fan-auto", FAN, "/api/hardware/automation/fan", {}, "已提交恢复风扇自动控制命令"));
  bindings.listen(el.tempForm, "submit", submitTemperature);
  bindings.listen(el.doorOpen, "click", () => submit("door", DOOR, "/api/services/lock/unlock", {}, "开门命令已提交（舵机，约 3 秒后自动关门）"));
  bindings.listen(el.doorClose, "click", () => submit("door", DOOR, "/api/services/lock/lock", {}, "关门命令已提交（舵机）"));
  bindings.listen(el.accessLock, "click", () => submit("access", ACCESS, "/api/services/access/lock", {}, "PC 门禁已上锁"));
  bindings.listen(el.accessUnlock, "click", () => submit("access", ACCESS, "/api/services/access/unlock", {}, "PC 门禁已解锁"));

  function leave() {
    scope?.stop(); scope = null; readToken += 1;
    lighting.cancel();
  }
  return {
    refresh: () => scope?.run(refresh),
    enter() {
      leave();
      scope = createScope({ timers, onError: () => {} });
      scope.add(store.subscribe(() => { if (scope?.active) render(); }));
      render();
      scope.poll(refresh, pollMs);
    },
    leave,
    dispose() { leave(); bindings.stop(); },
    lighting,
    snapshot: () => ({ states, hardware }),
  };
}
