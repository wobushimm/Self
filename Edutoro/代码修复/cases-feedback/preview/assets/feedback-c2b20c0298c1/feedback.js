import { __writingJsx as y, __writingReact as N } from "/assets/index-feedback-c2b20c0298c1.js";
const { jsx: l, jsxs: n, Fragment: x } = y, { useState: g, useEffect: w, useRef: p } = N, a = [597, 598, 599, 600, 601, 602, 603, 605, 606, 609, 610, 611, 612, 613, 614, 615, 616, 618, 619, 621, 624, 625, 626, 627, 628, 629, 630, 635, 636, 637, 638, 640, 641, 642, 643, 644, 645];
function $() {
  const [i, v] = g(!1), [s, d] = g(null), u = p(null), h = p(null), b = (e) => `/testimonials/student-feedback/feedback-${a[e]}.webp`;
  w(() => {
    var t;
    if (s === null) return;
    (t = u.current) == null || t.showModal();
    const e = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var c;
      document.body.style.overflow = e, (c = h.current) == null || c.focus();
    };
  }, [s === null]);
  const f = () => {
    var e;
    (e = u.current) == null || e.close(), d(null);
  }, r = (e) => d((t) => t === null ? null : (t + e + a.length) % a.length);
  return /* @__PURE__ */ n("section", { className: "student-feedback", "aria-labelledby": "feedback-title", children: [
    /* @__PURE__ */ n("div", { className: "shell sf-header", children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ l("p", { className: "sf-eyebrow", children: "每一份努力，都值得被看见" }),
        /* @__PURE__ */ l("h2", { id: "feedback-title", children: "更多进步，藏在这些真实反馈里" }),
        /* @__PURE__ */ l("p", { className: "sf-description", children: "从备考时的陪伴，到出分后的分享，听听同学们怎么说。" })
      ] }),
      /* @__PURE__ */ l("button", { className: "sf-toggle", type: "button", onClick: () => v(!i), "aria-pressed": i, children: i ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
    ] }),
    /* @__PURE__ */ l("div", { className: `sf-wall${i || s !== null ? " sf-paused" : ""}`, children: [a.slice(0, 19), a.slice(19)].map((e, t) => /* @__PURE__ */ l("div", { className: `sf-lane sf-lane-${t}`, children: /* @__PURE__ */ l("div", { className: "sf-track", children: [0, 1].map((c) => /* @__PURE__ */ l("div", { className: "sf-group", "aria-hidden": c === 1 ? !0 : void 0, children: e.map((m) => {
      const o = a.indexOf(m);
      return /* @__PURE__ */ n("button", { type: "button", tabIndex: c === 1 ? -1 : 0, className: "sf-card", onClick: (k) => {
        h.current = k.currentTarget, d(o);
      }, "aria-label": `放大学员反馈 ${o + 1}`, children: [
        /* @__PURE__ */ l("img", { src: b(o), alt: `学员学习与出分反馈截图 ${o + 1}`, loading: "lazy", width: "250", height: "310" }),
        /* @__PURE__ */ l("span", { children: "查看完整反馈 ↗" })
      ] }, m);
    }) }, c)) }) }, t)) }),
    /* @__PURE__ */ l("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整反馈" }),
    s !== null && /* @__PURE__ */ l("dialog", { ref: u, className: "sf-dialog", "aria-label": "学员反馈大图", onCancel: (e) => {
      e.preventDefault(), f();
    }, onClick: (e) => {
      e.target === e.currentTarget && f();
    }, onKeyDown: (e) => {
      e.key === "ArrowLeft" && r(-1), e.key === "ArrowRight" && r(1);
    }, children: /* @__PURE__ */ n("div", { className: "sf-viewer", children: [
      /* @__PURE__ */ n("div", { className: "sf-toolbar", children: [
        /* @__PURE__ */ n("span", { children: [
          "学员反馈 ",
          s + 1,
          " / ",
          a.length
        ] }),
        /* @__PURE__ */ l("button", { type: "button", onClick: f, "aria-label": "关闭图片", autoFocus: !0, children: "关闭 ✕" })
      ] }),
      /* @__PURE__ */ l("img", { src: b(s), alt: `学员反馈 ${s + 1} 完整截图` }),
      /* @__PURE__ */ n("div", { className: "sf-controls", children: [
        /* @__PURE__ */ l("button", { type: "button", onClick: () => r(-1), children: "← 上一张" }),
        /* @__PURE__ */ l("button", { type: "button", onClick: () => r(1), children: "下一张 →" })
      ] })
    ] }) })
  ] });
}
export {
  $ as StudentFeedback
};
