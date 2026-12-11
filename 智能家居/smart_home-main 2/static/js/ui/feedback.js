export function createToaster({ dom, region, timers = globalThis, duration = 4200 }) {
  const recent = new Map();
  function show(message, tone = "info") {
    if (!message || !region) return;
    const now = Date.now();
    if (now - (recent.get(message) || 0) < 3000) return;
    recent.set(message, now);
    const icon = tone === "danger" || tone === "warning" ? "alert" : tone === "success" ? "check" : "info";
    const toast = dom.h("div", { class: `toast tone-${tone}`, role: tone === "danger" ? "alert" : "status" }, dom.icon(icon), dom.h("span", { text: message }));
    region.append(toast);
    while (region.children.length > 3) region.children[0].remove();
    timers.setTimeout(() => toast.remove(), duration);
  }
  return {
    show,
    success: message => show(message, "success"),
    warn: message => show(message, "warning"),
    error: error => show(error?.message || String(error), error?.uncertain ? "warning" : "danger"),
  };
}

export function createDialogs({ dom }) {
  const confirmDialog = dom.$("#confirmDialog");
  const imageDialog = dom.$("#imageDialog");
  function confirm({ title = "确认操作", message = "", confirmText = "确认" } = {}) {
    if (!confirmDialog?.showModal) return Promise.resolve(globalThis.confirm?.(message) ?? false);
    dom.$("#confirmTitle").textContent = title;
    dom.$("#confirmMessage").textContent = message;
    dom.$("#confirmOk").textContent = confirmText;
    confirmDialog.returnValue = "";
    return new Promise(resolve => {
      confirmDialog.addEventListener("close", () => resolve(confirmDialog.returnValue === "ok"), { once: true });
      confirmDialog.showModal();
      dom.$("#confirmCancel").focus();
    });
  }
  function preview(url, title = "图片预览") {
    if (!url || !imageDialog?.showModal) return;
    dom.$("#imageDialogTitle").textContent = title;
    dom.$("#imageDialogImg").src = url;
    imageDialog.showModal();
  }
  dom.$("#imageDialogClose")?.addEventListener("click", () => imageDialog.close());
  imageDialog?.addEventListener("click", event => { if (event.target === imageDialog) imageDialog.close(); });
  imageDialog?.addEventListener("close", () => dom.$("#imageDialogImg").removeAttribute("src"));
  return { confirm, preview };
}

const THEME_KEY = "smart_home_theme";
const THEMES = ["system", "light", "dark"];
const THEME_META = { system: ["monitor", "跟随系统"], light: ["sun", "浅色"], dark: ["moon", "深色"] };

export function createTheme({ dom, storage = globalThis.localStorage, root = dom.document.documentElement }) {
  const button = dom.$("#themeBtn");
  let theme = "system";
  try { theme = THEMES.includes(storage?.getItem(THEME_KEY)) ? storage.getItem(THEME_KEY) : "system"; } catch { theme = "system"; }
  function apply() {
    if (theme === "system") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", theme);
    const [icon, label] = THEME_META[theme];
    if (button) {
      button.replaceChildren(dom.icon(icon));
      button.title = `主题：${label}（点击切换）`;
      button.setAttribute("aria-label", `切换主题，当前${label}`);
    }
  }
  function cycle() {
    theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
    try { if (theme === "system") storage?.removeItem(THEME_KEY); else storage?.setItem(THEME_KEY, theme); } catch { /* storage disabled */ }
    apply();
  }
  button?.addEventListener("click", cycle);
  apply();
  return { current: () => theme, cycle };
}
