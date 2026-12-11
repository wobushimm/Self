const SVG_NS = "http://www.w3.org/2000/svg";

function apply(node, props) {
  for (const [key, value] of Object.entries(props || {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "class") node.setAttribute("class", value);
    else if (key === "text") node.textContent = String(value);
    else if (key === "dataset") Object.assign(node.dataset, value);
    else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
    else if (key === "hidden" || key === "disabled") node[key] = Boolean(value);
    else node.setAttribute(key, value === true ? "" : String(value));
  }
  return node;
}

function append(node, children) {
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.append(typeof child === "string" || typeof child === "number" ? String(child) : child);
  }
  return node;
}

export function createDom(document) {
  const h = (tag, props, ...children) => append(apply(document.createElement(tag), props), children);
  const svg = (tag, props, ...children) => append(apply(document.createElementNS(SVG_NS, tag), props), children);
  const icon = (name, className = "icon") => {
    const node = svg("svg", { class: className, "aria-hidden": "true" });
    const use = svg("use", { href: `/static/icons.svg#${name}` });
    node.append(use);
    return node;
  };
  const $ = selector => document.querySelector(selector);
  return { document, h, svg, icon, $ };
}

export function setTone(node, base, tone) {
  if (!node) return;
  node.setAttribute("class", `${base} tone-${tone || "muted"}`);
}

export function setText(node, text) {
  if (node && node.textContent !== text) node.textContent = text;
}

export function setBusy(button, busy) {
  if (!button) return;
  if (busy) button.setAttribute("aria-busy", "true"); else button.removeAttribute("aria-busy");
}

export function renderFeedback(dom, container, rows) {
  if (!container) return;
  container.replaceChildren(...rows.filter(Boolean).flatMap(([label, value, tone]) => [
    dom.h("dt", { text: label }),
    dom.h("dd", { text: value, class: tone ? `tone-${tone}` : undefined }),
  ]));
}
