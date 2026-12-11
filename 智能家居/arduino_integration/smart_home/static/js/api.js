function responseError(text, status) {
  let message = text || `HTTP ${status}`;
  try {
    const { detail } = JSON.parse(text);
    if (typeof detail === "string") message = detail;
    else if (Array.isArray(detail)) message = detail.map(item => item.msg || JSON.stringify(item)).join("; ");
    else if (detail?.message) message = detail.message;
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }
  const error = new Error(message);
  error.status = status;
  return error;
}

export function createApiClient({ fetchImpl = globalThis.fetch, timeoutMs = 15000, timers = globalThis } = {}) {
  async function request(path, options = {}, decode = response => response.json()) {
    const controller = new AbortController();
    const abort = () => controller.abort(options.signal.reason);
    if (options.signal?.aborted) abort();
    else options.signal?.addEventListener("abort", abort, { once: true });
    let timedOut = false;
    const timer = timers.setTimeout(() => { timedOut = true; controller.abort(); }, timeoutMs);
    try {
      const response = await fetchImpl(path, {
        ...options,
        headers: { ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }), ...options.headers },
        signal: controller.signal,
      });
      if (!response.ok) throw responseError(await response.text(), response.status);
      return await decode(response);
    } catch (error) {
      if (timedOut) throw new Error("请求超时，请重试");
      throw error;
    } finally {
      timers.clearTimeout(timer);
      options.signal?.removeEventListener("abort", abort);
    }
  }
  const api = (path, options) => request(path, options);
  api.frame = (options = {}) => request(`/api/camera/frame?t=${Date.now()}`, { ...options, cache: "no-store" }, response => response.blob());
  return api;
}
