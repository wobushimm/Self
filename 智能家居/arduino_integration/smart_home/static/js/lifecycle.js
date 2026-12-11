export function createScope({ timers = globalThis, onError = () => {} } = {}) {
  const controller = new AbortController();
  const pending = new Set();
  const cleanups = [];
  const scope = {
    signal: controller.signal,
    get active() { return !controller.signal.aborted; },
    listen(target, event, listener) {
      target.addEventListener(event, listener);
      cleanups.push(() => target.removeEventListener(event, listener));
    },
    async run(task) {
      if (!scope.active) return;
      try { return await task(); }
      catch (error) { if (scope.active && error.name !== "AbortError") onError(error); }
    },
    poll(task, interval) {
      // Schedule after completion: a slow request never overlaps the next poll.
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
      for (const cleanup of cleanups.splice(0)) cleanup();
    },
  };
  return scope;
}

export function createPageRouter({ document, window, pages, onError = () => {} }) {
  const bindings = createScope();
  let current = null, running = false, suspended = false, disposed = false;
  function pause() {
    if (running) pages[current].leave();
    running = false;
  }
  function resume() {
    if (disposed || suspended || document.hidden || running || !current) return;
    running = true;
    try { pages[current].enter(); }
    catch (error) { pause(); onError(error); }
  }
  function navigate(page) {
    page = Object.hasOwn(pages, page) ? page : "dashboard";
    if (page !== current) pause();
    current = page;
    document.querySelectorAll(".page").forEach(el => el.classList.toggle("active", el.dataset.page === page));
    document.querySelectorAll(".nav-item[data-page], .tab-item[data-page]").forEach(el => el.classList.toggle("active", el.dataset.page === page));
    resume();
  }
  const handleHash = () => navigate(window.location.hash.replace("#/", "").trim());
  return {
    init() {
      if (disposed || current !== null) return;
      bindings.listen(window, "hashchange", handleHash);
      bindings.listen(document, "visibilitychange", () => document.hidden ? pause() : resume());
      bindings.listen(window, "pagehide", () => { suspended = true; pause(); });
      bindings.listen(window, "pageshow", () => { suspended = false; resume(); });
      document.querySelectorAll(".nav-item[data-page], .tab-item[data-page]").forEach(btn => {
        bindings.listen(btn, "click", () => { window.location.hash = `#/${btn.dataset.page}`; });
      });
      handleHash();
    },
    navigate,
    refresh: () => pages[current]?.refresh(),
    currentPage: () => current,
    dispose() {
      if (disposed) return;
      disposed = true;
      pause();
      bindings.stop();
      for (const page of Object.values(pages)) page.dispose();
    },
  };
}
