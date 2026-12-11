import { createScope } from "../../core/lifecycle.js";
import { setBusy, setText, setTone } from "../../core/dom.js";
import {
  entityLabel, formatCommandPayload, formatDateTime, formatDecision, formatFaceMessage, formatNumber, formatSource,
  formatTime, formatValue, percent,
} from "../../core/format.js";

export const LIST_LIMIT = 100;
export const TREND_LIMIT = 200;
const RAW_TEMPERATURE = "sensor.indoor_temperature_raw";

const pad = value => String(value).padStart(2, "0");

export function toLocalInput(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

export function toIsoParam(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) throw new Error("时间格式无效");
  return date.toISOString();
}

export function quickRange(range, now = new Date()) {
  const end = new Date(now.getTime());
  if (range === "1h") return { start: new Date(end.getTime() - 3600 * 1000), end };
  if (range === "today") {
    const start = new Date(end.getTime());
    start.setHours(0, 0, 0, 0);
    return { start, end };
  }
  if (range === "7d") return { start: new Date(end.getTime() - 7 * 86400 * 1000), end };
  return { start: null, end: null };
}

export function buildHistoryQuery({ start = "", end = "", entity = "" } = {}) {
  const startIso = toIsoParam(start), endIso = toIsoParam(end);
  if (startIso && endIso && new Date(startIso) > new Date(endIso)) throw new Error("开始时间不能晚于结束时间");
  const params = new URLSearchParams({ limit: String(LIST_LIMIT) });
  if (startIso) params.set("start_time", startIso);
  if (endIso) params.set("end_time", endIso);
  if (entity) params.set("entity_id", entity);
  return `/api/history?${params}`;
}

export function temperatureScope(summary) {
  return summary?.temperature_entity_id === RAW_TEMPERATURE ? "真实传感器温度" : "温控温度（含演示）";
}

export function temperatureStat(summary) {
  const temp = summary?.temperature;
  if (!temp?.count) return "无温度样本";
  return `${formatNumber(temp.min)}～${formatNumber(temp.max)}℃ · 均 ${formatNumber(temp.avg)}℃`;
}

export function trendPoints(samples, { width = 600, height = 200, pad: inset = 24 } = {}) {
  const points = (samples || [])
    .map(sample => ({ value: Number(sample.value), time: new Date(sample.created_at).getTime() }))
    .filter(point => Number.isFinite(point.value) && Number.isFinite(point.time))
    .slice(-TREND_LIMIT);
  if (!points.length) return null;
  let min = Math.min(...points.map(point => point.value)), max = Math.max(...points.map(point => point.value));
  if (min === max) { min -= 1; max += 1; }
  const first = points[0].time, last = points[points.length - 1].time, span = last - first || 1;
  const x = point => (points.length === 1 ? width / 2 : inset + ((point.time - first) / span) * (width - inset * 2));
  const y = point => inset + (1 - (point.value - min) / (max - min)) * (height - inset * 2);
  return { min, max, first, last, count: points.length, coords: points.map(point => [x(point), y(point)]) };
}

