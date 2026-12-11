import { createScope } from "../../core/lifecycle.js";
import { setBusy, setText, setTone } from "../../core/dom.js";
import { formatDateTime, formatFaceMessage, formatTime, OBJECT_LABELS, percent } from "../../core/format.js";
import { drawOverlay, layoutDetections } from "../../media/overlay.js";

const MAX_UPLOAD = 10 * 1024 * 1024;

export function cameraMessage(status) {
  const message = status?.message || "";
  if (/Waiting for Arduino B/i.test(message)) return "等待 B 板新帧（超过 15 秒无完整帧即视为失效）";
  if (/camera service is unavailable/i.test(message)) return "图像服务不可用：请检查 B 板 / 图像服务是否已连接";
  if (/not configured|unavailable|offline/i.test(message)) return `摄像头不可用：${message}`;
  return message || "当前没有可用的摄像头画面";
}

export function detectionStatus(payload) {
  if (!payload) return ["等待画面", "muted"];
  if (payload.ready) return [`已更新 ${formatTime(payload.captured_at || payload.updated_at)}`, "success"];
  const error = String(payload.error || "");
  if (/expired/i.test(error)) return ["检测结果过期", "warning"];
  if (/model|weights|ultralytics|not found|dependency/i.test(error)) return ["检测模型不可用", "danger"];
  if (error) return ["检测异常", "warning"];
  return ["等待首个检测结果", "muted"];
}

export function doorOutcome(result) {
  if (result.authorized && result.access_locked) return ["PC 门禁已上锁，未发送开门指令", "warning"];
  if (result.lock_changed) return ["已提交舵机开门指令（未验证门位）", "success"];
  if (result.auto_locked) return ["已提交舵机关门指令", "info"];
  if (result.authorized) return [formatFaceMessage(result.message), "info"];
  return ["未发送开门指令", "muted"];
}

