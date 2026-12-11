import { createScope } from "./lifecycle.js";

export function createUi({ document, window, timers = globalThis }) {
  const bindings = createScope();
  const localStorage = window.localStorage;
  const toast = document.querySelector("#toast");
  const imagePreviewModal = document.querySelector("#imagePreviewModal");
  const imagePreviewModalImage = document.querySelector("#imagePreviewModalImage");
  const imagePreviewCloseBtn = document.querySelector("#imagePreviewCloseBtn");
  const setTimeout = timers.setTimeout.bind(timers), clearTimeout = timers.clearTimeout.bind(timers);
  const ThemeManager = {
    key: "smart_home_theme",
    init() {
      const saved = localStorage.getItem(this.key);
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const theme = saved || (prefersDark ? "dark" : "light");
      this.apply(theme);
      const toggle = document.querySelector("#themeToggle");
      if (toggle) {
        bindings.listen(toggle, "click", () => this.toggle());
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


  function run(action) {
    return Promise.resolve().then(action).catch(error => {
      if (error.name !== "AbortError") showToast(error.message);
    });
  }
  ThemeManager.init();
  bindings.listen(imagePreviewCloseBtn, "click", closeImageModal);
  bindings.listen(imagePreviewModal, "click", event => {
    if (event.target.dataset.modalClose !== undefined) closeImageModal();
  });
  bindings.listen(document, "keydown", event => {
    if (event.key === "Escape" && !imagePreviewModal.hidden) closeImageModal();
  });
  return { showToast, run, openImageModal, dispose() {
    bindings.stop(); clearTimeout(showToast.timer); closeImageModal(); toast.hidden = true;
  } };
}
