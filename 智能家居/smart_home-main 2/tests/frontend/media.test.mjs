import test from "node:test";
import assert from "node:assert/strict";
import { MjpegDecoder, MjpegPlayer } from "../../static/js/media/mjpeg.js";
import { aspectMatches, drawOverlay, layoutDetections } from "../../static/js/media/overlay.js";
import { createDom } from "../../static/js/core/dom.js";
import { FakeDocument, createUrls } from "./helpers.mjs";

function packet(bytes) {
  return Buffer.concat([Buffer.from(`--frame\r\nContent-Type: image/jpeg\r\nContent-Length: ${bytes.length}\r\n\r\n`), bytes, Buffer.from("\r\n")]);
}
const tick = () => new Promise(setImmediate);
const image = () => ({ removeAttribute() { delete this.src; } });

test("decoder handles every byte boundary and multiple JPEGs per chunk", () => {
  const a = Buffer.from([255, 216, 0, 13, 10, 255, 217]);
  const b = Buffer.from("another-frame");
  const wire = Buffer.concat([packet(a), packet(b)]);
  for (let split = 0; split <= wire.length; split++) {
    const decoder = new MjpegDecoder();
    const frames = [...decoder.push(wire.subarray(0, split)), ...decoder.push(wire.subarray(split))];
    assert.deepEqual(frames.map(item => Buffer.from(item)), [a, b]);
  }
  const decoder = new MjpegDecoder();
  const frames = [];
  for (const byte of wire) frames.push(...decoder.push(Uint8Array.of(byte)));
  assert.deepEqual(frames.map(item => Buffer.from(item)), [a, b]);
});

test("decoder rejects missing lengths, oversized headers and huge frames", () => {
  for (const wire of [
    Buffer.from("--frame\r\nContent-Type: image/jpeg\r\n\r\n"),
    Buffer.from("--frame\r\nContent-Length: 9000000\r\n\r\n"),
    Buffer.alloc(9000, 65),
  ]) assert.throws(() => new MjpegDecoder().push(wire));
});

test("player uses one connection, paints new frames and releases resources on stop", async () => {
  let requests = 0, cancelled = 0, painted = 0, nextRead, signal;
  const urls = createUrls();
  class Image {
    naturalWidth = 640; naturalHeight = 480;
    set src(value) { this.value = value; queueMicrotask(() => this.onload?.()); }
  }
  const target = image();
  const fetchImpl = async (_, options) => {
    requests++; signal = options.signal;
    return {
      ok: true, headers: new Map([["content-type", "multipart/x-mixed-replace; boundary=frame"]]),
      body: { getReader: () => ({
        read: () => new Promise((resolve, reject) => { nextRead = resolve; signal.addEventListener("abort", () => reject(new Error("aborted")), { once: true }); }),
        cancel: async () => { cancelled++; },
      }) },
    };
  };
  const player = new MjpegPlayer(target, () => painted++, error => assert.fail(error.message), { fetchImpl, urls, ImageCtor: Image });
  player.start("/stream"); player.start("/stream");
  await tick();
  assert.equal(requests, 1);
  nextRead({ value: packet(Buffer.from("first")), done: false });
  await tick();
  nextRead({ value: packet(Buffer.from("second")), done: false });
  await tick();
  assert.equal(painted, 2);
  assert.equal(urls.owned.size, 1);
  player.stop();
  await tick();
  assert.equal(signal.aborted, true);
  assert.equal(cancelled, 1);
  assert.equal(urls.owned.size, 0);
  assert.equal(target.src, undefined);
  assert.equal(player.running, false);
});

test("closed or invalid upstream reports a reconnectable failure", async () => {
  for (const ok of [false, true]) {
    let error;
    const fetchImpl = async () => ({ ok, status: 503, headers: new Map([["content-type", "multipart/x-mixed-replace"]]),
      body: { getReader: () => ({ read: async () => ({ done: true }), cancel: async () => {} }) } });
    const player = new MjpegPlayer(image(), () => {}, value => { error = value; }, { fetchImpl, urls: createUrls() });
    player.start("/stream");
    await tick();
    assert.ok(error);
    assert.equal(player.controller, null);
  }
});

test("missing response headers time out and release the running flag", async () => {
  let signal;
  const failed = new Promise(resolve => {
    const player = new MjpegPlayer(image(), () => {}, resolve, {
      fetchImpl: async (_, options) => { signal = options.signal; return new Promise(() => {}); }, urls: createUrls(), connectTimeoutMs: 10,
    });
    player.start("/stream");
  });
  assert.match((await failed).message, /连接超时/);
  assert.equal(signal.aborted, true);
});

test("trickling incomplete frame data cannot avoid the complete-frame deadline", async () => {
  let reads = 0, player;
  const failure = new Promise(resolve => {
    player = new MjpegPlayer(image(), () => assert.fail("frame is incomplete"), resolve, {
      urls: createUrls(), frameTimeoutMs: 15,
      fetchImpl: async () => ({ ok: true, headers: new Map([["content-type", "multipart/x-mixed-replace"]]), body: { getReader: () => ({
        read: async () => {
          await new Promise(resolve => setTimeout(resolve, 2));
          return { done: false, value: reads++ === 0 ? Buffer.from("--frame\r\nContent-Length: 1000\r\n\r\n") : Buffer.from("x") };
        }, cancel: async () => {},
      }) } }),
    });
    player.start("/stream");
  });
  assert.match((await failure).message, /完整视频帧/);
  assert.equal(player.controller, null);
});

test("overlay keeps source coordinates, clamps boxes and rejects mismatched aspect ratios", () => {
  assert.equal(aspectMatches(640, 480, 320, 240), true);
  assert.equal(aspectMatches(640, 480, 640, 360), false);
  const result = { ready: true, image_width: 640, image_height: 480, detections: [
    { label: "person", confidence: 0.91, bbox: [-10, 20, 100, 200] },
    { label: "drone", confidence: 0.5, bbox: [600, 400, 700, 900] },
    { label: "bad", confidence: 0.5, bbox: [1, 2, 3] },
    { label: "flat", confidence: 0.5, bbox: [10, 10, 10, 50] },
  ] };
  const layout = layoutDetections(result, { width: 320, height: 240 });
  assert.equal(layout.viewBox, "0 0 640 480");
  assert.deepEqual(layout.boxes.map(box => [box.x, box.y, box.width, box.height, box.label]), [
    [0, 20, 100, 180, "人"], [600, 400, 40, 80, "无人机"],
  ]);
  assert.equal(layoutDetections(result, { width: 640, height: 360 }), null);
  assert.equal(layoutDetections({ ready: false }, { width: 640, height: 480 }), null);

  const dom = createDom(new FakeDocument());
  const svg = dom.svg("svg");
  drawOverlay(dom, svg, layout);
  assert.equal(svg.getAttribute("preserveAspectRatio"), "xMidYMid meet");
  assert.equal(svg.children.length, 4);
  assert.equal(svg.children[1].textContent, "人 91%");
  drawOverlay(dom, svg, null);
  assert.equal(svg.children.length, 0);
});
