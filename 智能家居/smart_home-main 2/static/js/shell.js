import { createScope } from "./core/lifecycle.js";
import { setTone, setText } from "./core/dom.js";
import { formatTime } from "./core/format.js";
import { adapterInfo } from "./domain/hardware.js";

export const PAGE_META = {
  home: ["家居控制", "环境状态与设备控制"],
  security: ["安防视觉", "实时画面、物体检测与人脸识别"],
  people: ["人员门禁", "人脸名单、录入与键盘密码"],
  records: ["记录统计", "历史状态、控制命令与门禁日志"],
};

function chip(dom, node, text, tone) {
  if (!node) return;
  setTone(node, "status-chip", tone);
  setText(node.querySelector("span"), text);
}

export function createShell({ dom, api, store, timers = globalThis, interval = 5000 }) {
  let scope = null;

  function render(state) {
    chip(dom, dom.$("#statusPc"), state.pcOnline === undefined ? "PC 检查中" : state.pcOnline ? "PC 正常" : "PC 断开",
      state.pcOnline === undefined ? "muted" : state.pcOnline ? "success" : "danger");
    const adapter = adapterInfo(state.pcOnline === false ? null : state.hardware);
    chip(dom, dom.$("#statusA"), adapter.label, adapter.tone);
    const camera = state.pcOnline === false ? null : state.camera;
    chip(dom, dom.$("#statusB"), !camera ? "图像未知" : camera.connected ? "图像正常" : "图像离线",
      !camera ? "muted" : camera.connected ? "success" : "danger");
    setText(dom.$("#lastUpdated"), state.updatedAt ? `更新于 ${formatTime(state.updatedAt)}` : "未更新");
    const banner = dom.$("#offlineBanner");
    if (banner) banner.hidden = state.pcOnline !== false;
  }

  async function refresh() {
    const active = scope;
    if (!active?.active) return;
    const signal = active.signal;
    const [health, hardware, camera] = await Promise.allSettled([
      api.get("/api/health", { signal }), api.get("/api/hardware/status", { signal }), api.get("/api/camera/status", { signal }),
    ]);
    if (scope !== active || !active.active) return;
    const pcOnline = health.status === "fulfilled";
    const patch = { pcOnline };
    if (hardware.status === "fulfilled") Object.assign(patch, { hardware: hardware.value, updatedAt: Date.now() });
    else if (!pcOnline) patch.hardware = null;
    patch.camera = camera.status === "fulfilled" ? camera.value : null;
    store.set(patch);
  }

  function setPage(page) {
    const [title, subtitle] = PAGE_META[page] || PAGE_META.home;
    setText(dom.$("#pageTitle"), title);
    setText(dom.$("#pageSubtitle"), subtitle);
    dom.document.title = `${title} · 智能家居控制中心`;
  }

  store.subscribe(render);
  render(store.get());
  return {
    setPage,
    refresh: () => scope?.run(refresh),
    start() {
      if (scope?.active) return;
      scope = createScope({ timers });
      scope.poll(refresh, interval);
    },
    stop() { scope?.stop(); scope = null; },
  };
}
