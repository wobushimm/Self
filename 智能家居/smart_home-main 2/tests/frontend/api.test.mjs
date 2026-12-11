import test from "node:test";
import assert from "node:assert/strict";
import { ApiError, classifyStatus, createApiClient, parseDetail } from "../../static/js/core/api.js";
import { FakeTimers, flush, jsonResponse } from "./helpers.mjs";

test("JSON bodies are encoded and FormData keeps the browser boundary header", async () => {
  const calls = [];
  const api = createApiClient({ fetchImpl: async (path, options) => { calls.push([path, options]); return jsonResponse({ ok: true }); } });
  await api.post("/api/services/fan/set", { power: "on" });
  const form = new FormData();
  form.append("mode", "face");
  await api.postForm("/api/camera/upload-analyze", form);
  assert.equal(calls[0][1].method, "POST");
  assert.equal(calls[0][1].body, JSON.stringify({ power: "on" }));
  assert.equal(calls[0][1].headers["Content-Type"], "application/json");
  assert.equal(calls[1][1].body, form);
  assert.equal(calls[1][1].headers["Content-Type"], undefined);
  assert.equal(calls[1][1].cache, "no-store");
});

test("HTTP errors are classified and translated", async () => {
  assert.equal(classifyStatus(409), "conflict");
  assert.equal(classifyStatus(503), "unavailable");
  assert.equal(classifyStatus(422), "validation");
  assert.equal(classifyStatus(500), "server");
  assert.equal(parseDetail(JSON.stringify({ detail: [{ msg: "bad" }] })), "bad");
  const api = createApiClient({ fetchImpl: async () => jsonResponse({ detail: "Door access is locked; PC door open/close is disabled" }, 409) });
  await assert.rejects(api.post("/api/services/lock/unlock"), error => {
    assert.ok(error instanceof ApiError);
    assert.equal(error.status, 409);
    assert.equal(error.kind, "conflict");
    assert.equal(error.uncertain, false);
    assert.match(error.message, /门禁已上锁/);
    return true;
  });
});

test("side-effect timeouts are uncertain and never retried", async () => {
  const timers = new FakeTimers();
  let calls = 0;
  const api = createApiClient({
    timers, timeoutMs: 100,
    fetchImpl: (_, { signal }) => { calls += 1; return new Promise((_, reject) => signal.addEventListener("abort", () => reject(Object.assign(new Error("x"), { name: "AbortError" })))); },
  });
  const pending = api.post("/api/services/light/set", { power: "on" });
  const outcome = assert.rejects(pending, error => error.kind === "timeout" && error.uncertain === true && /未确认/.test(error.message));
  await timers.advance(100);
  await outcome;
  await flush();
  assert.equal(calls, 1);
});

test("504 from a side-effect request and network failures are uncertain; reads are not", async () => {
  const api504 = createApiClient({ fetchImpl: async () => jsonResponse({ detail: "late" }, 504) });
  await assert.rejects(api504.post("/api/hardware/keypad/password", {}), error => error.uncertain && error.status === 504);
  let calls = 0;
  const offline = createApiClient({ fetchImpl: async () => { calls += 1; throw new TypeError("Failed to fetch"); } });
  await assert.rejects(offline.post("/api/services/fan/set", {}), error => error.kind === "network" && error.uncertain);
  await assert.rejects(offline.get("/api/states"), error => error.kind === "network" && !error.uncertain && error.message === "无法连接 PC 服务");
  assert.equal(calls, 2);
});

test("caller aborts surface as AbortError and clear the timeout", async () => {
  const timers = new FakeTimers();
  const controller = new AbortController();
  const api = createApiClient({
    timers,
    fetchImpl: (_, { signal }) => new Promise((_, reject) => signal.addEventListener("abort", () => reject(Object.assign(new Error("x"), { name: "AbortError" })))),
  });
  const pending = api.get("/api/states", { signal: controller.signal });
  controller.abort();
  await assert.rejects(pending, error => error.name === "AbortError" && error.kind === "aborted");
  assert.equal(timers.size, 0);
});

test("blob decoding is supported for camera frames", async () => {
  const api = createApiClient({ fetchImpl: async () => ({ ok: true, status: 200, blob: async () => "jpeg" }) });
  assert.equal(await api.blob("/api/camera/frame"), "jpeg");
});
