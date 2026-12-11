export class FakeEvent {
  constructor(type, init = {}) { Object.assign(this, { type, defaultPrevented: false }, init); }
  preventDefault() { this.defaultPrevented = true; }
}

class ClassList {
  constructor(node) { this.node = node; }
  get set() { return new Set(String(this.node.getAttribute("class") || "").split(/\s+/).filter(Boolean)); }
  write(set) { this.node.setAttribute("class", [...set].join(" ")); }
  add(...names) { const set = this.set; names.forEach(name => set.add(name)); this.write(set); }
  remove(...names) { const set = this.set; names.forEach(name => set.delete(name)); this.write(set); }
  contains(name) { return this.set.has(name); }
  toggle(name, force) {
    const on = force === undefined ? !this.contains(name) : Boolean(force);
    if (on) this.add(name); else this.remove(name);
    return on;
  }
}

function matches(node, selector) {
  const match = selector.match(/^([a-z]+)?(?:\.([\w-]+))?(?:\[([\w-]+)\])?$/i);
  if (!match) throw new Error(`unsupported selector ${selector}`);
  const [, tag, cls, attr] = match;
  if (tag && node.tagName !== tag.toUpperCase()) return false;
  if (cls && !node.classList.contains(cls)) return false;
  if (attr && !node.hasAttribute(attr)) return false;
  return true;
}

export class FakeElement {
  constructor(document, tag) {
    this.ownerDocument = document;
    this.tagName = String(tag).toUpperCase();
    this.attributes = new Map();
    this.children = [];
    this.parentNode = null;
    this.listeners = new Map();
    this.hidden = false; this.disabled = false; this.value = ""; this.files = [];
    this.style = {};
    this._text = "";
    this.classList = new ClassList(this);
    const node = this;
    this.dataset = new Proxy({}, {
      get: (_, key) => node.getAttribute(`data-${String(key).replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)}`) ?? undefined,
      set: (_, key, value) => { node.setAttribute(`data-${String(key).replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)}`, value); return true; },
    });
  }
  setAttribute(name, value) { this.attributes.set(name, String(value)); if (name === "id") this.ownerDocument.ids.set(String(value), this); }
  getAttribute(name) { return this.attributes.has(name) ? this.attributes.get(name) : null; }
  hasAttribute(name) { return this.attributes.has(name); }
  removeAttribute(name) { this.attributes.delete(name); if (name === "src") delete this._src; }
  get id() { return this.getAttribute("id") || ""; }
  set id(value) { this.setAttribute("id", value); }
  get className() { return this.getAttribute("class") || ""; }
  get src() { return this._src; }
  set src(value) { this._src = value; this.attributes.set("src", value); }
  get href() { return this.getAttribute("href"); }
  set href(value) { this.setAttribute("href", value); }
  get title() { return this.getAttribute("title") || ""; }
  set title(value) { this.setAttribute("title", value); }
  get textContent() { return this.children.map(child => child.textContent).join(""); }
  set textContent(value) { this.replaceChildren(); if (String(value)) this.append(String(value)); }
  get innerHTML() { throw new Error("innerHTML must not be used"); }
  set innerHTML(_) { throw new Error("innerHTML must not be used"); }
  append(...nodes) {
    for (let node of nodes) {
      if (typeof node === "string") node = this.ownerDocument.createTextNode(node);
      node.parentNode?.removeChild?.(node);
      node.parentNode = this; this.children.push(node);
    }
  }
  replaceChildren(...nodes) { this.children.forEach(child => { child.parentNode = null; }); this.children = []; this.append(...nodes); }
  removeChild(node) { this.children = this.children.filter(child => child !== node); node.parentNode = null; }
  remove() { this.parentNode?.removeChild(this); }
  addEventListener(type, listener, options) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    const wrapped = options?.once ? Object.assign(event => { this.removeEventListener(type, wrapped); listener(event); }, { original: listener }) : listener;
    this.listeners.get(type).add(wrapped);
  }
  removeEventListener(type, listener) {
    const set = this.listeners.get(type);
    if (!set) return;
    for (const item of set) if (item === listener || item.original === listener) set.delete(item);
  }
  dispatchEvent(event) {
    event.target ??= this;
    for (const listener of [...(this.listeners.get(event.type) || [])]) listener(event);
    if (event.bubbles && this.parentNode?.dispatchEvent) this.parentNode.dispatchEvent(event);
    return !event.defaultPrevented;
  }
  click() { return this.dispatchEvent(new FakeEvent("click", { bubbles: true })); }
  focus() {}
  closest(selector) {
    for (let node = this; node && node.tagName; node = node.parentNode) if (matches(node, selector)) return node;
    return null;
  }
  querySelectorAll(selector) {
    const found = [];
    const walk = node => node.children.forEach(child => { if (child.tagName) { if (matches(child, selector)) found.push(child); walk(child); } });
    walk(this);
    return found;
  }
  querySelector(selector) {
    if (selector.startsWith("#")) return this.ownerDocument.ids.get(selector.slice(1)) ?? null;
    return this.querySelectorAll(selector)[0] ?? null;
  }
}

