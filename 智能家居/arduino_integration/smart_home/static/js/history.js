import { createScope } from "./lifecycle.js";
import { labels, translateValue, translateSource, translateCommand, translateCommandPayload,
         translateDecision, translateFaceMessage, formatTimestamp, escapeHtml } from "./format.js";

export function createHistoryController({ document, api, ui, timers = globalThis }) {
  const bindings = createScope();
  let scope = null, historyRequestToken = 0;
  async function refreshHistory() {
    const active = scope, token = ++historyRequestToken;
    if (!active?.active) return;
    const start = document.querySelector("#historyStart").value;
    const end = document.querySelector("#historyEnd").value;
    if (start && end && new Date(start) > new Date(end)) {
      clearHistoryResults("开始时间不能晚于结束时间，请重新选择");
      throw new Error("开始时间不能晚于结束时间");
    }
    const params = new URLSearchParams({ limit: "100" });
    if (start) params.set("start_time", new Date(start).toISOString());
    if (end) params.set("end_time", new Date(end).toISOString());
    const entity = document.querySelector("#historyEntity").value;
    if (entity) params.set("entity_id", entity);
    document.querySelector("#historySummary").textContent = "正在查询…";
    let data;
    try {
      data = await api(`/api/history?${params}`, { signal: active.signal });
    } catch (error) {
      if (token === historyRequestToken) {
        clearHistoryResults("查询失败，请检查筛选条件并重试");
      }
      if (token === historyRequestToken && active.active) throw error;
      return;
    }
    if (token !== historyRequestToken || !active.active) return;
    renderLogList("#historyList", data.history, (item) => ({
      title: labels[item.entity_id] || item.entity_id,
      body: `${translateValue(item.entity_id, item.value)} · ${translateSource(item.source)}`,
      time: item.created_at,
    }));
    renderLogList("#commandList", data.commands, (item) => ({
      title: `${translateCommand(item.command)} · ${labels[item.entity_id] || item.entity_id}`,
      body: translateCommandPayload(item.command, item.payload, item.entity_id),
      time: item.created_at,
    }));
    renderLogList("#faceLogList", data.face_logs, (item) => ({
      title: `${item.person_name === "Unknown" ? "陌生人" : item.person_name} · ${translateDecision(item.decision)}`,
      body: translateFaceMessage(item.message),
      time: item.created_at,
    }));
    const temp = data.summary.temperature;
    const stats = temp.count
      ? `温度样本 ${temp.count} 条，最低 ${temp.min.toFixed(1)}℃，最高 ${temp.max.toFixed(1)}℃，平均 ${temp.avg.toFixed(1)}℃`
      : "所选范围内没有温度样本";
    document.querySelector("#historySummary").textContent =
      `匹配状态记录 ${data.summary.count} 条，显示最近 ${data.history.length} 条。${stats}。统计覆盖整个筛选范围；控制命令与门禁日志各最多显示 100 条。`;
    renderTemperatureTrend(data.temperature_history);
  }

  function clearHistoryResults(message) {
    document.querySelector("#historySummary").textContent = message;
    ["#temperatureTrend", "#historyList", "#commandList", "#faceLogList"].forEach((selector) => {
      document.querySelector(selector).replaceChildren();
    });
  }

  function renderTemperatureTrend(history) {
    const target = document.querySelector("#temperatureTrend");
    const samples = history.filter((item) => typeof item.value === "number" && Number.isFinite(item.value));
    target.replaceChildren();
    if (!samples.length) return;
    const values = samples.map((item) => item.value);
    const min = Math.min(...values), max = Math.max(...values);
    const first = new Date(samples[0].created_at).getTime();
    const last = new Date(samples[samples.length - 1].created_at).getTime();
    const points = samples.map((item) => {
      const x = 24 + ((new Date(item.created_at).getTime() - first) / (last - first || 1)) * 552;
      const y = 135 - ((item.value - min) / (max - min || 1)) * 110;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    });
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 600 160");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", `温度趋势，${samples.length} 个样本，${min} 至 ${max} 摄氏度`);
    const line = document.createElementNS(ns, "polyline");
    line.setAttribute("points", points.join(" "));
    svg.append(line);
    for (const point of points) {
      const [x, y] = point.split(",");
      const dot = document.createElementNS(ns, "circle");
      dot.setAttribute("cx", x); dot.setAttribute("cy", y); dot.setAttribute("r", "2.5");
      svg.append(dot);
    }
    const caption = document.createElement("p");
    caption.textContent = `温度趋势：最近最多 200 个样本 · ${formatTimestamp(samples[0].created_at)} — ${formatTimestamp(samples[samples.length - 1].created_at)} · ${min.toFixed(1)}–${max.toFixed(1)}℃`;
    target.append(svg, caption);
  }

  function renderLogList(selector, items, mapper) {
    const target = document.querySelector(selector);
    target.innerHTML = items
      .map((item) => {
        const row = mapper(item);
        return `
          <div class="log-item">
            <strong>${escapeHtml(row.title)}</strong>
            <div>${escapeHtml(row.body)}</div>
            <span>${formatTimestamp(row.time)}</span>
          </div>
        `;
      })
      .join("") || '<p class="empty-history">所选范围内暂无记录</p>';
  }


  bindings.listen(document.querySelector("#historyBtn"), "click", () => ui.run(refreshHistory));
  bindings.listen(document.querySelector("#historyFilterForm"), "submit", event => { event.preventDefault(); ui.run(refreshHistory); });
  bindings.listen(document.querySelector("#historyResetBtn"), "click", () => { document.querySelector("#historyFilterForm").reset(); ui.run(refreshHistory); });
  function leave() { scope?.stop(); scope = null; historyRequestToken += 1; }
  return { refresh: refreshHistory,
    enter() { leave(); scope = createScope({ timers, onError: error => ui.showToast(error.message) }); scope.run(refreshHistory); },
    leave, dispose() { leave(); bindings.stop(); },
  };
}
