import test from "node:test";
import assert from "node:assert/strict";
import { createRouter, createScope, resolveRoute } from "../../static/js/core/lifecycle.js";
import { createCommandQueue } from "../../static/js/core/command-queue.js";
import { FakeDocument, FakeElement, FakeEvent, FakeTimers, deferred, flush } from "./helpers.mjs";

test("scope polling is serial and stops cleanly", async () => {
  const timers = new FakeTimers();
  const scope = createScope({ timers });
  let runs = 0, gate = deferred();
  scope.poll(async () => { runs += 1; await gate.promise; }, 100);
  await flush();
  assert.equal(runs, 1);
  await timers.advance(500);
  assert.equal(runs, 1, "next poll must wait for the running task");
  gate.resolve(); gate = deferred();
  await flush();
  await timers.advance(100);
  assert.equal(runs, 2);
  scope.stop();
  gate.resolve();
  await timers.advance(1000);
  assert.equal(runs, 2);
  assert.equal(timers.size, 0);
});

test("scope listeners are removed on stop", () => {
  const target = new FakeElement(new FakeDocument(), "button");
  const scope = createScope();
  let clicks = 0;
  scope.listen(target, "click", () => { clicks += 1; });
  target.click();
  scope.stop();
  target.click();
  assert.equal(clicks, 1);
});

test("routes resolve aliases and unknown names", () => {
  const pages = { home: 1, security: 1, people: 1, records: 1 };
  assert.equal(resolveRoute("#/dashboard", pages), "home");
  assert.equal(resolveRoute("#/camera", pages), "security");
  assert.equal(resolveRoute("#/faces", pages), "people");
  assert.equal(resolveRoute("#/history", pages), "records");
  assert.equal(resolveRoute("#/nope", pages), "home");
  assert.equal(resolveRoute("", pages), "home");
});

function routerFixture(hash) {
  const document = new FakeDocument();
  const window = new FakeElement(document, "window");
  window.location = { hash };
  window.history = { replaceState: (_, __, url) => { window.location.hash = url; } };
  const log = [];
  const pages = Object.fromEntries(["home", "security", "people", "records"].map(name => {
    const section = document.createElement("section");
    section.setAttribute("class", "page"); section.dataset.page = name;
    const link = document.createElement("a");
    link.dataset.route = name;
    document.body.append(section, link);
    return [name, { enter: () => log.push(`enter:${name}`), leave: () => log.push(`leave:${name}`), refresh: () => log.push(`refresh:${name}`), dispose: () => log.push(`dispose:${name}`) }];
  }));
  return { document, window, log, pages };
}

test("router rewrites legacy hashes and pauses on hidden/pagehide", () => {
  const { document, window, log, pages } = routerFixture("#/camera");
  const router = createRouter({ document, window, pages });
  router.init();
  assert.equal(window.location.hash, "#/security");
  assert.equal(router.currentPage(), "security");
  assert.equal(document.querySelectorAll("section").find(node => node.dataset.page === "security").hidden, false);
  assert.equal(document.querySelectorAll("section").find(node => node.dataset.page === "home").hidden, true);
  assert.equal(document.querySelectorAll("a").find(node => node.dataset.route === "security").getAttribute("aria-current"), "page");
  document.hidden = true; document.dispatchEvent(new FakeEvent("visibilitychange"));
  assert.equal(router.isRunning(), false);
  assert.equal(router.refresh(), undefined);
  document.hidden = false; document.dispatchEvent(new FakeEvent("visibilitychange"));
  window.dispatchEvent(new FakeEvent("pagehide"));
  window.dispatchEvent(new FakeEvent("pageshow"));
  window.location.hash = "#/records"; window.dispatchEvent(new FakeEvent("hashchange"));
  router.refresh();
  router.dispose();
  assert.deepEqual(log, [
    "enter:security", "leave:security", "enter:security", "leave:security", "enter:security",
    "leave:security", "enter:records", "refresh:records", "leave:records",
    "dispose:home", "dispose:security", "dispose:people", "dispose:records",
  ]);
});

test("command queue serializes per key and survives failures", async () => {
  const queue = createCommandQueue();
  const order = [];
  const first = deferred();
  const a = queue.run("light", async () => { order.push("a:start"); await first.promise; order.push("a:end"); throw new Error("x"); });
  const b = queue.run("light", async () => { order.push("b"); });
  const c = queue.run("fan", async () => { order.push("c"); });
  await c;
  assert.equal(queue.pending("light"), true);
  first.resolve();
  await assert.rejects(a);
  await b;
  assert.deepEqual(order, ["a:start", "c", "a:end", "b"]);
  await flush();
  assert.equal(queue.pending("light"), false);
});
