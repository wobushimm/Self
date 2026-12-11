import { createApiClient } from "./core/api.js";
import { createCommandQueue } from "./core/command-queue.js";
import { createDom } from "./core/dom.js";
import { createRouter } from "./core/lifecycle.js";
import { createStore } from "./core/store.js";
import { createHomePage } from "./features/home/page.js";
import { createPeoplePage } from "./features/people/page.js";
import { createRecordsPage } from "./features/records/page.js";
import { createSecurityPage } from "./features/security/page.js";
import { MjpegPlayer } from "./media/mjpeg.js";
import { createShell } from "./shell.js";
import { createDialogs, createTheme, createToaster } from "./ui/feedback.js";

export function createApp({ document = globalThis.document, window = globalThis.window, fetchImpl, storage, Player = MjpegPlayer } = {}) {
  const dom = createDom(document);
  const api = createApiClient(fetchImpl ? { fetchImpl } : {});
  const store = createStore({ pcOnline: undefined, hardware: null, camera: null, updatedAt: null });
  const queue = createCommandQueue();
  const toast = createToaster({ dom, region: dom.$("#toastRegion") });
  const dialogs = createDialogs({ dom });
  createTheme({ dom, storage: storage ?? window.localStorage });

  const ui = {
    toast,
    preview: dialogs.preview,
    confirm: dialogs.confirm,
    run: task => Promise.resolve().then(task).catch(error => { if (error?.name !== "AbortError") toast.error(error); }),
  };

  const shell = createShell({ dom, api, store });
  const pages = {
    home: createHomePage({ dom, api, ui, store, queue }),
    security: createSecurityPage({ dom, api, ui, store, Player }),
    people: createPeoplePage({ dom, api, ui, store, Player }),
    records: createRecordsPage({ dom, api, ui }),
  };
  const router = createRouter({ document, window, pages, onNavigate: shell.setPage, onError: error => toast.error(error) });

  const refreshButton = dom.$("#refreshBtn");
  refreshButton?.addEventListener("click", () => {
    refreshButton.classList.add("spinning");
    refreshButton.disabled = true;
    Promise.allSettled([router.refresh(), shell.refresh()]).finally(() => {
      refreshButton.classList.remove("spinning");
      refreshButton.disabled = false;
    });
  });

  shell.start();
  router.init();
  window.addEventListener("beforeunload", () => { router.dispose(); shell.stop(); }, { once: true });
  return { dom, api, store, shell, pages, router, ui };
}

if (globalThis.document?.querySelector?.(".app-shell")) createApp();
