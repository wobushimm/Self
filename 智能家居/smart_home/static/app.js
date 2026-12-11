const stateGrid = document.querySelector("#stateGrid");
const lastUpdated = document.querySelector("#lastUpdated");
const toast = document.querySelector("#toast");
const brightnessInput = document.querySelector("#brightnessInput");
const brightnessValue = document.querySelector("#brightnessValue");
const cameraFrame = document.querySelector("#cameraFrame");
const cameraStatus = document.querySelector("#cameraStatus");
const cameraResult = document.querySelector("#cameraResult");
const cameraModeObject = document.querySelector("#cameraModeObject");
const cameraModeFace = document.querySelector("#cameraModeFace");
const cameraUploadInput = document.querySelector("#cameraUploadInput");
const cameraAnalyzeBtn = document.querySelector("#cameraAnalyzeBtn");
const imagePreviewModal = document.querySelector("#imagePreviewModal");
const imagePreviewModalImage = document.querySelector("#imagePreviewModalImage");
const imagePreviewCloseBtn = document.querySelector("#imagePreviewCloseBtn");
const faceRegisterInput = document.querySelector("#faceRegisterInput");
const faceRegisterBtn = document.querySelector("#faceRegisterBtn");
const faceCameraStatus = document.querySelector("#faceCameraStatus");
const faceCameraPlaceholder = document.querySelector("#faceCameraPlaceholder");
const faceCameraPreviewImage = document.querySelector("#faceCameraPreviewImage");
const faceCameraCaptureBtn = document.querySelector("#faceCameraCaptureBtn");
let latestStates = {};
let brightnessUpdateTimer = null;
let cameraMode = "object";
let cameraTemporaryPreview = false;
let restoreCameraTimer = null;
let cameraRefreshInFlight = false;
let cameraStatusInFlight = false;
let cameraFrameToken = 0;
let cameraLiveImage = null;
let cameraConnected = false;
let faceCameraRefreshInFlight = false;
let faceCameraFrameToken = 0;
let faceCaptureInFlight = false;
let faceRegistrationInFlight = false;
let faceCapturedFile = null;
let faceCapturedUrl = null;
let faceSourceToken = 0;

const UPLOAD_PREVIEW_CONNECTED_MS = 12000;

const labels = {
  "sensor.indoor_temperature": "室内温度",
  "binary_sensor.front_door": "门状态",
  "binary_sensor.window": "窗状态",
  "light.living_room": "客厅灯",
  "fan.air_conditioner": "风扇/空调",
  "lock.front_door": "门锁",
};

const stateIcons = {
  "sensor.indoor_temperature": "ph-thermometer",
  "binary_sensor.front_door": "ph-door",
  "binary_sensor.window": "ph-windows-logo",
  "light.living_room": "ph-lightbulb",
  "fan.air_conditioner": "ph-fan",
  "lock.front_door": "ph-lock-key",
};

function stateIconClass(entityId) {
  return stateIcons[entityId] || "ph-circle";
}

function translateValue(entityId, value) {
  if (entityId === "sensor.indoor_temperature") {
    return `${value}°C`;
  }
  if (typeof value === "string") {
    const map = {
      on: "开启",
      off: "关闭",
      open: "打开",
      closed: "关闭",
      locked: "已锁",
      unlocked: "已解锁",
    };
    return map[value.toLowerCase()] || value;
  }
  return value;
}

function translateCommand(cmd) {
  const map = {
    set: "设置",
    lock: "上锁",
    unlock: "解锁",
    turn_on: "开启",
    turn_off: "关闭",
  };
  return map[cmd] || cmd;
}

function translateDecision(decision) {
  const map = {
    allow: "允许",
    reject: "拒绝",
  };
  return map[decision] || decision;
}

function translateSource(source) {
  const map = {
    sensor_upload: "传感器",
    gui: "界面",
    auto_rule: "自动规则",
    face_access: "人脸识别",
  };
  return map[source] || source;
}

