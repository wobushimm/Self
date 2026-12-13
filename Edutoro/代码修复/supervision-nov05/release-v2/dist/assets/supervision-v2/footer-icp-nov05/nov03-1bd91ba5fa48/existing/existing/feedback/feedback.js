import { __writingJsx as x, __writingReact as C } from "/assets/supervision-v2/footer-icp-nov05/index-nov03-1bd91ba5fa48.js";
const { jsx: e, jsxs: a, Fragment: $ } = x, { useState: v, useEffect: k, useRef: y } = C, p = [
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
function A() {
  const [n, f] = v(!1), [c, i] = v(null), o = y(null), m = y(null), h = c !== null;
  k(() => {
    var s;
    if (!h) return;
    (s = o.current) == null || s.showModal();
    const l = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var g;
      document.body.style.overflow = l, (g = m.current) == null || g.focus();
    };
  }, [h]);
  const u = () => {
    var l;
    (l = o.current) == null || l.close(), i(null);
  }, d = (l) => i((s) => s === null ? null : (s + l + p.length) % p.length), t = (l) => `/testimonials/student-feedback/feedback-${l}.webp`;
  return /* @__PURE__ */ a("section", { className: "teacher-feedback", "aria-labelledby": "teacher-feedback-title", children: [
    /* @__PURE__ */ e("div", { className: "shell", children: /* @__PURE__ */ a("header", { className: "sf-header tf-header", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "师生之间 · 课堂内外" }),
        /* @__PURE__ */ e("h2", { id: "teacher-feedback-title", children: "课堂之外，也有认真回应" }),
        /* @__PURE__ */ e("p", { className: "sf-description", children: "一句鼓励、一次分享、一份继续学习的期待，记录着课堂内外的陪伴。" })
      ] }),
      /* @__PURE__ */ e("button", { type: "button", className: "sf-toggle", "aria-pressed": n, onClick: () => f(!n), children: n ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
    ] }) }),
    /* @__PURE__ */ e("div", { className: `sf-wall tf-wall${n || h ? " sf-paused" : ""}`, children: /* @__PURE__ */ e("div", { className: "sf-lane", children: /* @__PURE__ */ e("div", { className: "sf-track tf-track", children: [0, 1].map((l) => /* @__PURE__ */ e("div", { className: "sf-group", "aria-hidden": l === 1 ? !0 : void 0, children: p.map((s, g) => /* @__PURE__ */ a("article", { className: "tf-card", children: [
      /* @__PURE__ */ a("button", { className: "tf-image", type: "button", tabIndex: l === 1 ? -1 : 0, "aria-label": `查看师生交流：${s.title}`, onClick: (b) => {
        m.current = b.currentTarget, i(g);
      }, children: [
        /* @__PURE__ */ e("img", { src: t(s.id), alt: `${s.tag}：老师与学员或家长的交流截图`, loading: "lazy", width: "204", height: "230" }),
        /* @__PURE__ */ e("span", { children: "查看完整对话 ↗" })
      ] }),
      /* @__PURE__ */ a("div", { className: "tf-copy", children: [
        /* @__PURE__ */ e("span", { className: "tf-tag", children: s.tag }),
        /* @__PURE__ */ e("h3", { children: s.title })
      ] })
    ] }, s.id)) }, l)) }) }) }),
    /* @__PURE__ */ e("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整对话" }),
    c !== null && /* @__PURE__ */ e("dialog", { ref: o, className: "sf-dialog tf-dialog", "aria-label": "师生交流完整截图", onCancel: (l) => {
      l.preventDefault(), u();
    }, onClick: (l) => {
      l.target === l.currentTarget && u();
    }, onKeyDown: (l) => {
      l.key === "ArrowLeft" && d(-1), l.key === "ArrowRight" && d(1);
    }, children: /* @__PURE__ */ a("div", { className: "sf-viewer", children: [
      /* @__PURE__ */ a("div", { className: "sf-toolbar", children: [
        /* @__PURE__ */ a("span", { children: [
          p[c].tag,
          " · ",
          c + 1,
          " / 10"
        ] }),
        /* @__PURE__ */ e("button", { type: "button", autoFocus: !0, "aria-label": "关闭师生交流图片", onClick: u, children: "关闭 ✕" })
      ] }),
      /* @__PURE__ */ e("img", { src: t(p[c].id), alt: p[c].title }),
      /* @__PURE__ */ a("div", { className: "sf-controls", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => d(-1), children: "← 上一张" }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => d(1), children: "下一张 →" })
      ] })
    ] }) })
  ] });
}
const r = [
  { name: "M同学", tag: "写作突破", result: "写作 5.5 → 7.5", extra: "总分 7.0", period: "12 节课＋一个多月督学", summary: "此前已经考过两次，写作仍停在 5.5。通过课程训练与一个多月督学，逐步调整写作方法、落实日常练习。", images: ["m-1", "m-2"] },
  { name: "Z同学", tag: "口语突破", result: "口语 6.0 → 7.0", extra: "6 次课", period: "针对性口语训练", summary: "有一定词汇和语法基础，却长期卡分。训练聚焦理清思路、自然表达和稳定答题结构，让回答更贴合问题。", images: ["z-1"] },
  { name: "K同学", tag: "督学陪练", result: "总分 7.0", extra: "阅读 8.5 · 口语 6.5", period: "一个月督学陪练", summary: "考过两次仍未达到总分 7，阅读发挥不稳定，也因备考感到焦虑。通过每日督学、陪练与错题复盘，重新建立学习节奏。", images: ["k-1", "k-2"] },
  { name: "H同学", tag: "短期备考", result: "总分 6.0", extra: "写作 6.5", period: "两周纸笔备考", summary: "四级险过，六级考了三次未过，只剩两周准备纸笔考试。原本预期 5.0–5.5，最终总分 6.0、写作 6.5。", images: ["h-1"] }
];
function D() {
  const [n, f] = v(null), [c, i] = v(0), o = y(null), m = y(null), h = n !== null;
  k(() => {
    var l;
    if (!h) return;
    (l = o.current) == null || l.showModal();
    const t = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var s;
      document.body.style.overflow = t, (s = m.current) == null || s.focus();
    };
  }, [h]);
  const u = () => {
    var t;
    (t = o.current) == null || t.close(), f(null);
  }, d = (t) => `/testimonials/case-stories/${t}.png?v=2`;
  return /* @__PURE__ */ a("section", { id: "cases", className: "case-stories", children: [
    /* @__PURE__ */ a("div", { className: "shell", children: [
      /* @__PURE__ */ a("header", { className: "cs-header", children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "真实学习记录" }),
          /* @__PURE__ */ e("h1", { children: "每个人的起点不同，进步都有迹可循" }),
          /* @__PURE__ */ e("p", { children: "看看他们带着怎样的困惑开始，又怎样一步步走到出分。" })
        ] }),
        /* @__PURE__ */ e("span", { className: "cs-count", children: "精选学员故事" })
      ] }),
      /* @__PURE__ */ e("div", { className: "cs-grid", children: r.map((t, l) => /* @__PURE__ */ a("article", { className: "cs-card", children: [
        /* @__PURE__ */ a("button", { className: "cs-cover", type: "button", "aria-label": `查看${t.name}的反馈图片`, onClick: (s) => {
          m.current = s.currentTarget, i(0), f(l);
        }, children: [
          /* @__PURE__ */ e("img", { src: d(t.images[0]), alt: `${t.name}匿名成绩与学习反馈`, width: "300", height: "300", loading: "lazy" }),
          /* @__PURE__ */ a("span", { children: [
            t.images.length,
            " 张反馈 · 点击查看 ↗"
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "cs-copy", children: [
          /* @__PURE__ */ a("div", { className: "cs-person", children: [
            /* @__PURE__ */ e("h2", { children: t.name }),
            /* @__PURE__ */ e("span", { children: t.tag })
          ] }),
          /* @__PURE__ */ e("p", { className: "cs-result", children: t.result }),
          /* @__PURE__ */ e("p", { className: "cs-extra", children: t.extra }),
          /* @__PURE__ */ e("p", { className: "cs-summary", children: t.summary }),
          /* @__PURE__ */ e("div", { className: "cs-period", children: t.period })
        ] })
      ] }, t.name)) })
    ] }),
    n !== null && /* @__PURE__ */ e("dialog", { className: "sf-dialog", ref: o, "aria-label": `${r[n].name}反馈图片`, onCancel: (t) => {
      t.preventDefault(), u();
    }, onClick: (t) => {
      t.target === t.currentTarget && u();
    }, onKeyDown: (t) => {
      t.key === "ArrowLeft" && i((l) => (l + r[n].images.length - 1) % r[n].images.length), t.key === "ArrowRight" && i((l) => (l + 1) % r[n].images.length);
    }, children: /* @__PURE__ */ a("div", { className: "sf-viewer", children: [
      /* @__PURE__ */ a("div", { className: "sf-toolbar", children: [
        /* @__PURE__ */ a("span", { children: [
          r[n].name,
          " · ",
          c + 1,
          " / ",
          r[n].images.length
        ] }),
        /* @__PURE__ */ e("button", { autoFocus: !0, type: "button", onClick: u, "aria-label": "关闭案例图片", children: "关闭 ✕" })
      ] }),
      /* @__PURE__ */ e("img", { src: d(r[n].images[c]), alt: `${r[n].name}反馈 ${c + 1}` }),
      r[n].images.length > 1 && /* @__PURE__ */ a("div", { className: "sf-controls", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => i((t) => (t + r[n].images.length - 1) % r[n].images.length), children: "← 上一张" }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => i((t) => (t + 1) % r[n].images.length), children: "下一张 →" })
      ] })
    ] }) })
  ] });
}
const N = [597, 598, 599, 600, 601, 602, 603, 605, 606, 609, 610, 611, 612, 613, 614, 615, 616, 618, 619, 621, 624, 625, 626, 627, 628, 629, 630, 635, 636, 637, 638, 640, 641, 642, 643, 644, 645];
function F() {
  const [n, f] = v(!1), [c, i] = v(null), o = y(null), m = y(null), h = (t) => `/testimonials/student-feedback/feedback-${N[t]}.webp`;
  k(() => {
    var l;
    if (c === null) return;
    (l = o.current) == null || l.showModal();
    const t = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var s;
      document.body.style.overflow = t, (s = m.current) == null || s.focus();
    };
  }, [c === null]);
  const u = () => {
    var t;
    (t = o.current) == null || t.close(), i(null);
  }, d = (t) => i((l) => l === null ? null : (l + t + N.length) % N.length);
  return /* @__PURE__ */ a($, { children: [
    /* @__PURE__ */ a("section", { className: "student-feedback", "aria-labelledby": "feedback-title", children: [
      /* @__PURE__ */ a("div", { className: "shell sf-header", children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "每一份努力，都值得被看见" }),
          /* @__PURE__ */ e("h2", { id: "feedback-title", children: "更多进步，藏在这些真实反馈里" }),
          /* @__PURE__ */ e("p", { className: "sf-description", children: "从备考时的陪伴，到出分后的分享，听听同学们怎么说。" })
        ] }),
        /* @__PURE__ */ e("button", { className: "sf-toggle", type: "button", onClick: () => f(!n), "aria-pressed": n, children: n ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
      ] }),
      /* @__PURE__ */ e("div", { className: `sf-wall${n || c !== null ? " sf-paused" : ""}`, children: [N].map((t, l) => /* @__PURE__ */ e("div", { className: `sf-lane sf-lane-${l}`, children: /* @__PURE__ */ e("div", { className: "sf-track", children: [0, 1].map((s) => /* @__PURE__ */ e("div", { className: "sf-group", "aria-hidden": s === 1 ? !0 : void 0, children: t.map((g) => {
        const b = N.indexOf(g);
        return /* @__PURE__ */ a("button", { type: "button", tabIndex: s === 1 ? -1 : 0, className: "sf-card", onClick: (w) => {
          m.current = w.currentTarget, i(b);
        }, "aria-label": `放大学员反馈 ${b + 1}`, children: [
          /* @__PURE__ */ e("img", { src: h(b), alt: `学员学习与出分反馈截图 ${b + 1}`, loading: "lazy", width: "250", height: "310" }),
          /* @__PURE__ */ e("span", { children: "查看完整反馈 ↗" })
        ] }, g);
      }) }, s)) }) }, l)) }),
      /* @__PURE__ */ e("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整反馈" }),
      c !== null && /* @__PURE__ */ e("dialog", { ref: o, className: "sf-dialog", "aria-label": "学员反馈大图", onCancel: (t) => {
        t.preventDefault(), u();
      }, onClick: (t) => {
        t.target === t.currentTarget && u();
      }, onKeyDown: (t) => {
        t.key === "ArrowLeft" && d(-1), t.key === "ArrowRight" && d(1);
      }, children: /* @__PURE__ */ a("div", { className: "sf-viewer", children: [
        /* @__PURE__ */ a("div", { className: "sf-toolbar", children: [
          /* @__PURE__ */ a("span", { children: [
            "学员反馈 ",
            c + 1,
            " / ",
            N.length
          ] }),
          /* @__PURE__ */ e("button", { type: "button", onClick: u, "aria-label": "关闭图片", autoFocus: !0, children: "关闭 ✕" })
        ] }),
        /* @__PURE__ */ e("img", { src: h(c), alt: `学员反馈 ${c + 1} 完整截图` }),
        /* @__PURE__ */ a("div", { className: "sf-controls", children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => d(-1), children: "← 上一张" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => d(1), children: "下一张 →" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ e(A, {})
  ] });
}
export {
  D as CaseStories,
  F as StudentFeedback
};
