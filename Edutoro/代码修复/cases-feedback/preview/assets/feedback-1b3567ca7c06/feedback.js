import { __writingJsx as B, __writingReact as H } from "/assets/index-feedback-1b3567ca7c06.js";
const { jsx: e, jsxs: a, Fragment: E } = B, { useState: d, useEffect: $, useRef: y } = H, C = [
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
function I() {
  const [c, N] = d(!1), [s, u] = d(null), r = y(null), g = y(null), m = s !== null;
  $(() => {
    var i;
    if (!m) return;
    (i = r.current) == null || i.showModal();
    const l = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var p;
      document.body.style.overflow = l, (p = g.current) == null || p.focus();
    };
  }, [m]);
  const h = () => {
    var l;
    (l = r.current) == null || l.close(), u(null);
  }, o = (l) => u((i) => i === null ? null : (i + l + C.length) % C.length), t = (l) => `/testimonials/student-feedback/feedback-${l}.webp`;
  return /* @__PURE__ */ a("section", { className: "teacher-feedback", "aria-labelledby": "teacher-feedback-title", children: [
    /* @__PURE__ */ e("div", { className: "shell", children: /* @__PURE__ */ a("header", { className: "sf-header tf-header", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "师生之间 · 课堂内外" }),
        /* @__PURE__ */ e("h2", { id: "teacher-feedback-title", children: "课堂之外，也有认真回应" }),
        /* @__PURE__ */ e("p", { className: "sf-description", children: "一句鼓励、一次分享、一份继续学习的期待，记录着课堂内外的陪伴。" })
      ] }),
      /* @__PURE__ */ e("button", { type: "button", className: "sf-toggle", "aria-pressed": c, onClick: () => N(!c), children: c ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
    ] }) }),
    /* @__PURE__ */ e("div", { className: `sf-wall tf-wall${c || m ? " sf-paused" : ""}`, children: /* @__PURE__ */ e("div", { className: "sf-lane", children: /* @__PURE__ */ e("div", { className: "sf-track tf-track", children: [0, 1].map((l) => /* @__PURE__ */ e("div", { className: "sf-group", "aria-hidden": l === 1 ? !0 : void 0, children: C.map((i, p) => /* @__PURE__ */ a("article", { className: "tf-card", children: [
      /* @__PURE__ */ a("button", { className: "tf-image", type: "button", tabIndex: l === 1 ? -1 : 0, "aria-label": `查看师生交流：${i.title}`, onClick: (b) => {
        g.current = b.currentTarget, u(p);
      }, children: [
        /* @__PURE__ */ e("img", { src: t(i.id), alt: `${i.tag}：老师与学员或家长的交流截图`, loading: "lazy", width: "204", height: "230" }),
        /* @__PURE__ */ e("span", { children: "查看完整对话 ↗" })
      ] }),
      /* @__PURE__ */ a("div", { className: "tf-copy", children: [
        /* @__PURE__ */ e("span", { className: "tf-tag", children: i.tag }),
        /* @__PURE__ */ e("h3", { children: i.title })
      ] })
    ] }, i.id)) }, l)) }) }) }),
    /* @__PURE__ */ e("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整对话" }),
    s !== null && /* @__PURE__ */ e("dialog", { ref: r, className: "sf-dialog tf-dialog", "aria-label": "师生交流完整截图", onCancel: (l) => {
      l.preventDefault(), h();
    }, onClick: (l) => {
      l.target === l.currentTarget && h();
    }, onKeyDown: (l) => {
      l.key === "ArrowLeft" && o(-1), l.key === "ArrowRight" && o(1);
    }, children: /* @__PURE__ */ a("div", { className: "sf-viewer", children: [
      /* @__PURE__ */ a("div", { className: "sf-toolbar", children: [
        /* @__PURE__ */ a("span", { children: [
          C[s].tag,
          " · ",
          s + 1,
          " / 10"
        ] }),
        /* @__PURE__ */ e("button", { type: "button", autoFocus: !0, "aria-label": "关闭师生交流图片", onClick: h, children: "关闭 ✕" })
      ] }),
      /* @__PURE__ */ e("img", { src: t(C[s].id), alt: C[s].title }),
      /* @__PURE__ */ a("div", { className: "sf-controls", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => o(-1), children: "← 上一张" }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => o(1), children: "下一张 →" })
      ] })
    ] }) })
  ] });
}
const f = [
  { name: "M同学", tag: "写作突破", result: "写作 5.5 → 7.5", extra: "总分 7.0", period: "12 节课＋一个多月督学", summary: "此前已经考过两次，写作仍停在 5.5。通过课程训练与一个多月督学，逐步调整写作方法、落实日常练习。", images: ["m-1", "m-2"] },
  { name: "Z同学", tag: "口语突破", result: "口语 6.0 → 7.0", extra: "6 次课", period: "针对性口语训练", summary: "有一定词汇和语法基础，却长期卡分。训练聚焦理清思路、自然表达和稳定答题结构，让回答更贴合问题。", images: ["z-1"] },
  { name: "K同学", tag: "督学陪练", result: "总分 7.0", extra: "阅读 8.5 · 口语 6.5", period: "一个月督学陪练", summary: "考过两次仍未达到总分 7，阅读发挥不稳定，也因备考感到焦虑。通过每日督学、陪练与错题复盘，重新建立学习节奏。", images: ["k-1", "k-2"] },
  { name: "H同学", tag: "短期备考", result: "总分 6.0", extra: "写作 6.5", period: "两周纸笔备考", summary: "四级险过，六级考了三次未过，只剩两周准备纸笔考试。原本预期 5.0–5.5，最终总分 6.0、写作 6.5。", images: ["h-1"] }
];
function q() {
  const [c, N] = d(null), [s, u] = d(0), r = y(null), g = y(null), m = c !== null;
  $(() => {
    var l;
    if (!m) return;
    (l = r.current) == null || l.showModal();
    const t = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var i;
      document.body.style.overflow = t, (i = g.current) == null || i.focus();
    };
  }, [m]);
  const h = () => {
    var t;
    (t = r.current) == null || t.close(), N(null);
  }, o = (t) => `/testimonials/case-stories/${t}.png?v=2`;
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
      /* @__PURE__ */ e("div", { className: "cs-grid", children: f.map((t, l) => /* @__PURE__ */ a("article", { className: "cs-card", children: [
        /* @__PURE__ */ a("button", { className: "cs-cover", type: "button", "aria-label": `查看${t.name}的反馈图片`, onClick: (i) => {
          g.current = i.currentTarget, u(0), N(l);
        }, children: [
          /* @__PURE__ */ e("img", { src: o(t.images[0]), alt: `${t.name}匿名成绩与学习反馈`, width: "300", height: "300", loading: "lazy" }),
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
    c !== null && /* @__PURE__ */ e("dialog", { className: "sf-dialog", ref: r, "aria-label": `${f[c].name}反馈图片`, onCancel: (t) => {
      t.preventDefault(), h();
    }, onClick: (t) => {
      t.target === t.currentTarget && h();
    }, onKeyDown: (t) => {
      t.key === "ArrowLeft" && u((l) => (l + f[c].images.length - 1) % f[c].images.length), t.key === "ArrowRight" && u((l) => (l + 1) % f[c].images.length);
    }, children: /* @__PURE__ */ a("div", { className: "sf-viewer", children: [
      /* @__PURE__ */ a("div", { className: "sf-toolbar", children: [
        /* @__PURE__ */ a("span", { children: [
          f[c].name,
          " · ",
          s + 1,
          " / ",
          f[c].images.length
        ] }),
        /* @__PURE__ */ e("button", { autoFocus: !0, type: "button", onClick: h, "aria-label": "关闭案例图片", children: "关闭 ✕" })
      ] }),
      /* @__PURE__ */ e("img", { src: o(f[c].images[s]), alt: `${f[c].name}反馈 ${s + 1}` }),
      f[c].images.length > 1 && /* @__PURE__ */ a("div", { className: "sf-controls", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => u((t) => (t + f[c].images.length - 1) % f[c].images.length), children: "← 上一张" }),
        /* @__PURE__ */ e("button", { type: "button", onClick: () => u((t) => (t + 1) % f[c].images.length), children: "下一张 →" })
      ] })
    ] }) })
  ] });
}
function G({ onClose: c, onAuthenticated: N }) {
  const [s, u] = d("phone"), [r, g] = d(""), [m, h] = d(""), [o, t] = d(!1), [l, i] = d(0), [p, b] = d(""), [T, v] = d(""), [K, _] = d(!1), [k, A] = d(!1), [O, F] = d(""), [M, S] = d(null), L = y(null), D = s === "phone" ? /^1[3-9]\d{9}$/.test(r.trim()) : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.trim());
  $(() => {
    var w;
    (w = L.current) == null || w.showModal();
    const n = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = n;
    };
  }, []), $(() => {
    if (!l) return;
    const n = setTimeout(() => i((w) => w - 1), 1e3);
    return () => clearTimeout(n);
  }, [l]);
  const P = (n) => {
    u(n), g(""), h(""), b(""), i(0), v(""), F(""), _(!1);
  }, R = async (n, w) => {
    const j = await fetch(n, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(w) }), z = await j.json();
    if (!j.ok) throw new Error(z.error || "请求失败，请稍后重试。");
    return z;
  }, J = async () => {
    if (!(!D || k)) {
      A(!0), v(""), F("");
      try {
        const n = await R("/api/auth/code/send", { channel: s, account: r.trim() });
        b(r.trim()), i(60), F(n.message);
      } catch (n) {
        v(n instanceof Error ? n.message : "发送失败，请稍后重试。");
      } finally {
        A(!1);
      }
    }
  }, V = async () => {
    if (!(!D || k)) {
      if (!o) {
        v("请先阅读并同意用户协议与隐私政策。");
        return;
      }
      if (p !== r.trim()) {
        v("请先获取当前账号的验证码。");
        return;
      }
      A(!0), v("");
      try {
        const n = await R("/api/auth/code/login", { channel: s, account: r.trim(), code: m, agreed: o });
        if (!n.token || !n.user) throw new Error("登录响应异常，请重试。");
        N(n.token, n.user), c();
      } catch (n) {
        v(n instanceof Error ? n.message : "登录失败，请稍后重试。");
      } finally {
        A(!1);
      }
    }
  };
  return /* @__PURE__ */ a("dialog", { className: "vl-dialog", ref: L, "aria-labelledby": "vl-title", onCancel: (n) => {
    n.preventDefault(), c();
  }, onClick: (n) => {
    n.target === n.currentTarget && c();
  }, children: [
    /* @__PURE__ */ e("button", { className: "vl-close", type: "button", onClick: c, "aria-label": "关闭登录", children: "✕" }),
    /* @__PURE__ */ a("div", { className: "vl-brand", children: [
      "Edutoro ",
      /* @__PURE__ */ e("span", { children: "雅思" })
    ] }),
    M ? /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ e("h2", { id: "vl-title", children: M }),
      /* @__PURE__ */ e("p", { className: "vl-subtitle", children: "协议内容预览" }),
      /* @__PURE__ */ e("div", { className: "vl-policy", children: "正式协议将在上线前补充并确认。验证码登录会处理你主动提供的手机号或邮箱，用于身份验证与账号服务；详细的使用范围、保存期限及注销方式以正式协议为准。" }),
      /* @__PURE__ */ e("button", { className: "vl-submit", onClick: () => S(null), type: "button", children: "返回登录" })
    ] }) : K ? /* @__PURE__ */ a("div", { className: "vl-success", children: [
      /* @__PURE__ */ e("span", { children: "✓" }),
      /* @__PURE__ */ e("h2", { id: "vl-title", children: "验证码校验通过" }),
      /* @__PURE__ */ e("p", { children: "登录成功" }),
      /* @__PURE__ */ e("div", { className: "vl-demo", children: "账号已完成验证。" }),
      /* @__PURE__ */ e("button", { type: "button", className: "vl-submit", onClick: c, children: "完成" })
    ] }) : /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ e("h2", { id: "vl-title", children: "欢迎来到 Edutoro" }),
      /* @__PURE__ */ e("p", { className: "vl-subtitle", children: "登录账号，让每一步备考都有记录。" }),
      /* @__PURE__ */ a("div", { className: "vl-tabs", role: "tablist", "aria-label": "登录方式", children: [
        /* @__PURE__ */ e("button", { type: "button", role: "tab", "aria-selected": s === "phone", onClick: () => P("phone"), children: "手机号登录" }),
        /* @__PURE__ */ e("button", { type: "button", role: "tab", "aria-selected": s === "email", onClick: () => P("email"), children: "邮箱登录" })
      ] }),
      /* @__PURE__ */ a("form", { onSubmit: (n) => {
        n.preventDefault(), V();
      }, noValidate: !0, children: [
        /* @__PURE__ */ e("label", { className: "vl-label", htmlFor: "vl-account", children: s === "phone" ? "手机号" : "邮箱地址" }),
        /* @__PURE__ */ a("div", { className: "vl-field", children: [
          s === "phone" && /* @__PURE__ */ e("span", { className: "vl-prefix", children: "+86" }),
          /* @__PURE__ */ e("input", { id: "vl-account", type: s === "phone" ? "tel" : "email", autoComplete: s === "phone" ? "tel-national" : "email", placeholder: s === "phone" ? "请输入手机号" : "请输入邮箱地址", value: r, maxLength: s === "phone" ? 11 : 254, onChange: (n) => {
            g(s === "phone" ? n.target.value.replace(/\D/g, "") : n.target.value), h(""), v("");
          } })
        ] }),
        /* @__PURE__ */ e("label", { className: "vl-label", htmlFor: "vl-code", children: "验证码" }),
        /* @__PURE__ */ a("div", { className: "vl-field", children: [
          /* @__PURE__ */ e("input", { id: "vl-code", inputMode: "numeric", autoComplete: "one-time-code", maxLength: 6, placeholder: "请输入 6 位验证码", value: m, onChange: (n) => {
            h(n.target.value.replace(/\D/g, "")), v("");
          } }),
          /* @__PURE__ */ e("button", { className: "vl-send", type: "button", onClick: J, disabled: k || l > 0 || !D, children: l > 0 ? `${l}s 后重新获取` : k ? "处理中…" : "获取验证码" })
        ] }),
        T && /* @__PURE__ */ e("p", { className: "vl-error", role: "alert", children: T }),
        p && /* @__PURE__ */ e("p", { className: "vl-code-note", role: "status", children: O }),
        /* @__PURE__ */ a("div", { className: "vl-consent", children: [
          /* @__PURE__ */ e("input", { id: "vl-consent", type: "checkbox", checked: o, onChange: (n) => t(n.target.checked) }),
          /* @__PURE__ */ e("label", { htmlFor: "vl-consent", children: "我已阅读并同意" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => S("用户协议"), children: "《用户协议》" }),
          /* @__PURE__ */ e("span", { children: "和" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => S("隐私政策"), children: "《隐私政策》" })
        ] }),
        /* @__PURE__ */ e("button", { className: "vl-submit", type: "submit", disabled: k || !D || m.length !== 6 || !o, children: k ? "正在验证…" : "登录 / 注册" }),
        /* @__PURE__ */ a("p", { className: "vl-register", children: [
          "未注册的",
          s === "phone" ? "手机号" : "邮箱",
          "验证通过后将自动注册"
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "vl-demo", children: "验证码仅用于身份验证，请勿向他人透露" })
    ] })
  ] });
}
const x = [597, 598, 599, 600, 601, 602, 603, 605, 606, 609, 610, 611, 612, 613, 614, 615, 616, 618, 619, 621, 624, 625, 626, 627, 628, 629, 630, 635, 636, 637, 638, 640, 641, 642, 643, 644, 645];
function Q() {
  const [c, N] = d(!1), [s, u] = d(null), r = y(null), g = y(null), m = (t) => `/testimonials/student-feedback/feedback-${x[t]}.webp`;
  $(() => {
    var l;
    if (s === null) return;
    (l = r.current) == null || l.showModal();
    const t = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var i;
      document.body.style.overflow = t, (i = g.current) == null || i.focus();
    };
  }, [s === null]);
  const h = () => {
    var t;
    (t = r.current) == null || t.close(), u(null);
  }, o = (t) => u((l) => l === null ? null : (l + t + x.length) % x.length);
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ a("section", { className: "student-feedback", "aria-labelledby": "feedback-title", children: [
      /* @__PURE__ */ a("div", { className: "shell sf-header", children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("p", { className: "sf-eyebrow", children: "每一份努力，都值得被看见" }),
          /* @__PURE__ */ e("h2", { id: "feedback-title", children: "更多进步，藏在这些真实反馈里" }),
          /* @__PURE__ */ e("p", { className: "sf-description", children: "从备考时的陪伴，到出分后的分享，听听同学们怎么说。" })
        ] }),
        /* @__PURE__ */ e("button", { className: "sf-toggle", type: "button", onClick: () => N(!c), "aria-pressed": c, children: c ? "▶ 继续播放" : "Ⅱ 暂停滑动" })
      ] }),
      /* @__PURE__ */ e("div", { className: `sf-wall${c || s !== null ? " sf-paused" : ""}`, children: [x].map((t, l) => /* @__PURE__ */ e("div", { className: `sf-lane sf-lane-${l}`, children: /* @__PURE__ */ e("div", { className: "sf-track", children: [0, 1].map((i) => /* @__PURE__ */ e("div", { className: "sf-group", "aria-hidden": i === 1 ? !0 : void 0, children: t.map((p) => {
        const b = x.indexOf(p);
        return /* @__PURE__ */ a("button", { type: "button", tabIndex: i === 1 ? -1 : 0, className: "sf-card", onClick: (T) => {
          g.current = T.currentTarget, u(b);
        }, "aria-label": `放大学员反馈 ${b + 1}`, children: [
          /* @__PURE__ */ e("img", { src: m(b), alt: `学员学习与出分反馈截图 ${b + 1}`, loading: "lazy", width: "250", height: "310" }),
          /* @__PURE__ */ e("span", { children: "查看完整反馈 ↗" })
        ] }, p);
      }) }, i)) }) }, l)) }),
      /* @__PURE__ */ e("p", { className: "sf-hint", children: "鼠标悬停可暂停 · 点击图片查看完整反馈" }),
      s !== null && /* @__PURE__ */ e("dialog", { ref: r, className: "sf-dialog", "aria-label": "学员反馈大图", onCancel: (t) => {
        t.preventDefault(), h();
      }, onClick: (t) => {
        t.target === t.currentTarget && h();
      }, onKeyDown: (t) => {
        t.key === "ArrowLeft" && o(-1), t.key === "ArrowRight" && o(1);
      }, children: /* @__PURE__ */ a("div", { className: "sf-viewer", children: [
        /* @__PURE__ */ a("div", { className: "sf-toolbar", children: [
          /* @__PURE__ */ a("span", { children: [
            "学员反馈 ",
            s + 1,
            " / ",
            x.length
          ] }),
          /* @__PURE__ */ e("button", { type: "button", onClick: h, "aria-label": "关闭图片", autoFocus: !0, children: "关闭 ✕" })
        ] }),
        /* @__PURE__ */ e("img", { src: m(s), alt: `学员反馈 ${s + 1} 完整截图` }),
        /* @__PURE__ */ a("div", { className: "sf-controls", children: [
          /* @__PURE__ */ e("button", { type: "button", onClick: () => o(-1), children: "← 上一张" }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => o(1), children: "下一张 →" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ e(I, {})
  ] });
}
export {
  q as CaseStories,
  Q as StudentFeedback,
  G as VerificationLoginPreview
};
