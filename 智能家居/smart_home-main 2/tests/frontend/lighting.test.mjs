import test from "node:test";
import assert from "node:assert/strict";
import { createCommandQueue } from "../../static/js/core/command-queue.js";
import { createLighting, resolveOnLevel } from "../../static/js/features/home/lighting.js";
import { FakeTimers, deferred, flush } from "./helpers.mjs";

function fixture() {
  const timers = new FakeTimers();
  const calls = [], gates = [];
  const api = { post: (path, body) => { const gate = deferred(); calls.push([path, body]); gates.push(gate); return gate.promise; } };
  const submitted = [];
  const lighting = createLighting({ api, queue: createCommandQueue(), timers, onSubmitted: async message => submitted.push(message) });
  return { timers, calls, gates, submitted, lighting };
}

test("turning on from 0% uses the remembered level or 80%", () => {
  assert.equal(resolveOnLevel(0, 35), 35);
  assert.equal(resolveOnLevel(0, 0), 80);
  assert.equal(resolveOnLevel(60, 35), 60);
  assert.equal(resolveOnLevel(140), 100);
});

test("slider changes are debounced by 220 ms and 0 -> non-zero turns the light on", async () => {
  const { timers, calls, gates, lighting } = fixture();
  lighting.slide(10); lighting.slide(20); lighting.slide(45);
  await timers.advance(219);
  assert.equal(calls.length, 0);
  await timers.advance(1);
  assert.deepEqual(calls, [["/api/services/light/set", { power: "on", brightness: 45 }]]);
  gates[0].resolve({});
  await flush();
  lighting.slide(0);
  await timers.advance(220);
  assert.deepEqual(calls[1][1], { power: "off", brightness: 0 });
});

test("off command wins over stale brightness callbacks and blocks re-lighting", async () => {
  const { timers, calls, gates, submitted, lighting } = fixture();
  lighting.slide(70);
  await timers.advance(220);
  const off = lighting.setPower("off", 70);
  await flush();
  assert.equal(calls.length, 1, "off waits for the in-flight brightness command");
  assert.equal(lighting.slide(90), false, "slider is blocked while off is pending");
  gates[0].resolve({});
  await flush();
  assert.deepEqual(calls[1][1], { power: "off", brightness: 70 });
  assert.deepEqual(submitted, [], "stale brightness callback is ignored");
  gates[1].resolve({});
  assert.equal(await off, true);
  await timers.advance(1000);
  assert.equal(calls.length, 2, "no old brightness command is re-sent");
  assert.match(submitted[0], /关灯/);
});

test("restoreAuto cancels a pending debounce", async () => {
  const { timers, calls, gates, lighting } = fixture();
  lighting.slide(30);
  const restore = lighting.restoreAuto();
  await flush();
  gates[0].resolve({});
  await restore;
  await timers.advance(500);
  assert.deepEqual(calls.map(([path]) => path), ["/api/hardware/automation/light"]);
});
