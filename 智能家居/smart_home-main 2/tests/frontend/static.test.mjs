import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createDom } from "../../static/js/core/dom.js";
import { FakeDocument } from "./helpers.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../static");
const walk = dir => readdirSync(dir).flatMap(name => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
const files = walk(ROOT).filter(path => /\.(js|css|html|svg)$/.test(path));

test("static assets have no external network dependencies", () => {
  for (const file of files) {
    const text = readFileSync(file, "utf8").replaceAll("http://www.w3.org/2000/svg", "").replaceAll("http://www.w3.org/1999/xlink", "");
    assert.doesNotMatch(text, /https?:\/\//i, file);
    assert.doesNotMatch(text, /@import\s+url\(/i, file);
  }
});

test("scripts never use HTML string sinks", () => {
  for (const file of files.filter(path => path.endsWith(".js"))) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /innerHTML|outerHTML|insertAdjacentHTML|document\.write/, file);
  }
});

test("relative module imports and local asset paths resolve inside static/", () => {
  for (const file of files.filter(path => path.endsWith(".js"))) {
    for (const [, spec] of readFileSync(file, "utf8").matchAll(/(?:import|export)[^"']*?from\s+["']([^"']+)["']/g)) {
      assert.ok(spec.startsWith("./") || spec.startsWith("../"), `${file}: ${spec}`);
      const target = resolve(dirname(file), spec);
      assert.ok(target.startsWith(ROOT) && existsSync(target), `${file}: ${spec}`);
    }
  }
  const html = readFileSync(join(ROOT, "index.html"), "utf8");
  for (const [, path] of html.matchAll(/(?:href|src)="\/static\/([^"#]+)/g)) assert.ok(existsSync(join(ROOT, path)), path);
  const icons = readFileSync(join(ROOT, "icons.svg"), "utf8");
  for (const [, name] of [...html.matchAll(/icons\.svg#([\w-]+)/g), ...files.flatMap(f => [...readFileSync(f, "utf8").matchAll(/icon\("([\w-]+)"\)/g)])]) {
    assert.match(icons, new RegExp(`id="${name}"`), `missing icon ${name}`);
  }
});

test("DOM helper escapes untrusted text", () => {
  const dom = createDom(new FakeDocument());
  const payload = "<script>alert(1)</script>";
  const node = dom.h("p", { text: payload, title: payload }, payload);
  assert.equal(node.textContent, payload + payload);
  assert.equal(node.children.filter(child => child.tagName).length, 0);
});
