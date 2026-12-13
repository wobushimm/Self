import { __writingJsx as w, __writingReact as x } from "/assets/supervision-v2/index-feedback-87b7b3c622e0.js";
const { jsx: e, jsxs: n, Fragment: C } = w, { useState: p, useEffect: k, useRef: N } = x, b = [
  { id: 653, tag: "口语进步", title: "从课堂练习，到看得见的进步", text: "学员分享了跟随老师练习口语的经历，以及考试后的进步与感受。" },
  { id: 654, tag: "表达自信", title: "从不敢开口，到愿意主动表达", text: "家长与老师一起记录孩子的变化：更愿意用英语交流，也更有信心。" },
  { id: 655, tag: "生活应用", title: "学到的英语，也用在了生活里", text: "一次日常办事后的分享，让课堂里的练习有了具体的回响。" },
  { id: 650, tag: "成长分享", title: "新的成长时刻，也想告诉老师", text: "从课堂到新的校园生活，老师的祝福一直都在。" },
  { id: 651, tag: "温暖回应", title: "暂别课堂，仍期待再次相见", text: "一次课程暂别中的相互感谢，留下对下一次见面的期待。" },
  { id: 652, tag: "师生牵挂", title: "“我们都期待再回到你的课堂”", text: "考试期间的问候与鼓励，延续着课堂之外的联系。" },
  { id: 656, tag: "课堂认可", title: "喜欢这堂课，所以想继续学", text: "家长传达孩子对课堂的喜爱，并与老师沟通后续上课时间。" },
  { id: 657, tag: "初次体验", title: "一堂体验课，开启下一次期待", text: "体验后的积极反馈，自然接上了下一节课的安排。" },
  { id: 658, tag: "学习沟通", title: "认真讨论每一步学习安排", text: "从课堂表现到长期学习计划，家长和老师保持耐心沟通。" },
  { id: 659, tag: "持续陪伴", title: "“希望她能继续跟着你学习”", text: "假期前的排课交流里，是对老师的信任与持续学习的期待。" }
];
function $() {
  const [i, v] = p(!1), [s, r] = p(null), d = N(null), m = N(null), h = s !== null;
  k(() => {
    var a;
    if (!h) return;
    (a = d.current) == null || a.showModal();
    const t = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var u;
      document.body.style.overflow = t, (u = m.current) == null || u.focus();
    };
  }, [h]);
  const o = () => {
    var t;
    (t = d.current) == null || t.close(), r(null);
  }, c = (t) => r((a) => a === null ? null : (a + t + b.length) % b.length), l = (t) => `/testimonials/student-feedback/feedback-${t}.webp`;
  return /* @__PURE__ */ n("section", { className: "teacher-feedback", "aria-labelledby": "teacher-feedback-title", children: [
    /* @__PURE__ */ e("div", { className: "shell", children: /* @__PURE__ */ n("header", { className: "sf-header tf-header", children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "师生之间 · 课堂内外" }),
        /* @__PURE__ */ e("h2", { id: "teacher-feedback-title", children: "课堂之外，也有认真回应" }),
        /* @__PURE__ */ e("p", { className: "sf-description", children: "一句鼓励、一次分享、一份继续学习的期待，记录着课堂内外的陪伴。" })
      ] }),
      /* @__PURE__ */ e("button", { type: "button", className: "sf-toggle", "aria-pressed": i, onClick: () => v(!i), children: i ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
    ] }) }),
    /* @__PURE__ */ e("div", { className: `sf-wall tf-wall${i || h ? " sf-paused" : ""}`, children: /* @__PURE__ */ e("div", { className: "sf-lane", children: /* @__PURE__ */ e("div", { className: "sf-track tf-track", children: [0, 1].map((t) => /* @__PURE__ */ e("div", { className: "sf-group", "aria-hidden": t === 1 ? !0 : void 0, children: b.map((a, u) => /* @__PURE__ */ n("article", { className: "tf-card", children: [
      /* @__PURE__ */ n("button", { className: "tf-image", type: "button", tabIndex: t === 1 ? -1 : 0, "aria-label": `查看师生交流：${a.title}`, onClick: (f) => {
        m.current = f.currentTarget, r(u);
      }, children: [
        /* @__PURE__ */ e("img", { src: l(a.id), alt: `${a.tag}：老师与学员或家长的交流截图`, loading: "lazy", width: "204", height: "230" }),
        /* @__PURE__ */ e("span", { children: "查看完整对话 ↗" })
      ] }),
      /* @__PURE__ */ n("div", { className: "tf-copy", children: [
        /* @__PURE__ */ e("span", { className: "tf-tag", children: a.tag }),
        /* @__PURE__ */ e("h3", { children: a.title })
      ] })
    ] }, a.id)) }, t)) }) }) }),
    /* @__PURE__ */ e("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整对话" }),
    s !== null && /* @__PURE__ */ e("dialog", { ref: d, className: "sf-dialog tf-dialog", "aria-label": "师生交流完整截图", onCancel: (t) => {
      t.preventDefault(), o();
    }, onClick: (t) => {
      t.target === t.currentTarget && o();
    }, onKeyDown: (t) => {
      t.key === "ArrowLeft" && c(-1), t.key === "ArrowRight" && c(1);
    }, children: /* @__PURE__ */ n("div", { className: "sf-viewer", children: [
      /* @__PURE__ */ n("div", { className: "sf-toolbar", children: [
        /* @__PURE__ */ n("span", { children: [
          b[s].tag,
          " · ",
          s + 1,
          " / 10"
        ] }),
        /* @__PURE__ */ e("button", { type: "button", autoFocus: !0, "aria-label": "关闭师生交流图片", onClick: o, children: "关闭 ✕" })
      ] }),
      /* @__PURE__ */ e("img", { src: l(b[s].id), alt: b[s].title }),
      /* @__PURE__ */ n("div", { className: "sf-controls", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => c(-1), children: "← 上一张" }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => c(1), children: "下一张 →" })
      ] })
    ] }) })
  ] });
}
const g = [597, 598, 599, 600, 601, 602, 603, 605, 606, 609, 610, 611, 612, 613, 614, 615, 616, 618, 619, 621, 624, 625, 626, 627, 628, 629, 630, 635, 636, 637, 638, 640, 641, 642, 643, 644, 645];
function F() {
  const [i, v] = p(!1), [s, r] = p(null), d = N(null), m = N(null), h = (l) => `/testimonials/student-feedback/feedback-${g[l]}.webp`;
  k(() => {
    var t;
    if (s === null) return;
    (t = d.current) == null || t.showModal();
    const l = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var a;
      document.body.style.overflow = l, (a = m.current) == null || a.focus();
    };
  }, [s === null]);
  const o = () => {
    var l;
    (l = d.current) == null || l.close(), r(null);
  }, c = (l) => r((t) => t === null ? null : (t + l + g.length) % g.length);
  return /* @__PURE__ */ n(C, { children: [
    /* @__PURE__ */ n("section", { className: "student-feedback", "aria-labelledby": "feedback-title", children: [
      /* @__PURE__ */ n("div", { className: "shell sf-header", children: [
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "每一份努力，都值得被看见" }),
          /* @__PURE__ */ e("h2", { id: "feedback-title", children: "更多进步，藏在这些真实反馈里" }),
          /* @__PURE__ */ e("p", { className: "sf-description", children: "从备考时的陪伴，到出分后的分享，听听同学们怎么说。" })
        ] }),
        /* @__PURE__ */ e("button", { className: "sf-toggle", type: "button", onClick: () => v(!i), "aria-pressed": i, children: i ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
      ] }),
      /* @__PURE__ */ e("div", { className: `sf-wall${i || s !== null ? " sf-paused" : ""}`, children: [g].map((l, t) => /* @__PURE__ */ e("div", { className: `sf-lane sf-lane-${t}`, children: /* @__PURE__ */ e("div", { className: "sf-track", children: [0, 1].map((a) => /* @__PURE__ */ e("div", { className: "sf-group", "aria-hidden": a === 1 ? !0 : void 0, children: l.map((u) => {
        const f = g.indexOf(u);
        return /* @__PURE__ */ n("button", { type: "button", tabIndex: a === 1 ? -1 : 0, className: "sf-card", onClick: (y) => {
          m.current = y.currentTarget, r(f);
        }, "aria-label": `放大学员反馈 ${f + 1}`, children: [
          /* @__PURE__ */ e("img", { src: h(f), alt: `学员学习与出分反馈截图 ${f + 1}`, loading: "lazy", width: "250", height: "310" }),
          /* @__PURE__ */ e("span", { children: "查看完整反馈 ↗" })
        ] }, u);
      }) }, a)) }) }, t)) }),
      /* @__PURE__ */ e("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整反馈" }),
      s !== null && /* @__PURE__ */ e("dialog", { ref: d, className: "sf-dialog", "aria-label": "学员反馈大图", onCancel: (l) => {
        l.preventDefault(), o();
      }, onClick: (l) => {
        l.target === l.currentTarget && o();
      }, onKeyDown: (l) => {
        l.key === "ArrowLeft" && c(-1), l.key === "ArrowRight" && c(1);
      }, children: /* @__PURE__ */ n("div", { className: "sf-viewer", children: [
        /* @__PURE__ */ n("div", { className: "sf-toolbar", children: [
          /* @__PURE__ */ n("span", { children: [
            "学员反馈 ",
            s + 1,
            " / ",
            g.length
          ] }),
          /* @__PURE__ */ e("button", { type: "button", onClick: o, "aria-label": "关闭图片", autoFocus: !0, children: "关闭 ✕" })
        ] }),
        /* @__PURE__ */ e("img", { src: h(s), alt: `学员反馈 ${s + 1} 完整截图` }),
        /* @__PURE__ */ n("div", { className: "sf-controls", children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => c(-1), children: "← 上一张" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => c(1), children: "下一张 →" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ e($, {})
  ] });
}
export {
  F as StudentFeedback
};
