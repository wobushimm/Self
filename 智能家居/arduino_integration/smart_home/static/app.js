import { createApiClient } from "./js/api.js";
import { createScope, createPageRouter } from "./js/lifecycle.js";
import { createUi } from "./js/ui.js";
import { createDeviceController } from "./js/devices.js";
import { createHistoryController } from "./js/history.js";
import { createCameraController } from "./js/camera.js";
import { createFacesController } from "./js/faces.js";

const api = createApiClient();
const ui = createUi({ document, window });
const dependencies = { document, window, api, ui, Player: globalThis.MjpegPlayer };
const devices = createDeviceController(dependencies);
const router = createPageRouter({ document, window, onError: error => ui.showToast(error.message), pages: {
  dashboard: devices,
  camera: createCameraController({ ...dependencies, onDeviceChange: () => devices.refresh() }),
  faces: createFacesController(dependencies),
  history: createHistoryController(dependencies),
} });
const bindings = createScope();
bindings.listen(document.querySelector("#refreshBtn"), "click", () => ui.run(() => router.refresh()));
bindings.listen(window, "pagehide", event => {
  if (!event.persisted) { router.dispose(); bindings.stop(); ui.dispose(); }
});
router.init();
