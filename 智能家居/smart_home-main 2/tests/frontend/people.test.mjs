import test from "node:test";
import assert from "node:assert/strict";
import { createDom } from "../../static/js/core/dom.js";
import { createStore } from "../../static/js/core/store.js";
import { createPeoplePage, photoProblem } from "../../static/js/features/people/page.js";
import { UNCONFIRMED, validatePasswords } from "../../static/js/features/people/keypad.js";
import { FakeDocument, FakeEvent, FakePlayer, FakeTimers, createUi, createUrls, deferred, flush } from "./helpers.mjs";

const READY = { adapter: { name: "arduino-uno-a", available: true, capabilities: { keypad_password_change: true } } };

function fixture({ hardware = READY, faces = [] } = {}) {
  const document = new FakeDocument();
  const dom = createDom(document);
  const ui = createUi();
  const urls = createUrls();
  const timers = new FakeTimers();
  const store = createStore({ hardware });
  const calls = { get: [], post: [], form: [], del: [], blob: [] };
  const gates = { post: [], form: [] };
  const api = {
    get: async path => {
      calls.get.push(path);
      if (path === "/api/camera/status") return { connected: true };
      if (path === "/api/access/faces") return { faces };
      throw new Error(`unexpected ${path}`);
    },
    post: (path, body) => { calls.post.push([path, body]); const gate = deferred(); gates.post.push(gate); return gate.promise; },
    postForm: (path, form) => { calls.form.push([path, form]); const gate = deferred(); gates.form.push(gate); return gate.promise; },
    del: async path => { calls.del.push(path); return { ok: true }; },
    blob: async path => { calls.blob.push(path); return new Blob(["jpeg"], { type: "image/jpeg" }); },
  };
  const page = createPeoplePage({ dom, api, ui, store, Player: FakePlayer, timers, urls, now: () => 1_700_000_000_000 });
  return { document, dom, ui, urls, timers, store, api, calls, gates, page, $: id => document.querySelector(`#${id}`) };
}

test("password validation keeps strings and leading zeros", () => {
  assert.equal(validatePasswords("012345", "000000", "000000"), null);
  assert.match(validatePasswords("12345", "000000", "000000"), /6 位数字/);
  assert.match(validatePasswords("123456", "000000", "000001"), /不一致/);
  assert.match(validatePasswords("12345a", "000000", "000000"), /6 位数字/);
});

test("keypad clears fields, suppresses duplicates and never stores the secret", async () => {
  const { page, calls, gates, store, ui, $ } = fixture();
  page.enter();
  await flush();
  assert.equal($("keypadSubmit").disabled, false);
  $("keypadOld").value = "012345"; $("keypadNew").value = "000111"; $("keypadConfirm").value = "000111";
  const first = page.keypad.submit(new FakeEvent("submit"));
  const second = page.keypad.submit(new FakeEvent("submit"));
  assert.equal(calls.post.length, 1);
  assert.deepEqual(calls.post[0], ["/api/hardware/keypad/password", { old_password: "012345", new_password: "000111" }]);
  assert.deepEqual(["keypadOld", "keypadNew", "keypadConfirm"].map(id => $(id).value), ["", "", ""]);
  assert.equal($("keypadSubmit").disabled, true);
  gates.post[0].resolve({ result: "succeeded" });
  await Promise.all([first, second]);
  assert.match($("keypadStatus").textContent, /已保存/);
  assert.ok(!JSON.stringify(store.get()).includes("000111"));
  assert.ok(!JSON.stringify(ui.toasts).includes("000111"));
});

test("keypad timeouts are reported as unconfirmed and leaving clears inputs", async () => {
  const { page, gates, $ } = fixture();
  page.enter();
  $("keypadOld").value = "123456"; $("keypadNew").value = "654321"; $("keypadConfirm").value = "654321";
  const pending = page.keypad.submit(new FakeEvent("submit"));
  gates.post[0].reject(Object.assign(new Error("等待超时"), { status: 504, uncertain: true }));
  await pending;
  assert.equal($("keypadStatus").textContent, UNCONFIRMED);
  $("keypadOld").value = "999999";
  page.leave();
  assert.equal($("keypadOld").value, "");
});

test("keypad is disabled without a capable A board", () => {
  const { page, $ } = fixture({ hardware: { adapter: { name: "offline", available: true } } });
  page.enter();
  assert.equal($("keypadSubmit").disabled, true);
  assert.match($("keypadStatus").textContent, /A 板/);
});

test("people list renders names as text and deletes only after confirmation", async () => {
  const faces = [{ id: 7, person_name: "<img src=x onerror=alert(1)>", role: "Resident", created_at: "2026-11-18T00:00:00Z" }];
  const { page, calls, ui, $ } = fixture({ faces });
  page.enter();
  await flush();
  const item = $("peopleList").children[0];
  assert.equal(item.querySelector("strong").textContent, faces[0].person_name);
  assert.equal($("peopleCount").textContent, "1 人");
  ui.confirmAnswer = false;
  await page.remove(faces[0]);
  assert.equal(calls.del.length, 0);
  ui.confirmAnswer = true;
  await page.remove(faces[0]);
  assert.deepEqual(calls.del, ["/api/access/faces/7"]);
  assert.match(ui.confirms[0].message, /人脸特征数据和注册照片/);
  assert.equal(calls.get.filter(path => path === "/api/access/faces").length, 2);
});

test("capture, duplicate-submit guard and Object URL lifecycle", async () => {
  FakePlayer.instances.length = 0;
  const { page, calls, gates, urls, timers, $ } = fixture();
  page.enter();
  await flush();
  const player = FakePlayer.instances.at(-1);
  assert.equal(player.running, true, "camera source starts one preview");
  player.frame();
  await page.capture();
  assert.equal(calls.blob.length, 1);
  assert.equal(page.pending.origin, "camera");
  assert.equal(urls.owned.size, 1);
  $("personNameInput").value = "Alice";
  const first = page.register(new FakeEvent("submit"));
  const second = page.register(new FakeEvent("submit"));
  assert.equal(calls.form.length, 1);
  assert.equal(calls.form[0][1].get("person_name"), "Alice");
  assert.equal(calls.form[0][1].get("role"), "Resident");
  gates.form[0].resolve({ person: { person_name: "Alice" } });
  await Promise.all([first, second]);
  assert.equal(page.pending, null);
  assert.equal(urls.owned.size, 0);

  await page.capture();
  assert.equal(urls.owned.size, 1);
  page.leave();
  assert.equal(urls.owned.size, 0, "leaving revokes the preview URL");
  assert.equal(player.running, false, "leaving stops the stream");
  assert.ok(page.pending, "pending photo survives page switches");
  page.enter();
  assert.equal(urls.owned.size, 1, "entering recreates the preview URL");
  page.setSource("file");
  assert.equal(player.running, false, "file source never keeps the camera open");
  await timers.advance(10_000);
  assert.equal(player.running, false);
  page.dispose();
});

test("photo validation rejects unsupported files", () => {
  assert.match(photoProblem(null), /请先/);
  assert.match(photoProblem({ type: "image/gif", size: 10 }), /JPEG/);
  assert.match(photoProblem({ type: "image/png", size: 11 * 1024 * 1024 }), /10 MiB/);
  assert.equal(photoProblem({ type: "image/jpeg", size: 1000 }), null);
});
