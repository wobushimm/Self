import test from "node:test";
import assert from "node:assert/strict";
import { createDom } from "../../static/js/core/dom.js";
import { createStore } from "../../static/js/core/store.js";
import { createSecurityPage, doorOutcome } from "../../static/js/features/security/page.js";
import { FakeDocument, FakePlayer, FakeTimers, createUi, deferred, flush } from "./helpers.mjs";

function fixture() {
  FakePlayer.instances.length = 0;
  const document = new FakeDocument();
  const dom = createDom(document);
  const posts = [], gates = [];
  let detections = { ready: true, image_width: 640, image_height: 480, max_age_seconds: 15, detections: [{ label: "person", confidence: 0.9, bbox: [10, 10, 100, 100] }] };
  const api = {
    get: async path => (path === "/api/camera/status" ? { connected: true, last_frame_at: "2026-11-18T00:00:00Z" } : detections),
    post: (path, body) => { posts.push([path, body]); const gate = deferred(); gates.push(gate); return gate.promise; },
  };
  const timers = new FakeTimers();
  const page = createSecurityPage({ dom, api, ui: createUi(), store: createStore(), Player: FakePlayer, timers, now: () => timers.now });
  return { page, posts, gates, timers, player: FakePlayer.instances[0], setDetections: value => { detections = value; }, $: id => document.querySelector(`#${id}`) };
}

test("door outcome text distinguishes the PC access lock", () => {
  assert.match(doorOutcome({ authorized: true, access_locked: true })[0], /PC 门禁已上锁/);
  assert.match(doorOutcome({ authorized: true, lock_changed: true })[0], /未验证门位/);
  assert.equal(doorOutcome({ authorized: false })[0], "未发送开门指令");
});

test("single MJPEG connection, detection boxes and clean leave", async () => {
  const { page, player, timers, $ } = fixture();
  page.enter();
  await timers.advance(1000);
  assert.equal(player.starts, 1);
  player.frame(320, 240);
  await timers.advance(600);
  assert.equal($("liveOverlay").children.length, 2);
  await timers.advance(3000);
  assert.equal(player.starts, 1, "only one stream connection while running");
  page.leave();
  assert.equal(player.running, false);
  assert.equal($("liveOverlay").children.length, 0);
  assert.equal(timers.size, 0);
});

test("manual face recognition is single-flight and shows the access lock", async () => {
  const { page, player, posts, gates, timers, $ } = fixture();
  page.enter();
  await timers.advance(1000);
  player.frame();
  const first = page.recognize();
  const second = page.recognize();
  assert.equal(posts.length, 1);
  assert.deepEqual(posts[0], ["/api/camera/analyze", { mode: "face" }]);
  assert.equal($("faceRecognizeBtn").disabled, true);
  assert.equal(player.running, true, "video keeps playing during recognition");
  gates[0].resolve({ mode: "face", file_url: "/uploads/a.jpg", face_access: { captured_at: "2026-11-18T00:00:00Z", result: {
    authorized: true, access_locked: true, person_name: "Alice", similarity: 0.8, threshold: 0.5, message: "Access granted, but PC door access lock is active",
  } } });
  await Promise.all([first, second]);
  await flush();
  assert.match($("recognitionResult").textContent, /Alice/);
  assert.match($("recognitionResult").textContent, /PC 门禁已上锁/);
  assert.match($("recognitionResult").textContent, /阈值 50%/);
  page.dispose();
});
