import { createScope } from "./lifecycle.js";
import { escapeHtml, formatTimestamp, translateFaceMessage } from "./format.js";

export function createCameraController({ document, api, ui, Player, onDeviceChange = async () => {}, timers = globalThis }) {
  const bindings = createScope();
  const cameraFrame = document.querySelector("#cameraFrame"), cameraStatus = document.querySelector("#cameraStatus"), cameraResult = document.querySelector("#cameraResult");
  const cameraModeObject = document.querySelector("#cameraModeObject"), cameraModeFace = document.querySelector("#cameraModeFace");
  const cameraUploadInput = document.querySelector("#cameraUploadInput"), cameraAnalyzeBtn = document.querySelector("#cameraAnalyzeBtn"), cameraSnapshotBtn = document.querySelector("#cameraSnapshotBtn");
  const showToast = ui.showToast, openImageModal = ui.openImageModal;
  let scope = null, snapshotInFlight = false, cameraMode = "object", cameraFrameToken = 0, analysisVersion = 0, cameraConnected = false;
  let cameraStatusInFlight = null, detectionRequestInFlight = null, faceRecognitionInFlight = false, uploadInFlight = false;
  let latestDetections = null, lastDetectionPollAt = 0, detectionMaxAgeMs = 5000, videoWidth = 0, videoHeight = 0;
  const streamImage = document.createElement("img");
  streamImage.alt = "摄像头实时视频";
  const detectionOverlay = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  detectionOverlay.classList.add("detection-overlay");
  detectionOverlay.setAttribute("aria-label", "最新 YOLO 检测框");
  const livePlayer = new Player(streamImage, (width, height) => {
    if (!scope?.active) return;
    videoWidth = width; videoHeight = height; cameraConnected = true;
    cameraStatus.textContent = "视频已连接"; cameraStatus.className = "status-badge connected";
    updateCameraAvailability(); drawDetectionOverlay();
  }, error => {
    if (!scope?.active) return;
    cameraConnected = false; showCameraPlaceholder(error.message);
    cameraStatus.textContent = "视频断开，重连中"; cameraStatus.className = "status-badge disconnected";
    updateCameraAvailability();
  });
  function setCameraMode(mode) {
    cameraFrameToken += 1;
    analysisVersion += 1;
    clearDetectionOverlay();
    cameraMode = mode;
    cameraModeObject.classList.toggle("active", mode === "object");
    cameraModeObject.classList.toggle("secondary", mode !== "object");
    cameraModeFace.classList.toggle("active", mode === "face");
    cameraModeFace.classList.toggle("secondary", mode !== "face");
    cameraAnalyzeBtn.disabled = mode === "object" || faceRecognitionInFlight;
    cameraAnalyzeBtn.textContent = mode === "object" ? "物体检测自动进行中" : "识别当前画面";
    // Restore icon after textContent wipes it
    if (mode === "object") {
      cameraAnalyzeBtn.innerHTML = '<i class="ph ph-scan"></i> 物体检测自动进行中';
    } else {
      cameraAnalyzeBtn.innerHTML = '<i class="ph ph-scan"></i> 识别当前画面';
    }
    cameraResult.textContent = mode === "object" ? "检测结果显示在画面中" : "等待人脸识别";
  }

  function clearDetectionOverlay() {
    latestDetections = null;
    detectionOverlay.replaceChildren();
  }

  function showCameraPlaceholder(message) {
    cameraFrameToken += 1;
    livePlayer.stop();
    clearDetectionOverlay();
    const placeholder = document.createElement("div");
    placeholder.className = "camera-placeholder";
    placeholder.textContent = message;
    cameraFrame.replaceChildren(placeholder);
  }

  function drawDetectionOverlay() {
    detectionOverlay.replaceChildren();
    if (cameraMode !== "object" || !latestDetections) return;
    const { image_width: width, image_height: height, detections } = latestDetections;
    if (!width || !height || !videoWidth || Math.abs(width / height - videoWidth / videoHeight) > 0.02) return;
    detectionOverlay.setAttribute("viewBox", `0 0 ${width} ${height}`);
    detectionOverlay.setAttribute("preserveAspectRatio", "xMidYMid meet");
    const ns = "http://www.w3.org/2000/svg";
    for (const item of detections) {
      if (!Array.isArray(item.bbox) || item.bbox.length !== 4 || !item.bbox.every(Number.isFinite)) continue;
      const [left, top, right, bottom] = item.bbox;
      const x = Math.max(0, left), y = Math.max(0, top);
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", x); rect.setAttribute("y", y);
      rect.setAttribute("width", Math.max(0, Math.min(width, right) - x));
      rect.setAttribute("height", Math.max(0, Math.min(height, bottom) - y));
      rect.setAttribute("vector-effect", "non-scaling-stroke");
      const text = document.createElementNS(ns, "text");
      text.setAttribute("x", x + 3); text.setAttribute("y", Math.max(20, y - 5));
      text.setAttribute("font-size", Math.max(16, width / 45));
      text.textContent = `${item.label} ${(item.confidence * 100).toFixed(0)}%`;
      detectionOverlay.append(rect, text);
    }
  }

  function renderObjectDetectionChips(detections) {
    return detections.length
      ? detections
          .map((item) => `<span class="result-chip">${escapeHtml(item.label)} ${(item.confidence * 100).toFixed(0)}%</span>`)
          .join("")
      : '<span class="result-message">未检测到目标</span>';
  }

  function renderAnalysisResult(payload) {
    const panel = document.querySelector("#analysisPreview");
    const image = document.querySelector("#analysisPreviewImage");
    const details = document.querySelector("#analysisPreviewDetails");
    const url = payload.mode === "object"
      ? payload.object_detection.annotated_image_url || payload.file_url : payload.file_url;
    image.src = url;
    image.onclick = () => openImageModal(url, "本次识别抓拍");
    image.classList.add("image-preview-trigger");
    panel.hidden = false;
    if (payload.mode === "object") {
      details.textContent = `上传照片识别：${payload.object_detection.detections.map((item) => `${item.label} ${(item.confidence * 100).toFixed(0)}%`).join("、") || "未检测到目标"}`;
      return;
    }
    const result = payload.face_access.result;
    const lockNote = result.lock_changed ? "，软件门锁状态已解锁" : "";
    const scoreNote = result.similarity == null ? "" : `，相似度 ${(result.similarity * 100).toFixed(0)}%`;
    details.textContent = `${payload.face_access.captured_at ? formatTimestamp(payload.face_access.captured_at) + " · " : ""}${result.person_name === "Unknown" ? "陌生人" : result.person_name}: ${translateFaceMessage(result.message)}${scoreNote}${lockNote}（对应本次抓拍）`;
    if (cameraMode === "face") cameraResult.textContent = details.textContent;
  }

  async function analyzeCameraFrame() {
    if (!scope?.active || cameraMode === "object" || faceRecognitionInFlight) return;
    const active = scope, token = ++analysisVersion;
    faceRecognitionInFlight = true;
    cameraAnalyzeBtn.disabled = true;
    cameraResult.textContent = "正在识别本次抓拍，视频继续播放…";
    try {
      const payload = await api("/api/camera/analyze", {
        method: "POST", body: JSON.stringify({ mode: "face" }),
      });
      if (scope === active && active.active && token === analysisVersion) renderAnalysisResult(payload);
      await onDeviceChange();
    } finally {
      faceRecognitionInFlight = false;
      cameraAnalyzeBtn.disabled = cameraMode === "object";
    }
  }

  async function saveCameraSnapshot() {
    if (!scope?.active || snapshotInFlight) return;
    const active = scope;
    snapshotInFlight = true;
    cameraSnapshotBtn.disabled = true;
    cameraSnapshotBtn.textContent = "正在保存…";
    document.querySelector("#snapshotResult").hidden = true;
    try {
      const photo = await api("/api/camera/snapshot", { method: "POST", body: "{}" });
      if (scope !== active || !active.active) return;
      document.querySelector("#snapshotPreview").src = photo.file_url;
      document.querySelector("#snapshotLink").href = photo.file_url;
      const download = document.querySelector("#snapshotDownload");
      download.href = photo.file_url;
      download.download = photo.filename;
      document.querySelector("#snapshotDetails").textContent =
        `${formatTimestamp(photo.saved_at)} · 后端 uploads/${photo.filename}`;
      document.querySelector("#snapshotResult").hidden = false;
      showToast("照片已保存");
    } finally {
      snapshotInFlight = false;
      cameraSnapshotBtn.textContent = "拍照保存";
      cameraSnapshotBtn.disabled = !cameraConnected;
    }
  }

  async function uploadCameraPhoto(event) {
    event.preventDefault();
    if (!scope?.active || uploadInFlight) return;
    if (!cameraUploadInput.files.length) {
      showToast("请选择图片");
      return;
    }
    const active = scope, token = ++analysisVersion;
    const form = new FormData();
    form.append("mode", cameraMode);
    form.append("file", cameraUploadInput.files[0]);
    cameraResult.textContent = "正在识别上传照片...";
    uploadInFlight = true;
    try {
      const payload = await api("/api/camera/upload-analyze", { method: "POST", body: form });
      if (scope === active && active.active && token === analysisVersion) {
        cameraUploadInput.value = "";
        renderAnalysisResult(payload);
      }
      await onDeviceChange();
    } finally { uploadInFlight = false; }
  }

  async function refreshCameraStatus() {
    const active = scope;
    if (!active?.active || cameraStatusInFlight === active) return;
    cameraStatusInFlight = active;
    try {
      const status = await api("/api/camera/status", { signal: active.signal });
      if (scope !== active || !active.active) return;
      cameraConnected = Boolean(status.connected);
      if (!cameraConnected) {
        showCameraPlaceholder(status.message || "当前未连接摄像头");
        cameraStatus.textContent = "未连接"; cameraStatus.className = "status-badge disconnected";
      }
      updateCameraAvailability();
    } catch (error) {
      if (scope !== active || !active.active) return;
      cameraConnected = false;
      showCameraPlaceholder("Arduino 摄像头未连接");
      cameraStatus.textContent = "服务未连接"; cameraStatus.className = "status-badge disconnected";
      updateCameraAvailability();
    } finally { if (cameraStatusInFlight === active) cameraStatusInFlight = null; }
  }

  async function refreshCameraDetections() {
    const active = scope;
    if (!active?.active || cameraMode !== "object" || !livePlayer.controller || detectionRequestInFlight === active) return;
    detectionRequestInFlight = active;
    const token = cameraFrameToken;
    try {
      const payload = await api("/api/camera/detections", { signal: active.signal });
      if (scope !== active || !active.active || token !== cameraFrameToken || cameraMode !== "object") return;
      lastDetectionPollAt = Date.now();
      detectionMaxAgeMs = (payload.max_age_seconds || 5) * 1000;
      if (payload.ready) {
        latestDetections = payload;
        drawDetectionOverlay();
        cameraResult.innerHTML = renderObjectDetectionChips(payload.detections);
      } else {
        clearDetectionOverlay();
        cameraResult.textContent = payload.error ? "检测异常或结果过期，视频继续播放" : "正在获取检测结果";
      }
    } finally { if (detectionRequestInFlight === active) detectionRequestInFlight = null; }
  }

  function refreshCameraFrame() {
    if (!scope?.active) return;
    if (streamImage.parentNode !== cameraFrame) cameraFrame.replaceChildren(streamImage, detectionOverlay);
    livePlayer.start("/api/camera/stream");
    if (latestDetections && Date.now() - lastDetectionPollAt > detectionMaxAgeMs) {
      clearDetectionOverlay();
      cameraResult.textContent = "检测结果过期，正在重试";
    }
  }


  function updateCameraAvailability() { cameraSnapshotBtn.disabled = !cameraConnected || snapshotInFlight; }
  bindings.listen(cameraModeObject, "click", () => setCameraMode("object"));
  bindings.listen(cameraModeFace, "click", () => setCameraMode("face"));
  bindings.listen(cameraAnalyzeBtn, "click", () => ui.run(analyzeCameraFrame));
  bindings.listen(cameraSnapshotBtn, "click", () => ui.run(saveCameraSnapshot));
  bindings.listen(document.querySelector("#cameraUploadForm"), "submit", event => ui.run(() => uploadCameraPhoto(event)));
  function leave() {
    scope?.stop(); scope = null; cameraFrameToken += 1;
    livePlayer.stop(); clearDetectionOverlay(); cameraConnected = false; updateCameraAvailability();
  }
  setCameraMode("object");
  return { refresh: refreshCameraStatus, setCameraMode, analyzeCameraFrame, saveCameraSnapshot,
    enter() {
      leave(); scope = createScope({ timers });
      scope.poll(refreshCameraStatus, 5000); scope.poll(refreshCameraFrame, 1000); scope.poll(refreshCameraDetections, 500);
    }, leave, dispose() { leave(); bindings.stop(); },
  };
}
