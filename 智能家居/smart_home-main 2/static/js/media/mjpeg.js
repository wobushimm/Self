const MAX_BUFFER = 8 * 1024 * 1024;
const MAX_FRAME = 4 * 1024 * 1024;
const MAX_HEADER = 8192;

export class MjpegDecoder {
  constructor() { this.buffer = new Uint8Array(); this.length = null; }
  push(chunk) {
    if (this.buffer.length + chunk.length > MAX_BUFFER) throw new Error("视频帧缓冲过大");
    const joined = new Uint8Array(this.buffer.length + chunk.length);
    joined.set(this.buffer); joined.set(chunk, this.buffer.length); this.buffer = joined;
    const frames = [];
    while (true) {
      if (this.length === null) {
        let end = -1;
        for (let index = 0; index + 3 < this.buffer.length; index++) {
          if (this.buffer[index] === 13 && this.buffer[index + 1] === 10 && this.buffer[index + 2] === 13 && this.buffer[index + 3] === 10) { end = index; break; }
        }
        if (end < 0) {
          if (this.buffer.length > MAX_HEADER) throw new Error("无效的视频流响应头");
          break;
        }
        const header = new TextDecoder().decode(this.buffer.slice(0, end));
        const match = header.match(/content-length:\s*(\d+)/i);
        this.length = match ? Number(match[1]) : 0;
        if (!this.length || this.length > MAX_FRAME) throw new Error("视频帧长度无效");
        this.buffer = this.buffer.slice(end + 4);
      }
      if (this.buffer.length < this.length) break;
      frames.push(this.buffer.slice(0, this.length));
      this.buffer = this.buffer.slice(this.length);
      this.length = null;
    }
    return frames;
  }
}

export class MjpegPlayer {
  constructor(image, onFrame, onError, options = {}) {
    this.image = image; this.onFrame = onFrame; this.onError = onError;
    this.fetch = options.fetchImpl || ((...args) => globalThis.fetch(...args));
    this.timers = options.timers || globalThis;
    this.urls = options.urls || globalThis.URL;
    this.ImageCtor = options.ImageCtor || globalThis.Image;
    this.BlobCtor = options.BlobCtor || globalThis.Blob;
    this.connectTimeoutMs = options.connectTimeoutMs ?? 10000;
    this.frameTimeoutMs = options.frameTimeoutMs ?? 20000;
    this.controller = null; this.generation = 0; this.url = null; this.decodingUrl = null;
    this.decoding = false; this.pending = null; this.probe = null; this.connectTimer = null;
  }
  get running() { return Boolean(this.controller); }
  start(url) {
    if (this.controller) return;
    const controller = new AbortController();
    this.controller = controller;
    this.run(url, controller, ++this.generation);
  }
  stop() {
    this.generation += 1;
    this.controller?.abort(); this.controller = null;
    this.timers.clearTimeout(this.connectTimer); this.connectTimer = null;
    this.pending = null; this.decoding = false;
    if (this.probe) { this.probe.onload = null; this.probe.onerror = null; this.probe = null; }
    if (this.decodingUrl) this.urls.revokeObjectURL(this.decodingUrl);
    this.decodingUrl = null;
    this.image.removeAttribute("src");
    if (this.url) this.urls.revokeObjectURL(this.url);
    this.url = null;
  }
  paint(bytes, generation) {
    if (generation !== this.generation) return;
    if (this.decoding) { this.pending = bytes; return; }
    this.decoding = true;
    const url = this.urls.createObjectURL(new this.BlobCtor([bytes], { type: "image/jpeg" }));
    this.decodingUrl = url;
    const probe = new this.ImageCtor();
    this.probe = probe;
    probe.onload = () => {
      if (generation !== this.generation) return;
      const previous = this.url;
      this.url = url; this.decodingUrl = null; this.image.src = url;
      if (previous) this.urls.revokeObjectURL(previous);
      this.decoding = false; this.probe = null;
      this.onFrame(probe.naturalWidth, probe.naturalHeight);
      const pending = this.pending; this.pending = null;
      if (pending) this.paint(pending, generation);
    };
    probe.onerror = () => {
      if (generation !== this.generation) return;
      this.stop();
      this.onError(new Error("无法解码摄像头视频帧"));
    };
    probe.src = url;
  }
  async run(url, controller, generation) {
    let reader, connectTimer, connectTimedOut = false;
    try {
      const response = await Promise.race([
        this.fetch(url, { signal: controller.signal, cache: "no-store" }),
        new Promise((_, reject) => {
          connectTimer = this.connectTimer = this.timers.setTimeout(() => {
            connectTimedOut = true;
            controller.abort();
            reject(new Error("视频连接超时，稍后自动重连"));
          }, this.connectTimeoutMs);
        }),
      ]);
      this.timers.clearTimeout(connectTimer);
      if (this.connectTimer === connectTimer) this.connectTimer = null;
      if (!response.ok) throw new Error(`视频暂不可用（HTTP ${response.status}），稍后自动重连`);
      if (!response.headers.get("content-type")?.toLowerCase().startsWith("multipart/x-mixed-replace")) {
        throw new Error("视频流格式无效");
      }
      reader = response.body.getReader();
      const decoder = new MjpegDecoder();
      let lastCompleteFrameAt = Date.now();
      while (generation === this.generation) {
        let timer, result;
        try {
          result = await Promise.race([
            reader.read(),
            new Promise((_, reject) => {
              timer = this.timers.setTimeout(() => reject(new Error("长时间没有完整视频帧")),
                Math.max(1, this.frameTimeoutMs - (Date.now() - lastCompleteFrameAt)));
            }),
          ]);
        } finally { this.timers.clearTimeout(timer); }
        if (result.done) throw new Error("视频流已断开，稍后自动重连");
        const frames = decoder.push(result.value);
        if (frames.length) {
          lastCompleteFrameAt = Date.now();
          this.paint(frames[frames.length - 1], generation);
        }
      }
    } catch (error) {
      if (generation === this.generation && (!controller.signal.aborted || connectTimedOut)) {
        this.stop();
        this.onError(error);
      }
    } finally {
      this.timers.clearTimeout(connectTimer);
      if (reader) { try { await reader.cancel(); } catch { /* already closed */ } }
    }
  }
}
