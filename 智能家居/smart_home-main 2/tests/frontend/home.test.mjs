import test from "node:test";
import assert from "node:assert/strict";
import { createDom } from "../../static/js/core/dom.js";
import { createStore } from "../../static/js/core/store.js";
import { createCommandQueue } from "../../static/js/core/command-queue.js";
import { createHomePage } from "../../static/js/features/home/page.js";
import { FakeDocument, FakeTimers, createUi, flush } from "./helpers.mjs";

function fixture(access) {
  const document = new FakeDocument();
  const dom = createDom(document);
  const posts = [];
  const hardware = { adapter: { name: "arduino-uno-a", mode: "serial", available: true, dht_valid: true, capabilities: {} }, devices: {} };
  const api = {
    get: async path => (path === "/api/states" ? { states: { "lock.door_access": { value: access, attributes: {} } } } : hardware),
    post: async (path, body) => { posts.push([path, body]); return { ok: true }; },
  };
  const timers = new FakeTimers();
  const page = createHomePage({ dom, api, ui: createUi(), store: createStore({ pcOnline: true }), queue: createCommandQueue(), timers });
  return { page, posts, timers, $: id => document.querySelector(`#${id}`) };
}

test("locked PC access disables door buttons and explains the keypad bypass", async () => {
  const { page, $ } = fixture("locked");
  page.enter();
  await flush();
  assert.equal($("doorOpenBtn").disabled, true);
  assert.equal($("doorCloseBtn").disabled, true);
  assert.equal($("doorOpenBtn").title, "PC 门禁已上锁");
  assert.equal($("accessLockBtn").disabled, true);
  assert.equal($("accessUnlockBtn").disabled, false);
  assert.match($("doorNote").textContent, /实体键盘仍可本地开门/);
  assert.equal($("accessState").textContent, "已上锁");
  page.dispose();
});

test("unlocked access allows servo open/close and posts the right endpoints", async () => {
  const { page, posts, $ } = fixture("unlocked");
  page.enter();
  await flush();
  assert.equal($("doorOpenBtn").disabled, false);
  assert.equal($("accessUnlockBtn").disabled, true);
  $("doorOpenBtn").click();
  await flush();
  $("doorCloseBtn").click();
  await flush();
  $("accessLockBtn").click();
  await flush();
  assert.deepEqual(posts.map(([path]) => path), ["/api/services/lock/unlock", "/api/services/lock/lock", "/api/services/access/lock"]);
  page.dispose();
});

test("leaving the page stops polling", async () => {
  const { page, timers } = fixture("unlocked");
  page.enter();
  await flush();
  assert.ok(timers.size >= 1);
  page.leave();
  assert.equal(timers.size, 0);
});
