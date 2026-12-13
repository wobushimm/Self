import { __writingJsx as J, __writingReact as Q, __novAuth as Y } from "/assets/copy-nov05-v1/index-nov03-1bd91ba5fa48.js";
const { jsx: e, jsxs: t, Fragment: ee } = J, { useState: y, useEffect: T, useRef: U, useMemo: te, forwardRef: V, createElement: S } = Q;
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ae = (l) => l.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), D = (...l) => l.filter((s, r, n) => !!s && s.trim() !== "" && n.indexOf(s) === r).join(" ").trim();
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var se = {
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
const le = V(
  ({
    color: l = "currentColor",
    size: s = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: n,
    className: c = "",
    children: o,
    iconNode: i,
    ...d
  }, u) => S(
    "svg",
    {
      ref: u,
      ...se,
      width: s,
      height: s,
      stroke: l,
      strokeWidth: n ? Number(r) * 24 / Number(s) : r,
      className: D("lucide", c),
      ...d
    },
    [
      ...i.map(([g, h]) => S(g, h)),
      ...Array.isArray(o) ? o : [o]
    ]
  )
);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b = (l, s) => {
  const r = V(
    ({ className: n, ...c }, o) => S(le, {
      ref: o,
      iconNode: s,
      className: D(`lucide-${ae(l)}`, n),
      ...c
    })
  );
  return r.displayName = `${l}`, r;
};
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ie = b("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j = b("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const re = b("BadgeCheck", [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w = b("BookOpen", [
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
const ne = b("Bot", [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ce = b("BriefcaseBusiness", [
  ["path", { d: "M12 12h.01", key: "1mp3jc" }],
  ["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2", key: "1ksdt3" }],
  ["path", { d: "M22 13a18.15 18.15 0 0 1-20 0", key: "12hx5q" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oe = b("Calendar", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const de = b("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O = b("CircleX", [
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
const he = b("ClipboardCheck", [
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
const ue = b("ClipboardList", [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pe = b("Gem", [
  ["path", { d: "M6 3h12l4 6-10 13L2 9Z", key: "1pcd5k" }],
  ["path", { d: "M11 3 8 9l4 13 4-13-3-6", key: "1fcu3u" }],
  ["path", { d: "M2 9h20", key: "16fsjt" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K = b("Gift", [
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
const be = b("GraduationCap", [
  [
    "path",
    {
      d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
      key: "j76jl0"
    }
  ],
  ["path", { d: "M22 10v6", key: "1lu8f3" }],
  ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L = b("Headphones", [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ge = b("LogIn", [
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }],
  ["polyline", { points: "10 17 15 12 10 7", key: "1ail0h" }],
  ["line", { x1: "15", x2: "3", y1: "12", y2: "12", key: "v6grx8" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const me = b("LogOut", [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xe = b("MapPin", [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C = b("MessageCircle", [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fe = b("NotebookPen", [
  ["path", { d: "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4", key: "re6nr2" }],
  ["path", { d: "M2 6h4", key: "aawbzj" }],
  ["path", { d: "M2 10h4", key: "l0bgd4" }],
  ["path", { d: "M2 14h4", key: "1gsvsf" }],
  ["path", { d: "M2 18h4", key: "1bu2t1" }],
  [
    "path",
    {
      d: "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
      key: "pqwjuv"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ye = b("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z = b("Sparkles", [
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
const ke = b("Star", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A = b("Target", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $ = b("Trophy", [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ve = b("UserPlus", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z = b("UsersRound", [
  ["path", { d: "M18 21a8 8 0 0 0-16 0", key: "3ypg7q" }],
  ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
  ["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3", key: "10s06x" }]
]);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const we = b("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), v = [
  { name: "体验包", credits: 40, price: "19.90", note: "先体验，再找到练习节奏" },
  { name: "进阶包", credits: 120, price: "49.90", note: "持续练习，逐步打磨表达" },
  { name: "冲刺包", credits: 280, price: "99.90", note: "集中备考，留足练习空间" }
];
function Ne({ onClose: l }) {
  const [s, r] = y(null), n = U(null);
  return T(() => {
    var d;
    const c = document.activeElement, o = document.body.style.overflow;
    document.body.style.overflow = "hidden", (d = n.current) == null || d.focus();
    const i = (u) => {
      if (u.key === "Escape" && l(), u.key === "Tab") {
        const g = Array.from(document.querySelectorAll("[data-credit-dialog] button, [data-credit-dialog] a")), h = g[0], m = g[g.length - 1];
        u.shiftKey && document.activeElement === h && (u.preventDefault(), m == null || m.focus()), !u.shiftKey && document.activeElement === m && (u.preventDefault(), h == null || h.focus());
      }
    };
    return document.addEventListener("keydown", i), () => {
      document.body.style.overflow = o, document.removeEventListener("keydown", i), c == null || c.focus();
    };
  }, [l]), /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm", onClick: l, children: /* @__PURE__ */ t("section", { "data-credit-dialog": !0, role: "dialog", "aria-modal": "true", "aria-labelledby": "credit-packs-title", onClick: (c) => c.stopPropagation(), className: "relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#fffdf6] p-6 shadow-2xl sm:p-9", children: [
    /* @__PURE__ */ e("button", { ref: n, type: "button", onClick: l, "aria-label": "关闭积分礼包", className: "absolute right-5 top-5 rounded-full bg-white p-2 text-slate-500 ring-1 ring-black/10 hover:bg-yellow-100", children: /* @__PURE__ */ e(we, { size: 21 }) }),
    /* @__PURE__ */ t("div", { className: "inline-flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-1.5 text-xs font-black text-yellow-800", children: [
      /* @__PURE__ */ e(K, { size: 15 }),
      "为下一次进步，准备一点积分"
    ] }),
    /* @__PURE__ */ e("h2", { id: "credit-packs-title", className: "mt-4 text-3xl font-black text-slate-900", children: s === null ? "选一份适合你的积分礼包" : "添加 Iris，购买积分礼包" }),
    /* @__PURE__ */ e("p", { className: "mt-3 text-sm leading-6 text-slate-500", children: "小作文 Task 1 每次 3 积分 · 大作文 Task 2 每次 5 积分" }),
    s === null ? /* @__PURE__ */ t(ee, { children: [
      /* @__PURE__ */ e("div", { className: "mt-7 grid gap-4 md:grid-cols-3", children: v.map((c, o) => /* @__PURE__ */ t("div", { className: `relative flex flex-col rounded-2xl border p-5 ${o === 1 ? "border-teal-600 bg-teal-700 text-white shadow-lg" : "border-slate-200 bg-white text-slate-900"}`, children: [
        o === 1 && /* @__PURE__ */ e("span", { className: "absolute right-4 top-4 rounded-full bg-yellow-300 px-2 py-1 text-xs font-black text-slate-900", children: "推荐选择" }),
        /* @__PURE__ */ e("p", { className: "text-base font-black", children: c.name }),
        /* @__PURE__ */ t("p", { className: "mt-5 flex items-baseline gap-1", children: [
          /* @__PURE__ */ e("span", { className: "text-4xl font-black", children: c.credits }),
          /* @__PURE__ */ e("span", { className: "text-sm", children: "积分" })
        ] }),
        /* @__PURE__ */ e("p", { className: `mt-3 text-xs leading-5 ${o === 1 ? "text-teal-100" : "text-slate-500"}`, children: c.note }),
        /* @__PURE__ */ t("p", { className: "mb-5 mt-6 text-3xl font-black", children: [
          /* @__PURE__ */ e("span", { className: "mr-1 text-lg", children: "¥" }),
          c.price
        ] }),
        /* @__PURE__ */ t("button", { type: "button", onClick: () => r(o), className: `mt-auto flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-black ${o === 1 ? "bg-yellow-300 text-slate-900 hover:bg-yellow-200" : "bg-slate-900 text-white hover:bg-slate-700"}`, children: [
          "购买",
          c.name,
          /* @__PURE__ */ e(j, { size: 16 })
        ] })
      ] }, c.name)) }),
      /* @__PURE__ */ t("p", { className: "mt-6 flex items-center justify-center gap-2 text-sm text-slate-500", children: [
        /* @__PURE__ */ e(C, { size: 16 }),
        "通过客服 Iris 微信购买，确认付款后人工充值"
      ] })
    ] }) : /* @__PURE__ */ t("div", { className: "mt-7 grid gap-6 md:grid-cols-2", children: [
      /* @__PURE__ */ t("div", { className: "rounded-2xl bg-white p-6 ring-1 ring-black/5", children: [
        /* @__PURE__ */ e("p", { className: "text-sm font-bold text-slate-500", children: "已选礼包" }),
        /* @__PURE__ */ t("p", { className: "mt-3 text-xl font-black text-slate-900", children: [
          v[s].name,
          " · ",
          v[s].credits,
          " 积分"
        ] }),
        /* @__PURE__ */ t("p", { className: "mt-4 text-4xl font-black text-teal-700", children: [
          "¥",
          v[s].price
        ] }),
        /* @__PURE__ */ t("ol", { className: "mt-7 space-y-4 text-sm leading-6 text-slate-600", children: [
          /* @__PURE__ */ e("li", { children: "1. 扫码添加客服 Iris 的微信" }),
          /* @__PURE__ */ e("li", { children: "2. 发送礼包名称及你的网站注册账号，向 Iris 确认支付方式并付款" }),
          /* @__PURE__ */ e("li", { children: "3. Iris 确认后人工充值，返回网站刷新积分余额" })
        ] }),
        /* @__PURE__ */ t("button", { type: "button", onClick: () => r(null), className: "mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-700", children: [
          /* @__PURE__ */ e(ie, { size: 16 }),
          "重新选择礼包"
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "rounded-2xl border border-teal-100 bg-teal-50 p-5 text-center", children: [
        /* @__PURE__ */ e("p", { className: "font-black text-teal-800", children: "客服 Iris · 微信购买" }),
        /* @__PURE__ */ e("img", { src: "/iris-support-qr.png", alt: "添加客服 Iris 的微信二维码", className: "mx-auto mt-4 w-56 max-w-full rounded-xl bg-white p-2" }),
        /* @__PURE__ */ e("p", { className: "mt-4 text-sm font-bold text-teal-800", children: "这是客服微信名片，请添加好友后付款" }),
        /* @__PURE__ */ t("p", { className: "mt-2 text-xs leading-5 text-slate-500", children: [
          "发送「",
          v[s].name,
          " ",
          v[s].credits,
          " 积分」给 Iris"
        ] })
      ] })
    ] })
  ] }) });
}
const je = "edutoro-writing-auth-token", Ce = [
  { id: "writing", label: "作文批改" },
  { id: "speaking", label: "口语练习" },
  { id: "recalls", label: "考点回忆" },
  { id: "coaching", label: "课程辅导" },
  { id: "cases", label: "学员案例" }
], Te = {
  tagline: `作文智能批改+口语题库练习，让备考更有方向。
考点回忆+全套雅思资料，让报考更省心。
1V1课程 + 多对一督学，名师全程陪你备考雅思。`
}, Me = "/edutoro-logo-yasi.png", q = [{ id: "hero", label: "首页" }, ...Ce], Pe = "https://ccn5g6lra74x.feishu.cn/wiki/PLZtwP8LMitTqFkHUwicXqaEnxe?from=from_copylink";
function Ie({ activePage: l, onNavigate: s, onContact: r }) {
  const [n, c] = y(!1), o = (d) => s(d), i = (d) => window.open(d, "_blank", "noopener,noreferrer");
  return /* @__PURE__ */ t("header", { className: "nav", children: [
    /* @__PURE__ */ t("div", { className: "hero-shell mx-auto grid min-h-[72px] grid-cols-[auto_1fr] items-center gap-x-4 px-0 md:min-h-[82px] lg:grid-cols-[auto_1fr_auto] lg:gap-x-6", children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: () => o("hero"), className: "flex items-center", children: /* @__PURE__ */ e("img", { src: Me, alt: "Edutoro 雅思", className: "h-11 w-auto object-contain md:h-14" }) }),
      /* @__PURE__ */ e("nav", { className: "hidden flex-nowrap items-center justify-center gap-1 lg:flex", "aria-label": "主导航", children: q.map((d) => {
        const u = l === d.id;
        return /* @__PURE__ */ e("button", { type: "button", onClick: () => o(d.id), className: "whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-extrabold transition xl:px-4 xl:text-[15px]", style: { color: u ? "var(--ink)" : "var(--ink-2)", background: u ? "#fff" : "transparent", boxShadow: u ? "inset 0 0 0 1px rgba(23,23,23,0.1)" : void 0 }, children: d.label }, d.id);
      }) }),
      /* @__PURE__ */ t("div", { className: "col-span-2 flex flex-wrap items-center justify-end gap-2 pb-2 lg:col-span-1 lg:flex-nowrap lg:pb-0", children: [
        /* @__PURE__ */ t("button", { type: "button", onClick: () => c(!0), className: "inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[8px] bg-[var(--teal)] px-3.5 text-[13px] font-black text-white shadow-sm transition hover:opacity-90", children: [
          /* @__PURE__ */ e(K, { size: 17 }),
          "积分礼包"
        ] }),
        /* @__PURE__ */ e(Se, { onOpenWriting: () => o("writing") }),
        /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2 lg:flex-nowrap", children: [
          /* @__PURE__ */ e(_, { icon: w, label: "操作手册", tone: "blue", onClick: () => i(Pe) }),
          /* @__PURE__ */ e(_, { icon: C, label: "联系客服", onClick: r })
        ] })
      ] }),
      /* @__PURE__ */ e("nav", { className: "col-span-2 grid grid-cols-3 border-t border-black/5 pb-2 pt-1 lg:hidden", "aria-label": "主导航", children: q.map((d) => {
        const u = l === d.id;
        return /* @__PURE__ */ e("button", { type: "button", onClick: () => o(d.id), className: "min-w-0 rounded-[6px] px-1 py-2 text-xs font-extrabold transition sm:text-sm", style: { color: u ? "var(--ink)" : "var(--ink-2)", background: u ? "#fff" : "transparent", boxShadow: u ? "inset 0 0 0 1px rgba(23,23,23,0.1)" : void 0 }, children: d.label }, d.id);
      }) })
    ] }),
    n && /* @__PURE__ */ e(Ne, { onClose: () => c(!1) })
  ] });
}
function _({ icon: l, label: s, onClick: r, tone: n = "default", wide: c = !1 }) {
  return /* @__PURE__ */ t("button", { type: "button", onClick: r, className: `inline-flex h-10 shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-[8px] border border-black/10 bg-white px-3.5 text-[13px] font-black shadow-sm transition hover:border-black/20 hover:bg-[var(--bg)] ${c ? "w-full" : ""} ${n === "blue" ? "text-[var(--blue)]" : "text-[var(--ink-3)]"}`, children: [
    /* @__PURE__ */ e(l, { size: 17, className: n === "blue" ? "text-[#d69b00]" : void 0 }),
    s
  ] });
}
function Se({ onOpenWriting: l }) {
  const { currentUser: s, logout: r, openAuth: n, setCurrentUser: c } = Y(), [o, i] = y(!1), d = U(null);
  return T(() => {
    if (!o) return;
    const u = (h) => {
      var m;
      (m = d.current) != null && m.contains(h.target) || i(!1);
    }, g = (h) => {
      h.key === "Escape" && i(!1);
    };
    return window.addEventListener("mousedown", u), window.addEventListener("keydown", g), () => {
      window.removeEventListener("mousedown", u), window.removeEventListener("keydown", g);
    };
  }, [o]), s ? /* @__PURE__ */ t("div", { ref: d, className: "relative", children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => {
          i((g) => !g);
          const u = window.localStorage.getItem(je);
          u && fetch("/api/auth/session", { headers: { Authorization: `Bearer ${u}` } }).then((g) => g.ok ? g.json() : null).then((g) => {
            g != null && g.user && c(g.user);
          }).catch(() => {
          });
        },
        className: "flex h-10 items-center gap-2 rounded-[8px] bg-white px-3.5 text-[13px] font-black text-[var(--ink-2)] ring-1 ring-black/10 transition hover:bg-[var(--bg)] hover:ring-black/20",
        "aria-expanded": o,
        "aria-haspopup": "menu",
        children: [
          /* @__PURE__ */ e(pe, { size: 17, className: "text-[var(--teal)]" }),
          /* @__PURE__ */ t("span", { children: [
            s.writingCredits,
            " 积分剩余"
          ] }),
          /* @__PURE__ */ e(ye, { size: 15, className: "text-[var(--ink-3)]" })
        ]
      }
    ),
    o ? /* @__PURE__ */ t("div", { className: "absolute right-0 top-[calc(100%+8px)] z-50 w-[220px] rounded-[10px] bg-white p-3 shadow-[var(--shadow)] ring-1 ring-black/10", role: "menu", children: [
      /* @__PURE__ */ e("p", { className: "truncate text-sm font-black text-[var(--ink)]", children: s.displayName }),
      /* @__PURE__ */ e("p", { className: "mt-0.5 truncate text-xs font-bold text-[var(--ink-3)]", children: s.email }),
      /* @__PURE__ */ t("p", { className: "mt-3 rounded-[8px] bg-[var(--yellow-soft)] px-3 py-2 text-xs font-black text-[var(--ink)]", children: [
        "剩余 ",
        s.writingCredits,
        " 积分（可用于作文批改）"
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => {
            i(!1), l();
          },
          className: "mt-2 w-full rounded-[8px] px-3 py-2 text-left text-sm font-bold text-[var(--ink-2)] hover:bg-[var(--bg)]",
          children: "去作文批改"
        }
      ),
      /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          onClick: () => {
            i(!1), r();
          },
          className: "mt-1 inline-flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-left text-sm font-bold text-[var(--ink-2)] hover:bg-[var(--bg)]",
          children: [
            /* @__PURE__ */ e(me, { size: 15 }),
            "退出登录"
          ]
        }
      )
    ] }) : null
  ] }) : /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      onClick: () => n("login", "navbar"),
      className: "inline-flex h-10 shrink-0 whitespace-nowrap items-center gap-2 rounded-[8px] bg-white px-3.5 text-[13px] font-black text-[var(--ink-2)] ring-1 ring-black/10 transition hover:bg-[var(--bg)] hover:ring-black/20",
      children: [
        /* @__PURE__ */ e(ge, { size: 15, className: "shrink-0" }),
        "登录 / 注册"
      ]
    }
  );
}
const N = [
  {
    id: "writing",
    page: "writing",
    title: "AI 作文批改广告图",
    cta: "查看写作批改",
    image: "/hero-ads/writing.png"
  },
  {
    id: "speaking",
    page: "speaking",
    title: "口语题库广告图",
    cta: "进入口语练习",
    image: "/hero-ads/speaking.png"
  },
  {
    id: "supervision",
    page: "supervision",
    title: "督学服务广告图",
    cta: "查看督学方案",
    image: "/hero-ads/supervision.png"
  }
];
function Be({ onNavigate: l, onResource: s, onCommunity: r }) {
  const [n, c] = y(0), [o, i] = y(!1), d = N[n % N.length], u = () => {
    c((h) => (h + 1) % N.length);
  };
  T(() => {
    if (o || N.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const h = window.setTimeout(u, 5e3);
    return () => window.clearTimeout(h);
  }, [n, o]);
  const g = (h) => l(h.page);
  return /* @__PURE__ */ e("section", { id: "hero", className: "hero", children: /* @__PURE__ */ t("div", { className: "shell hero-shell grid items-center gap-12 py-12 md:py-16 lg:min-h-[calc(100svh-82px)] lg:grid-cols-[0.74fr_1.26fr] lg:items-start lg:gap-10 lg:py-10 xl:grid-cols-[0.72fr_1.28fr] xl:gap-12 xl:py-12", children: [
    /* @__PURE__ */ t("div", { className: "fade-up lg:pl-6 xl:pl-10", children: [
      /* @__PURE__ */ t("span", { className: "tag-yellow", children: [
        /* @__PURE__ */ e(z, { size: 15, style: { color: "var(--yellow-2)" } }),
        "2026 雅思提分服务已更新"
      ] }),
      /* @__PURE__ */ t("h1", { className: "mt-8 max-w-3xl text-[2.15rem] font-black leading-[1.14] text-[var(--ink)] sm:text-[2.4rem] lg:text-[2.15rem] xl:text-[2.45rem]", children: [
        "雅思学习，",
        /* @__PURE__ */ e("br", {}),
        /* @__PURE__ */ e("span", { className: "lg:whitespace-nowrap", children: "从找到适合自己的方法开始。" })
      ] }),
      /* @__PURE__ */ e("p", { className: "mt-7 max-w-2xl whitespace-pre-line text-[17px] font-bold leading-[1.9] text-[var(--ink-2)] md:text-[18px]", children: Te.tagline }),
      /* @__PURE__ */ t("div", { className: "mt-9 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ t("button", { type: "button", onClick: () => l("teachers"), className: "btn btn-yellow", children: [
          /* @__PURE__ */ e(Z, { size: 18 }),
          "先看老师 ",
          /* @__PURE__ */ e(j, { size: 16 })
        ] }),
        /* @__PURE__ */ t("button", { type: "button", onClick: () => l("supervision"), className: "btn btn-dark", children: [
          /* @__PURE__ */ e(he, { size: 18 }),
          "了解督学"
        ] }),
        /* @__PURE__ */ t("button", { type: "button", onClick: () => l("writing"), className: "btn btn-outline", children: [
          /* @__PURE__ */ e(ne, { size: 18 }),
          "AI 批改作文"
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "mt-7 grid gap-3", "aria-label": "备考资料与学习社群", children: [
        /* @__PURE__ */ t("button", { type: "button", onClick: s, className: "group flex w-full items-center gap-4 rounded-xl border-2 border-[var(--teal)] bg-white px-5 py-4 text-left shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--teal)]", children: [
          /* @__PURE__ */ e("span", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--teal)] text-white", children: /* @__PURE__ */ e(w, { size: 25 }) }),
          /* @__PURE__ */ t("span", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ e("span", { className: "block text-lg font-black leading-7 text-[var(--ink)]", children: "领取雅思全套资料" }),
            /* @__PURE__ */ e("span", { className: "mt-1 block text-sm font-bold text-[var(--teal)]", children: "2000+ 份备考资料 · 点击领取" })
          ] }),
          /* @__PURE__ */ e(j, { size: 22, className: "shrink-0 text-[var(--teal)] transition group-hover:translate-x-1" })
        ] }),
        /* @__PURE__ */ t("button", { type: "button", onClick: r, className: "group flex w-full items-center gap-4 rounded-xl border-2 border-[var(--charcoal)] bg-[var(--charcoal)] px-5 py-4 text-left text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--charcoal)]", children: [
          /* @__PURE__ */ e("span", { className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--yellow)] text-[var(--ink)]", children: /* @__PURE__ */ e(ve, { size: 25 }) }),
          /* @__PURE__ */ t("span", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ e("span", { className: "block text-lg font-black leading-7", children: "加入雅思学习交流社群" }),
            /* @__PURE__ */ e("span", { className: "mt-1 block text-sm font-bold text-white/75", children: "和备考同学一起交流 · 点击加入" })
          ] }),
          /* @__PURE__ */ e(j, { size: 22, className: "shrink-0 text-[var(--yellow)] transition group-hover:translate-x-1" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "hero-card-stage fade-up relative", style: { animationDelay: "0.1s" }, children: /* @__PURE__ */ e(
      "article",
      {
        className: "hero-teacher-card group relative cursor-pointer overflow-hidden rounded-[8px] bg-[#fffbed] text-[var(--ink)] ring-1 ring-black/10",
        "aria-live": "polite",
        role: "link",
        tabIndex: 0,
        "aria-label": `进入${d.cta}`,
        onClick: () => g(d),
        onKeyDown: (h) => {
          (h.key === "Enter" || h.key === " ") && (h.preventDefault(), g(d));
        },
        onMouseEnter: () => i(!0),
        onMouseLeave: () => i(!1),
        onFocusCapture: () => i(!0),
        onBlurCapture: (h) => {
          h.currentTarget.contains(h.relatedTarget) || i(!1);
        },
        children: /* @__PURE__ */ t("div", { className: "relative aspect-[4/3] overflow-hidden bg-[#fffbed]", children: [
          /* @__PURE__ */ e(
            "img",
            {
              src: d.image,
              alt: d.title,
              className: "h-full w-full object-cover",
              draggable: !1
            }
          ), d.id === "writing" && e("div",{style:{position:"absolute",display:"flex",alignItems:"center",borderRadius:"4px",background:"#edf9f3",fontWeight:700,color:"#0c8e77",left:"40%",top:"87.8%",width:"33%",height:"6%",paddingLeft:"1%",fontSize:"clamp(5px, .65vw, 11px)"},children:"✓ 批改完成，报告已生成，可下载 Word"}),
          /* @__PURE__ */ e(
            "div",
            {
              className: "absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-white px-3 py-2 shadow-[0_8px_20px_rgba(23,23,23,0.12)]",
              onClick: (h) => h.stopPropagation(),
              onKeyDown: (h) => h.stopPropagation(),
              children: N.map((h, m) => /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => c(m),
                  className: `h-2.5 rounded-full transition-all ${m === n ? "w-6 bg-[var(--charcoal)]" : "w-2.5 bg-black/20 hover:bg-black/40"}`,
                  "aria-label": `切换到${h.cta}`
                },
                h.id
              ))
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: (h) => {
                h.stopPropagation(), u();
              },
              className: "absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--yellow)] text-[var(--ink)] shadow-[0_10px_24px_rgba(23,23,23,0.16)] transition hover:scale-105 hover:bg-[var(--yellow-2)]",
              "aria-label": "下一张广告",
              children: /* @__PURE__ */ e(de, { size: 24 })
            }
          )
        ] })
      },
      d.id
    ) })
  ] }) });
}
function Le({
  eyebrow: l,
  title: s,
  description: r,
  align: n = "left",
  light: c = !1
}) {
  const o = n === "center";
  return /* @__PURE__ */ t("div", { className: o ? "mx-auto max-w-2xl text-center" : "max-w-2xl", children: [
    /* @__PURE__ */ e("p", { className: "eyebrow", style: c ? { color: "var(--yellow)" } : void 0, children: l }),
    /* @__PURE__ */ e("h2", { className: "heading whitespace-pre-line", style: c ? { color: "#fff" } : void 0, children: s }),
    r && /* @__PURE__ */ e(
      "p",
      {
        className: "lede whitespace-pre-line",
        style: {
          color: c ? "rgba(255,255,255,0.7)" : void 0,
          marginInline: o ? "auto" : void 0
        },
        children: r
      }
    )
  ] });
}
const ze = /* @__PURE__ */ JSON.parse('[{"id":"tony","name":"Tony","title":"雅思口语 / 写作高分突破导师","image":"/teachers/tony.jpg","subjects":["writing","speaking"],"subjectProfiles":[{"subject":"speaking","title":"雅思高分突破导师","focus":"口语 / 写作","price":"试听 59.9 元 / 30 分钟","sortOrder":1,"stats":["8 年教学经验","模考学生 2W+","深度教学 3000+","前上市 Top 机构教师培训师"],"aboutTeacher":"Tony 老师专攻雅思口语、写作全段课程，以及全科规划方法课。8 年一线教学经验，累计模考学生超过 2 万人，深度教学 3000+。他熟悉 3.0-9.0 全分段学生的常见卡点：无论是长期停在 5/5.5-6/6.5，还是冲刺 7/7.5 高分，都能先把问题定位清楚，再把训练拆成可执行的步骤。","aboutLesson":"课程会先通过真实题目和简要诊断判断当前问题，再围绕 Part 1 高频回应、Part 2 题型逻辑拆解与高分回答框架、Part 3 观点展开和深度回答做训练。Tony 老师的课不只讲技巧，也会帮学生建立可复用的备考路径。","teachingFeatures":["精准定位，一针见血","持续干货输出，直指提分","口语写作双突破，兼顾全科规划","覆盖 3.0-9.0 全分段学生"],"trainingFocus":[{"label":"口语","body":"P1-P3 系统技巧、题型逻辑拆解、高分回答框架"},{"label":"写作","body":"审题立意、结构搭建、论证展开、句式升级"}],"suitableStudents":["口语/写作长期卡在 5-5.5 分","希望突破至 6-6.5 分","目标冲刺 7-7.5 高分","想建立系统备考方法"],"trialNote":"支持试听。通过真实题目和简要诊断，快速定位当前问题，并给出后续学习建议。","courseNote":"如对课程匹配度不满意，可先沟通调整；如有特殊情况，也可协商处理。","caseHighlight":"Tony 老师覆盖从基础段到高分段的长期训练，擅长把学生模糊的“不会说、不会展开”拆成具体可练的动作。"},{"subject":"writing","title":"雅思写作高分突破导师","focus":"写作","price":"试听 59.9 元 / 30 分钟","sortOrder":2,"stats":["8 年教学经验","模考学生 2W+","深度教学 3000+","高分写作突破方法"],"aboutTeacher":"Tony 老师专攻雅思写作全段课程与高分突破方法。8 年教学经验，模考学生超过 2 万人，深度教学 3000+。他深度研究雅思官方评分标准与大作文出题逻辑，擅长帮助学生打通写作核心论点、结构搭建与语言表达，解决长期卡在 5.5/6 分、背了模板却不会用、写了很多却不知道问题在哪的典型瓶颈。","aboutLesson":"写作课会围绕“审题-立意-结构-表达”建立清晰路径：先定位中心论点是否成立，再判断段落结构和论证是否支撑观点，最后处理句式、连接和评分标准中的语言要求。","teachingFeatures":["直击写作失分核心，拒绝模板化教学","聚焦大作文核心点、难点与争议点","建立清晰审题-立意-结构-表达路径","帮助学生快速突破 5.5/6 至 6.5/7"],"trainingFocus":[{"label":"观点选择","body":"写作 3 大“中心论点”技巧，避免观点空泛或跑题"},{"label":"结构搭建","body":"四段/五段结构与段落功能分配，让文章更稳"},{"label":"论证展开","body":"六大题型文章思路、高分开头结尾和主体段逻辑"},{"label":"语言升级","body":"句间多元连接、高阶语法与评分标准技巧"}],"suitableStudents":["写作长期卡在 5.5-6 分","想突破 6.5/7 分","背了很多模板但不会灵活运用","想一次性建立清晰思路、少走弯路"],"trialNote":"支持试听。通过真实题目与简要诊断，快速定位当前写作问题，并给出后续学习建议。","courseNote":"如对课程匹配度不满意，可先沟通调整；如有特殊情况，也可协商处理。","extraGift":["雅思写作核心语料库一份","雅思写作经典“母题库”一份","学员真实 6.5-7.5 范文案例参考"],"caseHighlight":"Tony 老师擅长把“有观点但写不出来”的学生带进稳定写作流程，从审题、结构到语言逐步补齐。"}],"focus":"口语 / 写作","price":"试听 59.9 元 / 30 分钟","avatarTone":"blue","strongestFeature":"从口语表达到写作结构，帮学生精准定位问题、持续输出训练动作，覆盖 3.0-9.0 全分段备考需求。","experience":"8 年教学经验｜模考学生 2W+｜深度教学 3000+","style":["精准定位","高分回答框架","写作结构搭建"],"bio":"专攻雅思口语、写作全段课程与全科规划方法课，擅长把模糊卡点拆成清晰训练路径。","highlights":["前上市 Top 机构培训师","模考学生 2W+","深度教学 3000+"],"serviceTags":["口语专项","写作专项","全科规划"],"detailCards":[{"title":"课程体系","body":"口语覆盖 P1-P3；写作覆盖审题、结构、论证与句式升级。"},{"title":"适合学生","body":"长期卡在 5-6.5 分，或想冲刺 7 分以上的学生。"},{"title":"试听说明","body":"用真实题目定位问题，再给出后续学习建议。"}],"caseStudy":{"student":"长期卡分学生","result":"从卡点诊断到 6.5/7 分突破","detail":"重点处理回答逻辑、写作结构和语言表达，让每一步训练都有明确目的。","quote":"终于知道自己到底该练什么。"},"feedbacks":[{"student":"L 同学","tag":"写作 5.5 → 6.5","text":"批改不只标错，还会告诉我怎么重新组织一段。"},{"student":"S 同学","tag":"口语框架","text":"回答不再散，能按题目逻辑展开了。"}]},{"id":"ciara","name":"Ciara","title":"雅思口语 / 写作高分精修导师","image":"/teachers/ciara.png","subjects":["writing","speaking"],"subjectProfiles":[{"subject":"writing","title":"雅思写作高分精修导师","focus":"写作","price":"试听 80 元 / 30 分钟","sortOrder":1,"stats":["10 年教学经验","英国留学和工作经历","雅思总分 8 分","写作 8.0"],"aboutTeacher":"Ciara 老师是 10 年雅思一线授课教师，自身雅思总分 8 分、写作 8.0。她拥有多年英国本土留学与职场工作经历，熟悉英式地道表达习惯，也深度理解雅思写作官方出题逻辑与四大评分标准。她尤其擅长精准定位学生在逻辑架构、语法错误和用词短板上的核心问题，并提供定制化优化方案。","aboutLesson":"Ciara 的写作课会从审题立意开始，逐步检查段落布局、论证展开、衔接与语言质量。课堂重点不是套模板，而是让学生理解题目逻辑和评分要求，把每一段写得有任务、有支撑、有表达层次。","teachingFeatures":["直击写作失分核心，拒绝模板化教学","深度吃透官方出题逻辑与四大评分标准","精准定位逻辑架构、语法错误与用词短板","大量学员完成单项 1 分以上提分"],"trainingFocus":[{"label":"审题立意","body":"吃透题型逻辑与观点选择，先把方向写准"},{"label":"结构搭建","body":"段落布局、论证展开与衔接训练"},{"label":"语言升级","body":"语法准确、用词优化与句式提升"}],"suitableStudents":["写作长期卡在 5.5-6 分无法突破","总分差单项小分达标，需要写作单科拔高","首考零基础，需要整体备考规划","想兼顾应试提分与实用英文写作能力"],"trialNote":"支持 30 分钟专项诊断试听。课前沟通薄弱板块，定制试听内容，快速明确问题与提分方向。","courseNote":"正课未上课时可全额退款；已上课时按单课时原价扣除结算，无隐形扣费。","caseHighlight":"Ciara 老师擅长帮助学生把“写作不知道怎么扣分”变成可追踪的修改清单，尤其适合需要精修和单项提分的学生。"},{"subject":"speaking","title":"雅思口语高分精修导师","focus":"口语","price":"试听 80 元 / 30 分钟","sortOrder":2,"stats":["10 年教学经验","英国留学和工作经历","雅思总分 8 分","口语 7.5"],"aboutTeacher":"Ciara 老师是 10 年雅思一线授课教师，自身雅思总分 8 分、口语 7.5。她拥有多年英国本土留学与工作经历，熟悉英式地道表达习惯，擅长精准定位学生在逻辑、发音、用词和表达自然度上的问题，帮助学员兼顾应试提分与真实表达能力提升。","aboutLesson":"Ciara 的口语课会围绕官方评分标准和真实题目做训练：先找到失分核心，再把表达逻辑、发音细节和自然回应拆开练。课堂节奏清晰，也会用趣味课堂教学帮助学生更快实现单科 1 分以上提分。","teachingFeatures":["直击口语失分核心，拒绝模板化教学","深度吃透官方出题逻辑与评分标准","精准定位逻辑卡顿、发音生硬与表达零散问题","趣味课堂教学，快速实现单科 1 分以上提分"],"trainingFocus":[{"label":"Part 1","body":"自然表达与高频题回应，避免机械背诵"},{"label":"Part 2","body":"故事构建、内容扩展与连贯表达"},{"label":"Part 3","body":"观点展开、逻辑衔接与深度回答"}],"suitableStudents":["口语卡顿、逻辑零散、发音生硬的学员","5.5 分段冲刺 6.5 分的考生","首考零基础，需要整体备考规划的学生","总分差单项达标，需要口语单科拔高的考生"],"trialNote":"支持 30 分钟专项诊断试听。课前沟通薄弱板块，定制试听内容，快速明确问题与提分方向。","courseNote":"正课未上课时可全额退款；已上课时按单课时原价扣除结算，无隐形扣费。","caseHighlight":"Ciara 老师擅长把“说得不自然、逻辑散”的问题具体化，让学生知道每一轮练习该改什么。"}],"focus":"口语 / 写作","price":"试听 80 元 / 30 分钟","avatarTone":"violet","strongestFeature":"10 年一线教学经验，英国留学与工作背景，擅长从官方评分标准反推口语和写作提分路径。","experience":"10 年教学经验｜雅思 8 分｜英国留学工作经历","style":["官方评分标准","精修提分","英式地道表达"],"bio":"拥有英国留学与工作经历，擅长精准定位学生在口语和写作中的逻辑、语言和表达自然度问题。","highlights":["雅思总分 8 分","口语 7.5 / 写作 8.0","高分精修"],"serviceTags":["口语精修","写作精修","诊断试听"],"detailCards":[{"title":"课程安排","body":"先诊断，再按口语/写作薄弱点安排精修训练。"},{"title":"适合学生","body":"单项卡分、需要精修表达或冲刺 6.5+ 的学生。"},{"title":"试听说明","body":"支持 30 分钟专项诊断试听，课前沟通薄弱板块。"}],"caseStudy":{"student":"单项卡分学生","result":"大量学员完成单项 1 分以上提分","detail":"通过官方标准定位问题，逐项优化逻辑、发音、语法、用词和表达自然度。","quote":"老师会把问题拆得很细，知道下一步怎么练。"},"feedbacks":[{"student":"W 同学","tag":"Part 2 展开","text":"不再背模板，回答更像自己说出来的。"},{"student":"K 同学","tag":"写作精修","text":"每一段的问题都能被具体指出来。"}]},{"id":"aliyaa","name":"Aliyaa","title":"雅思口语专项讲师","image":"/teachers/aliyaa.jpg","subjects":["speaking"],"subjectProfiles":[{"subject":"speaking","title":"雅思口语专项讲师","focus":"口语","price":"试听 59.9 元 / 30 分钟","sortOrder":4,"stats":["欧洲交换学习背景","机构任教经历","擅长 5.5-6.5 → 6.5-7.5 突破"],"aboutTeacher":"Aliyaa 老师专注雅思口语单项教学，具备欧洲长期交换学习背景及真实考场实战经验，现任职于广州知名雅思培训机构。她深谙中英文思维转换对语言输出的关键影响，擅长在短期内识别学员口语表达中的结构性偏差，并通过思维路径重塑帮助学生实现稳定提分。","aboutLesson":"Aliyaa 的课堂会从语言卡点和思维卡点同时入手：先看学生如何组织答案，再调整语音语调、衔接方式和自然表达。训练目标不是堆模板，而是让学生形成可持续的英文输出能力。","teachingFeatures":["精准识别语言卡点与思维卡点","重塑表达逻辑，优化中英文思维转换","不靠模板堆砌，提升流利度、词汇灵活性与语法准确度","通过结构、衔接与自然度调优，实现真实可控提分"],"trainingFocus":[{"label":"语音语调","body":"让表达更清楚、更自然，减少生硬感"},{"label":"衔接结构","body":"把零散想法组织成完整回答"},{"label":"思维转换","body":"减少中文直译，建立英文表达路径"}],"suitableStudents":["当前口语稳定在 5.5-6.5 分","目标冲刺 6.0-7.5 分","基础表达无大碍，但长期卡分","思路混乱、表达生硬或不够自然"],"trialNote":"体验课含水平诊断与提分路径规划，通过真实题目练习，快速明确当前问题与后续提升方向。","courseNote":"若学生本身语言基础较好，主要卡在思维与表达结构，一般 7 节课可完成针对性突破；若语言能力也需要同步提升，通常建议 10 节左右进行系统训练。","caseHighlight":"曾帮助学生 6 次课内从口语 5.5 提升至 6.5；也有学员在一个月课程中超预期达到 7.5。"}],"focus":"口语","price":"试听 59.9 元 / 30 分钟","avatarTone":"green","strongestFeature":"以真实对话和思维路径重塑输出，让流利度、词汇灵活性和语法准确度一起提升。","experience":"欧洲交换学习背景｜机构任教经历","style":["语音语调","自然表达","思维路径重塑"],"bio":"擅长识别语言卡点与思维卡点，帮助学生把中文想法转换成自然、可持续的英文输出。","highlights":["5.5-6.5 → 6.5-7.5","真实表达训练","口语专项突破"],"serviceTags":["口语专项","自然表达","可预约试听"],"detailCards":[{"title":"课程安排","body":"从诊断开始，逐步训练语音、衔接和回答展开，课后有明确任务。"},{"title":"适合学生","body":"基础不差但表达生硬、思路混乱或长期卡分的学生。"},{"title":"试听说明","body":"通过真实题目和简短诊断，给出清晰的后续提升方向。"}],"caseStudy":{"student":"口语稳定在 6 分的学生","result":"专项训练后冲到 7 分","detail":"围绕思路、衔接和自然度重建表达习惯，减少停顿和直译。","quote":"老师不让我背答案，而是让我学会把自己的经历讲清楚。"},"feedbacks":[{"student":"A 同学","tag":"自然表达","text":"终于能把自己的想法说完整。"},{"student":"Q 同学","tag":"语音语调","text":"录音复盘让问题变得非常具体。"}]},{"id":"eloise","name":"Eloise","title":"特聘督学陪练外教","image":"/teachers/eloise.png","subjects":["speaking"],"subjectProfiles":[{"subject":"speaking","title":"特聘督学陪练外教","focus":"口语","price":"试听 29.9 元 / 30 分钟","sortOrder":5,"stats":["6 年以上教学经验","TESOL / TEFL 认证外教","亚洲 / 欧洲学员经验"],"aboutTeacher":"Eloise 老师拥有 6 年以上线上英语教学经验，并取得 TESOL / TEFL 外教认证。她长期服务亚洲及欧洲不同年龄、不同英语水平的学习者，擅长通过真实交流场景训练，帮助学生提升英语表达流利度、自信度与实际沟通能力。","aboutLesson":"课程会通过真实交流场景进行口语表达诊断，快速了解学生的流利度、发音与沟通习惯。Eloise 老师会根据不同基础灵活调整课程内容，用个性化陪练帮助学生增加有效开口量，让表达逐步变得自然、清楚而自信。","teachingFeatures":["真实交流训练，提升开口能力","个性化课程设计，针对不同基础灵活调整","注重流利度、发音与表达自信提升"],"trainingFocus":[{"label":"真实交流","body":"围绕生活与常见口语话题练习自然回应，增加有效开口量"},{"label":"流利度与发音","body":"在对话中发现停顿与发音问题，逐步改善表达清晰度"},{"label":"表达自信","body":"通过稳定陪练减少紧张感，让学生更敢说、更愿意说"}],"suitableStudents":["雅思口语需要大量开口练习的学生","口语基础一般，想提升流利度和自信度","缺少真实英语交流环境的学生","想通过陪练改善表达自然度的学生"],"trialNote":"通过真实交流场景进行口语表达诊断，快速了解你的流利度、发音与沟通习惯，无需提前准备。","courseNote":"报名学习即免费赠送外教陪练，具体安排可在咨询时沟通确认。","caseHighlight":"真实学员反馈显示，Eloise 老师耐心、表达清晰；有长期学员通过持续口语训练将雅思口语从 3 分提升至 5 分。"}],"focus":"口语","price":"试听 29.9 元 / 30 分钟","avatarTone":"rose","strongestFeature":"6 年以上线上教学经验，以真实交流和个性化陪练提升口语流利度、发音与表达自信。","experience":"6 年以上教学经验｜TESOL / TEFL 认证外教","style":["真实交流","个性化陪练","流利度与发音"],"bio":"长期服务亚洲与欧洲学员，擅长在轻松真实的交流中帮助学生增加开口量、建立表达自信。","highlights":["TESOL / TEFL 认证","亚洲 / 欧洲学员经验","6 年以上教学经验"],"serviceTags":["口语陪练","发音提升","可预约试听"],"detailCards":[{"title":"课程安排","body":"先通过真实对话诊断，再按流利度、发音和表达习惯安排个性化练习。"},{"title":"适合学生","body":"需要大量开口练习、缺少真实英语交流环境，或想改善表达自然度的学生。"},{"title":"试听说明","body":"29.9 元 / 30 分钟，无需提前准备，现场了解当前表达情况。"}],"caseStudy":{"student":"长期口语学习学员","result":"雅思口语 3 分 → 5 分","detail":"通过持续的真实交流与口语陪练，逐步改善表达流利度和实际沟通能力。","quote":"Eloise 很耐心、表达清楚，课程让我学到了很多新词。"},"feedbacks":[{"student":"M 同学","tag":"耐心陪练","text":"老师表达清晰、耐心，课堂轻松而且能学到新词。"},{"student":"J 同学","tag":"口语 3 → 5","text":"持续学习后口语有明显进步，雅思口语从 3 分提升到 5 分。"}]},{"id":"ruby","name":"Ruby","title":"雅思口语短期提分导师","image":"/teachers/ruby.png","subjects":["speaking"],"subjectProfiles":[{"subject":"speaking","title":"雅思口语短期提分导师","focus":"口语","price":"试听 59.9 元 / 30 分钟","sortOrder":4,"stats":["港五金融硕士","2 年多教学经验","曾任职知名大型机构"],"aboutTeacher":"Ruby 老师专注雅思口语一对一辅导，擅长用独家逻辑法帮助学生打通 Part 1-Part 3 全题型。她不依赖死记模板，而是帮助学生掌握底层答题逻辑，建立更自然、更符合考官评分逻辑的回答体系。针对无话可说、用词单一、回答太短、逻辑断层、模板感重，以及发音与流利度不足等问题，会先做精准诊断，再安排针对性训练。","aboutLesson":"课程以真实口语题目为基础，先判断学生当前短板，再围绕 Part 1 自然回应、Part 2 内容组织、Part 3 观点展开和衔接表达进行训练。课堂将逻辑、流利度、发音和表达自然度结合起来，帮助学生把背过的内容转化为真正能灵活说出的答案。","teachingFeatures":["独家逻辑法打通 Part 1-Part 3 全题型","不靠死记模板，掌握底层答题逻辑","结合真实情况定制答题策略，针对性提分","讲练结合，提升流利度、发音与表达自然度","培养考官思维，避免盲目堆砌高级词汇"],"trainingFocus":[{"label":"Part 1","body":"高频题快速回应，减少短答与机械表达"},{"label":"Part 2","body":"围绕经历与细节组织内容，建立可延展的叙述逻辑"},{"label":"Part 3","body":"训练观点展开、比较和原因分析，让回答更有深度"},{"label":"流利度与发音","body":"通过讲练和即时反馈改善停顿、表达自然度与发音清晰度"}],"suitableStudents":["口语长期卡在 5.0-5.5 分","希望从 5.5 提升至 6.0/6.5","备考时间紧，希望进行短期冲分","背了很多题却不会灵活表达","回答太短、逻辑断层或模板感重"],"trialNote":"试听课会围绕真实口语问题进行快速诊断，帮助学生明确当前短板，并给出后续提分方向建议。","courseNote":"适合希望先了解自身口语问题与课程匹配度的学生；具体课程安排可在咨询后根据基础和备考时间沟通确认。","caseHighlight":"真实学员反馈显示，Ruby 老师的逻辑训练能帮助学生改善流利度、突破口语小分瓶颈；有学员在 6 小时训练后从 5.0 提升至 6.5。"}],"focus":"口语","price":"试听 59.9 元 / 30 分钟","avatarTone":"blue","strongestFeature":"用独家逻辑法打通口语 Part 1-Part 3，不靠模板堆砌，帮助学生在短期内改善回答逻辑、流利度与表达自然度。","experience":"港五金融硕士｜2 年多教学经验｜知名大型机构任教经历","style":["底层答题逻辑","短期冲分","讲练结合"],"bio":"专注雅思口语一对一训练，擅长从真实回答中定位逻辑、流利度和表达问题，制定针对性提分策略。","highlights":["港五金融硕士","2 年多教学经验","Part 1-Part 3 全题型"],"serviceTags":["口语专项","短期冲分","可预约试听"],"detailCards":[{"title":"课程安排","body":"先做口语诊断，再围绕逻辑、题型、流利度与发音进行讲练结合训练。"},{"title":"适合学生","body":"适合 5.0-5.5 分段、备考紧张、背题却不会灵活表达，或想冲刺 6.0/6.5 的学生。"},{"title":"试听说明","body":"59.9 元 / 30 分钟；围绕真实口语问题进行诊断，并给出后续提分方向。"}],"caseStudy":{"student":"口语 5 分段冲分学生","result":"6 小时训练后口语 5.0 → 6.5","detail":"通过底层答题逻辑、真实题目讲练和流利度训练，改善短答、断层与表达不自然的问题。","quote":"老师帮我把回答逻辑理顺了，备考压力小了很多。"},"feedbacks":[{"student":"学员反馈","tag":"口语 5.0 → 6.5","text":"经过针对性训练后，口语流利度和回答逻辑都有明显改善。"},{"student":"学员反馈","tag":"逻辑训练","text":"不再只背模板，知道如何把自己的内容自然展开。"}]},{"id":"zoe","name":"Zoe","title":"雅思口语提分导师","image":"/teachers/zoe.jpg","subjects":["speaking"],"subjectProfiles":[{"subject":"speaking","title":"雅思口语提分导师","focus":"口语","price":"试听 59.9 元 / 30 分钟","sortOrder":10,"stats":["2 年雅思教学经验","曾任职环球雅思"],"aboutTeacher":"专注雅思口语教学，拥有 2 年雅思教学经验，曾任职环球雅思。熟悉不同分数段学生的常见卡点，擅长帮助 5.5 分学生冲刺 6.5 分、6 分学员冲击 7–7.5 分。教学不依赖模板，注重真实表达与逻辑思维，帮助学生克服考场紧张、表达卡顿等问题。","aboutLesson":"系统梳理答题方法与思路，结合学生当前水平安排针对性训练。","teachingFeatures":["低压力引导开口，克服考场紧张感","拆解题型逻辑，搭建清晰答题框架","精细打磨表达细节，优化用词与流畅度","针对 5.5 → 6.5、6 → 7–7.5 冲刺训练"],"trainingFocus":[{"label":"Part 1 基础表达","body":"高频话题梳理、快速反应训练，避免回答过短"},{"label":"Part 2 话题拓展","body":"素材积累与逻辑构建、故事化表达，提升流利度与连贯性"},{"label":"Part 3 深度讨论","body":"观点论证、原因与例子展开、高分思路框架"},{"label":"综合提升","body":"个性化表达润色、地道用词与语音语调优化、考场应变训练"}],"suitableStudents":["口语长期卡在 5.5 分，想突破至 6.5 分","目前稳定 6 分，目标冲刺 7–7.5 分","容易紧张卡顿，不敢自主表达","回答缺乏想法与逻辑，依赖模板","希望获得更自然、地道的口语表达"],"trialNote":"支持试听。通过真题进行口语诊断，定位卡点，并给出针对性的提升方向与备考建议。","courseNote":"","caseHighlight":""}],"focus":"口语","price":"试听 59.9 元 / 30 分钟","avatarTone":"blue","strongestFeature":"专注雅思口语教学，拥有 2 年雅思教学经验，曾任职环球雅思。熟悉不同分数段学生的常见卡点，擅长帮助 5.5 分学生冲刺 6.5 分、6 分学员冲击 7–7.5 分。教学不依赖模板，注重真实表达与逻辑思维，帮助学生克服考场紧张、表达卡顿等问题。","experience":"2 年雅思教学经验｜曾任职环球雅思","style":["低压力引导开口，克服考场紧张感","拆解题型逻辑，搭建清晰答题框架","精细打磨表达细节，优化用词与流畅度"],"bio":"专注雅思口语教学，拥有 2 年雅思教学经验，曾任职环球雅思。熟悉不同分数段学生的常见卡点，擅长帮助 5.5 分学生冲刺 6.5 分、6 分学员冲击 7–7.5 分。教学不依赖模板，注重真实表达与逻辑思维，帮助学生克服考场紧张、表达卡顿等问题。","highlights":["2 年雅思教学经验","曾任职环球雅思"],"serviceTags":["口语专项"],"detailCards":[],"caseStudy":{"student":"","result":"","detail":"","quote":""},"feedbacks":[]},{"id":"sophia","name":"Sophia","title":"雅思口语提分导师","image":"/teachers/sophia.jpg","subjects":["speaking"],"subjectProfiles":[{"subject":"speaking","title":"雅思口语提分导师","focus":"口语","price":"试听 59.9 元 / 30 分钟","sortOrder":11,"stats":["新东方暑期雅思口语教师 × 3 届","200+ 学生教学经验"],"aboutTeacher":"长期专注雅思口语教学与英语表达训练，连续 3 年担任新东方暑期雅思口语班教师，并持续开展独立英语教学。擅长通过方法论讲解与针对性带练，帮助学生解决表达逻辑、流利度、语音语调和临场输出中的问题。课堂强调效率，根据学生具体问题安排训练重点。","aboutLesson":"系统梳理答题方法与思路，结合学生当前水平安排针对性训练。","teachingFeatures":["方法论讲解 + 实战带练","个性化优化语音语调与表达自然度","聚焦真正影响提分的问题","强化临场表达、逻辑展开与真实输出"],"trainingFocus":[{"label":"雅思口语","body":"方法论与实战结合，训练表达逻辑、流利度与语音语调"},{"label":"求职表达","body":"可结合需求训练英文自我介绍、面试表达逻辑、临场沟通与表达自然度"}],"suitableStudents":["5.5 / 6 分，希望稳定冲 6.5 的学生","长期卡在 6 分，希望冲刺 7 分","首次考雅思，需要完整口语规划","发音、语调或流利度影响整体表现","希望找到更适合自己的训练方式"],"trialNote":"试听课用于了解当前口语水平与核心问题，并结合实际表现给出后续学习建议。学生可根据课程匹配度自行决定是否继续正课。试听完成后不支持退费。","courseNote":"","caseHighlight":""}],"focus":"口语","price":"试听 59.9 元 / 30 分钟","avatarTone":"blue","strongestFeature":"长期专注雅思口语教学与英语表达训练，连续 3 年担任新东方暑期雅思口语班教师，并持续开展独立英语教学。擅长通过方法论讲解与针对性带练，帮助学生解决表达逻辑、流利度、语音语调和临场输出中的问题。课堂强调效率，根据学生具体问题安排训练重点。","experience":"新东方暑期雅思口语教师 × 3 届｜200+ 学生教学经验","style":["方法论讲解 + 实战带练","个性化优化语音语调与表达自然度","聚焦真正影响提分的问题"],"bio":"长期专注雅思口语教学与英语表达训练，连续 3 年担任新东方暑期雅思口语班教师，并持续开展独立英语教学。擅长通过方法论讲解与针对性带练，帮助学生解决表达逻辑、流利度、语音语调和临场输出中的问题。课堂强调效率，根据学生具体问题安排训练重点。","highlights":["新东方暑期雅思口语教师 × 3 届","200+ 学生教学经验"],"serviceTags":["口语专项"],"detailCards":[],"caseStudy":{"student":"","result":"","detail":"","quote":""},"feedbacks":[]},{"id":"doris","name":"Doris","title":"雅思阅读 / 写作提分导师","image":"/teachers/doris.jpg","subjects":["reading","writing"],"subjectProfiles":[{"subject":"reading","title":"雅思阅读提分导师","focus":"阅读","price":"试听 59.9 元 / 30 分钟","sortOrder":12,"stats":["墨尔本大学毕业","3 年教学经验","曾任大型教育机构"],"aboutTeacher":"墨尔本大学毕业，拥有 3 年雅思教学经验，曾任大型教育机构。专注雅思阅读与写作，擅长帮助基础 5.5–7 分的同学突破卡分瓶颈。","aboutLesson":"系统梳理答题方法与思路，结合学生当前水平安排针对性训练。","teachingFeatures":["系统化方法，直击卡点","阅读定位与题型技巧训练","写作基础强化与高分进阶"],"trainingFocus":[{"label":"雅思阅读｜卡分突破","body":"平行阅读法，提升定位与效率；填空、判断、匹配题型技巧；高频错题复盘，建立稳定解题思路"},{"label":"雅思写作｜基础强化与高分进阶","body":"语法精讲，减少错误；高阶结构，优化文章逻辑；审题立意，避免跑题偏题"}],"suitableStudents":["基础 5.5–7 分的同学","希望提升阅读正确率与写作逻辑的学生"],"trialNote":"试听包含学习问题诊断、重点技巧讲解与学习建议。","courseNote":"","caseHighlight":""},{"subject":"writing","title":"雅思写作提分导师","focus":"写作","price":"试听 59.9 元 / 30 分钟","sortOrder":12,"stats":["墨尔本大学毕业","3 年教学经验","曾任大型教育机构"],"aboutTeacher":"墨尔本大学毕业，拥有 3 年雅思教学经验，曾任大型教育机构。专注雅思阅读与写作，擅长帮助基础 5.5–7 分的同学突破卡分瓶颈。","aboutLesson":"系统梳理答题方法与思路，结合学生当前水平安排针对性训练。","teachingFeatures":["系统化方法，直击卡点","阅读定位与题型技巧训练","写作基础强化与高分进阶"],"trainingFocus":[{"label":"雅思阅读｜卡分突破","body":"平行阅读法，提升定位与效率；填空、判断、匹配题型技巧；高频错题复盘，建立稳定解题思路"},{"label":"雅思写作｜基础强化与高分进阶","body":"语法精讲，减少错误；高阶结构，优化文章逻辑；审题立意，避免跑题偏题"}],"suitableStudents":["基础 5.5–7 分的同学","希望提升阅读正确率与写作逻辑的学生"],"trialNote":"试听包含学习问题诊断、重点技巧讲解与学习建议。","courseNote":"","caseHighlight":""}],"focus":"阅读 / 写作","price":"试听 59.9 元 / 30 分钟","avatarTone":"blue","strongestFeature":"墨尔本大学毕业，拥有 3 年雅思教学经验，曾任大型教育机构。专注雅思阅读与写作，擅长帮助基础 5.5–7 分的同学突破卡分瓶颈。","experience":"墨尔本大学毕业｜3 年教学经验｜曾任大型教育机构","style":["系统化方法，直击卡点","阅读定位与题型技巧训练","写作基础强化与高分进阶"],"bio":"墨尔本大学毕业，拥有 3 年雅思教学经验，曾任大型教育机构。专注雅思阅读与写作，擅长帮助基础 5.5–7 分的同学突破卡分瓶颈。","highlights":["墨尔本大学毕业","3 年教学经验","曾任大型教育机构"],"serviceTags":["阅读 / 写作专项"],"detailCards":[],"caseStudy":{"student":"","result":"","detail":"","quote":""},"feedbacks":[]},{"id":"zoey","name":"Zoey","title":"雅思听力提分导师","image":"/teachers/zoey.jpg","subjects":["listening"],"subjectProfiles":[{"subject":"listening","title":"雅思听力提分导师","focus":"听力","price":"试听 59.9 元 / 30 分钟","sortOrder":13,"stats":["香港中文大学 TESOL 硕士","3 年雅思教学经验"],"aboutTeacher":"毕业于香港中文大学 TESOL 硕士，本科学语言专业，专四专八优秀，持有高中英语教师资格证。拥有 3 年雅思教学经验（阅读 / 听力），擅长听力提分，注重方法与实战结合，帮助学生在短期内提升听力成绩。","aboutLesson":"系统梳理答题方法与思路，结合学生当前水平安排针对性训练。","teachingFeatures":["精准把握题型，提升解题速度","从基础到冲分，分层针对性教学","注重逻辑与技巧，培养听力思维"],"trainingFocus":[{"label":"听力提分","body":"题型方法与实战结合，分层训练，提升解题速度与听力思维"}],"suitableStudents":["雅思听力 5–5.5 分的同学","冲刺 6.5 / 7+ 的同学","7.5+ 分数段专项训练"],"trialNote":"支持 30 分钟试听体验。","courseNote":"","caseHighlight":""}],"focus":"听力","price":"试听 59.9 元 / 30 分钟","avatarTone":"blue","strongestFeature":"毕业于香港中文大学 TESOL 硕士，本科学语言专业，专四专八优秀，持有高中英语教师资格证。拥有 3 年雅思教学经验（阅读 / 听力），擅长听力提分，注重方法与实战结合，帮助学生在短期内提升听力成绩。","experience":"香港中文大学 TESOL 硕士｜3 年雅思教学经验","style":["精准把握题型，提升解题速度","从基础到冲分，分层针对性教学","注重逻辑与技巧，培养听力思维"],"bio":"毕业于香港中文大学 TESOL 硕士，本科学语言专业，专四专八优秀，持有高中英语教师资格证。拥有 3 年雅思教学经验（阅读 / 听力），擅长听力提分，注重方法与实战结合，帮助学生在短期内提升听力成绩。","highlights":["香港中文大学 TESOL 硕士","3 年雅思教学经验"],"serviceTags":["听力专项"],"detailCards":[],"caseStudy":{"student":"","result":"","detail":"","quote":""},"feedbacks":[]}]'), M = ze, Fe = [
  { id: "all", label: "全部老师" },
  { id: "writing", label: "写作老师" },
  { id: "speaking", label: "口语老师" },
  { id: "reading", label: "阅读老师" },
  { id: "listening", label: "听力老师" }
], H = {
  tony: "50% 42%",
  ciara: "50% 28%",
  aliyaa: "64% 30%",
  eloise: "50% 38%",
  ruby: "50% 32%"
}, Ee = {
  "tony-speaking": 17,
  "ciara-writing": 10,
  "ciara-speaking": 5,
  "aliyaa-speaking": 4,
  "eloise-speaking": 8,
  "ruby-speaking": 8
}, R = {
  tony: 1,
  ciara: 2,
  aliyaa: 3,
  eloise: 4,
  ruby: 5
}, I = {
  speaking: "口语",
  writing: "写作",
  reading: "阅读",
  listening: "听力"
}, B = {
  speaking: L,
  writing: fe,
  reading: w,
  listening: L
}, Oe = {
  "tony-speaking": "Tony 老师最强的是“定位快、给方法狠”。如果你口语说不长、写作展不开，他会用真题先找出卡点，再把 Part 1-3 回答框架和写作展开方法拆成能马上练的步骤。适合长期卡在 5-6.5 分、想冲 7+ 的学生。",
  "tony-writing": "Tony 老师不让学生继续死背模板，而是教你真正会写：题目怎么看、观点怎么选、段落怎么搭、例子怎么展开。试听会直接用你的文章或真题诊断问题，适合写了很多却一直卡在 5.5-6 分的同学。",
  "ciara-speaking": "Ciara 老师有 10 年雅思一线经验和英国留学工作背景，优势是把“听起来不自然”的地方讲得很清楚。她会从发音、停顿、逻辑和用词入手，让你的回答更像真实交流，而不是背答案。",
  "ciara-writing": "Ciara 老师写作 8.0，特别适合想把作文改扎实的同学。她会从审题开始，逐段看你的结构、论证、衔接和语言质量，告诉你哪句话为什么扣分、下一版怎么改。适合冲 6.5+、单项补短板，或想一次把写作思路理顺的学生。",
  "aliyaa-speaking": "Aliyaa 老师擅长解决“脑子里有内容，但英文说不出来”的问题。她会帮你减少中文直译，把回答结构、衔接和语音语调一起调整。适合基础不差但表达生硬、想从 5.5-6.5 往上冲的学生。",
  "eloise-speaking": "Eloise 老师拥有 6 年以上线上英语教学经验和 TESOL / TEFL 外教认证，长期服务亚洲与欧洲学员。她擅长用真实交流场景帮助学生改善流利度、发音和表达自信，适合需要大量开口练习与稳定陪练的学生。",
  "ruby-speaking": "Ruby 老师专注雅思口语短期提分，用独家逻辑法带学生打通 Part 1-Part 3。她不会让你继续死背模板，而是先找出短答、逻辑断层、表达生硬或流利度不足的原因，再用真实题目把回答一步步练得自然、完整。适合 5.0-5.5 分段、备考紧张或想冲 6.0/6.5 的学生。"
}, F = (l, s) => {
  var r;
  return (r = l.subjectProfiles) == null ? void 0 : r.find((n) => n.subject === s);
}, W = (l, s) => {
  var r, n;
  return s && l.subjects.includes(s) ? s : ((n = (r = l.subjectProfiles) == null ? void 0 : r[0]) == null ? void 0 : n.subject) ?? l.subjects[0];
}, P = (l, s) => F(l, W(l, s)), Ae = ({ teacher: l, profile: s }) => (s == null ? void 0 : s.title) ?? l.title, G = ({ teacher: l, profile: s }) => (s == null ? void 0 : s.focus) ?? l.focus, $e = ({ teacher: l, profile: s }) => (s == null ? void 0 : s.price) ?? l.price, qe = ({ teacher: l, profile: s }) => s ? Oe[`${l.id}-${s.subject}`] ?? l.strongestFeature : l.strongestFeature, _e = ({ teacher: l, profile: s }) => {
  const r = (s == null ? void 0 : s.subject) ?? W(l), n = `${l.id}-${r}`, c = Ee[n] ?? 0;
  return Array.from({ length: c }, (o, i) => {
    const d = String(i + 1).padStart(2, "0");
    return `/teacher-feedback/${n}/${d}.jpg`;
  });
};
function k({
  icon: l,
  title: s,
  children: r
}) {
  return /* @__PURE__ */ t("section", { className: "rounded-[8px] bg-white p-5 ring-1 ring-black/10", children: [
    /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ e("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[var(--yellow)] text-[var(--ink)] ring-1 ring-black/10", children: /* @__PURE__ */ e(l, { size: 20 }) }),
      /* @__PURE__ */ e("h3", { className: "text-xl font-black leading-tight text-[var(--ink)]", children: s })
    ] }),
    /* @__PURE__ */ e("div", { className: "mt-4 text-[15px] leading-8 text-[var(--ink-2)]", children: r })
  ] });
}
function Ge({ onContact: l, initialTeacherId: s, onInitialTeacherHandled: r, compact: n = !1 }) {
  const [c, o] = y("all"), [i, d] = y(null), [u, g] = y(null), h = te(() => c === "all" ? M.map((a) => ({ teacher: a, profile: P(a) })).sort((a, p) => (R[a.teacher.id] ?? 99) - (R[p.teacher.id] ?? 99)) : M.filter((a) => a.subjects.includes(c)).map((a) => ({ teacher: a, profile: F(a, c) })).sort((a, p) => {
    var f, x;
    return (((f = a.profile) == null ? void 0 : f.sortOrder) ?? 99) - (((x = p.profile) == null ? void 0 : x.sortOrder) ?? 99);
  }), [c]), m = u ? _e(u) : [];
  T(() => {
    if (!s) return;
    const a = M.find((p) => p.id === s);
    a && (o("all"), d({ teacher: a, profile: P(a) })), r == null || r();
  }, [s, r]);
  const E = (a, p) => {
    d({ teacher: a, profile: P(a, p) });
  }, X = (a) => {
    i && d({ teacher: i.teacher, profile: F(i.teacher, a) });
  };
  return /* @__PURE__ */ t("section", { id: "teachers", className: `${n ? "pb-[82px] pt-10 md:pb-[104px] md:pt-14" : "section"} scroll-mt-24 bg-[var(--bg)]`, children: [
    /* @__PURE__ */ t("div", { className: "shell", children: [
      /* @__PURE__ */ t("div", { className: "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between", children: [
        /* @__PURE__ */ e(
          Le,
          {
            eyebrow: "老师",
            title: `先看清课程是否适合你，
再决定跟哪位老师学`,
            description: "每位老师都有完整资料页：背景、课程方式、适合学生、试听说明和真实提分反馈，先了解清楚，再预约试听。"
          }
        ),
        /* @__PURE__ */ t("div", { className: "flex shrink-0 flex-col gap-2 lg:items-end", children: [
          /* @__PURE__ */ e("p", { className: "text-sm font-bold text-[var(--ink-2)]", children: "想咨询课程或督学方案？添加客服获取适合你的建议。" }),
          /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ t("button", { type: "button", onClick: l, className: "btn btn-yellow !min-h-0 !px-4 !py-2.5 text-sm", children: [
              /* @__PURE__ */ e(C, { size: 16 }),
              "咨询课程方案"
            ] }),
            /* @__PURE__ */ e("div", { className: "flex items-center gap-1 rounded-[8px] bg-white p-1.5 shadow-[var(--shadow-sm)] ring-1 ring-black/10", children: Fe.map((a) => /* @__PURE__ */ e("button", { type: "button", onClick: () => o(a.id), className: "rounded-[6px] px-3 py-2 text-sm font-black transition sm:px-4", style: { background: c === a.id ? "var(--charcoal)" : "transparent", color: c === a.id ? "#fff" : "var(--ink-2)" }, children: a.label }, a.id)) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "mt-12 grid gap-8 lg:grid-cols-2 xl:gap-10", children: h.map(({ teacher: a, profile: p }) => {
        const f = p ? B[p.subject] : w;
        return /* @__PURE__ */ e("article", { className: "card card-lift bg-white p-6 md:p-7", children: /* @__PURE__ */ t("div", { className: "min-h-full", children: [
          /* @__PURE__ */ t("div", { className: "flex gap-5 sm:items-start", children: [
            /* @__PURE__ */ e("button", { type: "button", onClick: () => E(a, p == null ? void 0 : p.subject), className: "group relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-[var(--yellow-soft)] text-left shadow-[var(--shadow-sm)] ring-4 ring-white transition hover:ring-[var(--yellow)] sm:h-32 sm:w-32", "aria-label": `查看 ${a.name} 老师完整资料`, children: /* @__PURE__ */ e("img", { src: a.image, alt: `${a.name} 老师头像`, className: "h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]", style: { objectPosition: H[a.id] || "50% 35%" } }) }),
            /* @__PURE__ */ e("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ t("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ e("span", { className: "inline-flex items-center rounded-full bg-[var(--yellow)] px-3 py-1 text-xs font-black text-[var(--ink)] ring-1 ring-black/10", children: G({ teacher: a, profile: p }) }),
                /* @__PURE__ */ t("div", { className: "mt-3 flex items-center gap-2", children: [
                  /* @__PURE__ */ t("h3", { className: "text-[29px] font-black leading-tight text-[var(--ink)]", children: [
                    a.name,
                    " 老师"
                  ] }),
                  /* @__PURE__ */ e(re, { size: 20, className: "shrink-0 text-[var(--yellow-2)]" })
                ] }),
                /* @__PURE__ */ e("p", { className: "mt-2 text-[15px] font-black leading-6 text-[var(--ink-2)]", children: Ae({ teacher: a, profile: p }) })
              ] }),
              /* @__PURE__ */ e("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[var(--yellow-soft)] text-[var(--ink)] ring-1 ring-black/10", children: /* @__PURE__ */ e(f, { size: 20 }) })
            ] }) })
          ] }),
          /* @__PURE__ */ e("p", { className: "mt-5 min-h-[128px] max-w-3xl text-[16px] leading-8 text-[var(--ink-2)]", children: qe({ teacher: a, profile: p }) }),
          /* @__PURE__ */ e("div", { className: "mt-5 flex flex-wrap gap-2.5", children: ((p == null ? void 0 : p.stats) ?? a.highlights).slice(0, 3).map((x) => /* @__PURE__ */ e("span", { className: "pill bg-[var(--yellow-soft)] text-[var(--ink)] ring-1 ring-black/10", children: x }, x)) }),
          /* @__PURE__ */ t("div", { className: "mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5", children: [
            /* @__PURE__ */ e("span", { className: "font-black text-[var(--ink)]", children: $e({ teacher: a, profile: p }) }),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => E(a, p == null ? void 0 : p.subject), className: "btn btn-dark !min-h-0 !px-4 !py-2.5 text-sm", children: [
              "查看完整主页 ",
              /* @__PURE__ */ e(j, { size: 15 })
            ] })
          ] })
        ] }) }, a.id);
      }) }),
      /* @__PURE__ */ t("div", { id: "teacher-recruitment", className: "mt-10 flex flex-col gap-4 rounded-[8px] bg-[var(--charcoal)] p-6 text-white md:flex-row md:items-center md:justify-between md:p-8", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("p", { className: "inline-flex items-center gap-2 text-sm font-black text-[var(--yellow)]", children: [
            /* @__PURE__ */ e(z, { size: 16 }),
            "独立老师招募中"
          ] }),
          /* @__PURE__ */ e("p", { className: "mt-2 max-w-4xl text-xl font-black leading-relaxed", children: "我们致力与中国最优秀的雅思老师合作，欢迎各位独立老师自荐。" }),
          /* @__PURE__ */ e("p", { className: "mt-2 text-sm font-bold text-white/75", children: "简历投递：1767508677@qq.com" })
        ] }),
        /* @__PURE__ */ t("a", { href: "mailto:1767508677@qq.com", className: "btn btn-yellow shrink-0", children: [
          /* @__PURE__ */ e(C, { size: 17 }),
          "投递简历"
        ] })
      ] })
    ] }),
    i && i.profile && /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-3 sm:items-center sm:p-6", onClick: () => d(null), role: "presentation", children: /* @__PURE__ */ t("div", { className: "relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[8px] bg-[#fffdf3] shadow-[var(--shadow)] ring-1 ring-white/60", onClick: (a) => a.stopPropagation(), role: "dialog", "aria-modal": "true", "aria-label": `${i.teacher.name} 老师资料`, children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: () => d(null), className: "absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-[var(--ink-3)] shadow-[var(--shadow-sm)] ring-1 ring-black/10 hover:bg-[var(--yellow-soft)]", "aria-label": "关闭资料卡", children: /* @__PURE__ */ e(O, { size: 22 }) }),
      /* @__PURE__ */ t("div", { className: "grid bg-white lg:grid-cols-[minmax(0,1fr)_340px]", children: [
        /* @__PURE__ */ t("div", { className: "p-6 pr-14 sm:p-8 sm:pr-16 lg:p-10", children: [
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-2 rounded-full bg-[var(--yellow)] px-4 py-2 text-xs font-black text-[var(--ink)] ring-1 ring-black/10", children: [
            /* @__PURE__ */ e(w, { size: 15 }),
            "Edutoro 雅思导师资料页"
          ] }),
          /* @__PURE__ */ t("h2", { className: "mt-5 text-[36px] font-black leading-none text-[var(--ink)] sm:text-[48px]", children: [
            i.teacher.name,
            " 老师"
          ] }),
          /* @__PURE__ */ e("p", { className: "mt-3 max-w-3xl text-xl font-black leading-8 text-[var(--ink)]", children: i.profile.title }),
          /* @__PURE__ */ e("p", { className: "mt-4 max-w-3xl text-[16px] leading-8 text-[var(--ink-2)]", children: i.profile.aboutTeacher }),
          /* @__PURE__ */ t("div", { className: "mt-6 flex flex-wrap gap-2", children: [
            i.teacher.subjectProfiles && i.teacher.subjectProfiles.length > 1 && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-2", role: "tablist", "aria-label": `${i.teacher.name} 老师科目`, children: i.teacher.subjectProfiles.map((a) => {
              var x;
              const p = a.subject === ((x = i.profile) == null ? void 0 : x.subject), f = B[a.subject];
              return /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": p,
                  onClick: () => X(a.subject),
                  className: `inline-flex min-h-10 items-center gap-2 rounded-[8px] px-4 text-sm font-black transition ${p ? "bg-[var(--charcoal)] text-white shadow-sm" : "bg-[var(--yellow-soft)] text-[var(--ink)] ring-1 ring-black/10 hover:bg-[var(--yellow)]"}`,
                  children: [
                    /* @__PURE__ */ e(f, { size: 17 }),
                    I[a.subject]
                  ]
                },
                a.subject
              );
            }) }),
            /* @__PURE__ */ t("button", { type: "button", onClick: () => g(i), className: "inline-flex min-h-10 items-center gap-2 rounded-[8px] bg-[var(--yellow)] px-4 text-sm font-black text-[var(--ink)] shadow-sm ring-1 ring-black/10 transition hover:bg-[var(--yellow-2)]", children: [
              /* @__PURE__ */ e($, { size: 17 }),
              "查看真实案例"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("aside", { className: "border-t border-black/10 bg-[var(--yellow-soft)] p-6 sm:p-8 lg:border-l lg:border-t-0", children: [
          /* @__PURE__ */ e("div", { className: "mx-auto h-44 w-44 overflow-hidden rounded-full bg-white shadow-[var(--shadow-sm)] ring-4 ring-white", children: /* @__PURE__ */ e("img", { src: i.teacher.image, alt: `${i.teacher.name} 老师头像`, className: "h-full w-full object-cover", style: { objectPosition: H[i.teacher.id] || "50% 35%" } }), i.teacher.id === "writing" && e("div",{style:{position:"absolute",display:"flex",alignItems:"center",borderRadius:"4px",background:"#edf9f3",fontWeight:700,color:"#0c8e77",left:"40%",top:"87.8%",width:"33%",height:"6%",paddingLeft:"1%",fontSize:"clamp(5px, .65vw, 11px)"},children:"✓ 批改完成，报告已生成，可下载 Word"}) }),
          /* @__PURE__ */ t("div", { className: "mt-6 rounded-[8px] bg-white p-5 text-center shadow-[var(--shadow-sm)] ring-1 ring-black/10", children: [
            /* @__PURE__ */ e("p", { className: "text-xs font-black uppercase tracking-[0.12em] text-[var(--ink-3)]", children: "试听价" }),
            /* @__PURE__ */ e("p", { className: "mt-2 text-[28px] font-black leading-tight text-[var(--ink)]", children: i.profile.price.replace("试听 ", "") }),
            /* @__PURE__ */ t("button", { type: "button", onClick: l, className: "btn btn-dark mt-5 w-full", children: [
              /* @__PURE__ */ e(C, { size: 17 }),
              "预约试听"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "grid gap-3 border-y border-black/10 bg-[var(--charcoal)] p-4 text-white sm:grid-cols-2 lg:grid-cols-4", children: i.profile.stats.map((a, p) => {
        const f = [be, ce, $, A], x = f[p % f.length];
        return /* @__PURE__ */ t("div", { className: "flex min-h-[76px] items-center gap-3 rounded-[8px] bg-white/8 p-4 ring-1 ring-white/12", children: [
          /* @__PURE__ */ e(x, { size: 22, className: "shrink-0 text-[var(--yellow)]" }),
          /* @__PURE__ */ e("span", { className: "text-sm font-black leading-6", children: a })
        ] }, a);
      }) }),
      /* @__PURE__ */ t("div", { className: "grid gap-5 p-5 sm:p-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.92fr)] lg:p-8", children: [
        /* @__PURE__ */ t("div", { className: "space-y-5", children: [
          /* @__PURE__ */ e(k, { icon: w, title: "关于这位老师", children: /* @__PURE__ */ e("p", { children: i.profile.aboutTeacher }) }),
          /* @__PURE__ */ e(k, { icon: ue, title: "关于课程", children: /* @__PURE__ */ e("p", { children: i.profile.aboutLesson }) }),
          i.profile.trainingFocus && i.profile.trainingFocus.length > 0 && /* @__PURE__ */ e(k, { icon: A, title: `${I[i.profile.subject]}训练重点`, children: /* @__PURE__ */ e("div", { className: "grid gap-3 sm:grid-cols-2", children: i.profile.trainingFocus.map((a) => /* @__PURE__ */ t("div", { className: "min-h-[92px] rounded-[8px] bg-[var(--bg)] p-3.5 ring-1 ring-black/10", children: [
            /* @__PURE__ */ e("p", { className: "text-sm font-black text-[var(--ink)]", children: a.label }),
            /* @__PURE__ */ e("p", { className: "mt-1 text-sm leading-6 text-[var(--ink-2)]", children: a.body })
          ] }, a.label)) }) })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-5", children: [
          /* @__PURE__ */ e(k, { icon: ke, title: "教学特色", children: /* @__PURE__ */ e("ul", { className: "space-y-2", children: i.profile.teachingFeatures.map((a) => /* @__PURE__ */ t("li", { className: "flex gap-2", children: [
            /* @__PURE__ */ e("span", { className: "mt-3 h-2 w-2 shrink-0 rounded-full bg-[var(--yellow-2)]" }),
            /* @__PURE__ */ e("span", { children: a })
          ] }, a)) }) }),
          /* @__PURE__ */ e(k, { icon: Z, title: "适合学生", children: /* @__PURE__ */ e("ul", { className: "space-y-2", children: i.profile.suitableStudents.map((a) => /* @__PURE__ */ t("li", { className: "flex gap-2", children: [
            /* @__PURE__ */ e("span", { className: "mt-3 h-2 w-2 shrink-0 rounded-full bg-[var(--charcoal)]" }),
            /* @__PURE__ */ e("span", { children: a })
          ] }, a)) }) }),
          /* @__PURE__ */ e(k, { icon: L, title: "试听说明", children: /* @__PURE__ */ e("p", { children: i.profile.trialNote }) }),
          i.profile.extraGift && /* @__PURE__ */ e(k, { icon: z, title: "课程额外赠送", children: /* @__PURE__ */ e("ul", { className: "space-y-2", children: i.profile.extraGift.map((a) => /* @__PURE__ */ t("li", { className: "flex gap-2", children: [
            /* @__PURE__ */ e("span", { className: "mt-3 h-2 w-2 shrink-0 rounded-full bg-[var(--yellow-2)]" }),
            /* @__PURE__ */ e("span", { children: a })
          ] }, a)) }) })
        ] })
      ] })
    ] }) }),
    u && /* @__PURE__ */ e("div", { className: "fixed inset-0 z-[110] flex items-end justify-center bg-black/60 p-3 sm:items-center sm:p-6", onClick: () => g(null), role: "presentation", children: /* @__PURE__ */ t("div", { className: "relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[8px] bg-white p-6 shadow-[var(--shadow)] sm:p-8", onClick: (a) => a.stopPropagation(), role: "dialog", "aria-modal": "true", "aria-label": `${u.teacher.name} 老师真实提分案例`, children: [
      /* @__PURE__ */ e("button", { type: "button", onClick: () => g(null), className: "absolute right-4 top-4 rounded-full p-2 text-[var(--ink-3)] hover:bg-[var(--bg)]", "aria-label": "关闭真实提分案例", children: /* @__PURE__ */ e(O, { size: 21 }) }),
      /* @__PURE__ */ t("div", { className: "pr-8", children: [
        /* @__PURE__ */ t("span", { className: "pill bg-[var(--yellow-soft)] text-[var(--ink)]", children: [
          G(u),
          "案例"
        ] }),
        /* @__PURE__ */ t("h2", { className: "mt-3 text-3xl font-black text-[var(--ink)]", children: [
          u.teacher.name,
          " 老师真实提分案例"
        ] }),
        /* @__PURE__ */ e("p", { className: "mt-2 text-sm leading-7 text-[var(--ink-2)]", children: "左右滑动查看学生反馈截图。" })
      ] }),
      m.length > 0 ? /* @__PURE__ */ e("div", { className: "mt-5 overflow-hidden rounded-[8px] bg-[var(--bg)] p-3 ring-1 ring-black/10", children: /* @__PURE__ */ e("div", { className: "testimonial-rail flex gap-3 overflow-x-auto pb-2", children: m.map((a, p) => /* @__PURE__ */ e("figure", { className: "w-[78%] shrink-0 snap-start overflow-hidden rounded-[8px] bg-white ring-1 ring-black/10 sm:w-[320px]", children: /* @__PURE__ */ e("img", { src: a, alt: `${u.teacher.name} 老师真实提分案例 ${p + 1}`, className: "h-[520px] w-full object-contain", loading: "lazy" }) }, a)) }) }) : /* @__PURE__ */ e("div", { className: "mt-5 rounded-[8px] bg-[var(--bg)] p-5 text-sm font-bold text-[var(--ink-2)] ring-1 ring-black/10", children: "这个科目的真实提分案例正在整理中。" })
    ] }) })
  ] });
}
function He({ content: l }) {
  const s = l.replace(/雅思哥/g, "").replace(/\\+n/g, `
`).replace(/\r\n?/g, `
`).split(`
`).map((n) => n.trim()).filter(Boolean), r = [];
  for (const n of s)
    /^(听力|阅读|写作|考官印象)$/.test(n) ? r.push({ title: n, lines: [] }) : (r.length || r.push({ title: "", lines: [] }), r[r.length - 1].lines.push(n));
  return /* @__PURE__ */ e("div", { className: "mt-4 space-y-6 text-[15px] leading-6 text-[var(--ink-2)]", children: r.map((n, c) => /* @__PURE__ */ t("div", { children: [
    n.title && /* @__PURE__ */ e("h5", { className: "font-black text-[var(--ink)]", children: n.title }),
    n.lines.map((o, i) => /^(Section|Passage|Task|Part)\s*[1-4]\s*[:：]?$/i.test(o) ? /* @__PURE__ */ e("h6", { className: `${i > 0 ? "mt-2" : ""} font-bold text-[var(--ink)]`, children: o }, i) : /* @__PURE__ */ e("p", { className: "break-words", children: o }, i))
  ] }, c)) });
}
function Ue({ recalls: l, title: s }) {
  return /* @__PURE__ */ t("div", { className: "mt-7 rounded-[8px] border border-black/10 bg-white p-5 shadow-[var(--shadow-sm)] md:p-6", children: [
    /* @__PURE__ */ t("div", { className: "flex flex-col gap-2 md:flex-row md:items-end md:justify-between", children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("h4", { className: "text-lg font-black text-[var(--ink)]", children: s }),
        /* @__PURE__ */ e("p", { className: "mt-1 text-sm leading-7 text-[var(--ink-2)]", children: "按考试日期从新到旧排列，可通过上方搜索查找城市、考点或关键词。" })
      ] }),
      /* @__PURE__ */ t("span", { className: "rounded-full bg-[var(--teal-soft)] px-4 py-2 text-sm font-black text-[var(--teal)]", children: [
        "真实录入 ",
        l.length,
        " 条"
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "mt-5 grid items-start gap-4 lg:grid-cols-2", children: l.length ? l.map((r) => /* @__PURE__ */ t("article", { className: "min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-5", children: [
      /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-2 whitespace-nowrap text-sm font-bold text-[var(--ink)]", children: [
          /* @__PURE__ */ e(oe, { size: 15, className: "shrink-0 text-[var(--teal)]" }),
          r.date
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-bold", children: [
          /* @__PURE__ */ e("span", { className: "rounded-md bg-[var(--teal-soft)] px-2 py-1 text-[var(--teal)]", children: { exam: "综合考试", speaking: "口语", writing: "写作", listening: "听力", reading: "阅读" }[r.subject] || r.subject }),
          /* @__PURE__ */ e("span", { className: "text-[var(--ink-3)]", children: "真实回忆" })
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "mt-3 flex items-start gap-2 border-b border-slate-100 pb-4 text-sm leading-6 text-[var(--ink-2)]", children: [
        /* @__PURE__ */ e(xe, { size: 16, className: "mt-1 shrink-0 text-[var(--teal)]" }),
        /* @__PURE__ */ e("span", { className: "min-w-0 break-words", children: [r.city, r.venue].filter(Boolean).join(" · ") })
      ] }),
      /* @__PURE__ */ e(He, { content: r.content })
    ] }, r.id)) : /* @__PURE__ */ t("div", { className: "rounded-[8px] border border-black/8 bg-[var(--bg)] p-8 text-center", children: [
      /* @__PURE__ */ e("p", { className: "text-lg font-black text-[var(--ink)]", children: "暂时没有匹配的考点回忆" }),
      /* @__PURE__ */ e("p", { className: "mt-2 text-sm leading-7 text-[var(--ink-2)]", children: "换一个城市、考点或题目关键词再试。" })
    ] }) })
  ] });
}
export {
  Ue as ExamRecallCards,
  Be as Hero,
  Ie as Navbar,
  Ge as TeachersSection
};