function translateCommandPayload(command, payload, entityId) {
  if (entityId === "light.living_room" && command === "set") {
    return payload.power === "on" ? `开启灯光，亮度 ${payload.brightness || 0}%` : "关闭灯光";
  }
  if (entityId === "fan.air_conditioner") {
    if (command === "turn_on" || (command === "set" && payload.power === "on")) return "开启风扇";
    if (command === "turn_off" || (command === "set" && payload.power === "off")) return "关闭风扇";
  }
  if (entityId === "lock.front_door") {
    if (command === "lock") return "上锁";
    if (command === "unlock") return "解锁";
  }
  if (entityId === "binary_sensor.front_door" || entityId === "binary_sensor.window") {
    return `${payload.kind === "door" ? "门" : "窗"}${translateValue(entityId, payload.value)}`;
  }
  if (payload.actor) {
    const actorMap = {
      gui: "界面",
      auto_close: "关门自动锁",
      stranger: "陌生人检测",
      face_authorized: "人脸识别授权",
    };
    const actor = actorMap[payload.actor] || payload.actor;
    if (command === "lock") return `上锁（${actor}）`;
    if (command === "unlock") return `解锁（${actor}）`;
  }
  if (payload.reason === "temperature_threshold") {
    return "温度超过阈值，自动开启风扇";
  }
  return JSON.stringify(payload);
}

function translateFaceMessage(message) {
  if (message === "Access granted") return "允许访问";
  if (message === "Access denied") return "拒绝访问";
  if (message.includes("no registered faces")) return "无注册人脸";
  return message;
}

/* Theme Manager */
const ThemeManager = {
  key: "smart_home_theme",
  init() {
    const saved = localStorage.getItem(this.key);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    this.apply(theme);
    const toggle = document.querySelector("#themeToggle");
    if (toggle) {
      toggle.addEventListener("click", () => this.toggle());
    }
  },
  apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggle = document.querySelector("#themeToggle");
    if (toggle) {
      const icon = toggle.querySelector("i");
      if (icon) {
        icon.className = theme === "dark" ? "ph ph-sun" : "ph ph-moon";
      }
    }
  },
  toggle() {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    this.apply(next);
    localStorage.setItem(this.key, next);
  },
};

