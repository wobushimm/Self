export function createScope({ timers = globalThis, onError = () => {} } = {}) {
  const controller = new AbortController();
  const pending = new Set();
  const cleanups = [];
  const scope = {
    signal: controller.signal,
    get active() { return !controller.signal.aborted; },
    listen(target, event, listener, options) {
      if (!target) return;
      target.addEventListener(event, listener, options);
      cleanups.push(() => target.removeEventListener(event, listener, options));
    },
    add(cleanup) { if (scope.active) cleanups.push(cleanup); else cleanup(); },
    async run(task) {
      if (!scope.active) return undefined;
      try { return await task(); }
      catch (error) { if (scope.active && error?.name !== "AbortError") onError(error); return undefined; }
    },
    poll(task, interval) {
      const tick = async () => {
        await scope.run(task);
        if (!scope.active) return;
        const timer = timers.setTimeout(() => { pending.delete(timer); tick(); }, interval);
        pending.add(timer);
      };
      tick();
    },
    stop() {
      if (!scope.active) return;
      controller.abort();
      for (const timer of pending) timers.clearTimeout(timer);
      pending.clear();
      for (const cleanup of cleanups.splice(0).reverse()) cleanup();
    },
  };
  return scope;
}

export const ROUTE_ALIASES = { dashboard: "home", camera: "security", faces: "people", history: "records" };

export function resolveRoute(hash, pages, fallback = "home") {
  const name = String(hash || "").replace(/^#\/?/, "").split(/[?/]/)[0].trim();
  const target = ROUTE_ALIASES[name] || name;
  return Object.hasOwn(pages, target) ? target : fallback;
}

export function createRouter({ document, window, pages, onNavigate = () => {}, onError = () => {} }) {
  const bindings = createScope();
  let current = null, running = false, suspended = false, disposed = false;
  function pause() {
    if (running) {
      running = false;
      try { pages[current].leave(); } catch (error) { onError(error); }
    }
  }
  function resume() {
    if (disposed || suspended || document.hidden || running || !current) return;
    running = true;
    try { pages[current].enter(); }
    catch (error) { pause(); onError(error); }
  }
  function navigate(page) {
    page = resolveRoute(`#/${page}`, pages);
    if (page !== current) pause();
    current = page;
    document.querySelectorAll(".page[data-page]").forEach(section => { section.hidden = section.dataset.page !== page; });
    document.querySelectorAll("[data-route]").forEach(link => {
      const active = link.dataset.route === page;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
    });
    onNavigate(page);
    resume();
  }
  function handleHash() {
    const page = resolveRoute(window.location.hash, pages);
    if (window.location.hash !== `#/${page}` && window.history?.replaceState) window.history.replaceState(null, "", `#/${page}`);
    navigate(page);
  }
  return {
    init() {
      if (disposed || current !== null) return;
      bindings.listen(window, "hashchange", handleHash);
      bindings.listen(document, "visibilitychange", () => (document.hidden ? pause() : resume()));
      bindings.listen(window, "pagehide", () => { suspended = true; pause(); });
      bindings.listen(window, "pageshow", () => { suspended = false; resume(); });
      handleHash();
    },
    navigate,
    refresh: () => (running ? pages[current]?.refresh?.() : undefined),
    currentPage: () => current,
    isRunning: () => running,
    dispose() {
      if (disposed) return;
      pause();
      disposed = true;
      bindings.stop();
      for (const page of Object.values(pages)) page.dispose?.();
    },
  };
}
