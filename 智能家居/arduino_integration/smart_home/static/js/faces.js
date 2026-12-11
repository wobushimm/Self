import { createScope } from "./lifecycle.js";
import { escapeHtml } from "./format.js";

export function createFacesController({ document, window, api, ui, Player, timers = globalThis, urls = URL, FileCtor = File }) {
  const bindings = createScope();
  const faceRegisterInput = document.querySelector("#faceRegisterInput"), faceRegisterBtn = document.querySelector("#faceRegisterBtn");
  const faceCameraStatus = document.querySelector("#faceCameraStatus"), faceCameraPlaceholder = document.querySelector("#faceCameraPlaceholder");
  const faceCameraPreviewImage = document.querySelector("#faceCameraPreviewImage"), faceCameraCaptureBtn = document.querySelector("#faceCameraCaptureBtn");
  let scope = null, cameraConnected = false, statusInFlight = null, peopleRequestToken = 0;
  let faceCaptureInFlight = false, faceRegistrationInFlight = false, faceCapturedFile = null, faceCapturedUrl = null, faceSourceToken = 0;
  const enrollmentPlayer = new Player(faceCameraPreviewImage, () => {
    if (!scope?.active) return;
    faceCameraPreviewImage.hidden = false; faceCameraPlaceholder.hidden = true;
    cameraConnected = true; updateFaceCameraAvailability();
  }, error => {
    if (!scope?.active) return;
    cameraConnected = false; showFaceCameraPlaceholder(error.message); updateFaceCameraAvailability();
  });

  function updateFaceCameraAvailability() {
    faceCameraStatus.textContent = cameraConnected ? "已连接" : "未连接";
    faceCameraStatus.className = cameraConnected ? "status-badge connected" : "status-badge disconnected";
    faceRegisterBtn.disabled = faceCaptureInFlight || faceRegistrationInFlight;
    faceRegisterInput.disabled = faceCaptureInFlight || faceRegistrationInFlight;
    faceCameraCaptureBtn.disabled = !cameraConnected || faceCaptureInFlight || faceRegistrationInFlight;
  }

  function showFaceCameraPlaceholder(message) {
    faceCameraPreviewImage.hidden = true; faceCameraPlaceholder.hidden = false;
    faceCameraPlaceholder.querySelector("span").textContent = message;
  }

  function releaseFaceCapturedFile({ keepFile = false } = {}) {
    if (!keepFile) faceCapturedFile = null;
    const captured = document.querySelector("#faceCapturedPreview");
    captured.hidden = true; captured.removeAttribute("src");
    if (faceCapturedUrl) { urls.revokeObjectURL(faceCapturedUrl); faceCapturedUrl = null; }
    faceCameraCaptureBtn.innerHTML = '<i class="ph ph-camera"></i> 摄像头拍照';
  }

  function showCapturedPreview() {
    faceCapturedUrl = urls.createObjectURL(faceCapturedFile);
    const captured = document.querySelector("#faceCapturedPreview");
    captured.src = faceCapturedUrl; captured.hidden = false;
    faceCameraCaptureBtn.innerHTML = '<i class="ph ph-camera-rotate"></i> 重新拍照';
  }

  async function refreshFaces() {
    const active = scope, token = ++peopleRequestToken;
    if (!active?.active) return;
    const data = await api("/api/access/faces", { signal: active.signal });
    if (scope !== active || !active.active || token !== peopleRequestToken) return;
    const target = document.querySelector("#registeredFacesList");
    target.innerHTML = data.faces.map(person => `
      <div class="face-person">
        <div class="face-person-main">
          <strong data-initial="${escapeHtml(person.person_name.charAt(0).toUpperCase())}">${escapeHtml(person.person_name)}</strong>
          <span>${escapeHtml(person.role || "Resident")}</span>
        </div>
        <button class="small-btn danger face-delete-btn" type="button" data-face-delete="${person.id}" data-face-name="${escapeHtml(person.person_name)}" title="删除住户">
          <i class="ph ph-trash"></i> 删除
        </button>
      </div>`).join("") || '<span class="result-message">暂无注册人脸</span>';
  }

  async function refreshCameraStatus() {
    const active = scope;
    if (!active?.active || statusInFlight === active) return;
    statusInFlight = active;
    try {
      const status = await api("/api/camera/status", { signal: active.signal });
      if (scope !== active || !active.active) return;
      cameraConnected = Boolean(status.connected);
      if (!cameraConnected) { enrollmentPlayer.stop(); showFaceCameraPlaceholder(status.message || "当前未连接摄像头"); }
    } catch (error) {
      if (scope !== active || !active.active) return;
      cameraConnected = false; enrollmentPlayer.stop(); showFaceCameraPlaceholder("Arduino 摄像头未连接");
    } finally {
      if (statusInFlight === active) statusInFlight = null;
      if (scope === active && active.active) updateFaceCameraAvailability();
    }
  }

  function refreshFaceCameraFrame() {
    if (scope?.active) enrollmentPlayer.start("/api/camera/stream");
  }

  async function captureFaceFromCamera() {
    if (!scope?.active || faceCaptureInFlight || faceRegistrationInFlight) return;
    if (!cameraConnected) { ui.showToast("摄像头未连接"); return; }
    const active = scope, sourceToken = ++faceSourceToken;
    faceCaptureInFlight = true; updateFaceCameraAvailability();
    try {
      const blob = await api.frame({ signal: active.signal });
      if (scope !== active || !active.active || sourceToken !== faceSourceToken) return;
      releaseFaceCapturedFile();
      faceRegisterInput.value = "";
      faceCapturedFile = new FileCtor([blob], `orangepi-face-${Date.now()}.jpg`, { type: blob.type || "image/jpeg" });
      showCapturedPreview();
      document.querySelector("#faceResult").textContent = "已拍照，确认后注册";
    } finally { faceCaptureInFlight = false; updateFaceCameraAvailability(); }
  }

  async function registerFace(event) {
    event.preventDefault();
    if (!scope?.active || faceCaptureInFlight || faceRegistrationInFlight) return;
    const personName = document.querySelector("#faceNameInput").value.trim();
    if (!personName) { ui.showToast("请输入姓名"); return; }
    const selectedFile = faceCapturedFile || faceRegisterInput.files[0];
    if (!selectedFile) { ui.showToast("请选择注册照片"); return; }
    const active = scope, sourceToken = faceSourceToken;
    const form = new FormData();
    form.append("person_name", personName);
    form.append("role", document.querySelector("#faceRoleInput").value.trim() || "Resident");
    form.append("file", selectedFile);
    faceRegistrationInFlight = true; updateFaceCameraAvailability();
    try {
      const data = await api("/api/access/faces/register", { method: "POST", body: form });
      if (scope !== active || !active.active || sourceToken !== faceSourceToken) return;
      document.querySelector("#faceResult").textContent = `${data.person.person_name}: 人脸已注册`;
      faceRegisterInput.value = ""; releaseFaceCapturedFile();
      await refreshFaces();
      ui.showToast("人脸已注册");
    } finally { faceRegistrationInFlight = false; updateFaceCameraAvailability(); }
  }

  async function deleteFacePerson(personId, personName) {
    if (!scope?.active || !window.confirm(`确定删除住户 ${personName || `#${personId}`}？这会删除人脸识别数据和注册照片。`)) return;
    const active = scope;
    await api(`/api/access/faces/${personId}`, { method: "DELETE" });
    if (scope !== active || !active.active) return;
    await refreshFaces(); ui.showToast("住户已删除");
  }

  bindings.listen(document.querySelector("#faceRegisterForm"), "submit", event => ui.run(() => registerFace(event)));
  bindings.listen(faceCameraCaptureBtn, "click", () => ui.run(captureFaceFromCamera));
  bindings.listen(faceRegisterInput, "change", () => {
    if (!faceRegisterInput.files.length) return;
    faceSourceToken += 1; releaseFaceCapturedFile();
    document.querySelector("#faceResult").textContent = "已选择本地照片";
  });
  bindings.listen(document.querySelector("#registeredFacesList"), "click", event => {
    const button = event.target.closest("[data-face-delete]");
    if (button) ui.run(() => deleteFacePerson(button.dataset.faceDelete, button.dataset.faceName));
  });
  function leave() {
    scope?.stop(); scope = null; peopleRequestToken += 1; faceSourceToken += 1;
    enrollmentPlayer.stop(); releaseFaceCapturedFile({ keepFile: true }); cameraConnected = false; updateFaceCameraAvailability();
  }
  return { refresh: refreshFaces, captureFaceFromCamera, registerFace, deleteFacePerson,
    enter() {
      leave(); scope = createScope({ timers, onError: error => ui.showToast(error.message) });
      if (faceCapturedFile) showCapturedPreview();
      scope.run(refreshFaces); scope.poll(refreshCameraStatus, 5000); scope.poll(refreshFaceCameraFrame, 1000);
    }, leave, dispose() { leave(); releaseFaceCapturedFile(); bindings.stop(); },
  };
}
