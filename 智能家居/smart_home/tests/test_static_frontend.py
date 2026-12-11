import unittest
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]


class StaticFrontendTests(unittest.TestCase):
    def test_brightness_slider_can_send_live_updates(self):
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")

        self.assertIn("latestStates", script)
        self.assertIn("scheduleBrightnessUpdate", script)
        self.assertIn('latestStates["light.living_room"]?.value === "on"', script)

    def test_dashboard_has_state_camera_control_and_face_enrollment_sections(self):
        html = (PROJECT_ROOT / "static" / "index.html").read_text(encoding="utf-8", errors="replace")

        self.assertIn('id="statePanel"', html)
        self.assertIn('id="cameraPanel"', html)
        self.assertIn('id="controlPanel"', html)
        self.assertIn('id="faceEnrollmentPanel"', html)
        self.assertIn('id="lockBtn"', html)
        self.assertNotIn('id="openingBtn"', html)

    def test_camera_panel_supports_mode_upload_and_result_display(self):
        html = (PROJECT_ROOT / "static" / "index.html").read_text(encoding="utf-8", errors="replace")
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")

        self.assertIn('id="cameraFrame"', html)
        self.assertIn('id="cameraModeObject"', html)
        self.assertIn('id="cameraModeFace"', html)
        self.assertIn('id="cameraUploadForm"', html)
        self.assertIn('id="cameraResult"', html)
        self.assertIn("/api/camera/status", script)
        self.assertIn("/api/camera/frame", script)
        self.assertIn("/api/camera/detected-frame", script)
        self.assertIn("/api/camera/detections", script)
        self.assertIn("/api/camera/analyze", script)
        self.assertIn("/api/camera/upload-analyze", script)
        self.assertIn("restoreCameraTimer", script)

    def test_camera_frame_preloads_before_swapping_live_image(self):
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")

        self.assertIn("preloadCameraFrame", script)
        self.assertIn("new Image()", script)
        self.assertIn("cameraRefreshInFlight", script)
        self.assertIn("image.onload", script)
        self.assertIn("cameraLiveImage", script)

    def test_live_camera_frame_refresh_is_independent_from_status_polling(self):
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")

        self.assertIn("refreshCameraFrame", script)
        self.assertIn("refreshCameraStatus", script)
        self.assertIn("cameraStatusInFlight", script)
        self.assertIn("setInterval(() => refreshCameraFrame().catch(() => {}), 1000)", script)
        self.assertIn("setInterval(() => refreshCameraStatus().catch(() => {}), 5000)", script)

    def test_uploaded_photo_preview_persists_when_camera_is_disconnected(self):
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")

        self.assertIn("UPLOAD_PREVIEW_CONNECTED_MS", script)
        self.assertIn("12000", script)
        self.assertIn("persistent", script)
        self.assertIn("!cameraConnected", script)
        self.assertIn("clearTimeout(restoreCameraTimer)", script)

    def test_uploaded_photo_preview_can_open_large_image_modal(self):
        html = (PROJECT_ROOT / "static" / "index.html").read_text(encoding="utf-8", errors="replace")
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")
        styles = (PROJECT_ROOT / "static" / "styles.css").read_text(encoding="utf-8", errors="replace")

        self.assertIn('id="imagePreviewModal"', html)
        self.assertIn('id="imagePreviewModalImage"', html)
        self.assertIn('id="imagePreviewCloseBtn"', html)
        self.assertIn("openImageModal", script)
        self.assertIn("closeImageModal", script)
        self.assertIn("expandable: true", script)
        self.assertIn("image.addEventListener(\"click\"", script)
        self.assertIn(".image-modal", styles)
        self.assertIn(".modal-image", styles)
        self.assertIn(".image-preview-trigger", styles)

    def test_live_object_detection_runs_automatically_but_face_mode_stays_manual(self):
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")

        self.assertIn("/api/camera/detected-frame", script)
        self.assertIn("refreshCameraDetections(token)", script)
        self.assertIn("renderObjectDetectionChips", script)
        self.assertIn('cameraMode === "object" ? "/api/camera/detected-frame" : "/api/camera/frame"', script)
        self.assertNotIn("maybeAnalyzeLiveFrame", script)
        self.assertNotIn("cameraAutoAnalyzeInFlight", script)
        self.assertNotIn("AUTO_OBJECT_ANALYSIS_COOLDOWN_MS", script)
        self.assertNotIn("cameraNextAutoAnalyzeAt", script)
        self.assertNotIn("等待物体检测", script)
        self.assertIn("cameraAnalyzeBtn.disabled = mode === \"object\"", script)
        self.assertIn("/api/camera/analyze", script)

    def test_camera_frame_load_error_shows_detection_placeholder(self):
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")

        self.assertIn('showCameraPlaceholder("检测服务异常或摄像头未连接")', script)
        self.assertIn("image.onerror", script)

    def test_face_enrollment_uses_upload_form_and_recognition_moves_to_camera_panel(self):
        html = (PROJECT_ROOT / "static" / "index.html").read_text(encoding="utf-8", errors="replace")
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")

        self.assertIn('id="faceRegisterForm"', html)
        self.assertIn('id="registeredFacesList"', html)
        self.assertNotIn('id="faceRecognizeForm"', html)
        self.assertNotIn('data-face="alice"', html)
        self.assertIn("/api/access/faces/register", script)
        self.assertIn("/api/camera/upload-analyze", script)

    def test_face_enrollment_supports_live_camera_capture(self):
        html = (PROJECT_ROOT / "static" / "index.html").read_text(encoding="utf-8", errors="replace")
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")

        self.assertIn('id="faceCameraFrame"', html)
        self.assertIn('id="faceCameraStatus"', html)
        self.assertIn('id="faceCameraCaptureBtn"', html)
        self.assertIn('id="faceCameraPreviewImage"', html)
        self.assertIn("faceCapturedFile", script)
        self.assertIn("refreshFaceCameraFrame", script)
        self.assertIn("captureFaceFromCamera", script)
        self.assertIn('PageRouter.currentPage() !== "faces"', script)
        self.assertIn('fetch(`/api/camera/frame?t=${Date.now()}`', script)
        self.assertIn("new File([blob]", script)
        self.assertIn("URL.createObjectURL", script)
        self.assertIn("URL.revokeObjectURL", script)
        self.assertIn("const selectedFile = faceCapturedFile || faceRegisterInput.files[0]", script)
        self.assertIn("faceRegisterBtn.disabled = faceCaptureInFlight || faceRegistrationInFlight", script)
        self.assertIn("faceRegisterInput.disabled = faceCaptureInFlight || faceRegistrationInFlight", script)
        self.assertIn("const sourceToken = ++faceSourceToken", script)
        self.assertIn("if (sourceToken !== faceSourceToken) return", script)
        self.assertIn('faceRegisterInput.addEventListener("change"', script)
        self.assertIn("faceSourceToken += 1", script)
        self.assertIn("setInterval(() => refreshFaceCameraFrame().catch(() => {}), 1000)", script)

    def test_face_enrollment_camera_layout_is_responsive(self):
        styles = (PROJECT_ROOT / "static" / "styles.css").read_text(encoding="utf-8", errors="replace")

        self.assertIn(".face-enrollment-layout", styles)
        self.assertIn(".face-camera-frame", styles)
        self.assertIn(".face-camera-frame [hidden] {\n  display: none !important;\n}", styles)
        self.assertIn("grid-template-columns: minmax(0, 1.2fr) minmax(280px, 1fr)", styles)
        self.assertIn(".face-enrollment-layout {\n    grid-template-columns: 1fr;", styles)

    def test_face_management_supports_confirmed_resident_deletion(self):
        script = (PROJECT_ROOT / "static" / "app.js").read_text(encoding="utf-8", errors="replace")
        styles = (PROJECT_ROOT / "static" / "styles.css").read_text(encoding="utf-8", errors="replace")

        self.assertIn("data-face-delete", script)
        self.assertIn("/api/access/faces/${personId}", script)
        self.assertIn('method: "DELETE"', script)
        self.assertIn("window.confirm", script)
        self.assertIn("face-delete-btn", script)
        self.assertIn(".small-btn.danger", styles)
