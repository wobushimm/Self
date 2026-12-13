import { __writingJsx as z, __writingReact as E } from "/assets/index-feedback-5382ca381c35.js";
const { jsx: e, jsxs: t, Fragment: D } = z, { useState: h, useEffect: C, useRef: y } = E, k = [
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
function K() {
  const [a, c] = h(!1), [i, r] = h(null), u = y(null), f = y(null), g = i !== null;
  C(() => {
    var s;
    if (!g) return;
    (s = u.current) == null || s.showModal();
    const n = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var v;
      document.body.style.overflow = n, (v = f.current) == null || v.focus();
    };
  }, [g]);
  const d = () => {
    var n;
    (n = u.current) == null || n.close(), r(null);
  }, m = (n) => r((s) => s === null ? null : (s + n + k.length) % k.length), l = (n) => `/testimonials/student-feedback/feedback-${n}.webp`;
  return /* @__PURE__ */ t("section", { className: "teacher-feedback", "aria-labelledby": "teacher-feedback-title", children: [
    /* @__PURE__ */ e("div", { className: "shell", children: /* @__PURE__ */ t("header", { className: "sf-header tf-header", children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "师生之间 · 课堂内外" }),
        /* @__PURE__ */ e("h2", { id: "teacher-feedback-title", children: "课堂之外，也有认真回应" }),
        /* @__PURE__ */ e("p", { className: "sf-description", children: "一句鼓励、一次分享、一份继续学习的期待，记录着课堂内外的陪伴。" })
      ] }),
      /* @__PURE__ */ e("button", { type: "button", className: "sf-toggle", "aria-pressed": a, onClick: () => c(!a), children: a ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
    ] }) }),
    /* @__PURE__ */ e("div", { className: `sf-wall tf-wall${a || g ? " sf-paused" : ""}`, children: /* @__PURE__ */ e("div", { className: "sf-lane", children: /* @__PURE__ */ e("div", { className: "sf-track tf-track", children: [0, 1].map((n) => /* @__PURE__ */ e("div", { className: "sf-group", "aria-hidden": n === 1 ? !0 : void 0, children: k.map((s, v) => /* @__PURE__ */ t("article", { className: "tf-card", children: [
      /* @__PURE__ */ t("button", { className: "tf-image", type: "button", tabIndex: n === 1 ? -1 : 0, "aria-label": `查看师生交流：${s.title}`, onClick: (N) => {
        f.current = N.currentTarget, r(v);
      }, children: [
        /* @__PURE__ */ e("img", { src: l(s.id), alt: `${s.tag}：老师与学员或家长的交流截图`, loading: "lazy", width: "204", height: "230" }),
        /* @__PURE__ */ e("span", { children: "查看完整对话 ↗" })
      ] }),
      /* @__PURE__ */ t("div", { className: "tf-copy", children: [
        /* @__PURE__ */ e("span", { className: "tf-tag", children: s.tag }),
        /* @__PURE__ */ e("h3", { children: s.title })
      ] })
    ] }, s.id)) }, n)) }) }) }),
    /* @__PURE__ */ e("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整对话" }),
    i !== null && /* @__PURE__ */ e("dialog", { ref: u, className: "sf-dialog tf-dialog", "aria-label": "师生交流完整截图", onCancel: (n) => {
      n.preventDefault(), d();
    }, onClick: (n) => {
      n.target === n.currentTarget && d();
    }, onKeyDown: (n) => {
      n.key === "ArrowLeft" && m(-1), n.key === "ArrowRight" && m(1);
    }, children: /* @__PURE__ */ t("div", { className: "sf-viewer", children: [
      /* @__PURE__ */ t("div", { className: "sf-toolbar", children: [
        /* @__PURE__ */ t("span", { children: [
          k[i].tag,
          " · ",
          i + 1,
          " / 10"
        ] }),
        /* @__PURE__ */ e("button", { type: "button", autoFocus: !0, "aria-label": "关闭师生交流图片", onClick: d, children: "关闭 ✕" })
      ] }),
      /* @__PURE__ */ e("img", { src: l(k[i].id), alt: k[i].title }),
      /* @__PURE__ */ t("div", { className: "sf-controls", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => m(-1), children: "← 上一张" }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => m(1), children: "下一张 →" })
      ] })
    ] }) })
  ] });
}
const p = [
  { name: "M同学", tag: "写作突破", result: "写作 5.5 → 7.5", extra: "总分 7.0", period: "12 节课＋一个多月督学", summary: "此前已经考过两次，写作仍停在 5.5。通过课程训练与一个多月督学，逐步调整写作方法、落实日常练习。", images: ["m-1", "m-2"] },
  { name: "Z同学", tag: "口语突破", result: "口语 6.0 → 7.0", extra: "6 次课", period: "针对性口语训练", summary: "有一定词汇和语法基础，却长期卡分。训练聚焦理清思路、自然表达和稳定答题结构，让回答更贴合问题。", images: ["z-1"] },
  { name: "K同学", tag: "督学陪练", result: "总分 7.0", extra: "阅读 8.5 · 口语 6.5", period: "一个月督学陪练", summary: "考过两次仍未达到总分 7，阅读发挥不稳定，也因备考感到焦虑。通过每日督学、陪练与错题复盘，重新建立学习节奏。", images: ["k-1", "k-2"] },
  { name: "H同学", tag: "短期备考", result: "总分 6.0", extra: "写作 6.5", period: "两周纸笔备考", summary: "四级险过，六级考了三次未过，只剩两周准备纸笔考试。原本预期 5.0–5.5，最终总分 6.0、写作 6.5。", images: ["h-1"] }
];
function j() {
  const [a, c] = h(null), [i, r] = h(0), u = y(null), f = y(null), g = a !== null;
  C(() => {
    var n;
    if (!g) return;
    (n = u.current) == null || n.showModal();
    const l = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var s;
      document.body.style.overflow = l, (s = f.current) == null || s.focus();
    };
  }, [g]);
  const d = () => {
    var l;
    (l = u.current) == null || l.close(), c(null);
  }, m = (l) => `/testimonials/case-stories/${l}.png?v=2`;
  return /* @__PURE__ */ t("section", { id: "cases", className: "case-stories", children: [
    /* @__PURE__ */ t("div", { className: "shell", children: [
      /* @__PURE__ */ t("header", { className: "cs-header", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "真实学习记录" }),
          /* @__PURE__ */ e("h1", { children: "每个人的起点不同，进步都有迹可循" }),
          /* @__PURE__ */ e("p", { children: "看看他们带着怎样的困惑开始，又怎样一步步走到出分。" })
        ] }),
        /* @__PURE__ */ e("span", { className: "cs-count", children: "精选学员故事" })
      ] }),
      /* @__PURE__ */ e("div", { className: "cs-grid", children: p.map((l, n) => /* @__PURE__ */ t("article", { className: "cs-card", children: [
        /* @__PURE__ */ t("button", { className: "cs-cover", type: "button", "aria-label": `查看${l.name}的反馈图片`, onClick: (s) => {
          f.current = s.currentTarget, r(0), c(n);
        }, children: [
          /* @__PURE__ */ e("img", { src: m(l.images[0]), alt: `${l.name}匿名成绩与学习反馈`, width: "300", height: "300", loading: "lazy" }),
          /* @__PURE__ */ t("span", { children: [
            l.images.length,
            " 张反馈 · 点击查看 ↗"
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "cs-copy", children: [
          /* @__PURE__ */ t("div", { className: "cs-person", children: [
            /* @__PURE__ */ e("h2", { children: l.name }),
            /* @__PURE__ */ e("span", { children: l.tag })
          ] }),
          /* @__PURE__ */ e("p", { className: "cs-result", children: l.result }),
          /* @__PURE__ */ e("p", { className: "cs-extra", children: l.extra }),
          /* @__PURE__ */ e("p", { className: "cs-summary", children: l.summary }),
          /* @__PURE__ */ e("div", { className: "cs-period", children: l.period })
        ] })
      ] }, l.name)) })
    ] }),
    a !== null && /* @__PURE__ */ e("dialog", { className: "sf-dialog", ref: u, "aria-label": `${p[a].name}反馈图片`, onCancel: (l) => {
      l.preventDefault(), d();
    }, onClick: (l) => {
      l.target === l.currentTarget && d();
    }, onKeyDown: (l) => {
      l.key === "ArrowLeft" && r((n) => (n + p[a].images.length - 1) % p[a].images.length), l.key === "ArrowRight" && r((n) => (n + 1) % p[a].images.length);
    }, children: /* @__PURE__ */ t("div", { className: "sf-viewer", children: [
      /* @__PURE__ */ t("div", { className: "sf-toolbar", children: [
        /* @__PURE__ */ t("span", { children: [
          p[a].name,
          " · ",
          i + 1,
          " / ",
          p[a].images.length
        ] }),
        /* @__PURE__ */ e("button", { autoFocus: !0, type: "button", onClick: d, "aria-label": "关闭案例图片", children: "关闭 ✕" })
      ] }),
      /* @__PURE__ */ e("img", { src: m(p[a].images[i]), alt: `${p[a].name}反馈 ${i + 1}` }),
      p[a].images.length > 1 && /* @__PURE__ */ t("div", { className: "sf-controls", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => r((l) => (l + p[a].images.length - 1) % p[a].images.length), children: "← 上一张" }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => r((l) => (l + 1) % p[a].images.length), children: "下一张 →" })
      ] })
    ] }) })
  ] });
}
function V({ onClose: a }) {
  const [c, i] = h("phone"), [r, u] = h(""), [f, g] = h(""), [d, m] = h(!1), [l, n] = h(0), [s, v] = h(""), [N, b] = h(""), [L, T] = h(!1), [F, A] = h(null), M = y(null), x = c === "phone" ? /^1[3-9]\d{9}$/.test(r.trim()) : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.trim());
  C(() => {
    var $;
    ($ = M.current) == null || $.showModal();
    const o = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = o;
    };
  }, []), C(() => {
    if (!l) return;
    const o = setTimeout(() => n(($) => $ - 1), 1e3);
    return () => clearTimeout(o);
  }, [l]);
  const S = (o) => {
    i(o), u(""), g(""), v(""), n(0), b(""), T(!1);
  }, P = () => {
    if (!x) {
      b(c === "phone" ? "请输入正确的 11 位手机号。" : "请输入有效的邮箱地址。");
      return;
    }
    v(r.trim()), n(60), b("");
  }, R = () => {
    if (!x) {
      b(c === "phone" ? "请输入正确的 11 位手机号。" : "请输入有效的邮箱地址。");
      return;
    }
    if (!d) {
      b("请先阅读并同意用户协议与隐私政策。");
      return;
    }
    if (s !== r.trim()) {
      b("请先获取当前账号的验证码。");
      return;
    }
    if (f !== "246810") {
      b("验证码不正确，请重新输入。");
      return;
    }
    b(""), T(!0);
  };
  return /* @__PURE__ */ t("dialog", { className: "vl-dialog", ref: M, "aria-labelledby": "vl-title", onCancel: (o) => {
    o.preventDefault(), a();
  }, onClick: (o) => {
    o.target === o.currentTarget && a();
  }, children: [
    /* @__PURE__ */ e("button", { className: "vl-close", type: "button", onClick: a, "aria-label": "关闭登录预览", children: "✕" }),
    /* @__PURE__ */ t("div", { className: "vl-brand", children: [
      "Edutoro ",
      /* @__PURE__ */ e("span", { children: "雅思" })
    ] }),
    F ? /* @__PURE__ */ t(D, { children: [
      /* @__PURE__ */ e("h2", { id: "vl-title", children: F }),
      /* @__PURE__ */ e("p", { className: "vl-subtitle", children: "协议内容预览" }),
      /* @__PURE__ */ e("div", { className: "vl-policy", children: "正式协议将在上线前补充并确认。验证码登录会处理你主动提供的手机号或邮箱，用于身份验证与账号服务；详细的使用范围、保存期限及注销方式以正式协议为准。" }),
      /* @__PURE__ */ e("button", { className: "vl-submit", onClick: () => A(null), type: "button", children: "返回登录" })
    ] }) : L ? /* @__PURE__ */ t("div", { className: "vl-success", children: [
      /* @__PURE__ */ e("span", { children: "✓" }),
      /* @__PURE__ */ e("h2", { id: "vl-title", children: "验证码校验通过" }),
      /* @__PURE__ */ e("p", { children: "登录流程体验已完成" }),
      /* @__PURE__ */ e("div", { className: "vl-demo", children: "当前为本地演示，没有创建账号或修改登录状态。" }),
      /* @__PURE__ */ e("button", { type: "button", className: "vl-submit", onClick: a, children: "完成预览" })
    ] }) : /* @__PURE__ */ t(D, { children: [
      /* @__PURE__ */ e("h2", { id: "vl-title", children: "欢迎来到 Edutoro" }),
      /* @__PURE__ */ e("p", { className: "vl-subtitle", children: "登录账号，让每一步备考都有记录。" }),
      /* @__PURE__ */ t("div", { className: "vl-tabs", role: "tablist", "aria-label": "登录方式", children: [
        /* @__PURE__ */ e("button", { type: "button", role: "tab", "aria-selected": c === "phone", onClick: () => S("phone"), children: "手机号登录" }),
        /* @__PURE__ */ e("button", { type: "button", role: "tab", "aria-selected": c === "email", onClick: () => S("email"), children: "邮箱登录" })
      ] }),
      /* @__PURE__ */ t("form", { onSubmit: (o) => {
        o.preventDefault(), R();
      }, noValidate: !0, children: [
        /* @__PURE__ */ e("label", { className: "vl-label", htmlFor: "vl-account", children: c === "phone" ? "手机号" : "邮箱地址" }),
        /* @__PURE__ */ t("div", { className: "vl-field", children: [
          c === "phone" && /* @__PURE__ */ e("span", { className: "vl-prefix", children: "+86" }),
          /* @__PURE__ */ e("input", { id: "vl-account", type: c === "phone" ? "tel" : "email", autoComplete: c === "phone" ? "tel-national" : "email", placeholder: c === "phone" ? "请输入手机号" : "请输入邮箱地址", value: r, maxLength: c === "phone" ? 11 : 254, onChange: (o) => {
            u(c === "phone" ? o.target.value.replace(/\D/g, "") : o.target.value), g(""), b("");
          } })
        ] }),
        /* @__PURE__ */ e("label", { className: "vl-label", htmlFor: "vl-code", children: "验证码" }),
        /* @__PURE__ */ t("div", { className: "vl-field", children: [
          /* @__PURE__ */ e("input", { id: "vl-code", inputMode: "numeric", autoComplete: "one-time-code", maxLength: 6, placeholder: "请输入 6 位验证码", value: f, onChange: (o) => {
            g(o.target.value.replace(/\D/g, "")), b("");
          } }),
          /* @__PURE__ */ e("button", { className: "vl-send", type: "button", onClick: P, disabled: l > 0 || !x, children: l > 0 ? `${l}s 后重新获取` : "获取验证码" })
        ] }),
        N && /* @__PURE__ */ e("p", { className: "vl-error", role: "alert", children: N }),
        s && /* @__PURE__ */ t("p", { className: "vl-code-note", role: "status", children: [
          "演示验证码：",
          /* @__PURE__ */ e("strong", { children: "246810" }),
          "（未真实发送",
          c === "phone" ? "短信" : "邮件",
          "）"
        ] }),
        /* @__PURE__ */ t("div", { className: "vl-consent", children: [
          /* @__PURE__ */ e("input", { id: "vl-consent", type: "checkbox", checked: d, onChange: (o) => m(o.target.checked) }),
          /* @__PURE__ */ e("label", { htmlFor: "vl-consent", children: "我已阅读并同意" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => A("用户协议"), children: "《用户协议》" }),
          /* @__PURE__ */ e("span", { children: "和" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => A("隐私政策"), children: "《隐私政策》" })
        ] }),
        /* @__PURE__ */ e("button", { className: "vl-submit", type: "submit", disabled: !x || f.length !== 6 || !d, children: "登录 / 注册" }),
        /* @__PURE__ */ t("p", { className: "vl-register", children: [
          "未注册的",
          c === "phone" ? "手机号" : "邮箱",
          "验证通过后将自动注册"
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "vl-demo", children: "界面预览 · 验证码为本地模拟，不会创建真实账号" })
    ] })
  ] });
}
const w = [597, 598, 599, 600, 601, 602, 603, 605, 606, 609, 610, 611, 612, 613, 614, 615, 616, 618, 619, 621, 624, 625, 626, 627, 628, 629, 630, 635, 636, 637, 638, 640, 641, 642, 643, 644, 645];
function H() {
  const [a, c] = h(!1), [i, r] = h(null), u = y(null), f = y(null), g = (l) => `/testimonials/student-feedback/feedback-${w[l]}.webp`;
  C(() => {
    var n;
    if (i === null) return;
    (n = u.current) == null || n.showModal();
    const l = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var s;
      document.body.style.overflow = l, (s = f.current) == null || s.focus();
    };
  }, [i === null]);
  const d = () => {
    var l;
    (l = u.current) == null || l.close(), r(null);
  }, m = (l) => r((n) => n === null ? null : (n + l + w.length) % w.length);
  return /* @__PURE__ */ t(D, { children: [
    /* @__PURE__ */ t("section", { className: "student-feedback", "aria-labelledby": "feedback-title", children: [
      /* @__PURE__ */ t("div", { className: "shell sf-header", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "每一份努力，都值得被看见" }),
          /* @__PURE__ */ e("h2", { id: "feedback-title", children: "更多进步，藏在这些真实反馈里" }),
          /* @__PURE__ */ e("p", { className: "sf-description", children: "从备考时的陪伴，到出分后的分享，听听同学们怎么说。" })
        ] }),
        /* @__PURE__ */ e("button", { className: "sf-toggle", type: "button", onClick: () => c(!a), "aria-pressed": a, children: a ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
      ] }),
      /* @__PURE__ */ e("div", { className: `sf-wall${a || i !== null ? " sf-paused" : ""}`, children: [w].map((l, n) => /* @__PURE__ */ e("div", { className: `sf-lane sf-lane-${n}`, children: /* @__PURE__ */ e("div", { className: "sf-track", children: [0, 1].map((s) => /* @__PURE__ */ e("div", { className: "sf-group", "aria-hidden": s === 1 ? !0 : void 0, children: l.map((v) => {
        const N = w.indexOf(v);
        return /* @__PURE__ */ t("button", { type: "button", tabIndex: s === 1 ? -1 : 0, className: "sf-card", onClick: (b) => {
          f.current = b.currentTarget, r(N);
        }, "aria-label": `放大学员反馈 ${N + 1}`, children: [
          /* @__PURE__ */ e("img", { src: g(N), alt: `学员学习与出分反馈截图 ${N + 1}`, loading: "lazy", width: "250", height: "310" }),
          /* @__PURE__ */ e("span", { children: "查看完整反馈 ↗" })
        ] }, v);
      }) }, s)) }) }, n)) }),
      /* @__PURE__ */ e("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整反馈" }),
      i !== null && /* @__PURE__ */ e("dialog", { ref: u, className: "sf-dialog", "aria-label": "学员反馈大图", onCancel: (l) => {
        l.preventDefault(), d();
      }, onClick: (l) => {
        l.target === l.currentTarget && d();
      }, onKeyDown: (l) => {
        l.key === "ArrowLeft" && m(-1), l.key === "ArrowRight" && m(1);
      }, children: /* @__PURE__ */ t("div", { className: "sf-viewer", children: [
        /* @__PURE__ */ t("div", { className: "sf-toolbar", children: [
          /* @__PURE__ */ t("span", { children: [
            "学员反馈 ",
            i + 1,
            " / ",
            w.length
          ] }),
          /* @__PURE__ */ e("button", { type: "button", onClick: d, "aria-label": "关闭图片", autoFocus: !0, children: "关闭 ✕" })
        ] }),
        /* @__PURE__ */ e("img", { src: g(i), alt: `学员反馈 ${i + 1} 完整截图` }),
        /* @__PURE__ */ t("div", { className: "sf-controls", children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => m(-1), children: "← 上一张" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => m(1), children: "下一张 →" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ e(K, {})
  ] });
}
export {
  j as CaseStories,
  H as StudentFeedback,
  V as VerificationLoginPreview
};