export class FakeDocument {
  constructor() {
    this.ids = new Map();
    this.listeners = new Map();
    this.hidden = false;
    this.title = "";
    this.documentElement = new FakeElement(this, "html");
    this.body = new FakeElement(this, "body");
  }
  createElement(tag) { return new FakeElement(this, tag); }
  createElementNS(_, tag) { return new FakeElement(this, tag); }
  createTextNode(text) { return { textContent: String(text), parentNode: null }; }
  querySelector(selector) {
    if (selector.startsWith("#")) {
      const id = selector.slice(1);
      if (!this.ids.has(id)) {
        const node = this.createElement(/Btn|Submit|Reset|Clear|Open/.test(id) ? "button" : /Form$/.test(id) ? "form" : "div");
        node.setAttribute("id", id);
        this.body.append(node);
      }
      return this.ids.get(id);
    }
    return this.body.querySelector(selector);
  }
  querySelectorAll(selector) { return this.body.querySelectorAll(selector); }
  addEventListener(...args) { FakeElement.prototype.addEventListener.apply(this, args); }
  removeEventListener(...args) { FakeElement.prototype.removeEventListener.apply(this, args); }
  dispatchEvent(event) { return FakeElement.prototype.dispatchEvent.call(this, event); }
}

export class FakeTimers {
  constructor() { this.now = 0; this.next = 1; this.tasks = new Map(); }
  setTimeout(fn, ms = 0) { const id = this.next++; this.tasks.set(id, { fn, at: this.now + ms }); return id; }
  clearTimeout(id) { this.tasks.delete(id); }
  get size() { return this.tasks.size; }
  async advance(ms) {
    const target = this.now + ms;
    while (true) {
      const due = [...this.tasks.entries()].filter(([, task]) => task.at <= target).sort((a, b) => a[1].at - b[1].at)[0];
      if (!due) break;
      this.tasks.delete(due[0]);
      this.now = due[1].at;
      due[1].fn();
      await flush();
    }
    this.now = target;
    await flush();
  }
}

export async function flush(rounds = 8) {
  for (let index = 0; index < rounds; index++) await new Promise(resolve => setImmediate(resolve));
}

export function deferred() {
  let resolve, reject;
  const promise = new Promise((ok, fail) => { resolve = ok; reject = fail; });
  return { promise, resolve, reject };
}

export function jsonResponse(body, status = 200) {
  return { ok: status >= 200 && status < 300, status, text: async () => JSON.stringify(body), json: async () => body, blob: async () => body };
}

export function createUi() {
  const toasts = [];
  const ui = {
    toasts,
    confirmAnswer: true,
    confirms: [],
    previews: [],
    toast: {
      show: (message, tone = "info") => toasts.push([tone, message]),
      success: message => toasts.push(["success", message]),
      warn: message => toasts.push(["warning", message]),
      error: error => toasts.push(["danger", error?.message || String(error)]),
    },
    run: task => Promise.resolve().then(task).catch(error => { if (error?.name !== "AbortError") ui.toast.error(error); }),
    preview: (url, title) => ui.previews.push([url, title]),
    confirm: async options => { ui.confirms.push(options); return ui.confirmAnswer; },
  };
  return ui;
}

export class FakePlayer {
  static instances = [];
  constructor(image, onFrame, onError) {
    Object.assign(this, { image, onFrame, onError, controller: null, starts: 0, stops: 0 });
    FakePlayer.instances.push(this);
  }
  get running() { return Boolean(this.controller); }
  start() { if (!this.controller) { this.controller = {}; this.starts += 1; } }
  stop() { this.controller = null; this.stops += 1; }
  frame(width = 640, height = 480) { this.onFrame(width, height); }
}

export function createUrls() {
  let counter = 0;
  const urls = {
    owned: new Set(),
    revoked: [],
    createObjectURL() { const url = `blob:test-${++counter}`; urls.owned.add(url); return url; },
    revokeObjectURL(url) { urls.owned.delete(url); urls.revoked.push(url); },
  };
  return urls;
}
