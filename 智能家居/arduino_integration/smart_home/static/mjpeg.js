/* Bounded MJPEG decoding over one fetch connection, with explicit cancellation. */
class MjpegDecoder {
  constructor() { this.buffer = new Uint8Array(); this.length = null; }
  push(chunk) {
    if (this.buffer.length + chunk.length > 8 * 1024 * 1024) throw new Error("视频帧缓冲过大");
    const joined = new Uint8Array(this.buffer.length + chunk.length);
    joined.set(this.buffer); joined.set(chunk, this.buffer.length); this.buffer = joined;
    const frames = [];
    while (true) {
      if (this.length === null) {
        let end = -1;
        for (let i = 0; i + 3 < this.buffer.length; i++) {
          if (this.buffer[i] === 13 && this.buffer[i + 1] === 10 && this.buffer[i + 2] === 13 && this.buffer[i + 3] === 10) { end = i; break; }
        }
        if (end < 0) {
          if (this.buffer.length > 8192) throw new Error("无效的视频流响应头");
          break;
        }
        const header = new TextDecoder().decode(this.buffer.slice(0, end));
        const match = header.match(/content-length:\s*(\d+)/i);
        this.length = match ? Number(match[1]) : 0;
        if (!this.length || this.length > 4 * 1024 * 1024) throw new Error("视频帧长度无效");
        this.buffer = this.buffer.slice(end + 4);
      }
      if (this.buffer.length < this.length) break;
      frames.push(this.buffer.slice(0, this.length));
      this.buffer = this.buffer.slice(this.length); this.length = null;
    }
    return frames;
  }
}

class MjpegPlayer {
  constructor(image, onFrame, onError, options = {}) {
    this.image = image; this.onFrame = onFrame; this.onError = onError;
    this.controller = null; this.generation = 0; this.url = null; this.decoding = false; this.pending = null;
    this.connectTimeoutMs = options.connectTimeoutMs ?? 10000;
    this.frameTimeoutMs = options.frameTimeoutMs ?? 10000;
    this.connectTimer = null;
  }
  start(url) {
    if (this.controller) return;
    const controller = new AbortController();
    this.controller = controller;
    this.run(url, controller, ++this.generation);
  }
  stop() {
    this.generation += 1;
    this.controller?.abort(); this.controller = null;
    clearTimeout(this.connectTimer); this.connectTimer = null;
    this.pending = null; this.decoding = false;
    if (this.probe) { this.probe.onload = null; this.probe.onerror = null; this.probe.removeAttribute("src"); this.probe = null; }
    if (this.decodingUrl) URL.revokeObjectURL(this.decodingUrl);
    this.decodingUrl = null;
    this.image.removeAttribute("src");
    if (this.url) URL.revokeObjectURL(this.url);
    this.url = null;
  }
  paint(bytes, generation) {
    if (generation !== this.generation) return;
    if (this.decoding) { this.pending = bytes; return; } // Drop backlog; retain only the newest frame.
    this.decoding = true;
    const url = URL.createObjectURL(new Blob([bytes], { type: "image/jpeg" }));
    this.decodingUrl = url;
    const probe = new Image(); this.probe = probe;
    probe.onload = () => {
      if (generation !== this.generation) return;
      const previous = this.url;
      this.url = url; this.decodingUrl = null; this.image.src = url;
      if (previous) URL.revokeObjectURL(previous);
      this.decoding = false; this.probe = null;
      this.onFrame(probe.naturalWidth, probe.naturalHeight);
      const pending = this.pending; this.pending = null;
      if (pending) this.paint(pending, generation);
    };
    probe.onerror = () => {
      if (generation !== this.generation) return;
      this.stop(); this.onError(new Error("无法解码摄像头视频帧"));
    };
    probe.src = url;
  }
  async run(url, controller, generation) {
    let reader;
    let connectTimedOut = false;
    let connectTimer;
    try {
      const response = await Promise.race([
        fetch(url, { signal: controller.signal, cache: "no-store" }),
        new Promise((_, reject) => {
          connectTimer = this.connectTimer = setTimeout(() => {
            connectTimedOut = true;
            controller.abort();
            reject(new Error("视频连接超时，正在重连"));
          }, this.connectTimeoutMs);
        }),
      ]);
      clearTimeout(connectTimer);
      if (this.connectTimer === connectTimer) this.connectTimer = null;
      if (!response.ok) throw new Error(`摄像头视频暂不可用，正在重连（HTTP ${response.status}）`);
      if (!response.headers.get("content-type")?.toLowerCase().startsWith("multipart/x-mixed-replace")) {
        throw new Error("视频流不可用，请检查香橙派服务是否已更新");
      }
      reader = response.body.getReader();
      const decoder = new MjpegDecoder();
      let lastCompleteFrameAt = Date.now();
      while (generation === this.generation) {
        let timer;
        let result;
        try {
          result = await Promise.race([
            reader.read(),
            new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("视频帧超时")), Math.max(1, this.frameTimeoutMs - (Date.now() - lastCompleteFrameAt))); }),
          ]);
        } finally { clearTimeout(timer); }
        if (result.done) throw new Error("视频流已断开，正在重连");
        const frames = decoder.push(result.value);
        if (frames.length) {
          lastCompleteFrameAt = Date.now();
          this.paint(frames[frames.length - 1], generation);
        }
      }
    } catch (error) {
      if (generation === this.generation && (!controller.signal.aborted || connectTimedOut)) {
        this.stop(); this.onError(error);
      }
    } finally {
      clearTimeout(connectTimer);
      if (reader) { try { await reader.cancel(); } catch (_) { /* already disconnected */ } }
    }
  }
}
globalThis.MjpegDecoder = MjpegDecoder;
globalThis.MjpegPlayer = MjpegPlayer;