export function createSecurityPage({ dom, api, ui, store, Player, timers = globalThis, now = () => Date.now() }) {
  const $ = dom.$;
  const el = {
    status: $("#liveStatus"), stage: $("#liveStage"), image: $("#liveImage"), overlay: $("#liveOverlay"),
    placeholder: $("#livePlaceholder"), placeholderText: $("#livePlaceholderText"), updated: $("#liveUpdated"),
    recognize: $("#faceRecognizeBtn"), snapshot: $("#snapshotBtn"), detectionStatus: $("#detectionStatus"),
    detectionList: $("#detectionList"), result: $("#recognitionResult"), resultSource: $("#recognitionSource"),
    snapshotCard: $("#snapshotCard"), snapshotImage: $("#snapshotImage"), snapshotMeta: $("#snapshotMeta"),
    snapshotOpen: $("#snapshotOpen"), snapshotDownload: $("#snapshotDownload"), uploadForm: $("#uploadForm"),
    uploadInput: $("#uploadInput"), uploadName: $("#uploadFileName"), uploadObject: $("#uploadModeObject"),
    uploadFace: $("#uploadModeFace"), uploadWarning: $("#uploadWarning"), uploadBtn: $("#uploadBtn"),
  };
  const bindings = createScope();
  let scope = null, connected = false, cameraStatus = null, video = { width: 0, height: 0 };
  let detections = null, detectionAt = 0, maxAgeMs = 15000, frameToken = 0, resultVersion = 0;
  let statusInFlight = null, detectInFlight = null, recognizing = false, saving = false, uploading = false, uploadMode = "object";
  let snapshotUrl = null;

  const player = new Player(el.image, (width, height) => {
    if (!scope?.active) return;
    video = { width, height }; connected = true;
    el.image.hidden = false; el.placeholder.hidden = true;
    redraw(); renderControls();
  }, error => {
    if (!scope?.active) return;
    connected = false;
    showPlaceholder(error.message);
    renderControls();
  });

  function clearOverlay() {
    detections = null;
    el.overlay.replaceChildren();
  }

  function showPlaceholder(message) {
    frameToken += 1;
    player.stop();
    clearOverlay();
    el.image.hidden = true; el.placeholder.hidden = false;
    setText(el.placeholderText, message);
    renderDetections();
  }

  function redraw() {
    drawOverlay(dom, el.overlay, detections ? layoutDetections(detections, video) : null);
  }

  function renderDetections() {
    const [text, tone] = connected ? detectionStatus(detections || null) : ["等待画面", "muted"];
    setTone(el.detectionStatus, "badge", tone); setText(el.detectionStatus, text);
    if (!connected || !detections?.ready) {
      el.detectionList.replaceChildren(dom.h("li", { class: "empty-row" }, connected ? "暂无可用检测结果" : "画面连接后显示检测结果"));
      return;
    }
    const items = detections.detections || [];
    el.detectionList.replaceChildren(...(items.length ? items.map(item => dom.h("li", null,
      dom.h("strong", { text: OBJECT_LABELS[item.label] || String(item.label) }),
      dom.h("code", { text: String(item.label) }),
      dom.h("span", { class: "confidence", text: percent(item.confidence) }),
    )) : [dom.h("li", { class: "empty-row" }, "画面中未检测到目标")]));
    if (layoutDetections(detections, video) === null && items.length) {
      el.detectionList.append(dom.h("li", { class: "empty-row" }, "检测图与视频尺寸不一致，暂不叠加检测框"));
    }
  }

  function renderControls() {
    const [label, tone] = connected ? ["画面已连接", "success"] : cameraStatus?.connected ? ["正在连接画面", "info"] : cameraStatus ? ["摄像头离线", "danger"] : ["检查中", "muted"];
    setTone(el.status, "state-pill", tone); setText(el.status, label);
    const last = cameraStatus?.last_frame_at;
    el.updated.replaceChildren(dom.icon("clock"), last ? `最近帧：${formatTime(last)}（PC 接收）` : "最近帧：无");
    el.recognize.disabled = !connected || recognizing;
    el.recognize.title = connected ? "抓拍一张当前画面进行人脸识别；通过时可能提交开门指令" : "摄像头画面未连接";
    setBusy(el.recognize, recognizing);
    el.snapshot.disabled = !connected || saving;
    setBusy(el.snapshot, saving);
    el.uploadBtn.disabled = uploading;
    setBusy(el.uploadBtn, uploading);
  }

  async function refreshStatus() {
    const active = scope;
    if (!active?.active || statusInFlight === active) return;
    statusInFlight = active;
    try {
      const status = await api.get("/api/camera/status", { signal: active.signal });
      if (scope !== active || !active.active) return;
      cameraStatus = status; store.set({ camera: status });
      if (!status.connected) { connected = false; showPlaceholder(cameraMessage(status)); }
    } catch (error) {
      if (scope !== active || !active.active || error.name === "AbortError") return;
      cameraStatus = { connected: false, message: error.message }; connected = false;
      store.set({ camera: null });
      showPlaceholder(`无法读取摄像头状态：${error.message}`);
    } finally {
      if (statusInFlight === active) statusInFlight = null;
      if (scope === active && active.active) renderControls();
    }
  }

  function ensureStream() {
    if (!scope?.active || cameraStatus?.connected === false) return;
    if (!player.controller) {
      setText(el.placeholderText, "正在连接实时画面…");
      player.start("/api/camera/stream");
    }
    if (detections && now() - detectionAt > maxAgeMs) {
      clearOverlay();
      detections = { ready: false, error: "Detection result expired" };
      renderDetections();
    }
  }

  async function refreshDetections() {
    const active = scope;
    if (!active?.active || !player.controller || detectInFlight === active) return;
    detectInFlight = active;
    const token = frameToken;
    try {
      const payload = await api.get("/api/camera/detections", { signal: active.signal });
      if (scope !== active || !active.active || token !== frameToken) return;
      maxAgeMs = (Number(payload.max_age_seconds) || 15) * 1000;
      detectionAt = now();
      detections = payload;
      if (payload.ready) redraw(); else el.overlay.replaceChildren();
      renderDetections();
    } finally {
      if (detectInFlight === active) detectInFlight = null;
    }
  }

  function thumb(url, title) {
    return dom.h("button", { class: "thumb-button", type: "button", title: "查看大图", onclick: () => ui.preview(url, title) },
      dom.h("img", { src: url, alt: title }));
  }

  function renderResult(payload, source) {
    const face = payload.mode === "face";
    const time = face ? payload.face_access?.captured_at : null;
    setTone(el.resultSource, "badge", source === "live" ? "primary" : "info");
    setText(el.resultSource, source === "live" ? "现场抓拍" : "本地上传");
    if (face) {
      const result = payload.face_access.result;
      const [door, doorTone] = doorOutcome(result);
      const name = result.authorized ? result.person_name : "未识别 / 陌生人";
      el.result.replaceChildren(dom.h("div", { class: "result-summary" },
        thumb(payload.file_url, "本次识别照片"),
        dom.h("div", null,
          dom.h("div", { class: "result-title" }, name,
            dom.h("span", { class: `badge tone-${result.authorized ? "success" : "danger"}`, text: result.authorized ? "算法通过" : "拒绝" })),
          dom.h("div", { class: "result-lines" },
            dom.h("span", { text: result.similarity == null ? "未得到可比对的人脸特征" : `相似度 ${percent(result.similarity)} · 阈值 ${percent(result.threshold)}（非身份概率）` }),
            dom.h("span", { class: `tone-text-${doorTone}`, text: `门控：${door}` }),
            dom.h("span", { text: `${formatFaceMessage(result.message)}` }),
            dom.h("span", { text: `照片时间：${time ? formatDateTime(time) : "—"}（PC 保存时间）` }),
          ),
        ),
      ));
      return;
    }
    const detection = payload.object_detection || { detections: [] };
    const items = detection.detections || [];
    el.result.replaceChildren(dom.h("div", { class: "result-summary" },
      thumb(detection.annotated_image_url || payload.file_url, "本次检测图片"),
      dom.h("div", null,
        dom.h("div", { class: "result-title", text: items.length ? `检测到 ${items.length} 个目标` : "未检测到目标" }),
        dom.h("div", { class: "result-lines" }, ...items.map(item =>
          dom.h("span", { text: `${OBJECT_LABELS[item.label] || item.label}（${item.label}）${percent(item.confidence)}` }))),
      ),
    ));
  }

  function renderPending(message) {
    el.result.replaceChildren(dom.h("p", { class: "empty", text: message }));
  }

  async function recognize() {
    if (!scope?.active || recognizing || !connected) return;
    const active = scope, token = ++resultVersion;
    recognizing = true; renderControls();
    renderPending("正在识别本次抓拍，视频继续播放…");
    try {
      const payload = await api.post("/api/camera/analyze", { mode: "face" });
      if (scope === active && active.active && token === resultVersion) renderResult(payload, "live");
    } catch (error) {
      if (scope === active && active.active && token === resultVersion) renderPending(`识别失败：${error.message}`);
      throw error;
    } finally {
      recognizing = false;
      if (scope === active && active.active) renderControls();
    }
  }

  async function saveSnapshot() {
    if (!scope?.active || saving || !connected) return;
    const active = scope;
    saving = true; renderControls();
    try {
      const photo = await api.post("/api/camera/snapshot", {});
      if (scope !== active || !active.active) return;
      snapshotUrl = photo.file_url;
      el.snapshotImage.src = photo.file_url;
      el.snapshotDownload.href = photo.file_url;
      el.snapshotDownload.setAttribute("download", photo.filename || "snapshot.jpg");
      setText(el.snapshotMeta, `${formatDateTime(photo.saved_at)} · PC uploads/${photo.filename}`);
      el.snapshotCard.hidden = false;
      ui.toast.success("照片已保存到 PC");
    } finally {
      saving = false;
      if (scope === active && active.active) renderControls();
    }
  }

  function setUploadMode(mode) {
    uploadMode = mode;
    resultVersion += 1;
    for (const [button, value] of [[el.uploadObject, "object"], [el.uploadFace, "face"]]) {
      button.classList.toggle("active", mode === value);
      button.setAttribute("aria-pressed", String(mode === value));
    }
    el.uploadWarning.hidden = mode !== "face";
    setText(el.uploadBtn, mode === "face" ? "上传并人脸识别（可能开门）" : "上传并检测物体");
  }

  async function upload(event) {
    event.preventDefault();
    if (!scope?.active || uploading) return;
    const file = el.uploadInput.files?.[0];
    if (!file) { ui.toast.warn("请先选择图片"); return; }
    if (file.type && !["image/jpeg", "image/png"].includes(file.type)) { ui.toast.warn("仅支持 JPEG / PNG 图片"); return; }
    if (file.size > MAX_UPLOAD) { ui.toast.warn("图片超过 10 MiB"); return; }
    const active = scope, token = ++resultVersion, mode = uploadMode;
    const form = new FormData();
    form.append("mode", mode);
    form.append("file", file);
    uploading = true; renderControls();
    renderPending("正在识别上传的图片…");
    try {
      const payload = await api.postForm("/api/camera/upload-analyze", form);
      if (scope !== active || !active.active || token !== resultVersion) return;
      el.uploadInput.value = ""; setText(el.uploadName, "选择 JPEG / PNG 图片（≤10 MiB）");
      renderResult(payload, "upload");
    } catch (error) {
      if (scope === active && active.active && token === resultVersion) renderPending(`识别失败：${error.message}`);
      throw error;
    } finally {
      uploading = false;
      if (scope === active && active.active) renderControls();
    }
  }

  bindings.listen(el.recognize, "click", () => ui.run(recognize));
  bindings.listen(el.snapshot, "click", () => ui.run(saveSnapshot));
  bindings.listen(el.snapshotOpen, "click", () => ui.preview(snapshotUrl, "已保存照片"));
  bindings.listen(el.uploadObject, "click", () => setUploadMode("object"));
  bindings.listen(el.uploadFace, "click", () => setUploadMode("face"));
  bindings.listen(el.uploadInput, "change", () => setText(el.uploadName, el.uploadInput.files?.[0]?.name || "选择 JPEG / PNG 图片（≤10 MiB）"));
  bindings.listen(el.uploadForm, "submit", event => ui.run(() => upload(event)));
  setUploadMode("object");

  function leave() {
    scope?.stop(); scope = null; frameToken += 1;
    player.stop(); clearOverlay(); connected = false;
    el.image.hidden = true; el.placeholder.hidden = false;
    setText(el.placeholderText, "画面已暂停");
  }
  return {
    refresh: () => scope?.run(refreshStatus),
    enter() {
      leave();
      scope = createScope({ timers, onError: () => {} });
      renderControls(); renderDetections();
      scope.poll(refreshStatus, 5000);
      scope.poll(ensureStream, 1000);
      scope.poll(refreshDetections, 500);
    },
    leave,
    dispose() { leave(); bindings.stop(); },
    recognize, saveSnapshot, setUploadMode,
    get player() { return player; },
  };
}