function showToast(message) {
  const icon = toast.querySelector("i");
  const text = toast.querySelector("span");
  if (icon) icon.className = "ph ph-info";
  if (text) text.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: options.body instanceof FormData ? {} : { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    const text = await response.text();
    let message = text || `HTTP ${response.status}`;
    try {
      const payload = JSON.parse(text);
      if (typeof payload.detail === "string") {
        message = payload.detail;
      } else if (Array.isArray(payload.detail)) {
        message = payload.detail.map((item) => item.msg || JSON.stringify(item)).join("; ");
      } else if (payload.detail?.message) {
        message = payload.detail.message;
      }
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

function displayValue(state) {
  if (state.entity_id === "light.living_room") {
    return `${translateValue(state.entity_id, state.value)} ${state.attributes.brightness}%`;
  }
  return translateValue(state.entity_id, state.value);
}

function valueClass(state) {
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

function renderStates(states) {
  latestStates = states;
  const ordered = [
    "sensor.indoor_temperature",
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
            <strong><i class="ph ${stateIconClass(entityId)}"></i> ${labels[entityId] || state.name}</strong>
            <span class="state-pulse"></span>
          </div>
          <div class="state-value ${valueClass(state)}">${displayValue(state)}</div>
          ${tempBar}
        </article>
      `;
    })
    .join("");
  lastUpdated.textContent = new Date().toLocaleTimeString();
  updateControlAvailability();
}

async function refreshStates() {
  const data = await api("/api/states");
  renderStates(data.states);
}

async function refreshHistory() {
  const data = await api("/api/history?limit=12");
  renderLogList("#historyList", data.history, (item) => ({
    title: labels[item.entity_id] || item.entity_id,
    body: `${translateValue(item.entity_id, item.value)} · ${translateSource(item.source)}`,
    time: item.created_at,
  }));
  renderLogList("#commandList", data.commands, (item) => ({
    title: `${translateCommand(item.command)} · ${labels[item.entity_id] || item.entity_id}`,
    body: translateCommandPayload(item.command, item.payload, item.entity_id),
    time: item.created_at,
  }));
  renderLogList("#faceLogList", data.face_logs, (item) => ({
    title: `${item.person_name === "Unknown" ? "陌生人" : item.person_name} · ${translateDecision(item.decision)}`,
    body: translateFaceMessage(item.message),
    time: item.created_at,
  }));
}

function renderLogList(selector, items, mapper) {
  const target = document.querySelector(selector);
  target.innerHTML = items
    .map((item) => {
      const row = mapper(item);
      return `
        <div class="log-item">
          <strong>${row.title}</strong>
          <div>${row.body}</div>
          <span>${row.time.replace("T", " ").slice(0, 19)}</span>
        </div>
      `;
    })
    .join("");
}

async function refreshFaces() {
  const data = await api("/api/access/faces");
  const target = document.querySelector("#registeredFacesList");
  if (!data.faces.length) {
    target.innerHTML = '<span class="result-message">暂无注册人脸</span>';
    return;
  }
  target.innerHTML = data.faces
    .map(
      (person) => `
        <div class="face-person">
          <div class="face-person-main">
            <strong data-initial="${person.person_name.charAt(0).toUpperCase()}">${person.person_name}</strong>
            <span>${person.role || "Resident"}</span>
          </div>
          <button class="small-btn danger face-delete-btn" type="button" data-face-delete="${person.id}" data-face-name="${person.person_name}" title="删除住户">
            <i class="ph ph-trash"></i> 删除
          </button>
        </div>
      `,
    )
    .join("");
}

function setCameraMode(mode) {
  cameraMode = mode;
  cameraModeObject.classList.toggle("active", mode === "object");
  cameraModeObject.classList.toggle("secondary", mode !== "object");
  cameraModeFace.classList.toggle("active", mode === "face");
  cameraModeFace.classList.toggle("secondary", mode !== "face");
  cameraAnalyzeBtn.disabled = mode === "object";
  cameraAnalyzeBtn.textContent = mode === "object" ? "物体检测自动进行中" : "识别当前画面";
  // Restore icon after textContent wipes it
  if (mode === "object") {
    cameraAnalyzeBtn.innerHTML = '<i class="ph ph-scan"></i> 物体检测自动进行中';
  } else {
    cameraAnalyzeBtn.innerHTML = '<i class="ph ph-scan"></i> 识别当前画面';
  }
  cameraResult.textContent = mode === "object" ? "检测结果显示在画面中" : "等待人脸识别";
}

function showCameraPlaceholder(message) {
  cameraFrameToken += 1;
  cameraRefreshInFlight = false;
  cameraLiveImage = null;
  cameraFrame.innerHTML = `<div class="camera-placeholder"><i class="ph ph-video-camera-slash"></i><span>${message}</span></div>`;
}

function showCameraImage(url, alt = "camera frame", options = {}) {
  cameraFrameToken += 1;
  cameraRefreshInFlight = false;
  cameraLiveImage = null;
  const image = document.createElement("img");
  image.src = url;
  image.alt = alt;
  if (options.expandable) {
    image.classList.add("image-preview-trigger");
    image.title = "点击查看大图";
    image.tabIndex = 0;
    image.addEventListener("click", () => openImageModal(url, alt));
    image.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openImageModal(url, alt);
      }
    });
  }
  cameraFrame.replaceChildren(image);
}

function openImageModal(url, alt = "图片大图预览") {
  imagePreviewModalImage.src = url;
  imagePreviewModalImage.alt = alt;
  imagePreviewModal.hidden = false;
  imagePreviewCloseBtn.focus();
}

function closeImageModal() {
  imagePreviewModal.hidden = true;
  imagePreviewModalImage.removeAttribute("src");
}

function preloadCameraFrame(url, alt = "camera frame") {
  if (cameraRefreshInFlight) return;
  cameraRefreshInFlight = true;
  const token = ++cameraFrameToken;
  const image = new Image();
  image.onload = () => {
    cameraRefreshInFlight = false;
    if (token !== cameraFrameToken || cameraTemporaryPreview) return;
    image.alt = alt;
    image.className = "camera-live-image";
    cameraLiveImage = image;
    cameraFrame.replaceChildren(cameraLiveImage);
    cameraConnected = true;
    cameraStatus.textContent = "已连接";
    cameraStatus.className = "status-badge connected";
    updateFaceCameraAvailability();
    if (cameraMode === "object") {
      refreshCameraDetections(token).catch(() => {});
    }
  };
  image.onerror = () => {
    cameraRefreshInFlight = false;
    if (token !== cameraFrameToken || cameraTemporaryPreview) return;
    cameraConnected = false;
    cameraStatus.textContent = "未连接";
    cameraStatus.className = "status-badge disconnected";
    updateFaceCameraAvailability();
    if (cameraMode === "object") {
      showCameraPlaceholder("检测服务异常或摄像头未连接");
    } else {
      showCameraPlaceholder("当前未连接摄像头");
    }
  };
  image.src = url;
}

function renderObjectDetectionChips(detections) {
  return detections.length
    ? detections
        .map((item) => `<span class="result-chip">${item.label} ${(item.confidence * 100).toFixed(0)}%</span>`)
        .join("")
    : '<span class="result-message">未检测到目标</span>';
}

async function refreshCameraDetections(frameToken) {
  if (cameraMode !== "object" || cameraTemporaryPreview) return;
  const payload = await api("/api/camera/detections");
  if (frameToken !== cameraFrameToken || cameraMode !== "object" || cameraTemporaryPreview) return;
  if (payload.ready) {
    cameraResult.innerHTML = renderObjectDetectionChips(payload.detections);
  } else {
    cameraResult.textContent = "检测结果显示在画面中";
  }
}

async function refreshCameraStatus() {
  if (cameraStatusInFlight) return;
  cameraStatusInFlight = true;
  let status;
  try {
    status = await api("/api/camera/status");
  } catch (error) {
    cameraConnected = false;
    cameraStatus.textContent = "服务未连接";
    cameraStatus.className = "status-badge disconnected";
    updateFaceCameraAvailability();
    if (!cameraTemporaryPreview) {
      showCameraPlaceholder("香橙派摄像头服务未连接");
    }
    return;
  } finally {
    cameraStatusInFlight = false;
  }

  cameraConnected = Boolean(status.connected);
  cameraStatus.textContent = cameraConnected ? "已连接" : "未连接";
  cameraStatus.className = cameraConnected ? "status-badge connected" : "status-badge disconnected";
  updateFaceCameraAvailability();
  if (!cameraConnected) {
    if (!cameraTemporaryPreview) {
      showCameraPlaceholder(status.message || "当前未连接摄像头");
    }
  }
}

async function refreshCameraFrame() {
  if (!document.querySelector(".page-camera.active")) return;
  if (cameraTemporaryPreview) return;
  const endpoint = cameraMode === "object" ? "/api/camera/detected-frame" : "/api/camera/frame";
  const alt = cameraMode === "object" ? "YOLO annotated camera frame" : "Orange Pi camera frame";
  preloadCameraFrame(`${endpoint}?t=${Date.now()}`, alt);
}

function updateFaceCameraAvailability() {
  faceCameraStatus.textContent = cameraConnected ? "已连接" : "未连接";
  faceCameraStatus.className = cameraConnected ? "status-badge connected" : "status-badge disconnected";
  faceRegisterBtn.disabled = faceCaptureInFlight || faceRegistrationInFlight;
  faceRegisterInput.disabled = faceCaptureInFlight || faceRegistrationInFlight;
  faceCameraCaptureBtn.disabled = !cameraConnected || faceCaptureInFlight || faceRegistrationInFlight;
}

function showFaceCameraPlaceholder(message) {
  faceCameraPreviewImage.hidden = true;
  faceCameraPlaceholder.hidden = false;
  faceCameraPlaceholder.querySelector("span").textContent = message;
}

function showFaceCameraImage(url) {
  faceCameraPreviewImage.src = url;
  faceCameraPreviewImage.hidden = false;
  faceCameraPlaceholder.hidden = true;
}

async function refreshFaceCameraFrame() {
  if (PageRouter.currentPage() !== "faces" || faceCapturedFile || faceCameraRefreshInFlight) return;
  faceCameraRefreshInFlight = true;
  const token = ++faceCameraFrameToken;
  const image = new Image();
  image.onload = () => {
    faceCameraRefreshInFlight = false;
    if (token !== faceCameraFrameToken || faceCapturedFile) return;
    showFaceCameraImage(image.src);
    cameraConnected = true;
    updateFaceCameraAvailability();
  };
  image.onerror = () => {
    faceCameraRefreshInFlight = false;
    if (token !== faceCameraFrameToken || faceCapturedFile) return;
    cameraConnected = false;
    showFaceCameraPlaceholder("当前未连接摄像头");
    updateFaceCameraAvailability();
  };
  image.src = `/api/camera/frame?t=${Date.now()}`;
}

function releaseFaceCapturedFile({ resumeLive = true } = {}) {
  faceCapturedFile = null;
  if (faceCapturedUrl) {
    URL.revokeObjectURL(faceCapturedUrl);
    faceCapturedUrl = null;
  }
  faceCameraCaptureBtn.innerHTML = '<i class="ph ph-camera"></i> 摄像头拍照';
  if (resumeLive) {
    faceCameraFrameToken += 1;
    refreshFaceCameraFrame().catch(() => {});
  }
}

async function cameraFrameErrorMessage(response) {
  try {
    const payload = await response.json();
    return payload.detail || "无法从摄像头拍照";
  } catch (error) {
    return "无法从摄像头拍照";
  }
}

async function captureFaceFromCamera() {
  if (!cameraConnected || faceCaptureInFlight) {
    showToast("摄像头未连接");
    return;
  }

  const sourceToken = ++faceSourceToken;
  faceCaptureInFlight = true;
  updateFaceCameraAvailability();
  try {
    const response = await fetch(`/api/camera/frame?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(await cameraFrameErrorMessage(response));
    }
    const blob = await response.blob();
    const capturedFile = new File([blob], `orangepi-face-${Date.now()}.jpg`, {
      type: blob.type || "image/jpeg",
    });
    if (sourceToken !== faceSourceToken) return;
    releaseFaceCapturedFile({ resumeLive: false });
    faceRegisterInput.value = "";
    faceCapturedFile = capturedFile;
    faceCapturedUrl = URL.createObjectURL(blob);
    showFaceCameraImage(faceCapturedUrl);
    faceCameraCaptureBtn.innerHTML = '<i class="ph ph-camera-rotate"></i> 重新拍照';
    document.querySelector("#faceResult").textContent = "已拍照，确认后注册";
  } finally {
    faceCaptureInFlight = false;
    updateFaceCameraAvailability();
  }
}

function renderAnalysisResult(payload, options = {}) {
  const previewImage = options.previewImage !== false;
  const previewOptions = { persistent: Boolean(options.persistentPreview) };
  if (payload.mode === "object") {
    const detected = payload.object_detection;
    cameraResult.innerHTML = renderObjectDetectionChips(detected.detections);
    if (previewImage && detected.annotated_image_url) {
      showTemporaryCameraImage(detected.annotated_image_url, "YOLO annotated result", previewOptions);
    } else if (previewImage && payload.file_url) {
      showTemporaryCameraImage(payload.file_url, "uploaded image", previewOptions);
    }
    return;
  }

  const result = payload.face_access.result;
  const lockNote = result.lock_changed ? "，门锁已解锁" : "";
  const scoreNote = result.similarity == null ? "" : `，相似度 ${(result.similarity * 100).toFixed(0)}%`;
  cameraResult.textContent =
    `${result.person_name === "Unknown" ? "陌生人" : result.person_name}: ${translateFaceMessage(result.message)}${scoreNote}${lockNote}`;
  if (previewImage && payload.file_url) {
    showTemporaryCameraImage(payload.file_url, "face recognition image", previewOptions);
  }
}

function showTemporaryCameraImage(url, alt, options = {}) {
  cameraTemporaryPreview = true;
  showCameraImage(url, alt, { expandable: true });
  clearTimeout(restoreCameraTimer);
  if (options.persistent) {
    restoreCameraTimer = null;
    return;
  }
  restoreCameraTimer = setTimeout(() => {
    cameraTemporaryPreview = false;
    refreshCameraFrame().catch(() => {});
  }, UPLOAD_PREVIEW_CONNECTED_MS);
}

async function analyzeCameraFrame() {
  if (cameraMode === "object") return;
  cameraResult.textContent = "正在识别当前画面...";
  const payload = await api("/api/camera/analyze", {
    method: "POST",
    body: JSON.stringify({ mode: cameraMode }),
  });
  renderAnalysisResult(payload);
  await refreshAll();
}

async function uploadCameraPhoto(event) {
  event.preventDefault();
  if (!cameraUploadInput.files.length) {
    showToast("请选择图片");
    return;
  }
  const form = new FormData();
  form.append("mode", cameraMode);
  form.append("file", cameraUploadInput.files[0]);
  cameraResult.textContent = "正在识别上传照片...";
  const payload = await api("/api/camera/upload-analyze", { method: "POST", body: form });
  cameraUploadInput.value = "";
  renderAnalysisResult(payload, { persistentPreview: !cameraConnected });
  await refreshAll();
}

async function controlLight(power) {
  await api("/api/services/light/set", {
    method: "POST",
    body: JSON.stringify({ power, brightness: Number(brightnessInput.value) }),
  });
  await refreshAll();
  showToast(power === "on" ? "灯光已开启" : "灯光已关闭");
}

async function controlFan(power) {
  await api("/api/services/fan/set", {
    method: "POST",
    body: JSON.stringify({ power }),
  });
  await refreshAll();
  showToast(power === "on" ? "风扇已开启" : "风扇已关闭");
}

async function setOpening(kind, value) {
  await api("/api/services/opening/set", {
    method: "POST",
    body: JSON.stringify({ kind, value }),
  });
  await refreshAll();
  showToast(`${kind === "door" ? "门" : "窗"}状态已更新`);
}

async function unlockDoor() {
  await api("/api/services/lock/unlock", { method: "POST", body: "{}" });
  await refreshAll();
  showToast("门锁已解锁");
}

async function lockDoor() {
  await api("/api/services/lock/lock", { method: "POST", body: "{}" });
  await refreshAll();
  showToast("门锁已上锁");
}

async function uploadTemperature() {
  const value = Number(document.querySelector("#temperatureInput").value);
  await api("/api/sensors/temperature", {
    method: "POST",
    body: JSON.stringify({ value }),
  });
  await refreshAll();
  showToast("温度已上传");
}

async function registerFace(event) {
  event.preventDefault();
  const nameInput = document.querySelector("#faceNameInput");
  const roleInput = document.querySelector("#faceRoleInput");
  const personName = nameInput.value.trim();
  if (!personName) {
    showToast("请输入姓名");
    return;
  }
  const selectedFile = faceCapturedFile || faceRegisterInput.files[0];
  if (!selectedFile) {
    showToast("请选择注册照片");
    return;
  }

  const form = new FormData();
  form.append("person_name", personName);
  form.append("role", roleInput.value.trim() || "Resident");
  form.append("file", selectedFile);
  faceRegistrationInFlight = true;
  updateFaceCameraAvailability();
  try {
    const data = await api("/api/access/faces/register", { method: "POST", body: form });
    document.querySelector("#faceResult").textContent = `${data.person.person_name}: 人脸已注册`;
    faceRegisterInput.value = "";
    releaseFaceCapturedFile({ resumeLive: false });
    await refreshAll();
    await refreshFaceCameraFrame();
    showToast("人脸已注册");
  } finally {
    faceRegistrationInFlight = false;
    updateFaceCameraAvailability();
  }
}

async function deleteFacePerson(personId, personName) {
  const name = personName || `#${personId}`;
  const confirmed = window.confirm(`确定删除住户 ${name}？这会删除人脸识别数据和注册照片。`);
  if (!confirmed) return;

  await api(`/api/access/faces/${personId}`, { method: "DELETE" });
  await refreshFaces();
  showToast("住户已删除");
}

async function refreshAll() {
  await refreshStates();
  await refreshHistory();
  await refreshFaces();
}

function isLightOn() {
  return latestStates["light.living_room"]?.value === "on";
}

function scheduleBrightnessUpdate() {
  brightnessValue.textContent = `${brightnessInput.value}%`;
  clearTimeout(brightnessUpdateTimer);
  if (!isLightOn()) return;

  brightnessUpdateTimer = setTimeout(async () => {
    try {
      await api("/api/services/light/set", {
        method: "POST",
        body: JSON.stringify({ power: "on", brightness: Number(brightnessInput.value) }),
      });
      await refreshAll();
      showToast("灯光亮度已更新");
    } catch (error) {
      showToast(error.message);
    }
  }, 220);
}

function updateControlAvailability() {
  const doorIsOpen = latestStates["binary_sensor.front_door"]?.value === "open";
  const lockButton = document.querySelector("#lockBtn");
  const unlockButton = document.querySelector("#unlockBtn");

  lockButton.disabled = doorIsOpen;
  unlockButton.disabled = doorIsOpen;
}

function runAction(action) {
  action().catch((error) => showToast(error.message));
}

/* Init */
ThemeManager.init();

brightnessInput.addEventListener("input", scheduleBrightnessUpdate);
document.querySelector("#refreshBtn").addEventListener("click", () => runAction(refreshAll));
document.querySelector("#historyBtn").addEventListener("click", () => runAction(refreshHistory));
cameraModeObject.addEventListener("click", () => setCameraMode("object"));
cameraModeFace.addEventListener("click", () => setCameraMode("face"));
cameraAnalyzeBtn.addEventListener("click", () => runAction(analyzeCameraFrame));
document.querySelector("#cameraUploadForm").addEventListener("submit", (event) => runAction(() => uploadCameraPhoto(event)));
document.querySelector("#lightOnBtn").addEventListener("click", () => runAction(() => controlLight("on")));
document.querySelector("#lightOffBtn").addEventListener("click", () => runAction(() => controlLight("off")));
document.querySelector("#fanOnBtn").addEventListener("click", () => runAction(() => controlFan("on")));
document.querySelector("#fanOffBtn").addEventListener("click", () => runAction(() => controlFan("off")));
document.querySelector("#doorOpenBtn").addEventListener("click", () => runAction(() => setOpening("door", "open")));
document.querySelector("#doorCloseBtn").addEventListener("click", () => runAction(() => setOpening("door", "closed")));
document.querySelector("#windowOpenBtn").addEventListener("click", () => runAction(() => setOpening("window", "open")));
document.querySelector("#windowCloseBtn").addEventListener("click", () => runAction(() => setOpening("window", "closed")));
document.querySelector("#unlockBtn").addEventListener("click", () => runAction(unlockDoor));
document.querySelector("#lockBtn").addEventListener("click", () => runAction(lockDoor));
document.querySelector("#temperatureBtn").addEventListener("click", () => runAction(uploadTemperature));
document.querySelector("#faceRegisterForm").addEventListener("submit", (event) => runAction(() => registerFace(event)));
faceCameraCaptureBtn.addEventListener("click", () => runAction(captureFaceFromCamera));
faceRegisterInput.addEventListener("change", () => {
  if (!faceRegisterInput.files.length) return;
  faceSourceToken += 1;
  releaseFaceCapturedFile();
  document.querySelector("#faceResult").textContent = "已选择本地照片";
});
document.querySelector("#registeredFacesList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-face-delete]");
  if (!button) return;
  runAction(() => deleteFacePerson(button.dataset.faceDelete, button.dataset.faceName));
});
imagePreviewCloseBtn.addEventListener("click", closeImageModal);
imagePreviewModal.addEventListener("click", (event) => {
  if (event.target.dataset.modalClose !== undefined) {
    closeImageModal();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !imagePreviewModal.hidden) {
    closeImageModal();
  }
});

setCameraMode("object");
refreshAll().catch((error) => showToast(error.message));
refreshCameraStatus().catch(() => {});
refreshCameraFrame().catch(() => {});
setInterval(() => refreshStates().catch(() => {}), 5000);
setInterval(() => refreshCameraStatus().catch(() => {}), 5000);
setInterval(() => refreshCameraFrame().catch(() => {}), 1000);
setInterval(() => refreshFaceCameraFrame().catch(() => {}), 1000);

/* Page Router */
const PageRouter = {
  pages: ["dashboard", "camera", "faces", "history"],
  init() {
    window.addEventListener("hashchange", () => this.handleHash());
    document.querySelectorAll(".nav-item[data-page], .tab-item[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        location.hash = `#/${btn.dataset.page}`;
      });
    });
    this.handleHash();
  },
  handleHash() {
    const raw = location.hash.replace("#/", "").trim();
    const page = this.pages.includes(raw) ? raw : "dashboard";
    this.navigate(page);
  },
  navigate(page) {
    document.querySelectorAll(".page").forEach((el) => {
      el.classList.toggle("active", el.dataset.page === page);
    });
    document.querySelectorAll(".nav-item[data-page], .tab-item[data-page]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === page);
    });
    if (page === "camera") refreshCameraFrame().catch(() => {});
    if (page === "faces") refreshFaceCameraFrame().catch(() => {});
  },
  currentPage() {
    const active = document.querySelector(".page.active");
    return active ? active.dataset.page : "dashboard";
  },
};

PageRouter.init();
