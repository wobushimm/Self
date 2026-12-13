import { __writingJsx as Q, __writingReact as U } from "/assets/supervision-v2/footer-icp-nov05/index-nov03-1bd91ba5fa48.js";
const { jsx: t, jsxs: o, Fragment: f } = Q, { useState: r, useEffect: I, useRef: g } = U;
function X({ onClose: M, onAuthenticated: J }) {
  const [n, R] = r("phone"), [$, A] = r(""), [u, y] = r(""), [h, F] = r(""), [p, V] = r(!1), [a, m] = r(null), [T, s] = r(""), [j, v] = r(""), [L, N] = r(null), [z, C] = r(Date.now()), S = g(null), k = g(null), c = g(!1), _ = g(/* @__PURE__ */ new Map()), i = $.trim().toLowerCase(), O = `${n}:${i}`, b = n === "phone" ? /^1[3-9]\d{9}$/.test(i) : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i), w = Math.max(0, Math.ceil(((_.current.get(O) || 0) - z) / 1e3));
  I(() => {
    var l;
    (l = S.current) == null || l.showModal();
    const e = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      var d;
      (d = k.current) == null || d.abort(), document.body.style.overflow = e;
    };
  }, []), I(() => {
    const e = window.setInterval(() => C(Date.now()), 500);
    return () => window.clearInterval(e);
  }, []);
  function B(e) {
    c.current || (R(e), A(""), y(""), F(""), s(""), v(""), C(Date.now()));
  }
  function x() {
    var e;
    (e = k.current) == null || e.abort(), M();
  }
  async function E(e, l) {
    const d = new AbortController();
    k.current = d;
    const H = window.setTimeout(() => d.abort(), 2e4);
    try {
      const q = await fetch(e, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(l),
        signal: d.signal
      });
      let D;
      try {
        D = await q.json();
      } catch {
        throw new Error("登录服务响应异常，请稍后重试。");
      }
      if (!q.ok) throw new Error(D.error || "请求失败，请稍后重试。");
      return D;
    } finally {
      window.clearTimeout(H);
    }
  }
  function P(e) {
    return e instanceof Error && e.name === "AbortError" ? "请求已取消或超时，请稍后重试。" : e instanceof Error ? e.message : "网络连接失败，请稍后重试。";
  }
  async function K() {
    if (!(c.current || !b || n === "password" || w > 0)) {
      c.current = !0, m("send"), s(""), v("");
      try {
        const e = await E("/api/auth/code/send", { channel: n, account: i });
        _.current.set(O, Date.now() + Math.max(60, Number(e.retryAfter) || 60) * 1e3), C(Date.now()), v(e.message || "验证码已发送，10 分钟内有效。");
      } catch (e) {
        s(P(e));
      } finally {
        c.current = !1, m(null);
      }
    }
  }
  async function G() {
    var e;
    if (!(c.current || !b)) {
      if (n !== "password" && !p) {
        s("请先阅读并同意用户协议与隐私政策。");
        return;
      }
      if (!(n === "password" ? !h : !/^\d{6}$/.test(u))) {
        c.current = !0, m("login"), s("");
        try {
          const l = n === "password" ? await E("/api/auth/login", { email: i, password: h }) : await E("/api/auth/code/login", { channel: n, account: i, code: u, agreed: p });
          if (!l.token || !((e = l.user) != null && e.id)) throw new Error("登录响应异常，请重试。");
          J(l.token, l.user), M();
        } catch (l) {
          s(P(l));
        } finally {
          c.current = !1, m(null);
        }
      }
    }
  }
  return /* @__PURE__ */ o(
    "dialog",
    {
      className: "vl-dialog",
      ref: S,
      "aria-labelledby": "vl-title",
      onCancel: (e) => {
        e.preventDefault(), x();
      },
      onClick: (e) => {
        e.target === e.currentTarget && x();
      },
      children: [
        /* @__PURE__ */ t("button", { className: "vl-close", type: "button", onClick: x, "aria-label": "关闭登录", children: "✕" }),
        /* @__PURE__ */ o("div", { className: "vl-brand", children: [
          "Edutoro ",
          /* @__PURE__ */ t("span", { children: "雅思" })
        ] }),
        L ? /* @__PURE__ */ o(f, { children: [
          /* @__PURE__ */ t("h2", { id: "vl-title", children: L }),
          /* @__PURE__ */ t("div", { className: "vl-policy", children: "正式协议尚待运营主体确认，当前页面仅供功能验收。验证码登录会处理你主动提供的手机号或邮箱，用于身份验证与账号服务。公开上线前需补齐正式条款、联系方式及账号注销方式。" }),
          /* @__PURE__ */ t("button", { className: "vl-submit", type: "button", onClick: () => N(null), children: "返回登录" })
        ] }) : /* @__PURE__ */ o(f, { children: [
          /* @__PURE__ */ t("h2", { id: "vl-title", children: "登录 / 注册" }),
          /* @__PURE__ */ t("p", { className: "vl-subtitle", children: "登录账号，同步学习记录和剩余积分。" }),
          /* @__PURE__ */ t("div", { className: "vl-tabs", role: "group", "aria-label": "登录方式", children: [["phone", "手机号验证码"], ["email", "邮箱验证码"], ["password", "密码登录"]].map(([e, l]) => /* @__PURE__ */ t("button", { type: "button", "aria-pressed": n === e, disabled: !!a, onClick: () => B(e), children: l }, e)) }),
          /* @__PURE__ */ o("form", { onSubmit: (e) => {
            e.preventDefault(), G();
          }, noValidate: !0, children: [
            /* @__PURE__ */ t("label", { className: "vl-label", htmlFor: "vl-account", children: n === "phone" ? "手机号" : "邮箱地址" }),
            /* @__PURE__ */ o("div", { className: "vl-field", children: [
              n === "phone" && /* @__PURE__ */ t("span", { className: "vl-prefix", children: "+86" }),
              /* @__PURE__ */ t(
                "input",
                {
                  id: "vl-account",
                  type: n === "phone" ? "tel" : "email",
                  autoComplete: n === "phone" ? "tel-national" : "username",
                  maxLength: n === "phone" ? 11 : 254,
                  disabled: !!a,
                  placeholder: n === "phone" ? "请输入 11 位手机号" : "请输入注册邮箱",
                  value: $,
                  onChange: (e) => {
                    A(n === "phone" ? e.target.value.replace(/\D/g, "") : e.target.value), y(""), s(""), v("");
                  }
                }
              )
            ] }),
            n === "password" ? /* @__PURE__ */ o(f, { children: [
              /* @__PURE__ */ t("label", { className: "vl-label", htmlFor: "vl-password", children: "密码" }),
              /* @__PURE__ */ t("div", { className: "vl-field", children: /* @__PURE__ */ t(
                "input",
                {
                  id: "vl-password",
                  type: "password",
                  autoComplete: "current-password",
                  placeholder: "请输入原账号密码",
                  disabled: !!a,
                  value: h,
                  onChange: (e) => {
                    F(e.target.value), s("");
                  }
                }
              ) })
            ] }) : /* @__PURE__ */ o(f, { children: [
              /* @__PURE__ */ t("label", { className: "vl-label", htmlFor: "vl-code", children: "验证码" }),
              /* @__PURE__ */ o("div", { className: "vl-field", children: [
                /* @__PURE__ */ t(
                  "input",
                  {
                    id: "vl-code",
                    inputMode: "numeric",
                    autoComplete: "one-time-code",
                    maxLength: 6,
                    placeholder: "请输入 6 位验证码",
                    value: u,
                    disabled: !!a,
                    onChange: (e) => {
                      y(e.target.value.replace(/\D/g, "")), s("");
                    }
                  }
                ),
                /* @__PURE__ */ t("button", { className: "vl-send", type: "button", onClick: () => void K(), disabled: !!a || w > 0 || !b, children: w > 0 ? `${w}s 后重新获取` : a === "send" ? "正在发送…" : "获取验证码" })
              ] })
            ] }),
            T && /* @__PURE__ */ t("p", { className: "vl-error", role: "alert", children: T }),
            j && /* @__PURE__ */ t("p", { className: "vl-code-note", role: "status", children: j }),
            n !== "password" && /* @__PURE__ */ o("div", { className: "vl-consent", children: [
              /* @__PURE__ */ t("input", { id: "vl-consent", type: "checkbox", checked: p, disabled: !!a, onChange: (e) => V(e.target.checked) }),
              /* @__PURE__ */ t("label", { htmlFor: "vl-consent", children: "我已阅读并同意" }),
              /* @__PURE__ */ t("button", { type: "button", onClick: () => N("用户协议"), children: "《用户协议》" }),
              /* @__PURE__ */ t("span", { children: "和" }),
              /* @__PURE__ */ t("button", { type: "button", onClick: () => N("隐私政策"), children: "《隐私政策》" })
            ] }),
            /* @__PURE__ */ t("button", { className: "vl-submit", type: "submit", disabled: !!a || !b || (n === "password" ? !h : u.length !== 6 || !p), children: a === "login" ? "正在登录…" : n === "password" ? "登录" : "登录 / 注册" }),
            /* @__PURE__ */ t("p", { className: "vl-register", children: n === "password" ? "原有邮箱账号可继续使用密码登录" : `未注册的${n === "phone" ? "手机号" : "邮箱"}验证通过后将自动注册` })
          ] }),
          /* @__PURE__ */ t("div", { className: "vl-demo", children: "手机号与邮箱暂不自动合并；原邮箱账号可使用邮箱登录保留原有记录。" })
        ] })
      ]
    }
  );
}
export {
  X as VerificationLogin
};
