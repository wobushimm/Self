import { createScope } from "../../core/lifecycle.js";
import { setBusy, setText, setTone } from "../../core/dom.js";
import { formatDateTime } from "../../core/format.js";
import { cameraMessage } from "../security/page.js";
import { createKeypad } from "./keypad.js";

const MAX_PHOTO = 10 * 1024 * 1024;
const PHOTO_TYPES = ["image/jpeg", "image/png"];

export function photoProblem(file) {
  if (!file) return "请先抓拍或选择照片";
  if (file.type && !PHOTO_TYPES.includes(file.type)) return "仅支持 JPEG / PNG 图片";
  if (file.size > MAX_PHOTO) return "图片超过 10 MiB";
  if (file.size === 0) return "图片为空";
  return null;
}

export function initials(name) {
  const text = String(name || "").trim();
  return text ? Array.from(text)[0].toUpperCase() : "?";
}

export function createPeoplePage({
  dom, api, ui, store, Player, timers = globalThis, urls = globalThis.URL, FileCtor = globalThis.File, now = () => Date.now(),
}) {
  const $ = dom.$;
  const el = {
    cameraStatus: $("#enrollCameraStatus"), sourceCamera: $("#enrollSourceCamera"), sourceFile: $("#enrollSourceFile"),
    cameraPane: $("#enrollCameraPane"), image: $("#enrollImage"), placeholder: $("#enrollPlaceholder"),
    placeholderText: $("#enrollPlaceholderText"), capture: $("#enrollCaptureBtn"), filePane: $("#enrollFilePane"),
    fileInput: $("#enrollFileInput"), photo: $("#enrollPhoto"), photoImage: $("#enrollPhotoImage"), photoMeta: $("#enrollPhotoMeta"),
    photoClear: $("#enrollPhotoClear"), form: $("#enrollForm"), name: $("#personNameInput"), role: $("#personRoleInput"),
    register: $("#registerBtn"), result: $("#enrollResult"), count: $("#peopleCount"), refresh: $("#peopleRefreshBtn"), list: $("#peopleList"),
  };
  const bindings = createScope();
  const keypad = createKeypad({ dom, api, ui, store });
  const deleting = new Set();
  let scope = null, source = "camera", sourceToken = 0, pending = null, photoUrl = null;
  let connected = false, cameraStatus = null, capturing = false, registering = false, listToken = 0, people = null, listError = null;

  const player = new Player(el.image, () => {
    if (!scope?.active || source !== "camera") return;
    connected = true;
    el.image.hidden = false; el.placeholder.hidden = true;
    renderCamera();
  }, error => {
    if (!scope?.active) return;
    connected = false;
    showPlaceholder(error.message);
  });

  function showPlaceholder(message) {
    player.stop(); connected = false;
    el.image.hidden = true; el.placeholder.hidden = false;
    setText(el.placeholderText, message);
    renderCamera();
  }

  function result(text, tone = "muted") {
    setTone(el.result, "status-line", tone);
    setText(el.result, text);
  }

  function renderCamera() {
    const [label, tone] = source !== "camera" ? ["未使用摄像头", "muted"]
      : connected ? ["画面已连接", "success"] : cameraStatus?.connected === false ? ["摄像头离线", "danger"] : ["连接中", "info"];
    setTone(el.cameraStatus, "badge", tone); setText(el.cameraStatus, label);
    el.capture.disabled = !connected || capturing || registering;
    el.capture.title = connected ? "抓拍当前画面作为待注册照片" : "摄像头画面未连接";
    setBusy(el.capture, capturing);
  }

  function revokePhoto() {
    if (photoUrl) urls.revokeObjectURL(photoUrl);
    photoUrl = null;
    el.photoImage.removeAttribute("src");
  }

  function renderPhoto() {
    revokePhoto();
    el.photo.hidden = !pending;
    if (pending && scope?.active) {
      photoUrl = urls.createObjectURL(pending.file);
      el.photoImage.src = photoUrl;
      const origin = pending.origin === "camera" ? "摄像头抓拍" : "本地文件";
      setText(el.photoMeta, `${origin} · ${formatDateTime(pending.at)} · ${Math.max(1, Math.round(pending.file.size / 1024))} KB`);
    }
    renderForm();
  }

  function renderForm() {
    el.register.disabled = registering || !pending;
    el.register.title = pending ? "" : "请先抓拍或选择照片";
    setBusy(el.register, registering);
    el.photoClear.disabled = registering;
  }

  function setPending(file, origin) {
    sourceToken += 1;
    pending = file ? { file, origin, at: now() } : null;
    renderPhoto();
  }

  let cameraScope = null;
  async function refreshCamera() {
    const active = scope, local = cameraScope;
    if (!active?.active || !local?.active || source !== "camera") return;
    try {
      cameraStatus = await api.get("/api/camera/status", { signal: active.signal });
    } catch (error) {
      if (error.name === "AbortError") return;
      cameraStatus = { connected: false, message: error.message };
    }
    if (scope !== active || !active.active || cameraScope !== local || !local.active) return;
    if (!cameraStatus.connected) showPlaceholder(cameraMessage(cameraStatus));
    else if (!player.controller) {
      setText(el.placeholderText, "正在连接摄像头…");
      player.start("/api/camera/stream");
    }
    renderCamera();
  }

  function stopCamera() {
    cameraScope?.stop(); cameraScope = null;
    player.stop(); connected = false;
    el.image.hidden = true; el.placeholder.hidden = false;
    setText(el.placeholderText, "摄像头未启动");
  }

  function applySource() {
    for (const [button, value] of [[el.sourceCamera, "camera"], [el.sourceFile, "file"]]) {
      button.classList.toggle("active", source === value);
      button.setAttribute("aria-selected", String(source === value));
    }
    el.cameraPane.hidden = source !== "camera";
    el.filePane.hidden = source !== "file";
    stopCamera();
    if (source === "camera" && scope?.active) {
      cameraScope = createScope({ timers });
      cameraScope.poll(refreshCamera, 3000);
    }
    renderCamera();
  }

  function setSource(next) {
    if (registering || next === source) return;
    source = next;
    applySource();
  }

  async function capture() {
    if (!scope?.active || capturing || !connected) return;
    const active = scope, token = ++sourceToken;
    capturing = true; renderCamera();
    try {
      const blob = await api.blob(`/api/camera/frame?t=${now()}`, { signal: active.signal });
      if (scope !== active || !active.active || token !== sourceToken || source !== "camera") return;
      const file = new FileCtor([blob], `capture-${now()}.jpg`, { type: blob.type || "image/jpeg" });
      setPending(file, "camera");
      result("已抓拍，确认照片清晰后填写姓名注册。", "info");
    } finally {
      capturing = false;
      if (scope === active && active.active) renderCamera();
    }
  }

  function chooseFile() {
    const file = el.fileInput.files?.[0];
    if (!file) return;
    el.fileInput.value = "";
    const problem = photoProblem(file);
    if (problem) { result(problem, "danger"); ui.toast.warn(problem); return; }
    setPending(file, "file");
    result("已选择照片，填写姓名后注册。", "info");
  }

  async function register(event) {
    event?.preventDefault();
    if (!scope?.active || registering) return;
    const name = el.name.value.trim();
    const role = el.role.value.trim() || "Resident";
    const problem = photoProblem(pending?.file) || (!name ? "请填写姓名" : null);
    if (problem) { result(problem, "danger"); return; }
    const active = scope, photo = pending;
    const form = new FormData();
    form.append("person_name", name);
    form.append("role", role);
    form.append("file", photo.file, photo.file.name || "face.jpg");
    registering = true; renderForm(); renderCamera();
    result("正在提取人脸特征并注册…", "info");
    try {
      const payload = await api.postForm("/api/access/faces/register", form);
      if (pending === photo) setPending(null);
      el.name.value = ""; el.role.value = "";
      const person = payload?.person?.person_name || name;
      if (scope === active && active.active) {
        result(`已注册：${person}`, "success");
        await loadPeople();
      }
      ui.toast.success(`已注册 ${person}`);
    } catch (error) {
      if (scope === active && active.active) result(`注册失败：${error.message}`, error.uncertain ? "warning" : "danger");
      throw error;
    } finally {
      registering = false;
      if (scope === active && active.active) { renderForm(); renderCamera(); }
    }
  }

  function renderPeople() {
    if (listError && !people) {
      setTone(el.count, "badge", "danger"); setText(el.count, "读取失败");
      el.list.replaceChildren(dom.h("li", { class: "empty tone-text-danger" }, `无法读取人员名单：${listError.message}`));
      return;
    }
    if (!people) {
      setTone(el.count, "badge", "muted"); setText(el.count, "加载中");
      el.list.replaceChildren(dom.h("li", { class: "empty" }, "正在读取人员名单…"));
      return;
    }
    setTone(el.count, "badge", people.length ? "primary" : "muted"); setText(el.count, `${people.length} 人`);
    if (!people.length) {
      el.list.replaceChildren(dom.h("li", { class: "empty" }, "还没有注册人员。抓拍或上传正脸照片后即可注册。"));
      return;
    }
    el.list.replaceChildren(...people.map(person => dom.h("li", { class: "person" },
      dom.h("span", { class: "avatar", "aria-hidden": "true", text: initials(person.person_name) }),
      dom.h("div", { class: "person-main" },
        dom.h("strong", { text: person.person_name, title: person.person_name }),
        dom.h("span", { text: `${person.role || "Resident"} · 注册于 ${formatDateTime(person.created_at)}` })),
      dom.h("button", {
        class: "icon-button", type: "button", title: `删除 ${person.person_name}`, "aria-label": `删除 ${person.person_name}`,
        disabled: deleting.has(person.id), "aria-busy": deleting.has(person.id) ? "true" : undefined,
        onclick: () => ui.run(() => remove(person)),
      }, dom.icon("trash")),
    )));
  }

  async function loadPeople() {
    const active = scope;
    if (!active?.active) return;
    const token = ++listToken;
    try {
      const payload = await api.get("/api/access/faces", { signal: active.signal });
      if (scope !== active || !active.active || token !== listToken) return;
      people = Array.isArray(payload?.faces) ? payload.faces : [];
      listError = null;
    } catch (error) {
      if (scope !== active || !active.active || token !== listToken || error.name === "AbortError") return;
      listError = error;
      if (people) ui.toast.error(error);
    }
    renderPeople();
  }

  async function remove(person) {
    if (!scope?.active || deleting.has(person.id)) return;
    const ok = await ui.confirm({
      title: `删除 ${person.person_name}？`,
      message: "将同时删除此人的人脸特征数据和注册照片，删除后无法通过人脸识别开门，且不可恢复。",
      confirmText: "删除",
    });
    if (!ok || !scope?.active) return;
    deleting.add(person.id); renderPeople();
    try {
      await api.del(`/api/access/faces/${encodeURIComponent(person.id)}`);
      ui.toast.success(`已删除 ${person.person_name}`);
    } finally {
      deleting.delete(person.id);
      if (scope?.active) await loadPeople();
    }
  }

  bindings.listen(el.sourceCamera, "click", () => setSource("camera"));
  bindings.listen(el.sourceFile, "click", () => setSource("file"));
  bindings.listen(el.capture, "click", () => ui.run(capture));
  bindings.listen(el.fileInput, "change", chooseFile);
  bindings.listen(el.photoClear, "click", () => { if (!registering) { setPending(null); result("已移除待注册照片。"); } });
  bindings.listen(el.form, "submit", event => ui.run(() => register(event)));
  bindings.listen(el.refresh, "click", () => ui.run(loadPeople));

  function leave() {
    scope?.stop(); scope = null; listToken += 1;
    stopCamera(); revokePhoto();
    keypad.leave();
  }
  return {
    refresh: () => scope?.run(loadPeople),
    enter() {
      leave();
      scope = createScope({ timers });
      keypad.enter();
      applySource(); renderPhoto(); renderPeople();
      scope.run(loadPeople);
    },
    leave,
    dispose() { leave(); keypad.dispose(); bindings.stop(); },
    setSource, capture, register, remove, chooseFile, keypad,
    get pending() { return pending; },
    get photoUrl() { return photoUrl; },
    get player() { return player; },
  };
}
