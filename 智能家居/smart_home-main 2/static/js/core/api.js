import { translateError } from "./format.js";

const SIDE_EFFECT_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export class ApiError extends Error {
  constructor(message, { status = 0, kind = "unknown", detail = null, uncertain = false } = {}) {
    super(message);
    this.name = kind === "aborted" ? "AbortError" : "ApiError";
    Object.assign(this, { status, kind, detail, uncertain });
  }
}

export function classifyStatus(status) {
  if (status === 400 || status === 413 || status === 422) return "validation";
  if (status === 404) return "not_found";
  if (status === 409) return "conflict";
  if (status === 503) return "unavailable";
  if (status === 504) return "timeout";
  return status >= 500 ? "server" : "http";
}

export function parseDetail(text) {
  try {
    const { detail } = JSON.parse(text);
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) return detail.map(item => item?.msg || JSON.stringify(item)).join("；");
    if (detail?.message) return String(detail.message);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }
  return text ? String(text).slice(0, 300) : "";
}

function responseError(text, status, sideEffect) {
  const kind = classifyStatus(status);
  const detail = parseDetail(text);
  const uncertain = sideEffect && kind === "timeout";
  const message = uncertain ? "等待超时：操作结果未确认，请刷新核对后再决定是否重试" : translateError(detail, status);
  return new ApiError(message, { status, kind, detail, uncertain });
}

export function createApiClient({ fetchImpl = globalThis.fetch?.bind(globalThis), timeoutMs = 15000, timers = globalThis } = {}) {
  async function request(path, { method = "GET", body, signal, headers = {}, decode = "json", timeout = timeoutMs } = {}) {
    const sideEffect = SIDE_EFFECT_METHODS.has(method);
    const controller = new AbortController();
    const abort = () => controller.abort(signal.reason);
    if (signal?.aborted) abort();
    else signal?.addEventListener("abort", abort, { once: true });
    let timedOut = false;
    const timer = timers.setTimeout(() => { timedOut = true; controller.abort(); }, timeout);
    const isForm = typeof FormData !== "undefined" && body instanceof FormData;
    const payload = body === undefined || isForm || typeof body === "string" ? body : JSON.stringify(body);
    try {
      const response = await fetchImpl(path, {
        method, body: payload, cache: "no-store", signal: controller.signal,
        headers: { ...(payload !== undefined && !isForm ? { "Content-Type": "application/json" } : {}), ...headers },
      });
      if (!response.ok) throw responseError(await response.text(), response.status, sideEffect);
      return decode === "blob" ? await response.blob() : await response.json();
    } catch (error) {
      if (timedOut) {
        throw new ApiError(sideEffect ? "等待超时：操作结果未确认，请刷新核对后再决定是否重试" : "读取超时，请稍后刷新",
          { kind: "timeout", uncertain: sideEffect });
      }
      if (error instanceof ApiError) throw error;
      if (signal?.aborted || error?.name === "AbortError") throw new ApiError("请求已取消", { kind: "aborted" });
      if (error instanceof SyntaxError) throw new ApiError("服务器返回了无法解析的数据", { kind: "server" });
      throw new ApiError(sideEffect ? "网络中断：操作结果未确认，请刷新核对" : "无法连接 PC 服务",
        { kind: "network", uncertain: sideEffect });
    } finally {
      timers.clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
    }
  }
  return {
    request,
    get: (path, options = {}) => request(path, options),
    post: (path, body = {}, options = {}) => request(path, { ...options, method: "POST", body }),
    postForm: (path, form, options = {}) => request(path, { ...options, method: "POST", body: form }),
    del: (path, options = {}) => request(path, { ...options, method: "DELETE" }),
    blob: (path, options = {}) => request(path, { ...options, decode: "blob" }),
  };
}
