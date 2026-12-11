import test from "node:test";
import assert from "node:assert/strict";
import { createDom } from "../../static/js/core/dom.js";
import { buildHistoryQuery, createRecordsPage, quickRange, temperatureScope, toIsoParam, toLocalInput, trendPoints } from "../../static/js/features/records/page.js";
import { FakeDocument, createUi, deferred, flush } from "./helpers.mjs";

test("local datetime inputs are converted to zoned ISO strings", () => {
  const local = "2026-11-18T08:30:00";
  assert.equal(toIsoParam(local), new Date(local).toISOString());
  assert.match(toIsoParam(local), /Z$/);
  assert.equal(toIsoParam(""), null);
  assert.throws(() => toIsoParam("not a date"));
  const date = new Date(2026, 0, 2, 3, 4, 5);
  assert.equal(toLocalInput(date), "2026-01-02T03:04:05");
  assert.equal(toLocalInput(null), "");
});

test("history queries carry limit, time range and entity", () => {
  const path = buildHistoryQuery({ start: "2026-11-18T08:00:00", end: "2026-11-18T09:00:00", entity: "sensor.indoor_temperature_raw" });
  const params = new URL(path, "http://local").searchParams;
  assert.equal(params.get("limit"), "100");
  assert.equal(params.get("start_time"), new Date("2026-11-18T08:00:00").toISOString());
  assert.equal(params.get("entity_id"), "sensor.indoor_temperature_raw");
  assert.equal(buildHistoryQuery(), "/api/history?limit=100");
  assert.throws(() => buildHistoryQuery({ start: "2026-11-18T09:00:00", end: "2026-11-18T08:00:00" }), /开始时间不能晚于结束时间/);
});

test("quick ranges and temperature scope labels", () => {
  const now = new Date(2026, 10, 18, 12, 0, 0);
  assert.equal(quickRange("1h", now).start.getTime(), now.getTime() - 3600_000);
  assert.equal(quickRange("today", now).start.getHours(), 0);
  assert.equal(quickRange("all", now).start, null);
  assert.equal(temperatureScope({ temperature_entity_id: "sensor.indoor_temperature_raw" }), "真实传感器温度");
  assert.equal(temperatureScope({ temperature_entity_id: "sensor.indoor_temperature" }), "温控温度（含演示）");
});

test("trend uses at most 200 numeric samples", () => {
  const samples = Array.from({ length: 260 }, (_, index) => ({ value: index % 7, created_at: new Date(Date.UTC(2026, 0, 1, 0, index)).toISOString() }));
  samples.push({ value: "bad", created_at: "2026-01-02T00:00:00Z" });
  const trend = trendPoints(samples);
  assert.equal(trend.count, 200);
  assert.ok(trend.coords.every(([x, y]) => x >= 24 && x <= 576 && y >= 24 && y <= 176));
  assert.equal(trendPoints([]), null);
});

function fixture(responder) {
  const document = new FakeDocument();
  const dom = createDom(document);
  const calls = [];
  const api = { get: path => { calls.push(path); return responder(path); } };
  const page = createRecordsPage({ dom, api, ui: createUi(), timeZone: "Asia/Shanghai" });
  return { page, calls, $: id => document.querySelector(`#${id}`) };
}

const PAYLOAD = {
  history: [{ entity_id: "lock.door_access", value: "locked", source: "gui", created_at: "2026-11-18T00:00:00Z" }],
  commands: [], face_logs: [],
  summary: { count: 12, temperature: { count: 2, min: 20, max: 22, avg: 21 }, temperature_entity_id: "sensor.indoor_temperature_raw" },
  temperature_history: [{ value: 20, created_at: "2026-11-18T00:00:00Z" }, { value: 22, created_at: "2026-11-18T00:01:00Z" }],
};

test("records page renders stats, tabs and empty states", async () => {
  const { page, $ } = fixture(async () => PAYLOAD);
  page.enter();
  await flush();
  assert.equal($("statMatched").textContent, "12 条");
  assert.match($("statTemperatureScope").textContent, /真实传感器温度/);
  assert.equal($("statTimezone").textContent, "Asia/Shanghai");
  assert.equal($("countHistory").textContent, "1");
  assert.match($("logList").children[0].textContent, /PC 门禁锁 · 已上锁/);
  const tab = $("logTabs").ownerDocument.createElement("button");
  tab.dataset.tab = "faces"; $("logTabs").append(tab);
  tab.click();
  assert.match($("logList").textContent, /没有门禁日志/);
});

test("invalid ranges and failed queries clear old results; stale responses are ignored", async () => {
  let gate = deferred();
  const { page, calls, $ } = fixture(path => (calls.length === 1 ? Promise.resolve(PAYLOAD) : gate.promise));
  page.enter();
  await flush();
  $("recordsStart").value = "2026-11-18T09:00:00"; $("recordsEnd").value = "2026-11-18T08:00:00";
  await page.query();
  assert.equal(page.state.data, null);
  assert.match($("recordsStatus").textContent, /开始时间不能晚于结束时间/);
  $("recordsStart").value = ""; $("recordsEnd").value = "";
  const stale = page.query();
  const fresh = page.query();
  gate.reject(Object.assign(new Error("服务器错误"), { status: 500 }));
  await Promise.all([stale, fresh]);
  assert.equal(page.state.data, null);
  assert.match($("logList").textContent, /查询失败/);
});
