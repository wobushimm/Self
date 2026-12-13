import { __writingJsx as Ji, __writingReact as Gn, __writingAuth as Jr, __writingDOM as Qi } from "/assets/supervision-v2/index-writing-42623053e362.js";
const { jsx: W, jsxs: ie, Fragment: jr } = Ji, { Children: Iu, Component: Ou, Fragment: Pu, PureComponent: Fu, StrictMode: Du, Suspense: Bu, cloneElement: Lu, createContext: Mu, createElement: zr, createRef: Uu, forwardRef: Vn, isValidElement: ju, lazy: zu, memo: Wu, startTransition: Hu, use: $u, useActionState: qu, useCallback: Ku, useContext: Gu, useDebugValue: Vu, useDeferredValue: Xu, useEffect: Mt, useEffectEvent: Zu, useId: Yu, useImperativeHandle: Ju, useInsertionEffect: Qu, useLayoutEffect: eh, useMemo: tt, useOptimistic: th, useReducer: rh, useRef: rt, useState: ke, useSyncExternalStore: nh, useTransition: ih, version: ah } = Gn, Xn = "edutoro-writing-auth-token";
function ea({ onText: e, maxCharacters: r = 4e3 }) {
  const { currentUser: t, openAuth: o } = Jr(), [c, a] = ke(!1), [l, n] = ke(""), u = rt(null), g = rt(t == null ? void 0 : t.id);
  g.current = t == null ? void 0 : t.id, Mt(() => (a(!1), n(""), () => {
    var b;
    return (b = u.current) == null ? void 0 : b.abort();
  }), [t == null ? void 0 : t.id]);
  async function E(b) {
    var T, R;
    const I = (T = b.target.files) == null ? void 0 : T[0];
    if (b.target.value = "", !I || c) return;
    if (!t) {
      o("login", "writing");
      return;
    }
    if (!/\.docx$/i.test(I.name) || I.size > 5 * 1024 * 1024) {
      n("请上传不超过 5 MB 的 .docx 文件；旧版 .doc 请先另存为 .docx。");
      return;
    }
    const v = t.id;
    (R = u.current) == null || R.abort();
    const m = new AbortController();
    u.current = m;
    const y = window.setTimeout(() => m.abort(), 25e3);
    a(!0), n("正在提取 Word 文字…");
    try {
      const _ = window.localStorage.getItem(Xn) || "", k = await new Promise((p, P) => {
        const U = new FileReader();
        U.onload = () => p(String(U.result).split(",")[1]), U.onerror = () => P(new Error("读取文件失败，请重试。")), U.readAsDataURL(I);
      });
      if (m.signal.aborted || g.current !== v) return;
      const A = await fetch("/api/writing/extract-document", {
        method: "POST",
        signal: m.signal,
        headers: { Authorization: `Bearer ${_}`, "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: I.name, base64: k })
      }), x = await A.json().catch(() => ({}));
      if (m.signal.aborted || g.current !== v) return;
      if (A.status === 401 && o("login", "writing"), !A.ok || !x.text) throw new Error(x.error || "文档提取失败，请直接粘贴题目。");
      if (x.text.length > r) throw new Error("文字超出题目长度限制，请只保留本次题目后上传。");
      e(x.text), n(x.hasImages ? "文字已填入下方，请核对；文档中的图表请另行上传原图识别。" : "文字已填入下方，请核对并删除不属于题目的内容。");
    } catch (_) {
      g.current === v && n(m.signal.aborted ? "文件提取已中断或超时，请重试。" : _ instanceof Error ? _.message : "提取失败，请重试。");
    } finally {
      window.clearTimeout(y), g.current === v && a(!1);
    }
  }
  return /* @__PURE__ */ ie("div", { className: "mt-3", children: [
    /* @__PURE__ */ ie("label", { className: "inline-flex cursor-pointer items-center rounded-[6px] border border-black/10 px-3 py-2 text-xs font-bold", children: [
      c ? "正在提取…" : "导入 Word 题目（.docx）",
      /* @__PURE__ */ W("input", { type: "file", accept: ".docx", disabled: c, className: "hidden", onChange: E })
    ] }),
    l && /* @__PURE__ */ W("p", { role: "status", className: "mt-2 text-xs font-bold leading-6 text-[var(--ink-3)]", children: l })
  ] });
}
function ta(e) {
  return e.normalize("NFKC").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/\r\n?/g, `
`).replace(/\n{4,}/g, `


`).trim();
}
const yn = { high: 0, medium: 1, low: 2 };
function bt(e) {
  return /task|任务/i.test(e) ? "任务完成情况" : /coherence|cohesion|结构|连贯/i.test(e) ? "结构与连贯" : /grammar|语法/i.test(e) ? "语法" : /vocabulary|lexical|词汇/i.test(e) ? "词汇" : "表达";
}
const bn = ["任务完成情况", "结构与连贯", "语法", "词汇", "表达"];
function Zn(e) {
  return [...e].sort(
    (r, t) => (yn[r.severity] ?? 1) - (yn[t.severity] ?? 1) || bn.indexOf(bt(r.issueType)) - bn.indexOf(bt(t.issueType))
  );
}
class xt extends Error {
  constructor(r, t) {
    super(r), this.status = t;
  }
}
async function Yn(e, r, t, o) {
  const c = new AbortController(), a = () => c.abort();
  t.addEventListener("abort", a, { once: !0 }), t.aborted && a();
  const l = window.setTimeout(a, 2e4);
  try {
    const n = await fetch(e, {
      method: o === void 0 ? "GET" : "POST",
      headers: { Authorization: `Bearer ${r}`, "Content-Type": "application/json" },
      body: o === void 0 ? void 0 : JSON.stringify(o),
      signal: c.signal
    }), u = await n.json().catch(() => null);
    if (!n.ok) throw new xt((u == null ? void 0 : u.error) || "读取批改任务失败，请稍后重试。", n.status);
    if (!u || !("job" in u)) throw new Error("批改服务返回格式异常，请稍后查看历史记录。");
    return u;
  } finally {
    window.clearTimeout(l), t.removeEventListener("abort", a);
  }
}
async function ra(e, r, t) {
  return (await Yn("/api/writing-review", r, t, e)).job;
}
async function Jn(e, r, t) {
  return (await Yn(`/api/writing-review-jobs/${encodeURIComponent(e)}`, r, t)).job;
}
function na(e) {
  return new Promise((r, t) => {
    const o = () => {
      window.clearTimeout(c), t(new DOMException("Cancelled", "AbortError"));
    }, c = window.setTimeout(() => {
      e.removeEventListener("abort", o), r();
    }, 2e3);
    e.addEventListener("abort", o, { once: !0 }), e.aborted && o();
  });
}
async function xn(e, r, t, o) {
  let c = e, a = 0;
  const l = Date.now() + 15 * 6e4;
  for (; ; ) {
    if (t.aborted) throw new DOMException("Cancelled", "AbortError");
    if (o(c.status), c.status === "completed" || c.status === "failed") return c;
    if (Date.now() > l) throw new Error("批改仍在处理中，请稍后重新打开作文页面查询，请勿重复提交。");
    await na(t);
    try {
      const n = await Jn(c.jobId, r, t);
      if (!n) throw new xt("批改任务不存在。", 404);
      c = n, a = 0;
    } catch (n) {
      if (t.aborted || n instanceof xt && n.status < 500) throw n;
      if (++a >= 4) throw new Error("网络暂时中断，批改会在后台继续。重新打开作文页面可继续查询。");
    }
  }
}
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ia = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Qn = (...e) => e.filter((r, t, o) => !!r && r.trim() !== "" && o.indexOf(r) === t).join(" ").trim();
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var aa = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sa = Vn(
  ({
    color: e = "currentColor",
    size: r = 24,
    strokeWidth: t = 2,
    absoluteStrokeWidth: o,
    className: c = "",
    children: a,
    iconNode: l,
    ...n
  }, u) => zr(
    "svg",
    {
      ref: u,
      ...aa,
      width: r,
      height: r,
      stroke: e,
      strokeWidth: o ? Number(t) * 24 / Number(r) : t,
      className: Qn("lucide", c),
      ...n
    },
    [
      ...l.map(([g, E]) => zr(g, E)),
      ...Array.isArray(a) ? a : [a]
    ]
  )
);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ae = (e, r) => {
  const t = Vn(
    ({ className: o, ...c }, a) => zr(sa, {
      ref: a,
      iconNode: r,
      className: Qn(`lucide-${ia(e)}`, o),
      ...c
    })
  );
  return t.displayName = `${e}`, t;
};
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oa = Ae("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dr = Ae("BookMarked", [
  ["path", { d: "M10 2v8l3-3 3 3V2", key: "sqw3rj" }],
  [
    "path",
    {
      d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
      key: "k3hazp"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const la = Ae("BookOpen", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ca = Ae("Brain", [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  [
    "path",
    {
      d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
      key: "ep3f8r"
    }
  ],
  ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
  ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ei = Ae("ChartColumn", [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ti = Ae("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qr = Ae("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ua = Ae("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _n = Ae("ClipboardCheck", [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "m9 14 2 2 4-4", key: "df797q" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ri = Ae("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ha = Ae("Gift", [
  ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
  ["path", { d: "M12 8v13", key: "1c76mn" }],
  ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
  [
    "path",
    {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
      key: "1ihvrl"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ht = Ae("History", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fa = Ae("ImagePlus", [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const da = Ae("Layers", [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pa = Ae("Lightbulb", [
  [
    "path",
    {
      d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      key: "1gvzjb"
    }
  ],
  ["path", { d: "M9 18h6", key: "x1upvd" }],
  ["path", { d: "M10 22h4", key: "ceow96" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pr = Ae("ListChecks", [
  ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
  ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }],
  ["path", { d: "M13 6h8", key: "15sg57" }],
  ["path", { d: "M13 12h8", key: "h98zly" }],
  ["path", { d: "M13 18h8", key: "oe0vm4" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ni = Ae("LoaderCircle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const en = Ae("PenLine", [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ii = Ae("Save", [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ma = Ae("ShoppingBag", [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tn = Ae("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ga = Ae("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const va = Ae("Upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wa = Ae("WandSparkles", [
  [
    "path",
    {
      d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",
      key: "ul74o6"
    }
  ],
  ["path", { d: "m14 7 3 3", key: "1r5n42" }],
  ["path", { d: "M5 6v4", key: "ilb8ba" }],
  ["path", { d: "M19 14v4", key: "blhpug" }],
  ["path", { d: "M10 2v2", key: "7u0qdc" }],
  ["path", { d: "M7 8H3", key: "zfb6yr" }],
  ["path", { d: "M21 16h-4", key: "1cnmox" }],
  ["path", { d: "M11 3H9", key: "1obp7u" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ai = Ae("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
var ya = Object.create, si = Object.defineProperty, ba = Object.getOwnPropertyDescriptor, xa = Object.getOwnPropertyNames, _a = Object.getPrototypeOf, Ea = Object.prototype.hasOwnProperty, oi = (e, r) => () => (e && (r = e(e = 0)), r), fe = (e, r) => () => (r || (e((r = { exports: {} }).exports, r), e = null), r.exports), ka = (e, r, t, o) => {
  if (r && typeof r == "object" || typeof r == "function") for (var c = xa(r), a = 0, l = c.length, n; a < l; a++)
    n = c[a], !Ea.call(e, n) && n !== t && si(e, n, {
      get: ((u) => r[u]).bind(null, n),
      enumerable: !(o = ba(r, n)) || o.enumerable
    });
  return e;
}, rn = (e, r, t) => (t = e != null ? ya(_a(e)) : {}, ka(si(t, "default", {
  value: e,
  enumerable: !0
}), e)), tr = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (r, t) => (typeof require < "u" ? require : r)[t] }) : e)(function(e) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Calling `require` for "' + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
function $t(e) {
  "@babel/helpers - typeof";
  return $t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, $t(e);
}
function Sa(e, r) {
  if ($t(e) != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var o = t.call(e, r);
    if ($t(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
function Ta(e) {
  var r = Sa(e, "string");
  return $t(r) == "symbol" ? r : r + "";
}
function oe(e, r, t) {
  return (r = Ta(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = t, e;
}
var lr = class {
  /**
  * Creates a new BaseXmlComponent with the specified XML element name.
  *
  * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
  */
  constructor(e) {
    oe(
      this,
      /** The XML element name for this component (e.g., "w:p" for paragraph). */
      "rootKey",
      void 0
    ), this.rootKey = e;
  }
}, Aa = Object.seal({}), pe = class extends lr {
  /**
  * Creates a new XmlComponent.
  *
  * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
  */
  constructor(e) {
    super(e), oe(
      this,
      /**
      * Array of child components, text nodes, and attributes.
      *
      * This array forms the content of the XML element. It can contain other
      * XmlComponents, string values (text nodes), or attribute components.
      */
      "root",
      void 0
    ), this.root = new Array();
  }
  /**
  * Prepares this component and its children for XML serialization.
  *
  * This method is called by the Formatter to convert the component tree into
  * an object structure compatible with the xml library (https://www.npmjs.com/package/xml).
  * It recursively processes all children and handles special cases like
  * attribute-only elements and empty elements.
  *
  * The method can be overridden by subclasses to customize XML representation
  * or execute side effects during serialization (e.g., creating relationships).
  *
  * @param context - The serialization context containing document state
  * @returns The XML-serializable object, or undefined to exclude from output
  *
  * @example
  * ```typescript
  * // Override to add custom serialization logic
  * prepForXml(context: IContext): IXmlableObject | undefined {
  *   // Custom logic here
  *   return super.prepForXml(context);
  * }
  * ```
  */
  prepForXml(e) {
    var r;
    e.stack.push(this);
    const t = this.root.map((o) => o instanceof lr ? o.prepForXml(e) : o).filter((o) => o !== void 0);
    return e.stack.pop(), { [this.rootKey]: t.length ? t.length === 1 && (!((r = t[0]) === null || r === void 0) && r._attr) ? t[0] : t : Aa };
  }
  /**
  * Adds a child element to this component.
  *
  * @deprecated Do not use this method. It is only used internally by the library. It will be removed in a future version.
  * @param child - The child component or text string to add
  * @returns This component (for chaining)
  */
  addChildElement(e) {
    return this.root.push(e), this;
  }
}, mr = class extends pe {
  constructor(e, r) {
    super(e), oe(this, "includeIfEmpty", void 0), this.includeIfEmpty = r;
  }
  /**
  * Prepares the component for XML serialization, excluding it if empty.
  *
  * @param context - The serialization context
  * @returns The XML-serializable object, or undefined if empty
  */
  prepForXml(e) {
    const r = super.prepForXml(e);
    if (this.includeIfEmpty || r && (typeof r[this.rootKey] != "object" || Object.keys(r[this.rootKey]).length)) return r;
  }
};
function En(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(c) {
      return Object.getOwnPropertyDescriptor(e, c).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function ye(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = arguments[r] != null ? arguments[r] : {};
    r % 2 ? En(Object(t), !0).forEach(function(o) {
      oe(e, o, t[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : En(Object(t)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o));
    });
  }
  return e;
}
var _e = class extends lr {
  /**
  * Creates a new attribute component.
  *
  * @param root - The attribute data object
  */
  constructor(e) {
    super("_attr"), oe(this, "root", void 0), oe(
      this,
      /** Optional mapping from property names to XML attribute names. */
      "xmlKeys",
      void 0
    ), this.root = e;
  }
  /**
  * Converts the attribute data to an XML-serializable object.
  *
  * This method transforms the property names using xmlKeys (if defined)
  * and filters out undefined values.
  *
  * @param _ - Context (unused for attributes)
  * @returns Object with _attr key containing the mapped attributes
  */
  prepForXml(e) {
    const r = {};
    return Object.entries(this.root).forEach(([t, o]) => {
      if (o !== void 0) {
        const c = this.xmlKeys && this.xmlKeys[t] || t;
        r[c] = o;
      }
    }), { _attr: r };
  }
}, Na = class extends lr {
  /**
  * Creates a new NextAttributeComponent.
  *
  * @param root - Attribute payload with explicit key-value mappings
  */
  constructor(e) {
    super("_attr"), oe(this, "root", void 0), this.root = e;
  }
  /**
  * Converts the attribute payload to an XML-serializable object.
  *
  * Extracts the key and value from each property and filters out
  * undefined values.
  *
  * @param _ - Context (unused for attributes)
  * @returns Object with _attr key containing the attributes
  */
  prepForXml(e) {
    return { _attr: Object.values(this.root).filter(({ value: r }) => r !== void 0).reduce((r, { key: t, value: o }) => ye(ye({}, r), {}, { [t]: o }), {}) };
  }
}, De = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      val: "w:val",
      color: "w:color",
      fill: "w:fill",
      space: "w:space",
      sz: "w:sz",
      type: "w:type",
      rsidR: "w:rsidR",
      rsidRPr: "w:rsidRPr",
      rsidSect: "w:rsidSect",
      w: "w:w",
      h: "w:h",
      top: "w:top",
      right: "w:right",
      bottom: "w:bottom",
      left: "w:left",
      header: "w:header",
      footer: "w:footer",
      gutter: "w:gutter",
      linePitch: "w:linePitch",
      pos: "w:pos"
    });
  }
}, nn = /* @__PURE__ */ fe(((e, r) => {
  var t = typeof Reflect == "object" ? Reflect : null, o = t && typeof t.apply == "function" ? t.apply : function(P, U, N) {
    return Function.prototype.apply.call(P, U, N);
  }, c;
  t && typeof t.ownKeys == "function" ? c = t.ownKeys : Object.getOwnPropertySymbols ? c = function(P) {
    return Object.getOwnPropertyNames(P).concat(Object.getOwnPropertySymbols(P));
  } : c = function(P) {
    return Object.getOwnPropertyNames(P);
  };
  function a(p) {
    console && console.warn && console.warn(p);
  }
  var l = Number.isNaN || function(P) {
    return P !== P;
  };
  function n() {
    n.init.call(this);
  }
  r.exports = n, r.exports.once = k, n.EventEmitter = n, n.prototype._events = void 0, n.prototype._eventsCount = 0, n.prototype._maxListeners = void 0;
  var u = 10;
  function g(p) {
    if (typeof p != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof p);
  }
  Object.defineProperty(n, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return u;
    },
    set: function(p) {
      if (typeof p != "number" || p < 0 || l(p)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + p + ".");
      u = p;
    }
  }), n.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, n.prototype.setMaxListeners = function(P) {
    if (typeof P != "number" || P < 0 || l(P)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + P + ".");
    return this._maxListeners = P, this;
  };
  function E(p) {
    return p._maxListeners === void 0 ? n.defaultMaxListeners : p._maxListeners;
  }
  n.prototype.getMaxListeners = function() {
    return E(this);
  }, n.prototype.emit = function(P) {
    for (var U = [], N = 1; N < arguments.length; N++) U.push(arguments[N]);
    var G = P === "error", Z = this._events;
    if (Z !== void 0) G = G && Z.error === void 0;
    else if (!G) return !1;
    if (G) {
      var O;
      if (U.length > 0 && (O = U[0]), O instanceof Error) throw O;
      var H = /* @__PURE__ */ new Error("Unhandled error." + (O ? " (" + O.message + ")" : ""));
      throw H.context = O, H;
    }
    var w = Z[P];
    if (w === void 0) return !1;
    if (typeof w == "function") o(w, this, U);
    else
      for (var $ = w.length, ee = T(w, $), N = 0; N < $; ++N) o(ee[N], this, U);
    return !0;
  };
  function b(p, P, U, N) {
    var G, Z, O;
    if (g(U), Z = p._events, Z === void 0 ? (Z = p._events = /* @__PURE__ */ Object.create(null), p._eventsCount = 0) : (Z.newListener !== void 0 && (p.emit("newListener", P, U.listener ? U.listener : U), Z = p._events), O = Z[P]), O === void 0)
      O = Z[P] = U, ++p._eventsCount;
    else if (typeof O == "function" ? O = Z[P] = N ? [U, O] : [O, U] : N ? O.unshift(U) : O.push(U), G = E(p), G > 0 && O.length > G && !O.warned) {
      O.warned = !0;
      var H = /* @__PURE__ */ new Error("Possible EventEmitter memory leak detected. " + O.length + " " + String(P) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      H.name = "MaxListenersExceededWarning", H.emitter = p, H.type = P, H.count = O.length, a(H);
    }
    return p;
  }
  n.prototype.addListener = function(P, U) {
    return b(this, P, U, !1);
  }, n.prototype.on = n.prototype.addListener, n.prototype.prependListener = function(P, U) {
    return b(this, P, U, !0);
  };
  function I() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function v(p, P, U) {
    var N = {
      fired: !1,
      wrapFn: void 0,
      target: p,
      type: P,
      listener: U
    }, G = I.bind(N);
    return G.listener = U, N.wrapFn = G, G;
  }
  n.prototype.once = function(P, U) {
    return g(U), this.on(P, v(this, P, U)), this;
  }, n.prototype.prependOnceListener = function(P, U) {
    return g(U), this.prependListener(P, v(this, P, U)), this;
  }, n.prototype.removeListener = function(P, U) {
    var N, G, Z, O, H;
    if (g(U), G = this._events, G === void 0) return this;
    if (N = G[P], N === void 0) return this;
    if (N === U || N.listener === U) --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete G[P], G.removeListener && this.emit("removeListener", P, N.listener || U));
    else if (typeof N != "function") {
      for (Z = -1, O = N.length - 1; O >= 0; O--) if (N[O] === U || N[O].listener === U) {
        H = N[O].listener, Z = O;
        break;
      }
      if (Z < 0) return this;
      Z === 0 ? N.shift() : R(N, Z), N.length === 1 && (G[P] = N[0]), G.removeListener !== void 0 && this.emit("removeListener", P, H || U);
    }
    return this;
  }, n.prototype.off = n.prototype.removeListener, n.prototype.removeAllListeners = function(P) {
    var U, N = this._events, G;
    if (N === void 0) return this;
    if (N.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : N[P] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete N[P]), this;
    if (arguments.length === 0) {
      var Z = Object.keys(N), O;
      for (G = 0; G < Z.length; ++G)
        O = Z[G], O !== "removeListener" && this.removeAllListeners(O);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (U = N[P], typeof U == "function") this.removeListener(P, U);
    else if (U !== void 0) for (G = U.length - 1; G >= 0; G--) this.removeListener(P, U[G]);
    return this;
  };
  function m(p, P, U) {
    var N = p._events;
    if (N === void 0) return [];
    var G = N[P];
    return G === void 0 ? [] : typeof G == "function" ? U ? [G.listener || G] : [G] : U ? _(G) : T(G, G.length);
  }
  n.prototype.listeners = function(P) {
    return m(this, P, !0);
  }, n.prototype.rawListeners = function(P) {
    return m(this, P, !1);
  }, n.listenerCount = function(p, P) {
    return typeof p.listenerCount == "function" ? p.listenerCount(P) : y.call(p, P);
  }, n.prototype.listenerCount = y;
  function y(p) {
    var P = this._events;
    if (P !== void 0) {
      var U = P[p];
      if (typeof U == "function") return 1;
      if (U !== void 0) return U.length;
    }
    return 0;
  }
  n.prototype.eventNames = function() {
    return this._eventsCount > 0 ? c(this._events) : [];
  };
  function T(p, P) {
    for (var U = new Array(P), N = 0; N < P; ++N) U[N] = p[N];
    return U;
  }
  function R(p, P) {
    for (; P + 1 < p.length; P++) p[P] = p[P + 1];
    p.pop();
  }
  function _(p) {
    for (var P = new Array(p.length), U = 0; U < P.length; ++U) P[U] = p[U].listener || p[U];
    return P;
  }
  function k(p, P) {
    return new Promise(function(U, N) {
      function G(O) {
        p.removeListener(P, Z), N(O);
      }
      function Z() {
        typeof p.removeListener == "function" && p.removeListener("error", G), U([].slice.call(arguments));
      }
      x(p, P, Z, { once: !0 }), P !== "error" && A(p, G, { once: !0 });
    });
  }
  function A(p, P, U) {
    typeof p.on == "function" && x(p, "error", P, U);
  }
  function x(p, P, U, N) {
    if (typeof p.on == "function") N.once ? p.once(P, U) : p.on(P, U);
    else if (typeof p.addEventListener == "function") p.addEventListener(P, function G(Z) {
      N.once && p.removeEventListener(P, G), U(Z);
    });
    else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof p);
  }
})), nt = /* @__PURE__ */ fe(((e, r) => {
  typeof Object.create == "function" ? r.exports = function(o, c) {
    c && (o.super_ = c, o.prototype = Object.create(c.prototype, { constructor: {
      value: o,
      enumerable: !1,
      writable: !0,
      configurable: !0
    } }));
  } : r.exports = function(o, c) {
    if (c) {
      o.super_ = c;
      var a = function() {
      };
      a.prototype = c.prototype, o.prototype = new a(), o.prototype.constructor = o;
    }
  };
})), Be, Rt = oi((() => {
  Be = globalThis || self;
}));
function Ca(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Wr() {
  throw new Error("setTimeout has not been defined");
}
function Hr() {
  throw new Error("clearTimeout has not been defined");
}
function li(e) {
  if (Ge === setTimeout) return setTimeout(e, 0);
  if ((Ge === Wr || !Ge) && setTimeout)
    return Ge = setTimeout, setTimeout(e, 0);
  try {
    return Ge(e, 0);
  } catch {
    try {
      return Ge.call(null, e, 0);
    } catch {
      return Ge.call(this, e, 0);
    }
  }
}
function Ra(e) {
  if (Ve === clearTimeout) return clearTimeout(e);
  if ((Ve === Hr || !Ve) && clearTimeout)
    return Ve = clearTimeout, clearTimeout(e);
  try {
    return Ve(e);
  } catch {
    try {
      return Ve.call(null, e);
    } catch {
      return Ve.call(this, e);
    }
  }
}
function Ia() {
  !ft || !ut || (ft = !1, ut.length ? Xe = ut.concat(Xe) : jt = -1, Xe.length && ci());
}
function ci() {
  if (!ft) {
    var e = li(Ia);
    ft = !0;
    for (var r = Xe.length; r; ) {
      for (ut = Xe, Xe = []; ++jt < r; ) ut && ut[jt].run();
      jt = -1, r = Xe.length;
    }
    ut = null, ft = !1, Ra(e);
  }
}
function kn(e, r) {
  this.fun = e, this.array = r;
}
function Ye() {
}
var Er, Ie, Ge, Ve, Xe, ft, ut, jt, Sn, be, it = oi((() => {
  Er = { exports: {} }, Ie = Er.exports = {}, (function() {
    try {
      typeof setTimeout == "function" ? Ge = setTimeout : Ge = Wr;
    } catch {
      Ge = Wr;
    }
    try {
      typeof clearTimeout == "function" ? Ve = clearTimeout : Ve = Hr;
    } catch {
      Ve = Hr;
    }
  })(), Xe = [], ft = !1, jt = -1, Ie.nextTick = function(e) {
    var r = new Array(arguments.length - 1);
    if (arguments.length > 1) for (var t = 1; t < arguments.length; t++) r[t - 1] = arguments[t];
    Xe.push(new kn(e, r)), Xe.length === 1 && !ft && li(ci);
  }, kn.prototype.run = function() {
    this.fun.apply(null, this.array);
  }, Ie.title = "browser", Ie.browser = !0, Ie.env = {}, Ie.argv = [], Ie.version = "", Ie.versions = {}, Ie.on = Ye, Ie.addListener = Ye, Ie.once = Ye, Ie.off = Ye, Ie.removeListener = Ye, Ie.removeAllListeners = Ye, Ie.emit = Ye, Ie.prependListener = Ye, Ie.prependOnceListener = Ye, Ie.listeners = function(e) {
    return [];
  }, Ie.binding = function(e) {
    throw new Error("process.binding is not supported");
  }, Ie.cwd = function() {
    return "/";
  }, Ie.chdir = function(e) {
    throw new Error("process.chdir is not supported");
  }, Ie.umask = function() {
    return 0;
  }, Sn = Er.exports, be = /* @__PURE__ */ Ca(Sn);
})), ui = /* @__PURE__ */ fe(((e, r) => {
  r.exports = nn().EventEmitter;
})), Oa = /* @__PURE__ */ fe(((e) => {
  e.byteLength = u, e.toByteArray = E, e.fromByteArray = v;
  for (var r = [], t = [], o = typeof Uint8Array < "u" ? Uint8Array : Array, c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", a = 0, l = c.length; a < l; ++a)
    r[a] = c[a], t[c.charCodeAt(a)] = a;
  t[45] = 62, t[95] = 63;
  function n(m) {
    var y = m.length;
    if (y % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var T = m.indexOf("=");
    T === -1 && (T = y);
    var R = T === y ? 0 : 4 - T % 4;
    return [T, R];
  }
  function u(m) {
    var y = n(m), T = y[0], R = y[1];
    return (T + R) * 3 / 4 - R;
  }
  function g(m, y, T) {
    return (y + T) * 3 / 4 - T;
  }
  function E(m) {
    var y, T = n(m), R = T[0], _ = T[1], k = new o(g(m, R, _)), A = 0, x = _ > 0 ? R - 4 : R, p;
    for (p = 0; p < x; p += 4)
      y = t[m.charCodeAt(p)] << 18 | t[m.charCodeAt(p + 1)] << 12 | t[m.charCodeAt(p + 2)] << 6 | t[m.charCodeAt(p + 3)], k[A++] = y >> 16 & 255, k[A++] = y >> 8 & 255, k[A++] = y & 255;
    return _ === 2 && (y = t[m.charCodeAt(p)] << 2 | t[m.charCodeAt(p + 1)] >> 4, k[A++] = y & 255), _ === 1 && (y = t[m.charCodeAt(p)] << 10 | t[m.charCodeAt(p + 1)] << 4 | t[m.charCodeAt(p + 2)] >> 2, k[A++] = y >> 8 & 255, k[A++] = y & 255), k;
  }
  function b(m) {
    return r[m >> 18 & 63] + r[m >> 12 & 63] + r[m >> 6 & 63] + r[m & 63];
  }
  function I(m, y, T) {
    for (var R, _ = [], k = y; k < T; k += 3)
      R = (m[k] << 16 & 16711680) + (m[k + 1] << 8 & 65280) + (m[k + 2] & 255), _.push(b(R));
    return _.join("");
  }
  function v(m) {
    for (var y, T = m.length, R = T % 3, _ = [], k = 16383, A = 0, x = T - R; A < x; A += k) _.push(I(m, A, A + k > x ? x : A + k));
    return R === 1 ? (y = m[T - 1], _.push(r[y >> 2] + r[y << 4 & 63] + "==")) : R === 2 && (y = (m[T - 2] << 8) + m[T - 1], _.push(r[y >> 10] + r[y >> 4 & 63] + r[y << 2 & 63] + "=")), _.join("");
  }
})), Pa = /* @__PURE__ */ fe(((e) => {
  /*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
  e.read = function(r, t, o, c, a) {
    var l, n, u = a * 8 - c - 1, g = (1 << u) - 1, E = g >> 1, b = -7, I = o ? a - 1 : 0, v = o ? -1 : 1, m = r[t + I];
    for (I += v, l = m & (1 << -b) - 1, m >>= -b, b += u; b > 0; l = l * 256 + r[t + I], I += v, b -= 8) ;
    for (n = l & (1 << -b) - 1, l >>= -b, b += c; b > 0; n = n * 256 + r[t + I], I += v, b -= 8) ;
    if (l === 0) l = 1 - E;
    else {
      if (l === g) return n ? NaN : (m ? -1 : 1) * (1 / 0);
      n = n + Math.pow(2, c), l = l - E;
    }
    return (m ? -1 : 1) * n * Math.pow(2, l - c);
  }, e.write = function(r, t, o, c, a, l) {
    var n, u, g, E = l * 8 - a - 1, b = (1 << E) - 1, I = b >> 1, v = a === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, m = c ? 0 : l - 1, y = c ? 1 : -1, T = t < 0 || t === 0 && 1 / t < 0 ? 1 : 0;
    for (t = Math.abs(t), isNaN(t) || t === 1 / 0 ? (u = isNaN(t) ? 1 : 0, n = b) : (n = Math.floor(Math.log(t) / Math.LN2), t * (g = Math.pow(2, -n)) < 1 && (n--, g *= 2), n + I >= 1 ? t += v / g : t += v * Math.pow(2, 1 - I), t * g >= 2 && (n++, g /= 2), n + I >= b ? (u = 0, n = b) : n + I >= 1 ? (u = (t * g - 1) * Math.pow(2, a), n = n + I) : (u = t * Math.pow(2, I - 1) * Math.pow(2, a), n = 0)); a >= 8; r[o + m] = u & 255, m += y, u /= 256, a -= 8) ;
    for (n = n << a | u, E += a; E > 0; r[o + m] = n & 255, m += y, n /= 256, E -= 8) ;
    r[o + m - y] |= T * 128;
  };
}));
/*!
* The buffer module from node.js, for the browser.
*
* @author   Feross Aboukhadijeh <https://feross.org>
* @license  MIT
*/
var gr = /* @__PURE__ */ fe(((e) => {
  var r = Oa(), t = Pa(), o = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
  e.Buffer = n, e.SlowBuffer = _, e.INSPECT_MAX_BYTES = 50;
  var c = 2147483647;
  e.kMaxLength = c, n.TYPED_ARRAY_SUPPORT = a(), !n.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function a() {
    try {
      var C = new Uint8Array(1), i = { foo: function() {
        return 42;
      } };
      return Object.setPrototypeOf(i, Uint8Array.prototype), Object.setPrototypeOf(C, i), C.foo() === 42;
    } catch {
      return !1;
    }
  }
  Object.defineProperty(n.prototype, "parent", {
    enumerable: !0,
    get: function() {
      if (n.isBuffer(this))
        return this.buffer;
    }
  }), Object.defineProperty(n.prototype, "offset", {
    enumerable: !0,
    get: function() {
      if (n.isBuffer(this))
        return this.byteOffset;
    }
  });
  function l(C) {
    if (C > c) throw new RangeError('The value "' + C + '" is invalid for option "size"');
    var i = new Uint8Array(C);
    return Object.setPrototypeOf(i, n.prototype), i;
  }
  function n(C, i, s) {
    if (typeof C == "number") {
      if (typeof i == "string") throw new TypeError('The "string" argument must be of type string. Received type number');
      return b(C);
    }
    return u(C, i, s);
  }
  n.poolSize = 8192;
  function u(C, i, s) {
    if (typeof C == "string") return I(C, i);
    if (ArrayBuffer.isView(C)) return m(C);
    if (C == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof C);
    if (B(C, ArrayBuffer) || C && B(C.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (B(C, SharedArrayBuffer) || C && B(C.buffer, SharedArrayBuffer))) return y(C, i, s);
    if (typeof C == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    var d = C.valueOf && C.valueOf();
    if (d != null && d !== C) return n.from(d, i, s);
    var L = T(C);
    if (L) return L;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof C[Symbol.toPrimitive] == "function") return n.from(C[Symbol.toPrimitive]("string"), i, s);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof C);
  }
  n.from = function(C, i, s) {
    return u(C, i, s);
  }, Object.setPrototypeOf(n.prototype, Uint8Array.prototype), Object.setPrototypeOf(n, Uint8Array);
  function g(C) {
    if (typeof C != "number") throw new TypeError('"size" argument must be of type number');
    if (C < 0) throw new RangeError('The value "' + C + '" is invalid for option "size"');
  }
  function E(C, i, s) {
    return g(C), C <= 0 ? l(C) : i !== void 0 ? typeof s == "string" ? l(C).fill(i, s) : l(C).fill(i) : l(C);
  }
  n.alloc = function(C, i, s) {
    return E(C, i, s);
  };
  function b(C) {
    return g(C), l(C < 0 ? 0 : R(C) | 0);
  }
  n.allocUnsafe = function(C) {
    return b(C);
  }, n.allocUnsafeSlow = function(C) {
    return b(C);
  };
  function I(C, i) {
    if ((typeof i != "string" || i === "") && (i = "utf8"), !n.isEncoding(i)) throw new TypeError("Unknown encoding: " + i);
    var s = k(C, i) | 0, d = l(s), L = d.write(C, i);
    return L !== s && (d = d.slice(0, L)), d;
  }
  function v(C) {
    for (var i = C.length < 0 ? 0 : R(C.length) | 0, s = l(i), d = 0; d < i; d += 1) s[d] = C[d] & 255;
    return s;
  }
  function m(C) {
    if (B(C, Uint8Array)) {
      var i = new Uint8Array(C);
      return y(i.buffer, i.byteOffset, i.byteLength);
    }
    return v(C);
  }
  function y(C, i, s) {
    if (i < 0 || C.byteLength < i) throw new RangeError('"offset" is outside of buffer bounds');
    if (C.byteLength < i + (s || 0)) throw new RangeError('"length" is outside of buffer bounds');
    var d;
    return i === void 0 && s === void 0 ? d = new Uint8Array(C) : s === void 0 ? d = new Uint8Array(C, i) : d = new Uint8Array(C, i, s), Object.setPrototypeOf(d, n.prototype), d;
  }
  function T(C) {
    if (n.isBuffer(C)) {
      var i = R(C.length) | 0, s = l(i);
      return s.length === 0 || C.copy(s, 0, 0, i), s;
    }
    if (C.length !== void 0)
      return typeof C.length != "number" || h(C.length) ? l(0) : v(C);
    if (C.type === "Buffer" && Array.isArray(C.data)) return v(C.data);
  }
  function R(C) {
    if (C >= c) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + c.toString(16) + " bytes");
    return C | 0;
  }
  function _(C) {
    return +C != C && (C = 0), n.alloc(+C);
  }
  n.isBuffer = function(i) {
    return i != null && i._isBuffer === !0 && i !== n.prototype;
  }, n.compare = function(i, s) {
    if (B(i, Uint8Array) && (i = n.from(i, i.offset, i.byteLength)), B(s, Uint8Array) && (s = n.from(s, s.offset, s.byteLength)), !n.isBuffer(i) || !n.isBuffer(s)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (i === s) return 0;
    for (var d = i.length, L = s.length, K = 0, z = Math.min(d, L); K < z; ++K) if (i[K] !== s[K]) {
      d = i[K], L = s[K];
      break;
    }
    return d < L ? -1 : L < d ? 1 : 0;
  }, n.isEncoding = function(i) {
    switch (String(i).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return !0;
      default:
        return !1;
    }
  }, n.concat = function(i, s) {
    if (!Array.isArray(i)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (i.length === 0) return n.alloc(0);
    var d;
    if (s === void 0)
      for (s = 0, d = 0; d < i.length; ++d) s += i[d].length;
    var L = n.allocUnsafe(s), K = 0;
    for (d = 0; d < i.length; ++d) {
      var z = i[d];
      if (B(z, Uint8Array)) K + z.length > L.length ? n.from(z).copy(L, K) : Uint8Array.prototype.set.call(L, z, K);
      else if (n.isBuffer(z)) z.copy(L, K);
      else throw new TypeError('"list" argument must be an Array of Buffers');
      K += z.length;
    }
    return L;
  };
  function k(C, i) {
    if (n.isBuffer(C)) return C.length;
    if (ArrayBuffer.isView(C) || B(C, ArrayBuffer)) return C.byteLength;
    if (typeof C != "string") throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof C);
    var s = C.length, d = arguments.length > 2 && arguments[2] === !0;
    if (!d && s === 0) return 0;
    for (var L = !1; ; ) switch (i) {
      case "ascii":
      case "latin1":
      case "binary":
        return s;
      case "utf8":
      case "utf-8":
        return f(C).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return s * 2;
      case "hex":
        return s >>> 1;
      case "base64":
        return re(C).length;
      default:
        if (L) return d ? -1 : f(C).length;
        i = ("" + i).toLowerCase(), L = !0;
    }
  }
  n.byteLength = k;
  function A(C, i, s) {
    var d = !1;
    if ((i === void 0 || i < 0) && (i = 0), i > this.length || ((s === void 0 || s > this.length) && (s = this.length), s <= 0) || (s >>>= 0, i >>>= 0, s <= i)) return "";
    for (C || (C = "utf8"); ; ) switch (C) {
      case "hex":
        return J(this, i, s);
      case "utf8":
      case "utf-8":
        return w(this, i, s);
      case "ascii":
        return X(this, i, s);
      case "latin1":
      case "binary":
        return le(this, i, s);
      case "base64":
        return H(this, i, s);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return te(this, i, s);
      default:
        if (d) throw new TypeError("Unknown encoding: " + C);
        C = (C + "").toLowerCase(), d = !0;
    }
  }
  n.prototype._isBuffer = !0;
  function x(C, i, s) {
    var d = C[i];
    C[i] = C[s], C[s] = d;
  }
  n.prototype.swap16 = function() {
    var i = this.length;
    if (i % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var s = 0; s < i; s += 2) x(this, s, s + 1);
    return this;
  }, n.prototype.swap32 = function() {
    var i = this.length;
    if (i % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var s = 0; s < i; s += 4)
      x(this, s, s + 3), x(this, s + 1, s + 2);
    return this;
  }, n.prototype.swap64 = function() {
    var i = this.length;
    if (i % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var s = 0; s < i; s += 8)
      x(this, s, s + 7), x(this, s + 1, s + 6), x(this, s + 2, s + 5), x(this, s + 3, s + 4);
    return this;
  }, n.prototype.toString = function() {
    var i = this.length;
    return i === 0 ? "" : arguments.length === 0 ? w(this, 0, i) : A.apply(this, arguments);
  }, n.prototype.toLocaleString = n.prototype.toString, n.prototype.equals = function(i) {
    if (!n.isBuffer(i)) throw new TypeError("Argument must be a Buffer");
    return this === i ? !0 : n.compare(this, i) === 0;
  }, n.prototype.inspect = function() {
    var i = "", s = e.INSPECT_MAX_BYTES;
    return i = this.toString("hex", 0, s).replace(/(.{2})/g, "$1 ").trim(), this.length > s && (i += " ... "), "<Buffer " + i + ">";
  }, o && (n.prototype[o] = n.prototype.inspect), n.prototype.compare = function(i, s, d, L, K) {
    if (B(i, Uint8Array) && (i = n.from(i, i.offset, i.byteLength)), !n.isBuffer(i)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof i);
    if (s === void 0 && (s = 0), d === void 0 && (d = i ? i.length : 0), L === void 0 && (L = 0), K === void 0 && (K = this.length), s < 0 || d > i.length || L < 0 || K > this.length) throw new RangeError("out of range index");
    if (L >= K && s >= d) return 0;
    if (L >= K) return -1;
    if (s >= d) return 1;
    if (s >>>= 0, d >>>= 0, L >>>= 0, K >>>= 0, this === i) return 0;
    for (var z = K - L, ae = d - s, ce = Math.min(z, ae), se = this.slice(L, K), de = i.slice(s, d), ge = 0; ge < ce; ++ge) if (se[ge] !== de[ge]) {
      z = se[ge], ae = de[ge];
      break;
    }
    return z < ae ? -1 : ae < z ? 1 : 0;
  };
  function p(C, i, s, d, L) {
    if (C.length === 0) return -1;
    if (typeof s == "string" ? (d = s, s = 0) : s > 2147483647 ? s = 2147483647 : s < -2147483648 && (s = -2147483648), s = +s, h(s) && (s = L ? 0 : C.length - 1), s < 0 && (s = C.length + s), s >= C.length) {
      if (L) return -1;
      s = C.length - 1;
    } else if (s < 0) if (L) s = 0;
    else return -1;
    if (typeof i == "string" && (i = n.from(i, d)), n.isBuffer(i))
      return i.length === 0 ? -1 : P(C, i, s, d, L);
    if (typeof i == "number")
      return i = i & 255, typeof Uint8Array.prototype.indexOf == "function" ? L ? Uint8Array.prototype.indexOf.call(C, i, s) : Uint8Array.prototype.lastIndexOf.call(C, i, s) : P(C, [i], s, d, L);
    throw new TypeError("val must be string, number or Buffer");
  }
  function P(C, i, s, d, L) {
    var K = 1, z = C.length, ae = i.length;
    if (d !== void 0 && (d = String(d).toLowerCase(), d === "ucs2" || d === "ucs-2" || d === "utf16le" || d === "utf-16le")) {
      if (C.length < 2 || i.length < 2) return -1;
      K = 2, z /= 2, ae /= 2, s /= 2;
    }
    function ce(Re, Ke) {
      return K === 1 ? Re[Ke] : Re.readUInt16BE(Ke * K);
    }
    var se;
    if (L) {
      var de = -1;
      for (se = s; se < z; se++) if (ce(C, se) === ce(i, de === -1 ? 0 : se - de)) {
        if (de === -1 && (de = se), se - de + 1 === ae) return de * K;
      } else
        de !== -1 && (se -= se - de), de = -1;
    } else
      for (s + ae > z && (s = z - ae), se = s; se >= 0; se--) {
        for (var ge = !0, ve = 0; ve < ae; ve++) if (ce(C, se + ve) !== ce(i, ve)) {
          ge = !1;
          break;
        }
        if (ge) return se;
      }
    return -1;
  }
  n.prototype.includes = function(i, s, d) {
    return this.indexOf(i, s, d) !== -1;
  }, n.prototype.indexOf = function(i, s, d) {
    return p(this, i, s, d, !0);
  }, n.prototype.lastIndexOf = function(i, s, d) {
    return p(this, i, s, d, !1);
  };
  function U(C, i, s, d) {
    s = Number(s) || 0;
    var L = C.length - s;
    d ? (d = Number(d), d > L && (d = L)) : d = L;
    var K = i.length;
    d > K / 2 && (d = K / 2);
    for (var z = 0; z < d; ++z) {
      var ae = parseInt(i.substr(z * 2, 2), 16);
      if (h(ae)) return z;
      C[s + z] = ae;
    }
    return z;
  }
  function N(C, i, s, d) {
    return D(f(i, C.length - s), C, s, d);
  }
  function G(C, i, s, d) {
    return D(j(i), C, s, d);
  }
  function Z(C, i, s, d) {
    return D(re(i), C, s, d);
  }
  function O(C, i, s, d) {
    return D(M(i, C.length - s), C, s, d);
  }
  n.prototype.write = function(i, s, d, L) {
    if (s === void 0)
      L = "utf8", d = this.length, s = 0;
    else if (d === void 0 && typeof s == "string")
      L = s, d = this.length, s = 0;
    else if (isFinite(s))
      s = s >>> 0, isFinite(d) ? (d = d >>> 0, L === void 0 && (L = "utf8")) : (L = d, d = void 0);
    else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    var K = this.length - s;
    if ((d === void 0 || d > K) && (d = K), i.length > 0 && (d < 0 || s < 0) || s > this.length) throw new RangeError("Attempt to write outside buffer bounds");
    L || (L = "utf8");
    for (var z = !1; ; ) switch (L) {
      case "hex":
        return U(this, i, s, d);
      case "utf8":
      case "utf-8":
        return N(this, i, s, d);
      case "ascii":
      case "latin1":
      case "binary":
        return G(this, i, s, d);
      case "base64":
        return Z(this, i, s, d);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return O(this, i, s, d);
      default:
        if (z) throw new TypeError("Unknown encoding: " + L);
        L = ("" + L).toLowerCase(), z = !0;
    }
  }, n.prototype.toJSON = function() {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0)
    };
  };
  function H(C, i, s) {
    return i === 0 && s === C.length ? r.fromByteArray(C) : r.fromByteArray(C.slice(i, s));
  }
  function w(C, i, s) {
    s = Math.min(C.length, s);
    for (var d = [], L = i; L < s; ) {
      var K = C[L], z = null, ae = K > 239 ? 4 : K > 223 ? 3 : K > 191 ? 2 : 1;
      if (L + ae <= s) {
        var ce, se, de, ge;
        switch (ae) {
          case 1:
            K < 128 && (z = K);
            break;
          case 2:
            ce = C[L + 1], (ce & 192) === 128 && (ge = (K & 31) << 6 | ce & 63, ge > 127 && (z = ge));
            break;
          case 3:
            ce = C[L + 1], se = C[L + 2], (ce & 192) === 128 && (se & 192) === 128 && (ge = (K & 15) << 12 | (ce & 63) << 6 | se & 63, ge > 2047 && (ge < 55296 || ge > 57343) && (z = ge));
            break;
          case 4:
            ce = C[L + 1], se = C[L + 2], de = C[L + 3], (ce & 192) === 128 && (se & 192) === 128 && (de & 192) === 128 && (ge = (K & 15) << 18 | (ce & 63) << 12 | (se & 63) << 6 | de & 63, ge > 65535 && ge < 1114112 && (z = ge));
        }
      }
      z === null ? (z = 65533, ae = 1) : z > 65535 && (z -= 65536, d.push(z >>> 10 & 1023 | 55296), z = 56320 | z & 1023), d.push(z), L += ae;
    }
    return ee(d);
  }
  var $ = 4096;
  function ee(C) {
    var i = C.length;
    if (i <= $) return String.fromCharCode.apply(String, C);
    for (var s = "", d = 0; d < i; ) s += String.fromCharCode.apply(String, C.slice(d, d += $));
    return s;
  }
  function X(C, i, s) {
    var d = "";
    s = Math.min(C.length, s);
    for (var L = i; L < s; ++L) d += String.fromCharCode(C[L] & 127);
    return d;
  }
  function le(C, i, s) {
    var d = "";
    s = Math.min(C.length, s);
    for (var L = i; L < s; ++L) d += String.fromCharCode(C[L]);
    return d;
  }
  function J(C, i, s) {
    var d = C.length;
    (!i || i < 0) && (i = 0), (!s || s < 0 || s > d) && (s = d);
    for (var L = "", K = i; K < s; ++K) L += q[C[K]];
    return L;
  }
  function te(C, i, s) {
    for (var d = C.slice(i, s), L = "", K = 0; K < d.length - 1; K += 2) L += String.fromCharCode(d[K] + d[K + 1] * 256);
    return L;
  }
  n.prototype.slice = function(i, s) {
    var d = this.length;
    i = ~~i, s = s === void 0 ? d : ~~s, i < 0 ? (i += d, i < 0 && (i = 0)) : i > d && (i = d), s < 0 ? (s += d, s < 0 && (s = 0)) : s > d && (s = d), s < i && (s = i);
    var L = this.subarray(i, s);
    return Object.setPrototypeOf(L, n.prototype), L;
  };
  function V(C, i, s) {
    if (C % 1 !== 0 || C < 0) throw new RangeError("offset is not uint");
    if (C + i > s) throw new RangeError("Trying to access beyond buffer length");
  }
  n.prototype.readUintLE = n.prototype.readUIntLE = function(i, s, d) {
    i = i >>> 0, s = s >>> 0, d || V(i, s, this.length);
    for (var L = this[i], K = 1, z = 0; ++z < s && (K *= 256); ) L += this[i + z] * K;
    return L;
  }, n.prototype.readUintBE = n.prototype.readUIntBE = function(i, s, d) {
    i = i >>> 0, s = s >>> 0, d || V(i, s, this.length);
    for (var L = this[i + --s], K = 1; s > 0 && (K *= 256); ) L += this[i + --s] * K;
    return L;
  }, n.prototype.readUint8 = n.prototype.readUInt8 = function(i, s) {
    return i = i >>> 0, s || V(i, 1, this.length), this[i];
  }, n.prototype.readUint16LE = n.prototype.readUInt16LE = function(i, s) {
    return i = i >>> 0, s || V(i, 2, this.length), this[i] | this[i + 1] << 8;
  }, n.prototype.readUint16BE = n.prototype.readUInt16BE = function(i, s) {
    return i = i >>> 0, s || V(i, 2, this.length), this[i] << 8 | this[i + 1];
  }, n.prototype.readUint32LE = n.prototype.readUInt32LE = function(i, s) {
    return i = i >>> 0, s || V(i, 4, this.length), (this[i] | this[i + 1] << 8 | this[i + 2] << 16) + this[i + 3] * 16777216;
  }, n.prototype.readUint32BE = n.prototype.readUInt32BE = function(i, s) {
    return i = i >>> 0, s || V(i, 4, this.length), this[i] * 16777216 + (this[i + 1] << 16 | this[i + 2] << 8 | this[i + 3]);
  }, n.prototype.readIntLE = function(i, s, d) {
    i = i >>> 0, s = s >>> 0, d || V(i, s, this.length);
    for (var L = this[i], K = 1, z = 0; ++z < s && (K *= 256); ) L += this[i + z] * K;
    return K *= 128, L >= K && (L -= Math.pow(2, 8 * s)), L;
  }, n.prototype.readIntBE = function(i, s, d) {
    i = i >>> 0, s = s >>> 0, d || V(i, s, this.length);
    for (var L = s, K = 1, z = this[i + --L]; L > 0 && (K *= 256); ) z += this[i + --L] * K;
    return K *= 128, z >= K && (z -= Math.pow(2, 8 * s)), z;
  }, n.prototype.readInt8 = function(i, s) {
    return i = i >>> 0, s || V(i, 1, this.length), this[i] & 128 ? (255 - this[i] + 1) * -1 : this[i];
  }, n.prototype.readInt16LE = function(i, s) {
    i = i >>> 0, s || V(i, 2, this.length);
    var d = this[i] | this[i + 1] << 8;
    return d & 32768 ? d | 4294901760 : d;
  }, n.prototype.readInt16BE = function(i, s) {
    i = i >>> 0, s || V(i, 2, this.length);
    var d = this[i + 1] | this[i] << 8;
    return d & 32768 ? d | 4294901760 : d;
  }, n.prototype.readInt32LE = function(i, s) {
    return i = i >>> 0, s || V(i, 4, this.length), this[i] | this[i + 1] << 8 | this[i + 2] << 16 | this[i + 3] << 24;
  }, n.prototype.readInt32BE = function(i, s) {
    return i = i >>> 0, s || V(i, 4, this.length), this[i] << 24 | this[i + 1] << 16 | this[i + 2] << 8 | this[i + 3];
  }, n.prototype.readFloatLE = function(i, s) {
    return i = i >>> 0, s || V(i, 4, this.length), t.read(this, i, !0, 23, 4);
  }, n.prototype.readFloatBE = function(i, s) {
    return i = i >>> 0, s || V(i, 4, this.length), t.read(this, i, !1, 23, 4);
  }, n.prototype.readDoubleLE = function(i, s) {
    return i = i >>> 0, s || V(i, 8, this.length), t.read(this, i, !0, 52, 8);
  }, n.prototype.readDoubleBE = function(i, s) {
    return i = i >>> 0, s || V(i, 8, this.length), t.read(this, i, !1, 52, 8);
  };
  function F(C, i, s, d, L, K) {
    if (!n.isBuffer(C)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (i > L || i < K) throw new RangeError('"value" argument is out of bounds');
    if (s + d > C.length) throw new RangeError("Index out of range");
  }
  n.prototype.writeUintLE = n.prototype.writeUIntLE = function(i, s, d, L) {
    if (i = +i, s = s >>> 0, d = d >>> 0, !L) {
      var K = Math.pow(2, 8 * d) - 1;
      F(this, i, s, d, K, 0);
    }
    var z = 1, ae = 0;
    for (this[s] = i & 255; ++ae < d && (z *= 256); ) this[s + ae] = i / z & 255;
    return s + d;
  }, n.prototype.writeUintBE = n.prototype.writeUIntBE = function(i, s, d, L) {
    if (i = +i, s = s >>> 0, d = d >>> 0, !L) {
      var K = Math.pow(2, 8 * d) - 1;
      F(this, i, s, d, K, 0);
    }
    var z = d - 1, ae = 1;
    for (this[s + z] = i & 255; --z >= 0 && (ae *= 256); ) this[s + z] = i / ae & 255;
    return s + d;
  }, n.prototype.writeUint8 = n.prototype.writeUInt8 = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 1, 255, 0), this[s] = i & 255, s + 1;
  }, n.prototype.writeUint16LE = n.prototype.writeUInt16LE = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 2, 65535, 0), this[s] = i & 255, this[s + 1] = i >>> 8, s + 2;
  }, n.prototype.writeUint16BE = n.prototype.writeUInt16BE = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 2, 65535, 0), this[s] = i >>> 8, this[s + 1] = i & 255, s + 2;
  }, n.prototype.writeUint32LE = n.prototype.writeUInt32LE = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 4, 4294967295, 0), this[s + 3] = i >>> 24, this[s + 2] = i >>> 16, this[s + 1] = i >>> 8, this[s] = i & 255, s + 4;
  }, n.prototype.writeUint32BE = n.prototype.writeUInt32BE = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 4, 4294967295, 0), this[s] = i >>> 24, this[s + 1] = i >>> 16, this[s + 2] = i >>> 8, this[s + 3] = i & 255, s + 4;
  }, n.prototype.writeIntLE = function(i, s, d, L) {
    if (i = +i, s = s >>> 0, !L) {
      var K = Math.pow(2, 8 * d - 1);
      F(this, i, s, d, K - 1, -K);
    }
    var z = 0, ae = 1, ce = 0;
    for (this[s] = i & 255; ++z < d && (ae *= 256); )
      i < 0 && ce === 0 && this[s + z - 1] !== 0 && (ce = 1), this[s + z] = (i / ae >> 0) - ce & 255;
    return s + d;
  }, n.prototype.writeIntBE = function(i, s, d, L) {
    if (i = +i, s = s >>> 0, !L) {
      var K = Math.pow(2, 8 * d - 1);
      F(this, i, s, d, K - 1, -K);
    }
    var z = d - 1, ae = 1, ce = 0;
    for (this[s + z] = i & 255; --z >= 0 && (ae *= 256); )
      i < 0 && ce === 0 && this[s + z + 1] !== 0 && (ce = 1), this[s + z] = (i / ae >> 0) - ce & 255;
    return s + d;
  }, n.prototype.writeInt8 = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 1, 127, -128), i < 0 && (i = 255 + i + 1), this[s] = i & 255, s + 1;
  }, n.prototype.writeInt16LE = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 2, 32767, -32768), this[s] = i & 255, this[s + 1] = i >>> 8, s + 2;
  }, n.prototype.writeInt16BE = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 2, 32767, -32768), this[s] = i >>> 8, this[s + 1] = i & 255, s + 2;
  }, n.prototype.writeInt32LE = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 4, 2147483647, -2147483648), this[s] = i & 255, this[s + 1] = i >>> 8, this[s + 2] = i >>> 16, this[s + 3] = i >>> 24, s + 4;
  }, n.prototype.writeInt32BE = function(i, s, d) {
    return i = +i, s = s >>> 0, d || F(this, i, s, 4, 2147483647, -2147483648), i < 0 && (i = 4294967295 + i + 1), this[s] = i >>> 24, this[s + 1] = i >>> 16, this[s + 2] = i >>> 8, this[s + 3] = i & 255, s + 4;
  };
  function Y(C, i, s, d, L, K) {
    if (s + d > C.length) throw new RangeError("Index out of range");
    if (s < 0) throw new RangeError("Index out of range");
  }
  function Q(C, i, s, d, L) {
    return i = +i, s = s >>> 0, L || Y(C, i, s, 4), t.write(C, i, s, d, 23, 4), s + 4;
  }
  n.prototype.writeFloatLE = function(i, s, d) {
    return Q(this, i, s, !0, d);
  }, n.prototype.writeFloatBE = function(i, s, d) {
    return Q(this, i, s, !1, d);
  };
  function ne(C, i, s, d, L) {
    return i = +i, s = s >>> 0, L || Y(C, i, s, 8), t.write(C, i, s, d, 52, 8), s + 8;
  }
  n.prototype.writeDoubleLE = function(i, s, d) {
    return ne(this, i, s, !0, d);
  }, n.prototype.writeDoubleBE = function(i, s, d) {
    return ne(this, i, s, !1, d);
  }, n.prototype.copy = function(i, s, d, L) {
    if (!n.isBuffer(i)) throw new TypeError("argument should be a Buffer");
    if (d || (d = 0), !L && L !== 0 && (L = this.length), s >= i.length && (s = i.length), s || (s = 0), L > 0 && L < d && (L = d), L === d || i.length === 0 || this.length === 0) return 0;
    if (s < 0) throw new RangeError("targetStart out of bounds");
    if (d < 0 || d >= this.length) throw new RangeError("Index out of range");
    if (L < 0) throw new RangeError("sourceEnd out of bounds");
    L > this.length && (L = this.length), i.length - s < L - d && (L = i.length - s + d);
    var K = L - d;
    return this === i && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(s, d, L) : Uint8Array.prototype.set.call(i, this.subarray(d, L), s), K;
  }, n.prototype.fill = function(i, s, d, L) {
    if (typeof i == "string") {
      if (typeof s == "string" ? (L = s, s = 0, d = this.length) : typeof d == "string" && (L = d, d = this.length), L !== void 0 && typeof L != "string") throw new TypeError("encoding must be a string");
      if (typeof L == "string" && !n.isEncoding(L)) throw new TypeError("Unknown encoding: " + L);
      if (i.length === 1) {
        var K = i.charCodeAt(0);
        (L === "utf8" && K < 128 || L === "latin1") && (i = K);
      }
    } else typeof i == "number" ? i = i & 255 : typeof i == "boolean" && (i = Number(i));
    if (s < 0 || this.length < s || this.length < d) throw new RangeError("Out of range index");
    if (d <= s) return this;
    s = s >>> 0, d = d === void 0 ? this.length : d >>> 0, i || (i = 0);
    var z;
    if (typeof i == "number") for (z = s; z < d; ++z) this[z] = i;
    else {
      var ae = n.isBuffer(i) ? i : n.from(i, L), ce = ae.length;
      if (ce === 0) throw new TypeError('The value "' + i + '" is invalid for argument "value"');
      for (z = 0; z < d - s; ++z) this[z + s] = ae[z % ce];
    }
    return this;
  };
  var me = /[^+/0-9A-Za-z-_]/g;
  function S(C) {
    if (C = C.split("=")[0], C = C.trim().replace(me, ""), C.length < 2) return "";
    for (; C.length % 4 !== 0; ) C = C + "=";
    return C;
  }
  function f(C, i) {
    i = i || 1 / 0;
    for (var s, d = C.length, L = null, K = [], z = 0; z < d; ++z) {
      if (s = C.charCodeAt(z), s > 55295 && s < 57344) {
        if (!L) {
          if (s > 56319) {
            (i -= 3) > -1 && K.push(239, 191, 189);
            continue;
          } else if (z + 1 === d) {
            (i -= 3) > -1 && K.push(239, 191, 189);
            continue;
          }
          L = s;
          continue;
        }
        if (s < 56320) {
          (i -= 3) > -1 && K.push(239, 191, 189), L = s;
          continue;
        }
        s = (L - 55296 << 10 | s - 56320) + 65536;
      } else L && (i -= 3) > -1 && K.push(239, 191, 189);
      if (L = null, s < 128) {
        if ((i -= 1) < 0) break;
        K.push(s);
      } else if (s < 2048) {
        if ((i -= 2) < 0) break;
        K.push(s >> 6 | 192, s & 63 | 128);
      } else if (s < 65536) {
        if ((i -= 3) < 0) break;
        K.push(s >> 12 | 224, s >> 6 & 63 | 128, s & 63 | 128);
      } else if (s < 1114112) {
        if ((i -= 4) < 0) break;
        K.push(s >> 18 | 240, s >> 12 & 63 | 128, s >> 6 & 63 | 128, s & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return K;
  }
  function j(C) {
    for (var i = [], s = 0; s < C.length; ++s) i.push(C.charCodeAt(s) & 255);
    return i;
  }
  function M(C, i) {
    for (var s, d, L, K = [], z = 0; z < C.length && !((i -= 2) < 0); ++z)
      s = C.charCodeAt(z), d = s >> 8, L = s % 256, K.push(L), K.push(d);
    return K;
  }
  function re(C) {
    return r.toByteArray(S(C));
  }
  function D(C, i, s, d) {
    for (var L = 0; L < d && !(L + s >= i.length || L >= C.length); ++L)
      i[L + s] = C[L];
    return L;
  }
  function B(C, i) {
    return C instanceof i || C != null && C.constructor != null && C.constructor.name != null && C.constructor.name === i.name;
  }
  function h(C) {
    return C !== C;
  }
  var q = (function() {
    for (var C = "0123456789abcdef", i = new Array(256), s = 0; s < 16; ++s)
      for (var d = s * 16, L = 0; L < 16; ++L) i[d + L] = C[s] + C[L];
    return i;
  })();
})), hi = /* @__PURE__ */ fe(((e, r) => {
  r.exports = function() {
    if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
    if (typeof Symbol.iterator == "symbol") return !0;
    var o = {}, c = Symbol("test"), a = Object(c);
    if (typeof c == "string" || Object.prototype.toString.call(c) !== "[object Symbol]" || Object.prototype.toString.call(a) !== "[object Symbol]") return !1;
    var l = 42;
    o[c] = l;
    for (var n in o) return !1;
    if (typeof Object.keys == "function" && Object.keys(o).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(o).length !== 0) return !1;
    var u = Object.getOwnPropertySymbols(o);
    if (u.length !== 1 || u[0] !== c || !Object.prototype.propertyIsEnumerable.call(o, c)) return !1;
    if (typeof Object.getOwnPropertyDescriptor == "function") {
      var g = Object.getOwnPropertyDescriptor(o, c);
      if (g.value !== l || g.enumerable !== !0) return !1;
    }
    return !0;
  };
})), an = /* @__PURE__ */ fe(((e, r) => {
  var t = hi();
  r.exports = function() {
    return t() && !!Symbol.toStringTag;
  };
})), fi = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Object;
})), Fa = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Error;
})), Da = /* @__PURE__ */ fe(((e, r) => {
  r.exports = EvalError;
})), Ba = /* @__PURE__ */ fe(((e, r) => {
  r.exports = RangeError;
})), La = /* @__PURE__ */ fe(((e, r) => {
  r.exports = ReferenceError;
})), di = /* @__PURE__ */ fe(((e, r) => {
  r.exports = SyntaxError;
})), vr = /* @__PURE__ */ fe(((e, r) => {
  r.exports = TypeError;
})), Ma = /* @__PURE__ */ fe(((e, r) => {
  r.exports = URIError;
})), Ua = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Math.abs;
})), ja = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Math.floor;
})), za = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Math.max;
})), Wa = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Math.min;
})), Ha = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Math.pow;
})), $a = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Math.round;
})), qa = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Number.isNaN || function(o) {
    return o !== o;
  };
})), Ka = /* @__PURE__ */ fe(((e, r) => {
  var t = qa();
  r.exports = function(c) {
    return t(c) || c === 0 ? c : c < 0 ? -1 : 1;
  };
})), Ga = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Object.getOwnPropertyDescriptor;
})), Kt = /* @__PURE__ */ fe(((e, r) => {
  var t = Ga();
  if (t) try {
    t([], "length");
  } catch {
    t = null;
  }
  r.exports = t;
})), wr = /* @__PURE__ */ fe(((e, r) => {
  var t = Object.defineProperty || !1;
  if (t) try {
    t({}, "a", { value: 1 });
  } catch {
    t = !1;
  }
  r.exports = t;
})), Va = /* @__PURE__ */ fe(((e, r) => {
  var t = typeof Symbol < "u" && Symbol, o = hi();
  r.exports = function() {
    return typeof t != "function" || typeof Symbol != "function" || typeof t("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : o();
  };
})), pi = /* @__PURE__ */ fe(((e, r) => {
  r.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), mi = /* @__PURE__ */ fe(((e, r) => {
  r.exports = fi().getPrototypeOf || null;
})), Xa = /* @__PURE__ */ fe(((e, r) => {
  var t = "Function.prototype.bind called on incompatible ", o = Object.prototype.toString, c = Math.max, a = "[object Function]", l = function(E, b) {
    for (var I = [], v = 0; v < E.length; v += 1) I[v] = E[v];
    for (var m = 0; m < b.length; m += 1) I[m + E.length] = b[m];
    return I;
  }, n = function(E, b) {
    for (var I = [], v = b, m = 0; v < E.length; v += 1, m += 1) I[m] = E[v];
    return I;
  }, u = function(g, E) {
    for (var b = "", I = 0; I < g.length; I += 1)
      b += g[I], I + 1 < g.length && (b += E);
    return b;
  };
  r.exports = function(E) {
    var b = this;
    if (typeof b != "function" || o.apply(b) !== a) throw new TypeError(t + b);
    for (var I = n(arguments, 1), v, m = function() {
      if (this instanceof v) {
        var k = b.apply(this, l(I, arguments));
        return Object(k) === k ? k : this;
      }
      return b.apply(E, l(I, arguments));
    }, y = c(0, b.length - I.length), T = [], R = 0; R < y; R++) T[R] = "$" + R;
    if (v = Function("binder", "return function (" + u(T, ",") + "){ return binder.apply(this,arguments); }")(m), b.prototype) {
      var _ = function() {
      };
      _.prototype = b.prototype, v.prototype = new _(), _.prototype = null;
    }
    return v;
  };
})), Gt = /* @__PURE__ */ fe(((e, r) => {
  var t = Xa();
  r.exports = Function.prototype.bind || t;
})), sn = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Function.prototype.call;
})), on = /* @__PURE__ */ fe(((e, r) => {
  r.exports = Function.prototype.apply;
})), Za = /* @__PURE__ */ fe(((e, r) => {
  r.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), gi = /* @__PURE__ */ fe(((e, r) => {
  var t = Gt(), o = on(), c = sn();
  r.exports = Za() || t.call(c, o);
})), ln = /* @__PURE__ */ fe(((e, r) => {
  var t = Gt(), o = vr(), c = sn(), a = gi();
  r.exports = function(n) {
    if (n.length < 1 || typeof n[0] != "function") throw new o("a function is required");
    return a(t, c, n);
  };
})), Ya = /* @__PURE__ */ fe(((e, r) => {
  var t = ln(), o = Kt(), c;
  try {
    c = [].__proto__ === Array.prototype;
  } catch (u) {
    if (!u || typeof u != "object" || !("code" in u) || u.code !== "ERR_PROTO_ACCESS") throw u;
  }
  var a = !!c && o && o(Object.prototype, "__proto__"), l = Object, n = l.getPrototypeOf;
  r.exports = a && typeof a.get == "function" ? t([a.get]) : typeof n == "function" ? function(g) {
    return n(g == null ? g : l(g));
  } : !1;
})), vi = /* @__PURE__ */ fe(((e, r) => {
  var t = pi(), o = mi(), c = Ya();
  r.exports = t ? function(l) {
    return t(l);
  } : o ? function(l) {
    if (!l || typeof l != "object" && typeof l != "function") throw new TypeError("getProto: not an object");
    return o(l);
  } : c ? function(l) {
    return c(l);
  } : null;
})), Ja = /* @__PURE__ */ fe(((e, r) => {
  var t = Function.prototype.call, o = Object.prototype.hasOwnProperty;
  r.exports = Gt().call(t, o);
})), wi = /* @__PURE__ */ fe(((e, r) => {
  var t, o = fi(), c = Fa(), a = Da(), l = Ba(), n = La(), u = di(), g = vr(), E = Ma(), b = Ua(), I = ja(), v = za(), m = Wa(), y = Ha(), T = $a(), R = Ka(), _ = Function, k = function(M) {
    try {
      return _('"use strict"; return (' + M + ").constructor;")();
    } catch {
    }
  }, A = Kt(), x = wr(), p = function() {
    throw new g();
  }, P = A ? (function() {
    try {
      return arguments.callee, p;
    } catch {
      try {
        return A(arguments, "callee").get;
      } catch {
        return p;
      }
    }
  })() : p, U = Va()(), N = vi(), G = mi(), Z = pi(), O = on(), H = sn(), w = {}, $ = typeof Uint8Array > "u" || !N ? t : N(Uint8Array), ee = {
    __proto__: null,
    "%AggregateError%": typeof AggregateError > "u" ? t : AggregateError,
    "%Array%": Array,
    "%ArrayBuffer%": typeof ArrayBuffer > "u" ? t : ArrayBuffer,
    "%ArrayIteratorPrototype%": U && N ? N([][Symbol.iterator]()) : t,
    "%AsyncFromSyncIteratorPrototype%": t,
    "%AsyncFunction%": w,
    "%AsyncGenerator%": w,
    "%AsyncGeneratorFunction%": w,
    "%AsyncIteratorPrototype%": w,
    "%Atomics%": typeof Atomics > "u" ? t : Atomics,
    "%BigInt%": typeof BigInt > "u" ? t : BigInt,
    "%BigInt64Array%": typeof BigInt64Array > "u" ? t : BigInt64Array,
    "%BigUint64Array%": typeof BigUint64Array > "u" ? t : BigUint64Array,
    "%Boolean%": Boolean,
    "%DataView%": typeof DataView > "u" ? t : DataView,
    "%Date%": Date,
    "%decodeURI%": decodeURI,
    "%decodeURIComponent%": decodeURIComponent,
    "%encodeURI%": encodeURI,
    "%encodeURIComponent%": encodeURIComponent,
    "%Error%": c,
    "%eval%": eval,
    "%EvalError%": a,
    "%Float16Array%": typeof Float16Array > "u" ? t : Float16Array,
    "%Float32Array%": typeof Float32Array > "u" ? t : Float32Array,
    "%Float64Array%": typeof Float64Array > "u" ? t : Float64Array,
    "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? t : FinalizationRegistry,
    "%Function%": _,
    "%GeneratorFunction%": w,
    "%Int8Array%": typeof Int8Array > "u" ? t : Int8Array,
    "%Int16Array%": typeof Int16Array > "u" ? t : Int16Array,
    "%Int32Array%": typeof Int32Array > "u" ? t : Int32Array,
    "%isFinite%": isFinite,
    "%isNaN%": isNaN,
    "%IteratorPrototype%": U && N ? N(N([][Symbol.iterator]())) : t,
    "%JSON%": typeof JSON == "object" ? JSON : t,
    "%Map%": typeof Map > "u" ? t : Map,
    "%MapIteratorPrototype%": typeof Map > "u" || !U || !N ? t : N((/* @__PURE__ */ new Map())[Symbol.iterator]()),
    "%Math%": Math,
    "%Number%": Number,
    "%Object%": o,
    "%Object.getOwnPropertyDescriptor%": A,
    "%parseFloat%": parseFloat,
    "%parseInt%": parseInt,
    "%Promise%": typeof Promise > "u" ? t : Promise,
    "%Proxy%": typeof Proxy > "u" ? t : Proxy,
    "%RangeError%": l,
    "%ReferenceError%": n,
    "%Reflect%": typeof Reflect > "u" ? t : Reflect,
    "%RegExp%": RegExp,
    "%Set%": typeof Set > "u" ? t : Set,
    "%SetIteratorPrototype%": typeof Set > "u" || !U || !N ? t : N((/* @__PURE__ */ new Set())[Symbol.iterator]()),
    "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? t : SharedArrayBuffer,
    "%String%": String,
    "%StringIteratorPrototype%": U && N ? N(""[Symbol.iterator]()) : t,
    "%Symbol%": U ? Symbol : t,
    "%SyntaxError%": u,
    "%ThrowTypeError%": P,
    "%TypedArray%": $,
    "%TypeError%": g,
    "%Uint8Array%": typeof Uint8Array > "u" ? t : Uint8Array,
    "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? t : Uint8ClampedArray,
    "%Uint16Array%": typeof Uint16Array > "u" ? t : Uint16Array,
    "%Uint32Array%": typeof Uint32Array > "u" ? t : Uint32Array,
    "%URIError%": E,
    "%WeakMap%": typeof WeakMap > "u" ? t : WeakMap,
    "%WeakRef%": typeof WeakRef > "u" ? t : WeakRef,
    "%WeakSet%": typeof WeakSet > "u" ? t : WeakSet,
    "%Function.prototype.call%": H,
    "%Function.prototype.apply%": O,
    "%Object.defineProperty%": x,
    "%Object.getPrototypeOf%": G,
    "%Math.abs%": b,
    "%Math.floor%": I,
    "%Math.max%": v,
    "%Math.min%": m,
    "%Math.pow%": y,
    "%Math.round%": T,
    "%Math.sign%": R,
    "%Reflect.getPrototypeOf%": Z
  };
  if (N) try {
    null.error;
  } catch (M) {
    ee["%Error.prototype%"] = N(N(M));
  }
  var X = function M(re) {
    var D;
    if (re === "%AsyncFunction%") D = k("async function () {}");
    else if (re === "%GeneratorFunction%") D = k("function* () {}");
    else if (re === "%AsyncGeneratorFunction%") D = k("async function* () {}");
    else if (re === "%AsyncGenerator%") {
      var B = M("%AsyncGeneratorFunction%");
      B && (D = B.prototype);
    } else if (re === "%AsyncIteratorPrototype%") {
      var h = M("%AsyncGenerator%");
      h && N && (D = N(h.prototype));
    }
    return ee[re] = D, D;
  }, le = {
    __proto__: null,
    "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
    "%ArrayPrototype%": ["Array", "prototype"],
    "%ArrayProto_entries%": [
      "Array",
      "prototype",
      "entries"
    ],
    "%ArrayProto_forEach%": [
      "Array",
      "prototype",
      "forEach"
    ],
    "%ArrayProto_keys%": [
      "Array",
      "prototype",
      "keys"
    ],
    "%ArrayProto_values%": [
      "Array",
      "prototype",
      "values"
    ],
    "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
    "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
    "%AsyncGeneratorPrototype%": [
      "AsyncGeneratorFunction",
      "prototype",
      "prototype"
    ],
    "%BooleanPrototype%": ["Boolean", "prototype"],
    "%DataViewPrototype%": ["DataView", "prototype"],
    "%DatePrototype%": ["Date", "prototype"],
    "%ErrorPrototype%": ["Error", "prototype"],
    "%EvalErrorPrototype%": ["EvalError", "prototype"],
    "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
    "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
    "%FunctionPrototype%": ["Function", "prototype"],
    "%Generator%": ["GeneratorFunction", "prototype"],
    "%GeneratorPrototype%": [
      "GeneratorFunction",
      "prototype",
      "prototype"
    ],
    "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
    "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
    "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
    "%JSONParse%": ["JSON", "parse"],
    "%JSONStringify%": ["JSON", "stringify"],
    "%MapPrototype%": ["Map", "prototype"],
    "%NumberPrototype%": ["Number", "prototype"],
    "%ObjectPrototype%": ["Object", "prototype"],
    "%ObjProto_toString%": [
      "Object",
      "prototype",
      "toString"
    ],
    "%ObjProto_valueOf%": [
      "Object",
      "prototype",
      "valueOf"
    ],
    "%PromisePrototype%": ["Promise", "prototype"],
    "%PromiseProto_then%": [
      "Promise",
      "prototype",
      "then"
    ],
    "%Promise_all%": ["Promise", "all"],
    "%Promise_reject%": ["Promise", "reject"],
    "%Promise_resolve%": ["Promise", "resolve"],
    "%RangeErrorPrototype%": ["RangeError", "prototype"],
    "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
    "%RegExpPrototype%": ["RegExp", "prototype"],
    "%SetPrototype%": ["Set", "prototype"],
    "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
    "%StringPrototype%": ["String", "prototype"],
    "%SymbolPrototype%": ["Symbol", "prototype"],
    "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
    "%TypedArrayPrototype%": ["TypedArray", "prototype"],
    "%TypeErrorPrototype%": ["TypeError", "prototype"],
    "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
    "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
    "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
    "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
    "%URIErrorPrototype%": ["URIError", "prototype"],
    "%WeakMapPrototype%": ["WeakMap", "prototype"],
    "%WeakSetPrototype%": ["WeakSet", "prototype"]
  }, J = Gt(), te = Ja(), V = J.call(H, Array.prototype.concat), F = J.call(O, Array.prototype.splice), Y = J.call(H, String.prototype.replace), Q = J.call(H, String.prototype.slice), ne = J.call(H, RegExp.prototype.exec), me = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, S = /\\(\\)?/g, f = function(re) {
    var D = Q(re, 0, 1), B = Q(re, -1);
    if (D === "%" && B !== "%") throw new u("invalid intrinsic syntax, expected closing `%`");
    if (B === "%" && D !== "%") throw new u("invalid intrinsic syntax, expected opening `%`");
    var h = [];
    return Y(re, me, function(q, C, i, s) {
      h[h.length] = i ? Y(s, S, "$1") : C || q;
    }), h;
  }, j = function(re, D) {
    var B = re, h;
    if (te(le, B) && (h = le[B], B = "%" + h[0] + "%"), te(ee, B)) {
      var q = ee[B];
      if (q === w && (q = X(B)), typeof q > "u" && !D) throw new g("intrinsic " + re + " exists, but is not available. Please file an issue!");
      return {
        alias: h,
        name: B,
        value: q
      };
    }
    throw new u("intrinsic " + re + " does not exist!");
  };
  r.exports = function(re, D) {
    if (typeof re != "string" || re.length === 0) throw new g("intrinsic name must be a non-empty string");
    if (arguments.length > 1 && typeof D != "boolean") throw new g('"allowMissing" argument must be a boolean');
    if (ne(/^%?[^%]*%?$/, re) === null) throw new u("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var B = f(re), h = B.length > 0 ? B[0] : "", q = j("%" + h + "%", D), C = q.name, i = q.value, s = !1, d = q.alias;
    d && (h = d[0], F(B, V([0, 1], d)));
    for (var L = 1, K = !0; L < B.length; L += 1) {
      var z = B[L], ae = Q(z, 0, 1), ce = Q(z, -1);
      if ((ae === '"' || ae === "'" || ae === "`" || ce === '"' || ce === "'" || ce === "`") && ae !== ce) throw new u("property names with quotes must have matching quotes");
      if ((z === "constructor" || !K) && (s = !0), h += "." + z, C = "%" + h + "%", te(ee, C)) i = ee[C];
      else if (i != null) {
        if (!(z in i)) {
          if (!D) throw new g("base intrinsic for " + re + " exists, but the property is not available.");
          return;
        }
        if (A && L + 1 >= B.length) {
          var se = A(i, z);
          K = !!se, K && "get" in se && !("originalValue" in se.get) ? i = se.get : i = i[z];
        } else
          K = te(i, z), i = i[z];
        K && !s && (ee[C] = i);
      }
    }
    return i;
  };
})), yi = /* @__PURE__ */ fe(((e, r) => {
  var t = wi(), o = ln(), c = o([t("%String.prototype.indexOf%")]);
  r.exports = function(l, n) {
    var u = t(l, !!n);
    return typeof u == "function" && c(l, ".prototype.") > -1 ? o([u]) : u;
  };
})), Qa = /* @__PURE__ */ fe(((e, r) => {
  var t = an()(), o = yi()("Object.prototype.toString"), c = function(u) {
    return t && u && typeof u == "object" && Symbol.toStringTag in u ? !1 : o(u) === "[object Arguments]";
  }, a = function(u) {
    return c(u) ? !0 : u !== null && typeof u == "object" && "length" in u && typeof u.length == "number" && u.length >= 0 && o(u) !== "[object Array]" && "callee" in u && o(u.callee) === "[object Function]";
  }, l = (function() {
    return c(arguments);
  })();
  c.isLegacyArguments = a, r.exports = l ? c : a;
})), es = /* @__PURE__ */ fe(((e, r) => {
  var t = Object.prototype.toString, o = Function.prototype.toString, c = /^\s*(?:function)?\*/, a = an()(), l = Object.getPrototypeOf, n = function() {
    if (!a) return !1;
    try {
      return Function("return function*() {}")();
    } catch {
    }
  }, u;
  r.exports = function(E) {
    if (typeof E != "function") return !1;
    if (c.test(o.call(E))) return !0;
    if (!a) return t.call(E) === "[object GeneratorFunction]";
    if (!l) return !1;
    if (typeof u > "u") {
      var b = n();
      u = b ? l(b) : !1;
    }
    return l(E) === u;
  };
})), ts = /* @__PURE__ */ fe(((e, r) => {
  var t = Function.prototype.toString, o = typeof Reflect == "object" && Reflect !== null && Reflect.apply, c, a;
  if (typeof o == "function" && typeof Object.defineProperty == "function") try {
    c = Object.defineProperty({}, "length", { get: function() {
      throw a;
    } }), a = {}, o(function() {
      throw 42;
    }, null, c);
  } catch (A) {
    A !== a && (o = null);
  }
  else o = null;
  var l = /^\s*class\b/, n = function(x) {
    try {
      var p = t.call(x);
      return l.test(p);
    } catch {
      return !1;
    }
  }, u = function(x) {
    try {
      return n(x) ? !1 : (t.call(x), !0);
    } catch {
      return !1;
    }
  }, g = Object.prototype.toString, E = "[object Object]", b = "[object Function]", I = "[object GeneratorFunction]", v = "[object HTMLAllCollection]", m = "[object HTML document.all class]", y = "[object HTMLCollection]", T = typeof Symbol == "function" && !!Symbol.toStringTag, R = !(0 in [,]), _ = function() {
    return !1;
  };
  if (typeof document == "object") {
    var k = document.all;
    g.call(k) === g.call(document.all) && (_ = function(x) {
      if ((R || !x) && (typeof x > "u" || typeof x == "object")) try {
        var p = g.call(x);
        return (p === v || p === m || p === y || p === E) && x("") == null;
      } catch {
      }
      return !1;
    });
  }
  r.exports = o ? function(x) {
    if (_(x)) return !0;
    if (!x || typeof x != "function" && typeof x != "object") return !1;
    try {
      o(x, null, c);
    } catch (p) {
      if (p !== a) return !1;
    }
    return !n(x) && u(x);
  } : function(x) {
    if (_(x)) return !0;
    if (!x || typeof x != "function" && typeof x != "object") return !1;
    if (T) return u(x);
    if (n(x)) return !1;
    var p = g.call(x);
    return p !== b && p !== I && !/^\[object HTML/.test(p) ? !1 : u(x);
  };
})), rs = /* @__PURE__ */ fe(((e, r) => {
  var t = ts(), o = Object.prototype.toString, c = Object.prototype.hasOwnProperty, a = function(E, b, I) {
    for (var v = 0, m = E.length; v < m; v++) c.call(E, v) && (I == null ? b(E[v], v, E) : b.call(I, E[v], v, E));
  }, l = function(E, b, I) {
    for (var v = 0, m = E.length; v < m; v++) I == null ? b(E.charAt(v), v, E) : b.call(I, E.charAt(v), v, E);
  }, n = function(E, b, I) {
    for (var v in E) c.call(E, v) && (I == null ? b(E[v], v, E) : b.call(I, E[v], v, E));
  };
  function u(g) {
    return o.call(g) === "[object Array]";
  }
  r.exports = function(E, b, I) {
    if (!t(b)) throw new TypeError("iterator must be a function");
    var v;
    arguments.length >= 3 && (v = I), u(E) ? a(E, b, v) : typeof E == "string" ? l(E, b, v) : n(E, b, v);
  };
})), ns = /* @__PURE__ */ fe(((e, r) => {
  r.exports = [
    "Float32Array",
    "Float64Array",
    "Int8Array",
    "Int16Array",
    "Int32Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "Uint16Array",
    "Uint32Array",
    "BigInt64Array",
    "BigUint64Array"
  ];
})), is = /* @__PURE__ */ fe(((e, r) => {
  Rt();
  var t = ns(), o = typeof globalThis > "u" ? Be : globalThis;
  r.exports = function() {
    for (var a = [], l = 0; l < t.length; l++) typeof o[t[l]] == "function" && (a[a.length] = t[l]);
    return a;
  };
})), as = /* @__PURE__ */ fe(((e, r) => {
  var t = wr(), o = di(), c = vr(), a = Kt();
  r.exports = function(n, u, g) {
    if (!n || typeof n != "object" && typeof n != "function") throw new c("`obj` must be an object or a function`");
    if (typeof u != "string" && typeof u != "symbol") throw new c("`property` must be a string or a symbol`");
    if (arguments.length > 3 && typeof arguments[3] != "boolean" && arguments[3] !== null) throw new c("`nonEnumerable`, if provided, must be a boolean or null");
    if (arguments.length > 4 && typeof arguments[4] != "boolean" && arguments[4] !== null) throw new c("`nonWritable`, if provided, must be a boolean or null");
    if (arguments.length > 5 && typeof arguments[5] != "boolean" && arguments[5] !== null) throw new c("`nonConfigurable`, if provided, must be a boolean or null");
    if (arguments.length > 6 && typeof arguments[6] != "boolean") throw new c("`loose`, if provided, must be a boolean");
    var E = arguments.length > 3 ? arguments[3] : null, b = arguments.length > 4 ? arguments[4] : null, I = arguments.length > 5 ? arguments[5] : null, v = arguments.length > 6 ? arguments[6] : !1, m = !!a && a(n, u);
    if (t) t(n, u, {
      configurable: I === null && m ? m.configurable : !I,
      enumerable: E === null && m ? m.enumerable : !E,
      value: g,
      writable: b === null && m ? m.writable : !b
    });
    else if (v || !E && !b && !I) n[u] = g;
    else throw new o("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
  };
})), ss = /* @__PURE__ */ fe(((e, r) => {
  var t = wr(), o = function() {
    return !!t;
  };
  o.hasArrayLengthDefineBug = function() {
    if (!t) return null;
    try {
      return t([], "length", { value: 1 }).length !== 1;
    } catch {
      return !0;
    }
  }, r.exports = o;
})), os = /* @__PURE__ */ fe(((e, r) => {
  var t = wi(), o = as(), c = ss()(), a = Kt(), l = vr(), n = t("%Math.floor%");
  r.exports = function(g, E) {
    if (typeof g != "function") throw new l("`fn` is not a function");
    if (typeof E != "number" || E < 0 || E > 4294967295 || n(E) !== E) throw new l("`length` must be a positive 32-bit integer");
    var b = arguments.length > 2 && !!arguments[2], I = !0, v = !0;
    if ("length" in g && a) {
      var m = a(g, "length");
      m && !m.configurable && (I = !1), m && !m.writable && (v = !1);
    }
    return (I || v || !b) && (c ? o(g, "length", E, !0, !0) : o(g, "length", E)), g;
  };
})), ls = /* @__PURE__ */ fe(((e, r) => {
  var t = Gt(), o = on(), c = gi();
  r.exports = function() {
    return c(t, o, arguments);
  };
})), cs = /* @__PURE__ */ fe(((e, r) => {
  var t = os(), o = wr(), c = ln(), a = ls();
  r.exports = function(n) {
    var u = c(arguments), g = n.length - (arguments.length - 1);
    return t(u, 1 + (g > 0 ? g : 0), !0);
  }, o ? o(r.exports, "apply", { value: a }) : r.exports.apply = a;
})), bi = /* @__PURE__ */ fe(((e, r) => {
  Rt();
  var t = rs(), o = is(), c = cs(), a = yi(), l = Kt(), n = vi(), u = a("Object.prototype.toString"), g = an()(), E = typeof globalThis > "u" ? Be : globalThis, b = o(), I = a("String.prototype.slice"), v = a("Array.prototype.indexOf", !0) || function(_, k) {
    for (var A = 0; A < _.length; A += 1) if (_[A] === k) return A;
    return -1;
  }, m = { __proto__: null };
  g && l && n ? t(b, function(R) {
    var _ = new E[R]();
    if (Symbol.toStringTag in _ && n) {
      var k = n(_), A = l(k, Symbol.toStringTag);
      !A && k && (A = l(n(k), Symbol.toStringTag)), m["$" + R] = c(A.get);
    }
  }) : t(b, function(R) {
    var _ = new E[R](), k = _.slice || _.set;
    k && (m["$" + R] = c(k));
  });
  var y = function(_) {
    var k = !1;
    return t(
      m,
      /** @type {(getter: Getter, name: `\$${import('.').TypedArrayName}`) => void} */
      function(A, x) {
        if (!k) try {
          "$" + A(_) === x && (k = I(x, 1));
        } catch {
        }
      }
    ), k;
  }, T = function(_) {
    var k = !1;
    return t(
      m,
      /** @type {(getter: Getter, name: `\$${import('.').TypedArrayName}`) => void} */
      function(A, x) {
        if (!k) try {
          A(_), k = I(x, 1);
        } catch {
        }
      }
    ), k;
  };
  r.exports = function(_) {
    if (!_ || typeof _ != "object") return !1;
    if (!g) {
      var k = I(u(_), 8, -1);
      return v(b, k) > -1 ? k : k !== "Object" ? !1 : T(_);
    }
    return l ? y(_) : null;
  };
})), us = /* @__PURE__ */ fe(((e, r) => {
  var t = bi();
  r.exports = function(c) {
    return !!t(c);
  };
})), hs = /* @__PURE__ */ fe(((e) => {
  var r = Qa(), t = es(), o = bi(), c = us();
  function a(d) {
    return d.call.bind(d);
  }
  var l = typeof BigInt < "u", n = typeof Symbol < "u", u = a(Object.prototype.toString), g = a(Number.prototype.valueOf), E = a(String.prototype.valueOf), b = a(Boolean.prototype.valueOf);
  if (l) var I = a(BigInt.prototype.valueOf);
  if (n) var v = a(Symbol.prototype.valueOf);
  function m(d, L) {
    if (typeof d != "object") return !1;
    try {
      return L(d), !0;
    } catch {
      return !1;
    }
  }
  e.isArgumentsObject = r, e.isGeneratorFunction = t, e.isTypedArray = c;
  function y(d) {
    return typeof Promise < "u" && d instanceof Promise || d !== null && typeof d == "object" && typeof d.then == "function" && typeof d.catch == "function";
  }
  e.isPromise = y;
  function T(d) {
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? ArrayBuffer.isView(d) : c(d) || Y(d);
  }
  e.isArrayBufferView = T;
  function R(d) {
    return o(d) === "Uint8Array";
  }
  e.isUint8Array = R;
  function _(d) {
    return o(d) === "Uint8ClampedArray";
  }
  e.isUint8ClampedArray = _;
  function k(d) {
    return o(d) === "Uint16Array";
  }
  e.isUint16Array = k;
  function A(d) {
    return o(d) === "Uint32Array";
  }
  e.isUint32Array = A;
  function x(d) {
    return o(d) === "Int8Array";
  }
  e.isInt8Array = x;
  function p(d) {
    return o(d) === "Int16Array";
  }
  e.isInt16Array = p;
  function P(d) {
    return o(d) === "Int32Array";
  }
  e.isInt32Array = P;
  function U(d) {
    return o(d) === "Float32Array";
  }
  e.isFloat32Array = U;
  function N(d) {
    return o(d) === "Float64Array";
  }
  e.isFloat64Array = N;
  function G(d) {
    return o(d) === "BigInt64Array";
  }
  e.isBigInt64Array = G;
  function Z(d) {
    return o(d) === "BigUint64Array";
  }
  e.isBigUint64Array = Z;
  function O(d) {
    return u(d) === "[object Map]";
  }
  O.working = typeof Map < "u" && O(/* @__PURE__ */ new Map());
  function H(d) {
    return typeof Map > "u" ? !1 : O.working ? O(d) : d instanceof Map;
  }
  e.isMap = H;
  function w(d) {
    return u(d) === "[object Set]";
  }
  w.working = typeof Set < "u" && w(/* @__PURE__ */ new Set());
  function $(d) {
    return typeof Set > "u" ? !1 : w.working ? w(d) : d instanceof Set;
  }
  e.isSet = $;
  function ee(d) {
    return u(d) === "[object WeakMap]";
  }
  ee.working = typeof WeakMap < "u" && ee(/* @__PURE__ */ new WeakMap());
  function X(d) {
    return typeof WeakMap > "u" ? !1 : ee.working ? ee(d) : d instanceof WeakMap;
  }
  e.isWeakMap = X;
  function le(d) {
    return u(d) === "[object WeakSet]";
  }
  le.working = typeof WeakSet < "u" && le(/* @__PURE__ */ new WeakSet());
  function J(d) {
    return le(d);
  }
  e.isWeakSet = J;
  function te(d) {
    return u(d) === "[object ArrayBuffer]";
  }
  te.working = typeof ArrayBuffer < "u" && te(/* @__PURE__ */ new ArrayBuffer());
  function V(d) {
    return typeof ArrayBuffer > "u" ? !1 : te.working ? te(d) : d instanceof ArrayBuffer;
  }
  e.isArrayBuffer = V;
  function F(d) {
    return u(d) === "[object DataView]";
  }
  F.working = typeof ArrayBuffer < "u" && typeof DataView < "u" && F(new DataView(/* @__PURE__ */ new ArrayBuffer(1), 0, 1));
  function Y(d) {
    return typeof DataView > "u" ? !1 : F.working ? F(d) : d instanceof DataView;
  }
  e.isDataView = Y;
  var Q = typeof SharedArrayBuffer < "u" ? SharedArrayBuffer : void 0;
  function ne(d) {
    return u(d) === "[object SharedArrayBuffer]";
  }
  function me(d) {
    return typeof Q > "u" ? !1 : (typeof ne.working > "u" && (ne.working = ne(new Q())), ne.working ? ne(d) : d instanceof Q);
  }
  e.isSharedArrayBuffer = me;
  function S(d) {
    return u(d) === "[object AsyncFunction]";
  }
  e.isAsyncFunction = S;
  function f(d) {
    return u(d) === "[object Map Iterator]";
  }
  e.isMapIterator = f;
  function j(d) {
    return u(d) === "[object Set Iterator]";
  }
  e.isSetIterator = j;
  function M(d) {
    return u(d) === "[object Generator]";
  }
  e.isGeneratorObject = M;
  function re(d) {
    return u(d) === "[object WebAssembly.Module]";
  }
  e.isWebAssemblyCompiledModule = re;
  function D(d) {
    return m(d, g);
  }
  e.isNumberObject = D;
  function B(d) {
    return m(d, E);
  }
  e.isStringObject = B;
  function h(d) {
    return m(d, b);
  }
  e.isBooleanObject = h;
  function q(d) {
    return l && m(d, I);
  }
  e.isBigIntObject = q;
  function C(d) {
    return n && m(d, v);
  }
  e.isSymbolObject = C;
  function i(d) {
    return D(d) || B(d) || h(d) || q(d) || C(d);
  }
  e.isBoxedPrimitive = i;
  function s(d) {
    return typeof Uint8Array < "u" && (V(d) || me(d));
  }
  e.isAnyArrayBuffer = s, [
    "isProxy",
    "isExternal",
    "isModuleNamespaceObject"
  ].forEach(function(d) {
    Object.defineProperty(e, d, {
      enumerable: !1,
      value: function() {
        throw new Error(d + " is not supported in userland");
      }
    });
  });
})), fs = /* @__PURE__ */ fe(((e, r) => {
  r.exports = function(o) {
    return o && typeof o == "object" && typeof o.copy == "function" && typeof o.fill == "function" && typeof o.readUInt8 == "function";
  };
})), xi = /* @__PURE__ */ fe(((e) => {
  it();
  var r = Object.getOwnPropertyDescriptors || function(Y) {
    for (var Q = Object.keys(Y), ne = {}, me = 0; me < Q.length; me++) ne[Q[me]] = Object.getOwnPropertyDescriptor(Y, Q[me]);
    return ne;
  }, t = /%[sdj%]/g;
  e.format = function(F) {
    if (!x(F)) {
      for (var Y = [], Q = 0; Q < arguments.length; Q++) Y.push(l(arguments[Q]));
      return Y.join(" ");
    }
    for (var Q = 1, ne = arguments, me = ne.length, S = String(F).replace(t, function(j) {
      if (j === "%%") return "%";
      if (Q >= me) return j;
      switch (j) {
        case "%s":
          return String(ne[Q++]);
        case "%d":
          return Number(ne[Q++]);
        case "%j":
          try {
            return JSON.stringify(ne[Q++]);
          } catch {
            return "[Circular]";
          }
        default:
          return j;
      }
    }), f = ne[Q]; Q < me; f = ne[++Q]) _(f) || !N(f) ? S += " " + f : S += " " + l(f);
    return S;
  }, e.deprecate = function(F, Y) {
    if (typeof be < "u" && be.noDeprecation === !0) return F;
    if (typeof be > "u") return function() {
      return e.deprecate(F, Y).apply(this, arguments);
    };
    var Q = !1;
    function ne() {
      if (!Q) {
        if (be.throwDeprecation) throw new Error(Y);
        be.traceDeprecation ? console.trace(Y) : console.error(Y), Q = !0;
      }
      return F.apply(this, arguments);
    }
    return ne;
  };
  var o = {}, c = /^$/;
  if (be.env.NODE_DEBUG) {
    var a = be.env.NODE_DEBUG;
    a = a.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^").toUpperCase(), c = new RegExp("^" + a + "$", "i");
  }
  e.debuglog = function(F) {
    if (F = F.toUpperCase(), !o[F]) if (c.test(F)) {
      var Y = be.pid;
      o[F] = function() {
        var Q = e.format.apply(e, arguments);
        console.error("%s %d: %s", F, Y, Q);
      };
    } else o[F] = function() {
    };
    return o[F];
  };
  function l(F, Y) {
    var Q = {
      seen: [],
      stylize: u
    };
    return arguments.length >= 3 && (Q.depth = arguments[2]), arguments.length >= 4 && (Q.colors = arguments[3]), R(Y) ? Q.showHidden = Y : Y && e._extend(Q, Y), P(Q.showHidden) && (Q.showHidden = !1), P(Q.depth) && (Q.depth = 2), P(Q.colors) && (Q.colors = !1), P(Q.customInspect) && (Q.customInspect = !0), Q.colors && (Q.stylize = n), E(Q, F, Q.depth);
  }
  e.inspect = l, l.colors = {
    bold: [1, 22],
    italic: [3, 23],
    underline: [4, 24],
    inverse: [7, 27],
    white: [37, 39],
    grey: [90, 39],
    black: [30, 39],
    blue: [34, 39],
    cyan: [36, 39],
    green: [32, 39],
    magenta: [35, 39],
    red: [31, 39],
    yellow: [33, 39]
  }, l.styles = {
    special: "cyan",
    number: "yellow",
    boolean: "yellow",
    undefined: "grey",
    null: "bold",
    string: "green",
    date: "magenta",
    regexp: "red"
  };
  function n(F, Y) {
    var Q = l.styles[Y];
    return Q ? "\x1B[" + l.colors[Q][0] + "m" + F + "\x1B[" + l.colors[Q][1] + "m" : F;
  }
  function u(F, Y) {
    return F;
  }
  function g(F) {
    var Y = {};
    return F.forEach(function(Q, ne) {
      Y[Q] = !0;
    }), Y;
  }
  function E(F, Y, Q) {
    if (F.customInspect && Y && O(Y.inspect) && Y.inspect !== e.inspect && !(Y.constructor && Y.constructor.prototype === Y)) {
      var ne = Y.inspect(Q, F);
      return x(ne) || (ne = E(F, ne, Q)), ne;
    }
    var me = b(F, Y);
    if (me) return me;
    var S = Object.keys(Y), f = g(S);
    if (F.showHidden && (S = Object.getOwnPropertyNames(Y)), Z(Y) && (S.indexOf("message") >= 0 || S.indexOf("description") >= 0)) return I(Y);
    if (S.length === 0) {
      if (O(Y)) {
        var j = Y.name ? ": " + Y.name : "";
        return F.stylize("[Function" + j + "]", "special");
      }
      if (U(Y)) return F.stylize(RegExp.prototype.toString.call(Y), "regexp");
      if (G(Y)) return F.stylize(Date.prototype.toString.call(Y), "date");
      if (Z(Y)) return I(Y);
    }
    var M = "", re = !1, D = ["{", "}"];
    if (T(Y) && (re = !0, D = ["[", "]"]), O(Y) && (M = " [Function" + (Y.name ? ": " + Y.name : "") + "]"), U(Y) && (M = " " + RegExp.prototype.toString.call(Y)), G(Y) && (M = " " + Date.prototype.toUTCString.call(Y)), Z(Y) && (M = " " + I(Y)), S.length === 0 && (!re || Y.length == 0)) return D[0] + M + D[1];
    if (Q < 0) return U(Y) ? F.stylize(RegExp.prototype.toString.call(Y), "regexp") : F.stylize("[Object]", "special");
    F.seen.push(Y);
    var B;
    return re ? B = v(F, Y, Q, f, S) : B = S.map(function(h) {
      return m(F, Y, Q, f, h, re);
    }), F.seen.pop(), y(B, M, D);
  }
  function b(F, Y) {
    if (P(Y)) return F.stylize("undefined", "undefined");
    if (x(Y)) {
      var Q = "'" + JSON.stringify(Y).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
      return F.stylize(Q, "string");
    }
    if (A(Y)) return F.stylize("" + Y, "number");
    if (R(Y)) return F.stylize("" + Y, "boolean");
    if (_(Y)) return F.stylize("null", "null");
  }
  function I(F) {
    return "[" + Error.prototype.toString.call(F) + "]";
  }
  function v(F, Y, Q, ne, me) {
    for (var S = [], f = 0, j = Y.length; f < j; ++f) le(Y, String(f)) ? S.push(m(F, Y, Q, ne, String(f), !0)) : S.push("");
    return me.forEach(function(M) {
      M.match(/^\d+$/) || S.push(m(F, Y, Q, ne, M, !0));
    }), S;
  }
  function m(F, Y, Q, ne, me, S) {
    var f, j, M = Object.getOwnPropertyDescriptor(Y, me) || { value: Y[me] };
    if (M.get ? M.set ? j = F.stylize("[Getter/Setter]", "special") : j = F.stylize("[Getter]", "special") : M.set && (j = F.stylize("[Setter]", "special")), le(ne, me) || (f = "[" + me + "]"), j || (F.seen.indexOf(M.value) < 0 ? (_(Q) ? j = E(F, M.value, null) : j = E(F, M.value, Q - 1), j.indexOf(`
`) > -1 && (S ? j = j.split(`
`).map(function(re) {
      return "  " + re;
    }).join(`
`).slice(2) : j = `
` + j.split(`
`).map(function(re) {
      return "   " + re;
    }).join(`
`))) : j = F.stylize("[Circular]", "special")), P(f)) {
      if (S && me.match(/^\d+$/)) return j;
      f = JSON.stringify("" + me), f.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (f = f.slice(1, -1), f = F.stylize(f, "name")) : (f = f.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'"), f = F.stylize(f, "string"));
    }
    return f + ": " + j;
  }
  function y(F, Y, Q) {
    return F.reduce(function(ne, me) {
      return me.indexOf(`
`) >= 0, ne + me.replace(/\u001b\[\d\d?m/g, "").length + 1;
    }, 0) > 60 ? Q[0] + (Y === "" ? "" : Y + `
 `) + " " + F.join(`,
  `) + " " + Q[1] : Q[0] + Y + " " + F.join(", ") + " " + Q[1];
  }
  e.types = hs();
  function T(F) {
    return Array.isArray(F);
  }
  e.isArray = T;
  function R(F) {
    return typeof F == "boolean";
  }
  e.isBoolean = R;
  function _(F) {
    return F === null;
  }
  e.isNull = _;
  function k(F) {
    return F == null;
  }
  e.isNullOrUndefined = k;
  function A(F) {
    return typeof F == "number";
  }
  e.isNumber = A;
  function x(F) {
    return typeof F == "string";
  }
  e.isString = x;
  function p(F) {
    return typeof F == "symbol";
  }
  e.isSymbol = p;
  function P(F) {
    return F === void 0;
  }
  e.isUndefined = P;
  function U(F) {
    return N(F) && w(F) === "[object RegExp]";
  }
  e.isRegExp = U, e.types.isRegExp = U;
  function N(F) {
    return typeof F == "object" && F !== null;
  }
  e.isObject = N;
  function G(F) {
    return N(F) && w(F) === "[object Date]";
  }
  e.isDate = G, e.types.isDate = G;
  function Z(F) {
    return N(F) && (w(F) === "[object Error]" || F instanceof Error);
  }
  e.isError = Z, e.types.isNativeError = Z;
  function O(F) {
    return typeof F == "function";
  }
  e.isFunction = O;
  function H(F) {
    return F === null || typeof F == "boolean" || typeof F == "number" || typeof F == "string" || typeof F == "symbol" || typeof F > "u";
  }
  e.isPrimitive = H, e.isBuffer = fs();
  function w(F) {
    return Object.prototype.toString.call(F);
  }
  function $(F) {
    return F < 10 ? "0" + F.toString(10) : F.toString(10);
  }
  var ee = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  function X() {
    var F = /* @__PURE__ */ new Date(), Y = [
      $(F.getHours()),
      $(F.getMinutes()),
      $(F.getSeconds())
    ].join(":");
    return [
      F.getDate(),
      ee[F.getMonth()],
      Y
    ].join(" ");
  }
  e.log = function() {
    console.log("%s - %s", X(), e.format.apply(e, arguments));
  }, e.inherits = nt(), e._extend = function(F, Y) {
    if (!Y || !N(Y)) return F;
    for (var Q = Object.keys(Y), ne = Q.length; ne--; ) F[Q[ne]] = Y[Q[ne]];
    return F;
  };
  function le(F, Y) {
    return Object.prototype.hasOwnProperty.call(F, Y);
  }
  var J = typeof Symbol < "u" ? Symbol("util.promisify.custom") : void 0;
  e.promisify = function(Y) {
    if (typeof Y != "function") throw new TypeError('The "original" argument must be of type Function');
    if (J && Y[J]) {
      var Q = Y[J];
      if (typeof Q != "function") throw new TypeError('The "util.promisify.custom" argument must be of type Function');
      return Object.defineProperty(Q, J, {
        value: Q,
        enumerable: !1,
        writable: !1,
        configurable: !0
      }), Q;
    }
    function Q() {
      for (var ne, me, S = new Promise(function(M, re) {
        ne = M, me = re;
      }), f = [], j = 0; j < arguments.length; j++) f.push(arguments[j]);
      f.push(function(M, re) {
        M ? me(M) : ne(re);
      });
      try {
        Y.apply(this, f);
      } catch (M) {
        me(M);
      }
      return S;
    }
    return Object.setPrototypeOf(Q, Object.getPrototypeOf(Y)), J && Object.defineProperty(Q, J, {
      value: Q,
      enumerable: !1,
      writable: !1,
      configurable: !0
    }), Object.defineProperties(Q, r(Y));
  }, e.promisify.custom = J;
  function te(F, Y) {
    if (!F) {
      var Q = /* @__PURE__ */ new Error("Promise was rejected with a falsy value");
      Q.reason = F, F = Q;
    }
    return Y(F);
  }
  function V(F) {
    if (typeof F != "function") throw new TypeError('The "original" argument must be of type Function');
    function Y() {
      for (var Q = [], ne = 0; ne < arguments.length; ne++) Q.push(arguments[ne]);
      var me = Q.pop();
      if (typeof me != "function") throw new TypeError("The last argument must be of type Function");
      var S = this, f = function() {
        return me.apply(S, arguments);
      };
      F.apply(this, Q).then(function(j) {
        be.nextTick(f.bind(null, null, j));
      }, function(j) {
        be.nextTick(te.bind(null, j, f));
      });
    }
    return Object.setPrototypeOf(Y, Object.getPrototypeOf(F)), Object.defineProperties(Y, r(F)), Y;
  }
  e.callbackify = V;
})), ds = /* @__PURE__ */ fe(((e, r) => {
  function t(m, y) {
    var T = Object.keys(m);
    if (Object.getOwnPropertySymbols) {
      var R = Object.getOwnPropertySymbols(m);
      y && (R = R.filter(function(_) {
        return Object.getOwnPropertyDescriptor(m, _).enumerable;
      })), T.push.apply(T, R);
    }
    return T;
  }
  function o(m) {
    for (var y = 1; y < arguments.length; y++) {
      var T = arguments[y] != null ? arguments[y] : {};
      y % 2 ? t(Object(T), !0).forEach(function(R) {
        c(m, R, T[R]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(m, Object.getOwnPropertyDescriptors(T)) : t(Object(T)).forEach(function(R) {
        Object.defineProperty(m, R, Object.getOwnPropertyDescriptor(T, R));
      });
    }
    return m;
  }
  function c(m, y, T) {
    return y = u(y), y in m ? Object.defineProperty(m, y, {
      value: T,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : m[y] = T, m;
  }
  function a(m, y) {
    if (!(m instanceof y)) throw new TypeError("Cannot call a class as a function");
  }
  function l(m, y) {
    for (var T = 0; T < y.length; T++) {
      var R = y[T];
      R.enumerable = R.enumerable || !1, R.configurable = !0, "value" in R && (R.writable = !0), Object.defineProperty(m, u(R.key), R);
    }
  }
  function n(m, y, T) {
    return y && l(m.prototype, y), Object.defineProperty(m, "prototype", { writable: !1 }), m;
  }
  function u(m) {
    var y = g(m, "string");
    return typeof y == "symbol" ? y : String(y);
  }
  function g(m, y) {
    if (typeof m != "object" || m === null) return m;
    var T = m[Symbol.toPrimitive];
    if (T !== void 0) {
      var R = T.call(m, y);
      if (typeof R != "object") return R;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(m);
  }
  var E = gr().Buffer, b = xi().inspect, I = b && b.custom || "inspect";
  function v(m, y, T) {
    E.prototype.copy.call(m, y, T);
  }
  r.exports = /* @__PURE__ */ (function() {
    function m() {
      a(this, m), this.head = null, this.tail = null, this.length = 0;
    }
    return n(m, [
      {
        key: "push",
        value: function(T) {
          var R = {
            data: T,
            next: null
          };
          this.length > 0 ? this.tail.next = R : this.head = R, this.tail = R, ++this.length;
        }
      },
      {
        key: "unshift",
        value: function(T) {
          var R = {
            data: T,
            next: this.head
          };
          this.length === 0 && (this.tail = R), this.head = R, ++this.length;
        }
      },
      {
        key: "shift",
        value: function() {
          if (this.length !== 0) {
            var T = this.head.data;
            return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, T;
          }
        }
      },
      {
        key: "clear",
        value: function() {
          this.head = this.tail = null, this.length = 0;
        }
      },
      {
        key: "join",
        value: function(T) {
          if (this.length === 0) return "";
          for (var R = this.head, _ = "" + R.data; R = R.next; ) _ += T + R.data;
          return _;
        }
      },
      {
        key: "concat",
        value: function(T) {
          if (this.length === 0) return E.alloc(0);
          for (var R = E.allocUnsafe(T >>> 0), _ = this.head, k = 0; _; )
            v(_.data, R, k), k += _.data.length, _ = _.next;
          return R;
        }
      },
      {
        key: "consume",
        value: function(T, R) {
          var _;
          return T < this.head.data.length ? (_ = this.head.data.slice(0, T), this.head.data = this.head.data.slice(T)) : T === this.head.data.length ? _ = this.shift() : _ = R ? this._getString(T) : this._getBuffer(T), _;
        }
      },
      {
        key: "first",
        value: function() {
          return this.head.data;
        }
      },
      {
        key: "_getString",
        value: function(T) {
          var R = this.head, _ = 1, k = R.data;
          for (T -= k.length; R = R.next; ) {
            var A = R.data, x = T > A.length ? A.length : T;
            if (x === A.length ? k += A : k += A.slice(0, T), T -= x, T === 0) {
              x === A.length ? (++_, R.next ? this.head = R.next : this.head = this.tail = null) : (this.head = R, R.data = A.slice(x));
              break;
            }
            ++_;
          }
          return this.length -= _, k;
        }
      },
      {
        key: "_getBuffer",
        value: function(T) {
          var R = E.allocUnsafe(T), _ = this.head, k = 1;
          for (_.data.copy(R), T -= _.data.length; _ = _.next; ) {
            var A = _.data, x = T > A.length ? A.length : T;
            if (A.copy(R, R.length - T, 0, x), T -= x, T === 0) {
              x === A.length ? (++k, _.next ? this.head = _.next : this.head = this.tail = null) : (this.head = _, _.data = A.slice(x));
              break;
            }
            ++k;
          }
          return this.length -= k, R;
        }
      },
      {
        key: I,
        value: function(T, R) {
          return b(this, o(o({}, R), {}, {
            depth: 0,
            customInspect: !1
          }));
        }
      }
    ]), m;
  })();
})), _i = /* @__PURE__ */ fe(((e, r) => {
  it();
  function t(u, g) {
    var E = this, b = this._readableState && this._readableState.destroyed, I = this._writableState && this._writableState.destroyed;
    return b || I ? (g ? g(u) : u && (this._writableState ? this._writableState.errorEmitted || (this._writableState.errorEmitted = !0, be.nextTick(l, this, u)) : be.nextTick(l, this, u)), this) : (this._readableState && (this._readableState.destroyed = !0), this._writableState && (this._writableState.destroyed = !0), this._destroy(u || null, function(v) {
      !g && v ? E._writableState ? E._writableState.errorEmitted ? be.nextTick(c, E) : (E._writableState.errorEmitted = !0, be.nextTick(o, E, v)) : be.nextTick(o, E, v) : g ? (be.nextTick(c, E), g(v)) : be.nextTick(c, E);
    }), this);
  }
  function o(u, g) {
    l(u, g), c(u);
  }
  function c(u) {
    u._writableState && !u._writableState.emitClose || u._readableState && !u._readableState.emitClose || u.emit("close");
  }
  function a() {
    this._readableState && (this._readableState.destroyed = !1, this._readableState.reading = !1, this._readableState.ended = !1, this._readableState.endEmitted = !1), this._writableState && (this._writableState.destroyed = !1, this._writableState.ended = !1, this._writableState.ending = !1, this._writableState.finalCalled = !1, this._writableState.prefinished = !1, this._writableState.finished = !1, this._writableState.errorEmitted = !1);
  }
  function l(u, g) {
    u.emit("error", g);
  }
  function n(u, g) {
    var E = u._readableState, b = u._writableState;
    E && E.autoDestroy || b && b.autoDestroy ? u.destroy(g) : u.emit("error", g);
  }
  r.exports = {
    destroy: t,
    undestroy: a,
    errorOrDestroy: n
  };
})), It = /* @__PURE__ */ fe(((e, r) => {
  function t(g, E) {
    g.prototype = Object.create(E.prototype), g.prototype.constructor = g, g.__proto__ = E;
  }
  var o = {};
  function c(g, E, b) {
    b || (b = Error);
    function I(m, y, T) {
      return typeof E == "string" ? E : E(m, y, T);
    }
    var v = /* @__PURE__ */ (function(m) {
      t(y, m);
      function y(T, R, _) {
        return m.call(this, I(T, R, _)) || this;
      }
      return y;
    })(b);
    v.prototype.name = b.name, v.prototype.code = g, o[g] = v;
  }
  function a(g, E) {
    if (Array.isArray(g)) {
      var b = g.length;
      return g = g.map(function(I) {
        return String(I);
      }), b > 2 ? "one of ".concat(E, " ").concat(g.slice(0, b - 1).join(", "), ", or ") + g[b - 1] : b === 2 ? "one of ".concat(E, " ").concat(g[0], " or ").concat(g[1]) : "of ".concat(E, " ").concat(g[0]);
    } else return "of ".concat(E, " ").concat(String(g));
  }
  function l(g, E, b) {
    return g.substr(0, E.length) === E;
  }
  function n(g, E, b) {
    return (b === void 0 || b > g.length) && (b = g.length), g.substring(b - E.length, b) === E;
  }
  function u(g, E, b) {
    return typeof b != "number" && (b = 0), b + E.length > g.length ? !1 : g.indexOf(E, b) !== -1;
  }
  c("ERR_INVALID_OPT_VALUE", function(g, E) {
    return 'The value "' + E + '" is invalid for option "' + g + '"';
  }, TypeError), c("ERR_INVALID_ARG_TYPE", function(g, E, b) {
    var I;
    typeof E == "string" && l(E, "not ") ? (I = "must not be", E = E.replace(/^not /, "")) : I = "must be";
    var v;
    if (n(g, " argument")) v = "The ".concat(g, " ").concat(I, " ").concat(a(E, "type"));
    else {
      var m = u(g, ".") ? "property" : "argument";
      v = 'The "'.concat(g, '" ').concat(m, " ").concat(I, " ").concat(a(E, "type"));
    }
    return v += ". Received type ".concat(typeof b), v;
  }, TypeError), c("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF"), c("ERR_METHOD_NOT_IMPLEMENTED", function(g) {
    return "The " + g + " method is not implemented";
  }), c("ERR_STREAM_PREMATURE_CLOSE", "Premature close"), c("ERR_STREAM_DESTROYED", function(g) {
    return "Cannot call " + g + " after a stream was destroyed";
  }), c("ERR_MULTIPLE_CALLBACK", "Callback called multiple times"), c("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable"), c("ERR_STREAM_WRITE_AFTER_END", "write after end"), c("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), c("ERR_UNKNOWN_ENCODING", function(g) {
    return "Unknown encoding: " + g;
  }, TypeError), c("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event"), r.exports.codes = o;
})), Ei = /* @__PURE__ */ fe(((e, r) => {
  var t = It().codes.ERR_INVALID_OPT_VALUE;
  function o(a, l, n) {
    return a.highWaterMark != null ? a.highWaterMark : l ? a[n] : null;
  }
  function c(a, l, n, u) {
    var g = o(l, u, n);
    if (g != null) {
      if (!(isFinite(g) && Math.floor(g) === g) || g < 0) throw new t(u ? n : "highWaterMark", g);
      return Math.floor(g);
    }
    return a.objectMode ? 16 : 16 * 1024;
  }
  r.exports = { getHighWaterMark: c };
})), ps = /* @__PURE__ */ fe(((e, r) => {
  Rt(), r.exports = t;
  function t(c, a) {
    if (o("noDeprecation")) return c;
    var l = !1;
    function n() {
      if (!l) {
        if (o("throwDeprecation")) throw new Error(a);
        o("traceDeprecation") ? console.trace(a) : console.warn(a), l = !0;
      }
      return c.apply(this, arguments);
    }
    return n;
  }
  function o(c) {
    try {
      if (!Be.localStorage) return !1;
    } catch {
      return !1;
    }
    var a = Be.localStorage[c];
    return a == null ? !1 : String(a).toLowerCase() === "true";
  }
})), ki = /* @__PURE__ */ fe(((e, r) => {
  Rt(), it(), r.exports = N;
  function t(S) {
    var f = this;
    this.next = null, this.entry = null, this.finish = function() {
      me(f, S);
    };
  }
  var o;
  N.WritableState = P;
  var c = { deprecate: ps() }, a = ui(), l = gr().Buffer, n = (typeof Be < "u" ? Be : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function u(S) {
    return l.from(S);
  }
  function g(S) {
    return l.isBuffer(S) || S instanceof n;
  }
  var E = _i(), b = Ei().getHighWaterMark, I = It().codes, v = I.ERR_INVALID_ARG_TYPE, m = I.ERR_METHOD_NOT_IMPLEMENTED, y = I.ERR_MULTIPLE_CALLBACK, T = I.ERR_STREAM_CANNOT_PIPE, R = I.ERR_STREAM_DESTROYED, _ = I.ERR_STREAM_NULL_VALUES, k = I.ERR_STREAM_WRITE_AFTER_END, A = I.ERR_UNKNOWN_ENCODING, x = E.errorOrDestroy;
  nt()(N, a);
  function p() {
  }
  function P(S, f, j) {
    o = o || St(), S = S || {}, typeof j != "boolean" && (j = f instanceof o), this.objectMode = !!S.objectMode, j && (this.objectMode = this.objectMode || !!S.writableObjectMode), this.highWaterMark = b(this, S, "writableHighWaterMark", j), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
    var M = S.decodeStrings === !1;
    this.decodeStrings = !M, this.defaultEncoding = S.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = function(re) {
      X(f, re);
    }, this.writecb = null, this.writelen = 0, this.bufferedRequest = null, this.lastBufferedRequest = null, this.pendingcb = 0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = S.emitClose !== !1, this.autoDestroy = !!S.autoDestroy, this.bufferedRequestCount = 0, this.corkedRequestsFree = new t(this);
  }
  P.prototype.getBuffer = function() {
    for (var f = this.bufferedRequest, j = []; f; )
      j.push(f), f = f.next;
    return j;
  }, (function() {
    try {
      Object.defineProperty(P.prototype, "buffer", { get: c.deprecate(function() {
        return this.getBuffer();
      }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003") });
    } catch {
    }
  })();
  var U;
  typeof Symbol == "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] == "function" ? (U = Function.prototype[Symbol.hasInstance], Object.defineProperty(N, Symbol.hasInstance, { value: function(f) {
    return U.call(this, f) ? !0 : this !== N ? !1 : f && f._writableState instanceof P;
  } })) : U = function(f) {
    return f instanceof this;
  };
  function N(S) {
    o = o || St();
    var f = this instanceof o;
    if (!f && !U.call(N, this)) return new N(S);
    this._writableState = new P(S, this, f), this.writable = !0, S && (typeof S.write == "function" && (this._write = S.write), typeof S.writev == "function" && (this._writev = S.writev), typeof S.destroy == "function" && (this._destroy = S.destroy), typeof S.final == "function" && (this._final = S.final)), a.call(this);
  }
  N.prototype.pipe = function() {
    x(this, new T());
  };
  function G(S, f) {
    var j = new k();
    x(S, j), be.nextTick(f, j);
  }
  function Z(S, f, j, M) {
    var re;
    return j === null ? re = new _() : typeof j != "string" && !f.objectMode && (re = new v("chunk", ["string", "Buffer"], j)), re ? (x(S, re), be.nextTick(M, re), !1) : !0;
  }
  N.prototype.write = function(S, f, j) {
    var M = this._writableState, re = !1, D = !M.objectMode && g(S);
    return D && !l.isBuffer(S) && (S = u(S)), typeof f == "function" && (j = f, f = null), D ? f = "buffer" : f || (f = M.defaultEncoding), typeof j != "function" && (j = p), M.ending ? G(this, j) : (D || Z(this, M, S, j)) && (M.pendingcb++, re = H(this, M, D, S, f, j)), re;
  }, N.prototype.cork = function() {
    this._writableState.corked++;
  }, N.prototype.uncork = function() {
    var S = this._writableState;
    S.corked && (S.corked--, !S.writing && !S.corked && !S.bufferProcessing && S.bufferedRequest && te(this, S));
  }, N.prototype.setDefaultEncoding = function(f) {
    if (typeof f == "string" && (f = f.toLowerCase()), !([
      "hex",
      "utf8",
      "utf-8",
      "ascii",
      "binary",
      "base64",
      "ucs2",
      "ucs-2",
      "utf16le",
      "utf-16le",
      "raw"
    ].indexOf((f + "").toLowerCase()) > -1)) throw new A(f);
    return this._writableState.defaultEncoding = f, this;
  }, Object.defineProperty(N.prototype, "writableBuffer", {
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  });
  function O(S, f, j) {
    return !S.objectMode && S.decodeStrings !== !1 && typeof f == "string" && (f = l.from(f, j)), f;
  }
  Object.defineProperty(N.prototype, "writableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  });
  function H(S, f, j, M, re, D) {
    if (!j) {
      var B = O(f, M, re);
      M !== B && (j = !0, re = "buffer", M = B);
    }
    var h = f.objectMode ? 1 : M.length;
    f.length += h;
    var q = f.length < f.highWaterMark;
    if (q || (f.needDrain = !0), f.writing || f.corked) {
      var C = f.lastBufferedRequest;
      f.lastBufferedRequest = {
        chunk: M,
        encoding: re,
        isBuf: j,
        callback: D,
        next: null
      }, C ? C.next = f.lastBufferedRequest : f.bufferedRequest = f.lastBufferedRequest, f.bufferedRequestCount += 1;
    } else w(S, f, !1, h, M, re, D);
    return q;
  }
  function w(S, f, j, M, re, D, B) {
    f.writelen = M, f.writecb = B, f.writing = !0, f.sync = !0, f.destroyed ? f.onwrite(new R("write")) : j ? S._writev(re, f.onwrite) : S._write(re, D, f.onwrite), f.sync = !1;
  }
  function $(S, f, j, M, re) {
    --f.pendingcb, j ? (be.nextTick(re, M), be.nextTick(Q, S, f), S._writableState.errorEmitted = !0, x(S, M)) : (re(M), S._writableState.errorEmitted = !0, x(S, M), Q(S, f));
  }
  function ee(S) {
    S.writing = !1, S.writecb = null, S.length -= S.writelen, S.writelen = 0;
  }
  function X(S, f) {
    var j = S._writableState, M = j.sync, re = j.writecb;
    if (typeof re != "function") throw new y();
    if (ee(j), f) $(S, j, M, f, re);
    else {
      var D = V(j) || S.destroyed;
      !D && !j.corked && !j.bufferProcessing && j.bufferedRequest && te(S, j), M ? be.nextTick(le, S, j, D, re) : le(S, j, D, re);
    }
  }
  function le(S, f, j, M) {
    j || J(S, f), f.pendingcb--, M(), Q(S, f);
  }
  function J(S, f) {
    f.length === 0 && f.needDrain && (f.needDrain = !1, S.emit("drain"));
  }
  function te(S, f) {
    f.bufferProcessing = !0;
    var j = f.bufferedRequest;
    if (S._writev && j && j.next) {
      var M = f.bufferedRequestCount, re = new Array(M), D = f.corkedRequestsFree;
      D.entry = j;
      for (var B = 0, h = !0; j; )
        re[B] = j, j.isBuf || (h = !1), j = j.next, B += 1;
      re.allBuffers = h, w(S, f, !0, f.length, re, "", D.finish), f.pendingcb++, f.lastBufferedRequest = null, D.next ? (f.corkedRequestsFree = D.next, D.next = null) : f.corkedRequestsFree = new t(f), f.bufferedRequestCount = 0;
    } else {
      for (; j; ) {
        var q = j.chunk, C = j.encoding, i = j.callback;
        if (w(S, f, !1, f.objectMode ? 1 : q.length, q, C, i), j = j.next, f.bufferedRequestCount--, f.writing) break;
      }
      j === null && (f.lastBufferedRequest = null);
    }
    f.bufferedRequest = j, f.bufferProcessing = !1;
  }
  N.prototype._write = function(S, f, j) {
    j(new m("_write()"));
  }, N.prototype._writev = null, N.prototype.end = function(S, f, j) {
    var M = this._writableState;
    return typeof S == "function" ? (j = S, S = null, f = null) : typeof f == "function" && (j = f, f = null), S != null && this.write(S, f), M.corked && (M.corked = 1, this.uncork()), M.ending || ne(this, M, j), this;
  }, Object.defineProperty(N.prototype, "writableLength", {
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function V(S) {
    return S.ending && S.length === 0 && S.bufferedRequest === null && !S.finished && !S.writing;
  }
  function F(S, f) {
    S._final(function(j) {
      f.pendingcb--, j && x(S, j), f.prefinished = !0, S.emit("prefinish"), Q(S, f);
    });
  }
  function Y(S, f) {
    !f.prefinished && !f.finalCalled && (typeof S._final == "function" && !f.destroyed ? (f.pendingcb++, f.finalCalled = !0, be.nextTick(F, S, f)) : (f.prefinished = !0, S.emit("prefinish")));
  }
  function Q(S, f) {
    var j = V(f);
    if (j && (Y(S, f), f.pendingcb === 0 && (f.finished = !0, S.emit("finish"), f.autoDestroy))) {
      var M = S._readableState;
      (!M || M.autoDestroy && M.endEmitted) && S.destroy();
    }
    return j;
  }
  function ne(S, f, j) {
    f.ending = !0, Q(S, f), j && (f.finished ? be.nextTick(j) : S.once("finish", j)), f.ended = !0, S.writable = !1;
  }
  function me(S, f, j) {
    var M = S.entry;
    for (S.entry = null; M; ) {
      var re = M.callback;
      f.pendingcb--, re(j), M = M.next;
    }
    f.corkedRequestsFree.next = S;
  }
  Object.defineProperty(N.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._writableState === void 0 ? !1 : this._writableState.destroyed;
    },
    set: function(f) {
      this._writableState && (this._writableState.destroyed = f);
    }
  }), N.prototype.destroy = E.destroy, N.prototype._undestroy = E.undestroy, N.prototype._destroy = function(S, f) {
    f(S);
  };
})), St = /* @__PURE__ */ fe(((e, r) => {
  it();
  var t = Object.keys || function(b) {
    var I = [];
    for (var v in b) I.push(v);
    return I;
  };
  r.exports = u;
  var o = Si(), c = ki();
  nt()(u, o);
  for (var a = t(c.prototype), l = 0; l < a.length; l++) {
    var n = a[l];
    u.prototype[n] || (u.prototype[n] = c.prototype[n]);
  }
  function u(b) {
    if (!(this instanceof u)) return new u(b);
    o.call(this, b), c.call(this, b), this.allowHalfOpen = !0, b && (b.readable === !1 && (this.readable = !1), b.writable === !1 && (this.writable = !1), b.allowHalfOpen === !1 && (this.allowHalfOpen = !1, this.once("end", g)));
  }
  Object.defineProperty(u.prototype, "writableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  }), Object.defineProperty(u.prototype, "writableBuffer", {
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  }), Object.defineProperty(u.prototype, "writableLength", {
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function g() {
    this._writableState.ended || be.nextTick(E, this);
  }
  function E(b) {
    b.end();
  }
  Object.defineProperty(u.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
    },
    set: function(I) {
      this._readableState === void 0 || this._writableState === void 0 || (this._readableState.destroyed = I, this._writableState.destroyed = I);
    }
  });
})), ms = /* @__PURE__ */ fe(((e, r) => {
  var t = gr(), o = t.Buffer;
  function c(l, n) {
    for (var u in l) n[u] = l[u];
  }
  o.from && o.alloc && o.allocUnsafe && o.allocUnsafeSlow ? r.exports = t : (c(t, e), e.Buffer = a);
  function a(l, n, u) {
    return o(l, n, u);
  }
  c(o, a), a.from = function(l, n, u) {
    if (typeof l == "number") throw new TypeError("Argument must not be a number");
    return o(l, n, u);
  }, a.alloc = function(l, n, u) {
    if (typeof l != "number") throw new TypeError("Argument must be a number");
    var g = o(l);
    return n !== void 0 ? typeof u == "string" ? g.fill(n, u) : g.fill(n) : g.fill(0), g;
  }, a.allocUnsafe = function(l) {
    if (typeof l != "number") throw new TypeError("Argument must be a number");
    return o(l);
  }, a.allocUnsafeSlow = function(l) {
    if (typeof l != "number") throw new TypeError("Argument must be a number");
    return t.SlowBuffer(l);
  };
})), $r = /* @__PURE__ */ fe(((e) => {
  var r = ms().Buffer, t = r.isEncoding || function(_) {
    switch (_ = "" + _, _ && _.toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
      case "raw":
        return !0;
      default:
        return !1;
    }
  };
  function o(_) {
    if (!_) return "utf8";
    for (var k; ; ) switch (_) {
      case "utf8":
      case "utf-8":
        return "utf8";
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return "utf16le";
      case "latin1":
      case "binary":
        return "latin1";
      case "base64":
      case "ascii":
      case "hex":
        return _;
      default:
        if (k) return;
        _ = ("" + _).toLowerCase(), k = !0;
    }
  }
  function c(_) {
    var k = o(_);
    if (typeof k != "string" && (r.isEncoding === t || !t(_))) throw new Error("Unknown encoding: " + _);
    return k || _;
  }
  e.StringDecoder = a;
  function a(_) {
    this.encoding = c(_);
    var k;
    switch (this.encoding) {
      case "utf16le":
        this.text = I, this.end = v, k = 4;
        break;
      case "utf8":
        this.fillLast = g, k = 4;
        break;
      case "base64":
        this.text = m, this.end = y, k = 3;
        break;
      default:
        this.write = T, this.end = R;
        return;
    }
    this.lastNeed = 0, this.lastTotal = 0, this.lastChar = r.allocUnsafe(k);
  }
  a.prototype.write = function(_) {
    if (_.length === 0) return "";
    var k, A;
    if (this.lastNeed) {
      if (k = this.fillLast(_), k === void 0) return "";
      A = this.lastNeed, this.lastNeed = 0;
    } else A = 0;
    return A < _.length ? k ? k + this.text(_, A) : this.text(_, A) : k || "";
  }, a.prototype.end = b, a.prototype.text = E, a.prototype.fillLast = function(_) {
    if (this.lastNeed <= _.length)
      return _.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    _.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, _.length), this.lastNeed -= _.length;
  };
  function l(_) {
    return _ <= 127 ? 0 : _ >> 5 === 6 ? 2 : _ >> 4 === 14 ? 3 : _ >> 3 === 30 ? 4 : _ >> 6 === 2 ? -1 : -2;
  }
  function n(_, k, A) {
    var x = k.length - 1;
    if (x < A) return 0;
    var p = l(k[x]);
    return p >= 0 ? (p > 0 && (_.lastNeed = p - 1), p) : --x < A || p === -2 ? 0 : (p = l(k[x]), p >= 0 ? (p > 0 && (_.lastNeed = p - 2), p) : --x < A || p === -2 ? 0 : (p = l(k[x]), p >= 0 ? (p > 0 && (p === 2 ? p = 0 : _.lastNeed = p - 3), p) : 0));
  }
  function u(_, k, A) {
    if ((k[0] & 192) !== 128)
      return _.lastNeed = 0, "�";
    if (_.lastNeed > 1 && k.length > 1) {
      if ((k[1] & 192) !== 128)
        return _.lastNeed = 1, "�";
      if (_.lastNeed > 2 && k.length > 2 && (k[2] & 192) !== 128)
        return _.lastNeed = 2, "�";
    }
  }
  function g(_) {
    var k = this.lastTotal - this.lastNeed, A = u(this, _);
    if (A !== void 0) return A;
    if (this.lastNeed <= _.length)
      return _.copy(this.lastChar, k, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    _.copy(this.lastChar, k, 0, _.length), this.lastNeed -= _.length;
  }
  function E(_, k) {
    var A = n(this, _, k);
    if (!this.lastNeed) return _.toString("utf8", k);
    this.lastTotal = A;
    var x = _.length - (A - this.lastNeed);
    return _.copy(this.lastChar, 0, x), _.toString("utf8", k, x);
  }
  function b(_) {
    var k = _ && _.length ? this.write(_) : "";
    return this.lastNeed ? k + "�" : k;
  }
  function I(_, k) {
    if ((_.length - k) % 2 === 0) {
      var A = _.toString("utf16le", k);
      if (A) {
        var x = A.charCodeAt(A.length - 1);
        if (x >= 55296 && x <= 56319)
          return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = _[_.length - 2], this.lastChar[1] = _[_.length - 1], A.slice(0, -1);
      }
      return A;
    }
    return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = _[_.length - 1], _.toString("utf16le", k, _.length - 1);
  }
  function v(_) {
    var k = _ && _.length ? this.write(_) : "";
    if (this.lastNeed) {
      var A = this.lastTotal - this.lastNeed;
      return k + this.lastChar.toString("utf16le", 0, A);
    }
    return k;
  }
  function m(_, k) {
    var A = (_.length - k) % 3;
    return A === 0 ? _.toString("base64", k) : (this.lastNeed = 3 - A, this.lastTotal = 3, A === 1 ? this.lastChar[0] = _[_.length - 1] : (this.lastChar[0] = _[_.length - 2], this.lastChar[1] = _[_.length - 1]), _.toString("base64", k, _.length - A));
  }
  function y(_) {
    var k = _ && _.length ? this.write(_) : "";
    return this.lastNeed ? k + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : k;
  }
  function T(_) {
    return _.toString(this.encoding);
  }
  function R(_) {
    return _ && _.length ? this.write(_) : "";
  }
})), cn = /* @__PURE__ */ fe(((e, r) => {
  var t = It().codes.ERR_STREAM_PREMATURE_CLOSE;
  function o(n) {
    var u = !1;
    return function() {
      if (!u) {
        u = !0;
        for (var g = arguments.length, E = new Array(g), b = 0; b < g; b++) E[b] = arguments[b];
        n.apply(this, E);
      }
    };
  }
  function c() {
  }
  function a(n) {
    return n.setHeader && typeof n.abort == "function";
  }
  function l(n, u, g) {
    if (typeof u == "function") return l(n, null, u);
    u || (u = {}), g = o(g || c);
    var E = u.readable || u.readable !== !1 && n.readable, b = u.writable || u.writable !== !1 && n.writable, I = function() {
      n.writable || m();
    }, v = n._writableState && n._writableState.finished, m = function() {
      b = !1, v = !0, E || g.call(n);
    }, y = n._readableState && n._readableState.endEmitted, T = function() {
      E = !1, y = !0, b || g.call(n);
    }, R = function(x) {
      g.call(n, x);
    }, _ = function() {
      var x;
      if (E && !y)
        return (!n._readableState || !n._readableState.ended) && (x = new t()), g.call(n, x);
      if (b && !v)
        return (!n._writableState || !n._writableState.ended) && (x = new t()), g.call(n, x);
    }, k = function() {
      n.req.on("finish", m);
    };
    return a(n) ? (n.on("complete", m), n.on("abort", _), n.req ? k() : n.on("request", k)) : b && !n._writableState && (n.on("end", I), n.on("close", I)), n.on("end", T), n.on("finish", m), u.error !== !1 && n.on("error", R), n.on("close", _), function() {
      n.removeListener("complete", m), n.removeListener("abort", _), n.removeListener("request", k), n.req && n.req.removeListener("finish", m), n.removeListener("end", I), n.removeListener("close", I), n.removeListener("finish", m), n.removeListener("end", T), n.removeListener("error", R), n.removeListener("close", _);
    };
  }
  r.exports = l;
})), gs = /* @__PURE__ */ fe(((e, r) => {
  it();
  var t;
  function o(A, x, p) {
    return x = c(x), x in A ? Object.defineProperty(A, x, {
      value: p,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : A[x] = p, A;
  }
  function c(A) {
    var x = a(A, "string");
    return typeof x == "symbol" ? x : String(x);
  }
  function a(A, x) {
    if (typeof A != "object" || A === null) return A;
    var p = A[Symbol.toPrimitive];
    if (p !== void 0) {
      var P = p.call(A, x);
      if (typeof P != "object") return P;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (x === "string" ? String : Number)(A);
  }
  var l = cn(), n = Symbol("lastResolve"), u = Symbol("lastReject"), g = Symbol("error"), E = Symbol("ended"), b = Symbol("lastPromise"), I = Symbol("handlePromise"), v = Symbol("stream");
  function m(A, x) {
    return {
      value: A,
      done: x
    };
  }
  function y(A) {
    var x = A[n];
    if (x !== null) {
      var p = A[v].read();
      p !== null && (A[b] = null, A[n] = null, A[u] = null, x(m(p, !1)));
    }
  }
  function T(A) {
    be.nextTick(y, A);
  }
  function R(A, x) {
    return function(p, P) {
      A.then(function() {
        if (x[E]) {
          p(m(void 0, !0));
          return;
        }
        x[I](p, P);
      }, P);
    };
  }
  var _ = Object.getPrototypeOf(function() {
  }), k = Object.setPrototypeOf((t = {
    get stream() {
      return this[v];
    },
    next: function() {
      var x = this, p = this[g];
      if (p !== null) return Promise.reject(p);
      if (this[E]) return Promise.resolve(m(void 0, !0));
      if (this[v].destroyed) return new Promise(function(G, Z) {
        be.nextTick(function() {
          x[g] ? Z(x[g]) : G(m(void 0, !0));
        });
      });
      var P = this[b], U;
      if (P) U = new Promise(R(P, this));
      else {
        var N = this[v].read();
        if (N !== null) return Promise.resolve(m(N, !1));
        U = new Promise(this[I]);
      }
      return this[b] = U, U;
    }
  }, o(t, Symbol.asyncIterator, function() {
    return this;
  }), o(t, "return", function() {
    var x = this;
    return new Promise(function(p, P) {
      x[v].destroy(null, function(U) {
        if (U) {
          P(U);
          return;
        }
        p(m(void 0, !0));
      });
    });
  }), t), _);
  r.exports = function(x) {
    var p, P = Object.create(k, (p = {}, o(p, v, {
      value: x,
      writable: !0
    }), o(p, n, {
      value: null,
      writable: !0
    }), o(p, u, {
      value: null,
      writable: !0
    }), o(p, g, {
      value: null,
      writable: !0
    }), o(p, E, {
      value: x._readableState.endEmitted,
      writable: !0
    }), o(p, I, {
      value: function(N, G) {
        var Z = P[v].read();
        Z ? (P[b] = null, P[n] = null, P[u] = null, N(m(Z, !1))) : (P[n] = N, P[u] = G);
      },
      writable: !0
    }), p));
    return P[b] = null, l(x, function(U) {
      if (U && U.code !== "ERR_STREAM_PREMATURE_CLOSE") {
        var N = P[u];
        N !== null && (P[b] = null, P[n] = null, P[u] = null, N(U)), P[g] = U;
        return;
      }
      var G = P[n];
      G !== null && (P[b] = null, P[n] = null, P[u] = null, G(m(void 0, !0))), P[E] = !0;
    }), x.on("readable", T.bind(null, P)), P;
  };
})), vs = /* @__PURE__ */ fe(((e, r) => {
  r.exports = function() {
    throw new Error("Readable.from is not available in the browser");
  };
})), Si = /* @__PURE__ */ fe(((e, r) => {
  Rt(), it(), r.exports = G;
  var t;
  G.ReadableState = N, nn().EventEmitter;
  var o = function(B, h) {
    return B.listeners(h).length;
  }, c = ui(), a = gr().Buffer, l = (typeof Be < "u" ? Be : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function n(D) {
    return a.from(D);
  }
  function u(D) {
    return a.isBuffer(D) || D instanceof l;
  }
  var g = xi(), E;
  g && g.debuglog ? E = g.debuglog("stream") : E = function() {
  };
  var b = ds(), I = _i(), v = Ei().getHighWaterMark, m = It().codes, y = m.ERR_INVALID_ARG_TYPE, T = m.ERR_STREAM_PUSH_AFTER_EOF, R = m.ERR_METHOD_NOT_IMPLEMENTED, _ = m.ERR_STREAM_UNSHIFT_AFTER_END_EVENT, k, A, x;
  nt()(G, c);
  var p = I.errorOrDestroy, P = [
    "error",
    "close",
    "destroy",
    "pause",
    "resume"
  ];
  function U(D, B, h) {
    if (typeof D.prependListener == "function") return D.prependListener(B, h);
    !D._events || !D._events[B] ? D.on(B, h) : Array.isArray(D._events[B]) ? D._events[B].unshift(h) : D._events[B] = [h, D._events[B]];
  }
  function N(D, B, h) {
    t = t || St(), D = D || {}, typeof h != "boolean" && (h = B instanceof t), this.objectMode = !!D.objectMode, h && (this.objectMode = this.objectMode || !!D.readableObjectMode), this.highWaterMark = v(this, D, "readableHighWaterMark", h), this.buffer = new b(), this.length = 0, this.pipes = null, this.pipesCount = 0, this.flowing = null, this.ended = !1, this.endEmitted = !1, this.reading = !1, this.sync = !0, this.needReadable = !1, this.emittedReadable = !1, this.readableListening = !1, this.resumeScheduled = !1, this.paused = !0, this.emitClose = D.emitClose !== !1, this.autoDestroy = !!D.autoDestroy, this.destroyed = !1, this.defaultEncoding = D.defaultEncoding || "utf8", this.awaitDrain = 0, this.readingMore = !1, this.decoder = null, this.encoding = null, D.encoding && (k || (k = $r().StringDecoder), this.decoder = new k(D.encoding), this.encoding = D.encoding);
  }
  function G(D) {
    if (t = t || St(), !(this instanceof G)) return new G(D);
    var B = this instanceof t;
    this._readableState = new N(D, this, B), this.readable = !0, D && (typeof D.read == "function" && (this._read = D.read), typeof D.destroy == "function" && (this._destroy = D.destroy)), c.call(this);
  }
  Object.defineProperty(G.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 ? !1 : this._readableState.destroyed;
    },
    set: function(B) {
      this._readableState && (this._readableState.destroyed = B);
    }
  }), G.prototype.destroy = I.destroy, G.prototype._undestroy = I.undestroy, G.prototype._destroy = function(D, B) {
    B(D);
  }, G.prototype.push = function(D, B) {
    var h = this._readableState, q;
    return h.objectMode ? q = !0 : typeof D == "string" && (B = B || h.defaultEncoding, B !== h.encoding && (D = a.from(D, B), B = ""), q = !0), Z(this, D, B, !1, q);
  }, G.prototype.unshift = function(D) {
    return Z(this, D, null, !0, !1);
  };
  function Z(D, B, h, q, C) {
    E("readableAddChunk", B);
    var i = D._readableState;
    if (B === null)
      i.reading = !1, X(D, i);
    else {
      var s;
      if (C || (s = H(i, B)), s) p(D, s);
      else if (i.objectMode || B && B.length > 0)
        if (typeof B != "string" && !i.objectMode && Object.getPrototypeOf(B) !== a.prototype && (B = n(B)), q) i.endEmitted ? p(D, new _()) : O(D, i, B, !0);
        else if (i.ended) p(D, new T());
        else {
          if (i.destroyed) return !1;
          i.reading = !1, i.decoder && !h ? (B = i.decoder.write(B), i.objectMode || B.length !== 0 ? O(D, i, B, !1) : te(D, i)) : O(D, i, B, !1);
        }
      else q || (i.reading = !1, te(D, i));
    }
    return !i.ended && (i.length < i.highWaterMark || i.length === 0);
  }
  function O(D, B, h, q) {
    B.flowing && B.length === 0 && !B.sync ? (B.awaitDrain = 0, D.emit("data", h)) : (B.length += B.objectMode ? 1 : h.length, q ? B.buffer.unshift(h) : B.buffer.push(h), B.needReadable && le(D)), te(D, B);
  }
  function H(D, B) {
    var h;
    return !u(B) && typeof B != "string" && B !== void 0 && !D.objectMode && (h = new y("chunk", [
      "string",
      "Buffer",
      "Uint8Array"
    ], B)), h;
  }
  G.prototype.isPaused = function() {
    return this._readableState.flowing === !1;
  }, G.prototype.setEncoding = function(D) {
    k || (k = $r().StringDecoder);
    var B = new k(D);
    this._readableState.decoder = B, this._readableState.encoding = this._readableState.decoder.encoding;
    for (var h = this._readableState.buffer.head, q = ""; h !== null; )
      q += B.write(h.data), h = h.next;
    return this._readableState.buffer.clear(), q !== "" && this._readableState.buffer.push(q), this._readableState.length = q.length, this;
  };
  var w = 1073741824;
  function $(D) {
    return D >= w ? D = w : (D--, D |= D >>> 1, D |= D >>> 2, D |= D >>> 4, D |= D >>> 8, D |= D >>> 16, D++), D;
  }
  function ee(D, B) {
    return D <= 0 || B.length === 0 && B.ended ? 0 : B.objectMode ? 1 : D !== D ? B.flowing && B.length ? B.buffer.head.data.length : B.length : (D > B.highWaterMark && (B.highWaterMark = $(D)), D <= B.length ? D : B.ended ? B.length : (B.needReadable = !0, 0));
  }
  G.prototype.read = function(D) {
    E("read", D), D = parseInt(D, 10);
    var B = this._readableState, h = D;
    if (D !== 0 && (B.emittedReadable = !1), D === 0 && B.needReadable && ((B.highWaterMark !== 0 ? B.length >= B.highWaterMark : B.length > 0) || B.ended))
      return E("read: emitReadable", B.length, B.ended), B.length === 0 && B.ended ? j(this) : le(this), null;
    if (D = ee(D, B), D === 0 && B.ended)
      return B.length === 0 && j(this), null;
    var q = B.needReadable;
    E("need readable", q), (B.length === 0 || B.length - D < B.highWaterMark) && (q = !0, E("length less than watermark", q)), B.ended || B.reading ? (q = !1, E("reading or ended", q)) : q && (E("do read"), B.reading = !0, B.sync = !0, B.length === 0 && (B.needReadable = !0), this._read(B.highWaterMark), B.sync = !1, B.reading || (D = ee(h, B)));
    var C;
    return D > 0 ? C = f(D, B) : C = null, C === null ? (B.needReadable = B.length <= B.highWaterMark, D = 0) : (B.length -= D, B.awaitDrain = 0), B.length === 0 && (B.ended || (B.needReadable = !0), h !== D && B.ended && j(this)), C !== null && this.emit("data", C), C;
  };
  function X(D, B) {
    if (E("onEofChunk"), !B.ended) {
      if (B.decoder) {
        var h = B.decoder.end();
        h && h.length && (B.buffer.push(h), B.length += B.objectMode ? 1 : h.length);
      }
      B.ended = !0, B.sync ? le(D) : (B.needReadable = !1, B.emittedReadable || (B.emittedReadable = !0, J(D)));
    }
  }
  function le(D) {
    var B = D._readableState;
    E("emitReadable", B.needReadable, B.emittedReadable), B.needReadable = !1, B.emittedReadable || (E("emitReadable", B.flowing), B.emittedReadable = !0, be.nextTick(J, D));
  }
  function J(D) {
    var B = D._readableState;
    E("emitReadable_", B.destroyed, B.length, B.ended), !B.destroyed && (B.length || B.ended) && (D.emit("readable"), B.emittedReadable = !1), B.needReadable = !B.flowing && !B.ended && B.length <= B.highWaterMark, S(D);
  }
  function te(D, B) {
    B.readingMore || (B.readingMore = !0, be.nextTick(V, D, B));
  }
  function V(D, B) {
    for (; !B.reading && !B.ended && (B.length < B.highWaterMark || B.flowing && B.length === 0); ) {
      var h = B.length;
      if (E("maybeReadMore read 0"), D.read(0), h === B.length) break;
    }
    B.readingMore = !1;
  }
  G.prototype._read = function(D) {
    p(this, new R("_read()"));
  }, G.prototype.pipe = function(D, B) {
    var h = this, q = this._readableState;
    switch (q.pipesCount) {
      case 0:
        q.pipes = D;
        break;
      case 1:
        q.pipes = [q.pipes, D];
        break;
      default:
        q.pipes.push(D);
        break;
    }
    q.pipesCount += 1, E("pipe count=%d opts=%j", q.pipesCount, B);
    var C = (!B || B.end !== !1) && D !== be.stdout && D !== be.stderr ? s : de;
    q.endEmitted ? be.nextTick(C) : h.once("end", C), D.on("unpipe", i);
    function i(ge, ve) {
      E("onunpipe"), ge === h && ve && ve.hasUnpiped === !1 && (ve.hasUnpiped = !0, K());
    }
    function s() {
      E("onend"), D.end();
    }
    var d = F(h);
    D.on("drain", d);
    var L = !1;
    function K() {
      E("cleanup"), D.removeListener("close", ce), D.removeListener("finish", se), D.removeListener("drain", d), D.removeListener("error", ae), D.removeListener("unpipe", i), h.removeListener("end", s), h.removeListener("end", de), h.removeListener("data", z), L = !0, q.awaitDrain && (!D._writableState || D._writableState.needDrain) && d();
    }
    h.on("data", z);
    function z(ge) {
      E("ondata");
      var ve = D.write(ge);
      E("dest.write", ve), ve === !1 && ((q.pipesCount === 1 && q.pipes === D || q.pipesCount > 1 && re(q.pipes, D) !== -1) && !L && (E("false write response, pause", q.awaitDrain), q.awaitDrain++), h.pause());
    }
    function ae(ge) {
      E("onerror", ge), de(), D.removeListener("error", ae), o(D, "error") === 0 && p(D, ge);
    }
    U(D, "error", ae);
    function ce() {
      D.removeListener("finish", se), de();
    }
    D.once("close", ce);
    function se() {
      E("onfinish"), D.removeListener("close", ce), de();
    }
    D.once("finish", se);
    function de() {
      E("unpipe"), h.unpipe(D);
    }
    return D.emit("pipe", h), q.flowing || (E("pipe resume"), h.resume()), D;
  };
  function F(D) {
    return function() {
      var h = D._readableState;
      E("pipeOnDrain", h.awaitDrain), h.awaitDrain && h.awaitDrain--, h.awaitDrain === 0 && o(D, "data") && (h.flowing = !0, S(D));
    };
  }
  G.prototype.unpipe = function(D) {
    var B = this._readableState, h = { hasUnpiped: !1 };
    if (B.pipesCount === 0) return this;
    if (B.pipesCount === 1)
      return D && D !== B.pipes ? this : (D || (D = B.pipes), B.pipes = null, B.pipesCount = 0, B.flowing = !1, D && D.emit("unpipe", this, h), this);
    if (!D) {
      var q = B.pipes, C = B.pipesCount;
      B.pipes = null, B.pipesCount = 0, B.flowing = !1;
      for (var i = 0; i < C; i++) q[i].emit("unpipe", this, { hasUnpiped: !1 });
      return this;
    }
    var s = re(B.pipes, D);
    return s === -1 ? this : (B.pipes.splice(s, 1), B.pipesCount -= 1, B.pipesCount === 1 && (B.pipes = B.pipes[0]), D.emit("unpipe", this, h), this);
  }, G.prototype.on = function(D, B) {
    var h = c.prototype.on.call(this, D, B), q = this._readableState;
    return D === "data" ? (q.readableListening = this.listenerCount("readable") > 0, q.flowing !== !1 && this.resume()) : D === "readable" && !q.endEmitted && !q.readableListening && (q.readableListening = q.needReadable = !0, q.flowing = !1, q.emittedReadable = !1, E("on readable", q.length, q.reading), q.length ? le(this) : q.reading || be.nextTick(Q, this)), h;
  }, G.prototype.addListener = G.prototype.on, G.prototype.removeListener = function(D, B) {
    var h = c.prototype.removeListener.call(this, D, B);
    return D === "readable" && be.nextTick(Y, this), h;
  }, G.prototype.removeAllListeners = function(D) {
    var B = c.prototype.removeAllListeners.apply(this, arguments);
    return (D === "readable" || D === void 0) && be.nextTick(Y, this), B;
  };
  function Y(D) {
    var B = D._readableState;
    B.readableListening = D.listenerCount("readable") > 0, B.resumeScheduled && !B.paused ? B.flowing = !0 : D.listenerCount("data") > 0 && D.resume();
  }
  function Q(D) {
    E("readable nexttick read 0"), D.read(0);
  }
  G.prototype.resume = function() {
    var D = this._readableState;
    return D.flowing || (E("resume"), D.flowing = !D.readableListening, ne(this, D)), D.paused = !1, this;
  };
  function ne(D, B) {
    B.resumeScheduled || (B.resumeScheduled = !0, be.nextTick(me, D, B));
  }
  function me(D, B) {
    E("resume", B.reading), B.reading || D.read(0), B.resumeScheduled = !1, D.emit("resume"), S(D), B.flowing && !B.reading && D.read(0);
  }
  G.prototype.pause = function() {
    return E("call pause flowing=%j", this._readableState.flowing), this._readableState.flowing !== !1 && (E("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState.paused = !0, this;
  };
  function S(D) {
    var B = D._readableState;
    for (E("flow", B.flowing); B.flowing && D.read() !== null; ) ;
  }
  G.prototype.wrap = function(D) {
    var B = this, h = this._readableState, q = !1;
    D.on("end", function() {
      if (E("wrapped end"), h.decoder && !h.ended) {
        var s = h.decoder.end();
        s && s.length && B.push(s);
      }
      B.push(null);
    }), D.on("data", function(s) {
      E("wrapped data"), h.decoder && (s = h.decoder.write(s)), !(h.objectMode && s == null) && (!h.objectMode && (!s || !s.length) || B.push(s) || (q = !0, D.pause()));
    });
    for (var C in D) this[C] === void 0 && typeof D[C] == "function" && (this[C] = /* @__PURE__ */ (function(d) {
      return function() {
        return D[d].apply(D, arguments);
      };
    })(C));
    for (var i = 0; i < P.length; i++) D.on(P[i], this.emit.bind(this, P[i]));
    return this._read = function(s) {
      E("wrapped _read", s), q && (q = !1, D.resume());
    }, this;
  }, typeof Symbol == "function" && (G.prototype[Symbol.asyncIterator] = function() {
    return A === void 0 && (A = gs()), A(this);
  }), Object.defineProperty(G.prototype, "readableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._readableState.highWaterMark;
    }
  }), Object.defineProperty(G.prototype, "readableBuffer", {
    enumerable: !1,
    get: function() {
      return this._readableState && this._readableState.buffer;
    }
  }), Object.defineProperty(G.prototype, "readableFlowing", {
    enumerable: !1,
    get: function() {
      return this._readableState.flowing;
    },
    set: function(B) {
      this._readableState && (this._readableState.flowing = B);
    }
  }), G._fromList = f, Object.defineProperty(G.prototype, "readableLength", {
    enumerable: !1,
    get: function() {
      return this._readableState.length;
    }
  });
  function f(D, B) {
    if (B.length === 0) return null;
    var h;
    return B.objectMode ? h = B.buffer.shift() : !D || D >= B.length ? (B.decoder ? h = B.buffer.join("") : B.buffer.length === 1 ? h = B.buffer.first() : h = B.buffer.concat(B.length), B.buffer.clear()) : h = B.buffer.consume(D, B.decoder), h;
  }
  function j(D) {
    var B = D._readableState;
    E("endReadable", B.endEmitted), B.endEmitted || (B.ended = !0, be.nextTick(M, B, D));
  }
  function M(D, B) {
    if (E("endReadableNT", D.endEmitted, D.length), !D.endEmitted && D.length === 0 && (D.endEmitted = !0, B.readable = !1, B.emit("end"), D.autoDestroy)) {
      var h = B._writableState;
      (!h || h.autoDestroy && h.finished) && B.destroy();
    }
  }
  typeof Symbol == "function" && (G.from = function(D, B) {
    return x === void 0 && (x = vs()), x(G, D, B);
  });
  function re(D, B) {
    for (var h = 0, q = D.length; h < q; h++) if (D[h] === B) return h;
    return -1;
  }
})), Ti = /* @__PURE__ */ fe(((e, r) => {
  r.exports = g;
  var t = It().codes, o = t.ERR_METHOD_NOT_IMPLEMENTED, c = t.ERR_MULTIPLE_CALLBACK, a = t.ERR_TRANSFORM_ALREADY_TRANSFORMING, l = t.ERR_TRANSFORM_WITH_LENGTH_0, n = St();
  nt()(g, n);
  function u(I, v) {
    var m = this._transformState;
    m.transforming = !1;
    var y = m.writecb;
    if (y === null) return this.emit("error", new c());
    m.writechunk = null, m.writecb = null, v != null && this.push(v), y(I);
    var T = this._readableState;
    T.reading = !1, (T.needReadable || T.length < T.highWaterMark) && this._read(T.highWaterMark);
  }
  function g(I) {
    if (!(this instanceof g)) return new g(I);
    n.call(this, I), this._transformState = {
      afterTransform: u.bind(this),
      needTransform: !1,
      transforming: !1,
      writecb: null,
      writechunk: null,
      writeencoding: null
    }, this._readableState.needReadable = !0, this._readableState.sync = !1, I && (typeof I.transform == "function" && (this._transform = I.transform), typeof I.flush == "function" && (this._flush = I.flush)), this.on("prefinish", E);
  }
  function E() {
    var I = this;
    typeof this._flush == "function" && !this._readableState.destroyed ? this._flush(function(v, m) {
      b(I, v, m);
    }) : b(this, null, null);
  }
  g.prototype.push = function(I, v) {
    return this._transformState.needTransform = !1, n.prototype.push.call(this, I, v);
  }, g.prototype._transform = function(I, v, m) {
    m(new o("_transform()"));
  }, g.prototype._write = function(I, v, m) {
    var y = this._transformState;
    if (y.writecb = m, y.writechunk = I, y.writeencoding = v, !y.transforming) {
      var T = this._readableState;
      (y.needTransform || T.needReadable || T.length < T.highWaterMark) && this._read(T.highWaterMark);
    }
  }, g.prototype._read = function(I) {
    var v = this._transformState;
    v.writechunk !== null && !v.transforming ? (v.transforming = !0, this._transform(v.writechunk, v.writeencoding, v.afterTransform)) : v.needTransform = !0;
  }, g.prototype._destroy = function(I, v) {
    n.prototype._destroy.call(this, I, function(m) {
      v(m);
    });
  };
  function b(I, v, m) {
    if (v) return I.emit("error", v);
    if (m != null && I.push(m), I._writableState.length) throw new l();
    if (I._transformState.transforming) throw new a();
    return I.push(null);
  }
})), ws = /* @__PURE__ */ fe(((e, r) => {
  r.exports = o;
  var t = Ti();
  nt()(o, t);
  function o(c) {
    if (!(this instanceof o)) return new o(c);
    t.call(this, c);
  }
  o.prototype._transform = function(c, a, l) {
    l(null, c);
  };
})), ys = /* @__PURE__ */ fe(((e, r) => {
  var t;
  function o(m) {
    var y = !1;
    return function() {
      y || (y = !0, m.apply(void 0, arguments));
    };
  }
  var c = It().codes, a = c.ERR_MISSING_ARGS, l = c.ERR_STREAM_DESTROYED;
  function n(m) {
    if (m) throw m;
  }
  function u(m) {
    return m.setHeader && typeof m.abort == "function";
  }
  function g(m, y, T, R) {
    R = o(R);
    var _ = !1;
    m.on("close", function() {
      _ = !0;
    }), t === void 0 && (t = cn()), t(m, {
      readable: y,
      writable: T
    }, function(A) {
      if (A) return R(A);
      _ = !0, R();
    });
    var k = !1;
    return function(A) {
      if (!_ && !k) {
        if (k = !0, u(m)) return m.abort();
        if (typeof m.destroy == "function") return m.destroy();
        R(A || new l("pipe"));
      }
    };
  }
  function E(m) {
    m();
  }
  function b(m, y) {
    return m.pipe(y);
  }
  function I(m) {
    return !m.length || typeof m[m.length - 1] != "function" ? n : m.pop();
  }
  function v() {
    for (var m = arguments.length, y = new Array(m), T = 0; T < m; T++) y[T] = arguments[T];
    var R = I(y);
    if (Array.isArray(y[0]) && (y = y[0]), y.length < 2) throw new a("streams");
    var _, k = y.map(function(A, x) {
      var p = x < y.length - 1;
      return g(A, p, x > 0, function(P) {
        _ || (_ = P), P && k.forEach(E), !p && (k.forEach(E), R(_));
      });
    });
    return y.reduce(b);
  }
  r.exports = v;
})), un = /* @__PURE__ */ fe(((e, r) => {
  r.exports = o;
  var t = nn().EventEmitter;
  nt()(o, t), o.Readable = Si(), o.Writable = ki(), o.Duplex = St(), o.Transform = Ti(), o.PassThrough = ws(), o.finished = cn(), o.pipeline = ys(), o.Stream = o;
  function o() {
    t.call(this);
  }
  o.prototype.pipe = function(c, a) {
    var l = this;
    function n(m) {
      c.writable && c.write(m) === !1 && l.pause && l.pause();
    }
    l.on("data", n);
    function u() {
      l.readable && l.resume && l.resume();
    }
    c.on("drain", u), !c._isStdio && (!a || a.end !== !1) && (l.on("end", E), l.on("close", b));
    var g = !1;
    function E() {
      g || (g = !0, c.end());
    }
    function b() {
      g || (g = !0, typeof c.destroy == "function" && c.destroy());
    }
    function I(m) {
      if (v(), t.listenerCount(this, "error") === 0) throw m;
    }
    l.on("error", I), c.on("error", I);
    function v() {
      l.removeListener("data", n), c.removeListener("drain", u), l.removeListener("end", E), l.removeListener("close", b), l.removeListener("error", I), c.removeListener("error", I), l.removeListener("end", v), l.removeListener("close", v), c.removeListener("close", v);
    }
    return l.on("end", v), l.on("close", v), c.on("close", v), c.emit("pipe", l), c;
  };
})), bs = /* @__PURE__ */ fe(((e) => {
  (function(r) {
    r.parser = function(S, f) {
      return new o(S, f);
    }, r.SAXParser = o, r.SAXStream = E, r.createStream = g, r.MAX_BUFFER_LENGTH = 64 * 1024;
    var t = [
      "comment",
      "sgmlDecl",
      "textNode",
      "tagName",
      "doctype",
      "procInstName",
      "procInstBody",
      "entity",
      "attribName",
      "attribValue",
      "cdata",
      "script"
    ];
    r.EVENTS = [
      "text",
      "processinginstruction",
      "sgmldeclaration",
      "doctype",
      "comment",
      "opentagstart",
      "attribute",
      "opentag",
      "closetag",
      "opencdata",
      "cdata",
      "closecdata",
      "error",
      "end",
      "ready",
      "script",
      "opennamespace",
      "closenamespace"
    ];
    function o(S, f) {
      if (!(this instanceof o)) return new o(S, f);
      var j = this;
      a(j), j.q = j.c = "", j.bufferCheckPosition = r.MAX_BUFFER_LENGTH, j.opt = f || {}, j.opt.lowercase = j.opt.lowercase || j.opt.lowercasetags, j.looseCase = j.opt.lowercase ? "toLowerCase" : "toUpperCase", j.tags = [], j.closed = j.closedRoot = j.sawRoot = !1, j.tag = j.error = null, j.strict = !!S, j.noscript = !!(S || j.opt.noscript), j.state = N.BEGIN, j.strictEntities = j.opt.strictEntities, j.ENTITIES = j.strictEntities ? Object.create(r.XML_ENTITIES) : Object.create(r.ENTITIES), j.attribList = [], j.opt.xmlns && (j.ns = Object.create(y)), j.trackPosition = j.opt.position !== !1, j.trackPosition && (j.position = j.line = j.column = 0), Z(j, "onready");
    }
    Object.create || (Object.create = function(S) {
      function f() {
      }
      return f.prototype = S, new f();
    }), Object.keys || (Object.keys = function(S) {
      var f = [];
      for (var j in S) S.hasOwnProperty(j) && f.push(j);
      return f;
    });
    function c(S) {
      for (var f = Math.max(r.MAX_BUFFER_LENGTH, 10), j = 0, M = 0, re = t.length; M < re; M++) {
        var D = S[t[M]].length;
        if (D > f) switch (t[M]) {
          case "textNode":
            H(S);
            break;
          case "cdata":
            O(S, "oncdata", S.cdata), S.cdata = "";
            break;
          case "script":
            O(S, "onscript", S.script), S.script = "";
            break;
          default:
            $(S, "Max buffer length exceeded: " + t[M]);
        }
        j = Math.max(j, D);
      }
      S.bufferCheckPosition = r.MAX_BUFFER_LENGTH - j + S.position;
    }
    function a(S) {
      for (var f = 0, j = t.length; f < j; f++) S[t[f]] = "";
    }
    function l(S) {
      H(S), S.cdata !== "" && (O(S, "oncdata", S.cdata), S.cdata = ""), S.script !== "" && (O(S, "onscript", S.script), S.script = "");
    }
    o.prototype = {
      end: function() {
        ee(this);
      },
      write: me,
      resume: function() {
        return this.error = null, this;
      },
      close: function() {
        return this.write(null);
      },
      flush: function() {
        l(this);
      }
    };
    var n;
    try {
      n = un().Stream;
    } catch {
      n = function() {
      };
    }
    var u = r.EVENTS.filter(function(S) {
      return S !== "error" && S !== "end";
    });
    function g(S, f) {
      return new E(S, f);
    }
    function E(S, f) {
      if (!(this instanceof E)) return new E(S, f);
      n.apply(this), this._parser = new o(S, f), this.writable = !0, this.readable = !0;
      var j = this;
      this._parser.onend = function() {
        j.emit("end");
      }, this._parser.onerror = function(M) {
        j.emit("error", M), j._parser.error = null;
      }, this._decoder = null, u.forEach(function(M) {
        Object.defineProperty(j, "on" + M, {
          get: function() {
            return j._parser["on" + M];
          },
          set: function(re) {
            if (!re)
              return j.removeAllListeners(M), j._parser["on" + M] = re, re;
            j.on(M, re);
          },
          enumerable: !0,
          configurable: !1
        });
      });
    }
    E.prototype = Object.create(n.prototype, { constructor: { value: E } }), E.prototype.write = function(S) {
      if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(S)) {
        if (!this._decoder) {
          var f = $r().StringDecoder;
          this._decoder = new f("utf8");
        }
        S = this._decoder.write(S);
      }
      return this._parser.write(S.toString()), this.emit("data", S), !0;
    }, E.prototype.end = function(S) {
      return S && S.length && this.write(S), this._parser.end(), !0;
    }, E.prototype.on = function(S, f) {
      var j = this;
      return !j._parser["on" + S] && u.indexOf(S) !== -1 && (j._parser["on" + S] = function() {
        var M = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
        M.splice(0, 0, S), j.emit.apply(j, M);
      }), n.prototype.on.call(j, S, f);
    };
    var b = "[CDATA[", I = "DOCTYPE", v = "http://www.w3.org/XML/1998/namespace", m = "http://www.w3.org/2000/xmlns/", y = {
      xml: v,
      xmlns: m
    }, T = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, R = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, _ = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, k = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
    function A(S) {
      return S === " " || S === `
` || S === "\r" || S === "	";
    }
    function x(S) {
      return S === '"' || S === "'";
    }
    function p(S) {
      return S === ">" || A(S);
    }
    function P(S, f) {
      return S.test(f);
    }
    function U(S, f) {
      return !P(S, f);
    }
    var N = 0;
    r.STATE = {
      BEGIN: N++,
      BEGIN_WHITESPACE: N++,
      TEXT: N++,
      TEXT_ENTITY: N++,
      OPEN_WAKA: N++,
      SGML_DECL: N++,
      SGML_DECL_QUOTED: N++,
      DOCTYPE: N++,
      DOCTYPE_QUOTED: N++,
      DOCTYPE_DTD: N++,
      DOCTYPE_DTD_QUOTED: N++,
      COMMENT_STARTING: N++,
      COMMENT: N++,
      COMMENT_ENDING: N++,
      COMMENT_ENDED: N++,
      CDATA: N++,
      CDATA_ENDING: N++,
      CDATA_ENDING_2: N++,
      PROC_INST: N++,
      PROC_INST_BODY: N++,
      PROC_INST_ENDING: N++,
      OPEN_TAG: N++,
      OPEN_TAG_SLASH: N++,
      ATTRIB: N++,
      ATTRIB_NAME: N++,
      ATTRIB_NAME_SAW_WHITE: N++,
      ATTRIB_VALUE: N++,
      ATTRIB_VALUE_QUOTED: N++,
      ATTRIB_VALUE_CLOSED: N++,
      ATTRIB_VALUE_UNQUOTED: N++,
      ATTRIB_VALUE_ENTITY_Q: N++,
      ATTRIB_VALUE_ENTITY_U: N++,
      CLOSE_TAG: N++,
      CLOSE_TAG_SAW_WHITE: N++,
      SCRIPT: N++,
      SCRIPT_ENDING: N++
    }, r.XML_ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    }, r.ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'",
      AElig: 198,
      Aacute: 193,
      Acirc: 194,
      Agrave: 192,
      Aring: 197,
      Atilde: 195,
      Auml: 196,
      Ccedil: 199,
      ETH: 208,
      Eacute: 201,
      Ecirc: 202,
      Egrave: 200,
      Euml: 203,
      Iacute: 205,
      Icirc: 206,
      Igrave: 204,
      Iuml: 207,
      Ntilde: 209,
      Oacute: 211,
      Ocirc: 212,
      Ograve: 210,
      Oslash: 216,
      Otilde: 213,
      Ouml: 214,
      THORN: 222,
      Uacute: 218,
      Ucirc: 219,
      Ugrave: 217,
      Uuml: 220,
      Yacute: 221,
      aacute: 225,
      acirc: 226,
      aelig: 230,
      agrave: 224,
      aring: 229,
      atilde: 227,
      auml: 228,
      ccedil: 231,
      eacute: 233,
      ecirc: 234,
      egrave: 232,
      eth: 240,
      euml: 235,
      iacute: 237,
      icirc: 238,
      igrave: 236,
      iuml: 239,
      ntilde: 241,
      oacute: 243,
      ocirc: 244,
      ograve: 242,
      oslash: 248,
      otilde: 245,
      ouml: 246,
      szlig: 223,
      thorn: 254,
      uacute: 250,
      ucirc: 251,
      ugrave: 249,
      uuml: 252,
      yacute: 253,
      yuml: 255,
      copy: 169,
      reg: 174,
      nbsp: 160,
      iexcl: 161,
      cent: 162,
      pound: 163,
      curren: 164,
      yen: 165,
      brvbar: 166,
      sect: 167,
      uml: 168,
      ordf: 170,
      laquo: 171,
      not: 172,
      shy: 173,
      macr: 175,
      deg: 176,
      plusmn: 177,
      sup1: 185,
      sup2: 178,
      sup3: 179,
      acute: 180,
      micro: 181,
      para: 182,
      middot: 183,
      cedil: 184,
      ordm: 186,
      raquo: 187,
      frac14: 188,
      frac12: 189,
      frac34: 190,
      iquest: 191,
      times: 215,
      divide: 247,
      OElig: 338,
      oelig: 339,
      Scaron: 352,
      scaron: 353,
      Yuml: 376,
      fnof: 402,
      circ: 710,
      tilde: 732,
      Alpha: 913,
      Beta: 914,
      Gamma: 915,
      Delta: 916,
      Epsilon: 917,
      Zeta: 918,
      Eta: 919,
      Theta: 920,
      Iota: 921,
      Kappa: 922,
      Lambda: 923,
      Mu: 924,
      Nu: 925,
      Xi: 926,
      Omicron: 927,
      Pi: 928,
      Rho: 929,
      Sigma: 931,
      Tau: 932,
      Upsilon: 933,
      Phi: 934,
      Chi: 935,
      Psi: 936,
      Omega: 937,
      alpha: 945,
      beta: 946,
      gamma: 947,
      delta: 948,
      epsilon: 949,
      zeta: 950,
      eta: 951,
      theta: 952,
      iota: 953,
      kappa: 954,
      lambda: 955,
      mu: 956,
      nu: 957,
      xi: 958,
      omicron: 959,
      pi: 960,
      rho: 961,
      sigmaf: 962,
      sigma: 963,
      tau: 964,
      upsilon: 965,
      phi: 966,
      chi: 967,
      psi: 968,
      omega: 969,
      thetasym: 977,
      upsih: 978,
      piv: 982,
      ensp: 8194,
      emsp: 8195,
      thinsp: 8201,
      zwnj: 8204,
      zwj: 8205,
      lrm: 8206,
      rlm: 8207,
      ndash: 8211,
      mdash: 8212,
      lsquo: 8216,
      rsquo: 8217,
      sbquo: 8218,
      ldquo: 8220,
      rdquo: 8221,
      bdquo: 8222,
      dagger: 8224,
      Dagger: 8225,
      bull: 8226,
      hellip: 8230,
      permil: 8240,
      prime: 8242,
      Prime: 8243,
      lsaquo: 8249,
      rsaquo: 8250,
      oline: 8254,
      frasl: 8260,
      euro: 8364,
      image: 8465,
      weierp: 8472,
      real: 8476,
      trade: 8482,
      alefsym: 8501,
      larr: 8592,
      uarr: 8593,
      rarr: 8594,
      darr: 8595,
      harr: 8596,
      crarr: 8629,
      lArr: 8656,
      uArr: 8657,
      rArr: 8658,
      dArr: 8659,
      hArr: 8660,
      forall: 8704,
      part: 8706,
      exist: 8707,
      empty: 8709,
      nabla: 8711,
      isin: 8712,
      notin: 8713,
      ni: 8715,
      prod: 8719,
      sum: 8721,
      minus: 8722,
      lowast: 8727,
      radic: 8730,
      prop: 8733,
      infin: 8734,
      ang: 8736,
      and: 8743,
      or: 8744,
      cap: 8745,
      cup: 8746,
      int: 8747,
      there4: 8756,
      sim: 8764,
      cong: 8773,
      asymp: 8776,
      ne: 8800,
      equiv: 8801,
      le: 8804,
      ge: 8805,
      sub: 8834,
      sup: 8835,
      nsub: 8836,
      sube: 8838,
      supe: 8839,
      oplus: 8853,
      otimes: 8855,
      perp: 8869,
      sdot: 8901,
      lceil: 8968,
      rceil: 8969,
      lfloor: 8970,
      rfloor: 8971,
      lang: 9001,
      rang: 9002,
      loz: 9674,
      spades: 9824,
      clubs: 9827,
      hearts: 9829,
      diams: 9830
    }, Object.keys(r.ENTITIES).forEach(function(S) {
      var f = r.ENTITIES[S], j = typeof f == "number" ? String.fromCharCode(f) : f;
      r.ENTITIES[S] = j;
    });
    for (var G in r.STATE) r.STATE[r.STATE[G]] = G;
    N = r.STATE;
    function Z(S, f, j) {
      S[f] && S[f](j);
    }
    function O(S, f, j) {
      S.textNode && H(S), Z(S, f, j);
    }
    function H(S) {
      S.textNode = w(S.opt, S.textNode), S.textNode && Z(S, "ontext", S.textNode), S.textNode = "";
    }
    function w(S, f) {
      return S.trim && (f = f.trim()), S.normalize && (f = f.replace(/\s+/g, " ")), f;
    }
    function $(S, f) {
      return H(S), S.trackPosition && (f += `
Line: ` + S.line + `
Column: ` + S.column + `
Char: ` + S.c), f = new Error(f), S.error = f, Z(S, "onerror", f), S;
    }
    function ee(S) {
      return S.sawRoot && !S.closedRoot && X(S, "Unclosed root tag"), S.state !== N.BEGIN && S.state !== N.BEGIN_WHITESPACE && S.state !== N.TEXT && $(S, "Unexpected end"), H(S), S.c = "", S.closed = !0, Z(S, "onend"), o.call(S, S.strict, S.opt), S;
    }
    function X(S, f) {
      if (typeof S != "object" || !(S instanceof o)) throw new Error("bad call to strictFail");
      S.strict && $(S, f);
    }
    function le(S) {
      S.strict || (S.tagName = S.tagName[S.looseCase]());
      var f = S.tags[S.tags.length - 1] || S, j = S.tag = {
        name: S.tagName,
        attributes: {}
      };
      S.opt.xmlns && (j.ns = f.ns), S.attribList.length = 0, O(S, "onopentagstart", j);
    }
    function J(S, f) {
      var j = S.indexOf(":") < 0 ? ["", S] : S.split(":"), M = j[0], re = j[1];
      return f && S === "xmlns" && (M = "xmlns", re = ""), {
        prefix: M,
        local: re
      };
    }
    function te(S) {
      if (S.strict || (S.attribName = S.attribName[S.looseCase]()), S.attribList.indexOf(S.attribName) !== -1 || S.tag.attributes.hasOwnProperty(S.attribName)) {
        S.attribName = S.attribValue = "";
        return;
      }
      if (S.opt.xmlns) {
        var f = J(S.attribName, !0), j = f.prefix, M = f.local;
        if (j === "xmlns") if (M === "xml" && S.attribValue !== v) X(S, "xml: prefix must be bound to " + v + `
Actual: ` + S.attribValue);
        else if (M === "xmlns" && S.attribValue !== m) X(S, "xmlns: prefix must be bound to " + m + `
Actual: ` + S.attribValue);
        else {
          var re = S.tag, D = S.tags[S.tags.length - 1] || S;
          re.ns === D.ns && (re.ns = Object.create(D.ns)), re.ns[M] = S.attribValue;
        }
        S.attribList.push([S.attribName, S.attribValue]);
      } else
        S.tag.attributes[S.attribName] = S.attribValue, O(S, "onattribute", {
          name: S.attribName,
          value: S.attribValue
        });
      S.attribName = S.attribValue = "";
    }
    function V(S, f) {
      if (S.opt.xmlns) {
        var j = S.tag, M = J(S.tagName);
        j.prefix = M.prefix, j.local = M.local, j.uri = j.ns[M.prefix] || "", j.prefix && !j.uri && (X(S, "Unbound namespace prefix: " + JSON.stringify(S.tagName)), j.uri = M.prefix);
        var re = S.tags[S.tags.length - 1] || S;
        j.ns && re.ns !== j.ns && Object.keys(j.ns).forEach(function(z) {
          O(S, "onopennamespace", {
            prefix: z,
            uri: j.ns[z]
          });
        });
        for (var D = 0, B = S.attribList.length; D < B; D++) {
          var h = S.attribList[D], q = h[0], C = h[1], i = J(q, !0), s = i.prefix, d = i.local, L = s === "" ? "" : j.ns[s] || "", K = {
            name: q,
            value: C,
            prefix: s,
            local: d,
            uri: L
          };
          s && s !== "xmlns" && !L && (X(S, "Unbound namespace prefix: " + JSON.stringify(s)), K.uri = s), S.tag.attributes[q] = K, O(S, "onattribute", K);
        }
        S.attribList.length = 0;
      }
      S.tag.isSelfClosing = !!f, S.sawRoot = !0, S.tags.push(S.tag), O(S, "onopentag", S.tag), f || (!S.noscript && S.tagName.toLowerCase() === "script" ? S.state = N.SCRIPT : S.state = N.TEXT, S.tag = null, S.tagName = ""), S.attribName = S.attribValue = "", S.attribList.length = 0;
    }
    function F(S) {
      if (!S.tagName) {
        X(S, "Weird empty close tag."), S.textNode += "</>", S.state = N.TEXT;
        return;
      }
      if (S.script) {
        if (S.tagName !== "script") {
          S.script += "</" + S.tagName + ">", S.tagName = "", S.state = N.SCRIPT;
          return;
        }
        O(S, "onscript", S.script), S.script = "";
      }
      var f = S.tags.length, j = S.tagName;
      S.strict || (j = j[S.looseCase]());
      for (var M = j; f-- && S.tags[f].name !== M; ) X(S, "Unexpected close tag");
      if (f < 0) {
        X(S, "Unmatched closing tag: " + S.tagName), S.textNode += "</" + S.tagName + ">", S.state = N.TEXT;
        return;
      }
      S.tagName = j;
      for (var re = S.tags.length; re-- > f; ) {
        var D = S.tag = S.tags.pop();
        S.tagName = S.tag.name, O(S, "onclosetag", S.tagName);
        var B = {};
        for (var h in D.ns) B[h] = D.ns[h];
        var q = S.tags[S.tags.length - 1] || S;
        S.opt.xmlns && D.ns !== q.ns && Object.keys(D.ns).forEach(function(C) {
          var i = D.ns[C];
          O(S, "onclosenamespace", {
            prefix: C,
            uri: i
          });
        });
      }
      f === 0 && (S.closedRoot = !0), S.tagName = S.attribValue = S.attribName = "", S.attribList.length = 0, S.state = N.TEXT;
    }
    function Y(S) {
      var f = S.entity, j = f.toLowerCase(), M, re = "";
      return S.ENTITIES[f] ? S.ENTITIES[f] : S.ENTITIES[j] ? S.ENTITIES[j] : (f = j, f.charAt(0) === "#" && (f.charAt(1) === "x" ? (f = f.slice(2), M = parseInt(f, 16), re = M.toString(16)) : (f = f.slice(1), M = parseInt(f, 10), re = M.toString(10))), f = f.replace(/^0+/, ""), isNaN(M) || re.toLowerCase() !== f ? (X(S, "Invalid character entity"), "&" + S.entity + ";") : String.fromCodePoint(M));
    }
    function Q(S, f) {
      f === "<" ? (S.state = N.OPEN_WAKA, S.startTagPosition = S.position) : A(f) || (X(S, "Non-whitespace before first tag."), S.textNode = f, S.state = N.TEXT);
    }
    function ne(S, f) {
      var j = "";
      return f < S.length && (j = S.charAt(f)), j;
    }
    function me(S) {
      var f = this;
      if (this.error) throw this.error;
      if (f.closed) return $(f, "Cannot write after close. Assign an onready handler.");
      if (S === null) return ee(f);
      typeof S == "object" && (S = S.toString());
      for (var j = 0, M = ""; M = ne(S, j++), f.c = M, !!M; )
        switch (f.trackPosition && (f.position++, M === `
` ? (f.line++, f.column = 0) : f.column++), f.state) {
          case N.BEGIN:
            if (f.state = N.BEGIN_WHITESPACE, M === "\uFEFF") continue;
            Q(f, M);
            continue;
          case N.BEGIN_WHITESPACE:
            Q(f, M);
            continue;
          case N.TEXT:
            if (f.sawRoot && !f.closedRoot) {
              for (var re = j - 1; M && M !== "<" && M !== "&"; )
                M = ne(S, j++), M && f.trackPosition && (f.position++, M === `
` ? (f.line++, f.column = 0) : f.column++);
              f.textNode += S.substring(re, j - 1);
            }
            M === "<" && !(f.sawRoot && f.closedRoot && !f.strict) ? (f.state = N.OPEN_WAKA, f.startTagPosition = f.position) : (!A(M) && (!f.sawRoot || f.closedRoot) && X(f, "Text data outside of root node."), M === "&" ? f.state = N.TEXT_ENTITY : f.textNode += M);
            continue;
          case N.SCRIPT:
            M === "<" ? f.state = N.SCRIPT_ENDING : f.script += M;
            continue;
          case N.SCRIPT_ENDING:
            M === "/" ? f.state = N.CLOSE_TAG : (f.script += "<" + M, f.state = N.SCRIPT);
            continue;
          case N.OPEN_WAKA:
            if (M === "!")
              f.state = N.SGML_DECL, f.sgmlDecl = "";
            else if (!A(M)) if (P(T, M))
              f.state = N.OPEN_TAG, f.tagName = M;
            else if (M === "/")
              f.state = N.CLOSE_TAG, f.tagName = "";
            else if (M === "?")
              f.state = N.PROC_INST, f.procInstName = f.procInstBody = "";
            else {
              if (X(f, "Unencoded <"), f.startTagPosition + 1 < f.position) {
                var D = f.position - f.startTagPosition;
                M = new Array(D).join(" ") + M;
              }
              f.textNode += "<" + M, f.state = N.TEXT;
            }
            continue;
          case N.SGML_DECL:
            (f.sgmlDecl + M).toUpperCase() === b ? (O(f, "onopencdata"), f.state = N.CDATA, f.sgmlDecl = "", f.cdata = "") : f.sgmlDecl + M === "--" ? (f.state = N.COMMENT, f.comment = "", f.sgmlDecl = "") : (f.sgmlDecl + M).toUpperCase() === I ? (f.state = N.DOCTYPE, (f.doctype || f.sawRoot) && X(f, "Inappropriately located doctype declaration"), f.doctype = "", f.sgmlDecl = "") : M === ">" ? (O(f, "onsgmldeclaration", f.sgmlDecl), f.sgmlDecl = "", f.state = N.TEXT) : (x(M) && (f.state = N.SGML_DECL_QUOTED), f.sgmlDecl += M);
            continue;
          case N.SGML_DECL_QUOTED:
            M === f.q && (f.state = N.SGML_DECL, f.q = ""), f.sgmlDecl += M;
            continue;
          case N.DOCTYPE:
            M === ">" ? (f.state = N.TEXT, O(f, "ondoctype", f.doctype), f.doctype = !0) : (f.doctype += M, M === "[" ? f.state = N.DOCTYPE_DTD : x(M) && (f.state = N.DOCTYPE_QUOTED, f.q = M));
            continue;
          case N.DOCTYPE_QUOTED:
            f.doctype += M, M === f.q && (f.q = "", f.state = N.DOCTYPE);
            continue;
          case N.DOCTYPE_DTD:
            f.doctype += M, M === "]" ? f.state = N.DOCTYPE : x(M) && (f.state = N.DOCTYPE_DTD_QUOTED, f.q = M);
            continue;
          case N.DOCTYPE_DTD_QUOTED:
            f.doctype += M, M === f.q && (f.state = N.DOCTYPE_DTD, f.q = "");
            continue;
          case N.COMMENT:
            M === "-" ? f.state = N.COMMENT_ENDING : f.comment += M;
            continue;
          case N.COMMENT_ENDING:
            M === "-" ? (f.state = N.COMMENT_ENDED, f.comment = w(f.opt, f.comment), f.comment && O(f, "oncomment", f.comment), f.comment = "") : (f.comment += "-" + M, f.state = N.COMMENT);
            continue;
          case N.COMMENT_ENDED:
            M !== ">" ? (X(f, "Malformed comment"), f.comment += "--" + M, f.state = N.COMMENT) : f.state = N.TEXT;
            continue;
          case N.CDATA:
            M === "]" ? f.state = N.CDATA_ENDING : f.cdata += M;
            continue;
          case N.CDATA_ENDING:
            M === "]" ? f.state = N.CDATA_ENDING_2 : (f.cdata += "]" + M, f.state = N.CDATA);
            continue;
          case N.CDATA_ENDING_2:
            M === ">" ? (f.cdata && O(f, "oncdata", f.cdata), O(f, "onclosecdata"), f.cdata = "", f.state = N.TEXT) : M === "]" ? f.cdata += "]" : (f.cdata += "]]" + M, f.state = N.CDATA);
            continue;
          case N.PROC_INST:
            M === "?" ? f.state = N.PROC_INST_ENDING : A(M) ? f.state = N.PROC_INST_BODY : f.procInstName += M;
            continue;
          case N.PROC_INST_BODY:
            if (!f.procInstBody && A(M)) continue;
            M === "?" ? f.state = N.PROC_INST_ENDING : f.procInstBody += M;
            continue;
          case N.PROC_INST_ENDING:
            M === ">" ? (O(f, "onprocessinginstruction", {
              name: f.procInstName,
              body: f.procInstBody
            }), f.procInstName = f.procInstBody = "", f.state = N.TEXT) : (f.procInstBody += "?" + M, f.state = N.PROC_INST_BODY);
            continue;
          case N.OPEN_TAG:
            P(R, M) ? f.tagName += M : (le(f), M === ">" ? V(f) : M === "/" ? f.state = N.OPEN_TAG_SLASH : (A(M) || X(f, "Invalid character in tag name"), f.state = N.ATTRIB));
            continue;
          case N.OPEN_TAG_SLASH:
            M === ">" ? (V(f, !0), F(f)) : (X(f, "Forward-slash in opening tag not followed by >"), f.state = N.ATTRIB);
            continue;
          case N.ATTRIB:
            if (A(M)) continue;
            M === ">" ? V(f) : M === "/" ? f.state = N.OPEN_TAG_SLASH : P(T, M) ? (f.attribName = M, f.attribValue = "", f.state = N.ATTRIB_NAME) : X(f, "Invalid attribute name");
            continue;
          case N.ATTRIB_NAME:
            M === "=" ? f.state = N.ATTRIB_VALUE : M === ">" ? (X(f, "Attribute without value"), f.attribValue = f.attribName, te(f), V(f)) : A(M) ? f.state = N.ATTRIB_NAME_SAW_WHITE : P(R, M) ? f.attribName += M : X(f, "Invalid attribute name");
            continue;
          case N.ATTRIB_NAME_SAW_WHITE:
            if (M === "=") f.state = N.ATTRIB_VALUE;
            else {
              if (A(M)) continue;
              X(f, "Attribute without value"), f.tag.attributes[f.attribName] = "", f.attribValue = "", O(f, "onattribute", {
                name: f.attribName,
                value: ""
              }), f.attribName = "", M === ">" ? V(f) : P(T, M) ? (f.attribName = M, f.state = N.ATTRIB_NAME) : (X(f, "Invalid attribute name"), f.state = N.ATTRIB);
            }
            continue;
          case N.ATTRIB_VALUE:
            if (A(M)) continue;
            x(M) ? (f.q = M, f.state = N.ATTRIB_VALUE_QUOTED) : (X(f, "Unquoted attribute value"), f.state = N.ATTRIB_VALUE_UNQUOTED, f.attribValue = M);
            continue;
          case N.ATTRIB_VALUE_QUOTED:
            if (M !== f.q) {
              M === "&" ? f.state = N.ATTRIB_VALUE_ENTITY_Q : f.attribValue += M;
              continue;
            }
            te(f), f.q = "", f.state = N.ATTRIB_VALUE_CLOSED;
            continue;
          case N.ATTRIB_VALUE_CLOSED:
            A(M) ? f.state = N.ATTRIB : M === ">" ? V(f) : M === "/" ? f.state = N.OPEN_TAG_SLASH : P(T, M) ? (X(f, "No whitespace between attributes"), f.attribName = M, f.attribValue = "", f.state = N.ATTRIB_NAME) : X(f, "Invalid attribute name");
            continue;
          case N.ATTRIB_VALUE_UNQUOTED:
            if (!p(M)) {
              M === "&" ? f.state = N.ATTRIB_VALUE_ENTITY_U : f.attribValue += M;
              continue;
            }
            te(f), M === ">" ? V(f) : f.state = N.ATTRIB;
            continue;
          case N.CLOSE_TAG:
            if (f.tagName) M === ">" ? F(f) : P(R, M) ? f.tagName += M : f.script ? (f.script += "</" + f.tagName, f.tagName = "", f.state = N.SCRIPT) : (A(M) || X(f, "Invalid tagname in closing tag"), f.state = N.CLOSE_TAG_SAW_WHITE);
            else {
              if (A(M)) continue;
              U(T, M) ? f.script ? (f.script += "</" + M, f.state = N.SCRIPT) : X(f, "Invalid tagname in closing tag.") : f.tagName = M;
            }
            continue;
          case N.CLOSE_TAG_SAW_WHITE:
            if (A(M)) continue;
            M === ">" ? F(f) : X(f, "Invalid characters in closing tag");
            continue;
          case N.TEXT_ENTITY:
          case N.ATTRIB_VALUE_ENTITY_Q:
          case N.ATTRIB_VALUE_ENTITY_U:
            var B, h;
            switch (f.state) {
              case N.TEXT_ENTITY:
                B = N.TEXT, h = "textNode";
                break;
              case N.ATTRIB_VALUE_ENTITY_Q:
                B = N.ATTRIB_VALUE_QUOTED, h = "attribValue";
                break;
              case N.ATTRIB_VALUE_ENTITY_U:
                B = N.ATTRIB_VALUE_UNQUOTED, h = "attribValue";
                break;
            }
            M === ";" ? (f[h] += Y(f), f.entity = "", f.state = B) : P(f.entity.length ? k : _, M) ? f.entity += M : (X(f, "Invalid character in entity name"), f[h] += "&" + f.entity + M, f.entity = "", f.state = B);
            continue;
          default:
            throw new Error(f, "Unknown state: " + f.state);
        }
      return f.position >= f.bufferCheckPosition && c(f), f;
    }
    /*! http://mths.be/fromcodepoint v0.1.0 by @mathias */
    String.fromCodePoint || (function() {
      var S = String.fromCharCode, f = Math.floor, j = function() {
        var M = 16384, re = [], D, B, h = -1, q = arguments.length;
        if (!q) return "";
        for (var C = ""; ++h < q; ) {
          var i = Number(arguments[h]);
          if (!isFinite(i) || i < 0 || i > 1114111 || f(i) !== i) throw RangeError("Invalid code point: " + i);
          i <= 65535 ? re.push(i) : (i -= 65536, D = (i >> 10) + 55296, B = i % 1024 + 56320, re.push(D, B)), (h + 1 === q || re.length > M) && (C += S.apply(null, re), re.length = 0);
        }
        return C;
      };
      Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
        value: j,
        configurable: !0,
        writable: !0
      }) : String.fromCodePoint = j;
    })();
  })(typeof e > "u" ? e.sax = {} : e);
})), hn = /* @__PURE__ */ fe(((e, r) => {
  r.exports = { isArray: function(t) {
    return Array.isArray ? Array.isArray(t) : Object.prototype.toString.call(t) === "[object Array]";
  } };
})), fn = /* @__PURE__ */ fe(((e, r) => {
  var t = hn().isArray;
  r.exports = {
    copyOptions: function(o) {
      var c, a = {};
      for (c in o) o.hasOwnProperty(c) && (a[c] = o[c]);
      return a;
    },
    ensureFlagExists: function(o, c) {
      (!(o in c) || typeof c[o] != "boolean") && (c[o] = !1);
    },
    ensureSpacesExists: function(o) {
      (!("spaces" in o) || typeof o.spaces != "number" && typeof o.spaces != "string") && (o.spaces = 0);
    },
    ensureAlwaysArrayExists: function(o) {
      (!("alwaysArray" in o) || typeof o.alwaysArray != "boolean" && !t(o.alwaysArray)) && (o.alwaysArray = !1);
    },
    ensureKeyExists: function(o, c) {
      (!(o + "Key" in c) || typeof c[o + "Key"] != "string") && (c[o + "Key"] = c.compact ? "_" + o : o);
    },
    checkFnExists: function(o, c) {
      return o + "Fn" in c;
    }
  };
})), Ai = /* @__PURE__ */ fe(((e, r) => {
  var t = bs(), o = fn(), c = hn().isArray, a, l;
  function n(k) {
    return a = o.copyOptions(k), o.ensureFlagExists("ignoreDeclaration", a), o.ensureFlagExists("ignoreInstruction", a), o.ensureFlagExists("ignoreAttributes", a), o.ensureFlagExists("ignoreText", a), o.ensureFlagExists("ignoreComment", a), o.ensureFlagExists("ignoreCdata", a), o.ensureFlagExists("ignoreDoctype", a), o.ensureFlagExists("compact", a), o.ensureFlagExists("alwaysChildren", a), o.ensureFlagExists("addParent", a), o.ensureFlagExists("trim", a), o.ensureFlagExists("nativeType", a), o.ensureFlagExists("nativeTypeAttributes", a), o.ensureFlagExists("sanitize", a), o.ensureFlagExists("instructionHasAttributes", a), o.ensureFlagExists("captureSpacesBetweenElements", a), o.ensureAlwaysArrayExists(a), o.ensureKeyExists("declaration", a), o.ensureKeyExists("instruction", a), o.ensureKeyExists("attributes", a), o.ensureKeyExists("text", a), o.ensureKeyExists("comment", a), o.ensureKeyExists("cdata", a), o.ensureKeyExists("doctype", a), o.ensureKeyExists("type", a), o.ensureKeyExists("name", a), o.ensureKeyExists("elements", a), o.ensureKeyExists("parent", a), o.checkFnExists("doctype", a), o.checkFnExists("instruction", a), o.checkFnExists("cdata", a), o.checkFnExists("comment", a), o.checkFnExists("text", a), o.checkFnExists("instructionName", a), o.checkFnExists("elementName", a), o.checkFnExists("attributeName", a), o.checkFnExists("attributeValue", a), o.checkFnExists("attributes", a), a;
  }
  function u(k) {
    var A = Number(k);
    if (!isNaN(A)) return A;
    var x = k.toLowerCase();
    return x === "true" ? !0 : x === "false" ? !1 : k;
  }
  function g(k, A) {
    var x;
    if (a.compact) {
      if (!l[a[k + "Key"]] && (c(a.alwaysArray) ? a.alwaysArray.indexOf(a[k + "Key"]) !== -1 : a.alwaysArray) && (l[a[k + "Key"]] = []), l[a[k + "Key"]] && !c(l[a[k + "Key"]]) && (l[a[k + "Key"]] = [l[a[k + "Key"]]]), k + "Fn" in a && typeof A == "string" && (A = a[k + "Fn"](A, l)), k === "instruction" && ("instructionFn" in a || "instructionNameFn" in a)) {
        for (x in A) if (A.hasOwnProperty(x)) if ("instructionFn" in a) A[x] = a.instructionFn(A[x], x, l);
        else {
          var p = A[x];
          delete A[x], A[a.instructionNameFn(x, p, l)] = p;
        }
      }
      c(l[a[k + "Key"]]) ? l[a[k + "Key"]].push(A) : l[a[k + "Key"]] = A;
    } else {
      l[a.elementsKey] || (l[a.elementsKey] = []);
      var P = {};
      if (P[a.typeKey] = k, k === "instruction") {
        for (x in A) if (A.hasOwnProperty(x)) break;
        P[a.nameKey] = "instructionNameFn" in a ? a.instructionNameFn(x, A, l) : x, a.instructionHasAttributes ? (P[a.attributesKey] = A[x][a.attributesKey], "instructionFn" in a && (P[a.attributesKey] = a.instructionFn(P[a.attributesKey], x, l))) : ("instructionFn" in a && (A[x] = a.instructionFn(A[x], x, l)), P[a.instructionKey] = A[x]);
      } else
        k + "Fn" in a && (A = a[k + "Fn"](A, l)), P[a[k + "Key"]] = A;
      a.addParent && (P[a.parentKey] = l), l[a.elementsKey].push(P);
    }
  }
  function E(k) {
    if ("attributesFn" in a && k && (k = a.attributesFn(k, l)), (a.trim || "attributeValueFn" in a || "attributeNameFn" in a || a.nativeTypeAttributes) && k) {
      var A;
      for (A in k) if (k.hasOwnProperty(A) && (a.trim && (k[A] = k[A].trim()), a.nativeTypeAttributes && (k[A] = u(k[A])), "attributeValueFn" in a && (k[A] = a.attributeValueFn(k[A], A, l)), "attributeNameFn" in a)) {
        var x = k[A];
        delete k[A], k[a.attributeNameFn(A, k[A], l)] = x;
      }
    }
    return k;
  }
  function b(k) {
    var A = {};
    if (k.body && (k.name.toLowerCase() === "xml" || a.instructionHasAttributes)) {
      for (var x = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|(\w+))\s*/g, p; (p = x.exec(k.body)) !== null; ) A[p[1]] = p[2] || p[3] || p[4];
      A = E(A);
    }
    if (k.name.toLowerCase() === "xml") {
      if (a.ignoreDeclaration) return;
      l[a.declarationKey] = {}, Object.keys(A).length && (l[a.declarationKey][a.attributesKey] = A), a.addParent && (l[a.declarationKey][a.parentKey] = l);
    } else {
      if (a.ignoreInstruction) return;
      a.trim && (k.body = k.body.trim());
      var P = {};
      a.instructionHasAttributes && Object.keys(A).length ? (P[k.name] = {}, P[k.name][a.attributesKey] = A) : P[k.name] = k.body, g("instruction", P);
    }
  }
  function I(k, A) {
    var x;
    if (typeof k == "object" && (A = k.attributes, k = k.name), A = E(A), "elementNameFn" in a && (k = a.elementNameFn(k, l)), a.compact) {
      if (x = {}, !a.ignoreAttributes && A && Object.keys(A).length) {
        x[a.attributesKey] = {};
        var p;
        for (p in A) A.hasOwnProperty(p) && (x[a.attributesKey][p] = A[p]);
      }
      !(k in l) && (c(a.alwaysArray) ? a.alwaysArray.indexOf(k) !== -1 : a.alwaysArray) && (l[k] = []), l[k] && !c(l[k]) && (l[k] = [l[k]]), c(l[k]) ? l[k].push(x) : l[k] = x;
    } else
      l[a.elementsKey] || (l[a.elementsKey] = []), x = {}, x[a.typeKey] = "element", x[a.nameKey] = k, !a.ignoreAttributes && A && Object.keys(A).length && (x[a.attributesKey] = A), a.alwaysChildren && (x[a.elementsKey] = []), l[a.elementsKey].push(x);
    x[a.parentKey] = l, l = x;
  }
  function v(k) {
    a.ignoreText || !k.trim() && !a.captureSpacesBetweenElements || (a.trim && (k = k.trim()), a.nativeType && (k = u(k)), a.sanitize && (k = k.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")), g("text", k));
  }
  function m(k) {
    a.ignoreComment || (a.trim && (k = k.trim()), g("comment", k));
  }
  function y(k) {
    var A = l[a.parentKey];
    a.addParent || delete l[a.parentKey], l = A;
  }
  function T(k) {
    a.ignoreCdata || (a.trim && (k = k.trim()), g("cdata", k));
  }
  function R(k) {
    a.ignoreDoctype || (k = k.replace(/^ /, ""), a.trim && (k = k.trim()), g("doctype", k));
  }
  function _(k) {
    k.note = k;
  }
  r.exports = function(k, A) {
    var x = t.parser(!0, {}), p = {};
    if (l = p, a = n(A), x.opt = { strictEntities: !0 }, x.onopentag = I, x.ontext = v, x.oncomment = m, x.onclosetag = y, x.onerror = _, x.oncdata = T, x.ondoctype = R, x.onprocessinginstruction = b, x.write(k).close(), p[a.elementsKey]) {
      var P = p[a.elementsKey];
      delete p[a.elementsKey], p[a.elementsKey] = P, delete p.text;
    }
    return p;
  };
})), xs = /* @__PURE__ */ fe(((e, r) => {
  var t = fn(), o = Ai();
  function c(a) {
    var l = t.copyOptions(a);
    return t.ensureSpacesExists(l), l;
  }
  r.exports = function(a, l) {
    var n = c(l), u = o(a, n), g, E = "compact" in n && n.compact ? "_parent" : "parent";
    return "addParent" in n && n.addParent ? g = JSON.stringify(u, function(b, I) {
      return b === E ? "_" : I;
    }, n.spaces) : g = JSON.stringify(u, null, n.spaces), g.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  };
})), Ni = /* @__PURE__ */ fe(((e, r) => {
  var t = fn(), o = hn().isArray, c, a;
  function l(x) {
    var p = t.copyOptions(x);
    return t.ensureFlagExists("ignoreDeclaration", p), t.ensureFlagExists("ignoreInstruction", p), t.ensureFlagExists("ignoreAttributes", p), t.ensureFlagExists("ignoreText", p), t.ensureFlagExists("ignoreComment", p), t.ensureFlagExists("ignoreCdata", p), t.ensureFlagExists("ignoreDoctype", p), t.ensureFlagExists("compact", p), t.ensureFlagExists("indentText", p), t.ensureFlagExists("indentCdata", p), t.ensureFlagExists("indentAttributes", p), t.ensureFlagExists("indentInstruction", p), t.ensureFlagExists("fullTagEmptyElement", p), t.ensureFlagExists("noQuotesForNativeAttributes", p), t.ensureSpacesExists(p), typeof p.spaces == "number" && (p.spaces = Array(p.spaces + 1).join(" ")), t.ensureKeyExists("declaration", p), t.ensureKeyExists("instruction", p), t.ensureKeyExists("attributes", p), t.ensureKeyExists("text", p), t.ensureKeyExists("comment", p), t.ensureKeyExists("cdata", p), t.ensureKeyExists("doctype", p), t.ensureKeyExists("type", p), t.ensureKeyExists("name", p), t.ensureKeyExists("elements", p), t.checkFnExists("doctype", p), t.checkFnExists("instruction", p), t.checkFnExists("cdata", p), t.checkFnExists("comment", p), t.checkFnExists("text", p), t.checkFnExists("instructionName", p), t.checkFnExists("elementName", p), t.checkFnExists("attributeName", p), t.checkFnExists("attributeValue", p), t.checkFnExists("attributes", p), t.checkFnExists("fullTagEmptyElement", p), p;
  }
  function n(x, p, P) {
    return (!P && x.spaces ? `
` : "") + Array(p + 1).join(x.spaces);
  }
  function u(x, p, P) {
    if (p.ignoreAttributes) return "";
    "attributesFn" in p && (x = p.attributesFn(x, a, c));
    var U, N, G, Z, O = [];
    for (U in x) x.hasOwnProperty(U) && x[U] !== null && x[U] !== void 0 && (Z = p.noQuotesForNativeAttributes && typeof x[U] != "string" ? "" : '"', N = "" + x[U], N = N.replace(/"/g, "&quot;"), G = "attributeNameFn" in p ? p.attributeNameFn(U, N, a, c) : U, O.push(p.spaces && p.indentAttributes ? n(p, P + 1, !1) : " "), O.push(G + "=" + Z + ("attributeValueFn" in p ? p.attributeValueFn(N, U, a, c) : N) + Z));
    return x && Object.keys(x).length && p.spaces && p.indentAttributes && O.push(n(p, P, !1)), O.join("");
  }
  function g(x, p, P) {
    return c = x, a = "xml", p.ignoreDeclaration ? "" : "<?xml" + u(x[p.attributesKey], p, P) + "?>";
  }
  function E(x, p, P) {
    if (p.ignoreInstruction) return "";
    var U;
    for (U in x) if (x.hasOwnProperty(U)) break;
    var N = "instructionNameFn" in p ? p.instructionNameFn(U, x[U], a, c) : U;
    if (typeof x[U] == "object")
      return c = x, a = N, "<?" + N + u(x[U][p.attributesKey], p, P) + "?>";
    var G = x[U] ? x[U] : "";
    return "instructionFn" in p && (G = p.instructionFn(G, U, a, c)), "<?" + N + (G ? " " + G : "") + "?>";
  }
  function b(x, p) {
    return p.ignoreComment ? "" : "<!--" + ("commentFn" in p ? p.commentFn(x, a, c) : x) + "-->";
  }
  function I(x, p) {
    return p.ignoreCdata ? "" : "<![CDATA[" + ("cdataFn" in p ? p.cdataFn(x, a, c) : x.replace("]]>", "]]]]><![CDATA[>")) + "]]>";
  }
  function v(x, p) {
    return p.ignoreDoctype ? "" : "<!DOCTYPE " + ("doctypeFn" in p ? p.doctypeFn(x, a, c) : x) + ">";
  }
  function m(x, p) {
    return p.ignoreText ? "" : (x = "" + x, x = x.replace(/&amp;/g, "&"), x = x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), "textFn" in p ? p.textFn(x, a, c) : x);
  }
  function y(x, p) {
    var P;
    if (x.elements && x.elements.length) for (P = 0; P < x.elements.length; ++P) switch (x.elements[P][p.typeKey]) {
      case "text":
        if (p.indentText) return !0;
        break;
      case "cdata":
        if (p.indentCdata) return !0;
        break;
      case "instruction":
        if (p.indentInstruction) return !0;
        break;
      case "doctype":
      case "comment":
      case "element":
        return !0;
      default:
        return !0;
    }
    return !1;
  }
  function T(x, p, P) {
    c = x, a = x.name;
    var U = [], N = "elementNameFn" in p ? p.elementNameFn(x.name, x) : x.name;
    U.push("<" + N), x[p.attributesKey] && U.push(u(x[p.attributesKey], p, P));
    var G = x[p.elementsKey] && x[p.elementsKey].length || x[p.attributesKey] && x[p.attributesKey]["xml:space"] === "preserve";
    return G || ("fullTagEmptyElementFn" in p ? G = p.fullTagEmptyElementFn(x.name, x) : G = p.fullTagEmptyElement), G ? (U.push(">"), x[p.elementsKey] && x[p.elementsKey].length && (U.push(R(x[p.elementsKey], p, P + 1)), c = x, a = x.name), U.push(p.spaces && y(x, p) ? `
` + Array(P + 1).join(p.spaces) : ""), U.push("</" + N + ">")) : U.push("/>"), U.join("");
  }
  function R(x, p, P, U) {
    return x.reduce(function(N, G) {
      var Z = n(p, P, U && !N);
      switch (G.type) {
        case "element":
          return N + Z + T(G, p, P);
        case "comment":
          return N + Z + b(G[p.commentKey], p);
        case "doctype":
          return N + Z + v(G[p.doctypeKey], p);
        case "cdata":
          return N + (p.indentCdata ? Z : "") + I(G[p.cdataKey], p);
        case "text":
          return N + (p.indentText ? Z : "") + m(G[p.textKey], p);
        case "instruction":
          var O = {};
          return O[G[p.nameKey]] = G[p.attributesKey] ? G : G[p.instructionKey], N + (p.indentInstruction ? Z : "") + E(O, p, P);
      }
    }, "");
  }
  function _(x, p, P) {
    var U;
    for (U in x) if (x.hasOwnProperty(U)) switch (U) {
      case p.parentKey:
      case p.attributesKey:
        break;
      case p.textKey:
        if (p.indentText || P) return !0;
        break;
      case p.cdataKey:
        if (p.indentCdata || P) return !0;
        break;
      case p.instructionKey:
        if (p.indentInstruction || P) return !0;
        break;
      case p.doctypeKey:
      case p.commentKey:
        return !0;
      default:
        return !0;
    }
    return !1;
  }
  function k(x, p, P, U, N) {
    c = x, a = p;
    var G = "elementNameFn" in P ? P.elementNameFn(p, x) : p;
    if (typeof x > "u" || x === null || x === "") return "fullTagEmptyElementFn" in P && P.fullTagEmptyElementFn(p, x) || P.fullTagEmptyElement ? "<" + G + "></" + G + ">" : "<" + G + "/>";
    var Z = [];
    if (p) {
      if (Z.push("<" + G), typeof x != "object")
        return Z.push(">" + m(x, P) + "</" + G + ">"), Z.join("");
      x[P.attributesKey] && Z.push(u(x[P.attributesKey], P, U));
      var O = _(x, P, !0) || x[P.attributesKey] && x[P.attributesKey]["xml:space"] === "preserve";
      if (O || ("fullTagEmptyElementFn" in P ? O = P.fullTagEmptyElementFn(p, x) : O = P.fullTagEmptyElement), O) Z.push(">");
      else
        return Z.push("/>"), Z.join("");
    }
    return Z.push(A(x, P, U + 1, !1)), c = x, a = p, p && Z.push((N ? n(P, U, !1) : "") + "</" + G + ">"), Z.join("");
  }
  function A(x, p, P, U) {
    var N, G, Z, O = [];
    for (G in x) if (x.hasOwnProperty(G))
      for (Z = o(x[G]) ? x[G] : [x[G]], N = 0; N < Z.length; ++N) {
        switch (G) {
          case p.declarationKey:
            O.push(g(Z[N], p, P));
            break;
          case p.instructionKey:
            O.push((p.indentInstruction ? n(p, P, U) : "") + E(Z[N], p, P));
            break;
          case p.attributesKey:
          case p.parentKey:
            break;
          case p.textKey:
            O.push((p.indentText ? n(p, P, U) : "") + m(Z[N], p));
            break;
          case p.cdataKey:
            O.push((p.indentCdata ? n(p, P, U) : "") + I(Z[N], p));
            break;
          case p.doctypeKey:
            O.push(n(p, P, U) + v(Z[N], p));
            break;
          case p.commentKey:
            O.push(n(p, P, U) + b(Z[N], p));
            break;
          default:
            O.push(n(p, P, U) + k(Z[N], G, p, P, _(Z[N], p)));
        }
        U = U && !O.length;
      }
    return O.join("");
  }
  r.exports = function(x, p) {
    p = l(p);
    var P = [];
    return c = x, a = "_root_", p.compact ? P.push(A(x, p, 0, !0)) : (x[p.declarationKey] && P.push(g(x[p.declarationKey], p, 0)), x[p.elementsKey] && x[p.elementsKey].length && P.push(R(x[p.elementsKey], p, 0, !P.length))), P.join("");
  };
})), _s = /* @__PURE__ */ fe(((e, r) => {
  var t = Ni();
  r.exports = function(o, c) {
    o instanceof Buffer && (o = o.toString());
    var a = null;
    if (typeof o == "string") try {
      a = JSON.parse(o);
    } catch {
      throw new Error("The JSON structure is invalid");
    }
    else a = o;
    return t(a, c);
  };
})), Ci = (/* @__PURE__ */ fe(((e, r) => {
  r.exports = {
    xml2js: Ai(),
    xml2json: xs(),
    js2xml: Ni(),
    json2xml: _s()
  };
})))(), dn = (e) => {
  switch (e.type) {
    case void 0:
    case "element":
      const r = new ks(e.name, e.attributes), t = e.elements || [];
      for (const o of t) {
        const c = dn(o);
        c !== void 0 && r.push(c);
      }
      return r;
    case "text":
      return e.text;
    default:
      return;
  }
}, Es = class extends _e {
}, ks = class extends pe {
  /**
  * Parses an XML string and converts it to an ImportedXmlComponent tree.
  *
  * This static method is the primary way to import external XML content.
  * It uses xml-js to parse the XML string into a JSON representation,
  * then converts that into a tree of XmlComponent objects.
  *
  * @param importedContent - The XML content as a string
  * @returns An ImportedXmlComponent representing the parsed XML
  *
  * @example
  * ```typescript
  * const xml = '<w:p><w:r><w:t>Hello</w:t></w:r></w:p>';
  * const component = ImportedXmlComponent.fromXmlString(xml);
  * ```
  */
  static fromXmlString(e) {
    return dn((0, Ci.xml2js)(e, { compact: !1 }));
  }
  /**
  * Creates an ImportedXmlComponent.
  *
  * @param rootKey - The XML element name
  * @param _attr - Optional attributes for the root element
  */
  constructor(e, r) {
    super(e), r && this.root.push(new Es(r));
  }
  /**
  * Adds a child component or text to this element.
  *
  * @param xmlComponent - The child component or text string to add
  */
  push(e) {
    this.root.push(e);
  }
}, Ss = class extends pe {
  /**
  * Creates an ImportedRootElementAttributes component.
  *
  * @param _attr - The attributes object to pass through
  */
  constructor(e) {
    super(""), oe(this, "_attr", void 0), this._attr = e;
  }
  /**
  * Prepares the attributes for XML serialization.
  *
  * @param _ - Context (unused)
  * @returns Object with _attr key containing the raw attributes
  */
  prepForXml(e) {
    return { _attr: this._attr };
  }
}, Ri = class extends pe {
  /**
  * Creates a new InitializableXmlComponent.
  *
  * @param rootKey - The XML element name
  * @param initComponent - Optional component to copy children from
  */
  constructor(e, r) {
    super(e), r && (this.root = r.root);
  }
}, Le = (e) => {
  if (isNaN(e)) throw new Error(`Invalid value '${e}' specified. Must be an integer.`);
  return Math.floor(e);
}, yr = (e) => {
  const r = Le(e);
  if (r < 0) throw new Error(`Invalid value '${e}' specified. Must be a positive integer.`);
  return r;
}, Ii = (e, r) => {
  const t = r * 2;
  if (e.length !== t || isNaN(+`0x${e}`)) throw new Error(`Invalid hex value '${e}'. Expected ${t} digit hex value`);
  return e;
}, Tn = (e) => Ii(e, 1), Oi = (e) => {
  const r = e.slice(-2), t = e.substring(0, e.length - 2);
  return `${Number(t)}${r}`;
}, Pi = (e) => {
  const r = Oi(e);
  if (parseFloat(r) < 0) throw new Error(`Invalid value '${r}' specified. Expected a positive number.`);
  return r;
}, Tt = (e) => e === "auto" ? e : Ii(e.charAt(0) === "#" ? e.substring(1) : e, 3), ht = (e) => typeof e == "string" ? Oi(e) : Le(e), Ts = (e) => typeof e == "string" ? Pi(e) : yr(e), $e = (e) => typeof e == "string" ? Pi(e) : yr(e), As = yr, Ns = yr, Cs = (e) => e.toISOString(), he = class extends pe {
  /**
  * Creates an OnOffElement.
  *
  * @param name - The XML element name (e.g., "w:b", "w:i")
  * @param val - The boolean value (defaults to true)
  */
  constructor(e, r = !0) {
    super(e), r !== !0 && this.root.push(new De({ val: r }));
  }
}, kr = class extends pe {
  /**
  * Creates an HpsMeasureElement.
  *
  * @param name - The XML element name
  * @param val - The measurement value (number in half-points or string with units)
  */
  constructor(e, r) {
    super(e), this.root.push(new De({ val: Ts(r) }));
  }
}, Rs = class extends pe {
}, _t = class extends pe {
  /**
  * Creates a StringValueElement.
  *
  * @param name - The XML element name
  * @param val - The string value
  */
  constructor(e, r) {
    super(e), this.root.push(new De({ val: r }));
  }
}, Dt = (e, r) => new xe({
  name: e,
  attributes: { value: {
    key: "w:val",
    value: r
  } }
}), zt = class extends pe {
  /**
  * Creates a NumberValueElement.
  *
  * @param name - The XML element name
  * @param val - The numeric value
  */
  constructor(e, r) {
    super(e), this.root.push(new De({ val: r }));
  }
}, lt = class extends pe {
  /**
  * Creates a StringContainer.
  *
  * @param name - The XML element name
  * @param val - The text content
  */
  constructor(e, r) {
    super(e), this.root.push(r);
  }
}, xe = class extends pe {
  /**
  * Creates a BuilderElement with the specified configuration.
  *
  * @param config - Element configuration
  * @param config.name - The XML element name
  * @param config.attributes - Optional attributes with explicit key-value pairs
  * @param config.children - Optional child elements
  */
  constructor({ name: e, attributes: r, children: t }) {
    super(e), r && this.root.push(new Na(r)), t && this.root.push(...t);
  }
}, He = {
  /** Align Start */
  START: "start",
  /** Align Center */
  CENTER: "center",
  /** Align Left */
  LEFT: "left"
}, Is = (e) => new xe({
  name: "w:jc",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Pe = (e, { color: r, size: t, space: o, style: c }) => new xe({
  name: e,
  attributes: {
    style: {
      key: "w:val",
      value: c
    },
    color: {
      key: "w:color",
      value: r === void 0 ? void 0 : Tt(r)
    },
    size: {
      key: "w:sz",
      value: t === void 0 ? void 0 : As(t)
    },
    space: {
      key: "w:space",
      value: o === void 0 ? void 0 : Ns(o)
    }
  }
}), pn = {
  /** a single line */
  SINGLE: "single",
  /** no border */
  NONE: "none"
}, Os = class extends mr {
  constructor(e) {
    super("w:pBdr"), e.top && this.root.push(Pe("w:top", e.top)), e.bottom && this.root.push(Pe("w:bottom", e.bottom)), e.left && this.root.push(Pe("w:left", e.left)), e.right && this.root.push(Pe("w:right", e.right)), e.between && this.root.push(Pe("w:between", e.between));
  }
}, Ps = class extends pe {
  constructor() {
    super("w:pBdr");
    const e = Pe("w:bottom", {
      color: "auto",
      space: 1,
      style: pn.SINGLE,
      size: 6
    });
    this.root.push(e);
  }
}, Fs = ({ start: e, end: r, left: t, right: o, hanging: c, firstLine: a, firstLineChars: l }) => new xe({
  name: "w:ind",
  attributes: {
    start: {
      key: "w:start",
      value: e === void 0 ? void 0 : ht(e)
    },
    end: {
      key: "w:end",
      value: r === void 0 ? void 0 : ht(r)
    },
    left: {
      key: "w:left",
      value: t === void 0 ? void 0 : ht(t)
    },
    right: {
      key: "w:right",
      value: o === void 0 ? void 0 : ht(o)
    },
    hanging: {
      key: "w:hanging",
      value: c === void 0 ? void 0 : $e(c)
    },
    firstLine: {
      key: "w:firstLine",
      value: a === void 0 ? void 0 : $e(a)
    },
    firstLineChars: {
      key: "w:firstLineChars",
      value: l === void 0 ? void 0 : Le(l)
    }
  }
}), Ds = () => new xe({ name: "w:br" }), mn = {
  BEGIN: "begin",
  END: "end",
  SEPARATE: "separate"
}, gn = (e, r) => new xe({
  name: "w:fldChar",
  attributes: {
    type: {
      key: "w:fldCharType",
      value: e
    },
    dirty: {
      key: "w:dirty",
      value: r
    }
  }
}), rr = (e) => gn(mn.BEGIN, e), nr = (e) => gn(mn.SEPARATE, e), ir = (e) => gn(mn.END, e), At = {
  DEFAULT: "default",
  PRESERVE: "preserve"
}, Nt = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { space: "xml:space" });
  }
}, Bs = class extends pe {
  constructor() {
    super("w:instrText"), this.root.push(new Nt({ space: At.PRESERVE })), this.root.push("PAGE");
  }
}, Ls = class extends pe {
  constructor() {
    super("w:instrText"), this.root.push(new Nt({ space: At.PRESERVE })), this.root.push("NUMPAGES");
  }
}, Ms = class extends pe {
  constructor() {
    super("w:instrText"), this.root.push(new Nt({ space: At.PRESERVE })), this.root.push("SECTIONPAGES");
  }
}, Us = class extends pe {
  constructor() {
    super("w:instrText"), this.root.push(new Nt({ space: At.PRESERVE })), this.root.push("SECTION");
  }
}, Fi = ({ fill: e, color: r, type: t }) => new xe({
  name: "w:shd",
  attributes: {
    fill: {
      key: "w:fill",
      value: e === void 0 ? void 0 : Tt(e)
    },
    color: {
      key: "w:color",
      value: r === void 0 ? void 0 : Tt(r)
    },
    type: {
      key: "w:val",
      value: t
    }
  }
}), Vt = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date"
    });
  }
}, js = class extends pe {
  constructor(e) {
    super("w:del"), this.root.push(new Vt({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, zs = class extends pe {
  constructor(e) {
    super("w:ins"), this.root.push(new Vt({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Ws = {
  /** Dot emphasis mark */
  DOT: "dot"
}, Hs = (e = Ws.DOT) => new xe({
  name: "w:em",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), $s = class extends pe {
  constructor(e) {
    super("w:spacing"), this.root.push(new De({ val: ht(e) }));
  }
}, qs = class extends pe {
  constructor(e) {
    super("w:color"), this.root.push(new De({ val: Tt(e) }));
  }
}, Ks = class extends pe {
  constructor(e) {
    super("w:highlight"), this.root.push(new De({ val: e }));
  }
}, Gs = class extends pe {
  constructor(e) {
    super("w:highlightCs"), this.root.push(new De({ val: e }));
  }
}, Vs = (e) => new xe({
  name: "w:lang",
  attributes: {
    value: {
      key: "w:val",
      value: e.value
    },
    eastAsia: {
      key: "w:eastAsia",
      value: e.eastAsia
    },
    bidirectional: {
      key: "w:bidi",
      value: e.bidirectional
    }
  }
}), Sr = (e, r) => {
  if (typeof e == "string") {
    const o = e;
    return new xe({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:ascii",
          value: o
        },
        cs: {
          key: "w:cs",
          value: o
        },
        eastAsia: {
          key: "w:eastAsia",
          value: o
        },
        hAnsi: {
          key: "w:hAnsi",
          value: o
        },
        hint: {
          key: "w:hint",
          value: r
        }
      }
    });
  }
  const t = e;
  return new xe({
    name: "w:rFonts",
    attributes: {
      ascii: {
        key: "w:ascii",
        value: t.ascii
      },
      cs: {
        key: "w:cs",
        value: t.cs
      },
      eastAsia: {
        key: "w:eastAsia",
        value: t.eastAsia
      },
      hAnsi: {
        key: "w:hAnsi",
        value: t.hAnsi
      },
      hint: {
        key: "w:hint",
        value: t.hint
      }
    }
  });
}, Di = (e) => new xe({
  name: "w:vertAlign",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Xs = () => Di("superscript"), Zs = () => Di("subscript"), Bi = {
  /** Single underline */
  SINGLE: "single"
}, Ys = (e = Bi.SINGLE, r) => new xe({
  name: "w:u",
  attributes: {
    val: {
      key: "w:val",
      value: e
    },
    color: {
      key: "w:color",
      value: r === void 0 ? void 0 : Tt(r)
    }
  }
}), pt = class extends mr {
  constructor(e) {
    if (super("w:rPr"), !e) return;
    if (e.style && this.push(new _t("w:rStyle", e.style)), e.font && (typeof e.font == "string" ? this.push(Sr(e.font)) : "name" in e.font ? this.push(Sr(e.font.name, e.font.hint)) : this.push(Sr(e.font))), e.bold !== void 0 && this.push(new he("w:b", e.bold)), e.boldComplexScript === void 0 && e.bold !== void 0 || e.boldComplexScript) {
      var r;
      this.push(new he("w:bCs", (r = e.boldComplexScript) !== null && r !== void 0 ? r : e.bold));
    }
    if (e.italics !== void 0 && this.push(new he("w:i", e.italics)), e.italicsComplexScript === void 0 && e.italics !== void 0 || e.italicsComplexScript) {
      var t;
      this.push(new he("w:iCs", (t = e.italicsComplexScript) !== null && t !== void 0 ? t : e.italics));
    }
    e.smallCaps !== void 0 ? this.push(new he("w:smallCaps", e.smallCaps)) : e.allCaps !== void 0 && this.push(new he("w:caps", e.allCaps)), e.strike !== void 0 && this.push(new he("w:strike", e.strike)), e.doubleStrike !== void 0 && this.push(new he("w:dstrike", e.doubleStrike)), e.emboss !== void 0 && this.push(new he("w:emboss", e.emboss)), e.imprint !== void 0 && this.push(new he("w:imprint", e.imprint)), e.noProof !== void 0 && this.push(new he("w:noProof", e.noProof)), e.snapToGrid !== void 0 && this.push(new he("w:snapToGrid", e.snapToGrid)), e.vanish && this.push(new he("w:vanish", e.vanish)), e.color && this.push(new qs(e.color)), e.characterSpacing && this.push(new $s(e.characterSpacing)), e.scale !== void 0 && this.push(new zt("w:w", e.scale)), e.kern && this.push(new kr("w:kern", e.kern)), e.position && this.push(new _t("w:position", e.position)), e.size !== void 0 && this.push(new kr("w:sz", e.size));
    const o = e.sizeComplexScript === void 0 || e.sizeComplexScript === !0 ? e.size : e.sizeComplexScript;
    o && this.push(new kr("w:szCs", o)), e.highlight && this.push(new Ks(e.highlight));
    const c = e.highlightComplexScript === void 0 || e.highlightComplexScript === !0 ? e.highlight : e.highlightComplexScript;
    c && this.push(new Gs(c)), e.underline && this.push(Ys(e.underline.type, e.underline.color)), e.effect && this.push(new _t("w:effect", e.effect)), e.border && this.push(Pe("w:bdr", e.border)), e.shading && this.push(Fi(e.shading)), e.subScript && this.push(Zs()), e.superScript && this.push(Xs()), e.rightToLeft !== void 0 && this.push(new he("w:rtl", e.rightToLeft)), e.emphasisMark && this.push(Hs(e.emphasisMark.type)), e.language && this.push(Vs(e.language)), e.specVanish && this.push(new he("w:specVanish", e.vanish)), e.math && this.push(new he("w:oMath", e.math)), e.revision && this.push(new Qs(e.revision));
  }
  push(e) {
    this.root.push(e);
  }
}, Js = class extends pt {
  constructor(e) {
    super(e), e != null && e.insertion && this.push(new zs(e.insertion)), e != null && e.deletion && this.push(new js(e.deletion));
  }
}, Qs = class extends pe {
  constructor(e) {
    super("w:rPrChange"), this.root.push(new Vt({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.addChildElement(new pt(e));
  }
}, An = class extends pe {
  constructor(e) {
    if (super("w:t"), typeof e == "string")
      this.root.push(new Nt({ space: At.PRESERVE })), this.root.push(e);
    else {
      var r;
      this.root.push(new Nt({ space: (r = e.space) !== null && r !== void 0 ? r : At.DEFAULT })), this.root.push(e.text);
    }
  }
}, ar = {
  /** Inserts the current page number */
  CURRENT: "CURRENT",
  /** Inserts the total number of pages in the document */
  TOTAL_PAGES: "TOTAL_PAGES",
  /** Inserts the total number of pages in the current section */
  TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
  /** Inserts the current section number */
  CURRENT_SECTION: "SECTION"
}, Xt = class extends pe {
  constructor(e) {
    if (super("w:r"), oe(this, "properties", void 0), this.properties = new pt(e), this.root.push(this.properties), e.break) for (let r = 0; r < e.break; r++) this.root.push(Ds());
    if (e.children) for (const r of e.children) {
      if (typeof r == "string") {
        switch (r) {
          case ar.CURRENT:
            this.root.push(rr()), this.root.push(new Bs()), this.root.push(nr()), this.root.push(ir());
            break;
          case ar.TOTAL_PAGES:
            this.root.push(rr()), this.root.push(new Ls()), this.root.push(nr()), this.root.push(ir());
            break;
          case ar.TOTAL_PAGES_IN_SECTION:
            this.root.push(rr()), this.root.push(new Ms()), this.root.push(nr()), this.root.push(ir());
            break;
          case ar.CURRENT_SECTION:
            this.root.push(rr()), this.root.push(new Us()), this.root.push(nr()), this.root.push(ir());
            break;
          default:
            this.root.push(new An(r));
            break;
        }
        continue;
      }
      this.root.push(r);
    }
    else e.text !== void 0 && this.root.push(new An(e.text));
  }
}, cr = class extends Xt {
  constructor(e) {
    super(typeof e == "string" ? { text: e } : e);
  }
}, Zt = /* @__PURE__ */ fe(((e, r) => {
  r.exports = t;
  function t(o, c) {
    if (!o) throw new Error(c || "Assertion failed");
  }
  t.equal = function(c, a, l) {
    if (c != a) throw new Error(l || "Assertion failed: " + c + " != " + a);
  };
})), Ze = /* @__PURE__ */ fe(((e) => {
  var r = Zt();
  e.inherits = nt();
  function t(O, H) {
    return (O.charCodeAt(H) & 64512) !== 55296 || H < 0 || H + 1 >= O.length ? !1 : (O.charCodeAt(H + 1) & 64512) === 56320;
  }
  function o(O, H) {
    if (Array.isArray(O)) return O.slice();
    if (!O) return [];
    var w = [];
    if (typeof O == "string")
      if (H) {
        if (H === "hex")
          for (O = O.replace(/[^a-z0-9]+/gi, ""), O.length % 2 !== 0 && (O = "0" + O), ee = 0; ee < O.length; ee += 2) w.push(parseInt(O[ee] + O[ee + 1], 16));
      } else for (var $ = 0, ee = 0; ee < O.length; ee++) {
        var X = O.charCodeAt(ee);
        X < 128 ? w[$++] = X : X < 2048 ? (w[$++] = X >> 6 | 192, w[$++] = X & 63 | 128) : t(O, ee) ? (X = 65536 + ((X & 1023) << 10) + (O.charCodeAt(++ee) & 1023), w[$++] = X >> 18 | 240, w[$++] = X >> 12 & 63 | 128, w[$++] = X >> 6 & 63 | 128, w[$++] = X & 63 | 128) : (w[$++] = X >> 12 | 224, w[$++] = X >> 6 & 63 | 128, w[$++] = X & 63 | 128);
      }
    else for (ee = 0; ee < O.length; ee++) w[ee] = O[ee] | 0;
    return w;
  }
  e.toArray = o;
  function c(O) {
    for (var H = "", w = 0; w < O.length; w++) H += n(O[w].toString(16));
    return H;
  }
  e.toHex = c;
  function a(O) {
    return (O >>> 24 | O >>> 8 & 65280 | O << 8 & 16711680 | (O & 255) << 24) >>> 0;
  }
  e.htonl = a;
  function l(O, H) {
    for (var w = "", $ = 0; $ < O.length; $++) {
      var ee = O[$];
      H === "little" && (ee = a(ee)), w += u(ee.toString(16));
    }
    return w;
  }
  e.toHex32 = l;
  function n(O) {
    return O.length === 1 ? "0" + O : O;
  }
  e.zero2 = n;
  function u(O) {
    return O.length === 7 ? "0" + O : O.length === 6 ? "00" + O : O.length === 5 ? "000" + O : O.length === 4 ? "0000" + O : O.length === 3 ? "00000" + O : O.length === 2 ? "000000" + O : O.length === 1 ? "0000000" + O : O;
  }
  e.zero8 = u;
  function g(O, H, w, $) {
    var ee = w - H;
    r(ee % 4 === 0);
    for (var X = new Array(ee / 4), le = 0, J = H; le < X.length; le++, J += 4) {
      var te;
      $ === "big" ? te = O[J] << 24 | O[J + 1] << 16 | O[J + 2] << 8 | O[J + 3] : te = O[J + 3] << 24 | O[J + 2] << 16 | O[J + 1] << 8 | O[J], X[le] = te >>> 0;
    }
    return X;
  }
  e.join32 = g;
  function E(O, H) {
    for (var w = new Array(O.length * 4), $ = 0, ee = 0; $ < O.length; $++, ee += 4) {
      var X = O[$];
      H === "big" ? (w[ee] = X >>> 24, w[ee + 1] = X >>> 16 & 255, w[ee + 2] = X >>> 8 & 255, w[ee + 3] = X & 255) : (w[ee + 3] = X >>> 24, w[ee + 2] = X >>> 16 & 255, w[ee + 1] = X >>> 8 & 255, w[ee] = X & 255);
    }
    return w;
  }
  e.split32 = E;
  function b(O, H) {
    return O >>> H | O << 32 - H;
  }
  e.rotr32 = b;
  function I(O, H) {
    return O << H | O >>> 32 - H;
  }
  e.rotl32 = I;
  function v(O, H) {
    return O + H >>> 0;
  }
  e.sum32 = v;
  function m(O, H, w) {
    return O + H + w >>> 0;
  }
  e.sum32_3 = m;
  function y(O, H, w, $) {
    return O + H + w + $ >>> 0;
  }
  e.sum32_4 = y;
  function T(O, H, w, $, ee) {
    return O + H + w + $ + ee >>> 0;
  }
  e.sum32_5 = T;
  function R(O, H, w, $) {
    var ee = O[H], X = $ + O[H + 1] >>> 0;
    O[H] = (X < $ ? 1 : 0) + w + ee >>> 0, O[H + 1] = X;
  }
  e.sum64 = R;
  function _(O, H, w, $) {
    return (H + $ >>> 0 < H ? 1 : 0) + O + w >>> 0;
  }
  e.sum64_hi = _;
  function k(O, H, w, $) {
    return H + $ >>> 0;
  }
  e.sum64_lo = k;
  function A(O, H, w, $, ee, X, le, J) {
    var te = 0, V = H;
    return V = V + $ >>> 0, te += V < H ? 1 : 0, V = V + X >>> 0, te += V < X ? 1 : 0, V = V + J >>> 0, te += V < J ? 1 : 0, O + w + ee + le + te >>> 0;
  }
  e.sum64_4_hi = A;
  function x(O, H, w, $, ee, X, le, J) {
    return H + $ + X + J >>> 0;
  }
  e.sum64_4_lo = x;
  function p(O, H, w, $, ee, X, le, J, te, V) {
    var F = 0, Y = H;
    return Y = Y + $ >>> 0, F += Y < H ? 1 : 0, Y = Y + X >>> 0, F += Y < X ? 1 : 0, Y = Y + J >>> 0, F += Y < J ? 1 : 0, Y = Y + V >>> 0, F += Y < V ? 1 : 0, O + w + ee + le + te + F >>> 0;
  }
  e.sum64_5_hi = p;
  function P(O, H, w, $, ee, X, le, J, te, V) {
    return H + $ + X + J + V >>> 0;
  }
  e.sum64_5_lo = P;
  function U(O, H, w) {
    return (H << 32 - w | O >>> w) >>> 0;
  }
  e.rotr64_hi = U;
  function N(O, H, w) {
    return (O << 32 - w | H >>> w) >>> 0;
  }
  e.rotr64_lo = N;
  function G(O, H, w) {
    return O >>> w;
  }
  e.shr64_hi = G;
  function Z(O, H, w) {
    return (O << 32 - w | H >>> w) >>> 0;
  }
  e.shr64_lo = Z;
})), Yt = /* @__PURE__ */ fe(((e) => {
  var r = Ze(), t = Zt();
  function o() {
    this.pending = null, this.pendingTotal = 0, this.blockSize = this.constructor.blockSize, this.outSize = this.constructor.outSize, this.hmacStrength = this.constructor.hmacStrength, this.padLength = this.constructor.padLength / 8, this.endian = "big", this._delta8 = this.blockSize / 8, this._delta32 = this.blockSize / 32;
  }
  e.BlockHash = o, o.prototype.update = function(a, l) {
    if (a = r.toArray(a, l), this.pending ? this.pending = this.pending.concat(a) : this.pending = a, this.pendingTotal += a.length, this.pending.length >= this._delta8) {
      a = this.pending;
      var n = a.length % this._delta8;
      this.pending = a.slice(a.length - n, a.length), this.pending.length === 0 && (this.pending = null), a = r.join32(a, 0, a.length - n, this.endian);
      for (var u = 0; u < a.length; u += this._delta32) this._update(a, u, u + this._delta32);
    }
    return this;
  }, o.prototype.digest = function(a) {
    return this.update(this._pad()), t(this.pending === null), this._digest(a);
  }, o.prototype._pad = function() {
    var a = this.pendingTotal, l = this._delta8, n = l - (a + this.padLength) % l, u = new Array(n + this.padLength);
    u[0] = 128;
    for (var g = 1; g < n; g++) u[g] = 0;
    if (a <<= 3, this.endian === "big") {
      for (var E = 8; E < this.padLength; E++) u[g++] = 0;
      u[g++] = 0, u[g++] = 0, u[g++] = 0, u[g++] = 0, u[g++] = a >>> 24 & 255, u[g++] = a >>> 16 & 255, u[g++] = a >>> 8 & 255, u[g++] = a & 255;
    } else
      for (u[g++] = a & 255, u[g++] = a >>> 8 & 255, u[g++] = a >>> 16 & 255, u[g++] = a >>> 24 & 255, u[g++] = 0, u[g++] = 0, u[g++] = 0, u[g++] = 0, E = 8; E < this.padLength; E++) u[g++] = 0;
    return u;
  };
})), Li = /* @__PURE__ */ fe(((e) => {
  var r = Ze().rotr32;
  function t(E, b, I, v) {
    if (E === 0) return o(b, I, v);
    if (E === 1 || E === 3) return a(b, I, v);
    if (E === 2) return c(b, I, v);
  }
  e.ft_1 = t;
  function o(E, b, I) {
    return E & b ^ ~E & I;
  }
  e.ch32 = o;
  function c(E, b, I) {
    return E & b ^ E & I ^ b & I;
  }
  e.maj32 = c;
  function a(E, b, I) {
    return E ^ b ^ I;
  }
  e.p32 = a;
  function l(E) {
    return r(E, 2) ^ r(E, 13) ^ r(E, 22);
  }
  e.s0_256 = l;
  function n(E) {
    return r(E, 6) ^ r(E, 11) ^ r(E, 25);
  }
  e.s1_256 = n;
  function u(E) {
    return r(E, 7) ^ r(E, 18) ^ E >>> 3;
  }
  e.g0_256 = u;
  function g(E) {
    return r(E, 17) ^ r(E, 19) ^ E >>> 10;
  }
  e.g1_256 = g;
})), eo = /* @__PURE__ */ fe(((e, r) => {
  var t = Ze(), o = Yt(), c = Li(), a = t.rotl32, l = t.sum32, n = t.sum32_5, u = c.ft_1, g = o.BlockHash, E = [
    1518500249,
    1859775393,
    2400959708,
    3395469782
  ];
  function b() {
    if (!(this instanceof b)) return new b();
    g.call(this), this.h = [
      1732584193,
      4023233417,
      2562383102,
      271733878,
      3285377520
    ], this.W = new Array(80);
  }
  t.inherits(b, g), r.exports = b, b.blockSize = 512, b.outSize = 160, b.hmacStrength = 80, b.padLength = 64, b.prototype._update = function(v, m) {
    for (var y = this.W, T = 0; T < 16; T++) y[T] = v[m + T];
    for (; T < y.length; T++) y[T] = a(y[T - 3] ^ y[T - 8] ^ y[T - 14] ^ y[T - 16], 1);
    var R = this.h[0], _ = this.h[1], k = this.h[2], A = this.h[3], x = this.h[4];
    for (T = 0; T < y.length; T++) {
      var p = ~~(T / 20), P = n(a(R, 5), u(p, _, k, A), x, y[T], E[p]);
      x = A, A = k, k = a(_, 30), _ = R, R = P;
    }
    this.h[0] = l(this.h[0], R), this.h[1] = l(this.h[1], _), this.h[2] = l(this.h[2], k), this.h[3] = l(this.h[3], A), this.h[4] = l(this.h[4], x);
  }, b.prototype._digest = function(v) {
    return v === "hex" ? t.toHex32(this.h, "big") : t.split32(this.h, "big");
  };
})), Mi = /* @__PURE__ */ fe(((e, r) => {
  var t = Ze(), o = Yt(), c = Li(), a = Zt(), l = t.sum32, n = t.sum32_4, u = t.sum32_5, g = c.ch32, E = c.maj32, b = c.s0_256, I = c.s1_256, v = c.g0_256, m = c.g1_256, y = o.BlockHash, T = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ];
  function R() {
    if (!(this instanceof R)) return new R();
    y.call(this), this.h = [
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ], this.k = T, this.W = new Array(64);
  }
  t.inherits(R, y), r.exports = R, R.blockSize = 512, R.outSize = 256, R.hmacStrength = 192, R.padLength = 64, R.prototype._update = function(k, A) {
    for (var x = this.W, p = 0; p < 16; p++) x[p] = k[A + p];
    for (; p < x.length; p++) x[p] = n(m(x[p - 2]), x[p - 7], v(x[p - 15]), x[p - 16]);
    var P = this.h[0], U = this.h[1], N = this.h[2], G = this.h[3], Z = this.h[4], O = this.h[5], H = this.h[6], w = this.h[7];
    for (a(this.k.length === x.length), p = 0; p < x.length; p++) {
      var $ = u(w, I(Z), g(Z, O, H), this.k[p], x[p]), ee = l(b(P), E(P, U, N));
      w = H, H = O, O = Z, Z = l(G, $), G = N, N = U, U = P, P = l($, ee);
    }
    this.h[0] = l(this.h[0], P), this.h[1] = l(this.h[1], U), this.h[2] = l(this.h[2], N), this.h[3] = l(this.h[3], G), this.h[4] = l(this.h[4], Z), this.h[5] = l(this.h[5], O), this.h[6] = l(this.h[6], H), this.h[7] = l(this.h[7], w);
  }, R.prototype._digest = function(k) {
    return k === "hex" ? t.toHex32(this.h, "big") : t.split32(this.h, "big");
  };
})), to = /* @__PURE__ */ fe(((e, r) => {
  var t = Ze(), o = Mi();
  function c() {
    if (!(this instanceof c)) return new c();
    o.call(this), this.h = [
      3238371032,
      914150663,
      812702999,
      4144912697,
      4290775857,
      1750603025,
      1694076839,
      3204075428
    ];
  }
  t.inherits(c, o), r.exports = c, c.blockSize = 512, c.outSize = 224, c.hmacStrength = 192, c.padLength = 64, c.prototype._digest = function(l) {
    return l === "hex" ? t.toHex32(this.h.slice(0, 7), "big") : t.split32(this.h.slice(0, 7), "big");
  };
})), Ui = /* @__PURE__ */ fe(((e, r) => {
  var t = Ze(), o = Yt(), c = Zt(), a = t.rotr64_hi, l = t.rotr64_lo, n = t.shr64_hi, u = t.shr64_lo, g = t.sum64, E = t.sum64_hi, b = t.sum64_lo, I = t.sum64_4_hi, v = t.sum64_4_lo, m = t.sum64_5_hi, y = t.sum64_5_lo, T = o.BlockHash, R = [
    1116352408,
    3609767458,
    1899447441,
    602891725,
    3049323471,
    3964484399,
    3921009573,
    2173295548,
    961987163,
    4081628472,
    1508970993,
    3053834265,
    2453635748,
    2937671579,
    2870763221,
    3664609560,
    3624381080,
    2734883394,
    310598401,
    1164996542,
    607225278,
    1323610764,
    1426881987,
    3590304994,
    1925078388,
    4068182383,
    2162078206,
    991336113,
    2614888103,
    633803317,
    3248222580,
    3479774868,
    3835390401,
    2666613458,
    4022224774,
    944711139,
    264347078,
    2341262773,
    604807628,
    2007800933,
    770255983,
    1495990901,
    1249150122,
    1856431235,
    1555081692,
    3175218132,
    1996064986,
    2198950837,
    2554220882,
    3999719339,
    2821834349,
    766784016,
    2952996808,
    2566594879,
    3210313671,
    3203337956,
    3336571891,
    1034457026,
    3584528711,
    2466948901,
    113926993,
    3758326383,
    338241895,
    168717936,
    666307205,
    1188179964,
    773529912,
    1546045734,
    1294757372,
    1522805485,
    1396182291,
    2643833823,
    1695183700,
    2343527390,
    1986661051,
    1014477480,
    2177026350,
    1206759142,
    2456956037,
    344077627,
    2730485921,
    1290863460,
    2820302411,
    3158454273,
    3259730800,
    3505952657,
    3345764771,
    106217008,
    3516065817,
    3606008344,
    3600352804,
    1432725776,
    4094571909,
    1467031594,
    275423344,
    851169720,
    430227734,
    3100823752,
    506948616,
    1363258195,
    659060556,
    3750685593,
    883997877,
    3785050280,
    958139571,
    3318307427,
    1322822218,
    3812723403,
    1537002063,
    2003034995,
    1747873779,
    3602036899,
    1955562222,
    1575990012,
    2024104815,
    1125592928,
    2227730452,
    2716904306,
    2361852424,
    442776044,
    2428436474,
    593698344,
    2756734187,
    3733110249,
    3204031479,
    2999351573,
    3329325298,
    3815920427,
    3391569614,
    3928383900,
    3515267271,
    566280711,
    3940187606,
    3454069534,
    4118630271,
    4000239992,
    116418474,
    1914138554,
    174292421,
    2731055270,
    289380356,
    3203993006,
    460393269,
    320620315,
    685471733,
    587496836,
    852142971,
    1086792851,
    1017036298,
    365543100,
    1126000580,
    2618297676,
    1288033470,
    3409855158,
    1501505948,
    4234509866,
    1607167915,
    987167468,
    1816402316,
    1246189591
  ];
  function _() {
    if (!(this instanceof _)) return new _();
    T.call(this), this.h = [
      1779033703,
      4089235720,
      3144134277,
      2227873595,
      1013904242,
      4271175723,
      2773480762,
      1595750129,
      1359893119,
      2917565137,
      2600822924,
      725511199,
      528734635,
      4215389547,
      1541459225,
      327033209
    ], this.k = R, this.W = new Array(160);
  }
  t.inherits(_, T), r.exports = _, _.blockSize = 1024, _.outSize = 512, _.hmacStrength = 192, _.padLength = 128, _.prototype._prepareBlock = function(ee, X) {
    for (var le = this.W, J = 0; J < 32; J++) le[J] = ee[X + J];
    for (; J < le.length; J += 2) {
      var te = H(le[J - 4], le[J - 3]), V = w(le[J - 4], le[J - 3]), F = le[J - 14], Y = le[J - 13], Q = Z(le[J - 30], le[J - 29]), ne = O(le[J - 30], le[J - 29]), me = le[J - 32], S = le[J - 31];
      le[J] = I(te, V, F, Y, Q, ne, me, S), le[J + 1] = v(te, V, F, Y, Q, ne, me, S);
    }
  }, _.prototype._update = function(ee, X) {
    this._prepareBlock(ee, X);
    var le = this.W, J = this.h[0], te = this.h[1], V = this.h[2], F = this.h[3], Y = this.h[4], Q = this.h[5], ne = this.h[6], me = this.h[7], S = this.h[8], f = this.h[9], j = this.h[10], M = this.h[11], re = this.h[12], D = this.h[13], B = this.h[14], h = this.h[15];
    c(this.k.length === le.length);
    for (var q = 0; q < le.length; q += 2) {
      var C = B, i = h, s = N(S, f), d = G(S, f), L = k(S, f, j, M, re), K = A(S, f, j, M, re, D), z = this.k[q], ae = this.k[q + 1], ce = le[q], se = le[q + 1], de = m(C, i, s, d, L, K, z, ae, ce, se), ge = y(C, i, s, d, L, K, z, ae, ce, se);
      C = P(J, te), i = U(J, te), s = x(J, te, V, F, Y), d = p(J, te, V, F, Y, Q);
      var ve = E(C, i, s, d), Re = b(C, i, s, d);
      B = re, h = D, re = j, D = M, j = S, M = f, S = E(ne, me, de, ge), f = b(me, me, de, ge), ne = Y, me = Q, Y = V, Q = F, V = J, F = te, J = E(de, ge, ve, Re), te = b(de, ge, ve, Re);
    }
    g(this.h, 0, J, te), g(this.h, 2, V, F), g(this.h, 4, Y, Q), g(this.h, 6, ne, me), g(this.h, 8, S, f), g(this.h, 10, j, M), g(this.h, 12, re, D), g(this.h, 14, B, h);
  }, _.prototype._digest = function(ee) {
    return ee === "hex" ? t.toHex32(this.h, "big") : t.split32(this.h, "big");
  };
  function k($, ee, X, le, J) {
    var te = $ & X ^ ~$ & J;
    return te < 0 && (te += 4294967296), te;
  }
  function A($, ee, X, le, J, te) {
    var V = ee & le ^ ~ee & te;
    return V < 0 && (V += 4294967296), V;
  }
  function x($, ee, X, le, J) {
    var te = $ & X ^ $ & J ^ X & J;
    return te < 0 && (te += 4294967296), te;
  }
  function p($, ee, X, le, J, te) {
    var V = ee & le ^ ee & te ^ le & te;
    return V < 0 && (V += 4294967296), V;
  }
  function P($, ee) {
    var X = a($, ee, 28), le = a(ee, $, 2), J = a(ee, $, 7), te = X ^ le ^ J;
    return te < 0 && (te += 4294967296), te;
  }
  function U($, ee) {
    var X = l($, ee, 28), le = l(ee, $, 2), J = l(ee, $, 7), te = X ^ le ^ J;
    return te < 0 && (te += 4294967296), te;
  }
  function N($, ee) {
    var X = a($, ee, 14), le = a($, ee, 18), J = a(ee, $, 9), te = X ^ le ^ J;
    return te < 0 && (te += 4294967296), te;
  }
  function G($, ee) {
    var X = l($, ee, 14), le = l($, ee, 18), J = l(ee, $, 9), te = X ^ le ^ J;
    return te < 0 && (te += 4294967296), te;
  }
  function Z($, ee) {
    var X = a($, ee, 1), le = a($, ee, 8), J = n($, ee, 7), te = X ^ le ^ J;
    return te < 0 && (te += 4294967296), te;
  }
  function O($, ee) {
    var X = l($, ee, 1), le = l($, ee, 8), J = u($, ee, 7), te = X ^ le ^ J;
    return te < 0 && (te += 4294967296), te;
  }
  function H($, ee) {
    var X = a($, ee, 19), le = a(ee, $, 29), J = n($, ee, 6), te = X ^ le ^ J;
    return te < 0 && (te += 4294967296), te;
  }
  function w($, ee) {
    var X = l($, ee, 19), le = l(ee, $, 29), J = u($, ee, 6), te = X ^ le ^ J;
    return te < 0 && (te += 4294967296), te;
  }
})), ro = /* @__PURE__ */ fe(((e, r) => {
  var t = Ze(), o = Ui();
  function c() {
    if (!(this instanceof c)) return new c();
    o.call(this), this.h = [
      3418070365,
      3238371032,
      1654270250,
      914150663,
      2438529370,
      812702999,
      355462360,
      4144912697,
      1731405415,
      4290775857,
      2394180231,
      1750603025,
      3675008525,
      1694076839,
      1203062813,
      3204075428
    ];
  }
  t.inherits(c, o), r.exports = c, c.blockSize = 1024, c.outSize = 384, c.hmacStrength = 192, c.padLength = 128, c.prototype._digest = function(l) {
    return l === "hex" ? t.toHex32(this.h.slice(0, 12), "big") : t.split32(this.h.slice(0, 12), "big");
  };
})), no = /* @__PURE__ */ fe(((e) => {
  e.sha1 = eo(), e.sha224 = to(), e.sha256 = Mi(), e.sha384 = ro(), e.sha512 = Ui();
})), io = /* @__PURE__ */ fe(((e) => {
  var r = Ze(), t = Yt(), o = r.rotl32, c = r.sum32, a = r.sum32_3, l = r.sum32_4, n = t.BlockHash;
  function u() {
    if (!(this instanceof u)) return new u();
    n.call(this), this.h = [
      1732584193,
      4023233417,
      2562383102,
      271733878,
      3285377520
    ], this.endian = "little";
  }
  r.inherits(u, n), e.ripemd160 = u, u.blockSize = 512, u.outSize = 160, u.hmacStrength = 192, u.padLength = 64, u.prototype._update = function(R, _) {
    for (var k = this.h[0], A = this.h[1], x = this.h[2], p = this.h[3], P = this.h[4], U = k, N = A, G = x, Z = p, O = P, H = 0; H < 80; H++) {
      var w = c(o(l(k, g(H, A, x, p), R[I[H] + _], E(H)), m[H]), P);
      k = P, P = p, p = o(x, 10), x = A, A = w, w = c(o(l(U, g(79 - H, N, G, Z), R[v[H] + _], b(H)), y[H]), O), U = O, O = Z, Z = o(G, 10), G = N, N = w;
    }
    w = a(this.h[1], x, Z), this.h[1] = a(this.h[2], p, O), this.h[2] = a(this.h[3], P, U), this.h[3] = a(this.h[4], k, N), this.h[4] = a(this.h[0], A, G), this.h[0] = w;
  }, u.prototype._digest = function(R) {
    return R === "hex" ? r.toHex32(this.h, "little") : r.split32(this.h, "little");
  };
  function g(T, R, _, k) {
    return T <= 15 ? R ^ _ ^ k : T <= 31 ? R & _ | ~R & k : T <= 47 ? (R | ~_) ^ k : T <= 63 ? R & k | _ & ~k : R ^ (_ | ~k);
  }
  function E(T) {
    return T <= 15 ? 0 : T <= 31 ? 1518500249 : T <= 47 ? 1859775393 : T <= 63 ? 2400959708 : 2840853838;
  }
  function b(T) {
    return T <= 15 ? 1352829926 : T <= 31 ? 1548603684 : T <= 47 ? 1836072691 : T <= 63 ? 2053994217 : 0;
  }
  var I = [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    7,
    4,
    13,
    1,
    10,
    6,
    15,
    3,
    12,
    0,
    9,
    5,
    2,
    14,
    11,
    8,
    3,
    10,
    14,
    4,
    9,
    15,
    8,
    1,
    2,
    7,
    0,
    6,
    13,
    11,
    5,
    12,
    1,
    9,
    11,
    10,
    0,
    8,
    12,
    4,
    13,
    3,
    7,
    15,
    14,
    5,
    6,
    2,
    4,
    0,
    5,
    9,
    7,
    12,
    2,
    10,
    14,
    1,
    3,
    8,
    11,
    6,
    15,
    13
  ], v = [
    5,
    14,
    7,
    0,
    9,
    2,
    11,
    4,
    13,
    6,
    15,
    8,
    1,
    10,
    3,
    12,
    6,
    11,
    3,
    7,
    0,
    13,
    5,
    10,
    14,
    15,
    8,
    12,
    4,
    9,
    1,
    2,
    15,
    5,
    1,
    3,
    7,
    14,
    6,
    9,
    11,
    8,
    12,
    2,
    10,
    0,
    4,
    13,
    8,
    6,
    4,
    1,
    3,
    11,
    15,
    0,
    5,
    12,
    2,
    13,
    9,
    7,
    10,
    14,
    12,
    15,
    10,
    4,
    1,
    5,
    8,
    7,
    6,
    2,
    13,
    14,
    0,
    3,
    9,
    11
  ], m = [
    11,
    14,
    15,
    12,
    5,
    8,
    7,
    9,
    11,
    13,
    14,
    15,
    6,
    7,
    9,
    8,
    7,
    6,
    8,
    13,
    11,
    9,
    7,
    15,
    7,
    12,
    15,
    9,
    11,
    7,
    13,
    12,
    11,
    13,
    6,
    7,
    14,
    9,
    13,
    15,
    14,
    8,
    13,
    6,
    5,
    12,
    7,
    5,
    11,
    12,
    14,
    15,
    14,
    15,
    9,
    8,
    9,
    14,
    5,
    6,
    8,
    6,
    5,
    12,
    9,
    15,
    5,
    11,
    6,
    8,
    13,
    12,
    5,
    12,
    13,
    14,
    11,
    8,
    5,
    6
  ], y = [
    8,
    9,
    9,
    11,
    13,
    15,
    15,
    5,
    7,
    7,
    8,
    11,
    14,
    14,
    12,
    6,
    9,
    13,
    15,
    7,
    12,
    8,
    9,
    11,
    7,
    7,
    12,
    7,
    6,
    15,
    13,
    11,
    9,
    7,
    15,
    11,
    8,
    6,
    6,
    14,
    12,
    13,
    5,
    14,
    13,
    13,
    7,
    5,
    15,
    5,
    8,
    11,
    14,
    14,
    6,
    14,
    6,
    9,
    12,
    9,
    12,
    5,
    15,
    8,
    8,
    5,
    12,
    9,
    12,
    5,
    14,
    6,
    8,
    13,
    6,
    5,
    15,
    13,
    11,
    11
  ];
})), ao = /* @__PURE__ */ fe(((e, r) => {
  var t = Ze(), o = Zt();
  function c(a, l, n) {
    if (!(this instanceof c)) return new c(a, l, n);
    this.Hash = a, this.blockSize = a.blockSize / 8, this.outSize = a.outSize / 8, this.inner = null, this.outer = null, this._init(t.toArray(l, n));
  }
  r.exports = c, c.prototype._init = function(l) {
    l.length > this.blockSize && (l = new this.Hash().update(l).digest()), o(l.length <= this.blockSize);
    for (var n = l.length; n < this.blockSize; n++) l.push(0);
    for (n = 0; n < l.length; n++) l[n] ^= 54;
    for (this.inner = new this.Hash().update(l), n = 0; n < l.length; n++) l[n] ^= 106;
    this.outer = new this.Hash().update(l);
  }, c.prototype.update = function(l, n) {
    return this.inner.update(l, n), this;
  }, c.prototype.digest = function(l) {
    return this.outer.update(this.inner.digest()), this.outer.digest(l);
  };
}));
(/* @__PURE__ */ fe(((e) => {
  var r = e;
  r.utils = Ze(), r.common = Yt(), r.sha = no(), r.ripemd = io(), r.hmac = ao(), r.sha1 = r.sha.sha1, r.sha256 = r.sha.sha256, r.sha224 = r.sha.sha224, r.sha384 = r.sha.sha384, r.sha512 = r.sha.sha512, r.ripemd160 = r.ripemd.ripemd160;
})))();
var so = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict", oo = (e, r = 21) => (t = r) => {
  let o = "", c = t | 0;
  for (; c--; ) o += e[Math.random() * e.length | 0];
  return o;
}, lo = (e = 21) => {
  let r = "", t = e | 0;
  for (; t--; ) r += so[Math.random() * 64 | 0];
  return r;
}, We = (e) => Math.floor(e * 72 * 20), vn = (e = 0) => {
  let r = e;
  return () => ++r;
}, co = () => vn(), uo = () => vn(1), ho = () => vn(), fo = () => lo().toLowerCase(), Bt = (e) => oo("1234567890abcdef", e)(), po = () => `${Bt(8)}-${Bt(4)}-${Bt(4)}-${Bt(4)}-${Bt(12)}`, Tr = (e) => new Uint8Array(new TextEncoder().encode(e)), mo = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, go = {
  /** Target is external to the package (e.g., hyperlink to a URL) */
  EXTERNAL: "External"
}, vo = (e, r, t, o) => new xe({
  name: "Relationship",
  attributes: {
    id: {
      key: "Id",
      value: e
    },
    type: {
      key: "Type",
      value: r
    },
    target: {
      key: "Target",
      value: t
    },
    targetMode: {
      key: "TargetMode",
      value: o
    }
  }
}), at = class extends pe {
  constructor() {
    super("Relationships"), this.root.push(new mo({ xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }));
  }
  /**
  * Creates a new relationship to another part in the package.
  *
  * @param id - Unique identifier for this relationship (will be prefixed with "rId")
  * @param type - Relationship type URI (e.g., image, header, hyperlink)
  * @param target - Path to the target part
  * @param targetMode - Optional mode indicating if target is external
  */
  addRelationship(e, r, t, o) {
    this.root.push(vo(`rId${e}`, r, t, o));
  }
  /**
  * Gets the count of relationships in this collection.
  * Excludes the attributes element from the count.
  */
  get RelationshipCount() {
    return this.root.length - 1;
  }
}, wo = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      id: "w:id",
      initials: "w:initials",
      author: "w:author",
      date: "w:date"
    });
  }
}, yo = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      "xmlns:cx": "xmlns:cx",
      "xmlns:cx1": "xmlns:cx1",
      "xmlns:cx2": "xmlns:cx2",
      "xmlns:cx3": "xmlns:cx3",
      "xmlns:cx4": "xmlns:cx4",
      "xmlns:cx5": "xmlns:cx5",
      "xmlns:cx6": "xmlns:cx6",
      "xmlns:cx7": "xmlns:cx7",
      "xmlns:cx8": "xmlns:cx8",
      "xmlns:mc": "xmlns:mc",
      "xmlns:aink": "xmlns:aink",
      "xmlns:am3d": "xmlns:am3d",
      "xmlns:o": "xmlns:o",
      "xmlns:r": "xmlns:r",
      "xmlns:m": "xmlns:m",
      "xmlns:v": "xmlns:v",
      "xmlns:wp14": "xmlns:wp14",
      "xmlns:wp": "xmlns:wp",
      "xmlns:w10": "xmlns:w10",
      "xmlns:w": "xmlns:w",
      "xmlns:w14": "xmlns:w14",
      "xmlns:w15": "xmlns:w15",
      "xmlns:w16cex": "xmlns:w16cex",
      "xmlns:w16cid": "xmlns:w16cid",
      "xmlns:w16": "xmlns:w16",
      "xmlns:w16sdtdh": "xmlns:w16sdtdh",
      "xmlns:w16se": "xmlns:w16se",
      "xmlns:wpg": "xmlns:wpg",
      "xmlns:wpi": "xmlns:wpi",
      "xmlns:wne": "xmlns:wne",
      "xmlns:wps": "xmlns:wps"
    });
  }
}, Nn = class extends pe {
  constructor({ id: e, initials: r, author: t, date: o = /* @__PURE__ */ new Date(), children: c }, a) {
    super("w:comment"), oe(this, "paraId", void 0), this.paraId = a, this.root.push(new wo({
      id: e,
      initials: r,
      author: t,
      date: o.toISOString()
    }));
    for (const l of c) this.root.push(l);
  }
  /**
  * Serializes this comment to XML, injecting w14:paraId and w14:textId into the last
  * paragraph when threading is active. These attributes link the comment to its
  * corresponding w15:commentEx entry in commentsExtended.xml.
  */
  prepForXml(e) {
    const r = super.prepForXml(e);
    if (!r || !this.paraId) return r;
    const t = r["w:comment"];
    if (!Array.isArray(t)) return r;
    for (let o = t.length - 1; o >= 0; o--) {
      const c = t[o];
      if (c && typeof c == "object" && "w:p" in c) {
        const a = c["w:p"];
        Array.isArray(a) && a.unshift({ _attr: {
          "w14:paraId": this.paraId,
          "w14:textId": this.paraId
        } });
        break;
      }
    }
    return r;
  }
}, bo = (e) => (e + 1).toString(16).toUpperCase().padStart(8, "0"), xo = class extends pe {
  constructor({ children: e }) {
    if (super("w:comments"), oe(this, "relationships", void 0), oe(this, "threadData", void 0), this.root.push(new yo({
      "xmlns:cx": "http://schemas.microsoft.com/office/drawing/2014/chartex",
      "xmlns:cx1": "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
      "xmlns:cx2": "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
      "xmlns:cx3": "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
      "xmlns:cx4": "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
      "xmlns:cx5": "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
      "xmlns:cx6": "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
      "xmlns:cx7": "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
      "xmlns:cx8": "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:aink": "http://schemas.microsoft.com/office/drawing/2016/ink",
      "xmlns:am3d": "http://schemas.microsoft.com/office/drawing/2017/model3d",
      "xmlns:o": "urn:schemas-microsoft-com:office:office",
      "xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      "xmlns:m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
      "xmlns:v": "urn:schemas-microsoft-com:vml",
      "xmlns:wp14": "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      "xmlns:wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      "xmlns:w10": "urn:schemas-microsoft-com:office:word",
      "xmlns:w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      "xmlns:w14": "http://schemas.microsoft.com/office/word/2010/wordml",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "xmlns:w16cex": "http://schemas.microsoft.com/office/word/2018/wordml/cex",
      "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      "xmlns:w16": "http://schemas.microsoft.com/office/word/2018/wordml",
      "xmlns:w16sdtdh": "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
      "xmlns:w16se": "http://schemas.microsoft.com/office/word/2015/wordml/symex",
      "xmlns:wpg": "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      "xmlns:wpi": "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      "xmlns:wne": "http://schemas.microsoft.com/office/word/2006/wordml",
      "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
    })), e.some((r) => r.parentId !== void 0)) {
      const r = new Map(e.map((t) => [t.id, bo(t.id)]));
      for (const t of e) this.root.push(new Nn(t, r.get(t.id)));
      this.threadData = e.map((t) => ({
        paraId: r.get(t.id),
        parentParaId: t.parentId !== void 0 ? r.get(t.parentId) : void 0,
        done: t.resolved
      }));
    } else for (const r of e) this.root.push(new Nn(r));
    this.relationships = new at();
  }
  get Relationships() {
    return this.relationships;
  }
  /** Thread data for commentsExtended.xml, or undefined when no comments use parentId. */
  get ThreadData() {
    return this.threadData;
  }
}, _o = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      "xmlns:wpc": "xmlns:wpc",
      "xmlns:mc": "xmlns:mc",
      "xmlns:w15": "xmlns:w15",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
}, Eo = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      paraId: "w15:paraId",
      paraIdParent: "w15:paraIdParent",
      done: "w15:done"
    });
  }
}, ko = class extends pe {
  constructor(e) {
    super("w15:commentEx"), this.root.push(new Eo({
      paraId: e.paraId,
      paraIdParent: e.parentParaId,
      done: e.done !== void 0 ? e.done ? "1" : "0" : void 0
    }));
  }
}, So = class extends pe {
  constructor(e) {
    super("w15:commentsEx"), this.root.push(new _o({
      "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "mc:Ignorable": "w15"
    }));
    for (const r of e) this.root.push(new ko(r));
  }
}, To = class extends Rs {
  constructor() {
    super("w:endnoteRef");
  }
}, Ao = class extends pe {
  constructor() {
    super("w:pageBreakBefore");
  }
}, Ct = {
  /** Line spacing is automatically determined based on content */
  AUTO: "auto"
}, No = ({ after: e, before: r, line: t, lineRule: o, beforeAutoSpacing: c, afterAutoSpacing: a }) => new xe({
  name: "w:spacing",
  attributes: {
    after: {
      key: "w:after",
      value: e
    },
    before: {
      key: "w:before",
      value: r
    },
    line: {
      key: "w:line",
      value: t
    },
    lineRule: {
      key: "w:lineRule",
      value: o
    },
    beforeAutoSpacing: {
      key: "w:beforeAutospacing",
      value: c
    },
    afterAutoSpacing: {
      key: "w:afterAutospacing",
      value: a
    }
  }
}), et = {
  /** Heading 1 style */
  HEADING_1: "Heading1",
  /** Title style */
  TITLE: "Title"
}, Ut = (e) => new xe({
  name: "w:pStyle",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Cn = {
  /** Left-aligned tab stop */
  LEFT: "left",
  /** Right-aligned tab stop */
  RIGHT: "right"
}, Co = ({ type: e, position: r, leader: t }) => new xe({
  name: "w:tab",
  attributes: {
    val: {
      key: "w:val",
      value: e
    },
    pos: {
      key: "w:pos",
      value: r
    },
    leader: {
      key: "w:leader",
      value: t
    }
  }
}), Ro = (e) => new xe({
  name: "w:tabs",
  children: e.map((r) => Co(r))
}), Ar = class extends pe {
  constructor(e, r) {
    super("w:numPr"), this.root.push(new Io(r)), this.root.push(new Oo(e));
  }
}, Io = class extends pe {
  constructor(e) {
    if (super("w:ilvl"), e > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new De({ val: e }));
  }
}, Oo = class extends pe {
  constructor(e) {
    super("w:numId"), this.root.push(new De({ val: typeof e == "string" ? `{${e}}` : e }));
  }
}, Po = class extends pe {
  constructor(...e) {
    super(...e), oe(
      this,
      /** Marker property identifying this as a FileChild */
      "fileChild",
      Symbol()
    );
  }
}, Fo = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      id: "r:id",
      history: "w:history",
      anchor: "w:anchor"
    });
  }
}, Do = class extends pe {
  constructor(e, r, t) {
    super("w:hyperlink"), oe(this, "linkId", void 0), this.linkId = r;
    const o = new Fo({
      history: 1,
      anchor: t || void 0,
      id: t ? void 0 : `rId${this.linkId}`
    });
    this.root.push(o), e.forEach((c) => {
      this.root.push(c);
    });
  }
}, Bo = class extends pe {
  constructor(e) {
    super("w:externalHyperlink"), oe(this, "options", void 0), this.options = e;
  }
}, Lo = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      id: "w:id",
      name: "w:name"
    });
  }
}, Mo = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { id: "w:id" });
  }
}, Uo = class {
  constructor(e) {
    oe(this, "bookmarkUniqueNumericId", ho()), oe(this, "start", void 0), oe(this, "children", void 0), oe(this, "end", void 0);
    const r = this.bookmarkUniqueNumericId();
    this.start = new jo(e.id, r), this.children = e.children, this.end = new zo(r);
  }
}, jo = class extends pe {
  constructor(e, r) {
    super("w:bookmarkStart");
    const t = new Lo({
      name: e,
      id: r
    });
    this.root.push(t);
  }
}, zo = class extends pe {
  constructor(e) {
    super("w:bookmarkEnd");
    const r = new Mo({ id: e });
    this.root.push(r);
  }
}, Wo = (e) => new xe({
  name: "w:outlineLvl",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), sr = ({ id: e, fontKey: r, subsetted: t }, o) => new xe({
  name: o,
  attributes: ye({ id: {
    key: "r:id",
    value: e
  } }, r ? { fontKey: {
    key: "w:fontKey",
    value: `{${r}}`
  } } : {}),
  children: [...t ? [new he("w:subsetted", t)] : []]
}), Ho = ({ name: e, altName: r, panose1: t, charset: o, family: c, notTrueType: a, pitch: l, sig: n, embedRegular: u, embedBold: g, embedItalic: E, embedBoldItalic: b }) => new xe({
  name: "w:font",
  attributes: { name: {
    key: "w:name",
    value: e
  } },
  children: [
    ...r ? [Dt("w:altName", r)] : [],
    ...t ? [Dt("w:panose1", t)] : [],
    ...o ? [Dt("w:charset", o)] : [],
    Dt("w:family", c),
    ...a ? [new he("w:notTrueType", a)] : [],
    Dt("w:pitch", l),
    ...n ? [new xe({
      name: "w:sig",
      attributes: {
        usb0: {
          key: "w:usb0",
          value: n.usb0
        },
        usb1: {
          key: "w:usb1",
          value: n.usb1
        },
        usb2: {
          key: "w:usb2",
          value: n.usb2
        },
        usb3: {
          key: "w:usb3",
          value: n.usb3
        },
        csb0: {
          key: "w:csb0",
          value: n.csb0
        },
        csb1: {
          key: "w:csb1",
          value: n.csb1
        }
      }
    })] : [],
    ...u ? [sr(u, "w:embedRegular")] : [],
    ...g ? [sr(g, "w:embedBold")] : [],
    ...E ? [sr(E, "w:embedItalic")] : [],
    ...b ? [sr(b, "w:embedBoldItalic")] : []
  ]
}), $o = ({ name: e, index: r, fontKey: t, characterSet: o }) => Ho({
  name: e,
  sig: {
    usb0: "E0002AFF",
    usb1: "C000247B",
    usb2: "00000009",
    usb3: "00000000",
    csb0: "000001FF",
    csb1: "00000000"
  },
  charset: o,
  family: "auto",
  pitch: "variable",
  embedRegular: {
    fontKey: t,
    id: `rId${r}`
  }
}), qo = (e) => new xe({
  name: "w:fonts",
  attributes: {
    mc: {
      key: "xmlns:mc",
      value: "http://schemas.openxmlformats.org/markup-compatibility/2006"
    },
    r: {
      key: "xmlns:r",
      value: "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    },
    w: {
      key: "xmlns:w",
      value: "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
    },
    w14: {
      key: "xmlns:w14",
      value: "http://schemas.microsoft.com/office/word/2010/wordml"
    },
    w15: {
      key: "xmlns:w15",
      value: "http://schemas.microsoft.com/office/word/2012/wordml"
    },
    w16cex: {
      key: "xmlns:w16cex",
      value: "http://schemas.microsoft.com/office/word/2018/wordml/cex"
    },
    w16cid: {
      key: "xmlns:w16cid",
      value: "http://schemas.microsoft.com/office/word/2016/wordml/cid"
    },
    w16: {
      key: "xmlns:w16",
      value: "http://schemas.microsoft.com/office/word/2018/wordml"
    },
    w16sdtdh: {
      key: "xmlns:w16sdtdh",
      value: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash"
    },
    w16se: {
      key: "xmlns:w16se",
      value: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
    },
    Ignorable: {
      key: "mc:Ignorable",
      value: "w14 w15 w16se w16cid w16 w16cex w16sdtdh"
    }
  },
  children: e.map((r, t) => $o({
    name: r.name,
    index: t + 1,
    fontKey: r.fontKey,
    characterSet: r.characterSet
  }))
}), ji = class {
  constructor(e) {
    oe(this, "options", void 0), oe(this, "fontTable", void 0), oe(this, "relationships", void 0), oe(this, "fontOptionsWithKey", []), this.options = e, this.fontOptionsWithKey = e.map((r) => ye(ye({}, r), {}, { fontKey: po() })), this.fontTable = qo(this.fontOptionsWithKey), this.relationships = new at();
    for (let r = 0; r < e.length; r++) this.relationships.addRelationship(r + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/font${r + 1}.odttf`);
  }
  get View() {
    return this.fontTable;
  }
  get Relationships() {
    return this.relationships;
  }
}, Ko = () => new xe({
  name: "w:wordWrap",
  attributes: { val: {
    key: "w:val",
    value: 0
  } }
}), Go = (e) => {
  var r, t;
  return new xe({
    name: "w:framePr",
    attributes: {
      anchorLock: {
        key: "w:anchorLock",
        value: e.anchorLock
      },
      dropCap: {
        key: "w:dropCap",
        value: e.dropCap
      },
      width: {
        key: "w:w",
        value: e.width
      },
      height: {
        key: "w:h",
        value: e.height
      },
      x: {
        key: "w:x",
        value: e.position ? e.position.x : void 0
      },
      y: {
        key: "w:y",
        value: e.position ? e.position.y : void 0
      },
      anchorHorizontal: {
        key: "w:hAnchor",
        value: e.anchor.horizontal
      },
      anchorVertical: {
        key: "w:vAnchor",
        value: e.anchor.vertical
      },
      spaceHorizontal: {
        key: "w:hSpace",
        value: (r = e.space) === null || r === void 0 ? void 0 : r.horizontal
      },
      spaceVertical: {
        key: "w:vSpace",
        value: (t = e.space) === null || t === void 0 ? void 0 : t.vertical
      },
      rule: {
        key: "w:hRule",
        value: e.rule
      },
      alignmentX: {
        key: "w:xAlign",
        value: e.alignment ? e.alignment.x : void 0
      },
      alignmentY: {
        key: "w:yAlign",
        value: e.alignment ? e.alignment.y : void 0
      },
      lines: {
        key: "w:lines",
        value: e.lines
      },
      wrap: {
        key: "w:wrap",
        value: e.wrap
      }
    }
  });
}, dt = class extends mr {
  constructor(e) {
    if (super("w:pPr", e == null ? void 0 : e.includeIfEmpty), oe(this, "numberingReferences", []), !e) return this;
    if (e.heading && this.push(Ut(e.heading)), e.bullet && this.push(Ut("ListParagraph")), e.numbering && !e.style && !e.heading && (e.numbering.custom || this.push(Ut("ListParagraph"))), e.style && this.push(Ut(e.style)), e.keepNext !== void 0 && this.push(new he("w:keepNext", e.keepNext)), e.keepLines !== void 0 && this.push(new he("w:keepLines", e.keepLines)), e.pageBreakBefore && this.push(new Ao()), e.frame && this.push(Go(e.frame)), e.widowControl !== void 0 && this.push(new he("w:widowControl", e.widowControl)), e.bullet && this.push(new Ar(1, e.bullet.level)), e.numbering) {
      var r, t;
      this.numberingReferences.push({
        reference: e.numbering.reference,
        instance: (r = e.numbering.instance) !== null && r !== void 0 ? r : 0
      }), this.push(new Ar(`${e.numbering.reference}-${(t = e.numbering.instance) !== null && t !== void 0 ? t : 0}`, e.numbering.level));
    } else e.numbering === !1 && this.push(new Ar(0, 0));
    e.border && this.push(new Os(e.border)), e.thematicBreak && this.push(new Ps()), e.shading && this.push(Fi(e.shading)), e.wordWrap && this.push(Ko()), e.overflowPunctuation && this.push(new he("w:overflowPunct", e.overflowPunctuation));
    const o = [
      ...e.rightTabStop !== void 0 ? [{
        type: Cn.RIGHT,
        position: e.rightTabStop
      }] : [],
      ...e.tabStops ? e.tabStops : [],
      ...e.leftTabStop !== void 0 ? [{
        type: Cn.LEFT,
        position: e.leftTabStop
      }] : []
    ];
    o.length > 0 && this.push(Ro(o)), e.bidirectional !== void 0 && this.push(new he("w:bidi", e.bidirectional)), e.spacing && this.push(No(e.spacing)), e.indent && this.push(Fs(e.indent)), e.contextualSpacing !== void 0 && this.push(new he("w:contextualSpacing", e.contextualSpacing)), e.alignment && this.push(Is(e.alignment)), e.outlineLevel !== void 0 && this.push(Wo(e.outlineLevel)), e.suppressLineNumbers !== void 0 && this.push(new he("w:suppressLineNumbers", e.suppressLineNumbers)), e.autoSpaceEastAsianText !== void 0 && this.push(new he("w:autoSpaceDN", e.autoSpaceEastAsianText)), e.run && this.push(new Js(e.run)), e.revision && this.push(new Vo(e.revision));
  }
  /**
  * Adds a property element to the paragraph properties.
  *
  * @param item - The XML component to add to the paragraph properties
  */
  push(e) {
    this.root.push(e);
  }
  /**
  * Prepares the paragraph properties for XML serialization.
  *
  * This method creates concrete numbering instances for any numbering references
  * before the properties are converted to XML.
  *
  * @param context - The XML context containing document and file information
  * @returns The prepared XML object, or undefined if the component should be ignored
  */
  prepForXml(e) {
    if (!(e.viewWrapper instanceof ji)) for (const r of this.numberingReferences) e.file.Numbering.createConcreteNumberingInstance(r.reference, r.instance);
    return super.prepForXml(e);
  }
}, Vo = class extends pe {
  constructor(e) {
    super("w:pPrChange"), this.root.push(new Vt({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new dt(ye(ye({}, e), {}, { includeIfEmpty: !0 })));
  }
}, Se = class extends Po {
  constructor(e) {
    if (super("w:p"), oe(this, "properties", void 0), typeof e == "string")
      return this.properties = new dt({}), this.root.push(this.properties), this.root.push(new cr(e)), this;
    if (this.properties = new dt(e), this.root.push(this.properties), e.text && this.root.push(new cr(e.text)), e.children) for (const r of e.children) {
      if (r instanceof Uo) {
        this.root.push(r.start);
        for (const t of r.children) this.root.push(t);
        this.root.push(r.end);
        continue;
      }
      this.root.push(r);
    }
  }
  prepForXml(e) {
    for (const r of this.root) if (r instanceof Bo) {
      const t = this.root.indexOf(r), o = new Do(r.options.children, fo());
      e.viewWrapper.Relationships.addRelationship(o.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", r.options.link, go.EXTERNAL), this.root[t] = o;
    }
    return super.prepForXml(e);
  }
  addRunToFront(e) {
    return this.root.splice(1, 0, e), this;
  }
}, Xo = {
  TOP: "top",
  CENTER: "center",
  BOTTOM: "bottom"
};
ye(ye({}, Xo), {}, { BOTH: "both" });
var Zo = (e) => new xe({
  name: "w:vAlign",
  attributes: { verticalAlign: {
    key: "w:val",
    value: e
  } }
}), gt = {
  style: pn.NONE,
  size: 0,
  color: "auto"
}, vt = {
  style: pn.SINGLE,
  size: 4,
  color: "auto"
}, Yo = class extends pe {
  constructor(e) {
    var r, t, o, c, a, l;
    super("w:tblBorders"), this.root.push(Pe("w:top", (r = e.top) !== null && r !== void 0 ? r : vt)), this.root.push(Pe("w:left", (t = e.left) !== null && t !== void 0 ? t : vt)), this.root.push(Pe("w:bottom", (o = e.bottom) !== null && o !== void 0 ? o : vt)), this.root.push(Pe("w:right", (c = e.right) !== null && c !== void 0 ? c : vt)), this.root.push(Pe("w:insideH", (a = e.insideHorizontal) !== null && a !== void 0 ? a : vt)), this.root.push(Pe("w:insideV", (l = e.insideVertical) !== null && l !== void 0 ? l : vt));
  }
};
oe(Yo, "NONE", {
  top: gt,
  bottom: gt,
  left: gt,
  right: gt,
  insideHorizontal: gt,
  insideVertical: gt
});
var Jo = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, Qo = class extends pe {
  constructor() {
    super("Properties"), this.root.push(new Jo({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    }));
  }
}, el = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, Je = (e, r) => new xe({
  name: "Default",
  attributes: {
    contentType: {
      key: "ContentType",
      value: e
    },
    extension: {
      key: "Extension",
      value: r
    }
  }
}), Me = (e, r) => new xe({
  name: "Override",
  attributes: {
    contentType: {
      key: "ContentType",
      value: e
    },
    partName: {
      key: "PartName",
      value: r
    }
  }
}), tl = class extends pe {
  constructor() {
    super("Types"), this.root.push(new el({ xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" })), this.root.push(Je("image/png", "png")), this.root.push(Je("image/jpeg", "jpeg")), this.root.push(Je("image/jpeg", "jpg")), this.root.push(Je("image/bmp", "bmp")), this.root.push(Je("image/gif", "gif")), this.root.push(Je("image/svg+xml", "svg")), this.root.push(Je("application/vnd.openxmlformats-package.relationships+xml", "rels")), this.root.push(Je("application/xml", "xml")), this.root.push(Je("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf")), this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml")), this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml")), this.root.push(Me("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml")), this.root.push(Me("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml")), this.root.push(Me("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml")), this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml")), this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml")), this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml", "/word/endnotes.xml")), this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml")), this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml")), this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml"));
  }
  /**
  * Registers the commentsExtended part in the content types.
  */
  addCommentsExtended() {
    this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml", "/word/commentsExtended.xml"));
  }
  /**
  * Registers a footer part in the content types.
  *
  * @param index - Footer index number (e.g., 1 for footer1.xml)
  */
  addFooter(e) {
    this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${e}.xml`));
  }
  /**
  * Registers a header part in the content types.
  *
  * @param index - Header index number (e.g., 1 for header1.xml)
  */
  addHeader(e) {
    this.root.push(Me("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${e}.xml`));
  }
}, Rn = {
  wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
  mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
  o: "urn:schemas-microsoft-com:office:office",
  r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
  v: "urn:schemas-microsoft-com:vml",
  wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
  wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
  w10: "urn:schemas-microsoft-com:office:word",
  w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  w14: "http://schemas.microsoft.com/office/word/2010/wordml",
  w15: "http://schemas.microsoft.com/office/word/2012/wordml",
  wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
  wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
  wne: "http://schemas.microsoft.com/office/word/2006/wordml",
  wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
  cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
  dc: "http://purl.org/dc/elements/1.1/",
  dcterms: "http://purl.org/dc/terms/",
  dcmitype: "http://purl.org/dc/dcmitype/",
  xsi: "http://www.w3.org/2001/XMLSchema-instance",
  cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
  cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
  cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
  cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
  cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
  cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
  cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
  cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
  cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
  aink: "http://schemas.microsoft.com/office/drawing/2016/ink",
  am3d: "http://schemas.microsoft.com/office/drawing/2017/model3d",
  w16cex: "http://schemas.microsoft.com/office/word/2018/wordml/cex",
  w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
  w16: "http://schemas.microsoft.com/office/word/2018/wordml",
  w16sdtdh: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
  w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
}, br = class extends _e {
  constructor(e, r) {
    super(ye({ Ignorable: r }, Object.fromEntries(e.map((t) => [t, Rn[t]])))), oe(this, "xmlKeys", ye({ Ignorable: "mc:Ignorable" }, Object.fromEntries(Object.keys(Rn).map((t) => [t, `xmlns:${t}`]))));
  }
}, rl = class extends pe {
  constructor(e) {
    super("cp:coreProperties"), this.root.push(new br([
      "cp",
      "dc",
      "dcterms",
      "dcmitype",
      "xsi"
    ])), e.title && this.root.push(new lt("dc:title", e.title)), e.subject && this.root.push(new lt("dc:subject", e.subject)), e.creator && this.root.push(new lt("dc:creator", e.creator)), e.keywords && this.root.push(new lt("cp:keywords", e.keywords)), e.description && this.root.push(new lt("dc:description", e.description)), e.lastModifiedBy && this.root.push(new lt("cp:lastModifiedBy", e.lastModifiedBy)), e.revision && this.root.push(new lt("cp:revision", String(e.revision))), this.root.push(new In("dcterms:created")), this.root.push(new In("dcterms:modified"));
  }
}, nl = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { type: "xsi:type" });
  }
}, In = class extends pe {
  constructor(e) {
    super(e), this.root.push(new nl({ type: "dcterms:W3CDTF" })), this.root.push(Cs(/* @__PURE__ */ new Date()));
  }
}, il = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, al = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      formatId: "fmtid",
      pid: "pid",
      name: "name"
    });
  }
}, sl = class extends pe {
  constructor(e, r) {
    super("property"), this.root.push(new al({
      formatId: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: e.toString(),
      name: r.name
    })), this.root.push(new ol(r.value));
  }
}, ol = class extends pe {
  constructor(e) {
    super("vt:lpwstr"), this.root.push(e);
  }
}, ll = class extends pe {
  constructor(e) {
    super("Properties"), oe(this, "nextId", void 0), oe(this, "properties", []), this.root.push(new il({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    })), this.nextId = 2;
    for (const r of e) this.addCustomProperty(r);
  }
  prepForXml(e) {
    return this.properties.forEach((r) => this.root.push(r)), super.prepForXml(e);
  }
  addCustomProperty(e) {
    this.properties.push(new sl(this.nextId++, e));
  }
}, cl = ({ space: e, count: r, separate: t, equalWidth: o, children: c }) => new xe({
  name: "w:cols",
  attributes: {
    space: {
      key: "w:space",
      value: e === void 0 ? void 0 : $e(e)
    },
    count: {
      key: "w:num",
      value: r === void 0 ? void 0 : Le(r)
    },
    separate: {
      key: "w:sep",
      value: t
    },
    equalWidth: {
      key: "w:equalWidth",
      value: o
    }
  },
  children: !o && c ? c : void 0
}), ul = ({ type: e, linePitch: r, charSpace: t }) => new xe({
  name: "w:docGrid",
  attributes: {
    type: {
      key: "w:type",
      value: e
    },
    linePitch: {
      key: "w:linePitch",
      value: Le(r)
    },
    charSpace: {
      key: "w:charSpace",
      value: t ? Le(t) : void 0
    }
  }
}), Et = {
  /** Specifies that this header or footer shall appear on every page in this section which is not overridden with a specific `even` or `first` page header/footer. In a section with all three types specified, this type shall be used on all odd numbered pages (counting from the `first` page in the section, not the section numbering). */
  DEFAULT: "default",
  /** Specifies that this header or footer shall appear on the first page in this section. The appearance of this header or footer is contingent on the setting of the `titlePg` element (§2.10.6). */
  FIRST: "first",
  /** Specifies that this header or footer shall appear on all even numbered pages in this section (counting from the first page in the section, not the section numbering). The appearance of this header or footer is contingent on the setting of the `evenAndOddHeaders` element (§2.10.1). */
  EVEN: "even"
}, On = {
  HEADER: "w:headerReference",
  FOOTER: "w:footerReference"
}, Nr = (e, r) => new xe({
  name: e,
  attributes: {
    type: {
      key: "w:type",
      value: r.type || Et.DEFAULT
    },
    id: {
      key: "r:id",
      value: `rId${r.id}`
    }
  }
}), hl = ({ countBy: e, start: r, restart: t, distance: o }) => new xe({
  name: "w:lnNumType",
  attributes: {
    countBy: {
      key: "w:countBy",
      value: e === void 0 ? void 0 : Le(e)
    },
    start: {
      key: "w:start",
      value: r === void 0 ? void 0 : Le(r)
    },
    restart: {
      key: "w:restart",
      value: t
    },
    distance: {
      key: "w:distance",
      value: o === void 0 ? void 0 : $e(o)
    }
  }
}), Pn = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      display: "w:display",
      offsetFrom: "w:offsetFrom",
      zOrder: "w:zOrder"
    });
  }
}, fl = class extends mr {
  constructor(e) {
    if (super("w:pgBorders"), !e) return this;
    e.pageBorders ? this.root.push(new Pn({
      display: e.pageBorders.display,
      offsetFrom: e.pageBorders.offsetFrom,
      zOrder: e.pageBorders.zOrder
    })) : this.root.push(new Pn({})), e.pageBorderTop && this.root.push(Pe("w:top", e.pageBorderTop)), e.pageBorderLeft && this.root.push(Pe("w:left", e.pageBorderLeft)), e.pageBorderBottom && this.root.push(Pe("w:bottom", e.pageBorderBottom)), e.pageBorderRight && this.root.push(Pe("w:right", e.pageBorderRight));
  }
}, dl = (e, r, t, o, c, a, l) => new xe({
  name: "w:pgMar",
  attributes: {
    top: {
      key: "w:top",
      value: ht(e)
    },
    right: {
      key: "w:right",
      value: $e(r)
    },
    bottom: {
      key: "w:bottom",
      value: ht(t)
    },
    left: {
      key: "w:left",
      value: $e(o)
    },
    header: {
      key: "w:header",
      value: $e(c)
    },
    footer: {
      key: "w:footer",
      value: $e(a)
    },
    gutter: {
      key: "w:gutter",
      value: $e(l)
    }
  }
}), pl = ({ start: e, formatType: r, separator: t }) => new xe({
  name: "w:pgNumType",
  attributes: {
    start: {
      key: "w:start",
      value: e === void 0 ? void 0 : Le(e)
    },
    formatType: {
      key: "w:fmt",
      value: r
    },
    separator: {
      key: "w:chapSep",
      value: t
    }
  }
}), qr = {
  /**
  * ## Portrait Mode
  *
  * Specifies that pages in this section shall be printed in portrait mode.
  */
  PORTRAIT: "portrait",
  /**
  * ## Landscape Mode
  *
  * Specifies that pages in this section shall be printed in landscape mode, which prints the page contents with a 90 degree rotation with respect to the normal page orientation.
  */
  LANDSCAPE: "landscape"
}, ml = ({ width: e, height: r, orientation: t, code: o }) => {
  const c = $e(e), a = $e(r);
  return new xe({
    name: "w:pgSz",
    attributes: {
      width: {
        key: "w:w",
        value: t === qr.LANDSCAPE ? a : c
      },
      height: {
        key: "w:h",
        value: t === qr.LANDSCAPE ? c : a
      },
      orientation: {
        key: "w:orient",
        value: t
      },
      code: {
        key: "w:code",
        value: o
      }
    }
  });
}, gl = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { val: "w:val" });
  }
}, vl = class extends pe {
  constructor(e) {
    super("w:textDirection"), this.root.push(new gl({ val: e }));
  }
}, wl = (e) => new xe({
  name: "w:type",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), ct = {
  /** Top margin: 1440 twips (1 inch) */
  TOP: 1440,
  /** Right margin: 1440 twips (1 inch) */
  RIGHT: 1440,
  /** Bottom margin: 1440 twips (1 inch) */
  BOTTOM: 1440,
  /** Left margin: 1440 twips (1 inch) */
  LEFT: 1440,
  /** Header margin from top: 708 twips (0.5 inches) */
  HEADER: 708,
  /** Footer margin from bottom: 708 twips (0.5 inches) */
  FOOTER: 708,
  /** Gutter margin for binding: 0 twips */
  GUTTER: 0
}, Cr = {
  /** Page width: 11906 twips (8.27 inches, 210mm) */
  WIDTH: 11906,
  /** Page height: 16838 twips (11.69 inches, 297mm) */
  HEIGHT: 16838,
  /** Page orientation: portrait */
  ORIENTATION: qr.PORTRAIT
}, zi = class extends pe {
  constructor({ page: { size: { width: e = Cr.WIDTH, height: r = Cr.HEIGHT, orientation: t = Cr.ORIENTATION, code: o } = {}, margin: { top: c = ct.TOP, right: a = ct.RIGHT, bottom: l = ct.BOTTOM, left: n = ct.LEFT, header: u = ct.HEADER, footer: g = ct.FOOTER, gutter: E = ct.GUTTER } = {}, pageNumbers: b = {}, borders: I, textDirection: v } = {}, grid: { linePitch: m = 360, charSpace: y, type: T } = {}, headerWrapperGroup: R = {}, footerWrapperGroup: _ = {}, lineNumbers: k, titlePage: A, verticalAlign: x, column: p, type: P, revision: U } = {}) {
    super("w:sectPr"), this.addHeaderFooterGroup(On.HEADER, R), this.addHeaderFooterGroup(On.FOOTER, _), P && this.root.push(wl(P)), this.root.push(ml({
      width: e,
      height: r,
      orientation: t,
      code: o
    })), this.root.push(dl(c, a, l, n, u, g, E)), I && this.root.push(new fl(I)), k && this.root.push(hl(k)), this.root.push(pl(b)), p && this.root.push(cl(p)), x && this.root.push(Zo(x)), A !== void 0 && this.root.push(new he("w:titlePg", A)), v && this.root.push(new vl(v)), U && this.root.push(new yl(U)), this.root.push(ul({
      linePitch: m,
      charSpace: y,
      type: T
    }));
  }
  addHeaderFooterGroup(e, r) {
    r.default && this.root.push(Nr(e, {
      type: Et.DEFAULT,
      id: r.default.View.ReferenceId
    })), r.first && this.root.push(Nr(e, {
      type: Et.FIRST,
      id: r.first.View.ReferenceId
    })), r.even && this.root.push(Nr(e, {
      type: Et.EVEN,
      id: r.even.View.ReferenceId
    }));
  }
}, yl = class extends pe {
  constructor(e) {
    super("w:sectPrChange"), this.root.push(new Vt({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new zi(e));
  }
}, bl = class extends pe {
  constructor() {
    super("w:body"), oe(this, "sections", []);
  }
  /**
  * Adds new section properties to the document body.
  *
  * Creates a new section by moving the previous section's properties into a paragraph
  * at the end of that section, and then adding the new section as the current section.
  *
  * According to the OOXML specification:
  * - Section properties for all sections except the last must be stored in a paragraph's
  *   properties (pPr/sectPr) at the end of each section
  * - The last section's properties are stored as a direct child of the body element (w:body/w:sectPr)
  *
  * @param options - Section properties configuration (page size, margins, headers, footers, etc.)
  */
  addSection(e) {
    const r = this.sections.pop();
    this.root.push(this.createSectionParagraph(r)), this.sections.push(new zi(e));
  }
  /**
  * Prepares the body element for XML serialization.
  *
  * Ensures that the last section's properties are placed as a direct child of the body
  * element, as required by the OOXML specification.
  *
  * @param context - The XML serialization context
  * @returns The prepared XML object or undefined
  */
  prepForXml(e) {
    return this.sections.length === 1 && (this.root.splice(0, 1), this.root.push(this.sections.pop())), super.prepForXml(e);
  }
  /**
  * Adds a block-level component to the body.
  *
  * This method is used internally by the Document class to add paragraphs,
  * tables, and other block-level elements to the document body.
  *
  * @param component - The XML component to add (paragraph, table, etc.)
  */
  push(e) {
    this.root.push(e);
  }
  createSectionParagraph(e) {
    const r = new Se({}), t = new dt({});
    return t.push(e), r.addChildElement(t), r;
  }
}, xl = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      color: "w:color",
      themeColor: "w:themeColor",
      themeShade: "w:themeShade",
      themeTint: "w:themeTint"
    });
  }
}, _l = class extends pe {
  constructor(e) {
    super("w:background"), this.root.push(new xl({
      color: e.color === void 0 ? void 0 : Tt(e.color),
      themeColor: e.themeColor,
      themeShade: e.themeShade === void 0 ? void 0 : Tn(e.themeShade),
      themeTint: e.themeTint === void 0 ? void 0 : Tn(e.themeTint)
    }));
  }
}, El = class extends pe {
  constructor(e) {
    super("w:document"), oe(this, "body", void 0), this.root.push(new br([
      "wpc",
      "mc",
      "o",
      "r",
      "m",
      "v",
      "wp14",
      "wp",
      "w10",
      "w",
      "w14",
      "w15",
      "wpg",
      "wpi",
      "wne",
      "wps",
      "cx",
      "cx1",
      "cx2",
      "cx3",
      "cx4",
      "cx5",
      "cx6",
      "cx7",
      "cx8",
      "aink",
      "am3d",
      "w16cex",
      "w16cid",
      "w16",
      "w16sdtdh",
      "w16se"
    ], "w14 w15 wp14")), this.body = new bl(), e.background && this.root.push(new _l(e.background)), this.root.push(this.body);
  }
  /**
  * Adds a block-level element to the document body.
  *
  * @param item - The element to add (paragraph, table, table of contents, or hyperlink)
  * @returns The Document instance for method chaining
  */
  add(e) {
    return this.body.push(e), this;
  }
  /**
  * Gets the document body element.
  *
  * @returns The Body instance containing all document content
  */
  get Body() {
    return this.body;
  }
}, kl = class {
  constructor(e) {
    oe(this, "document", void 0), oe(this, "relationships", void 0), this.document = new El(e), this.relationships = new at();
  }
  get View() {
    return this.document;
  }
  get Relationships() {
    return this.relationships;
  }
}, Sl = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
}, Tl = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, Al = class extends Xt {
  constructor() {
    super({ style: "EndnoteReference" }), this.root.push(new To());
  }
}, Fn = {
  SEPARATOR: "separator",
  CONTINUATION_SEPARATOR: "continuationSeparator"
}, Rr = class extends pe {
  constructor(e) {
    super("w:endnote"), this.root.push(new Tl({
      type: e.type,
      id: e.id
    }));
    for (let r = 0; r < e.children.length; r++) {
      const t = e.children[r];
      r === 0 && t.addRunToFront(new Al()), this.root.push(t);
    }
  }
}, Nl = class extends pe {
  constructor() {
    super("w:continuationSeparator");
  }
}, Wi = class extends Xt {
  constructor() {
    super({}), this.root.push(new Nl());
  }
}, Cl = class extends pe {
  constructor() {
    super("w:separator");
  }
}, Hi = class extends Xt {
  constructor() {
    super({}), this.root.push(new Cl());
  }
}, Rl = class extends pe {
  constructor() {
    super("w:endnotes"), this.root.push(new Sl({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    }));
    const e = new Rr({
      id: -1,
      type: Fn.SEPARATOR,
      children: [new Se({
        spacing: {
          after: 0,
          line: 240,
          lineRule: Ct.AUTO
        },
        children: [new Hi()]
      })]
    });
    this.root.push(e);
    const r = new Rr({
      id: 0,
      type: Fn.CONTINUATION_SEPARATOR,
      children: [new Se({
        spacing: {
          after: 0,
          line: 240,
          lineRule: Ct.AUTO
        },
        children: [new Wi()]
      })]
    });
    this.root.push(r);
  }
  createEndnote(e, r) {
    const t = new Rr({
      id: e,
      children: r
    });
    this.root.push(t);
  }
}, Il = class {
  constructor() {
    oe(this, "endnotes", void 0), oe(this, "relationships", void 0), this.endnotes = new Rl(), this.relationships = new at();
  }
  get View() {
    return this.endnotes;
  }
  get Relationships() {
    return this.relationships;
  }
}, Ol = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      cp: "xmlns:cp",
      dc: "xmlns:dc",
      dcterms: "xmlns:dcterms",
      dcmitype: "xmlns:dcmitype",
      xsi: "xmlns:xsi",
      type: "xsi:type"
    });
  }
}, Pl = class extends Ri {
  constructor(e, r) {
    super("w:ftr", r), oe(this, "refId", void 0), this.refId = e, r || this.root.push(new Ol({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
    }));
  }
  get ReferenceId() {
    return this.refId;
  }
  add(e) {
    this.root.push(e);
  }
}, Fl = class {
  constructor(e, r, t) {
    oe(this, "media", void 0), oe(this, "footer", void 0), oe(this, "relationships", void 0), this.media = e, this.footer = new Pl(r, t), this.relationships = new at();
  }
  add(e) {
    this.footer.add(e);
  }
  addChildElement(e) {
    this.footer.addChildElement(e);
  }
  get View() {
    return this.footer;
  }
  get Relationships() {
    return this.relationships;
  }
  get Media() {
    return this.media;
  }
}, Dl = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, Bl = class extends pe {
  constructor() {
    super("w:footnoteRef");
  }
}, Ll = class extends Xt {
  constructor() {
    super({ style: "FootnoteReference" }), this.root.push(new Bl());
  }
}, Dn = {
  /** Separator line between body text and footnotes */
  SEPERATOR: "separator",
  /** Continuation separator for footnotes spanning pages */
  CONTINUATION_SEPERATOR: "continuationSeparator"
}, Ir = class extends pe {
  constructor(e) {
    super("w:footnote"), this.root.push(new Dl({
      type: e.type,
      id: e.id
    }));
    for (let r = 0; r < e.children.length; r++) {
      const t = e.children[r];
      r === 0 && t.addRunToFront(new Ll()), this.root.push(t);
    }
  }
}, Ml = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
}, Ul = class extends pe {
  constructor() {
    super("w:footnotes"), this.root.push(new Ml({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    }));
    const e = new Ir({
      id: -1,
      type: Dn.SEPERATOR,
      children: [new Se({
        spacing: {
          after: 0,
          line: 240,
          lineRule: Ct.AUTO
        },
        children: [new Hi()]
      })]
    });
    this.root.push(e);
    const r = new Ir({
      id: 0,
      type: Dn.CONTINUATION_SEPERATOR,
      children: [new Se({
        spacing: {
          after: 0,
          line: 240,
          lineRule: Ct.AUTO
        },
        children: [new Wi()]
      })]
    });
    this.root.push(r);
  }
  /**
  * Creates and adds a new footnote to the collection.
  *
  * @param id - Unique numeric identifier for the footnote
  * @param paragraph - Array of paragraphs that make up the footnote content
  */
  createFootNote(e, r) {
    const t = new Ir({
      id: e,
      children: r
    });
    this.root.push(t);
  }
}, jl = class {
  constructor() {
    oe(this, "footnotess", void 0), oe(this, "relationships", void 0), this.footnotess = new Ul(), this.relationships = new at();
  }
  get View() {
    return this.footnotess;
  }
  get Relationships() {
    return this.relationships;
  }
}, zl = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      cp: "xmlns:cp",
      dc: "xmlns:dc",
      dcterms: "xmlns:dcterms",
      dcmitype: "xmlns:dcmitype",
      xsi: "xmlns:xsi",
      type: "xsi:type",
      cx: "xmlns:cx",
      cx1: "xmlns:cx1",
      cx2: "xmlns:cx2",
      cx3: "xmlns:cx3",
      cx4: "xmlns:cx4",
      cx5: "xmlns:cx5",
      cx6: "xmlns:cx6",
      cx7: "xmlns:cx7",
      cx8: "xmlns:cx8",
      w16cid: "xmlns:w16cid",
      w16se: "xmlns:w16se"
    });
  }
}, Wl = class extends Ri {
  constructor(e, r) {
    super("w:hdr", r), oe(this, "refId", void 0), this.refId = e, r || this.root.push(new zl({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
      cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
      cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
      cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
      cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
      cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
      cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
      cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
      cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
      w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
    }));
  }
  get ReferenceId() {
    return this.refId;
  }
  add(e) {
    this.root.push(e);
  }
}, Hl = class {
  constructor(e, r, t) {
    oe(this, "media", void 0), oe(this, "header", void 0), oe(this, "relationships", void 0), this.media = e, this.header = new Wl(r, t), this.relationships = new at();
  }
  add(e) {
    return this.header.add(e), this;
  }
  addChildElement(e) {
    this.header.addChildElement(e);
  }
  get View() {
    return this.header;
  }
  get Relationships() {
    return this.relationships;
  }
  get Media() {
    return this.media;
  }
}, $l = class {
  constructor() {
    oe(this, "map", void 0), this.map = /* @__PURE__ */ new Map();
  }
  /**
  * Adds an image to the media collection.
  *
  * @param key - Unique identifier for this image
  * @param mediaData - Complete image data including file name, transformation, and raw data
  */
  addImage(e, r) {
    this.map.set(e, r);
  }
  /**
  * Gets all images as an array.
  *
  * @returns Read-only array of all media data in the collection
  */
  get Array() {
    return Array.from(this.map.values());
  }
}, Qe = {
  /** Bullet points. */
  BULLET: "bullet"
}, ql = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      ilvl: "w:ilvl",
      tentative: "w15:tentative"
    });
  }
}, Kl = class extends pe {
  constructor(e) {
    super("w:numFmt"), this.root.push(new De({ val: e }));
  }
}, Gl = class extends pe {
  constructor(e) {
    super("w:lvlText"), this.root.push(new De({ val: e }));
  }
}, Vl = class extends pe {
  constructor(e) {
    super("w:lvlJc"), this.root.push(new De({ val: e }));
  }
}, Xl = class extends pe {
  constructor(e) {
    super("w:suff"), this.root.push(new De({ val: e }));
  }
}, Zl = class extends pe {
  constructor() {
    super("w:isLgl");
  }
}, Yl = class extends pe {
  /**
  * Creates a new numbering level.
  *
  * @param options - Level configuration options
  * @throws Error if level is greater than 9 (Word limitation)
  */
  constructor({ level: e, format: r, text: t, alignment: o = He.START, start: c = 1, style: a, suffix: l, isLegalNumberingStyle: n }) {
    if (super("w:lvl"), oe(this, "paragraphProperties", void 0), oe(this, "runProperties", void 0), this.root.push(new zt("w:start", Le(c))), r && this.root.push(new Kl(r)), l && this.root.push(new Xl(l)), n && this.root.push(new Zl()), t && this.root.push(new Gl(t)), this.root.push(new Vl(o)), a != null && a.style && this.root.push(Ut(a.style)), this.paragraphProperties = new dt(a && a.paragraph), this.runProperties = new pt(a && a.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties), e > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new ql({
      ilvl: Le(e),
      tentative: 1
    }));
  }
}, Jl = class extends Yl {
}, Ql = class extends pe {
  /**
  * Creates a new multi-level type specification.
  *
  * @param value - The multi-level type: "singleLevel", "multilevel", or "hybridMultilevel"
  */
  constructor(e) {
    super("w:multiLevelType"), this.root.push(new De({ val: e }));
  }
}, ec = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      abstractNumId: "w:abstractNumId",
      restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
    });
  }
}, Bn = class extends pe {
  /**
  * Creates a new abstract numbering definition.
  *
  * @param id - Unique identifier for this abstract numbering definition
  * @param levelOptions - Array of level definitions (up to 9 levels)
  */
  constructor(e, r) {
    super("w:abstractNum"), oe(
      this,
      /** The unique identifier for this abstract numbering definition. */
      "id",
      void 0
    ), this.root.push(new ec({
      abstractNumId: Le(e),
      restartNumberingAfterBreak: 0
    })), this.root.push(new Ql("hybridMultilevel")), this.id = e;
    for (const t of r) this.root.push(new Jl(t));
  }
}, tc = class extends pe {
  constructor(e) {
    super("w:abstractNumId"), this.root.push(new De({ val: e }));
  }
}, rc = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { numId: "w:numId" });
  }
}, Ln = class extends pe {
  /**
  * Creates a new concrete numbering instance.
  *
  * @param options - Configuration options for the numbering instance
  */
  constructor(e) {
    if (super("w:num"), oe(
      this,
      /** The unique identifier for this numbering instance. */
      "numId",
      void 0
    ), oe(
      this,
      /** The reference name for this numbering instance. */
      "reference",
      void 0
    ), oe(
      this,
      /** The instance number for tracking multiple uses. */
      "instance",
      void 0
    ), this.numId = e.numId, this.reference = e.reference, this.instance = e.instance, this.root.push(new rc({ numId: Le(e.numId) })), this.root.push(new tc(Le(e.abstractNumId))), e.overrideLevels && e.overrideLevels.length) for (const r of e.overrideLevels) this.root.push(new ic(r.num, r.start));
  }
}, nc = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { ilvl: "w:ilvl" });
  }
}, ic = class extends pe {
  /**
  * Creates a new level override.
  *
  * @param levelNum - The level number to override (0-8)
  * @param start - Optional starting number for the level
  */
  constructor(e, r) {
    super("w:lvlOverride"), this.root.push(new nc({ ilvl: e })), r !== void 0 && this.root.push(new sc(r));
  }
}, ac = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { val: "w:val" });
  }
}, sc = class extends pe {
  /**
  * Creates a new start override.
  *
  * @param start - The starting number
  */
  constructor(e) {
    super("w:startOverride"), this.root.push(new ac({ val: e }));
  }
}, oc = class extends pe {
  /**
  * Creates a new numbering definition collection.
  *
  * Initializes the numbering with a default bullet list configuration and
  * any custom numbering configurations provided in the options.
  *
  * @param options - Configuration options for numbering definitions
  */
  constructor(e) {
    super("w:numbering"), oe(this, "abstractNumberingMap", /* @__PURE__ */ new Map()), oe(this, "concreteNumberingMap", /* @__PURE__ */ new Map()), oe(this, "referenceConfigMap", /* @__PURE__ */ new Map()), oe(this, "abstractNumUniqueNumericId", co()), oe(this, "concreteNumUniqueNumericId", uo()), this.root.push(new br([
      "wpc",
      "mc",
      "o",
      "r",
      "m",
      "v",
      "wp14",
      "wp",
      "w10",
      "w",
      "w14",
      "w15",
      "wpg",
      "wpi",
      "wne",
      "wps"
    ], "w14 w15 wp14"));
    const r = new Bn(this.abstractNumUniqueNumericId(), [
      {
        level: 0,
        format: Qe.BULLET,
        text: "●",
        alignment: He.LEFT,
        style: { paragraph: { indent: {
          left: We(0.5),
          hanging: We(0.25)
        } } }
      },
      {
        level: 1,
        format: Qe.BULLET,
        text: "○",
        alignment: He.LEFT,
        style: { paragraph: { indent: {
          left: We(1),
          hanging: We(0.25)
        } } }
      },
      {
        level: 2,
        format: Qe.BULLET,
        text: "■",
        alignment: He.LEFT,
        style: { paragraph: { indent: {
          left: 2160,
          hanging: We(0.25)
        } } }
      },
      {
        level: 3,
        format: Qe.BULLET,
        text: "●",
        alignment: He.LEFT,
        style: { paragraph: { indent: {
          left: 2880,
          hanging: We(0.25)
        } } }
      },
      {
        level: 4,
        format: Qe.BULLET,
        text: "○",
        alignment: He.LEFT,
        style: { paragraph: { indent: {
          left: 3600,
          hanging: We(0.25)
        } } }
      },
      {
        level: 5,
        format: Qe.BULLET,
        text: "■",
        alignment: He.LEFT,
        style: { paragraph: { indent: {
          left: 4320,
          hanging: We(0.25)
        } } }
      },
      {
        level: 6,
        format: Qe.BULLET,
        text: "●",
        alignment: He.LEFT,
        style: { paragraph: { indent: {
          left: 5040,
          hanging: We(0.25)
        } } }
      },
      {
        level: 7,
        format: Qe.BULLET,
        text: "●",
        alignment: He.LEFT,
        style: { paragraph: { indent: {
          left: 5760,
          hanging: We(0.25)
        } } }
      },
      {
        level: 8,
        format: Qe.BULLET,
        text: "●",
        alignment: He.LEFT,
        style: { paragraph: { indent: {
          left: 6480,
          hanging: We(0.25)
        } } }
      }
    ]);
    this.concreteNumberingMap.set("default-bullet-numbering", new Ln({
      numId: 1,
      abstractNumId: r.id,
      reference: "default-bullet-numbering",
      instance: 0,
      overrideLevels: [{
        num: 0,
        start: 1
      }]
    })), this.abstractNumberingMap.set("default-bullet-numbering", r);
    for (const t of e.config)
      this.abstractNumberingMap.set(t.reference, new Bn(this.abstractNumUniqueNumericId(), t.levels)), this.referenceConfigMap.set(t.reference, t.levels);
  }
  /**
  * Prepares the numbering definitions for XML serialization.
  *
  * Adds all abstract and concrete numbering definitions to the XML tree.
  *
  * @param context - The XML context
  * @returns The prepared XML object
  */
  prepForXml(e) {
    for (const r of this.abstractNumberingMap.values()) this.root.push(r);
    for (const r of this.concreteNumberingMap.values()) this.root.push(r);
    return super.prepForXml(e);
  }
  /**
  * Creates a concrete numbering instance from an abstract numbering definition.
  *
  * This method creates a new concrete numbering instance that references an
  * abstract numbering definition. It's used internally when paragraphs reference
  * numbering configurations.
  *
  * @param reference - The reference name of the abstract numbering definition
  * @param instance - The instance number for this concrete numbering
  */
  createConcreteNumberingInstance(e, r) {
    const t = this.abstractNumberingMap.get(e);
    if (!t) return;
    const o = `${e}-${r}`;
    if (this.concreteNumberingMap.has(o)) return;
    const c = this.referenceConfigMap.get(e), a = c && c[0].start, l = {
      numId: this.concreteNumUniqueNumericId(),
      abstractNumId: t.id,
      reference: e,
      instance: r,
      overrideLevels: [typeof a == "number" && Number.isInteger(a) ? {
        num: 0,
        start: a
      } : {
        num: 0,
        start: 1
      }]
    };
    this.concreteNumberingMap.set(o, new Ln(l));
  }
  /**
  * Gets all concrete numbering instances.
  *
  * @returns An array of all concrete numbering instances
  */
  get ConcreteNumbering() {
    return Array.from(this.concreteNumberingMap.values());
  }
  /**
  * Gets all reference configurations.
  *
  * @returns An array of all numbering reference configurations
  */
  get ReferenceConfig() {
    return Array.from(this.referenceConfigMap.values());
  }
}, lc = (e) => new xe({
  name: "w:compatSetting",
  attributes: {
    version: {
      key: "w:val",
      value: e
    },
    name: {
      key: "w:name",
      value: "compatibilityMode"
    },
    uri: {
      key: "w:uri",
      value: "http://schemas.microsoft.com/office/word"
    }
  }
}), cc = class extends pe {
  constructor(e) {
    super("w:compat"), e.version && this.root.push(lc(e.version)), e.useSingleBorderforContiguousCells && this.root.push(new he("w:useSingleBorderforContiguousCells", e.useSingleBorderforContiguousCells)), e.wordPerfectJustification && this.root.push(new he("w:wpJustification", e.wordPerfectJustification)), e.noTabStopForHangingIndent && this.root.push(new he("w:noTabHangInd", e.noTabStopForHangingIndent)), e.noLeading && this.root.push(new he("w:noLeading", e.noLeading)), e.spaceForUnderline && this.root.push(new he("w:spaceForUL", e.spaceForUnderline)), e.noColumnBalance && this.root.push(new he("w:noColumnBalance", e.noColumnBalance)), e.balanceSingleByteDoubleByteWidth && this.root.push(new he("w:balanceSingleByteDoubleByteWidth", e.balanceSingleByteDoubleByteWidth)), e.noExtraLineSpacing && this.root.push(new he("w:noExtraLineSpacing", e.noExtraLineSpacing)), e.doNotLeaveBackslashAlone && this.root.push(new he("w:doNotLeaveBackslashAlone", e.doNotLeaveBackslashAlone)), e.underlineTrailingSpaces && this.root.push(new he("w:ulTrailSpace", e.underlineTrailingSpaces)), e.doNotExpandShiftReturn && this.root.push(new he("w:doNotExpandShiftReturn", e.doNotExpandShiftReturn)), e.spacingInWholePoints && this.root.push(new he("w:spacingInWholePoints", e.spacingInWholePoints)), e.lineWrapLikeWord6 && this.root.push(new he("w:lineWrapLikeWord6", e.lineWrapLikeWord6)), e.printBodyTextBeforeHeader && this.root.push(new he("w:printBodyTextBeforeHeader", e.printBodyTextBeforeHeader)), e.printColorsBlack && this.root.push(new he("w:printColBlack", e.printColorsBlack)), e.spaceWidth && this.root.push(new he("w:wpSpaceWidth", e.spaceWidth)), e.showBreaksInFrames && this.root.push(new he("w:showBreaksInFrames", e.showBreaksInFrames)), e.subFontBySize && this.root.push(new he("w:subFontBySize", e.subFontBySize)), e.suppressBottomSpacing && this.root.push(new he("w:suppressBottomSpacing", e.suppressBottomSpacing)), e.suppressTopSpacing && this.root.push(new he("w:suppressTopSpacing", e.suppressTopSpacing)), e.suppressSpacingAtTopOfPage && this.root.push(new he("w:suppressSpacingAtTopOfPage", e.suppressSpacingAtTopOfPage)), e.suppressTopSpacingWP && this.root.push(new he("w:suppressTopSpacingWP", e.suppressTopSpacingWP)), e.suppressSpBfAfterPgBrk && this.root.push(new he("w:suppressSpBfAfterPgBrk", e.suppressSpBfAfterPgBrk)), e.swapBordersFacingPages && this.root.push(new he("w:swapBordersFacingPages", e.swapBordersFacingPages)), e.convertMailMergeEsc && this.root.push(new he("w:convMailMergeEsc", e.convertMailMergeEsc)), e.truncateFontHeightsLikeWP6 && this.root.push(new he("w:truncateFontHeightsLikeWP6", e.truncateFontHeightsLikeWP6)), e.macWordSmallCaps && this.root.push(new he("w:mwSmallCaps", e.macWordSmallCaps)), e.usePrinterMetrics && this.root.push(new he("w:usePrinterMetrics", e.usePrinterMetrics)), e.doNotSuppressParagraphBorders && this.root.push(new he("w:doNotSuppressParagraphBorders", e.doNotSuppressParagraphBorders)), e.wrapTrailSpaces && this.root.push(new he("w:wrapTrailSpaces", e.wrapTrailSpaces)), e.footnoteLayoutLikeWW8 && this.root.push(new he("w:footnoteLayoutLikeWW8", e.footnoteLayoutLikeWW8)), e.shapeLayoutLikeWW8 && this.root.push(new he("w:shapeLayoutLikeWW8", e.shapeLayoutLikeWW8)), e.alignTablesRowByRow && this.root.push(new he("w:alignTablesRowByRow", e.alignTablesRowByRow)), e.forgetLastTabAlignment && this.root.push(new he("w:forgetLastTabAlignment", e.forgetLastTabAlignment)), e.adjustLineHeightInTable && this.root.push(new he("w:adjustLineHeightInTable", e.adjustLineHeightInTable)), e.autoSpaceLikeWord95 && this.root.push(new he("w:autoSpaceLikeWord95", e.autoSpaceLikeWord95)), e.noSpaceRaiseLower && this.root.push(new he("w:noSpaceRaiseLower", e.noSpaceRaiseLower)), e.doNotUseHTMLParagraphAutoSpacing && this.root.push(new he("w:doNotUseHTMLParagraphAutoSpacing", e.doNotUseHTMLParagraphAutoSpacing)), e.layoutRawTableWidth && this.root.push(new he("w:layoutRawTableWidth", e.layoutRawTableWidth)), e.layoutTableRowsApart && this.root.push(new he("w:layoutTableRowsApart", e.layoutTableRowsApart)), e.useWord97LineBreakRules && this.root.push(new he("w:useWord97LineBreakRules", e.useWord97LineBreakRules)), e.doNotBreakWrappedTables && this.root.push(new he("w:doNotBreakWrappedTables", e.doNotBreakWrappedTables)), e.doNotSnapToGridInCell && this.root.push(new he("w:doNotSnapToGridInCell", e.doNotSnapToGridInCell)), e.selectFieldWithFirstOrLastCharacter && this.root.push(new he("w:selectFldWithFirstOrLastChar", e.selectFieldWithFirstOrLastCharacter)), e.applyBreakingRules && this.root.push(new he("w:applyBreakingRules", e.applyBreakingRules)), e.doNotWrapTextWithPunctuation && this.root.push(new he("w:doNotWrapTextWithPunct", e.doNotWrapTextWithPunctuation)), e.doNotUseEastAsianBreakRules && this.root.push(new he("w:doNotUseEastAsianBreakRules", e.doNotUseEastAsianBreakRules)), e.useWord2002TableStyleRules && this.root.push(new he("w:useWord2002TableStyleRules", e.useWord2002TableStyleRules)), e.growAutofit && this.root.push(new he("w:growAutofit", e.growAutofit)), e.useFELayout && this.root.push(new he("w:useFELayout", e.useFELayout)), e.useNormalStyleForList && this.root.push(new he("w:useNormalStyleForList", e.useNormalStyleForList)), e.doNotUseIndentAsNumberingTabStop && this.root.push(new he("w:doNotUseIndentAsNumberingTabStop", e.doNotUseIndentAsNumberingTabStop)), e.useAlternateEastAsianLineBreakRules && this.root.push(new he("w:useAltKinsokuLineBreakRules", e.useAlternateEastAsianLineBreakRules)), e.allowSpaceOfSameStyleInTable && this.root.push(new he("w:allowSpaceOfSameStyleInTable", e.allowSpaceOfSameStyleInTable)), e.doNotSuppressIndentation && this.root.push(new he("w:doNotSuppressIndentation", e.doNotSuppressIndentation)), e.doNotAutofitConstrainedTables && this.root.push(new he("w:doNotAutofitConstrainedTables", e.doNotAutofitConstrainedTables)), e.autofitToFirstFixedWidthCell && this.root.push(new he("w:autofitToFirstFixedWidthCell", e.autofitToFirstFixedWidthCell)), e.underlineTabInNumberingList && this.root.push(new he("w:underlineTabInNumList", e.underlineTabInNumberingList)), e.displayHangulFixedWidth && this.root.push(new he("w:displayHangulFixedWidth", e.displayHangulFixedWidth)), e.splitPgBreakAndParaMark && this.root.push(new he("w:splitPgBreakAndParaMark", e.splitPgBreakAndParaMark)), e.doNotVerticallyAlignCellWithSp && this.root.push(new he("w:doNotVertAlignCellWithSp", e.doNotVerticallyAlignCellWithSp)), e.doNotBreakConstrainedForcedTable && this.root.push(new he("w:doNotBreakConstrainedForcedTable", e.doNotBreakConstrainedForcedTable)), e.ignoreVerticalAlignmentInTextboxes && this.root.push(new he("w:doNotVertAlignInTxbx", e.ignoreVerticalAlignmentInTextboxes)), e.useAnsiKerningPairs && this.root.push(new he("w:useAnsiKerningPairs", e.useAnsiKerningPairs)), e.cachedColumnBalance && this.root.push(new he("w:cachedColBalance", e.cachedColumnBalance));
  }
}, uc = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
}, hc = class extends pe {
  constructor(e) {
    var r, t, o, c, a, l, n, u;
    super("w:settings"), this.root.push(new uc({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    })), this.root.push(new he("w:displayBackgroundShape", !0)), e.trackRevisions !== void 0 && this.root.push(new he("w:trackRevisions", e.trackRevisions)), e.evenAndOddHeaders !== void 0 && this.root.push(new he("w:evenAndOddHeaders", e.evenAndOddHeaders)), e.updateFields !== void 0 && this.root.push(new he("w:updateFields", e.updateFields)), e.defaultTabStop !== void 0 && this.root.push(new zt("w:defaultTabStop", e.defaultTabStop)), ((r = e.hyphenation) === null || r === void 0 ? void 0 : r.autoHyphenation) !== void 0 && this.root.push(new he("w:autoHyphenation", e.hyphenation.autoHyphenation)), ((t = e.hyphenation) === null || t === void 0 ? void 0 : t.hyphenationZone) !== void 0 && this.root.push(new zt("w:hyphenationZone", e.hyphenation.hyphenationZone)), ((o = e.hyphenation) === null || o === void 0 ? void 0 : o.consecutiveHyphenLimit) !== void 0 && this.root.push(new zt("w:consecutiveHyphenLimit", e.hyphenation.consecutiveHyphenLimit)), ((c = e.hyphenation) === null || c === void 0 ? void 0 : c.doNotHyphenateCaps) !== void 0 && this.root.push(new he("w:doNotHyphenateCaps", e.hyphenation.doNotHyphenateCaps)), this.root.push(new cc(ye(ye({}, (a = e.compatibility) !== null && a !== void 0 ? a : {}), {}, { version: (l = (n = (u = e.compatibility) === null || u === void 0 ? void 0 : u.version) !== null && n !== void 0 ? n : e.compatibilityModeVersion) !== null && l !== void 0 ? l : 15 })));
  }
}, $i = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", { val: "w:val" });
  }
}, fc = class extends pe {
  constructor(e) {
    super("w:name"), this.root.push(new $i({ val: e }));
  }
}, dc = class extends pe {
  constructor(e) {
    super("w:uiPriority"), this.root.push(new $i({ val: Le(e) }));
  }
}, pc = class extends _e {
  constructor(...e) {
    super(...e), oe(this, "xmlKeys", {
      type: "w:type",
      styleId: "w:styleId",
      default: "w:default",
      customStyle: "w:customStyle"
    });
  }
}, qi = class extends pe {
  constructor(e, r) {
    super("w:style"), this.root.push(new pc(e)), r.name && this.root.push(new fc(r.name)), r.basedOn && this.root.push(new _t("w:basedOn", r.basedOn)), r.next && this.root.push(new _t("w:next", r.next)), r.link && this.root.push(new _t("w:link", r.link)), r.uiPriority !== void 0 && this.root.push(new dc(r.uiPriority)), r.semiHidden !== void 0 && this.root.push(new he("w:semiHidden", r.semiHidden)), r.unhideWhenUsed !== void 0 && this.root.push(new he("w:unhideWhenUsed", r.unhideWhenUsed)), r.quickFormat !== void 0 && this.root.push(new he("w:qFormat", r.quickFormat));
  }
}, Jt = class extends qi {
  constructor(e) {
    super({
      type: "paragraph",
      styleId: e.id
    }, e), oe(this, "paragraphProperties", void 0), oe(this, "runProperties", void 0), this.paragraphProperties = new dt(e.paragraph), this.runProperties = new pt(e.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties);
  }
}, Ot = class extends qi {
  constructor(e) {
    super({
      type: "character",
      styleId: e.id
    }, ye({
      uiPriority: 99,
      unhideWhenUsed: !0
    }, e)), oe(this, "runProperties", void 0), this.runProperties = new pt(e.run), this.root.push(this.runProperties);
  }
}, st = class extends Jt {
  constructor(e) {
    super(ye({
      basedOn: "Normal",
      next: "Normal",
      quickFormat: !0
    }, e));
  }
}, mc = class extends st {
  constructor(e) {
    super(ye({
      id: "Title",
      name: "Title"
    }, e));
  }
}, gc = class extends st {
  constructor(e) {
    super(ye({
      id: "Heading1",
      name: "Heading 1"
    }, e));
  }
}, vc = class extends st {
  constructor(e) {
    super(ye({
      id: "Heading2",
      name: "Heading 2"
    }, e));
  }
}, wc = class extends st {
  constructor(e) {
    super(ye({
      id: "Heading3",
      name: "Heading 3"
    }, e));
  }
}, yc = class extends st {
  constructor(e) {
    super(ye({
      id: "Heading4",
      name: "Heading 4"
    }, e));
  }
}, bc = class extends st {
  constructor(e) {
    super(ye({
      id: "Heading5",
      name: "Heading 5"
    }, e));
  }
}, xc = class extends st {
  constructor(e) {
    super(ye({
      id: "Heading6",
      name: "Heading 6"
    }, e));
  }
}, _c = class extends st {
  constructor(e) {
    super(ye({
      id: "Strong",
      name: "Strong"
    }, e));
  }
}, Ec = class extends Jt {
  constructor(e) {
    super(ye({
      id: "ListParagraph",
      name: "List Paragraph",
      basedOn: "Normal",
      quickFormat: !0
    }, e));
  }
}, kc = class extends Jt {
  constructor(e) {
    super(ye({
      id: "FootnoteText",
      name: "footnote text",
      link: "FootnoteTextChar",
      basedOn: "Normal",
      uiPriority: 99,
      semiHidden: !0,
      unhideWhenUsed: !0,
      paragraph: { spacing: {
        after: 0,
        line: 240,
        lineRule: Ct.AUTO
      } },
      run: { size: 20 }
    }, e));
  }
}, Sc = class extends Ot {
  constructor(e) {
    super(ye({
      id: "FootnoteReference",
      name: "footnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, e));
  }
}, Tc = class extends Ot {
  constructor(e) {
    super(ye({
      id: "FootnoteTextChar",
      name: "Footnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "FootnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, e));
  }
}, Ac = class extends Jt {
  constructor(e) {
    super(ye({
      id: "EndnoteText",
      name: "endnote text",
      link: "EndnoteTextChar",
      basedOn: "Normal",
      uiPriority: 99,
      semiHidden: !0,
      unhideWhenUsed: !0,
      paragraph: { spacing: {
        after: 0,
        line: 240,
        lineRule: Ct.AUTO
      } },
      run: { size: 20 }
    }, e));
  }
}, Nc = class extends Ot {
  constructor(e) {
    super(ye({
      id: "EndnoteReference",
      name: "endnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, e));
  }
}, Cc = class extends Ot {
  constructor(e) {
    super(ye({
      id: "EndnoteTextChar",
      name: "Endnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "EndnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, e));
  }
}, Rc = class extends Ot {
  constructor(e) {
    super(ye({
      id: "Hyperlink",
      name: "Hyperlink",
      basedOn: "DefaultParagraphFont",
      run: {
        color: "0563C1",
        underline: { type: Bi.SINGLE }
      }
    }, e));
  }
}, Or = class extends pe {
  constructor(e) {
    if (super("w:styles"), e.initialStyles && this.root.push(e.initialStyles), e.importedStyles) for (const r of e.importedStyles) this.root.push(r);
    if (e.paragraphStyles) for (const r of e.paragraphStyles) this.root.push(new Jt(r));
    if (e.characterStyles) for (const r of e.characterStyles) this.root.push(new Ot(r));
  }
}, Ic = class extends pe {
  constructor(e) {
    super("w:pPrDefault"), this.root.push(new dt(e));
  }
}, Oc = class extends pe {
  constructor(e) {
    super("w:rPrDefault"), this.root.push(new pt(e));
  }
}, Pc = class extends pe {
  constructor(e) {
    super("w:docDefaults"), oe(this, "runPropertiesDefaults", void 0), oe(this, "paragraphPropertiesDefaults", void 0), this.runPropertiesDefaults = new Oc(e.run), this.paragraphPropertiesDefaults = new Ic(e.paragraph), this.root.push(this.runPropertiesDefaults), this.root.push(this.paragraphPropertiesDefaults);
  }
}, Fc = class {
  /**
  * Creates new Styles based on the given XML data.
  *
  * Parses the styles XML and converts them to XmlComponent instances.
  *
  * Example content from styles.xml:
  * ```xml
  * <?xml version="1.0"?>
  * <w:styles xmlns:mc="some schema" ...>
  *   <w:style w:type="paragraph" w:styleId="Heading1">
  *     <w:name w:val="heading 1"/>
  *     ...
  *   </w:style>
  *   <w:style w:type="paragraph" w:styleId="Heading2">
  *     <w:name w:val="heading 2"/>
  *     ...
  *   </w:style>
  *   <w:docDefaults>...</w:docDefaults>
  * </w:styles>
  * ```
  *
  * @param xmlData - XML string containing styles data from styles.xml
  * @returns Styles object containing all parsed styles
  * @throws Error if styles element cannot be found in the XML
  */
  newInstance(e) {
    const r = (0, Ci.xml2js)(e, { compact: !1 });
    let t;
    for (const c of r.elements || []) c.name === "w:styles" && (t = c);
    if (t === void 0) throw new Error("can not find styles element");
    const o = t.elements || [];
    return {
      initialStyles: new Ss(t.attributes),
      importedStyles: o.map((c) => dn(c))
    };
  }
}, Pr = class {
  newInstance(e = {}) {
    var r;
    return {
      initialStyles: new br([
        "mc",
        "r",
        "w",
        "w14",
        "w15"
      ], "w14 w15"),
      importedStyles: [
        new Pc((r = e.document) !== null && r !== void 0 ? r : {}),
        new mc(ye({ run: { size: 56 } }, e.title)),
        new gc(ye({ run: {
          color: "2E74B5",
          size: 32
        } }, e.heading1)),
        new vc(ye({ run: {
          color: "2E74B5",
          size: 26
        } }, e.heading2)),
        new wc(ye({ run: {
          color: "1F4D78",
          size: 24
        } }, e.heading3)),
        new yc(ye({ run: {
          color: "2E74B5",
          italics: !0
        } }, e.heading4)),
        new bc(ye({ run: { color: "2E74B5" } }, e.heading5)),
        new xc(ye({ run: { color: "1F4D78" } }, e.heading6)),
        new _c(ye({ run: { bold: !0 } }, e.strong)),
        new Ec(e.listParagraph || {}),
        new Rc(e.hyperlink || {}),
        new Sc(e.footnoteReference || {}),
        new kc(e.footnoteText || {}),
        new Tc(e.footnoteTextChar || {}),
        new Nc(e.endnoteReference || {}),
        new Ac(e.endnoteText || {}),
        new Cc(e.endnoteTextChar || {})
      ]
    };
  }
}, Dc = class {
  constructor(e) {
    var r, t, o, c, a, l, n, u, g, E, b, I;
    if (oe(this, "currentRelationshipId", 1), oe(this, "documentWrapper", void 0), oe(this, "headers", []), oe(this, "footers", []), oe(this, "coreProperties", void 0), oe(this, "numbering", void 0), oe(this, "media", void 0), oe(this, "fileRelationships", void 0), oe(this, "footnotesWrapper", void 0), oe(this, "endnotesWrapper", void 0), oe(this, "settings", void 0), oe(this, "contentTypes", void 0), oe(this, "customProperties", void 0), oe(this, "appProperties", void 0), oe(this, "styles", void 0), oe(this, "comments", void 0), oe(
      this,
      /** Extended comment data for reply threading and resolved state (word/commentsExtended.xml). */
      "commentsExtended",
      void 0
    ), oe(this, "fontWrapper", void 0), this.coreProperties = new rl(ye(ye({}, e), {}, {
      creator: (r = e.creator) !== null && r !== void 0 ? r : "Un-named",
      revision: (t = e.revision) !== null && t !== void 0 ? t : 1,
      lastModifiedBy: (o = e.lastModifiedBy) !== null && o !== void 0 ? o : "Un-named"
    })), this.numbering = new oc(e.numbering ? e.numbering : { config: [] }), this.comments = new xo((c = e.comments) !== null && c !== void 0 ? c : { children: [] }), this.comments.ThreadData && (this.commentsExtended = new So(this.comments.ThreadData)), this.fileRelationships = new at(), this.customProperties = new ll((a = e.customProperties) !== null && a !== void 0 ? a : []), this.appProperties = new Qo(), this.footnotesWrapper = new jl(), this.endnotesWrapper = new Il(), this.contentTypes = new tl(), this.documentWrapper = new kl({ background: e.background }), this.settings = new hc({
      compatibilityModeVersion: e.compatabilityModeVersion,
      compatibility: e.compatibility,
      evenAndOddHeaders: !!e.evenAndOddHeaderAndFooters,
      trackRevisions: (l = e.features) === null || l === void 0 ? void 0 : l.trackRevisions,
      updateFields: (n = e.features) === null || n === void 0 ? void 0 : n.updateFields,
      defaultTabStop: e.defaultTabStop,
      hyphenation: {
        autoHyphenation: (u = e.hyphenation) === null || u === void 0 ? void 0 : u.autoHyphenation,
        hyphenationZone: (g = e.hyphenation) === null || g === void 0 ? void 0 : g.hyphenationZone,
        consecutiveHyphenLimit: (E = e.hyphenation) === null || E === void 0 ? void 0 : E.consecutiveHyphenLimit,
        doNotHyphenateCaps: (b = e.hyphenation) === null || b === void 0 ? void 0 : b.doNotHyphenateCaps
      }
    }), this.media = new $l(), e.externalStyles !== void 0) {
      var v;
      const m = new Pr().newInstance((v = e.styles) === null || v === void 0 ? void 0 : v.default), y = new Fc().newInstance(e.externalStyles);
      this.styles = new Or(ye(ye({}, y), {}, { importedStyles: [...m.importedStyles, ...y.importedStyles] }));
    } else if (e.styles) {
      const m = new Pr().newInstance(e.styles.default);
      this.styles = new Or(ye(ye({}, m), e.styles));
    } else {
      const m = new Pr();
      this.styles = new Or(m.newInstance());
    }
    this.addDefaultRelationships();
    for (const m of e.sections) this.addSection(m);
    if (e.footnotes) for (const m in e.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(m), e.footnotes[m].children);
    if (e.endnotes) for (const m in e.endnotes) this.endnotesWrapper.View.createEndnote(parseFloat(m), e.endnotes[m].children);
    this.fontWrapper = new ji((I = e.fonts) !== null && I !== void 0 ? I : []);
  }
  addSection({ headers: e = {}, footers: r = {}, children: t, properties: o }) {
    this.documentWrapper.View.Body.addSection(ye(ye({}, o), {}, {
      headerWrapperGroup: {
        default: e.default ? this.createHeader(e.default) : void 0,
        first: e.first ? this.createHeader(e.first) : void 0,
        even: e.even ? this.createHeader(e.even) : void 0
      },
      footerWrapperGroup: {
        default: r.default ? this.createFooter(r.default) : void 0,
        first: r.first ? this.createFooter(r.first) : void 0,
        even: r.even ? this.createFooter(r.even) : void 0
      }
    }));
    for (const c of t) this.documentWrapper.View.add(c);
  }
  createHeader(e) {
    const r = new Hl(this.media, this.currentRelationshipId++);
    for (const t of e.options.children) r.add(t);
    return this.addHeaderToDocument(r), r;
  }
  createFooter(e) {
    const r = new Fl(this.media, this.currentRelationshipId++);
    for (const t of e.options.children) r.add(t);
    return this.addFooterToDocument(r), r;
  }
  addHeaderToDocument(e, r = Et.DEFAULT) {
    this.headers.push({
      header: e,
      type: r
    }), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`), this.contentTypes.addHeader(this.headers.length);
  }
  addFooterToDocument(e, r = Et.DEFAULT) {
    this.footers.push({
      footer: e,
      type: r
    }), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`), this.contentTypes.addFooter(this.footers.length);
  }
  addDefaultRelationships() {
    this.fileRelationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", "word/document.xml"), this.fileRelationships.addRelationship(2, "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml"), this.fileRelationships.addRelationship(3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", "docProps/app.xml"), this.fileRelationships.addRelationship(4, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties", "docProps/custom.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", "styles.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", "numbering.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", "footnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes", "endnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", "settings.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", "comments.xml"), this.commentsExtended && (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2011/relationships/commentsExtended", "commentsExtended.xml"), this.contentTypes.addCommentsExtended());
  }
  get Document() {
    return this.documentWrapper;
  }
  get Styles() {
    return this.styles;
  }
  get CoreProperties() {
    return this.coreProperties;
  }
  get Numbering() {
    return this.numbering;
  }
  get Media() {
    return this.media;
  }
  get FileRelationships() {
    return this.fileRelationships;
  }
  get Headers() {
    return this.headers.map((e) => e.header);
  }
  get Footers() {
    return this.footers.map((e) => e.footer);
  }
  get ContentTypes() {
    return this.contentTypes;
  }
  get CustomProperties() {
    return this.customProperties;
  }
  get AppProperties() {
    return this.appProperties;
  }
  get FootNotes() {
    return this.footnotesWrapper;
  }
  get Endnotes() {
    return this.endnotesWrapper;
  }
  get Settings() {
    return this.settings;
  }
  get Comments() {
    return this.comments;
  }
  /** Extended comments part for reply threading. Undefined when no comment threads exist. */
  get CommentsExtended() {
    return this.commentsExtended;
  }
  get FontTable() {
    return this.fontWrapper;
  }
}, Bc = class {
  constructor(e = { children: [] }) {
    oe(this, "options", void 0), this.options = e;
  }
}, Lc = /* @__PURE__ */ fe(((e, r) => {
  Rt(), it();
  /*!
  
  JSZip v3.10.1 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  */
  (function(t) {
    typeof e == "object" && typeof r < "u" ? r.exports = t() : typeof define == "function" && define.amd ? define([], t) : (typeof window < "u" ? window : typeof Be < "u" ? Be : typeof self < "u" ? self : this).JSZip = t();
  })(function() {
    return (function t(o, c, a) {
      function l(g, E) {
        if (!c[g]) {
          if (!o[g]) {
            var b = typeof tr == "function" && tr;
            if (!E && b) return b(g, !0);
            if (n) return n(g, !0);
            var I = /* @__PURE__ */ new Error("Cannot find module '" + g + "'");
            throw I.code = "MODULE_NOT_FOUND", I;
          }
          var v = c[g] = { exports: {} };
          o[g][0].call(v.exports, function(m) {
            var y = o[g][1][m];
            return l(y || m);
          }, v, v.exports, t, o, c, a);
        }
        return c[g].exports;
      }
      for (var n = typeof tr == "function" && tr, u = 0; u < a.length; u++) l(a[u]);
      return l;
    })({
      1: [function(t, o, c) {
        var a = t("./utils"), l = t("./support"), n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        c.encode = function(u) {
          for (var g, E, b, I, v, m, y, T = [], R = 0, _ = u.length, k = _, A = a.getTypeOf(u) !== "string"; R < u.length; ) k = _ - R, b = A ? (g = u[R++], E = R < _ ? u[R++] : 0, R < _ ? u[R++] : 0) : (g = u.charCodeAt(R++), E = R < _ ? u.charCodeAt(R++) : 0, R < _ ? u.charCodeAt(R++) : 0), I = g >> 2, v = (3 & g) << 4 | E >> 4, m = 1 < k ? (15 & E) << 2 | b >> 6 : 64, y = 2 < k ? 63 & b : 64, T.push(n.charAt(I) + n.charAt(v) + n.charAt(m) + n.charAt(y));
          return T.join("");
        }, c.decode = function(u) {
          var g, E, b, I, v, m, y = 0, T = 0, R = "data:";
          if (u.substr(0, R.length) === R) throw new Error("Invalid base64 input, it looks like a data url.");
          var _, k = 3 * (u = u.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
          if (u.charAt(u.length - 1) === n.charAt(64) && k--, u.charAt(u.length - 2) === n.charAt(64) && k--, k % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
          for (_ = l.uint8array ? new Uint8Array(0 | k) : new Array(0 | k); y < u.length; ) g = n.indexOf(u.charAt(y++)) << 2 | (I = n.indexOf(u.charAt(y++))) >> 4, E = (15 & I) << 4 | (v = n.indexOf(u.charAt(y++))) >> 2, b = (3 & v) << 6 | (m = n.indexOf(u.charAt(y++))), _[T++] = g, v !== 64 && (_[T++] = E), m !== 64 && (_[T++] = b);
          return _;
        };
      }, {
        "./support": 30,
        "./utils": 32
      }],
      2: [function(t, o, c) {
        var a = t("./external"), l = t("./stream/DataWorker"), n = t("./stream/Crc32Probe"), u = t("./stream/DataLengthProbe");
        function g(E, b, I, v, m) {
          this.compressedSize = E, this.uncompressedSize = b, this.crc32 = I, this.compression = v, this.compressedContent = m;
        }
        g.prototype = {
          getContentWorker: function() {
            var E = new l(a.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new u("data_length")), b = this;
            return E.on("end", function() {
              if (this.streamInfo.data_length !== b.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
            }), E;
          },
          getCompressedWorker: function() {
            return new l(a.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
          }
        }, g.createWorkerFrom = function(E, b, I) {
          return E.pipe(new n()).pipe(new u("uncompressedSize")).pipe(b.compressWorker(I)).pipe(new u("compressedSize")).withStreamInfo("compression", b);
        }, o.exports = g;
      }, {
        "./external": 6,
        "./stream/Crc32Probe": 25,
        "./stream/DataLengthProbe": 26,
        "./stream/DataWorker": 27
      }],
      3: [function(t, o, c) {
        var a = t("./stream/GenericWorker");
        c.STORE = {
          magic: "\0\0",
          compressWorker: function() {
            return new a("STORE compression");
          },
          uncompressWorker: function() {
            return new a("STORE decompression");
          }
        }, c.DEFLATE = t("./flate");
      }, {
        "./flate": 7,
        "./stream/GenericWorker": 28
      }],
      4: [function(t, o, c) {
        var a = t("./utils"), l = (function() {
          for (var n, u = [], g = 0; g < 256; g++) {
            n = g;
            for (var E = 0; E < 8; E++) n = 1 & n ? 3988292384 ^ n >>> 1 : n >>> 1;
            u[g] = n;
          }
          return u;
        })();
        o.exports = function(n, u) {
          return n !== void 0 && n.length ? a.getTypeOf(n) !== "string" ? (function(g, E, b, I) {
            var v = l, m = I + b;
            g ^= -1;
            for (var y = I; y < m; y++) g = g >>> 8 ^ v[255 & (g ^ E[y])];
            return -1 ^ g;
          })(0 | u, n, n.length, 0) : (function(g, E, b, I) {
            var v = l, m = I + b;
            g ^= -1;
            for (var y = I; y < m; y++) g = g >>> 8 ^ v[255 & (g ^ E.charCodeAt(y))];
            return -1 ^ g;
          })(0 | u, n, n.length, 0) : 0;
        };
      }, { "./utils": 32 }],
      5: [function(t, o, c) {
        c.base64 = !1, c.binary = !1, c.dir = !1, c.createFolders = !0, c.date = null, c.compression = null, c.compressionOptions = null, c.comment = null, c.unixPermissions = null, c.dosPermissions = null;
      }, {}],
      6: [function(t, o, c) {
        var a = null;
        a = typeof Promise < "u" ? Promise : t("lie"), o.exports = { Promise: a };
      }, { lie: 37 }],
      7: [function(t, o, c) {
        var a = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u", l = t("pako"), n = t("./utils"), u = t("./stream/GenericWorker"), g = a ? "uint8array" : "array";
        function E(b, I) {
          u.call(this, "FlateWorker/" + b), this._pako = null, this._pakoAction = b, this._pakoOptions = I, this.meta = {};
        }
        c.magic = "\b\0", n.inherits(E, u), E.prototype.processChunk = function(b) {
          this.meta = b.meta, this._pako === null && this._createPako(), this._pako.push(n.transformTo(g, b.data), !1);
        }, E.prototype.flush = function() {
          u.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0);
        }, E.prototype.cleanUp = function() {
          u.prototype.cleanUp.call(this), this._pako = null;
        }, E.prototype._createPako = function() {
          this._pako = new l[this._pakoAction]({
            raw: !0,
            level: this._pakoOptions.level || -1
          });
          var b = this;
          this._pako.onData = function(I) {
            b.push({
              data: I,
              meta: b.meta
            });
          };
        }, c.compressWorker = function(b) {
          return new E("Deflate", b);
        }, c.uncompressWorker = function() {
          return new E("Inflate", {});
        };
      }, {
        "./stream/GenericWorker": 28,
        "./utils": 32,
        pako: 38
      }],
      8: [function(t, o, c) {
        function a(v, m) {
          var y, T = "";
          for (y = 0; y < m; y++) T += String.fromCharCode(255 & v), v >>>= 8;
          return T;
        }
        function l(v, m, y, T, R, _) {
          var k, A, x = v.file, p = v.compression, P = _ !== g.utf8encode, U = n.transformTo("string", _(x.name)), N = n.transformTo("string", g.utf8encode(x.name)), G = x.comment, Z = n.transformTo("string", _(G)), O = n.transformTo("string", g.utf8encode(G)), H = N.length !== x.name.length, w = O.length !== G.length, $ = "", ee = "", X = "", le = x.dir, J = x.date, te = {
            crc32: 0,
            compressedSize: 0,
            uncompressedSize: 0
          };
          m && !y || (te.crc32 = v.crc32, te.compressedSize = v.compressedSize, te.uncompressedSize = v.uncompressedSize);
          var V = 0;
          m && (V |= 8), P || !H && !w || (V |= 2048);
          var F = 0, Y = 0;
          le && (F |= 16), R === "UNIX" ? (Y = 798, F |= (function(ne, me) {
            var S = ne;
            return ne || (S = me ? 16893 : 33204), (65535 & S) << 16;
          })(x.unixPermissions, le)) : (Y = 20, F |= (function(ne) {
            return 63 & (ne || 0);
          })(x.dosPermissions)), k = J.getUTCHours(), k <<= 6, k |= J.getUTCMinutes(), k <<= 5, k |= J.getUTCSeconds() / 2, A = J.getUTCFullYear() - 1980, A <<= 4, A |= J.getUTCMonth() + 1, A <<= 5, A |= J.getUTCDate(), H && (ee = a(1, 1) + a(E(U), 4) + N, $ += "up" + a(ee.length, 2) + ee), w && (X = a(1, 1) + a(E(Z), 4) + O, $ += "uc" + a(X.length, 2) + X);
          var Q = "";
          return Q += `
\0`, Q += a(V, 2), Q += p.magic, Q += a(k, 2), Q += a(A, 2), Q += a(te.crc32, 4), Q += a(te.compressedSize, 4), Q += a(te.uncompressedSize, 4), Q += a(U.length, 2), Q += a($.length, 2), {
            fileRecord: b.LOCAL_FILE_HEADER + Q + U + $,
            dirRecord: b.CENTRAL_FILE_HEADER + a(Y, 2) + Q + a(Z.length, 2) + "\0\0\0\0" + a(F, 4) + a(T, 4) + U + $ + Z
          };
        }
        var n = t("../utils"), u = t("../stream/GenericWorker"), g = t("../utf8"), E = t("../crc32"), b = t("../signature");
        function I(v, m, y, T) {
          u.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = m, this.zipPlatform = y, this.encodeFileName = T, this.streamFiles = v, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
        }
        n.inherits(I, u), I.prototype.push = function(v) {
          var m = v.meta.percent || 0, y = this.entriesCount, T = this._sources.length;
          this.accumulate ? this.contentBuffer.push(v) : (this.bytesWritten += v.data.length, u.prototype.push.call(this, {
            data: v.data,
            meta: {
              currentFile: this.currentFile,
              percent: y ? (m + 100 * (y - T - 1)) / y : 100
            }
          }));
        }, I.prototype.openedSource = function(v) {
          this.currentSourceOffset = this.bytesWritten, this.currentFile = v.file.name;
          var m = this.streamFiles && !v.file.dir;
          if (m) {
            var y = l(v, m, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            this.push({
              data: y.fileRecord,
              meta: { percent: 0 }
            });
          } else this.accumulate = !0;
        }, I.prototype.closedSource = function(v) {
          this.accumulate = !1;
          var m = this.streamFiles && !v.file.dir, y = l(v, m, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          if (this.dirRecords.push(y.dirRecord), m) this.push({
            data: (function(T) {
              return b.DATA_DESCRIPTOR + a(T.crc32, 4) + a(T.compressedSize, 4) + a(T.uncompressedSize, 4);
            })(v),
            meta: { percent: 100 }
          });
          else for (this.push({
            data: y.fileRecord,
            meta: { percent: 0 }
          }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
          this.currentFile = null;
        }, I.prototype.flush = function() {
          for (var v = this.bytesWritten, m = 0; m < this.dirRecords.length; m++) this.push({
            data: this.dirRecords[m],
            meta: { percent: 100 }
          });
          var y = this.bytesWritten - v, T = (function(R, _, k, A, x) {
            var p = n.transformTo("string", x(A));
            return b.CENTRAL_DIRECTORY_END + "\0\0\0\0" + a(R, 2) + a(R, 2) + a(_, 4) + a(k, 4) + a(p.length, 2) + p;
          })(this.dirRecords.length, y, v, this.zipComment, this.encodeFileName);
          this.push({
            data: T,
            meta: { percent: 100 }
          });
        }, I.prototype.prepareNextSource = function() {
          this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
        }, I.prototype.registerPrevious = function(v) {
          this._sources.push(v);
          var m = this;
          return v.on("data", function(y) {
            m.processChunk(y);
          }), v.on("end", function() {
            m.closedSource(m.previous.streamInfo), m._sources.length ? m.prepareNextSource() : m.end();
          }), v.on("error", function(y) {
            m.error(y);
          }), this;
        }, I.prototype.resume = function() {
          return !!u.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0));
        }, I.prototype.error = function(v) {
          var m = this._sources;
          if (!u.prototype.error.call(this, v)) return !1;
          for (var y = 0; y < m.length; y++) try {
            m[y].error(v);
          } catch {
          }
          return !0;
        }, I.prototype.lock = function() {
          u.prototype.lock.call(this);
          for (var v = this._sources, m = 0; m < v.length; m++) v[m].lock();
        }, o.exports = I;
      }, {
        "../crc32": 4,
        "../signature": 23,
        "../stream/GenericWorker": 28,
        "../utf8": 31,
        "../utils": 32
      }],
      9: [function(t, o, c) {
        var a = t("../compressions"), l = t("./ZipFileWorker");
        c.generateWorker = function(n, u, g) {
          var E = new l(u.streamFiles, g, u.platform, u.encodeFileName), b = 0;
          try {
            n.forEach(function(I, v) {
              b++;
              var m = (function(_, k) {
                var A = _ || k, x = a[A];
                if (!x) throw new Error(A + " is not a valid compression method !");
                return x;
              })(v.options.compression, u.compression), y = v.options.compressionOptions || u.compressionOptions || {}, T = v.dir, R = v.date;
              v._compressWorker(m, y).withStreamInfo("file", {
                name: I,
                dir: T,
                date: R,
                comment: v.comment || "",
                unixPermissions: v.unixPermissions,
                dosPermissions: v.dosPermissions
              }).pipe(E);
            }), E.entriesCount = b;
          } catch (I) {
            E.error(I);
          }
          return E;
        };
      }, {
        "../compressions": 3,
        "./ZipFileWorker": 8
      }],
      10: [function(t, o, c) {
        function a() {
          if (!(this instanceof a)) return new a();
          if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
          this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
            var l = new a();
            for (var n in this) typeof this[n] != "function" && (l[n] = this[n]);
            return l;
          };
        }
        (a.prototype = t("./object")).loadAsync = t("./load"), a.support = t("./support"), a.defaults = t("./defaults"), a.version = "3.10.1", a.loadAsync = function(l, n) {
          return new a().loadAsync(l, n);
        }, a.external = t("./external"), o.exports = a;
      }, {
        "./defaults": 5,
        "./external": 6,
        "./load": 11,
        "./object": 15,
        "./support": 30
      }],
      11: [function(t, o, c) {
        var a = t("./utils"), l = t("./external"), n = t("./utf8"), u = t("./zipEntries"), g = t("./stream/Crc32Probe"), E = t("./nodejsUtils");
        function b(I) {
          return new l.Promise(function(v, m) {
            var y = I.decompressed.getContentWorker().pipe(new g());
            y.on("error", function(T) {
              m(T);
            }).on("end", function() {
              y.streamInfo.crc32 !== I.decompressed.crc32 ? m(/* @__PURE__ */ new Error("Corrupted zip : CRC32 mismatch")) : v();
            }).resume();
          });
        }
        o.exports = function(I, v) {
          var m = this;
          return v = a.extend(v || {}, {
            base64: !1,
            checkCRC32: !1,
            optimizedBinaryString: !1,
            createFolders: !1,
            decodeFileName: n.utf8decode
          }), E.isNode && E.isStream(I) ? l.Promise.reject(/* @__PURE__ */ new Error("JSZip can't accept a stream when loading a zip file.")) : a.prepareContent("the loaded zip file", I, !0, v.optimizedBinaryString, v.base64).then(function(y) {
            var T = new u(v);
            return T.load(y), T;
          }).then(function(y) {
            var T = [l.Promise.resolve(y)], R = y.files;
            if (v.checkCRC32) for (var _ = 0; _ < R.length; _++) T.push(b(R[_]));
            return l.Promise.all(T);
          }).then(function(y) {
            for (var T = y.shift(), R = T.files, _ = 0; _ < R.length; _++) {
              var k = R[_], A = k.fileNameStr, x = a.resolve(k.fileNameStr);
              m.file(x, k.decompressed, {
                binary: !0,
                optimizedBinaryString: !0,
                date: k.date,
                dir: k.dir,
                comment: k.fileCommentStr.length ? k.fileCommentStr : null,
                unixPermissions: k.unixPermissions,
                dosPermissions: k.dosPermissions,
                createFolders: v.createFolders
              }), k.dir || (m.file(x).unsafeOriginalName = A);
            }
            return T.zipComment.length && (m.comment = T.zipComment), m;
          });
        };
      }, {
        "./external": 6,
        "./nodejsUtils": 14,
        "./stream/Crc32Probe": 25,
        "./utf8": 31,
        "./utils": 32,
        "./zipEntries": 33
      }],
      12: [function(t, o, c) {
        var a = t("../utils"), l = t("../stream/GenericWorker");
        function n(u, g) {
          l.call(this, "Nodejs stream input adapter for " + u), this._upstreamEnded = !1, this._bindStream(g);
        }
        a.inherits(n, l), n.prototype._bindStream = function(u) {
          var g = this;
          (this._stream = u).pause(), u.on("data", function(E) {
            g.push({
              data: E,
              meta: { percent: 0 }
            });
          }).on("error", function(E) {
            g.isPaused ? this.generatedError = E : g.error(E);
          }).on("end", function() {
            g.isPaused ? g._upstreamEnded = !0 : g.end();
          });
        }, n.prototype.pause = function() {
          return !!l.prototype.pause.call(this) && (this._stream.pause(), !0);
        }, n.prototype.resume = function() {
          return !!l.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
        }, o.exports = n;
      }, {
        "../stream/GenericWorker": 28,
        "../utils": 32
      }],
      13: [function(t, o, c) {
        var a = t("readable-stream").Readable;
        function l(n, u, g) {
          a.call(this, u), this._helper = n;
          var E = this;
          n.on("data", function(b, I) {
            E.push(b) || E._helper.pause(), g && g(I);
          }).on("error", function(b) {
            E.emit("error", b);
          }).on("end", function() {
            E.push(null);
          });
        }
        t("../utils").inherits(l, a), l.prototype._read = function() {
          this._helper.resume();
        }, o.exports = l;
      }, {
        "../utils": 32,
        "readable-stream": 16
      }],
      14: [function(t, o, c) {
        o.exports = {
          isNode: typeof Buffer < "u",
          newBufferFrom: function(a, l) {
            if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(a, l);
            if (typeof a == "number") throw new Error('The "data" argument must not be a number');
            return new Buffer(a, l);
          },
          allocBuffer: function(a) {
            if (Buffer.alloc) return Buffer.alloc(a);
            var l = new Buffer(a);
            return l.fill(0), l;
          },
          isBuffer: function(a) {
            return Buffer.isBuffer(a);
          },
          isStream: function(a) {
            return a && typeof a.on == "function" && typeof a.pause == "function" && typeof a.resume == "function";
          }
        };
      }, {}],
      15: [function(t, o, c) {
        function a(A, x, p) {
          var P, U = n.getTypeOf(x), N = n.extend(p || {}, E);
          N.date = N.date || /* @__PURE__ */ new Date(), N.compression !== null && (N.compression = N.compression.toUpperCase()), typeof N.unixPermissions == "string" && (N.unixPermissions = parseInt(N.unixPermissions, 8)), N.unixPermissions && 16384 & N.unixPermissions && (N.dir = !0), N.dosPermissions && 16 & N.dosPermissions && (N.dir = !0), N.dir && (A = R(A)), N.createFolders && (P = T(A)) && _.call(this, P, !0);
          var G = U === "string" && N.binary === !1 && N.base64 === !1;
          p && p.binary !== void 0 || (N.binary = !G), (x instanceof b && x.uncompressedSize === 0 || N.dir || !x || x.length === 0) && (N.base64 = !1, N.binary = !0, x = "", N.compression = "STORE", U = "string");
          var Z = null;
          Z = x instanceof b || x instanceof u ? x : m.isNode && m.isStream(x) ? new y(A, x) : n.prepareContent(A, x, N.binary, N.optimizedBinaryString, N.base64);
          var O = new I(A, Z, N);
          this.files[A] = O;
        }
        var l = t("./utf8"), n = t("./utils"), u = t("./stream/GenericWorker"), g = t("./stream/StreamHelper"), E = t("./defaults"), b = t("./compressedObject"), I = t("./zipObject"), v = t("./generate"), m = t("./nodejsUtils"), y = t("./nodejs/NodejsStreamInputAdapter"), T = function(A) {
          A.slice(-1) === "/" && (A = A.substring(0, A.length - 1));
          var x = A.lastIndexOf("/");
          return 0 < x ? A.substring(0, x) : "";
        }, R = function(A) {
          return A.slice(-1) !== "/" && (A += "/"), A;
        }, _ = function(A, x) {
          return x = x !== void 0 ? x : E.createFolders, A = R(A), this.files[A] || a.call(this, A, null, {
            dir: !0,
            createFolders: x
          }), this.files[A];
        };
        function k(A) {
          return Object.prototype.toString.call(A) === "[object RegExp]";
        }
        o.exports = {
          load: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          forEach: function(A) {
            var x, p, P;
            for (x in this.files) P = this.files[x], (p = x.slice(this.root.length, x.length)) && x.slice(0, this.root.length) === this.root && A(p, P);
          },
          filter: function(A) {
            var x = [];
            return this.forEach(function(p, P) {
              A(p, P) && x.push(P);
            }), x;
          },
          file: function(A, x, p) {
            if (arguments.length !== 1) return A = this.root + A, a.call(this, A, x, p), this;
            if (k(A)) {
              var P = A;
              return this.filter(function(N, G) {
                return !G.dir && P.test(N);
              });
            }
            var U = this.files[this.root + A];
            return U && !U.dir ? U : null;
          },
          folder: function(A) {
            if (!A) return this;
            if (k(A)) return this.filter(function(U, N) {
              return N.dir && A.test(U);
            });
            var x = this.root + A, p = _.call(this, x), P = this.clone();
            return P.root = p.name, P;
          },
          remove: function(A) {
            A = this.root + A;
            var x = this.files[A];
            if (x || (A.slice(-1) !== "/" && (A += "/"), x = this.files[A]), x && !x.dir) delete this.files[A];
            else for (var p = this.filter(function(U, N) {
              return N.name.slice(0, A.length) === A;
            }), P = 0; P < p.length; P++) delete this.files[p[P].name];
            return this;
          },
          generate: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          generateInternalStream: function(A) {
            var x, p = {};
            try {
              if ((p = n.extend(A || {}, {
                streamFiles: !1,
                compression: "STORE",
                compressionOptions: null,
                type: "",
                platform: "DOS",
                comment: null,
                mimeType: "application/zip",
                encodeFileName: l.utf8encode
              })).type = p.type.toLowerCase(), p.compression = p.compression.toUpperCase(), p.type === "binarystring" && (p.type = "string"), !p.type) throw new Error("No output type specified.");
              n.checkSupport(p.type), p.platform !== "darwin" && p.platform !== "freebsd" && p.platform !== "linux" && p.platform !== "sunos" || (p.platform = "UNIX"), p.platform === "win32" && (p.platform = "DOS");
              var P = p.comment || this.comment || "";
              x = v.generateWorker(this, p, P);
            } catch (U) {
              (x = new u("error")).error(U);
            }
            return new g(x, p.type || "string", p.mimeType);
          },
          generateAsync: function(A, x) {
            return this.generateInternalStream(A).accumulate(x);
          },
          generateNodeStream: function(A, x) {
            return (A = A || {}).type || (A.type = "nodebuffer"), this.generateInternalStream(A).toNodejsStream(x);
          }
        };
      }, {
        "./compressedObject": 2,
        "./defaults": 5,
        "./generate": 9,
        "./nodejs/NodejsStreamInputAdapter": 12,
        "./nodejsUtils": 14,
        "./stream/GenericWorker": 28,
        "./stream/StreamHelper": 29,
        "./utf8": 31,
        "./utils": 32,
        "./zipObject": 35
      }],
      16: [function(t, o, c) {
        o.exports = t("stream");
      }, { stream: void 0 }],
      17: [function(t, o, c) {
        var a = t("./DataReader");
        function l(n) {
          a.call(this, n);
          for (var u = 0; u < this.data.length; u++) n[u] = 255 & n[u];
        }
        t("../utils").inherits(l, a), l.prototype.byteAt = function(n) {
          return this.data[this.zero + n];
        }, l.prototype.lastIndexOfSignature = function(n) {
          for (var u = n.charCodeAt(0), g = n.charCodeAt(1), E = n.charCodeAt(2), b = n.charCodeAt(3), I = this.length - 4; 0 <= I; --I) if (this.data[I] === u && this.data[I + 1] === g && this.data[I + 2] === E && this.data[I + 3] === b) return I - this.zero;
          return -1;
        }, l.prototype.readAndCheckSignature = function(n) {
          var u = n.charCodeAt(0), g = n.charCodeAt(1), E = n.charCodeAt(2), b = n.charCodeAt(3), I = this.readData(4);
          return u === I[0] && g === I[1] && E === I[2] && b === I[3];
        }, l.prototype.readData = function(n) {
          if (this.checkOffset(n), n === 0) return [];
          var u = this.data.slice(this.zero + this.index, this.zero + this.index + n);
          return this.index += n, u;
        }, o.exports = l;
      }, {
        "../utils": 32,
        "./DataReader": 18
      }],
      18: [function(t, o, c) {
        var a = t("../utils");
        function l(n) {
          this.data = n, this.length = n.length, this.index = 0, this.zero = 0;
        }
        l.prototype = {
          checkOffset: function(n) {
            this.checkIndex(this.index + n);
          },
          checkIndex: function(n) {
            if (this.length < this.zero + n || n < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + n + "). Corrupted zip ?");
          },
          setIndex: function(n) {
            this.checkIndex(n), this.index = n;
          },
          skip: function(n) {
            this.setIndex(this.index + n);
          },
          byteAt: function() {
          },
          readInt: function(n) {
            var u, g = 0;
            for (this.checkOffset(n), u = this.index + n - 1; u >= this.index; u--) g = (g << 8) + this.byteAt(u);
            return this.index += n, g;
          },
          readString: function(n) {
            return a.transformTo("string", this.readData(n));
          },
          readData: function() {
          },
          lastIndexOfSignature: function() {
          },
          readAndCheckSignature: function() {
          },
          readDate: function() {
            var n = this.readInt(4);
            return new Date(Date.UTC(1980 + (n >> 25 & 127), (n >> 21 & 15) - 1, n >> 16 & 31, n >> 11 & 31, n >> 5 & 63, (31 & n) << 1));
          }
        }, o.exports = l;
      }, { "../utils": 32 }],
      19: [function(t, o, c) {
        var a = t("./Uint8ArrayReader");
        function l(n) {
          a.call(this, n);
        }
        t("../utils").inherits(l, a), l.prototype.readData = function(n) {
          this.checkOffset(n);
          var u = this.data.slice(this.zero + this.index, this.zero + this.index + n);
          return this.index += n, u;
        }, o.exports = l;
      }, {
        "../utils": 32,
        "./Uint8ArrayReader": 21
      }],
      20: [function(t, o, c) {
        var a = t("./DataReader");
        function l(n) {
          a.call(this, n);
        }
        t("../utils").inherits(l, a), l.prototype.byteAt = function(n) {
          return this.data.charCodeAt(this.zero + n);
        }, l.prototype.lastIndexOfSignature = function(n) {
          return this.data.lastIndexOf(n) - this.zero;
        }, l.prototype.readAndCheckSignature = function(n) {
          return n === this.readData(4);
        }, l.prototype.readData = function(n) {
          this.checkOffset(n);
          var u = this.data.slice(this.zero + this.index, this.zero + this.index + n);
          return this.index += n, u;
        }, o.exports = l;
      }, {
        "../utils": 32,
        "./DataReader": 18
      }],
      21: [function(t, o, c) {
        var a = t("./ArrayReader");
        function l(n) {
          a.call(this, n);
        }
        t("../utils").inherits(l, a), l.prototype.readData = function(n) {
          if (this.checkOffset(n), n === 0) return new Uint8Array(0);
          var u = this.data.subarray(this.zero + this.index, this.zero + this.index + n);
          return this.index += n, u;
        }, o.exports = l;
      }, {
        "../utils": 32,
        "./ArrayReader": 17
      }],
      22: [function(t, o, c) {
        var a = t("../utils"), l = t("../support"), n = t("./ArrayReader"), u = t("./StringReader"), g = t("./NodeBufferReader"), E = t("./Uint8ArrayReader");
        o.exports = function(b) {
          var I = a.getTypeOf(b);
          return a.checkSupport(I), I !== "string" || l.uint8array ? I === "nodebuffer" ? new g(b) : l.uint8array ? new E(a.transformTo("uint8array", b)) : new n(a.transformTo("array", b)) : new u(b);
        };
      }, {
        "../support": 30,
        "../utils": 32,
        "./ArrayReader": 17,
        "./NodeBufferReader": 19,
        "./StringReader": 20,
        "./Uint8ArrayReader": 21
      }],
      23: [function(t, o, c) {
        c.LOCAL_FILE_HEADER = "PK", c.CENTRAL_FILE_HEADER = "PK", c.CENTRAL_DIRECTORY_END = "PK", c.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", c.ZIP64_CENTRAL_DIRECTORY_END = "PK", c.DATA_DESCRIPTOR = "PK\x07\b";
      }, {}],
      24: [function(t, o, c) {
        var a = t("./GenericWorker"), l = t("../utils");
        function n(u) {
          a.call(this, "ConvertWorker to " + u), this.destType = u;
        }
        l.inherits(n, a), n.prototype.processChunk = function(u) {
          this.push({
            data: l.transformTo(this.destType, u.data),
            meta: u.meta
          });
        }, o.exports = n;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      25: [function(t, o, c) {
        var a = t("./GenericWorker"), l = t("../crc32");
        function n() {
          a.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
        }
        t("../utils").inherits(n, a), n.prototype.processChunk = function(u) {
          this.streamInfo.crc32 = l(u.data, this.streamInfo.crc32 || 0), this.push(u);
        }, o.exports = n;
      }, {
        "../crc32": 4,
        "../utils": 32,
        "./GenericWorker": 28
      }],
      26: [function(t, o, c) {
        var a = t("../utils"), l = t("./GenericWorker");
        function n(u) {
          l.call(this, "DataLengthProbe for " + u), this.propName = u, this.withStreamInfo(u, 0);
        }
        a.inherits(n, l), n.prototype.processChunk = function(u) {
          if (u) {
            var g = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = g + u.data.length;
          }
          l.prototype.processChunk.call(this, u);
        }, o.exports = n;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      27: [function(t, o, c) {
        var a = t("../utils"), l = t("./GenericWorker");
        function n(u) {
          l.call(this, "DataWorker");
          var g = this;
          this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, u.then(function(E) {
            g.dataIsReady = !0, g.data = E, g.max = E && E.length || 0, g.type = a.getTypeOf(E), g.isPaused || g._tickAndRepeat();
          }, function(E) {
            g.error(E);
          });
        }
        a.inherits(n, l), n.prototype.cleanUp = function() {
          l.prototype.cleanUp.call(this), this.data = null;
        }, n.prototype.resume = function() {
          return !!l.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, a.delay(this._tickAndRepeat, [], this)), !0);
        }, n.prototype._tickAndRepeat = function() {
          this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (a.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
        }, n.prototype._tick = function() {
          if (this.isPaused || this.isFinished) return !1;
          var u = null, g = Math.min(this.max, this.index + 16384);
          if (this.index >= this.max) return this.end();
          switch (this.type) {
            case "string":
              u = this.data.substring(this.index, g);
              break;
            case "uint8array":
              u = this.data.subarray(this.index, g);
              break;
            case "array":
            case "nodebuffer":
              u = this.data.slice(this.index, g);
          }
          return this.index = g, this.push({
            data: u,
            meta: { percent: this.max ? this.index / this.max * 100 : 0 }
          });
        }, o.exports = n;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      28: [function(t, o, c) {
        function a(l) {
          this.name = l || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = {
            data: [],
            end: [],
            error: []
          }, this.previous = null;
        }
        a.prototype = {
          push: function(l) {
            this.emit("data", l);
          },
          end: function() {
            if (this.isFinished) return !1;
            this.flush();
            try {
              this.emit("end"), this.cleanUp(), this.isFinished = !0;
            } catch (l) {
              this.emit("error", l);
            }
            return !0;
          },
          error: function(l) {
            return !this.isFinished && (this.isPaused ? this.generatedError = l : (this.isFinished = !0, this.emit("error", l), this.previous && this.previous.error(l), this.cleanUp()), !0);
          },
          on: function(l, n) {
            return this._listeners[l].push(n), this;
          },
          cleanUp: function() {
            this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
          },
          emit: function(l, n) {
            if (this._listeners[l]) for (var u = 0; u < this._listeners[l].length; u++) this._listeners[l][u].call(this, n);
          },
          pipe: function(l) {
            return l.registerPrevious(this);
          },
          registerPrevious: function(l) {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.streamInfo = l.streamInfo, this.mergeStreamInfo(), this.previous = l;
            var n = this;
            return l.on("data", function(u) {
              n.processChunk(u);
            }), l.on("end", function() {
              n.end();
            }), l.on("error", function(u) {
              n.error(u);
            }), this;
          },
          pause: function() {
            return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0);
          },
          resume: function() {
            if (!this.isPaused || this.isFinished) return !1;
            var l = this.isPaused = !1;
            return this.generatedError && (this.error(this.generatedError), l = !0), this.previous && this.previous.resume(), !l;
          },
          flush: function() {
          },
          processChunk: function(l) {
            this.push(l);
          },
          withStreamInfo: function(l, n) {
            return this.extraStreamInfo[l] = n, this.mergeStreamInfo(), this;
          },
          mergeStreamInfo: function() {
            for (var l in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, l) && (this.streamInfo[l] = this.extraStreamInfo[l]);
          },
          lock: function() {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.isLocked = !0, this.previous && this.previous.lock();
          },
          toString: function() {
            var l = "Worker " + this.name;
            return this.previous ? this.previous + " -> " + l : l;
          }
        }, o.exports = a;
      }, {}],
      29: [function(t, o, c) {
        var a = t("../utils"), l = t("./ConvertWorker"), n = t("./GenericWorker"), u = t("../base64"), g = t("../support"), E = t("../external"), b = null;
        if (g.nodestream) try {
          b = t("../nodejs/NodejsStreamOutputAdapter");
        } catch {
        }
        function I(m, y) {
          return new E.Promise(function(T, R) {
            var _ = [], k = m._internalType, A = m._outputType, x = m._mimeType;
            m.on("data", function(p, P) {
              _.push(p), y && y(P);
            }).on("error", function(p) {
              _ = [], R(p);
            }).on("end", function() {
              try {
                T((function(p, P, U) {
                  switch (p) {
                    case "blob":
                      return a.newBlob(a.transformTo("arraybuffer", P), U);
                    case "base64":
                      return u.encode(P);
                    default:
                      return a.transformTo(p, P);
                  }
                })(A, (function(p, P) {
                  var U, N = 0, G = null, Z = 0;
                  for (U = 0; U < P.length; U++) Z += P[U].length;
                  switch (p) {
                    case "string":
                      return P.join("");
                    case "array":
                      return Array.prototype.concat.apply([], P);
                    case "uint8array":
                      for (G = new Uint8Array(Z), U = 0; U < P.length; U++) G.set(P[U], N), N += P[U].length;
                      return G;
                    case "nodebuffer":
                      return Buffer.concat(P);
                    default:
                      throw new Error("concat : unsupported type '" + p + "'");
                  }
                })(k, _), x));
              } catch (p) {
                R(p);
              }
              _ = [];
            }).resume();
          });
        }
        function v(m, y, T) {
          var R = y;
          switch (y) {
            case "blob":
            case "arraybuffer":
              R = "uint8array";
              break;
            case "base64":
              R = "string";
          }
          try {
            this._internalType = R, this._outputType = y, this._mimeType = T, a.checkSupport(R), this._worker = m.pipe(new l(R)), m.lock();
          } catch (_) {
            this._worker = new n("error"), this._worker.error(_);
          }
        }
        v.prototype = {
          accumulate: function(m) {
            return I(this, m);
          },
          on: function(m, y) {
            var T = this;
            return m === "data" ? this._worker.on(m, function(R) {
              y.call(T, R.data, R.meta);
            }) : this._worker.on(m, function() {
              a.delay(y, arguments, T);
            }), this;
          },
          resume: function() {
            return a.delay(this._worker.resume, [], this._worker), this;
          },
          pause: function() {
            return this._worker.pause(), this;
          },
          toNodejsStream: function(m) {
            if (a.checkSupport("nodestream"), this._outputType !== "nodebuffer") throw new Error(this._outputType + " is not supported by this method");
            return new b(this, { objectMode: this._outputType !== "nodebuffer" }, m);
          }
        }, o.exports = v;
      }, {
        "../base64": 1,
        "../external": 6,
        "../nodejs/NodejsStreamOutputAdapter": 13,
        "../support": 30,
        "../utils": 32,
        "./ConvertWorker": 24,
        "./GenericWorker": 28
      }],
      30: [function(t, o, c) {
        if (c.base64 = !0, c.array = !0, c.string = !0, c.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", c.nodebuffer = typeof Buffer < "u", c.uint8array = typeof Uint8Array < "u", typeof ArrayBuffer > "u") c.blob = !1;
        else {
          var a = /* @__PURE__ */ new ArrayBuffer(0);
          try {
            c.blob = new Blob([a], { type: "application/zip" }).size === 0;
          } catch {
            try {
              var l = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              l.append(a), c.blob = l.getBlob("application/zip").size === 0;
            } catch {
              c.blob = !1;
            }
          }
        }
        try {
          c.nodestream = !!t("readable-stream").Readable;
        } catch {
          c.nodestream = !1;
        }
      }, { "readable-stream": 16 }],
      31: [function(t, o, c) {
        for (var a = t("./utils"), l = t("./support"), n = t("./nodejsUtils"), u = t("./stream/GenericWorker"), g = new Array(256), E = 0; E < 256; E++) g[E] = 252 <= E ? 6 : 248 <= E ? 5 : 240 <= E ? 4 : 224 <= E ? 3 : 192 <= E ? 2 : 1;
        g[254] = g[254] = 1;
        function b() {
          u.call(this, "utf-8 decode"), this.leftOver = null;
        }
        function I() {
          u.call(this, "utf-8 encode");
        }
        c.utf8encode = function(v) {
          return l.nodebuffer ? n.newBufferFrom(v, "utf-8") : (function(m) {
            var y, T, R, _, k, A = m.length, x = 0;
            for (_ = 0; _ < A; _++) (64512 & (T = m.charCodeAt(_))) == 55296 && _ + 1 < A && (64512 & (R = m.charCodeAt(_ + 1))) == 56320 && (T = 65536 + (T - 55296 << 10) + (R - 56320), _++), x += T < 128 ? 1 : T < 2048 ? 2 : T < 65536 ? 3 : 4;
            for (y = l.uint8array ? new Uint8Array(x) : new Array(x), _ = k = 0; k < x; _++) (64512 & (T = m.charCodeAt(_))) == 55296 && _ + 1 < A && (64512 & (R = m.charCodeAt(_ + 1))) == 56320 && (T = 65536 + (T - 55296 << 10) + (R - 56320), _++), T < 128 ? y[k++] = T : (T < 2048 ? y[k++] = 192 | T >>> 6 : (T < 65536 ? y[k++] = 224 | T >>> 12 : (y[k++] = 240 | T >>> 18, y[k++] = 128 | T >>> 12 & 63), y[k++] = 128 | T >>> 6 & 63), y[k++] = 128 | 63 & T);
            return y;
          })(v);
        }, c.utf8decode = function(v) {
          return l.nodebuffer ? a.transformTo("nodebuffer", v).toString("utf-8") : (function(m) {
            var y, T, R, _, k = m.length, A = new Array(2 * k);
            for (y = T = 0; y < k; ) if ((R = m[y++]) < 128) A[T++] = R;
            else if (4 < (_ = g[R])) A[T++] = 65533, y += _ - 1;
            else {
              for (R &= _ === 2 ? 31 : _ === 3 ? 15 : 7; 1 < _ && y < k; ) R = R << 6 | 63 & m[y++], _--;
              1 < _ ? A[T++] = 65533 : R < 65536 ? A[T++] = R : (R -= 65536, A[T++] = 55296 | R >> 10 & 1023, A[T++] = 56320 | 1023 & R);
            }
            return A.length !== T && (A.subarray ? A = A.subarray(0, T) : A.length = T), a.applyFromCharCode(A);
          })(v = a.transformTo(l.uint8array ? "uint8array" : "array", v));
        }, a.inherits(b, u), b.prototype.processChunk = function(v) {
          var m = a.transformTo(l.uint8array ? "uint8array" : "array", v.data);
          if (this.leftOver && this.leftOver.length) {
            if (l.uint8array) {
              var y = m;
              (m = new Uint8Array(y.length + this.leftOver.length)).set(this.leftOver, 0), m.set(y, this.leftOver.length);
            } else m = this.leftOver.concat(m);
            this.leftOver = null;
          }
          var T = (function(_, k) {
            var A;
            for ((k = k || _.length) > _.length && (k = _.length), A = k - 1; 0 <= A && (192 & _[A]) == 128; ) A--;
            return A < 0 || A === 0 ? k : A + g[_[A]] > k ? A : k;
          })(m), R = m;
          T !== m.length && (l.uint8array ? (R = m.subarray(0, T), this.leftOver = m.subarray(T, m.length)) : (R = m.slice(0, T), this.leftOver = m.slice(T, m.length))), this.push({
            data: c.utf8decode(R),
            meta: v.meta
          });
        }, b.prototype.flush = function() {
          this.leftOver && this.leftOver.length && (this.push({
            data: c.utf8decode(this.leftOver),
            meta: {}
          }), this.leftOver = null);
        }, c.Utf8DecodeWorker = b, a.inherits(I, u), I.prototype.processChunk = function(v) {
          this.push({
            data: c.utf8encode(v.data),
            meta: v.meta
          });
        }, c.Utf8EncodeWorker = I;
      }, {
        "./nodejsUtils": 14,
        "./stream/GenericWorker": 28,
        "./support": 30,
        "./utils": 32
      }],
      32: [function(t, o, c) {
        var a = t("./support"), l = t("./base64"), n = t("./nodejsUtils"), u = t("./external");
        function g(y) {
          return y;
        }
        function E(y, T) {
          for (var R = 0; R < y.length; ++R) T[R] = 255 & y.charCodeAt(R);
          return T;
        }
        t("setimmediate"), c.newBlob = function(y, T) {
          c.checkSupport("blob");
          try {
            return new Blob([y], { type: T });
          } catch {
            try {
              var R = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              return R.append(y), R.getBlob(T);
            } catch {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        var b = {
          stringifyByChunk: function(y, T, R) {
            var _ = [], k = 0, A = y.length;
            if (A <= R) return String.fromCharCode.apply(null, y);
            for (; k < A; ) T === "array" || T === "nodebuffer" ? _.push(String.fromCharCode.apply(null, y.slice(k, Math.min(k + R, A)))) : _.push(String.fromCharCode.apply(null, y.subarray(k, Math.min(k + R, A)))), k += R;
            return _.join("");
          },
          stringifyByChar: function(y) {
            for (var T = "", R = 0; R < y.length; R++) T += String.fromCharCode(y[R]);
            return T;
          },
          applyCanBeUsed: {
            uint8array: (function() {
              try {
                return a.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
              } catch {
                return !1;
              }
            })(),
            nodebuffer: (function() {
              try {
                return a.nodebuffer && String.fromCharCode.apply(null, n.allocBuffer(1)).length === 1;
              } catch {
                return !1;
              }
            })()
          }
        };
        function I(y) {
          var T = 65536, R = c.getTypeOf(y), _ = !0;
          if (R === "uint8array" ? _ = b.applyCanBeUsed.uint8array : R === "nodebuffer" && (_ = b.applyCanBeUsed.nodebuffer), _) for (; 1 < T; ) try {
            return b.stringifyByChunk(y, R, T);
          } catch {
            T = Math.floor(T / 2);
          }
          return b.stringifyByChar(y);
        }
        function v(y, T) {
          for (var R = 0; R < y.length; R++) T[R] = y[R];
          return T;
        }
        c.applyFromCharCode = I;
        var m = {};
        m.string = {
          string: g,
          array: function(y) {
            return E(y, new Array(y.length));
          },
          arraybuffer: function(y) {
            return m.string.uint8array(y).buffer;
          },
          uint8array: function(y) {
            return E(y, new Uint8Array(y.length));
          },
          nodebuffer: function(y) {
            return E(y, n.allocBuffer(y.length));
          }
        }, m.array = {
          string: I,
          array: g,
          arraybuffer: function(y) {
            return new Uint8Array(y).buffer;
          },
          uint8array: function(y) {
            return new Uint8Array(y);
          },
          nodebuffer: function(y) {
            return n.newBufferFrom(y);
          }
        }, m.arraybuffer = {
          string: function(y) {
            return I(new Uint8Array(y));
          },
          array: function(y) {
            return v(new Uint8Array(y), new Array(y.byteLength));
          },
          arraybuffer: g,
          uint8array: function(y) {
            return new Uint8Array(y);
          },
          nodebuffer: function(y) {
            return n.newBufferFrom(new Uint8Array(y));
          }
        }, m.uint8array = {
          string: I,
          array: function(y) {
            return v(y, new Array(y.length));
          },
          arraybuffer: function(y) {
            return y.buffer;
          },
          uint8array: g,
          nodebuffer: function(y) {
            return n.newBufferFrom(y);
          }
        }, m.nodebuffer = {
          string: I,
          array: function(y) {
            return v(y, new Array(y.length));
          },
          arraybuffer: function(y) {
            return m.nodebuffer.uint8array(y).buffer;
          },
          uint8array: function(y) {
            return v(y, new Uint8Array(y.length));
          },
          nodebuffer: g
        }, c.transformTo = function(y, T) {
          return T = T || "", y ? (c.checkSupport(y), m[c.getTypeOf(T)][y](T)) : T;
        }, c.resolve = function(y) {
          for (var T = y.split("/"), R = [], _ = 0; _ < T.length; _++) {
            var k = T[_];
            k === "." || k === "" && _ !== 0 && _ !== T.length - 1 || (k === ".." ? R.pop() : R.push(k));
          }
          return R.join("/");
        }, c.getTypeOf = function(y) {
          return typeof y == "string" ? "string" : Object.prototype.toString.call(y) === "[object Array]" ? "array" : a.nodebuffer && n.isBuffer(y) ? "nodebuffer" : a.uint8array && y instanceof Uint8Array ? "uint8array" : a.arraybuffer && y instanceof ArrayBuffer ? "arraybuffer" : void 0;
        }, c.checkSupport = function(y) {
          if (!a[y.toLowerCase()]) throw new Error(y + " is not supported by this platform");
        }, c.MAX_VALUE_16BITS = 65535, c.MAX_VALUE_32BITS = -1, c.pretty = function(y) {
          var T, R, _ = "";
          for (R = 0; R < (y || "").length; R++) _ += "\\x" + ((T = y.charCodeAt(R)) < 16 ? "0" : "") + T.toString(16).toUpperCase();
          return _;
        }, c.delay = function(y, T, R) {
          setImmediate(function() {
            y.apply(R || null, T || []);
          });
        }, c.inherits = function(y, T) {
          function R() {
          }
          R.prototype = T.prototype, y.prototype = new R();
        }, c.extend = function() {
          var y, T, R = {};
          for (y = 0; y < arguments.length; y++) for (T in arguments[y]) Object.prototype.hasOwnProperty.call(arguments[y], T) && R[T] === void 0 && (R[T] = arguments[y][T]);
          return R;
        }, c.prepareContent = function(y, T, R, _, k) {
          return u.Promise.resolve(T).then(function(A) {
            return a.blob && (A instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(A)) !== -1) && typeof FileReader < "u" ? new u.Promise(function(x, p) {
              var P = new FileReader();
              P.onload = function(U) {
                x(U.target.result);
              }, P.onerror = function(U) {
                p(U.target.error);
              }, P.readAsArrayBuffer(A);
            }) : A;
          }).then(function(A) {
            var x = c.getTypeOf(A);
            return x ? (x === "arraybuffer" ? A = c.transformTo("uint8array", A) : x === "string" && (k ? A = l.decode(A) : R && _ !== !0 && (A = (function(p) {
              return E(p, a.uint8array ? new Uint8Array(p.length) : new Array(p.length));
            })(A))), A) : u.Promise.reject(/* @__PURE__ */ new Error("Can't read the data of '" + y + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
          });
        };
      }, {
        "./base64": 1,
        "./external": 6,
        "./nodejsUtils": 14,
        "./support": 30,
        setimmediate: 54
      }],
      33: [function(t, o, c) {
        var a = t("./reader/readerFor"), l = t("./utils"), n = t("./signature"), u = t("./zipEntry"), g = t("./support");
        function E(b) {
          this.files = [], this.loadOptions = b;
        }
        E.prototype = {
          checkSignature: function(b) {
            if (!this.reader.readAndCheckSignature(b)) {
              this.reader.index -= 4;
              var I = this.reader.readString(4);
              throw new Error("Corrupted zip or bug: unexpected signature (" + l.pretty(I) + ", expected " + l.pretty(b) + ")");
            }
          },
          isSignature: function(b, I) {
            var v = this.reader.index;
            this.reader.setIndex(b);
            var m = this.reader.readString(4) === I;
            return this.reader.setIndex(v), m;
          },
          readBlockEndOfCentral: function() {
            this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
            var b = this.reader.readData(this.zipCommentLength), I = g.uint8array ? "uint8array" : "array", v = l.transformTo(I, b);
            this.zipComment = this.loadOptions.decodeFileName(v);
          },
          readBlockZip64EndOfCentral: function() {
            this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
            for (var b, I, v, m = this.zip64EndOfCentralSize - 44; 0 < m; ) b = this.reader.readInt(2), I = this.reader.readInt(4), v = this.reader.readData(I), this.zip64ExtensibleData[b] = {
              id: b,
              length: I,
              value: v
            };
          },
          readBlockZip64EndOfCentralLocator: function() {
            if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
          },
          readLocalFiles: function() {
            var b, I;
            for (b = 0; b < this.files.length; b++) I = this.files[b], this.reader.setIndex(I.localHeaderOffset), this.checkSignature(n.LOCAL_FILE_HEADER), I.readLocalPart(this.reader), I.handleUTF8(), I.processAttributes();
          },
          readCentralDir: function() {
            var b;
            for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(n.CENTRAL_FILE_HEADER); ) (b = new u({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(b);
            if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
          },
          readEndOfCentral: function() {
            var b = this.reader.lastIndexOfSignature(n.CENTRAL_DIRECTORY_END);
            if (b < 0) throw this.isSignature(0, n.LOCAL_FILE_HEADER) ? /* @__PURE__ */ new Error("Corrupted zip: can't find end of central directory") : /* @__PURE__ */ new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
            this.reader.setIndex(b);
            var I = b;
            if (this.checkSignature(n.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === l.MAX_VALUE_16BITS || this.diskWithCentralDirStart === l.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === l.MAX_VALUE_16BITS || this.centralDirRecords === l.MAX_VALUE_16BITS || this.centralDirSize === l.MAX_VALUE_32BITS || this.centralDirOffset === l.MAX_VALUE_32BITS) {
              if (this.zip64 = !0, (b = this.reader.lastIndexOfSignature(n.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
              if (this.reader.setIndex(b), this.checkSignature(n.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, n.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(n.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
              this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(n.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
            }
            var v = this.centralDirOffset + this.centralDirSize;
            this.zip64 && (v += 20, v += 12 + this.zip64EndOfCentralSize);
            var m = I - v;
            if (0 < m) this.isSignature(I, n.CENTRAL_FILE_HEADER) || (this.reader.zero = m);
            else if (m < 0) throw new Error("Corrupted zip: missing " + Math.abs(m) + " bytes.");
          },
          prepareReader: function(b) {
            this.reader = a(b);
          },
          load: function(b) {
            this.prepareReader(b), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
          }
        }, o.exports = E;
      }, {
        "./reader/readerFor": 22,
        "./signature": 23,
        "./support": 30,
        "./utils": 32,
        "./zipEntry": 34
      }],
      34: [function(t, o, c) {
        var a = t("./reader/readerFor"), l = t("./utils"), n = t("./compressedObject"), u = t("./crc32"), g = t("./utf8"), E = t("./compressions"), b = t("./support");
        function I(v, m) {
          this.options = v, this.loadOptions = m;
        }
        I.prototype = {
          isEncrypted: function() {
            return (1 & this.bitFlag) == 1;
          },
          useUTF8: function() {
            return (2048 & this.bitFlag) == 2048;
          },
          readLocalPart: function(v) {
            var m, y;
            if (v.skip(22), this.fileNameLength = v.readInt(2), y = v.readInt(2), this.fileName = v.readData(this.fileNameLength), v.skip(y), this.compressedSize === -1 || this.uncompressedSize === -1) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
            if ((m = (function(T) {
              for (var R in E) if (Object.prototype.hasOwnProperty.call(E, R) && E[R].magic === T) return E[R];
              return null;
            })(this.compressionMethod)) === null) throw new Error("Corrupted zip : compression " + l.pretty(this.compressionMethod) + " unknown (inner file : " + l.transformTo("string", this.fileName) + ")");
            this.decompressed = new n(this.compressedSize, this.uncompressedSize, this.crc32, m, v.readData(this.compressedSize));
          },
          readCentralPart: function(v) {
            this.versionMadeBy = v.readInt(2), v.skip(2), this.bitFlag = v.readInt(2), this.compressionMethod = v.readString(2), this.date = v.readDate(), this.crc32 = v.readInt(4), this.compressedSize = v.readInt(4), this.uncompressedSize = v.readInt(4);
            var m = v.readInt(2);
            if (this.extraFieldsLength = v.readInt(2), this.fileCommentLength = v.readInt(2), this.diskNumberStart = v.readInt(2), this.internalFileAttributes = v.readInt(2), this.externalFileAttributes = v.readInt(4), this.localHeaderOffset = v.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
            v.skip(m), this.readExtraFields(v), this.parseZIP64ExtraField(v), this.fileComment = v.readData(this.fileCommentLength);
          },
          processAttributes: function() {
            this.unixPermissions = null, this.dosPermissions = null;
            var v = this.versionMadeBy >> 8;
            this.dir = !!(16 & this.externalFileAttributes), v == 0 && (this.dosPermissions = 63 & this.externalFileAttributes), v == 3 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0);
          },
          parseZIP64ExtraField: function() {
            if (this.extraFields[1]) {
              var v = a(this.extraFields[1].value);
              this.uncompressedSize === l.MAX_VALUE_32BITS && (this.uncompressedSize = v.readInt(8)), this.compressedSize === l.MAX_VALUE_32BITS && (this.compressedSize = v.readInt(8)), this.localHeaderOffset === l.MAX_VALUE_32BITS && (this.localHeaderOffset = v.readInt(8)), this.diskNumberStart === l.MAX_VALUE_32BITS && (this.diskNumberStart = v.readInt(4));
            }
          },
          readExtraFields: function(v) {
            var m, y, T, R = v.index + this.extraFieldsLength;
            for (this.extraFields || (this.extraFields = {}); v.index + 4 < R; ) m = v.readInt(2), y = v.readInt(2), T = v.readData(y), this.extraFields[m] = {
              id: m,
              length: y,
              value: T
            };
            v.setIndex(R);
          },
          handleUTF8: function() {
            var v = b.uint8array ? "uint8array" : "array";
            if (this.useUTF8()) this.fileNameStr = g.utf8decode(this.fileName), this.fileCommentStr = g.utf8decode(this.fileComment);
            else {
              var m = this.findExtraFieldUnicodePath();
              if (m !== null) this.fileNameStr = m;
              else {
                var y = l.transformTo(v, this.fileName);
                this.fileNameStr = this.loadOptions.decodeFileName(y);
              }
              var T = this.findExtraFieldUnicodeComment();
              if (T !== null) this.fileCommentStr = T;
              else {
                var R = l.transformTo(v, this.fileComment);
                this.fileCommentStr = this.loadOptions.decodeFileName(R);
              }
            }
          },
          findExtraFieldUnicodePath: function() {
            var v = this.extraFields[28789];
            if (v) {
              var m = a(v.value);
              return m.readInt(1) !== 1 || u(this.fileName) !== m.readInt(4) ? null : g.utf8decode(m.readData(v.length - 5));
            }
            return null;
          },
          findExtraFieldUnicodeComment: function() {
            var v = this.extraFields[25461];
            if (v) {
              var m = a(v.value);
              return m.readInt(1) !== 1 || u(this.fileComment) !== m.readInt(4) ? null : g.utf8decode(m.readData(v.length - 5));
            }
            return null;
          }
        }, o.exports = I;
      }, {
        "./compressedObject": 2,
        "./compressions": 3,
        "./crc32": 4,
        "./reader/readerFor": 22,
        "./support": 30,
        "./utf8": 31,
        "./utils": 32
      }],
      35: [function(t, o, c) {
        function a(m, y, T) {
          this.name = m, this.dir = T.dir, this.date = T.date, this.comment = T.comment, this.unixPermissions = T.unixPermissions, this.dosPermissions = T.dosPermissions, this._data = y, this._dataBinary = T.binary, this.options = {
            compression: T.compression,
            compressionOptions: T.compressionOptions
          };
        }
        var l = t("./stream/StreamHelper"), n = t("./stream/DataWorker"), u = t("./utf8"), g = t("./compressedObject"), E = t("./stream/GenericWorker");
        a.prototype = {
          internalStream: function(m) {
            var y = null, T = "string";
            try {
              if (!m) throw new Error("No output type specified.");
              var R = (T = m.toLowerCase()) === "string" || T === "text";
              T !== "binarystring" && T !== "text" || (T = "string"), y = this._decompressWorker();
              var _ = !this._dataBinary;
              _ && !R && (y = y.pipe(new u.Utf8EncodeWorker())), !_ && R && (y = y.pipe(new u.Utf8DecodeWorker()));
            } catch (k) {
              (y = new E("error")).error(k);
            }
            return new l(y, T, "");
          },
          async: function(m, y) {
            return this.internalStream(m).accumulate(y);
          },
          nodeStream: function(m, y) {
            return this.internalStream(m || "nodebuffer").toNodejsStream(y);
          },
          _compressWorker: function(m, y) {
            if (this._data instanceof g && this._data.compression.magic === m.magic) return this._data.getCompressedWorker();
            var T = this._decompressWorker();
            return this._dataBinary || (T = T.pipe(new u.Utf8EncodeWorker())), g.createWorkerFrom(T, m, y);
          },
          _decompressWorker: function() {
            return this._data instanceof g ? this._data.getContentWorker() : this._data instanceof E ? this._data : new n(this._data);
          }
        };
        for (var b = [
          "asText",
          "asBinary",
          "asNodeBuffer",
          "asUint8Array",
          "asArrayBuffer"
        ], I = function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, v = 0; v < b.length; v++) a.prototype[b[v]] = I;
        o.exports = a;
      }, {
        "./compressedObject": 2,
        "./stream/DataWorker": 27,
        "./stream/GenericWorker": 28,
        "./stream/StreamHelper": 29,
        "./utf8": 31
      }],
      36: [function(t, o, c) {
        (function(a) {
          var l, n, u = a.MutationObserver || a.WebKitMutationObserver;
          if (u) {
            var g = 0, E = new u(m), b = a.document.createTextNode("");
            E.observe(b, { characterData: !0 }), l = function() {
              b.data = g = ++g % 2;
            };
          } else if (a.setImmediate || a.MessageChannel === void 0) l = "document" in a && "onreadystatechange" in a.document.createElement("script") ? function() {
            var y = a.document.createElement("script");
            y.onreadystatechange = function() {
              m(), y.onreadystatechange = null, y.parentNode.removeChild(y), y = null;
            }, a.document.documentElement.appendChild(y);
          } : function() {
            setTimeout(m, 0);
          };
          else {
            var I = new a.MessageChannel();
            I.port1.onmessage = m, l = function() {
              I.port2.postMessage(0);
            };
          }
          var v = [];
          function m() {
            var y, T;
            n = !0;
            for (var R = v.length; R; ) {
              for (T = v, v = [], y = -1; ++y < R; ) T[y]();
              R = v.length;
            }
            n = !1;
          }
          o.exports = function(y) {
            v.push(y) !== 1 || n || l();
          };
        }).call(this, typeof Be < "u" ? Be : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}],
      37: [function(t, o, c) {
        var a = t("immediate");
        function l() {
        }
        var n = {}, u = ["REJECTED"], g = ["FULFILLED"], E = ["PENDING"];
        function b(R) {
          if (typeof R != "function") throw new TypeError("resolver must be a function");
          this.state = E, this.queue = [], this.outcome = void 0, R !== l && y(this, R);
        }
        function I(R, _, k) {
          this.promise = R, typeof _ == "function" && (this.onFulfilled = _, this.callFulfilled = this.otherCallFulfilled), typeof k == "function" && (this.onRejected = k, this.callRejected = this.otherCallRejected);
        }
        function v(R, _, k) {
          a(function() {
            var A;
            try {
              A = _(k);
            } catch (x) {
              return n.reject(R, x);
            }
            A === R ? n.reject(R, /* @__PURE__ */ new TypeError("Cannot resolve promise with itself")) : n.resolve(R, A);
          });
        }
        function m(R) {
          var _ = R && R.then;
          if (R && (typeof R == "object" || typeof R == "function") && typeof _ == "function") return function() {
            _.apply(R, arguments);
          };
        }
        function y(R, _) {
          var k = !1;
          function A(P) {
            k || (k = !0, n.reject(R, P));
          }
          function x(P) {
            k || (k = !0, n.resolve(R, P));
          }
          var p = T(function() {
            _(x, A);
          });
          p.status === "error" && A(p.value);
        }
        function T(R, _) {
          var k = {};
          try {
            k.value = R(_), k.status = "success";
          } catch (A) {
            k.status = "error", k.value = A;
          }
          return k;
        }
        (o.exports = b).prototype.finally = function(R) {
          if (typeof R != "function") return this;
          var _ = this.constructor;
          return this.then(function(k) {
            return _.resolve(R()).then(function() {
              return k;
            });
          }, function(k) {
            return _.resolve(R()).then(function() {
              throw k;
            });
          });
        }, b.prototype.catch = function(R) {
          return this.then(null, R);
        }, b.prototype.then = function(R, _) {
          if (typeof R != "function" && this.state === g || typeof _ != "function" && this.state === u) return this;
          var k = new this.constructor(l);
          return this.state !== E ? v(k, this.state === g ? R : _, this.outcome) : this.queue.push(new I(k, R, _)), k;
        }, I.prototype.callFulfilled = function(R) {
          n.resolve(this.promise, R);
        }, I.prototype.otherCallFulfilled = function(R) {
          v(this.promise, this.onFulfilled, R);
        }, I.prototype.callRejected = function(R) {
          n.reject(this.promise, R);
        }, I.prototype.otherCallRejected = function(R) {
          v(this.promise, this.onRejected, R);
        }, n.resolve = function(R, _) {
          var k = T(m, _);
          if (k.status === "error") return n.reject(R, k.value);
          var A = k.value;
          if (A) y(R, A);
          else {
            R.state = g, R.outcome = _;
            for (var x = -1, p = R.queue.length; ++x < p; ) R.queue[x].callFulfilled(_);
          }
          return R;
        }, n.reject = function(R, _) {
          R.state = u, R.outcome = _;
          for (var k = -1, A = R.queue.length; ++k < A; ) R.queue[k].callRejected(_);
          return R;
        }, b.resolve = function(R) {
          return R instanceof this ? R : n.resolve(new this(l), R);
        }, b.reject = function(R) {
          var _ = new this(l);
          return n.reject(_, R);
        }, b.all = function(R) {
          var _ = this;
          if (Object.prototype.toString.call(R) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
          var k = R.length, A = !1;
          if (!k) return this.resolve([]);
          for (var x = new Array(k), p = 0, P = -1, U = new this(l); ++P < k; ) N(R[P], P);
          return U;
          function N(G, Z) {
            _.resolve(G).then(function(O) {
              x[Z] = O, ++p !== k || A || (A = !0, n.resolve(U, x));
            }, function(O) {
              A || (A = !0, n.reject(U, O));
            });
          }
        }, b.race = function(R) {
          var _ = this;
          if (Object.prototype.toString.call(R) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
          var k = R.length, A = !1;
          if (!k) return this.resolve([]);
          for (var x = -1, p = new this(l); ++x < k; ) P = R[x], _.resolve(P).then(function(U) {
            A || (A = !0, n.resolve(p, U));
          }, function(U) {
            A || (A = !0, n.reject(p, U));
          });
          var P;
          return p;
        };
      }, { immediate: 36 }],
      38: [function(t, o, c) {
        var a = {};
        (0, t("./lib/utils/common").assign)(a, t("./lib/deflate"), t("./lib/inflate"), t("./lib/zlib/constants")), o.exports = a;
      }, {
        "./lib/deflate": 39,
        "./lib/inflate": 40,
        "./lib/utils/common": 41,
        "./lib/zlib/constants": 44
      }],
      39: [function(t, o, c) {
        var a = t("./zlib/deflate"), l = t("./utils/common"), n = t("./utils/strings"), u = t("./zlib/messages"), g = t("./zlib/zstream"), E = Object.prototype.toString, b = 0, I = -1, v = 0, m = 8;
        function y(R) {
          if (!(this instanceof y)) return new y(R);
          this.options = l.assign({
            level: I,
            method: m,
            chunkSize: 16384,
            windowBits: 15,
            memLevel: 8,
            strategy: v,
            to: ""
          }, R || {});
          var _ = this.options;
          _.raw && 0 < _.windowBits ? _.windowBits = -_.windowBits : _.gzip && 0 < _.windowBits && _.windowBits < 16 && (_.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new g(), this.strm.avail_out = 0;
          var k = a.deflateInit2(this.strm, _.level, _.method, _.windowBits, _.memLevel, _.strategy);
          if (k !== b) throw new Error(u[k]);
          if (_.header && a.deflateSetHeader(this.strm, _.header), _.dictionary) {
            var A;
            if (A = typeof _.dictionary == "string" ? n.string2buf(_.dictionary) : E.call(_.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(_.dictionary) : _.dictionary, (k = a.deflateSetDictionary(this.strm, A)) !== b) throw new Error(u[k]);
            this._dict_set = !0;
          }
        }
        function T(R, _) {
          var k = new y(_);
          if (k.push(R, !0), k.err) throw k.msg || u[k.err];
          return k.result;
        }
        y.prototype.push = function(R, _) {
          var k, A, x = this.strm, p = this.options.chunkSize;
          if (this.ended) return !1;
          A = _ === ~~_ ? _ : _ === !0 ? 4 : 0, typeof R == "string" ? x.input = n.string2buf(R) : E.call(R) === "[object ArrayBuffer]" ? x.input = new Uint8Array(R) : x.input = R, x.next_in = 0, x.avail_in = x.input.length;
          do {
            if (x.avail_out === 0 && (x.output = new l.Buf8(p), x.next_out = 0, x.avail_out = p), (k = a.deflate(x, A)) !== 1 && k !== b) return this.onEnd(k), !(this.ended = !0);
            x.avail_out !== 0 && (x.avail_in !== 0 || A !== 4 && A !== 2) || (this.options.to === "string" ? this.onData(n.buf2binstring(l.shrinkBuf(x.output, x.next_out))) : this.onData(l.shrinkBuf(x.output, x.next_out)));
          } while ((0 < x.avail_in || x.avail_out === 0) && k !== 1);
          return A === 4 ? (k = a.deflateEnd(this.strm), this.onEnd(k), this.ended = !0, k === b) : A !== 2 || (this.onEnd(b), !(x.avail_out = 0));
        }, y.prototype.onData = function(R) {
          this.chunks.push(R);
        }, y.prototype.onEnd = function(R) {
          R === b && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = l.flattenChunks(this.chunks)), this.chunks = [], this.err = R, this.msg = this.strm.msg;
        }, c.Deflate = y, c.deflate = T, c.deflateRaw = function(R, _) {
          return (_ = _ || {}).raw = !0, T(R, _);
        }, c.gzip = function(R, _) {
          return (_ = _ || {}).gzip = !0, T(R, _);
        };
      }, {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/deflate": 46,
        "./zlib/messages": 51,
        "./zlib/zstream": 53
      }],
      40: [function(t, o, c) {
        var a = t("./zlib/inflate"), l = t("./utils/common"), n = t("./utils/strings"), u = t("./zlib/constants"), g = t("./zlib/messages"), E = t("./zlib/zstream"), b = t("./zlib/gzheader"), I = Object.prototype.toString;
        function v(y) {
          if (!(this instanceof v)) return new v(y);
          this.options = l.assign({
            chunkSize: 16384,
            windowBits: 0,
            to: ""
          }, y || {});
          var T = this.options;
          T.raw && 0 <= T.windowBits && T.windowBits < 16 && (T.windowBits = -T.windowBits, T.windowBits === 0 && (T.windowBits = -15)), !(0 <= T.windowBits && T.windowBits < 16) || y && y.windowBits || (T.windowBits += 32), 15 < T.windowBits && T.windowBits < 48 && (15 & T.windowBits) == 0 && (T.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new E(), this.strm.avail_out = 0;
          var R = a.inflateInit2(this.strm, T.windowBits);
          if (R !== u.Z_OK) throw new Error(g[R]);
          this.header = new b(), a.inflateGetHeader(this.strm, this.header);
        }
        function m(y, T) {
          var R = new v(T);
          if (R.push(y, !0), R.err) throw R.msg || g[R.err];
          return R.result;
        }
        v.prototype.push = function(y, T) {
          var R, _, k, A, x, p, P = this.strm, U = this.options.chunkSize, N = this.options.dictionary, G = !1;
          if (this.ended) return !1;
          _ = T === ~~T ? T : T === !0 ? u.Z_FINISH : u.Z_NO_FLUSH, typeof y == "string" ? P.input = n.binstring2buf(y) : I.call(y) === "[object ArrayBuffer]" ? P.input = new Uint8Array(y) : P.input = y, P.next_in = 0, P.avail_in = P.input.length;
          do {
            if (P.avail_out === 0 && (P.output = new l.Buf8(U), P.next_out = 0, P.avail_out = U), (R = a.inflate(P, u.Z_NO_FLUSH)) === u.Z_NEED_DICT && N && (p = typeof N == "string" ? n.string2buf(N) : I.call(N) === "[object ArrayBuffer]" ? new Uint8Array(N) : N, R = a.inflateSetDictionary(this.strm, p)), R === u.Z_BUF_ERROR && G === !0 && (R = u.Z_OK, G = !1), R !== u.Z_STREAM_END && R !== u.Z_OK) return this.onEnd(R), !(this.ended = !0);
            P.next_out && (P.avail_out !== 0 && R !== u.Z_STREAM_END && (P.avail_in !== 0 || _ !== u.Z_FINISH && _ !== u.Z_SYNC_FLUSH) || (this.options.to === "string" ? (k = n.utf8border(P.output, P.next_out), A = P.next_out - k, x = n.buf2string(P.output, k), P.next_out = A, P.avail_out = U - A, A && l.arraySet(P.output, P.output, k, A, 0), this.onData(x)) : this.onData(l.shrinkBuf(P.output, P.next_out)))), P.avail_in === 0 && P.avail_out === 0 && (G = !0);
          } while ((0 < P.avail_in || P.avail_out === 0) && R !== u.Z_STREAM_END);
          return R === u.Z_STREAM_END && (_ = u.Z_FINISH), _ === u.Z_FINISH ? (R = a.inflateEnd(this.strm), this.onEnd(R), this.ended = !0, R === u.Z_OK) : _ !== u.Z_SYNC_FLUSH || (this.onEnd(u.Z_OK), !(P.avail_out = 0));
        }, v.prototype.onData = function(y) {
          this.chunks.push(y);
        }, v.prototype.onEnd = function(y) {
          y === u.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = l.flattenChunks(this.chunks)), this.chunks = [], this.err = y, this.msg = this.strm.msg;
        }, c.Inflate = v, c.inflate = m, c.inflateRaw = function(y, T) {
          return (T = T || {}).raw = !0, m(y, T);
        }, c.ungzip = m;
      }, {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/constants": 44,
        "./zlib/gzheader": 47,
        "./zlib/inflate": 49,
        "./zlib/messages": 51,
        "./zlib/zstream": 53
      }],
      41: [function(t, o, c) {
        var a = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
        c.assign = function(u) {
          for (var g = Array.prototype.slice.call(arguments, 1); g.length; ) {
            var E = g.shift();
            if (E) {
              if (typeof E != "object") throw new TypeError(E + "must be non-object");
              for (var b in E) E.hasOwnProperty(b) && (u[b] = E[b]);
            }
          }
          return u;
        }, c.shrinkBuf = function(u, g) {
          return u.length === g ? u : u.subarray ? u.subarray(0, g) : (u.length = g, u);
        };
        var l = {
          arraySet: function(u, g, E, b, I) {
            if (g.subarray && u.subarray) u.set(g.subarray(E, E + b), I);
            else for (var v = 0; v < b; v++) u[I + v] = g[E + v];
          },
          flattenChunks: function(u) {
            var g, E, b, I, v, m;
            for (g = b = 0, E = u.length; g < E; g++) b += u[g].length;
            for (m = new Uint8Array(b), g = I = 0, E = u.length; g < E; g++) v = u[g], m.set(v, I), I += v.length;
            return m;
          }
        }, n = {
          arraySet: function(u, g, E, b, I) {
            for (var v = 0; v < b; v++) u[I + v] = g[E + v];
          },
          flattenChunks: function(u) {
            return [].concat.apply([], u);
          }
        };
        c.setTyped = function(u) {
          u ? (c.Buf8 = Uint8Array, c.Buf16 = Uint16Array, c.Buf32 = Int32Array, c.assign(c, l)) : (c.Buf8 = Array, c.Buf16 = Array, c.Buf32 = Array, c.assign(c, n));
        }, c.setTyped(a);
      }, {}],
      42: [function(t, o, c) {
        var a = t("./common"), l = !0, n = !0;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch {
          l = !1;
        }
        try {
          String.fromCharCode.apply(null, new Uint8Array(1));
        } catch {
          n = !1;
        }
        for (var u = new a.Buf8(256), g = 0; g < 256; g++) u[g] = 252 <= g ? 6 : 248 <= g ? 5 : 240 <= g ? 4 : 224 <= g ? 3 : 192 <= g ? 2 : 1;
        function E(b, I) {
          if (I < 65537 && (b.subarray && n || !b.subarray && l)) return String.fromCharCode.apply(null, a.shrinkBuf(b, I));
          for (var v = "", m = 0; m < I; m++) v += String.fromCharCode(b[m]);
          return v;
        }
        u[254] = u[254] = 1, c.string2buf = function(b) {
          var I, v, m, y, T, R = b.length, _ = 0;
          for (y = 0; y < R; y++) (64512 & (v = b.charCodeAt(y))) == 55296 && y + 1 < R && (64512 & (m = b.charCodeAt(y + 1))) == 56320 && (v = 65536 + (v - 55296 << 10) + (m - 56320), y++), _ += v < 128 ? 1 : v < 2048 ? 2 : v < 65536 ? 3 : 4;
          for (I = new a.Buf8(_), y = T = 0; T < _; y++) (64512 & (v = b.charCodeAt(y))) == 55296 && y + 1 < R && (64512 & (m = b.charCodeAt(y + 1))) == 56320 && (v = 65536 + (v - 55296 << 10) + (m - 56320), y++), v < 128 ? I[T++] = v : (v < 2048 ? I[T++] = 192 | v >>> 6 : (v < 65536 ? I[T++] = 224 | v >>> 12 : (I[T++] = 240 | v >>> 18, I[T++] = 128 | v >>> 12 & 63), I[T++] = 128 | v >>> 6 & 63), I[T++] = 128 | 63 & v);
          return I;
        }, c.buf2binstring = function(b) {
          return E(b, b.length);
        }, c.binstring2buf = function(b) {
          for (var I = new a.Buf8(b.length), v = 0, m = I.length; v < m; v++) I[v] = b.charCodeAt(v);
          return I;
        }, c.buf2string = function(b, I) {
          var v, m, y, T, R = I || b.length, _ = new Array(2 * R);
          for (v = m = 0; v < R; ) if ((y = b[v++]) < 128) _[m++] = y;
          else if (4 < (T = u[y])) _[m++] = 65533, v += T - 1;
          else {
            for (y &= T === 2 ? 31 : T === 3 ? 15 : 7; 1 < T && v < R; ) y = y << 6 | 63 & b[v++], T--;
            1 < T ? _[m++] = 65533 : y < 65536 ? _[m++] = y : (y -= 65536, _[m++] = 55296 | y >> 10 & 1023, _[m++] = 56320 | 1023 & y);
          }
          return E(_, m);
        }, c.utf8border = function(b, I) {
          var v;
          for ((I = I || b.length) > b.length && (I = b.length), v = I - 1; 0 <= v && (192 & b[v]) == 128; ) v--;
          return v < 0 || v === 0 ? I : v + u[b[v]] > I ? v : I;
        };
      }, { "./common": 41 }],
      43: [function(t, o, c) {
        o.exports = function(a, l, n, u) {
          for (var g = 65535 & a | 0, E = a >>> 16 & 65535 | 0, b = 0; n !== 0; ) {
            for (n -= b = 2e3 < n ? 2e3 : n; E = E + (g = g + l[u++] | 0) | 0, --b; ) ;
            g %= 65521, E %= 65521;
          }
          return g | E << 16 | 0;
        };
      }, {}],
      44: [function(t, o, c) {
        o.exports = {
          Z_NO_FLUSH: 0,
          Z_PARTIAL_FLUSH: 1,
          Z_SYNC_FLUSH: 2,
          Z_FULL_FLUSH: 3,
          Z_FINISH: 4,
          Z_BLOCK: 5,
          Z_TREES: 6,
          Z_OK: 0,
          Z_STREAM_END: 1,
          Z_NEED_DICT: 2,
          Z_ERRNO: -1,
          Z_STREAM_ERROR: -2,
          Z_DATA_ERROR: -3,
          Z_BUF_ERROR: -5,
          Z_NO_COMPRESSION: 0,
          Z_BEST_SPEED: 1,
          Z_BEST_COMPRESSION: 9,
          Z_DEFAULT_COMPRESSION: -1,
          Z_FILTERED: 1,
          Z_HUFFMAN_ONLY: 2,
          Z_RLE: 3,
          Z_FIXED: 4,
          Z_DEFAULT_STRATEGY: 0,
          Z_BINARY: 0,
          Z_TEXT: 1,
          Z_UNKNOWN: 2,
          Z_DEFLATED: 8
        };
      }, {}],
      45: [function(t, o, c) {
        var a = (function() {
          for (var l, n = [], u = 0; u < 256; u++) {
            l = u;
            for (var g = 0; g < 8; g++) l = 1 & l ? 3988292384 ^ l >>> 1 : l >>> 1;
            n[u] = l;
          }
          return n;
        })();
        o.exports = function(l, n, u, g) {
          var E = a, b = g + u;
          l ^= -1;
          for (var I = g; I < b; I++) l = l >>> 8 ^ E[255 & (l ^ n[I])];
          return -1 ^ l;
        };
      }, {}],
      46: [function(t, o, c) {
        var a, l = t("../utils/common"), n = t("./trees"), u = t("./adler32"), g = t("./crc32"), E = t("./messages"), b = 0, I = 4, v = 0, m = -2, y = -1, T = 4, R = 2, _ = 8, k = 9, A = 286, x = 30, p = 19, P = 2 * A + 1, U = 15, N = 3, G = 258, Z = G + N + 1, O = 42, H = 113, w = 1, $ = 2, ee = 3, X = 4;
        function le(h, q) {
          return h.msg = E[q], q;
        }
        function J(h) {
          return (h << 1) - (4 < h ? 9 : 0);
        }
        function te(h) {
          for (var q = h.length; 0 <= --q; ) h[q] = 0;
        }
        function V(h) {
          var q = h.state, C = q.pending;
          C > h.avail_out && (C = h.avail_out), C !== 0 && (l.arraySet(h.output, q.pending_buf, q.pending_out, C, h.next_out), h.next_out += C, q.pending_out += C, h.total_out += C, h.avail_out -= C, q.pending -= C, q.pending === 0 && (q.pending_out = 0));
        }
        function F(h, q) {
          n._tr_flush_block(h, 0 <= h.block_start ? h.block_start : -1, h.strstart - h.block_start, q), h.block_start = h.strstart, V(h.strm);
        }
        function Y(h, q) {
          h.pending_buf[h.pending++] = q;
        }
        function Q(h, q) {
          h.pending_buf[h.pending++] = q >>> 8 & 255, h.pending_buf[h.pending++] = 255 & q;
        }
        function ne(h, q) {
          var C, i, s = h.max_chain_length, d = h.strstart, L = h.prev_length, K = h.nice_match, z = h.strstart > h.w_size - Z ? h.strstart - (h.w_size - Z) : 0, ae = h.window, ce = h.w_mask, se = h.prev, de = h.strstart + G, ge = ae[d + L - 1], ve = ae[d + L];
          h.prev_length >= h.good_match && (s >>= 2), K > h.lookahead && (K = h.lookahead);
          do
            if (ae[(C = q) + L] === ve && ae[C + L - 1] === ge && ae[C] === ae[d] && ae[++C] === ae[d + 1]) {
              d += 2, C++;
              do
                ;
              while (ae[++d] === ae[++C] && ae[++d] === ae[++C] && ae[++d] === ae[++C] && ae[++d] === ae[++C] && ae[++d] === ae[++C] && ae[++d] === ae[++C] && ae[++d] === ae[++C] && ae[++d] === ae[++C] && d < de);
              if (i = G - (de - d), d = de - G, L < i) {
                if (h.match_start = q, K <= (L = i)) break;
                ge = ae[d + L - 1], ve = ae[d + L];
              }
            }
          while ((q = se[q & ce]) > z && --s != 0);
          return L <= h.lookahead ? L : h.lookahead;
        }
        function me(h) {
          var q, C, i, s, d, L, K, z, ae, ce, se = h.w_size;
          do {
            if (s = h.window_size - h.lookahead - h.strstart, h.strstart >= se + (se - Z)) {
              for (l.arraySet(h.window, h.window, se, se, 0), h.match_start -= se, h.strstart -= se, h.block_start -= se, q = C = h.hash_size; i = h.head[--q], h.head[q] = se <= i ? i - se : 0, --C; ) ;
              for (q = C = se; i = h.prev[--q], h.prev[q] = se <= i ? i - se : 0, --C; ) ;
              s += se;
            }
            if (h.strm.avail_in === 0) break;
            if (L = h.strm, K = h.window, z = h.strstart + h.lookahead, ae = s, ce = void 0, ce = L.avail_in, ae < ce && (ce = ae), C = ce === 0 ? 0 : (L.avail_in -= ce, l.arraySet(K, L.input, L.next_in, ce, z), L.state.wrap === 1 ? L.adler = u(L.adler, K, ce, z) : L.state.wrap === 2 && (L.adler = g(L.adler, K, ce, z)), L.next_in += ce, L.total_in += ce, ce), h.lookahead += C, h.lookahead + h.insert >= N) for (d = h.strstart - h.insert, h.ins_h = h.window[d], h.ins_h = (h.ins_h << h.hash_shift ^ h.window[d + 1]) & h.hash_mask; h.insert && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[d + N - 1]) & h.hash_mask, h.prev[d & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = d, d++, h.insert--, !(h.lookahead + h.insert < N)); ) ;
          } while (h.lookahead < Z && h.strm.avail_in !== 0);
        }
        function S(h, q) {
          for (var C, i; ; ) {
            if (h.lookahead < Z) {
              if (me(h), h.lookahead < Z && q === b) return w;
              if (h.lookahead === 0) break;
            }
            if (C = 0, h.lookahead >= N && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + N - 1]) & h.hash_mask, C = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart), C !== 0 && h.strstart - C <= h.w_size - Z && (h.match_length = ne(h, C)), h.match_length >= N) if (i = n._tr_tally(h, h.strstart - h.match_start, h.match_length - N), h.lookahead -= h.match_length, h.match_length <= h.max_lazy_match && h.lookahead >= N) {
              for (h.match_length--; h.strstart++, h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + N - 1]) & h.hash_mask, C = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart, --h.match_length != 0; ) ;
              h.strstart++;
            } else h.strstart += h.match_length, h.match_length = 0, h.ins_h = h.window[h.strstart], h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + 1]) & h.hash_mask;
            else i = n._tr_tally(h, 0, h.window[h.strstart]), h.lookahead--, h.strstart++;
            if (i && (F(h, !1), h.strm.avail_out === 0)) return w;
          }
          return h.insert = h.strstart < N - 1 ? h.strstart : N - 1, q === I ? (F(h, !0), h.strm.avail_out === 0 ? ee : X) : h.last_lit && (F(h, !1), h.strm.avail_out === 0) ? w : $;
        }
        function f(h, q) {
          for (var C, i, s; ; ) {
            if (h.lookahead < Z) {
              if (me(h), h.lookahead < Z && q === b) return w;
              if (h.lookahead === 0) break;
            }
            if (C = 0, h.lookahead >= N && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + N - 1]) & h.hash_mask, C = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart), h.prev_length = h.match_length, h.prev_match = h.match_start, h.match_length = N - 1, C !== 0 && h.prev_length < h.max_lazy_match && h.strstart - C <= h.w_size - Z && (h.match_length = ne(h, C), h.match_length <= 5 && (h.strategy === 1 || h.match_length === N && 4096 < h.strstart - h.match_start) && (h.match_length = N - 1)), h.prev_length >= N && h.match_length <= h.prev_length) {
              for (s = h.strstart + h.lookahead - N, i = n._tr_tally(h, h.strstart - 1 - h.prev_match, h.prev_length - N), h.lookahead -= h.prev_length - 1, h.prev_length -= 2; ++h.strstart <= s && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + N - 1]) & h.hash_mask, C = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart), --h.prev_length != 0; ) ;
              if (h.match_available = 0, h.match_length = N - 1, h.strstart++, i && (F(h, !1), h.strm.avail_out === 0)) return w;
            } else if (h.match_available) {
              if ((i = n._tr_tally(h, 0, h.window[h.strstart - 1])) && F(h, !1), h.strstart++, h.lookahead--, h.strm.avail_out === 0) return w;
            } else h.match_available = 1, h.strstart++, h.lookahead--;
          }
          return h.match_available && (i = n._tr_tally(h, 0, h.window[h.strstart - 1]), h.match_available = 0), h.insert = h.strstart < N - 1 ? h.strstart : N - 1, q === I ? (F(h, !0), h.strm.avail_out === 0 ? ee : X) : h.last_lit && (F(h, !1), h.strm.avail_out === 0) ? w : $;
        }
        function j(h, q, C, i, s) {
          this.good_length = h, this.max_lazy = q, this.nice_length = C, this.max_chain = i, this.func = s;
        }
        function M() {
          this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = _, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new l.Buf16(2 * P), this.dyn_dtree = new l.Buf16(2 * (2 * x + 1)), this.bl_tree = new l.Buf16(2 * (2 * p + 1)), te(this.dyn_ltree), te(this.dyn_dtree), te(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new l.Buf16(U + 1), this.heap = new l.Buf16(2 * A + 1), te(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new l.Buf16(2 * A + 1), te(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
        }
        function re(h) {
          var q;
          return h && h.state ? (h.total_in = h.total_out = 0, h.data_type = R, (q = h.state).pending = 0, q.pending_out = 0, q.wrap < 0 && (q.wrap = -q.wrap), q.status = q.wrap ? O : H, h.adler = q.wrap === 2 ? 0 : 1, q.last_flush = b, n._tr_init(q), v) : le(h, m);
        }
        function D(h) {
          var q = re(h);
          return q === v && (function(C) {
            C.window_size = 2 * C.w_size, te(C.head), C.max_lazy_match = a[C.level].max_lazy, C.good_match = a[C.level].good_length, C.nice_match = a[C.level].nice_length, C.max_chain_length = a[C.level].max_chain, C.strstart = 0, C.block_start = 0, C.lookahead = 0, C.insert = 0, C.match_length = C.prev_length = N - 1, C.match_available = 0, C.ins_h = 0;
          })(h.state), q;
        }
        function B(h, q, C, i, s, d) {
          if (!h) return m;
          var L = 1;
          if (q === y && (q = 6), i < 0 ? (L = 0, i = -i) : 15 < i && (L = 2, i -= 16), s < 1 || k < s || C !== _ || i < 8 || 15 < i || q < 0 || 9 < q || d < 0 || T < d) return le(h, m);
          i === 8 && (i = 9);
          var K = new M();
          return (h.state = K).strm = h, K.wrap = L, K.gzhead = null, K.w_bits = i, K.w_size = 1 << K.w_bits, K.w_mask = K.w_size - 1, K.hash_bits = s + 7, K.hash_size = 1 << K.hash_bits, K.hash_mask = K.hash_size - 1, K.hash_shift = ~~((K.hash_bits + N - 1) / N), K.window = new l.Buf8(2 * K.w_size), K.head = new l.Buf16(K.hash_size), K.prev = new l.Buf16(K.w_size), K.lit_bufsize = 1 << s + 6, K.pending_buf_size = 4 * K.lit_bufsize, K.pending_buf = new l.Buf8(K.pending_buf_size), K.d_buf = 1 * K.lit_bufsize, K.l_buf = 3 * K.lit_bufsize, K.level = q, K.strategy = d, K.method = C, D(h);
        }
        a = [
          new j(0, 0, 0, 0, function(h, q) {
            var C = 65535;
            for (C > h.pending_buf_size - 5 && (C = h.pending_buf_size - 5); ; ) {
              if (h.lookahead <= 1) {
                if (me(h), h.lookahead === 0 && q === b) return w;
                if (h.lookahead === 0) break;
              }
              h.strstart += h.lookahead, h.lookahead = 0;
              var i = h.block_start + C;
              if ((h.strstart === 0 || h.strstart >= i) && (h.lookahead = h.strstart - i, h.strstart = i, F(h, !1), h.strm.avail_out === 0) || h.strstart - h.block_start >= h.w_size - Z && (F(h, !1), h.strm.avail_out === 0)) return w;
            }
            return h.insert = 0, q === I ? (F(h, !0), h.strm.avail_out === 0 ? ee : X) : (h.strstart > h.block_start && (F(h, !1), h.strm.avail_out), w);
          }),
          new j(4, 4, 8, 4, S),
          new j(4, 5, 16, 8, S),
          new j(4, 6, 32, 32, S),
          new j(4, 4, 16, 16, f),
          new j(8, 16, 32, 32, f),
          new j(8, 16, 128, 128, f),
          new j(8, 32, 128, 256, f),
          new j(32, 128, 258, 1024, f),
          new j(32, 258, 258, 4096, f)
        ], c.deflateInit = function(h, q) {
          return B(h, q, _, 15, 8, 0);
        }, c.deflateInit2 = B, c.deflateReset = D, c.deflateResetKeep = re, c.deflateSetHeader = function(h, q) {
          return h && h.state ? h.state.wrap !== 2 ? m : (h.state.gzhead = q, v) : m;
        }, c.deflate = function(h, q) {
          var C, i, s, d;
          if (!h || !h.state || 5 < q || q < 0) return h ? le(h, m) : m;
          if (i = h.state, !h.output || !h.input && h.avail_in !== 0 || i.status === 666 && q !== I) return le(h, h.avail_out === 0 ? -5 : m);
          if (i.strm = h, C = i.last_flush, i.last_flush = q, i.status === O) if (i.wrap === 2) h.adler = 0, Y(i, 31), Y(i, 139), Y(i, 8), i.gzhead ? (Y(i, (i.gzhead.text ? 1 : 0) + (i.gzhead.hcrc ? 2 : 0) + (i.gzhead.extra ? 4 : 0) + (i.gzhead.name ? 8 : 0) + (i.gzhead.comment ? 16 : 0)), Y(i, 255 & i.gzhead.time), Y(i, i.gzhead.time >> 8 & 255), Y(i, i.gzhead.time >> 16 & 255), Y(i, i.gzhead.time >> 24 & 255), Y(i, i.level === 9 ? 2 : 2 <= i.strategy || i.level < 2 ? 4 : 0), Y(i, 255 & i.gzhead.os), i.gzhead.extra && i.gzhead.extra.length && (Y(i, 255 & i.gzhead.extra.length), Y(i, i.gzhead.extra.length >> 8 & 255)), i.gzhead.hcrc && (h.adler = g(h.adler, i.pending_buf, i.pending, 0)), i.gzindex = 0, i.status = 69) : (Y(i, 0), Y(i, 0), Y(i, 0), Y(i, 0), Y(i, 0), Y(i, i.level === 9 ? 2 : 2 <= i.strategy || i.level < 2 ? 4 : 0), Y(i, 3), i.status = H);
          else {
            var L = _ + (i.w_bits - 8 << 4) << 8;
            L |= (2 <= i.strategy || i.level < 2 ? 0 : i.level < 6 ? 1 : i.level === 6 ? 2 : 3) << 6, i.strstart !== 0 && (L |= 32), L += 31 - L % 31, i.status = H, Q(i, L), i.strstart !== 0 && (Q(i, h.adler >>> 16), Q(i, 65535 & h.adler)), h.adler = 1;
          }
          if (i.status === 69) if (i.gzhead.extra) {
            for (s = i.pending; i.gzindex < (65535 & i.gzhead.extra.length) && (i.pending !== i.pending_buf_size || (i.gzhead.hcrc && i.pending > s && (h.adler = g(h.adler, i.pending_buf, i.pending - s, s)), V(h), s = i.pending, i.pending !== i.pending_buf_size)); ) Y(i, 255 & i.gzhead.extra[i.gzindex]), i.gzindex++;
            i.gzhead.hcrc && i.pending > s && (h.adler = g(h.adler, i.pending_buf, i.pending - s, s)), i.gzindex === i.gzhead.extra.length && (i.gzindex = 0, i.status = 73);
          } else i.status = 73;
          if (i.status === 73) if (i.gzhead.name) {
            s = i.pending;
            do {
              if (i.pending === i.pending_buf_size && (i.gzhead.hcrc && i.pending > s && (h.adler = g(h.adler, i.pending_buf, i.pending - s, s)), V(h), s = i.pending, i.pending === i.pending_buf_size)) {
                d = 1;
                break;
              }
              d = i.gzindex < i.gzhead.name.length ? 255 & i.gzhead.name.charCodeAt(i.gzindex++) : 0, Y(i, d);
            } while (d !== 0);
            i.gzhead.hcrc && i.pending > s && (h.adler = g(h.adler, i.pending_buf, i.pending - s, s)), d === 0 && (i.gzindex = 0, i.status = 91);
          } else i.status = 91;
          if (i.status === 91) if (i.gzhead.comment) {
            s = i.pending;
            do {
              if (i.pending === i.pending_buf_size && (i.gzhead.hcrc && i.pending > s && (h.adler = g(h.adler, i.pending_buf, i.pending - s, s)), V(h), s = i.pending, i.pending === i.pending_buf_size)) {
                d = 1;
                break;
              }
              d = i.gzindex < i.gzhead.comment.length ? 255 & i.gzhead.comment.charCodeAt(i.gzindex++) : 0, Y(i, d);
            } while (d !== 0);
            i.gzhead.hcrc && i.pending > s && (h.adler = g(h.adler, i.pending_buf, i.pending - s, s)), d === 0 && (i.status = 103);
          } else i.status = 103;
          if (i.status === 103 && (i.gzhead.hcrc ? (i.pending + 2 > i.pending_buf_size && V(h), i.pending + 2 <= i.pending_buf_size && (Y(i, 255 & h.adler), Y(i, h.adler >> 8 & 255), h.adler = 0, i.status = H)) : i.status = H), i.pending !== 0) {
            if (V(h), h.avail_out === 0) return i.last_flush = -1, v;
          } else if (h.avail_in === 0 && J(q) <= J(C) && q !== I) return le(h, -5);
          if (i.status === 666 && h.avail_in !== 0) return le(h, -5);
          if (h.avail_in !== 0 || i.lookahead !== 0 || q !== b && i.status !== 666) {
            var K = i.strategy === 2 ? (function(z, ae) {
              for (var ce; ; ) {
                if (z.lookahead === 0 && (me(z), z.lookahead === 0)) {
                  if (ae === b) return w;
                  break;
                }
                if (z.match_length = 0, ce = n._tr_tally(z, 0, z.window[z.strstart]), z.lookahead--, z.strstart++, ce && (F(z, !1), z.strm.avail_out === 0)) return w;
              }
              return z.insert = 0, ae === I ? (F(z, !0), z.strm.avail_out === 0 ? ee : X) : z.last_lit && (F(z, !1), z.strm.avail_out === 0) ? w : $;
            })(i, q) : i.strategy === 3 ? (function(z, ae) {
              for (var ce, se, de, ge, ve = z.window; ; ) {
                if (z.lookahead <= G) {
                  if (me(z), z.lookahead <= G && ae === b) return w;
                  if (z.lookahead === 0) break;
                }
                if (z.match_length = 0, z.lookahead >= N && 0 < z.strstart && (se = ve[de = z.strstart - 1]) === ve[++de] && se === ve[++de] && se === ve[++de]) {
                  ge = z.strstart + G;
                  do
                    ;
                  while (se === ve[++de] && se === ve[++de] && se === ve[++de] && se === ve[++de] && se === ve[++de] && se === ve[++de] && se === ve[++de] && se === ve[++de] && de < ge);
                  z.match_length = G - (ge - de), z.match_length > z.lookahead && (z.match_length = z.lookahead);
                }
                if (z.match_length >= N ? (ce = n._tr_tally(z, 1, z.match_length - N), z.lookahead -= z.match_length, z.strstart += z.match_length, z.match_length = 0) : (ce = n._tr_tally(z, 0, z.window[z.strstart]), z.lookahead--, z.strstart++), ce && (F(z, !1), z.strm.avail_out === 0)) return w;
              }
              return z.insert = 0, ae === I ? (F(z, !0), z.strm.avail_out === 0 ? ee : X) : z.last_lit && (F(z, !1), z.strm.avail_out === 0) ? w : $;
            })(i, q) : a[i.level].func(i, q);
            if (K !== ee && K !== X || (i.status = 666), K === w || K === ee) return h.avail_out === 0 && (i.last_flush = -1), v;
            if (K === $ && (q === 1 ? n._tr_align(i) : q !== 5 && (n._tr_stored_block(i, 0, 0, !1), q === 3 && (te(i.head), i.lookahead === 0 && (i.strstart = 0, i.block_start = 0, i.insert = 0))), V(h), h.avail_out === 0)) return i.last_flush = -1, v;
          }
          return q !== I ? v : i.wrap <= 0 ? 1 : (i.wrap === 2 ? (Y(i, 255 & h.adler), Y(i, h.adler >> 8 & 255), Y(i, h.adler >> 16 & 255), Y(i, h.adler >> 24 & 255), Y(i, 255 & h.total_in), Y(i, h.total_in >> 8 & 255), Y(i, h.total_in >> 16 & 255), Y(i, h.total_in >> 24 & 255)) : (Q(i, h.adler >>> 16), Q(i, 65535 & h.adler)), V(h), 0 < i.wrap && (i.wrap = -i.wrap), i.pending !== 0 ? v : 1);
        }, c.deflateEnd = function(h) {
          var q;
          return h && h.state ? (q = h.state.status) !== O && q !== 69 && q !== 73 && q !== 91 && q !== 103 && q !== H && q !== 666 ? le(h, m) : (h.state = null, q === H ? le(h, -3) : v) : m;
        }, c.deflateSetDictionary = function(h, q) {
          var C, i, s, d, L, K, z, ae, ce = q.length;
          if (!h || !h.state || (d = (C = h.state).wrap) === 2 || d === 1 && C.status !== O || C.lookahead) return m;
          for (d === 1 && (h.adler = u(h.adler, q, ce, 0)), C.wrap = 0, ce >= C.w_size && (d === 0 && (te(C.head), C.strstart = 0, C.block_start = 0, C.insert = 0), ae = new l.Buf8(C.w_size), l.arraySet(ae, q, ce - C.w_size, C.w_size, 0), q = ae, ce = C.w_size), L = h.avail_in, K = h.next_in, z = h.input, h.avail_in = ce, h.next_in = 0, h.input = q, me(C); C.lookahead >= N; ) {
            for (i = C.strstart, s = C.lookahead - (N - 1); C.ins_h = (C.ins_h << C.hash_shift ^ C.window[i + N - 1]) & C.hash_mask, C.prev[i & C.w_mask] = C.head[C.ins_h], C.head[C.ins_h] = i, i++, --s; ) ;
            C.strstart = i, C.lookahead = N - 1, me(C);
          }
          return C.strstart += C.lookahead, C.block_start = C.strstart, C.insert = C.lookahead, C.lookahead = 0, C.match_length = C.prev_length = N - 1, C.match_available = 0, h.next_in = K, h.input = z, h.avail_in = L, C.wrap = d, v;
        }, c.deflateInfo = "pako deflate (from Nodeca project)";
      }, {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./messages": 51,
        "./trees": 52
      }],
      47: [function(t, o, c) {
        o.exports = function() {
          this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
        };
      }, {}],
      48: [function(t, o, c) {
        o.exports = function(a, l) {
          var n = a.state, u = a.next_in, g, E, b, I, v, m, y, T, R, _, k, A, x, p, P, U, N, G, Z, O, H, w = a.input, $;
          g = u + (a.avail_in - 5), E = a.next_out, $ = a.output, b = E - (l - a.avail_out), I = E + (a.avail_out - 257), v = n.dmax, m = n.wsize, y = n.whave, T = n.wnext, R = n.window, _ = n.hold, k = n.bits, A = n.lencode, x = n.distcode, p = (1 << n.lenbits) - 1, P = (1 << n.distbits) - 1;
          e: do {
            k < 15 && (_ += w[u++] << k, k += 8, _ += w[u++] << k, k += 8), U = A[_ & p];
            t: for (; ; ) {
              if (_ >>>= N = U >>> 24, k -= N, (N = U >>> 16 & 255) === 0) $[E++] = 65535 & U;
              else {
                if (!(16 & N)) {
                  if ((64 & N) == 0) {
                    U = A[(65535 & U) + (_ & (1 << N) - 1)];
                    continue t;
                  }
                  if (32 & N) {
                    n.mode = 12;
                    break e;
                  }
                  a.msg = "invalid literal/length code", n.mode = 30;
                  break e;
                }
                G = 65535 & U, (N &= 15) && (k < N && (_ += w[u++] << k, k += 8), G += _ & (1 << N) - 1, _ >>>= N, k -= N), k < 15 && (_ += w[u++] << k, k += 8, _ += w[u++] << k, k += 8), U = x[_ & P];
                r: for (; ; ) {
                  if (_ >>>= N = U >>> 24, k -= N, !(16 & (N = U >>> 16 & 255))) {
                    if ((64 & N) == 0) {
                      U = x[(65535 & U) + (_ & (1 << N) - 1)];
                      continue r;
                    }
                    a.msg = "invalid distance code", n.mode = 30;
                    break e;
                  }
                  if (Z = 65535 & U, k < (N &= 15) && (_ += w[u++] << k, (k += 8) < N && (_ += w[u++] << k, k += 8)), v < (Z += _ & (1 << N) - 1)) {
                    a.msg = "invalid distance too far back", n.mode = 30;
                    break e;
                  }
                  if (_ >>>= N, k -= N, (N = E - b) < Z) {
                    if (y < (N = Z - N) && n.sane) {
                      a.msg = "invalid distance too far back", n.mode = 30;
                      break e;
                    }
                    if (H = R, (O = 0) === T) {
                      if (O += m - N, N < G) {
                        for (G -= N; $[E++] = R[O++], --N; ) ;
                        O = E - Z, H = $;
                      }
                    } else if (T < N) {
                      if (O += m + T - N, (N -= T) < G) {
                        for (G -= N; $[E++] = R[O++], --N; ) ;
                        if (O = 0, T < G) {
                          for (G -= N = T; $[E++] = R[O++], --N; ) ;
                          O = E - Z, H = $;
                        }
                      }
                    } else if (O += T - N, N < G) {
                      for (G -= N; $[E++] = R[O++], --N; ) ;
                      O = E - Z, H = $;
                    }
                    for (; 2 < G; ) $[E++] = H[O++], $[E++] = H[O++], $[E++] = H[O++], G -= 3;
                    G && ($[E++] = H[O++], 1 < G && ($[E++] = H[O++]));
                  } else {
                    for (O = E - Z; $[E++] = $[O++], $[E++] = $[O++], $[E++] = $[O++], 2 < (G -= 3); ) ;
                    G && ($[E++] = $[O++], 1 < G && ($[E++] = $[O++]));
                  }
                  break;
                }
              }
              break;
            }
          } while (u < g && E < I);
          u -= G = k >> 3, _ &= (1 << (k -= G << 3)) - 1, a.next_in = u, a.next_out = E, a.avail_in = u < g ? g - u + 5 : 5 - (u - g), a.avail_out = E < I ? I - E + 257 : 257 - (E - I), n.hold = _, n.bits = k;
        };
      }, {}],
      49: [function(t, o, c) {
        var a = t("../utils/common"), l = t("./adler32"), n = t("./crc32"), u = t("./inffast"), g = t("./inftrees"), E = 1, b = 2, I = 0, v = -2, m = 1, y = 852, T = 592;
        function R(O) {
          return (O >>> 24 & 255) + (O >>> 8 & 65280) + ((65280 & O) << 8) + ((255 & O) << 24);
        }
        function _() {
          this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new a.Buf16(320), this.work = new a.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
        }
        function k(O) {
          var H;
          return O && O.state ? (H = O.state, O.total_in = O.total_out = H.total = 0, O.msg = "", H.wrap && (O.adler = 1 & H.wrap), H.mode = m, H.last = 0, H.havedict = 0, H.dmax = 32768, H.head = null, H.hold = 0, H.bits = 0, H.lencode = H.lendyn = new a.Buf32(y), H.distcode = H.distdyn = new a.Buf32(T), H.sane = 1, H.back = -1, I) : v;
        }
        function A(O) {
          var H;
          return O && O.state ? ((H = O.state).wsize = 0, H.whave = 0, H.wnext = 0, k(O)) : v;
        }
        function x(O, H) {
          var w, $;
          return O && O.state ? ($ = O.state, H < 0 ? (w = 0, H = -H) : (w = 1 + (H >> 4), H < 48 && (H &= 15)), H && (H < 8 || 15 < H) ? v : ($.window !== null && $.wbits !== H && ($.window = null), $.wrap = w, $.wbits = H, A(O))) : v;
        }
        function p(O, H) {
          var w, $;
          return O ? ($ = new _(), (O.state = $).window = null, (w = x(O, H)) !== I && (O.state = null), w) : v;
        }
        var P, U, N = !0;
        function G(O) {
          if (N) {
            var H;
            for (P = new a.Buf32(512), U = new a.Buf32(32), H = 0; H < 144; ) O.lens[H++] = 8;
            for (; H < 256; ) O.lens[H++] = 9;
            for (; H < 280; ) O.lens[H++] = 7;
            for (; H < 288; ) O.lens[H++] = 8;
            for (g(E, O.lens, 0, 288, P, 0, O.work, { bits: 9 }), H = 0; H < 32; ) O.lens[H++] = 5;
            g(b, O.lens, 0, 32, U, 0, O.work, { bits: 5 }), N = !1;
          }
          O.lencode = P, O.lenbits = 9, O.distcode = U, O.distbits = 5;
        }
        function Z(O, H, w, $) {
          var ee, X = O.state;
          return X.window === null && (X.wsize = 1 << X.wbits, X.wnext = 0, X.whave = 0, X.window = new a.Buf8(X.wsize)), $ >= X.wsize ? (a.arraySet(X.window, H, w - X.wsize, X.wsize, 0), X.wnext = 0, X.whave = X.wsize) : ($ < (ee = X.wsize - X.wnext) && (ee = $), a.arraySet(X.window, H, w - $, ee, X.wnext), ($ -= ee) ? (a.arraySet(X.window, H, w - $, $, 0), X.wnext = $, X.whave = X.wsize) : (X.wnext += ee, X.wnext === X.wsize && (X.wnext = 0), X.whave < X.wsize && (X.whave += ee))), 0;
        }
        c.inflateReset = A, c.inflateReset2 = x, c.inflateResetKeep = k, c.inflateInit = function(O) {
          return p(O, 15);
        }, c.inflateInit2 = p, c.inflate = function(O, H) {
          var w, $, ee, X, le, J, te, V, F, Y, Q, ne, me, S, f, j, M, re, D, B, h, q, C, i, s = 0, d = new a.Buf8(4), L = [
            16,
            17,
            18,
            0,
            8,
            7,
            9,
            6,
            10,
            5,
            11,
            4,
            12,
            3,
            13,
            2,
            14,
            1,
            15
          ];
          if (!O || !O.state || !O.output || !O.input && O.avail_in !== 0) return v;
          (w = O.state).mode === 12 && (w.mode = 13), le = O.next_out, ee = O.output, te = O.avail_out, X = O.next_in, $ = O.input, J = O.avail_in, V = w.hold, F = w.bits, Y = J, Q = te, q = I;
          e: for (; ; ) switch (w.mode) {
            case m:
              if (w.wrap === 0) {
                w.mode = 13;
                break;
              }
              for (; F < 16; ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              if (2 & w.wrap && V === 35615) {
                d[w.check = 0] = 255 & V, d[1] = V >>> 8 & 255, w.check = n(w.check, d, 2, 0), F = V = 0, w.mode = 2;
                break;
              }
              if (w.flags = 0, w.head && (w.head.done = !1), !(1 & w.wrap) || (((255 & V) << 8) + (V >> 8)) % 31) {
                O.msg = "incorrect header check", w.mode = 30;
                break;
              }
              if ((15 & V) != 8) {
                O.msg = "unknown compression method", w.mode = 30;
                break;
              }
              if (F -= 4, h = 8 + (15 & (V >>>= 4)), w.wbits === 0) w.wbits = h;
              else if (h > w.wbits) {
                O.msg = "invalid window size", w.mode = 30;
                break;
              }
              w.dmax = 1 << h, O.adler = w.check = 1, w.mode = 512 & V ? 10 : 12, F = V = 0;
              break;
            case 2:
              for (; F < 16; ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              if (w.flags = V, (255 & w.flags) != 8) {
                O.msg = "unknown compression method", w.mode = 30;
                break;
              }
              if (57344 & w.flags) {
                O.msg = "unknown header flags set", w.mode = 30;
                break;
              }
              w.head && (w.head.text = V >> 8 & 1), 512 & w.flags && (d[0] = 255 & V, d[1] = V >>> 8 & 255, w.check = n(w.check, d, 2, 0)), F = V = 0, w.mode = 3;
            case 3:
              for (; F < 32; ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              w.head && (w.head.time = V), 512 & w.flags && (d[0] = 255 & V, d[1] = V >>> 8 & 255, d[2] = V >>> 16 & 255, d[3] = V >>> 24 & 255, w.check = n(w.check, d, 4, 0)), F = V = 0, w.mode = 4;
            case 4:
              for (; F < 16; ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              w.head && (w.head.xflags = 255 & V, w.head.os = V >> 8), 512 & w.flags && (d[0] = 255 & V, d[1] = V >>> 8 & 255, w.check = n(w.check, d, 2, 0)), F = V = 0, w.mode = 5;
            case 5:
              if (1024 & w.flags) {
                for (; F < 16; ) {
                  if (J === 0) break e;
                  J--, V += $[X++] << F, F += 8;
                }
                w.length = V, w.head && (w.head.extra_len = V), 512 & w.flags && (d[0] = 255 & V, d[1] = V >>> 8 & 255, w.check = n(w.check, d, 2, 0)), F = V = 0;
              } else w.head && (w.head.extra = null);
              w.mode = 6;
            case 6:
              if (1024 & w.flags && (J < (ne = w.length) && (ne = J), ne && (w.head && (h = w.head.extra_len - w.length, w.head.extra || (w.head.extra = new Array(w.head.extra_len)), a.arraySet(w.head.extra, $, X, ne, h)), 512 & w.flags && (w.check = n(w.check, $, ne, X)), J -= ne, X += ne, w.length -= ne), w.length)) break e;
              w.length = 0, w.mode = 7;
            case 7:
              if (2048 & w.flags) {
                if (J === 0) break e;
                for (ne = 0; h = $[X + ne++], w.head && h && w.length < 65536 && (w.head.name += String.fromCharCode(h)), h && ne < J; ) ;
                if (512 & w.flags && (w.check = n(w.check, $, ne, X)), J -= ne, X += ne, h) break e;
              } else w.head && (w.head.name = null);
              w.length = 0, w.mode = 8;
            case 8:
              if (4096 & w.flags) {
                if (J === 0) break e;
                for (ne = 0; h = $[X + ne++], w.head && h && w.length < 65536 && (w.head.comment += String.fromCharCode(h)), h && ne < J; ) ;
                if (512 & w.flags && (w.check = n(w.check, $, ne, X)), J -= ne, X += ne, h) break e;
              } else w.head && (w.head.comment = null);
              w.mode = 9;
            case 9:
              if (512 & w.flags) {
                for (; F < 16; ) {
                  if (J === 0) break e;
                  J--, V += $[X++] << F, F += 8;
                }
                if (V !== (65535 & w.check)) {
                  O.msg = "header crc mismatch", w.mode = 30;
                  break;
                }
                F = V = 0;
              }
              w.head && (w.head.hcrc = w.flags >> 9 & 1, w.head.done = !0), O.adler = w.check = 0, w.mode = 12;
              break;
            case 10:
              for (; F < 32; ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              O.adler = w.check = R(V), F = V = 0, w.mode = 11;
            case 11:
              if (w.havedict === 0) return O.next_out = le, O.avail_out = te, O.next_in = X, O.avail_in = J, w.hold = V, w.bits = F, 2;
              O.adler = w.check = 1, w.mode = 12;
            case 12:
              if (H === 5 || H === 6) break e;
            case 13:
              if (w.last) {
                V >>>= 7 & F, F -= 7 & F, w.mode = 27;
                break;
              }
              for (; F < 3; ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              switch (w.last = 1 & V, F -= 1, 3 & (V >>>= 1)) {
                case 0:
                  w.mode = 14;
                  break;
                case 1:
                  if (G(w), w.mode = 20, H !== 6) break;
                  V >>>= 2, F -= 2;
                  break e;
                case 2:
                  w.mode = 17;
                  break;
                case 3:
                  O.msg = "invalid block type", w.mode = 30;
              }
              V >>>= 2, F -= 2;
              break;
            case 14:
              for (V >>>= 7 & F, F -= 7 & F; F < 32; ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              if ((65535 & V) != (V >>> 16 ^ 65535)) {
                O.msg = "invalid stored block lengths", w.mode = 30;
                break;
              }
              if (w.length = 65535 & V, F = V = 0, w.mode = 15, H === 6) break e;
            case 15:
              w.mode = 16;
            case 16:
              if (ne = w.length) {
                if (J < ne && (ne = J), te < ne && (ne = te), ne === 0) break e;
                a.arraySet(ee, $, X, ne, le), J -= ne, X += ne, te -= ne, le += ne, w.length -= ne;
                break;
              }
              w.mode = 12;
              break;
            case 17:
              for (; F < 14; ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              if (w.nlen = 257 + (31 & V), V >>>= 5, F -= 5, w.ndist = 1 + (31 & V), V >>>= 5, F -= 5, w.ncode = 4 + (15 & V), V >>>= 4, F -= 4, 286 < w.nlen || 30 < w.ndist) {
                O.msg = "too many length or distance symbols", w.mode = 30;
                break;
              }
              w.have = 0, w.mode = 18;
            case 18:
              for (; w.have < w.ncode; ) {
                for (; F < 3; ) {
                  if (J === 0) break e;
                  J--, V += $[X++] << F, F += 8;
                }
                w.lens[L[w.have++]] = 7 & V, V >>>= 3, F -= 3;
              }
              for (; w.have < 19; ) w.lens[L[w.have++]] = 0;
              if (w.lencode = w.lendyn, w.lenbits = 7, C = { bits: w.lenbits }, q = g(0, w.lens, 0, 19, w.lencode, 0, w.work, C), w.lenbits = C.bits, q) {
                O.msg = "invalid code lengths set", w.mode = 30;
                break;
              }
              w.have = 0, w.mode = 19;
            case 19:
              for (; w.have < w.nlen + w.ndist; ) {
                for (; j = (s = w.lencode[V & (1 << w.lenbits) - 1]) >>> 16 & 255, M = 65535 & s, !((f = s >>> 24) <= F); ) {
                  if (J === 0) break e;
                  J--, V += $[X++] << F, F += 8;
                }
                if (M < 16) V >>>= f, F -= f, w.lens[w.have++] = M;
                else {
                  if (M === 16) {
                    for (i = f + 2; F < i; ) {
                      if (J === 0) break e;
                      J--, V += $[X++] << F, F += 8;
                    }
                    if (V >>>= f, F -= f, w.have === 0) {
                      O.msg = "invalid bit length repeat", w.mode = 30;
                      break;
                    }
                    h = w.lens[w.have - 1], ne = 3 + (3 & V), V >>>= 2, F -= 2;
                  } else if (M === 17) {
                    for (i = f + 3; F < i; ) {
                      if (J === 0) break e;
                      J--, V += $[X++] << F, F += 8;
                    }
                    F -= f, h = 0, ne = 3 + (7 & (V >>>= f)), V >>>= 3, F -= 3;
                  } else {
                    for (i = f + 7; F < i; ) {
                      if (J === 0) break e;
                      J--, V += $[X++] << F, F += 8;
                    }
                    F -= f, h = 0, ne = 11 + (127 & (V >>>= f)), V >>>= 7, F -= 7;
                  }
                  if (w.have + ne > w.nlen + w.ndist) {
                    O.msg = "invalid bit length repeat", w.mode = 30;
                    break;
                  }
                  for (; ne--; ) w.lens[w.have++] = h;
                }
              }
              if (w.mode === 30) break;
              if (w.lens[256] === 0) {
                O.msg = "invalid code -- missing end-of-block", w.mode = 30;
                break;
              }
              if (w.lenbits = 9, C = { bits: w.lenbits }, q = g(E, w.lens, 0, w.nlen, w.lencode, 0, w.work, C), w.lenbits = C.bits, q) {
                O.msg = "invalid literal/lengths set", w.mode = 30;
                break;
              }
              if (w.distbits = 6, w.distcode = w.distdyn, C = { bits: w.distbits }, q = g(b, w.lens, w.nlen, w.ndist, w.distcode, 0, w.work, C), w.distbits = C.bits, q) {
                O.msg = "invalid distances set", w.mode = 30;
                break;
              }
              if (w.mode = 20, H === 6) break e;
            case 20:
              w.mode = 21;
            case 21:
              if (6 <= J && 258 <= te) {
                O.next_out = le, O.avail_out = te, O.next_in = X, O.avail_in = J, w.hold = V, w.bits = F, u(O, Q), le = O.next_out, ee = O.output, te = O.avail_out, X = O.next_in, $ = O.input, J = O.avail_in, V = w.hold, F = w.bits, w.mode === 12 && (w.back = -1);
                break;
              }
              for (w.back = 0; j = (s = w.lencode[V & (1 << w.lenbits) - 1]) >>> 16 & 255, M = 65535 & s, !((f = s >>> 24) <= F); ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              if (j && (240 & j) == 0) {
                for (re = f, D = j, B = M; j = (s = w.lencode[B + ((V & (1 << re + D) - 1) >> re)]) >>> 16 & 255, M = 65535 & s, !(re + (f = s >>> 24) <= F); ) {
                  if (J === 0) break e;
                  J--, V += $[X++] << F, F += 8;
                }
                V >>>= re, F -= re, w.back += re;
              }
              if (V >>>= f, F -= f, w.back += f, w.length = M, j === 0) {
                w.mode = 26;
                break;
              }
              if (32 & j) {
                w.back = -1, w.mode = 12;
                break;
              }
              if (64 & j) {
                O.msg = "invalid literal/length code", w.mode = 30;
                break;
              }
              w.extra = 15 & j, w.mode = 22;
            case 22:
              if (w.extra) {
                for (i = w.extra; F < i; ) {
                  if (J === 0) break e;
                  J--, V += $[X++] << F, F += 8;
                }
                w.length += V & (1 << w.extra) - 1, V >>>= w.extra, F -= w.extra, w.back += w.extra;
              }
              w.was = w.length, w.mode = 23;
            case 23:
              for (; j = (s = w.distcode[V & (1 << w.distbits) - 1]) >>> 16 & 255, M = 65535 & s, !((f = s >>> 24) <= F); ) {
                if (J === 0) break e;
                J--, V += $[X++] << F, F += 8;
              }
              if ((240 & j) == 0) {
                for (re = f, D = j, B = M; j = (s = w.distcode[B + ((V & (1 << re + D) - 1) >> re)]) >>> 16 & 255, M = 65535 & s, !(re + (f = s >>> 24) <= F); ) {
                  if (J === 0) break e;
                  J--, V += $[X++] << F, F += 8;
                }
                V >>>= re, F -= re, w.back += re;
              }
              if (V >>>= f, F -= f, w.back += f, 64 & j) {
                O.msg = "invalid distance code", w.mode = 30;
                break;
              }
              w.offset = M, w.extra = 15 & j, w.mode = 24;
            case 24:
              if (w.extra) {
                for (i = w.extra; F < i; ) {
                  if (J === 0) break e;
                  J--, V += $[X++] << F, F += 8;
                }
                w.offset += V & (1 << w.extra) - 1, V >>>= w.extra, F -= w.extra, w.back += w.extra;
              }
              if (w.offset > w.dmax) {
                O.msg = "invalid distance too far back", w.mode = 30;
                break;
              }
              w.mode = 25;
            case 25:
              if (te === 0) break e;
              if (ne = Q - te, w.offset > ne) {
                if ((ne = w.offset - ne) > w.whave && w.sane) {
                  O.msg = "invalid distance too far back", w.mode = 30;
                  break;
                }
                me = ne > w.wnext ? (ne -= w.wnext, w.wsize - ne) : w.wnext - ne, ne > w.length && (ne = w.length), S = w.window;
              } else S = ee, me = le - w.offset, ne = w.length;
              for (te < ne && (ne = te), te -= ne, w.length -= ne; ee[le++] = S[me++], --ne; ) ;
              w.length === 0 && (w.mode = 21);
              break;
            case 26:
              if (te === 0) break e;
              ee[le++] = w.length, te--, w.mode = 21;
              break;
            case 27:
              if (w.wrap) {
                for (; F < 32; ) {
                  if (J === 0) break e;
                  J--, V |= $[X++] << F, F += 8;
                }
                if (Q -= te, O.total_out += Q, w.total += Q, Q && (O.adler = w.check = w.flags ? n(w.check, ee, Q, le - Q) : l(w.check, ee, Q, le - Q)), Q = te, (w.flags ? V : R(V)) !== w.check) {
                  O.msg = "incorrect data check", w.mode = 30;
                  break;
                }
                F = V = 0;
              }
              w.mode = 28;
            case 28:
              if (w.wrap && w.flags) {
                for (; F < 32; ) {
                  if (J === 0) break e;
                  J--, V += $[X++] << F, F += 8;
                }
                if (V !== (4294967295 & w.total)) {
                  O.msg = "incorrect length check", w.mode = 30;
                  break;
                }
                F = V = 0;
              }
              w.mode = 29;
            case 29:
              q = 1;
              break e;
            case 30:
              q = -3;
              break e;
            case 31:
              return -4;
            case 32:
            default:
              return v;
          }
          return O.next_out = le, O.avail_out = te, O.next_in = X, O.avail_in = J, w.hold = V, w.bits = F, (w.wsize || Q !== O.avail_out && w.mode < 30 && (w.mode < 27 || H !== 4)) && Z(O, O.output, O.next_out, Q - O.avail_out) ? (w.mode = 31, -4) : (Y -= O.avail_in, Q -= O.avail_out, O.total_in += Y, O.total_out += Q, w.total += Q, w.wrap && Q && (O.adler = w.check = w.flags ? n(w.check, ee, Q, O.next_out - Q) : l(w.check, ee, Q, O.next_out - Q)), O.data_type = w.bits + (w.last ? 64 : 0) + (w.mode === 12 ? 128 : 0) + (w.mode === 20 || w.mode === 15 ? 256 : 0), (Y == 0 && Q === 0 || H === 4) && q === I && (q = -5), q);
        }, c.inflateEnd = function(O) {
          if (!O || !O.state) return v;
          var H = O.state;
          return H.window && (H.window = null), O.state = null, I;
        }, c.inflateGetHeader = function(O, H) {
          var w;
          return O && O.state ? (2 & (w = O.state).wrap) == 0 ? v : ((w.head = H).done = !1, I) : v;
        }, c.inflateSetDictionary = function(O, H) {
          var w, $ = H.length;
          return O && O.state ? (w = O.state).wrap !== 0 && w.mode !== 11 ? v : w.mode === 11 && l(1, H, $, 0) !== w.check ? -3 : Z(O, H, $, $) ? (w.mode = 31, -4) : (w.havedict = 1, I) : v;
        }, c.inflateInfo = "pako inflate (from Nodeca project)";
      }, {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./inffast": 48,
        "./inftrees": 50
      }],
      50: [function(t, o, c) {
        var a = t("../utils/common"), l = [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          15,
          17,
          19,
          23,
          27,
          31,
          35,
          43,
          51,
          59,
          67,
          83,
          99,
          115,
          131,
          163,
          195,
          227,
          258,
          0,
          0
        ], n = [
          16,
          16,
          16,
          16,
          16,
          16,
          16,
          16,
          17,
          17,
          17,
          17,
          18,
          18,
          18,
          18,
          19,
          19,
          19,
          19,
          20,
          20,
          20,
          20,
          21,
          21,
          21,
          21,
          16,
          72,
          78
        ], u = [
          1,
          2,
          3,
          4,
          5,
          7,
          9,
          13,
          17,
          25,
          33,
          49,
          65,
          97,
          129,
          193,
          257,
          385,
          513,
          769,
          1025,
          1537,
          2049,
          3073,
          4097,
          6145,
          8193,
          12289,
          16385,
          24577,
          0,
          0
        ], g = [
          16,
          16,
          16,
          16,
          17,
          17,
          18,
          18,
          19,
          19,
          20,
          20,
          21,
          21,
          22,
          22,
          23,
          23,
          24,
          24,
          25,
          25,
          26,
          26,
          27,
          27,
          28,
          28,
          29,
          29,
          64,
          64
        ];
        o.exports = function(E, b, I, v, m, y, T, R) {
          var _, k, A, x, p, P, U, N, G, Z = R.bits, O = 0, H = 0, w = 0, $ = 0, ee = 0, X = 0, le = 0, J = 0, te = 0, V = 0, F = null, Y = 0, Q = new a.Buf16(16), ne = new a.Buf16(16), me = null, S = 0;
          for (O = 0; O <= 15; O++) Q[O] = 0;
          for (H = 0; H < v; H++) Q[b[I + H]]++;
          for (ee = Z, $ = 15; 1 <= $ && Q[$] === 0; $--) ;
          if ($ < ee && (ee = $), $ === 0) return m[y++] = 20971520, m[y++] = 20971520, R.bits = 1, 0;
          for (w = 1; w < $ && Q[w] === 0; w++) ;
          for (ee < w && (ee = w), O = J = 1; O <= 15; O++) if (J <<= 1, (J -= Q[O]) < 0) return -1;
          if (0 < J && (E === 0 || $ !== 1)) return -1;
          for (ne[1] = 0, O = 1; O < 15; O++) ne[O + 1] = ne[O] + Q[O];
          for (H = 0; H < v; H++) b[I + H] !== 0 && (T[ne[b[I + H]]++] = H);
          if (P = E === 0 ? (F = me = T, 19) : E === 1 ? (F = l, Y -= 257, me = n, S -= 257, 256) : (F = u, me = g, -1), O = w, p = y, le = H = V = 0, A = -1, x = (te = 1 << (X = ee)) - 1, E === 1 && 852 < te || E === 2 && 592 < te) return 1;
          for (; ; ) {
            for (U = O - le, G = T[H] < P ? (N = 0, T[H]) : T[H] > P ? (N = me[S + T[H]], F[Y + T[H]]) : (N = 96, 0), _ = 1 << O - le, w = k = 1 << X; m[p + (V >> le) + (k -= _)] = U << 24 | N << 16 | G | 0, k !== 0; ) ;
            for (_ = 1 << O - 1; V & _; ) _ >>= 1;
            if (_ !== 0 ? (V &= _ - 1, V += _) : V = 0, H++, --Q[O] == 0) {
              if (O === $) break;
              O = b[I + T[H]];
            }
            if (ee < O && (V & x) !== A) {
              for (le === 0 && (le = ee), p += w, J = 1 << (X = O - le); X + le < $ && !((J -= Q[X + le]) <= 0); ) X++, J <<= 1;
              if (te += 1 << X, E === 1 && 852 < te || E === 2 && 592 < te) return 1;
              m[A = V & x] = ee << 24 | X << 16 | p - y | 0;
            }
          }
          return V !== 0 && (m[p + V] = O - le << 24 | 4194304), R.bits = ee, 0;
        };
      }, { "../utils/common": 41 }],
      51: [function(t, o, c) {
        o.exports = {
          2: "need dictionary",
          1: "stream end",
          0: "",
          "-1": "file error",
          "-2": "stream error",
          "-3": "data error",
          "-4": "insufficient memory",
          "-5": "buffer error",
          "-6": "incompatible version"
        };
      }, {}],
      52: [function(t, o, c) {
        var a = t("../utils/common"), l = 0, n = 1;
        function u(s) {
          for (var d = s.length; 0 <= --d; ) s[d] = 0;
        }
        var g = 0, E = 29, b = 256, I = b + 1 + E, v = 30, m = 19, y = 2 * I + 1, T = 15, R = 16, _ = 7, k = 256, A = 16, x = 17, p = 18, P = [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          1,
          1,
          1,
          1,
          2,
          2,
          2,
          2,
          3,
          3,
          3,
          3,
          4,
          4,
          4,
          4,
          5,
          5,
          5,
          5,
          0
        ], U = [
          0,
          0,
          0,
          0,
          1,
          1,
          2,
          2,
          3,
          3,
          4,
          4,
          5,
          5,
          6,
          6,
          7,
          7,
          8,
          8,
          9,
          9,
          10,
          10,
          11,
          11,
          12,
          12,
          13,
          13
        ], N = [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          2,
          3,
          7
        ], G = [
          16,
          17,
          18,
          0,
          8,
          7,
          9,
          6,
          10,
          5,
          11,
          4,
          12,
          3,
          13,
          2,
          14,
          1,
          15
        ], Z = new Array(2 * (I + 2));
        u(Z);
        var O = new Array(2 * v);
        u(O);
        var H = new Array(512);
        u(H);
        var w = new Array(256);
        u(w);
        var $ = new Array(E);
        u($);
        var ee, X, le, J = new Array(v);
        function te(s, d, L, K, z) {
          this.static_tree = s, this.extra_bits = d, this.extra_base = L, this.elems = K, this.max_length = z, this.has_stree = s && s.length;
        }
        function V(s, d) {
          this.dyn_tree = s, this.max_code = 0, this.stat_desc = d;
        }
        function F(s) {
          return s < 256 ? H[s] : H[256 + (s >>> 7)];
        }
        function Y(s, d) {
          s.pending_buf[s.pending++] = 255 & d, s.pending_buf[s.pending++] = d >>> 8 & 255;
        }
        function Q(s, d, L) {
          s.bi_valid > R - L ? (s.bi_buf |= d << s.bi_valid & 65535, Y(s, s.bi_buf), s.bi_buf = d >> R - s.bi_valid, s.bi_valid += L - R) : (s.bi_buf |= d << s.bi_valid & 65535, s.bi_valid += L);
        }
        function ne(s, d, L) {
          Q(s, L[2 * d], L[2 * d + 1]);
        }
        function me(s, d) {
          for (var L = 0; L |= 1 & s, s >>>= 1, L <<= 1, 0 < --d; ) ;
          return L >>> 1;
        }
        function S(s, d, L) {
          var K, z, ae = new Array(T + 1), ce = 0;
          for (K = 1; K <= T; K++) ae[K] = ce = ce + L[K - 1] << 1;
          for (z = 0; z <= d; z++) {
            var se = s[2 * z + 1];
            se !== 0 && (s[2 * z] = me(ae[se]++, se));
          }
        }
        function f(s) {
          var d;
          for (d = 0; d < I; d++) s.dyn_ltree[2 * d] = 0;
          for (d = 0; d < v; d++) s.dyn_dtree[2 * d] = 0;
          for (d = 0; d < m; d++) s.bl_tree[2 * d] = 0;
          s.dyn_ltree[2 * k] = 1, s.opt_len = s.static_len = 0, s.last_lit = s.matches = 0;
        }
        function j(s) {
          8 < s.bi_valid ? Y(s, s.bi_buf) : 0 < s.bi_valid && (s.pending_buf[s.pending++] = s.bi_buf), s.bi_buf = 0, s.bi_valid = 0;
        }
        function M(s, d, L, K) {
          var z = 2 * d, ae = 2 * L;
          return s[z] < s[ae] || s[z] === s[ae] && K[d] <= K[L];
        }
        function re(s, d, L) {
          for (var K = s.heap[L], z = L << 1; z <= s.heap_len && (z < s.heap_len && M(d, s.heap[z + 1], s.heap[z], s.depth) && z++, !M(d, K, s.heap[z], s.depth)); ) s.heap[L] = s.heap[z], L = z, z <<= 1;
          s.heap[L] = K;
        }
        function D(s, d, L) {
          var K, z, ae, ce, se = 0;
          if (s.last_lit !== 0) for (; K = s.pending_buf[s.d_buf + 2 * se] << 8 | s.pending_buf[s.d_buf + 2 * se + 1], z = s.pending_buf[s.l_buf + se], se++, K === 0 ? ne(s, z, d) : (ne(s, (ae = w[z]) + b + 1, d), (ce = P[ae]) !== 0 && Q(s, z -= $[ae], ce), ne(s, ae = F(--K), L), (ce = U[ae]) !== 0 && Q(s, K -= J[ae], ce)), se < s.last_lit; ) ;
          ne(s, k, d);
        }
        function B(s, d) {
          var L, K, z, ae = d.dyn_tree, ce = d.stat_desc.static_tree, se = d.stat_desc.has_stree, de = d.stat_desc.elems, ge = -1;
          for (s.heap_len = 0, s.heap_max = y, L = 0; L < de; L++) ae[2 * L] !== 0 ? (s.heap[++s.heap_len] = ge = L, s.depth[L] = 0) : ae[2 * L + 1] = 0;
          for (; s.heap_len < 2; ) ae[2 * (z = s.heap[++s.heap_len] = ge < 2 ? ++ge : 0)] = 1, s.depth[z] = 0, s.opt_len--, se && (s.static_len -= ce[2 * z + 1]);
          for (d.max_code = ge, L = s.heap_len >> 1; 1 <= L; L--) re(s, ae, L);
          for (z = de; L = s.heap[1], s.heap[1] = s.heap[s.heap_len--], re(s, ae, 1), K = s.heap[1], s.heap[--s.heap_max] = L, s.heap[--s.heap_max] = K, ae[2 * z] = ae[2 * L] + ae[2 * K], s.depth[z] = (s.depth[L] >= s.depth[K] ? s.depth[L] : s.depth[K]) + 1, ae[2 * L + 1] = ae[2 * K + 1] = z, s.heap[1] = z++, re(s, ae, 1), 2 <= s.heap_len; ) ;
          s.heap[--s.heap_max] = s.heap[1], (function(ve, Re) {
            var Ke, Ue, ot, Ce, mt, Pt, je = Re.dyn_tree, Ft = Re.max_code, xr = Re.stat_desc.static_tree, _r = Re.stat_desc.has_stree, Qt = Re.stat_desc.extra_bits, ue = Re.stat_desc.extra_base, we = Re.stat_desc.max_length, Ee = 0;
            for (Ce = 0; Ce <= T; Ce++) ve.bl_count[Ce] = 0;
            for (je[2 * ve.heap[ve.heap_max] + 1] = 0, Ke = ve.heap_max + 1; Ke < y; Ke++) we < (Ce = je[2 * je[2 * (Ue = ve.heap[Ke]) + 1] + 1] + 1) && (Ce = we, Ee++), je[2 * Ue + 1] = Ce, Ft < Ue || (ve.bl_count[Ce]++, mt = 0, ue <= Ue && (mt = Qt[Ue - ue]), Pt = je[2 * Ue], ve.opt_len += Pt * (Ce + mt), _r && (ve.static_len += Pt * (xr[2 * Ue + 1] + mt)));
            if (Ee !== 0) {
              do {
                for (Ce = we - 1; ve.bl_count[Ce] === 0; ) Ce--;
                ve.bl_count[Ce]--, ve.bl_count[Ce + 1] += 2, ve.bl_count[we]--, Ee -= 2;
              } while (0 < Ee);
              for (Ce = we; Ce !== 0; Ce--) for (Ue = ve.bl_count[Ce]; Ue !== 0; ) Ft < (ot = ve.heap[--Ke]) || (je[2 * ot + 1] !== Ce && (ve.opt_len += (Ce - je[2 * ot + 1]) * je[2 * ot], je[2 * ot + 1] = Ce), Ue--);
            }
          })(s, d), S(ae, ge, s.bl_count);
        }
        function h(s, d, L) {
          var K, z, ae = -1, ce = d[1], se = 0, de = 7, ge = 4;
          for (ce === 0 && (de = 138, ge = 3), d[2 * (L + 1) + 1] = 65535, K = 0; K <= L; K++) z = ce, ce = d[2 * (K + 1) + 1], ++se < de && z === ce || (se < ge ? s.bl_tree[2 * z] += se : z !== 0 ? (z !== ae && s.bl_tree[2 * z]++, s.bl_tree[2 * A]++) : se <= 10 ? s.bl_tree[2 * x]++ : s.bl_tree[2 * p]++, ae = z, ge = (se = 0) === ce ? (de = 138, 3) : z === ce ? (de = 6, 3) : (de = 7, 4));
        }
        function q(s, d, L) {
          var K, z, ae = -1, ce = d[1], se = 0, de = 7, ge = 4;
          for (ce === 0 && (de = 138, ge = 3), K = 0; K <= L; K++) if (z = ce, ce = d[2 * (K + 1) + 1], !(++se < de && z === ce)) {
            if (se < ge) for (; ne(s, z, s.bl_tree), --se != 0; ) ;
            else z !== 0 ? (z !== ae && (ne(s, z, s.bl_tree), se--), ne(s, A, s.bl_tree), Q(s, se - 3, 2)) : se <= 10 ? (ne(s, x, s.bl_tree), Q(s, se - 3, 3)) : (ne(s, p, s.bl_tree), Q(s, se - 11, 7));
            ae = z, ge = (se = 0) === ce ? (de = 138, 3) : z === ce ? (de = 6, 3) : (de = 7, 4);
          }
        }
        u(J);
        var C = !1;
        function i(s, d, L, K) {
          Q(s, (g << 1) + (K ? 1 : 0), 3), (function(z, ae, ce, se) {
            j(z), Y(z, ce), Y(z, ~ce), a.arraySet(z.pending_buf, z.window, ae, ce, z.pending), z.pending += ce;
          })(s, d, L);
        }
        c._tr_init = function(s) {
          C || ((function() {
            var d, L, K, z, ae, ce = new Array(T + 1);
            for (z = K = 0; z < E - 1; z++) for ($[z] = K, d = 0; d < 1 << P[z]; d++) w[K++] = z;
            for (w[K - 1] = z, z = ae = 0; z < 16; z++) for (J[z] = ae, d = 0; d < 1 << U[z]; d++) H[ae++] = z;
            for (ae >>= 7; z < v; z++) for (J[z] = ae << 7, d = 0; d < 1 << U[z] - 7; d++) H[256 + ae++] = z;
            for (L = 0; L <= T; L++) ce[L] = 0;
            for (d = 0; d <= 143; ) Z[2 * d + 1] = 8, d++, ce[8]++;
            for (; d <= 255; ) Z[2 * d + 1] = 9, d++, ce[9]++;
            for (; d <= 279; ) Z[2 * d + 1] = 7, d++, ce[7]++;
            for (; d <= 287; ) Z[2 * d + 1] = 8, d++, ce[8]++;
            for (S(Z, I + 1, ce), d = 0; d < v; d++) O[2 * d + 1] = 5, O[2 * d] = me(d, 5);
            ee = new te(Z, P, b + 1, I, T), X = new te(O, U, 0, v, T), le = new te(new Array(0), N, 0, m, _);
          })(), C = !0), s.l_desc = new V(s.dyn_ltree, ee), s.d_desc = new V(s.dyn_dtree, X), s.bl_desc = new V(s.bl_tree, le), s.bi_buf = 0, s.bi_valid = 0, f(s);
        }, c._tr_stored_block = i, c._tr_flush_block = function(s, d, L, K) {
          var z, ae, ce = 0;
          0 < s.level ? (s.strm.data_type === 2 && (s.strm.data_type = (function(se) {
            var de, ge = 4093624447;
            for (de = 0; de <= 31; de++, ge >>>= 1) if (1 & ge && se.dyn_ltree[2 * de] !== 0) return l;
            if (se.dyn_ltree[18] !== 0 || se.dyn_ltree[20] !== 0 || se.dyn_ltree[26] !== 0) return n;
            for (de = 32; de < b; de++) if (se.dyn_ltree[2 * de] !== 0) return n;
            return l;
          })(s)), B(s, s.l_desc), B(s, s.d_desc), ce = (function(se) {
            var de;
            for (h(se, se.dyn_ltree, se.l_desc.max_code), h(se, se.dyn_dtree, se.d_desc.max_code), B(se, se.bl_desc), de = m - 1; 3 <= de && se.bl_tree[2 * G[de] + 1] === 0; de--) ;
            return se.opt_len += 3 * (de + 1) + 5 + 5 + 4, de;
          })(s), z = s.opt_len + 3 + 7 >>> 3, (ae = s.static_len + 3 + 7 >>> 3) <= z && (z = ae)) : z = ae = L + 5, L + 4 <= z && d !== -1 ? i(s, d, L, K) : s.strategy === 4 || ae === z ? (Q(s, 2 + (K ? 1 : 0), 3), D(s, Z, O)) : (Q(s, 4 + (K ? 1 : 0), 3), (function(se, de, ge, ve) {
            var Re;
            for (Q(se, de - 257, 5), Q(se, ge - 1, 5), Q(se, ve - 4, 4), Re = 0; Re < ve; Re++) Q(se, se.bl_tree[2 * G[Re] + 1], 3);
            q(se, se.dyn_ltree, de - 1), q(se, se.dyn_dtree, ge - 1);
          })(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, ce + 1), D(s, s.dyn_ltree, s.dyn_dtree)), f(s), K && j(s);
        }, c._tr_tally = function(s, d, L) {
          return s.pending_buf[s.d_buf + 2 * s.last_lit] = d >>> 8 & 255, s.pending_buf[s.d_buf + 2 * s.last_lit + 1] = 255 & d, s.pending_buf[s.l_buf + s.last_lit] = 255 & L, s.last_lit++, d === 0 ? s.dyn_ltree[2 * L]++ : (s.matches++, d--, s.dyn_ltree[2 * (w[L] + b + 1)]++, s.dyn_dtree[2 * F(d)]++), s.last_lit === s.lit_bufsize - 1;
        }, c._tr_align = function(s) {
          Q(s, 2, 3), ne(s, k, Z), (function(d) {
            d.bi_valid === 16 ? (Y(d, d.bi_buf), d.bi_buf = 0, d.bi_valid = 0) : 8 <= d.bi_valid && (d.pending_buf[d.pending++] = 255 & d.bi_buf, d.bi_buf >>= 8, d.bi_valid -= 8);
          })(s);
        };
      }, { "../utils/common": 41 }],
      53: [function(t, o, c) {
        o.exports = function() {
          this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
        };
      }, {}],
      54: [function(t, o, c) {
        (function(a) {
          (function(l, n) {
            if (!l.setImmediate) {
              var u, g, E, b, I = 1, v = {}, m = !1, y = l.document, T = Object.getPrototypeOf && Object.getPrototypeOf(l);
              T = T && T.setTimeout ? T : l, u = {}.toString.call(l.process) === "[object process]" ? function(A) {
                be.nextTick(function() {
                  _(A);
                });
              } : (function() {
                if (l.postMessage && !l.importScripts) {
                  var A = !0, x = l.onmessage;
                  return l.onmessage = function() {
                    A = !1;
                  }, l.postMessage("", "*"), l.onmessage = x, A;
                }
              })() ? (b = "setImmediate$" + Math.random() + "$", l.addEventListener ? l.addEventListener("message", k, !1) : l.attachEvent("onmessage", k), function(A) {
                l.postMessage(b + A, "*");
              }) : l.MessageChannel ? ((E = new MessageChannel()).port1.onmessage = function(A) {
                _(A.data);
              }, function(A) {
                E.port2.postMessage(A);
              }) : y && "onreadystatechange" in y.createElement("script") ? (g = y.documentElement, function(A) {
                var x = y.createElement("script");
                x.onreadystatechange = function() {
                  _(A), x.onreadystatechange = null, g.removeChild(x), x = null;
                }, g.appendChild(x);
              }) : function(A) {
                setTimeout(_, 0, A);
              }, T.setImmediate = function(A) {
                typeof A != "function" && (A = new Function("" + A));
                for (var x = new Array(arguments.length - 1), p = 0; p < x.length; p++) x[p] = arguments[p + 1];
                return v[I] = {
                  callback: A,
                  args: x
                }, u(I), I++;
              }, T.clearImmediate = R;
            }
            function R(A) {
              delete v[A];
            }
            function _(A) {
              if (m) setTimeout(_, 0, A);
              else {
                var x = v[A];
                if (x) {
                  m = !0;
                  try {
                    (function(p) {
                      var P = p.callback, U = p.args;
                      switch (U.length) {
                        case 0:
                          P();
                          break;
                        case 1:
                          P(U[0]);
                          break;
                        case 2:
                          P(U[0], U[1]);
                          break;
                        case 3:
                          P(U[0], U[1], U[2]);
                          break;
                        default:
                          P.apply(n, U);
                      }
                    })(x);
                  } finally {
                    R(A), m = !1;
                  }
                }
              }
            }
            function k(A) {
              A.source === l && typeof A.data == "string" && A.data.indexOf(b) === 0 && _(+A.data.slice(b.length));
            }
          })(typeof self > "u" ? a === void 0 ? this : a : self);
        }).call(this, typeof Be < "u" ? Be : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}]
    }, {}, [10])(10);
  });
})), Mc = /* @__PURE__ */ fe(((e, r) => {
  var t = {
    "&": "&amp;",
    '"': "&quot;",
    "'": "&apos;",
    "<": "&lt;",
    ">": "&gt;"
  };
  function o(c) {
    return c && c.replace ? c.replace(/([&"<>'])/g, function(a, l) {
      return t[l];
    }) : c;
  }
  r.exports = o;
})), Uc = /* @__PURE__ */ fe(((e, r) => {
  it();
  var t = Mc(), o = un().Stream, c = "    ";
  function a(b, I) {
    typeof I != "object" && (I = { indent: I });
    var v = I.stream ? new o() : null, m = "", y = !1, T = I.indent ? I.indent === !0 ? c : I.indent : "", R = !0;
    function _(P) {
      R ? be.nextTick(P) : P();
    }
    function k(P, U) {
      if (U !== void 0 && (m += U), P && !y && (v = v || new o(), y = !0), P && y) {
        var N = m;
        _(function() {
          v.emit("data", N);
        }), m = "";
      }
    }
    function A(P, U) {
      g(k, u(P, T, T ? 1 : 0), U);
    }
    function x() {
      if (v) {
        var P = m;
        _(function() {
          v.emit("data", P), v.emit("end"), v.readable = !1, v.emit("close");
        });
      }
    }
    function p(P) {
      var U = {
        version: "1.0",
        encoding: P.encoding || "UTF-8"
      };
      P.standalone && (U.standalone = P.standalone), A({ "?xml": { _attr: U } }), m = m.replace("/>", "?>");
    }
    return _(function() {
      R = !1;
    }), I.declaration && p(I.declaration), b && b.forEach ? b.forEach(function(P, U) {
      var N;
      U + 1 === b.length && (N = x), A(P, N);
    }) : A(b, x), v ? (v.readable = !0, v) : m;
  }
  function l() {
    var b = { _elem: u(Array.prototype.slice.call(arguments)) };
    return b.push = function(I) {
      if (!this.append) throw new Error("not assigned to a parent!");
      var v = this, m = this._elem.indent;
      g(this.append, u(I, m, this._elem.icount + (m ? 1 : 0)), function() {
        v.append(!0);
      });
    }, b.close = function(I) {
      I !== void 0 && this.push(I), this.end && this.end();
    }, b;
  }
  function n(b, I) {
    return new Array(I || 0).join(b || "");
  }
  function u(b, I, v) {
    v = v || 0;
    var m = n(I, v), y, T = b, R = !1;
    if (typeof b == "object" && (y = Object.keys(b)[0], T = b[y], T && T._elem))
      return T._elem.name = y, T._elem.icount = v, T._elem.indent = I, T._elem.indents = m, T._elem.interrupt = T, T._elem;
    var _ = [], k = [], A;
    function x(p) {
      Object.keys(p).forEach(function(P) {
        _.push(E(P, p[P]));
      });
    }
    switch (typeof T) {
      case "object":
        if (T === null) break;
        T._attr && x(T._attr), T._cdata && k.push(("<![CDATA[" + T._cdata).replace(/\]\]>/g, "]]]]><![CDATA[>") + "]]>"), T.forEach && (A = !1, k.push(""), T.forEach(function(p) {
          typeof p == "object" ? Object.keys(p)[0] == "_attr" ? x(p._attr) : k.push(u(p, I, v + 1)) : (k.pop(), A = !0, k.push(t(p)));
        }), A || k.push(""));
        break;
      default:
        k.push(t(T));
    }
    return {
      name: y,
      interrupt: R,
      attributes: _,
      content: k,
      icount: v,
      indents: m,
      indent: I
    };
  }
  function g(b, I, v) {
    if (typeof I != "object") return b(!1, I);
    var m = I.interrupt ? 1 : I.content.length;
    function y() {
      for (; I.content.length; ) {
        var R = I.content.shift();
        if (R !== void 0) {
          if (T(R)) return;
          g(b, R);
        }
      }
      b(!1, (m > 1 ? I.indents : "") + (I.name ? "</" + I.name + ">" : "") + (I.indent && !v ? `
` : "")), v && v();
    }
    function T(R) {
      return R.interrupt ? (R.interrupt.append = b, R.interrupt.end = y, R.interrupt = !1, b(!0), !0) : !1;
    }
    if (b(!1, I.indents + (I.name ? "<" + I.name : "") + (I.attributes.length ? " " + I.attributes.join(" ") : "") + (m ? I.name ? ">" : "" : I.name ? "/>" : "") + (I.indent && m > 1 ? `
` : "")), !m) return b(!1, I.indent ? `
` : "");
    T(I) || y();
  }
  function E(b, I) {
    return b + '="' + t(I) + '"';
  }
  r.exports = a, r.exports.element = r.exports.Element = l;
})), jc = un(), zc = /* @__PURE__ */ rn(Lc()), Te = /* @__PURE__ */ rn(Uc()), Lt = 0, Fr = 32, Wc = 32, Hc = (e, r) => {
  const t = r.replace(/-/g, "");
  if (t.length !== Wc) throw new Error(`Error: Cannot extract GUID from font filename: ${r}`);
  const o = t.replace(/(..)/g, "$1 ").trim().split(" ").map((l) => parseInt(l, 16));
  o.reverse();
  const c = e.slice(Lt, Fr).map((l, n) => l ^ o[n % o.length]), a = new Uint8Array(Lt + c.length + Math.max(0, e.length - Fr));
  return a.set(e.slice(0, Lt)), a.set(c, Lt), a.set(e.slice(Fr), Lt + c.length), a;
}, $c = class {
  /**
  * Formats an XML component into a serializable object.
  *
  * @param input - The XML component to format
  * @param context - The context containing file state and relationships
  * @returns A serializable XML object structure
  * @throws Error if the component cannot be formatted correctly
  */
  format(e, r = { stack: [] }) {
    const t = e.prepForXml(r);
    if (t) return t;
    throw Error("XMLComponent did not format correctly");
  }
}, qc = class {
  /**
  * Replaces image placeholder tokens with relationship IDs.
  *
  * @param xmlData - The XML string containing image placeholders
  * @param mediaData - Array of media data to replace
  * @param offset - Starting offset for relationship IDs
  * @returns XML string with placeholders replaced by relationship IDs
  */
  replace(e, r, t) {
    let o = e;
    return r.forEach((c, a) => {
      o = o.replace(new RegExp(`{${c.fileName}}`, "g"), (t + a).toString());
    }), o;
  }
  /**
  * Extracts media data referenced in the XML content.
  *
  * @param xmlData - The XML string to search for media references
  * @param media - The media collection to search within
  * @returns Array of media data found in the XML
  */
  getMediaData(e, r) {
    return r.Array.filter((t) => e.search(`{${t.fileName}}`) > 0);
  }
}, Kc = class {
  /**
  * Replaces numbering placeholder tokens with actual numbering IDs.
  *
  * Placeholder format: {reference-instance} where reference identifies the
  * numbering definition and instance is the specific usage.
  *
  * @param xmlData - The XML string containing numbering placeholders
  * @param concreteNumberings - Array of concrete numbering instances to replace
  * @returns XML string with placeholders replaced by numbering IDs
  */
  replace(e, r) {
    let t = e;
    for (const o of r) t = t.replace(new RegExp(`{${o.reference}-${o.instance}}`, "g"), o.numId.toString());
    return t;
  }
}, Gc = class {
  /**
  * Creates a new Compiler instance.
  *
  * Initializes the formatter and replacer utilities used during compilation.
  */
  constructor() {
    oe(this, "formatter", void 0), oe(this, "imageReplacer", void 0), oe(this, "numberingReplacer", void 0), this.formatter = new $c(), this.imageReplacer = new qc(), this.numberingReplacer = new Kc();
  }
  /**
  * Compiles a File object into a JSZip archive containing the complete OOXML package.
  *
  * This method orchestrates the entire compilation process:
  * - Converts all document components to XML
  * - Manages image and numbering placeholder replacements
  * - Creates relationship files
  * - Packages fonts and media files
  * - Assembles everything into a ZIP archive
  *
  * @param file - The document to compile
  * @param prettifyXml - Optional XML formatting style
  * @param overrides - Optional custom XML file overrides
  * @returns A JSZip instance containing the complete .docx package
  */
  compile(e, r, t = []) {
    const o = new zc.default(), c = this.xmlifyFile(e, r), a = new Map(Object.entries(c));
    for (const [, l] of a) if (Array.isArray(l)) for (const n of l) o.file(n.path, Tr(n.data));
    else o.file(l.path, Tr(l.data));
    for (const l of t) o.file(l.path, Tr(l.data));
    for (const l of e.Media.Array) l.type !== "svg" ? o.file(`word/media/${l.fileName}`, l.data) : (o.file(`word/media/${l.fileName}`, l.data), o.file(`word/media/${l.fallback.fileName}`, l.fallback.data));
    for (const [l, { data: n, fontKey: u }] of e.FontTable.fontOptionsWithKey.entries()) o.file(`word/fonts/font${l + 1}.odttf`, Hc(n, u));
    return o;
  }
  xmlifyFile(e, r) {
    const t = e.Document.Relationships.RelationshipCount + 1, o = (0, Te.default)(this.formatter.format(e.Document.View, {
      viewWrapper: e.Document,
      file: e,
      stack: []
    }), {
      indent: r,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), c = e.Comments.Relationships.RelationshipCount + 1, a = (0, Te.default)(this.formatter.format(e.Comments, {
      viewWrapper: {
        View: e.Comments,
        Relationships: e.Comments.Relationships
      },
      file: e,
      stack: []
    }), {
      indent: r,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), l = e.FootNotes.Relationships.RelationshipCount + 1, n = (0, Te.default)(this.formatter.format(e.FootNotes.View, {
      viewWrapper: e.FootNotes,
      file: e,
      stack: []
    }), {
      indent: r,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), u = this.imageReplacer.getMediaData(o, e.Media), g = this.imageReplacer.getMediaData(a, e.Media), E = this.imageReplacer.getMediaData(n, e.Media);
    return ye(ye({
      Relationships: {
        data: (u.forEach((b, I) => {
          e.Document.Relationships.addRelationship(t + I, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${b.fileName}`);
        }), e.Document.Relationships.addRelationship(e.Document.Relationships.RelationshipCount + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", "fontTable.xml"), (0, Te.default)(this.formatter.format(e.Document.Relationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        })),
        path: "word/_rels/document.xml.rels"
      },
      Document: {
        data: (() => {
          const b = this.imageReplacer.replace(o, u, t);
          return this.numberingReplacer.replace(b, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/document.xml"
      },
      Styles: {
        data: (() => {
          const b = (0, Te.default)(this.formatter.format(e.Styles, {
            viewWrapper: e.Document,
            file: e,
            stack: []
          }), {
            indent: r,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          });
          return this.numberingReplacer.replace(b, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/styles.xml"
      },
      Properties: {
        data: (0, Te.default)(this.formatter.format(e.CoreProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/core.xml"
      },
      Numbering: {
        data: (0, Te.default)(this.formatter.format(e.Numbering, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/numbering.xml"
      },
      FileRelationships: {
        data: (0, Te.default)(this.formatter.format(e.FileRelationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        }),
        path: "_rels/.rels"
      },
      HeaderRelationships: e.Headers.map((b, I) => {
        const v = (0, Te.default)(this.formatter.format(b.View, {
          viewWrapper: b,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        });
        return this.imageReplacer.getMediaData(v, e.Media).forEach((m, y) => {
          b.Relationships.addRelationship(y, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${m.fileName}`);
        }), {
          data: (0, Te.default)(this.formatter.format(b.Relationships, {
            viewWrapper: b,
            file: e,
            stack: []
          }), {
            indent: r,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/header${I + 1}.xml.rels`
        };
      }),
      FooterRelationships: e.Footers.map((b, I) => {
        const v = (0, Te.default)(this.formatter.format(b.View, {
          viewWrapper: b,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        });
        return this.imageReplacer.getMediaData(v, e.Media).forEach((m, y) => {
          b.Relationships.addRelationship(y, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${m.fileName}`);
        }), {
          data: (0, Te.default)(this.formatter.format(b.Relationships, {
            viewWrapper: b,
            file: e,
            stack: []
          }), {
            indent: r,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/footer${I + 1}.xml.rels`
        };
      }),
      Headers: e.Headers.map((b, I) => {
        const v = (0, Te.default)(this.formatter.format(b.View, {
          viewWrapper: b,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        }), m = this.imageReplacer.getMediaData(v, e.Media), y = this.imageReplacer.replace(v, m, 0);
        return {
          data: this.numberingReplacer.replace(y, e.Numbering.ConcreteNumbering),
          path: `word/header${I + 1}.xml`
        };
      }),
      Footers: e.Footers.map((b, I) => {
        const v = (0, Te.default)(this.formatter.format(b.View, {
          viewWrapper: b,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        }), m = this.imageReplacer.getMediaData(v, e.Media), y = this.imageReplacer.replace(v, m, 0);
        return {
          data: this.numberingReplacer.replace(y, e.Numbering.ConcreteNumbering),
          path: `word/footer${I + 1}.xml`
        };
      }),
      ContentTypes: {
        data: (0, Te.default)(this.formatter.format(e.ContentTypes, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        }),
        path: "[Content_Types].xml"
      },
      CustomProperties: {
        data: (0, Te.default)(this.formatter.format(e.CustomProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/custom.xml"
      },
      AppProperties: {
        data: (0, Te.default)(this.formatter.format(e.AppProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/app.xml"
      },
      FootNotes: {
        data: (() => {
          const b = this.imageReplacer.replace(n, E, l);
          return this.numberingReplacer.replace(b, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/footnotes.xml"
      },
      FootNotesRelationships: {
        data: (E.forEach((b, I) => {
          e.FootNotes.Relationships.addRelationship(l + I, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${b.fileName}`);
        }), (0, Te.default)(this.formatter.format(e.FootNotes.Relationships, {
          viewWrapper: e.FootNotes,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        })),
        path: "word/_rels/footnotes.xml.rels"
      },
      Endnotes: {
        data: (0, Te.default)(this.formatter.format(e.Endnotes.View, {
          viewWrapper: e.Endnotes,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/endnotes.xml"
      },
      EndnotesRelationships: {
        data: (0, Te.default)(this.formatter.format(e.Endnotes.Relationships, {
          viewWrapper: e.Endnotes,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/endnotes.xml.rels"
      },
      Settings: {
        data: (0, Te.default)(this.formatter.format(e.Settings, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/settings.xml"
      },
      Comments: {
        data: (() => {
          const b = this.imageReplacer.replace(a, g, c);
          return this.numberingReplacer.replace(b, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/comments.xml"
      },
      CommentsRelationships: {
        data: (g.forEach((b, I) => {
          e.Comments.Relationships.addRelationship(c + I, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${b.fileName}`);
        }), (0, Te.default)(this.formatter.format(e.Comments.Relationships, {
          viewWrapper: {
            View: e.Comments,
            Relationships: e.Comments.Relationships
          },
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        })),
        path: "word/_rels/comments.xml.rels"
      }
    }, e.CommentsExtended ? { CommentsExtended: {
      data: (0, Te.default)(this.formatter.format(e.CommentsExtended, {
        viewWrapper: {
          View: e.CommentsExtended,
          Relationships: e.Comments.Relationships
        },
        file: e,
        stack: []
      }), {
        indent: r,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      }),
      path: "word/commentsExtended.xml"
    } } : {}), {}, {
      FontTable: {
        data: (0, Te.default)(this.formatter.format(e.FontTable.View, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/fontTable.xml"
      },
      FontTableRelationships: {
        data: (0, Te.default)(this.formatter.format(e.FontTable.Relationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: r,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/fontTable.xml.rels"
      }
    });
  }
};
function Mn(e, r, t, o, c, a, l) {
  try {
    var n = e[a](l), u = n.value;
  } catch (g) {
    t(g);
    return;
  }
  n.done ? r(u) : Promise.resolve(u).then(o, c);
}
function Vc(e) {
  return function() {
    var r = this, t = arguments;
    return new Promise(function(o, c) {
      var a = e.apply(r, t);
      function l(u) {
        Mn(a, o, c, l, n, "next", u);
      }
      function n(u) {
        Mn(a, o, c, l, n, "throw", u);
      }
      l(void 0);
    });
  };
}
var Xc = {
  /** Indent with 2 spaces */
  WITH_2_BLANKS: "  "
}, Un = (e) => e === !0 ? Xc.WITH_2_BLANKS : e === !1 ? void 0 : e, Ki = class wt {
  /**
  * Exports a document to the specified output format.
  *
  * @param file - The document to export
  * @param type - The output format type (e.g., "nodebuffer", "blob", "string")
  * @param prettify - Whether to prettify the XML output (boolean or PrettifyType)
  * @param overrides - Optional array of file overrides for custom XML content
  * @returns A promise resolving to the exported document in the specified format
  */
  static pack(r, t, o) {
    var c = this;
    return Vc(function* (a, l, n, u = []) {
      return c.compiler.compile(a, Un(n), u).generateAsync({
        type: l,
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        compression: "DEFLATE"
      });
    }).apply(this, arguments);
  }
  /**
  * Exports a document to a string representation.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a string
  */
  static toString(r, t, o = []) {
    return wt.pack(r, "string", t, o);
  }
  /**
  * Exports a document to a Node.js Buffer.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a Buffer
  */
  static toBuffer(r, t, o = []) {
    return wt.pack(r, "nodebuffer", t, o);
  }
  /**
  * Exports a document to a base64-encoded string.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a base64 string
  */
  static toBase64String(r, t, o = []) {
    return wt.pack(r, "base64", t, o);
  }
  /**
  * Exports a document to a Blob (for browser environments).
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a Blob
  */
  static toBlob(r, t, o = []) {
    return wt.pack(r, "blob", t, o);
  }
  /**
  * Exports a document to an ArrayBuffer.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as an ArrayBuffer
  */
  static toArrayBuffer(r, t, o = []) {
    return wt.pack(r, "arraybuffer", t, o);
  }
  /**
  * Exports a document to a Node.js Stream.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A readable stream containing the document data
  */
  static toStream(r, t, o = []) {
    const c = new jc.Stream();
    return this.compiler.compile(r, Un(t), o).generateAsync({
      type: "nodebuffer",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      compression: "DEFLATE"
    }).then((a) => {
      c.emit("data", a), c.emit("end");
    }), c;
  }
};
oe(Ki, "compiler", new Gc());
const Zc = (e, r, t) => Qi.createPortal(Gn.createElement("div", { id: "edutoro-writing-modal" }, e), r, t), Yc = "/iris-support-qr.jpg", Jc = [
  "小作文 Task 1：每提交一篇作文消耗 3 积分。",
  "大作文 Task 2：每提交一篇作文消耗 5 积分。",
  "Task 1 识图：上传图表后先核对识别内容，再作为数据准确性的评分依据。",
  "历史记录：最近 8 份报告会保存在账号中，换设备登录也能查看。",
  "词汇本与提分指南：报告中的高分词和训练建议可以保存，方便集中复习。"
];
function Qc({ mode: e, remainingCredits: r = 0, requiredCredits: t = 0, onClose: o }) {
  if (!e) return null;
  const c = e === "free", a = e === "insufficient", l = c ? ha : ma, n = c ? "免费得积分" : a ? "积分不足" : "购买积分", u = c ? "先了解积分规则，再按下方方式领取免费积分。" : `当前剩余 ${r} 积分，本次批改需要 ${t} 积分。添加 Iris 获取积分。`;
  return Zc(
    /* @__PURE__ */ W("div", { className: "fixed inset-0 z-[110] flex justify-center overflow-y-auto bg-black/55 p-3 sm:p-6", onClick: o, role: "presentation", children: /* @__PURE__ */ ie("div", { className: "relative my-auto w-full max-w-[820px] rounded-[8px] bg-white p-5 shadow-[var(--shadow)] sm:p-7", onClick: (g) => g.stopPropagation(), role: "dialog", "aria-modal": "true", "aria-labelledby": "writing-credits-title", children: [
      /* @__PURE__ */ W("button", { type: "button", onClick: o, className: "absolute right-3 top-3 rounded-[6px] p-2 text-[var(--ink-3)] hover:bg-[var(--bg)] sm:right-5 sm:top-5", "aria-label": "关闭", children: /* @__PURE__ */ W(ai, { size: 19 }) }),
      /* @__PURE__ */ ie("div", { className: "flex items-start gap-3 pr-10", children: [
        /* @__PURE__ */ W("span", { className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] ${c ? "bg-[var(--yellow-soft)] text-[var(--ink)]" : "bg-blue-50 text-[var(--blue)]"}`, children: /* @__PURE__ */ W(l, { size: 21 }) }),
        /* @__PURE__ */ ie("div", { children: [
          /* @__PURE__ */ W("p", { className: "text-xs font-black text-[var(--teal)]", children: "作文批改积分" }),
          /* @__PURE__ */ W("h2", { id: "writing-credits-title", className: "mt-1 text-2xl font-black text-[var(--ink)]", children: n }),
          /* @__PURE__ */ W("p", { className: "mt-2 text-sm font-bold leading-7 text-[var(--ink-2)]", children: u })
        ] })
      ] }),
      /* @__PURE__ */ ie("div", { className: "mt-6 grid gap-5 md:grid-cols-[minmax(0,1.15fr)_280px]", children: [
        /* @__PURE__ */ W("div", { className: "border border-black/10 bg-[#fffdf6] p-5", children: c ? /* @__PURE__ */ ie(jr, { children: [
          /* @__PURE__ */ W("h3", { className: "text-base font-black text-[var(--ink)]", children: "积分使用说明" }),
          /* @__PURE__ */ W("ul", { className: "mt-4 space-y-3", children: Jc.map((g) => /* @__PURE__ */ ie("li", { className: "flex items-start gap-2 text-sm font-bold leading-6 text-[var(--ink-2)]", children: [
            /* @__PURE__ */ W(Qr, { size: 16, className: "mt-1 shrink-0 text-[var(--teal)]" }),
            g
          ] }, g)) }),
          /* @__PURE__ */ ie("div", { className: "mt-5 rounded-[6px] bg-[var(--yellow-soft)] p-4", children: [
            /* @__PURE__ */ W("p", { className: "text-sm font-black text-[var(--ink)]", children: "免费领取 10 积分" }),
            /* @__PURE__ */ W("p", { className: "mt-1 text-sm font-bold leading-6 text-[var(--ink-2)]", children: "完成宣传活动后，联系 Iris 提交材料；审核通过后积分将发放至你的账号。" })
          ] })
        ] }) : /* @__PURE__ */ ie(jr, { children: [
          /* @__PURE__ */ W("h3", { className: "text-base font-black text-[var(--ink)]", children: "积分购买方式" }),
          /* @__PURE__ */ W("div", { className: "mt-4 rounded-[6px] bg-white p-4 text-sm font-bold leading-7 text-[var(--ink-2)] ring-1 ring-black/10", children: "添加 Iris 后，告知需要购买的积分数量和你的注册邮箱。客服确认套餐、完成支付后，会将积分直接发放至对应账号。" }),
          /* @__PURE__ */ W("p", { className: "mt-4 text-xs font-bold leading-6 text-[var(--ink-3)]", children: "积分到账后绑定当前账号使用；小作文每篇消耗 3 积分，大作文每篇消耗 5 积分。" })
        ] }) }),
        /* @__PURE__ */ ie("div", { className: "border border-black/10 bg-white p-5", children: [
          /* @__PURE__ */ ie("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ W(la, { size: 18, className: "text-[var(--teal)]" }),
            /* @__PURE__ */ W("h3", { className: "text-sm font-black text-[var(--ink)]", children: "添加 Iris" })
          ] }),
          /* @__PURE__ */ W("p", { className: "mt-2 text-sm font-bold leading-6 text-[var(--ink-2)]", children: "说明你要购买积分、参加活动，或处理积分问题；我们会在后台核对并发放至账号。" }),
          /* @__PURE__ */ W("img", { src: Yc, alt: "Edutoro 微信二维码", className: "mt-4 w-full rounded-[6px] ring-1 ring-black/10" }),
          /* @__PURE__ */ W("div", { className: "mt-4 rounded-[6px] bg-[var(--yellow-soft)] px-3 py-2 text-center text-sm font-black text-[var(--ink)]", children: "Iris 客服" })
        ] })
      ] })
    ] }) }),
    document.body
  );
}
const eu = ["Task 2", "Task 1"], Dr = { "Task 1": 3, "Task 2": 5 }, Kr = "edutoro-writing-review-history-v2", Gr = "edutoro-writing-vocabulary-v1", Vr = "edutoro-writing-training-v1";
function kt(e, r) {
  return `${e}:${r}`;
}
const Xr = {
  taskResponse: "任务回应",
  taskAchievement: "任务完成度",
  coherenceCohesion: "连贯与衔接",
  lexicalResource: "词汇资源",
  grammar: "语法多样性与准确性"
}, tu = {
  task: "任务回应",
  coherence: "结构连贯",
  vocabulary: "词汇表达",
  grammar: "语法准确",
  style: "表达自然"
}, ur = {
  "Task Response": "bg-[var(--yellow-soft)] text-[var(--ink)]",
  "Task Achievement": "bg-[var(--yellow-soft)] text-[var(--ink)]",
  Coherence: "bg-[var(--teal-soft)] text-[var(--teal)]",
  Vocabulary: "bg-blue-50 text-[var(--blue)]",
  Grammar: "bg-red-50 text-[var(--red)]",
  Style: "bg-neutral-100 text-[var(--ink-2)]"
}, hr = { high: "优先修改", medium: "建议修改", low: "可优化" }, ru = { high: "高优先级", medium: "中优先级", low: "低优先级" }, nu = [
  { pattern: /\bimportant\b/i, original: "important", upgrade: "significant / essential", context: "强调影响、原因或必要性时", reason: "比 important 更具体，适合 IELTS 议论文。" },
  { pattern: /\bgood\b/i, original: "good", upgrade: "beneficial / effective", context: "描述积极影响或方法效果时", reason: "避免口语化，让评价更准确。" },
  { pattern: /\bbad\b/i, original: "bad", upgrade: "harmful / problematic", context: "描述负面影响或社会问题时", reason: "比 bad 更正式，也更能说明问题性质。" },
  { pattern: /\bthings?\b/i, original: "things", upgrade: "factors / issues / aspects", context: "概括原因、问题或方面时", reason: "thing 语义太宽，换成具体名词能提高准确度。" },
  { pattern: /\bmany people\b/i, original: "many people", upgrade: "a growing number of people", context: "描述社会趋势或人群变化时", reason: "表达更自然，也能体现趋势感。" },
  { pattern: /\bhelp\b/i, original: "help", upgrade: "enable / encourage / support", context: "说明措施如何产生作用时", reason: "根据语境选择更精确的动词，比 help 更有区分度。" }
], iu = [
  { phrase: "provide concrete evidence", example: "Writers should provide concrete evidence rather than relying only on general claims.", useCase: "主体段展开观点，补足例子或数据支持。" },
  { phrase: "address the root cause", example: "Governments need to address the root cause of this problem instead of offering short-term fixes.", useCase: "原因方案题，说明解决问题要抓核心原因。" },
  { phrase: "have a long-term impact on", example: "This trend may have a long-term impact on young people’s career choices.", useCase: "社会趋势、教育、科技和工作类话题。" }
], Br = [
  {
    label: "观点讨论",
    prompt: "Some people believe that university students should pay the full cost of their own education because they benefit the most from it. To what extent do you agree or disagree?"
  },
  {
    label: "双边讨论",
    prompt: "Some people like to try new things, for example, places to visit and types of food. Other people prefer to keep doing things they are familiar with. Discuss both these attitudes and give your own opinion."
  },
  {
    label: "利弊分析",
    prompt: "In many countries, more people are choosing to live alone than in the past. Do the advantages of this trend outweigh the disadvantages?"
  },
  {
    label: "原因方案",
    prompt: "Many young people today spend less time reading books than previous generations. Why is this happening, and what can be done to encourage them to read more?"
  }
], jn = { task: 0, coherence: 0, vocabulary: 0, grammar: 0, style: 0 };
function qe(e) {
  return ta(e);
}
function Zr(e) {
  return (e.match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g) || []).length;
}
function au(e) {
  return e.split(/[.!?]+/).map((r) => r.trim()).filter((r) => r.length > 8).length;
}
function su(e) {
  return e.split(/\n{2,}/).map((r) => r.trim()).filter(Boolean).length || (e.trim() ? 1 : 0);
}
function qt(e) {
  const r = Zr(e), t = au(e), o = su(e);
  return { words: r, sentences: t, paragraphs: o, averageSentenceLength: t ? Math.round(r / t * 10) / 10 : 0 };
}
function Lr(e, r) {
  try {
    const t = window.localStorage.getItem(e);
    return t ? JSON.parse(t) : r;
  } catch {
    return r;
  }
}
function ou(e) {
  const r = {
    history: Lr(kt(Kr, e), []),
    vocabulary: Lr(kt(Gr, e), []),
    training: Lr(kt(Vr, e), [])
  };
  try {
    window.localStorage.removeItem(Kr), window.localStorage.removeItem(Gr), window.localStorage.removeItem(Vr);
  } catch {
  }
  return r;
}
function zn(e, r) {
  try {
    window.localStorage.setItem(kt(Kr, e), JSON.stringify(r.history || [])), window.localStorage.setItem(kt(Gr, e), JSON.stringify(r.vocabulary || [])), window.localStorage.setItem(kt(Vr, e), JSON.stringify(r.training || []));
  } catch {
    console.warn("作文本地缓存不可用，继续展示报告并保存云端记录。");
  }
}
function Wt() {
  return window.localStorage.getItem(Xn) || "";
}
function Gi(e = {}) {
  const r = Wt();
  return {
    ...e,
    ...r ? { Authorization: `Bearer ${r}` } : {}
  };
}
async function lu() {
  const e = await fetch("/api/writing-workspace", { headers: Gi() }), r = wn(await e.text());
  if (!e.ok) throw new Error(r.error || "读取云端记录失败。");
  return {
    history: Array.isArray(r.history) ? r.history : [],
    vocabulary: Array.isArray(r.vocabulary) ? r.vocabulary : [],
    training: Array.isArray(r.training) ? r.training : []
  };
}
async function cu(e) {
  const r = Wt(), t = await fetch("/api/writing-workspace", {
    method: "PUT",
    headers: Gi({ "Content-Type": "application/json" }),
    body: JSON.stringify({ authToken: r, ...e })
  }), o = wn(await t.text());
  if (!t.ok) throw new Error(o.error || "保存云端记录失败。");
  return {
    history: Array.isArray(o.history) ? o.history : e.history || [],
    vocabulary: Array.isArray(o.vocabulary) ? o.vocabulary : e.vocabulary || [],
    training: Array.isArray(o.training) ? o.training : e.training || []
  };
}
function Wn(e) {
  return `${e}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function wn(e) {
  const r = e.trim();
  if (!r)
    throw new Error("批改服务没有返回内容，请确认本地批改 API 已启动。");
  try {
    return JSON.parse(r);
  } catch {
    throw new Error(`批改服务返回了无法解析的内容：${r.slice(0, 120)}`);
  }
}
async function uu(e) {
  return await new Promise((r, t) => {
    const o = new FileReader();
    o.onload = () => r(String(o.result || "")), o.onerror = () => t(new Error("读取图片失败，请重试。")), o.readAsDataURL(e);
  });
}
function Vi(e) {
  return e.issueStats ? { ...jn, ...e.issueStats } : (e.annotations || []).reduce((r, t) => (t.issueType.includes("Task") ? r.task += 1 : t.issueType === "Coherence" ? r.coherence += 1 : t.issueType === "Vocabulary" ? r.vocabulary += 1 : t.issueType === "Grammar" ? r.grammar += 1 : r.style += 1, r), { ...jn });
}
function hu(e, r, t, o, c) {
  const a = qe(r), l = qe(t), n = qt(l), u = e === "Task 2" ? 250 : 150, g = e === "Task 2" ? 120 : 90, E = /[\u4e00-\u9fff]/.test(l), b = /[.!?]/.test(l), I = [
    {
      label: "题目是否完整",
      detail: a.length >= 20 ? "完整" : "不完整，请粘贴完整题目",
      status: a.length >= 20 ? "good" : "bad"
    },
    {
      label: "字数是否足够",
      detail: n.words >= u ? `已达到要求 ${u} words` : `未达到要求，当前约 ${n.words} words，需达到 ${u} words`,
      status: n.words >= u ? "good" : n.words >= g ? "warn" : "bad"
    },
    {
      label: "段落是否清楚",
      detail: n.paragraphs >= 3 ? `检测到 ${n.paragraphs} 个段落` : "建议至少拆成引言、主体段和结论",
      status: n.paragraphs >= 3 ? "good" : n.words > 0 ? "warn" : "bad"
    },
    {
      label: "内容是否展开",
      detail: n.sentences >= 8 ? `约 ${n.sentences} 个句子，平均 ${n.averageSentenceLength} words` : "句子数量偏少，论证可能展开不足",
      status: n.sentences >= 8 ? "good" : n.sentences >= 4 ? "warn" : "bad"
    },
    {
      label: "是否混入中文",
      detail: E ? "原文包含中文字符，请确认是否误粘贴说明" : "未检测到明显中文混入",
      status: E ? "warn" : "good"
    },
    {
      label: "标点是否完整",
      detail: b ? "句末标点正常" : "缺少明显英文句末标点",
      status: b ? "good" : "warn"
    }
  ];
  if (e === "Task 1") {
    const v = qe(o).length;
    I.push({
      label: "图表信息是否确认",
      detail: c ? "已填写并确认，将以确认框内容判断作文的数据准确性" : v > 40 ? "已填写，待确认标题、单位、数据和趋势" : "未填写，请上传图片识别或在确认框中补充图表信息",
      status: c ? "good" : v > 40 ? "warn" : "bad"
    });
  }
  return I;
}
function Hn(e) {
  const r = e.toLowerCase();
  return e.trim() ? r.includes("discuss both") ? "题型：双边讨论。建议结构：第一主体段解释保守选择的安全感和效率，第二主体段解释尝试新事物带来的成长，结论给出你的倾向。" : r.includes("advantages") || r.includes("disadvantages") ? "题型：利弊分析。建议先判断哪一边更强，再让两个主体段分别承接好处和代价，结论不要写成五五开。" : r.includes("why") || r.includes("reasons") || r.includes("solutions") ? "题型：原因 / 方案。主体段一集中解释成因，主体段二给可执行方案，避免每段同时塞多个未展开观点。" : "题型：观点表达。建议先确定同意程度，再用两个主体段证明同一个立场；每段用 topic sentence + explanation + example 收住。" : "先粘贴题目，我会根据题型拆立场、主体段和例子方向。";
}
function Xi(e) {
  return `writing-annotation-mark-${e}`;
}
function Yr(e) {
  return `writing-annotation-card-${e}`;
}
function fu(e, r, t) {
  return t.some((o) => e < o.end && r > o.start);
}
function du(e, r) {
  const t = [];
  return r.map((o, c) => {
    const a = o.original.trim();
    if (!a) return null;
    let l = e.indexOf(a);
    for (; l >= 0 && fu(l, l + a.length, t); )
      l = e.indexOf(a, l + 1);
    if (l < 0) return null;
    const n = l + a.length;
    return t.push({ start: l, end: n }), { id: Xi(c), cardId: Yr(c), start: l, end: n, annotation: o, index: c };
  }).filter((o) => !!o).sort((o, c) => o.start - c.start);
}
function pu(e, r, t, o) {
  const c = [];
  let a = 0;
  for (const l of e) {
    if (l.start < a) continue;
    l.start > a && c.push(/* @__PURE__ */ W("span", { children: r.slice(a, l.start) }, `text-${a}`));
    const n = t === l.index;
    c.push(
      /* @__PURE__ */ W(
        "button",
        {
          id: l.id,
          type: "button",
          onClick: () => o(l.index),
          className: `inline rounded-[4px] px-1 py-0.5 text-left text-[var(--ink)] ring-1 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)] ${n ? "bg-[var(--yellow)] ring-[var(--teal)]" : "bg-[var(--yellow-soft)] ring-yellow-300/70 hover:bg-[var(--yellow)]"}`,
          title: `${l.annotation.issueType}: ${l.annotation.revision}`,
          "aria-label": `查看第 ${l.index + 1} 条批注`,
          children: r.slice(l.start, l.end)
        },
        `mark-${l.start}-${l.index}`
      )
    ), a = l.end;
  }
  return a < r.length && c.push(/* @__PURE__ */ W("span", { children: r.slice(a) }, `text-${a}`)), c.length ? c : r;
}
function mu(e, r) {
  const t = [], o = /* @__PURE__ */ new Set();
  for (const c of e) {
    if (!/Vocabulary|Style|Lexical/i.test(c.issueType)) continue;
    const a = qe(c.original).slice(0, 140), l = qe(c.revision).slice(0, 180);
    if (!a || !l || a === l) continue;
    const n = `${a}->${l}`.toLowerCase();
    if (!o.has(n) && (o.add(n), t.push({ original: a, upgrade: l, context: "来自逐句批注中的表达修改", reason: c.reason || "这处表达可以更准确、更自然，适合在同类题目中复用。" }), t.length >= 4))
      return t;
  }
  for (const c of nu) {
    if (!c.pattern.test(r)) continue;
    const a = c.original.toLowerCase();
    if (!o.has(a) && (o.add(a), t.push({ original: c.original, upgrade: c.upgrade, context: c.context, reason: c.reason }), t.length >= 4))
      break;
  }
  return t.length ? t : [
    { original: "general claims", upgrade: "specific evidence-based arguments", context: "主体段展开观点时", reason: "把笼统判断改成有证据支撑的表达，论证会更像高分作文。" },
    { original: "solve the problem", upgrade: "address the underlying issue", context: "原因方案题或社会问题类题目", reason: "表达更正式，也更强调解决深层原因。" },
    { original: "make people know", upgrade: "raise public awareness of", context: "讨论教育、环保、健康等公共议题时", reason: "这是更自然的学术写作搭配。" }
  ];
}
function gu(e) {
  const r = e.slice(0, 2).map((o) => ({
    phrase: o.upgrade,
    example: `This expression can make the argument more precise: ${o.upgrade}.`,
    useCase: o.context || o.reason || "适合替换原文中较笼统的表达。"
  })), t = /* @__PURE__ */ new Set();
  return [...r, ...iu].filter((o) => {
    const c = o.phrase.toLowerCase();
    return !o.phrase || t.has(c) ? !1 : (t.add(c), !0);
  }).slice(0, 4);
}
async function vu(e, r, t) {
  const o = t.sentenceStats || qt(r), c = Vi(t), a = t.improvementPlan || (t.recommendations || []).map((u) => ({ title: u, priority: "medium", detail: u })), l = new Bc({
    children: [
      new Se({
        alignment: He.CENTER,
        children: [new cr({ text: "Edutoro", color: "E6E1D2", size: 64, bold: !0 })]
      })
    ]
  }), n = [
    new Se({ text: "Edutoro IELTS 作文批改报告", heading: et.TITLE }),
    new Se({ children: [new cr({ text: "AI 结果仅供备考参考，正式成绩以 IELTS 官方评分为准。", bold: !0 })] }),
    new Se({ text: "题目", heading: et.HEADING_1 }),
    new Se(e || t.taskPromptUsed || "未提供题目"),
    new Se({ text: "总体判断", heading: et.HEADING_1 }),
    new Se(`参考分数：${t.overallBand}`),
    new Se(t.summary || "暂无总结"),
    new Se(`文本统计：${o.words} words，${o.sentences} 个句子，${o.paragraphs} 个段落，平均句长 ${o.averageSentenceLength} words。`),
    new Se(`问题分布：任务回应 ${c.task}，连贯结构 ${c.coherence}，词汇 ${c.vocabulary}，语法 ${c.grammar}，风格 ${c.style}。`),
    new Se({ text: "四项评分", heading: et.HEADING_1 }),
    ...Object.entries(t.criteria || {}).map(([u, g]) => new Se(`${Xr[u] || u}: ${g.band}. ${g.comment}`)),
    new Se({ text: "原文批注", heading: et.HEADING_1 }),
    ...Zn(t.annotations || []).map((u, g) => new Se(`${g + 1}. ${hr[u.severity] || "建议修改"} / ${bt(u.issueType)}: ${u.original} -> ${u.revision}. ${u.reason}`)),
    new Se({ text: "高分词与可积累语料", heading: et.HEADING_1 }),
    ...(t.vocabularyUpgrades || []).map((u) => new Se(`${u.original} -> ${u.upgrade}: ${u.reason || u.context}`)),
    ...(t.collocations || []).map((u) => new Se(`${u.phrase}: ${u.example}`)),
    new Se({ text: "提分指南", heading: et.HEADING_1 }),
    ...a.map((u) => new Se(`${u.priority}: ${u.title}. ${u.detail}`)),
    new Se({ text: "可复盘改写版本", heading: et.HEADING_1 }),
    new Se(t.polishedEssay || (t.fallback ? "本次未生成改写参考。" : "暂无改写参考。"))
  ];
  return Ki.toBlob(new Dc({ sections: [{ properties: {}, headers: { default: l }, children: n }] }));
}
function sh() {
  const [e, r] = ke("Task 2"), [t, o] = ke(""), [c, a] = ke(""), [l, n] = ke(""), [u, g] = ke(!1), [E, b] = ke(""), [I, v] = ke(""), [m, y] = ke(""), [T, R] = ke(null), [_, k] = ke(!1), [A, x] = ke(""), p = rt(null), P = rt(!1), U = rt(0), N = rt(void 0), G = rt(0), Z = rt(void 0), [O, H] = ke(!1), { currentUser: w, logout: $, openAuth: ee, authNotice: X, setCurrentUser: le } = Jr();
  N.current = w == null ? void 0 : w.id;
  const [J, te] = ke(!1), [V, F] = ke(""), [Y, Q] = ke(""), [ne, me] = ke(""), [S, f] = ke(0), [j, M] = ke("form"), [re, D] = ke([]), [B, h] = ke([]), [q, C] = ke([]), [i, s] = ke("history"), [d, L] = ke(!1), K = tt(() => qt(c), [c]), z = tt(() => hu(e, t, c, l, u), [u, l, c, t, e]), ae = z.filter((ue) => ue.status === "bad").length;
  Mt(() => {
    if (Z.current && Z.current !== (w == null ? void 0 : w.id) && (o(""), a(""), n(""), b(""), v(""), g(!1), y(""), F(""), R(null), M("form")), Z.current = w == null ? void 0 : w.id, !w) {
      D([]), h([]), C([]), R(null), M("form"), L(!1), Q("");
      return;
    }
    const ue = G.current, we = ou(w.id);
    D(we.history), h(we.vocabulary), C(we.training);
    let Ee = !1;
    return lu().then(async (ze) => {
      const Ne = ze;
      !Ee && G.current === ue && (D(Ne.history), h(Ne.vocabulary), C(Ne.training), zn(w.id, Ne));
    }).catch(() => {
      !Ee && G.current === ue && (D(we.history), h(we.vocabulary), C(we.training));
    }), () => {
      Ee = !0;
    };
  }, [w == null ? void 0 : w.id]);
  const ce = (ue) => `edutoro-writing-pending:${ue}`, se = (ue, we) => {
    try {
      we ? window.localStorage.setItem(ce(ue), we) : window.localStorage.removeItem(ce(ue));
    } catch {
    }
  }, de = (ue, we) => {
    var Ne;
    if (N.current !== we) return;
    if (ue.status === "failed")
      throw se(we, ""), new Error(ue.error || "批改失败，请重试。");
    if (!ue.result) throw new Error("报告尚未生成。");
    const Ee = ue.result, ze = { ...Ee, sentenceStats: Ee.sentenceStats || qt(ue.input.essay) };
    delete ze.user, delete ze.workspace, G.current += 1, r(ue.input.taskType), o(ue.input.prompt), a(ue.input.essay), n(ue.input.chartContext || ""), g(!1), R(ze), Ee.user && le(Ee.user), D(((Ne = Ee.workspace) == null ? void 0 : Ne.history) || []), se(we, ""), M("report"), x(""), window.scrollTo({ top: 0, behavior: "smooth" });
  }, ge = (ue) => x(
    ue === "queued" ? "已提交，正在排队，请勿重复提交。" : ue === "committing" ? "批改完成，正在保存报告。" : "正在评分并生成完整报告，可稍后返回查看。"
  ), ve = (ue) => {
    ue instanceof xt && ue.status === 401 && ($(), ee("login", "writing")), ue instanceof xt && ue.status === 402 && te(!0), F(ue instanceof Error ? ue.message : "批改失败，请稍后重试。");
  };
  Mt(() => {
    const ue = new AbortController();
    p.current = ue, P.current = !1, k(!1), H(!1), x("");
    const we = w == null ? void 0 : w.id;
    if (we) {
      const Ee = Wt();
      (async () => {
        let ze = "", Ne = !1;
        try {
          ze = window.localStorage.getItem(ce(we)) || "";
        } catch {
        }
        try {
          const Fe = await Jn(ze || "active", Ee, ue.signal);
          if (!Fe || ue.signal.aborted || P.current) return;
          Ne = !0, P.current = !0, k(!0), se(we, Fe.jobId);
          const Oe = await xn(Fe, Ee, ue.signal, ge);
          ue.signal.aborted || de(Oe, we);
        } catch (Fe) {
          ue.signal.aborted || (Fe instanceof xt && Fe.status === 404 && se(we, ""), ve(Fe));
        } finally {
          Ne && !ue.signal.aborted && (P.current = !1, k(!1));
        }
      })();
    }
    return () => {
      ue.abort(), U.current += 1;
    };
  }, [w == null ? void 0 : w.id]), Mt(() => {
    if (!d) return;
    const ue = (we) => {
      we.key === "Escape" && L(!1);
    };
    return window.addEventListener("keydown", ue), () => window.removeEventListener("keydown", ue);
  }, [d]), Mt(() => {
    if (Q(""), me(""), !T) return;
    let ue = !1, we = "";
    return vu(t, c, T).then((Ee) => {
      ue || (we = URL.createObjectURL(Ee), Q(we));
    }).catch(() => {
      ue || me("Word 文件生成失败，可点击重试；网页报告仍可查看。");
    }), () => {
      ue = !0, we && URL.revokeObjectURL(we);
    };
  }, [c, t, T, S]);
  const Re = (ue, we) => {
    D(ue.history), h(ue.vocabulary), C(ue.training), w && (zn(w.id, ue), cu(we).catch((Ee) => {
      console.error(Ee);
    }));
  }, Ke = (ue) => {
    Re({ history: ue, vocabulary: B, training: q }, { history: ue });
  }, Ue = (ue) => {
    Re({ history: re, vocabulary: ue, training: q }, { vocabulary: ue });
  }, ot = (ue) => {
    Re({ history: re, vocabulary: B, training: ue }, { training: ue });
  }, Ce = async (ue) => {
    if (!w) {
      F("请先点击右上角登录，再识别图表。");
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(ue.type)) {
      F("请上传 JPG、PNG 或 WebP 图表图片。");
      return;
    }
    if (ue.size > 10 * 1024 * 1024) {
      F("图片不能超过 10 MB，请压缩后重试。");
      return;
    }
    const we = ++U.current, Ee = w.id, ze = Wt();
    o(""), b(""), v(""), F(""), g(!1), n(""), H(!0);
    try {
      const Ne = await uu(ue);
      if (we !== U.current || N.current !== Ee) return;
      b(Ne);
      const Fe = await fetch("/api/task1/extract-chart", {
        signal: AbortSignal.timeout(125e3),
        method: "POST",
        headers: { Authorization: `Bearer ${ze}`, "Content-Type": "application/json" },
        body: JSON.stringify({ imageDataUrl: Ne, prompt: "" })
      }), Oe = wn(await Fe.text());
      if (we !== U.current || N.current !== Ee) return;
      if (Fe.status === 401)
        throw $(), ee("login", "writing"), new Error(Oe.error || "请先登录，再识别图表。");
      if (!Fe.ok) throw new Error(Oe.error || "图表识别失败，请稍后重试。");
      Oe.chartContext && n(Oe.chartContext), Oe.taskPrompt && o(Oe.taskPrompt), v([...Oe.warnings || [], ...Number(Oe.confidence || 0) < 0.75 ? ["识别可信度较低，请对照原图仔细核对题目、标签和数据。"] : []].join("；"));
    } catch (Ne) {
      if (we !== U.current || N.current !== Ee) return;
      const Fe = Ne instanceof Error && ["TimeoutError", "AbortError"].includes(Ne.name);
      F(Fe ? "图表识别超时，请重试，或手动填写题目与图表信息。" : Ne instanceof Error ? Ne.message : "图表识别失败，请稍后重试。");
    } finally {
      we === U.current && H(!1);
    }
  }, mt = async (ue) => {
    var Ee;
    const we = (Ee = ue.target.files) == null ? void 0 : Ee[0];
    if (we) {
      if (!/\.(txt|md)$/i.test(we.name)) {
        F("目前支持上传 txt 或 md 文本文件。");
        return;
      }
      F(""), a(qe(await we.text()));
    }
  }, Pt = async (ue) => {
    if (ue.preventDefault(), P.current || O) return;
    const we = qe(t), Ee = qe(c);
    if (!w) {
      ee("register", "writing");
      return;
    }
    const ze = Dr[e];
    if (w.writingCredits < ze) {
      te(!0);
      return;
    }
    if (Ee.length < 80) {
      F("请至少提交 80 个字符以上的英文作文原文。");
      return;
    }
    if (we.length < 20) {
      F("请先粘贴完整题目，批改需要题目作为任务回应的依据。");
      return;
    }
    if (e === "Task 2" && Zr(Ee) < 120) {
      F(`当前约 ${Zr(Ee)} words，Task 2 内容过短，无法稳定分析。`);
      return;
    }
    if (e === "Task 1" && qe(l).length < 40) {
      F("请先上传图表识别，或在图表信息确认框中补充完整内容。");
      return;
    }
    if (e === "Task 1" && !u) {
      F("请核对图表信息，并勾选“我已核对以上信息”。");
      return;
    }
    P.current = !0, k(!0), F("");
    const Ne = w.id, Fe = Wt(), Oe = p.current || new AbortController();
    try {
      const er = await ra({
        async: !0,
        taskType: e,
        prompt: we,
        essay: Ee,
        chartContext: e === "Task 1" ? qe(l) : ""
      }, Fe, Oe.signal);
      if (Oe.signal.aborted || N.current !== Ne) return;
      se(Ne, er.jobId);
      const Yi = await xn(er, Fe, Oe.signal, ge);
      Oe.signal.aborted || de(Yi, Ne);
    } catch (er) {
      !Oe.signal.aborted && N.current === Ne && ve(er);
    } finally {
      !Oe.signal.aborted && N.current === Ne && (P.current = !1, k(!1));
    }
  }, je = (ue) => {
    r(ue.taskType), o(ue.prompt), a(ue.essay), n(ue.chartContext || ""), b(""), v(""), g(!1), R(ue.result), L(!1), M("report"), window.scrollTo({ top: 0, behavior: "smooth" });
  }, Ft = () => Ke([]), xr = (ue) => {
    B.some((we) => we.original === ue.original && we.upgrade === ue.upgrade) || Ue([{ ...ue, id: Wn("vocab"), savedAt: (/* @__PURE__ */ new Date()).toISOString() }, ...B].slice(0, 30));
  }, _r = (ue) => {
    q.some((we) => we.title === ue.title) || ot([{ ...ue, id: Wn("training"), savedAt: (/* @__PURE__ */ new Date()).toISOString() }, ...q].slice(0, 30));
  }, Qt = (ue) => {
    s(ue), L(!0);
  };
  return j === "report" && T ? /* @__PURE__ */ ie("section", { className: "relative scroll-mt-24 bg-[#fffdf8] py-8 md:py-12", children: [
    /* @__PURE__ */ ie("div", { className: "shell", children: [
      /* @__PURE__ */ W(
        Eu,
        {
          historyCount: re.length,
          reportUrl: Y,
          reportExportError: ne,
          onRetryExport: () => f((ue) => ue + 1),
          result: T,
          savedTrainingCount: q.length,
          savedVocabularyCount: B.length,
          onBack: () => M("form"),
          onOpenUtility: Qt
        }
      ),
      T.fallback && /* @__PURE__ */ W("p", { role: "status", className: "mb-4 rounded-[6px] bg-[var(--yellow-soft)] p-4 text-sm font-bold", children: "评分已完成，但详细报告未完整生成，本次未扣积分。请稍后重试。" }),
      /* @__PURE__ */ W(
        ku,
        {
          essay: c,
          prompt: t,
          result: T,
          savedTraining: q,
          savedVocabulary: B,
          onSaveTraining: _r,
          onSaveVocabulary: xr
        }
      )
    ] }),
    /* @__PURE__ */ W(
      qn,
      {
        history: re,
        open: d,
        panel: i,
        savedTraining: q,
        savedVocabulary: B,
        onClearHistory: Ft,
        onClose: () => L(!1),
        onLoadHistory: je,
        onPanelChange: s
      }
    )
  ] }) : /* @__PURE__ */ ie("section", { className: "relative scroll-mt-24 bg-[#f7f3e8] py-6 md:py-10", children: [
    /* @__PURE__ */ ie("div", { className: "shell", children: [
      /* @__PURE__ */ ie("div", { className: "mb-4 flex flex-col gap-4 border border-black/10 bg-white px-4 py-3 shadow-[var(--shadow-sm)] md:flex-row md:items-center md:justify-between", children: [
        /* @__PURE__ */ ie("div", { children: [
          /* @__PURE__ */ W("p", { className: "text-xs font-black uppercase text-[var(--teal)]", children: "IELTS Writing Practice" }),
          /* @__PURE__ */ W("h1", { className: "mt-1 text-2xl font-black leading-tight text-[var(--ink)]", children: "作文在线练习与批改" }),
          /* @__PURE__ */ W("p", { className: "mt-2 text-sm font-bold text-[var(--ink-3)]", children: "新用户注册即送 2 次免费作文批改。可随时点右上角登录；未登录时，提交批改才会弹出提醒。批改完成后，可在「历史记录」中查找往期报告。" }),
          X ? /* @__PURE__ */ W("p", { className: "mt-2 text-sm font-black text-[var(--teal)]", children: X }) : null
        ] }),
        /* @__PURE__ */ W(
          Zi,
          {
            historyCount: re.length,
            savedTrainingCount: q.length,
            savedVocabularyCount: B.length,
            onOpen: Qt
          }
        )
      ] }),
      /* @__PURE__ */ ie("form", { onSubmit: Pt, className: "grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_330px]", children: [
        /* @__PURE__ */ ie("div", { className: "min-w-0 border border-black/10 bg-white shadow-[var(--shadow-sm)]", children: [
          /* @__PURE__ */ ie("div", { className: "grid border-b border-black/10 md:grid-cols-[220px_minmax(0,1fr)]", children: [
            /* @__PURE__ */ ie("div", { className: "border-b border-black/10 bg-[#fbf7e8] p-4 md:border-b-0 md:border-r", children: [
              /* @__PURE__ */ W("p", { className: "text-xs font-black text-[var(--ink-3)]", children: "写作任务" }),
              /* @__PURE__ */ W("div", { className: "mt-3 grid grid-cols-2 gap-2 md:grid-cols-1", children: eu.map((ue) => /* @__PURE__ */ ie(
                "button",
                {
                  type: "button",
                  disabled: _ || O,
                  onClick: () => {
                    ue !== e && (r(ue), o(""), a(""), y(""), n(""), g(!1), b(""), R(null), M("form"), F(""));
                  },
                  className: `flex min-h-11 items-center justify-between rounded-[6px] px-3 text-sm font-black transition ${e === ue ? "bg-[var(--yellow)] text-[var(--ink)] shadow-sm" : "bg-white text-[var(--ink-2)] ring-1 ring-black/10 hover:bg-[var(--yellow-soft)]"}`,
                  children: [
                    ue,
                    /* @__PURE__ */ W("span", { className: "text-[11px]", children: ue === "Task 2" ? "250+ · 5 积分" : "150+ · 3 积分" })
                  ]
                },
                ue
              )) }),
              /* @__PURE__ */ ie("div", { className: "mt-4 space-y-2 text-xs font-bold leading-5 text-[var(--ink-3)]", children: [
                /* @__PURE__ */ W("p", { children: "小作文 Task 1 每次批改消耗 3 积分；大作文 Task 2 每次批改消耗 5 积分。" }),
                /* @__PURE__ */ W("p", { children: "先选任务，再放题目，最后输入作文并获得即时统计与完整报告。" }),
                /* @__PURE__ */ W("p", { children: "历史、词汇本、提分指南会保存在你的账号里，换设备登录也能看到。" })
              ] })
            ] }),
            /* @__PURE__ */ ie("div", { className: "p-4 md:p-5", children: [
              e === "Task 2" && /* @__PURE__ */ W(
                $n,
                {
                  ideaNotes: m,
                  prompt: t,
                  taskType: e,
                  onGenerateIdeas: () => y(Hn(t)),
                  onPromptChange: o,
                  onSample: (ue) => {
                    o(ue), y("");
                  }
                }
              ),
              e === "Task 1" && /* @__PURE__ */ ie(jr, { children: [
                /* @__PURE__ */ W(
                  wu,
                  {
                    chartContext: l,
                    chartConfirmed: u,
                    chartPreview: E,
                    extractingChart: O,
                    onChange: (ue) => {
                      n(ue), g(!1);
                    },
                    onConfirm: g,
                    onFile: Ce
                  }
                ),
                I && /* @__PURE__ */ W("p", { role: "status", className: "mt-3 text-sm font-bold leading-6 text-[var(--ink-3)]", children: I }),
                /* @__PURE__ */ W(
                  $n,
                  {
                    ideaNotes: m,
                    prompt: t,
                    taskType: e,
                    onGenerateIdeas: () => y(Hn(t)),
                    onPromptChange: o,
                    onSample: (ue) => {
                      o(ue), y("");
                    }
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ ie("div", { className: "p-4 md:p-5", children: [
            /* @__PURE__ */ ie("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
              /* @__PURE__ */ W("label", { className: "text-base font-black text-[var(--ink)]", htmlFor: "writing-essay", children: "作文内容" }),
              /* @__PURE__ */ W("div", { className: "flex flex-wrap gap-2", children: /* @__PURE__ */ ie("label", { className: "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[6px] border border-[var(--teal)]/35 bg-white px-3 text-sm font-black text-[var(--teal)] transition hover:bg-[var(--teal-soft)]", children: [
                /* @__PURE__ */ W(va, { size: 17 }),
                "上传文本",
                /* @__PURE__ */ W("input", { type: "file", accept: ".txt,.md,text/plain,text/markdown", className: "hidden", onChange: mt })
              ] }) })
            ] }),
            /* @__PURE__ */ W(
              "textarea",
              {
                id: "writing-essay",
                value: c,
                onChange: (ue) => a(ue.target.value),
                placeholder: e === "Task 1" ? "在这里粘贴至少 150 words 的小作文。" : "在这里粘贴至少 250 words 的大作文。",
                className: "mt-3 min-h-[460px] w-full resize-y rounded-[6px] border border-black/10 bg-[#fffef8] p-4 font-mono text-[15px] leading-7 outline-none transition focus:border-[var(--teal)] focus:bg-white focus:ring-2 focus:ring-[var(--teal-soft)]",
                required: !0
              }
            ),
            /* @__PURE__ */ ie("div", { className: "mt-3 grid gap-2 sm:grid-cols-4", children: [
              /* @__PURE__ */ W(or, { label: "words", value: K.words }),
              /* @__PURE__ */ W(or, { label: "sentences", value: K.sentences }),
              /* @__PURE__ */ W(or, { label: "paragraphs", value: K.paragraphs }),
              /* @__PURE__ */ W(or, { label: "avg / sentence", value: K.averageSentenceLength })
            ] }),
            A && /* @__PURE__ */ W("p", { role: "status", className: "mt-4 text-sm font-bold text-[var(--teal)]", children: A }),
            V && /* @__PURE__ */ ie("div", { className: "mt-4 flex items-start gap-2 rounded-[6px] bg-red-50 p-3 text-sm font-bold leading-6 text-[var(--red)]", children: [
              /* @__PURE__ */ W(ti, { size: 18, className: "mt-0.5 shrink-0" }),
              /* @__PURE__ */ W("span", { children: V })
            ] }),
            /* @__PURE__ */ ie("div", { className: "mt-5 flex flex-col gap-3 sm:flex-row", children: [
              /* @__PURE__ */ ie("button", { type: "submit", disabled: _ || O, className: "inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[6px] bg-[var(--yellow)] px-5 text-sm font-black text-[var(--ink)] transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60", children: [
                _ ? /* @__PURE__ */ W(ni, { size: 18, className: "animate-spin" }) : /* @__PURE__ */ W(tn, { size: 18 }),
                _ ? "正在批改..." : `开始批改（${Dr[e]} 积分）`
              ] }),
              T && /* @__PURE__ */ ie("button", { type: "button", onClick: () => M("report"), className: "inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border border-[var(--teal)]/40 bg-white px-4 text-sm font-black text-[var(--teal)] transition hover:bg-[var(--teal-soft)]", children: [
                /* @__PURE__ */ W(Ht, { size: 17 }),
                "查看上一份报告"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ W(
          yu,
          {
            checks: z,
            highRiskCount: ae,
            taskType: e
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ W(
      qn,
      {
        history: re,
        open: d,
        panel: i,
        savedTraining: q,
        savedVocabulary: B,
        onClearHistory: Ft,
        onClose: () => L(!1),
        onLoadHistory: je,
        onPanelChange: s
      }
    ),
    /* @__PURE__ */ W(
      Qc,
      {
        mode: J ? "insufficient" : null,
        remainingCredits: (w == null ? void 0 : w.writingCredits) || 0,
        requiredCredits: Dr[e],
        onClose: () => te(!1)
      }
    )
  ] });
}
function Zi({ historyCount: e, savedVocabularyCount: r, savedTrainingCount: t, onOpen: o }) {
  return /* @__PURE__ */ W("div", { className: "flex items-center gap-2", children: [
    { id: "history", label: "历史记录", count: e, icon: Ht },
    { id: "vocab", label: "词汇本", count: r, icon: dr },
    { id: "training", label: "提分指南", count: t, icon: pr }
  ].map(({ id: c, label: a, count: l, icon: n }) => /* @__PURE__ */ ie(
    "button",
    {
      type: "button",
      onClick: () => o(c),
      className: "relative flex h-10 w-10 items-center justify-center rounded-[6px] border border-black/10 bg-white text-[var(--ink-2)] transition hover:border-[var(--teal)]/40 hover:bg-[var(--teal-soft)] hover:text-[var(--teal)]",
      "aria-label": a,
      title: a,
      children: [
        /* @__PURE__ */ W(n, { size: 18 }),
        l > 0 && /* @__PURE__ */ W("span", { className: "absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--yellow)] px-1 text-[9px] font-black text-[var(--ink)]", children: l })
      ]
    },
    c
  )) });
}
function $n({ taskType: e, prompt: r, ideaNotes: t, onPromptChange: o, onSample: c, onGenerateIdeas: a }) {
  return /* @__PURE__ */ ie("div", { className: e === "Task 1" ? "mt-5 border-t border-black/10 pt-5" : "", children: [
    /* @__PURE__ */ ie("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ W("label", { className: "text-base font-black text-[var(--ink)]", htmlFor: "writing-prompt", children: e === "Task 1" ? "题目要求（可编辑）" : "作文题目" }),
      e === "Task 2" && /* @__PURE__ */ ie("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ ie("button", { type: "button", onClick: () => c(Br[Math.floor(Math.random() * Br.length)].prompt), className: "inline-flex min-h-9 items-center gap-2 rounded-[6px] border border-black/10 bg-white px-3 text-xs font-black text-[var(--ink-2)] transition hover:bg-[var(--yellow-soft)]", children: [
          /* @__PURE__ */ W(tn, { size: 15 }),
          "随机题目"
        ] }),
        /* @__PURE__ */ ie("button", { type: "button", onClick: a, className: "inline-flex min-h-9 items-center gap-2 rounded-[6px] border border-[var(--teal)]/35 bg-white px-3 text-xs font-black text-[var(--teal)] transition hover:bg-[var(--teal-soft)]", children: [
          /* @__PURE__ */ W(wa, { size: 15 }),
          "观点提示"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ W(ea, { onText: o }, e),
    /* @__PURE__ */ W(
      "textarea",
      {
        id: "writing-prompt",
        value: r,
        onChange: (l) => o(l.target.value),
        placeholder: e === "Task 1" ? "上传题图后，系统会自动填入完整题目；识别有误时可在这里修改。" : "粘贴完整 Task 2 题目，或点击随机题目开始。",
        className: `mt-3 w-full resize-y rounded-[6px] border border-black/10 bg-[#fffef8] p-4 text-[15px] leading-7 outline-none transition focus:border-[var(--teal)] focus:bg-white focus:ring-2 focus:ring-[var(--teal-soft)] ${e === "Task 1" ? "min-h-[92px]" : "min-h-[116px]"}`
      }
    ),
    e === "Task 2" && /* @__PURE__ */ W("div", { className: "mt-3 flex flex-wrap gap-2", children: Br.map((l) => /* @__PURE__ */ W("button", { type: "button", onClick: () => c(l.prompt), className: "rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-black text-[var(--ink-2)] transition hover:bg-[var(--yellow-soft)]", children: l.label }, l.label)) }),
    t && /* @__PURE__ */ W("div", { className: "mt-3 rounded-[6px] bg-[var(--teal-soft)] px-4 py-3 text-sm font-bold leading-7 text-[var(--ink-2)]", children: t })
  ] });
}
function wu({ chartContext: e, chartConfirmed: r, chartPreview: t, extractingChart: o, onChange: c, onConfirm: a, onFile: l }) {
  const n = (u) => {
    const g = u == null ? void 0 : u[0];
    g && l(g);
  };
  return /* @__PURE__ */ ie("section", { className: "mt-5 border-t border-black/10 pt-5", children: [
    /* @__PURE__ */ ie("div", { className: "flex items-center gap-3 text-sm font-black text-[var(--ink)]", children: [
      /* @__PURE__ */ W("span", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-white text-[var(--teal)]", children: /* @__PURE__ */ W(ei, { size: 18 }) }),
      "上传并识别图表",
      /* @__PURE__ */ W("span", { className: `ml-auto text-xs font-black ${r ? "text-[var(--teal)]" : "text-[var(--ink-3)]"}`, children: r ? "已确认" : "待确认" })
    ] }),
    /* @__PURE__ */ W("p", { className: "mt-3 text-sm font-bold leading-7 text-[var(--ink-2)]", children: "上传后 AI 会整理标题、注释、单位、数据和趋势。你只需核对识别结果，无需逐项填写。" }),
    /* @__PURE__ */ ie(
      "label",
      {
        className: "mt-4 flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-[6px] border border-dashed border-[var(--teal)]/45 bg-[var(--teal-soft)] px-4 py-5 text-center text-sm font-black text-[var(--teal)] transition hover:border-[var(--teal)] hover:bg-white",
        onDragOver: (u) => u.preventDefault(),
        onDrop: (u) => {
          u.preventDefault(), o || n(u.dataTransfer.files);
        },
        onPaste: (u) => {
          const g = Array.from(u.clipboardData.files).find((E) => E.type.startsWith("image/"));
          g && !o && (u.preventDefault(), l(g));
        },
        tabIndex: 0,
        children: [
          o ? /* @__PURE__ */ W(ni, { size: 22, className: "animate-spin" }) : /* @__PURE__ */ W(fa, { size: 22 }),
          /* @__PURE__ */ W("span", { children: o ? "正在读取图表信息..." : t ? "重新上传、拖入或粘贴图片" : "点击上传，也可以拖入或粘贴图片" }),
          /* @__PURE__ */ W("span", { className: "text-xs font-bold text-[var(--ink-3)]", children: "支持 JPG、PNG、WebP" }),
          /* @__PURE__ */ W(
            "input",
            {
              type: "file",
              accept: "image/jpeg,image/png,image/webp",
              className: "hidden",
              onChange: (u) => {
                n(u.target.files), u.target.value = "";
              },
              disabled: o
            }
          )
        ]
      }
    ),
    t && /* @__PURE__ */ W("img", { src: t, alt: "Task 1 图表预览", className: "mt-3 max-h-52 w-full rounded-[6px] bg-white object-contain ring-1 ring-black/10" }),
    /* @__PURE__ */ ie("div", { className: "mt-4", children: [
      /* @__PURE__ */ ie("div", { className: "flex flex-wrap items-end justify-between gap-2", children: [
        /* @__PURE__ */ W("label", { className: "text-sm font-black text-[var(--ink)]", htmlFor: "task1-chart-context", children: "识别到的图表信息，请核对后再提交" }),
        /* @__PURE__ */ W("span", { className: "text-xs font-bold text-[var(--ink-3)]", children: "可直接修改任何识别错误" })
      ] }),
      /* @__PURE__ */ W(
        "textarea",
        {
          id: "task1-chart-context",
          value: e,
          onChange: (u) => c(u.target.value),
          placeholder: `上传图片后将在这里显示识别结果。

也可以直接输入：图表类型、标题、单位、时间范围、主要数据、整体趋势、关键对比和不确定信息。`,
          className: "mt-2 min-h-64 w-full resize-y rounded-[6px] border border-black/10 bg-[#fffef8] p-4 text-sm font-medium leading-7 outline-none transition focus:border-[var(--teal)] focus:bg-white focus:ring-2 focus:ring-[var(--teal-soft)]"
        }
      )
    ] }),
    /* @__PURE__ */ W("div", { className: "mt-3 rounded-[6px] border border-yellow-300/70 bg-[var(--yellow-soft)] px-4 py-3 text-sm font-bold leading-6 text-[var(--ink-2)]", children: "AI 批改会以此确认框中的内容判断作文是否准确覆盖题目。图片识别可能有误，请重点核对标题、单位、数值和关键趋势。" }),
    /* @__PURE__ */ ie("label", { className: "mt-3 flex cursor-pointer items-start gap-3 rounded-[6px] border border-black/10 bg-white px-4 py-3 text-sm font-black text-[var(--ink)]", children: [
      /* @__PURE__ */ W(
        "input",
        {
          type: "checkbox",
          checked: r,
          onChange: (u) => a(u.target.checked),
          disabled: qe(e).length < 40,
          className: "mt-0.5 h-4 w-4 accent-[var(--teal)]"
        }
      ),
      /* @__PURE__ */ W("span", { children: "我已核对以上图表信息，可以作为本次批改的评分依据" })
    ] })
  ] });
}
function yu({ checks: e, highRiskCount: r, taskType: t }) {
  const [o, c] = ke(!1), a = t === "Task 1" ? ["题目是否完整", "字数是否足够", "段落是否清楚", "图表信息是否确认"] : ["题目是否完整", "字数是否足够", "段落是否清楚", "标点是否完整"], l = a.map((g) => e.find((E) => E.label === g)).filter((g) => !!g), n = e.filter((g) => !a.includes(g.label)), u = [
    { title: "四项评分", text: "任务回应、连贯、词汇、语法分别判断", icon: _n },
    { title: "逐句批注", text: "定位原句并给出可替换表达", icon: en },
    { title: "Word 报告", text: "批改完成后可下载复盘文档", icon: ri }
  ];
  return /* @__PURE__ */ ie("aside", { className: "space-y-3 lg:sticky lg:top-24 lg:self-start", children: [
    /* @__PURE__ */ ie("div", { className: "border border-black/10 bg-white p-5 shadow-[var(--shadow-sm)]", children: [
      /* @__PURE__ */ ie("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ ie("div", { children: [
          /* @__PURE__ */ W("p", { className: "text-xs font-black text-[var(--teal)]", children: "提交前确认" }),
          /* @__PURE__ */ W("h2", { className: "mt-1 text-2xl font-black text-[var(--ink)]", children: "批改前检查" })
        ] }),
        /* @__PURE__ */ W("span", { className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-[var(--yellow)] text-[var(--ink)]", children: /* @__PURE__ */ W(_n, { size: 22 }) })
      ] }),
      /* @__PURE__ */ W("div", { className: `mt-4 rounded-[6px] px-4 py-3 text-sm font-black ${r ? "bg-[var(--yellow-soft)] text-[var(--ink)]" : "bg-[var(--teal-soft)] text-[var(--teal)]"}`, children: r ? `还需补充 ${r} 项` : "可以提交" }),
      /* @__PURE__ */ W("div", { className: "mt-4", children: /* @__PURE__ */ W(Kn, { checks: l }) }),
      n.length > 0 && /* @__PURE__ */ ie("div", { className: "mt-3 border-t border-black/10 pt-3", children: [
        /* @__PURE__ */ W("button", { type: "button", onClick: () => c((g) => !g), className: "inline-flex min-h-9 items-center text-xs font-black text-[var(--teal)] hover:underline", children: o ? "收起其他检查" : `查看其他 ${n.length} 项检查` }),
        o && /* @__PURE__ */ W("div", { className: "mt-2", children: /* @__PURE__ */ W(Kn, { checks: n }) })
      ] })
    ] }),
    u.map(({ title: g, text: E, icon: b }) => /* @__PURE__ */ ie("div", { className: "flex items-start gap-3 border border-black/10 bg-white p-4 shadow-[var(--shadow-sm)]", children: [
      /* @__PURE__ */ W("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[var(--teal-soft)] text-[var(--teal)]", children: /* @__PURE__ */ W(b, { size: 19 }) }),
      /* @__PURE__ */ ie("div", { className: "min-w-0", children: [
        /* @__PURE__ */ W("p", { className: "text-sm font-black text-[var(--ink)]", children: g }),
        /* @__PURE__ */ W("p", { className: "mt-1 text-xs font-bold leading-5 text-[var(--ink-3)]", children: E })
      ] })
    ] }, g))
  ] });
}
function qn({ open: e, panel: r, history: t, savedVocabulary: o, savedTraining: c, onClose: a, onPanelChange: l, onLoadHistory: n, onClearHistory: u }) {
  if (!e) return null;
  const g = [
    { id: "history", label: "历史记录", icon: Ht },
    { id: "vocab", label: "词汇本", icon: dr },
    { id: "training", label: "提分指南", icon: pr }
  ], E = g.find((I) => I.id === r) || g[0], b = E.icon;
  return /* @__PURE__ */ ie("div", { className: "fixed inset-0 z-[80]", children: [
    /* @__PURE__ */ W("button", { type: "button", className: "absolute inset-0 bg-black/20", onClick: a, "aria-label": "关闭侧边栏" }),
    /* @__PURE__ */ ie("aside", { role: "dialog", "aria-modal": "true", "aria-label": E.label, className: "absolute inset-y-0 right-0 flex w-full max-w-[390px] flex-col border-l border-black/10 bg-white shadow-2xl", children: [
      /* @__PURE__ */ ie("div", { className: "flex items-center justify-between border-b border-black/10 px-5 py-4", children: [
        /* @__PURE__ */ ie("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ W("span", { className: "flex h-10 w-10 items-center justify-center rounded-[6px] bg-[var(--teal-soft)] text-[var(--teal)]", children: /* @__PURE__ */ W(b, { size: 19 }) }),
          /* @__PURE__ */ W("h2", { className: "text-lg font-black text-[var(--ink)]", children: E.label })
        ] }),
        /* @__PURE__ */ W("button", { type: "button", onClick: a, className: "flex h-10 w-10 items-center justify-center rounded-[6px] border border-black/10 text-[var(--ink-2)] transition hover:bg-[var(--bg)]", "aria-label": "关闭", title: "关闭", children: /* @__PURE__ */ W(ai, { size: 19 }) })
      ] }),
      /* @__PURE__ */ W("div", { className: "grid grid-cols-3 gap-2 border-b border-black/10 p-3", children: g.map(({ id: I, label: v, icon: m }) => /* @__PURE__ */ ie("button", { type: "button", onClick: () => l(I), className: `flex min-h-10 items-center justify-center gap-1.5 rounded-[6px] px-2 text-xs font-black transition ${r === I ? "bg-[var(--yellow)] text-[var(--ink)]" : "bg-[var(--bg)] text-[var(--ink-2)] hover:bg-[var(--yellow-soft)]"}`, children: [
        /* @__PURE__ */ W(m, { size: 15 }),
        v
      ] }, I)) }),
      /* @__PURE__ */ ie("div", { className: "min-h-0 flex-1 overflow-y-auto p-5", children: [
        r === "history" && /* @__PURE__ */ W(bu, { history: t, onClearHistory: u, onLoadHistory: n }),
        r === "vocab" && /* @__PURE__ */ W(xu, { items: o }),
        r === "training" && /* @__PURE__ */ W(_u, { items: c })
      ] })
    ] })
  ] });
}
function Kn({ checks: e }) {
  return /* @__PURE__ */ W("div", { className: "space-y-3", children: e.map((r) => {
    const t = r.status === "good" ? Qr : r.status === "warn" ? ti : ua, o = r.status === "good" ? "text-[var(--teal)] bg-[var(--teal-soft)]" : r.status === "warn" ? "text-[var(--ink)] bg-[var(--yellow-soft)]" : "text-[var(--red)] bg-red-50";
    return /* @__PURE__ */ ie("div", { className: "flex items-start gap-3 rounded-[6px] bg-[var(--bg)] p-3", children: [
      /* @__PURE__ */ W("span", { className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] ${o}`, children: /* @__PURE__ */ W(t, { size: 18 }) }),
      /* @__PURE__ */ ie("div", { children: [
        /* @__PURE__ */ W("p", { className: "text-sm font-black text-[var(--ink)]", children: r.label }),
        /* @__PURE__ */ W("p", { className: "mt-1 text-xs font-bold leading-6 text-[var(--ink-3)]", children: r.detail })
      ] })
    ] }, r.label);
  }) });
}
function bu({ history: e, onLoadHistory: r, onClearHistory: t }) {
  const { currentUser: o } = Jr();
  return o ? e.length ? /* @__PURE__ */ ie("div", { className: "space-y-3", children: [
    e.map((c) => /* @__PURE__ */ ie("button", { type: "button", onClick: () => r(c), className: "block w-full rounded-[6px] border border-black/10 bg-white p-3 text-left transition hover:bg-[var(--bg)]", children: [
      /* @__PURE__ */ ie("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ W("span", { className: "rounded-full bg-[var(--yellow-soft)] px-2.5 py-1 text-xs font-black text-[var(--ink)]", children: c.taskType }),
        /* @__PURE__ */ W("span", { className: "text-xs font-bold text-[var(--ink-3)]", children: new Date(c.createdAt).toLocaleDateString() })
      ] }),
      /* @__PURE__ */ W("p", { className: "mt-2 line-clamp-2 text-sm font-black leading-6 text-[var(--ink)]", children: c.prompt }),
      /* @__PURE__ */ ie("p", { className: "mt-1 text-xs font-bold text-[var(--teal)]", children: [
        "Band ",
        c.result.overallBand
      ] })
    ] }, c.id)),
    /* @__PURE__ */ ie("button", { type: "button", onClick: t, className: "inline-flex min-h-10 items-center gap-2 rounded-[6px] px-2 text-xs font-black text-[var(--red)] transition hover:bg-red-50", children: [
      /* @__PURE__ */ W(ga, { size: 14 }),
      "清空账号记录"
    ] })
  ] }) : /* @__PURE__ */ W(fr, { icon: Ht, title: "还没有批改记录", text: "生成报告后，最近 8 份会保存在你的账号。换设备登录也能继续查看。" }) : /* @__PURE__ */ W(fr, { icon: Ht, title: "还没有批改记录", text: "登录后才会显示该账号的批改记录。退出登录后，记录不会留在页面上。" });
}
function xu({ items: e }) {
  return e.length ? /* @__PURE__ */ W("div", { className: "space-y-3", children: e.map((r) => /* @__PURE__ */ ie("div", { className: "rounded-[6px] bg-[var(--bg)] p-3", children: [
    /* @__PURE__ */ ie("p", { className: "text-sm font-black text-[var(--ink)]", children: [
      r.original,
      " ",
      "->",
      " ",
      /* @__PURE__ */ W("span", { className: "text-[var(--teal)]", children: r.upgrade })
    ] }),
    /* @__PURE__ */ W("p", { className: "mt-1 text-xs font-bold leading-6 text-[var(--ink-3)]", children: r.reason || r.context })
  ] }, r.id)) }) : /* @__PURE__ */ W(fr, { icon: dr, title: "词汇本为空", text: "在报告里的高分词替换处点击保存，就会收进这里。" });
}
function _u({ items: e }) {
  return e.length ? /* @__PURE__ */ W("div", { className: "space-y-3", children: e.map((r) => /* @__PURE__ */ ie("div", { className: "rounded-[6px] bg-[var(--bg)] p-3", children: [
    /* @__PURE__ */ W("span", { className: "rounded-full bg-white px-2.5 py-1 text-xs font-black text-[var(--teal)] ring-1 ring-black/10", children: r.priority }),
    /* @__PURE__ */ W("p", { className: "mt-2 text-sm font-black text-[var(--ink)]", children: r.title }),
    /* @__PURE__ */ W("p", { className: "mt-1 text-xs font-bold leading-6 text-[var(--ink-3)]", children: r.detail })
  ] }, r.id)) }) : /* @__PURE__ */ W(fr, { icon: pr, title: "提分指南为空", text: "在报告里的提分指南中点击保存，就会成为复盘待办。" });
}
function fr({ icon: e, title: r, text: t }) {
  return /* @__PURE__ */ ie("div", { className: "rounded-[6px] bg-[var(--bg)] p-5 text-center", children: [
    /* @__PURE__ */ W("span", { className: "mx-auto flex h-12 w-12 items-center justify-center rounded-[6px] bg-white text-[var(--teal)] ring-1 ring-black/10", children: /* @__PURE__ */ W(e, { size: 22 }) }),
    /* @__PURE__ */ W("p", { className: "mt-3 font-black text-[var(--ink)]", children: r }),
    /* @__PURE__ */ W("p", { className: "mt-1 text-sm font-bold leading-6 text-[var(--ink-3)]", children: t })
  ] });
}
function Eu({ reportUrl: e, reportExportError: r, onRetryExport: t, onBack: o, result: c, historyCount: a, savedVocabularyCount: l, savedTrainingCount: n, onOpenUtility: u }) {
  var E;
  const g = ((E = c.sentenceStats) == null ? void 0 : E.words) || c.cleanedWordCount;
  return /* @__PURE__ */ W("div", { className: "mb-6 border border-black/10 bg-white p-4 shadow-[var(--shadow-sm)] md:px-5", children: /* @__PURE__ */ ie("div", { className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between", children: [
    /* @__PURE__ */ ie("div", { className: "flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ ie("button", { type: "button", onClick: o, className: "inline-flex h-10 items-center gap-2 rounded-[6px] border border-[var(--teal)]/35 bg-white px-3 text-sm font-black text-[var(--teal)] transition hover:bg-[var(--teal-soft)]", children: [
        /* @__PURE__ */ W(oa, { size: 17 }),
        "返回修改"
      ] }),
      /* @__PURE__ */ W("span", { className: "h-6 w-px bg-black/10" }),
      /* @__PURE__ */ ie("div", { children: [
        /* @__PURE__ */ W("p", { className: "text-sm font-black text-[var(--ink)]", children: "作文批改报告" }),
        /* @__PURE__ */ ie("p", { className: "mt-0.5 text-xs font-bold text-[var(--ink-3)]", children: [
          "AI 批改报告",
          g ? ` · ${g} words` : ""
        ] })
      ] })
    ] }),
    /* @__PURE__ */ ie("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ W(Zi, { historyCount: a, savedTrainingCount: n, savedVocabularyCount: l, onOpen: u }),
      e ? /* @__PURE__ */ ie("a", { href: e, download: "edutoro-writing-report.docx", className: "inline-flex h-10 items-center gap-2 rounded-[6px] bg-[var(--yellow)] px-4 text-sm font-black text-[var(--ink)] transition hover:brightness-95", children: [
        /* @__PURE__ */ W(ri, { size: 17 }),
        "下载 Word"
      ] }) : r ? /* @__PURE__ */ W("button", { type: "button", onClick: t, title: r, className: "rounded-[6px] bg-red-50 px-3 py-2 text-sm font-bold text-[var(--red)]", children: "Word 生成失败，点击重试" }) : /* @__PURE__ */ W("span", { className: "inline-flex h-10 items-center rounded-[6px] bg-[var(--bg)] px-3 text-xs font-bold text-[var(--ink-3)]", children: "正在准备文件..." })
    ] })
  ] }) });
}
function ku({ result: e, prompt: r, essay: t, savedVocabulary: o, savedTraining: c, onSaveVocabulary: a, onSaveTraining: l }) {
  var N, G;
  const n = e.sentenceStats || qt(t), u = Vi(e), g = e.improvementPlan || (e.recommendations || []).map((Z) => ({ title: Z, priority: "medium", detail: Z })), E = Math.max(1, ...Object.values(u)), [b, I] = ke(null), v = tt(() => Zn(e.annotations || []), [e.annotations]), m = tt(() => du(t, v), [t, v]), y = tt(() => new Set(m.map((Z) => Z.index)), [m]), T = tt(() => {
    var Z;
    return (Z = e.vocabularyUpgrades) != null && Z.length ? e.vocabularyUpgrades : mu(e.annotations || [], t);
  }, [t, e.annotations, e.vocabularyUpgrades]), R = tt(() => {
    var Z;
    return (Z = e.collocations) != null && Z.length ? e.collocations : gu(T);
  }, [e.collocations, T]), _ = tt(() => ({ ...e, vocabularyUpgrades: T, collocations: R }), [R, e, T]), k = (Z) => {
    I(Z);
    const O = document.getElementById(Xi(Z)) || document.getElementById("writing-annotated-essay");
    O == null || O.scrollIntoView({ behavior: "smooth", block: "center" }), window.setTimeout(() => {
      O instanceof HTMLElement && O.focus({ preventScroll: !0 });
    }, 350);
  }, A = (Z) => {
    I(Z);
    const O = document.getElementById(Yr(Z));
    O == null || O.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [x, p] = ke("report-score"), P = [
    { id: "report-score", label: "评分总览", detail: `${e.overallBand} 分` },
    { id: "report-diagnosis", label: "核心诊断", detail: `${Object.values(u).reduce((Z, O) => Z + O, 0)} 个重点` },
    { id: "report-annotations", label: "逐句批注", detail: `${((N = e.annotations) == null ? void 0 : N.length) || 0} 条` },
    { id: "report-language", label: "表达升级", detail: `${T.length + R.length} 项` },
    { id: "report-training", label: "提分指南", detail: `${g.length} 项` },
    { id: "report-rewrite", label: "高分改写", detail: "参考版" }
  ], U = (Z) => {
    var O;
    p(Z), (O = document.getElementById(Z)) == null || O.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return /* @__PURE__ */ ie("div", { className: "space-y-6", children: [
    /* @__PURE__ */ W("nav", { className: "sticky top-3 z-20 border-y border-black/10 bg-[#fffdf8]/95 backdrop-blur", "aria-label": "作文报告导航", children: /* @__PURE__ */ ie("div", { className: "flex items-center gap-3 overflow-x-auto px-3 py-2", children: [
      /* @__PURE__ */ W("span", { className: "shrink-0 text-xs font-black text-[var(--ink-3)]", children: "报告目录" }),
      /* @__PURE__ */ W("div", { className: "flex min-w-max items-center gap-1", children: P.map(({ id: Z, label: O, detail: H }) => {
        const w = x === Z;
        return /* @__PURE__ */ ie(
          "button",
          {
            type: "button",
            onClick: () => U(Z),
            className: `relative flex h-9 items-center gap-2 rounded-[6px] px-3 text-sm font-black transition ${w ? "bg-[var(--yellow-soft)] text-[var(--ink)]" : "text-[var(--ink-3)] hover:bg-white hover:text-[var(--ink)]"}`,
            children: [
              /* @__PURE__ */ W("span", { children: O }),
              /* @__PURE__ */ W("span", { className: `text-xs font-black ${w ? "text-[var(--teal)]" : "text-[var(--ink-3)]"}`, children: H }),
              w && /* @__PURE__ */ W("span", { className: "absolute inset-x-3 -bottom-2 h-0.5 rounded-full bg-[var(--teal)]" })
            ]
          },
          Z
        );
      }) })
    ] }) }),
    /* @__PURE__ */ ie("section", { id: "report-score", className: "scroll-mt-28", children: [
      /* @__PURE__ */ W(yt, { icon: ei, eyebrow: "Score Overview", title: "评分总览" }),
      /* @__PURE__ */ ie("div", { className: "mt-4 grid items-start gap-6 md:grid-cols-[minmax(280px,0.84fr)_minmax(0,1.16fr)]", children: [
        /* @__PURE__ */ W("aside", { children: /* @__PURE__ */ ie("div", { className: "border border-black/10 bg-white p-5 shadow-[var(--shadow-sm)] md:p-6", children: [
          /* @__PURE__ */ W("p", { className: "text-xs font-black text-[var(--ink-3)]", children: "批改结果" }),
          /* @__PURE__ */ W("p", { className: "mt-3 text-7xl font-black leading-none text-[var(--teal)]", children: e.overallBand }),
          /* @__PURE__ */ W("p", { className: "mt-2 text-xs font-bold text-[var(--ink-3)]", children: "AI 分数判断" }),
          /* @__PURE__ */ W("p", { className: "mt-4 rounded-[6px] bg-[var(--yellow-soft)] px-3 py-2 text-xs font-bold leading-5 text-[var(--ink-2)]", children: "温馨提示：AI 评分仅供学习参考，高分段可能存在一定波动，建议结合四项评分与批改反馈综合判断。" }),
          /* @__PURE__ */ ie("div", { className: "mt-5 border-t border-black/10 pt-5", children: [
            /* @__PURE__ */ W("p", { className: "text-sm font-black text-[var(--ink)]", children: "四项评分" }),
            /* @__PURE__ */ W("div", { className: "mt-4 space-y-4", children: Object.entries(e.criteria || {}).map(([Z, O]) => /* @__PURE__ */ W(Cu, { label: Xr[Z] || Z, band: O.band }, Z)) })
          ] }),
          /* @__PURE__ */ ie("div", { className: "mt-5 grid grid-cols-3 gap-2 text-center", children: [
            /* @__PURE__ */ W(Ur, { label: "words", value: n.words }),
            /* @__PURE__ */ W(Ur, { label: "sentences", value: n.sentences }),
            /* @__PURE__ */ W(Ur, { label: "paras", value: n.paragraphs })
          ] })
        ] }) }),
        /* @__PURE__ */ W(Su, { result: _ })
      ] })
    ] }),
    /* @__PURE__ */ ie("div", { className: "min-w-0 space-y-5", children: [
      e.fallback ? /* @__PURE__ */ W("div", { className: "rounded-[6px] bg-[var(--yellow-soft)] p-4 text-sm font-bold leading-7 text-[var(--ink-2)]", children: "当前为快速批改报告：本次结果以结构、字数、表达和任务完成度的基础分析为主；稍后可重新提交获取更完整的逐句精批。" }) : null,
      /* @__PURE__ */ ie("section", { id: "report-diagnosis", className: "scroll-mt-28 border border-black/10 bg-white p-5 md:p-7", children: [
        /* @__PURE__ */ W(yt, { icon: Qr, eyebrow: "Key Diagnosis", title: "核心诊断" }),
        /* @__PURE__ */ W("p", { className: "mt-4 text-[16px] leading-8 text-[var(--ink-2)]", children: e.summary }),
        e.essayOutline && /* @__PURE__ */ ie("div", { className: "mt-5 grid gap-3 md:grid-cols-3", children: [
          /* @__PURE__ */ W(Mr, { icon: ca, label: "题型", value: e.essayOutline.questionType }),
          /* @__PURE__ */ W(Mr, { icon: pa, label: "立场", value: e.essayOutline.position }),
          /* @__PURE__ */ W(Mr, { icon: da, label: "主体逻辑", value: e.essayOutline.bodyLogic })
        ] }),
        /* @__PURE__ */ ie("div", { className: "mt-5 rounded-[6px] bg-[var(--bg)] p-4 text-sm leading-7 text-[var(--ink-2)]", children: [
          /* @__PURE__ */ W("p", { className: "font-black text-[var(--ink)]", children: "本次题目" }),
          /* @__PURE__ */ W("p", { className: "mt-1 whitespace-pre-wrap", children: e.taskPromptUsed || r })
        ] })
      ] }),
      (G = e.warnings) != null && G.length ? /* @__PURE__ */ W("div", { className: "rounded-[6px] bg-[var(--yellow-soft)] p-4 text-sm font-bold leading-7 text-[var(--ink-2)]", children: e.warnings.join("；") }) : null,
      /* @__PURE__ */ ie("section", { className: "border border-black/10 bg-white p-5 md:p-7", children: [
        /* @__PURE__ */ W("h2", { className: "text-xl font-black", children: "问题优先级" }),
        /* @__PURE__ */ W("p", { className: "mt-2 text-sm font-bold leading-7 text-[var(--ink-3)]", children: "问题越多的部分越值得先处理，以下数字表示对应问题条数。" }),
        /* @__PURE__ */ W("div", { className: "mt-5 grid gap-3 sm:grid-cols-5", children: Object.entries(u).map(([Z, O]) => /* @__PURE__ */ ie("div", { className: "rounded-[6px] bg-[var(--bg)] p-3", children: [
          /* @__PURE__ */ W("p", { className: "text-xs font-black text-[var(--ink-3)]", children: tu[Z] }),
          /* @__PURE__ */ ie("p", { className: "mt-2 text-3xl font-black text-[var(--ink)]", children: [
            O,
            /* @__PURE__ */ W("span", { className: "ml-1 text-sm font-bold text-[var(--ink-3)]", children: "条" })
          ] }),
          /* @__PURE__ */ W("div", { className: "mt-2 h-1.5 overflow-hidden rounded-full bg-white", children: /* @__PURE__ */ W("div", { className: "h-full rounded-full bg-[var(--teal)]", style: { width: `${O / E * 100}%` } }) })
        ] }, Z)) })
      ] }),
      /* @__PURE__ */ ie("section", { className: "border border-black/10 bg-white p-5 md:p-7", children: [
        /* @__PURE__ */ W("h2", { className: "text-xl font-black", children: "四项评分拆解" }),
        /* @__PURE__ */ W("div", { className: "mt-5 grid gap-3 sm:grid-cols-2", children: Object.entries(e.criteria || {}).map(([Z, O]) => /* @__PURE__ */ ie("div", { className: "rounded-[6px] bg-[var(--bg)] p-4", children: [
          /* @__PURE__ */ ie("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ W("h3", { className: "text-sm font-black", children: Xr[Z] || Z }),
            /* @__PURE__ */ W("span", { className: "rounded-full bg-[var(--yellow)] px-3 py-1 text-sm font-black", children: O.band })
          ] }),
          /* @__PURE__ */ W("p", { className: "mt-3 text-sm leading-7 text-[var(--ink-2)]", children: O.comment })
        ] }, Z)) })
      ] }),
      /* @__PURE__ */ ie("section", { id: "report-annotations", className: "scroll-mt-28 border border-black/10 bg-white p-5 md:p-7", children: [
        /* @__PURE__ */ W(yt, { icon: en, eyebrow: "Sentence Notes", title: "逐句定位批注" }),
        /* @__PURE__ */ W("div", { id: "writing-annotated-essay", tabIndex: -1, className: "mt-4 whitespace-pre-wrap rounded-[6px] bg-[var(--bg)] p-4 text-[15px] leading-8 outline-none", children: pu(m, t, b, A) }),
        v.length ? /* @__PURE__ */ W("div", { className: "mt-5 grid gap-3", children: v.map((Z, O) => {
          const H = b === O, w = y.has(O), $ = v[O - 1], ee = !$ || $.severity !== Z.severity, X = ee || bt($.issueType) !== bt(Z.issueType);
          return /* @__PURE__ */ ie("div", { children: [
            ee && /* @__PURE__ */ W("h3", { className: "mb-3 mt-4 text-lg font-black", children: hr[Z.severity] || "建议修改" }),
            X && /* @__PURE__ */ W("h4", { className: "mb-2 text-sm font-black text-[var(--teal)]", children: bt(Z.issueType) }),
            /* @__PURE__ */ ie("div", { id: Yr(O), className: `rounded-[6px] border p-4 transition ${H ? "border-[var(--teal)] bg-[var(--teal-soft)]/35" : "border-black/10"}`, children: [
              /* @__PURE__ */ ie("div", { className: "flex flex-wrap items-center gap-2", children: [
                /* @__PURE__ */ W("span", { className: `rounded-full px-3 py-1 text-xs font-black ${ur[Z.issueType] || ur.Style}`, children: Z.issueType }),
                /* @__PURE__ */ W("span", { className: "rounded-full bg-neutral-100 px-3 py-1 text-xs font-black text-[var(--ink-2)]", children: hr[Z.severity] || Z.severity })
              ] }),
              /* @__PURE__ */ ie("button", { type: "button", onClick: () => k(O), className: "mt-3 block w-full rounded-[6px] bg-white/70 p-3 text-left text-sm font-black text-[var(--ink)] ring-1 ring-black/10 transition hover:bg-white hover:ring-[var(--teal)]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal)]", title: w ? "回到原文位置" : "查看原文", children: [
                "原文：",
                Z.original
              ] }),
              /* @__PURE__ */ ie("p", { className: "mt-2 text-sm leading-7 text-[var(--teal)]", children: [
                "建议：",
                Z.revision
              ] }),
              /* @__PURE__ */ W("p", { className: "mt-2 text-sm leading-7 text-[var(--ink-2)]", children: Z.reason })
            ] })
          ] }, `${Z.original}-${O}`);
        }) }) : /* @__PURE__ */ W("p", { className: "mt-4 rounded-[6px] bg-[var(--yellow-soft)] p-4 text-sm font-bold leading-7 text-[var(--ink-2)]", children: "本次结果暂未生成逐句批注，你可以稍后重新提交获取更完整的句级修改建议。" })
      ] }),
      /* @__PURE__ */ ie("section", { id: "report-language", className: "scroll-mt-28", children: [
        /* @__PURE__ */ W(yt, { icon: dr, eyebrow: "Language Upgrade", title: "词汇与表达升级" }),
        /* @__PURE__ */ ie("div", { className: "mt-4 grid gap-5 lg:grid-cols-2", children: [
          /* @__PURE__ */ W(Tu, { items: T, savedVocabulary: o, onSave: a }),
          /* @__PURE__ */ W(Au, { items: R })
        ] })
      ] }),
      /* @__PURE__ */ W("section", { id: "report-training", className: "scroll-mt-28", children: /* @__PURE__ */ W(Nu, { items: g, savedTraining: c, onSave: l }) }),
      /* @__PURE__ */ ie("section", { id: "report-rewrite", className: "scroll-mt-28 border border-[var(--teal)]/15 bg-[var(--teal-soft)] p-5 md:p-7", children: [
        /* @__PURE__ */ W(yt, { icon: tn, eyebrow: "Band 8 Rewrite", title: "高分改写参考" }),
        /* @__PURE__ */ W("p", { className: "mt-4 whitespace-pre-wrap text-[15px] leading-8 text-[var(--ink-2)]", children: e.polishedEssay || "本次未生成改写参考。" })
      ] })
    ] })
  ] });
}
function yt({ icon: e, eyebrow: r, title: t }) {
  return /* @__PURE__ */ ie("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ W("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[var(--teal-soft)] text-[var(--teal)] ring-1 ring-[var(--teal)]/15", children: /* @__PURE__ */ W(e, { size: 20 }) }),
    /* @__PURE__ */ ie("div", { children: [
      /* @__PURE__ */ W("p", { className: "text-xs font-black uppercase tracking-normal text-[var(--teal)]", children: r }),
      /* @__PURE__ */ W("h2", { className: "mt-0.5 text-xl font-black text-[var(--ink)]", children: t })
    ] })
  ] });
}
function Su({ result: e }) {
  var a, l;
  const r = { high: 0, medium: 1, low: 2 }, t = [...e.annotations || []].sort((n, u) => (r[n.severity] ?? 3) - (r[u.severity] ?? 3)).slice(0, 3), o = (a = e.vocabularyUpgrades) == null ? void 0 : a[0], c = ((l = e.improvementPlan) == null ? void 0 : l.slice(0, 3)) || (e.recommendations || []).slice(0, 3).map((n) => ({ title: "修改建议", detail: n, priority: "medium" }));
  return /* @__PURE__ */ ie("section", { className: "border border-black/10 bg-white p-5 shadow-[var(--shadow-sm)] md:p-6", children: [
    /* @__PURE__ */ ie("div", { className: "flex items-center justify-between gap-4 border-b border-black/10 pb-4", children: [
      /* @__PURE__ */ ie("div", { children: [
        /* @__PURE__ */ W("p", { className: "text-xs font-black text-[var(--teal)]", children: "Detailed Feedback" }),
        /* @__PURE__ */ W("h2", { className: "mt-1 text-2xl font-black text-[var(--ink)]", children: "逐句精批" })
      ] }),
      /* @__PURE__ */ W("span", { className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-[var(--teal-soft)] text-[var(--teal)]", children: /* @__PURE__ */ W(en, { size: 21 }) })
    ] }),
    t.length > 0 ? /* @__PURE__ */ W("div", { className: "mt-4 space-y-3", children: t.map((n, u) => /* @__PURE__ */ ie("div", { className: "rounded-[6px] bg-[var(--bg)] p-4", children: [
      /* @__PURE__ */ ie("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ W("span", { className: `rounded-full px-2.5 py-1 text-[11px] font-black ${ur[n.issueType] || ur.Style}`, children: n.issueType }),
        /* @__PURE__ */ W("span", { className: "text-[11px] font-black text-[var(--ink-3)]", children: hr[n.severity] || n.severity })
      ] }),
      /* @__PURE__ */ W("p", { className: "mt-3 text-sm leading-6 text-[var(--ink-2)] line-through decoration-red-300", children: n.original }),
      /* @__PURE__ */ W("p", { className: "mt-2 text-sm font-black leading-6 text-[var(--teal)]", children: n.revision }),
      /* @__PURE__ */ W("p", { className: "mt-2 text-xs font-bold leading-5 text-[var(--ink-3)]", children: n.reason })
    ] }, `${n.original}-${u}`)) }) : /* @__PURE__ */ ie("div", { className: "mt-4 space-y-3", children: [
      /* @__PURE__ */ W("p", { className: "rounded-[6px] bg-[var(--teal-soft)] p-4 text-sm font-bold leading-7 text-[var(--ink-2)]", children: e.summary }),
      c.map((n, u) => /* @__PURE__ */ ie("div", { className: "flex gap-3 rounded-[6px] bg-[var(--bg)] p-3", children: [
        /* @__PURE__ */ W("span", { className: "mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--yellow)]" }),
        /* @__PURE__ */ ie("div", { children: [
          /* @__PURE__ */ W("p", { className: "text-sm font-black text-[var(--ink)]", children: n.title }),
          /* @__PURE__ */ W("p", { className: "mt-1 text-xs font-bold leading-5 text-[var(--ink-3)]", children: n.detail })
        ] })
      ] }, `${n.title}-${u}`))
    ] }),
    o && /* @__PURE__ */ ie("div", { className: "mt-4 rounded-[6px] border border-[var(--teal)]/20 bg-white p-4", children: [
      /* @__PURE__ */ W("p", { className: "text-xs font-black text-[var(--ink-3)]", children: "词汇提升" }),
      /* @__PURE__ */ ie("p", { className: "mt-2 text-sm font-black text-[var(--ink)]", children: [
        o.original,
        " ",
        /* @__PURE__ */ W("span", { className: "px-1 text-[var(--teal)]", children: "->" }),
        " ",
        /* @__PURE__ */ W("span", { className: "text-[var(--teal)]", children: o.upgrade })
      ] }),
      /* @__PURE__ */ W("p", { className: "mt-2 text-xs font-bold leading-5 text-[var(--ink-3)]", children: o.reason || o.context })
    ] })
  ] });
}
function Tu({ items: e, savedVocabulary: r, onSave: t }) {
  return /* @__PURE__ */ ie("div", { className: "border border-black/10 bg-white p-4 shadow-[var(--shadow-sm)] md:p-5", children: [
    /* @__PURE__ */ ie("div", { className: "flex items-center justify-between gap-3 border-b border-black/10 pb-3", children: [
      /* @__PURE__ */ W("h2", { className: "text-lg font-black text-[var(--ink)]", children: "高分词替换" }),
      /* @__PURE__ */ ie("span", { className: "rounded-full bg-[var(--teal-soft)] px-3 py-1 text-xs font-black text-[var(--teal)]", children: [
        e.length,
        " 项"
      ] })
    ] }),
    /* @__PURE__ */ W("p", { className: "mt-3 text-xs font-bold leading-5 text-[var(--ink-3)]", children: "点击保存可将高分词保存到词汇本。" }),
    /* @__PURE__ */ W("div", { className: "mt-3 space-y-2.5", children: e.length ? e.map((o) => {
      const c = r.some((a) => a.original === o.original && a.upgrade === o.upgrade);
      return /* @__PURE__ */ W("div", { className: "rounded-[6px] border border-black/10 bg-[#fffef8] p-3", children: /* @__PURE__ */ ie("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between", children: [
        /* @__PURE__ */ ie("div", { className: "min-w-0", children: [
          /* @__PURE__ */ ie("p", { className: "text-sm font-black leading-6 text-[var(--ink)]", children: [
            /* @__PURE__ */ W("span", { className: "text-[var(--ink-3)]", children: o.original }),
            " ",
            /* @__PURE__ */ W("span", { className: "px-1 text-[var(--teal)]", children: "->" }),
            " ",
            /* @__PURE__ */ W("span", { className: "text-[var(--teal)]", children: o.upgrade })
          ] }),
          /* @__PURE__ */ W("p", { className: "mt-1 text-sm leading-6 text-[var(--ink-2)]", children: o.reason || o.context }),
          o.context && o.context !== o.reason ? /* @__PURE__ */ W("p", { className: "mt-1 text-xs font-bold leading-5 text-[var(--ink-3)]", children: o.context }) : null
        ] }),
        /* @__PURE__ */ ie("button", { type: "button", onClick: () => t(o), className: "inline-flex min-h-9 shrink-0 items-center justify-center gap-2 rounded-[6px] border border-[var(--teal)]/35 bg-white px-3 text-xs font-black text-[var(--teal)] transition hover:bg-[var(--teal-soft)] disabled:opacity-55", disabled: c, children: [
          /* @__PURE__ */ W(ii, { size: 14 }),
          c ? "已保存" : "保存"
        ] })
      ] }) }, `${o.original}-${o.upgrade}`);
    }) : /* @__PURE__ */ W("p", { className: "rounded-[6px] bg-[var(--bg)] p-4 text-sm font-bold leading-7 text-[var(--ink-3)]", children: "暂未生成词汇替换。" }) })
  ] });
}
function Au({ items: e }) {
  return /* @__PURE__ */ ie("div", { className: "border border-black/10 bg-white p-4 shadow-[var(--shadow-sm)] md:p-5", children: [
    /* @__PURE__ */ ie("div", { className: "flex items-center justify-between gap-3 border-b border-black/10 pb-3", children: [
      /* @__PURE__ */ W("h2", { className: "text-lg font-black text-[var(--ink)]", children: "可积累语料" }),
      /* @__PURE__ */ ie("span", { className: "rounded-full bg-[var(--yellow-soft)] px-3 py-1 text-xs font-black text-[var(--ink)]", children: [
        e.length,
        " 项"
      ] })
    ] }),
    /* @__PURE__ */ W("div", { className: "mt-3 space-y-2.5", children: e.length ? e.map((r) => /* @__PURE__ */ ie("div", { className: "rounded-[6px] border border-black/10 bg-[#fffef8] p-3", children: [
      /* @__PURE__ */ W("p", { className: "text-sm font-black text-[var(--teal)]", children: r.phrase }),
      /* @__PURE__ */ W("p", { className: "mt-1 text-sm leading-6 text-[var(--ink-2)]", children: r.example }),
      r.useCase && /* @__PURE__ */ W("p", { className: "mt-1 text-xs font-bold leading-5 text-[var(--ink-3)]", children: r.useCase })
    ] }, r.phrase)) : /* @__PURE__ */ W("p", { className: "rounded-[6px] bg-[var(--bg)] p-4 text-sm font-bold leading-7 text-[var(--ink-3)]", children: "暂未生成语料。" }) })
  ] });
}
function Nu({ items: e, savedTraining: r, onSave: t }) {
  return /* @__PURE__ */ ie("div", { className: "border border-black/10 bg-white p-5 shadow-[var(--shadow-sm)] md:p-6", children: [
    /* @__PURE__ */ W(yt, { icon: pr, eyebrow: "Action Plan", title: "提分指南" }),
    /* @__PURE__ */ W("ul", { className: "mt-4 grid gap-3 md:grid-cols-2", children: e.map((o) => {
      const c = r.some((l) => l.title === o.title), a = o.detail && o.detail !== o.title;
      return /* @__PURE__ */ ie("li", { className: "rounded-[6px] border border-black/10 bg-[#fffef8] p-4", children: [
        /* @__PURE__ */ ie("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ W("span", { className: "rounded-full bg-white px-3 py-1 text-xs font-black text-[var(--teal)] ring-1 ring-black/10", children: ru[o.priority] || o.priority }),
          /* @__PURE__ */ ie("button", { type: "button", onClick: () => t(o), disabled: c, className: "inline-flex min-h-8 shrink-0 items-center gap-2 rounded-[6px] border border-[var(--teal)]/35 bg-white px-3 text-xs font-black text-[var(--teal)] transition hover:bg-[var(--teal-soft)] disabled:opacity-55", children: [
            /* @__PURE__ */ W(ii, { size: 13 }),
            c ? "已保存" : "保存"
          ] })
        ] }),
        /* @__PURE__ */ W("p", { className: "mt-3 text-sm font-black leading-6 text-[var(--ink)]", children: o.title }),
        a ? /* @__PURE__ */ W("p", { className: "mt-1 text-sm leading-6 text-[var(--ink-2)]", children: o.detail }) : null
      ] }, `${o.priority}-${o.title}`);
    }) })
  ] });
}
function Mr({ icon: e, label: r, value: t }) {
  return /* @__PURE__ */ ie("div", { className: "rounded-[6px] bg-[var(--bg)] p-3", children: [
    /* @__PURE__ */ W(e, { size: 18, className: "text-[var(--teal)]" }),
    /* @__PURE__ */ W("p", { className: "mt-2 text-xs font-black text-[var(--ink-3)]", children: r }),
    /* @__PURE__ */ W("p", { className: "mt-1 text-sm font-black leading-6 text-[var(--ink)]", children: t })
  ] });
}
function Cu({ label: e, band: r }) {
  return /* @__PURE__ */ ie("div", { children: [
    /* @__PURE__ */ ie("div", { className: "flex items-center justify-between gap-2 text-xs font-black", children: [
      /* @__PURE__ */ W("span", { children: e }),
      /* @__PURE__ */ W("span", { children: r })
    ] }),
    /* @__PURE__ */ W("div", { className: "mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--bg)]", children: /* @__PURE__ */ W("div", { className: "h-full rounded-full bg-[var(--teal)]", style: { width: `${Math.min(100, Number(r) * 10)}%` } }) })
  ] });
}
function Ur({ label: e, value: r }) {
  return /* @__PURE__ */ ie("div", { className: "rounded-[6px] bg-[var(--bg)] px-2 py-2 text-[var(--ink)] ring-1 ring-black/5", children: [
    /* @__PURE__ */ W("p", { className: "text-lg font-black", children: r }),
    /* @__PURE__ */ W("p", { className: "text-[10px] font-black uppercase tracking-normal text-[var(--ink-3)]", children: e })
  ] });
}
function or({ label: e, value: r }) {
  return /* @__PURE__ */ ie("span", { className: "rounded-[6px] bg-[var(--bg)] px-3 py-1.5 text-center text-xs font-black text-[var(--ink-2)] ring-1 ring-black/10", children: [
    r,
    " ",
    e
  ] });
}
export {
  sh as WritingReviewSection
};