export function createRecordsPage({ dom, api, ui, timers = globalThis, timeZone }) {
  const $ = dom.$;
  const el = {
    ranges: $("#rangeButtons"), form: $("#recordsForm"), start: $("#recordsStart"), end: $("#recordsEnd"), entity: $("#recordsEntity"),
    submit: $("#recordsSubmit"), reset: $("#recordsReset"), status: $("#recordsStatus"), matched: $("#statMatched"),
    temperature: $("#statTemperature"), temperatureScope: $("#statTemperatureScope"), shown: $("#statShown"),
    timezone: $("#statTimezone"), trendCaption: $("#trendCaption"), trend: $("#trendChart"), tabs: $("#logTabs"),
    list: $("#logList"), counts: { history: $("#countHistory"), commands: $("#countCommands"), faces: $("#countFaces") },
  };
  const zone = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || "本地";
  const bindings = createScope();
  let scope = null, token = 0, data = null, error = null, loading = false, tab = "history", range = "all";

  function status(text, tone = "muted") {
    setTone(el.status, "status-line", tone);
    setText(el.status, text);
  }

  function setRange(next) {
    range = next;
    el.ranges?.querySelectorAll("button[data-range]").forEach(button => button.classList.toggle("active", button.dataset.range === range));
  }

  function applyRange(next) {
    const { start, end } = quickRange(next);
    el.start.value = toLocalInput(start);
    el.end.value = toLocalInput(end);
    setRange(next);
  }

  function renderStats() {
    const summary = data?.summary;
    setText(el.matched, data ? `${summary?.count ?? 0} 条` : "—");
    setText(el.temperature, data ? temperatureStat(summary) : "—");
    setText(el.temperatureScope, `口径：${temperatureScope(summary)}`);
    setText(el.shown, data ? `${data.history.length} / ${data.commands.length} / ${data.face_logs.length}` : "—");
    setText(el.timezone, zone);
    for (const [key, list] of [["history", data?.history], ["commands", data?.commands], ["faces", data?.face_logs]]) {
      setText(el.counts[key], String(list?.length ?? 0));
    }
  }

  function renderTrend() {
    const samples = data?.temperature_history || [];
    const scopeText = temperatureScope(data?.summary);
    setText(el.trendCaption, `${scopeText} · 最多 ${TREND_LIMIT} 个样本`);
    if (error || loading || !data) {
      el.trend.replaceChildren(dom.h("p", { class: "empty", text: error ? "查询失败，无法显示趋势" : loading ? "正在加载趋势…" : "等待查询" }));
      return;
    }
    const width = 600, height = 200, inset = 24;
    const trend = trendPoints(samples, { width, height, pad: inset });
    if (!trend) {
      el.trend.replaceChildren(dom.h("p", { class: "empty", text: "当前筛选范围没有温度样本" }));
      return;
    }
    const line = trend.coords.map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    const [firstX] = trend.coords[0], [lastX] = trend.coords[trend.coords.length - 1];
    const area = `${line} L${lastX.toFixed(1)},${height - inset} L${firstX.toFixed(1)},${height - inset} Z`;
    const chart = dom.svg("svg", { viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: "none", role: "img",
      "aria-label": `${scopeText}趋势，${trend.count} 个样本` },
    dom.svg("line", { class: "trend-grid", x1: inset, x2: width - inset, y1: inset, y2: inset }),
    dom.svg("line", { class: "trend-grid", x1: inset, x2: width - inset, y1: height / 2, y2: height / 2 }),
    dom.svg("line", { class: "trend-grid", x1: inset, x2: width - inset, y1: height - inset, y2: height - inset }),
    dom.svg("path", { class: "trend-area", d: area }),
    dom.svg("path", { class: "trend-line", d: line }));
    const labels = dom.h("div", { class: "trend-labels" },
      dom.h("span", { text: `${formatTime(trend.first)}` }),
      dom.h("span", { text: `最低 ${formatNumber(trend.min)}℃ · 最高 ${formatNumber(trend.max)}℃ · ${trend.count} 个样本` }),
      dom.h("span", { text: `${formatTime(trend.last)}` }));
    el.trend.replaceChildren(chart, labels);
  }

  function item(title, time, detail, tone) {
    return dom.h("li", { class: "log-item" },
      dom.h("strong", { class: tone ? `tone-text-${tone}` : undefined, text: title }),
      dom.h("time", { datetime: time || undefined, text: formatDateTime(time) }),
      detail && dom.h("p", { text: detail }));
  }

  function rows() {
    if (tab === "commands") {
      return data.commands.map(command => item(
        `${entityLabel(command.entity_id)} · ${formatCommandPayload(command.command, command.payload || {}, command.entity_id)}`,
        command.created_at, `来源：${formatSource(command.source)}`));
    }
    if (tab === "faces") {
      return data.face_logs.map(log => item(
        `${log.person_name || log.name_hint || "陌生人"} · ${formatDecision(log.decision)}`,
        log.created_at,
        `${formatFaceMessage(log.message || "")}${log.similarity == null ? "" : ` · 相似度 ${percent(log.similarity)} / 阈值 ${percent(log.threshold)}`}`,
        log.authorized ? "success" : "danger"));
    }
    return data.history.map(entry => item(
      `${entityLabel(entry.entity_id)} · ${formatValue(entry.entity_id, entry.value)}`,
      entry.created_at, `来源：${formatSource(entry.source)}`));
  }

  const EMPTY = {
    history: "当前筛选范围没有状态记录",
    commands: "当前筛选范围没有控制命令",
    faces: "当前筛选范围没有门禁日志",
  };

  function renderList() {
    el.tabs?.querySelectorAll("button[data-tab]").forEach(button => {
      const active = button.dataset.tab === tab;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
    if (error) {
      el.list.replaceChildren(dom.h("li", { class: "empty tone-text-danger" }, `查询失败：${error.message}`));
      return;
    }
    if (loading && !data) {
      el.list.replaceChildren(dom.h("li", { class: "empty" }, "正在加载记录…"));
      return;
    }
    if (!data) {
      el.list.replaceChildren(dom.h("li", { class: "empty" }, "等待查询"));
      return;
    }
    const children = rows();
    el.list.replaceChildren(...(children.length ? children : [dom.h("li", { class: "empty" }, EMPTY[tab])]));
  }

  function render() {
    renderStats(); renderTrend(); renderList();
    el.submit.disabled = loading;
    setBusy(el.submit, loading);
  }

  async function query() {
    const active = scope;
    if (!active?.active) return;
    let path;
    try {
      path = buildHistoryQuery({ start: el.start.value, end: el.end.value, entity: el.entity.value });
    } catch (problem) {
      token += 1; data = null; error = problem; loading = false;
      status(problem.message, "danger");
      render();
      return;
    }
    const current = ++token;
    loading = true; error = null;
    status("正在查询…", "info");
    render();
    try {
      const payload = await api.get(path, { signal: active.signal });
      if (scope !== active || !active.active || current !== token) return;
      data = {
        history: payload.history || [], commands: payload.commands || [], face_logs: payload.face_logs || [],
        summary: payload.summary || {}, temperature_history: payload.temperature_history || [],
      };
      const label = el.entity.value ? entityLabel(el.entity.value) : "全部对象";
      status(`已查询 ${label} · ${formatTime(Date.now())}`, "success");
    } catch (problem) {
      if (scope !== active || !active.active || current !== token || problem.name === "AbortError") return;
      data = null; error = problem;
      status(`查询失败：${problem.message}`, "danger");
    } finally {
      if (scope === active && active.active && current === token) { loading = false; render(); }
    }
  }

  function reset() {
    el.entity.value = "";
    tab = "history";
    applyRange("all");
    return query();
  }

  bindings.listen(el.ranges, "click", event => {
    const button = event.target.closest?.("button[data-range]");
    if (!button) return;
    applyRange(button.dataset.range);
    ui.run(query);
  });
  bindings.listen(el.form, "submit", event => { event.preventDefault(); ui.run(query); });
  bindings.listen(el.start, "change", () => setRange(null));
  bindings.listen(el.end, "change", () => setRange(null));
  bindings.listen(el.reset, "click", () => ui.run(reset));
  bindings.listen(el.tabs, "click", event => {
    const button = event.target.closest?.("button[data-tab]");
    if (!button) return;
    tab = button.dataset.tab;
    renderList();
  });

  function leave() {
    scope?.stop(); scope = null; token += 1;
    if (loading) { loading = false; render(); }
  }
  return {
    refresh: () => scope?.run(query),
    enter() {
      leave();
      scope = createScope({ timers });
      if (range && range !== "all") applyRange(range);
      render();
      scope.run(query);
    },
    leave,
    dispose() { leave(); bindings.stop(); },
    query, reset, applyRange,
    get state() { return { data, error, loading, tab }; },
  };
}
