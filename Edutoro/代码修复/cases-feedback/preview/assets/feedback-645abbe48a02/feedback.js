import { __writingJsx as w, __writingReact as x } from "/assets/index-feedback-645abbe48a02.js";
const { jsx: e, jsxs: l, Fragment: C } = w, { useState: p, useEffect: v, useRef: y } = x, h = [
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
  const [i, N] = p(!1), [a, r] = p(null), d = y(null), b = y(null), g = a !== null;
  v(() => {
    var c;
    if (!g) return;
    (c = d.current) == null || c.showModal();
    const t = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var u;
      document.body.style.overflow = t, (u = b.current) == null || u.focus();
    };
  }, [g]);
  const o = () => {
    var t;
    (t = d.current) == null || t.close(), r(null);
  }, s = (t) => r((c) => c === null ? null : (c + t + h.length) % h.length), n = (t) => `/testimonials/student-feedback/feedback-${t}.webp`;
  return /* @__PURE__ */ l("section", { className: "teacher-feedback", "aria-labelledby": "teacher-feedback-title", children: [
    /* @__PURE__ */ l("div", { className: "shell", children: [
      /* @__PURE__ */ l("header", { className: "tf-header", children: [
        /* @__PURE__ */ l("div", { children: [
          /* @__PURE__ */ e("p", { className: "tf-eyebrow", children: "师生之间 · 课堂内外" }),
          /* @__PURE__ */ e("h2", { id: "teacher-feedback-title", children: "课堂之外，也有认真回应" }),
          /* @__PURE__ */ l("p", { className: "tf-intro", children: [
            "一句鼓励、一次分享、一份继续学习的期待。",
            /* @__PURE__ */ e("br", {}),
            "这些日常对话，记录着老师、学员与家长一起走过的学习时光。"
          ] })
        ] }),
        /* @__PURE__ */ l("div", { className: "tf-note", children: [
          /* @__PURE__ */ e("span", { children: "10" }),
          /* @__PURE__ */ l("p", { children: [
            "段交流记录",
            /* @__PURE__ */ e("br", {}),
            "看见陪伴的细节"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "tf-grid", children: (i ? h : h.slice(0, 3)).map((t, c) => /* @__PURE__ */ l("article", { className: "tf-card", children: [
        /* @__PURE__ */ l("button", { className: "tf-image", type: "button", "aria-label": `查看师生交流：${t.title}`, onClick: (u) => {
          b.current = u.currentTarget, r(c);
        }, children: [
          /* @__PURE__ */ e("img", { src: n(t.id), alt: `${t.tag}：老师与学员或家长的交流截图`, loading: "lazy", width: "300", height: "360" }),
          /* @__PURE__ */ e("span", { children: "查看完整对话 ↗" })
        ] }),
        /* @__PURE__ */ l("div", { className: "tf-copy", children: [
          /* @__PURE__ */ e("span", { className: "tf-tag", children: t.tag }),
          /* @__PURE__ */ e("h3", { children: t.title }),
          /* @__PURE__ */ e("p", { children: t.text })
        ] })
      ] }, t.id)) }),
      /* @__PURE__ */ l("div", { className: "tf-bottom", children: [
        /* @__PURE__ */ e("p", { children: "陪伴的温度，藏在每一次用心的交流里。" }),
        /* @__PURE__ */ e("button", { type: "button", className: "tf-more", "aria-expanded": i, onClick: () => N(!i), children: i ? "收起交流记录 ↑" : "展开全部 10 段交流 ↓" })
      ] })
    ] }),
    a !== null && /* @__PURE__ */ e("dialog", { ref: d, className: "sf-dialog tf-dialog", "aria-label": "师生交流完整截图", onCancel: (t) => {
      t.preventDefault(), o();
    }, onClick: (t) => {
      t.target === t.currentTarget && o();
    }, onKeyDown: (t) => {
      t.key === "ArrowLeft" && s(-1), t.key === "ArrowRight" && s(1);
    }, children: /* @__PURE__ */ l("div", { className: "sf-viewer", children: [
      /* @__PURE__ */ l("div", { className: "sf-toolbar", children: [
        /* @__PURE__ */ l("span", { children: [
          h[a].tag,
          " · ",
          a + 1,
          " / 10"
        ] }),
        /* @__PURE__ */ e("button", { type: "button", autoFocus: !0, "aria-label": "关闭师生交流图片", onClick: o, children: "关闭 ✕" })
      ] }),
      /* @__PURE__ */ e("img", { src: n(h[a].id), alt: h[a].title }),
      /* @__PURE__ */ l("div", { className: "sf-controls", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => s(-1), children: "← 上一张" }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => s(1), children: "下一张 →" })
      ] })
    ] }) })
  ] });
}
const f = [597, 598, 599, 600, 601, 602, 603, 605, 606, 609, 610, 611, 612, 613, 614, 615, 616, 618, 619, 621, 624, 625, 626, 627, 628, 629, 630, 635, 636, 637, 638, 640, 641, 642, 643, 644, 645];
function F() {
  const [i, N] = p(!1), [a, r] = p(null), d = y(null), b = y(null), g = (n) => `/testimonials/student-feedback/feedback-${f[n]}.webp`;
  v(() => {
    var t;
    if (a === null) return;
    (t = d.current) == null || t.showModal();
    const n = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var c;
      document.body.style.overflow = n, (c = b.current) == null || c.focus();
    };
  }, [a === null]);
  const o = () => {
    var n;
    (n = d.current) == null || n.close(), r(null);
  }, s = (n) => r((t) => t === null ? null : (t + n + f.length) % f.length);
  return /* @__PURE__ */ l(C, { children: [
    /* @__PURE__ */ l("section", { className: "student-feedback", "aria-labelledby": "feedback-title", children: [
      /* @__PURE__ */ l("div", { className: "shell sf-header", children: [
        /* @__PURE__ */ l("div", { children: [
          /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "每一份努力，都值得被看见" }),
          /* @__PURE__ */ e("h2", { id: "feedback-title", children: "更多进步，藏在这些真实反馈里" }),
          /* @__PURE__ */ e("p", { className: "sf-description", children: "从备考时的陪伴，到出分后的分享，听听同学们怎么说。" })
        ] }),
        /* @__PURE__ */ e("button", { className: "sf-toggle", type: "button", onClick: () => N(!i), "aria-pressed": i, children: i ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
      ] }),
      /* @__PURE__ */ e("div", { className: `sf-wall${i || a !== null ? " sf-paused" : ""}`, children: [f.slice(0, 19), f.slice(19)].map((n, t) => /* @__PURE__ */ e("div", { className: `sf-lane sf-lane-${t}`, children: /* @__PURE__ */ e("div", { className: "sf-track", children: [0, 1].map((c) => /* @__PURE__ */ e("div", { className: "sf-group", "aria-hidden": c === 1 ? !0 : void 0, children: n.map((u) => {
        const m = f.indexOf(u);
        return /* @__PURE__ */ l("button", { type: "button", tabIndex: c === 1 ? -1 : 0, className: "sf-card", onClick: (k) => {
          b.current = k.currentTarget, r(m);
        }, "aria-label": `放大学员反馈 ${m + 1}`, children: [
          /* @__PURE__ */ e("img", { src: g(m), alt: `学员学习与出分反馈截图 ${m + 1}`, loading: "lazy", width: "250", height: "310" }),
          /* @__PURE__ */ e("span", { children: "查看完整反馈 ↗" })
        ] }, u);
      }) }, c)) }) }, t)) }),
      /* @__PURE__ */ e("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整反馈" }),
      a !== null && /* @__PURE__ */ e("dialog", { ref: d, className: "sf-dialog", "aria-label": "学员反馈大图", onCancel: (n) => {
        n.preventDefault(), o();
      }, onClick: (n) => {
        n.target === n.currentTarget && o();
      }, onKeyDown: (n) => {
        n.key === "ArrowLeft" && s(-1), n.key === "ArrowRight" && s(1);
      }, children: /* @__PURE__ */ l("div", { className: "sf-viewer", children: [
        /* @__PURE__ */ l("div", { className: "sf-toolbar", children: [
          /* @__PURE__ */ l("span", { children: [
            "学员反馈 ",
            a + 1,
            " / ",
            f.length
          ] }),
          /* @__PURE__ */ e("button", { type: "button", onClick: o, "aria-label": "关闭图片", autoFocus: !0, children: "关闭 ✕" })
        ] }),
        /* @__PURE__ */ e("img", { src: g(a), alt: `学员反馈 ${a + 1} 完整截图` }),
        /* @__PURE__ */ l("div", { className: "sf-controls", children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => s(-1), children: "← 上一张" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => s(1), children: "下一张 →" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ e($, {})
  ] });
}
export {
  F as StudentFeedback
};
