import { __writingJsx as iv, __writingReact as _g } from "/assets/index-speaking-0fe91c693787.js";
const { jsx: h, jsxs: i, Fragment: Qv } = iv, { Children: dv, Component: rv, Fragment: nv, PureComponent: yv, StrictMode: lv, Suspense: kv, cloneElement: pv, createContext: sv, createElement: uv, createRef: Mv, forwardRef: gv, isValidElement: vv, lazy: mv, memo: Lv, startTransition: xv, use: Cv, useActionState: wv, useCallback: fv, useContext: Sv, useDebugValue: Iv, useDeferredValue: qv, useEffect: bv, useEffectEvent: Av, useId: Hv, useImperativeHandle: Pv, useInsertionEffect: zv, useLayoutEffect: Bv, useMemo: Fv, useOptimistic: Vv, useReducer: Dv, useRef: Rv, useState: $g, useSyncExternalStore: jv, useTransition: Tv, version: Ov } = _g, Uv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Children: dv,
  Component: rv,
  Fragment: nv,
  PureComponent: yv,
  StrictMode: lv,
  Suspense: kv,
  cloneElement: pv,
  createContext: sv,
  createElement: uv,
  createRef: Mv,
  default: _g,
  forwardRef: gv,
  isValidElement: vv,
  lazy: mv,
  memo: Lv,
  startTransition: xv,
  use: Cv,
  useActionState: wv,
  useCallback: fv,
  useContext: Sv,
  useDebugValue: Iv,
  useDeferredValue: qv,
  useEffect: bv,
  useEffectEvent: Av,
  useId: Hv,
  useImperativeHandle: Pv,
  useInsertionEffect: zv,
  useLayoutEffect: Bv,
  useMemo: Fv,
  useOptimistic: Vv,
  useReducer: Dv,
  useRef: Rv,
  useState: $g,
  useSyncExternalStore: jv,
  useTransition: Tv,
  version: Ov
}, Symbol.toStringTag, { value: "Module" }));
function Gv(t) {
  if (Object.prototype.hasOwnProperty.call(t, "__esModule")) return t;
  var y = t.default;
  if (typeof y == "function") {
    var d = function l() {
      return this instanceof l ? Reflect.construct(y, arguments, this.constructor) : y.apply(this, arguments);
    };
    d.prototype = y.prototype;
  } else d = {};
  return Object.defineProperty(d, "__esModule", { value: !0 }), Object.keys(t).forEach(function(l) {
    var M = Object.getOwnPropertyDescriptor(t, l);
    Object.defineProperty(d, l, M.get ? M : {
      enumerable: !0,
      get: function() {
        return t[l];
      }
    });
  }), d;
}
var e = {};
const Zv = /* @__PURE__ */ Gv(Uv);
/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Qg;
function Wv() {
  if (Qg) return e;
  Qg = 1;
  var t = Zv;
  const y = (u) => u.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), d = (...u) => u.filter((s, N2, Y2) => !!s && s.trim() !== "" && Y2.indexOf(s) === N2).join(" ").trim();
  var l = {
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
  const M = t.forwardRef(
    ({
      color: u = "currentColor",
      size: s = 24,
      strokeWidth: N2 = 2,
      absoluteStrokeWidth: Y2,
      className: Jg = "",
      children: _2,
      iconNode: av,
      ...tv
    }, cv) => t.createElement(
      "svg",
      {
        ref: cv,
        ...l,
        width: s,
        height: s,
        stroke: u,
        strokeWidth: Y2 ? Number(N2) * 24 / Number(s) : N2,
        className: d("lucide", Jg),
        ...tv
      },
      [
        ...av.map(([ov, hv]) => t.createElement(ov, hv)),
        ...Array.isArray(_2) ? _2 : [_2]
      ]
    )
  ), a = (u, s) => {
    const N2 = t.forwardRef(
      ({ className: Y2, ...Jg }, _2) => t.createElement(M, {
        ref: _2,
        iconNode: s,
        className: d(`lucide-${y(u)}`, Y2),
        ...Jg
      })
    );
    return N2.displayName = `${u}`, N2;
  }, K2 = a("AArrowDown", [
    ["path", { d: "M3.5 13h6", key: "p1my2r" }],
    ["path", { d: "m2 16 4.5-9 4.5 9", key: "ndf0b3" }],
    ["path", { d: "M18 7v9", key: "pknjwm" }],
    ["path", { d: "m14 12 4 4 4-4", key: "buelq4" }]
  ]), J2 = a("AArrowUp", [
    ["path", { d: "M3.5 13h6", key: "p1my2r" }],
    ["path", { d: "m2 16 4.5-9 4.5 9", key: "ndf0b3" }],
    ["path", { d: "M18 16V7", key: "ty0viw" }],
    ["path", { d: "m14 11 4-4 4 4", key: "1pu57t" }]
  ]), o = a("ALargeSmall", [
    ["path", { d: "M21 14h-5", key: "1vh23k" }],
    ["path", { d: "M16 16v-3.5a2.5 2.5 0 0 1 5 0V16", key: "1wh10o" }],
    ["path", { d: "M4.5 13h6", key: "dfilno" }],
    ["path", { d: "m3 16 4.5-9 4.5 9", key: "2dxa0e" }]
  ]), n = a("Accessibility", [
    ["circle", { cx: "16", cy: "4", r: "1", key: "1grugj" }],
    ["path", { d: "m18 19 1-7-6 1", key: "r0i19z" }],
    ["path", { d: "m5 8 3-3 5.5 3-2.36 3.5", key: "9ptxx2" }],
    ["path", { d: "M4.24 14.5a5 5 0 0 0 6.88 6", key: "10kmtu" }],
    ["path", { d: "M13.76 17.5a5 5 0 0 0-6.88-6", key: "2qq6rc" }]
  ]), Q2 = a("Activity", [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse"
      }
    ]
  ]), $2 = a("AirVent", [
    [
      "path",
      {
        d: "M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
        key: "larmp2"
      }
    ],
    ["path", { d: "M6 8h12", key: "6g4wlu" }],
    ["path", { d: "M18.3 17.7a2.5 2.5 0 0 1-3.16 3.83 2.53 2.53 0 0 1-1.14-2V12", key: "1bo8pg" }],
    ["path", { d: "M6.6 15.6A2 2 0 1 0 10 17v-5", key: "t9h90c" }]
  ]), ea = a("Airplay", [
    [
      "path",
      {
        d: "M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1",
        key: "ns4c3b"
      }
    ],
    ["path", { d: "m12 15 5 6H7Z", key: "14qnn2" }]
  ]), g = a("AlarmClockCheck", [
    ["circle", { cx: "12", cy: "13", r: "8", key: "3y4lt7" }],
    ["path", { d: "M5 3 2 6", key: "18tl5t" }],
    ["path", { d: "m22 6-3-3", key: "1opdir" }],
    ["path", { d: "M6.38 18.7 4 21", key: "17xu3x" }],
    ["path", { d: "M17.64 18.67 20 21", key: "kv2oe2" }],
    ["path", { d: "m9 13 2 2 4-4", key: "6343dt" }]
  ]), v = a("AlarmClockMinus", [
    ["circle", { cx: "12", cy: "13", r: "8", key: "3y4lt7" }],
    ["path", { d: "M5 3 2 6", key: "18tl5t" }],
    ["path", { d: "m22 6-3-3", key: "1opdir" }],
    ["path", { d: "M6.38 18.7 4 21", key: "17xu3x" }],
    ["path", { d: "M17.64 18.67 20 21", key: "kv2oe2" }],
    ["path", { d: "M9 13h6", key: "1uhe8q" }]
  ]), aa = a("AlarmClockOff", [
    ["path", { d: "M6.87 6.87a8 8 0 1 0 11.26 11.26", key: "3on8tj" }],
    ["path", { d: "M19.9 14.25a8 8 0 0 0-9.15-9.15", key: "15ghsc" }],
    ["path", { d: "m22 6-3-3", key: "1opdir" }],
    ["path", { d: "M6.26 18.67 4 21", key: "yzmioq" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M4 4 2 6", key: "1ycko6" }]
  ]), m = a("AlarmClockPlus", [
    ["circle", { cx: "12", cy: "13", r: "8", key: "3y4lt7" }],
    ["path", { d: "M5 3 2 6", key: "18tl5t" }],
    ["path", { d: "m22 6-3-3", key: "1opdir" }],
    ["path", { d: "M6.38 18.7 4 21", key: "17xu3x" }],
    ["path", { d: "M17.64 18.67 20 21", key: "kv2oe2" }],
    ["path", { d: "M12 10v6", key: "1bos4e" }],
    ["path", { d: "M9 13h6", key: "1uhe8q" }]
  ]), ta = a("AlarmClock", [
    ["circle", { cx: "12", cy: "13", r: "8", key: "3y4lt7" }],
    ["path", { d: "M12 9v4l2 2", key: "1c63tq" }],
    ["path", { d: "M5 3 2 6", key: "18tl5t" }],
    ["path", { d: "m22 6-3-3", key: "1opdir" }],
    ["path", { d: "M6.38 18.7 4 21", key: "17xu3x" }],
    ["path", { d: "M17.64 18.67 20 21", key: "kv2oe2" }]
  ]), ca = a("AlarmSmoke", [
    ["path", { d: "M11 21c0-2.5 2-2.5 2-5", key: "1sicvv" }],
    ["path", { d: "M16 21c0-2.5 2-2.5 2-5", key: "1o3eny" }],
    ["path", { d: "m19 8-.8 3a1.25 1.25 0 0 1-1.2 1H7a1.25 1.25 0 0 1-1.2-1L5 8", key: "1bvca4" }],
    [
      "path",
      { d: "M21 3a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z", key: "x3qr1j" }
    ],
    ["path", { d: "M6 21c0-2.5 2-2.5 2-5", key: "i3w1gp" }]
  ]), oa = a("Album", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["polyline", { points: "11 3 11 11 14 8 17 11 17 3", key: "1wcwz3" }]
  ]), ha = a("AlignCenterHorizontal", [
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
    ["path", { d: "M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4", key: "11f1s0" }],
    ["path", { d: "M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4", key: "t14dx9" }],
    ["path", { d: "M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1", key: "1w07xs" }],
    ["path", { d: "M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1", key: "1apec2" }]
  ]), ia = a("AlignCenterVertical", [
    ["path", { d: "M12 2v20", key: "t6zp3m" }],
    ["path", { d: "M8 10H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h4", key: "14d6g8" }],
    ["path", { d: "M16 10h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4", key: "1e2lrw" }],
    ["path", { d: "M8 20H7a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1", key: "1fkdwx" }],
    ["path", { d: "M16 14h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1", key: "1euafb" }]
  ]), da = a("AlignCenter", [
    ["path", { d: "M17 12H7", key: "16if0g" }],
    ["path", { d: "M19 18H5", key: "18s9l3" }],
    ["path", { d: "M21 6H3", key: "1jwq7v" }]
  ]), ra = a("AlignEndHorizontal", [
    ["rect", { width: "6", height: "16", x: "4", y: "2", rx: "2", key: "z5wdxg" }],
    ["rect", { width: "6", height: "9", x: "14", y: "9", rx: "2", key: "um7a8w" }],
    ["path", { d: "M22 22H2", key: "19qnx5" }]
  ]), na = a("AlignEndVertical", [
    ["rect", { width: "16", height: "6", x: "2", y: "4", rx: "2", key: "10wcwx" }],
    ["rect", { width: "9", height: "6", x: "9", y: "14", rx: "2", key: "4p5bwg" }],
    ["path", { d: "M22 22V2", key: "12ipfv" }]
  ]), ya = a("AlignHorizontalDistributeCenter", [
    ["rect", { width: "6", height: "14", x: "4", y: "5", rx: "2", key: "1wwnby" }],
    ["rect", { width: "6", height: "10", x: "14", y: "7", rx: "2", key: "1fe6j6" }],
    ["path", { d: "M17 22v-5", key: "4b6g73" }],
    ["path", { d: "M17 7V2", key: "hnrr36" }],
    ["path", { d: "M7 22v-3", key: "1r4jpn" }],
    ["path", { d: "M7 5V2", key: "liy1u9" }]
  ]), la = a("AlignHorizontalDistributeEnd", [
    ["rect", { width: "6", height: "14", x: "4", y: "5", rx: "2", key: "1wwnby" }],
    ["rect", { width: "6", height: "10", x: "14", y: "7", rx: "2", key: "1fe6j6" }],
    ["path", { d: "M10 2v20", key: "uyc634" }],
    ["path", { d: "M20 2v20", key: "1tx262" }]
  ]), ka = a("AlignHorizontalDistributeStart", [
    ["rect", { width: "6", height: "14", x: "4", y: "5", rx: "2", key: "1wwnby" }],
    ["rect", { width: "6", height: "10", x: "14", y: "7", rx: "2", key: "1fe6j6" }],
    ["path", { d: "M4 2v20", key: "gtpd5x" }],
    ["path", { d: "M14 2v20", key: "tg6bpw" }]
  ]), pa = a("AlignHorizontalJustifyCenter", [
    ["rect", { width: "6", height: "14", x: "2", y: "5", rx: "2", key: "dy24zr" }],
    ["rect", { width: "6", height: "10", x: "16", y: "7", rx: "2", key: "13zkjt" }],
    ["path", { d: "M12 2v20", key: "t6zp3m" }]
  ]), sa = a("AlignHorizontalJustifyEnd", [
    ["rect", { width: "6", height: "14", x: "2", y: "5", rx: "2", key: "dy24zr" }],
    ["rect", { width: "6", height: "10", x: "12", y: "7", rx: "2", key: "1ht384" }],
    ["path", { d: "M22 2v20", key: "40qfg1" }]
  ]), ua = a("AlignHorizontalJustifyStart", [
    ["rect", { width: "6", height: "14", x: "6", y: "5", rx: "2", key: "hsirpf" }],
    ["rect", { width: "6", height: "10", x: "16", y: "7", rx: "2", key: "13zkjt" }],
    ["path", { d: "M2 2v20", key: "1ivd8o" }]
  ]), Ma = a("AlignHorizontalSpaceAround", [
    ["rect", { width: "6", height: "10", x: "9", y: "7", rx: "2", key: "yn7j0q" }],
    ["path", { d: "M4 22V2", key: "tsjzd3" }],
    ["path", { d: "M20 22V2", key: "1bnhr8" }]
  ]), ga = a("AlignHorizontalSpaceBetween", [
    ["rect", { width: "6", height: "14", x: "3", y: "5", rx: "2", key: "j77dae" }],
    ["rect", { width: "6", height: "10", x: "15", y: "7", rx: "2", key: "bq30hj" }],
    ["path", { d: "M3 2v20", key: "1d2pfg" }],
    ["path", { d: "M21 2v20", key: "p059bm" }]
  ]), va = a("AlignJustify", [
    ["path", { d: "M3 12h18", key: "1i2n21" }],
    ["path", { d: "M3 18h18", key: "1h113x" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }]
  ]), ma = a("AlignLeft", [
    ["path", { d: "M15 12H3", key: "6jk70r" }],
    ["path", { d: "M17 18H3", key: "1amg6g" }],
    ["path", { d: "M21 6H3", key: "1jwq7v" }]
  ]), La = a("AlignRight", [
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M21 18H7", key: "1ygte8" }],
    ["path", { d: "M21 6H3", key: "1jwq7v" }]
  ]), xa = a("AlignStartHorizontal", [
    ["rect", { width: "6", height: "16", x: "4", y: "6", rx: "2", key: "1n4dg1" }],
    ["rect", { width: "6", height: "9", x: "14", y: "6", rx: "2", key: "17khns" }],
    ["path", { d: "M22 2H2", key: "fhrpnj" }]
  ]), Ca = a("AlignStartVertical", [
    ["rect", { width: "9", height: "6", x: "6", y: "14", rx: "2", key: "lpm2y7" }],
    ["rect", { width: "16", height: "6", x: "6", y: "4", rx: "2", key: "rdj6ps" }],
    ["path", { d: "M2 2v20", key: "1ivd8o" }]
  ]), wa = a("AlignVerticalDistributeCenter", [
    ["path", { d: "M22 17h-3", key: "1lwga1" }],
    ["path", { d: "M22 7h-5", key: "o2endc" }],
    ["path", { d: "M5 17H2", key: "1gx9xc" }],
    ["path", { d: "M7 7H2", key: "6bq26l" }],
    ["rect", { x: "5", y: "14", width: "14", height: "6", rx: "2", key: "1qrzuf" }],
    ["rect", { x: "7", y: "4", width: "10", height: "6", rx: "2", key: "we8e9z" }]
  ]), fa = a("AlignVerticalDistributeEnd", [
    ["rect", { width: "14", height: "6", x: "5", y: "14", rx: "2", key: "jmoj9s" }],
    ["rect", { width: "10", height: "6", x: "7", y: "4", rx: "2", key: "aza5on" }],
    ["path", { d: "M2 20h20", key: "owomy5" }],
    ["path", { d: "M2 10h20", key: "1ir3d8" }]
  ]), Sa = a("AlignVerticalDistributeStart", [
    ["rect", { width: "14", height: "6", x: "5", y: "14", rx: "2", key: "jmoj9s" }],
    ["rect", { width: "10", height: "6", x: "7", y: "4", rx: "2", key: "aza5on" }],
    ["path", { d: "M2 14h20", key: "myj16y" }],
    ["path", { d: "M2 4h20", key: "mda7wb" }]
  ]), Ia = a("AlignVerticalJustifyCenter", [
    ["rect", { width: "14", height: "6", x: "5", y: "16", rx: "2", key: "1i8z2d" }],
    ["rect", { width: "10", height: "6", x: "7", y: "2", rx: "2", key: "ypihtt" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]), qa = a("AlignVerticalJustifyEnd", [
    ["rect", { width: "14", height: "6", x: "5", y: "12", rx: "2", key: "4l4tp2" }],
    ["rect", { width: "10", height: "6", x: "7", y: "2", rx: "2", key: "ypihtt" }],
    ["path", { d: "M2 22h20", key: "272qi7" }]
  ]), ba = a("AlignVerticalJustifyStart", [
    ["rect", { width: "14", height: "6", x: "5", y: "16", rx: "2", key: "1i8z2d" }],
    ["rect", { width: "10", height: "6", x: "7", y: "6", rx: "2", key: "13squh" }],
    ["path", { d: "M2 2h20", key: "1ennik" }]
  ]), Aa = a("AlignVerticalSpaceAround", [
    ["rect", { width: "10", height: "6", x: "7", y: "9", rx: "2", key: "b1zbii" }],
    ["path", { d: "M22 20H2", key: "1p1f7z" }],
    ["path", { d: "M22 4H2", key: "1b7qnq" }]
  ]), Ha = a("AlignVerticalSpaceBetween", [
    ["rect", { width: "14", height: "6", x: "5", y: "15", rx: "2", key: "1w91an" }],
    ["rect", { width: "10", height: "6", x: "7", y: "3", rx: "2", key: "17wqzy" }],
    ["path", { d: "M2 21h20", key: "1nyx9w" }],
    ["path", { d: "M2 3h20", key: "91anmk" }]
  ]), Pa = a("Ambulance", [
    ["path", { d: "M10 10H6", key: "1bsnug" }],
    ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
    [
      "path",
      {
        d: "M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14",
        key: "lrkjwd"
      }
    ],
    ["path", { d: "M8 8v4", key: "1fwk8c" }],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
    ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
  ]), za = a("Ampersand", [
    [
      "path",
      {
        d: "M17.5 12c0 4.4-3.6 8-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13",
        key: "1o9ehi"
      }
    ],
    ["path", { d: "M16 12h3", key: "4uvgyw" }]
  ]), Ba = a("Ampersands", [
    [
      "path",
      {
        d: "M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5",
        key: "12lh1k"
      }
    ],
    [
      "path",
      {
        d: "M22 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5",
        key: "173c68"
      }
    ]
  ]), Fa = a("Amphora", [
    [
      "path",
      { d: "M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8", key: "1h8rid" }
    ],
    ["path", { d: "M10 5H8a2 2 0 0 0 0 4h.68", key: "3ezsi6" }],
    ["path", { d: "M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8", key: "yt6q09" }],
    ["path", { d: "M14 5h2a2 2 0 0 1 0 4h-.68", key: "8f95yk" }],
    ["path", { d: "M18 22H6", key: "mg6kv4" }],
    ["path", { d: "M9 2h6", key: "1jrp98" }]
  ]), Va = a("Anchor", [
    ["path", { d: "M12 22V8", key: "qkxhtm" }],
    ["path", { d: "M5 12H2a10 10 0 0 0 20 0h-3", key: "1hv3nh" }],
    ["circle", { cx: "12", cy: "5", r: "3", key: "rqqgnr" }]
  ]), Da = a("Angry", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M16 16s-1.5-2-4-2-4 2-4 2", key: "epbg0q" }],
    ["path", { d: "M7.5 8 10 9", key: "olxxln" }],
    ["path", { d: "m14 9 2.5-1", key: "1j6cij" }],
    ["path", { d: "M9 10h.01", key: "qbtxuw" }],
    ["path", { d: "M15 10h.01", key: "1qmjsl" }]
  ]), Ra = a("Annoyed", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M8 15h8", key: "45n4r" }],
    ["path", { d: "M8 9h2", key: "1g203m" }],
    ["path", { d: "M14 9h2", key: "116p9w" }]
  ]), ja = a("Antenna", [
    ["path", { d: "M2 12 7 2", key: "117k30" }],
    ["path", { d: "m7 12 5-10", key: "1tvx22" }],
    ["path", { d: "m12 12 5-10", key: "ev1o1a" }],
    ["path", { d: "m17 12 5-10", key: "1e4ti3" }],
    ["path", { d: "M4.5 7h15", key: "vlsxkz" }],
    ["path", { d: "M12 16v6", key: "c8a4gj" }]
  ]), Ta = a("Anvil", [
    ["path", { d: "M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4", key: "1hjpb6" }],
    [
      "path",
      { d: "M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z", key: "1qn45f" }
    ],
    ["path", { d: "M9 12v5", key: "3anwtq" }],
    ["path", { d: "M15 12v5", key: "5xh3zn" }],
    [
      "path",
      { d: "M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1", key: "1fi4x8" }
    ]
  ]), Oa = a("Aperture", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m14.31 8 5.74 9.94", key: "1y6ab4" }],
    ["path", { d: "M9.69 8h11.48", key: "1wxppr" }],
    ["path", { d: "m7.38 12 5.74-9.94", key: "1grp0k" }],
    ["path", { d: "M9.69 16 3.95 6.06", key: "libnyf" }],
    ["path", { d: "M14.31 16H2.83", key: "x5fava" }],
    ["path", { d: "m16.62 12-5.74 9.94", key: "1vwawt" }]
  ]), Ua = a("AppWindowMac", [
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
    ["path", { d: "M6 8h.01", key: "x9i8wu" }],
    ["path", { d: "M10 8h.01", key: "1r9ogq" }],
    ["path", { d: "M14 8h.01", key: "1primd" }]
  ]), Ga = a("AppWindow", [
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }],
    ["path", { d: "M10 4v4", key: "pp8u80" }],
    ["path", { d: "M2 8h20", key: "d11cs7" }],
    ["path", { d: "M6 4v4", key: "1svtjw" }]
  ]), Za = a("Apple", [
    [
      "path",
      {
        d: "M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z",
        key: "3s7exb"
      }
    ],
    ["path", { d: "M10 2c1 .5 2 2 2 5", key: "fcco2y" }]
  ]), Wa = a("ArchiveRestore", [
    ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
    ["path", { d: "M4 8v11a2 2 0 0 0 2 2h2", key: "tvwodi" }],
    ["path", { d: "M20 8v11a2 2 0 0 1-2 2h-2", key: "1gkqxj" }],
    ["path", { d: "m9 15 3-3 3 3", key: "1pd0qc" }],
    ["path", { d: "M12 12v9", key: "192myk" }]
  ]), Ea = a("ArchiveX", [
    ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
    ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
    ["path", { d: "m9.5 17 5-5", key: "nakeu6" }],
    ["path", { d: "m9.5 12 5 5", key: "1hccrj" }]
  ]), Xa = a("Archive", [
    ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
    ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
    ["path", { d: "M10 12h4", key: "a56b0p" }]
  ]), Na = a("Armchair", [
    ["path", { d: "M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3", key: "irtipd" }],
    [
      "path",
      {
        d: "M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",
        key: "1qyhux"
      }
    ],
    ["path", { d: "M5 18v2", key: "ppbyun" }],
    ["path", { d: "M19 18v2", key: "gy7782" }]
  ]), Ka = a("ArrowBigDownDash", [
    ["path", { d: "M15 5H9", key: "1tp3ed" }],
    ["path", { d: "M15 9v3h4l-7 7-7-7h4V9z", key: "ncdc4b" }]
  ]), Ja = a("ArrowBigDown", [
    ["path", { d: "M15 6v6h4l-7 7-7-7h4V6h6z", key: "1thax2" }]
  ]), Qa = a("ArrowBigLeftDash", [
    ["path", { d: "M19 15V9", key: "1hci5f" }],
    ["path", { d: "M15 15h-3v4l-7-7 7-7v4h3v6z", key: "16tjna" }]
  ]), Ya = a("ArrowBigLeft", [
    ["path", { d: "M18 15h-6v4l-7-7 7-7v4h6v6z", key: "lbrdak" }]
  ]), _a = a("ArrowBigRightDash", [
    ["path", { d: "M5 9v6", key: "158jrl" }],
    ["path", { d: "M9 9h3V5l7 7-7 7v-4H9V9z", key: "1sg2xn" }]
  ]), $a = a("ArrowBigRight", [
    ["path", { d: "M6 9h6V5l7 7-7 7v-4H6V9z", key: "7fvt9c" }]
  ]), e0 = a("ArrowBigUpDash", [
    ["path", { d: "M9 19h6", key: "456am0" }],
    ["path", { d: "M9 15v-3H5l7-7 7 7h-4v3H9z", key: "1r2uve" }]
  ]), a0 = a("ArrowBigUp", [
    ["path", { d: "M9 18v-6H5l7-7 7 7h-4v6H9z", key: "1x06kx" }]
  ]), t0 = a("ArrowDown01", [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["rect", { x: "15", y: "4", width: "4", height: "6", ry: "2", key: "1bwicg" }],
    ["path", { d: "M17 20v-6h-2", key: "1qp1so" }],
    ["path", { d: "M15 20h4", key: "1j968p" }]
  ]), c0 = a("ArrowDown10", [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "M17 10V4h-2", key: "zcsr5x" }],
    ["path", { d: "M15 10h4", key: "id2lce" }],
    ["rect", { x: "15", y: "14", width: "4", height: "6", ry: "2", key: "33xykx" }]
  ]), L = a("ArrowDownAZ", [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "M20 8h-5", key: "1vsyxs" }],
    ["path", { d: "M15 10V6.5a2.5 2.5 0 0 1 5 0V10", key: "ag13bf" }],
    ["path", { d: "M15 14h5l-5 6h5", key: "ur5jdg" }]
  ]), o0 = a("ArrowDownFromLine", [
    ["path", { d: "M19 3H5", key: "1236rx" }],
    ["path", { d: "M12 21V7", key: "gj6g52" }],
    ["path", { d: "m6 15 6 6 6-6", key: "h15q88" }]
  ]), h0 = a("ArrowDownLeft", [
    ["path", { d: "M17 7 7 17", key: "15tmo1" }],
    ["path", { d: "M17 17H7V7", key: "1org7z" }]
  ]), i0 = a("ArrowDownNarrowWide", [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "M11 4h4", key: "6d7r33" }],
    ["path", { d: "M11 8h7", key: "djye34" }],
    ["path", { d: "M11 12h10", key: "1438ji" }]
  ]), d0 = a("ArrowDownRight", [
    ["path", { d: "m7 7 10 10", key: "1fmybs" }],
    ["path", { d: "M17 7v10H7", key: "6fjiku" }]
  ]), r0 = a("ArrowDownToDot", [
    ["path", { d: "M12 2v14", key: "jyx4ut" }],
    ["path", { d: "m19 9-7 7-7-7", key: "1oe3oy" }],
    ["circle", { cx: "12", cy: "21", r: "1", key: "o0uj5v" }]
  ]), n0 = a("ArrowDownToLine", [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]), y0 = a("ArrowDownUp", [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "m21 8-4-4-4 4", key: "1c9v7m" }],
    ["path", { d: "M17 4v16", key: "7dpous" }]
  ]), x = a("ArrowDownWideNarrow", [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 20V4", key: "1yoxec" }],
    ["path", { d: "M11 4h10", key: "1w87gc" }],
    ["path", { d: "M11 8h7", key: "djye34" }],
    ["path", { d: "M11 12h4", key: "q8tih4" }]
  ]), C = a("ArrowDownZA", [
    ["path", { d: "m3 16 4 4 4-4", key: "1co6wj" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }],
    ["path", { d: "M15 4h5l-5 6h5", key: "8asdl1" }],
    ["path", { d: "M15 20v-3.5a2.5 2.5 0 0 1 5 0V20", key: "r6l5cz" }],
    ["path", { d: "M20 18h-5", key: "18j1r2" }]
  ]), l0 = a("ArrowDown", [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]), k0 = a("ArrowLeftFromLine", [
    ["path", { d: "m9 6-6 6 6 6", key: "7v63n9" }],
    ["path", { d: "M3 12h14", key: "13k4hi" }],
    ["path", { d: "M21 19V5", key: "b4bplr" }]
  ]), p0 = a("ArrowLeftRight", [
    ["path", { d: "M8 3 4 7l4 4", key: "9rb6wj" }],
    ["path", { d: "M4 7h16", key: "6tx8e3" }],
    ["path", { d: "m16 21 4-4-4-4", key: "siv7j2" }],
    ["path", { d: "M20 17H4", key: "h6l3hr" }]
  ]), s0 = a("ArrowLeftToLine", [
    ["path", { d: "M3 19V5", key: "rwsyhb" }],
    ["path", { d: "m13 6-6 6 6 6", key: "1yhaz7" }],
    ["path", { d: "M7 12h14", key: "uoisry" }]
  ]), u0 = a("ArrowLeft", [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]), M0 = a("ArrowRightFromLine", [
    ["path", { d: "M3 5v14", key: "1nt18q" }],
    ["path", { d: "M21 12H7", key: "13ipq5" }],
    ["path", { d: "m15 18 6-6-6-6", key: "6tx3qv" }]
  ]), g0 = a("ArrowRightLeft", [
    ["path", { d: "m16 3 4 4-4 4", key: "1x1c3m" }],
    ["path", { d: "M20 7H4", key: "zbl0bi" }],
    ["path", { d: "m8 21-4-4 4-4", key: "h9nckh" }],
    ["path", { d: "M4 17h16", key: "g4d7ey" }]
  ]), v0 = a("ArrowRightToLine", [
    ["path", { d: "M17 12H3", key: "8awo09" }],
    ["path", { d: "m11 18 6-6-6-6", key: "8c2y43" }],
    ["path", { d: "M21 5v14", key: "nzette" }]
  ]), m0 = a("ArrowRight", [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]), L0 = a("ArrowUp01", [
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }],
    ["rect", { x: "15", y: "4", width: "4", height: "6", ry: "2", key: "1bwicg" }],
    ["path", { d: "M17 20v-6h-2", key: "1qp1so" }],
    ["path", { d: "M15 20h4", key: "1j968p" }]
  ]), x0 = a("ArrowUp10", [
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }],
    ["path", { d: "M17 10V4h-2", key: "zcsr5x" }],
    ["path", { d: "M15 10h4", key: "id2lce" }],
    ["rect", { x: "15", y: "14", width: "4", height: "6", ry: "2", key: "33xykx" }]
  ]), w = a("ArrowUpAZ", [
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }],
    ["path", { d: "M20 8h-5", key: "1vsyxs" }],
    ["path", { d: "M15 10V6.5a2.5 2.5 0 0 1 5 0V10", key: "ag13bf" }],
    ["path", { d: "M15 14h5l-5 6h5", key: "ur5jdg" }]
  ]), C0 = a("ArrowUpDown", [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]), w0 = a("ArrowUpFromDot", [
    ["path", { d: "m5 9 7-7 7 7", key: "1hw5ic" }],
    ["path", { d: "M12 16V2", key: "ywoabb" }],
    ["circle", { cx: "12", cy: "21", r: "1", key: "o0uj5v" }]
  ]), f0 = a("ArrowUpFromLine", [
    ["path", { d: "m18 9-6-6-6 6", key: "kcunyi" }],
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]), S0 = a("ArrowUpLeft", [
    ["path", { d: "M7 17V7h10", key: "11bw93" }],
    ["path", { d: "M17 17 7 7", key: "2786uv" }]
  ]), f = a("ArrowUpNarrowWide", [
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }],
    ["path", { d: "M11 12h4", key: "q8tih4" }],
    ["path", { d: "M11 16h7", key: "uosisv" }],
    ["path", { d: "M11 20h10", key: "jvxblo" }]
  ]), I0 = a("ArrowUpRight", [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ]), q0 = a("ArrowUpToLine", [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]), b0 = a("ArrowUpWideNarrow", [
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }],
    ["path", { d: "M11 12h10", key: "1438ji" }],
    ["path", { d: "M11 16h7", key: "uosisv" }],
    ["path", { d: "M11 20h4", key: "1krc32" }]
  ]), S = a("ArrowUpZA", [
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }],
    ["path", { d: "M15 4h5l-5 6h5", key: "8asdl1" }],
    ["path", { d: "M15 20v-3.5a2.5 2.5 0 0 1 5 0V20", key: "r6l5cz" }],
    ["path", { d: "M20 18h-5", key: "18j1r2" }]
  ]), A0 = a("ArrowUp", [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]), H0 = a("ArrowsUpFromLine", [
    ["path", { d: "m4 6 3-3 3 3", key: "9aidw8" }],
    ["path", { d: "M7 17V3", key: "19qxw1" }],
    ["path", { d: "m14 6 3-3 3 3", key: "6iy689" }],
    ["path", { d: "M17 17V3", key: "o0fmgi" }],
    ["path", { d: "M4 21h16", key: "1h09gz" }]
  ]), P0 = a("Asterisk", [
    ["path", { d: "M12 6v12", key: "1vza4d" }],
    ["path", { d: "M17.196 9 6.804 15", key: "1ah31z" }],
    ["path", { d: "m6.804 9 10.392 6", key: "1b6pxd" }]
  ]), z0 = a("AtSign", [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", key: "7n84p3" }]
  ]), B0 = a("Atom", [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    [
      "path",
      {
        d: "M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",
        key: "1l2ple"
      }
    ],
    [
      "path",
      {
        d: "M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",
        key: "1wam0m"
      }
    ]
  ]), F0 = a("AudioLines", [
    ["path", { d: "M2 10v3", key: "1fnikh" }],
    ["path", { d: "M6 6v11", key: "11sgs0" }],
    ["path", { d: "M10 3v18", key: "yhl04a" }],
    ["path", { d: "M14 8v7", key: "3a1oy3" }],
    ["path", { d: "M18 5v13", key: "123xd1" }],
    ["path", { d: "M22 10v3", key: "154ddg" }]
  ]), V0 = a("AudioWaveform", [
    [
      "path",
      {
        d: "M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2",
        key: "57tc96"
      }
    ]
  ]), D0 = a("Award", [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv"
      }
    ],
    ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
  ]), R0 = a("Axe", [
    ["path", { d: "m14 12-8.5 8.5a2.12 2.12 0 1 1-3-3L11 9", key: "csbz4o" }],
    ["path", { d: "M15 13 9 7l4-4 6 6h3a8 8 0 0 1-7 7z", key: "113wfo" }]
  ]), I = a("Axis3d", [
    ["path", { d: "M4 4v16h16", key: "1s015l" }],
    ["path", { d: "m4 20 7-7", key: "17qe9y" }]
  ]), j0 = a("Baby", [
    ["path", { d: "M9 12h.01", key: "157uk2" }],
    ["path", { d: "M15 12h.01", key: "1k8ypt" }],
    ["path", { d: "M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5", key: "1u7htd" }],
    [
      "path",
      {
        d: "M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",
        key: "5yv0yz"
      }
    ]
  ]), T0 = a("Backpack", [
    [
      "path",
      { d: "M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z", key: "1ol0lm" }
    ],
    ["path", { d: "M8 10h8", key: "c7uz4u" }],
    ["path", { d: "M8 18h8", key: "1no2b1" }],
    ["path", { d: "M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6", key: "1fr6do" }],
    ["path", { d: "M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2", key: "donm21" }]
  ]), O0 = a("BadgeAlert", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ]), U0 = a("BadgeCent", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "M12 7v10", key: "jspqdw" }],
    ["path", { d: "M15.4 10a4 4 0 1 0 0 4", key: "2eqtx8" }]
  ]), q = a("BadgeCheck", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]), G0 = a("BadgeDollarSign", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
    ["path", { d: "M12 18V6", key: "zqpxq5" }]
  ]), Z0 = a("BadgeEuro", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "M7 12h5", key: "gblrwe" }],
    ["path", { d: "M15 9.4a4 4 0 1 0 0 5.2", key: "1makmb" }]
  ]), W0 = a("BadgeHelp", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
    ["line", { x1: "12", x2: "12.01", y1: "17", y2: "17", key: "io3f8k" }]
  ]), E0 = a("BadgeIndianRupee", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "M8 8h8", key: "1bis0t" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["path", { d: "m13 17-5-1h1a4 4 0 0 0 0-8", key: "nu2bwa" }]
  ]), X0 = a("BadgeInfo", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["line", { x1: "12", x2: "12", y1: "16", y2: "12", key: "1y1yb1" }],
    ["line", { x1: "12", x2: "12.01", y1: "8", y2: "8", key: "110wyk" }]
  ]), N0 = a("BadgeJapaneseYen", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "m9 8 3 3v7", key: "17yadx" }],
    ["path", { d: "m12 11 3-3", key: "p4cfq1" }],
    ["path", { d: "M9 12h6", key: "1c52cq" }],
    ["path", { d: "M9 16h6", key: "8wimt3" }]
  ]), K0 = a("BadgeMinus", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
  ]), J0 = a("BadgePercent", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "M9 9h.01", key: "1q5me6" }],
    ["path", { d: "M15 15h.01", key: "lqbp3k" }]
  ]), Q0 = a("BadgePlus", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "16", key: "10p56q" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
  ]), Y0 = a("BadgePoundSterling", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "M8 12h4", key: "qz6y1c" }],
    ["path", { d: "M10 16V9.5a2.5 2.5 0 0 1 5 0", key: "3mlbjk" }],
    ["path", { d: "M8 16h7", key: "sbedsn" }]
  ]), _0 = a("BadgeRussianRuble", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "M9 16h5", key: "1syiyw" }],
    ["path", { d: "M9 12h5a2 2 0 1 0 0-4h-3v9", key: "1ge9c1" }]
  ]), $0 = a("BadgeSwissFranc", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["path", { d: "M11 17V8h4", key: "1bfq6y" }],
    ["path", { d: "M11 12h3", key: "2eqnfz" }],
    ["path", { d: "M9 16h4", key: "1skf3a" }]
  ]), et = a("BadgeX", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ],
    ["line", { x1: "15", x2: "9", y1: "9", y2: "15", key: "f7djnv" }],
    ["line", { x1: "9", x2: "15", y1: "9", y2: "15", key: "1shsy8" }]
  ]), at = a("Badge", [
    [
      "path",
      {
        d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
        key: "3c2336"
      }
    ]
  ]), tt = a("BaggageClaim", [
    ["path", { d: "M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2", key: "4irg2o" }],
    ["path", { d: "M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10", key: "14fcyx" }],
    ["rect", { width: "13", height: "8", x: "8", y: "6", rx: "1", key: "o6oiis" }],
    ["circle", { cx: "18", cy: "20", r: "2", key: "t9985n" }],
    ["circle", { cx: "9", cy: "20", r: "2", key: "e5v82j" }]
  ]), ct = a("Ban", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
  ]), ot = a("Banana", [
    ["path", { d: "M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5", key: "1cscit" }],
    [
      "path",
      {
        d: "M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11Z",
        key: "1y1nbv"
      }
    ]
  ]), ht = a("Bandage", [
    ["path", { d: "M10 10.01h.01", key: "1e9xi7" }],
    ["path", { d: "M10 14.01h.01", key: "ac23bv" }],
    ["path", { d: "M14 10.01h.01", key: "2wfrvf" }],
    ["path", { d: "M14 14.01h.01", key: "8tw8yn" }],
    ["path", { d: "M18 6v11.5", key: "dkbidh" }],
    ["path", { d: "M6 6v12", key: "vkc79e" }],
    ["rect", { x: "2", y: "6", width: "20", height: "12", rx: "2", key: "1wpnh2" }]
  ]), it = a("Banknote", [
    ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
  ]), dt = a("Barcode", [
    ["path", { d: "M3 5v14", key: "1nt18q" }],
    ["path", { d: "M8 5v14", key: "1ybrkv" }],
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "M17 5v14", key: "ycjyhj" }],
    ["path", { d: "M21 5v14", key: "nzette" }]
  ]), rt = a("Baseline", [
    ["path", { d: "M4 20h16", key: "14thso" }],
    ["path", { d: "m6 16 6-12 6 12", key: "1b4byz" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }]
  ]), nt = a("Bath", [
    ["path", { d: "M10 4 8 6", key: "1rru8s" }],
    ["path", { d: "M17 19v2", key: "ts1sot" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
    ["path", { d: "M7 19v2", key: "12npes" }],
    [
      "path",
      {
        d: "M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",
        key: "14ym8i"
      }
    ]
  ]), yt = a("BatteryCharging", [
    ["path", { d: "M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2", key: "1sdynx" }],
    ["path", { d: "M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1", key: "1gkd3k" }],
    ["path", { d: "m11 7-3 5h4l-3 5", key: "b4a64w" }],
    ["line", { x1: "22", x2: "22", y1: "11", y2: "13", key: "4dh1rd" }]
  ]), lt = a("BatteryFull", [
    ["rect", { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2", key: "1w10f2" }],
    ["line", { x1: "22", x2: "22", y1: "11", y2: "13", key: "4dh1rd" }],
    ["line", { x1: "6", x2: "6", y1: "11", y2: "13", key: "1wd6dw" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "13", key: "haxvl5" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "13", key: "c6fn6x" }]
  ]), kt = a("BatteryLow", [
    ["rect", { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2", key: "1w10f2" }],
    ["line", { x1: "22", x2: "22", y1: "11", y2: "13", key: "4dh1rd" }],
    ["line", { x1: "6", x2: "6", y1: "11", y2: "13", key: "1wd6dw" }]
  ]), pt = a("BatteryMedium", [
    ["rect", { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2", key: "1w10f2" }],
    ["line", { x1: "22", x2: "22", y1: "11", y2: "13", key: "4dh1rd" }],
    ["line", { x1: "6", x2: "6", y1: "11", y2: "13", key: "1wd6dw" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "13", key: "haxvl5" }]
  ]), st = a("BatteryWarning", [
    ["path", { d: "M10 17h.01", key: "nbq80n" }],
    ["path", { d: "M10 7v6", key: "nne03l" }],
    ["path", { d: "M14 7h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2", key: "1x5o8m" }],
    ["path", { d: "M22 11v2", key: "1wo06k" }],
    ["path", { d: "M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "1mdjgh" }]
  ]), ut = a("Battery", [
    ["rect", { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2", key: "1w10f2" }],
    ["line", { x1: "22", x2: "22", y1: "11", y2: "13", key: "4dh1rd" }]
  ]), Mt = a("Beaker", [
    ["path", { d: "M4.5 3h15", key: "c7n0jr" }],
    ["path", { d: "M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3", key: "m1uhx7" }],
    ["path", { d: "M6 14h12", key: "4cwo0f" }]
  ]), gt = a("BeanOff", [
    [
      "path",
      {
        d: "M9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22a13.96 13.96 0 0 0 9.9-4.1",
        key: "bq3udt"
      }
    ],
    ["path", { d: "M10.75 5.093A6 6 0 0 1 22 8c0 2.411-.61 4.68-1.683 6.66", key: "17ccse" }],
    [
      "path",
      {
        d: "M5.341 10.62a4 4 0 0 0 6.487 1.208M10.62 5.341a4.015 4.015 0 0 1 2.039 2.04",
        key: "18zqgq"
      }
    ],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), vt = a("Bean", [
    [
      "path",
      {
        d: "M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z",
        key: "1tvzk7"
      }
    ],
    ["path", { d: "M5.341 10.62a4 4 0 1 0 5.279-5.28", key: "2cyri2" }]
  ]), mt = a("BedDouble", [
    ["path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8", key: "1k78r4" }],
    ["path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4", key: "fb3tl2" }],
    ["path", { d: "M12 4v6", key: "1dcgq2" }],
    ["path", { d: "M2 18h20", key: "ajqnye" }]
  ]), Lt = a("BedSingle", [
    ["path", { d: "M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8", key: "1wm6mi" }],
    ["path", { d: "M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4", key: "4k93s5" }],
    ["path", { d: "M3 18h18", key: "1h113x" }]
  ]), xt = a("Bed", [
    ["path", { d: "M2 4v16", key: "vw9hq8" }],
    ["path", { d: "M2 8h18a2 2 0 0 1 2 2v10", key: "1dgv2r" }],
    ["path", { d: "M2 17h20", key: "18nfp3" }],
    ["path", { d: "M6 8v9", key: "1yriud" }]
  ]), Ct = a("Beef", [
    ["circle", { cx: "12.5", cy: "8.5", r: "2.5", key: "9738u8" }],
    [
      "path",
      {
        d: "M12.5 2a6.5 6.5 0 0 0-6.22 4.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3A6.5 6.5 0 0 0 12.5 2Z",
        key: "o0f6za"
      }
    ],
    [
      "path",
      {
        d: "m18.5 6 2.19 4.5a6.48 6.48 0 0 1 .31 2 6.49 6.49 0 0 1-2.6 5.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5",
        key: "k7p6i0"
      }
    ]
  ]), wt = a("BeerOff", [
    ["path", { d: "M13 13v5", key: "igwfh0" }],
    ["path", { d: "M17 11.47V8", key: "16yw0g" }],
    ["path", { d: "M17 11h1a3 3 0 0 1 2.745 4.211", key: "1xbt65" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3", key: "c55o3e" }],
    [
      "path",
      { d: "M7.536 7.535C6.766 7.649 6.154 8 5.5 8a2.5 2.5 0 0 1-1.768-4.268", key: "1ydug7" }
    ],
    [
      "path",
      {
        d: "M8.727 3.204C9.306 2.767 9.885 2 11 2c1.56 0 2 1.5 3 1.5s1.72-.5 2.5-.5a1 1 0 1 1 0 5c-.78 0-1.5-.5-2.5-.5a3.149 3.149 0 0 0-.842.12",
        key: "q81o7q"
      }
    ],
    ["path", { d: "M9 14.6V18", key: "20ek98" }]
  ]), ft = a("Beer", [
    ["path", { d: "M17 11h1a3 3 0 0 1 0 6h-1", key: "1yp76v" }],
    ["path", { d: "M9 12v6", key: "1u1cab" }],
    ["path", { d: "M13 12v6", key: "1sugkk" }],
    [
      "path",
      {
        d: "M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z",
        key: "1510fo"
      }
    ],
    ["path", { d: "M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8", key: "19jb7n" }]
  ]), St = a("BellDot", [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M13.916 2.314A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.74 7.327A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673 9 9 0 0 1-.585-.665",
        key: "1tip0g"
      }
    ],
    ["circle", { cx: "18", cy: "8", r: "3", key: "1g0gzu" }]
  ]), It = a("BellElectric", [
    ["path", { d: "M18.8 4A6.3 8.7 0 0 1 20 9", key: "xve1fh" }],
    ["path", { d: "M9 9h.01", key: "1q5me6" }],
    ["circle", { cx: "9", cy: "9", r: "7", key: "p2h5vp" }],
    ["rect", { width: "10", height: "6", x: "4", y: "16", rx: "2", key: "17f3te" }],
    ["path", { d: "M14 19c3 0 4.6-1.6 4.6-1.6", key: "n7odp6" }],
    ["circle", { cx: "20", cy: "16", r: "2", key: "1v9bxh" }]
  ]), qt = a("BellMinus", [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    ["path", { d: "M15 8h6", key: "8ybuxh" }],
    [
      "path",
      {
        d: "M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12",
        key: "bdwj86"
      }
    ]
  ]), bt = a("BellOff", [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
        key: "178tsu"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05", key: "1hqiys" }]
  ]), At = a("BellPlus", [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    ["path", { d: "M15 8h6", key: "8ybuxh" }],
    ["path", { d: "M18 5v6", key: "g5ayrv" }],
    [
      "path",
      {
        d: "M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332",
        key: "1abcvy"
      }
    ]
  ]), Ht = a("BellRing", [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    ["path", { d: "M22 8c0-2.3-.8-4.3-2-6", key: "5bb3ad" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi"
      }
    ],
    ["path", { d: "M4 2C2.8 3.7 2 5.7 2 8", key: "tap9e0" }]
  ]), Pt = a("Bell", [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi"
      }
    ]
  ]), b = a("BetweenHorizontalEnd", [
    ["rect", { width: "13", height: "7", x: "3", y: "3", rx: "1", key: "11xb64" }],
    ["path", { d: "m22 15-3-3 3-3", key: "26chmm" }],
    ["rect", { width: "13", height: "7", x: "3", y: "14", rx: "1", key: "k6ky7n" }]
  ]), A = a("BetweenHorizontalStart", [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ]), zt = a("BetweenVerticalEnd", [
    ["rect", { width: "7", height: "13", x: "3", y: "3", rx: "1", key: "1fdu0f" }],
    ["path", { d: "m9 22 3-3 3 3", key: "17z65a" }],
    ["rect", { width: "7", height: "13", x: "14", y: "3", rx: "1", key: "1squn4" }]
  ]), Bt = a("BetweenVerticalStart", [
    ["rect", { width: "7", height: "13", x: "3", y: "8", rx: "1", key: "1fjrkv" }],
    ["path", { d: "m15 2-3 3-3-3", key: "1uh6eb" }],
    ["rect", { width: "7", height: "13", x: "14", y: "8", rx: "1", key: "w3fjg8" }]
  ]), Ft = a("BicepsFlexed", [
    [
      "path",
      {
        d: "M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1",
        key: "1pmlyh"
      }
    ],
    ["path", { d: "M15 14a5 5 0 0 0-7.584 2", key: "5rb254" }],
    ["path", { d: "M9.964 6.825C8.019 7.977 9.5 13 8 15", key: "kbvsx9" }]
  ]), Vt = a("Bike", [
    ["circle", { cx: "18.5", cy: "17.5", r: "3.5", key: "15x4ox" }],
    ["circle", { cx: "5.5", cy: "17.5", r: "3.5", key: "1noe27" }],
    ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
    ["path", { d: "M12 17.5V14l-3-3 4-3 2 3h2", key: "1npguv" }]
  ]), Dt = a("Binary", [
    ["rect", { x: "14", y: "14", width: "4", height: "6", rx: "2", key: "p02svl" }],
    ["rect", { x: "6", y: "4", width: "4", height: "6", rx: "2", key: "xm4xkj" }],
    ["path", { d: "M6 20h4", key: "1i6q5t" }],
    ["path", { d: "M14 10h4", key: "ru81e7" }],
    ["path", { d: "M6 14h2v6", key: "16z9wg" }],
    ["path", { d: "M14 4h2v6", key: "1idq9u" }]
  ]), Rt = a("Binoculars", [
    ["path", { d: "M10 10h4", key: "tcdvrf" }],
    ["path", { d: "M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3", key: "3apit1" }],
    [
      "path",
      {
        d: "M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z",
        key: "rhpgnw"
      }
    ],
    ["path", { d: "M 22 16 L 2 16", key: "14lkq7" }],
    [
      "path",
      {
        d: "M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z",
        key: "104b3k"
      }
    ],
    ["path", { d: "M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3", key: "14fczp" }]
  ]), jt = a("Biohazard", [
    ["circle", { cx: "12", cy: "11.9", r: "2", key: "e8h31w" }],
    ["path", { d: "M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6", key: "17bolr" }],
    ["path", { d: "m8.9 10.1 1.4.8", key: "15ezny" }],
    ["path", { d: "M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5", key: "wtwa5u" }],
    ["path", { d: "m15.1 10.1-1.4.8", key: "1r0b28" }],
    ["path", { d: "M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2", key: "m7qszh" }],
    ["path", { d: "M12 13.9v1.6", key: "zfyyim" }],
    ["path", { d: "M13.5 5.4c-1-.2-2-.2-3 0", key: "1bi9q0" }],
    ["path", { d: "M17 16.4c.7-.7 1.2-1.6 1.5-2.5", key: "1rhjqw" }],
    ["path", { d: "M5.5 13.9c.3.9.8 1.8 1.5 2.5", key: "8gsud3" }]
  ]), Tt = a("Bird", [
    ["path", { d: "M16 7h.01", key: "1kdx03" }],
    ["path", { d: "M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20", key: "oj1oa8" }],
    ["path", { d: "m20 7 2 .5-2 .5", key: "12nv4d" }],
    ["path", { d: "M10 18v3", key: "1yea0a" }],
    ["path", { d: "M14 17.75V21", key: "1pymcb" }],
    ["path", { d: "M7 18a6 6 0 0 0 3.84-10.61", key: "1npnn0" }]
  ]), Ot = a("Bitcoin", [
    [
      "path",
      {
        d: "M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727",
        key: "yr8idg"
      }
    ]
  ]), Ut = a("Blend", [
    ["circle", { cx: "9", cy: "9", r: "7", key: "p2h5vp" }],
    ["circle", { cx: "15", cy: "15", r: "7", key: "19ennj" }]
  ]), Gt = a("Blinds", [
    ["path", { d: "M3 3h18", key: "o7r712" }],
    ["path", { d: "M20 7H8", key: "gd2fo2" }],
    ["path", { d: "M20 11H8", key: "1ynp89" }],
    ["path", { d: "M10 19h10", key: "19hjk5" }],
    ["path", { d: "M8 15h12", key: "1yqzne" }],
    ["path", { d: "M4 3v14", key: "fggqzn" }],
    ["circle", { cx: "4", cy: "19", r: "2", key: "p3m9r0" }]
  ]), Zt = a("Blocks", [
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    [
      "path",
      {
        d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3",
        key: "1fpvtg"
      }
    ]
  ]), Wt = a("BluetoothConnected", [
    ["path", { d: "m7 7 10 10-5 5V2l5 5L7 17", key: "1q5490" }],
    ["line", { x1: "18", x2: "21", y1: "12", y2: "12", key: "1rsjjs" }],
    ["line", { x1: "3", x2: "6", y1: "12", y2: "12", key: "11yl8c" }]
  ]), Et = a("BluetoothOff", [
    ["path", { d: "m17 17-5 5V12l-5 5", key: "v5aci6" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M14.5 9.5 17 7l-5-5v4.5", key: "1kddfz" }]
  ]), Xt = a("BluetoothSearching", [
    ["path", { d: "m7 7 10 10-5 5V2l5 5L7 17", key: "1q5490" }],
    ["path", { d: "M20.83 14.83a4 4 0 0 0 0-5.66", key: "k8tn1j" }],
    ["path", { d: "M18 12h.01", key: "yjnet6" }]
  ]), Nt = a("Bluetooth", [
    ["path", { d: "m7 7 10 10-5 5V2l5 5L7 17", key: "1q5490" }]
  ]), Kt = a("Bold", [
    [
      "path",
      { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8", key: "mg9rjx" }
    ]
  ]), Jt = a("Bolt", [
    [
      "path",
      {
        d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
        key: "yt0hxn"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }]
  ]), Qt = a("Bomb", [
    ["circle", { cx: "11", cy: "13", r: "9", key: "hd149" }],
    [
      "path",
      {
        d: "M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95",
        key: "jp4j1b"
      }
    ],
    ["path", { d: "m22 2-1.5 1.5", key: "ay92ug" }]
  ]), Yt = a("Bone", [
    [
      "path",
      {
        d: "M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z",
        key: "w610uw"
      }
    ]
  ]), _t = a("BookA", [
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "m8 13 4-7 4 7", key: "4rari8" }],
    ["path", { d: "M9.1 11h5.7", key: "1gkovt" }]
  ]), $t = a("BookAudio", [
    ["path", { d: "M12 6v7", key: "1f6ttz" }],
    ["path", { d: "M16 8v3", key: "gejaml" }],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "M8 8v3", key: "1qzp49" }]
  ]), ec = a("BookCheck", [
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "m9 9.5 2 2 4-4", key: "1dth82" }]
  ]), ac = a("BookCopy", [
    ["path", { d: "M2 16V4a2 2 0 0 1 2-2h11", key: "spzkk5" }],
    [
      "path",
      {
        d: "M22 18H11a2 2 0 1 0 0 4h10.5a.5.5 0 0 0 .5-.5v-15a.5.5 0 0 0-.5-.5H11a2 2 0 0 0-2 2v12",
        key: "1wz07i"
      }
    ],
    ["path", { d: "M5 14H4a2 2 0 1 0 0 4h1", key: "16gqf9" }]
  ]), H = a("BookDashed", [
    ["path", { d: "M12 17h1.5", key: "1gkc67" }],
    ["path", { d: "M12 22h1.5", key: "1my7sn" }],
    ["path", { d: "M12 2h1.5", key: "19tvb7" }],
    ["path", { d: "M17.5 22H19a1 1 0 0 0 1-1", key: "10akbh" }],
    ["path", { d: "M17.5 2H19a1 1 0 0 1 1 1v1.5", key: "1vrfjs" }],
    ["path", { d: "M20 14v3h-2.5", key: "1naeju" }],
    ["path", { d: "M20 8.5V10", key: "1ctpfu" }],
    ["path", { d: "M4 10V8.5", key: "1o3zg5" }],
    ["path", { d: "M4 19.5V14", key: "ob81pf" }],
    ["path", { d: "M4 4.5A2.5 2.5 0 0 1 6.5 2H8", key: "s8vcyb" }],
    ["path", { d: "M8 22H6.5a1 1 0 0 1 0-5H8", key: "1cu73q" }]
  ]), tc = a("BookDown", [
    ["path", { d: "M12 13V7", key: "h0r20n" }],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "m9 10 3 3 3-3", key: "zt5b4y" }]
  ]), cc = a("BookHeadphones", [
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "M8 12v-2a4 4 0 0 1 8 0v2", key: "1vsqkj" }],
    ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
    ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }]
  ]), oc = a("BookHeart", [
    [
      "path",
      {
        d: "M16 8.2A2.22 2.22 0 0 0 13.8 6c-.8 0-1.4.3-1.8.9-.4-.6-1-.9-1.8-.9A2.22 2.22 0 0 0 8 8.2c0 .6.3 1.2.7 1.6A226.652 226.652 0 0 0 12 13a404 404 0 0 0 3.3-3.1 2.413 2.413 0 0 0 .7-1.7",
        key: "1t75a8"
      }
    ],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ]
  ]), hc = a("BookImage", [
    ["path", { d: "m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17", key: "q6ojf0" }],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["circle", { cx: "10", cy: "8", r: "2", key: "2qkj4p" }]
  ]), ic = a("BookKey", [
    ["path", { d: "m19 3 1 1", key: "ze14oc" }],
    ["path", { d: "m20 2-4.5 4.5", key: "1sppr8" }],
    ["path", { d: "M20 8v13a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20", key: "1ocbpn" }],
    ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H14", key: "1gfsgw" }],
    ["circle", { cx: "14", cy: "8", r: "2", key: "u49eql" }]
  ]), dc = a("BookLock", [
    ["path", { d: "M18 6V4a2 2 0 1 0-4 0v2", key: "1aquzs" }],
    ["path", { d: "M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20", key: "1rkj32" }],
    ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10", key: "18wgow" }],
    ["rect", { x: "12", y: "6", width: "8", height: "5", rx: "1", key: "73l30o" }]
  ]), rc = a("BookMarked", [
    ["path", { d: "M10 2v8l3-3 3 3V2", key: "sqw3rj" }],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ]
  ]), nc = a("BookMinus", [
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "M9 10h6", key: "9gxzsh" }]
  ]), yc = a("BookOpenCheck", [
    ["path", { d: "M12 21V7", key: "gj6g52" }],
    ["path", { d: "m16 12 2 2 4-4", key: "mdajum" }],
    [
      "path",
      {
        d: "M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",
        key: "8arnkb"
      }
    ]
  ]), lc = a("BookOpenText", [
    ["path", { d: "M12 7v14", key: "1akyts" }],
    ["path", { d: "M16 12h2", key: "7q9ll5" }],
    ["path", { d: "M16 8h2", key: "msurwy" }],
    [
      "path",
      {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
        key: "ruj8y"
      }
    ],
    ["path", { d: "M6 12h2", key: "32wvfc" }],
    ["path", { d: "M6 8h2", key: "30oboj" }]
  ]), kc = a("BookOpen", [
    ["path", { d: "M12 7v14", key: "1akyts" }],
    [
      "path",
      {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
        key: "ruj8y"
      }
    ]
  ]), pc = a("BookPlus", [
    ["path", { d: "M12 7v6", key: "lw1j43" }],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "M9 10h6", key: "9gxzsh" }]
  ]), sc = a("BookText", [
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "M8 11h8", key: "vwpz6n" }],
    ["path", { d: "M8 7h6", key: "1f0q6e" }]
  ]), uc = a("BookType", [
    ["path", { d: "M10 13h4", key: "ytezjc" }],
    ["path", { d: "M12 6v7", key: "1f6ttz" }],
    ["path", { d: "M16 8V6H8v2", key: "x8j6u4" }],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ]
  ]), Mc = a("BookUp2", [
    ["path", { d: "M12 13V7", key: "h0r20n" }],
    ["path", { d: "M18 2h1a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20", key: "161d7n" }],
    ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2", key: "1lorq7" }],
    ["path", { d: "m9 10 3-3 3 3", key: "11gsxs" }],
    ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }]
  ]), gc = a("BookUp", [
    ["path", { d: "M12 13V7", key: "h0r20n" }],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "m9 10 3-3 3 3", key: "11gsxs" }]
  ]), vc = a("BookUser", [
    ["path", { d: "M15 13a3 3 0 1 0-6 0", key: "10j68g" }],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["circle", { cx: "12", cy: "8", r: "2", key: "1822b1" }]
  ]), mc = a("BookX", [
    ["path", { d: "m14.5 7-5 5", key: "dy991v" }],
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ],
    ["path", { d: "m9.5 7 5 5", key: "s45iea" }]
  ]), Lc = a("Book", [
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
        key: "k3hazp"
      }
    ]
  ]), xc = a("BookmarkCheck", [
    ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
    ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
  ]), Cc = a("BookmarkMinus", [
    ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }],
    ["line", { x1: "15", x2: "9", y1: "10", y2: "10", key: "1gty7f" }]
  ]), wc = a("BookmarkPlus", [
    ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }],
    ["line", { x1: "12", x2: "12", y1: "7", y2: "13", key: "1cppfj" }],
    ["line", { x1: "15", x2: "9", y1: "10", y2: "10", key: "1gty7f" }]
  ]), fc = a("BookmarkX", [
    ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
    ["path", { d: "m14.5 7.5-5 5", key: "3lb6iw" }],
    ["path", { d: "m9.5 7.5 5 5", key: "ko136h" }]
  ]), Sc = a("Bookmark", [
    ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
  ]), Ic = a("BoomBox", [
    ["path", { d: "M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4", key: "vvzvr1" }],
    ["path", { d: "M8 8v1", key: "xcqmfk" }],
    ["path", { d: "M12 8v1", key: "1rj8u4" }],
    ["path", { d: "M16 8v1", key: "1q12zr" }],
    ["rect", { width: "20", height: "12", x: "2", y: "9", rx: "2", key: "igpb89" }],
    ["circle", { cx: "8", cy: "15", r: "2", key: "fa4a8s" }],
    ["circle", { cx: "16", cy: "15", r: "2", key: "14c3ya" }]
  ]), qc = a("BotMessageSquare", [
    ["path", { d: "M12 6V2H8", key: "1155em" }],
    ["path", { d: "m8 18-4 4V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2Z", key: "w2lp3e" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M9 11v2", key: "1ueba0" }],
    ["path", { d: "M15 11v2", key: "i11awn" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }]
  ]), bc = a("BotOff", [
    ["path", { d: "M13.67 8H18a2 2 0 0 1 2 2v4.33", key: "7az073" }],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M22 22 2 2", key: "1r8tn9" }],
    ["path", { d: "M8 8H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 1.414-.586", key: "s09a7a" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }],
    ["path", { d: "M9.67 4H12v2.33", key: "110xot" }]
  ]), Ac = a("Bot", [
    ["path", { d: "M12 8V4H8", key: "hb8ula" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M15 13v2", key: "1xurst" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }]
  ]), Hc = a("Box", [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        key: "hh9hay"
      }
    ],
    ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
    ["path", { d: "M12 22V12", key: "d0xqtd" }]
  ]), Pc = a("Boxes", [
    [
      "path",
      {
        d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
        key: "lc1i9w"
      }
    ],
    ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
    ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
    ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
    [
      "path",
      {
        d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
        key: "8zsnat"
      }
    ],
    ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
    ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
    ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
    [
      "path",
      {
        d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
        key: "1xygjf"
      }
    ],
    ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
    ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
    ["path", { d: "M12 13.5V8", key: "1io7kd" }]
  ]), P = a("Braces", [
    [
      "path",
      { d: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1", key: "ezmyqa" }
    ],
    [
      "path",
      {
        d: "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
        key: "e1hn23"
      }
    ]
  ]), zc = a("Brackets", [
    ["path", { d: "M16 3h3v18h-3", key: "1yor1f" }],
    ["path", { d: "M8 21H5V3h3", key: "1qrfwo" }]
  ]), Bc = a("BrainCircuit", [
    [
      "path",
      {
        d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
        key: "l5xja"
      }
    ],
    ["path", { d: "M9 13a4.5 4.5 0 0 0 3-4", key: "10igwf" }],
    ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
    ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
    ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
    ["path", { d: "M12 13h4", key: "1ku699" }],
    ["path", { d: "M12 18h6a2 2 0 0 1 2 2v1", key: "105ag5" }],
    ["path", { d: "M12 8h8", key: "1lhi5i" }],
    ["path", { d: "M16 8V5a2 2 0 0 1 2-2", key: "u6izg6" }],
    ["circle", { cx: "16", cy: "13", r: ".5", key: "ry7gng" }],
    ["circle", { cx: "18", cy: "3", r: ".5", key: "1aiba7" }],
    ["circle", { cx: "20", cy: "21", r: ".5", key: "yhc1fs" }],
    ["circle", { cx: "20", cy: "8", r: ".5", key: "1e43v0" }]
  ]), Fc = a("BrainCog", [
    [
      "path",
      {
        d: "M12 5a3 3 0 1 0-5.997.142 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588 4 4 0 0 0 7.636 2.106 3.2 3.2 0 0 0 .164-.546c.028-.13.306-.13.335 0a3.2 3.2 0 0 0 .163.546 4 4 0 0 0 7.636-2.106 4 4 0 0 0 .556-6.588 4 4 0 0 0-2.526-5.77A3 3 0 1 0 12 5",
        key: "1kgmhc"
      }
    ],
    ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
    ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
    ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
    ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
    ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
    ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ["path", { d: "m15.7 10.4-.9.4", key: "ayzo6p" }],
    ["path", { d: "m9.2 13.2-.9.4", key: "1uzb3g" }],
    ["path", { d: "m13.6 15.7-.4-.9", key: "11ifqf" }],
    ["path", { d: "m10.8 9.2-.4-.9", key: "1pmk2v" }],
    ["path", { d: "m15.7 13.5-.9-.4", key: "7ng02m" }],
    ["path", { d: "m9.2 10.9-.9-.4", key: "1x66zd" }],
    ["path", { d: "m10.5 15.7.4-.9", key: "3js94g" }],
    ["path", { d: "m13.1 9.2.4-.9", key: "18n7mc" }]
  ]), Vc = a("Brain", [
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
  ]), Dc = a("BrickWall", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M12 9v6", key: "199k2o" }],
    ["path", { d: "M16 15v6", key: "8rj2es" }],
    ["path", { d: "M16 3v6", key: "1j6rpj" }],
    ["path", { d: "M3 15h18", key: "5xshup" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M8 15v6", key: "1stoo3" }],
    ["path", { d: "M8 3v6", key: "vlvjmk" }]
  ]), Rc = a("BriefcaseBusiness", [
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2", key: "1ksdt3" }],
    ["path", { d: "M22 13a18.15 18.15 0 0 1-20 0", key: "12hx5q" }],
    ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
  ]), jc = a("BriefcaseConveyorBelt", [
    ["path", { d: "M10 20v2", key: "1n8e1g" }],
    ["path", { d: "M14 20v2", key: "1lq872" }],
    ["path", { d: "M18 20v2", key: "10uadw" }],
    ["path", { d: "M21 20H3", key: "kdqkdp" }],
    ["path", { d: "M6 20v2", key: "a9bc87" }],
    ["path", { d: "M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12", key: "17n9tx" }],
    ["rect", { x: "4", y: "6", width: "16", height: "10", rx: "2", key: "1097i5" }]
  ]), Tc = a("BriefcaseMedical", [
    ["path", { d: "M12 11v4", key: "a6ujw6" }],
    ["path", { d: "M14 13h-4", key: "1pl8zg" }],
    ["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2", key: "1ksdt3" }],
    ["path", { d: "M18 6v14", key: "1mu4gy" }],
    ["path", { d: "M6 6v14", key: "1s15cj" }],
    ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
  ]), Oc = a("Briefcase", [
    ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
    ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
  ]), Uc = a("BringToFront", [
    ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "2", key: "yj20xf" }],
    ["path", { d: "M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2", key: "1ltk23" }],
    ["path", { d: "M14 20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2", key: "1q24h9" }]
  ]), Gc = a("Brush", [
    ["path", { d: "m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08", key: "1styjt" }],
    [
      "path",
      {
        d: "M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z",
        key: "z0l1mu"
      }
    ]
  ]), Zc = a("BugOff", [
    ["path", { d: "M15 7.13V6a3 3 0 0 0-5.14-2.1L8 2", key: "vl8zik" }],
    ["path", { d: "M14.12 3.88 16 2", key: "qol33r" }],
    ["path", { d: "M22 13h-4v-2a4 4 0 0 0-4-4h-1.3", key: "1ou0bd" }],
    ["path", { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4", key: "18gb23" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M7.7 7.7A4 4 0 0 0 6 11v3a6 6 0 0 0 11.13 3.13", key: "1njkjs" }],
    ["path", { d: "M12 20v-8", key: "i3yub9" }],
    ["path", { d: "M6 13H2", key: "82j7cp" }],
    ["path", { d: "M3 21c0-2.1 1.7-3.9 3.8-4", key: "4p0ekp" }]
  ]), Wc = a("BugPlay", [
    [
      "path",
      {
        d: "M12.765 21.522a.5.5 0 0 1-.765-.424v-8.196a.5.5 0 0 1 .765-.424l5.878 3.674a1 1 0 0 1 0 1.696z",
        key: "17shqo"
      }
    ],
    ["path", { d: "M14.12 3.88 16 2", key: "qol33r" }],
    ["path", { d: "M18 11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6.1 6.1 0 0 0 2 4.5", key: "1tjixy" }],
    ["path", { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4", key: "18gb23" }],
    ["path", { d: "M3 21c0-2.1 1.7-3.9 3.8-4", key: "4p0ekp" }],
    ["path", { d: "M6 13H2", key: "82j7cp" }],
    ["path", { d: "M6.53 9C4.6 8.8 3 7.1 3 5", key: "32zzws" }],
    ["path", { d: "m8 2 1.88 1.88", key: "fmnt4t" }],
    ["path", { d: "M9 7.13v-1a3.003 3.003 0 1 1 6 0v1", key: "d7y7pr" }]
  ]), Ec = a("Bug", [
    ["path", { d: "m8 2 1.88 1.88", key: "fmnt4t" }],
    ["path", { d: "M14.12 3.88 16 2", key: "qol33r" }],
    ["path", { d: "M9 7.13v-1a3.003 3.003 0 1 1 6 0v1", key: "d7y7pr" }],
    [
      "path",
      {
        d: "M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",
        key: "xs1cw7"
      }
    ],
    ["path", { d: "M12 20v-9", key: "1qisl0" }],
    ["path", { d: "M6.53 9C4.6 8.8 3 7.1 3 5", key: "32zzws" }],
    ["path", { d: "M6 13H2", key: "82j7cp" }],
    ["path", { d: "M3 21c0-2.1 1.7-3.9 3.8-4", key: "4p0ekp" }],
    ["path", { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4", key: "18gb23" }],
    ["path", { d: "M22 13h-4", key: "1jl80f" }],
    ["path", { d: "M17.2 17c2.1.1 3.8 1.9 3.8 4", key: "k3fwyw" }]
  ]), Xc = a("Building2", [
    ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
    ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
    ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
    ["path", { d: "M10 6h4", key: "1itunk" }],
    ["path", { d: "M10 10h4", key: "tcdvrf" }],
    ["path", { d: "M10 14h4", key: "kelpxr" }],
    ["path", { d: "M10 18h4", key: "1ulq68" }]
  ]), Nc = a("Building", [
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2", key: "76otgf" }],
    ["path", { d: "M9 22v-4h6v4", key: "r93iot" }],
    ["path", { d: "M8 6h.01", key: "1dz90k" }],
    ["path", { d: "M16 6h.01", key: "1x0f13" }],
    ["path", { d: "M12 6h.01", key: "1vi96p" }],
    ["path", { d: "M12 10h.01", key: "1nrarc" }],
    ["path", { d: "M12 14h.01", key: "1etili" }],
    ["path", { d: "M16 10h.01", key: "1m94wz" }],
    ["path", { d: "M16 14h.01", key: "1gbofw" }],
    ["path", { d: "M8 10h.01", key: "19clt8" }],
    ["path", { d: "M8 14h.01", key: "6423bh" }]
  ]), Kc = a("BusFront", [
    ["path", { d: "M4 6 2 7", key: "1mqr15" }],
    ["path", { d: "M10 6h4", key: "1itunk" }],
    ["path", { d: "m22 7-2-1", key: "1umjhc" }],
    ["rect", { width: "16", height: "16", x: "4", y: "3", rx: "2", key: "1wxw4b" }],
    ["path", { d: "M4 11h16", key: "mpoxn0" }],
    ["path", { d: "M8 15h.01", key: "a7atzg" }],
    ["path", { d: "M16 15h.01", key: "rnfrdf" }],
    ["path", { d: "M6 19v2", key: "1loha6" }],
    ["path", { d: "M18 21v-2", key: "sqyl04" }]
  ]), Jc = a("Bus", [
    ["path", { d: "M8 6v6", key: "18i7km" }],
    ["path", { d: "M15 6v6", key: "1sg6z9" }],
    ["path", { d: "M2 12h19.6", key: "de5uta" }],
    [
      "path",
      {
        d: "M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",
        key: "1wwztk"
      }
    ],
    ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }],
    ["path", { d: "M9 18h5", key: "lrx6i" }],
    ["circle", { cx: "16", cy: "18", r: "2", key: "1v4tcr" }]
  ]), Qc = a("CableCar", [
    ["path", { d: "M10 3h.01", key: "lbucoy" }],
    ["path", { d: "M14 2h.01", key: "1k8aa1" }],
    ["path", { d: "m2 9 20-5", key: "1kz0j5" }],
    ["path", { d: "M12 12V6.5", key: "1vbrij" }],
    ["rect", { width: "16", height: "10", x: "4", y: "12", rx: "3", key: "if91er" }],
    ["path", { d: "M9 12v5", key: "3anwtq" }],
    ["path", { d: "M15 12v5", key: "5xh3zn" }],
    ["path", { d: "M4 17h16", key: "g4d7ey" }]
  ]), Yc = a("Cable", [
    [
      "path",
      {
        d: "M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1",
        key: "10bnsj"
      }
    ],
    ["path", { d: "M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9", key: "1eqmu1" }],
    ["path", { d: "M21 21v-2h-4", key: "14zm7j" }],
    ["path", { d: "M3 5h4V3", key: "z442eg" }],
    [
      "path",
      { d: "M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3", key: "ebdjd7" }
    ]
  ]), _c = a("CakeSlice", [
    ["circle", { cx: "9", cy: "7", r: "2", key: "1305pl" }],
    [
      "path",
      { d: "M7.2 7.9 3 11v9c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-9c0-2-3-6-7-8l-3.6 2.6", key: "xle13f" }
    ],
    ["path", { d: "M16 13H3", key: "1wpj08" }],
    ["path", { d: "M16 17H3", key: "3lvfcd" }]
  ]), $c = a("Cake", [
    ["path", { d: "M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8", key: "1w3rig" }],
    ["path", { d: "M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1", key: "n2jgmb" }],
    ["path", { d: "M2 21h20", key: "1nyx9w" }],
    ["path", { d: "M7 8v3", key: "1qtyvj" }],
    ["path", { d: "M12 8v3", key: "hwp4zt" }],
    ["path", { d: "M17 8v3", key: "1i6e5u" }],
    ["path", { d: "M7 4h.01", key: "1bh4kh" }],
    ["path", { d: "M12 4h.01", key: "1ujb9j" }],
    ["path", { d: "M17 4h.01", key: "1upcoc" }]
  ]), eo = a("Calculator", [
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
    ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
    ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
    ["path", { d: "M16 10h.01", key: "1m94wz" }],
    ["path", { d: "M12 10h.01", key: "1nrarc" }],
    ["path", { d: "M8 10h.01", key: "19clt8" }],
    ["path", { d: "M12 14h.01", key: "1etili" }],
    ["path", { d: "M8 14h.01", key: "6423bh" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
    ["path", { d: "M8 18h.01", key: "lrp35t" }]
  ]), ao = a("Calendar1", [
    ["path", { d: "M11 14h1v4", key: "fy54vd" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", key: "12vinp" }]
  ]), to = a("CalendarArrowDown", [
    ["path", { d: "m14 18 4 4 4-4", key: "1waygx" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M18 14v8", key: "irew45" }],
    [
      "path",
      { d: "M21 11.354V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.343", key: "bse4f3" }
    ],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }]
  ]), co = a("CalendarArrowUp", [
    ["path", { d: "m14 18 4-4 4 4", key: "ftkppy" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M18 22v-8", key: "su0gjh" }],
    ["path", { d: "M21 11.343V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9", key: "1exg90" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }]
  ]), oo = a("CalendarCheck2", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8", key: "bce9hv" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "m16 20 2 2 4-4", key: "13tcca" }]
  ]), ho = a("CalendarCheck", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
  ]), io = a("CalendarClock", [
    ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5", key: "1osxxc" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M3 10h5", key: "r794hk" }],
    ["path", { d: "M17.5 17.5 16 16.3V14", key: "akvzfd" }],
    ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
  ]), ro = a("CalendarCog", [
    ["path", { d: "m15.2 16.9-.9-.4", key: "1r0w5f" }],
    ["path", { d: "m15.2 19.1-.9.4", key: "j188fs" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "m16.9 15.2-.4-.9", key: "699xu" }],
    ["path", { d: "m16.9 20.8-.4.9", key: "dfjc4z" }],
    ["path", { d: "m19.5 14.3-.4.9", key: "1eb35c" }],
    ["path", { d: "m19.5 21.7-.4-.9", key: "1tonu5" }],
    ["path", { d: "M21 10.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6", key: "11kmuh" }],
    ["path", { d: "m21.7 16.5-.9.4", key: "1knoei" }],
    ["path", { d: "m21.7 19.5-.9-.4", key: "q4dx6b" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }]
  ]), no = a("CalendarDays", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 14h.01", key: "6423bh" }],
    ["path", { d: "M12 14h.01", key: "1etili" }],
    ["path", { d: "M16 14h.01", key: "1gbofw" }],
    ["path", { d: "M8 18h.01", key: "lrp35t" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
    ["path", { d: "M16 18h.01", key: "kzsmim" }]
  ]), yo = a("CalendarFold", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M21 17V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11Z", key: "kg77oy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M15 22v-4a2 2 0 0 1 2-2h4", key: "1gnbqr" }]
  ]), lo = a("CalendarHeart", [
    ["path", { d: "M3 10h18V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7", key: "136lmk" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    [
      "path",
      {
        d: "M21.29 14.7a2.43 2.43 0 0 0-2.65-.52c-.3.12-.57.3-.8.53l-.34.34-.35-.34a2.43 2.43 0 0 0-2.65-.53c-.3.12-.56.3-.79.53-.95.94-1 2.53.2 3.74L17.5 22l3.6-3.55c1.2-1.21 1.14-2.8.19-3.74Z",
        key: "1t7hil"
      }
    ]
  ]), ko = a("CalendarMinus2", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M10 16h4", key: "17e571" }]
  ]), po = a("CalendarMinus", [
    ["path", { d: "M16 19h6", key: "xwg31i" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5", key: "1scpom" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }]
  ]), so = a("CalendarOff", [
    ["path", { d: "M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18", key: "16swn3" }],
    ["path", { d: "M21 15.5V6a2 2 0 0 0-2-2H9.5", key: "yhw86o" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M3 10h7", key: "1wap6i" }],
    ["path", { d: "M21 10h-5.5", key: "quycpq" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), uo = a("CalendarPlus2", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M10 16h4", key: "17e571" }],
    ["path", { d: "M12 14v4", key: "1thi36" }]
  ]), Mo = a("CalendarPlus", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8", key: "3spt84" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M16 19h6", key: "xwg31i" }],
    ["path", { d: "M19 16v6", key: "tddt3s" }]
  ]), go = a("CalendarRange", [
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M17 14h-6", key: "bkmgh3" }],
    ["path", { d: "M13 18H7", key: "bb0bb7" }],
    ["path", { d: "M7 14h.01", key: "1qa3f1" }],
    ["path", { d: "M17 18h.01", key: "1bdyru" }]
  ]), vo = a("CalendarSearch", [
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M21 11.75V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25", key: "1jrsq6" }],
    ["path", { d: "m22 22-1.875-1.875", key: "13zax7" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }]
  ]), mo = a("CalendarSync", [
    ["path", { d: "M11 10v4h4", key: "172dkj" }],
    ["path", { d: "m11 14 1.535-1.605a5 5 0 0 1 8 1.5", key: "vu0qm5" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "m21 18-1.535 1.605a5 5 0 0 1-8-1.5", key: "1qgeyt" }],
    ["path", { d: "M21 22v-4h-4", key: "hrummi" }],
    ["path", { d: "M21 8.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4.3", key: "mctw84" }],
    ["path", { d: "M3 10h4", key: "1el30a" }],
    ["path", { d: "M8 2v4", key: "1cmpym" }]
  ]), Lo = a("CalendarX2", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8", key: "3spt84" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "m17 22 5-5", key: "1k6ppv" }],
    ["path", { d: "m17 17 5 5", key: "p7ous7" }]
  ]), xo = a("CalendarX", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
    ["path", { d: "m14 14-4 4", key: "rymu2i" }],
    ["path", { d: "m10 14 4 4", key: "3sz06r" }]
  ]), Co = a("Calendar", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }]
  ]), wo = a("CameraOff", [
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
    ["path", { d: "M7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16", key: "qmtpty" }],
    ["path", { d: "M9.5 4h5L17 7h3a2 2 0 0 1 2 2v7.5", key: "1ufyfc" }],
    ["path", { d: "M14.121 15.121A3 3 0 1 1 9.88 10.88", key: "11zox6" }]
  ]), fo = a("Camera", [
    [
      "path",
      {
        d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
        key: "1tc9qg"
      }
    ],
    ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
  ]), So = a("CandyCane", [
    [
      "path",
      {
        d: "M5.7 21a2 2 0 0 1-3.5-2l8.6-14a6 6 0 0 1 10.4 6 2 2 0 1 1-3.464-2 2 2 0 1 0-3.464-2Z",
        key: "isaq8g"
      }
    ],
    ["path", { d: "M17.75 7 15 2.1", key: "12x7e8" }],
    ["path", { d: "M10.9 4.8 13 9", key: "100a87" }],
    ["path", { d: "m7.9 9.7 2 4.4", key: "ntfhaj" }],
    ["path", { d: "M4.9 14.7 7 18.9", key: "1x43jy" }]
  ]), Io = a("CandyOff", [
    ["path", { d: "m8.5 8.5-1 1a4.95 4.95 0 0 0 7 7l1-1", key: "1ff4ui" }],
    [
      "path",
      { d: "M11.843 6.187A4.947 4.947 0 0 1 16.5 7.5a4.947 4.947 0 0 1 1.313 4.657", key: "1sbrv4" }
    ],
    ["path", { d: "M14 16.5V14", key: "1maf8j" }],
    ["path", { d: "M14 6.5v1.843", key: "1a6u6t" }],
    ["path", { d: "M10 10v7.5", key: "80pj65" }],
    [
      "path",
      {
        d: "m16 7 1-5 1.367.683A3 3 0 0 0 19.708 3H21v1.292a3 3 0 0 0 .317 1.341L22 7l-5 1",
        key: "11a9mt"
      }
    ],
    [
      "path",
      {
        d: "m8 17-1 5-1.367-.683A3 3 0 0 0 4.292 21H3v-1.292a3 3 0 0 0-.317-1.341L2 17l5-1",
        key: "3mjmon"
      }
    ],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), qo = a("Candy", [
    ["path", { d: "m9.5 7.5-2 2a4.95 4.95 0 1 0 7 7l2-2a4.95 4.95 0 1 0-7-7Z", key: "ue6khb" }],
    ["path", { d: "M14 6.5v10", key: "5xnk7c" }],
    ["path", { d: "M10 7.5v10", key: "1uew51" }],
    [
      "path",
      { d: "m16 7 1-5 1.37.68A3 3 0 0 0 19.7 3H21v1.3c0 .46.1.92.32 1.33L22 7l-5 1", key: "b9cp6k" }
    ],
    [
      "path",
      { d: "m8 17-1 5-1.37-.68A3 3 0 0 0 4.3 21H3v-1.3a3 3 0 0 0-.32-1.33L2 17l5-1", key: "5lney8" }
    ]
  ]), bo = a("Cannabis", [
    ["path", { d: "M12 22v-4", key: "1utk9m" }],
    [
      "path",
      {
        d: "M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6",
        key: "1mezod"
      }
    ]
  ]), Ao = a("CaptionsOff", [
    ["path", { d: "M10.5 5H19a2 2 0 0 1 2 2v8.5", key: "jqtk4d" }],
    ["path", { d: "M17 11h-.5", key: "1961ue" }],
    ["path", { d: "M19 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2", key: "1keqsi" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M7 11h4", key: "1o1z6v" }],
    ["path", { d: "M7 15h2.5", key: "1ina1g" }]
  ]), z = a("Captions", [
    ["rect", { width: "18", height: "14", x: "3", y: "5", rx: "2", ry: "2", key: "12ruh7" }],
    ["path", { d: "M7 15h4M15 15h2M7 11h2M13 11h4", key: "1ueiar" }]
  ]), Ho = a("CarFront", [
    [
      "path",
      { d: "m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8", key: "1imjwt" }
    ],
    ["path", { d: "M7 14h.01", key: "1qa3f1" }],
    ["path", { d: "M17 14h.01", key: "7oqj8z" }],
    ["rect", { width: "18", height: "8", x: "3", y: "10", rx: "2", key: "a7itu8" }],
    ["path", { d: "M5 18v2", key: "ppbyun" }],
    ["path", { d: "M19 18v2", key: "gy7782" }]
  ]), Po = a("CarTaxiFront", [
    ["path", { d: "M10 2h4", key: "n1abiw" }],
    [
      "path",
      { d: "m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8", key: "1imjwt" }
    ],
    ["path", { d: "M7 14h.01", key: "1qa3f1" }],
    ["path", { d: "M17 14h.01", key: "7oqj8z" }],
    ["rect", { width: "18", height: "8", x: "3", y: "10", rx: "2", key: "a7itu8" }],
    ["path", { d: "M5 18v2", key: "ppbyun" }],
    ["path", { d: "M19 18v2", key: "gy7782" }]
  ]), zo = a("Car", [
    [
      "path",
      {
        d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
        key: "5owen"
      }
    ],
    ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
    ["path", { d: "M9 17h6", key: "r8uit2" }],
    ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
  ]), Bo = a("Caravan", [
    ["path", { d: "M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2", key: "19jm3t" }],
    ["path", { d: "M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2", key: "13hakp" }],
    ["path", { d: "M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9", key: "1crci8" }],
    ["circle", { cx: "8", cy: "19", r: "2", key: "t8fc5s" }]
  ]), Fo = a("Carrot", [
    [
      "path",
      {
        d: "M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46",
        key: "rfqxbe"
      }
    ],
    ["path", { d: "M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z", key: "6b25w4" }],
    ["path", { d: "M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z", key: "fn65lo" }]
  ]), Vo = a("CaseLower", [
    ["circle", { cx: "7", cy: "12", r: "3", key: "12clwm" }],
    ["path", { d: "M10 9v6", key: "17i7lo" }],
    ["circle", { cx: "17", cy: "12", r: "3", key: "gl7c2s" }],
    ["path", { d: "M14 7v8", key: "dl84cr" }]
  ]), Do = a("CaseSensitive", [
    ["path", { d: "m3 15 4-8 4 8", key: "1vwr6u" }],
    ["path", { d: "M4 13h6", key: "1r9ots" }],
    ["circle", { cx: "18", cy: "12", r: "3", key: "1kchzo" }],
    ["path", { d: "M21 9v6", key: "anns31" }]
  ]), Ro = a("CaseUpper", [
    ["path", { d: "m3 15 4-8 4 8", key: "1vwr6u" }],
    ["path", { d: "M4 13h6", key: "1r9ots" }],
    ["path", { d: "M15 11h4.5a2 2 0 0 1 0 4H15V7h4a2 2 0 0 1 0 4", key: "1sqfas" }]
  ]), jo = a("CassetteTape", [
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
    ["circle", { cx: "8", cy: "10", r: "2", key: "1xl4ub" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["circle", { cx: "16", cy: "10", r: "2", key: "r14t7q" }],
    ["path", { d: "m6 20 .7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3", key: "l01ucn" }]
  ]), To = a("Cast", [
    ["path", { d: "M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6", key: "3zrzxg" }],
    ["path", { d: "M2 12a9 9 0 0 1 8 8", key: "g6cvee" }],
    ["path", { d: "M2 16a5 5 0 0 1 4 4", key: "1y1dii" }],
    ["line", { x1: "2", x2: "2.01", y1: "20", y2: "20", key: "xu2jvo" }]
  ]), Oo = a("Castle", [
    ["path", { d: "M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z", key: "109fe4" }],
    ["path", { d: "M18 11V4H6v7", key: "mon5oj" }],
    ["path", { d: "M15 22v-4a3 3 0 0 0-3-3a3 3 0 0 0-3 3v4", key: "1k4jtn" }],
    ["path", { d: "M22 11V9", key: "3zbp94" }],
    ["path", { d: "M2 11V9", key: "1x5rnq" }],
    ["path", { d: "M6 4V2", key: "1rsq15" }],
    ["path", { d: "M18 4V2", key: "1jsdo1" }],
    ["path", { d: "M10 4V2", key: "75d9ly" }],
    ["path", { d: "M14 4V2", key: "8nj3z6" }]
  ]), Uo = a("Cat", [
    [
      "path",
      {
        d: "M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z",
        key: "x6xyqk"
      }
    ],
    ["path", { d: "M8 14v.5", key: "1nzgdb" }],
    ["path", { d: "M16 14v.5", key: "1lajdz" }],
    ["path", { d: "M11.25 16.25h1.5L12 17l-.75-.75Z", key: "12kq1m" }]
  ]), Go = a("Cctv", [
    [
      "path",
      {
        d: "M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97",
        key: "ir91b5"
      }
    ],
    [
      "path",
      {
        d: "M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z",
        key: "jlp8i1"
      }
    ],
    ["path", { d: "M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15", key: "19bib8" }],
    ["path", { d: "M2 21v-4", key: "l40lih" }],
    ["path", { d: "M7 9h.01", key: "19b3jx" }]
  ]), B = a("ChartArea", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    [
      "path",
      {
        d: "M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z",
        key: "q0gr47"
      }
    ]
  ]), F = a("ChartBarBig", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["rect", { x: "7", y: "13", width: "9", height: "4", rx: "1", key: "1iip1u" }],
    ["rect", { x: "7", y: "5", width: "12", height: "4", rx: "1", key: "1anskk" }]
  ]), Zo = a("ChartBarDecreasing", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M7 11h8", key: "1feolt" }],
    ["path", { d: "M7 16h3", key: "ur6vzw" }],
    ["path", { d: "M7 6h12", key: "sz5b0d" }]
  ]), Wo = a("ChartBarIncreasing", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M7 11h8", key: "1feolt" }],
    ["path", { d: "M7 16h12", key: "wsnu98" }],
    ["path", { d: "M7 6h3", key: "w9rmul" }]
  ]), Eo = a("ChartBarStacked", [
    ["path", { d: "M11 13v4", key: "vyy2rb" }],
    ["path", { d: "M15 5v4", key: "1gx88a" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["rect", { x: "7", y: "13", width: "9", height: "4", rx: "1", key: "1iip1u" }],
    ["rect", { x: "7", y: "5", width: "12", height: "4", rx: "1", key: "1anskk" }]
  ]), V = a("ChartBar", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M7 16h8", key: "srdodz" }],
    ["path", { d: "M7 11h12", key: "127s9w" }],
    ["path", { d: "M7 6h3", key: "w9rmul" }]
  ]), D = a("ChartCandlestick", [
    ["path", { d: "M9 5v4", key: "14uxtq" }],
    ["rect", { width: "4", height: "6", x: "7", y: "9", rx: "1", key: "f4fvz0" }],
    ["path", { d: "M9 15v2", key: "r5rk32" }],
    ["path", { d: "M17 3v2", key: "1l2re6" }],
    ["rect", { width: "4", height: "8", x: "15", y: "5", rx: "1", key: "z38je5" }],
    ["path", { d: "M17 13v3", key: "5l0wba" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }]
  ]), R = a("ChartColumnBig", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["rect", { x: "15", y: "5", width: "4", height: "12", rx: "1", key: "q8uenq" }],
    ["rect", { x: "7", y: "8", width: "4", height: "9", rx: "1", key: "sr5ea" }]
  ]), Xo = a("ChartColumnDecreasing", [
    ["path", { d: "M13 17V9", key: "1fwyjl" }],
    ["path", { d: "M18 17v-3", key: "1sqioe" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M8 17V5", key: "1wzmnc" }]
  ]), j = a("ChartColumnIncreasing", [
    ["path", { d: "M13 17V9", key: "1fwyjl" }],
    ["path", { d: "M18 17V5", key: "sfb6ij" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M8 17v-3", key: "17ska0" }]
  ]), No = a("ChartColumnStacked", [
    ["path", { d: "M11 13H7", key: "t0o9gq" }],
    ["path", { d: "M19 9h-4", key: "rera1j" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["rect", { x: "15", y: "5", width: "4", height: "12", rx: "1", key: "q8uenq" }],
    ["rect", { x: "7", y: "8", width: "4", height: "9", rx: "1", key: "sr5ea" }]
  ]), T = a("ChartColumn", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M18 17V9", key: "2bz60n" }],
    ["path", { d: "M13 17V5", key: "1frdt8" }],
    ["path", { d: "M8 17v-3", key: "17ska0" }]
  ]), Ko = a("ChartGantt", [
    ["path", { d: "M10 6h8", key: "zvc2xc" }],
    ["path", { d: "M12 16h6", key: "yi5mkt" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M8 11h7", key: "wz2hg0" }]
  ]), O = a("ChartLine", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ]), Jo = a("ChartNetwork", [
    ["path", { d: "m13.11 7.664 1.78 2.672", key: "go2gg9" }],
    ["path", { d: "m14.162 12.788-3.324 1.424", key: "11x848" }],
    ["path", { d: "m20 4-6.06 1.515", key: "1wxxh7" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["circle", { cx: "12", cy: "6", r: "2", key: "1jj5th" }],
    ["circle", { cx: "16", cy: "12", r: "2", key: "4ma0v8" }],
    ["circle", { cx: "9", cy: "15", r: "2", key: "lf2ghp" }]
  ]), Qo = a("ChartNoAxesColumnDecreasing", [
    ["path", { d: "M12 20V10", key: "g8npz5" }],
    ["path", { d: "M18 20v-4", key: "8uic4z" }],
    ["path", { d: "M6 20V4", key: "1w1bmo" }]
  ]), U = a("ChartNoAxesColumnIncreasing", [
    ["line", { x1: "12", x2: "12", y1: "20", y2: "10", key: "1vz5eb" }],
    ["line", { x1: "18", x2: "18", y1: "20", y2: "4", key: "cun8e5" }],
    ["line", { x1: "6", x2: "6", y1: "20", y2: "16", key: "hq0ia6" }]
  ]), G = a("ChartNoAxesColumn", [
    ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
    ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
    ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
  ]), Yo = a("ChartNoAxesCombined", [
    ["path", { d: "M12 16v5", key: "zza2cw" }],
    ["path", { d: "M16 14v7", key: "1g90b9" }],
    ["path", { d: "M20 10v11", key: "1iqoj0" }],
    [
      "path",
      { d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15", key: "1fw8x9" }
    ],
    ["path", { d: "M4 18v3", key: "1yp0dc" }],
    ["path", { d: "M8 14v7", key: "n3cwzv" }]
  ]), Z = a("ChartNoAxesGantt", [
    ["path", { d: "M8 6h10", key: "9lnwnk" }],
    ["path", { d: "M6 12h9", key: "1g9pqf" }],
    ["path", { d: "M11 18h7", key: "c8dzvl" }]
  ]), W = a("ChartPie", [
    [
      "path",
      {
        d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",
        key: "pzmjnu"
      }
    ],
    ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83", key: "k2fpak" }]
  ]), E = a("ChartScatter", [
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }],
    ["circle", { cx: "18.5", cy: "5.5", r: ".5", fill: "currentColor", key: "lysivs" }],
    ["circle", { cx: "11.5", cy: "11.5", r: ".5", fill: "currentColor", key: "byv1b8" }],
    ["circle", { cx: "7.5", cy: "16.5", r: ".5", fill: "currentColor", key: "nkw3mc" }],
    ["circle", { cx: "17.5", cy: "14.5", r: ".5", fill: "currentColor", key: "1gjh6j" }],
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }]
  ]), _o = a("ChartSpline", [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7", key: "lw07rv" }]
  ]), $o = a("CheckCheck", [
    ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
    ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
  ]), eh = a("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]), ah = a("ChefHat", [
    [
      "path",
      {
        d: "M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",
        key: "1qvrer"
      }
    ],
    ["path", { d: "M6 17h12", key: "1jwigz" }]
  ]), th = a("Cherry", [
    ["path", { d: "M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z", key: "cvxqlc" }],
    ["path", { d: "M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z", key: "1ostrc" }],
    ["path", { d: "M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12", key: "hqx58h" }],
    ["path", { d: "M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7Z", key: "eykp1o" }]
  ]), ch = a("ChevronDown", [
    ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
  ]), oh = a("ChevronFirst", [
    ["path", { d: "m17 18-6-6 6-6", key: "1yerx2" }],
    ["path", { d: "M7 6v12", key: "1p53r6" }]
  ]), hh = a("ChevronLast", [
    ["path", { d: "m7 18 6-6-6-6", key: "lwmzdw" }],
    ["path", { d: "M17 6v12", key: "1o0aio" }]
  ]), ih = a("ChevronLeft", [
    ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
  ]), dh = a("ChevronRight", [
    ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
  ]), rh = a("ChevronUp", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]), nh = a("ChevronsDownUp", [
    ["path", { d: "m7 20 5-5 5 5", key: "13a0gw" }],
    ["path", { d: "m7 4 5 5 5-5", key: "1kwcof" }]
  ]), yh = a("ChevronsDown", [
    ["path", { d: "m7 6 5 5 5-5", key: "1lc07p" }],
    ["path", { d: "m7 13 5 5 5-5", key: "1d48rs" }]
  ]), lh = a("ChevronsLeftRightEllipsis", [
    ["path", { d: "m18 8 4 4-4 4", key: "1ak13k" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "M8 12h.01", key: "czm47f" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M16 12h.01", key: "1l6xoz" }]
  ]), kh = a("ChevronsLeftRight", [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]), ph = a("ChevronsLeft", [
    ["path", { d: "m11 17-5-5 5-5", key: "13zhaf" }],
    ["path", { d: "m18 17-5-5 5-5", key: "h8a8et" }]
  ]), sh = a("ChevronsRightLeft", [
    ["path", { d: "m20 17-5-5 5-5", key: "30x0n2" }],
    ["path", { d: "m4 17 5-5-5-5", key: "16spf4" }]
  ]), uh = a("ChevronsRight", [
    ["path", { d: "m6 17 5-5-5-5", key: "xnjwq" }],
    ["path", { d: "m13 17 5-5-5-5", key: "17xmmf" }]
  ]), Mh = a("ChevronsUpDown", [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]), gh = a("ChevronsUp", [
    ["path", { d: "m17 11-5-5-5 5", key: "e8nh98" }],
    ["path", { d: "m17 18-5-5-5 5", key: "2avn1x" }]
  ]), vh = a("Chrome", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["line", { x1: "21.17", x2: "12", y1: "8", y2: "8", key: "a0cw5f" }],
    ["line", { x1: "3.95", x2: "8.54", y1: "6.06", y2: "14", key: "1kftof" }],
    ["line", { x1: "10.88", x2: "15.46", y1: "21.94", y2: "14", key: "1ymyh8" }]
  ]), mh = a("Church", [
    ["path", { d: "M10 9h4", key: "u4k05v" }],
    ["path", { d: "M12 7v5", key: "ma6bk" }],
    ["path", { d: "M14 22v-4a2 2 0 0 0-4 0v4", key: "1pdhuj" }],
    [
      "path",
      {
        d: "M18 22V5.618a1 1 0 0 0-.553-.894l-4.553-2.277a2 2 0 0 0-1.788 0L6.553 4.724A1 1 0 0 0 6 5.618V22",
        key: "1rkokr"
      }
    ],
    [
      "path",
      {
        d: "m18 7 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.618a1 1 0 0 1 .553-.894L6 7",
        key: "1w6esw"
      }
    ]
  ]), Lh = a("CigaretteOff", [
    ["path", { d: "M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13", key: "1gdiyg" }],
    ["path", { d: "M18 8c0-2.5-2-2.5-2-5", key: "1il607" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1-.5.866", key: "166zjj" }],
    ["path", { d: "M22 8c0-2.5-2-2.5-2-5", key: "1gah44" }],
    ["path", { d: "M7 12v4", key: "jqww69" }]
  ]), xh = a("Cigarette", [
    ["path", { d: "M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14", key: "1mb5g1" }],
    ["path", { d: "M18 8c0-2.5-2-2.5-2-5", key: "1il607" }],
    ["path", { d: "M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1", key: "1yl5r7" }],
    ["path", { d: "M22 8c0-2.5-2-2.5-2-5", key: "1gah44" }],
    ["path", { d: "M7 12v4", key: "jqww69" }]
  ]), X = a("CircleAlert", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ]), N = a("CircleArrowDown", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 8v8", key: "napkw2" }],
    ["path", { d: "m8 12 4 4 4-4", key: "k98ssh" }]
  ]), K = a("CircleArrowLeft", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M16 12H8", key: "1fr5h0" }],
    ["path", { d: "m12 8-4 4 4 4", key: "15vm53" }]
  ]), J = a("CircleArrowOutDownLeft", [
    ["path", { d: "M2 12a10 10 0 1 1 10 10", key: "1yn6ov" }],
    ["path", { d: "m2 22 10-10", key: "28ilpk" }],
    ["path", { d: "M8 22H2v-6", key: "sulq54" }]
  ]), Q = a("CircleArrowOutDownRight", [
    ["path", { d: "M12 22a10 10 0 1 1 10-10", key: "130bv5" }],
    ["path", { d: "M22 22 12 12", key: "131aw7" }],
    ["path", { d: "M22 16v6h-6", key: "1gvm70" }]
  ]), Y = a("CircleArrowOutUpLeft", [
    ["path", { d: "M2 8V2h6", key: "hiwtdz" }],
    ["path", { d: "m2 2 10 10", key: "1oh8rs" }],
    ["path", { d: "M12 2A10 10 0 1 1 2 12", key: "rrk4fa" }]
  ]), _ = a("CircleArrowOutUpRight", [
    ["path", { d: "M22 12A10 10 0 1 1 12 2", key: "1fm58d" }],
    ["path", { d: "M22 2 12 12", key: "yg2myt" }],
    ["path", { d: "M16 2h6v6", key: "zan5cs" }]
  ]), $ = a("CircleArrowRight", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["path", { d: "m12 16 4-4-4-4", key: "1i9zcv" }]
  ]), e1 = a("CircleArrowUp", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
    ["path", { d: "M12 16V8", key: "1sbj14" }]
  ]), a1 = a("CircleCheckBig", [
    ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
    ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
  ]), t1 = a("CircleCheck", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]), c1 = a("CircleChevronDown", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 10-4 4-4-4", key: "894hmk" }]
  ]), o1 = a("CircleChevronLeft", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m14 16-4-4 4-4", key: "ojs7w8" }]
  ]), h1 = a("CircleChevronRight", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m10 8 4 4-4 4", key: "1wy4r4" }]
  ]), i1 = a("CircleChevronUp", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m8 14 4-4 4 4", key: "fy2ptz" }]
  ]), Ch = a("CircleDashed", [
    ["path", { d: "M10.1 2.182a10 10 0 0 1 3.8 0", key: "5ilxe3" }],
    ["path", { d: "M13.9 21.818a10 10 0 0 1-3.8 0", key: "11zvb9" }],
    ["path", { d: "M17.609 3.721a10 10 0 0 1 2.69 2.7", key: "1iw5b2" }],
    ["path", { d: "M2.182 13.9a10 10 0 0 1 0-3.8", key: "c0bmvh" }],
    ["path", { d: "M20.279 17.609a10 10 0 0 1-2.7 2.69", key: "1ruxm7" }],
    ["path", { d: "M21.818 10.1a10 10 0 0 1 0 3.8", key: "qkgqxc" }],
    ["path", { d: "M3.721 6.391a10 10 0 0 1 2.7-2.69", key: "1mcia2" }],
    ["path", { d: "M6.391 20.279a10 10 0 0 1-2.69-2.7", key: "1fvljs" }]
  ]), d1 = a("CircleDivide", [
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }],
    ["line", { x1: "12", x2: "12", y1: "16", y2: "16", key: "aqc6ln" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "8", key: "1mkcni" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]), wh = a("CircleDollarSign", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
    ["path", { d: "M12 18V6", key: "zqpxq5" }]
  ]), fh = a("CircleDotDashed", [
    ["path", { d: "M10.1 2.18a9.93 9.93 0 0 1 3.8 0", key: "1qdqn0" }],
    ["path", { d: "M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7", key: "1bq7p6" }],
    ["path", { d: "M21.82 10.1a9.93 9.93 0 0 1 0 3.8", key: "1rlaqf" }],
    ["path", { d: "M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69", key: "1xk03u" }],
    ["path", { d: "M13.9 21.82a9.94 9.94 0 0 1-3.8 0", key: "l7re25" }],
    ["path", { d: "M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7", key: "1v18p6" }],
    ["path", { d: "M2.18 13.9a9.93 9.93 0 0 1 0-3.8", key: "xdo6bj" }],
    ["path", { d: "M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69", key: "1jjmaz" }],
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }]
  ]), Sh = a("CircleDot", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }]
  ]), Ih = a("CircleEllipsis", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M17 12h.01", key: "1m0b6t" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M7 12h.01", key: "eqddd0" }]
  ]), qh = a("CircleEqual", [
    ["path", { d: "M7 10h10", key: "1101jm" }],
    ["path", { d: "M7 14h10", key: "1mhdw3" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]), bh = a("CircleFadingArrowUp", [
    ["path", { d: "M12 2a10 10 0 0 1 7.38 16.75", key: "175t95" }],
    ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
    ["path", { d: "M12 16V8", key: "1sbj14" }],
    ["path", { d: "M2.5 8.875a10 10 0 0 0-.5 3", key: "1vce0s" }],
    ["path", { d: "M2.83 16a10 10 0 0 0 2.43 3.4", key: "o3fkw4" }],
    ["path", { d: "M4.636 5.235a10 10 0 0 1 .891-.857", key: "1szpfk" }],
    ["path", { d: "M8.644 21.42a10 10 0 0 0 7.631-.38", key: "9yhvd4" }]
  ]), Ah = a("CircleFadingPlus", [
    ["path", { d: "M12 2a10 10 0 0 1 7.38 16.75", key: "175t95" }],
    ["path", { d: "M12 8v8", key: "napkw2" }],
    ["path", { d: "M16 12H8", key: "1fr5h0" }],
    ["path", { d: "M2.5 8.875a10 10 0 0 0-.5 3", key: "1vce0s" }],
    ["path", { d: "M2.83 16a10 10 0 0 0 2.43 3.4", key: "o3fkw4" }],
    ["path", { d: "M4.636 5.235a10 10 0 0 1 .891-.857", key: "1szpfk" }],
    ["path", { d: "M8.644 21.42a10 10 0 0 0 7.631-.38", key: "9yhvd4" }]
  ]), r1 = a("CircleGauge", [
    ["path", { d: "M15.6 2.7a10 10 0 1 0 5.7 5.7", key: "1e0p6d" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["path", { d: "M13.4 10.6 19 5", key: "1kr7tw" }]
  ]), n1 = a("CircleHelp", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]), y1 = a("CircleMinus", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }]
  ]), Hh = a("CircleOff", [
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M8.35 2.69A10 10 0 0 1 21.3 15.65", key: "1pfsoa" }],
    ["path", { d: "M19.08 19.08A10 10 0 1 1 4.92 4.92", key: "1ablyi" }]
  ]), l1 = a("CircleParkingOff", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m5 5 14 14", key: "11anup" }],
    ["path", { d: "M13 13a3 3 0 1 0 0-6H9v2", key: "uoagbd" }],
    ["path", { d: "M9 17v-2.34", key: "a9qo08" }]
  ]), k1 = a("CircleParking", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9 17V7h4a3 3 0 0 1 0 6H9", key: "1dfk2c" }]
  ]), p1 = a("CirclePause", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "10", x2: "10", y1: "15", y2: "9", key: "c1nkhi" }],
    ["line", { x1: "14", x2: "14", y1: "15", y2: "9", key: "h65svq" }]
  ]), s1 = a("CirclePercent", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "M9 9h.01", key: "1q5me6" }],
    ["path", { d: "M15 15h.01", key: "lqbp3k" }]
  ]), u1 = a("CirclePlay", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polygon", { points: "10 8 16 12 10 16 10 8", key: "1cimsy" }]
  ]), M1 = a("CirclePlus", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["path", { d: "M12 8v8", key: "napkw2" }]
  ]), g1 = a("CirclePower", [
    ["path", { d: "M12 7v4", key: "xawao1" }],
    ["path", { d: "M7.998 9.003a5 5 0 1 0 8-.005", key: "1pek45" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]), v1 = a("CircleSlash2", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M22 2 2 22", key: "y4kqgn" }]
  ]), Ph = a("CircleSlash", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "9", x2: "15", y1: "15", y2: "9", key: "1dfufj" }]
  ]), m1 = a("CircleStop", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["rect", { x: "9", y: "9", width: "6", height: "6", rx: "1", key: "1ssd4o" }]
  ]), L1 = a("CircleUserRound", [
    ["path", { d: "M18 20a6 6 0 0 0-12 0", key: "1qehca" }],
    ["circle", { cx: "12", cy: "10", r: "4", key: "1h16sb" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]), x1 = a("CircleUser", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662", key: "154egf" }]
  ]), C1 = a("CircleX", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ]), zh = a("Circle", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]), Bh = a("CircuitBoard", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M11 9h4a2 2 0 0 0 2-2V3", key: "1ve2rv" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
    ["path", { d: "M7 21v-4a2 2 0 0 1 2-2h4", key: "1fwkro" }],
    ["circle", { cx: "15", cy: "15", r: "2", key: "3i40o0" }]
  ]), Fh = a("Citrus", [
    [
      "path",
      {
        d: "M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z",
        key: "4ite01"
      }
    ],
    ["path", { d: "M19.65 15.66A8 8 0 0 1 8.35 4.34", key: "1gxipu" }],
    ["path", { d: "m14 10-5.5 5.5", key: "92pfem" }],
    ["path", { d: "M14 17.85V10H6.15", key: "xqmtsk" }]
  ]), Vh = a("Clapperboard", [
    [
      "path",
      { d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z", key: "1tn4o7" }
    ],
    ["path", { d: "m6.2 5.3 3.1 3.9", key: "iuk76l" }],
    ["path", { d: "m12.4 3.4 3.1 4", key: "6hsd6n" }],
    ["path", { d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z", key: "ltgou9" }]
  ]), Dh = a("ClipboardCheck", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ],
    ["path", { d: "m9 14 2 2 4-4", key: "df797q" }]
  ]), Rh = a("ClipboardCopy", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2", key: "4jdomd" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v4", key: "3hqy98" }],
    ["path", { d: "M21 14H11", key: "1bme5i" }],
    ["path", { d: "m15 10-4 4 4 4", key: "5dvupr" }]
  ]), jh = a("ClipboardList", [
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
  ]), Th = a("ClipboardMinus", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ],
    ["path", { d: "M9 14h6", key: "159ibu" }]
  ]), Oh = a("ClipboardPaste", [
    [
      "path",
      { d: "M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z", key: "1pp7kr" }
    ],
    [
      "path",
      {
        d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10",
        key: "2ik1ml"
      }
    ],
    ["path", { d: "m17 10 4 4-4 4", key: "vp2hj1" }]
  ]), w1 = a("ClipboardPenLine", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", key: "1oijnt" }],
    ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5", key: "1but9f" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 1.73 1", key: "1p8n7l" }],
    ["path", { d: "M8 18h1", key: "13wk12" }],
    [
      "path",
      {
        d: "M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
        key: "2t3380"
      }
    ]
  ]), f1 = a("ClipboardPen", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", key: "1oijnt" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5.5", key: "cereej" }],
    ["path", { d: "M4 13.5V6a2 2 0 0 1 2-2h2", key: "5ua5vh" }],
    [
      "path",
      {
        d: "M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
        key: "1y4qbx"
      }
    ]
  ]), Uh = a("ClipboardPlus", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ],
    ["path", { d: "M9 14h6", key: "159ibu" }],
    ["path", { d: "M12 17v-6", key: "1y8rbf" }]
  ]), Gh = a("ClipboardType", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ],
    ["path", { d: "M9 12v-1h6v1", key: "iehl6m" }],
    ["path", { d: "M11 17h2", key: "12w5me" }],
    ["path", { d: "M12 11v6", key: "1bwqyc" }]
  ]), Zh = a("ClipboardX", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ],
    ["path", { d: "m15 11-6 6", key: "1toa9n" }],
    ["path", { d: "m9 11 6 6", key: "wlibny" }]
  ]), Wh = a("Clipboard", [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ]
  ]), Eh = a("Clock1", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 14.5 8", key: "12zbmj" }]
  ]), Xh = a("Clock10", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 8 10", key: "atfzqc" }]
  ]), Nh = a("Clock11", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 9.5 8", key: "l5bg6f" }]
  ]), Kh = a("Clock12", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12", key: "1fub01" }]
  ]), Jh = a("Clock2", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16 10", key: "1g230d" }]
  ]), Qh = a("Clock3", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
  ]), Yh = a("Clock4", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
  ]), _h = a("Clock5", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 14.5 16", key: "1pcbox" }]
  ]), $h = a("Clock6", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 12 16.5", key: "hb2qv6" }]
  ]), ei = a("Clock7", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 9.5 16", key: "ka3394" }]
  ]), ai = a("Clock8", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 8 14", key: "tmc9b4" }]
  ]), ti = a("Clock9", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 7.5 12", key: "1k60p0" }]
  ]), ci = a("ClockAlert", [
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
    ["path", { d: "M16 21.16a10 10 0 1 1 5-13.516", key: "cxo92l" }],
    ["path", { d: "M20 11.5v6", key: "2ei3xq" }],
    ["path", { d: "M20 21.5h.01", key: "1r2dzp" }]
  ]), oi = a("ClockArrowDown", [
    ["path", { d: "M12.338 21.994A10 10 0 1 1 21.925 13.227", key: "1i7shu" }],
    ["path", { d: "M12 6v6l2 1", key: "19cm8n" }],
    ["path", { d: "m14 18 4 4 4-4", key: "1waygx" }],
    ["path", { d: "M18 14v8", key: "irew45" }]
  ]), hi = a("ClockArrowUp", [
    ["path", { d: "M13.228 21.925A10 10 0 1 1 21.994 12.338", key: "1fzlyi" }],
    ["path", { d: "M12 6v6l1.562.781", key: "1ujuk9" }],
    ["path", { d: "m14 18 4-4 4 4", key: "ftkppy" }],
    ["path", { d: "M18 22v-8", key: "su0gjh" }]
  ]), ii = a("Clock", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
  ]), di = a("CloudAlert", [
    ["path", { d: "M12 12v4", key: "tww15h" }],
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M17 18h.5a1 1 0 0 0 0-9h-1.79A7 7 0 1 0 7 17.708", key: "xsb5ju" }]
  ]), ri = a("CloudCog", [
    ["circle", { cx: "12", cy: "17", r: "3", key: "1spfwm" }],
    ["path", { d: "M4.2 15.1A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2", key: "zaobp" }],
    ["path", { d: "m15.7 18.4-.9-.3", key: "4qxpbn" }],
    ["path", { d: "m9.2 15.9-.9-.3", key: "17q7o2" }],
    ["path", { d: "m10.6 20.7.3-.9", key: "1pf4s2" }],
    ["path", { d: "m13.1 14.2.3-.9", key: "1mnuqm" }],
    ["path", { d: "m13.6 20.7-.4-1", key: "1jpd1m" }],
    ["path", { d: "m10.8 14.3-.4-1", key: "17ugyy" }],
    ["path", { d: "m8.3 18.6 1-.4", key: "s42vdx" }],
    ["path", { d: "m14.7 15.8 1-.4", key: "2wizun" }]
  ]), S1 = a("CloudDownload", [
    ["path", { d: "M12 13v8l-4-4", key: "1f5nwf" }],
    ["path", { d: "m12 21 4-4", key: "1lfcce" }],
    ["path", { d: "M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284", key: "ui1hmy" }]
  ]), ni = a("CloudDrizzle", [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M8 19v1", key: "1dk2by" }],
    ["path", { d: "M8 14v1", key: "84yxot" }],
    ["path", { d: "M16 19v1", key: "v220m7" }],
    ["path", { d: "M16 14v1", key: "g12gj6" }],
    ["path", { d: "M12 21v1", key: "q8vafk" }],
    ["path", { d: "M12 16v1", key: "1mx6rx" }]
  ]), yi = a("CloudFog", [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M16 17H7", key: "pygtm1" }],
    ["path", { d: "M17 21H9", key: "1u2q02" }]
  ]), li = a("CloudHail", [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M16 14v2", key: "a1is7l" }],
    ["path", { d: "M8 14v2", key: "1e9m6t" }],
    ["path", { d: "M16 20h.01", key: "xwek51" }],
    ["path", { d: "M8 20h.01", key: "1vjney" }],
    ["path", { d: "M12 16v2", key: "z66u1j" }],
    ["path", { d: "M12 22h.01", key: "1urd7a" }]
  ]), ki = a("CloudLightning", [
    ["path", { d: "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973", key: "1cez44" }],
    ["path", { d: "m13 12-3 5h4l-3 5", key: "1t22er" }]
  ]), pi = a("CloudMoonRain", [
    ["path", { d: "M10.188 8.5A6 6 0 0 1 16 4a1 1 0 0 0 6 6 6 6 0 0 1-3 5.197", key: "erj67n" }],
    ["path", { d: "M11 20v2", key: "174qtz" }],
    ["path", { d: "M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24", key: "1qmrp3" }],
    ["path", { d: "M7 19v2", key: "12npes" }]
  ]), si = a("CloudMoon", [
    ["path", { d: "M10.188 8.5A6 6 0 0 1 16 4a1 1 0 0 0 6 6 6 6 0 0 1-3 5.197", key: "erj67n" }],
    ["path", { d: "M13 16a3 3 0 1 1 0 6H7a5 5 0 1 1 4.9-6Z", key: "p44pc9" }]
  ]), ui = a("CloudOff", [
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193", key: "yfwify" }],
    [
      "path",
      { d: "M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07", key: "jlfiyv" }
    ]
  ]), Mi = a("CloudRainWind", [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "m9.2 22 3-7", key: "sb5f6j" }],
    ["path", { d: "m9 13-3 7", key: "500co5" }],
    ["path", { d: "m17 13-3 7", key: "8t2fiy" }]
  ]), gi = a("CloudRain", [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M16 14v6", key: "1j4efv" }],
    ["path", { d: "M8 14v6", key: "17c4r9" }],
    ["path", { d: "M12 16v6", key: "c8a4gj" }]
  ]), vi = a("CloudSnow", [
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "M8 15h.01", key: "a7atzg" }],
    ["path", { d: "M8 19h.01", key: "puxtts" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }],
    ["path", { d: "M12 21h.01", key: "h35vbk" }],
    ["path", { d: "M16 15h.01", key: "rnfrdf" }],
    ["path", { d: "M16 19h.01", key: "1vcnzz" }]
  ]), mi = a("CloudSunRain", [
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
    ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128", key: "dpwdj0" }],
    ["path", { d: "M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24", key: "1qmrp3" }],
    ["path", { d: "M11 20v2", key: "174qtz" }],
    ["path", { d: "M7 19v2", key: "12npes" }]
  ]), Li = a("CloudSun", [
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
    ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128", key: "dpwdj0" }],
    ["path", { d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z", key: "s09mg5" }]
  ]), I1 = a("CloudUpload", [
    ["path", { d: "M12 13v8", key: "1l5pq0" }],
    ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
    ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
  ]), xi = a("Cloud", [
    ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]
  ]), Ci = a("Cloudy", [
    ["path", { d: "M17.5 21H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "gqqjvc" }],
    ["path", { d: "M22 10a3 3 0 0 0-3-3h-2.207a5.502 5.502 0 0 0-10.702.5", key: "1p2s76" }]
  ]), wi = a("Clover", [
    ["path", { d: "M16.17 7.83 2 22", key: "t58vo8" }],
    [
      "path",
      {
        d: "M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12",
        key: "17k36q"
      }
    ],
    ["path", { d: "m7.83 7.83 8.34 8.34", key: "1d7sxk" }]
  ]), fi = a("Club", [
    [
      "path",
      {
        d: "M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z",
        key: "27yuqz"
      }
    ],
    ["path", { d: "M12 17.66L12 22", key: "ogfahf" }]
  ]), q1 = a("CodeXml", [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ]), Si = a("Code", [
    ["polyline", { points: "16 18 22 12 16 6", key: "z7tu5w" }],
    ["polyline", { points: "8 6 2 12 8 18", key: "1eg1df" }]
  ]), Ii = a("Codepen", [
    ["polygon", { points: "12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2", key: "srzb37" }],
    ["line", { x1: "12", x2: "12", y1: "22", y2: "15.5", key: "1t73f2" }],
    ["polyline", { points: "22 8.5 12 15.5 2 8.5", key: "ajlxae" }],
    ["polyline", { points: "2 15.5 12 8.5 22 15.5", key: "susrui" }],
    ["line", { x1: "12", x2: "12", y1: "2", y2: "8.5", key: "2cldga" }]
  ]), qi = a("Codesandbox", [
    [
      "path",
      {
        d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
        key: "yt0hxn"
      }
    ],
    ["polyline", { points: "7.5 4.21 12 6.81 16.5 4.21", key: "fabo96" }],
    ["polyline", { points: "7.5 19.79 7.5 14.6 3 12", key: "z377f1" }],
    ["polyline", { points: "21 12 16.5 14.6 16.5 19.79", key: "9nrev1" }],
    ["polyline", { points: "3.27 6.96 12 12.01 20.73 6.96", key: "1180pa" }],
    ["line", { x1: "12", x2: "12", y1: "22.08", y2: "12", key: "3z3uq6" }]
  ]), bi = a("Coffee", [
    ["path", { d: "M10 2v2", key: "7u0qdc" }],
    ["path", { d: "M14 2v2", key: "6buw04" }],
    [
      "path",
      {
        d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
        key: "pwadti"
      }
    ],
    ["path", { d: "M6 2v2", key: "colzsn" }]
  ]), Ai = a("Cog", [
    ["path", { d: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", key: "sobvz5" }],
    ["path", { d: "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z", key: "11i496" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 22v-2", key: "1osdcq" }],
    ["path", { d: "m17 20.66-1-1.73", key: "eq3orb" }],
    ["path", { d: "M11 10.27 7 3.34", key: "16pf9h" }],
    ["path", { d: "m20.66 17-1.73-1", key: "sg0v6f" }],
    ["path", { d: "m3.34 7 1.73 1", key: "1ulond" }],
    ["path", { d: "M14 12h8", key: "4f43i9" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "m20.66 7-1.73 1", key: "1ow05n" }],
    ["path", { d: "m3.34 17 1.73-1", key: "nuk764" }],
    ["path", { d: "m17 3.34-1 1.73", key: "2wel8s" }],
    ["path", { d: "m11 13.73-4 6.93", key: "794ttg" }]
  ]), Hi = a("Coins", [
    ["circle", { cx: "8", cy: "8", r: "6", key: "3yglwk" }],
    ["path", { d: "M18.09 10.37A6 6 0 1 1 10.34 18", key: "t5s6rm" }],
    ["path", { d: "M7 6h1v4", key: "1obek4" }],
    ["path", { d: "m16.71 13.88.7.71-2.82 2.82", key: "1rbuyh" }]
  ]), b1 = a("Columns2", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M12 3v18", key: "108xh3" }]
  ]), A1 = a("Columns3", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }]
  ]), Pi = a("Columns4", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M7.5 3v18", key: "w0wo6v" }],
    ["path", { d: "M12 3v18", key: "108xh3" }],
    ["path", { d: "M16.5 3v18", key: "10tjh1" }]
  ]), zi = a("Combine", [
    ["path", { d: "M10 18H5a3 3 0 0 1-3-3v-1", key: "ru65g8" }],
    ["path", { d: "M14 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2", key: "e30een" }],
    ["path", { d: "M20 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2", key: "2ahx8o" }],
    ["path", { d: "m7 21 3-3-3-3", key: "127cv2" }],
    ["rect", { x: "14", y: "14", width: "8", height: "8", rx: "2", key: "1b0bso" }],
    ["rect", { x: "2", y: "2", width: "8", height: "8", rx: "2", key: "1x09vl" }]
  ]), Bi = a("Command", [
    [
      "path",
      { d: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3", key: "11bfej" }
    ]
  ]), Fi = a("Compass", [
    [
      "path",
      {
        d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
        key: "9ktpf1"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]), Vi = a("Component", [
    [
      "path",
      {
        d: "M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z",
        key: "1uwlt4"
      }
    ],
    [
      "path",
      {
        d: "M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z",
        key: "10291m"
      }
    ],
    [
      "path",
      {
        d: "M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z",
        key: "1tqoq1"
      }
    ],
    [
      "path",
      {
        d: "M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z",
        key: "1x6lto"
      }
    ]
  ]), Di = a("Computer", [
    ["rect", { width: "14", height: "8", x: "5", y: "2", rx: "2", key: "wc9tft" }],
    ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", key: "w68u3i" }],
    ["path", { d: "M6 18h2", key: "rwmk9e" }],
    ["path", { d: "M12 18h6", key: "aqd8w3" }]
  ]), Ri = a("ConciergeBell", [
    [
      "path",
      { d: "M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z", key: "1pvr1r" }
    ],
    ["path", { d: "M20 16a8 8 0 1 0-16 0", key: "1pa543" }],
    ["path", { d: "M12 4v4", key: "1bq03y" }],
    ["path", { d: "M10 4h4", key: "1xpv9s" }]
  ]), ji = a("Cone", [
    ["path", { d: "m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98", key: "53pte7" }],
    ["ellipse", { cx: "12", cy: "19", rx: "9", ry: "3", key: "1ji25f" }]
  ]), Ti = a("Construction", [
    ["rect", { x: "2", y: "6", width: "20", height: "8", rx: "1", key: "1estib" }],
    ["path", { d: "M17 14v7", key: "7m2elx" }],
    ["path", { d: "M7 14v7", key: "1cm7wv" }],
    ["path", { d: "M17 3v3", key: "1v4jwn" }],
    ["path", { d: "M7 3v3", key: "7o6guu" }],
    ["path", { d: "M10 14 2.3 6.3", key: "1023jk" }],
    ["path", { d: "m14 6 7.7 7.7", key: "1s8pl2" }],
    ["path", { d: "m8 6 8 8", key: "hl96qh" }]
  ]), H1 = a("ContactRound", [
    ["path", { d: "M16 2v2", key: "scm5qe" }],
    ["path", { d: "M17.915 22a6 6 0 0 0-12 0", key: "suqz9p" }],
    ["path", { d: "M8 2v2", key: "pbkmx" }],
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", key: "12vinp" }]
  ]), Oi = a("Contact", [
    ["path", { d: "M16 2v2", key: "scm5qe" }],
    ["path", { d: "M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2", key: "1waht3" }],
    ["path", { d: "M8 2v2", key: "pbkmx" }],
    ["circle", { cx: "12", cy: "11", r: "3", key: "itu57m" }],
    ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", key: "12vinp" }]
  ]), Ui = a("Container", [
    [
      "path",
      {
        d: "M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z",
        key: "1t2lqe"
      }
    ],
    ["path", { d: "M10 21.9V14L2.1 9.1", key: "o7czzq" }],
    ["path", { d: "m10 14 11.9-6.9", key: "zm5e20" }],
    ["path", { d: "M14 19.8v-8.1", key: "159ecu" }],
    ["path", { d: "M18 17.5V9.4", key: "11uown" }]
  ]), Gi = a("Contrast", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 18a6 6 0 0 0 0-12v12z", key: "j4l70d" }]
  ]), Zi = a("Cookie", [
    ["path", { d: "M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5", key: "laymnq" }],
    ["path", { d: "M8.5 8.5v.01", key: "ue8clq" }],
    ["path", { d: "M16 15.5v.01", key: "14dtrp" }],
    ["path", { d: "M12 12v.01", key: "u5ubse" }],
    ["path", { d: "M11 17v.01", key: "1hyl5a" }],
    ["path", { d: "M7 14v.01", key: "uct60s" }]
  ]), Wi = a("CookingPot", [
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
    ["path", { d: "M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8", key: "u0tga0" }],
    ["path", { d: "m4 8 16-4", key: "16g0ng" }],
    [
      "path",
      {
        d: "m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8",
        key: "12cejc"
      }
    ]
  ]), Ei = a("CopyCheck", [
    ["path", { d: "m12 15 2 2 4-4", key: "2c609p" }],
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]), Xi = a("CopyMinus", [
    ["line", { x1: "12", x2: "18", y1: "15", y2: "15", key: "1nscbv" }],
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]), Ni = a("CopyPlus", [
    ["line", { x1: "15", x2: "15", y1: "12", y2: "18", key: "1p7wdc" }],
    ["line", { x1: "12", x2: "18", y1: "15", y2: "15", key: "1nscbv" }],
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]), Ki = a("CopySlash", [
    ["line", { x1: "12", x2: "18", y1: "18", y2: "12", key: "ebkxgr" }],
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]), Ji = a("CopyX", [
    ["line", { x1: "12", x2: "18", y1: "12", y2: "18", key: "1rg63v" }],
    ["line", { x1: "12", x2: "18", y1: "18", y2: "12", key: "ebkxgr" }],
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]), Qi = a("Copy", [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]), Yi = a("Copyleft", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9.17 14.83a4 4 0 1 0 0-5.66", key: "1sveal" }]
  ]), _i = a("Copyright", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M14.83 14.83a4 4 0 1 1 0-5.66", key: "1i56pz" }]
  ]), $i = a("CornerDownLeft", [
    ["polyline", { points: "9 10 4 15 9 20", key: "r3jprv" }],
    ["path", { d: "M20 4v7a4 4 0 0 1-4 4H4", key: "6o5b7l" }]
  ]), ed = a("CornerDownRight", [
    ["polyline", { points: "15 10 20 15 15 20", key: "1q7qjw" }],
    ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12", key: "z08zvw" }]
  ]), ad = a("CornerLeftDown", [
    ["polyline", { points: "14 15 9 20 4 15", key: "nkc4i" }],
    ["path", { d: "M20 4h-7a4 4 0 0 0-4 4v12", key: "nbpdq2" }]
  ]), td = a("CornerLeftUp", [
    ["polyline", { points: "14 9 9 4 4 9", key: "m9oyvo" }],
    ["path", { d: "M20 20h-7a4 4 0 0 1-4-4V4", key: "1blwi3" }]
  ]), cd = a("CornerRightDown", [
    ["polyline", { points: "10 15 15 20 20 15", key: "axus6l" }],
    ["path", { d: "M4 4h7a4 4 0 0 1 4 4v12", key: "wcbgct" }]
  ]), od = a("CornerRightUp", [
    ["polyline", { points: "10 9 15 4 20 9", key: "1lr6px" }],
    ["path", { d: "M4 20h7a4 4 0 0 0 4-4V4", key: "1plgdj" }]
  ]), hd = a("CornerUpLeft", [
    ["polyline", { points: "9 14 4 9 9 4", key: "881910" }],
    ["path", { d: "M20 20v-7a4 4 0 0 0-4-4H4", key: "1nkjon" }]
  ]), id = a("CornerUpRight", [
    ["polyline", { points: "15 14 20 9 15 4", key: "1tbx3s" }],
    ["path", { d: "M4 20v-7a4 4 0 0 1 4-4h12", key: "1lu4f8" }]
  ]), dd = a("Cpu", [
    ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" }],
    ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }],
    ["path", { d: "M15 2v2", key: "13l42r" }],
    ["path", { d: "M15 20v2", key: "15mkzm" }],
    ["path", { d: "M2 15h2", key: "1gxd5l" }],
    ["path", { d: "M2 9h2", key: "1bbxkp" }],
    ["path", { d: "M20 15h2", key: "19e6y8" }],
    ["path", { d: "M20 9h2", key: "19tzq7" }],
    ["path", { d: "M9 2v2", key: "165o2o" }],
    ["path", { d: "M9 20v2", key: "i2bqo8" }]
  ]), rd = a("CreativeCommons", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    [
      "path",
      { d: "M10 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1", key: "1ss3eq" }
    ],
    [
      "path",
      { d: "M17 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1", key: "1od56t" }
    ]
  ]), nd = a("CreditCard", [
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
  ]), yd = a("Croissant", [
    [
      "path",
      {
        d: "m4.6 13.11 5.79-3.21c1.89-1.05 4.79 1.78 3.71 3.71l-3.22 5.81C8.8 23.16.79 15.23 4.6 13.11Z",
        key: "1ozxlb"
      }
    ],
    [
      "path",
      {
        d: "m10.5 9.5-1-2.29C9.2 6.48 8.8 6 8 6H4.5C2.79 6 2 6.5 2 8.5a7.71 7.71 0 0 0 2 4.83",
        key: "ffuyb5"
      }
    ],
    ["path", { d: "M8 6c0-1.55.24-4-2-4-2 0-2.5 2.17-2.5 4", key: "osnpzi" }],
    [
      "path",
      {
        d: "m14.5 13.5 2.29 1c.73.3 1.21.7 1.21 1.5v3.5c0 1.71-.5 2.5-2.5 2.5a7.71 7.71 0 0 1-4.83-2",
        key: "1vubaw"
      }
    ],
    ["path", { d: "M18 16c1.55 0 4-.24 4 2 0 2-2.17 2.5-4 2.5", key: "wxr772" }]
  ]), ld = a("Crop", [
    ["path", { d: "M6 2v14a2 2 0 0 0 2 2h14", key: "ron5a4" }],
    ["path", { d: "M18 22V8a2 2 0 0 0-2-2H2", key: "7s9ehn" }]
  ]), kd = a("Cross", [
    [
      "path",
      {
        d: "M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z",
        key: "1xbrqy"
      }
    ]
  ]), pd = a("Crosshair", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
    ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
    ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
    ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
  ]), sd = a("Crown", [
    [
      "path",
      {
        d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
        key: "1vdc57"
      }
    ],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]), ud = a("Cuboid", [
    [
      "path",
      {
        d: "m21.12 6.4-6.05-4.06a2 2 0 0 0-2.17-.05L2.95 8.41a2 2 0 0 0-.95 1.7v5.82a2 2 0 0 0 .88 1.66l6.05 4.07a2 2 0 0 0 2.17.05l9.95-6.12a2 2 0 0 0 .95-1.7V8.06a2 2 0 0 0-.88-1.66Z",
        key: "1u2ovd"
      }
    ],
    ["path", { d: "M10 22v-8L2.25 9.15", key: "11pn4q" }],
    ["path", { d: "m10 14 11.77-6.87", key: "1kt1wh" }]
  ]), Md = a("CupSoda", [
    ["path", { d: "m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8", key: "8166m8" }],
    ["path", { d: "M5 8h14", key: "pcz4l3" }],
    ["path", { d: "M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0", key: "yjz344" }],
    ["path", { d: "m12 8 1-6h2", key: "3ybfa4" }]
  ]), gd = a("Currency", [
    ["circle", { cx: "12", cy: "12", r: "8", key: "46899m" }],
    ["line", { x1: "3", x2: "6", y1: "3", y2: "6", key: "1jkytn" }],
    ["line", { x1: "21", x2: "18", y1: "3", y2: "6", key: "14zfjt" }],
    ["line", { x1: "3", x2: "6", y1: "21", y2: "18", key: "iusuec" }],
    ["line", { x1: "21", x2: "18", y1: "21", y2: "18", key: "yj2dd7" }]
  ]), vd = a("Cylinder", [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 5v14a9 3 0 0 0 18 0V5", key: "aqi0yr" }]
  ]), md = a("Dam", [
    [
      "path",
      { d: "M11 11.31c1.17.56 1.54 1.69 3.5 1.69 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1", key: "157kva" }
    ],
    ["path", { d: "M11.75 18c.35.5 1.45 1 2.75 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1", key: "d7q6m6" }],
    ["path", { d: "M2 10h4", key: "l0bgd4" }],
    ["path", { d: "M2 14h4", key: "1gsvsf" }],
    ["path", { d: "M2 18h4", key: "1bu2t1" }],
    ["path", { d: "M2 6h4", key: "aawbzj" }],
    [
      "path",
      { d: "M7 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1L10 4a1 1 0 0 0-1-1z", key: "pr6s65" }
    ]
  ]), Ld = a("DatabaseBackup", [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 12a9 3 0 0 0 5 2.69", key: "1ui2ym" }],
    ["path", { d: "M21 9.3V5", key: "6k6cib" }],
    ["path", { d: "M3 5v14a9 3 0 0 0 6.47 2.88", key: "i62tjy" }],
    ["path", { d: "M12 12v4h4", key: "1bxaet" }],
    [
      "path",
      {
        d: "M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16",
        key: "1f4ei9"
      }
    ]
  ]), xd = a("DatabaseZap", [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 5V19A9 3 0 0 0 15 21.84", key: "14ibmq" }],
    ["path", { d: "M21 5V8", key: "1marbg" }],
    ["path", { d: "M21 12L18 17H22L19 22", key: "zafso" }],
    ["path", { d: "M3 12A9 3 0 0 0 14.59 14.87", key: "1y4wr8" }]
  ]), Cd = a("Database", [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
    ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
  ]), wd = a("Delete", [
    [
      "path",
      {
        d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",
        key: "1yo7s0"
      }
    ],
    ["path", { d: "m12 9 6 6", key: "anjzzh" }],
    ["path", { d: "m18 9-6 6", key: "1fp51s" }]
  ]), fd = a("Dessert", [
    ["circle", { cx: "12", cy: "4", r: "2", key: "muu5ef" }],
    [
      "path",
      {
        d: "M10.2 3.2C5.5 4 2 8.1 2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4 0c0-4.9-3.5-9-8.2-9.8",
        key: "lfo06j"
      }
    ],
    ["path", { d: "M3.2 14.8a9 9 0 0 0 17.6 0", key: "12xarc" }]
  ]), Sd = a("Diameter", [
    ["circle", { cx: "19", cy: "19", r: "2", key: "17f5cg" }],
    ["circle", { cx: "5", cy: "5", r: "2", key: "1gwv83" }],
    ["path", { d: "M6.48 3.66a10 10 0 0 1 13.86 13.86", key: "xr8kdq" }],
    ["path", { d: "m6.41 6.41 11.18 11.18", key: "uhpjw7" }],
    ["path", { d: "M3.66 6.48a10 10 0 0 0 13.86 13.86", key: "cldpwv" }]
  ]), Id = a("DiamondMinus", [
    [
      "path",
      {
        d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z",
        key: "1ey20j"
      }
    ],
    ["path", { d: "M8 12h8", key: "1wcyev" }]
  ]), P1 = a("DiamondPercent", [
    [
      "path",
      {
        d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z",
        key: "1tpxz2"
      }
    ],
    ["path", { d: "M9.2 9.2h.01", key: "1b7bvt" }],
    ["path", { d: "m14.5 9.5-5 5", key: "17q4r4" }],
    ["path", { d: "M14.7 14.8h.01", key: "17nsh4" }]
  ]), qd = a("DiamondPlus", [
    ["path", { d: "M12 8v8", key: "napkw2" }],
    [
      "path",
      {
        d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z",
        key: "1ey20j"
      }
    ],
    ["path", { d: "M8 12h8", key: "1wcyev" }]
  ]), bd = a("Diamond", [
    [
      "path",
      {
        d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z",
        key: "1f1r0c"
      }
    ]
  ]), Ad = a("Dice1", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }]
  ]), Hd = a("Dice2", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M15 9h.01", key: "x1ddxp" }],
    ["path", { d: "M9 15h.01", key: "fzyn71" }]
  ]), Pd = a("Dice3", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M16 8h.01", key: "cr5u4v" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M8 16h.01", key: "18s6g9" }]
  ]), zd = a("Dice4", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M16 8h.01", key: "cr5u4v" }],
    ["path", { d: "M8 8h.01", key: "1e4136" }],
    ["path", { d: "M8 16h.01", key: "18s6g9" }],
    ["path", { d: "M16 16h.01", key: "1f9h7w" }]
  ]), Bd = a("Dice5", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M16 8h.01", key: "cr5u4v" }],
    ["path", { d: "M8 8h.01", key: "1e4136" }],
    ["path", { d: "M8 16h.01", key: "18s6g9" }],
    ["path", { d: "M16 16h.01", key: "1f9h7w" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }]
  ]), Fd = a("Dice6", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M16 8h.01", key: "cr5u4v" }],
    ["path", { d: "M16 12h.01", key: "1l6xoz" }],
    ["path", { d: "M16 16h.01", key: "1f9h7w" }],
    ["path", { d: "M8 8h.01", key: "1e4136" }],
    ["path", { d: "M8 12h.01", key: "czm47f" }],
    ["path", { d: "M8 16h.01", key: "18s6g9" }]
  ]), Vd = a("Dices", [
    ["rect", { width: "12", height: "12", x: "2", y: "10", rx: "2", ry: "2", key: "6agr2n" }],
    [
      "path",
      { d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6", key: "1o487t" }
    ],
    ["path", { d: "M6 18h.01", key: "uhywen" }],
    ["path", { d: "M10 14h.01", key: "ssrbsk" }],
    ["path", { d: "M15 6h.01", key: "cblpky" }],
    ["path", { d: "M18 9h.01", key: "2061c0" }]
  ]), Dd = a("Diff", [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]), Rd = a("Disc2", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }]
  ]), jd = a("Disc3", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M6 12c0-1.7.7-3.2 1.8-4.2", key: "oqkarx" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["path", { d: "M18 12c0 1.7-.7 3.2-1.8 4.2", key: "1eah9h" }]
  ]), Td = a("DiscAlbum", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["circle", { cx: "12", cy: "12", r: "5", key: "nd82uf" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }]
  ]), Od = a("Disc", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]), Ud = a("Divide", [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]), Gd = a("DnaOff", [
    ["path", { d: "M15 2c-1.35 1.5-2.092 3-2.5 4.5L14 8", key: "1bivrr" }],
    ["path", { d: "m17 6-2.891-2.891", key: "xu6p2f" }],
    ["path", { d: "M2 15c3.333-3 6.667-3 10-3", key: "nxix30" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "m20 9 .891.891", key: "3xwk7g" }],
    ["path", { d: "M22 9c-1.5 1.35-3 2.092-4.5 2.5l-1-1", key: "18cutr" }],
    ["path", { d: "M3.109 14.109 4 15", key: "q76aoh" }],
    ["path", { d: "m6.5 12.5 1 1", key: "cs35ky" }],
    ["path", { d: "m7 18 2.891 2.891", key: "1sisit" }],
    ["path", { d: "M9 22c1.35-1.5 2.092-3 2.5-4.5L10 16", key: "rlvei3" }]
  ]), Zd = a("Dna", [
    ["path", { d: "m10 16 1.5 1.5", key: "11lckj" }],
    ["path", { d: "m14 8-1.5-1.5", key: "1ohn8i" }],
    ["path", { d: "M15 2c-1.798 1.998-2.518 3.995-2.807 5.993", key: "80uv8i" }],
    ["path", { d: "m16.5 10.5 1 1", key: "696xn5" }],
    ["path", { d: "m17 6-2.891-2.891", key: "xu6p2f" }],
    ["path", { d: "M2 15c6.667-6 13.333 0 20-6", key: "1pyr53" }],
    ["path", { d: "m20 9 .891.891", key: "3xwk7g" }],
    ["path", { d: "M3.109 14.109 4 15", key: "q76aoh" }],
    ["path", { d: "m6.5 12.5 1 1", key: "cs35ky" }],
    ["path", { d: "m7 18 2.891 2.891", key: "1sisit" }],
    ["path", { d: "M9 22c1.798-1.998 2.518-3.995 2.807-5.993", key: "q3hbxp" }]
  ]), Wd = a("Dock", [
    ["path", { d: "M2 8h20", key: "d11cs7" }],
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
    ["path", { d: "M6 16h12", key: "u522kt" }]
  ]), Ed = a("Dog", [
    ["path", { d: "M11.25 16.25h1.5L12 17z", key: "w7jh35" }],
    ["path", { d: "M16 14v.5", key: "1lajdz" }],
    [
      "path",
      {
        d: "M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309",
        key: "u7s9ue"
      }
    ],
    ["path", { d: "M8 14v.5", key: "1nzgdb" }],
    [
      "path",
      {
        d: "M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5",
        key: "v8hric"
      }
    ]
  ]), Xd = a("DollarSign", [
    ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
    ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
  ]), Nd = a("Donut", [
    [
      "path",
      {
        d: "M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4 10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3",
        key: "19sr3x"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]), Kd = a("DoorClosed", [
    ["path", { d: "M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14", key: "36qu9e" }],
    ["path", { d: "M2 20h20", key: "owomy5" }],
    ["path", { d: "M14 12v.01", key: "xfcn54" }]
  ]), Jd = a("DoorOpen", [
    ["path", { d: "M13 4h3a2 2 0 0 1 2 2v14", key: "hrm0s9" }],
    ["path", { d: "M2 20h3", key: "1gaodv" }],
    ["path", { d: "M13 20h9", key: "s90cdi" }],
    ["path", { d: "M10 12v.01", key: "vx6srw" }],
    [
      "path",
      {
        d: "M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z",
        key: "199qr4"
      }
    ]
  ]), Qd = a("Dot", [
    ["circle", { cx: "12.1", cy: "12.1", r: "1", key: "18d7e5" }]
  ]), Yd = a("Download", [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
    ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
  ]), _d = a("DraftingCompass", [
    ["path", { d: "m12.99 6.74 1.93 3.44", key: "iwagvd" }],
    ["path", { d: "M19.136 12a10 10 0 0 1-14.271 0", key: "ppmlo4" }],
    ["path", { d: "m21 21-2.16-3.84", key: "vylbct" }],
    ["path", { d: "m3 21 8.02-14.26", key: "1ssaw4" }],
    ["circle", { cx: "12", cy: "5", r: "2", key: "f1ur92" }]
  ]), $d = a("Drama", [
    ["path", { d: "M10 11h.01", key: "d2at3l" }],
    ["path", { d: "M14 6h.01", key: "k028ub" }],
    ["path", { d: "M18 6h.01", key: "1v4wsw" }],
    ["path", { d: "M6.5 13.1h.01", key: "1748ia" }],
    ["path", { d: "M22 5c0 9-4 12-6 12s-6-3-6-12c0-2 2-3 6-3s6 1 6 3", key: "172yzv" }],
    ["path", { d: "M17.4 9.9c-.8.8-2 .8-2.8 0", key: "1obv0w" }],
    [
      "path",
      {
        d: "M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7",
        key: "rqjl8i"
      }
    ],
    ["path", { d: "M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4", key: "1mr6wy" }]
  ]), er = a("Dribbble", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94", key: "hpej1" }],
    ["path", { d: "M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32", key: "1tr44o" }],
    ["path", { d: "M8.56 2.75c4.37 6 6 9.42 8 17.72", key: "kbh691" }]
  ]), ar = a("Drill", [
    [
      "path",
      { d: "M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z", key: "ioqxb1" }
    ],
    [
      "path",
      {
        d: "M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8",
        key: "1rs59n"
      }
    ],
    ["path", { d: "M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3", key: "105ega" }],
    ["path", { d: "M18 6h4", key: "66u95g" }],
    ["path", { d: "m5 10-2 8", key: "xt2lic" }],
    ["path", { d: "m7 18 2-8", key: "1bzku2" }]
  ]), tr = a("DropletOff", [
    [
      "path",
      {
        d: "M18.715 13.186C18.29 11.858 17.384 10.607 16 9.5c-2-1.6-3.5-4-4-6.5a10.7 10.7 0 0 1-.884 2.586",
        key: "8suz2t"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    [
      "path",
      { d: "M8.795 8.797A11 11 0 0 1 8 9.5C6 11.1 5 13 5 15a7 7 0 0 0 13.222 3.208", key: "19dw9m" }
    ]
  ]), cr = a("Droplet", [
    [
      "path",
      {
        d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z",
        key: "c7niix"
      }
    ]
  ]), or = a("Droplets", [
    [
      "path",
      {
        d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
        key: "1ptgy4"
      }
    ],
    [
      "path",
      {
        d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
        key: "1sl1rz"
      }
    ]
  ]), hr = a("Drum", [
    ["path", { d: "m2 2 8 8", key: "1v6059" }],
    ["path", { d: "m22 2-8 8", key: "173r8a" }],
    ["ellipse", { cx: "12", cy: "9", rx: "10", ry: "5", key: "liohsx" }],
    ["path", { d: "M7 13.4v7.9", key: "1yi6u9" }],
    ["path", { d: "M12 14v8", key: "1tn2tj" }],
    ["path", { d: "M17 13.4v7.9", key: "eqz2v3" }],
    ["path", { d: "M2 9v8a10 5 0 0 0 20 0V9", key: "1750ul" }]
  ]), ir = a("Drumstick", [
    [
      "path",
      { d: "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23", key: "1dtqwm" }
    ],
    [
      "path",
      {
        d: "m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59",
        key: "1oq1fw"
      }
    ]
  ]), dr = a("Dumbbell", [
    ["path", { d: "M14.4 14.4 9.6 9.6", key: "ic80wn" }],
    [
      "path",
      {
        d: "M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z",
        key: "nnl7wr"
      }
    ],
    ["path", { d: "m21.5 21.5-1.4-1.4", key: "1f1ice" }],
    ["path", { d: "M3.9 3.9 2.5 2.5", key: "1evmna" }],
    [
      "path",
      {
        d: "M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z",
        key: "yhosts"
      }
    ]
  ]), rr = a("EarOff", [
    ["path", { d: "M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46", key: "1qngmn" }],
    ["path", { d: "M6 8.5c0-.75.13-1.47.36-2.14", key: "b06bma" }],
    ["path", { d: "M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76", key: "g10hsz" }],
    ["path", { d: "M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18", key: "ygzou7" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), nr = a("Ear", [
    ["path", { d: "M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0", key: "1dfaln" }],
    ["path", { d: "M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4", key: "1qnva7" }]
  ]), yr = a("EarthLock", [
    ["path", { d: "M7 3.34V5a3 3 0 0 0 3 3", key: "w732o8" }],
    ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05", key: "f02343" }],
    ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }],
    ["path", { d: "M12 2a10 10 0 1 0 9.54 13", key: "zjsr6q" }],
    ["path", { d: "M20 6V4a2 2 0 1 0-4 0v2", key: "1of5e8" }],
    ["rect", { width: "8", height: "5", x: "14", y: "6", rx: "1", key: "1fmf51" }]
  ]), z1 = a("Earth", [
    ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }],
    [
      "path",
      {
        d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
        key: "1tzkfa"
      }
    ],
    ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05", key: "14pb5j" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]), lr = a("Eclipse", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a7 7 0 1 0 10 10", key: "1yuj32" }]
  ]), kr = a("EggFried", [
    ["circle", { cx: "11.5", cy: "12.5", r: "3.5", key: "1cl1mi" }],
    [
      "path",
      {
        d: "M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8Z",
        key: "165ef9"
      }
    ]
  ]), pr = a("EggOff", [
    [
      "path",
      {
        d: "M6.399 6.399C5.362 8.157 4.65 10.189 4.5 12c-.37 4.43 1.27 9.95 7.5 10 3.256-.026 5.259-1.547 6.375-3.625",
        key: "6et380"
      }
    ],
    [
      "path",
      {
        d: "M19.532 13.875A14.07 14.07 0 0 0 19.5 12c-.36-4.34-3.95-9.96-7.5-10-1.04.012-2.082.502-3.046 1.297",
        key: "gcdc3f"
      }
    ],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), sr = a("Egg", [
    [
      "path",
      {
        d: "M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z",
        key: "1c39pg"
      }
    ]
  ]), B1 = a("EllipsisVertical", [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ]), F1 = a("Ellipsis", [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
  ]), ur = a("EqualApproximately", [
    ["path", { d: "M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0", key: "yrdkhy" }],
    ["path", { d: "M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0", key: "gzkvyz" }]
  ]), Mr = a("EqualNot", [
    ["line", { x1: "5", x2: "19", y1: "9", y2: "9", key: "1nwqeh" }],
    ["line", { x1: "5", x2: "19", y1: "15", y2: "15", key: "g8yjpy" }],
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }]
  ]), gr = a("Equal", [
    ["line", { x1: "5", x2: "19", y1: "9", y2: "9", key: "1nwqeh" }],
    ["line", { x1: "5", x2: "19", y1: "15", y2: "15", key: "g8yjpy" }]
  ]), vr = a("Eraser", [
    [
      "path",
      {
        d: "m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",
        key: "182aya"
      }
    ],
    ["path", { d: "M22 21H7", key: "t4ddhn" }],
    ["path", { d: "m5 11 9 9", key: "1mo9qw" }]
  ]), mr = a("EthernetPort", [
    [
      "path",
      {
        d: "m15 20 3-3h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2l3 3z",
        key: "rbahqx"
      }
    ],
    ["path", { d: "M6 8v1", key: "1636ez" }],
    ["path", { d: "M10 8v1", key: "1talb4" }],
    ["path", { d: "M14 8v1", key: "1rsfgr" }],
    ["path", { d: "M18 8v1", key: "gnkwox" }]
  ]), Lr = a("Euro", [
    ["path", { d: "M4 10h12", key: "1y6xl8" }],
    ["path", { d: "M4 14h9", key: "1loblj" }],
    [
      "path",
      {
        d: "M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2",
        key: "1j6lzo"
      }
    ]
  ]), xr = a("Expand", [
    ["path", { d: "m21 21-6-6m6 6v-4.8m0 4.8h-4.8", key: "1c15vz" }],
    ["path", { d: "M3 16.2V21m0 0h4.8M3 21l6-6", key: "1fsnz2" }],
    ["path", { d: "M21 7.8V3m0 0h-4.8M21 3l-6 6", key: "hawz9i" }],
    ["path", { d: "M3 7.8V3m0 0h4.8M3 3l6 6", key: "u9ee12" }]
  ]), Cr = a("ExternalLink", [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]), wr = a("EyeClosed", [
    ["path", { d: "m15 18-.722-3.25", key: "1j64jw" }],
    ["path", { d: "M2 8a10.645 10.645 0 0 0 20 0", key: "1e7gxb" }],
    ["path", { d: "m20 15-1.726-2.05", key: "1cnuld" }],
    ["path", { d: "m4 15 1.726-2.05", key: "1dsqqd" }],
    ["path", { d: "m9 18 .722-3.25", key: "ypw2yx" }]
  ]), fr = a("EyeOff", [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
        key: "ct8e1f"
      }
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
        key: "13bj9a"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), Sr = a("Eye", [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]), Ir = a("Facebook", [
    [
      "path",
      { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", key: "1jg4f8" }
    ]
  ]), qr = a("Factory", [
    [
      "path",
      {
        d: "M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
        key: "159hny"
      }
    ],
    ["path", { d: "M17 18h1", key: "uldtlt" }],
    ["path", { d: "M12 18h1", key: "s9uhes" }],
    ["path", { d: "M7 18h1", key: "1neino" }]
  ]), br = a("Fan", [
    [
      "path",
      {
        d: "M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z",
        key: "484a7f"
      }
    ],
    ["path", { d: "M12 12v.01", key: "u5ubse" }]
  ]), Ar = a("FastForward", [
    ["polygon", { points: "13 19 22 12 13 5 13 19", key: "587y9g" }],
    ["polygon", { points: "2 19 11 12 2 5 2 19", key: "3pweh0" }]
  ]), Hr = a("Feather", [
    [
      "path",
      {
        d: "M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z",
        key: "18jl4k"
      }
    ],
    ["path", { d: "M16 8 2 22", key: "vp34q" }],
    ["path", { d: "M17.5 15H9", key: "1oz8nu" }]
  ]), Pr = a("Fence", [
    ["path", { d: "M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z", key: "1n2rgs" }],
    ["path", { d: "M6 8h4", key: "utf9t1" }],
    ["path", { d: "M6 18h4", key: "12yh4b" }],
    ["path", { d: "m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z", key: "3ha7mj" }],
    ["path", { d: "M14 8h4", key: "1r8wg2" }],
    ["path", { d: "M14 18h4", key: "1t3kbu" }],
    ["path", { d: "m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z", key: "dfd4e2" }]
  ]), zr = a("FerrisWheel", [
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m6.8 15-3.5 2", key: "hjy98k" }],
    ["path", { d: "m20.7 7-3.5 2", key: "f08gto" }],
    ["path", { d: "M6.8 9 3.3 7", key: "1aevh4" }],
    ["path", { d: "m20.7 17-3.5-2", key: "1liqo3" }],
    ["path", { d: "m9 22 3-8 3 8", key: "wees03" }],
    ["path", { d: "M8 22h8", key: "rmew8v" }],
    ["path", { d: "M18 18.7a9 9 0 1 0-12 0", key: "dhzg4g" }]
  ]), Br = a("Figma", [
    ["path", { d: "M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z", key: "1340ok" }],
    ["path", { d: "M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z", key: "1hz3m3" }],
    ["path", { d: "M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z", key: "1oz8n2" }],
    ["path", { d: "M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z", key: "1ff65i" }],
    ["path", { d: "M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z", key: "pdip6e" }]
  ]), Fr = a("FileArchive", [
    ["path", { d: "M10 12v-1", key: "v7bkov" }],
    ["path", { d: "M10 18v-2", key: "1cjy8d" }],
    ["path", { d: "M10 7V6", key: "dljcrl" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      { d: "M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 .274 1.01", key: "gkbcor" }
    ],
    ["circle", { cx: "10", cy: "20", r: "2", key: "1xzdoj" }]
  ]), Vr = a("FileAudio2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v2", key: "17k7jt" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["circle", { cx: "3", cy: "17", r: "1", key: "vo6nti" }],
    ["path", { d: "M2 17v-3a4 4 0 0 1 8 0v3", key: "1ggdre" }],
    ["circle", { cx: "9", cy: "17", r: "1", key: "bc1fq4" }]
  ]), Dr = a("FileAudio", [
    ["path", { d: "M17.5 22h.5a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3", key: "rslqgf" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      {
        d: "M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0",
        key: "9f7x3i"
      }
    ]
  ]), V1 = a("FileAxis3d", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m8 18 4-4", key: "12zab0" }],
    ["path", { d: "M8 10v8h8", key: "tlaukw" }]
  ]), Rr = a("FileBadge2", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m14 12.5 1 5.5-3-1-3 1 1-5.5", key: "14xlky" }]
  ]), jr = a("FileBadge", [
    ["path", { d: "M12 22h6a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3", key: "12ixgl" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", key: "u0c8gj" }],
    ["path", { d: "M7 16.5 8 22l-3-1-3 1 1-5.5", key: "5gm2nr" }]
  ]), Tr = a("FileBox", [
    ["path", { d: "M14.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "16lz6z" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      {
        d: "M3 13.1a2 2 0 0 0-1 1.76v3.24a2 2 0 0 0 .97 1.78L6 21.7a2 2 0 0 0 2.03.01L11 19.9a2 2 0 0 0 1-1.76V14.9a2 2 0 0 0-.97-1.78L8 11.3a2 2 0 0 0-2.03-.01Z",
        key: "99pj1s"
      }
    ],
    ["path", { d: "M7 17v5", key: "1yj1jh" }],
    ["path", { d: "M11.7 14.2 7 17l-4.7-2.8", key: "1yk8tc" }]
  ]), D1 = a("FileChartColumnIncreasing", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M8 18v-2", key: "qcmpov" }],
    ["path", { d: "M12 18v-4", key: "q1q25u" }],
    ["path", { d: "M16 18v-6", key: "15y0np" }]
  ]), R1 = a("FileChartColumn", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M8 18v-1", key: "zg0ygc" }],
    ["path", { d: "M12 18v-6", key: "17g6i2" }],
    ["path", { d: "M16 18v-3", key: "j5jt4h" }]
  ]), j1 = a("FileChartLine", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m16 13-3.5 3.5-2-2L8 17", key: "zz7yod" }]
  ]), T1 = a("FileChartPie", [
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M16 22h2a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3.5", key: "13ddob" }],
    ["path", { d: "M4.017 11.512a6 6 0 1 0 8.466 8.475", key: "s6vs5t" }],
    [
      "path",
      {
        d: "M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z",
        key: "1dl6s6"
      }
    ]
  ]), Or = a("FileCheck2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m3 15 2 2 4-4", key: "1lhrkk" }]
  ]), Ur = a("FileCheck", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m9 15 2 2 4-4", key: "1grp1n" }]
  ]), Gr = a("FileClock", [
    ["path", { d: "M16 22h2a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3", key: "37hlfg" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["circle", { cx: "8", cy: "16", r: "6", key: "10v15b" }],
    ["path", { d: "M9.5 17.5 8 16.25V14", key: "1o80t2" }]
  ]), Zr = a("FileCode2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m5 12-3 3 3 3", key: "oke12k" }],
    ["path", { d: "m9 18 3-3-3-3", key: "112psh" }]
  ]), Wr = a("FileCode", [
    ["path", { d: "M10 12.5 8 15l2 2.5", key: "1tg20x" }],
    ["path", { d: "m14 12.5 2 2.5-2 2.5", key: "yinavb" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", key: "1mlx9k" }]
  ]), O1 = a("FileCog", [
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m3.2 12.9-.9-.4", key: "1i3dj5" }],
    ["path", { d: "m3.2 15.1-.9.4", key: "1fvgj0" }],
    [
      "path",
      {
        d: "M4.677 21.5a2 2 0 0 0 1.313.5H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v2.5",
        key: "1yo3oz"
      }
    ],
    ["path", { d: "m4.9 11.2-.4-.9", key: "otmhb9" }],
    ["path", { d: "m4.9 16.8-.4.9", key: "1b8z07" }],
    ["path", { d: "m7.5 10.3-.4.9", key: "11k65u" }],
    ["path", { d: "m7.5 17.7-.4-.9", key: "431x55" }],
    ["path", { d: "m9.7 12.5-.9.4", key: "87sjan" }],
    ["path", { d: "m9.7 15.5-.9-.4", key: "khqm91" }],
    ["circle", { cx: "6", cy: "14", r: "3", key: "a1xfv6" }]
  ]), Er = a("FileDiff", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M9 10h6", key: "9gxzsh" }],
    ["path", { d: "M12 13V7", key: "h0r20n" }],
    ["path", { d: "M9 17h6", key: "r8uit2" }]
  ]), Xr = a("FileDigit", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["rect", { width: "4", height: "6", x: "2", y: "12", rx: "2", key: "jm304g" }],
    ["path", { d: "M10 12h2v6", key: "12zw74" }],
    ["path", { d: "M10 18h4", key: "1ulq68" }]
  ]), Nr = a("FileDown", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M12 18v-6", key: "17g6i2" }],
    ["path", { d: "m9 15 3 3 3-3", key: "1npd3o" }]
  ]), Kr = a("FileHeart", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v2", key: "17k7jt" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      {
        d: "M10.29 10.7a2.43 2.43 0 0 0-2.66-.52c-.29.12-.56.3-.78.53l-.35.34-.35-.34a2.43 2.43 0 0 0-2.65-.53c-.3.12-.56.3-.79.53-.95.94-1 2.53.2 3.74L6.5 18l3.6-3.55c1.2-1.21 1.14-2.8.19-3.74Z",
        key: "1c1fso"
      }
    ]
  ]), Jr = a("FileImage", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["circle", { cx: "10", cy: "12", r: "2", key: "737tya" }],
    ["path", { d: "m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22", key: "wt3hpn" }]
  ]), Qr = a("FileInput", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M2 15h10", key: "jfw4w8" }],
    ["path", { d: "m9 18 3-3-3-3", key: "112psh" }]
  ]), Yr = a("FileJson2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      { d: "M4 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1", key: "fq0c9t" }
    ],
    [
      "path",
      { d: "M8 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1", key: "4gibmv" }
    ]
  ]), _r = a("FileJson", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      { d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1", key: "1oajmo" }
    ],
    [
      "path",
      { d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1", key: "mpwhp6" }
    ]
  ]), $r = a("FileKey2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v6", key: "rc0qvx" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["circle", { cx: "4", cy: "16", r: "2", key: "1ehqvc" }],
    ["path", { d: "m10 10-4.5 4.5", key: "7fwrp6" }],
    ["path", { d: "m9 11 1 1", key: "wa6s5q" }]
  ]), en = a("FileKey", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["circle", { cx: "10", cy: "16", r: "2", key: "4ckbqe" }],
    ["path", { d: "m16 10-4.5 4.5", key: "7p3ebg" }],
    ["path", { d: "m15 11 1 1", key: "1bsyx3" }]
  ]), an = a("FileLock2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v1", key: "jmtmu2" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["rect", { width: "8", height: "5", x: "2", y: "13", rx: "1", key: "10y5wo" }],
    ["path", { d: "M8 13v-2a2 2 0 1 0-4 0v2", key: "1pdxzg" }]
  ]), tn = a("FileLock", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["rect", { width: "8", height: "6", x: "8", y: "12", rx: "1", key: "3yr8at" }],
    ["path", { d: "M10 12v-2a2 2 0 1 1 4 0v2", key: "j4i8d" }]
  ]), cn = a("FileMinus2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M3 15h6", key: "4e2qda" }]
  ]), on = a("FileMinus", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M9 15h6", key: "cctwl0" }]
  ]), hn = a("FileMusic", [
    ["path", { d: "M10.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8.4", key: "1d3kfm" }],
    ["path", { d: "M8 18v-7.7L16 9v7", key: "1oie6o" }],
    ["circle", { cx: "14", cy: "16", r: "2", key: "1bzzi3" }],
    ["circle", { cx: "6", cy: "18", r: "2", key: "1fncim" }]
  ]), dn = a("FileOutput", [
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M4 7V4a2 2 0 0 1 2-2 2 2 0 0 0-2 2", key: "1vk7w2" }],
    ["path", { d: "M4.063 20.999a2 2 0 0 0 2 1L18 22a2 2 0 0 0 2-2V7l-5-5H6", key: "1jink5" }],
    ["path", { d: "m5 11-3 3", key: "1dgrs4" }],
    ["path", { d: "m5 17-3-3h10", key: "1mvvaf" }]
  ]), U1 = a("FilePenLine", [
    [
      "path",
      {
        d: "m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2",
        key: "142zxg"
      }
    ],
    [
      "path",
      {
        d: "M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
        key: "2t3380"
      }
    ],
    ["path", { d: "M8 18h1", key: "13wk12" }]
  ]), G1 = a("FilePen", [
    ["path", { d: "M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5", key: "1couwa" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      {
        d: "M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
        key: "1y4qbx"
      }
    ]
  ]), rn = a("FilePlus2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M3 15h6", key: "4e2qda" }],
    ["path", { d: "M6 12v6", key: "1u72j0" }]
  ]), nn = a("FilePlus", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M9 15h6", key: "cctwl0" }],
    ["path", { d: "M12 18v-6", key: "17g6i2" }]
  ]), yn = a("FileQuestion", [
    ["path", { d: "M12 17h.01", key: "p32p05" }],
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", key: "1mlx9k" }],
    ["path", { d: "M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3", key: "mhlwft" }]
  ]), ln = a("FileScan", [
    ["path", { d: "M20 10V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4", key: "1rdf37" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M16 14a2 2 0 0 0-2 2", key: "ceaadl" }],
    ["path", { d: "M20 14a2 2 0 0 1 2 2", key: "1ny6zw" }],
    ["path", { d: "M20 22a2 2 0 0 0 2-2", key: "1l9q4k" }],
    ["path", { d: "M16 22a2 2 0 0 1-2-2", key: "1wqh5n" }]
  ]), kn = a("FileSearch2", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["circle", { cx: "11.5", cy: "14.5", r: "2.5", key: "1bq0ko" }],
    ["path", { d: "M13.3 16.3 15 18", key: "2quom7" }]
  ]), pn = a("FileSearch", [
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      { d: "M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3", key: "ms7g94" }
    ],
    ["path", { d: "m9 18-1.5-1.5", key: "1j6qii" }],
    ["circle", { cx: "5", cy: "14", r: "3", key: "ufru5t" }]
  ]), sn = a("FileSliders", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["path", { d: "M10 11v2", key: "1s651w" }],
    ["path", { d: "M8 17h8", key: "wh5c61" }],
    ["path", { d: "M14 16v2", key: "12fp5e" }]
  ]), un = a("FileSpreadsheet", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M8 13h2", key: "yr2amv" }],
    ["path", { d: "M14 13h2", key: "un5t4a" }],
    ["path", { d: "M8 17h2", key: "2yhykz" }],
    ["path", { d: "M14 17h2", key: "10kma7" }]
  ]), Mn = a("FileStack", [
    ["path", { d: "M21 7h-3a2 2 0 0 1-2-2V2", key: "9rb54x" }],
    [
      "path",
      {
        d: "M21 6v6.5c0 .8-.7 1.5-1.5 1.5h-7c-.8 0-1.5-.7-1.5-1.5v-9c0-.8.7-1.5 1.5-1.5H17Z",
        key: "1059l0"
      }
    ],
    ["path", { d: "M7 8v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H15", key: "16874u" }],
    ["path", { d: "M3 12v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H11", key: "k2ox98" }]
  ]), gn = a("FileSymlink", [
    ["path", { d: "m10 18 3-3-3-3", key: "18f6ys" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      {
        d: "M4 11V4a2 2 0 0 1 2-2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7",
        key: "50q2rw"
      }
    ]
  ]), vn = a("FileTerminal", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m8 16 2-2-2-2", key: "10vzyd" }],
    ["path", { d: "M12 18h4", key: "1wd2n7" }]
  ]), mn = a("FileText", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ]), Ln = a("FileType2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M2 13v-1h6v1", key: "1dh9dg" }],
    ["path", { d: "M5 12v6", key: "150t9c" }],
    ["path", { d: "M4 18h2", key: "1xrofg" }]
  ]), xn = a("FileType", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M9 13v-1h6v1", key: "1bb014" }],
    ["path", { d: "M12 12v6", key: "3ahymv" }],
    ["path", { d: "M11 18h2", key: "12mj7e" }]
  ]), Cn = a("FileUp", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M12 12v6", key: "3ahymv" }],
    ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
  ]), wn = a("FileUser", [
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M15 18a3 3 0 1 0-6 0", key: "16awa0" }],
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", key: "1mlx9k" }],
    ["circle", { cx: "12", cy: "13", r: "2", key: "1c1ljs" }]
  ]), fn = a("FileVideo2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["rect", { width: "8", height: "6", x: "2", y: "12", rx: "1", key: "1a6c1e" }],
    ["path", { d: "m10 15.5 4 2.5v-6l-4 2.5", key: "t7cp39" }]
  ]), Sn = a("FileVideo", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m10 11 5 3-5 3v-6Z", key: "7ntvm4" }]
  ]), In = a("FileVolume2", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "M8 15h.01", key: "a7atzg" }],
    ["path", { d: "M11.5 13.5a2.5 2.5 0 0 1 0 3", key: "1fccat" }],
    ["path", { d: "M15 12a5 5 0 0 1 0 6", key: "ps46cm" }]
  ]), qn = a("FileVolume", [
    ["path", { d: "M11 11a5 5 0 0 1 0 6", key: "193qb2" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    [
      "path",
      { d: "M4 6.765V4a2 2 0 0 1 2-2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-.93-.23", key: "ifyjnl" }
    ],
    [
      "path",
      {
        d: "M7 10.51a.5.5 0 0 0-.826-.38l-1.893 1.628A1 1 0 0 1 3.63 12H2.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h1.129a1 1 0 0 1 .652.242l1.893 1.63a.5.5 0 0 0 .826-.38z",
        key: "mk8rxu"
      }
    ]
  ]), bn = a("FileWarning", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]), An = a("FileX2", [
    ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m8 12.5-5 5", key: "b853mi" }],
    ["path", { d: "m3 12.5 5 5", key: "1qls4r" }]
  ]), Hn = a("FileX", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
    ["path", { d: "m14.5 12.5-5 5", key: "b62r18" }],
    ["path", { d: "m9.5 12.5 5 5", key: "1rk7el" }]
  ]), Pn = a("File", [
    ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
    ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }]
  ]), zn = a("Files", [
    ["path", { d: "M20 7h-3a2 2 0 0 1-2-2V2", key: "x099mo" }],
    ["path", { d: "M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z", key: "18t6ie" }],
    ["path", { d: "M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8", key: "1nja0z" }]
  ]), Bn = a("Film", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M7 3v18", key: "bbkbws" }],
    ["path", { d: "M3 7.5h4", key: "zfgn84" }],
    ["path", { d: "M3 12h18", key: "1i2n21" }],
    ["path", { d: "M3 16.5h4", key: "1230mu" }],
    ["path", { d: "M17 3v18", key: "in4fa5" }],
    ["path", { d: "M17 7.5h4", key: "myr1c1" }],
    ["path", { d: "M17 16.5h4", key: "go4c1d" }]
  ]), Fn = a("FilterX", [
    ["path", { d: "M13.013 3H2l8 9.46V19l4 2v-8.54l.9-1.055", key: "1fi1da" }],
    ["path", { d: "m22 3-5 5", key: "12jva0" }],
    ["path", { d: "m17 3 5 5", key: "k36vhe" }]
  ]), Vn = a("Filter", [
    ["polygon", { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3", key: "1yg77f" }]
  ]), Dn = a("Fingerprint", [
    ["path", { d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4", key: "1nerag" }],
    ["path", { d: "M14 13.12c0 2.38 0 6.38-1 8.88", key: "o46ks0" }],
    ["path", { d: "M17.29 21.02c.12-.6.43-2.3.5-3.02", key: "ptglia" }],
    ["path", { d: "M2 12a10 10 0 0 1 18-6", key: "ydlgp0" }],
    ["path", { d: "M2 16h.01", key: "1gqxmh" }],
    ["path", { d: "M21.8 16c.2-2 .131-5.354 0-6", key: "drycrb" }],
    ["path", { d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2", key: "1tidbn" }],
    ["path", { d: "M8.65 22c.21-.66.45-1.32.57-2", key: "13wd9y" }],
    ["path", { d: "M9 6.8a6 6 0 0 1 9 5.2v2", key: "1fr1j5" }]
  ]), Rn = a("FireExtinguisher", [
    ["path", { d: "M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5", key: "sqyvz" }],
    ["path", { d: "M9 18h8", key: "i7pszb" }],
    ["path", { d: "M18 3h-3", key: "7idoqj" }],
    ["path", { d: "M11 3a6 6 0 0 0-6 6v11", key: "1v5je3" }],
    ["path", { d: "M5 13h4", key: "svpcxo" }],
    ["path", { d: "M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z", key: "vsjego" }]
  ]), jn = a("FishOff", [
    [
      "path",
      {
        d: "M18 12.47v.03m0-.5v.47m-.475 5.056A6.744 6.744 0 0 1 15 18c-3.56 0-7.56-2.53-8.5-6 .348-1.28 1.114-2.433 2.121-3.38m3.444-2.088A8.802 8.802 0 0 1 15 6c3.56 0 6.06 2.54 7 6-.309 1.14-.786 2.177-1.413 3.058",
        key: "1j1hse"
      }
    ],
    [
      "path",
      {
        d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33m7.48-4.372A9.77 9.77 0 0 1 16 6.07m0 11.86a9.77 9.77 0 0 1-1.728-3.618",
        key: "1q46z8"
      }
    ],
    [
      "path",
      {
        d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98M8.53 3h5.27a2 2 0 0 1 1.98 1.67l.23 1.4M2 2l20 20",
        key: "1407gh"
      }
    ]
  ]), Tn = a("FishSymbol", [
    ["path", { d: "M2 16s9-15 20-4C11 23 2 8 2 8", key: "h4oh4o" }]
  ]), On = a("Fish", [
    [
      "path",
      {
        d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z",
        key: "15baut"
      }
    ],
    ["path", { d: "M18 12v.5", key: "18hhni" }],
    ["path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86", key: "16dt7o" }],
    [
      "path",
      {
        d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33",
        key: "l9di03"
      }
    ],
    [
      "path",
      { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4", key: "1kjonw" }
    ],
    [
      "path",
      { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98", key: "1zlm23" }
    ]
  ]), Un = a("FlagOff", [
    ["path", { d: "M8 2c3 0 5 2 8 2s4-1 4-1v11", key: "9rwyz9" }],
    ["path", { d: "M4 22V4", key: "1plyxx" }],
    ["path", { d: "M4 15s1-1 4-1 5 2 8 2", key: "1myooe" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), Gn = a("FlagTriangleLeft", [
    ["path", { d: "M17 22V2L7 7l10 5", key: "1rmf0r" }]
  ]), Zn = a("FlagTriangleRight", [
    ["path", { d: "M7 22V2l10 5-10 5", key: "17n18y" }]
  ]), Wn = a("Flag", [
    ["path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", key: "i9b6wo" }],
    ["line", { x1: "4", x2: "4", y1: "22", y2: "15", key: "1cm3nv" }]
  ]), En = a("FlameKindling", [
    [
      "path",
      {
        d: "M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2Z",
        key: "1ir223"
      }
    ],
    ["path", { d: "m5 22 14-4", key: "1brv4h" }],
    ["path", { d: "m5 18 14 4", key: "lgyyje" }]
  ]), Xn = a("Flame", [
    [
      "path",
      {
        d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
        key: "96xj49"
      }
    ]
  ]), Nn = a("FlashlightOff", [
    ["path", { d: "M16 16v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4", key: "1r120k" }],
    ["path", { d: "M7 2h11v4c0 2-2 2-2 4v1", key: "dz1920" }],
    ["line", { x1: "11", x2: "18", y1: "6", y2: "6", key: "bi1vpe" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), Kn = a("Flashlight", [
    [
      "path",
      {
        d: "M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z",
        key: "1orkel"
      }
    ],
    ["line", { x1: "6", x2: "18", y1: "6", y2: "6", key: "1z11jq" }],
    ["line", { x1: "12", x2: "12", y1: "12", y2: "12", key: "1f4yc1" }]
  ]), Jn = a("FlaskConicalOff", [
    ["path", { d: "M10 2v2.343", key: "15t272" }],
    ["path", { d: "M14 2v6.343", key: "sxr80q" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M20 20a2 2 0 0 1-2 2H6a2 2 0 0 1-1.755-2.96l5.227-9.563", key: "k0duyd" }],
    ["path", { d: "M6.453 15H15", key: "1f0z33" }],
    ["path", { d: "M8.5 2h7", key: "csnxdl" }]
  ]), Qn = a("FlaskConical", [
    [
      "path",
      {
        d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",
        key: "18mbvz"
      }
    ],
    ["path", { d: "M6.453 15h11.094", key: "3shlmq" }],
    ["path", { d: "M8.5 2h7", key: "csnxdl" }]
  ]), Yn = a("FlaskRound", [
    ["path", { d: "M10 2v6.292a7 7 0 1 0 4 0V2", key: "1s42pc" }],
    ["path", { d: "M5 15h14", key: "m0yey3" }],
    ["path", { d: "M8.5 2h7", key: "csnxdl" }]
  ]), _n = a("FlipHorizontal2", [
    ["path", { d: "m3 7 5 5-5 5V7", key: "couhi7" }],
    ["path", { d: "m21 7-5 5 5 5V7", key: "6ouia7" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "M12 14v2", key: "8jcxud" }],
    ["path", { d: "M12 8v2", key: "1woqiv" }],
    ["path", { d: "M12 2v2", key: "tus03m" }]
  ]), $n = a("FlipHorizontal", [
    ["path", { d: "M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3", key: "1i73f7" }],
    ["path", { d: "M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3", key: "saxlbk" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "M12 14v2", key: "8jcxud" }],
    ["path", { d: "M12 8v2", key: "1woqiv" }],
    ["path", { d: "M12 2v2", key: "tus03m" }]
  ]), ey = a("FlipVertical2", [
    ["path", { d: "m17 3-5 5-5-5h10", key: "1ftt6x" }],
    ["path", { d: "m17 21-5-5-5 5h10", key: "1m0wmu" }],
    ["path", { d: "M4 12H2", key: "rhcxmi" }],
    ["path", { d: "M10 12H8", key: "s88cx1" }],
    ["path", { d: "M16 12h-2", key: "10asgb" }],
    ["path", { d: "M22 12h-2", key: "14jgyd" }]
  ]), ay = a("FlipVertical", [
    ["path", { d: "M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3", key: "14bfxa" }],
    ["path", { d: "M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3", key: "14rx03" }],
    ["path", { d: "M4 12H2", key: "rhcxmi" }],
    ["path", { d: "M10 12H8", key: "s88cx1" }],
    ["path", { d: "M16 12h-2", key: "10asgb" }],
    ["path", { d: "M22 12h-2", key: "14jgyd" }]
  ]), ty = a("Flower2", [
    [
      "path",
      {
        d: "M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1",
        key: "3pnvol"
      }
    ],
    ["circle", { cx: "12", cy: "8", r: "2", key: "1822b1" }],
    ["path", { d: "M12 10v12", key: "6ubwww" }],
    ["path", { d: "M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z", key: "9hd38g" }],
    ["path", { d: "M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z", key: "ufn41s" }]
  ]), cy = a("Flower", [
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    [
      "path",
      {
        d: "M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5",
        key: "14wa3c"
      }
    ],
    ["path", { d: "M12 7.5V9", key: "1oy5b0" }],
    ["path", { d: "M7.5 12H9", key: "eltsq1" }],
    ["path", { d: "M16.5 12H15", key: "vk5kw4" }],
    ["path", { d: "M12 16.5V15", key: "k7eayi" }],
    ["path", { d: "m8 8 1.88 1.88", key: "nxy4qf" }],
    ["path", { d: "M14.12 9.88 16 8", key: "1lst6k" }],
    ["path", { d: "m8 16 1.88-1.88", key: "h2eex1" }],
    ["path", { d: "M14.12 14.12 16 16", key: "uqkrx3" }]
  ]), oy = a("Focus", [
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
  ]), hy = a("FoldHorizontal", [
    ["path", { d: "M2 12h6", key: "1wqiqv" }],
    ["path", { d: "M22 12h-6", key: "1eg9hc" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 8v2", key: "1woqiv" }],
    ["path", { d: "M12 14v2", key: "8jcxud" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m19 9-3 3 3 3", key: "12ol22" }],
    ["path", { d: "m5 15 3-3-3-3", key: "1kdhjc" }]
  ]), iy = a("FoldVertical", [
    ["path", { d: "M12 22v-6", key: "6o8u61" }],
    ["path", { d: "M12 8V2", key: "1wkif3" }],
    ["path", { d: "M4 12H2", key: "rhcxmi" }],
    ["path", { d: "M10 12H8", key: "s88cx1" }],
    ["path", { d: "M16 12h-2", key: "10asgb" }],
    ["path", { d: "M22 12h-2", key: "14jgyd" }],
    ["path", { d: "m15 19-3-3-3 3", key: "e37ymu" }],
    ["path", { d: "m15 5-3 3-3-3", key: "19d6lf" }]
  ]), dy = a("FolderArchive", [
    ["circle", { cx: "15", cy: "19", r: "2", key: "u2pros" }],
    [
      "path",
      {
        d: "M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1",
        key: "1jj40k"
      }
    ],
    ["path", { d: "M15 11v-1", key: "cntcp" }],
    ["path", { d: "M15 17v-2", key: "1279jj" }]
  ]), ry = a("FolderCheck", [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ],
    ["path", { d: "m9 13 2 2 4-4", key: "6343dt" }]
  ]), ny = a("FolderClock", [
    ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }],
    [
      "path",
      {
        d: "M7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2",
        key: "1urifu"
      }
    ],
    ["path", { d: "M16 14v2l1 1", key: "xth2jh" }]
  ]), yy = a("FolderClosed", [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ],
    ["path", { d: "M2 10h20", key: "1ir3d8" }]
  ]), ly = a("FolderCode", [
    ["path", { d: "M10 10.5 8 13l2 2.5", key: "m4t9c1" }],
    ["path", { d: "m14 10.5 2 2.5-2 2.5", key: "14w2eb" }],
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z",
        key: "1u1bxd"
      }
    ]
  ]), Z1 = a("FolderCog", [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    [
      "path",
      {
        d: "M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.3",
        key: "1k8050"
      }
    ],
    ["path", { d: "m21.7 19.4-.9-.3", key: "1qgwi9" }],
    ["path", { d: "m15.2 16.9-.9-.3", key: "1t7mvx" }],
    ["path", { d: "m16.6 21.7.3-.9", key: "1j67ps" }],
    ["path", { d: "m19.1 15.2.3-.9", key: "18r7jp" }],
    ["path", { d: "m19.6 21.7-.4-1", key: "z2vh2" }],
    ["path", { d: "m16.8 15.3-.4-1", key: "1ei7r6" }],
    ["path", { d: "m14.3 19.6 1-.4", key: "11sv9r" }],
    ["path", { d: "m20.7 16.8 1-.4", key: "19m87a" }]
  ]), ky = a("FolderDot", [
    [
      "path",
      {
        d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",
        key: "1fr9dc"
      }
    ],
    ["circle", { cx: "12", cy: "13", r: "1", key: "49l61u" }]
  ]), py = a("FolderDown", [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ],
    ["path", { d: "M12 10v6", key: "1bos4e" }],
    ["path", { d: "m15 13-3 3-3-3", key: "6j2sf0" }]
  ]), sy = a("FolderGit2", [
    [
      "path",
      {
        d: "M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5",
        key: "1w6njk"
      }
    ],
    ["circle", { cx: "13", cy: "12", r: "2", key: "1j92g6" }],
    ["path", { d: "M18 19c-2.8 0-5-2.2-5-5v8", key: "pkpw2h" }],
    ["circle", { cx: "20", cy: "19", r: "2", key: "1obnsp" }]
  ]), uy = a("FolderGit", [
    ["circle", { cx: "12", cy: "13", r: "2", key: "1c1ljs" }],
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ],
    ["path", { d: "M14 13h3", key: "1dgedf" }],
    ["path", { d: "M7 13h3", key: "1pygq7" }]
  ]), My = a("FolderHeart", [
    [
      "path",
      {
        d: "M11 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.5",
        key: "6hud8k"
      }
    ],
    [
      "path",
      {
        d: "M13.9 17.45c-1.2-1.2-1.14-2.8-.2-3.73a2.43 2.43 0 0 1 3.44 0l.36.34.34-.34a2.43 2.43 0 0 1 3.45-.01c.95.95 1 2.53-.2 3.74L17.5 21Z",
        key: "wpff58"
      }
    ]
  ]), gy = a("FolderInput", [
    [
      "path",
      {
        d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1",
        key: "fm4g5t"
      }
    ],
    ["path", { d: "M2 13h10", key: "pgb2dq" }],
    ["path", { d: "m9 16 3-3-3-3", key: "6m91ic" }]
  ]), vy = a("FolderKanban", [
    [
      "path",
      {
        d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",
        key: "1fr9dc"
      }
    ],
    ["path", { d: "M8 10v4", key: "tgpxqk" }],
    ["path", { d: "M12 10v2", key: "hh53o1" }],
    ["path", { d: "M16 10v6", key: "1d6xys" }]
  ]), my = a("FolderKey", [
    ["circle", { cx: "16", cy: "20", r: "2", key: "1vifvg" }],
    [
      "path",
      {
        d: "M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2",
        key: "3hgo9p"
      }
    ],
    ["path", { d: "m22 14-4.5 4.5", key: "1ef6z8" }],
    ["path", { d: "m21 15 1 1", key: "1ejcpy" }]
  ]), Ly = a("FolderLock", [
    ["rect", { width: "8", height: "5", x: "14", y: "17", rx: "1", key: "19aais" }],
    [
      "path",
      {
        d: "M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5",
        key: "1w6v7t"
      }
    ],
    ["path", { d: "M20 17v-2a2 2 0 1 0-4 0v2", key: "pwaxnr" }]
  ]), xy = a("FolderMinus", [
    ["path", { d: "M9 13h6", key: "1uhe8q" }],
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ]
  ]), Cy = a("FolderOpenDot", [
    [
      "path",
      {
        d: "m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2",
        key: "1nmvlm"
      }
    ],
    ["circle", { cx: "14", cy: "15", r: "1", key: "1gm4qj" }]
  ]), wy = a("FolderOpen", [
    [
      "path",
      {
        d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
        key: "usdka0"
      }
    ]
  ]), fy = a("FolderOutput", [
    [
      "path",
      {
        d: "M2 7.5V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-1.5",
        key: "1yk7aj"
      }
    ],
    ["path", { d: "M2 13h10", key: "pgb2dq" }],
    ["path", { d: "m5 10-3 3 3 3", key: "1r8ie0" }]
  ]), W1 = a("FolderPen", [
    [
      "path",
      {
        d: "M2 11.5V5a2 2 0 0 1 2-2h3.9c.7 0 1.3.3 1.7.9l.8 1.2c.4.6 1 .9 1.7.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.5",
        key: "a8xqs0"
      }
    ],
    [
      "path",
      {
        d: "M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
        key: "1saktj"
      }
    ]
  ]), Sy = a("FolderPlus", [
    ["path", { d: "M12 10v6", key: "1bos4e" }],
    ["path", { d: "M9 13h6", key: "1uhe8q" }],
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ]
  ]), Iy = a("FolderRoot", [
    [
      "path",
      {
        d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",
        key: "1fr9dc"
      }
    ],
    ["circle", { cx: "12", cy: "13", r: "2", key: "1c1ljs" }],
    ["path", { d: "M12 15v5", key: "11xva1" }]
  ]), qy = a("FolderSearch2", [
    ["circle", { cx: "11.5", cy: "12.5", r: "2.5", key: "1ea5ju" }],
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ],
    ["path", { d: "M13.3 14.3 15 16", key: "1y4v1n" }]
  ]), by = a("FolderSearch", [
    [
      "path",
      {
        d: "M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1",
        key: "1bw5m7"
      }
    ],
    ["path", { d: "m21 21-1.9-1.9", key: "1g2n9r" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }]
  ]), Ay = a("FolderSymlink", [
    [
      "path",
      {
        d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7",
        key: "x1c07l"
      }
    ],
    ["path", { d: "m8 16 3-3-3-3", key: "rlqrt1" }]
  ]), Hy = a("FolderSync", [
    [
      "path",
      {
        d: "M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5",
        key: "1dkoa9"
      }
    ],
    ["path", { d: "M12 10v4h4", key: "1czhmt" }],
    ["path", { d: "m12 14 1.535-1.605a5 5 0 0 1 8 1.5", key: "lvuxfi" }],
    ["path", { d: "M22 22v-4h-4", key: "1ewp4q" }],
    ["path", { d: "m22 18-1.535 1.605a5 5 0 0 1-8-1.5", key: "14ync0" }]
  ]), Py = a("FolderTree", [
    [
      "path",
      {
        d: "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
        key: "hod4my"
      }
    ],
    [
      "path",
      {
        d: "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z",
        key: "w4yl2u"
      }
    ],
    ["path", { d: "M3 5a2 2 0 0 0 2 2h3", key: "f2jnh7" }],
    ["path", { d: "M3 3v13a2 2 0 0 0 2 2h3", key: "k8epm1" }]
  ]), zy = a("FolderUp", [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ],
    ["path", { d: "M12 10v6", key: "1bos4e" }],
    ["path", { d: "m9 13 3-3 3 3", key: "1pxg3c" }]
  ]), By = a("FolderX", [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ],
    ["path", { d: "m9.5 10.5 5 5", key: "ra9qjz" }],
    ["path", { d: "m14.5 10.5-5 5", key: "l2rkpq" }]
  ]), Fy = a("Folder", [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ]
  ]), Vy = a("Folders", [
    [
      "path",
      {
        d: "M20 17a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.9a2 2 0 0 1-1.69-.9l-.81-1.2a2 2 0 0 0-1.67-.9H8a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2Z",
        key: "4u7rpt"
      }
    ],
    ["path", { d: "M2 8v11a2 2 0 0 0 2 2h14", key: "1eicx1" }]
  ]), Dy = a("Footprints", [
    [
      "path",
      {
        d: "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",
        key: "1dudjm"
      }
    ],
    [
      "path",
      {
        d: "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",
        key: "l2t8xc"
      }
    ],
    ["path", { d: "M16 17h4", key: "1dejxt" }],
    ["path", { d: "M4 13h4", key: "1bwh8b" }]
  ]), Ry = a("Forklift", [
    ["path", { d: "M12 12H5a2 2 0 0 0-2 2v5", key: "7zsz91" }],
    ["circle", { cx: "13", cy: "19", r: "2", key: "wjnkru" }],
    ["circle", { cx: "5", cy: "19", r: "2", key: "v8kfzx" }],
    ["path", { d: "M8 19h3m5-17v17h6M6 12V7c0-1.1.9-2 2-2h3l5 5", key: "13bk1p" }]
  ]), jy = a("Forward", [
    ["polyline", { points: "15 17 20 12 15 7", key: "1w3sku" }],
    ["path", { d: "M4 18v-2a4 4 0 0 1 4-4h12", key: "jmiej9" }]
  ]), Ty = a("Frame", [
    ["line", { x1: "22", x2: "2", y1: "6", y2: "6", key: "15w7dq" }],
    ["line", { x1: "22", x2: "2", y1: "18", y2: "18", key: "1ip48p" }],
    ["line", { x1: "6", x2: "6", y1: "2", y2: "22", key: "a2lnyx" }],
    ["line", { x1: "18", x2: "18", y1: "2", y2: "22", key: "8vb6jd" }]
  ]), Oy = a("Framer", [
    ["path", { d: "M5 16V9h14V2H5l14 14h-7m-7 0 7 7v-7m-7 0h7", key: "1a2nng" }]
  ]), Uy = a("Frown", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M16 16s-1.5-2-4-2-4 2-4 2", key: "epbg0q" }],
    ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
    ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
  ]), Gy = a("Fuel", [
    ["line", { x1: "3", x2: "15", y1: "22", y2: "22", key: "xegly4" }],
    ["line", { x1: "4", x2: "14", y1: "9", y2: "9", key: "xcnuvu" }],
    ["path", { d: "M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18", key: "16j0yd" }],
    [
      "path",
      {
        d: "M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",
        key: "7cu91f"
      }
    ]
  ]), Zy = a("Fullscreen", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
    ["rect", { width: "10", height: "8", x: "7", y: "8", rx: "1", key: "vys8me" }]
  ]), Wy = a("GalleryHorizontalEnd", [
    ["path", { d: "M2 7v10", key: "a2pl2d" }],
    ["path", { d: "M6 5v14", key: "1kq3d7" }],
    ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2", key: "13i7bc" }]
  ]), Ey = a("GalleryHorizontal", [
    ["path", { d: "M2 3v18", key: "pzttux" }],
    ["rect", { width: "12", height: "18", x: "6", y: "3", rx: "2", key: "btr8bg" }],
    ["path", { d: "M22 3v18", key: "6jf3v" }]
  ]), Xy = a("GalleryThumbnails", [
    ["rect", { width: "18", height: "14", x: "3", y: "3", rx: "2", key: "74y24f" }],
    ["path", { d: "M4 21h1", key: "16zlid" }],
    ["path", { d: "M9 21h1", key: "15o7lz" }],
    ["path", { d: "M14 21h1", key: "v9vybs" }],
    ["path", { d: "M19 21h1", key: "edywat" }]
  ]), Ny = a("GalleryVerticalEnd", [
    ["path", { d: "M7 2h10", key: "nczekb" }],
    ["path", { d: "M5 6h14", key: "u2x4p" }],
    ["rect", { width: "18", height: "12", x: "3", y: "10", rx: "2", key: "l0tzu3" }]
  ]), Ky = a("GalleryVertical", [
    ["path", { d: "M3 2h18", key: "15qxfx" }],
    ["rect", { width: "18", height: "12", x: "3", y: "6", rx: "2", key: "1439r6" }],
    ["path", { d: "M3 22h18", key: "8prr45" }]
  ]), Jy = a("Gamepad2", [
    ["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }],
    ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }],
    ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }],
    ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }],
    [
      "path",
      {
        d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
        key: "mfqc10"
      }
    ]
  ]), Qy = a("Gamepad", [
    ["line", { x1: "6", x2: "10", y1: "12", y2: "12", key: "161bw2" }],
    ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
    ["line", { x1: "15", x2: "15.01", y1: "13", y2: "13", key: "dqpgro" }],
    ["line", { x1: "18", x2: "18.01", y1: "11", y2: "11", key: "meh2c" }],
    ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }]
  ]), Yy = a("Gauge", [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]), _y = a("Gavel", [
    ["path", { d: "m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8", key: "15492f" }],
    ["path", { d: "m16 16 6-6", key: "vzrcl6" }],
    ["path", { d: "m8 8 6-6", key: "18bi4p" }],
    ["path", { d: "m9 7 8 8", key: "5jnvq1" }],
    ["path", { d: "m21 11-8-8", key: "z4y7zo" }]
  ]), $y = a("Gem", [
    ["path", { d: "M6 3h12l4 6-10 13L2 9Z", key: "1pcd5k" }],
    ["path", { d: "M11 3 8 9l4 13 4-13-3-6", key: "1fcu3u" }],
    ["path", { d: "M2 9h20", key: "16fsjt" }]
  ]), el = a("Ghost", [
    ["path", { d: "M9 10h.01", key: "qbtxuw" }],
    ["path", { d: "M15 10h.01", key: "1qmjsl" }],
    [
      "path",
      {
        d: "M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z",
        key: "uwwb07"
      }
    ]
  ]), al = a("Gift", [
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
  ]), tl = a("GitBranchPlus", [
    ["path", { d: "M6 3v12", key: "qpgusn" }],
    ["path", { d: "M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", key: "1d02ji" }],
    ["path", { d: "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", key: "chk6ph" }],
    ["path", { d: "M15 6a9 9 0 0 0-9 9", key: "or332x" }],
    ["path", { d: "M18 15v6", key: "9wciyi" }],
    ["path", { d: "M21 18h-6", key: "139f0c" }]
  ]), cl = a("GitBranch", [
    ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
    ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
  ]), E1 = a("GitCommitHorizontal", [
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ["line", { x1: "3", x2: "9", y1: "12", y2: "12", key: "1dyftd" }],
    ["line", { x1: "15", x2: "21", y1: "12", y2: "12", key: "oup4p8" }]
  ]), ol = a("GitCommitVertical", [
    ["path", { d: "M12 3v6", key: "1holv5" }],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ["path", { d: "M12 15v6", key: "a9ows0" }]
  ]), hl = a("GitCompareArrows", [
    ["circle", { cx: "5", cy: "6", r: "3", key: "1qnov2" }],
    ["path", { d: "M12 6h5a2 2 0 0 1 2 2v7", key: "1yj91y" }],
    ["path", { d: "m15 9-3-3 3-3", key: "1lwv8l" }],
    ["circle", { cx: "19", cy: "18", r: "3", key: "1qljk2" }],
    ["path", { d: "M12 18H7a2 2 0 0 1-2-2V9", key: "16sdep" }],
    ["path", { d: "m9 15 3 3-3 3", key: "1m3kbl" }]
  ]), il = a("GitCompare", [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M13 6h3a2 2 0 0 1 2 2v7", key: "1yeb86" }],
    ["path", { d: "M11 18H8a2 2 0 0 1-2-2V9", key: "19pyzm" }]
  ]), dl = a("GitFork", [
    ["circle", { cx: "12", cy: "18", r: "3", key: "1mpf1b" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["path", { d: "M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9", key: "1uq4wg" }],
    ["path", { d: "M12 12v3", key: "158kv8" }]
  ]), rl = a("GitGraph", [
    ["circle", { cx: "5", cy: "6", r: "3", key: "1qnov2" }],
    ["path", { d: "M5 9v6", key: "158jrl" }],
    ["circle", { cx: "5", cy: "18", r: "3", key: "104gr9" }],
    ["path", { d: "M12 3v18", key: "108xh3" }],
    ["circle", { cx: "19", cy: "6", r: "3", key: "108a5v" }],
    ["path", { d: "M16 15.7A9 9 0 0 0 19 9", key: "1e3vqb" }]
  ]), nl = a("GitMerge", [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]), yl = a("GitPullRequestArrow", [
    ["circle", { cx: "5", cy: "6", r: "3", key: "1qnov2" }],
    ["path", { d: "M5 9v12", key: "ih889a" }],
    ["circle", { cx: "19", cy: "18", r: "3", key: "1qljk2" }],
    ["path", { d: "m15 9-3-3 3-3", key: "1lwv8l" }],
    ["path", { d: "M12 6h5a2 2 0 0 1 2 2v7", key: "1yj91y" }]
  ]), ll = a("GitPullRequestClosed", [
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 9v12", key: "1sc30k" }],
    ["path", { d: "m21 3-6 6", key: "16nqsk" }],
    ["path", { d: "m21 9-6-6", key: "9j17rh" }],
    ["path", { d: "M18 11.5V15", key: "65xf6f" }],
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }]
  ]), kl = a("GitPullRequestCreateArrow", [
    ["circle", { cx: "5", cy: "6", r: "3", key: "1qnov2" }],
    ["path", { d: "M5 9v12", key: "ih889a" }],
    ["path", { d: "m15 9-3-3 3-3", key: "1lwv8l" }],
    ["path", { d: "M12 6h5a2 2 0 0 1 2 2v3", key: "1rbwk6" }],
    ["path", { d: "M19 15v6", key: "10aioa" }],
    ["path", { d: "M22 18h-6", key: "1d5gi5" }]
  ]), pl = a("GitPullRequestCreate", [
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 9v12", key: "1sc30k" }],
    ["path", { d: "M13 6h3a2 2 0 0 1 2 2v3", key: "1jb6z3" }],
    ["path", { d: "M18 15v6", key: "9wciyi" }],
    ["path", { d: "M21 18h-6", key: "139f0c" }]
  ]), sl = a("GitPullRequestDraft", [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M18 6V5", key: "1oao2s" }],
    ["path", { d: "M18 11v-1", key: "11c8tz" }],
    ["line", { x1: "6", x2: "6", y1: "9", y2: "21", key: "rroup" }]
  ]), ul = a("GitPullRequest", [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M13 6h3a2 2 0 0 1 2 2v7", key: "1yeb86" }],
    ["line", { x1: "6", x2: "6", y1: "9", y2: "21", key: "rroup" }]
  ]), Ml = a("Github", [
    [
      "path",
      {
        d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        key: "tonef"
      }
    ],
    ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "9comsn" }]
  ]), gl = a("Gitlab", [
    [
      "path",
      {
        d: "m22 13.29-3.33-10a.42.42 0 0 0-.14-.18.38.38 0 0 0-.22-.11.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18l-2.26 6.67H8.32L6.1 3.26a.42.42 0 0 0-.1-.18.38.38 0 0 0-.26-.08.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18L2 13.29a.74.74 0 0 0 .27.83L12 21l9.69-6.88a.71.71 0 0 0 .31-.83Z",
        key: "148pdi"
      }
    ]
  ]), vl = a("GlassWater", [
    [
      "path",
      {
        d: "M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z",
        key: "p55z4y"
      }
    ],
    ["path", { d: "M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0", key: "mjntcy" }]
  ]), ml = a("Glasses", [
    ["circle", { cx: "6", cy: "15", r: "4", key: "vux9w4" }],
    ["circle", { cx: "18", cy: "15", r: "4", key: "18o8ve" }],
    ["path", { d: "M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2", key: "1ag4bs" }],
    ["path", { d: "M2.5 13 5 7c.7-1.3 1.4-2 3-2", key: "1hm1gs" }],
    ["path", { d: "M21.5 13 19 7c-.7-1.3-1.5-2-3-2", key: "1r31ai" }]
  ]), Ll = a("GlobeLock", [
    [
      "path",
      {
        d: "M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13",
        key: "qkt0x6"
      }
    ],
    ["path", { d: "M2 12h8.5", key: "ovaggd" }],
    ["path", { d: "M20 6V4a2 2 0 1 0-4 0v2", key: "1of5e8" }],
    ["rect", { width: "8", height: "5", x: "14", y: "6", rx: "1", key: "1fmf51" }]
  ]), xl = a("Globe", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]), Cl = a("Goal", [
    ["path", { d: "M12 13V2l8 4-8 4", key: "5wlwwj" }],
    ["path", { d: "M20.561 10.222a9 9 0 1 1-12.55-5.29", key: "1c0wjv" }],
    ["path", { d: "M8.002 9.997a5 5 0 1 0 8.9 2.02", key: "gb1g7m" }]
  ]), wl = a("Grab", [
    ["path", { d: "M18 11.5V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4", key: "edstyy" }],
    ["path", { d: "M14 10V8a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2", key: "19wdwo" }],
    ["path", { d: "M10 9.9V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5", key: "1lugqo" }],
    ["path", { d: "M6 14a2 2 0 0 0-2-2a2 2 0 0 0-2 2", key: "1hbeus" }],
    [
      "path",
      { d: "M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0", key: "1etffm" }
    ]
  ]), fl = a("GraduationCap", [
    [
      "path",
      {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
        key: "j76jl0"
      }
    ],
    ["path", { d: "M22 10v6", key: "1lu8f3" }],
    ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
  ]), Sl = a("Grape", [
    ["path", { d: "M22 5V2l-5.89 5.89", key: "1eenpo" }],
    ["circle", { cx: "16.6", cy: "15.89", r: "3", key: "xjtalx" }],
    ["circle", { cx: "8.11", cy: "7.4", r: "3", key: "u2fv6i" }],
    ["circle", { cx: "12.35", cy: "11.65", r: "3", key: "i6i8g7" }],
    ["circle", { cx: "13.91", cy: "5.85", r: "3", key: "6ye0dv" }],
    ["circle", { cx: "18.15", cy: "10.09", r: "3", key: "snx9no" }],
    ["circle", { cx: "6.56", cy: "13.2", r: "3", key: "17x4xg" }],
    ["circle", { cx: "10.8", cy: "17.44", r: "3", key: "1hogw9" }],
    ["circle", { cx: "5", cy: "19", r: "3", key: "1sn6vo" }]
  ]), Il = a("Grid2x2Check", [
    [
      "path",
      {
        d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3",
        key: "11za1p"
      }
    ],
    ["path", { d: "m16 19 2 2 4-4", key: "1b14m6" }]
  ]), X1 = a("Grid2x2Plus", [
    [
      "path",
      {
        d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3",
        key: "11za1p"
      }
    ],
    ["path", { d: "M16 19h6", key: "xwg31i" }],
    ["path", { d: "M19 22v-6", key: "qhmiwi" }]
  ]), ql = a("Grid2x2X", [
    [
      "path",
      {
        d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3",
        key: "11za1p"
      }
    ],
    ["path", { d: "m16 16 5 5", key: "8tpb07" }],
    ["path", { d: "m16 21 5-5", key: "193jll" }]
  ]), N1 = a("Grid2x2", [
    ["path", { d: "M12 3v18", key: "108xh3" }],
    ["path", { d: "M3 12h18", key: "1i2n21" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
  ]), k = a("Grid3x3", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M3 15h18", key: "5xshup" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }]
  ]), bl = a("GripHorizontal", [
    ["circle", { cx: "12", cy: "9", r: "1", key: "124mty" }],
    ["circle", { cx: "19", cy: "9", r: "1", key: "1ruzo2" }],
    ["circle", { cx: "5", cy: "9", r: "1", key: "1a8b28" }],
    ["circle", { cx: "12", cy: "15", r: "1", key: "1e56xg" }],
    ["circle", { cx: "19", cy: "15", r: "1", key: "1a92ep" }],
    ["circle", { cx: "5", cy: "15", r: "1", key: "5r1jwy" }]
  ]), Al = a("GripVertical", [
    ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
    ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
    ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
    ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
    ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
    ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
  ]), Hl = a("Grip", [
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "19", cy: "5", r: "1", key: "w8mnmm" }],
    ["circle", { cx: "5", cy: "5", r: "1", key: "lttvr7" }],
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }],
    ["circle", { cx: "19", cy: "19", r: "1", key: "shf9b7" }],
    ["circle", { cx: "5", cy: "19", r: "1", key: "bfqh0e" }]
  ]), Pl = a("Group", [
    ["path", { d: "M3 7V5c0-1.1.9-2 2-2h2", key: "adw53z" }],
    ["path", { d: "M17 3h2c1.1 0 2 .9 2 2v2", key: "an4l38" }],
    ["path", { d: "M21 17v2c0 1.1-.9 2-2 2h-2", key: "144t0e" }],
    ["path", { d: "M7 21H5c-1.1 0-2-.9-2-2v-2", key: "rtnfgi" }],
    ["rect", { width: "7", height: "5", x: "7", y: "7", rx: "1", key: "1eyiv7" }],
    ["rect", { width: "7", height: "5", x: "10", y: "12", rx: "1", key: "1qlmkx" }]
  ]), zl = a("Guitar", [
    ["path", { d: "m11.9 12.1 4.514-4.514", key: "109xqo" }],
    [
      "path",
      {
        d: "M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z",
        key: "txyc8t"
      }
    ],
    ["path", { d: "m6 16 2 2", key: "16qmzd" }],
    [
      "path",
      {
        d: "M8.2 9.9C8.7 8.8 9.8 8 11 8c2.8 0 5 2.2 5 5 0 1.2-.8 2.3-1.9 2.8l-.9.4A2 2 0 0 0 12 18a4 4 0 0 1-4 4c-3.3 0-6-2.7-6-6a4 4 0 0 1 4-4 2 2 0 0 0 1.8-1.2z",
        key: "1u8q3z"
      }
    ],
    ["circle", { cx: "11.5", cy: "12.5", r: ".5", fill: "currentColor", key: "16onso" }]
  ]), Bl = a("Ham", [
    ["path", { d: "M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856", key: "1k1t7q" }],
    [
      "path",
      {
        d: "M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288",
        key: "153t1g"
      }
    ],
    [
      "path",
      {
        d: "M16.565 10.435 18.6 8.4a2.501 2.501 0 1 0 1.65-4.65 2.5 2.5 0 1 0-4.66 1.66l-2.024 2.025",
        key: "gzrt0n"
      }
    ],
    ["path", { d: "m8.5 16.5-1-1", key: "otr954" }]
  ]), Fl = a("Hammer", [
    ["path", { d: "m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9", key: "eefl8a" }],
    ["path", { d: "m18 15 4-4", key: "16gjal" }],
    [
      "path",
      {
        d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",
        key: "b7pghm"
      }
    ]
  ]), Vl = a("HandCoins", [
    ["path", { d: "M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17", key: "geh8rc" }],
    [
      "path",
      {
        d: "m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9",
        key: "1fto5m"
      }
    ],
    ["path", { d: "m2 16 6 6", key: "1pfhp9" }],
    ["circle", { cx: "16", cy: "9", r: "2.9", key: "1n0dlu" }],
    ["circle", { cx: "6", cy: "5", r: "3", key: "151irh" }]
  ]), Dl = a("HandHeart", [
    ["path", { d: "M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16", key: "1ifwr1" }],
    [
      "path",
      {
        d: "m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9",
        key: "17abbs"
      }
    ],
    ["path", { d: "m2 15 6 6", key: "10dquu" }],
    [
      "path",
      {
        d: "M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z",
        key: "1h3036"
      }
    ]
  ]), K1 = a("HandHelping", [
    ["path", { d: "M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14", key: "1j4xps" }],
    [
      "path",
      {
        d: "m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9",
        key: "uospg8"
      }
    ],
    ["path", { d: "m2 13 6 6", key: "16e5sb" }]
  ]), Rl = a("HandMetal", [
    ["path", { d: "M18 12.5V10a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4", key: "wc6myp" }],
    ["path", { d: "M14 11V9a2 2 0 1 0-4 0v2", key: "94qvcw" }],
    ["path", { d: "M10 10.5V5a2 2 0 1 0-4 0v9", key: "m1ah89" }],
    [
      "path",
      {
        d: "m7 15-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v5",
        key: "t1skq1"
      }
    ]
  ]), jl = a("HandPlatter", [
    ["path", { d: "M12 3V2", key: "ar7q03" }],
    [
      "path",
      {
        d: "m15.4 17.4 3.2-2.8a2 2 0 1 1 2.8 2.9l-3.6 3.3c-.7.8-1.7 1.2-2.8 1.2h-4c-1.1 0-2.1-.4-2.8-1.2l-1.302-1.464A1 1 0 0 0 6.151 19H5",
        key: "n2g93r"
      }
    ],
    ["path", { d: "M2 14h12a2 2 0 0 1 0 4h-2", key: "1o2jem" }],
    ["path", { d: "M4 10h16", key: "img6z1" }],
    ["path", { d: "M5 10a7 7 0 0 1 14 0", key: "1ega1o" }],
    ["path", { d: "M5 14v6a1 1 0 0 1-1 1H2", key: "1hescx" }]
  ]), Tl = a("Hand", [
    ["path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2", key: "1fvzgz" }],
    ["path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2", key: "1kc0my" }],
    ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8", key: "10h0bg" }],
    [
      "path",
      {
        d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
        key: "1s1gnw"
      }
    ]
  ]), Ol = a("Handshake", [
    ["path", { d: "m11 17 2 2a1 1 0 1 0 3-3", key: "efffak" }],
    [
      "path",
      {
        d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
        key: "9pr0kb"
      }
    ],
    ["path", { d: "m21 3 1 11h-2", key: "1tisrp" }],
    ["path", { d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3", key: "1uvwmv" }],
    ["path", { d: "M3 4h8", key: "1ep09j" }]
  ]), Ul = a("HardDriveDownload", [
    ["path", { d: "M12 2v8", key: "1q4o3n" }],
    ["path", { d: "m16 6-4 4-4-4", key: "6wukr" }],
    ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", key: "w68u3i" }],
    ["path", { d: "M6 18h.01", key: "uhywen" }],
    ["path", { d: "M10 18h.01", key: "h775k" }]
  ]), Gl = a("HardDriveUpload", [
    ["path", { d: "m16 6-4-4-4 4", key: "13yo43" }],
    ["path", { d: "M12 2v8", key: "1q4o3n" }],
    ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", key: "w68u3i" }],
    ["path", { d: "M6 18h.01", key: "uhywen" }],
    ["path", { d: "M10 18h.01", key: "h775k" }]
  ]), Zl = a("HardDrive", [
    ["line", { x1: "22", x2: "2", y1: "12", y2: "12", key: "1y58io" }],
    [
      "path",
      {
        d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
        key: "oot6mr"
      }
    ],
    ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16", key: "sgf278" }],
    ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16", key: "1l4acy" }]
  ]), Wl = a("HardHat", [
    ["path", { d: "M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5", key: "1p9q5i" }],
    ["path", { d: "M14 6a6 6 0 0 1 6 6v3", key: "1hnv84" }],
    ["path", { d: "M4 15v-3a6 6 0 0 1 6-6", key: "9ciidu" }],
    ["rect", { x: "2", y: "15", width: "20", height: "4", rx: "1", key: "g3x8cw" }]
  ]), El = a("Hash", [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]), Xl = a("Haze", [
    ["path", { d: "m5.2 6.2 1.4 1.4", key: "17imol" }],
    ["path", { d: "M2 13h2", key: "13gyu8" }],
    ["path", { d: "M20 13h2", key: "16rner" }],
    ["path", { d: "m17.4 7.6 1.4-1.4", key: "t4xlah" }],
    ["path", { d: "M22 17H2", key: "1gtaj3" }],
    ["path", { d: "M22 21H2", key: "1gy6en" }],
    ["path", { d: "M16 13a4 4 0 0 0-8 0", key: "1dyczq" }],
    ["path", { d: "M12 5V2.5", key: "1vytko" }]
  ]), Nl = a("HdmiPort", [
    [
      "path",
      {
        d: "M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1l2 2h12l2-2h1a1 1 0 0 0 1-1Z",
        key: "2128wb"
      }
    ],
    ["path", { d: "M7.5 12h9", key: "1t0ckc" }]
  ]), Kl = a("Heading1", [
    ["path", { d: "M4 12h8", key: "17cfdx" }],
    ["path", { d: "M4 18V6", key: "1rz3zl" }],
    ["path", { d: "M12 18V6", key: "zqpxq5" }],
    ["path", { d: "m17 12 3-2v8", key: "1hhhft" }]
  ]), Jl = a("Heading2", [
    ["path", { d: "M4 12h8", key: "17cfdx" }],
    ["path", { d: "M4 18V6", key: "1rz3zl" }],
    ["path", { d: "M12 18V6", key: "zqpxq5" }],
    ["path", { d: "M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1", key: "9jr5yi" }]
  ]), Ql = a("Heading3", [
    ["path", { d: "M4 12h8", key: "17cfdx" }],
    ["path", { d: "M4 18V6", key: "1rz3zl" }],
    ["path", { d: "M12 18V6", key: "zqpxq5" }],
    ["path", { d: "M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2", key: "68ncm8" }],
    ["path", { d: "M17 17.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2", key: "1ejuhz" }]
  ]), Yl = a("Heading4", [
    ["path", { d: "M12 18V6", key: "zqpxq5" }],
    ["path", { d: "M17 10v3a1 1 0 0 0 1 1h3", key: "tj5zdr" }],
    ["path", { d: "M21 10v8", key: "1kdml4" }],
    ["path", { d: "M4 12h8", key: "17cfdx" }],
    ["path", { d: "M4 18V6", key: "1rz3zl" }]
  ]), _l = a("Heading5", [
    ["path", { d: "M4 12h8", key: "17cfdx" }],
    ["path", { d: "M4 18V6", key: "1rz3zl" }],
    ["path", { d: "M12 18V6", key: "zqpxq5" }],
    ["path", { d: "M17 13v-3h4", key: "1nvgqp" }],
    [
      "path",
      { d: "M17 17.7c.4.2.8.3 1.3.3 1.5 0 2.7-1.1 2.7-2.5S19.8 13 18.3 13H17", key: "2nebdn" }
    ]
  ]), $l = a("Heading6", [
    ["path", { d: "M4 12h8", key: "17cfdx" }],
    ["path", { d: "M4 18V6", key: "1rz3zl" }],
    ["path", { d: "M12 18V6", key: "zqpxq5" }],
    ["circle", { cx: "19", cy: "16", r: "2", key: "15mx69" }],
    ["path", { d: "M20 10c-2 2-3 3.5-3 6", key: "f35dl0" }]
  ]), ek = a("Heading", [
    ["path", { d: "M6 12h12", key: "8npq4p" }],
    ["path", { d: "M6 20V4", key: "1w1bmo" }],
    ["path", { d: "M18 20V4", key: "o2hl4u" }]
  ]), ak = a("HeadphoneOff", [
    ["path", { d: "M21 14h-1.343", key: "1jdnxi" }],
    ["path", { d: "M9.128 3.47A9 9 0 0 1 21 12v3.343", key: "6kipu2" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3", key: "9x50f4" }],
    [
      "path",
      {
        d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364",
        key: "1bkxnm"
      }
    ]
  ]), tk = a("Headphones", [
    [
      "path",
      {
        d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
        key: "1xhozi"
      }
    ]
  ]), ck = a("Headset", [
    [
      "path",
      {
        d: "M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z",
        key: "12oyoe"
      }
    ],
    ["path", { d: "M21 16v2a4 4 0 0 1-4 4h-5", key: "1x7m43" }]
  ]), ok = a("HeartCrack", [
    [
      "path",
      {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky"
      }
    ],
    ["path", { d: "m12 13-1-1 2-2-3-3 2-2", key: "xjdxli" }]
  ]), hk = a("HeartHandshake", [
    [
      "path",
      {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky"
      }
    ],
    [
      "path",
      {
        d: "M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66",
        key: "4oyue0"
      }
    ],
    ["path", { d: "m18 15-2-2", key: "60u0ii" }],
    ["path", { d: "m15 18-2-2", key: "6p76be" }]
  ]), ik = a("HeartOff", [
    ["line", { x1: "2", y1: "2", x2: "22", y2: "22", key: "1w4vcy" }],
    [
      "path",
      { d: "M16.5 16.5 12 21l-7-7c-1.5-1.45-3-3.2-3-5.5a5.5 5.5 0 0 1 2.14-4.35", key: "3mpagl" }
    ],
    [
      "path",
      {
        d: "M8.76 3.1c1.15.22 2.13.78 3.24 1.9 1.5-1.5 2.74-2 4.5-2A5.5 5.5 0 0 1 22 8.5c0 2.12-1.3 3.78-2.67 5.17",
        key: "1gh3v3"
      }
    ]
  ]), dk = a("HeartPulse", [
    [
      "path",
      {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky"
      }
    ],
    ["path", { d: "M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "1uw2ng" }]
  ]), rk = a("Heart", [
    [
      "path",
      {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky"
      }
    ]
  ]), nk = a("Heater", [
    ["path", { d: "M11 8c2-3-2-3 0-6", key: "1ldv5m" }],
    ["path", { d: "M15.5 8c2-3-2-3 0-6", key: "1otqoz" }],
    ["path", { d: "M6 10h.01", key: "1lbq93" }],
    ["path", { d: "M6 14h.01", key: "zudwn7" }],
    ["path", { d: "M10 16v-4", key: "1c25yv" }],
    ["path", { d: "M14 16v-4", key: "1dkbt8" }],
    ["path", { d: "M18 16v-4", key: "1yg9me" }],
    [
      "path",
      { d: "M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3", key: "1ubg90" }
    ],
    ["path", { d: "M5 20v2", key: "1abpe8" }],
    ["path", { d: "M19 20v2", key: "kqn6ft" }]
  ]), yk = a("Hexagon", [
    [
      "path",
      {
        d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z",
        key: "yt0hxn"
      }
    ]
  ]), lk = a("Highlighter", [
    ["path", { d: "m9 11-6 6v3h9l3-3", key: "1a3l36" }],
    ["path", { d: "m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4", key: "14a9rk" }]
  ]), kk = a("History", [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ]), pk = a("HopOff", [
    ["path", { d: "M10.82 16.12c1.69.6 3.91.79 5.18.85.28.01.53-.09.7-.27", key: "qyzcap" }],
    [
      "path",
      {
        d: "M11.14 20.57c.52.24 2.44 1.12 4.08 1.37.46.06.86-.25.9-.71.12-1.52-.3-3.43-.5-4.28",
        key: "y078lb"
      }
    ],
    ["path", { d: "M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .7-.26", key: "1utre3" }],
    [
      "path",
      {
        d: "M17.99 5.52a20.83 20.83 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-1.17.1-2.5.02-3.9-.25",
        key: "17o9hm"
      }
    ],
    ["path", { d: "M20.57 11.14c.24.52 1.12 2.44 1.37 4.08.04.3-.08.59-.31.75", key: "1d1n4p" }],
    [
      "path",
      {
        d: "M4.93 4.93a10 10 0 0 0-.67 13.4c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.85.85 0 0 0 .48-.24",
        key: "9uv3tt"
      }
    ],
    [
      "path",
      {
        d: "M5.52 17.99c1.05.95 2.91 2.42 4.5 3.15a.8.8 0 0 0 1.13-.68c.2-2.34-.33-5.3-1.57-8.28",
        key: "1292wz"
      }
    ],
    [
      "path",
      {
        d: "M8.35 2.68a10 10 0 0 1 9.98 1.58c.43.35.4.96-.12 1.17-1.5.6-4.3.98-6.07 1.05",
        key: "7ozu9p"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), sk = a("Hop", [
    [
      "path",
      {
        d: "M10.82 16.12c1.69.6 3.91.79 5.18.85.55.03 1-.42.97-.97-.06-1.27-.26-3.5-.85-5.18",
        key: "18lxf1"
      }
    ],
    [
      "path",
      {
        d: "M11.5 6.5c1.64 0 5-.38 6.71-1.07.52-.2.55-.82.12-1.17A10 10 0 0 0 4.26 18.33c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.88.88 0 0 0 .73-.74c.3-2.14-.15-3.5-.61-4.88",
        key: "vtfxrw"
      }
    ],
    [
      "path",
      {
        d: "M15.62 16.95c.2.85.62 2.76.5 4.28a.77.77 0 0 1-.9.7 16.64 16.64 0 0 1-4.08-1.36",
        key: "13hl71"
      }
    ],
    [
      "path",
      {
        d: "M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .96-.96 17.68 17.68 0 0 0-.9-4.87",
        key: "1sl8oj"
      }
    ],
    [
      "path",
      {
        d: "M16.94 15.62c.86.2 2.77.62 4.29.5a.77.77 0 0 0 .7-.9 16.64 16.64 0 0 0-1.36-4.08",
        key: "19c6kt"
      }
    ],
    [
      "path",
      {
        d: "M17.99 5.52a20.82 20.82 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-2.33.2-5.3-.32-8.27-1.57",
        key: "85ghs3"
      }
    ],
    ["path", { d: "M4.93 4.93 3 3a.7.7 0 0 1 0-1", key: "x087yj" }],
    [
      "path",
      {
        d: "M9.58 12.18c1.24 2.98 1.77 5.95 1.57 8.28a.8.8 0 0 1-1.13.68 20.82 20.82 0 0 1-4.5-3.15",
        key: "11xdqo"
      }
    ]
  ]), uk = a("Hospital", [
    ["path", { d: "M12 6v4", key: "16clxf" }],
    ["path", { d: "M14 14h-4", key: "esezmu" }],
    ["path", { d: "M14 18h-4", key: "16mqa2" }],
    ["path", { d: "M14 8h-4", key: "z8ypaz" }],
    [
      "path",
      {
        d: "M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2",
        key: "b1k337"
      }
    ],
    ["path", { d: "M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18", key: "16g51d" }]
  ]), Mk = a("Hotel", [
    ["path", { d: "M10 22v-6.57", key: "1wmca3" }],
    ["path", { d: "M12 11h.01", key: "z322tv" }],
    ["path", { d: "M12 7h.01", key: "1ivr5q" }],
    ["path", { d: "M14 15.43V22", key: "1q2vjd" }],
    ["path", { d: "M15 16a5 5 0 0 0-6 0", key: "o9wqvi" }],
    ["path", { d: "M16 11h.01", key: "xkw8gn" }],
    ["path", { d: "M16 7h.01", key: "1kdx03" }],
    ["path", { d: "M8 11h.01", key: "1dfujw" }],
    ["path", { d: "M8 7h.01", key: "1vti4s" }],
    ["rect", { x: "4", y: "2", width: "16", height: "20", rx: "2", key: "1uxh74" }]
  ]), gk = a("Hourglass", [
    ["path", { d: "M5 22h14", key: "ehvnwv" }],
    ["path", { d: "M5 2h14", key: "pdyrp9" }],
    [
      "path",
      {
        d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22",
        key: "1d314k"
      }
    ],
    [
      "path",
      { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2", key: "1vvvr6" }
    ]
  ]), vk = a("HousePlug", [
    ["path", { d: "M10 12V8.964", key: "1vll13" }],
    ["path", { d: "M14 12V8.964", key: "1x3qvg" }],
    [
      "path",
      { d: "M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z", key: "ppykja" }
    ],
    [
      "path",
      {
        d: "M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2",
        key: "1gvg2z"
      }
    ]
  ]), mk = a("HousePlus", [
    [
      "path",
      {
        d: "M13.22 2.416a2 2 0 0 0-2.511.057l-7 5.999A2 2 0 0 0 3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7.354",
        key: "5phn05"
      }
    ],
    ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
    ["path", { d: "M15 6h6", key: "1jlkvy" }],
    ["path", { d: "M18 3v6", key: "x1uolp" }]
  ]), J1 = a("House", [
    ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
    [
      "path",
      {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
        key: "1d0kgt"
      }
    ]
  ]), Q1 = a("IceCreamBowl", [
    [
      "path",
      {
        d: "M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0",
        key: "1uxfcu"
      }
    ],
    ["path", { d: "M12.14 11a3.5 3.5 0 1 1 6.71 0", key: "4k3m1s" }],
    ["path", { d: "M15.5 6.5a3.5 3.5 0 1 0-7 0", key: "zmuahr" }]
  ]), Y1 = a("IceCreamCone", [
    ["path", { d: "m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11", key: "1v6356" }],
    ["path", { d: "M17 7A5 5 0 0 0 7 7", key: "151p3v" }],
    ["path", { d: "M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4", key: "1sdaij" }]
  ]), Lk = a("IdCard", [
    ["path", { d: "M16 10h2", key: "8sgtl7" }],
    ["path", { d: "M16 14h2", key: "epxaof" }],
    ["path", { d: "M6.17 15a3 3 0 0 1 5.66 0", key: "n6f512" }],
    ["circle", { cx: "9", cy: "11", r: "2", key: "yxgjnd" }],
    ["rect", { x: "2", y: "5", width: "20", height: "14", rx: "2", key: "qneu4z" }]
  ]), xk = a("ImageDown", [
    [
      "path",
      {
        d: "M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21",
        key: "9csbqa"
      }
    ],
    ["path", { d: "m14 19 3 3v-5.5", key: "9ldu5r" }],
    ["path", { d: "m17 22 3-3", key: "1nkfve" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
  ]), Ck = a("ImageMinus", [
    ["path", { d: "M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7", key: "m87ecr" }],
    ["line", { x1: "16", x2: "22", y1: "5", y2: "5", key: "ez7e4s" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
  ]), wk = a("ImageOff", [
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
    ["path", { d: "M10.41 10.41a2 2 0 1 1-2.83-2.83", key: "1bzlo9" }],
    ["line", { x1: "13.5", x2: "6", y1: "13.5", y2: "21", key: "1q0aeu" }],
    ["line", { x1: "18", x2: "21", y1: "12", y2: "15", key: "5mozeu" }],
    [
      "path",
      {
        d: "M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59",
        key: "mmje98"
      }
    ],
    ["path", { d: "M21 15V5a2 2 0 0 0-2-2H9", key: "43el77" }]
  ]), fk = a("ImagePlay", [
    ["path", { d: "m11 16-5 5", key: "j5f7ct" }],
    ["path", { d: "M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6.5", key: "7s81lt" }],
    [
      "path",
      {
        d: "M15.765 22a.5.5 0 0 1-.765-.424V13.38a.5.5 0 0 1 .765-.424l5.878 3.674a1 1 0 0 1 0 1.696z",
        key: "1omb6s"
      }
    ],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
  ]), Sk = a("ImagePlus", [
    ["path", { d: "M16 5h6", key: "1vod17" }],
    ["path", { d: "M19 2v6", key: "4bpg5p" }],
    ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
  ]), Ik = a("ImageUp", [
    [
      "path",
      {
        d: "M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21",
        key: "9csbqa"
      }
    ],
    ["path", { d: "m14 19.5 3-3 3 3", key: "9vmjn0" }],
    ["path", { d: "M17 22v-5.5", key: "1aa6fl" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
  ]), qk = a("ImageUpscale", [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M17 21h2a2 2 0 0 0 2-2", key: "130fy9" }],
    ["path", { d: "M21 12v3", key: "1wzk3p" }],
    ["path", { d: "m21 3-5 5", key: "1g5oa7" }],
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2", key: "kk3yz1" }],
    ["path", { d: "m5 21 4.144-4.144a1.21 1.21 0 0 1 1.712 0L13 19", key: "fyekpt" }],
    ["path", { d: "M9 3h3", key: "d52fa" }],
    ["rect", { x: "3", y: "11", width: "10", height: "10", rx: "1", key: "1wpmix" }]
  ]), bk = a("Image", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
  ]), Ak = a("Images", [
    ["path", { d: "M18 22H4a2 2 0 0 1-2-2V6", key: "pblm9e" }],
    ["path", { d: "m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18", key: "nf6bnh" }],
    ["circle", { cx: "12", cy: "8", r: "2", key: "1822b1" }],
    ["rect", { width: "16", height: "16", x: "6", y: "2", rx: "2", key: "12espp" }]
  ]), Hk = a("Import", [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m8 11 4 4 4-4", key: "1dohi6" }],
    [
      "path",
      {
        d: "M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4",
        key: "1ywtjm"
      }
    ]
  ]), Pk = a("Inbox", [
    ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
    [
      "path",
      {
        d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
        key: "oot6mr"
      }
    ]
  ]), _1 = a("IndentDecrease", [
    ["path", { d: "M21 12H11", key: "wd7e0v" }],
    ["path", { d: "M21 18H11", key: "4wu86t" }],
    ["path", { d: "M21 6H11", key: "6dy1d6" }],
    ["path", { d: "m7 8-4 4 4 4", key: "o5hrat" }]
  ]), $1 = a("IndentIncrease", [
    ["path", { d: "M21 12H11", key: "wd7e0v" }],
    ["path", { d: "M21 18H11", key: "4wu86t" }],
    ["path", { d: "M21 6H11", key: "6dy1d6" }],
    ["path", { d: "m3 8 4 4-4 4", key: "1a3j6y" }]
  ]), zk = a("IndianRupee", [
    ["path", { d: "M6 3h12", key: "ggurg9" }],
    ["path", { d: "M6 8h12", key: "6g4wlu" }],
    ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
    ["path", { d: "M6 13h3", key: "wdp6ag" }],
    ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
  ]), Bk = a("Infinity", [
    [
      "path",
      {
        d: "M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z",
        key: "1z0uae"
      }
    ]
  ]), Fk = a("Info", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]), Vk = a("InspectionPanel", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M7 7h.01", key: "7u93v4" }],
    ["path", { d: "M17 7h.01", key: "14a9sn" }],
    ["path", { d: "M7 17h.01", key: "19xn7k" }],
    ["path", { d: "M17 17h.01", key: "1sd3ek" }]
  ]), Dk = a("Instagram", [
    ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }],
    ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }],
    ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }]
  ]), Rk = a("Italic", [
    ["line", { x1: "19", x2: "10", y1: "4", y2: "4", key: "15jd3p" }],
    ["line", { x1: "14", x2: "5", y1: "20", y2: "20", key: "bu0au3" }],
    ["line", { x1: "15", x2: "9", y1: "4", y2: "20", key: "uljnxc" }]
  ]), jk = a("IterationCcw", [
    ["path", { d: "M20 10c0-4.4-3.6-8-8-8s-8 3.6-8 8 3.6 8 8 8h8", key: "4znkd0" }],
    ["polyline", { points: "16 14 20 18 16 22", key: "11njsm" }]
  ]), Tk = a("IterationCw", [
    ["path", { d: "M4 10c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8H4", key: "tuf4su" }],
    ["polyline", { points: "8 22 4 18 8 14", key: "evkj9s" }]
  ]), Ok = a("JapaneseYen", [
    ["path", { d: "M12 9.5V21m0-11.5L6 3m6 6.5L18 3", key: "2ej80x" }],
    ["path", { d: "M6 15h12", key: "1hwgt5" }],
    ["path", { d: "M6 11h12", key: "wf4gp6" }]
  ]), Uk = a("Joystick", [
    [
      "path",
      {
        d: "M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z",
        key: "jg2n2t"
      }
    ],
    ["path", { d: "M6 15v-2", key: "gd6mvg" }],
    ["path", { d: "M12 15V9", key: "8c7uyn" }],
    ["circle", { cx: "12", cy: "6", r: "3", key: "1gm2ql" }]
  ]), Gk = a("Kanban", [
    ["path", { d: "M6 5v11", key: "mdvv1e" }],
    ["path", { d: "M12 5v6", key: "14ar3b" }],
    ["path", { d: "M18 5v14", key: "7ji314" }]
  ]), Zk = a("KeyRound", [
    [
      "path",
      {
        d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
        key: "1s6t7t"
      }
    ],
    ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
  ]), Wk = a("KeySquare", [
    [
      "path",
      {
        d: "M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z",
        key: "165ttr"
      }
    ],
    ["path", { d: "m14 7 3 3", key: "1r5n42" }],
    [
      "path",
      {
        d: "m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814",
        key: "1ubxi2"
      }
    ]
  ]), Ek = a("Key", [
    ["path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4", key: "g0fldk" }],
    ["path", { d: "m21 2-9.6 9.6", key: "1j0ho8" }],
    ["circle", { cx: "7.5", cy: "15.5", r: "5.5", key: "yqb3hr" }]
  ]), Xk = a("KeyboardMusic", [
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
    ["path", { d: "M6 8h4", key: "utf9t1" }],
    ["path", { d: "M14 8h.01", key: "1primd" }],
    ["path", { d: "M18 8h.01", key: "emo2bl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
    ["path", { d: "M6 12v4", key: "dy92yo" }],
    ["path", { d: "M10 12v4", key: "1fxnav" }],
    ["path", { d: "M14 12v4", key: "1hft58" }],
    ["path", { d: "M18 12v4", key: "tjjnbz" }]
  ]), Nk = a("KeyboardOff", [
    ["path", { d: "M 20 4 A2 2 0 0 1 22 6", key: "1g1fkt" }],
    ["path", { d: "M 22 6 L 22 16.41", key: "1qjg3w" }],
    ["path", { d: "M 7 16 L 16 16", key: "n0yqwb" }],
    ["path", { d: "M 9.69 4 L 20 4", key: "kbpcgx" }],
    ["path", { d: "M14 8h.01", key: "1primd" }],
    ["path", { d: "M18 8h.01", key: "emo2bl" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2", key: "s23sx2" }],
    ["path", { d: "M6 8h.01", key: "x9i8wu" }],
    ["path", { d: "M8 12h.01", key: "czm47f" }]
  ]), Kk = a("Keyboard", [
    ["path", { d: "M10 8h.01", key: "1r9ogq" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M14 8h.01", key: "1primd" }],
    ["path", { d: "M16 12h.01", key: "1l6xoz" }],
    ["path", { d: "M18 8h.01", key: "emo2bl" }],
    ["path", { d: "M6 8h.01", key: "x9i8wu" }],
    ["path", { d: "M7 16h10", key: "wp8him" }],
    ["path", { d: "M8 12h.01", key: "czm47f" }],
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }]
  ]), Jk = a("LampCeiling", [
    ["path", { d: "M12 2v5", key: "nd4vlx" }],
    ["path", { d: "M6 7h12l4 9H2l4-9Z", key: "123d64" }],
    ["path", { d: "M9.17 16a3 3 0 1 0 5.66 0", key: "1061mw" }]
  ]), Qk = a("LampDesk", [
    ["path", { d: "m14 5-3 3 2 7 8-8-7-2Z", key: "1b0msb" }],
    ["path", { d: "m14 5-3 3-3-3 3-3 3 3Z", key: "1uemms" }],
    ["path", { d: "M9.5 6.5 4 12l3 6", key: "1bx08v" }],
    ["path", { d: "M3 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H3Z", key: "wap775" }]
  ]), Yk = a("LampFloor", [
    ["path", { d: "M9 2h6l3 7H6l3-7Z", key: "wcx6mj" }],
    ["path", { d: "M12 9v13", key: "3n1su1" }],
    ["path", { d: "M9 22h6", key: "1rlq3v" }]
  ]), _k = a("LampWallDown", [
    ["path", { d: "M11 13h6l3 7H8l3-7Z", key: "9n3qlo" }],
    ["path", { d: "M14 13V8a2 2 0 0 0-2-2H8", key: "1hu4hb" }],
    ["path", { d: "M4 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H4v6Z", key: "s053bc" }]
  ]), $k = a("LampWallUp", [
    ["path", { d: "M11 4h6l3 7H8l3-7Z", key: "11x1ee" }],
    ["path", { d: "M14 11v5a2 2 0 0 1-2 2H8", key: "eutp5o" }],
    ["path", { d: "M4 15h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4v-6Z", key: "1iuthr" }]
  ]), e4 = a("Lamp", [
    ["path", { d: "M8 2h8l4 10H4L8 2Z", key: "9dma5w" }],
    ["path", { d: "M12 12v6", key: "3ahymv" }],
    ["path", { d: "M8 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H8Z", key: "mwf4oh" }]
  ]), a4 = a("LandPlot", [
    ["path", { d: "m12 8 6-3-6-3v10", key: "mvpnpy" }],
    [
      "path",
      {
        d: "m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12",
        key: "ek95tt"
      }
    ],
    ["path", { d: "m6.49 12.85 11.02 6.3", key: "1kt42w" }],
    ["path", { d: "M17.51 12.85 6.5 19.15", key: "v55bdg" }]
  ]), t4 = a("Landmark", [
    ["line", { x1: "3", x2: "21", y1: "22", y2: "22", key: "j8o0r" }],
    ["line", { x1: "6", x2: "6", y1: "18", y2: "11", key: "10tf0k" }],
    ["line", { x1: "10", x2: "10", y1: "18", y2: "11", key: "54lgf6" }],
    ["line", { x1: "14", x2: "14", y1: "18", y2: "11", key: "380y" }],
    ["line", { x1: "18", x2: "18", y1: "18", y2: "11", key: "1kevvc" }],
    ["polygon", { points: "12 2 20 7 4 7", key: "jkujk7" }]
  ]), c4 = a("Languages", [
    ["path", { d: "m5 8 6 6", key: "1wu5hv" }],
    ["path", { d: "m4 14 6-6 2-3", key: "1k1g8d" }],
    ["path", { d: "M2 5h12", key: "or177f" }],
    ["path", { d: "M7 2h1", key: "1t2jsx" }],
    ["path", { d: "m22 22-5-10-5 10", key: "don7ne" }],
    ["path", { d: "M14 18h6", key: "1m8k6r" }]
  ]), o4 = a("LaptopMinimalCheck", [
    ["path", { d: "M2 20h20", key: "owomy5" }],
    ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }],
    ["rect", { x: "3", y: "4", width: "18", height: "12", rx: "2", key: "8ur36m" }]
  ]), ee = a("LaptopMinimal", [
    ["rect", { width: "18", height: "12", x: "3", y: "4", rx: "2", ry: "2", key: "1qhy41" }],
    ["line", { x1: "2", x2: "22", y1: "20", y2: "20", key: "ni3hll" }]
  ]), h4 = a("Laptop", [
    [
      "path",
      {
        d: "M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16",
        key: "tarvll"
      }
    ]
  ]), i4 = a("LassoSelect", [
    ["path", { d: "M7 22a5 5 0 0 1-2-4", key: "umushi" }],
    ["path", { d: "M7 16.93c.96.43 1.96.74 2.99.91", key: "ybbtv3" }],
    [
      "path",
      {
        d: "M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.19 7.19 0 0 1-.33 2",
        key: "gt5e1w"
      }
    ],
    ["path", { d: "M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", key: "bq3ynw" }],
    [
      "path",
      {
        d: "M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14z",
        key: "72q637"
      }
    ]
  ]), d4 = a("Lasso", [
    ["path", { d: "M7 22a5 5 0 0 1-2-4", key: "umushi" }],
    [
      "path",
      {
        d: "M3.3 14A6.8 6.8 0 0 1 2 10c0-4.4 4.5-8 10-8s10 3.6 10 8-4.5 8-10 8a12 12 0 0 1-5-1",
        key: "146dds"
      }
    ],
    ["path", { d: "M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", key: "bq3ynw" }]
  ]), r4 = a("Laugh", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z", key: "b2q4dd" }],
    ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
    ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
  ]), n4 = a("Layers2", [
    [
      "path",
      {
        d: "m16.02 12 5.48 3.13a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74L7.98 12",
        key: "1cuww1"
      }
    ],
    [
      "path",
      {
        d: "M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74Z",
        key: "pdlvxu"
      }
    ]
  ]), ae = a("Layers", [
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
  ]), y4 = a("LayoutDashboard", [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
  ]), l4 = a("LayoutGrid", [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]), k4 = a("LayoutList", [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }],
    ["path", { d: "M14 4h7", key: "3xa0d5" }],
    ["path", { d: "M14 9h7", key: "1icrd9" }],
    ["path", { d: "M14 15h7", key: "1mj8o2" }],
    ["path", { d: "M14 20h7", key: "11slyb" }]
  ]), p4 = a("LayoutPanelLeft", [
    ["rect", { width: "7", height: "18", x: "3", y: "3", rx: "1", key: "2obqm" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }]
  ]), s4 = a("LayoutPanelTop", [
    ["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1", key: "f1a2em" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }]
  ]), u4 = a("LayoutTemplate", [
    ["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1", key: "f1a2em" }],
    ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1", key: "jqznyg" }],
    ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1", key: "q5h2i8" }]
  ]), M4 = a("Leaf", [
    [
      "path",
      {
        d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
        key: "nnexq3"
      }
    ],
    ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12", key: "mt58a7" }]
  ]), g4 = a("LeafyGreen", [
    [
      "path",
      {
        d: "M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5 4 4 0 0 0 6.187-2.353 3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8 3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373 3.5 3.5 0 0 0-5.116 3.69 4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1 3.926 19.743 3.014 20.732 2 22",
        key: "1134nt"
      }
    ],
    ["path", { d: "M2 22 17 7", key: "1q7jp2" }]
  ]), v4 = a("Lectern", [
    [
      "path",
      {
        d: "M16 12h3a2 2 0 0 0 1.902-1.38l1.056-3.333A1 1 0 0 0 21 6H3a1 1 0 0 0-.958 1.287l1.056 3.334A2 2 0 0 0 5 12h3",
        key: "13jjxg"
      }
    ],
    ["path", { d: "M18 6V3a1 1 0 0 0-1-1h-3", key: "1550fe" }],
    ["rect", { width: "8", height: "12", x: "8", y: "10", rx: "1", key: "qmu8b6" }]
  ]), m4 = a("LetterText", [
    ["path", { d: "M15 12h6", key: "upa0zy" }],
    ["path", { d: "M15 6h6", key: "1jlkvy" }],
    ["path", { d: "m3 13 3.553-7.724a.5.5 0 0 1 .894 0L11 13", key: "blevx4" }],
    ["path", { d: "M3 18h18", key: "1h113x" }],
    ["path", { d: "M4 11h6", key: "olkgv1" }]
  ]), L4 = a("LibraryBig", [
    ["rect", { width: "8", height: "18", x: "3", y: "3", rx: "1", key: "oynpb5" }],
    ["path", { d: "M7 3v18", key: "bbkbws" }],
    [
      "path",
      {
        d: "M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",
        key: "1qboyk"
      }
    ]
  ]), x4 = a("Library", [
    ["path", { d: "m16 6 4 14", key: "ji33uf" }],
    ["path", { d: "M12 6v14", key: "1n7gus" }],
    ["path", { d: "M8 8v12", key: "1gg7y9" }],
    ["path", { d: "M4 4v16", key: "6qkkli" }]
  ]), C4 = a("LifeBuoy", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m4.93 4.93 4.24 4.24", key: "1ymg45" }],
    ["path", { d: "m14.83 9.17 4.24-4.24", key: "1cb5xl" }],
    ["path", { d: "m14.83 14.83 4.24 4.24", key: "q42g0n" }],
    ["path", { d: "m9.17 14.83-4.24 4.24", key: "bqpfvv" }],
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }]
  ]), w4 = a("Ligature", [
    ["path", { d: "M8 20V8c0-2.2 1.8-4 4-4 1.5 0 2.8.8 3.5 2", key: "1rtphz" }],
    ["path", { d: "M6 12h4", key: "a4o3ry" }],
    ["path", { d: "M14 12h2v8", key: "c1fccl" }],
    ["path", { d: "M6 20h4", key: "1i6q5t" }],
    ["path", { d: "M14 20h4", key: "lzx1xo" }]
  ]), f4 = a("LightbulbOff", [
    ["path", { d: "M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5", key: "1fkcox" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5", key: "10m8kw" }],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }]
  ]), S4 = a("Lightbulb", [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb"
      }
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }]
  ]), I4 = a("Link2Off", [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7", key: "10o201" }],
    ["path", { d: "M15 7h2a5 5 0 0 1 4 8", key: "1d3206" }],
    ["line", { x1: "8", x2: "12", y1: "12", y2: "12", key: "rvw6j4" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), q4 = a("Link2", [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
  ]), b4 = a("Link", [
    ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", key: "1cjeqo" }],
    ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71", key: "19qd67" }]
  ]), A4 = a("Linkedin", [
    [
      "path",
      {
        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        key: "c2jq9f"
      }
    ],
    ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
    ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }]
  ]), H4 = a("ListCheck", [
    ["path", { d: "M11 18H3", key: "n3j2dh" }],
    ["path", { d: "m15 18 2 2 4-4", key: "1szwhi" }],
    ["path", { d: "M16 12H3", key: "1a2rj7" }],
    ["path", { d: "M16 6H3", key: "1wxfjs" }]
  ]), P4 = a("ListChecks", [
    ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
    ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }],
    ["path", { d: "M13 6h8", key: "15sg57" }],
    ["path", { d: "M13 12h8", key: "h98zly" }],
    ["path", { d: "M13 18h8", key: "oe0vm4" }]
  ]), z4 = a("ListCollapse", [
    ["path", { d: "m3 10 2.5-2.5L3 5", key: "i6eama" }],
    ["path", { d: "m3 19 2.5-2.5L3 14", key: "w2gmor" }],
    ["path", { d: "M10 6h11", key: "c7qv1k" }],
    ["path", { d: "M10 12h11", key: "6m4ad9" }],
    ["path", { d: "M10 18h11", key: "11hvi2" }]
  ]), B4 = a("ListEnd", [
    ["path", { d: "M16 12H3", key: "1a2rj7" }],
    ["path", { d: "M16 6H3", key: "1wxfjs" }],
    ["path", { d: "M10 18H3", key: "13769t" }],
    ["path", { d: "M21 6v10a2 2 0 0 1-2 2h-5", key: "ilrcs8" }],
    ["path", { d: "m16 16-2 2 2 2", key: "kkc6pm" }]
  ]), F4 = a("ListFilterPlus", [
    ["path", { d: "M10 18h4", key: "1ulq68" }],
    ["path", { d: "M11 6H3", key: "1u26ik" }],
    ["path", { d: "M15 6h6", key: "1jlkvy" }],
    ["path", { d: "M18 9V3", key: "xwwp7m" }],
    ["path", { d: "M7 12h8", key: "7a1bxv" }]
  ]), V4 = a("ListFilter", [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M7 12h10", key: "b7w52i" }],
    ["path", { d: "M10 18h4", key: "1ulq68" }]
  ]), D4 = a("ListMinus", [
    ["path", { d: "M11 12H3", key: "51ecnj" }],
    ["path", { d: "M16 6H3", key: "1wxfjs" }],
    ["path", { d: "M16 18H3", key: "12xzn7" }],
    ["path", { d: "M21 12h-6", key: "bt1uis" }]
  ]), R4 = a("ListMusic", [
    ["path", { d: "M21 15V6", key: "h1cx4g" }],
    ["path", { d: "M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z", key: "8saifv" }],
    ["path", { d: "M12 12H3", key: "18klou" }],
    ["path", { d: "M16 6H3", key: "1wxfjs" }],
    ["path", { d: "M12 18H3", key: "11ftsu" }]
  ]), j4 = a("ListOrdered", [
    ["path", { d: "M10 12h11", key: "6m4ad9" }],
    ["path", { d: "M10 18h11", key: "11hvi2" }],
    ["path", { d: "M10 6h11", key: "c7qv1k" }],
    ["path", { d: "M4 10h2", key: "16xx2s" }],
    ["path", { d: "M4 6h1v4", key: "cnovpq" }],
    ["path", { d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1", key: "m9a95d" }]
  ]), T4 = a("ListPlus", [
    ["path", { d: "M11 12H3", key: "51ecnj" }],
    ["path", { d: "M16 6H3", key: "1wxfjs" }],
    ["path", { d: "M16 18H3", key: "12xzn7" }],
    ["path", { d: "M18 9v6", key: "1twb98" }],
    ["path", { d: "M21 12h-6", key: "bt1uis" }]
  ]), O4 = a("ListRestart", [
    ["path", { d: "M21 6H3", key: "1jwq7v" }],
    ["path", { d: "M7 12H3", key: "13ou7f" }],
    ["path", { d: "M7 18H3", key: "1sijw9" }],
    [
      "path",
      {
        d: "M12 18a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L11 14",
        key: "qth677"
      }
    ],
    ["path", { d: "M11 10v4h4", key: "172dkj" }]
  ]), U4 = a("ListStart", [
    ["path", { d: "M16 12H3", key: "1a2rj7" }],
    ["path", { d: "M16 18H3", key: "12xzn7" }],
    ["path", { d: "M10 6H3", key: "lf8lx7" }],
    ["path", { d: "M21 18V8a2 2 0 0 0-2-2h-5", key: "1hghli" }],
    ["path", { d: "m16 8-2-2 2-2", key: "160uvd" }]
  ]), G4 = a("ListTodo", [
    ["rect", { x: "3", y: "5", width: "6", height: "6", rx: "1", key: "1defrl" }],
    ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
    ["path", { d: "M13 6h8", key: "15sg57" }],
    ["path", { d: "M13 12h8", key: "h98zly" }],
    ["path", { d: "M13 18h8", key: "oe0vm4" }]
  ]), Z4 = a("ListTree", [
    ["path", { d: "M21 12h-8", key: "1bmf0i" }],
    ["path", { d: "M21 6H8", key: "1pqkrb" }],
    ["path", { d: "M21 18h-8", key: "1tm79t" }],
    ["path", { d: "M3 6v4c0 1.1.9 2 2 2h3", key: "1ywdgy" }],
    ["path", { d: "M3 10v6c0 1.1.9 2 2 2h3", key: "2wc746" }]
  ]), W4 = a("ListVideo", [
    ["path", { d: "M12 12H3", key: "18klou" }],
    ["path", { d: "M16 6H3", key: "1wxfjs" }],
    ["path", { d: "M12 18H3", key: "11ftsu" }],
    ["path", { d: "m16 12 5 3-5 3v-6Z", key: "zpskkp" }]
  ]), E4 = a("ListX", [
    ["path", { d: "M11 12H3", key: "51ecnj" }],
    ["path", { d: "M16 6H3", key: "1wxfjs" }],
    ["path", { d: "M16 18H3", key: "12xzn7" }],
    ["path", { d: "m19 10-4 4", key: "1tz659" }],
    ["path", { d: "m15 10 4 4", key: "1n7nei" }]
  ]), X4 = a("List", [
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M3 18h.01", key: "1tta3j" }],
    ["path", { d: "M3 6h.01", key: "1rqtza" }],
    ["path", { d: "M8 12h13", key: "1za7za" }],
    ["path", { d: "M8 18h13", key: "1lx6n3" }],
    ["path", { d: "M8 6h13", key: "ik3vkj" }]
  ]), te = a("LoaderCircle", [
    ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
  ]), N4 = a("LoaderPinwheel", [
    ["path", { d: "M22 12a1 1 0 0 1-10 0 1 1 0 0 0-10 0", key: "1lzz15" }],
    ["path", { d: "M7 20.7a1 1 0 1 1 5-8.7 1 1 0 1 0 5-8.6", key: "1gnrpi" }],
    ["path", { d: "M7 3.3a1 1 0 1 1 5 8.6 1 1 0 1 0 5 8.6", key: "u9yy5q" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]), K4 = a("Loader", [
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m16.2 7.8 2.9-2.9", key: "r700ao" }],
    ["path", { d: "M18 12h4", key: "wj9ykh" }],
    ["path", { d: "m16.2 16.2 2.9 2.9", key: "1bxg5t" }],
    ["path", { d: "M12 18v4", key: "jadmvz" }],
    ["path", { d: "m4.9 19.1 2.9-2.9", key: "bwix9q" }],
    ["path", { d: "M2 12h4", key: "j09sii" }],
    ["path", { d: "m4.9 4.9 2.9 2.9", key: "giyufr" }]
  ]), J4 = a("LocateFixed", [
    ["line", { x1: "2", x2: "5", y1: "12", y2: "12", key: "bvdh0s" }],
    ["line", { x1: "19", x2: "22", y1: "12", y2: "12", key: "1tbv5k" }],
    ["line", { x1: "12", x2: "12", y1: "2", y2: "5", key: "11lu5j" }],
    ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }],
    ["circle", { cx: "12", cy: "12", r: "7", key: "fim9np" }],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]), Q4 = a("LocateOff", [
    ["line", { x1: "2", x2: "5", y1: "12", y2: "12", key: "bvdh0s" }],
    ["line", { x1: "19", x2: "22", y1: "12", y2: "12", key: "1tbv5k" }],
    ["line", { x1: "12", x2: "12", y1: "2", y2: "5", key: "11lu5j" }],
    ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }],
    [
      "path",
      {
        d: "M7.11 7.11C5.83 8.39 5 10.1 5 12c0 3.87 3.13 7 7 7 1.9 0 3.61-.83 4.89-2.11",
        key: "1oh7ia"
      }
    ],
    [
      "path",
      {
        d: "M18.71 13.96c.19-.63.29-1.29.29-1.96 0-3.87-3.13-7-7-7-.67 0-1.33.1-1.96.29",
        key: "3qdecy"
      }
    ],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), Y4 = a("Locate", [
    ["line", { x1: "2", x2: "5", y1: "12", y2: "12", key: "bvdh0s" }],
    ["line", { x1: "19", x2: "22", y1: "12", y2: "12", key: "1tbv5k" }],
    ["line", { x1: "12", x2: "12", y1: "2", y2: "5", key: "11lu5j" }],
    ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }],
    ["circle", { cx: "12", cy: "12", r: "7", key: "fim9np" }]
  ]), ce = a("LockKeyholeOpen", [
    ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
    ["rect", { width: "18", height: "12", x: "3", y: "10", rx: "2", key: "l0tzu3" }],
    ["path", { d: "M7 10V7a5 5 0 0 1 9.33-2.5", key: "car5b7" }]
  ]), _4 = a("LockKeyhole", [
    ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
    ["rect", { x: "3", y: "10", width: "18", height: "12", rx: "2", key: "6s8ecr" }],
    ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3", key: "1pqi11" }]
  ]), oe = a("LockOpen", [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ]), $4 = a("Lock", [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]), ep = a("LogIn", [
    ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }],
    ["polyline", { points: "10 17 15 12 10 7", key: "1ail0h" }],
    ["line", { x1: "15", x2: "3", y1: "12", y2: "12", key: "v6grx8" }]
  ]), ap = a("LogOut", [
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
    ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
    ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }]
  ]), tp = a("Logs", [
    ["path", { d: "M13 12h8", key: "h98zly" }],
    ["path", { d: "M13 18h8", key: "oe0vm4" }],
    ["path", { d: "M13 6h8", key: "15sg57" }],
    ["path", { d: "M3 12h1", key: "lp3yf2" }],
    ["path", { d: "M3 18h1", key: "1eiwyy" }],
    ["path", { d: "M3 6h1", key: "rgxa97" }],
    ["path", { d: "M8 12h1", key: "1con00" }],
    ["path", { d: "M8 18h1", key: "13wk12" }],
    ["path", { d: "M8 6h1", key: "tn6mkg" }]
  ]), cp = a("Lollipop", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
    ["path", { d: "M11 11a2 2 0 0 0 4 0 4 4 0 0 0-8 0 6 6 0 0 0 12 0", key: "107gwy" }]
  ]), op = a("Luggage", [
    [
      "path",
      { d: "M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2", key: "1m57jg" }
    ],
    ["path", { d: "M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14", key: "1l99gc" }],
    ["path", { d: "M10 20h4", key: "ni2waw" }],
    ["circle", { cx: "16", cy: "20", r: "2", key: "1vifvg" }],
    ["circle", { cx: "8", cy: "20", r: "2", key: "ckkr5m" }]
  ]), hp = a("Magnet", [
    [
      "path",
      {
        d: "m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15",
        key: "1i3lhw"
      }
    ],
    ["path", { d: "m5 8 4 4", key: "j6kj7e" }],
    ["path", { d: "m12 15 4 4", key: "lnac28" }]
  ]), ip = a("MailCheck", [
    ["path", { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8", key: "12jkf8" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
    ["path", { d: "m16 19 2 2 4-4", key: "1b14m6" }]
  ]), dp = a("MailMinus", [
    ["path", { d: "M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8", key: "fuxbkv" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
    ["path", { d: "M16 19h6", key: "xwg31i" }]
  ]), rp = a("MailOpen", [
    [
      "path",
      {
        d: "M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z",
        key: "1jhwl8"
      }
    ],
    ["path", { d: "m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10", key: "1qfld7" }]
  ]), np = a("MailPlus", [
    ["path", { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8", key: "12jkf8" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
    ["path", { d: "M19 16v6", key: "tddt3s" }],
    ["path", { d: "M16 19h6", key: "xwg31i" }]
  ]), yp = a("MailQuestion", [
    ["path", { d: "M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5", key: "e61zoh" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
    [
      "path",
      {
        d: "M18 15.28c.2-.4.5-.8.9-1a2.1 2.1 0 0 1 2.6.4c.3.4.5.8.5 1.3 0 1.3-2 2-2 2",
        key: "7z9rxb"
      }
    ],
    ["path", { d: "M20 22v.01", key: "12bgn6" }]
  ]), lp = a("MailSearch", [
    ["path", { d: "M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5", key: "w80f2v" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
    ["path", { d: "M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", key: "8lzu5m" }],
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["path", { d: "m22 22-1.5-1.5", key: "1x83k4" }]
  ]), kp = a("MailWarning", [
    ["path", { d: "M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5", key: "e61zoh" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
    ["path", { d: "M20 14v4", key: "1hm744" }],
    ["path", { d: "M20 22v.01", key: "12bgn6" }]
  ]), pp = a("MailX", [
    ["path", { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9", key: "1j9vog" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
    ["path", { d: "m17 17 4 4", key: "1b3523" }],
    ["path", { d: "m21 17-4 4", key: "uinynz" }]
  ]), sp = a("Mail", [
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
  ]), up = a("Mailbox", [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z",
        key: "1lbycx"
      }
    ],
    ["polyline", { points: "15,9 18,9 18,11", key: "1pm9c0" }],
    ["path", { d: "M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2", key: "15i455" }],
    ["line", { x1: "6", x2: "7", y1: "10", y2: "10", key: "1e2scm" }]
  ]), Mp = a("Mails", [
    ["rect", { width: "16", height: "13", x: "6", y: "4", rx: "2", key: "1drq3f" }],
    ["path", { d: "m22 7-7.1 3.78c-.57.3-1.23.3-1.8 0L6 7", key: "xn252p" }],
    ["path", { d: "M2 8v11c0 1.1.9 2 2 2h14", key: "n13cji" }]
  ]), gp = a("MapPinCheckInside", [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
      }
    ],
    ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
  ]), vp = a("MapPinCheck", [
    [
      "path",
      {
        d: "M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32.197 32.197 0 0 0 .813-.728",
        key: "1dq61d"
      }
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "m16 18 2 2 4-4", key: "1mkfmb" }]
  ]), mp = a("MapPinHouse", [
    [
      "path",
      {
        d: "M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z",
        key: "1p1rcz"
      }
    ],
    [
      "path",
      {
        d: "M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2",
        key: "mcbcs9"
      }
    ],
    ["path", { d: "M18 22v-3", key: "1t1ugv" }],
    ["circle", { cx: "10", cy: "10", r: "3", key: "1ns7v1" }]
  ]), Lp = a("MapPinMinusInside", [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
      }
    ],
    ["path", { d: "M9 10h6", key: "9gxzsh" }]
  ]), xp = a("MapPinMinus", [
    [
      "path",
      {
        d: "M18.977 14C19.6 12.701 20 11.343 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738",
        key: "11uxia"
      }
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "M16 18h6", key: "987eiv" }]
  ]), Cp = a("MapPinOff", [
    ["path", { d: "M12.75 7.09a3 3 0 0 1 2.16 2.16", key: "1d4wjd" }],
    [
      "path",
      {
        d: "M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568",
        key: "12yil7"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533", key: "lhrkcz" }],
    ["path", { d: "M9.13 9.13a3 3 0 0 0 3.74 3.74", key: "13wojd" }]
  ]), wp = a("MapPinPlusInside", [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
      }
    ],
    ["path", { d: "M12 7v6", key: "lw1j43" }],
    ["path", { d: "M9 10h6", key: "9gxzsh" }]
  ]), fp = a("MapPinPlus", [
    [
      "path",
      {
        d: "M19.914 11.105A7.298 7.298 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738",
        key: "fcdtly"
      }
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "M16 18h6", key: "987eiv" }],
    ["path", { d: "M19 15v6", key: "10aioa" }]
  ]), Sp = a("MapPinXInside", [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
      }
    ],
    ["path", { d: "m14.5 7.5-5 5", key: "3lb6iw" }],
    ["path", { d: "m9.5 7.5 5 5", key: "ko136h" }]
  ]), Ip = a("MapPinX", [
    [
      "path",
      {
        d: "M19.752 11.901A7.78 7.78 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 19 19 0 0 0 .09-.077",
        key: "y0ewhp"
      }
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "m21.5 15.5-5 5", key: "11iqnx" }],
    ["path", { d: "m21.5 20.5-5-5", key: "1bylgx" }]
  ]), qp = a("MapPin", [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
      }
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
  ]), bp = a("MapPinned", [
    [
      "path",
      {
        d: "M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0",
        key: "11u0oz"
      }
    ],
    ["circle", { cx: "12", cy: "8", r: "2", key: "1822b1" }],
    [
      "path",
      {
        d: "M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712",
        key: "q8zwxj"
      }
    ]
  ]), Ap = a("Map", [
    [
      "path",
      {
        d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
        key: "169xi5"
      }
    ],
    ["path", { d: "M15 5.764v15", key: "1pn4in" }],
    ["path", { d: "M9 3.236v15", key: "1uimfh" }]
  ]), Hp = a("Martini", [
    ["path", { d: "M8 22h8", key: "rmew8v" }],
    ["path", { d: "M12 11v11", key: "ur9y6a" }],
    ["path", { d: "m19 3-7 8-7-8Z", key: "1sgpiw" }]
  ]), Pp = a("Maximize2", [
    ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
    ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
    ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
    ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
  ]), zp = a("Maximize", [
    ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
    ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
    ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
    ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }]
  ]), Bp = a("Medal", [
    [
      "path",
      {
        d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
        key: "143lza"
      }
    ],
    ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
    ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
    ["path", { d: "M8 7h8", key: "i86dvs" }],
    ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
    ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }]
  ]), Fp = a("MegaphoneOff", [
    ["path", { d: "M9.26 9.26 3 11v3l14.14 3.14", key: "3429n" }],
    ["path", { d: "M21 15.34V6l-7.31 2.03", key: "4o1dh8" }],
    ["path", { d: "M11.6 16.8a3 3 0 1 1-5.8-1.6", key: "1yl0tm" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), Vp = a("Megaphone", [
    ["path", { d: "m3 11 18-5v12L3 14v-3z", key: "n962bs" }],
    ["path", { d: "M11.6 16.8a3 3 0 1 1-5.8-1.6", key: "1yl0tm" }]
  ]), Dp = a("Meh", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "8", x2: "16", y1: "15", y2: "15", key: "1xb1d9" }],
    ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
    ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
  ]), Rp = a("MemoryStick", [
    ["path", { d: "M6 19v-3", key: "1nvgqn" }],
    ["path", { d: "M10 19v-3", key: "iu8nkm" }],
    ["path", { d: "M14 19v-3", key: "kcehxu" }],
    ["path", { d: "M18 19v-3", key: "1vh91z" }],
    ["path", { d: "M8 11V9", key: "63erz4" }],
    ["path", { d: "M16 11V9", key: "fru6f3" }],
    ["path", { d: "M12 11V9", key: "ha00sb" }],
    ["path", { d: "M2 15h20", key: "16ne18" }],
    [
      "path",
      {
        d: "M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z",
        key: "lhddv3"
      }
    ]
  ]), jp = a("Menu", [
    ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
    ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
    ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }]
  ]), Tp = a("Merge", [
    ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }],
    ["path", { d: "M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22", key: "1hyw0i" }],
    ["path", { d: "m20 22-5-5", key: "1m27yz" }]
  ]), Op = a("MessageCircleCode", [
    ["path", { d: "M10 9.5 8 12l2 2.5", key: "3mjy60" }],
    ["path", { d: "m14 9.5 2 2.5-2 2.5", key: "1bir2l" }],
    ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22z", key: "k85zhp" }]
  ]), Up = a("MessageCircleDashed", [
    ["path", { d: "M13.5 3.1c-.5 0-1-.1-1.5-.1s-1 .1-1.5.1", key: "16ll65" }],
    ["path", { d: "M19.3 6.8a10.45 10.45 0 0 0-2.1-2.1", key: "1nq77a" }],
    ["path", { d: "M20.9 13.5c.1-.5.1-1 .1-1.5s-.1-1-.1-1.5", key: "1sf7wn" }],
    ["path", { d: "M17.2 19.3a10.45 10.45 0 0 0 2.1-2.1", key: "x1hs5g" }],
    ["path", { d: "M10.5 20.9c.5.1 1 .1 1.5.1s1-.1 1.5-.1", key: "19m18z" }],
    ["path", { d: "M3.5 17.5 2 22l4.5-1.5", key: "1f36qi" }],
    ["path", { d: "M3.1 10.5c0 .5-.1 1-.1 1.5s.1 1 .1 1.5", key: "1vz3ju" }],
    ["path", { d: "M6.8 4.7a10.45 10.45 0 0 0-2.1 2.1", key: "19f9do" }]
  ]), Gp = a("MessageCircleHeart", [
    ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }],
    [
      "path",
      {
        d: "M15.8 9.2a2.5 2.5 0 0 0-3.5 0l-.3.4-.35-.3a2.42 2.42 0 1 0-3.2 3.6l3.6 3.5 3.6-3.5c1.2-1.2 1.1-2.7.2-3.7",
        key: "43lnbm"
      }
    ]
  ]), Zp = a("MessageCircleMore", [
    ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }],
    ["path", { d: "M8 12h.01", key: "czm47f" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M16 12h.01", key: "1l6xoz" }]
  ]), Wp = a("MessageCircleOff", [
    ["path", { d: "M20.5 14.9A9 9 0 0 0 9.1 3.5", key: "1iebmn" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M5.6 5.6C3 8.3 2.2 12.5 4 16l-2 6 6-2c3.4 1.8 7.6 1.1 10.3-1.7", key: "1ov8ce" }]
  ]), Ep = a("MessageCirclePlus", [
    ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["path", { d: "M12 8v8", key: "napkw2" }]
  ]), Xp = a("MessageCircleQuestion", [
    ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]), Np = a("MessageCircleReply", [
    ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }],
    ["path", { d: "m10 15-3-3 3-3", key: "1pgupc" }],
    ["path", { d: "M7 12h7a2 2 0 0 1 2 2v1", key: "1gheu4" }]
  ]), Kp = a("MessageCircleWarning", [
    ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }],
    ["path", { d: "M12 8v4", key: "1got3b" }],
    ["path", { d: "M12 16h.01", key: "1drbdi" }]
  ]), Jp = a("MessageCircleX", [
    ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ]), Qp = a("MessageCircle", [
    ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
  ]), Yp = a("MessageSquareCode", [
    ["path", { d: "M10 7.5 8 10l2 2.5", key: "xb17xw" }],
    ["path", { d: "m14 7.5 2 2.5-2 2.5", key: "5rap1v" }],
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
  ]), _p = a("MessageSquareDashed", [
    ["path", { d: "M10 17H7l-4 4v-7", key: "1r71xu" }],
    ["path", { d: "M14 17h1", key: "nufu4t" }],
    ["path", { d: "M14 3h1", key: "1ec4yj" }],
    ["path", { d: "M19 3a2 2 0 0 1 2 2", key: "18rm91" }],
    ["path", { d: "M21 14v1a2 2 0 0 1-2 2", key: "29akq3" }],
    ["path", { d: "M21 9v1", key: "mxsmne" }],
    ["path", { d: "M3 9v1", key: "1r0deq" }],
    ["path", { d: "M5 3a2 2 0 0 0-2 2", key: "y57alp" }],
    ["path", { d: "M9 3h1", key: "1yesri" }]
  ]), $p = a("MessageSquareDiff", [
    ["path", { d: "m5 19-2 2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2", key: "1xuzuj" }],
    ["path", { d: "M9 10h6", key: "9gxzsh" }],
    ["path", { d: "M12 7v6", key: "lw1j43" }],
    ["path", { d: "M9 17h6", key: "r8uit2" }]
  ]), e5 = a("MessageSquareDot", [
    ["path", { d: "M11.7 3H5a2 2 0 0 0-2 2v16l4-4h12a2 2 0 0 0 2-2v-2.7", key: "uodpkb" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }]
  ]), a5 = a("MessageSquareHeart", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
    [
      "path",
      {
        d: "M14.8 7.5a1.84 1.84 0 0 0-2.6 0l-.2.3-.3-.3a1.84 1.84 0 1 0-2.4 2.8L12 13l2.7-2.7c.9-.9.8-2.1.1-2.8",
        key: "1blaws"
      }
    ]
  ]), t5 = a("MessageSquareLock", [
    ["path", { d: "M19 15v-2a2 2 0 1 0-4 0v2", key: "h3d1vz" }],
    ["path", { d: "M9 17H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3.5", key: "xsnnhn" }],
    ["rect", { x: "13", y: "15", width: "8", height: "5", rx: "1", key: "1ccwuk" }]
  ]), c5 = a("MessageSquareMore", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
    ["path", { d: "M8 10h.01", key: "19clt8" }],
    ["path", { d: "M12 10h.01", key: "1nrarc" }],
    ["path", { d: "M16 10h.01", key: "1m94wz" }]
  ]), o5 = a("MessageSquareOff", [
    ["path", { d: "M21 15V5a2 2 0 0 0-2-2H9", key: "43el77" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M3.6 3.6c-.4.3-.6.8-.6 1.4v16l4-4h10", key: "pwpm4a" }]
  ]), h5 = a("MessageSquarePlus", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
    ["path", { d: "M12 7v6", key: "lw1j43" }],
    ["path", { d: "M9 10h6", key: "9gxzsh" }]
  ]), i5 = a("MessageSquareQuote", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
    ["path", { d: "M8 12a2 2 0 0 0 2-2V8H8", key: "1jfesj" }],
    ["path", { d: "M14 12a2 2 0 0 0 2-2V8h-2", key: "1dq9mh" }]
  ]), d5 = a("MessageSquareReply", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
    ["path", { d: "m10 7-3 3 3 3", key: "1eugdv" }],
    ["path", { d: "M17 13v-1a2 2 0 0 0-2-2H7", key: "ernfh3" }]
  ]), r5 = a("MessageSquareShare", [
    ["path", { d: "M21 12v3a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h7", key: "tqtdkg" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "m16 8 5-5", key: "15mbrl" }]
  ]), n5 = a("MessageSquareText", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
    ["path", { d: "M13 8H7", key: "14i4kc" }],
    ["path", { d: "M17 12H7", key: "16if0g" }]
  ]), y5 = a("MessageSquareWarning", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
    ["path", { d: "M12 7v2", key: "stiyo7" }],
    ["path", { d: "M12 13h.01", key: "y0uutt" }]
  ]), l5 = a("MessageSquareX", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
    ["path", { d: "m14.5 7.5-5 5", key: "3lb6iw" }],
    ["path", { d: "m9.5 7.5 5 5", key: "ko136h" }]
  ]), k5 = a("MessageSquare", [
    ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
  ]), p5 = a("MessagesSquare", [
    ["path", { d: "M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z", key: "p1xzt8" }],
    ["path", { d: "M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1", key: "1cx29u" }]
  ]), s5 = a("MicOff", [
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
    ["path", { d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2", key: "80xlxr" }],
    ["path", { d: "M5 10v2a7 7 0 0 0 12 5", key: "p2k8kg" }],
    ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33", key: "1gzdoj" }],
    ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12", key: "r2i35w" }],
    ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
  ]), he = a("MicVocal", [
    [
      "path",
      {
        d: "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12",
        key: "80a601"
      }
    ],
    [
      "path",
      {
        d: "M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5",
        key: "j0ngtp"
      }
    ],
    ["circle", { cx: "16", cy: "7", r: "5", key: "d08jfb" }]
  ]), u5 = a("Mic", [
    ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
    ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
  ]), M5 = a("Microchip", [
    ["path", { d: "M18 12h2", key: "quuxs7" }],
    ["path", { d: "M18 16h2", key: "zsn3lv" }],
    ["path", { d: "M18 20h2", key: "9x5y9y" }],
    ["path", { d: "M18 4h2", key: "1luxfb" }],
    ["path", { d: "M18 8h2", key: "nxqzg" }],
    ["path", { d: "M4 12h2", key: "1ltxp0" }],
    ["path", { d: "M4 16h2", key: "8a5zha" }],
    ["path", { d: "M4 20h2", key: "27dk57" }],
    ["path", { d: "M4 4h2", key: "10groj" }],
    ["path", { d: "M4 8h2", key: "18vq6w" }],
    [
      "path",
      {
        d: "M8 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-1.5c-.276 0-.494.227-.562.495a2 2 0 0 1-3.876 0C9.994 2.227 9.776 2 9.5 2z",
        key: "1681fp"
      }
    ]
  ]), g5 = a("Microscope", [
    ["path", { d: "M6 18h8", key: "1borvv" }],
    ["path", { d: "M3 22h18", key: "8prr45" }],
    ["path", { d: "M14 22a7 7 0 1 0 0-14h-1", key: "1jwaiy" }],
    ["path", { d: "M9 14h2", key: "197e7h" }],
    ["path", { d: "M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z", key: "1bmzmy" }],
    ["path", { d: "M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3", key: "1drr47" }]
  ]), v5 = a("Microwave", [
    ["rect", { width: "20", height: "15", x: "2", y: "4", rx: "2", key: "2no95f" }],
    ["rect", { width: "8", height: "7", x: "6", y: "8", rx: "1", key: "zh9wx" }],
    ["path", { d: "M18 8v7", key: "o5zi4n" }],
    ["path", { d: "M6 19v2", key: "1loha6" }],
    ["path", { d: "M18 19v2", key: "1dawf0" }]
  ]), m5 = a("Milestone", [
    ["path", { d: "M12 13v8", key: "1l5pq0" }],
    ["path", { d: "M12 3v3", key: "1n5kay" }],
    [
      "path",
      {
        d: "M4 6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h13a2 2 0 0 0 1.152-.365l3.424-2.317a1 1 0 0 0 0-1.635l-3.424-2.318A2 2 0 0 0 17 6z",
        key: "1btarq"
      }
    ]
  ]), L5 = a("MilkOff", [
    ["path", { d: "M8 2h8", key: "1ssgc1" }],
    [
      "path",
      {
        d: "M9 2v1.343M15 2v2.789a4 4 0 0 0 .672 2.219l.656.984a4 4 0 0 1 .672 2.22v1.131M7.8 7.8l-.128.192A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3",
        key: "y0ejgx"
      }
    ],
    ["path", { d: "M7 15a6.47 6.47 0 0 1 5 0 6.472 6.472 0 0 0 3.435.435", key: "iaxqsy" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), x5 = a("Milk", [
    ["path", { d: "M8 2h8", key: "1ssgc1" }],
    [
      "path",
      {
        d: "M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2",
        key: "qtp12x"
      }
    ],
    ["path", { d: "M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0", key: "ygeh44" }]
  ]), C5 = a("Minimize2", [
    ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
    ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
    ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
    ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
  ]), w5 = a("Minimize", [
    ["path", { d: "M8 3v3a2 2 0 0 1-2 2H3", key: "hohbtr" }],
    ["path", { d: "M21 8h-3a2 2 0 0 1-2-2V3", key: "5jw1f3" }],
    ["path", { d: "M3 16h3a2 2 0 0 1 2 2v3", key: "198tvr" }],
    ["path", { d: "M16 21v-3a2 2 0 0 1 2-2h3", key: "ph8mxp" }]
  ]), f5 = a("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]), S5 = a("MonitorCheck", [
    ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }],
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }]
  ]), I5 = a("MonitorCog", [
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "m15.2 4.9-.9-.4", key: "12wd2u" }],
    ["path", { d: "m15.2 7.1-.9.4", key: "1r2vl7" }],
    ["path", { d: "m16.9 3.2-.4-.9", key: "3zbo91" }],
    ["path", { d: "m16.9 8.8-.4.9", key: "1qr2dn" }],
    ["path", { d: "m19.5 2.3-.4.9", key: "1rjrkq" }],
    ["path", { d: "m19.5 9.7-.4-.9", key: "heryx5" }],
    ["path", { d: "m21.7 4.5-.9.4", key: "17fqt1" }],
    ["path", { d: "m21.7 7.5-.9-.4", key: "14zyni" }],
    ["path", { d: "M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7", key: "1tnzv8" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }]
  ]), q5 = a("MonitorDot", [
    ["circle", { cx: "19", cy: "6", r: "3", key: "108a5v" }],
    ["path", { d: "M22 12v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9", key: "1fet9y" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }]
  ]), b5 = a("MonitorDown", [
    ["path", { d: "M12 13V7", key: "h0r20n" }],
    ["path", { d: "m15 10-3 3-3-3", key: "lzhmyn" }],
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }]
  ]), A5 = a("MonitorOff", [
    ["path", { d: "M17 17H4a2 2 0 0 1-2-2V5c0-1.5 1-2 1-2", key: "k0q8oc" }],
    ["path", { d: "M22 15V5a2 2 0 0 0-2-2H9", key: "cp1ac0" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), H5 = a("MonitorPause", [
    ["path", { d: "M10 13V7", key: "1u13u9" }],
    ["path", { d: "M14 13V7", key: "1vj9om" }],
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }]
  ]), P5 = a("MonitorPlay", [
    [
      "path",
      {
        d: "M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z",
        key: "1pctta"
      }
    ],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }],
    ["rect", { x: "2", y: "3", width: "20", height: "14", rx: "2", key: "x3v2xh" }]
  ]), z5 = a("MonitorSmartphone", [
    ["path", { d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8", key: "10dyio" }],
    ["path", { d: "M10 19v-3.96 3.15", key: "1irgej" }],
    ["path", { d: "M7 19h5", key: "qswx4l" }],
    ["rect", { width: "6", height: "10", x: "16", y: "12", rx: "2", key: "1egngj" }]
  ]), B5 = a("MonitorSpeaker", [
    ["path", { d: "M5.5 20H8", key: "1k40s5" }],
    ["path", { d: "M17 9h.01", key: "1j24nn" }],
    ["rect", { width: "10", height: "16", x: "12", y: "4", rx: "2", key: "ixliua" }],
    ["path", { d: "M8 6H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4", key: "1mp6e1" }],
    ["circle", { cx: "17", cy: "15", r: "1", key: "tqvash" }]
  ]), F5 = a("MonitorStop", [
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }],
    ["rect", { x: "2", y: "3", width: "20", height: "14", rx: "2", key: "x3v2xh" }],
    ["rect", { x: "9", y: "7", width: "6", height: "6", rx: "1", key: "5m2oou" }]
  ]), V5 = a("MonitorUp", [
    ["path", { d: "m9 10 3-3 3 3", key: "11gsxs" }],
    ["path", { d: "M12 13V7", key: "h0r20n" }],
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }]
  ]), D5 = a("MonitorX", [
    ["path", { d: "m14.5 12.5-5-5", key: "1jahn5" }],
    ["path", { d: "m9.5 12.5 5-5", key: "1k2t7b" }],
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }]
  ]), R5 = a("Monitor", [
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
    ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
  ]), j5 = a("MoonStar", [
    ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9", key: "4ay0iu" }],
    ["path", { d: "M20 3v4", key: "1olli1" }],
    ["path", { d: "M22 5h-4", key: "1gvqau" }]
  ]), T5 = a("Moon", [
    ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
  ]), O5 = a("MountainSnow", [
    ["path", { d: "m8 3 4 8 5-5 5 15H2L8 3z", key: "otkl63" }],
    [
      "path",
      { d: "M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19", key: "1pvmmp" }
    ]
  ]), U5 = a("Mountain", [
    ["path", { d: "m8 3 4 8 5-5 5 15H2L8 3z", key: "otkl63" }]
  ]), G5 = a("MouseOff", [
    ["path", { d: "M12 6v.343", key: "1gyhex" }],
    ["path", { d: "M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218", key: "ukzz01" }],
    ["path", { d: "M19 13.343V9A7 7 0 0 0 8.56 2.902", key: "104jy9" }],
    ["path", { d: "M22 22 2 2", key: "1r8tn9" }]
  ]), Z5 = a("MousePointer2", [
    [
      "path",
      {
        d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
        key: "edeuup"
      }
    ]
  ]), W5 = a("MousePointerBan", [
    [
      "path",
      {
        d: "M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z",
        key: "11pp1i"
      }
    ],
    ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }],
    ["path", { d: "m11.8 11.8 8.4 8.4", key: "oogvdj" }]
  ]), E5 = a("MousePointerClick", [
    ["path", { d: "M14 4.1 12 6", key: "ita8i4" }],
    ["path", { d: "m5.1 8-2.9-.8", key: "1go3kf" }],
    ["path", { d: "m6 12-1.9 2", key: "mnht97" }],
    ["path", { d: "M7.2 2.2 8 5.1", key: "1cfko1" }],
    [
      "path",
      {
        d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",
        key: "s0h3yz"
      }
    ]
  ]), X5 = a("MousePointer", [
    ["path", { d: "M12.586 12.586 19 19", key: "ea5xo7" }],
    [
      "path",
      {
        d: "M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z",
        key: "277e5u"
      }
    ]
  ]), N5 = a("Mouse", [
    ["rect", { x: "5", y: "2", width: "14", height: "20", rx: "7", key: "11ol66" }],
    ["path", { d: "M12 6v4", key: "16clxf" }]
  ]), ie = a("Move3d", [
    ["path", { d: "M5 3v16h16", key: "1mqmf9" }],
    ["path", { d: "m5 19 6-6", key: "jh6hbb" }],
    ["path", { d: "m2 6 3-3 3 3", key: "tkyvxa" }],
    ["path", { d: "m18 16 3 3-3 3", key: "1d4glt" }]
  ]), K5 = a("MoveDiagonal2", [
    ["path", { d: "M19 13v6h-6", key: "1hxl6d" }],
    ["path", { d: "M5 11V5h6", key: "12e2xe" }],
    ["path", { d: "m5 5 14 14", key: "11anup" }]
  ]), J5 = a("MoveDiagonal", [
    ["path", { d: "M11 19H5v-6", key: "8awifj" }],
    ["path", { d: "M13 5h6v6", key: "7voy1q" }],
    ["path", { d: "M19 5 5 19", key: "wwaj1z" }]
  ]), Q5 = a("MoveDownLeft", [
    ["path", { d: "M11 19H5V13", key: "1akmht" }],
    ["path", { d: "M19 5L5 19", key: "72u4yj" }]
  ]), Y5 = a("MoveDownRight", [
    ["path", { d: "M19 13V19H13", key: "10vkzq" }],
    ["path", { d: "M5 5L19 19", key: "5zm2fv" }]
  ]), _5 = a("MoveDown", [
    ["path", { d: "M8 18L12 22L16 18", key: "cskvfv" }],
    ["path", { d: "M12 2V22", key: "r89rzk" }]
  ]), $5 = a("MoveHorizontal", [
    ["path", { d: "m18 8 4 4-4 4", key: "1ak13k" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }]
  ]), e3 = a("MoveLeft", [
    ["path", { d: "M6 8L2 12L6 16", key: "kyvwex" }],
    ["path", { d: "M2 12H22", key: "1m8cig" }]
  ]), a3 = a("MoveRight", [
    ["path", { d: "M18 8L22 12L18 16", key: "1r0oui" }],
    ["path", { d: "M2 12H22", key: "1m8cig" }]
  ]), t3 = a("MoveUpLeft", [
    ["path", { d: "M5 11V5H11", key: "3q78g9" }],
    ["path", { d: "M5 5L19 19", key: "5zm2fv" }]
  ]), c3 = a("MoveUpRight", [
    ["path", { d: "M13 5H19V11", key: "1n1gyv" }],
    ["path", { d: "M19 5L5 19", key: "72u4yj" }]
  ]), o3 = a("MoveUp", [
    ["path", { d: "M8 6L12 2L16 6", key: "1yvkyx" }],
    ["path", { d: "M12 2V22", key: "r89rzk" }]
  ]), h3 = a("MoveVertical", [
    ["path", { d: "M12 2v20", key: "t6zp3m" }],
    ["path", { d: "m8 18 4 4 4-4", key: "bh5tu3" }],
    ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }]
  ]), i3 = a("Move", [
    ["path", { d: "M12 2v20", key: "t6zp3m" }],
    ["path", { d: "m15 19-3 3-3-3", key: "11eu04" }],
    ["path", { d: "m19 9 3 3-3 3", key: "1mg7y2" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
    ["path", { d: "m5 9-3 3 3 3", key: "j64kie" }],
    ["path", { d: "m9 5 3-3 3 3", key: "l8vdw6" }]
  ]), d3 = a("Music2", [
    ["circle", { cx: "8", cy: "18", r: "4", key: "1fc0mg" }],
    ["path", { d: "M12 18V2l7 4", key: "g04rme" }]
  ]), r3 = a("Music3", [
    ["circle", { cx: "12", cy: "18", r: "4", key: "m3r9ws" }],
    ["path", { d: "M16 18V2", key: "40x2m5" }]
  ]), n3 = a("Music4", [
    ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
    ["path", { d: "m9 9 12-2", key: "1e64n2" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
    ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
  ]), y3 = a("Music", [
    ["path", { d: "M9 18V5l12-2v13", key: "1jmyc2" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
    ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }]
  ]), l3 = a("Navigation2Off", [
    ["path", { d: "M9.31 9.31 5 21l7-4 7 4-1.17-3.17", key: "qoq2o2" }],
    ["path", { d: "M14.53 8.88 12 2l-1.17 3.17", key: "k3sjzy" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), k3 = a("Navigation2", [
    ["polygon", { points: "12 2 19 21 12 17 5 21 12 2", key: "x8c0qg" }]
  ]), p3 = a("NavigationOff", [
    ["path", { d: "M8.43 8.43 3 11l8 2 2 8 2.57-5.43", key: "1vdtb7" }],
    ["path", { d: "M17.39 11.73 22 2l-9.73 4.61", key: "tya3r6" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), s3 = a("Navigation", [
    ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
  ]), u3 = a("Network", [
    ["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" }],
    ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" }],
    ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" }],
    ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }],
    ["path", { d: "M12 12V8", key: "2874zd" }]
  ]), M3 = a("Newspaper", [
    [
      "path",
      {
        d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2",
        key: "7pis2x"
      }
    ],
    ["path", { d: "M18 14h-8", key: "sponae" }],
    ["path", { d: "M15 18h-5", key: "95g1m2" }],
    ["path", { d: "M10 6h8v4h-8V6Z", key: "smlsk5" }]
  ]), g3 = a("Nfc", [
    ["path", { d: "M6 8.32a7.43 7.43 0 0 1 0 7.36", key: "9iaqei" }],
    ["path", { d: "M9.46 6.21a11.76 11.76 0 0 1 0 11.58", key: "1yha7l" }],
    ["path", { d: "M12.91 4.1a15.91 15.91 0 0 1 .01 15.8", key: "4iu2gk" }],
    ["path", { d: "M16.37 2a20.16 20.16 0 0 1 0 20", key: "sap9u2" }]
  ]), v3 = a("NotebookPen", [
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
  ]), m3 = a("NotebookTabs", [
    ["path", { d: "M2 6h4", key: "aawbzj" }],
    ["path", { d: "M2 10h4", key: "l0bgd4" }],
    ["path", { d: "M2 14h4", key: "1gsvsf" }],
    ["path", { d: "M2 18h4", key: "1bu2t1" }],
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
    ["path", { d: "M15 2v20", key: "dcj49h" }],
    ["path", { d: "M15 7h5", key: "1xj5lc" }],
    ["path", { d: "M15 12h5", key: "w5shd9" }],
    ["path", { d: "M15 17h5", key: "1qaofu" }]
  ]), L3 = a("NotebookText", [
    ["path", { d: "M2 6h4", key: "aawbzj" }],
    ["path", { d: "M2 10h4", key: "l0bgd4" }],
    ["path", { d: "M2 14h4", key: "1gsvsf" }],
    ["path", { d: "M2 18h4", key: "1bu2t1" }],
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
    ["path", { d: "M9.5 8h5", key: "11mslq" }],
    ["path", { d: "M9.5 12H16", key: "ktog6x" }],
    ["path", { d: "M9.5 16H14", key: "p1seyn" }]
  ]), x3 = a("Notebook", [
    ["path", { d: "M2 6h4", key: "aawbzj" }],
    ["path", { d: "M2 10h4", key: "l0bgd4" }],
    ["path", { d: "M2 14h4", key: "1gsvsf" }],
    ["path", { d: "M2 18h4", key: "1bu2t1" }],
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
    ["path", { d: "M16 2v20", key: "rotuqe" }]
  ]), C3 = a("NotepadTextDashed", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["path", { d: "M16 4h2a2 2 0 0 1 2 2v2", key: "j91f56" }],
    ["path", { d: "M20 12v2", key: "w8o0tu" }],
    ["path", { d: "M20 18v2a2 2 0 0 1-2 2h-1", key: "1c9ggx" }],
    ["path", { d: "M13 22h-2", key: "191ugt" }],
    ["path", { d: "M7 22H6a2 2 0 0 1-2-2v-2", key: "1rt9px" }],
    ["path", { d: "M4 14v-2", key: "1v0sqh" }],
    ["path", { d: "M4 8V6a2 2 0 0 1 2-2h2", key: "1mwabg" }],
    ["path", { d: "M8 10h6", key: "3oa6kw" }],
    ["path", { d: "M8 14h8", key: "1fgep2" }],
    ["path", { d: "M8 18h5", key: "17enja" }]
  ]), w3 = a("NotepadText", [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "16", height: "18", x: "4", y: "4", rx: "2", key: "1u9h20" }],
    ["path", { d: "M8 10h6", key: "3oa6kw" }],
    ["path", { d: "M8 14h8", key: "1fgep2" }],
    ["path", { d: "M8 18h5", key: "17enja" }]
  ]), f3 = a("NutOff", [
    ["path", { d: "M12 4V2", key: "1k5q1u" }],
    [
      "path",
      {
        d: "M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592a7.01 7.01 0 0 0 4.125-2.939",
        key: "1xcvy9"
      }
    ],
    ["path", { d: "M19 10v3.343", key: "163tfc" }],
    [
      "path",
      {
        d: "M12 12c-1.349-.573-1.905-1.005-2.5-2-.546.902-1.048 1.353-2.5 2-1.018-.644-1.46-1.08-2-2-1.028.71-1.69.918-3 1 1.081-1.048 1.757-2.03 2-3 .194-.776.84-1.551 1.79-2.21m11.654 5.997c.887-.457 1.28-.891 1.556-1.787 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4-.74 0-1.461.068-2.15.192",
        key: "17914v"
      }
    ],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), S3 = a("Nut", [
    ["path", { d: "M12 4V2", key: "1k5q1u" }],
    [
      "path",
      {
        d: "M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592A7.003 7.003 0 0 0 19 14v-4",
        key: "1tgyif"
      }
    ],
    [
      "path",
      {
        d: "M12 4C8 4 4.5 6 4 8c-.243.97-.919 1.952-2 3 1.31-.082 1.972-.29 3-1 .54.92.982 1.356 2 2 1.452-.647 1.954-1.098 2.5-2 .595.995 1.151 1.427 2.5 2 1.31-.621 1.862-1.058 2.5-2 .629.977 1.162 1.423 2.5 2 1.209-.548 1.68-.967 2-2 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4Z",
        key: "tnsqj"
      }
    ]
  ]), de = a("OctagonAlert", [
    ["path", { d: "M12 16h.01", key: "1drbdi" }],
    ["path", { d: "M12 8v4", key: "1got3b" }],
    [
      "path",
      {
        d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",
        key: "1fd625"
      }
    ]
  ]), I3 = a("OctagonMinus", [
    [
      "path",
      {
        d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",
        key: "2d38gg"
      }
    ],
    ["path", { d: "M8 12h8", key: "1wcyev" }]
  ]), re = a("OctagonPause", [
    ["path", { d: "M10 15V9", key: "1lckn7" }],
    ["path", { d: "M14 15V9", key: "1muqhk" }],
    [
      "path",
      {
        d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",
        key: "2d38gg"
      }
    ]
  ]), ne = a("OctagonX", [
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    [
      "path",
      {
        d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",
        key: "2d38gg"
      }
    ],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ]), q3 = a("Octagon", [
    [
      "path",
      {
        d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",
        key: "2d38gg"
      }
    ]
  ]), b3 = a("Omega", [
    [
      "path",
      {
        d: "M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437 8 8 0 1 1 8.494-.001.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21",
        key: "1x94xo"
      }
    ]
  ]), A3 = a("Option", [
    ["path", { d: "M3 3h6l6 18h6", key: "ph9rgk" }],
    ["path", { d: "M14 3h7", key: "16f0ms" }]
  ]), H3 = a("Orbit", [
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ["circle", { cx: "19", cy: "5", r: "2", key: "mhkx31" }],
    ["circle", { cx: "5", cy: "19", r: "2", key: "v8kfzx" }],
    ["path", { d: "M10.4 21.9a10 10 0 0 0 9.941-15.416", key: "eohfx2" }],
    ["path", { d: "M13.5 2.1a10 10 0 0 0-9.841 15.416", key: "19pvbm" }]
  ]), P3 = a("Origami", [
    ["path", { d: "M12 12V4a1 1 0 0 1 1-1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025", key: "1bx4vc" }],
    [
      "path",
      {
        d: "m12 21-7.414-7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707-.707L20 20.009",
        key: "1h3km6"
      }
    ],
    [
      "path",
      {
        d: "m12.214 3.381 8.414 14.966a1 1 0 0 1-.167 1.199l-1.168 1.163a1 1 0 0 1-.706.291H6.351a1 1 0 0 1-.625-.219L3.25 18.8a1 1 0 0 1 .631-1.781l4.165.027",
        key: "1hj4wg"
      }
    ]
  ]), z3 = a("Package2", [
    ["path", { d: "M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z", key: "1ront0" }],
    ["path", { d: "m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9", key: "19h2x1" }],
    ["path", { d: "M12 3v6", key: "1holv5" }]
  ]), B3 = a("PackageCheck", [
    ["path", { d: "m16 16 2 2 4-4", key: "gfu2re" }],
    [
      "path",
      {
        d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
        key: "e7tb2h"
      }
    ],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }]
  ]), F3 = a("PackageMinus", [
    ["path", { d: "M16 16h6", key: "100bgy" }],
    [
      "path",
      {
        d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
        key: "e7tb2h"
      }
    ],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }]
  ]), V3 = a("PackageOpen", [
    ["path", { d: "M12 22v-9", key: "x3hkom" }],
    [
      "path",
      {
        d: "M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z",
        key: "2ntwy6"
      }
    ],
    [
      "path",
      {
        d: "M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13",
        key: "1pmm1c"
      }
    ],
    [
      "path",
      {
        d: "M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z",
        key: "12ttoo"
      }
    ]
  ]), D3 = a("PackagePlus", [
    ["path", { d: "M16 16h6", key: "100bgy" }],
    ["path", { d: "M19 13v6", key: "85cyf1" }],
    [
      "path",
      {
        d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
        key: "e7tb2h"
      }
    ],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }]
  ]), R3 = a("PackageSearch", [
    [
      "path",
      {
        d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
        key: "e7tb2h"
      }
    ],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }],
    ["circle", { cx: "18.5", cy: "15.5", r: "2.5", key: "b5zd12" }],
    ["path", { d: "M20.27 17.27 22 19", key: "1l4muz" }]
  ]), j3 = a("PackageX", [
    [
      "path",
      {
        d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",
        key: "e7tb2h"
      }
    ],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["line", { x1: "12", x2: "12", y1: "22", y2: "12", key: "a4e8g8" }],
    ["path", { d: "m17 13 5 5m-5 0 5-5", key: "im3w4b" }]
  ]), T3 = a("Package", [
    [
      "path",
      {
        d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
        key: "1a0edw"
      }
    ],
    ["path", { d: "M12 22V12", key: "d0xqtd" }],
    ["path", { d: "m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7", key: "yx3hmr" }],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
  ]), O3 = a("PaintBucket", [
    [
      "path",
      { d: "m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z", key: "irua1i" }
    ],
    ["path", { d: "m5 2 5 5", key: "1lls2c" }],
    ["path", { d: "M2 13h15", key: "1hkzvu" }],
    ["path", { d: "M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z", key: "xk76lq" }]
  ]), U3 = a("PaintRoller", [
    ["rect", { width: "16", height: "6", x: "2", y: "2", rx: "2", key: "jcyz7m" }],
    ["path", { d: "M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2", key: "1b9h7c" }],
    ["rect", { width: "4", height: "6", x: "8", y: "16", rx: "1", key: "d6e7yl" }]
  ]), ye = a("PaintbrushVertical", [
    ["path", { d: "M10 2v2", key: "7u0qdc" }],
    ["path", { d: "M14 2v4", key: "qmzblu" }],
    ["path", { d: "M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z", key: "ycvu00" }],
    [
      "path",
      {
        d: "M6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1",
        key: "iw4wnp"
      }
    ]
  ]), G3 = a("Paintbrush", [
    ["path", { d: "m14.622 17.897-10.68-2.913", key: "vj2p1u" }],
    [
      "path",
      {
        d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",
        key: "18tc5c"
      }
    ],
    [
      "path",
      {
        d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",
        key: "ytzfxy"
      }
    ]
  ]), Z3 = a("Palette", [
    ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
    ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
    ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }],
    ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
    [
      "path",
      {
        d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
        key: "12rzf8"
      }
    ]
  ]), W3 = a("PanelBottomClose", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 15h18", key: "5xshup" }],
    ["path", { d: "m15 8-3 3-3-3", key: "1oxy1z" }]
  ]), le = a("PanelBottomDashed", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M14 15h1", key: "171nev" }],
    ["path", { d: "M19 15h2", key: "1vnucp" }],
    ["path", { d: "M3 15h2", key: "8bym0q" }],
    ["path", { d: "M9 15h1", key: "1tg3ks" }]
  ]), E3 = a("PanelBottomOpen", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 15h18", key: "5xshup" }],
    ["path", { d: "m9 10 3-3 3 3", key: "11gsxs" }]
  ]), X3 = a("PanelBottom", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 15h18", key: "5xshup" }]
  ]), ke = a("PanelLeftClose", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }],
    ["path", { d: "m16 15-3-3 3-3", key: "14y99z" }]
  ]), pe = a("PanelLeftDashed", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 14v1", key: "askpd8" }],
    ["path", { d: "M9 19v2", key: "16tejx" }],
    ["path", { d: "M9 3v2", key: "1noubl" }],
    ["path", { d: "M9 9v1", key: "19ebxg" }]
  ]), se = a("PanelLeftOpen", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }],
    ["path", { d: "m14 9 3 3-3 3", key: "8010ee" }]
  ]), ue = a("PanelLeft", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ]), N3 = a("PanelRightClose", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["path", { d: "m8 9 3 3-3 3", key: "12hl5m" }]
  ]), Me = a("PanelRightDashed", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M15 14v1", key: "ilsfch" }],
    ["path", { d: "M15 19v2", key: "1fst2f" }],
    ["path", { d: "M15 3v2", key: "z204g4" }],
    ["path", { d: "M15 9v1", key: "z2a8b1" }]
  ]), K3 = a("PanelRightOpen", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["path", { d: "m10 15-3-3 3-3", key: "1pgupc" }]
  ]), J3 = a("PanelRight", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }]
  ]), Q3 = a("PanelTopClose", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "m9 16 3-3 3 3", key: "1idcnm" }]
  ]), ge = a("PanelTopDashed", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M14 9h1", key: "l0svgy" }],
    ["path", { d: "M19 9h2", key: "te2zfg" }],
    ["path", { d: "M3 9h2", key: "1h4ldw" }],
    ["path", { d: "M9 9h1", key: "15jzuz" }]
  ]), Y3 = a("PanelTopOpen", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "m15 14-3 3-3-3", key: "g215vf" }]
  ]), _3 = a("PanelTop", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9h18", key: "1pudct" }]
  ]), $3 = a("PanelsLeftBottom", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }],
    ["path", { d: "M9 15h12", key: "5ijen5" }]
  ]), e6 = a("PanelsRightBottom", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 15h12", key: "1wkqb3" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }]
  ]), ve = a("PanelsTopLeft", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M9 21V9", key: "1oto5p" }]
  ]), a6 = a("Paperclip", [
    ["path", { d: "M13.234 20.252 21 12.3", key: "1cbrk9" }],
    [
      "path",
      {
        d: "m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",
        key: "1pkts6"
      }
    ]
  ]), t6 = a("Parentheses", [
    ["path", { d: "M8 21s-4-3-4-9 4-9 4-9", key: "uto9ud" }],
    ["path", { d: "M16 3s4 3 4 9-4 9-4 9", key: "4w2vsq" }]
  ]), c6 = a("ParkingMeter", [
    ["path", { d: "M11 15h2", key: "199qp6" }],
    ["path", { d: "M12 12v3", key: "158kv8" }],
    ["path", { d: "M12 19v3", key: "npa21l" }],
    [
      "path",
      {
        d: "M15.282 19a1 1 0 0 0 .948-.68l2.37-6.988a7 7 0 1 0-13.2 0l2.37 6.988a1 1 0 0 0 .948.68z",
        key: "1jofit"
      }
    ],
    ["path", { d: "M9 9a3 3 0 1 1 6 0", key: "jdoeu8" }]
  ]), o6 = a("PartyPopper", [
    ["path", { d: "M5.8 11.3 2 22l10.7-3.79", key: "gwxi1d" }],
    ["path", { d: "M4 3h.01", key: "1vcuye" }],
    ["path", { d: "M22 8h.01", key: "1mrtc2" }],
    ["path", { d: "M15 2h.01", key: "1cjtqr" }],
    ["path", { d: "M22 20h.01", key: "1mrys2" }],
    [
      "path",
      {
        d: "m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10",
        key: "hbicv8"
      }
    ],
    [
      "path",
      { d: "m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17", key: "1i94pl" }
    ],
    ["path", { d: "m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7", key: "1cofks" }],
    [
      "path",
      {
        d: "M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z",
        key: "4kbmks"
      }
    ]
  ]), h6 = a("Pause", [
    ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
    ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
  ]), i6 = a("PawPrint", [
    ["circle", { cx: "11", cy: "4", r: "2", key: "vol9p0" }],
    ["circle", { cx: "18", cy: "8", r: "2", key: "17gozi" }],
    ["circle", { cx: "20", cy: "16", r: "2", key: "1v9bxh" }],
    [
      "path",
      {
        d: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z",
        key: "1ydw1z"
      }
    ]
  ]), d6 = a("PcCase", [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", key: "1uq1d7" }],
    ["path", { d: "M15 14h.01", key: "1kp3bh" }],
    ["path", { d: "M9 6h6", key: "dgm16u" }],
    ["path", { d: "M9 10h6", key: "9gxzsh" }]
  ]), me = a("PenLine", [
    ["path", { d: "M12 20h9", key: "t2du7b" }],
    [
      "path",
      {
        d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
        key: "1ykcvy"
      }
    ]
  ]), r6 = a("PenOff", [
    [
      "path",
      {
        d: "m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982",
        key: "bjo8r8"
      }
    ],
    ["path", { d: "m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353", key: "16h5ne" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), n6 = a("PenTool", [
    [
      "path",
      {
        d: "M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",
        key: "nt11vn"
      }
    ],
    [
      "path",
      {
        d: "m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",
        key: "15qc1e"
      }
    ],
    ["path", { d: "m2.3 2.3 7.286 7.286", key: "1wuzzi" }],
    ["circle", { cx: "11", cy: "11", r: "2", key: "xmgehs" }]
  ]), Le = a("Pen", [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ]
  ]), y6 = a("PencilLine", [
    ["path", { d: "M12 20h9", key: "t2du7b" }],
    [
      "path",
      {
        d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
        key: "1ykcvy"
      }
    ],
    ["path", { d: "m15 5 3 3", key: "1w25hb" }]
  ]), l6 = a("PencilOff", [
    [
      "path",
      {
        d: "m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982",
        key: "bjo8r8"
      }
    ],
    ["path", { d: "m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353", key: "16h5ne" }],
    ["path", { d: "m15 5 4 4", key: "1mk7zo" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), k6 = a("PencilRuler", [
    [
      "path",
      { d: "M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13", key: "orapub" }
    ],
    ["path", { d: "m8 6 2-2", key: "115y1s" }],
    ["path", { d: "m18 16 2-2", key: "ee94s4" }],
    [
      "path",
      {
        d: "m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17",
        key: "cfq27r"
      }
    ],
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ],
    ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
  ]), p6 = a("Pencil", [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ],
    ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
  ]), s6 = a("Pentagon", [
    [
      "path",
      {
        d: "M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z",
        key: "2hea0t"
      }
    ]
  ]), u6 = a("Percent", [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]), M6 = a("PersonStanding", [
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["path", { d: "m9 20 3-6 3 6", key: "se2kox" }],
    ["path", { d: "m6 8 6 2 6-2", key: "4o3us4" }],
    ["path", { d: "M12 10v4", key: "1kjpxc" }]
  ]), g6 = a("PhilippinePeso", [
    ["path", { d: "M20 11H4", key: "6ut86h" }],
    ["path", { d: "M20 7H4", key: "zbl0bi" }],
    ["path", { d: "M7 21V4a1 1 0 0 1 1-1h4a1 1 0 0 1 0 12H7", key: "1ana5r" }]
  ]), v6 = a("PhoneCall", [
    [
      "path",
      {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
      }
    ],
    ["path", { d: "M14.05 2a9 9 0 0 1 8 7.94", key: "vmijpz" }],
    ["path", { d: "M14.05 6A5 5 0 0 1 18 10", key: "13nbpp" }]
  ]), m6 = a("PhoneForwarded", [
    ["polyline", { points: "18 2 22 6 18 10", key: "6vjanh" }],
    ["line", { x1: "14", x2: "22", y1: "6", y2: "6", key: "1jsywh" }],
    [
      "path",
      {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
      }
    ]
  ]), L6 = a("PhoneIncoming", [
    ["polyline", { points: "16 2 16 8 22 8", key: "1ygljm" }],
    ["line", { x1: "22", x2: "16", y1: "2", y2: "8", key: "1xzwqn" }],
    [
      "path",
      {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
      }
    ]
  ]), x6 = a("PhoneMissed", [
    ["line", { x1: "22", x2: "16", y1: "2", y2: "8", key: "1xzwqn" }],
    ["line", { x1: "16", x2: "22", y1: "2", y2: "8", key: "13zxdn" }],
    [
      "path",
      {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
      }
    ]
  ]), C6 = a("PhoneOff", [
    [
      "path",
      {
        d: "M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91",
        key: "z86iuo"
      }
    ],
    ["line", { x1: "22", x2: "2", y1: "2", y2: "22", key: "11kh81" }]
  ]), w6 = a("PhoneOutgoing", [
    ["polyline", { points: "22 8 22 2 16 2", key: "1g204g" }],
    ["line", { x1: "16", x2: "22", y1: "8", y2: "2", key: "1ggias" }],
    [
      "path",
      {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
      }
    ]
  ]), f6 = a("Phone", [
    [
      "path",
      {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
      }
    ]
  ]), S6 = a("Pi", [
    ["line", { x1: "9", x2: "9", y1: "4", y2: "20", key: "ovs5a5" }],
    ["path", { d: "M4 7c0-1.7 1.3-3 3-3h13", key: "10pag4" }],
    ["path", { d: "M18 20c-1.7 0-3-1.3-3-3V4", key: "1gaosr" }]
  ]), I6 = a("Piano", [
    [
      "path",
      {
        d: "M18.5 8c-1.4 0-2.6-.8-3.2-2A6.87 6.87 0 0 0 2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8.5C22 9.6 20.4 8 18.5 8",
        key: "lag0yf"
      }
    ],
    ["path", { d: "M2 14h20", key: "myj16y" }],
    ["path", { d: "M6 14v4", key: "9ng0ue" }],
    ["path", { d: "M10 14v4", key: "1v8uk5" }],
    ["path", { d: "M14 14v4", key: "1tqops" }],
    ["path", { d: "M18 14v4", key: "18uqwm" }]
  ]), q6 = a("Pickaxe", [
    ["path", { d: "M14.531 12.469 6.619 20.38a1 1 0 1 1-3-3l7.912-7.912", key: "we99rg" }],
    [
      "path",
      {
        d: "M15.686 4.314A12.5 12.5 0 0 0 5.461 2.958 1 1 0 0 0 5.58 4.71a22 22 0 0 1 6.318 3.393",
        key: "1w6hck"
      }
    ],
    [
      "path",
      {
        d: "M17.7 3.7a1 1 0 0 0-1.4 0l-4.6 4.6a1 1 0 0 0 0 1.4l2.6 2.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4z",
        key: "15hgfx"
      }
    ],
    [
      "path",
      {
        d: "M19.686 8.314a12.501 12.501 0 0 1 1.356 10.225 1 1 0 0 1-1.751-.119 22 22 0 0 0-3.393-6.319",
        key: "452b4h"
      }
    ]
  ]), b6 = a("PictureInPicture2", [
    ["path", { d: "M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4", key: "daa4of" }],
    ["rect", { width: "10", height: "7", x: "12", y: "13", rx: "2", key: "1nb8gs" }]
  ]), A6 = a("PictureInPicture", [
    ["path", { d: "M2 10h6V4", key: "zwrco" }],
    ["path", { d: "m2 4 6 6", key: "ug085t" }],
    ["path", { d: "M21 10V7a2 2 0 0 0-2-2h-7", key: "git5jr" }],
    ["path", { d: "M3 14v2a2 2 0 0 0 2 2h3", key: "1f7fh3" }],
    ["rect", { x: "12", y: "14", width: "10", height: "7", rx: "1", key: "1wjs3o" }]
  ]), H6 = a("PiggyBank", [
    [
      "path",
      {
        d: "M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z",
        key: "1ivx2i"
      }
    ],
    ["path", { d: "M2 9v1c0 1.1.9 2 2 2h1", key: "nm575m" }],
    ["path", { d: "M16 11h.01", key: "xkw8gn" }]
  ]), P6 = a("PilcrowLeft", [
    ["path", { d: "M14 3v11", key: "mlfb7b" }],
    ["path", { d: "M14 9h-3a3 3 0 0 1 0-6h9", key: "1ulc19" }],
    ["path", { d: "M18 3v11", key: "1phi0r" }],
    ["path", { d: "M22 18H2l4-4", key: "yt65j9" }],
    ["path", { d: "m6 22-4-4", key: "6jgyf5" }]
  ]), z6 = a("PilcrowRight", [
    ["path", { d: "M10 3v11", key: "o3l5kj" }],
    ["path", { d: "M10 9H7a1 1 0 0 1 0-6h8", key: "1wb1nc" }],
    ["path", { d: "M14 3v11", key: "mlfb7b" }],
    ["path", { d: "m18 14 4 4H2", key: "4r8io1" }],
    ["path", { d: "m22 18-4 4", key: "1hjjrd" }]
  ]), B6 = a("Pilcrow", [
    ["path", { d: "M13 4v16", key: "8vvj80" }],
    ["path", { d: "M17 4v16", key: "7dpous" }],
    ["path", { d: "M19 4H9.5a4.5 4.5 0 0 0 0 9H13", key: "sh4n9v" }]
  ]), F6 = a("PillBottle", [
    ["path", { d: "M18 11h-4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h4", key: "17ldeb" }],
    ["path", { d: "M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7", key: "nc37y6" }],
    ["rect", { width: "16", height: "5", x: "4", y: "2", rx: "1", key: "3jeezo" }]
  ]), V6 = a("Pill", [
    [
      "path",
      { d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z", key: "wa1lgi" }
    ],
    ["path", { d: "m8.5 8.5 7 7", key: "rvfmvr" }]
  ]), D6 = a("PinOff", [
    ["path", { d: "M12 17v5", key: "bb1du9" }],
    ["path", { d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89", key: "znwnzq" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    [
      "path",
      {
        d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",
        key: "c9qhm2"
      }
    ]
  ]), R6 = a("Pin", [
    ["path", { d: "M12 17v5", key: "bb1du9" }],
    [
      "path",
      {
        d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
        key: "1nkz8b"
      }
    ]
  ]), j6 = a("Pipette", [
    ["path", { d: "m2 22 1-1h3l9-9", key: "1sre89" }],
    ["path", { d: "M3 21v-3l9-9", key: "hpe2y6" }],
    [
      "path",
      {
        d: "m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z",
        key: "196du1"
      }
    ]
  ]), T6 = a("Pizza", [
    ["path", { d: "m12 14-1 1", key: "11onhr" }],
    ["path", { d: "m13.75 18.25-1.25 1.42", key: "1yisr3" }],
    ["path", { d: "M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12", key: "1qtqk6" }],
    ["path", { d: "M18.8 9.3a1 1 0 0 0 2.1 7.7", key: "fbbbr2" }],
    [
      "path",
      {
        d: "M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z",
        key: "1hyfdd"
      }
    ]
  ]), O6 = a("PlaneLanding", [
    ["path", { d: "M2 22h20", key: "272qi7" }],
    [
      "path",
      {
        d: "M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z",
        key: "1ma21e"
      }
    ]
  ]), U6 = a("PlaneTakeoff", [
    ["path", { d: "M2 22h20", key: "272qi7" }],
    [
      "path",
      {
        d: "M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z",
        key: "fkigj9"
      }
    ]
  ]), G6 = a("Plane", [
    [
      "path",
      {
        d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
        key: "1v9wt8"
      }
    ]
  ]), Z6 = a("Play", [
    ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
  ]), W6 = a("Plug2", [
    ["path", { d: "M9 2v6", key: "17ngun" }],
    ["path", { d: "M15 2v6", key: "s7yy2p" }],
    ["path", { d: "M12 17v5", key: "bb1du9" }],
    ["path", { d: "M5 8h14", key: "pcz4l3" }],
    ["path", { d: "M6 11V8h12v3a6 6 0 1 1-12 0Z", key: "wtfw2c" }]
  ]), xe = a("PlugZap", [
    [
      "path",
      { d: "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z", key: "goz73y" }
    ],
    ["path", { d: "m2 22 3-3", key: "19mgm9" }],
    ["path", { d: "M7.5 13.5 10 11", key: "7xgeeb" }],
    ["path", { d: "M10.5 16.5 13 14", key: "10btkg" }],
    ["path", { d: "m18 3-4 4h6l-4 4", key: "16psg9" }]
  ]), E6 = a("Plug", [
    ["path", { d: "M12 22v-5", key: "1ega77" }],
    ["path", { d: "M9 8V2", key: "14iosj" }],
    ["path", { d: "M15 8V2", key: "18g5xt" }],
    ["path", { d: "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z", key: "osxo6l" }]
  ]), X6 = a("Plus", [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]), N6 = a("PocketKnife", [
    ["path", { d: "M3 2v1c0 1 2 1 2 2S3 6 3 7s2 1 2 2-2 1-2 2 2 1 2 2", key: "19w3oe" }],
    ["path", { d: "M18 6h.01", key: "1v4wsw" }],
    ["path", { d: "M6 18h.01", key: "uhywen" }],
    ["path", { d: "M20.83 8.83a4 4 0 0 0-5.66-5.66l-12 12a4 4 0 1 0 5.66 5.66Z", key: "6fykxj" }],
    ["path", { d: "M18 11.66V22a4 4 0 0 0 4-4V6", key: "1utzek" }]
  ]), K6 = a("Pocket", [
    [
      "path",
      {
        d: "M4 3h16a2 2 0 0 1 2 2v6a10 10 0 0 1-10 10A10 10 0 0 1 2 11V5a2 2 0 0 1 2-2z",
        key: "1mz881"
      }
    ],
    ["polyline", { points: "8 10 12 14 16 10", key: "w4mbv5" }]
  ]), J6 = a("Podcast", [
    ["path", { d: "M16.85 18.58a9 9 0 1 0-9.7 0", key: "d71mpg" }],
    ["path", { d: "M8 14a5 5 0 1 1 8 0", key: "fc81rn" }],
    ["circle", { cx: "12", cy: "11", r: "1", key: "1gvufo" }],
    ["path", { d: "M13 17a1 1 0 1 0-2 0l.5 4.5a.5.5 0 1 0 1 0Z", key: "za5kbj" }]
  ]), Q6 = a("PointerOff", [
    ["path", { d: "M10 4.5V4a2 2 0 0 0-2.41-1.957", key: "jsi14n" }],
    ["path", { d: "M13.9 8.4a2 2 0 0 0-1.26-1.295", key: "hirc7f" }],
    [
      "path",
      { d: "M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158", key: "1jxb2e" }
    ],
    [
      "path",
      {
        d: "m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343",
        key: "10r7hm"
      }
    ],
    ["path", { d: "M6 6v8", key: "tv5xkp" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), Y6 = a("Pointer", [
    ["path", { d: "M22 14a8 8 0 0 1-8 8", key: "56vcr3" }],
    ["path", { d: "M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2", key: "1agjmk" }],
    ["path", { d: "M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1", key: "wdbh2u" }],
    ["path", { d: "M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10", key: "1ibuk9" }],
    [
      "path",
      {
        d: "M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
        key: "g6ys72"
      }
    ]
  ]), _6 = a("Popcorn", [
    [
      "path",
      {
        d: "M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4",
        key: "10td1f"
      }
    ],
    ["path", { d: "M10 22 9 8", key: "yjptiv" }],
    ["path", { d: "m14 22 1-14", key: "8jwc8b" }],
    [
      "path",
      {
        d: "M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z",
        key: "1qo33t"
      }
    ]
  ]), $6 = a("Popsicle", [
    [
      "path",
      {
        d: "M18.6 14.4c.8-.8.8-2 0-2.8l-8.1-8.1a4.95 4.95 0 1 0-7.1 7.1l8.1 8.1c.9.7 2.1.7 2.9-.1Z",
        key: "1o68ps"
      }
    ],
    ["path", { d: "m22 22-5.5-5.5", key: "17o70y" }]
  ]), es = a("PoundSterling", [
    ["path", { d: "M18 7c0-5.333-8-5.333-8 0", key: "1prm2n" }],
    ["path", { d: "M10 7v14", key: "18tmcs" }],
    ["path", { d: "M6 21h12", key: "4dkmi1" }],
    ["path", { d: "M6 13h10", key: "ybwr4a" }]
  ]), as = a("PowerOff", [
    ["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15", key: "dxknvb" }],
    ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68", key: "1x7qb5" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), ts = a("Power", [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]), cs = a("Presentation", [
    ["path", { d: "M2 3h20", key: "91anmk" }],
    ["path", { d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3", key: "2k9sn8" }],
    ["path", { d: "m7 21 5-5 5 5", key: "bip4we" }]
  ]), os = a("PrinterCheck", [
    ["path", { d: "M13.5 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v.5", key: "qeb09x" }],
    ["path", { d: "m16 19 2 2 4-4", key: "1b14m6" }],
    ["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2", key: "1md90i" }],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }]
  ]), hs = a("Printer", [
    [
      "path",
      {
        d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
        key: "143wyd"
      }
    ],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
    ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
  ]), is = a("Projector", [
    ["path", { d: "M5 7 3 5", key: "1yys58" }],
    ["path", { d: "M9 6V3", key: "1ptz9u" }],
    ["path", { d: "m13 7 2-2", key: "1w3vmq" }],
    ["circle", { cx: "9", cy: "13", r: "3", key: "1mma13" }],
    [
      "path",
      {
        d: "M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17",
        key: "2frwzc"
      }
    ],
    ["path", { d: "M16 16h2", key: "dnq2od" }]
  ]), ds = a("Proportions", [
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
    ["path", { d: "M12 9v11", key: "1fnkrn" }],
    ["path", { d: "M2 9h13a2 2 0 0 1 2 2v9", key: "11z3ex" }]
  ]), rs = a("Puzzle", [
    [
      "path",
      {
        d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",
        key: "w46dr5"
      }
    ]
  ]), ns = a("Pyramid", [
    [
      "path",
      {
        d: "M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z",
        key: "aenxs0"
      }
    ],
    ["path", { d: "M12 2v20", key: "t6zp3m" }]
  ]), ys = a("QrCode", [
    ["rect", { width: "5", height: "5", x: "3", y: "3", rx: "1", key: "1tu5fj" }],
    ["rect", { width: "5", height: "5", x: "16", y: "3", rx: "1", key: "1v8r4q" }],
    ["rect", { width: "5", height: "5", x: "3", y: "16", rx: "1", key: "1x03jg" }],
    ["path", { d: "M21 16h-3a2 2 0 0 0-2 2v3", key: "177gqh" }],
    ["path", { d: "M21 21v.01", key: "ents32" }],
    ["path", { d: "M12 7v3a2 2 0 0 1-2 2H7", key: "8crl2c" }],
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M12 3h.01", key: "n36tog" }],
    ["path", { d: "M12 16v.01", key: "133mhm" }],
    ["path", { d: "M16 12h1", key: "1slzba" }],
    ["path", { d: "M21 12v.01", key: "1lwtk9" }],
    ["path", { d: "M12 21v-1", key: "1880an" }]
  ]), ls = a("Quote", [
    [
      "path",
      {
        d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "rib7q0"
      }
    ],
    [
      "path",
      {
        d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "1ymkrd"
      }
    ]
  ]), ks = a("Rabbit", [
    ["path", { d: "M13 16a3 3 0 0 1 2.24 5", key: "1epib5" }],
    ["path", { d: "M18 12h.01", key: "yjnet6" }],
    [
      "path",
      {
        d: "M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3",
        key: "ue9ozu"
      }
    ],
    ["path", { d: "M20 8.54V4a2 2 0 1 0-4 0v3", key: "49iql8" }],
    ["path", { d: "M7.612 12.524a3 3 0 1 0-1.6 4.3", key: "1e33i0" }]
  ]), ps = a("Radar", [
    ["path", { d: "M19.07 4.93A10 10 0 0 0 6.99 3.34", key: "z3du51" }],
    ["path", { d: "M4 6h.01", key: "oypzma" }],
    ["path", { d: "M2.29 9.62A10 10 0 1 0 21.31 8.35", key: "qzzz0" }],
    ["path", { d: "M16.24 7.76A6 6 0 1 0 8.23 16.67", key: "1yjesh" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
    ["path", { d: "M17.99 11.66A6 6 0 0 1 15.77 16.67", key: "1u2y91" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["path", { d: "m13.41 10.59 5.66-5.66", key: "mhq4k0" }]
  ]), ss = a("Radiation", [
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    [
      "path",
      {
        d: "M7.5 4.2c-.3-.5-.9-.7-1.3-.4C3.9 5.5 2.3 8.1 2 11c-.1.5.4 1 1 1h5c0-1.5.8-2.8 2-3.4-1.1-1.9-2-3.5-2.5-4.4z",
        key: "wy49g3"
      }
    ],
    [
      "path",
      {
        d: "M21 12c.6 0 1-.4 1-1-.3-2.9-1.8-5.5-4.1-7.1-.4-.3-1.1-.2-1.3.3-.6.9-1.5 2.5-2.6 4.3 1.2.7 2 2 2 3.5h5z",
        key: "vklnvr"
      }
    ],
    [
      "path",
      {
        d: "M7.5 19.8c-.3.5-.1 1.1.4 1.3 2.6 1.2 5.6 1.2 8.2 0 .5-.2.7-.8.4-1.3-.5-.9-1.4-2.5-2.5-4.3-1.2.7-2.8.7-4 0-1.1 1.8-2 3.4-2.5 4.3z",
        key: "wkdf1o"
      }
    ]
  ]), us = a("Radical", [
    [
      "path",
      {
        d: "M3 12h3.28a1 1 0 0 1 .948.684l2.298 7.934a.5.5 0 0 0 .96-.044L13.82 4.771A1 1 0 0 1 14.792 4H21",
        key: "1mqj8i"
      }
    ]
  ]), Ms = a("RadioReceiver", [
    ["path", { d: "M5 16v2", key: "g5qcv5" }],
    ["path", { d: "M19 16v2", key: "1gbaio" }],
    ["rect", { width: "20", height: "8", x: "2", y: "8", rx: "2", key: "vjsjur" }],
    ["path", { d: "M18 12h.01", key: "yjnet6" }]
  ]), gs = a("RadioTower", [
    ["path", { d: "M4.9 16.1C1 12.2 1 5.8 4.9 1.9", key: "s0qx1y" }],
    ["path", { d: "M7.8 4.7a6.14 6.14 0 0 0-.8 7.5", key: "1idnkw" }],
    ["circle", { cx: "12", cy: "9", r: "2", key: "1092wv" }],
    ["path", { d: "M16.2 4.8c2 2 2.26 5.11.8 7.47", key: "ojru2q" }],
    ["path", { d: "M19.1 1.9a9.96 9.96 0 0 1 0 14.1", key: "rhi7fg" }],
    ["path", { d: "M9.5 18h5", key: "mfy3pd" }],
    ["path", { d: "m8 22 4-11 4 11", key: "25yftu" }]
  ]), vs = a("Radio", [
    ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
    ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
    ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
  ]), ms = a("Radius", [
    ["path", { d: "M20.34 17.52a10 10 0 1 0-2.82 2.82", key: "fydyku" }],
    ["circle", { cx: "19", cy: "19", r: "2", key: "17f5cg" }],
    ["path", { d: "m13.41 13.41 4.18 4.18", key: "1gqbwc" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]), Ls = a("RailSymbol", [
    ["path", { d: "M5 15h14", key: "m0yey3" }],
    ["path", { d: "M5 9h14", key: "7tsvo6" }],
    ["path", { d: "m14 20-5-5 6-6-5-5", key: "1jo42i" }]
  ]), xs = a("Rainbow", [
    ["path", { d: "M22 17a10 10 0 0 0-20 0", key: "ozegv" }],
    ["path", { d: "M6 17a6 6 0 0 1 12 0", key: "5giftw" }],
    ["path", { d: "M10 17a2 2 0 0 1 4 0", key: "gnsikk" }]
  ]), Cs = a("Rat", [
    [
      "path",
      {
        d: "M17 5c0-1.7-1.3-3-3-3s-3 1.3-3 3c0 .8.3 1.5.8 2H11c-3.9 0-7 3.1-7 7c0 2.2 1.8 4 4 4",
        key: "1wq71c"
      }
    ],
    [
      "path",
      {
        d: "M16.8 3.9c.3-.3.6-.5 1-.7 1.5-.6 3.3.1 3.9 1.6.6 1.5-.1 3.3-1.6 3.9l1.6 2.8c.2.3.2.7.2 1-.2.8-.9 1.2-1.7 1.1 0 0-1.6-.3-2.7-.6H17c-1.7 0-3 1.3-3 3",
        key: "1crdmb"
      }
    ],
    ["path", { d: "M13.2 18a3 3 0 0 0-2.2-5", key: "1ol3lk" }],
    ["path", { d: "M13 22H4a2 2 0 0 1 0-4h12", key: "bt3f23" }],
    ["path", { d: "M16 9h.01", key: "1bdo4e" }]
  ]), ws = a("Ratio", [
    ["rect", { width: "12", height: "20", x: "6", y: "2", rx: "2", key: "1oxtiu" }],
    ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }]
  ]), fs = a("ReceiptCent", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M12 6.5v11", key: "ecfhkf" }],
    ["path", { d: "M15 9.4a4 4 0 1 0 0 5.2", key: "1makmb" }]
  ]), Ss = a("ReceiptEuro", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M8 12h5", key: "1g6qi8" }],
    ["path", { d: "M16 9.5a4 4 0 1 0 0 5.2", key: "b2px4r" }]
  ]), Is = a("ReceiptIndianRupee", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M8 7h8", key: "i86dvs" }],
    ["path", { d: "M12 17.5 8 15h1a4 4 0 0 0 0-8", key: "grpkl4" }],
    ["path", { d: "M8 11h8", key: "vwpz6n" }]
  ]), qs = a("ReceiptJapaneseYen", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "m12 10 3-3", key: "1mc12w" }],
    ["path", { d: "m9 7 3 3v7.5", key: "39i0xv" }],
    ["path", { d: "M9 11h6", key: "1fldmi" }],
    ["path", { d: "M9 15h6", key: "cctwl0" }]
  ]), bs = a("ReceiptPoundSterling", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M8 13h5", key: "1k9z8w" }],
    ["path", { d: "M10 17V9.5a2.5 2.5 0 0 1 5 0", key: "1dzgp0" }],
    ["path", { d: "M8 17h7", key: "8mjdqu" }]
  ]), As = a("ReceiptRussianRuble", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M8 15h5", key: "vxg57a" }],
    ["path", { d: "M8 11h5a2 2 0 1 0 0-4h-3v10", key: "1usi5u" }]
  ]), Hs = a("ReceiptSwissFranc", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M10 17V7h5", key: "k7jq18" }],
    ["path", { d: "M10 11h4", key: "1i0mka" }],
    ["path", { d: "M8 15h5", key: "vxg57a" }]
  ]), Ps = a("ReceiptText", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M14 8H8", key: "1l3xfs" }],
    ["path", { d: "M16 12H8", key: "1fr5h0" }],
    ["path", { d: "M13 16H8", key: "wsln4y" }]
  ]), zs = a("Receipt", [
    [
      "path",
      { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
    ],
    ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
    ["path", { d: "M12 17.5v-11", key: "1jc1ny" }]
  ]), Ce = a("RectangleEllipsis", [
    ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M17 12h.01", key: "1m0b6t" }],
    ["path", { d: "M7 12h.01", key: "eqddd0" }]
  ]), Bs = a("RectangleHorizontal", [
    ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }]
  ]), Fs = a("RectangleVertical", [
    ["rect", { width: "12", height: "20", x: "6", y: "2", rx: "2", key: "1oxtiu" }]
  ]), Vs = a("Recycle", [
    [
      "path",
      {
        d: "M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5",
        key: "x6z5xu"
      }
    ],
    [
      "path",
      {
        d: "M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12",
        key: "1x4zh5"
      }
    ],
    ["path", { d: "m14 16-3 3 3 3", key: "f6jyew" }],
    ["path", { d: "M8.293 13.596 7.196 9.5 3.1 10.598", key: "wf1obh" }],
    [
      "path",
      {
        d: "m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843",
        key: "9tzpgr"
      }
    ],
    ["path", { d: "m13.378 9.633 4.096 1.098 1.097-4.096", key: "1oe83g" }]
  ]), Ds = a("Redo2", [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]), Rs = a("RedoDot", [
    ["circle", { cx: "12", cy: "17", r: "1", key: "1ixnty" }],
    ["path", { d: "M21 7v6h-6", key: "3ptur4" }],
    ["path", { d: "M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7", key: "1kgawr" }]
  ]), js = a("Redo", [
    ["path", { d: "M21 7v6h-6", key: "3ptur4" }],
    ["path", { d: "M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7", key: "1kgawr" }]
  ]), Ts = a("RefreshCcwDot", [
    ["path", { d: "M3 2v6h6", key: "18ldww" }],
    ["path", { d: "M21 12A9 9 0 0 0 6 5.3L3 8", key: "1pbrqz" }],
    ["path", { d: "M21 22v-6h-6", key: "usdfbe" }],
    ["path", { d: "M3 12a9 9 0 0 0 15 6.7l3-2.7", key: "1hosoe" }],
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }]
  ]), Os = a("RefreshCcw", [
    ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
    ["path", { d: "M16 16h5v5", key: "ccwih5" }]
  ]), Us = a("RefreshCwOff", [
    ["path", { d: "M21 8L18.74 5.74A9.75 9.75 0 0 0 12 3C11 3 10.03 3.16 9.13 3.47", key: "1krf6h" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }],
    ["path", { d: "M3 12C3 9.51 4 7.26 5.64 5.64", key: "ruvoct" }],
    ["path", { d: "m3 16 2.26 2.26A9.75 9.75 0 0 0 12 21c2.49 0 4.74-1 6.36-2.64", key: "19q130" }],
    ["path", { d: "M21 12c0 1-.16 1.97-.47 2.87", key: "4w8emr" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M22 22 2 2", key: "1r8tn9" }]
  ]), Gs = a("RefreshCw", [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]), Zs = a("Refrigerator", [
    [
      "path",
      { d: "M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z", key: "fpq118" }
    ],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M15 7v6", key: "1nx30x" }]
  ]), Ws = a("Regex", [
    ["path", { d: "M17 3v10", key: "15fgeh" }],
    ["path", { d: "m12.67 5.5 8.66 5", key: "1gpheq" }],
    ["path", { d: "m12.67 10.5 8.66-5", key: "1dkfa6" }],
    [
      "path",
      { d: "M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2z", key: "swwfx4" }
    ]
  ]), Es = a("RemoveFormatting", [
    ["path", { d: "M4 7V4h16v3", key: "9msm58" }],
    ["path", { d: "M5 20h6", key: "1h6pxn" }],
    ["path", { d: "M13 4 8 20", key: "kqq6aj" }],
    ["path", { d: "m15 15 5 5", key: "me55sn" }],
    ["path", { d: "m20 15-5 5", key: "11p7ol" }]
  ]), Xs = a("Repeat1", [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }],
    ["path", { d: "M11 10h1v4", key: "70cz1p" }]
  ]), Ns = a("Repeat2", [
    ["path", { d: "m2 9 3-3 3 3", key: "1ltn5i" }],
    ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6", key: "1r6tfw" }],
    ["path", { d: "m22 15-3 3-3-3", key: "4rnwn2" }],
    ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10", key: "2f72bc" }]
  ]), Ks = a("Repeat", [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]), Js = a("ReplaceAll", [
    ["path", { d: "M14 14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2", key: "1yyzbs" }],
    ["path", { d: "M14 4a2 2 0 0 1 2-2", key: "1w2hp7" }],
    ["path", { d: "M16 10a2 2 0 0 1-2-2", key: "shjach" }],
    ["path", { d: "M20 14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2", key: "zfj4xr" }],
    ["path", { d: "M20 2a2 2 0 0 1 2 2", key: "188mtx" }],
    ["path", { d: "M22 8a2 2 0 0 1-2 2", key: "ddf4tu" }],
    ["path", { d: "m3 7 3 3 3-3", key: "x25e72" }],
    ["path", { d: "M6 10V5a 3 3 0 0 1 3-3h1", key: "1ageje" }],
    ["rect", { x: "2", y: "14", width: "8", height: "8", rx: "2", key: "4rksxw" }]
  ]), Qs = a("Replace", [
    ["path", { d: "M14 4a2 2 0 0 1 2-2", key: "1w2hp7" }],
    ["path", { d: "M16 10a2 2 0 0 1-2-2", key: "shjach" }],
    ["path", { d: "M20 2a2 2 0 0 1 2 2", key: "188mtx" }],
    ["path", { d: "M22 8a2 2 0 0 1-2 2", key: "ddf4tu" }],
    ["path", { d: "m3 7 3 3 3-3", key: "x25e72" }],
    ["path", { d: "M6 10V5a3 3 0 0 1 3-3h1", key: "3y3t5z" }],
    ["rect", { x: "2", y: "14", width: "8", height: "8", rx: "2", key: "4rksxw" }]
  ]), Ys = a("ReplyAll", [
    ["polyline", { points: "7 17 2 12 7 7", key: "t83bqg" }],
    ["polyline", { points: "12 17 7 12 12 7", key: "1g4ajm" }],
    ["path", { d: "M22 18v-2a4 4 0 0 0-4-4H7", key: "1fcyog" }]
  ]), _s = a("Reply", [
    ["polyline", { points: "9 17 4 12 9 7", key: "hvgpf2" }],
    ["path", { d: "M20 18v-2a4 4 0 0 0-4-4H4", key: "5vmcpk" }]
  ]), $s = a("Rewind", [
    ["polygon", { points: "11 19 2 12 11 5 11 19", key: "14yba5" }],
    ["polygon", { points: "22 19 13 12 22 5 22 19", key: "1pi1cj" }]
  ]), e8 = a("Ribbon", [
    [
      "path",
      { d: "M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22", key: "1rnhq3" }
    ],
    ["path", { d: "m12 18 2.57-3.5", key: "116vt7" }],
    ["path", { d: "M6.243 9.016a7 7 0 0 1 11.507-.009", key: "10dq0b" }],
    ["path", { d: "M9.35 14.53 12 11.22", key: "tdsyp2" }],
    [
      "path",
      {
        d: "M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z",
        key: "nmifey"
      }
    ]
  ]), a8 = a("Rocket", [
    [
      "path",
      {
        d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
        key: "m3kijz"
      }
    ],
    [
      "path",
      {
        d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
        key: "1fmvmk"
      }
    ],
    ["path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0", key: "1f8sc4" }],
    ["path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5", key: "qeys4" }]
  ]), t8 = a("RockingChair", [
    ["polyline", { points: "3.5 2 6.5 12.5 18 12.5", key: "y3iy52" }],
    ["line", { x1: "9.5", x2: "5.5", y1: "12.5", y2: "20", key: "19vg5i" }],
    ["line", { x1: "15", x2: "18.5", y1: "12.5", y2: "20", key: "1inpmv" }],
    ["path", { d: "M2.75 18a13 13 0 0 0 18.5 0", key: "1nquas" }]
  ]), c8 = a("RollerCoaster", [
    ["path", { d: "M6 19V5", key: "1r845m" }],
    ["path", { d: "M10 19V6.8", key: "9j2tfs" }],
    ["path", { d: "M14 19v-7.8", key: "10s8qv" }],
    ["path", { d: "M18 5v4", key: "1tajlv" }],
    ["path", { d: "M18 19v-6", key: "ielfq3" }],
    ["path", { d: "M22 19V9", key: "158nzp" }],
    ["path", { d: "M2 19V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-3-6.65", key: "1930oh" }]
  ]), we = a("Rotate3d", [
    [
      "path",
      {
        d: "M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2",
        key: "10n0gc"
      }
    ],
    ["path", { d: "m15.194 13.707 3.814 1.86-1.86 3.814", key: "16shm9" }],
    [
      "path",
      {
        d: "M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4",
        key: "1lxi77"
      }
    ]
  ]), o8 = a("RotateCcwSquare", [
    ["path", { d: "M20 9V7a2 2 0 0 0-2-2h-6", key: "19z8uc" }],
    ["path", { d: "m15 2-3 3 3 3", key: "177bxs" }],
    ["path", { d: "M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2", key: "d36hnl" }]
  ]), h8 = a("RotateCcw", [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]), i8 = a("RotateCwSquare", [
    ["path", { d: "M12 5H6a2 2 0 0 0-2 2v3", key: "l96uqu" }],
    ["path", { d: "m9 8 3-3-3-3", key: "1gzgc3" }],
    ["path", { d: "M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2", key: "1w2k5h" }]
  ]), d8 = a("RotateCw", [
    ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
  ]), r8 = a("RouteOff", [
    ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }],
    ["path", { d: "M9 19h8.5c.4 0 .9-.1 1.3-.2", key: "1effex" }],
    ["path", { d: "M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12", key: "k9y2ds" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M21 15.3a3.5 3.5 0 0 0-3.3-3.3", key: "11nlu2" }],
    ["path", { d: "M15 5h-4.3", key: "6537je" }],
    ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }]
  ]), n8 = a("Route", [
    ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }],
    ["path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15", key: "1d8sl" }],
    ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }]
  ]), y8 = a("Router", [
    ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", key: "w68u3i" }],
    ["path", { d: "M6.01 18H6", key: "19vcac" }],
    ["path", { d: "M10.01 18H10", key: "uamcmx" }],
    ["path", { d: "M15 10v4", key: "qjz1xs" }],
    ["path", { d: "M17.84 7.17a4 4 0 0 0-5.66 0", key: "1rif40" }],
    ["path", { d: "M20.66 4.34a8 8 0 0 0-11.31 0", key: "6a5xfq" }]
  ]), fe = a("Rows2", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 12h18", key: "1i2n21" }]
  ]), Se = a("Rows3", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]), l8 = a("Rows4", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 7.5H3", key: "1hm9pq" }],
    ["path", { d: "M21 12H3", key: "2avoz0" }],
    ["path", { d: "M21 16.5H3", key: "n7jzkj" }]
  ]), k8 = a("Rss", [
    ["path", { d: "M4 11a9 9 0 0 1 9 9", key: "pv89mb" }],
    ["path", { d: "M4 4a16 16 0 0 1 16 16", key: "k0647b" }],
    ["circle", { cx: "5", cy: "19", r: "1", key: "bfqh0e" }]
  ]), p8 = a("Ruler", [
    [
      "path",
      {
        d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
        key: "icamh8"
      }
    ],
    ["path", { d: "m14.5 12.5 2-2", key: "inckbg" }],
    ["path", { d: "m11.5 9.5 2-2", key: "fmmyf7" }],
    ["path", { d: "m8.5 6.5 2-2", key: "vc6u1g" }],
    ["path", { d: "m17.5 15.5 2-2", key: "wo5hmg" }]
  ]), s8 = a("RussianRuble", [
    ["path", { d: "M6 11h8a4 4 0 0 0 0-8H9v18", key: "18ai8t" }],
    ["path", { d: "M6 15h8", key: "1y8f6l" }]
  ]), u8 = a("Sailboat", [
    ["path", { d: "M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z", key: "1404fh" }],
    ["path", { d: "M21 14 10 2 3 14h18Z", key: "1nzg7v" }],
    ["path", { d: "M10 2v16", key: "1labyt" }]
  ]), M8 = a("Salad", [
    ["path", { d: "M7 21h10", key: "1b0cd5" }],
    ["path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z", key: "4rw317" }],
    [
      "path",
      {
        d: "M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1",
        key: "10xrj0"
      }
    ],
    ["path", { d: "m13 12 4-4", key: "1hckqy" }],
    ["path", { d: "M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2", key: "1p4srx" }]
  ]), g8 = a("Sandwich", [
    ["path", { d: "m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777", key: "f1wd0e" }],
    ["path", { d: "M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25", key: "1pfu07" }],
    ["path", { d: "M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9", key: "1oq9qw" }],
    ["path", { d: "m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2", key: "1fnwu5" }],
    ["rect", { width: "20", height: "4", x: "2", y: "11", rx: "1", key: "itshg" }]
  ]), v8 = a("SatelliteDish", [
    ["path", { d: "M4 10a7.31 7.31 0 0 0 10 10Z", key: "1fzpp3" }],
    ["path", { d: "m9 15 3-3", key: "88sc13" }],
    ["path", { d: "M17 13a6 6 0 0 0-6-6", key: "15cc6u" }],
    ["path", { d: "M21 13A10 10 0 0 0 11 3", key: "11nf8s" }]
  ]), m8 = a("Satellite", [
    ["path", { d: "M13 7 9 3 5 7l4 4", key: "vyckw6" }],
    ["path", { d: "m17 11 4 4-4 4-4-4", key: "rchckc" }],
    ["path", { d: "m8 12 4 4 6-6-4-4Z", key: "1sshf7" }],
    ["path", { d: "m16 8 3-3", key: "x428zp" }],
    ["path", { d: "M9 21a6 6 0 0 0-6-6", key: "1iajcf" }]
  ]), L8 = a("SaveAll", [
    ["path", { d: "M10 2v3a1 1 0 0 0 1 1h5", key: "1xspal" }],
    ["path", { d: "M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6", key: "1ra60u" }],
    ["path", { d: "M18 22H4a2 2 0 0 1-2-2V6", key: "pblm9e" }],
    [
      "path",
      {
        d: "M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z",
        key: "1yve0x"
      }
    ]
  ]), x8 = a("SaveOff", [
    ["path", { d: "M13 13H8a1 1 0 0 0-1 1v7", key: "h8g396" }],
    ["path", { d: "M14 8h1", key: "1lfen6" }],
    ["path", { d: "M17 21v-4", key: "1yknxs" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    [
      "path",
      { d: "M20.41 20.41A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41", key: "1t4vdl" }
    ],
    ["path", { d: "M29.5 11.5s5 5 4 5", key: "zzn4i6" }],
    ["path", { d: "M9 3h6.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V15", key: "24cby9" }]
  ]), C8 = a("Save", [
    [
      "path",
      {
        d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
        key: "1c8476"
      }
    ],
    ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
    ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
  ]), Ie = a("Scale3d", [
    ["path", { d: "M5 7v11a1 1 0 0 0 1 1h11", key: "13dt1j" }],
    ["path", { d: "M5.293 18.707 11 13", key: "ezgbsx" }],
    ["circle", { cx: "19", cy: "19", r: "2", key: "17f5cg" }],
    ["circle", { cx: "5", cy: "5", r: "2", key: "1gwv83" }]
  ]), w8 = a("Scale", [
    ["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "7g6ntu" }],
    ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "ijws7r" }],
    ["path", { d: "M7 21h10", key: "1b0cd5" }],
    ["path", { d: "M12 3v18", key: "108xh3" }],
    ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2", key: "3gwbw2" }]
  ]), f8 = a("Scaling", [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M21 3 9 15", key: "15kdhq" }]
  ]), S8 = a("ScanBarcode", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
    ["path", { d: "M8 7v10", key: "23sfjj" }],
    ["path", { d: "M12 7v10", key: "jspqdw" }],
    ["path", { d: "M17 7v10", key: "578dap" }]
  ]), I8 = a("ScanEye", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    [
      "path",
      {
        d: "M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0",
        key: "11ak4c"
      }
    ]
  ]), q8 = a("ScanFace", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
    ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
    ["path", { d: "M9 9h.01", key: "1q5me6" }],
    ["path", { d: "M15 9h.01", key: "x1ddxp" }]
  ]), b8 = a("ScanHeart", [
    [
      "path",
      {
        d: "M11.246 16.657a1 1 0 0 0 1.508 0l3.57-4.101A2.75 2.75 0 1 0 12 9.168a2.75 2.75 0 1 0-4.324 3.388z",
        key: "1algrk"
      }
    ],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
  ]), A8 = a("ScanLine", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
    ["path", { d: "M7 12h10", key: "b7w52i" }]
  ]), H8 = a("ScanQrCode", [
    ["path", { d: "M17 12v4a1 1 0 0 1-1 1h-4", key: "uk4fdo" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M17 8V7", key: "q2g9wo" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M7 17h.01", key: "19xn7k" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
    ["rect", { x: "7", y: "7", width: "5", height: "5", rx: "1", key: "m9kyts" }]
  ]), P8 = a("ScanSearch", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ["path", { d: "m16 16-1.9-1.9", key: "1dq9hf" }]
  ]), z8 = a("ScanText", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }],
    ["path", { d: "M7 8h8", key: "1jbsf9" }],
    ["path", { d: "M7 12h10", key: "b7w52i" }],
    ["path", { d: "M7 16h6", key: "1vyc9m" }]
  ]), B8 = a("Scan", [
    ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
    ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
    ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
  ]), F8 = a("School", [
    ["path", { d: "M14 22v-4a2 2 0 1 0-4 0v4", key: "hhkicm" }],
    [
      "path",
      {
        d: "m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10",
        key: "1xqip1"
      }
    ],
    ["path", { d: "M18 5v17", key: "1sw6gf" }],
    ["path", { d: "m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6", key: "9d2mlk" }],
    ["path", { d: "M6 5v17", key: "1xfsm0" }],
    ["circle", { cx: "12", cy: "9", r: "2", key: "1092wv" }]
  ]), V8 = a("ScissorsLineDashed", [
    ["path", { d: "M5.42 9.42 8 12", key: "12pkuq" }],
    ["circle", { cx: "4", cy: "8", r: "2", key: "107mxr" }],
    ["path", { d: "m14 6-8.58 8.58", key: "gvzu5l" }],
    ["circle", { cx: "4", cy: "16", r: "2", key: "1ehqvc" }],
    ["path", { d: "M10.8 14.8 14 18", key: "ax7m9r" }],
    ["path", { d: "M16 12h-2", key: "10asgb" }],
    ["path", { d: "M22 12h-2", key: "14jgyd" }]
  ]), D8 = a("Scissors", [
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
    ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
    ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
  ]), R8 = a("ScreenShareOff", [
    ["path", { d: "M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3", key: "i8wdob" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "m22 3-5 5", key: "12jva0" }],
    ["path", { d: "m17 3 5 5", key: "k36vhe" }]
  ]), j8 = a("ScreenShare", [
    ["path", { d: "M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3", key: "i8wdob" }],
    ["path", { d: "M8 21h8", key: "1ev6f3" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }],
    ["path", { d: "m17 8 5-5", key: "fqif7o" }],
    ["path", { d: "M17 3h5v5", key: "1o3tu8" }]
  ]), T8 = a("ScrollText", [
    ["path", { d: "M15 12h-5", key: "r7krc0" }],
    ["path", { d: "M15 8h-5", key: "1khuty" }],
    ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
    [
      "path",
      {
        d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
        key: "1ph1d7"
      }
    ]
  ]), O8 = a("Scroll", [
    ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
    [
      "path",
      {
        d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
        key: "1ph1d7"
      }
    ]
  ]), U8 = a("SearchCheck", [
    ["path", { d: "m8 11 2 2 4-4", key: "1sed1v" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
  ]), G8 = a("SearchCode", [
    ["path", { d: "m13 13.5 2-2.5-2-2.5", key: "1rvxrh" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
    ["path", { d: "M9 8.5 7 11l2 2.5", key: "6ffwbx" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]), Z8 = a("SearchSlash", [
    ["path", { d: "m13.5 8.5-5 5", key: "1cs55j" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
  ]), W8 = a("SearchX", [
    ["path", { d: "m13.5 8.5-5 5", key: "1cs55j" }],
    ["path", { d: "m8.5 8.5 5 5", key: "a8mexj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
  ]), E8 = a("Search", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
  ]), X8 = a("Section", [
    ["path", { d: "M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0", key: "vqan6v" }],
    ["path", { d: "M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0", key: "wdjd8o" }]
  ]), qe = a("SendHorizontal", [
    [
      "path",
      {
        d: "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z",
        key: "117uat"
      }
    ],
    ["path", { d: "M6 12h16", key: "s4cdu5" }]
  ]), N8 = a("SendToBack", [
    ["rect", { x: "14", y: "14", width: "8", height: "8", rx: "2", key: "1b0bso" }],
    ["rect", { x: "2", y: "2", width: "8", height: "8", rx: "2", key: "1x09vl" }],
    ["path", { d: "M7 14v1a2 2 0 0 0 2 2h1", key: "pao6x6" }],
    ["path", { d: "M14 7h1a2 2 0 0 1 2 2v1", key: "19tdru" }]
  ]), K8 = a("Send", [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
      }
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
  ]), J8 = a("SeparatorHorizontal", [
    ["line", { x1: "3", x2: "21", y1: "12", y2: "12", key: "10d38w" }],
    ["polyline", { points: "8 8 12 4 16 8", key: "zo8t4w" }],
    ["polyline", { points: "16 16 12 20 8 16", key: "1oyrid" }]
  ]), Q8 = a("SeparatorVertical", [
    ["line", { x1: "12", x2: "12", y1: "3", y2: "21", key: "1efggb" }],
    ["polyline", { points: "8 8 4 12 8 16", key: "bnfmv4" }],
    ["polyline", { points: "16 16 20 12 16 8", key: "u90052" }]
  ]), Y8 = a("ServerCog", [
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    [
      "path",
      {
        d: "M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5",
        key: "tn8das"
      }
    ],
    [
      "path",
      {
        d: "M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5",
        key: "1g2pve"
      }
    ],
    ["path", { d: "M6 6h.01", key: "1utrut" }],
    ["path", { d: "M6 18h.01", key: "uhywen" }],
    ["path", { d: "m15.7 13.4-.9-.3", key: "1jwmzr" }],
    ["path", { d: "m9.2 10.9-.9-.3", key: "qapnim" }],
    ["path", { d: "m10.6 15.7.3-.9", key: "quwk0k" }],
    ["path", { d: "m13.6 15.7-.4-1", key: "cb9xp7" }],
    ["path", { d: "m10.8 9.3-.4-1", key: "1uaiz5" }],
    ["path", { d: "m8.3 13.6 1-.4", key: "s6srou" }],
    ["path", { d: "m14.7 10.8 1-.4", key: "4d31cq" }],
    ["path", { d: "m13.4 8.3-.3.9", key: "1bm987" }]
  ]), _8 = a("ServerCrash", [
    [
      "path",
      {
        d: "M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2",
        key: "4b9dqc"
      }
    ],
    [
      "path",
      {
        d: "M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2",
        key: "22nnkd"
      }
    ],
    ["path", { d: "M6 6h.01", key: "1utrut" }],
    ["path", { d: "M6 18h.01", key: "uhywen" }],
    ["path", { d: "m13 6-4 6h6l-4 6", key: "14hqih" }]
  ]), $8 = a("ServerOff", [
    ["path", { d: "M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5", key: "bt2siv" }],
    ["path", { d: "M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2h6z", key: "1hjrv1" }],
    ["path", { d: "M22 17v-1a2 2 0 0 0-2-2h-1", key: "1iynyr" }],
    ["path", { d: "M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8H4z", key: "161ggg" }],
    ["path", { d: "M6 18h.01", key: "uhywen" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), e7 = a("Server", [
    ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
    ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
    ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
    ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
  ]), a7 = a("Settings2", [
    ["path", { d: "M20 7h-9", key: "3s1dr2" }],
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]), t7 = a("Settings", [
    [
      "path",
      {
        d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        key: "1qme2f"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]), c7 = a("Shapes", [
    [
      "path",
      {
        d: "M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",
        key: "1bo67w"
      }
    ],
    ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "1", key: "1bkyp8" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "3.5", key: "w3z12y" }]
  ]), o7 = a("Share2", [
    ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
    ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
    ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
    ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
    ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
  ]), h7 = a("Share", [
    ["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", key: "1b2hhj" }],
    ["polyline", { points: "16 6 12 2 8 6", key: "m901s6" }],
    ["line", { x1: "12", x2: "12", y1: "2", y2: "15", key: "1p0rca" }]
  ]), i7 = a("Sheet", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["line", { x1: "3", x2: "21", y1: "9", y2: "9", key: "1vqk6q" }],
    ["line", { x1: "3", x2: "21", y1: "15", y2: "15", key: "o2sbyz" }],
    ["line", { x1: "9", x2: "9", y1: "9", y2: "21", key: "1ib60c" }],
    ["line", { x1: "15", x2: "15", y1: "9", y2: "21", key: "1n26ft" }]
  ]), d7 = a("Shell", [
    [
      "path",
      {
        d: "M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44",
        key: "1cn552"
      }
    ]
  ]), r7 = a("ShieldAlert", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M12 8v4", key: "1got3b" }],
    ["path", { d: "M12 16h.01", key: "1drbdi" }]
  ]), n7 = a("ShieldBan", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m4.243 5.21 14.39 12.472", key: "1c9a7c" }]
  ]), y7 = a("ShieldCheck", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]), l7 = a("ShieldEllipsis", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M8 12h.01", key: "czm47f" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M16 12h.01", key: "1l6xoz" }]
  ]), k7 = a("ShieldHalf", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M12 22V2", key: "zs6s6o" }]
  ]), p7 = a("ShieldMinus", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M9 12h6", key: "1c52cq" }]
  ]), s7 = a("ShieldOff", [
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    [
      "path",
      {
        d: "M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71",
        key: "1jlk70"
      }
    ],
    [
      "path",
      {
        d: "M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264",
        key: "18rp1v"
      }
    ]
  ]), u7 = a("ShieldPlus", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M9 12h6", key: "1c52cq" }],
    ["path", { d: "M12 9v6", key: "199k2o" }]
  ]), M7 = a("ShieldQuestion", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3", key: "mhlwft" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]), be = a("ShieldX", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m14.5 9.5-5 5", key: "17q4r4" }],
    ["path", { d: "m9.5 9.5 5 5", key: "18nt4w" }]
  ]), g7 = a("Shield", [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ]
  ]), v7 = a("ShipWheel", [
    ["circle", { cx: "12", cy: "12", r: "8", key: "46899m" }],
    ["path", { d: "M12 2v7.5", key: "1e5rl5" }],
    ["path", { d: "m19 5-5.23 5.23", key: "1ezxxf" }],
    ["path", { d: "M22 12h-7.5", key: "le1719" }],
    ["path", { d: "m19 19-5.23-5.23", key: "p3fmgn" }],
    ["path", { d: "M12 14.5V22", key: "dgcmos" }],
    ["path", { d: "M10.23 13.77 5 19", key: "qwopd4" }],
    ["path", { d: "M9.5 12H2", key: "r7bup8" }],
    ["path", { d: "M10.23 10.23 5 5", key: "k2y7lj" }],
    ["circle", { cx: "12", cy: "12", r: "2.5", key: "ix0uyj" }]
  ]), m7 = a("Ship", [
    ["path", { d: "M12 10.189V14", key: "1p8cqu" }],
    ["path", { d: "M12 2v3", key: "qbqxhf" }],
    ["path", { d: "M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6", key: "qpkstq" }],
    [
      "path",
      {
        d: "M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76",
        key: "7tigtc"
      }
    ],
    [
      "path",
      {
        d: "M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
        key: "1924j5"
      }
    ]
  ]), L7 = a("Shirt", [
    [
      "path",
      {
        d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",
        key: "1wgbhj"
      }
    ]
  ]), x7 = a("ShoppingBag", [
    ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
  ]), C7 = a("ShoppingBasket", [
    ["path", { d: "m15 11-1 9", key: "5wnq3a" }],
    ["path", { d: "m19 11-4-7", key: "cnml18" }],
    ["path", { d: "M2 11h20", key: "3eubbj" }],
    ["path", { d: "m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4", key: "yiazzp" }],
    ["path", { d: "M4.5 15.5h15", key: "13mye1" }],
    ["path", { d: "m5 11 4-7", key: "116ra9" }],
    ["path", { d: "m9 11 1 9", key: "1ojof7" }]
  ]), w7 = a("ShoppingCart", [
    ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
    ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
    [
      "path",
      {
        d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
        key: "9zh506"
      }
    ]
  ]), f7 = a("Shovel", [
    ["path", { d: "M2 22v-5l5-5 5 5-5 5z", key: "1fh25c" }],
    ["path", { d: "M9.5 14.5 16 8", key: "1smz5x" }],
    [
      "path",
      { d: "m17 2 5 5-.5.5a3.53 3.53 0 0 1-5 0s0 0 0 0a3.53 3.53 0 0 1 0-5L17 2", key: "1q8uv5" }
    ]
  ]), S7 = a("ShowerHead", [
    ["path", { d: "m4 4 2.5 2.5", key: "uv2vmf" }],
    ["path", { d: "M13.5 6.5a4.95 4.95 0 0 0-7 7", key: "frdkwv" }],
    ["path", { d: "M15 5 5 15", key: "1ag8rq" }],
    ["path", { d: "M14 17v.01", key: "eokfpp" }],
    ["path", { d: "M10 16v.01", key: "14uyyl" }],
    ["path", { d: "M13 13v.01", key: "1v1k97" }],
    ["path", { d: "M16 10v.01", key: "5169yg" }],
    ["path", { d: "M11 20v.01", key: "cj92p8" }],
    ["path", { d: "M17 14v.01", key: "11cswd" }],
    ["path", { d: "M20 11v.01", key: "19e0od" }]
  ]), I7 = a("Shrink", [
    ["path", { d: "m15 15 6 6m-6-6v4.8m0-4.8h4.8", key: "17vawe" }],
    ["path", { d: "M9 19.8V15m0 0H4.2M9 15l-6 6", key: "chjx8e" }],
    ["path", { d: "M15 4.2V9m0 0h4.8M15 9l6-6", key: "lav6yq" }],
    ["path", { d: "M9 4.2V9m0 0H4.2M9 9 3 3", key: "1pxi2q" }]
  ]), q7 = a("Shrub", [
    ["path", { d: "M12 22v-7l-2-2", key: "eqv9mc" }],
    ["path", { d: "M17 8v.8A6 6 0 0 1 13.8 20H10A6.5 6.5 0 0 1 7 8a5 5 0 0 1 10 0Z", key: "ubcgy" }],
    ["path", { d: "m14 14-2 2", key: "847xa2" }]
  ]), b7 = a("Shuffle", [
    ["path", { d: "m18 14 4 4-4 4", key: "10pe0f" }],
    ["path", { d: "m18 2 4 4-4 4", key: "pucp1d" }],
    ["path", { d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22", key: "1ailkh" }],
    ["path", { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2", key: "km57vx" }],
    ["path", { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45", key: "os18l9" }]
  ]), A7 = a("Sigma", [
    [
      "path",
      {
        d: "M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2",
        key: "wuwx1p"
      }
    ]
  ]), H7 = a("SignalHigh", [
    ["path", { d: "M2 20h.01", key: "4haj6o" }],
    ["path", { d: "M7 20v-4", key: "j294jx" }],
    ["path", { d: "M12 20v-8", key: "i3yub9" }],
    ["path", { d: "M17 20V8", key: "1tkaf5" }]
  ]), P7 = a("SignalLow", [
    ["path", { d: "M2 20h.01", key: "4haj6o" }],
    ["path", { d: "M7 20v-4", key: "j294jx" }]
  ]), z7 = a("SignalMedium", [
    ["path", { d: "M2 20h.01", key: "4haj6o" }],
    ["path", { d: "M7 20v-4", key: "j294jx" }],
    ["path", { d: "M12 20v-8", key: "i3yub9" }]
  ]), B7 = a("SignalZero", [["path", { d: "M2 20h.01", key: "4haj6o" }]]), F7 = a("Signal", [
    ["path", { d: "M2 20h.01", key: "4haj6o" }],
    ["path", { d: "M7 20v-4", key: "j294jx" }],
    ["path", { d: "M12 20v-8", key: "i3yub9" }],
    ["path", { d: "M17 20V8", key: "1tkaf5" }],
    ["path", { d: "M22 4v16", key: "sih9yq" }]
  ]), V7 = a("Signature", [
    [
      "path",
      {
        d: "m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284",
        key: "y32ogt"
      }
    ],
    ["path", { d: "M3 21h18", key: "itz85i" }]
  ]), D7 = a("SignpostBig", [
    ["path", { d: "M10 9H4L2 7l2-2h6", key: "1hq7x2" }],
    ["path", { d: "M14 5h6l2 2-2 2h-6", key: "bv62ej" }],
    ["path", { d: "M10 22V4a2 2 0 1 1 4 0v18", key: "eqpcf2" }],
    ["path", { d: "M8 22h8", key: "rmew8v" }]
  ]), R7 = a("Signpost", [
    ["path", { d: "M12 13v8", key: "1l5pq0" }],
    ["path", { d: "M12 3v3", key: "1n5kay" }],
    [
      "path",
      {
        d: "M18 6a2 2 0 0 1 1.387.56l2.307 2.22a1 1 0 0 1 0 1.44l-2.307 2.22A2 2 0 0 1 18 13H6a2 2 0 0 1-1.387-.56l-2.306-2.22a1 1 0 0 1 0-1.44l2.306-2.22A2 2 0 0 1 6 6z",
        key: "gqqp9m"
      }
    ]
  ]), j7 = a("Siren", [
    ["path", { d: "M7 18v-6a5 5 0 1 1 10 0v6", key: "pcx96s" }],
    [
      "path",
      { d: "M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z", key: "1b4s83" }
    ],
    ["path", { d: "M21 12h1", key: "jtio3y" }],
    ["path", { d: "M18.5 4.5 18 5", key: "g5sp9y" }],
    ["path", { d: "M2 12h1", key: "1uaihz" }],
    ["path", { d: "M12 2v1", key: "11qlp1" }],
    ["path", { d: "m4.929 4.929.707.707", key: "1i51kw" }],
    ["path", { d: "M12 12v6", key: "3ahymv" }]
  ]), T7 = a("SkipBack", [
    ["polygon", { points: "19 20 9 12 19 4 19 20", key: "o2sva" }],
    ["line", { x1: "5", x2: "5", y1: "19", y2: "5", key: "1ocqjk" }]
  ]), O7 = a("SkipForward", [
    ["polygon", { points: "5 4 15 12 5 20 5 4", key: "16p6eg" }],
    ["line", { x1: "19", x2: "19", y1: "5", y2: "19", key: "futhcm" }]
  ]), U7 = a("Skull", [
    ["path", { d: "m12.5 17-.5-1-.5 1h1z", key: "3me087" }],
    [
      "path",
      {
        d: "M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",
        key: "1o5pge"
      }
    ],
    ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
    ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }]
  ]), G7 = a("Slack", [
    ["rect", { width: "3", height: "8", x: "13", y: "2", rx: "1.5", key: "diqz80" }],
    ["path", { d: "M19 8.5V10h1.5A1.5 1.5 0 1 0 19 8.5", key: "183iwg" }],
    ["rect", { width: "3", height: "8", x: "8", y: "14", rx: "1.5", key: "hqg7r1" }],
    ["path", { d: "M5 15.5V14H3.5A1.5 1.5 0 1 0 5 15.5", key: "76g71w" }],
    ["rect", { width: "8", height: "3", x: "14", y: "13", rx: "1.5", key: "1kmz0a" }],
    ["path", { d: "M15.5 19H14v1.5a1.5 1.5 0 1 0 1.5-1.5", key: "jc4sz0" }],
    ["rect", { width: "8", height: "3", x: "2", y: "8", rx: "1.5", key: "1omvl4" }],
    ["path", { d: "M8.5 5H10V3.5A1.5 1.5 0 1 0 8.5 5", key: "16f3cl" }]
  ]), Z7 = a("Slash", [["path", { d: "M22 2 2 22", key: "y4kqgn" }]]), W7 = a("Slice", [
    [
      "path",
      {
        d: "M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14",
        key: "1sllp5"
      }
    ]
  ]), E7 = a("SlidersHorizontal", [
    ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
    ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
    ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
    ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
    ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
    ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
    ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
    ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
    ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
  ]), Ae = a("SlidersVertical", [
    ["line", { x1: "4", x2: "4", y1: "21", y2: "14", key: "1p332r" }],
    ["line", { x1: "4", x2: "4", y1: "10", y2: "3", key: "gb41h5" }],
    ["line", { x1: "12", x2: "12", y1: "21", y2: "12", key: "hf2csr" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "3", key: "1kfi7u" }],
    ["line", { x1: "20", x2: "20", y1: "21", y2: "16", key: "1lhrwl" }],
    ["line", { x1: "20", x2: "20", y1: "12", y2: "3", key: "16vvfq" }],
    ["line", { x1: "2", x2: "6", y1: "14", y2: "14", key: "1uebub" }],
    ["line", { x1: "10", x2: "14", y1: "8", y2: "8", key: "1yglbp" }],
    ["line", { x1: "18", x2: "22", y1: "16", y2: "16", key: "1jxqpz" }]
  ]), X7 = a("SmartphoneCharging", [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12.667 8 10 12h4l-2.667 4", key: "h9lk2d" }]
  ]), N7 = a("SmartphoneNfc", [
    ["rect", { width: "7", height: "12", x: "2", y: "6", rx: "1", key: "5nje8w" }],
    ["path", { d: "M13 8.32a7.43 7.43 0 0 1 0 7.36", key: "1g306n" }],
    ["path", { d: "M16.46 6.21a11.76 11.76 0 0 1 0 11.58", key: "uqvjvo" }],
    ["path", { d: "M19.91 4.1a15.91 15.91 0 0 1 .01 15.8", key: "ujntz3" }]
  ]), K7 = a("Smartphone", [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }]
  ]), J7 = a("SmilePlus", [
    ["path", { d: "M22 11v1a10 10 0 1 1-9-10", key: "ew0xw9" }],
    ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
    ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
    ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }],
    ["path", { d: "M16 5h6", key: "1vod17" }],
    ["path", { d: "M19 2v6", key: "4bpg5p" }]
  ]), Q7 = a("Smile", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
    ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
    ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
  ]), Y7 = a("Snail", [
    ["path", { d: "M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0", key: "hneq2s" }],
    ["circle", { cx: "10", cy: "13", r: "8", key: "194lz3" }],
    ["path", { d: "M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6", key: "ixqyt7" }],
    ["path", { d: "M18 3 19.1 5.2", key: "9tjm43" }],
    ["path", { d: "M22 3 20.9 5.2", key: "j3odrs" }]
  ]), _7 = a("Snowflake", [
    ["path", { d: "m10 20-1.25-2.5L6 18", key: "18frcb" }],
    ["path", { d: "M10 4 8.75 6.5 6 6", key: "7mghy3" }],
    ["path", { d: "m14 20 1.25-2.5L18 18", key: "1chtki" }],
    ["path", { d: "m14 4 1.25 2.5L18 6", key: "1b4wsy" }],
    ["path", { d: "m17 21-3-6h-4", key: "15hhxa" }],
    ["path", { d: "m17 3-3 6 1.5 3", key: "11697g" }],
    ["path", { d: "M2 12h6.5L10 9", key: "kv9z4n" }],
    ["path", { d: "m20 10-1.5 2 1.5 2", key: "1swlpi" }],
    ["path", { d: "M22 12h-6.5L14 15", key: "1mxi28" }],
    ["path", { d: "m4 10 1.5 2L4 14", key: "k9enpj" }],
    ["path", { d: "m7 21 3-6-1.5-3", key: "j8hb9u" }],
    ["path", { d: "m7 3 3 6h4", key: "1otusx" }]
  ]), $7 = a("Sofa", [
    ["path", { d: "M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3", key: "1dgpiv" }],
    [
      "path",
      {
        d: "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",
        key: "xacw8m"
      }
    ],
    ["path", { d: "M4 18v2", key: "jwo5n2" }],
    ["path", { d: "M20 18v2", key: "1ar1qi" }],
    ["path", { d: "M12 4v9", key: "oqhhn3" }]
  ]), eu = a("Soup", [
    ["path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z", key: "4rw317" }],
    ["path", { d: "M7 21h10", key: "1b0cd5" }],
    ["path", { d: "M19.5 12 22 6", key: "shfsr5" }],
    [
      "path",
      {
        d: "M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62",
        key: "rpc6vp"
      }
    ],
    [
      "path",
      {
        d: "M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62",
        key: "1lf63m"
      }
    ],
    [
      "path",
      { d: "M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62", key: "97tijn" }
    ]
  ]), au = a("Space", [
    ["path", { d: "M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1", key: "lt2kga" }]
  ]), tu = a("Spade", [
    [
      "path",
      {
        d: "M5 9c-1.5 1.5-3 3.2-3 5.5A5.5 5.5 0 0 0 7.5 20c1.8 0 3-.5 4.5-2 1.5 1.5 2.7 2 4.5 2a5.5 5.5 0 0 0 5.5-5.5c0-2.3-1.5-4-3-5.5l-7-7-7 7Z",
        key: "40bo9n"
      }
    ],
    ["path", { d: "M12 18v4", key: "jadmvz" }]
  ]), cu = a("Sparkle", [
    [
      "path",
      {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
        key: "4pj2yx"
      }
    ]
  ]), He = a("Sparkles", [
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
  ]), ou = a("Speaker", [
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
    ["path", { d: "M12 6h.01", key: "1vi96p" }],
    ["circle", { cx: "12", cy: "14", r: "4", key: "1jruaj" }],
    ["path", { d: "M12 14h.01", key: "1etili" }]
  ]), hu = a("Speech", [
    [
      "path",
      {
        d: "M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.77 5.77 0 0 1 .029 2.758L2 20",
        key: "11atix"
      }
    ],
    ["path", { d: "M19.8 17.8a7.5 7.5 0 0 0 .003-10.603", key: "yol142" }],
    ["path", { d: "M17 15a3.5 3.5 0 0 0-.025-4.975", key: "ssbmkc" }]
  ]), iu = a("SpellCheck2", [
    ["path", { d: "m6 16 6-12 6 12", key: "1b4byz" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    [
      "path",
      {
        d: "M4 21c1.1 0 1.1-1 2.3-1s1.1 1 2.3 1c1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1",
        key: "8mdmtu"
      }
    ]
  ]), du = a("SpellCheck", [
    ["path", { d: "m6 16 6-12 6 12", key: "1b4byz" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["path", { d: "m16 20 2 2 4-4", key: "13tcca" }]
  ]), ru = a("Spline", [
    ["circle", { cx: "19", cy: "5", r: "2", key: "mhkx31" }],
    ["circle", { cx: "5", cy: "19", r: "2", key: "v8kfzx" }],
    ["path", { d: "M5 17A12 12 0 0 1 17 5", key: "1okkup" }]
  ]), nu = a("Split", [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M8 3H3v5", key: "15dfkv" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }]
  ]), yu = a("SprayCan", [
    ["path", { d: "M3 3h.01", key: "159qn6" }],
    ["path", { d: "M7 5h.01", key: "1hq22a" }],
    ["path", { d: "M11 7h.01", key: "1osv80" }],
    ["path", { d: "M3 7h.01", key: "1xzrh3" }],
    ["path", { d: "M7 9h.01", key: "19b3jx" }],
    ["path", { d: "M3 11h.01", key: "1eifu7" }],
    ["rect", { width: "4", height: "4", x: "15", y: "5", key: "mri9e4" }],
    ["path", { d: "m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2", key: "aib6hk" }],
    ["path", { d: "m13 14 8-2", key: "1d7bmk" }],
    ["path", { d: "m13 19 8-2", key: "1y2vml" }]
  ]), lu = a("Sprout", [
    ["path", { d: "M7 20h10", key: "e6iznv" }],
    ["path", { d: "M10 20c5.5-2.5.8-6.4 3-10", key: "161w41" }],
    [
      "path",
      {
        d: "M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z",
        key: "9gtqwd"
      }
    ],
    [
      "path",
      {
        d: "M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",
        key: "bkxnd2"
      }
    ]
  ]), Pe = a("SquareActivity", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M17 12h-2l-2 5-2-10-2 5H7", key: "15hlnc" }]
  ]), ze = a("SquareArrowDownLeft", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m16 8-8 8", key: "166keh" }],
    ["path", { d: "M16 16H8V8", key: "1w2ppm" }]
  ]), Be = a("SquareArrowDownRight", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m8 8 8 8", key: "1imecy" }],
    ["path", { d: "M16 8v8H8", key: "1lbpgo" }]
  ]), Fe = a("SquareArrowDown", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M12 8v8", key: "napkw2" }],
    ["path", { d: "m8 12 4 4 4-4", key: "k98ssh" }]
  ]), Ve = a("SquareArrowLeft", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m12 8-4 4 4 4", key: "15vm53" }],
    ["path", { d: "M16 12H8", key: "1fr5h0" }]
  ]), De = a("SquareArrowOutDownLeft", [
    ["path", { d: "M13 21h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6", key: "14qz4y" }],
    ["path", { d: "m3 21 9-9", key: "1jfql5" }],
    ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
  ]), Re = a("SquareArrowOutDownRight", [
    ["path", { d: "M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6", key: "14rsvq" }],
    ["path", { d: "m21 21-9-9", key: "1et2py" }],
    ["path", { d: "M21 15v6h-6", key: "1jko0i" }]
  ]), je = a("SquareArrowOutUpLeft", [
    ["path", { d: "M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6", key: "14mv1t" }],
    ["path", { d: "m3 3 9 9", key: "rks13r" }],
    ["path", { d: "M3 9V3h6", key: "ira0h2" }]
  ]), Te = a("SquareArrowOutUpRight", [
    ["path", { d: "M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6", key: "y09zxi" }],
    ["path", { d: "m21 3-9 9", key: "mpx6sq" }],
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }]
  ]), Oe = a("SquareArrowRight", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["path", { d: "m12 16 4-4-4-4", key: "1i9zcv" }]
  ]), Ue = a("SquareArrowUpLeft", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M8 16V8h8", key: "19xb1h" }],
    ["path", { d: "M16 16 8 8", key: "1qdy8n" }]
  ]), Ge = a("SquareArrowUpRight", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M8 8h8v8", key: "b65dnt" }],
    ["path", { d: "m8 16 8-8", key: "13b9ih" }]
  ]), Ze = a("SquareArrowUp", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m16 12-4-4-4 4", key: "177agl" }],
    ["path", { d: "M12 16V8", key: "1sbj14" }]
  ]), We = a("SquareAsterisk", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M12 8v8", key: "napkw2" }],
    ["path", { d: "m8.5 14 7-4", key: "12hpby" }],
    ["path", { d: "m8.5 10 7 4", key: "wwy2dy" }]
  ]), Ee = a("SquareBottomDashedScissors", [
    [
      "path",
      { d: "M4 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2", key: "1vzg26" }
    ],
    ["path", { d: "M10 22H8", key: "euku7a" }],
    ["path", { d: "M16 22h-2", key: "18d249" }],
    ["circle", { cx: "8", cy: "8", r: "2", key: "14cg06" }],
    ["path", { d: "M9.414 9.414 12 12", key: "qz4lzr" }],
    ["path", { d: "M14.8 14.8 18 18", key: "11flf1" }],
    ["circle", { cx: "8", cy: "16", r: "2", key: "1acxsx" }],
    ["path", { d: "m18 6-8.586 8.586", key: "11kzk1" }]
  ]), p = a("SquareChartGantt", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 8h7", key: "kbo1nt" }],
    ["path", { d: "M8 12h6", key: "ikassy" }],
    ["path", { d: "M11 16h5", key: "oq65wt" }]
  ]), Xe = a("SquareCheckBig", [
    ["path", { d: "M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5", key: "1uzm8b" }],
    ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
  ]), Ne = a("SquareCheck", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]), Ke = a("SquareChevronDown", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m16 10-4 4-4-4", key: "894hmk" }]
  ]), Je = a("SquareChevronLeft", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m14 16-4-4 4-4", key: "ojs7w8" }]
  ]), Qe = a("SquareChevronRight", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m10 8 4 4-4 4", key: "1wy4r4" }]
  ]), Ye = a("SquareChevronUp", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m8 14 4-4 4 4", key: "fy2ptz" }]
  ]), _e = a("SquareCode", [
    ["path", { d: "M10 9.5 8 12l2 2.5", key: "3mjy60" }],
    ["path", { d: "m14 9.5 2 2.5-2 2.5", key: "1bir2l" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
  ]), ku = a("SquareDashedBottomCode", [
    ["path", { d: "M10 9.5 8 12l2 2.5", key: "3mjy60" }],
    ["path", { d: "M14 21h1", key: "v9vybs" }],
    ["path", { d: "m14 9.5 2 2.5-2 2.5", key: "1bir2l" }],
    [
      "path",
      { d: "M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2", key: "as5y1o" }
    ],
    ["path", { d: "M9 21h1", key: "15o7lz" }]
  ]), pu = a("SquareDashedBottom", [
    [
      "path",
      { d: "M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2", key: "as5y1o" }
    ],
    ["path", { d: "M9 21h1", key: "15o7lz" }],
    ["path", { d: "M14 21h1", key: "v9vybs" }]
  ]), $e = a("SquareDashedKanban", [
    ["path", { d: "M8 7v7", key: "1x2jlm" }],
    ["path", { d: "M12 7v4", key: "xawao1" }],
    ["path", { d: "M16 7v9", key: "1hp2iy" }],
    ["path", { d: "M5 3a2 2 0 0 0-2 2", key: "y57alp" }],
    ["path", { d: "M9 3h1", key: "1yesri" }],
    ["path", { d: "M14 3h1", key: "1ec4yj" }],
    ["path", { d: "M19 3a2 2 0 0 1 2 2", key: "18rm91" }],
    ["path", { d: "M21 9v1", key: "mxsmne" }],
    ["path", { d: "M21 14v1", key: "169vum" }],
    ["path", { d: "M21 19a2 2 0 0 1-2 2", key: "1j7049" }],
    ["path", { d: "M14 21h1", key: "v9vybs" }],
    ["path", { d: "M9 21h1", key: "15o7lz" }],
    ["path", { d: "M5 21a2 2 0 0 1-2-2", key: "sbafld" }],
    ["path", { d: "M3 14v1", key: "vnatye" }],
    ["path", { d: "M3 9v1", key: "1r0deq" }]
  ]), e2 = a("SquareDashedMousePointer", [
    [
      "path",
      {
        d: "M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z",
        key: "xwnzip"
      }
    ],
    ["path", { d: "M5 3a2 2 0 0 0-2 2", key: "y57alp" }],
    ["path", { d: "M19 3a2 2 0 0 1 2 2", key: "18rm91" }],
    ["path", { d: "M5 21a2 2 0 0 1-2-2", key: "sbafld" }],
    ["path", { d: "M9 3h1", key: "1yesri" }],
    ["path", { d: "M9 21h2", key: "1qve2z" }],
    ["path", { d: "M14 3h1", key: "1ec4yj" }],
    ["path", { d: "M3 9v1", key: "1r0deq" }],
    ["path", { d: "M21 9v2", key: "p14lih" }],
    ["path", { d: "M3 14v1", key: "vnatye" }]
  ]), a2 = a("SquareDashed", [
    ["path", { d: "M5 3a2 2 0 0 0-2 2", key: "y57alp" }],
    ["path", { d: "M19 3a2 2 0 0 1 2 2", key: "18rm91" }],
    ["path", { d: "M21 19a2 2 0 0 1-2 2", key: "1j7049" }],
    ["path", { d: "M5 21a2 2 0 0 1-2-2", key: "sbafld" }],
    ["path", { d: "M9 3h1", key: "1yesri" }],
    ["path", { d: "M9 21h1", key: "15o7lz" }],
    ["path", { d: "M14 3h1", key: "1ec4yj" }],
    ["path", { d: "M14 21h1", key: "v9vybs" }],
    ["path", { d: "M3 9v1", key: "1r0deq" }],
    ["path", { d: "M21 9v1", key: "mxsmne" }],
    ["path", { d: "M3 14v1", key: "vnatye" }],
    ["path", { d: "M21 14v1", key: "169vum" }]
  ]), t2 = a("SquareDivide", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }],
    ["line", { x1: "12", x2: "12", y1: "16", y2: "16", key: "aqc6ln" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "8", key: "1mkcni" }]
  ]), c2 = a("SquareDot", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }]
  ]), o2 = a("SquareEqual", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M7 10h10", key: "1101jm" }],
    ["path", { d: "M7 14h10", key: "1mhdw3" }]
  ]), h2 = a("SquareFunction", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3", key: "m1af9g" }],
    ["path", { d: "M9 11.2h5.7", key: "3zgcl2" }]
  ]), i2 = a("SquareKanban", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M8 7v7", key: "1x2jlm" }],
    ["path", { d: "M12 7v4", key: "xawao1" }],
    ["path", { d: "M16 7v9", key: "1hp2iy" }]
  ]), d2 = a("SquareLibrary", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M7 7v10", key: "d5nglc" }],
    ["path", { d: "M11 7v10", key: "pptsnr" }],
    ["path", { d: "m15 7 2 10", key: "1m7qm5" }]
  ]), r2 = a("SquareM", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M8 16V8l4 4 4-4v8", key: "141u4e" }]
  ]), n2 = a("SquareMenu", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M7 8h10", key: "1jw688" }],
    ["path", { d: "M7 12h10", key: "b7w52i" }],
    ["path", { d: "M7 16h10", key: "wp8him" }]
  ]), y2 = a("SquareMinus", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }]
  ]), l2 = a("SquareMousePointer", [
    [
      "path",
      {
        d: "M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z",
        key: "xwnzip"
      }
    ],
    ["path", { d: "M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6", key: "14rsvq" }]
  ]), k2 = a("SquareParkingOff", [
    ["path", { d: "M3.6 3.6A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.59 1.41", key: "9l1ft6" }],
    ["path", { d: "M3 8.7V19a2 2 0 0 0 2 2h10.3", key: "17knke" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M13 13a3 3 0 1 0 0-6H9v2", key: "uoagbd" }],
    ["path", { d: "M9 17v-2.3", key: "1jxgo2" }]
  ]), p2 = a("SquareParking", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 17V7h4a3 3 0 0 1 0 6H9", key: "1dfk2c" }]
  ]), r = a("SquarePen", [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    [
      "path",
      {
        d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
        key: "ohrbg2"
      }
    ]
  ]), s2 = a("SquarePercent", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "M9 9h.01", key: "1q5me6" }],
    ["path", { d: "M15 15h.01", key: "lqbp3k" }]
  ]), u2 = a("SquarePi", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M7 7h10", key: "udp07y" }],
    ["path", { d: "M10 7v10", key: "i1d9ee" }],
    ["path", { d: "M16 17a2 2 0 0 1-2-2V7", key: "ftwdc7" }]
  ]), M2 = a("SquarePilcrow", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M12 12H9.5a2.5 2.5 0 0 1 0-5H17", key: "1l9586" }],
    ["path", { d: "M12 7v10", key: "jspqdw" }],
    ["path", { d: "M16 7v10", key: "lavkr4" }]
  ]), g2 = a("SquarePlay", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "m9 8 6 4-6 4Z", key: "f1r3lt" }]
  ]), v2 = a("SquarePlus", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["path", { d: "M12 8v8", key: "napkw2" }]
  ]), m2 = a("SquarePower", [
    ["path", { d: "M12 7v4", key: "xawao1" }],
    ["path", { d: "M7.998 9.003a5 5 0 1 0 8-.005", key: "1pek45" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
  ]), su = a("SquareRadical", [
    ["path", { d: "M7 12h2l2 5 2-10h4", key: "1fxv6h" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }]
  ]), L2 = a("SquareScissors", [
    ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "2", key: "1btzen" }],
    ["circle", { cx: "8", cy: "8", r: "2", key: "14cg06" }],
    ["path", { d: "M9.414 9.414 12 12", key: "qz4lzr" }],
    ["path", { d: "M14.8 14.8 18 18", key: "11flf1" }],
    ["circle", { cx: "8", cy: "16", r: "2", key: "1acxsx" }],
    ["path", { d: "m18 6-8.586 8.586", key: "11kzk1" }]
  ]), x2 = a("SquareSigma", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M16 8.9V7H8l4 5-4 5h8v-1.9", key: "9nih0i" }]
  ]), C2 = a("SquareSlash", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["line", { x1: "9", x2: "15", y1: "15", y2: "9", key: "1dfufj" }]
  ]), w2 = a("SquareSplitHorizontal", [
    ["path", { d: "M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3", key: "lubmu8" }],
    ["path", { d: "M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3", key: "1ag34g" }],
    ["line", { x1: "12", x2: "12", y1: "4", y2: "20", key: "1tx1rr" }]
  ]), f2 = a("SquareSplitVertical", [
    ["path", { d: "M5 8V5c0-1 1-2 2-2h10c1 0 2 1 2 2v3", key: "1pi83i" }],
    ["path", { d: "M19 16v3c0 1-1 2-2 2H7c-1 0-2-1-2-2v-3", key: "ido5k7" }],
    ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }]
  ]), uu = a("SquareSquare", [
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
    ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
  ]), Mu = a("SquareStack", [
    ["path", { d: "M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2", key: "4i38lg" }],
    ["path", { d: "M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2", key: "mlte4a" }],
    ["rect", { width: "8", height: "8", x: "14", y: "14", rx: "2", key: "1fa9i4" }]
  ]), S2 = a("SquareTerminal", [
    ["path", { d: "m7 11 2-2-2-2", key: "1lz0vl" }],
    ["path", { d: "M11 13h4", key: "1p7l4v" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }]
  ]), I2 = a("SquareUserRound", [
    ["path", { d: "M18 21a6 6 0 0 0-12 0", key: "kaz2du" }],
    ["circle", { cx: "12", cy: "11", r: "4", key: "1gt34v" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
  ]), q2 = a("SquareUser", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2", key: "1m6ac2" }]
  ]), b2 = a("SquareX", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ]), gu = a("Square", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
  ]), vu = a("Squircle", [
    ["path", { d: "M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9", key: "garfkc" }]
  ]), mu = a("Squirrel", [
    ["path", { d: "M15.236 22a3 3 0 0 0-2.2-5", key: "21bitc" }],
    ["path", { d: "M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4", key: "oh0fg0" }],
    ["path", { d: "M18 13h.01", key: "9veqaj" }],
    [
      "path",
      {
        d: "M18 6a4 4 0 0 0-4 4 7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0 2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10",
        key: "980v8a"
      }
    ]
  ]), Lu = a("Stamp", [
    ["path", { d: "M5 22h14", key: "ehvnwv" }],
    [
      "path",
      {
        d: "M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z",
        key: "1sy9ra"
      }
    ],
    [
      "path",
      { d: "M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-3-3c-1.66 0-3 1-3 3s1 2 1 3.5V13", key: "cnxgux" }
    ]
  ]), xu = a("StarHalf", [
    [
      "path",
      {
        d: "M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2",
        key: "2ksp49"
      }
    ]
  ]), Cu = a("StarOff", [
    ["path", { d: "M8.34 8.34 2 9.27l5 4.87L5.82 21 12 17.77 18.18 21l-.59-3.43", key: "16m0ql" }],
    ["path", { d: "M18.42 12.76 22 9.27l-6.91-1L12 2l-1.44 2.91", key: "1vt8nq" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), wu = a("Star", [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s"
      }
    ]
  ]), fu = a("StepBack", [
    ["line", { x1: "18", x2: "18", y1: "20", y2: "4", key: "cun8e5" }],
    ["polygon", { points: "14,20 4,12 14,4", key: "ypakod" }]
  ]), Su = a("StepForward", [
    ["line", { x1: "6", x2: "6", y1: "4", y2: "20", key: "fy8qot" }],
    ["polygon", { points: "10,4 20,12 10,20", key: "1mc1pf" }]
  ]), Iu = a("Stethoscope", [
    ["path", { d: "M11 2v2", key: "1539x4" }],
    ["path", { d: "M5 2v2", key: "1yf1q8" }],
    ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
    ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
    ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
  ]), qu = a("Sticker", [
    [
      "path",
      { d: "M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z", key: "1wis1t" }
    ],
    ["path", { d: "M14 3v4a2 2 0 0 0 2 2h4", key: "36rjfy" }],
    ["path", { d: "M8 13h.01", key: "1sbv64" }],
    ["path", { d: "M16 13h.01", key: "wip0gl" }],
    ["path", { d: "M10 16s.8 1 2 1c1.3 0 2-1 2-1", key: "1vvgv3" }]
  ]), bu = a("StickyNote", [
    ["path", { d: "M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z", key: "qazsjp" }],
    ["path", { d: "M15 3v4a2 2 0 0 0 2 2h4", key: "40519r" }]
  ]), Au = a("Store", [
    ["path", { d: "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7", key: "ztvudi" }],
    ["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", key: "1b2hhj" }],
    ["path", { d: "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4", key: "2ebpfo" }],
    ["path", { d: "M2 7h20", key: "1fcdvo" }],
    [
      "path",
      {
        d: "M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",
        key: "6c3vgh"
      }
    ]
  ]), Hu = a("StretchHorizontal", [
    ["rect", { width: "20", height: "6", x: "2", y: "4", rx: "2", key: "qdearl" }],
    ["rect", { width: "20", height: "6", x: "2", y: "14", rx: "2", key: "1xrn6j" }]
  ]), Pu = a("StretchVertical", [
    ["rect", { width: "6", height: "20", x: "4", y: "2", rx: "2", key: "19qu7m" }],
    ["rect", { width: "6", height: "20", x: "14", y: "2", rx: "2", key: "24v0nk" }]
  ]), zu = a("Strikethrough", [
    ["path", { d: "M16 4H9a3 3 0 0 0-2.83 4", key: "43sutm" }],
    ["path", { d: "M14 12a4 4 0 0 1 0 8H6", key: "nlfj13" }],
    ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }]
  ]), Bu = a("Subscript", [
    ["path", { d: "m4 5 8 8", key: "1eunvl" }],
    ["path", { d: "m12 5-8 8", key: "1ah0jp" }],
    [
      "path",
      {
        d: "M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07",
        key: "e8ta8j"
      }
    ]
  ]), Fu = a("SunDim", [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 4h.01", key: "1ujb9j" }],
    ["path", { d: "M20 12h.01", key: "1ykeid" }],
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M4 12h.01", key: "158zrr" }],
    ["path", { d: "M17.657 6.343h.01", key: "31pqzk" }],
    ["path", { d: "M17.657 17.657h.01", key: "jehnf4" }],
    ["path", { d: "M6.343 17.657h.01", key: "gdk6ow" }],
    ["path", { d: "M6.343 6.343h.01", key: "1uurf0" }]
  ]), Vu = a("SunMedium", [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 3v1", key: "1asbbs" }],
    ["path", { d: "M12 20v1", key: "1wcdkc" }],
    ["path", { d: "M3 12h1", key: "lp3yf2" }],
    ["path", { d: "M20 12h1", key: "1vloll" }],
    ["path", { d: "m18.364 5.636-.707.707", key: "1hakh0" }],
    ["path", { d: "m6.343 17.657-.707.707", key: "18m9nf" }],
    ["path", { d: "m5.636 5.636.707.707", key: "1xv1c5" }],
    ["path", { d: "m17.657 17.657.707.707", key: "vl76zb" }]
  ]), Du = a("SunMoon", [
    ["path", { d: "M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4", key: "1fu5g2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.9 4.9 1.4 1.4", key: "b9915j" }],
    ["path", { d: "m17.7 17.7 1.4 1.4", key: "qc3ed3" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.3 17.7-1.4 1.4", key: "5gca6" }],
    ["path", { d: "m19.1 4.9-1.4 1.4", key: "wpu9u6" }]
  ]), Ru = a("SunSnow", [
    ["path", { d: "M10 21v-1", key: "1u8rkd" }],
    ["path", { d: "M10 4V3", key: "pkzwkn" }],
    ["path", { d: "M10 9a3 3 0 0 0 0 6", key: "gv75dk" }],
    ["path", { d: "m14 20 1.25-2.5L18 18", key: "1chtki" }],
    ["path", { d: "m14 4 1.25 2.5L18 6", key: "1b4wsy" }],
    ["path", { d: "m17 21-3-6 1.5-3H22", key: "o5qa3v" }],
    ["path", { d: "m17 3-3 6 1.5 3", key: "11697g" }],
    ["path", { d: "M2 12h1", key: "1uaihz" }],
    ["path", { d: "m20 10-1.5 2 1.5 2", key: "1swlpi" }],
    ["path", { d: "m3.64 18.36.7-.7", key: "105rm9" }],
    ["path", { d: "m4.34 6.34-.7-.7", key: "d3unjp" }]
  ]), ju = a("Sun", [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
  ]), Tu = a("Sunrise", [
    ["path", { d: "M12 2v8", key: "1q4o3n" }],
    ["path", { d: "m4.93 10.93 1.41 1.41", key: "2a7f42" }],
    ["path", { d: "M2 18h2", key: "j10viu" }],
    ["path", { d: "M20 18h2", key: "wocana" }],
    ["path", { d: "m19.07 10.93-1.41 1.41", key: "15zs5n" }],
    ["path", { d: "M22 22H2", key: "19qnx5" }],
    ["path", { d: "m8 6 4-4 4 4", key: "ybng9g" }],
    ["path", { d: "M16 18a4 4 0 0 0-8 0", key: "1lzouq" }]
  ]), Ou = a("Sunset", [
    ["path", { d: "M12 10V2", key: "16sf7g" }],
    ["path", { d: "m4.93 10.93 1.41 1.41", key: "2a7f42" }],
    ["path", { d: "M2 18h2", key: "j10viu" }],
    ["path", { d: "M20 18h2", key: "wocana" }],
    ["path", { d: "m19.07 10.93-1.41 1.41", key: "15zs5n" }],
    ["path", { d: "M22 22H2", key: "19qnx5" }],
    ["path", { d: "m16 6-4 4-4-4", key: "6wukr" }],
    ["path", { d: "M16 18a4 4 0 0 0-8 0", key: "1lzouq" }]
  ]), Uu = a("Superscript", [
    ["path", { d: "m4 19 8-8", key: "hr47gm" }],
    ["path", { d: "m12 19-8-8", key: "1dhhmo" }],
    [
      "path",
      {
        d: "M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06",
        key: "1dfcux"
      }
    ]
  ]), Gu = a("SwatchBook", [
    ["path", { d: "M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z", key: "1ldrpk" }],
    ["path", { d: "M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7", key: "11i5po" }],
    ["path", { d: "M 7 17h.01", key: "1euzgo" }],
    [
      "path",
      {
        d: "m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8",
        key: "o2gii7"
      }
    ]
  ]), Zu = a("SwissFranc", [
    ["path", { d: "M10 21V3h8", key: "br2l0g" }],
    ["path", { d: "M6 16h9", key: "2py0wn" }],
    ["path", { d: "M10 9.5h7", key: "13dmhz" }]
  ]), Wu = a("SwitchCamera", [
    ["path", { d: "M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5", key: "mtk2lu" }],
    ["path", { d: "M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5", key: "120jsl" }],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
    ["path", { d: "m18 22-3-3 3-3", key: "kgdoj7" }],
    ["path", { d: "m6 2 3 3-3 3", key: "1fnbkv" }]
  ]), Eu = a("Sword", [
    ["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5", key: "1hfsw2" }],
    ["line", { x1: "13", x2: "19", y1: "19", y2: "13", key: "1vrmhu" }],
    ["line", { x1: "16", x2: "20", y1: "16", y2: "20", key: "1bron3" }],
    ["line", { x1: "19", x2: "21", y1: "21", y2: "19", key: "13pww6" }]
  ]), Xu = a("Swords", [
    ["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5", key: "1hfsw2" }],
    ["line", { x1: "13", x2: "19", y1: "19", y2: "13", key: "1vrmhu" }],
    ["line", { x1: "16", x2: "20", y1: "16", y2: "20", key: "1bron3" }],
    ["line", { x1: "19", x2: "21", y1: "21", y2: "19", key: "13pww6" }],
    ["polyline", { points: "14.5 6.5 18 3 21 3 21 6 17.5 9.5", key: "hbey2j" }],
    ["line", { x1: "5", x2: "9", y1: "14", y2: "18", key: "1hf58s" }],
    ["line", { x1: "7", x2: "4", y1: "17", y2: "20", key: "pidxm4" }],
    ["line", { x1: "3", x2: "5", y1: "19", y2: "21", key: "1pehsh" }]
  ]), Nu = a("Syringe", [
    ["path", { d: "m18 2 4 4", key: "22kx64" }],
    ["path", { d: "m17 7 3-3", key: "1w1zoj" }],
    ["path", { d: "M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5", key: "1exhtz" }],
    ["path", { d: "m9 11 4 4", key: "rovt3i" }],
    ["path", { d: "m5 19-3 3", key: "59f2uf" }],
    ["path", { d: "m14 4 6 6", key: "yqp9t2" }]
  ]), Ku = a("Table2", [
    [
      "path",
      {
        d: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18",
        key: "gugj83"
      }
    ]
  ]), Ju = a("TableCellsMerge", [
    ["path", { d: "M12 21v-6", key: "lihzve" }],
    ["path", { d: "M12 9V3", key: "da5inc" }],
    ["path", { d: "M3 15h18", key: "5xshup" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
  ]), Qu = a("TableCellsSplit", [
    ["path", { d: "M12 15V9", key: "8c7uyn" }],
    ["path", { d: "M3 15h18", key: "5xshup" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
  ]), Yu = a("TableColumnsSplit", [
    ["path", { d: "M14 14v2", key: "w2a1xv" }],
    ["path", { d: "M14 20v2", key: "1lq872" }],
    ["path", { d: "M14 2v2", key: "6buw04" }],
    ["path", { d: "M14 8v2", key: "i67w9a" }],
    ["path", { d: "M2 15h8", key: "82wtch" }],
    ["path", { d: "M2 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H2", key: "up0l64" }],
    ["path", { d: "M2 9h8", key: "yelfik" }],
    ["path", { d: "M22 15h-4", key: "1es58f" }],
    ["path", { d: "M22 3h-2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2", key: "pdjoqf" }],
    ["path", { d: "M22 9h-4", key: "1luja7" }],
    ["path", { d: "M5 3v18", key: "14hmio" }]
  ]), _u = a("TableOfContents", [
    ["path", { d: "M16 12H3", key: "1a2rj7" }],
    ["path", { d: "M16 18H3", key: "12xzn7" }],
    ["path", { d: "M16 6H3", key: "1wxfjs" }],
    ["path", { d: "M21 12h.01", key: "msek7k" }],
    ["path", { d: "M21 18h.01", key: "1e8rq1" }],
    ["path", { d: "M21 6h.01", key: "1koanj" }]
  ]), $u = a("TableProperties", [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]), eM = a("TableRowsSplit", [
    ["path", { d: "M14 10h2", key: "1lstlu" }],
    ["path", { d: "M15 22v-8", key: "1fwwgm" }],
    ["path", { d: "M15 2v4", key: "1044rn" }],
    ["path", { d: "M2 10h2", key: "1r8dkt" }],
    ["path", { d: "M20 10h2", key: "1ug425" }],
    ["path", { d: "M3 19h18", key: "awlh7x" }],
    ["path", { d: "M3 22v-6a2 2 135 0 1 2-2h14a2 2 45 0 1 2 2v6", key: "ibqhof" }],
    ["path", { d: "M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2-2V2", key: "1uenja" }],
    ["path", { d: "M8 10h2", key: "66od0" }],
    ["path", { d: "M9 22v-8", key: "fmnu31" }],
    ["path", { d: "M9 2v4", key: "j1yeou" }]
  ]), aM = a("Table", [
    ["path", { d: "M12 3v18", key: "108xh3" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M3 15h18", key: "5xshup" }]
  ]), tM = a("TabletSmartphone", [
    ["rect", { width: "10", height: "14", x: "3", y: "8", rx: "2", key: "1vrsiq" }],
    ["path", { d: "M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4", key: "1j4zmg" }],
    ["path", { d: "M8 18h.01", key: "lrp35t" }]
  ]), cM = a("Tablet", [
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2", key: "76otgf" }],
    ["line", { x1: "12", x2: "12.01", y1: "18", y2: "18", key: "1dp563" }]
  ]), oM = a("Tablets", [
    ["circle", { cx: "7", cy: "7", r: "5", key: "x29byf" }],
    ["circle", { cx: "17", cy: "17", r: "5", key: "1op1d2" }],
    ["path", { d: "M12 17h10", key: "ls21zv" }],
    ["path", { d: "m3.46 10.54 7.08-7.08", key: "1rehiu" }]
  ]), hM = a("Tag", [
    [
      "path",
      {
        d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
        key: "vktsd0"
      }
    ],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
  ]), iM = a("Tags", [
    ["path", { d: "m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19", key: "1cbfv1" }],
    [
      "path",
      {
        d: "M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z",
        key: "135mg7"
      }
    ],
    ["circle", { cx: "6.5", cy: "9.5", r: ".5", fill: "currentColor", key: "5pm5xn" }]
  ]), dM = a("Tally1", [["path", { d: "M4 4v16", key: "6qkkli" }]]), rM = a("Tally2", [
    ["path", { d: "M4 4v16", key: "6qkkli" }],
    ["path", { d: "M9 4v16", key: "81ygyz" }]
  ]), nM = a("Tally3", [
    ["path", { d: "M4 4v16", key: "6qkkli" }],
    ["path", { d: "M9 4v16", key: "81ygyz" }],
    ["path", { d: "M14 4v16", key: "12vmem" }]
  ]), yM = a("Tally4", [
    ["path", { d: "M4 4v16", key: "6qkkli" }],
    ["path", { d: "M9 4v16", key: "81ygyz" }],
    ["path", { d: "M14 4v16", key: "12vmem" }],
    ["path", { d: "M19 4v16", key: "8ij5ei" }]
  ]), lM = a("Tally5", [
    ["path", { d: "M4 4v16", key: "6qkkli" }],
    ["path", { d: "M9 4v16", key: "81ygyz" }],
    ["path", { d: "M14 4v16", key: "12vmem" }],
    ["path", { d: "M19 4v16", key: "8ij5ei" }],
    ["path", { d: "M22 6 2 18", key: "h9moai" }]
  ]), kM = a("Tangent", [
    ["circle", { cx: "17", cy: "4", r: "2", key: "y5j2s2" }],
    ["path", { d: "M15.59 5.41 5.41 15.59", key: "l0vprr" }],
    ["circle", { cx: "4", cy: "17", r: "2", key: "9p4efm" }],
    ["path", { d: "M12 22s-4-9-1.5-11.5S22 12 22 12", key: "1twk4o" }]
  ]), pM = a("Target", [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]), sM = a("Telescope", [
    [
      "path",
      {
        d: "m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44",
        key: "k4qptu"
      }
    ],
    ["path", { d: "m13.56 11.747 4.332-.924", key: "19l80z" }],
    ["path", { d: "m16 21-3.105-6.21", key: "7oh9d" }],
    [
      "path",
      {
        d: "M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z",
        key: "m7xp4m"
      }
    ],
    ["path", { d: "m6.158 8.633 1.114 4.456", key: "74o979" }],
    ["path", { d: "m8 21 3.105-6.21", key: "1fvxut" }],
    ["circle", { cx: "12", cy: "13", r: "2", key: "1c1ljs" }]
  ]), uM = a("TentTree", [
    ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }],
    ["path", { d: "m14 5 3-3 3 3", key: "1sorif" }],
    ["path", { d: "m14 10 3-3 3 3", key: "1jyi9h" }],
    ["path", { d: "M17 14V2", key: "8ymqnk" }],
    ["path", { d: "M17 14H7l-5 8h20Z", key: "13ar7p" }],
    ["path", { d: "M8 14v8", key: "1ghmqk" }],
    ["path", { d: "m9 14 5 8", key: "13pgi6" }]
  ]), MM = a("Tent", [
    ["path", { d: "M3.5 21 14 3", key: "1szst5" }],
    ["path", { d: "M20.5 21 10 3", key: "1310c3" }],
    ["path", { d: "M15.5 21 12 15l-3.5 6", key: "1ddtfw" }],
    ["path", { d: "M2 21h20", key: "1nyx9w" }]
  ]), gM = a("Terminal", [
    ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
    ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
  ]), A2 = a("TestTubeDiagonal", [
    [
      "path",
      { d: "M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01a2.83 2.83 0 0 1 0-4L17 3", key: "1ub6xw" }
    ],
    ["path", { d: "m16 2 6 6", key: "1gw87d" }],
    ["path", { d: "M12 16H4", key: "1cjfip" }]
  ]), vM = a("TestTube", [
    ["path", { d: "M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5c-1.4 0-2.5-1.1-2.5-2.5V2", key: "125lnx" }],
    ["path", { d: "M8.5 2h7", key: "csnxdl" }],
    ["path", { d: "M14.5 16h-5", key: "1ox875" }]
  ]), mM = a("TestTubes", [
    ["path", { d: "M9 2v17.5A2.5 2.5 0 0 1 6.5 22A2.5 2.5 0 0 1 4 19.5V2", key: "1hjrqt" }],
    ["path", { d: "M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5a2.5 2.5 0 0 1-2.5-2.5V2", key: "16lc8n" }],
    ["path", { d: "M3 2h7", key: "7s29d5" }],
    ["path", { d: "M14 2h7", key: "7sicin" }],
    ["path", { d: "M9 16H4", key: "1bfye3" }],
    ["path", { d: "M20 16h-5", key: "ddnjpe" }]
  ]), LM = a("TextCursorInput", [
    ["path", { d: "M5 4h1a3 3 0 0 1 3 3 3 3 0 0 1 3-3h1", key: "18xjzo" }],
    ["path", { d: "M13 20h-1a3 3 0 0 1-3-3 3 3 0 0 1-3 3H5", key: "fj48gi" }],
    ["path", { d: "M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1", key: "1n9rhb" }],
    ["path", { d: "M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7", key: "13ksps" }],
    ["path", { d: "M9 7v10", key: "1vc8ob" }]
  ]), xM = a("TextCursor", [
    ["path", { d: "M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1", key: "uvaxm9" }],
    ["path", { d: "M7 22h1a4 4 0 0 0 4-4v-1", key: "11xy8d" }],
    ["path", { d: "M7 2h1a4 4 0 0 1 4 4v1", key: "1uw06m" }]
  ]), CM = a("TextQuote", [
    ["path", { d: "M17 6H3", key: "16j9eg" }],
    ["path", { d: "M21 12H8", key: "scolzb" }],
    ["path", { d: "M21 18H8", key: "1wfozv" }],
    ["path", { d: "M3 12v6", key: "fv4c87" }]
  ]), wM = a("TextSearch", [
    ["path", { d: "M21 6H3", key: "1jwq7v" }],
    ["path", { d: "M10 12H3", key: "1ulcyk" }],
    ["path", { d: "M10 18H3", key: "13769t" }],
    ["circle", { cx: "17", cy: "15", r: "3", key: "1upz2a" }],
    ["path", { d: "m21 19-1.9-1.9", key: "dwi7p8" }]
  ]), H2 = a("TextSelect", [
    ["path", { d: "M5 3a2 2 0 0 0-2 2", key: "y57alp" }],
    ["path", { d: "M19 3a2 2 0 0 1 2 2", key: "18rm91" }],
    ["path", { d: "M21 19a2 2 0 0 1-2 2", key: "1j7049" }],
    ["path", { d: "M5 21a2 2 0 0 1-2-2", key: "sbafld" }],
    ["path", { d: "M9 3h1", key: "1yesri" }],
    ["path", { d: "M9 21h1", key: "15o7lz" }],
    ["path", { d: "M14 3h1", key: "1ec4yj" }],
    ["path", { d: "M14 21h1", key: "v9vybs" }],
    ["path", { d: "M3 9v1", key: "1r0deq" }],
    ["path", { d: "M21 9v1", key: "mxsmne" }],
    ["path", { d: "M3 14v1", key: "vnatye" }],
    ["path", { d: "M21 14v1", key: "169vum" }],
    ["line", { x1: "7", x2: "15", y1: "8", y2: "8", key: "1758g8" }],
    ["line", { x1: "7", x2: "17", y1: "12", y2: "12", key: "197423" }],
    ["line", { x1: "7", x2: "13", y1: "16", y2: "16", key: "37cgm6" }]
  ]), fM = a("Text", [
    ["path", { d: "M17 6.1H3", key: "wptmhv" }],
    ["path", { d: "M21 12.1H3", key: "1j38uz" }],
    ["path", { d: "M15.1 18H3", key: "1nb16a" }]
  ]), SM = a("Theater", [
    ["path", { d: "M2 10s3-3 3-8", key: "3xiif0" }],
    ["path", { d: "M22 10s-3-3-3-8", key: "ioaa5q" }],
    ["path", { d: "M10 2c0 4.4-3.6 8-8 8", key: "16fkpi" }],
    ["path", { d: "M14 2c0 4.4 3.6 8 8 8", key: "b9eulq" }],
    ["path", { d: "M2 10s2 2 2 5", key: "1au1lb" }],
    ["path", { d: "M22 10s-2 2-2 5", key: "qi2y5e" }],
    ["path", { d: "M8 15h8", key: "45n4r" }],
    ["path", { d: "M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1", key: "1vsc2m" }],
    ["path", { d: "M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1", key: "hrha4u" }]
  ]), IM = a("ThermometerSnowflake", [
    ["path", { d: "m10 20-1.25-2.5L6 18", key: "18frcb" }],
    ["path", { d: "M10 4 8.75 6.5 6 6", key: "7mghy3" }],
    ["path", { d: "M10.585 15H10", key: "4nqulp" }],
    ["path", { d: "M2 12h6.5L10 9", key: "kv9z4n" }],
    ["path", { d: "M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z", key: "yu0u2z" }],
    ["path", { d: "m4 10 1.5 2L4 14", key: "k9enpj" }],
    ["path", { d: "m7 21 3-6-1.5-3", key: "j8hb9u" }],
    ["path", { d: "m7 3 3 6h2", key: "1bbqgq" }]
  ]), qM = a("ThermometerSun", [
    ["path", { d: "M12 9a4 4 0 0 0-2 7.5", key: "1jvsq6" }],
    ["path", { d: "M12 3v2", key: "1w22ol" }],
    ["path", { d: "m6.6 18.4-1.4 1.4", key: "w2yidj" }],
    ["path", { d: "M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "iof6y5" }],
    ["path", { d: "M4 13H2", key: "118le4" }],
    ["path", { d: "M6.34 7.34 4.93 5.93", key: "1brd51" }]
  ]), bM = a("Thermometer", [
    ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
  ]), AM = a("ThumbsDown", [
    ["path", { d: "M17 14V2", key: "8ymqnk" }],
    [
      "path",
      {
        d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z",
        key: "m61m77"
      }
    ]
  ]), HM = a("ThumbsUp", [
    ["path", { d: "M7 10v12", key: "1qc93n" }],
    [
      "path",
      {
        d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
        key: "emmmcr"
      }
    ]
  ]), PM = a("TicketCheck", [
    [
      "path",
      {
        d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
        key: "qn84l0"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]), zM = a("TicketMinus", [
    [
      "path",
      {
        d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
        key: "qn84l0"
      }
    ],
    ["path", { d: "M9 12h6", key: "1c52cq" }]
  ]), BM = a("TicketPercent", [
    [
      "path",
      {
        d: "M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
        key: "1l48ns"
      }
    ],
    ["path", { d: "M9 9h.01", key: "1q5me6" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "M15 15h.01", key: "lqbp3k" }]
  ]), FM = a("TicketPlus", [
    [
      "path",
      {
        d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
        key: "qn84l0"
      }
    ],
    ["path", { d: "M9 12h6", key: "1c52cq" }],
    ["path", { d: "M12 9v6", key: "199k2o" }]
  ]), VM = a("TicketSlash", [
    [
      "path",
      {
        d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
        key: "qn84l0"
      }
    ],
    ["path", { d: "m9.5 14.5 5-5", key: "qviqfa" }]
  ]), DM = a("TicketX", [
    [
      "path",
      {
        d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
        key: "qn84l0"
      }
    ],
    ["path", { d: "m9.5 14.5 5-5", key: "qviqfa" }],
    ["path", { d: "m9.5 9.5 5 5", key: "18nt4w" }]
  ]), RM = a("Ticket", [
    [
      "path",
      {
        d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
        key: "qn84l0"
      }
    ],
    ["path", { d: "M13 5v2", key: "dyzc3o" }],
    ["path", { d: "M13 17v2", key: "1ont0d" }],
    ["path", { d: "M13 11v2", key: "1wjjxi" }]
  ]), jM = a("TicketsPlane", [
    ["path", { d: "M10.5 17h1.227a2 2 0 0 0 1.345-.52L18 12", key: "16muxl" }],
    ["path", { d: "m12 13.5 3.75.5", key: "1i9qhk" }],
    ["path", { d: "m4.5 8 10.58-5.06a1 1 0 0 1 1.342.488L18.5 8", key: "12lg5p" }],
    ["path", { d: "M6 10V8", key: "1y41hn" }],
    ["path", { d: "M6 14v1", key: "cao2tf" }],
    ["path", { d: "M6 19v2", key: "1loha6" }],
    ["rect", { x: "2", y: "8", width: "20", height: "13", rx: "2", key: "p3bz5l" }]
  ]), TM = a("Tickets", [
    ["path", { d: "m4.5 8 10.58-5.06a1 1 0 0 1 1.342.488L18.5 8", key: "12lg5p" }],
    ["path", { d: "M6 10V8", key: "1y41hn" }],
    ["path", { d: "M6 14v1", key: "cao2tf" }],
    ["path", { d: "M6 19v2", key: "1loha6" }],
    ["rect", { x: "2", y: "8", width: "20", height: "13", rx: "2", key: "p3bz5l" }]
  ]), OM = a("TimerOff", [
    ["path", { d: "M10 2h4", key: "n1abiw" }],
    ["path", { d: "M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7", key: "10he05" }],
    ["path", { d: "M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2", key: "15f7sh" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M12 12v-2", key: "fwoke6" }]
  ]), UM = a("TimerReset", [
    ["path", { d: "M10 2h4", key: "n1abiw" }],
    ["path", { d: "M12 14v-4", key: "1evpnu" }],
    ["path", { d: "M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6", key: "1ts96g" }],
    ["path", { d: "M9 17H4v5", key: "8t5av" }]
  ]), GM = a("Timer", [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]), ZM = a("ToggleLeft", [
    ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "6", ry: "6", key: "f2vt7d" }],
    ["circle", { cx: "8", cy: "12", r: "2", key: "1nvbw3" }]
  ]), WM = a("ToggleRight", [
    ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "6", ry: "6", key: "f2vt7d" }],
    ["circle", { cx: "16", cy: "12", r: "2", key: "4ma0v8" }]
  ]), EM = a("Toilet", [
    [
      "path",
      {
        d: "M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.598a.5.5 0 0 0-.424.765l1.544 2.47a.5.5 0 0 1-.424.765H5.402a.5.5 0 0 1-.424-.765L7 18",
        key: "kc4kqr"
      }
    ],
    ["path", { d: "M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8", key: "1tqs57" }]
  ]), XM = a("Tornado", [
    ["path", { d: "M21 4H3", key: "1hwok0" }],
    ["path", { d: "M18 8H6", key: "41n648" }],
    ["path", { d: "M19 12H9", key: "1g4lpz" }],
    ["path", { d: "M16 16h-6", key: "1j5d54" }],
    ["path", { d: "M11 20H9", key: "39obr8" }]
  ]), NM = a("Torus", [
    ["ellipse", { cx: "12", cy: "11", rx: "3", ry: "2", key: "1b2qxu" }],
    ["ellipse", { cx: "12", cy: "12.5", rx: "10", ry: "8.5", key: "h8emeu" }]
  ]), KM = a("TouchpadOff", [
    ["path", { d: "M4 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16", key: "lnt0bk" }],
    ["path", { d: "M2 14h12", key: "d8icqz" }],
    ["path", { d: "M22 14h-2", key: "jrx26d" }],
    ["path", { d: "M12 20v-6", key: "1rm09r" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    ["path", { d: "M22 16V6a2 2 0 0 0-2-2H10", key: "11y8e4" }]
  ]), JM = a("Touchpad", [
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
    ["path", { d: "M2 14h20", key: "myj16y" }],
    ["path", { d: "M12 20v-6", key: "1rm09r" }]
  ]), QM = a("TowerControl", [
    [
      "path",
      { d: "M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z", key: "1pledb" }
    ],
    ["path", { d: "M8 13v9", key: "hmv0ci" }],
    ["path", { d: "M16 22v-9", key: "ylnf1u" }],
    ["path", { d: "m9 6 1 7", key: "dpdgam" }],
    ["path", { d: "m15 6-1 7", key: "ls7zgu" }],
    ["path", { d: "M12 6V2", key: "1pj48d" }],
    ["path", { d: "M13 2h-2", key: "mj6ths" }]
  ]), YM = a("ToyBrick", [
    ["rect", { width: "18", height: "12", x: "3", y: "8", rx: "1", key: "158fvp" }],
    ["path", { d: "M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3", key: "s0042v" }],
    ["path", { d: "M19 8V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3", key: "9wmeh2" }]
  ]), _M = a("Tractor", [
    ["path", { d: "m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20", key: "she1j9" }],
    ["path", { d: "M16 18h-5", key: "bq60fd" }],
    ["path", { d: "M18 5a1 1 0 0 0-1 1v5.573", key: "1kv8ia" }],
    ["path", { d: "M3 4h8.129a1 1 0 0 1 .99.863L13 11.246", key: "1q1ert" }],
    ["path", { d: "M4 11V4", key: "9ft8pt" }],
    ["path", { d: "M7 15h.01", key: "k5ht0j" }],
    ["path", { d: "M8 10.1V4", key: "1jgyzo" }],
    ["circle", { cx: "18", cy: "18", r: "2", key: "1emm8v" }],
    ["circle", { cx: "7", cy: "15", r: "5", key: "ddtuc" }]
  ]), $M = a("TrafficCone", [
    ["path", { d: "M9.3 6.2a4.55 4.55 0 0 0 5.4 0", key: "flyxqv" }],
    ["path", { d: "M7.9 10.7c.9.8 2.4 1.3 4.1 1.3s3.2-.5 4.1-1.3", key: "1nlxxg" }],
    [
      "path",
      {
        d: "M13.9 3.5a1.93 1.93 0 0 0-3.8-.1l-3 10c-.1.2-.1.4-.1.6 0 1.7 2.2 3 5 3s5-1.3 5-3c0-.2 0-.4-.1-.5Z",
        key: "vz7x1l"
      }
    ],
    [
      "path",
      {
        d: "m7.5 12.2-4.7 2.7c-.5.3-.8.7-.8 1.1s.3.8.8 1.1l7.6 4.5c.9.5 2.1.5 3 0l7.6-4.5c.7-.3 1-.7 1-1.1s-.3-.8-.8-1.1l-4.7-2.8",
        key: "1xfzlw"
      }
    ]
  ]), e9 = a("TrainFrontTunnel", [
    ["path", { d: "M2 22V12a10 10 0 1 1 20 0v10", key: "o0fyp0" }],
    ["path", { d: "M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8", key: "m8q3n9" }],
    ["path", { d: "M10 15h.01", key: "44in9x" }],
    ["path", { d: "M14 15h.01", key: "5mohn5" }],
    ["path", { d: "M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z", key: "hckbmu" }],
    ["path", { d: "m9 19-2 3", key: "iij7hm" }],
    ["path", { d: "m15 19 2 3", key: "npx8sa" }]
  ]), a9 = a("TrainFront", [
    ["path", { d: "M8 3.1V7a4 4 0 0 0 8 0V3.1", key: "1v71zp" }],
    ["path", { d: "m9 15-1-1", key: "1yrq24" }],
    ["path", { d: "m15 15 1-1", key: "1t0d6s" }],
    ["path", { d: "M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z", key: "1p0hjs" }],
    ["path", { d: "m8 19-2 3", key: "13i0xs" }],
    ["path", { d: "m16 19 2 3", key: "xo31yx" }]
  ]), t9 = a("TrainTrack", [
    ["path", { d: "M2 17 17 2", key: "18b09t" }],
    ["path", { d: "m2 14 8 8", key: "1gv9hu" }],
    ["path", { d: "m5 11 8 8", key: "189pqp" }],
    ["path", { d: "m8 8 8 8", key: "1imecy" }],
    ["path", { d: "m11 5 8 8", key: "ummqn6" }],
    ["path", { d: "m14 2 8 8", key: "1vk7dn" }],
    ["path", { d: "M7 22 22 7", key: "15mb1i" }]
  ]), P2 = a("TramFront", [
    ["rect", { width: "16", height: "16", x: "4", y: "3", rx: "2", key: "1wxw4b" }],
    ["path", { d: "M4 11h16", key: "mpoxn0" }],
    ["path", { d: "M12 3v8", key: "1h2ygw" }],
    ["path", { d: "m8 19-2 3", key: "13i0xs" }],
    ["path", { d: "m18 22-2-3", key: "1p0ohu" }],
    ["path", { d: "M8 15h.01", key: "a7atzg" }],
    ["path", { d: "M16 15h.01", key: "rnfrdf" }]
  ]), c9 = a("Trash2", [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
    ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
    ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
  ]), o9 = a("Trash", [
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
    ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }]
  ]), h9 = a("TreeDeciduous", [
    [
      "path",
      {
        d: "M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z",
        key: "oadzkq"
      }
    ],
    ["path", { d: "M12 19v3", key: "npa21l" }]
  ]), z2 = a("TreePalm", [
    ["path", { d: "M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4", key: "foxbe7" }],
    [
      "path",
      { d: "M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3", key: "18arnh" }
    ],
    [
      "path",
      {
        d: "M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35",
        key: "ywahnh"
      }
    ],
    ["path", { d: "M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14", key: "ft0feo" }]
  ]), i9 = a("TreePine", [
    [
      "path",
      {
        d: "m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",
        key: "cpyugq"
      }
    ],
    ["path", { d: "M12 22v-3", key: "kmzjlo" }]
  ]), d9 = a("Trees", [
    ["path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z", key: "1l6gj6" }],
    ["path", { d: "M7 16v6", key: "1a82de" }],
    ["path", { d: "M13 19v3", key: "13sx9i" }],
    [
      "path",
      {
        d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",
        key: "1sj9kv"
      }
    ]
  ]), r9 = a("Trello", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["rect", { width: "3", height: "9", x: "7", y: "7", key: "14n3xi" }],
    ["rect", { width: "3", height: "5", x: "14", y: "7", key: "s4azjd" }]
  ]), n9 = a("TrendingDown", [
    ["polyline", { points: "22 17 13.5 8.5 8.5 13.5 2 7", key: "1r2t7k" }],
    ["polyline", { points: "16 17 22 17 22 11", key: "11uiuu" }]
  ]), y9 = a("TrendingUpDown", [
    ["path", { d: "M14.828 14.828 21 21", key: "ar5fw7" }],
    ["path", { d: "M21 16v5h-5", key: "1ck2sf" }],
    ["path", { d: "m21 3-9 9-4-4-6 6", key: "1h02xo" }],
    ["path", { d: "M21 8V3h-5", key: "1qoq8a" }]
  ]), l9 = a("TrendingUp", [
    ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
    ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
  ]), B2 = a("TriangleAlert", [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ]), k9 = a("TriangleRight", [
    [
      "path",
      {
        d: "M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z",
        key: "183wce"
      }
    ]
  ]), p9 = a("Triangle", [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]), s9 = a("Trophy", [
    ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
    ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
    ["path", { d: "M4 22h16", key: "57wxv0" }],
    ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
    ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
    ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
  ]), u9 = a("Truck", [
    ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
    ["path", { d: "M15 18H9", key: "1lyqi6" }],
    [
      "path",
      {
        d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
        key: "lysw3i"
      }
    ],
    ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
    ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
  ]), M9 = a("Turtle", [
    [
      "path",
      {
        d: "m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4h4Z",
        key: "1lbbv7"
      }
    ],
    ["path", { d: "M4.82 7.9 8 10", key: "m9wose" }],
    ["path", { d: "M15.18 7.9 12 10", key: "p8dp2u" }],
    ["path", { d: "M16.93 10H20a2 2 0 0 1 0 4H2", key: "12nsm7" }]
  ]), g9 = a("TvMinimalPlay", [
    [
      "path",
      {
        d: "M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z",
        key: "1pctta"
      }
    ],
    ["path", { d: "M7 21h10", key: "1b0cd5" }],
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }]
  ]), F2 = a("TvMinimal", [
    ["path", { d: "M7 21h10", key: "1b0cd5" }],
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }]
  ]), v9 = a("Tv", [
    ["rect", { width: "20", height: "15", x: "2", y: "7", rx: "2", ry: "2", key: "10ag99" }],
    ["polyline", { points: "17 2 12 7 7 2", key: "11pgbg" }]
  ]), m9 = a("Twitch", [
    ["path", { d: "M21 2H3v16h5v4l4-4h5l4-4V2zm-10 9V7m5 4V7", key: "c0yzno" }]
  ]), L9 = a("Twitter", [
    [
      "path",
      {
        d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
        key: "pff0z6"
      }
    ]
  ]), x9 = a("TypeOutline", [
    [
      "path",
      {
        d: "M14 16.5a.5.5 0 0 0 .5.5h.5a2 2 0 0 1 0 4H9a2 2 0 0 1 0-4h.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V8a2 2 0 0 1-4 0V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5Z",
        key: "1reda3"
      }
    ]
  ]), C9 = a("Type", [
    ["polyline", { points: "4 7 4 4 20 4 20 7", key: "1nosan" }],
    ["line", { x1: "9", x2: "15", y1: "20", y2: "20", key: "swin9y" }],
    ["line", { x1: "12", x2: "12", y1: "4", y2: "20", key: "1tx1rr" }]
  ]), w9 = a("UmbrellaOff", [
    ["path", { d: "M12 2v1", key: "11qlp1" }],
    ["path", { d: "M15.5 21a1.85 1.85 0 0 1-3.5-1v-8H2a10 10 0 0 1 3.428-6.575", key: "eki10q" }],
    ["path", { d: "M17.5 12H22A10 10 0 0 0 9.004 3.455", key: "n2ayka" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), f9 = a("Umbrella", [
    ["path", { d: "M22 12a10.06 10.06 1 0 0-20 0Z", key: "1teyop" }],
    ["path", { d: "M12 12v8a2 2 0 0 0 4 0", key: "ulpmoc" }],
    ["path", { d: "M12 2v1", key: "11qlp1" }]
  ]), S9 = a("Underline", [
    ["path", { d: "M6 4v6a6 6 0 0 0 12 0V4", key: "9kb039" }],
    ["line", { x1: "4", x2: "20", y1: "20", y2: "20", key: "nun2al" }]
  ]), I9 = a("Undo2", [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]), q9 = a("UndoDot", [
    ["path", { d: "M21 17a9 9 0 0 0-15-6.7L3 13", key: "8mp6z9" }],
    ["path", { d: "M3 7v6h6", key: "1v2h90" }],
    ["circle", { cx: "12", cy: "17", r: "1", key: "1ixnty" }]
  ]), b9 = a("Undo", [
    ["path", { d: "M3 7v6h6", key: "1v2h90" }],
    ["path", { d: "M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13", key: "1r6uu6" }]
  ]), A9 = a("UnfoldHorizontal", [
    ["path", { d: "M16 12h6", key: "15xry1" }],
    ["path", { d: "M8 12H2", key: "1jqql6" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 8v2", key: "1woqiv" }],
    ["path", { d: "M12 14v2", key: "8jcxud" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m19 15 3-3-3-3", key: "wjy7rq" }],
    ["path", { d: "m5 9-3 3 3 3", key: "j64kie" }]
  ]), H9 = a("UnfoldVertical", [
    ["path", { d: "M12 22v-6", key: "6o8u61" }],
    ["path", { d: "M12 8V2", key: "1wkif3" }],
    ["path", { d: "M4 12H2", key: "rhcxmi" }],
    ["path", { d: "M10 12H8", key: "s88cx1" }],
    ["path", { d: "M16 12h-2", key: "10asgb" }],
    ["path", { d: "M22 12h-2", key: "14jgyd" }],
    ["path", { d: "m15 19-3 3-3-3", key: "11eu04" }],
    ["path", { d: "m15 5-3-3-3 3", key: "itvq4r" }]
  ]), P9 = a("Ungroup", [
    ["rect", { width: "8", height: "6", x: "5", y: "4", rx: "1", key: "nzclkv" }],
    ["rect", { width: "8", height: "6", x: "11", y: "14", rx: "1", key: "4tytwb" }]
  ]), V2 = a("University", [
    ["circle", { cx: "12", cy: "10", r: "1", key: "1gnqs8" }],
    ["path", { d: "M22 20V8h-4l-6-4-6 4H2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2", key: "1qj5sn" }],
    ["path", { d: "M6 17v.01", key: "roodi6" }],
    ["path", { d: "M6 13v.01", key: "67c122" }],
    ["path", { d: "M18 17v.01", key: "12ktxm" }],
    ["path", { d: "M18 13v.01", key: "tn1rt1" }],
    ["path", { d: "M14 22v-5a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5", key: "11g7fi" }]
  ]), z9 = a("Unlink2", [
    ["path", { d: "M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2", key: "1re2ne" }]
  ]), B9 = a("Unlink", [
    [
      "path",
      {
        d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71",
        key: "yqzxt4"
      }
    ],
    [
      "path",
      {
        d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71",
        key: "4qinb0"
      }
    ],
    ["line", { x1: "8", x2: "8", y1: "2", y2: "5", key: "1041cp" }],
    ["line", { x1: "2", x2: "5", y1: "8", y2: "8", key: "14m1p5" }],
    ["line", { x1: "16", x2: "16", y1: "19", y2: "22", key: "rzdirn" }],
    ["line", { x1: "19", x2: "22", y1: "16", y2: "16", key: "ox905f" }]
  ]), F9 = a("Unplug", [
    ["path", { d: "m19 5 3-3", key: "yk6iyv" }],
    ["path", { d: "m2 22 3-3", key: "19mgm9" }],
    [
      "path",
      { d: "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z", key: "goz73y" }
    ],
    ["path", { d: "M7.5 13.5 10 11", key: "7xgeeb" }],
    ["path", { d: "M10.5 16.5 13 14", key: "10btkg" }],
    [
      "path",
      { d: "m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z", key: "1snsnr" }
    ]
  ]), V9 = a("Upload", [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
    ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
  ]), D9 = a("Usb", [
    ["circle", { cx: "10", cy: "7", r: "1", key: "dypaad" }],
    ["circle", { cx: "4", cy: "20", r: "1", key: "22iqad" }],
    ["path", { d: "M4.7 19.3 19 5", key: "1enqfc" }],
    ["path", { d: "m21 3-3 1 2 2Z", key: "d3ov82" }],
    ["path", { d: "M9.26 7.68 5 12l2 5", key: "1esawj" }],
    ["path", { d: "m10 14 5 2 3.5-3.5", key: "v8oal5" }],
    ["path", { d: "m18 12 1-1 1 1-1 1Z", key: "1bh22v" }]
  ]), R9 = a("UserCheck", [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["polyline", { points: "16 11 18 13 22 9", key: "1pwet4" }]
  ]), j9 = a("UserCog", [
    ["circle", { cx: "18", cy: "15", r: "3", key: "gjjjvw" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["path", { d: "M10 15H6a4 4 0 0 0-4 4v2", key: "1nfge6" }],
    ["path", { d: "m21.7 16.4-.9-.3", key: "12j9ji" }],
    ["path", { d: "m15.2 13.9-.9-.3", key: "1fdjdi" }],
    ["path", { d: "m16.6 18.7.3-.9", key: "heedtr" }],
    ["path", { d: "m19.1 12.2.3-.9", key: "1af3ki" }],
    ["path", { d: "m19.6 18.7-.4-1", key: "1x9vze" }],
    ["path", { d: "m16.8 12.3-.4-1", key: "vqeiwj" }],
    ["path", { d: "m14.3 16.6 1-.4", key: "1qlj63" }],
    ["path", { d: "m20.7 13.8 1-.4", key: "1v5t8k" }]
  ]), T9 = a("UserMinus", [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
  ]), O9 = a("UserPen", [
    ["path", { d: "M11.5 15H7a4 4 0 0 0-4 4v2", key: "15lzij" }],
    [
      "path",
      {
        d: "M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
        key: "1817ys"
      }
    ],
    ["circle", { cx: "10", cy: "7", r: "4", key: "e45bow" }]
  ]), U9 = a("UserPlus", [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
    ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
  ]), D2 = a("UserRoundCheck", [
    ["path", { d: "M2 21a8 8 0 0 1 13.292-6", key: "bjp14o" }],
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
    ["path", { d: "m16 19 2 2 4-4", key: "1b14m6" }]
  ]), R2 = a("UserRoundCog", [
    ["path", { d: "M2 21a8 8 0 0 1 10.434-7.62", key: "1yezr2" }],
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["path", { d: "m19.5 14.3-.4.9", key: "1eb35c" }],
    ["path", { d: "m16.9 20.8-.4.9", key: "dfjc4z" }],
    ["path", { d: "m21.7 19.5-.9-.4", key: "q4dx6b" }],
    ["path", { d: "m15.2 16.9-.9-.4", key: "1r0w5f" }],
    ["path", { d: "m21.7 16.5-.9.4", key: "1knoei" }],
    ["path", { d: "m15.2 19.1-.9.4", key: "j188fs" }],
    ["path", { d: "m19.5 21.7-.4-.9", key: "1tonu5" }],
    ["path", { d: "m16.9 15.2-.4-.9", key: "699xu" }]
  ]), j2 = a("UserRoundMinus", [
    ["path", { d: "M2 21a8 8 0 0 1 13.292-6", key: "bjp14o" }],
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
    ["path", { d: "M22 19h-6", key: "vcuq98" }]
  ]), G9 = a("UserRoundPen", [
    ["path", { d: "M2 21a8 8 0 0 1 10.821-7.487", key: "1c8h7z" }],
    [
      "path",
      {
        d: "M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
        key: "1817ys"
      }
    ],
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }]
  ]), T2 = a("UserRoundPlus", [
    ["path", { d: "M2 21a8 8 0 0 1 13.292-6", key: "bjp14o" }],
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
    ["path", { d: "M19 16v6", key: "tddt3s" }],
    ["path", { d: "M22 19h-6", key: "vcuq98" }]
  ]), Z9 = a("UserRoundSearch", [
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
    ["path", { d: "M2 21a8 8 0 0 1 10.434-7.62", key: "1yezr2" }],
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["path", { d: "m22 22-1.9-1.9", key: "1e5ubv" }]
  ]), O2 = a("UserRoundX", [
    ["path", { d: "M2 21a8 8 0 0 1 11.873-7", key: "74fkxq" }],
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
    ["path", { d: "m17 17 5 5", key: "p7ous7" }],
    ["path", { d: "m22 17-5 5", key: "gqnmv0" }]
  ]), U2 = a("UserRound", [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ]), W9 = a("UserSearch", [
    ["circle", { cx: "10", cy: "7", r: "4", key: "e45bow" }],
    ["path", { d: "M10.3 15H7a4 4 0 0 0-4 4v2", key: "3bnktk" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["path", { d: "m21 21-1.9-1.9", key: "1g2n9r" }]
  ]), E9 = a("UserX", [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
    ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
  ]), X9 = a("User", [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]), G2 = a("UsersRound", [
    ["path", { d: "M18 21a8 8 0 0 0-16 0", key: "3ypg7q" }],
    ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }],
    ["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3", key: "10s06x" }]
  ]), N9 = a("Users", [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]
  ]), Z2 = a("UtensilsCrossed", [
    ["path", { d: "m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8", key: "n7qcjb" }],
    [
      "path",
      { d: "M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7", key: "d0u48b" }
    ],
    ["path", { d: "m2.1 21.8 6.4-6.3", key: "yn04lh" }],
    ["path", { d: "m19 5-7 7", key: "194lzd" }]
  ]), W2 = a("Utensils", [
    ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }],
    ["path", { d: "M7 2v20", key: "1473qp" }],
    ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7", key: "j28e5" }]
  ]), K9 = a("UtilityPole", [
    ["path", { d: "M12 2v20", key: "t6zp3m" }],
    ["path", { d: "M2 5h20", key: "1fs1ex" }],
    ["path", { d: "M3 3v2", key: "9imdir" }],
    ["path", { d: "M7 3v2", key: "n0os7" }],
    ["path", { d: "M17 3v2", key: "1l2re6" }],
    ["path", { d: "M21 3v2", key: "1duuac" }],
    ["path", { d: "m19 5-7 7-7-7", key: "133zxf" }]
  ]), J9 = a("Variable", [
    ["path", { d: "M8 21s-4-3-4-9 4-9 4-9", key: "uto9ud" }],
    ["path", { d: "M16 3s4 3 4 9-4 9-4 9", key: "4w2vsq" }],
    ["line", { x1: "15", x2: "9", y1: "9", y2: "15", key: "f7djnv" }],
    ["line", { x1: "9", x2: "15", y1: "9", y2: "15", key: "1shsy8" }]
  ]), Q9 = a("Vault", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }],
    ["path", { d: "m7.9 7.9 2.7 2.7", key: "hpeyl3" }],
    ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }],
    ["path", { d: "m13.4 10.6 2.7-2.7", key: "264c1n" }],
    ["circle", { cx: "7.5", cy: "16.5", r: ".5", fill: "currentColor", key: "nkw3mc" }],
    ["path", { d: "m7.9 16.1 2.7-2.7", key: "p81g5e" }],
    ["circle", { cx: "16.5", cy: "16.5", r: ".5", fill: "currentColor", key: "fubopw" }],
    ["path", { d: "m13.4 13.4 2.7 2.7", key: "abhel3" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]), Y9 = a("Vegan", [
    ["path", { d: "M16 8q6 0 6-6-6 0-6 6", key: "qsyyc4" }],
    ["path", { d: "M17.41 3.59a10 10 0 1 0 3 3", key: "41m9h7" }],
    ["path", { d: "M2 2a26.6 26.6 0 0 1 10 20c.9-6.82 1.5-9.5 4-14", key: "qiv7li" }]
  ]), _9 = a("VenetianMask", [
    ["path", { d: "M18 11c-1.5 0-2.5.5-3 2", key: "1fod00" }],
    [
      "path",
      {
        d: "M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z",
        key: "d70hit"
      }
    ],
    ["path", { d: "M6 11c1.5 0 2.5.5 3 2", key: "136fht" }]
  ]), $9 = a("VibrateOff", [
    ["path", { d: "m2 8 2 2-2 2 2 2-2 2", key: "sv1b1" }],
    ["path", { d: "m22 8-2 2 2 2-2 2 2 2", key: "101i4y" }],
    ["path", { d: "M8 8v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2", key: "1hbad5" }],
    ["path", { d: "M16 10.34V6c0-.55-.45-1-1-1h-4.34", key: "1x5tf0" }],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), eg = a("Vibrate", [
    ["path", { d: "m2 8 2 2-2 2 2 2-2 2", key: "sv1b1" }],
    ["path", { d: "m22 8-2 2 2 2-2 2 2 2", key: "101i4y" }],
    ["rect", { width: "8", height: "14", x: "8", y: "5", rx: "1", key: "1oyrl4" }]
  ]), ag = a("VideoOff", [
    [
      "path",
      { d: "M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196", key: "w8jjjt" }
    ],
    ["path", { d: "M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2", key: "1xawa7" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), tg = a("Video", [
    [
      "path",
      {
        d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
        key: "ftymec"
      }
    ],
    ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
  ]), cg = a("Videotape", [
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
    ["path", { d: "M2 8h20", key: "d11cs7" }],
    ["circle", { cx: "8", cy: "14", r: "2", key: "1k2qr5" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["circle", { cx: "16", cy: "14", r: "2", key: "14k7lr" }]
  ]), og = a("View", [
    ["path", { d: "M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2", key: "mrq65r" }],
    ["path", { d: "M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2", key: "be3xqs" }],
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    [
      "path",
      {
        d: "M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0",
        key: "11ak4c"
      }
    ]
  ]), hg = a("Voicemail", [
    ["circle", { cx: "6", cy: "12", r: "4", key: "1ehtga" }],
    ["circle", { cx: "18", cy: "12", r: "4", key: "4vafl8" }],
    ["line", { x1: "6", x2: "18", y1: "16", y2: "16", key: "pmt8us" }]
  ]), ig = a("Volleyball", [
    ["path", { d: "M11.1 7.1a16.55 16.55 0 0 1 10.9 4", key: "2880wi" }],
    ["path", { d: "M12 12a12.6 12.6 0 0 1-8.7 5", key: "113sja" }],
    ["path", { d: "M16.8 13.6a16.55 16.55 0 0 1-9 7.5", key: "1qmsgl" }],
    ["path", { d: "M20.7 17a12.8 12.8 0 0 0-8.7-5 13.3 13.3 0 0 1 0-10", key: "1bmeqp" }],
    ["path", { d: "M6.3 3.8a16.55 16.55 0 0 0 1.9 11.5", key: "iekzv9" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]), dg = a("Volume1", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }]
  ]), rg = a("Volume2", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
  ]), ng = a("VolumeOff", [
    ["path", { d: "M16 9a5 5 0 0 1 .95 2.293", key: "1fgyg8" }],
    ["path", { d: "M19.364 5.636a9 9 0 0 1 1.889 9.96", key: "l3zxae" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }],
    [
      "path",
      {
        d: "m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11",
        key: "1gbwow"
      }
    ],
    ["path", { d: "M9.828 4.172A.686.686 0 0 1 11 4.657v.686", key: "s2je0y" }]
  ]), yg = a("VolumeX", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ],
    ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
    ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
  ]), lg = a("Volume", [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ]
  ]), kg = a("Vote", [
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
    ["path", { d: "M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z", key: "1ezoue" }],
    ["path", { d: "M22 19H2", key: "nuriw5" }]
  ]), pg = a("WalletCards", [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2", key: "4125el" }],
    [
      "path",
      {
        d: "M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21",
        key: "1dpki6"
      }
    ]
  ]), E2 = a("WalletMinimal", [
    ["path", { d: "M17 14h.01", key: "7oqj8z" }],
    [
      "path",
      {
        d: "M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14",
        key: "u1rqew"
      }
    ]
  ]), sg = a("Wallet", [
    [
      "path",
      {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
        key: "18etb6"
      }
    ],
    ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
  ]), ug = a("Wallpaper", [
    ["circle", { cx: "8", cy: "9", r: "2", key: "gjzl9d" }],
    [
      "path",
      {
        d: "m9 17 6.1-6.1a2 2 0 0 1 2.81.01L22 15V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2",
        key: "69xh40"
      }
    ],
    ["path", { d: "M8 21h8", key: "1ev6f3" }],
    ["path", { d: "M12 17v4", key: "1riwvh" }]
  ]), X2 = a("WandSparkles", [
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
  ]), Mg = a("Wand", [
    ["path", { d: "M15 4V2", key: "z1p9b7" }],
    ["path", { d: "M15 16v-2", key: "px0unx" }],
    ["path", { d: "M8 9h2", key: "1g203m" }],
    ["path", { d: "M20 9h2", key: "19tzq7" }],
    ["path", { d: "M17.8 11.8 19 13", key: "yihg8r" }],
    ["path", { d: "M15 9h.01", key: "x1ddxp" }],
    ["path", { d: "M17.8 6.2 19 5", key: "fd4us0" }],
    ["path", { d: "m3 21 9-9", key: "1jfql5" }],
    ["path", { d: "M12.2 6.2 11 5", key: "i3da3b" }]
  ]), gg = a("Warehouse", [
    [
      "path",
      {
        d: "M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z",
        key: "gksnxg"
      }
    ],
    ["path", { d: "M6 18h12", key: "9pbo8z" }],
    ["path", { d: "M6 14h12", key: "4cwo0f" }],
    ["rect", { width: "12", height: "12", x: "6", y: "10", key: "apd30q" }]
  ]), vg = a("WashingMachine", [
    ["path", { d: "M3 6h3", key: "155dbl" }],
    ["path", { d: "M17 6h.01", key: "e2y6kg" }],
    ["rect", { width: "18", height: "20", x: "3", y: "2", rx: "2", key: "od3kk9" }],
    ["circle", { cx: "12", cy: "13", r: "5", key: "nlbqau" }],
    ["path", { d: "M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5", key: "17lach" }]
  ]), mg = a("Watch", [
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["polyline", { points: "12 10 12 12 13 13", key: "19dquz" }],
    [
      "path",
      { d: "m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05", key: "18k57s" }
    ],
    ["path", { d: "m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05", key: "16ny36" }]
  ]), Lg = a("WavesLadder", [
    ["path", { d: "M19 5a2 2 0 0 0-2 2v11", key: "s41o68" }],
    [
      "path",
      {
        d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
        key: "rd2r6e"
      }
    ],
    ["path", { d: "M7 13h10", key: "1rwob1" }],
    ["path", { d: "M7 9h10", key: "12czzb" }],
    ["path", { d: "M9 5a2 2 0 0 0-2 2v11", key: "x0q4gh" }]
  ]), xg = a("Waves", [
    [
      "path",
      {
        d: "M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
        key: "knzxuh"
      }
    ],
    [
      "path",
      {
        d: "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
        key: "2jd2cc"
      }
    ],
    [
      "path",
      {
        d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
        key: "rd2r6e"
      }
    ]
  ]), Cg = a("Waypoints", [
    ["circle", { cx: "12", cy: "4.5", r: "2.5", key: "r5ysbb" }],
    ["path", { d: "m10.2 6.3-3.9 3.9", key: "1nzqf6" }],
    ["circle", { cx: "4.5", cy: "12", r: "2.5", key: "jydg6v" }],
    ["path", { d: "M7 12h10", key: "b7w52i" }],
    ["circle", { cx: "19.5", cy: "12", r: "2.5", key: "1piiel" }],
    ["path", { d: "m13.8 17.7 3.9-3.9", key: "1wyg1y" }],
    ["circle", { cx: "12", cy: "19.5", r: "2.5", key: "13o1pw" }]
  ]), wg = a("Webcam", [
    ["circle", { cx: "12", cy: "10", r: "8", key: "1gshiw" }],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
    ["path", { d: "M7 22h10", key: "10w4w3" }],
    ["path", { d: "M12 22v-4", key: "1utk9m" }]
  ]), fg = a("WebhookOff", [
    ["path", { d: "M17 17h-5c-1.09-.02-1.94.92-2.5 1.9A3 3 0 1 1 2.57 15", key: "1tvl6x" }],
    ["path", { d: "M9 3.4a4 4 0 0 1 6.52.66", key: "q04jfq" }],
    ["path", { d: "m6 17 3.1-5.8a2.5 2.5 0 0 0 .057-2.05", key: "azowf0" }],
    ["path", { d: "M20.3 20.3a4 4 0 0 1-2.3.7", key: "5joiws" }],
    ["path", { d: "M18.6 13a4 4 0 0 1 3.357 3.414", key: "cangb8" }],
    ["path", { d: "m12 6 .6 1", key: "tpjl1n" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), Sg = a("Webhook", [
    [
      "path",
      {
        d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2",
        key: "q3hayz"
      }
    ],
    ["path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06", key: "1go1hn" }],
    ["path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", key: "qlwsc0" }]
  ]), Ig = a("Weight", [
    ["circle", { cx: "12", cy: "5", r: "3", key: "rqqgnr" }],
    [
      "path",
      {
        d: "M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z",
        key: "56o5sh"
      }
    ]
  ]), qg = a("WheatOff", [
    ["path", { d: "m2 22 10-10", key: "28ilpk" }],
    ["path", { d: "m16 8-1.17 1.17", key: "1qqm82" }],
    [
      "path",
      {
        d: "M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z",
        key: "1rdhi6"
      }
    ],
    [
      "path",
      { d: "m8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97", key: "4wz8re" }
    ],
    [
      "path",
      { d: "M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62", key: "rves66" }
    ],
    ["path", { d: "M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z", key: "19rau1" }],
    [
      "path",
      {
        d: "M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z",
        key: "tc8ph9"
      }
    ],
    [
      "path",
      {
        d: "m16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.49 3.49 0 0 1 1.97-.98",
        key: "ak46r"
      }
    ],
    [
      "path",
      {
        d: "M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28",
        key: "1tw520"
      }
    ],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), bg = a("Wheat", [
    ["path", { d: "M2 22 16 8", key: "60hf96" }],
    [
      "path",
      {
        d: "M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z",
        key: "1rdhi6"
      }
    ],
    [
      "path",
      {
        d: "M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z",
        key: "1sdzmb"
      }
    ],
    [
      "path",
      {
        d: "M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z",
        key: "eoatbi"
      }
    ],
    ["path", { d: "M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z", key: "19rau1" }],
    [
      "path",
      {
        d: "M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z",
        key: "tc8ph9"
      }
    ],
    [
      "path",
      {
        d: "M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z",
        key: "2m8kc5"
      }
    ],
    [
      "path",
      {
        d: "M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z",
        key: "vex3ng"
      }
    ]
  ]), Ag = a("WholeWord", [
    ["circle", { cx: "7", cy: "12", r: "3", key: "12clwm" }],
    ["path", { d: "M10 9v6", key: "17i7lo" }],
    ["circle", { cx: "17", cy: "12", r: "3", key: "gl7c2s" }],
    ["path", { d: "M14 7v8", key: "dl84cr" }],
    ["path", { d: "M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1", key: "lt2kga" }]
  ]), Hg = a("WifiHigh", [
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
  ]), Pg = a("WifiLow", [
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
  ]), zg = a("WifiOff", [
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
    ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
    ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
    ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), Bg = a("WifiZero", [["path", { d: "M12 20h.01", key: "zekei9" }]]), Fg = a("Wifi", [
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
  ]), Vg = a("WindArrowDown", [
    ["path", { d: "M10 2v8", key: "d4bbey" }],
    ["path", { d: "M12.8 21.6A2 2 0 1 0 14 18H2", key: "19kp1d" }],
    ["path", { d: "M17.5 10a2.5 2.5 0 1 1 2 4H2", key: "19kpjc" }],
    ["path", { d: "m6 6 4 4 4-4", key: "k13n16" }]
  ]), Dg = a("Wind", [
    ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
    ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
    ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
  ]), Rg = a("WineOff", [
    ["path", { d: "M8 22h8", key: "rmew8v" }],
    ["path", { d: "M7 10h3m7 0h-1.343", key: "v48bem" }],
    ["path", { d: "M12 15v7", key: "t2xh3l" }],
    [
      "path",
      {
        d: "M7.307 7.307A12.33 12.33 0 0 0 7 10a5 5 0 0 0 7.391 4.391M8.638 2.981C8.75 2.668 8.872 2.34 9 2h6c1.5 4 2 6 2 8 0 .407-.05.809-.145 1.198",
        key: "1ymjlu"
      }
    ],
    ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }]
  ]), jg = a("Wine", [
    ["path", { d: "M8 22h8", key: "rmew8v" }],
    ["path", { d: "M7 10h10", key: "1101jm" }],
    ["path", { d: "M12 15v7", key: "t2xh3l" }],
    [
      "path",
      { d: "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z", key: "10ffi3" }
    ]
  ]), Tg = a("Workflow", [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]), Og = a("Worm", [
    ["path", { d: "m19 12-1.5 3", key: "9bcu4o" }],
    ["path", { d: "M19.63 18.81 22 20", key: "121v98" }],
    [
      "path",
      {
        d: "M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z",
        key: "1tij6q"
      }
    ]
  ]), Ug = a("WrapText", [
    ["line", { x1: "3", x2: "21", y1: "6", y2: "6", key: "4m8b97" }],
    ["path", { d: "M3 12h15a3 3 0 1 1 0 6h-4", key: "1cl7v7" }],
    ["polyline", { points: "16 16 14 18 16 20", key: "1jznyi" }],
    ["line", { x1: "3", x2: "10", y1: "18", y2: "18", key: "1h33wv" }]
  ]), Gg = a("Wrench", [
    [
      "path",
      {
        d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
        key: "cbrjhi"
      }
    ]
  ]), Zg = a("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]), Wg = a("Youtube", [
    [
      "path",
      {
        d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
        key: "1q2vi4"
      }
    ],
    ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }]
  ]), Eg = a("ZapOff", [
    ["path", { d: "M10.513 4.856 13.12 2.17a.5.5 0 0 1 .86.46l-1.377 4.317", key: "193nxd" }],
    ["path", { d: "M15.656 10H20a1 1 0 0 1 .78 1.63l-1.72 1.773", key: "27a7lr" }],
    [
      "path",
      {
        d: "M16.273 16.273 10.88 21.83a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.507-4.643",
        key: "1e0qe9"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]), Xg = a("Zap", [
    [
      "path",
      {
        d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
        key: "1xq2db"
      }
    ]
  ]), Ng = a("ZoomIn", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
    ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
    ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
  ]), Kg = a("ZoomOut", [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
    ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
  ]);
  var ev = /* @__PURE__ */ Object.freeze({
    __proto__: null,
    AArrowDown: K2,
    AArrowUp: J2,
    ALargeSmall: o,
    Accessibility: n,
    Activity: Q2,
    AirVent: $2,
    Airplay: ea,
    AlarmClock: ta,
    AlarmClockCheck: g,
    AlarmClockMinus: v,
    AlarmClockOff: aa,
    AlarmClockPlus: m,
    AlarmSmoke: ca,
    Album: oa,
    AlignCenter: da,
    AlignCenterHorizontal: ha,
    AlignCenterVertical: ia,
    AlignEndHorizontal: ra,
    AlignEndVertical: na,
    AlignHorizontalDistributeCenter: ya,
    AlignHorizontalDistributeEnd: la,
    AlignHorizontalDistributeStart: ka,
    AlignHorizontalJustifyCenter: pa,
    AlignHorizontalJustifyEnd: sa,
    AlignHorizontalJustifyStart: ua,
    AlignHorizontalSpaceAround: Ma,
    AlignHorizontalSpaceBetween: ga,
    AlignJustify: va,
    AlignLeft: ma,
    AlignRight: La,
    AlignStartHorizontal: xa,
    AlignStartVertical: Ca,
    AlignVerticalDistributeCenter: wa,
    AlignVerticalDistributeEnd: fa,
    AlignVerticalDistributeStart: Sa,
    AlignVerticalJustifyCenter: Ia,
    AlignVerticalJustifyEnd: qa,
    AlignVerticalJustifyStart: ba,
    AlignVerticalSpaceAround: Aa,
    AlignVerticalSpaceBetween: Ha,
    Ambulance: Pa,
    Ampersand: za,
    Ampersands: Ba,
    Amphora: Fa,
    Anchor: Va,
    Angry: Da,
    Annoyed: Ra,
    Antenna: ja,
    Anvil: Ta,
    Aperture: Oa,
    AppWindow: Ga,
    AppWindowMac: Ua,
    Apple: Za,
    Archive: Xa,
    ArchiveRestore: Wa,
    ArchiveX: Ea,
    Armchair: Na,
    ArrowBigDown: Ja,
    ArrowBigDownDash: Ka,
    ArrowBigLeft: Ya,
    ArrowBigLeftDash: Qa,
    ArrowBigRight: $a,
    ArrowBigRightDash: _a,
    ArrowBigUp: a0,
    ArrowBigUpDash: e0,
    ArrowDown: l0,
    ArrowDown01: t0,
    ArrowDown10: c0,
    ArrowDownAZ: L,
    ArrowDownFromLine: o0,
    ArrowDownLeft: h0,
    ArrowDownNarrowWide: i0,
    ArrowDownRight: d0,
    ArrowDownToDot: r0,
    ArrowDownToLine: n0,
    ArrowDownUp: y0,
    ArrowDownWideNarrow: x,
    ArrowDownZA: C,
    ArrowLeft: u0,
    ArrowLeftFromLine: k0,
    ArrowLeftRight: p0,
    ArrowLeftToLine: s0,
    ArrowRight: m0,
    ArrowRightFromLine: M0,
    ArrowRightLeft: g0,
    ArrowRightToLine: v0,
    ArrowUp: A0,
    ArrowUp01: L0,
    ArrowUp10: x0,
    ArrowUpAZ: w,
    ArrowUpDown: C0,
    ArrowUpFromDot: w0,
    ArrowUpFromLine: f0,
    ArrowUpLeft: S0,
    ArrowUpNarrowWide: f,
    ArrowUpRight: I0,
    ArrowUpToLine: q0,
    ArrowUpWideNarrow: b0,
    ArrowUpZA: S,
    ArrowsUpFromLine: H0,
    Asterisk: P0,
    AtSign: z0,
    Atom: B0,
    AudioLines: F0,
    AudioWaveform: V0,
    Award: D0,
    Axe: R0,
    Axis3d: I,
    Baby: j0,
    Backpack: T0,
    Badge: at,
    BadgeAlert: O0,
    BadgeCent: U0,
    BadgeCheck: q,
    BadgeDollarSign: G0,
    BadgeEuro: Z0,
    BadgeHelp: W0,
    BadgeIndianRupee: E0,
    BadgeInfo: X0,
    BadgeJapaneseYen: N0,
    BadgeMinus: K0,
    BadgePercent: J0,
    BadgePlus: Q0,
    BadgePoundSterling: Y0,
    BadgeRussianRuble: _0,
    BadgeSwissFranc: $0,
    BadgeX: et,
    BaggageClaim: tt,
    Ban: ct,
    Banana: ot,
    Bandage: ht,
    Banknote: it,
    Barcode: dt,
    Baseline: rt,
    Bath: nt,
    Battery: ut,
    BatteryCharging: yt,
    BatteryFull: lt,
    BatteryLow: kt,
    BatteryMedium: pt,
    BatteryWarning: st,
    Beaker: Mt,
    Bean: vt,
    BeanOff: gt,
    Bed: xt,
    BedDouble: mt,
    BedSingle: Lt,
    Beef: Ct,
    Beer: ft,
    BeerOff: wt,
    Bell: Pt,
    BellDot: St,
    BellElectric: It,
    BellMinus: qt,
    BellOff: bt,
    BellPlus: At,
    BellRing: Ht,
    BetweenHorizontalEnd: b,
    BetweenHorizontalStart: A,
    BetweenVerticalEnd: zt,
    BetweenVerticalStart: Bt,
    BicepsFlexed: Ft,
    Bike: Vt,
    Binary: Dt,
    Binoculars: Rt,
    Biohazard: jt,
    Bird: Tt,
    Bitcoin: Ot,
    Blend: Ut,
    Blinds: Gt,
    Blocks: Zt,
    Bluetooth: Nt,
    BluetoothConnected: Wt,
    BluetoothOff: Et,
    BluetoothSearching: Xt,
    Bold: Kt,
    Bolt: Jt,
    Bomb: Qt,
    Bone: Yt,
    Book: Lc,
    BookA: _t,
    BookAudio: $t,
    BookCheck: ec,
    BookCopy: ac,
    BookDashed: H,
    BookDown: tc,
    BookHeadphones: cc,
    BookHeart: oc,
    BookImage: hc,
    BookKey: ic,
    BookLock: dc,
    BookMarked: rc,
    BookMinus: nc,
    BookOpen: kc,
    BookOpenCheck: yc,
    BookOpenText: lc,
    BookPlus: pc,
    BookText: sc,
    BookType: uc,
    BookUp: gc,
    BookUp2: Mc,
    BookUser: vc,
    BookX: mc,
    Bookmark: Sc,
    BookmarkCheck: xc,
    BookmarkMinus: Cc,
    BookmarkPlus: wc,
    BookmarkX: fc,
    BoomBox: Ic,
    Bot: Ac,
    BotMessageSquare: qc,
    BotOff: bc,
    Box: Hc,
    Boxes: Pc,
    Braces: P,
    Brackets: zc,
    Brain: Vc,
    BrainCircuit: Bc,
    BrainCog: Fc,
    BrickWall: Dc,
    Briefcase: Oc,
    BriefcaseBusiness: Rc,
    BriefcaseConveyorBelt: jc,
    BriefcaseMedical: Tc,
    BringToFront: Uc,
    Brush: Gc,
    Bug: Ec,
    BugOff: Zc,
    BugPlay: Wc,
    Building: Nc,
    Building2: Xc,
    Bus: Jc,
    BusFront: Kc,
    Cable: Yc,
    CableCar: Qc,
    Cake: $c,
    CakeSlice: _c,
    Calculator: eo,
    Calendar: Co,
    Calendar1: ao,
    CalendarArrowDown: to,
    CalendarArrowUp: co,
    CalendarCheck: ho,
    CalendarCheck2: oo,
    CalendarClock: io,
    CalendarCog: ro,
    CalendarDays: no,
    CalendarFold: yo,
    CalendarHeart: lo,
    CalendarMinus: po,
    CalendarMinus2: ko,
    CalendarOff: so,
    CalendarPlus: Mo,
    CalendarPlus2: uo,
    CalendarRange: go,
    CalendarSearch: vo,
    CalendarSync: mo,
    CalendarX: xo,
    CalendarX2: Lo,
    Camera: fo,
    CameraOff: wo,
    Candy: qo,
    CandyCane: So,
    CandyOff: Io,
    Cannabis: bo,
    Captions: z,
    CaptionsOff: Ao,
    Car: zo,
    CarFront: Ho,
    CarTaxiFront: Po,
    Caravan: Bo,
    Carrot: Fo,
    CaseLower: Vo,
    CaseSensitive: Do,
    CaseUpper: Ro,
    CassetteTape: jo,
    Cast: To,
    Castle: Oo,
    Cat: Uo,
    Cctv: Go,
    ChartArea: B,
    ChartBar: V,
    ChartBarBig: F,
    ChartBarDecreasing: Zo,
    ChartBarIncreasing: Wo,
    ChartBarStacked: Eo,
    ChartCandlestick: D,
    ChartColumn: T,
    ChartColumnBig: R,
    ChartColumnDecreasing: Xo,
    ChartColumnIncreasing: j,
    ChartColumnStacked: No,
    ChartGantt: Ko,
    ChartLine: O,
    ChartNetwork: Jo,
    ChartNoAxesColumn: G,
    ChartNoAxesColumnDecreasing: Qo,
    ChartNoAxesColumnIncreasing: U,
    ChartNoAxesCombined: Yo,
    ChartNoAxesGantt: Z,
    ChartPie: W,
    ChartScatter: E,
    ChartSpline: _o,
    Check: eh,
    CheckCheck: $o,
    ChefHat: ah,
    Cherry: th,
    ChevronDown: ch,
    ChevronFirst: oh,
    ChevronLast: hh,
    ChevronLeft: ih,
    ChevronRight: dh,
    ChevronUp: rh,
    ChevronsDown: yh,
    ChevronsDownUp: nh,
    ChevronsLeft: ph,
    ChevronsLeftRight: kh,
    ChevronsLeftRightEllipsis: lh,
    ChevronsRight: uh,
    ChevronsRightLeft: sh,
    ChevronsUp: gh,
    ChevronsUpDown: Mh,
    Chrome: vh,
    Church: mh,
    Cigarette: xh,
    CigaretteOff: Lh,
    Circle: zh,
    CircleAlert: X,
    CircleArrowDown: N,
    CircleArrowLeft: K,
    CircleArrowOutDownLeft: J,
    CircleArrowOutDownRight: Q,
    CircleArrowOutUpLeft: Y,
    CircleArrowOutUpRight: _,
    CircleArrowRight: $,
    CircleArrowUp: e1,
    CircleCheck: t1,
    CircleCheckBig: a1,
    CircleChevronDown: c1,
    CircleChevronLeft: o1,
    CircleChevronRight: h1,
    CircleChevronUp: i1,
    CircleDashed: Ch,
    CircleDivide: d1,
    CircleDollarSign: wh,
    CircleDot: Sh,
    CircleDotDashed: fh,
    CircleEllipsis: Ih,
    CircleEqual: qh,
    CircleFadingArrowUp: bh,
    CircleFadingPlus: Ah,
    CircleGauge: r1,
    CircleHelp: n1,
    CircleMinus: y1,
    CircleOff: Hh,
    CircleParking: k1,
    CircleParkingOff: l1,
    CirclePause: p1,
    CirclePercent: s1,
    CirclePlay: u1,
    CirclePlus: M1,
    CirclePower: g1,
    CircleSlash: Ph,
    CircleSlash2: v1,
    CircleStop: m1,
    CircleUser: x1,
    CircleUserRound: L1,
    CircleX: C1,
    CircuitBoard: Bh,
    Citrus: Fh,
    Clapperboard: Vh,
    Clipboard: Wh,
    ClipboardCheck: Dh,
    ClipboardCopy: Rh,
    ClipboardList: jh,
    ClipboardMinus: Th,
    ClipboardPaste: Oh,
    ClipboardPen: f1,
    ClipboardPenLine: w1,
    ClipboardPlus: Uh,
    ClipboardType: Gh,
    ClipboardX: Zh,
    Clock: ii,
    Clock1: Eh,
    Clock10: Xh,
    Clock11: Nh,
    Clock12: Kh,
    Clock2: Jh,
    Clock3: Qh,
    Clock4: Yh,
    Clock5: _h,
    Clock6: $h,
    Clock7: ei,
    Clock8: ai,
    Clock9: ti,
    ClockAlert: ci,
    ClockArrowDown: oi,
    ClockArrowUp: hi,
    Cloud: xi,
    CloudAlert: di,
    CloudCog: ri,
    CloudDownload: S1,
    CloudDrizzle: ni,
    CloudFog: yi,
    CloudHail: li,
    CloudLightning: ki,
    CloudMoon: si,
    CloudMoonRain: pi,
    CloudOff: ui,
    CloudRain: gi,
    CloudRainWind: Mi,
    CloudSnow: vi,
    CloudSun: Li,
    CloudSunRain: mi,
    CloudUpload: I1,
    Cloudy: Ci,
    Clover: wi,
    Club: fi,
    Code: Si,
    CodeXml: q1,
    Codepen: Ii,
    Codesandbox: qi,
    Coffee: bi,
    Cog: Ai,
    Coins: Hi,
    Columns2: b1,
    Columns3: A1,
    Columns4: Pi,
    Combine: zi,
    Command: Bi,
    Compass: Fi,
    Component: Vi,
    Computer: Di,
    ConciergeBell: Ri,
    Cone: ji,
    Construction: Ti,
    Contact: Oi,
    ContactRound: H1,
    Container: Ui,
    Contrast: Gi,
    Cookie: Zi,
    CookingPot: Wi,
    Copy: Qi,
    CopyCheck: Ei,
    CopyMinus: Xi,
    CopyPlus: Ni,
    CopySlash: Ki,
    CopyX: Ji,
    Copyleft: Yi,
    Copyright: _i,
    CornerDownLeft: $i,
    CornerDownRight: ed,
    CornerLeftDown: ad,
    CornerLeftUp: td,
    CornerRightDown: cd,
    CornerRightUp: od,
    CornerUpLeft: hd,
    CornerUpRight: id,
    Cpu: dd,
    CreativeCommons: rd,
    CreditCard: nd,
    Croissant: yd,
    Crop: ld,
    Cross: kd,
    Crosshair: pd,
    Crown: sd,
    Cuboid: ud,
    CupSoda: Md,
    Currency: gd,
    Cylinder: vd,
    Dam: md,
    Database: Cd,
    DatabaseBackup: Ld,
    DatabaseZap: xd,
    Delete: wd,
    Dessert: fd,
    Diameter: Sd,
    Diamond: bd,
    DiamondMinus: Id,
    DiamondPercent: P1,
    DiamondPlus: qd,
    Dice1: Ad,
    Dice2: Hd,
    Dice3: Pd,
    Dice4: zd,
    Dice5: Bd,
    Dice6: Fd,
    Dices: Vd,
    Diff: Dd,
    Disc: Od,
    Disc2: Rd,
    Disc3: jd,
    DiscAlbum: Td,
    Divide: Ud,
    Dna: Zd,
    DnaOff: Gd,
    Dock: Wd,
    Dog: Ed,
    DollarSign: Xd,
    Donut: Nd,
    DoorClosed: Kd,
    DoorOpen: Jd,
    Dot: Qd,
    Download: Yd,
    DraftingCompass: _d,
    Drama: $d,
    Dribbble: er,
    Drill: ar,
    Droplet: cr,
    DropletOff: tr,
    Droplets: or,
    Drum: hr,
    Drumstick: ir,
    Dumbbell: dr,
    Ear: nr,
    EarOff: rr,
    Earth: z1,
    EarthLock: yr,
    Eclipse: lr,
    Egg: sr,
    EggFried: kr,
    EggOff: pr,
    Ellipsis: F1,
    EllipsisVertical: B1,
    Equal: gr,
    EqualApproximately: ur,
    EqualNot: Mr,
    Eraser: vr,
    EthernetPort: mr,
    Euro: Lr,
    Expand: xr,
    ExternalLink: Cr,
    Eye: Sr,
    EyeClosed: wr,
    EyeOff: fr,
    Facebook: Ir,
    Factory: qr,
    Fan: br,
    FastForward: Ar,
    Feather: Hr,
    Fence: Pr,
    FerrisWheel: zr,
    Figma: Br,
    File: Pn,
    FileArchive: Fr,
    FileAudio: Dr,
    FileAudio2: Vr,
    FileAxis3d: V1,
    FileBadge: jr,
    FileBadge2: Rr,
    FileBox: Tr,
    FileChartColumn: R1,
    FileChartColumnIncreasing: D1,
    FileChartLine: j1,
    FileChartPie: T1,
    FileCheck: Ur,
    FileCheck2: Or,
    FileClock: Gr,
    FileCode: Wr,
    FileCode2: Zr,
    FileCog: O1,
    FileDiff: Er,
    FileDigit: Xr,
    FileDown: Nr,
    FileHeart: Kr,
    FileImage: Jr,
    FileInput: Qr,
    FileJson: _r,
    FileJson2: Yr,
    FileKey: en,
    FileKey2: $r,
    FileLock: tn,
    FileLock2: an,
    FileMinus: on,
    FileMinus2: cn,
    FileMusic: hn,
    FileOutput: dn,
    FilePen: G1,
    FilePenLine: U1,
    FilePlus: nn,
    FilePlus2: rn,
    FileQuestion: yn,
    FileScan: ln,
    FileSearch: pn,
    FileSearch2: kn,
    FileSliders: sn,
    FileSpreadsheet: un,
    FileStack: Mn,
    FileSymlink: gn,
    FileTerminal: vn,
    FileText: mn,
    FileType: xn,
    FileType2: Ln,
    FileUp: Cn,
    FileUser: wn,
    FileVideo: Sn,
    FileVideo2: fn,
    FileVolume: qn,
    FileVolume2: In,
    FileWarning: bn,
    FileX: Hn,
    FileX2: An,
    Files: zn,
    Film: Bn,
    Filter: Vn,
    FilterX: Fn,
    Fingerprint: Dn,
    FireExtinguisher: Rn,
    Fish: On,
    FishOff: jn,
    FishSymbol: Tn,
    Flag: Wn,
    FlagOff: Un,
    FlagTriangleLeft: Gn,
    FlagTriangleRight: Zn,
    Flame: Xn,
    FlameKindling: En,
    Flashlight: Kn,
    FlashlightOff: Nn,
    FlaskConical: Qn,
    FlaskConicalOff: Jn,
    FlaskRound: Yn,
    FlipHorizontal: $n,
    FlipHorizontal2: _n,
    FlipVertical: ay,
    FlipVertical2: ey,
    Flower: cy,
    Flower2: ty,
    Focus: oy,
    FoldHorizontal: hy,
    FoldVertical: iy,
    Folder: Fy,
    FolderArchive: dy,
    FolderCheck: ry,
    FolderClock: ny,
    FolderClosed: yy,
    FolderCode: ly,
    FolderCog: Z1,
    FolderDot: ky,
    FolderDown: py,
    FolderGit: uy,
    FolderGit2: sy,
    FolderHeart: My,
    FolderInput: gy,
    FolderKanban: vy,
    FolderKey: my,
    FolderLock: Ly,
    FolderMinus: xy,
    FolderOpen: wy,
    FolderOpenDot: Cy,
    FolderOutput: fy,
    FolderPen: W1,
    FolderPlus: Sy,
    FolderRoot: Iy,
    FolderSearch: by,
    FolderSearch2: qy,
    FolderSymlink: Ay,
    FolderSync: Hy,
    FolderTree: Py,
    FolderUp: zy,
    FolderX: By,
    Folders: Vy,
    Footprints: Dy,
    Forklift: Ry,
    Forward: jy,
    Frame: Ty,
    Framer: Oy,
    Frown: Uy,
    Fuel: Gy,
    Fullscreen: Zy,
    GalleryHorizontal: Ey,
    GalleryHorizontalEnd: Wy,
    GalleryThumbnails: Xy,
    GalleryVertical: Ky,
    GalleryVerticalEnd: Ny,
    Gamepad: Qy,
    Gamepad2: Jy,
    Gauge: Yy,
    Gavel: _y,
    Gem: $y,
    Ghost: el,
    Gift: al,
    GitBranch: cl,
    GitBranchPlus: tl,
    GitCommitHorizontal: E1,
    GitCommitVertical: ol,
    GitCompare: il,
    GitCompareArrows: hl,
    GitFork: dl,
    GitGraph: rl,
    GitMerge: nl,
    GitPullRequest: ul,
    GitPullRequestArrow: yl,
    GitPullRequestClosed: ll,
    GitPullRequestCreate: pl,
    GitPullRequestCreateArrow: kl,
    GitPullRequestDraft: sl,
    Github: Ml,
    Gitlab: gl,
    GlassWater: vl,
    Glasses: ml,
    Globe: xl,
    GlobeLock: Ll,
    Goal: Cl,
    Grab: wl,
    GraduationCap: fl,
    Grape: Sl,
    Grid2x2: N1,
    Grid2x2Check: Il,
    Grid2x2Plus: X1,
    Grid2x2X: ql,
    Grid3x3: k,
    Grip: Hl,
    GripHorizontal: bl,
    GripVertical: Al,
    Group: Pl,
    Guitar: zl,
    Ham: Bl,
    Hammer: Fl,
    Hand: Tl,
    HandCoins: Vl,
    HandHeart: Dl,
    HandHelping: K1,
    HandMetal: Rl,
    HandPlatter: jl,
    Handshake: Ol,
    HardDrive: Zl,
    HardDriveDownload: Ul,
    HardDriveUpload: Gl,
    HardHat: Wl,
    Hash: El,
    Haze: Xl,
    HdmiPort: Nl,
    Heading: ek,
    Heading1: Kl,
    Heading2: Jl,
    Heading3: Ql,
    Heading4: Yl,
    Heading5: _l,
    Heading6: $l,
    HeadphoneOff: ak,
    Headphones: tk,
    Headset: ck,
    Heart: rk,
    HeartCrack: ok,
    HeartHandshake: hk,
    HeartOff: ik,
    HeartPulse: dk,
    Heater: nk,
    Hexagon: yk,
    Highlighter: lk,
    History: kk,
    Hop: sk,
    HopOff: pk,
    Hospital: uk,
    Hotel: Mk,
    Hourglass: gk,
    House: J1,
    HousePlug: vk,
    HousePlus: mk,
    IceCreamBowl: Q1,
    IceCreamCone: Y1,
    IdCard: Lk,
    Image: bk,
    ImageDown: xk,
    ImageMinus: Ck,
    ImageOff: wk,
    ImagePlay: fk,
    ImagePlus: Sk,
    ImageUp: Ik,
    ImageUpscale: qk,
    Images: Ak,
    Import: Hk,
    Inbox: Pk,
    IndentDecrease: _1,
    IndentIncrease: $1,
    IndianRupee: zk,
    Infinity: Bk,
    Info: Fk,
    InspectionPanel: Vk,
    Instagram: Dk,
    Italic: Rk,
    IterationCcw: jk,
    IterationCw: Tk,
    JapaneseYen: Ok,
    Joystick: Uk,
    Kanban: Gk,
    Key: Ek,
    KeyRound: Zk,
    KeySquare: Wk,
    Keyboard: Kk,
    KeyboardMusic: Xk,
    KeyboardOff: Nk,
    Lamp: e4,
    LampCeiling: Jk,
    LampDesk: Qk,
    LampFloor: Yk,
    LampWallDown: _k,
    LampWallUp: $k,
    LandPlot: a4,
    Landmark: t4,
    Languages: c4,
    Laptop: h4,
    LaptopMinimal: ee,
    LaptopMinimalCheck: o4,
    Lasso: d4,
    LassoSelect: i4,
    Laugh: r4,
    Layers: ae,
    Layers2: n4,
    LayoutDashboard: y4,
    LayoutGrid: l4,
    LayoutList: k4,
    LayoutPanelLeft: p4,
    LayoutPanelTop: s4,
    LayoutTemplate: u4,
    Leaf: M4,
    LeafyGreen: g4,
    Lectern: v4,
    LetterText: m4,
    Library: x4,
    LibraryBig: L4,
    LifeBuoy: C4,
    Ligature: w4,
    Lightbulb: S4,
    LightbulbOff: f4,
    Link: b4,
    Link2: q4,
    Link2Off: I4,
    Linkedin: A4,
    List: X4,
    ListCheck: H4,
    ListChecks: P4,
    ListCollapse: z4,
    ListEnd: B4,
    ListFilter: V4,
    ListFilterPlus: F4,
    ListMinus: D4,
    ListMusic: R4,
    ListOrdered: j4,
    ListPlus: T4,
    ListRestart: O4,
    ListStart: U4,
    ListTodo: G4,
    ListTree: Z4,
    ListVideo: W4,
    ListX: E4,
    Loader: K4,
    LoaderCircle: te,
    LoaderPinwheel: N4,
    Locate: Y4,
    LocateFixed: J4,
    LocateOff: Q4,
    Lock: $4,
    LockKeyhole: _4,
    LockKeyholeOpen: ce,
    LockOpen: oe,
    LogIn: ep,
    LogOut: ap,
    Logs: tp,
    Lollipop: cp,
    Luggage: op,
    Magnet: hp,
    Mail: sp,
    MailCheck: ip,
    MailMinus: dp,
    MailOpen: rp,
    MailPlus: np,
    MailQuestion: yp,
    MailSearch: lp,
    MailWarning: kp,
    MailX: pp,
    Mailbox: up,
    Mails: Mp,
    Map: Ap,
    MapPin: qp,
    MapPinCheck: vp,
    MapPinCheckInside: gp,
    MapPinHouse: mp,
    MapPinMinus: xp,
    MapPinMinusInside: Lp,
    MapPinOff: Cp,
    MapPinPlus: fp,
    MapPinPlusInside: wp,
    MapPinX: Ip,
    MapPinXInside: Sp,
    MapPinned: bp,
    Martini: Hp,
    Maximize: zp,
    Maximize2: Pp,
    Medal: Bp,
    Megaphone: Vp,
    MegaphoneOff: Fp,
    Meh: Dp,
    MemoryStick: Rp,
    Menu: jp,
    Merge: Tp,
    MessageCircle: Qp,
    MessageCircleCode: Op,
    MessageCircleDashed: Up,
    MessageCircleHeart: Gp,
    MessageCircleMore: Zp,
    MessageCircleOff: Wp,
    MessageCirclePlus: Ep,
    MessageCircleQuestion: Xp,
    MessageCircleReply: Np,
    MessageCircleWarning: Kp,
    MessageCircleX: Jp,
    MessageSquare: k5,
    MessageSquareCode: Yp,
    MessageSquareDashed: _p,
    MessageSquareDiff: $p,
    MessageSquareDot: e5,
    MessageSquareHeart: a5,
    MessageSquareLock: t5,
    MessageSquareMore: c5,
    MessageSquareOff: o5,
    MessageSquarePlus: h5,
    MessageSquareQuote: i5,
    MessageSquareReply: d5,
    MessageSquareShare: r5,
    MessageSquareText: n5,
    MessageSquareWarning: y5,
    MessageSquareX: l5,
    MessagesSquare: p5,
    Mic: u5,
    MicOff: s5,
    MicVocal: he,
    Microchip: M5,
    Microscope: g5,
    Microwave: v5,
    Milestone: m5,
    Milk: x5,
    MilkOff: L5,
    Minimize: w5,
    Minimize2: C5,
    Minus: f5,
    Monitor: R5,
    MonitorCheck: S5,
    MonitorCog: I5,
    MonitorDot: q5,
    MonitorDown: b5,
    MonitorOff: A5,
    MonitorPause: H5,
    MonitorPlay: P5,
    MonitorSmartphone: z5,
    MonitorSpeaker: B5,
    MonitorStop: F5,
    MonitorUp: V5,
    MonitorX: D5,
    Moon: T5,
    MoonStar: j5,
    Mountain: U5,
    MountainSnow: O5,
    Mouse: N5,
    MouseOff: G5,
    MousePointer: X5,
    MousePointer2: Z5,
    MousePointerBan: W5,
    MousePointerClick: E5,
    Move: i3,
    Move3d: ie,
    MoveDiagonal: J5,
    MoveDiagonal2: K5,
    MoveDown: _5,
    MoveDownLeft: Q5,
    MoveDownRight: Y5,
    MoveHorizontal: $5,
    MoveLeft: e3,
    MoveRight: a3,
    MoveUp: o3,
    MoveUpLeft: t3,
    MoveUpRight: c3,
    MoveVertical: h3,
    Music: y3,
    Music2: d3,
    Music3: r3,
    Music4: n3,
    Navigation: s3,
    Navigation2: k3,
    Navigation2Off: l3,
    NavigationOff: p3,
    Network: u3,
    Newspaper: M3,
    Nfc: g3,
    Notebook: x3,
    NotebookPen: v3,
    NotebookTabs: m3,
    NotebookText: L3,
    NotepadText: w3,
    NotepadTextDashed: C3,
    Nut: S3,
    NutOff: f3,
    Octagon: q3,
    OctagonAlert: de,
    OctagonMinus: I3,
    OctagonPause: re,
    OctagonX: ne,
    Omega: b3,
    Option: A3,
    Orbit: H3,
    Origami: P3,
    Package: T3,
    Package2: z3,
    PackageCheck: B3,
    PackageMinus: F3,
    PackageOpen: V3,
    PackagePlus: D3,
    PackageSearch: R3,
    PackageX: j3,
    PaintBucket: O3,
    PaintRoller: U3,
    Paintbrush: G3,
    PaintbrushVertical: ye,
    Palette: Z3,
    PanelBottom: X3,
    PanelBottomClose: W3,
    PanelBottomDashed: le,
    PanelBottomOpen: E3,
    PanelLeft: ue,
    PanelLeftClose: ke,
    PanelLeftDashed: pe,
    PanelLeftOpen: se,
    PanelRight: J3,
    PanelRightClose: N3,
    PanelRightDashed: Me,
    PanelRightOpen: K3,
    PanelTop: _3,
    PanelTopClose: Q3,
    PanelTopDashed: ge,
    PanelTopOpen: Y3,
    PanelsLeftBottom: $3,
    PanelsRightBottom: e6,
    PanelsTopLeft: ve,
    Paperclip: a6,
    Parentheses: t6,
    ParkingMeter: c6,
    PartyPopper: o6,
    Pause: h6,
    PawPrint: i6,
    PcCase: d6,
    Pen: Le,
    PenLine: me,
    PenOff: r6,
    PenTool: n6,
    Pencil: p6,
    PencilLine: y6,
    PencilOff: l6,
    PencilRuler: k6,
    Pentagon: s6,
    Percent: u6,
    PersonStanding: M6,
    PhilippinePeso: g6,
    Phone: f6,
    PhoneCall: v6,
    PhoneForwarded: m6,
    PhoneIncoming: L6,
    PhoneMissed: x6,
    PhoneOff: C6,
    PhoneOutgoing: w6,
    Pi: S6,
    Piano: I6,
    Pickaxe: q6,
    PictureInPicture: A6,
    PictureInPicture2: b6,
    PiggyBank: H6,
    Pilcrow: B6,
    PilcrowLeft: P6,
    PilcrowRight: z6,
    Pill: V6,
    PillBottle: F6,
    Pin: R6,
    PinOff: D6,
    Pipette: j6,
    Pizza: T6,
    Plane: G6,
    PlaneLanding: O6,
    PlaneTakeoff: U6,
    Play: Z6,
    Plug: E6,
    Plug2: W6,
    PlugZap: xe,
    Plus: X6,
    Pocket: K6,
    PocketKnife: N6,
    Podcast: J6,
    Pointer: Y6,
    PointerOff: Q6,
    Popcorn: _6,
    Popsicle: $6,
    PoundSterling: es,
    Power: ts,
    PowerOff: as,
    Presentation: cs,
    Printer: hs,
    PrinterCheck: os,
    Projector: is,
    Proportions: ds,
    Puzzle: rs,
    Pyramid: ns,
    QrCode: ys,
    Quote: ls,
    Rabbit: ks,
    Radar: ps,
    Radiation: ss,
    Radical: us,
    Radio: vs,
    RadioReceiver: Ms,
    RadioTower: gs,
    Radius: ms,
    RailSymbol: Ls,
    Rainbow: xs,
    Rat: Cs,
    Ratio: ws,
    Receipt: zs,
    ReceiptCent: fs,
    ReceiptEuro: Ss,
    ReceiptIndianRupee: Is,
    ReceiptJapaneseYen: qs,
    ReceiptPoundSterling: bs,
    ReceiptRussianRuble: As,
    ReceiptSwissFranc: Hs,
    ReceiptText: Ps,
    RectangleEllipsis: Ce,
    RectangleHorizontal: Bs,
    RectangleVertical: Fs,
    Recycle: Vs,
    Redo: js,
    Redo2: Ds,
    RedoDot: Rs,
    RefreshCcw: Os,
    RefreshCcwDot: Ts,
    RefreshCw: Gs,
    RefreshCwOff: Us,
    Refrigerator: Zs,
    Regex: Ws,
    RemoveFormatting: Es,
    Repeat: Ks,
    Repeat1: Xs,
    Repeat2: Ns,
    Replace: Qs,
    ReplaceAll: Js,
    Reply: _s,
    ReplyAll: Ys,
    Rewind: $s,
    Ribbon: e8,
    Rocket: a8,
    RockingChair: t8,
    RollerCoaster: c8,
    Rotate3d: we,
    RotateCcw: h8,
    RotateCcwSquare: o8,
    RotateCw: d8,
    RotateCwSquare: i8,
    Route: n8,
    RouteOff: r8,
    Router: y8,
    Rows2: fe,
    Rows3: Se,
    Rows4: l8,
    Rss: k8,
    Ruler: p8,
    RussianRuble: s8,
    Sailboat: u8,
    Salad: M8,
    Sandwich: g8,
    Satellite: m8,
    SatelliteDish: v8,
    Save: C8,
    SaveAll: L8,
    SaveOff: x8,
    Scale: w8,
    Scale3d: Ie,
    Scaling: f8,
    Scan: B8,
    ScanBarcode: S8,
    ScanEye: I8,
    ScanFace: q8,
    ScanHeart: b8,
    ScanLine: A8,
    ScanQrCode: H8,
    ScanSearch: P8,
    ScanText: z8,
    School: F8,
    Scissors: D8,
    ScissorsLineDashed: V8,
    ScreenShare: j8,
    ScreenShareOff: R8,
    Scroll: O8,
    ScrollText: T8,
    Search: E8,
    SearchCheck: U8,
    SearchCode: G8,
    SearchSlash: Z8,
    SearchX: W8,
    Section: X8,
    Send: K8,
    SendHorizontal: qe,
    SendToBack: N8,
    SeparatorHorizontal: J8,
    SeparatorVertical: Q8,
    Server: e7,
    ServerCog: Y8,
    ServerCrash: _8,
    ServerOff: $8,
    Settings: t7,
    Settings2: a7,
    Shapes: c7,
    Share: h7,
    Share2: o7,
    Sheet: i7,
    Shell: d7,
    Shield: g7,
    ShieldAlert: r7,
    ShieldBan: n7,
    ShieldCheck: y7,
    ShieldEllipsis: l7,
    ShieldHalf: k7,
    ShieldMinus: p7,
    ShieldOff: s7,
    ShieldPlus: u7,
    ShieldQuestion: M7,
    ShieldX: be,
    Ship: m7,
    ShipWheel: v7,
    Shirt: L7,
    ShoppingBag: x7,
    ShoppingBasket: C7,
    ShoppingCart: w7,
    Shovel: f7,
    ShowerHead: S7,
    Shrink: I7,
    Shrub: q7,
    Shuffle: b7,
    Sigma: A7,
    Signal: F7,
    SignalHigh: H7,
    SignalLow: P7,
    SignalMedium: z7,
    SignalZero: B7,
    Signature: V7,
    Signpost: R7,
    SignpostBig: D7,
    Siren: j7,
    SkipBack: T7,
    SkipForward: O7,
    Skull: U7,
    Slack: G7,
    Slash: Z7,
    Slice: W7,
    SlidersHorizontal: E7,
    SlidersVertical: Ae,
    Smartphone: K7,
    SmartphoneCharging: X7,
    SmartphoneNfc: N7,
    Smile: Q7,
    SmilePlus: J7,
    Snail: Y7,
    Snowflake: _7,
    Sofa: $7,
    Soup: eu,
    Space: au,
    Spade: tu,
    Sparkle: cu,
    Sparkles: He,
    Speaker: ou,
    Speech: hu,
    SpellCheck: du,
    SpellCheck2: iu,
    Spline: ru,
    Split: nu,
    SprayCan: yu,
    Sprout: lu,
    Square: gu,
    SquareActivity: Pe,
    SquareArrowDown: Fe,
    SquareArrowDownLeft: ze,
    SquareArrowDownRight: Be,
    SquareArrowLeft: Ve,
    SquareArrowOutDownLeft: De,
    SquareArrowOutDownRight: Re,
    SquareArrowOutUpLeft: je,
    SquareArrowOutUpRight: Te,
    SquareArrowRight: Oe,
    SquareArrowUp: Ze,
    SquareArrowUpLeft: Ue,
    SquareArrowUpRight: Ge,
    SquareAsterisk: We,
    SquareBottomDashedScissors: Ee,
    SquareChartGantt: p,
    SquareCheck: Ne,
    SquareCheckBig: Xe,
    SquareChevronDown: Ke,
    SquareChevronLeft: Je,
    SquareChevronRight: Qe,
    SquareChevronUp: Ye,
    SquareCode: _e,
    SquareDashed: a2,
    SquareDashedBottom: pu,
    SquareDashedBottomCode: ku,
    SquareDashedKanban: $e,
    SquareDashedMousePointer: e2,
    SquareDivide: t2,
    SquareDot: c2,
    SquareEqual: o2,
    SquareFunction: h2,
    SquareKanban: i2,
    SquareLibrary: d2,
    SquareM: r2,
    SquareMenu: n2,
    SquareMinus: y2,
    SquareMousePointer: l2,
    SquareParking: p2,
    SquareParkingOff: k2,
    SquarePen: r,
    SquarePercent: s2,
    SquarePi: u2,
    SquarePilcrow: M2,
    SquarePlay: g2,
    SquarePlus: v2,
    SquarePower: m2,
    SquareRadical: su,
    SquareScissors: L2,
    SquareSigma: x2,
    SquareSlash: C2,
    SquareSplitHorizontal: w2,
    SquareSplitVertical: f2,
    SquareSquare: uu,
    SquareStack: Mu,
    SquareTerminal: S2,
    SquareUser: q2,
    SquareUserRound: I2,
    SquareX: b2,
    Squircle: vu,
    Squirrel: mu,
    Stamp: Lu,
    Star: wu,
    StarHalf: xu,
    StarOff: Cu,
    StepBack: fu,
    StepForward: Su,
    Stethoscope: Iu,
    Sticker: qu,
    StickyNote: bu,
    Store: Au,
    StretchHorizontal: Hu,
    StretchVertical: Pu,
    Strikethrough: zu,
    Subscript: Bu,
    Sun: ju,
    SunDim: Fu,
    SunMedium: Vu,
    SunMoon: Du,
    SunSnow: Ru,
    Sunrise: Tu,
    Sunset: Ou,
    Superscript: Uu,
    SwatchBook: Gu,
    SwissFranc: Zu,
    SwitchCamera: Wu,
    Sword: Eu,
    Swords: Xu,
    Syringe: Nu,
    Table: aM,
    Table2: Ku,
    TableCellsMerge: Ju,
    TableCellsSplit: Qu,
    TableColumnsSplit: Yu,
    TableOfContents: _u,
    TableProperties: $u,
    TableRowsSplit: eM,
    Tablet: cM,
    TabletSmartphone: tM,
    Tablets: oM,
    Tag: hM,
    Tags: iM,
    Tally1: dM,
    Tally2: rM,
    Tally3: nM,
    Tally4: yM,
    Tally5: lM,
    Tangent: kM,
    Target: pM,
    Telescope: sM,
    Tent: MM,
    TentTree: uM,
    Terminal: gM,
    TestTube: vM,
    TestTubeDiagonal: A2,
    TestTubes: mM,
    Text: fM,
    TextCursor: xM,
    TextCursorInput: LM,
    TextQuote: CM,
    TextSearch: wM,
    TextSelect: H2,
    Theater: SM,
    Thermometer: bM,
    ThermometerSnowflake: IM,
    ThermometerSun: qM,
    ThumbsDown: AM,
    ThumbsUp: HM,
    Ticket: RM,
    TicketCheck: PM,
    TicketMinus: zM,
    TicketPercent: BM,
    TicketPlus: FM,
    TicketSlash: VM,
    TicketX: DM,
    Tickets: TM,
    TicketsPlane: jM,
    Timer: GM,
    TimerOff: OM,
    TimerReset: UM,
    ToggleLeft: ZM,
    ToggleRight: WM,
    Toilet: EM,
    Tornado: XM,
    Torus: NM,
    Touchpad: JM,
    TouchpadOff: KM,
    TowerControl: QM,
    ToyBrick: YM,
    Tractor: _M,
    TrafficCone: $M,
    TrainFront: a9,
    TrainFrontTunnel: e9,
    TrainTrack: t9,
    TramFront: P2,
    Trash: o9,
    Trash2: c9,
    TreeDeciduous: h9,
    TreePalm: z2,
    TreePine: i9,
    Trees: d9,
    Trello: r9,
    TrendingDown: n9,
    TrendingUp: l9,
    TrendingUpDown: y9,
    Triangle: p9,
    TriangleAlert: B2,
    TriangleRight: k9,
    Trophy: s9,
    Truck: u9,
    Turtle: M9,
    Tv: v9,
    TvMinimal: F2,
    TvMinimalPlay: g9,
    Twitch: m9,
    Twitter: L9,
    Type: C9,
    TypeOutline: x9,
    Umbrella: f9,
    UmbrellaOff: w9,
    Underline: S9,
    Undo: b9,
    Undo2: I9,
    UndoDot: q9,
    UnfoldHorizontal: A9,
    UnfoldVertical: H9,
    Ungroup: P9,
    University: V2,
    Unlink: B9,
    Unlink2: z9,
    Unplug: F9,
    Upload: V9,
    Usb: D9,
    User: X9,
    UserCheck: R9,
    UserCog: j9,
    UserMinus: T9,
    UserPen: O9,
    UserPlus: U9,
    UserRound: U2,
    UserRoundCheck: D2,
    UserRoundCog: R2,
    UserRoundMinus: j2,
    UserRoundPen: G9,
    UserRoundPlus: T2,
    UserRoundSearch: Z9,
    UserRoundX: O2,
    UserSearch: W9,
    UserX: E9,
    Users: N9,
    UsersRound: G2,
    Utensils: W2,
    UtensilsCrossed: Z2,
    UtilityPole: K9,
    Variable: J9,
    Vault: Q9,
    Vegan: Y9,
    VenetianMask: _9,
    Vibrate: eg,
    VibrateOff: $9,
    Video: tg,
    VideoOff: ag,
    Videotape: cg,
    View: og,
    Voicemail: hg,
    Volleyball: ig,
    Volume: lg,
    Volume1: dg,
    Volume2: rg,
    VolumeOff: ng,
    VolumeX: yg,
    Vote: kg,
    Wallet: sg,
    WalletCards: pg,
    WalletMinimal: E2,
    Wallpaper: ug,
    Wand: Mg,
    WandSparkles: X2,
    Warehouse: gg,
    WashingMachine: vg,
    Watch: mg,
    Waves: xg,
    WavesLadder: Lg,
    Waypoints: Cg,
    Webcam: wg,
    Webhook: Sg,
    WebhookOff: fg,
    Weight: Ig,
    Wheat: bg,
    WheatOff: qg,
    WholeWord: Ag,
    Wifi: Fg,
    WifiHigh: Hg,
    WifiLow: Pg,
    WifiOff: zg,
    WifiZero: Bg,
    Wind: Dg,
    WindArrowDown: Vg,
    Wine: jg,
    WineOff: Rg,
    Workflow: Tg,
    Worm: Og,
    WrapText: Ug,
    Wrench: Gg,
    X: Zg,
    Youtube: Wg,
    Zap: Xg,
    ZapOff: Eg,
    ZoomIn: Ng,
    ZoomOut: Kg
  });
  return e.AArrowDown = K2, e.AArrowDownIcon = K2, e.AArrowUp = J2, e.AArrowUpIcon = J2, e.ALargeSmall = o, e.ALargeSmallIcon = o, e.Accessibility = n, e.AccessibilityIcon = n, e.Activity = Q2, e.ActivityIcon = Q2, e.ActivitySquare = Pe, e.ActivitySquareIcon = Pe, e.AirVent = $2, e.AirVentIcon = $2, e.Airplay = ea, e.AirplayIcon = ea, e.AlarmCheck = g, e.AlarmCheckIcon = g, e.AlarmClock = ta, e.AlarmClockCheck = g, e.AlarmClockCheckIcon = g, e.AlarmClockIcon = ta, e.AlarmClockMinus = v, e.AlarmClockMinusIcon = v, e.AlarmClockOff = aa, e.AlarmClockOffIcon = aa, e.AlarmClockPlus = m, e.AlarmClockPlusIcon = m, e.AlarmMinus = v, e.AlarmMinusIcon = v, e.AlarmPlus = m, e.AlarmPlusIcon = m, e.AlarmSmoke = ca, e.AlarmSmokeIcon = ca, e.Album = oa, e.AlbumIcon = oa, e.AlertCircle = X, e.AlertCircleIcon = X, e.AlertOctagon = de, e.AlertOctagonIcon = de, e.AlertTriangle = B2, e.AlertTriangleIcon = B2, e.AlignCenter = da, e.AlignCenterHorizontal = ha, e.AlignCenterHorizontalIcon = ha, e.AlignCenterIcon = da, e.AlignCenterVertical = ia, e.AlignCenterVerticalIcon = ia, e.AlignEndHorizontal = ra, e.AlignEndHorizontalIcon = ra, e.AlignEndVertical = na, e.AlignEndVerticalIcon = na, e.AlignHorizontalDistributeCenter = ya, e.AlignHorizontalDistributeCenterIcon = ya, e.AlignHorizontalDistributeEnd = la, e.AlignHorizontalDistributeEndIcon = la, e.AlignHorizontalDistributeStart = ka, e.AlignHorizontalDistributeStartIcon = ka, e.AlignHorizontalJustifyCenter = pa, e.AlignHorizontalJustifyCenterIcon = pa, e.AlignHorizontalJustifyEnd = sa, e.AlignHorizontalJustifyEndIcon = sa, e.AlignHorizontalJustifyStart = ua, e.AlignHorizontalJustifyStartIcon = ua, e.AlignHorizontalSpaceAround = Ma, e.AlignHorizontalSpaceAroundIcon = Ma, e.AlignHorizontalSpaceBetween = ga, e.AlignHorizontalSpaceBetweenIcon = ga, e.AlignJustify = va, e.AlignJustifyIcon = va, e.AlignLeft = ma, e.AlignLeftIcon = ma, e.AlignRight = La, e.AlignRightIcon = La, e.AlignStartHorizontal = xa, e.AlignStartHorizontalIcon = xa, e.AlignStartVertical = Ca, e.AlignStartVerticalIcon = Ca, e.AlignVerticalDistributeCenter = wa, e.AlignVerticalDistributeCenterIcon = wa, e.AlignVerticalDistributeEnd = fa, e.AlignVerticalDistributeEndIcon = fa, e.AlignVerticalDistributeStart = Sa, e.AlignVerticalDistributeStartIcon = Sa, e.AlignVerticalJustifyCenter = Ia, e.AlignVerticalJustifyCenterIcon = Ia, e.AlignVerticalJustifyEnd = qa, e.AlignVerticalJustifyEndIcon = qa, e.AlignVerticalJustifyStart = ba, e.AlignVerticalJustifyStartIcon = ba, e.AlignVerticalSpaceAround = Aa, e.AlignVerticalSpaceAroundIcon = Aa, e.AlignVerticalSpaceBetween = Ha, e.AlignVerticalSpaceBetweenIcon = Ha, e.Ambulance = Pa, e.AmbulanceIcon = Pa, e.Ampersand = za, e.AmpersandIcon = za, e.Ampersands = Ba, e.AmpersandsIcon = Ba, e.Amphora = Fa, e.AmphoraIcon = Fa, e.Anchor = Va, e.AnchorIcon = Va, e.Angry = Da, e.AngryIcon = Da, e.Annoyed = Ra, e.AnnoyedIcon = Ra, e.Antenna = ja, e.AntennaIcon = ja, e.Anvil = Ta, e.AnvilIcon = Ta, e.Aperture = Oa, e.ApertureIcon = Oa, e.AppWindow = Ga, e.AppWindowIcon = Ga, e.AppWindowMac = Ua, e.AppWindowMacIcon = Ua, e.Apple = Za, e.AppleIcon = Za, e.Archive = Xa, e.ArchiveIcon = Xa, e.ArchiveRestore = Wa, e.ArchiveRestoreIcon = Wa, e.ArchiveX = Ea, e.ArchiveXIcon = Ea, e.AreaChart = B, e.AreaChartIcon = B, e.Armchair = Na, e.ArmchairIcon = Na, e.ArrowBigDown = Ja, e.ArrowBigDownDash = Ka, e.ArrowBigDownDashIcon = Ka, e.ArrowBigDownIcon = Ja, e.ArrowBigLeft = Ya, e.ArrowBigLeftDash = Qa, e.ArrowBigLeftDashIcon = Qa, e.ArrowBigLeftIcon = Ya, e.ArrowBigRight = $a, e.ArrowBigRightDash = _a, e.ArrowBigRightDashIcon = _a, e.ArrowBigRightIcon = $a, e.ArrowBigUp = a0, e.ArrowBigUpDash = e0, e.ArrowBigUpDashIcon = e0, e.ArrowBigUpIcon = a0, e.ArrowDown = l0, e.ArrowDown01 = t0, e.ArrowDown01Icon = t0, e.ArrowDown10 = c0, e.ArrowDown10Icon = c0, e.ArrowDownAZ = L, e.ArrowDownAZIcon = L, e.ArrowDownAz = L, e.ArrowDownAzIcon = L, e.ArrowDownCircle = N, e.ArrowDownCircleIcon = N, e.ArrowDownFromLine = o0, e.ArrowDownFromLineIcon = o0, e.ArrowDownIcon = l0, e.ArrowDownLeft = h0, e.ArrowDownLeftFromCircle = J, e.ArrowDownLeftFromCircleIcon = J, e.ArrowDownLeftFromSquare = De, e.ArrowDownLeftFromSquareIcon = De, e.ArrowDownLeftIcon = h0, e.ArrowDownLeftSquare = ze, e.ArrowDownLeftSquareIcon = ze, e.ArrowDownNarrowWide = i0, e.ArrowDownNarrowWideIcon = i0, e.ArrowDownRight = d0, e.ArrowDownRightFromCircle = Q, e.ArrowDownRightFromCircleIcon = Q, e.ArrowDownRightFromSquare = Re, e.ArrowDownRightFromSquareIcon = Re, e.ArrowDownRightIcon = d0, e.ArrowDownRightSquare = Be, e.ArrowDownRightSquareIcon = Be, e.ArrowDownSquare = Fe, e.ArrowDownSquareIcon = Fe, e.ArrowDownToDot = r0, e.ArrowDownToDotIcon = r0, e.ArrowDownToLine = n0, e.ArrowDownToLineIcon = n0, e.ArrowDownUp = y0, e.ArrowDownUpIcon = y0, e.ArrowDownWideNarrow = x, e.ArrowDownWideNarrowIcon = x, e.ArrowDownZA = C, e.ArrowDownZAIcon = C, e.ArrowDownZa = C, e.ArrowDownZaIcon = C, e.ArrowLeft = u0, e.ArrowLeftCircle = K, e.ArrowLeftCircleIcon = K, e.ArrowLeftFromLine = k0, e.ArrowLeftFromLineIcon = k0, e.ArrowLeftIcon = u0, e.ArrowLeftRight = p0, e.ArrowLeftRightIcon = p0, e.ArrowLeftSquare = Ve, e.ArrowLeftSquareIcon = Ve, e.ArrowLeftToLine = s0, e.ArrowLeftToLineIcon = s0, e.ArrowRight = m0, e.ArrowRightCircle = $, e.ArrowRightCircleIcon = $, e.ArrowRightFromLine = M0, e.ArrowRightFromLineIcon = M0, e.ArrowRightIcon = m0, e.ArrowRightLeft = g0, e.ArrowRightLeftIcon = g0, e.ArrowRightSquare = Oe, e.ArrowRightSquareIcon = Oe, e.ArrowRightToLine = v0, e.ArrowRightToLineIcon = v0, e.ArrowUp = A0, e.ArrowUp01 = L0, e.ArrowUp01Icon = L0, e.ArrowUp10 = x0, e.ArrowUp10Icon = x0, e.ArrowUpAZ = w, e.ArrowUpAZIcon = w, e.ArrowUpAz = w, e.ArrowUpAzIcon = w, e.ArrowUpCircle = e1, e.ArrowUpCircleIcon = e1, e.ArrowUpDown = C0, e.ArrowUpDownIcon = C0, e.ArrowUpFromDot = w0, e.ArrowUpFromDotIcon = w0, e.ArrowUpFromLine = f0, e.ArrowUpFromLineIcon = f0, e.ArrowUpIcon = A0, e.ArrowUpLeft = S0, e.ArrowUpLeftFromCircle = Y, e.ArrowUpLeftFromCircleIcon = Y, e.ArrowUpLeftFromSquare = je, e.ArrowUpLeftFromSquareIcon = je, e.ArrowUpLeftIcon = S0, e.ArrowUpLeftSquare = Ue, e.ArrowUpLeftSquareIcon = Ue, e.ArrowUpNarrowWide = f, e.ArrowUpNarrowWideIcon = f, e.ArrowUpRight = I0, e.ArrowUpRightFromCircle = _, e.ArrowUpRightFromCircleIcon = _, e.ArrowUpRightFromSquare = Te, e.ArrowUpRightFromSquareIcon = Te, e.ArrowUpRightIcon = I0, e.ArrowUpRightSquare = Ge, e.ArrowUpRightSquareIcon = Ge, e.ArrowUpSquare = Ze, e.ArrowUpSquareIcon = Ze, e.ArrowUpToLine = q0, e.ArrowUpToLineIcon = q0, e.ArrowUpWideNarrow = b0, e.ArrowUpWideNarrowIcon = b0, e.ArrowUpZA = S, e.ArrowUpZAIcon = S, e.ArrowUpZa = S, e.ArrowUpZaIcon = S, e.ArrowsUpFromLine = H0, e.ArrowsUpFromLineIcon = H0, e.Asterisk = P0, e.AsteriskIcon = P0, e.AsteriskSquare = We, e.AsteriskSquareIcon = We, e.AtSign = z0, e.AtSignIcon = z0, e.Atom = B0, e.AtomIcon = B0, e.AudioLines = F0, e.AudioLinesIcon = F0, e.AudioWaveform = V0, e.AudioWaveformIcon = V0, e.Award = D0, e.AwardIcon = D0, e.Axe = R0, e.AxeIcon = R0, e.Axis3D = I, e.Axis3DIcon = I, e.Axis3d = I, e.Axis3dIcon = I, e.Baby = j0, e.BabyIcon = j0, e.Backpack = T0, e.BackpackIcon = T0, e.Badge = at, e.BadgeAlert = O0, e.BadgeAlertIcon = O0, e.BadgeCent = U0, e.BadgeCentIcon = U0, e.BadgeCheck = q, e.BadgeCheckIcon = q, e.BadgeDollarSign = G0, e.BadgeDollarSignIcon = G0, e.BadgeEuro = Z0, e.BadgeEuroIcon = Z0, e.BadgeHelp = W0, e.BadgeHelpIcon = W0, e.BadgeIcon = at, e.BadgeIndianRupee = E0, e.BadgeIndianRupeeIcon = E0, e.BadgeInfo = X0, e.BadgeInfoIcon = X0, e.BadgeJapaneseYen = N0, e.BadgeJapaneseYenIcon = N0, e.BadgeMinus = K0, e.BadgeMinusIcon = K0, e.BadgePercent = J0, e.BadgePercentIcon = J0, e.BadgePlus = Q0, e.BadgePlusIcon = Q0, e.BadgePoundSterling = Y0, e.BadgePoundSterlingIcon = Y0, e.BadgeRussianRuble = _0, e.BadgeRussianRubleIcon = _0, e.BadgeSwissFranc = $0, e.BadgeSwissFrancIcon = $0, e.BadgeX = et, e.BadgeXIcon = et, e.BaggageClaim = tt, e.BaggageClaimIcon = tt, e.Ban = ct, e.BanIcon = ct, e.Banana = ot, e.BananaIcon = ot, e.Bandage = ht, e.BandageIcon = ht, e.Banknote = it, e.BanknoteIcon = it, e.BarChart = U, e.BarChart2 = G, e.BarChart2Icon = G, e.BarChart3 = T, e.BarChart3Icon = T, e.BarChart4 = j, e.BarChart4Icon = j, e.BarChartBig = R, e.BarChartBigIcon = R, e.BarChartHorizontal = V, e.BarChartHorizontalBig = F, e.BarChartHorizontalBigIcon = F, e.BarChartHorizontalIcon = V, e.BarChartIcon = U, e.Barcode = dt, e.BarcodeIcon = dt, e.Baseline = rt, e.BaselineIcon = rt, e.Bath = nt, e.BathIcon = nt, e.Battery = ut, e.BatteryCharging = yt, e.BatteryChargingIcon = yt, e.BatteryFull = lt, e.BatteryFullIcon = lt, e.BatteryIcon = ut, e.BatteryLow = kt, e.BatteryLowIcon = kt, e.BatteryMedium = pt, e.BatteryMediumIcon = pt, e.BatteryWarning = st, e.BatteryWarningIcon = st, e.Beaker = Mt, e.BeakerIcon = Mt, e.Bean = vt, e.BeanIcon = vt, e.BeanOff = gt, e.BeanOffIcon = gt, e.Bed = xt, e.BedDouble = mt, e.BedDoubleIcon = mt, e.BedIcon = xt, e.BedSingle = Lt, e.BedSingleIcon = Lt, e.Beef = Ct, e.BeefIcon = Ct, e.Beer = ft, e.BeerIcon = ft, e.BeerOff = wt, e.BeerOffIcon = wt, e.Bell = Pt, e.BellDot = St, e.BellDotIcon = St, e.BellElectric = It, e.BellElectricIcon = It, e.BellIcon = Pt, e.BellMinus = qt, e.BellMinusIcon = qt, e.BellOff = bt, e.BellOffIcon = bt, e.BellPlus = At, e.BellPlusIcon = At, e.BellRing = Ht, e.BellRingIcon = Ht, e.BetweenHorizonalEnd = b, e.BetweenHorizonalEndIcon = b, e.BetweenHorizonalStart = A, e.BetweenHorizonalStartIcon = A, e.BetweenHorizontalEnd = b, e.BetweenHorizontalEndIcon = b, e.BetweenHorizontalStart = A, e.BetweenHorizontalStartIcon = A, e.BetweenVerticalEnd = zt, e.BetweenVerticalEndIcon = zt, e.BetweenVerticalStart = Bt, e.BetweenVerticalStartIcon = Bt, e.BicepsFlexed = Ft, e.BicepsFlexedIcon = Ft, e.Bike = Vt, e.BikeIcon = Vt, e.Binary = Dt, e.BinaryIcon = Dt, e.Binoculars = Rt, e.BinocularsIcon = Rt, e.Biohazard = jt, e.BiohazardIcon = jt, e.Bird = Tt, e.BirdIcon = Tt, e.Bitcoin = Ot, e.BitcoinIcon = Ot, e.Blend = Ut, e.BlendIcon = Ut, e.Blinds = Gt, e.BlindsIcon = Gt, e.Blocks = Zt, e.BlocksIcon = Zt, e.Bluetooth = Nt, e.BluetoothConnected = Wt, e.BluetoothConnectedIcon = Wt, e.BluetoothIcon = Nt, e.BluetoothOff = Et, e.BluetoothOffIcon = Et, e.BluetoothSearching = Xt, e.BluetoothSearchingIcon = Xt, e.Bold = Kt, e.BoldIcon = Kt, e.Bolt = Jt, e.BoltIcon = Jt, e.Bomb = Qt, e.BombIcon = Qt, e.Bone = Yt, e.BoneIcon = Yt, e.Book = Lc, e.BookA = _t, e.BookAIcon = _t, e.BookAudio = $t, e.BookAudioIcon = $t, e.BookCheck = ec, e.BookCheckIcon = ec, e.BookCopy = ac, e.BookCopyIcon = ac, e.BookDashed = H, e.BookDashedIcon = H, e.BookDown = tc, e.BookDownIcon = tc, e.BookHeadphones = cc, e.BookHeadphonesIcon = cc, e.BookHeart = oc, e.BookHeartIcon = oc, e.BookIcon = Lc, e.BookImage = hc, e.BookImageIcon = hc, e.BookKey = ic, e.BookKeyIcon = ic, e.BookLock = dc, e.BookLockIcon = dc, e.BookMarked = rc, e.BookMarkedIcon = rc, e.BookMinus = nc, e.BookMinusIcon = nc, e.BookOpen = kc, e.BookOpenCheck = yc, e.BookOpenCheckIcon = yc, e.BookOpenIcon = kc, e.BookOpenText = lc, e.BookOpenTextIcon = lc, e.BookPlus = pc, e.BookPlusIcon = pc, e.BookTemplate = H, e.BookTemplateIcon = H, e.BookText = sc, e.BookTextIcon = sc, e.BookType = uc, e.BookTypeIcon = uc, e.BookUp = gc, e.BookUp2 = Mc, e.BookUp2Icon = Mc, e.BookUpIcon = gc, e.BookUser = vc, e.BookUserIcon = vc, e.BookX = mc, e.BookXIcon = mc, e.Bookmark = Sc, e.BookmarkCheck = xc, e.BookmarkCheckIcon = xc, e.BookmarkIcon = Sc, e.BookmarkMinus = Cc, e.BookmarkMinusIcon = Cc, e.BookmarkPlus = wc, e.BookmarkPlusIcon = wc, e.BookmarkX = fc, e.BookmarkXIcon = fc, e.BoomBox = Ic, e.BoomBoxIcon = Ic, e.Bot = Ac, e.BotIcon = Ac, e.BotMessageSquare = qc, e.BotMessageSquareIcon = qc, e.BotOff = bc, e.BotOffIcon = bc, e.Box = Hc, e.BoxIcon = Hc, e.BoxSelect = a2, e.BoxSelectIcon = a2, e.Boxes = Pc, e.BoxesIcon = Pc, e.Braces = P, e.BracesIcon = P, e.Brackets = zc, e.BracketsIcon = zc, e.Brain = Vc, e.BrainCircuit = Bc, e.BrainCircuitIcon = Bc, e.BrainCog = Fc, e.BrainCogIcon = Fc, e.BrainIcon = Vc, e.BrickWall = Dc, e.BrickWallIcon = Dc, e.Briefcase = Oc, e.BriefcaseBusiness = Rc, e.BriefcaseBusinessIcon = Rc, e.BriefcaseConveyorBelt = jc, e.BriefcaseConveyorBeltIcon = jc, e.BriefcaseIcon = Oc, e.BriefcaseMedical = Tc, e.BriefcaseMedicalIcon = Tc, e.BringToFront = Uc, e.BringToFrontIcon = Uc, e.Brush = Gc, e.BrushIcon = Gc, e.Bug = Ec, e.BugIcon = Ec, e.BugOff = Zc, e.BugOffIcon = Zc, e.BugPlay = Wc, e.BugPlayIcon = Wc, e.Building = Nc, e.Building2 = Xc, e.Building2Icon = Xc, e.BuildingIcon = Nc, e.Bus = Jc, e.BusFront = Kc, e.BusFrontIcon = Kc, e.BusIcon = Jc, e.Cable = Yc, e.CableCar = Qc, e.CableCarIcon = Qc, e.CableIcon = Yc, e.Cake = $c, e.CakeIcon = $c, e.CakeSlice = _c, e.CakeSliceIcon = _c, e.Calculator = eo, e.CalculatorIcon = eo, e.Calendar = Co, e.Calendar1 = ao, e.Calendar1Icon = ao, e.CalendarArrowDown = to, e.CalendarArrowDownIcon = to, e.CalendarArrowUp = co, e.CalendarArrowUpIcon = co, e.CalendarCheck = ho, e.CalendarCheck2 = oo, e.CalendarCheck2Icon = oo, e.CalendarCheckIcon = ho, e.CalendarClock = io, e.CalendarClockIcon = io, e.CalendarCog = ro, e.CalendarCogIcon = ro, e.CalendarDays = no, e.CalendarDaysIcon = no, e.CalendarFold = yo, e.CalendarFoldIcon = yo, e.CalendarHeart = lo, e.CalendarHeartIcon = lo, e.CalendarIcon = Co, e.CalendarMinus = po, e.CalendarMinus2 = ko, e.CalendarMinus2Icon = ko, e.CalendarMinusIcon = po, e.CalendarOff = so, e.CalendarOffIcon = so, e.CalendarPlus = Mo, e.CalendarPlus2 = uo, e.CalendarPlus2Icon = uo, e.CalendarPlusIcon = Mo, e.CalendarRange = go, e.CalendarRangeIcon = go, e.CalendarSearch = vo, e.CalendarSearchIcon = vo, e.CalendarSync = mo, e.CalendarSyncIcon = mo, e.CalendarX = xo, e.CalendarX2 = Lo, e.CalendarX2Icon = Lo, e.CalendarXIcon = xo, e.Camera = fo, e.CameraIcon = fo, e.CameraOff = wo, e.CameraOffIcon = wo, e.CandlestickChart = D, e.CandlestickChartIcon = D, e.Candy = qo, e.CandyCane = So, e.CandyCaneIcon = So, e.CandyIcon = qo, e.CandyOff = Io, e.CandyOffIcon = Io, e.Cannabis = bo, e.CannabisIcon = bo, e.Captions = z, e.CaptionsIcon = z, e.CaptionsOff = Ao, e.CaptionsOffIcon = Ao, e.Car = zo, e.CarFront = Ho, e.CarFrontIcon = Ho, e.CarIcon = zo, e.CarTaxiFront = Po, e.CarTaxiFrontIcon = Po, e.Caravan = Bo, e.CaravanIcon = Bo, e.Carrot = Fo, e.CarrotIcon = Fo, e.CaseLower = Vo, e.CaseLowerIcon = Vo, e.CaseSensitive = Do, e.CaseSensitiveIcon = Do, e.CaseUpper = Ro, e.CaseUpperIcon = Ro, e.CassetteTape = jo, e.CassetteTapeIcon = jo, e.Cast = To, e.CastIcon = To, e.Castle = Oo, e.CastleIcon = Oo, e.Cat = Uo, e.CatIcon = Uo, e.Cctv = Go, e.CctvIcon = Go, e.ChartArea = B, e.ChartAreaIcon = B, e.ChartBar = V, e.ChartBarBig = F, e.ChartBarBigIcon = F, e.ChartBarDecreasing = Zo, e.ChartBarDecreasingIcon = Zo, e.ChartBarIcon = V, e.ChartBarIncreasing = Wo, e.ChartBarIncreasingIcon = Wo, e.ChartBarStacked = Eo, e.ChartBarStackedIcon = Eo, e.ChartCandlestick = D, e.ChartCandlestickIcon = D, e.ChartColumn = T, e.ChartColumnBig = R, e.ChartColumnBigIcon = R, e.ChartColumnDecreasing = Xo, e.ChartColumnDecreasingIcon = Xo, e.ChartColumnIcon = T, e.ChartColumnIncreasing = j, e.ChartColumnIncreasingIcon = j, e.ChartColumnStacked = No, e.ChartColumnStackedIcon = No, e.ChartGantt = Ko, e.ChartGanttIcon = Ko, e.ChartLine = O, e.ChartLineIcon = O, e.ChartNetwork = Jo, e.ChartNetworkIcon = Jo, e.ChartNoAxesColumn = G, e.ChartNoAxesColumnDecreasing = Qo, e.ChartNoAxesColumnDecreasingIcon = Qo, e.ChartNoAxesColumnIcon = G, e.ChartNoAxesColumnIncreasing = U, e.ChartNoAxesColumnIncreasingIcon = U, e.ChartNoAxesCombined = Yo, e.ChartNoAxesCombinedIcon = Yo, e.ChartNoAxesGantt = Z, e.ChartNoAxesGanttIcon = Z, e.ChartPie = W, e.ChartPieIcon = W, e.ChartScatter = E, e.ChartScatterIcon = E, e.ChartSpline = _o, e.ChartSplineIcon = _o, e.Check = eh, e.CheckCheck = $o, e.CheckCheckIcon = $o, e.CheckCircle = a1, e.CheckCircle2 = t1, e.CheckCircle2Icon = t1, e.CheckCircleIcon = a1, e.CheckIcon = eh, e.CheckSquare = Xe, e.CheckSquare2 = Ne, e.CheckSquare2Icon = Ne, e.CheckSquareIcon = Xe, e.ChefHat = ah, e.ChefHatIcon = ah, e.Cherry = th, e.CherryIcon = th, e.ChevronDown = ch, e.ChevronDownCircle = c1, e.ChevronDownCircleIcon = c1, e.ChevronDownIcon = ch, e.ChevronDownSquare = Ke, e.ChevronDownSquareIcon = Ke, e.ChevronFirst = oh, e.ChevronFirstIcon = oh, e.ChevronLast = hh, e.ChevronLastIcon = hh, e.ChevronLeft = ih, e.ChevronLeftCircle = o1, e.ChevronLeftCircleIcon = o1, e.ChevronLeftIcon = ih, e.ChevronLeftSquare = Je, e.ChevronLeftSquareIcon = Je, e.ChevronRight = dh, e.ChevronRightCircle = h1, e.ChevronRightCircleIcon = h1, e.ChevronRightIcon = dh, e.ChevronRightSquare = Qe, e.ChevronRightSquareIcon = Qe, e.ChevronUp = rh, e.ChevronUpCircle = i1, e.ChevronUpCircleIcon = i1, e.ChevronUpIcon = rh, e.ChevronUpSquare = Ye, e.ChevronUpSquareIcon = Ye, e.ChevronsDown = yh, e.ChevronsDownIcon = yh, e.ChevronsDownUp = nh, e.ChevronsDownUpIcon = nh, e.ChevronsLeft = ph, e.ChevronsLeftIcon = ph, e.ChevronsLeftRight = kh, e.ChevronsLeftRightEllipsis = lh, e.ChevronsLeftRightEllipsisIcon = lh, e.ChevronsLeftRightIcon = kh, e.ChevronsRight = uh, e.ChevronsRightIcon = uh, e.ChevronsRightLeft = sh, e.ChevronsRightLeftIcon = sh, e.ChevronsUp = gh, e.ChevronsUpDown = Mh, e.ChevronsUpDownIcon = Mh, e.ChevronsUpIcon = gh, e.Chrome = vh, e.ChromeIcon = vh, e.Church = mh, e.ChurchIcon = mh, e.Cigarette = xh, e.CigaretteIcon = xh, e.CigaretteOff = Lh, e.CigaretteOffIcon = Lh, e.Circle = zh, e.CircleAlert = X, e.CircleAlertIcon = X, e.CircleArrowDown = N, e.CircleArrowDownIcon = N, e.CircleArrowLeft = K, e.CircleArrowLeftIcon = K, e.CircleArrowOutDownLeft = J, e.CircleArrowOutDownLeftIcon = J, e.CircleArrowOutDownRight = Q, e.CircleArrowOutDownRightIcon = Q, e.CircleArrowOutUpLeft = Y, e.CircleArrowOutUpLeftIcon = Y, e.CircleArrowOutUpRight = _, e.CircleArrowOutUpRightIcon = _, e.CircleArrowRight = $, e.CircleArrowRightIcon = $, e.CircleArrowUp = e1, e.CircleArrowUpIcon = e1, e.CircleCheck = t1, e.CircleCheckBig = a1, e.CircleCheckBigIcon = a1, e.CircleCheckIcon = t1, e.CircleChevronDown = c1, e.CircleChevronDownIcon = c1, e.CircleChevronLeft = o1, e.CircleChevronLeftIcon = o1, e.CircleChevronRight = h1, e.CircleChevronRightIcon = h1, e.CircleChevronUp = i1, e.CircleChevronUpIcon = i1, e.CircleDashed = Ch, e.CircleDashedIcon = Ch, e.CircleDivide = d1, e.CircleDivideIcon = d1, e.CircleDollarSign = wh, e.CircleDollarSignIcon = wh, e.CircleDot = Sh, e.CircleDotDashed = fh, e.CircleDotDashedIcon = fh, e.CircleDotIcon = Sh, e.CircleEllipsis = Ih, e.CircleEllipsisIcon = Ih, e.CircleEqual = qh, e.CircleEqualIcon = qh, e.CircleFadingArrowUp = bh, e.CircleFadingArrowUpIcon = bh, e.CircleFadingPlus = Ah, e.CircleFadingPlusIcon = Ah, e.CircleGauge = r1, e.CircleGaugeIcon = r1, e.CircleHelp = n1, e.CircleHelpIcon = n1, e.CircleIcon = zh, e.CircleMinus = y1, e.CircleMinusIcon = y1, e.CircleOff = Hh, e.CircleOffIcon = Hh, e.CircleParking = k1, e.CircleParkingIcon = k1, e.CircleParkingOff = l1, e.CircleParkingOffIcon = l1, e.CirclePause = p1, e.CirclePauseIcon = p1, e.CirclePercent = s1, e.CirclePercentIcon = s1, e.CirclePlay = u1, e.CirclePlayIcon = u1, e.CirclePlus = M1, e.CirclePlusIcon = M1, e.CirclePower = g1, e.CirclePowerIcon = g1, e.CircleSlash = Ph, e.CircleSlash2 = v1, e.CircleSlash2Icon = v1, e.CircleSlashIcon = Ph, e.CircleSlashed = v1, e.CircleSlashedIcon = v1, e.CircleStop = m1, e.CircleStopIcon = m1, e.CircleUser = x1, e.CircleUserIcon = x1, e.CircleUserRound = L1, e.CircleUserRoundIcon = L1, e.CircleX = C1, e.CircleXIcon = C1, e.CircuitBoard = Bh, e.CircuitBoardIcon = Bh, e.Citrus = Fh, e.CitrusIcon = Fh, e.Clapperboard = Vh, e.ClapperboardIcon = Vh, e.Clipboard = Wh, e.ClipboardCheck = Dh, e.ClipboardCheckIcon = Dh, e.ClipboardCopy = Rh, e.ClipboardCopyIcon = Rh, e.ClipboardEdit = f1, e.ClipboardEditIcon = f1, e.ClipboardIcon = Wh, e.ClipboardList = jh, e.ClipboardListIcon = jh, e.ClipboardMinus = Th, e.ClipboardMinusIcon = Th, e.ClipboardPaste = Oh, e.ClipboardPasteIcon = Oh, e.ClipboardPen = f1, e.ClipboardPenIcon = f1, e.ClipboardPenLine = w1, e.ClipboardPenLineIcon = w1, e.ClipboardPlus = Uh, e.ClipboardPlusIcon = Uh, e.ClipboardSignature = w1, e.ClipboardSignatureIcon = w1, e.ClipboardType = Gh, e.ClipboardTypeIcon = Gh, e.ClipboardX = Zh, e.ClipboardXIcon = Zh, e.Clock = ii, e.Clock1 = Eh, e.Clock10 = Xh, e.Clock10Icon = Xh, e.Clock11 = Nh, e.Clock11Icon = Nh, e.Clock12 = Kh, e.Clock12Icon = Kh, e.Clock1Icon = Eh, e.Clock2 = Jh, e.Clock2Icon = Jh, e.Clock3 = Qh, e.Clock3Icon = Qh, e.Clock4 = Yh, e.Clock4Icon = Yh, e.Clock5 = _h, e.Clock5Icon = _h, e.Clock6 = $h, e.Clock6Icon = $h, e.Clock7 = ei, e.Clock7Icon = ei, e.Clock8 = ai, e.Clock8Icon = ai, e.Clock9 = ti, e.Clock9Icon = ti, e.ClockAlert = ci, e.ClockAlertIcon = ci, e.ClockArrowDown = oi, e.ClockArrowDownIcon = oi, e.ClockArrowUp = hi, e.ClockArrowUpIcon = hi, e.ClockIcon = ii, e.Cloud = xi, e.CloudAlert = di, e.CloudAlertIcon = di, e.CloudCog = ri, e.CloudCogIcon = ri, e.CloudDownload = S1, e.CloudDownloadIcon = S1, e.CloudDrizzle = ni, e.CloudDrizzleIcon = ni, e.CloudFog = yi, e.CloudFogIcon = yi, e.CloudHail = li, e.CloudHailIcon = li, e.CloudIcon = xi, e.CloudLightning = ki, e.CloudLightningIcon = ki, e.CloudMoon = si, e.CloudMoonIcon = si, e.CloudMoonRain = pi, e.CloudMoonRainIcon = pi, e.CloudOff = ui, e.CloudOffIcon = ui, e.CloudRain = gi, e.CloudRainIcon = gi, e.CloudRainWind = Mi, e.CloudRainWindIcon = Mi, e.CloudSnow = vi, e.CloudSnowIcon = vi, e.CloudSun = Li, e.CloudSunIcon = Li, e.CloudSunRain = mi, e.CloudSunRainIcon = mi, e.CloudUpload = I1, e.CloudUploadIcon = I1, e.Cloudy = Ci, e.CloudyIcon = Ci, e.Clover = wi, e.CloverIcon = wi, e.Club = fi, e.ClubIcon = fi, e.Code = Si, e.Code2 = q1, e.Code2Icon = q1, e.CodeIcon = Si, e.CodeSquare = _e, e.CodeSquareIcon = _e, e.CodeXml = q1, e.CodeXmlIcon = q1, e.Codepen = Ii, e.CodepenIcon = Ii, e.Codesandbox = qi, e.CodesandboxIcon = qi, e.Coffee = bi, e.CoffeeIcon = bi, e.Cog = Ai, e.CogIcon = Ai, e.Coins = Hi, e.CoinsIcon = Hi, e.Columns = b1, e.Columns2 = b1, e.Columns2Icon = b1, e.Columns3 = A1, e.Columns3Icon = A1, e.Columns4 = Pi, e.Columns4Icon = Pi, e.ColumnsIcon = b1, e.Combine = zi, e.CombineIcon = zi, e.Command = Bi, e.CommandIcon = Bi, e.Compass = Fi, e.CompassIcon = Fi, e.Component = Vi, e.ComponentIcon = Vi, e.Computer = Di, e.ComputerIcon = Di, e.ConciergeBell = Ri, e.ConciergeBellIcon = Ri, e.Cone = ji, e.ConeIcon = ji, e.Construction = Ti, e.ConstructionIcon = Ti, e.Contact = Oi, e.Contact2 = H1, e.Contact2Icon = H1, e.ContactIcon = Oi, e.ContactRound = H1, e.ContactRoundIcon = H1, e.Container = Ui, e.ContainerIcon = Ui, e.Contrast = Gi, e.ContrastIcon = Gi, e.Cookie = Zi, e.CookieIcon = Zi, e.CookingPot = Wi, e.CookingPotIcon = Wi, e.Copy = Qi, e.CopyCheck = Ei, e.CopyCheckIcon = Ei, e.CopyIcon = Qi, e.CopyMinus = Xi, e.CopyMinusIcon = Xi, e.CopyPlus = Ni, e.CopyPlusIcon = Ni, e.CopySlash = Ki, e.CopySlashIcon = Ki, e.CopyX = Ji, e.CopyXIcon = Ji, e.Copyleft = Yi, e.CopyleftIcon = Yi, e.Copyright = _i, e.CopyrightIcon = _i, e.CornerDownLeft = $i, e.CornerDownLeftIcon = $i, e.CornerDownRight = ed, e.CornerDownRightIcon = ed, e.CornerLeftDown = ad, e.CornerLeftDownIcon = ad, e.CornerLeftUp = td, e.CornerLeftUpIcon = td, e.CornerRightDown = cd, e.CornerRightDownIcon = cd, e.CornerRightUp = od, e.CornerRightUpIcon = od, e.CornerUpLeft = hd, e.CornerUpLeftIcon = hd, e.CornerUpRight = id, e.CornerUpRightIcon = id, e.Cpu = dd, e.CpuIcon = dd, e.CreativeCommons = rd, e.CreativeCommonsIcon = rd, e.CreditCard = nd, e.CreditCardIcon = nd, e.Croissant = yd, e.CroissantIcon = yd, e.Crop = ld, e.CropIcon = ld, e.Cross = kd, e.CrossIcon = kd, e.Crosshair = pd, e.CrosshairIcon = pd, e.Crown = sd, e.CrownIcon = sd, e.Cuboid = ud, e.CuboidIcon = ud, e.CupSoda = Md, e.CupSodaIcon = Md, e.CurlyBraces = P, e.CurlyBracesIcon = P, e.Currency = gd, e.CurrencyIcon = gd, e.Cylinder = vd, e.CylinderIcon = vd, e.Dam = md, e.DamIcon = md, e.Database = Cd, e.DatabaseBackup = Ld, e.DatabaseBackupIcon = Ld, e.DatabaseIcon = Cd, e.DatabaseZap = xd, e.DatabaseZapIcon = xd, e.Delete = wd, e.DeleteIcon = wd, e.Dessert = fd, e.DessertIcon = fd, e.Diameter = Sd, e.DiameterIcon = Sd, e.Diamond = bd, e.DiamondIcon = bd, e.DiamondMinus = Id, e.DiamondMinusIcon = Id, e.DiamondPercent = P1, e.DiamondPercentIcon = P1, e.DiamondPlus = qd, e.DiamondPlusIcon = qd, e.Dice1 = Ad, e.Dice1Icon = Ad, e.Dice2 = Hd, e.Dice2Icon = Hd, e.Dice3 = Pd, e.Dice3Icon = Pd, e.Dice4 = zd, e.Dice4Icon = zd, e.Dice5 = Bd, e.Dice5Icon = Bd, e.Dice6 = Fd, e.Dice6Icon = Fd, e.Dices = Vd, e.DicesIcon = Vd, e.Diff = Dd, e.DiffIcon = Dd, e.Disc = Od, e.Disc2 = Rd, e.Disc2Icon = Rd, e.Disc3 = jd, e.Disc3Icon = jd, e.DiscAlbum = Td, e.DiscAlbumIcon = Td, e.DiscIcon = Od, e.Divide = Ud, e.DivideCircle = d1, e.DivideCircleIcon = d1, e.DivideIcon = Ud, e.DivideSquare = t2, e.DivideSquareIcon = t2, e.Dna = Zd, e.DnaIcon = Zd, e.DnaOff = Gd, e.DnaOffIcon = Gd, e.Dock = Wd, e.DockIcon = Wd, e.Dog = Ed, e.DogIcon = Ed, e.DollarSign = Xd, e.DollarSignIcon = Xd, e.Donut = Nd, e.DonutIcon = Nd, e.DoorClosed = Kd, e.DoorClosedIcon = Kd, e.DoorOpen = Jd, e.DoorOpenIcon = Jd, e.Dot = Qd, e.DotIcon = Qd, e.DotSquare = c2, e.DotSquareIcon = c2, e.Download = Yd, e.DownloadCloud = S1, e.DownloadCloudIcon = S1, e.DownloadIcon = Yd, e.DraftingCompass = _d, e.DraftingCompassIcon = _d, e.Drama = $d, e.DramaIcon = $d, e.Dribbble = er, e.DribbbleIcon = er, e.Drill = ar, e.DrillIcon = ar, e.Droplet = cr, e.DropletIcon = cr, e.DropletOff = tr, e.DropletOffIcon = tr, e.Droplets = or, e.DropletsIcon = or, e.Drum = hr, e.DrumIcon = hr, e.Drumstick = ir, e.DrumstickIcon = ir, e.Dumbbell = dr, e.DumbbellIcon = dr, e.Ear = nr, e.EarIcon = nr, e.EarOff = rr, e.EarOffIcon = rr, e.Earth = z1, e.EarthIcon = z1, e.EarthLock = yr, e.EarthLockIcon = yr, e.Eclipse = lr, e.EclipseIcon = lr, e.Edit = r, e.Edit2 = Le, e.Edit2Icon = Le, e.Edit3 = me, e.Edit3Icon = me, e.EditIcon = r, e.Egg = sr, e.EggFried = kr, e.EggFriedIcon = kr, e.EggIcon = sr, e.EggOff = pr, e.EggOffIcon = pr, e.Ellipsis = F1, e.EllipsisIcon = F1, e.EllipsisVertical = B1, e.EllipsisVerticalIcon = B1, e.Equal = gr, e.EqualApproximately = ur, e.EqualApproximatelyIcon = ur, e.EqualIcon = gr, e.EqualNot = Mr, e.EqualNotIcon = Mr, e.EqualSquare = o2, e.EqualSquareIcon = o2, e.Eraser = vr, e.EraserIcon = vr, e.EthernetPort = mr, e.EthernetPortIcon = mr, e.Euro = Lr, e.EuroIcon = Lr, e.Expand = xr, e.ExpandIcon = xr, e.ExternalLink = Cr, e.ExternalLinkIcon = Cr, e.Eye = Sr, e.EyeClosed = wr, e.EyeClosedIcon = wr, e.EyeIcon = Sr, e.EyeOff = fr, e.EyeOffIcon = fr, e.Facebook = Ir, e.FacebookIcon = Ir, e.Factory = qr, e.FactoryIcon = qr, e.Fan = br, e.FanIcon = br, e.FastForward = Ar, e.FastForwardIcon = Ar, e.Feather = Hr, e.FeatherIcon = Hr, e.Fence = Pr, e.FenceIcon = Pr, e.FerrisWheel = zr, e.FerrisWheelIcon = zr, e.Figma = Br, e.FigmaIcon = Br, e.File = Pn, e.FileArchive = Fr, e.FileArchiveIcon = Fr, e.FileAudio = Dr, e.FileAudio2 = Vr, e.FileAudio2Icon = Vr, e.FileAudioIcon = Dr, e.FileAxis3D = V1, e.FileAxis3DIcon = V1, e.FileAxis3d = V1, e.FileAxis3dIcon = V1, e.FileBadge = jr, e.FileBadge2 = Rr, e.FileBadge2Icon = Rr, e.FileBadgeIcon = jr, e.FileBarChart = D1, e.FileBarChart2 = R1, e.FileBarChart2Icon = R1, e.FileBarChartIcon = D1, e.FileBox = Tr, e.FileBoxIcon = Tr, e.FileChartColumn = R1, e.FileChartColumnIcon = R1, e.FileChartColumnIncreasing = D1, e.FileChartColumnIncreasingIcon = D1, e.FileChartLine = j1, e.FileChartLineIcon = j1, e.FileChartPie = T1, e.FileChartPieIcon = T1, e.FileCheck = Ur, e.FileCheck2 = Or, e.FileCheck2Icon = Or, e.FileCheckIcon = Ur, e.FileClock = Gr, e.FileClockIcon = Gr, e.FileCode = Wr, e.FileCode2 = Zr, e.FileCode2Icon = Zr, e.FileCodeIcon = Wr, e.FileCog = O1, e.FileCog2 = O1, e.FileCog2Icon = O1, e.FileCogIcon = O1, e.FileDiff = Er, e.FileDiffIcon = Er, e.FileDigit = Xr, e.FileDigitIcon = Xr, e.FileDown = Nr, e.FileDownIcon = Nr, e.FileEdit = G1, e.FileEditIcon = G1, e.FileHeart = Kr, e.FileHeartIcon = Kr, e.FileIcon = Pn, e.FileImage = Jr, e.FileImageIcon = Jr, e.FileInput = Qr, e.FileInputIcon = Qr, e.FileJson = _r, e.FileJson2 = Yr, e.FileJson2Icon = Yr, e.FileJsonIcon = _r, e.FileKey = en, e.FileKey2 = $r, e.FileKey2Icon = $r, e.FileKeyIcon = en, e.FileLineChart = j1, e.FileLineChartIcon = j1, e.FileLock = tn, e.FileLock2 = an, e.FileLock2Icon = an, e.FileLockIcon = tn, e.FileMinus = on, e.FileMinus2 = cn, e.FileMinus2Icon = cn, e.FileMinusIcon = on, e.FileMusic = hn, e.FileMusicIcon = hn, e.FileOutput = dn, e.FileOutputIcon = dn, e.FilePen = G1, e.FilePenIcon = G1, e.FilePenLine = U1, e.FilePenLineIcon = U1, e.FilePieChart = T1, e.FilePieChartIcon = T1, e.FilePlus = nn, e.FilePlus2 = rn, e.FilePlus2Icon = rn, e.FilePlusIcon = nn, e.FileQuestion = yn, e.FileQuestionIcon = yn, e.FileScan = ln, e.FileScanIcon = ln, e.FileSearch = pn, e.FileSearch2 = kn, e.FileSearch2Icon = kn, e.FileSearchIcon = pn, e.FileSignature = U1, e.FileSignatureIcon = U1, e.FileSliders = sn, e.FileSlidersIcon = sn, e.FileSpreadsheet = un, e.FileSpreadsheetIcon = un, e.FileStack = Mn, e.FileStackIcon = Mn, e.FileSymlink = gn, e.FileSymlinkIcon = gn, e.FileTerminal = vn, e.FileTerminalIcon = vn, e.FileText = mn, e.FileTextIcon = mn, e.FileType = xn, e.FileType2 = Ln, e.FileType2Icon = Ln, e.FileTypeIcon = xn, e.FileUp = Cn, e.FileUpIcon = Cn, e.FileUser = wn, e.FileUserIcon = wn, e.FileVideo = Sn, e.FileVideo2 = fn, e.FileVideo2Icon = fn, e.FileVideoIcon = Sn, e.FileVolume = qn, e.FileVolume2 = In, e.FileVolume2Icon = In, e.FileVolumeIcon = qn, e.FileWarning = bn, e.FileWarningIcon = bn, e.FileX = Hn, e.FileX2 = An, e.FileX2Icon = An, e.FileXIcon = Hn, e.Files = zn, e.FilesIcon = zn, e.Film = Bn, e.FilmIcon = Bn, e.Filter = Vn, e.FilterIcon = Vn, e.FilterX = Fn, e.FilterXIcon = Fn, e.Fingerprint = Dn, e.FingerprintIcon = Dn, e.FireExtinguisher = Rn, e.FireExtinguisherIcon = Rn, e.Fish = On, e.FishIcon = On, e.FishOff = jn, e.FishOffIcon = jn, e.FishSymbol = Tn, e.FishSymbolIcon = Tn, e.Flag = Wn, e.FlagIcon = Wn, e.FlagOff = Un, e.FlagOffIcon = Un, e.FlagTriangleLeft = Gn, e.FlagTriangleLeftIcon = Gn, e.FlagTriangleRight = Zn, e.FlagTriangleRightIcon = Zn, e.Flame = Xn, e.FlameIcon = Xn, e.FlameKindling = En, e.FlameKindlingIcon = En, e.Flashlight = Kn, e.FlashlightIcon = Kn, e.FlashlightOff = Nn, e.FlashlightOffIcon = Nn, e.FlaskConical = Qn, e.FlaskConicalIcon = Qn, e.FlaskConicalOff = Jn, e.FlaskConicalOffIcon = Jn, e.FlaskRound = Yn, e.FlaskRoundIcon = Yn, e.FlipHorizontal = $n, e.FlipHorizontal2 = _n, e.FlipHorizontal2Icon = _n, e.FlipHorizontalIcon = $n, e.FlipVertical = ay, e.FlipVertical2 = ey, e.FlipVertical2Icon = ey, e.FlipVerticalIcon = ay, e.Flower = cy, e.Flower2 = ty, e.Flower2Icon = ty, e.FlowerIcon = cy, e.Focus = oy, e.FocusIcon = oy, e.FoldHorizontal = hy, e.FoldHorizontalIcon = hy, e.FoldVertical = iy, e.FoldVerticalIcon = iy, e.Folder = Fy, e.FolderArchive = dy, e.FolderArchiveIcon = dy, e.FolderCheck = ry, e.FolderCheckIcon = ry, e.FolderClock = ny, e.FolderClockIcon = ny, e.FolderClosed = yy, e.FolderClosedIcon = yy, e.FolderCode = ly, e.FolderCodeIcon = ly, e.FolderCog = Z1, e.FolderCog2 = Z1, e.FolderCog2Icon = Z1, e.FolderCogIcon = Z1, e.FolderDot = ky, e.FolderDotIcon = ky, e.FolderDown = py, e.FolderDownIcon = py, e.FolderEdit = W1, e.FolderEditIcon = W1, e.FolderGit = uy, e.FolderGit2 = sy, e.FolderGit2Icon = sy, e.FolderGitIcon = uy, e.FolderHeart = My, e.FolderHeartIcon = My, e.FolderIcon = Fy, e.FolderInput = gy, e.FolderInputIcon = gy, e.FolderKanban = vy, e.FolderKanbanIcon = vy, e.FolderKey = my, e.FolderKeyIcon = my, e.FolderLock = Ly, e.FolderLockIcon = Ly, e.FolderMinus = xy, e.FolderMinusIcon = xy, e.FolderOpen = wy, e.FolderOpenDot = Cy, e.FolderOpenDotIcon = Cy, e.FolderOpenIcon = wy, e.FolderOutput = fy, e.FolderOutputIcon = fy, e.FolderPen = W1, e.FolderPenIcon = W1, e.FolderPlus = Sy, e.FolderPlusIcon = Sy, e.FolderRoot = Iy, e.FolderRootIcon = Iy, e.FolderSearch = by, e.FolderSearch2 = qy, e.FolderSearch2Icon = qy, e.FolderSearchIcon = by, e.FolderSymlink = Ay, e.FolderSymlinkIcon = Ay, e.FolderSync = Hy, e.FolderSyncIcon = Hy, e.FolderTree = Py, e.FolderTreeIcon = Py, e.FolderUp = zy, e.FolderUpIcon = zy, e.FolderX = By, e.FolderXIcon = By, e.Folders = Vy, e.FoldersIcon = Vy, e.Footprints = Dy, e.FootprintsIcon = Dy, e.ForkKnife = W2, e.ForkKnifeCrossed = Z2, e.ForkKnifeCrossedIcon = Z2, e.ForkKnifeIcon = W2, e.Forklift = Ry, e.ForkliftIcon = Ry, e.FormInput = Ce, e.FormInputIcon = Ce, e.Forward = jy, e.ForwardIcon = jy, e.Frame = Ty, e.FrameIcon = Ty, e.Framer = Oy, e.FramerIcon = Oy, e.Frown = Uy, e.FrownIcon = Uy, e.Fuel = Gy, e.FuelIcon = Gy, e.Fullscreen = Zy, e.FullscreenIcon = Zy, e.FunctionSquare = h2, e.FunctionSquareIcon = h2, e.GalleryHorizontal = Ey, e.GalleryHorizontalEnd = Wy, e.GalleryHorizontalEndIcon = Wy, e.GalleryHorizontalIcon = Ey, e.GalleryThumbnails = Xy, e.GalleryThumbnailsIcon = Xy, e.GalleryVertical = Ky, e.GalleryVerticalEnd = Ny, e.GalleryVerticalEndIcon = Ny, e.GalleryVerticalIcon = Ky, e.Gamepad = Qy, e.Gamepad2 = Jy, e.Gamepad2Icon = Jy, e.GamepadIcon = Qy, e.GanttChart = Z, e.GanttChartIcon = Z, e.GanttChartSquare = p, e.GanttChartSquareIcon = p, e.Gauge = Yy, e.GaugeCircle = r1, e.GaugeCircleIcon = r1, e.GaugeIcon = Yy, e.Gavel = _y, e.GavelIcon = _y, e.Gem = $y, e.GemIcon = $y, e.Ghost = el, e.GhostIcon = el, e.Gift = al, e.GiftIcon = al, e.GitBranch = cl, e.GitBranchIcon = cl, e.GitBranchPlus = tl, e.GitBranchPlusIcon = tl, e.GitCommit = E1, e.GitCommitHorizontal = E1, e.GitCommitHorizontalIcon = E1, e.GitCommitIcon = E1, e.GitCommitVertical = ol, e.GitCommitVerticalIcon = ol, e.GitCompare = il, e.GitCompareArrows = hl, e.GitCompareArrowsIcon = hl, e.GitCompareIcon = il, e.GitFork = dl, e.GitForkIcon = dl, e.GitGraph = rl, e.GitGraphIcon = rl, e.GitMerge = nl, e.GitMergeIcon = nl, e.GitPullRequest = ul, e.GitPullRequestArrow = yl, e.GitPullRequestArrowIcon = yl, e.GitPullRequestClosed = ll, e.GitPullRequestClosedIcon = ll, e.GitPullRequestCreate = pl, e.GitPullRequestCreateArrow = kl, e.GitPullRequestCreateArrowIcon = kl, e.GitPullRequestCreateIcon = pl, e.GitPullRequestDraft = sl, e.GitPullRequestDraftIcon = sl, e.GitPullRequestIcon = ul, e.Github = Ml, e.GithubIcon = Ml, e.Gitlab = gl, e.GitlabIcon = gl, e.GlassWater = vl, e.GlassWaterIcon = vl, e.Glasses = ml, e.GlassesIcon = ml, e.Globe = xl, e.Globe2 = z1, e.Globe2Icon = z1, e.GlobeIcon = xl, e.GlobeLock = Ll, e.GlobeLockIcon = Ll, e.Goal = Cl, e.GoalIcon = Cl, e.Grab = wl, e.GrabIcon = wl, e.GraduationCap = fl, e.GraduationCapIcon = fl, e.Grape = Sl, e.GrapeIcon = Sl, e.Grid = k, e.Grid2X2 = N1, e.Grid2X2Icon = N1, e.Grid2X2Plus = X1, e.Grid2X2PlusIcon = X1, e.Grid2x2 = N1, e.Grid2x2Check = Il, e.Grid2x2CheckIcon = Il, e.Grid2x2Icon = N1, e.Grid2x2Plus = X1, e.Grid2x2PlusIcon = X1, e.Grid2x2X = ql, e.Grid2x2XIcon = ql, e.Grid3X3 = k, e.Grid3X3Icon = k, e.Grid3x3 = k, e.Grid3x3Icon = k, e.GridIcon = k, e.Grip = Hl, e.GripHorizontal = bl, e.GripHorizontalIcon = bl, e.GripIcon = Hl, e.GripVertical = Al, e.GripVerticalIcon = Al, e.Group = Pl, e.GroupIcon = Pl, e.Guitar = zl, e.GuitarIcon = zl, e.Ham = Bl, e.HamIcon = Bl, e.Hammer = Fl, e.HammerIcon = Fl, e.Hand = Tl, e.HandCoins = Vl, e.HandCoinsIcon = Vl, e.HandHeart = Dl, e.HandHeartIcon = Dl, e.HandHelping = K1, e.HandHelpingIcon = K1, e.HandIcon = Tl, e.HandMetal = Rl, e.HandMetalIcon = Rl, e.HandPlatter = jl, e.HandPlatterIcon = jl, e.Handshake = Ol, e.HandshakeIcon = Ol, e.HardDrive = Zl, e.HardDriveDownload = Ul, e.HardDriveDownloadIcon = Ul, e.HardDriveIcon = Zl, e.HardDriveUpload = Gl, e.HardDriveUploadIcon = Gl, e.HardHat = Wl, e.HardHatIcon = Wl, e.Hash = El, e.HashIcon = El, e.Haze = Xl, e.HazeIcon = Xl, e.HdmiPort = Nl, e.HdmiPortIcon = Nl, e.Heading = ek, e.Heading1 = Kl, e.Heading1Icon = Kl, e.Heading2 = Jl, e.Heading2Icon = Jl, e.Heading3 = Ql, e.Heading3Icon = Ql, e.Heading4 = Yl, e.Heading4Icon = Yl, e.Heading5 = _l, e.Heading5Icon = _l, e.Heading6 = $l, e.Heading6Icon = $l, e.HeadingIcon = ek, e.HeadphoneOff = ak, e.HeadphoneOffIcon = ak, e.Headphones = tk, e.HeadphonesIcon = tk, e.Headset = ck, e.HeadsetIcon = ck, e.Heart = rk, e.HeartCrack = ok, e.HeartCrackIcon = ok, e.HeartHandshake = hk, e.HeartHandshakeIcon = hk, e.HeartIcon = rk, e.HeartOff = ik, e.HeartOffIcon = ik, e.HeartPulse = dk, e.HeartPulseIcon = dk, e.Heater = nk, e.HeaterIcon = nk, e.HelpCircle = n1, e.HelpCircleIcon = n1, e.HelpingHand = K1, e.HelpingHandIcon = K1, e.Hexagon = yk, e.HexagonIcon = yk, e.Highlighter = lk, e.HighlighterIcon = lk, e.History = kk, e.HistoryIcon = kk, e.Home = J1, e.HomeIcon = J1, e.Hop = sk, e.HopIcon = sk, e.HopOff = pk, e.HopOffIcon = pk, e.Hospital = uk, e.HospitalIcon = uk, e.Hotel = Mk, e.HotelIcon = Mk, e.Hourglass = gk, e.HourglassIcon = gk, e.House = J1, e.HouseIcon = J1, e.HousePlug = vk, e.HousePlugIcon = vk, e.HousePlus = mk, e.HousePlusIcon = mk, e.IceCream = Y1, e.IceCream2 = Q1, e.IceCream2Icon = Q1, e.IceCreamBowl = Q1, e.IceCreamBowlIcon = Q1, e.IceCreamCone = Y1, e.IceCreamConeIcon = Y1, e.IceCreamIcon = Y1, e.Icon = M, e.IdCard = Lk, e.IdCardIcon = Lk, e.Image = bk, e.ImageDown = xk, e.ImageDownIcon = xk, e.ImageIcon = bk, e.ImageMinus = Ck, e.ImageMinusIcon = Ck, e.ImageOff = wk, e.ImageOffIcon = wk, e.ImagePlay = fk, e.ImagePlayIcon = fk, e.ImagePlus = Sk, e.ImagePlusIcon = Sk, e.ImageUp = Ik, e.ImageUpIcon = Ik, e.ImageUpscale = qk, e.ImageUpscaleIcon = qk, e.Images = Ak, e.ImagesIcon = Ak, e.Import = Hk, e.ImportIcon = Hk, e.Inbox = Pk, e.InboxIcon = Pk, e.Indent = $1, e.IndentDecrease = _1, e.IndentDecreaseIcon = _1, e.IndentIcon = $1, e.IndentIncrease = $1, e.IndentIncreaseIcon = $1, e.IndianRupee = zk, e.IndianRupeeIcon = zk, e.Infinity = Bk, e.InfinityIcon = Bk, e.Info = Fk, e.InfoIcon = Fk, e.Inspect = l2, e.InspectIcon = l2, e.InspectionPanel = Vk, e.InspectionPanelIcon = Vk, e.Instagram = Dk, e.InstagramIcon = Dk, e.Italic = Rk, e.ItalicIcon = Rk, e.IterationCcw = jk, e.IterationCcwIcon = jk, e.IterationCw = Tk, e.IterationCwIcon = Tk, e.JapaneseYen = Ok, e.JapaneseYenIcon = Ok, e.Joystick = Uk, e.JoystickIcon = Uk, e.Kanban = Gk, e.KanbanIcon = Gk, e.KanbanSquare = i2, e.KanbanSquareDashed = $e, e.KanbanSquareDashedIcon = $e, e.KanbanSquareIcon = i2, e.Key = Ek, e.KeyIcon = Ek, e.KeyRound = Zk, e.KeyRoundIcon = Zk, e.KeySquare = Wk, e.KeySquareIcon = Wk, e.Keyboard = Kk, e.KeyboardIcon = Kk, e.KeyboardMusic = Xk, e.KeyboardMusicIcon = Xk, e.KeyboardOff = Nk, e.KeyboardOffIcon = Nk, e.Lamp = e4, e.LampCeiling = Jk, e.LampCeilingIcon = Jk, e.LampDesk = Qk, e.LampDeskIcon = Qk, e.LampFloor = Yk, e.LampFloorIcon = Yk, e.LampIcon = e4, e.LampWallDown = _k, e.LampWallDownIcon = _k, e.LampWallUp = $k, e.LampWallUpIcon = $k, e.LandPlot = a4, e.LandPlotIcon = a4, e.Landmark = t4, e.LandmarkIcon = t4, e.Languages = c4, e.LanguagesIcon = c4, e.Laptop = h4, e.Laptop2 = ee, e.Laptop2Icon = ee, e.LaptopIcon = h4, e.LaptopMinimal = ee, e.LaptopMinimalCheck = o4, e.LaptopMinimalCheckIcon = o4, e.LaptopMinimalIcon = ee, e.Lasso = d4, e.LassoIcon = d4, e.LassoSelect = i4, e.LassoSelectIcon = i4, e.Laugh = r4, e.LaughIcon = r4, e.Layers = ae, e.Layers2 = n4, e.Layers2Icon = n4, e.Layers3 = ae, e.Layers3Icon = ae, e.LayersIcon = ae, e.Layout = ve, e.LayoutDashboard = y4, e.LayoutDashboardIcon = y4, e.LayoutGrid = l4, e.LayoutGridIcon = l4, e.LayoutIcon = ve, e.LayoutList = k4, e.LayoutListIcon = k4, e.LayoutPanelLeft = p4, e.LayoutPanelLeftIcon = p4, e.LayoutPanelTop = s4, e.LayoutPanelTopIcon = s4, e.LayoutTemplate = u4, e.LayoutTemplateIcon = u4, e.Leaf = M4, e.LeafIcon = M4, e.LeafyGreen = g4, e.LeafyGreenIcon = g4, e.Lectern = v4, e.LecternIcon = v4, e.LetterText = m4, e.LetterTextIcon = m4, e.Library = x4, e.LibraryBig = L4, e.LibraryBigIcon = L4, e.LibraryIcon = x4, e.LibrarySquare = d2, e.LibrarySquareIcon = d2, e.LifeBuoy = C4, e.LifeBuoyIcon = C4, e.Ligature = w4, e.LigatureIcon = w4, e.Lightbulb = S4, e.LightbulbIcon = S4, e.LightbulbOff = f4, e.LightbulbOffIcon = f4, e.LineChart = O, e.LineChartIcon = O, e.Link = b4, e.Link2 = q4, e.Link2Icon = q4, e.Link2Off = I4, e.Link2OffIcon = I4, e.LinkIcon = b4, e.Linkedin = A4, e.LinkedinIcon = A4, e.List = X4, e.ListCheck = H4, e.ListCheckIcon = H4, e.ListChecks = P4, e.ListChecksIcon = P4, e.ListCollapse = z4, e.ListCollapseIcon = z4, e.ListEnd = B4, e.ListEndIcon = B4, e.ListFilter = V4, e.ListFilterIcon = V4, e.ListFilterPlus = F4, e.ListFilterPlusIcon = F4, e.ListIcon = X4, e.ListMinus = D4, e.ListMinusIcon = D4, e.ListMusic = R4, e.ListMusicIcon = R4, e.ListOrdered = j4, e.ListOrderedIcon = j4, e.ListPlus = T4, e.ListPlusIcon = T4, e.ListRestart = O4, e.ListRestartIcon = O4, e.ListStart = U4, e.ListStartIcon = U4, e.ListTodo = G4, e.ListTodoIcon = G4, e.ListTree = Z4, e.ListTreeIcon = Z4, e.ListVideo = W4, e.ListVideoIcon = W4, e.ListX = E4, e.ListXIcon = E4, e.Loader = K4, e.Loader2 = te, e.Loader2Icon = te, e.LoaderCircle = te, e.LoaderCircleIcon = te, e.LoaderIcon = K4, e.LoaderPinwheel = N4, e.LoaderPinwheelIcon = N4, e.Locate = Y4, e.LocateFixed = J4, e.LocateFixedIcon = J4, e.LocateIcon = Y4, e.LocateOff = Q4, e.LocateOffIcon = Q4, e.Lock = $4, e.LockIcon = $4, e.LockKeyhole = _4, e.LockKeyholeIcon = _4, e.LockKeyholeOpen = ce, e.LockKeyholeOpenIcon = ce, e.LockOpen = oe, e.LockOpenIcon = oe, e.LogIn = ep, e.LogInIcon = ep, e.LogOut = ap, e.LogOutIcon = ap, e.Logs = tp, e.LogsIcon = tp, e.Lollipop = cp, e.LollipopIcon = cp, e.LucideAArrowDown = K2, e.LucideAArrowUp = J2, e.LucideALargeSmall = o, e.LucideAccessibility = n, e.LucideActivity = Q2, e.LucideActivitySquare = Pe, e.LucideAirVent = $2, e.LucideAirplay = ea, e.LucideAlarmCheck = g, e.LucideAlarmClock = ta, e.LucideAlarmClockCheck = g, e.LucideAlarmClockMinus = v, e.LucideAlarmClockOff = aa, e.LucideAlarmClockPlus = m, e.LucideAlarmMinus = v, e.LucideAlarmPlus = m, e.LucideAlarmSmoke = ca, e.LucideAlbum = oa, e.LucideAlertCircle = X, e.LucideAlertOctagon = de, e.LucideAlertTriangle = B2, e.LucideAlignCenter = da, e.LucideAlignCenterHorizontal = ha, e.LucideAlignCenterVertical = ia, e.LucideAlignEndHorizontal = ra, e.LucideAlignEndVertical = na, e.LucideAlignHorizontalDistributeCenter = ya, e.LucideAlignHorizontalDistributeEnd = la, e.LucideAlignHorizontalDistributeStart = ka, e.LucideAlignHorizontalJustifyCenter = pa, e.LucideAlignHorizontalJustifyEnd = sa, e.LucideAlignHorizontalJustifyStart = ua, e.LucideAlignHorizontalSpaceAround = Ma, e.LucideAlignHorizontalSpaceBetween = ga, e.LucideAlignJustify = va, e.LucideAlignLeft = ma, e.LucideAlignRight = La, e.LucideAlignStartHorizontal = xa, e.LucideAlignStartVertical = Ca, e.LucideAlignVerticalDistributeCenter = wa, e.LucideAlignVerticalDistributeEnd = fa, e.LucideAlignVerticalDistributeStart = Sa, e.LucideAlignVerticalJustifyCenter = Ia, e.LucideAlignVerticalJustifyEnd = qa, e.LucideAlignVerticalJustifyStart = ba, e.LucideAlignVerticalSpaceAround = Aa, e.LucideAlignVerticalSpaceBetween = Ha, e.LucideAmbulance = Pa, e.LucideAmpersand = za, e.LucideAmpersands = Ba, e.LucideAmphora = Fa, e.LucideAnchor = Va, e.LucideAngry = Da, e.LucideAnnoyed = Ra, e.LucideAntenna = ja, e.LucideAnvil = Ta, e.LucideAperture = Oa, e.LucideAppWindow = Ga, e.LucideAppWindowMac = Ua, e.LucideApple = Za, e.LucideArchive = Xa, e.LucideArchiveRestore = Wa, e.LucideArchiveX = Ea, e.LucideAreaChart = B, e.LucideArmchair = Na, e.LucideArrowBigDown = Ja, e.LucideArrowBigDownDash = Ka, e.LucideArrowBigLeft = Ya, e.LucideArrowBigLeftDash = Qa, e.LucideArrowBigRight = $a, e.LucideArrowBigRightDash = _a, e.LucideArrowBigUp = a0, e.LucideArrowBigUpDash = e0, e.LucideArrowDown = l0, e.LucideArrowDown01 = t0, e.LucideArrowDown10 = c0, e.LucideArrowDownAZ = L, e.LucideArrowDownAz = L, e.LucideArrowDownCircle = N, e.LucideArrowDownFromLine = o0, e.LucideArrowDownLeft = h0, e.LucideArrowDownLeftFromCircle = J, e.LucideArrowDownLeftFromSquare = De, e.LucideArrowDownLeftSquare = ze, e.LucideArrowDownNarrowWide = i0, e.LucideArrowDownRight = d0, e.LucideArrowDownRightFromCircle = Q, e.LucideArrowDownRightFromSquare = Re, e.LucideArrowDownRightSquare = Be, e.LucideArrowDownSquare = Fe, e.LucideArrowDownToDot = r0, e.LucideArrowDownToLine = n0, e.LucideArrowDownUp = y0, e.LucideArrowDownWideNarrow = x, e.LucideArrowDownZA = C, e.LucideArrowDownZa = C, e.LucideArrowLeft = u0, e.LucideArrowLeftCircle = K, e.LucideArrowLeftFromLine = k0, e.LucideArrowLeftRight = p0, e.LucideArrowLeftSquare = Ve, e.LucideArrowLeftToLine = s0, e.LucideArrowRight = m0, e.LucideArrowRightCircle = $, e.LucideArrowRightFromLine = M0, e.LucideArrowRightLeft = g0, e.LucideArrowRightSquare = Oe, e.LucideArrowRightToLine = v0, e.LucideArrowUp = A0, e.LucideArrowUp01 = L0, e.LucideArrowUp10 = x0, e.LucideArrowUpAZ = w, e.LucideArrowUpAz = w, e.LucideArrowUpCircle = e1, e.LucideArrowUpDown = C0, e.LucideArrowUpFromDot = w0, e.LucideArrowUpFromLine = f0, e.LucideArrowUpLeft = S0, e.LucideArrowUpLeftFromCircle = Y, e.LucideArrowUpLeftFromSquare = je, e.LucideArrowUpLeftSquare = Ue, e.LucideArrowUpNarrowWide = f, e.LucideArrowUpRight = I0, e.LucideArrowUpRightFromCircle = _, e.LucideArrowUpRightFromSquare = Te, e.LucideArrowUpRightSquare = Ge, e.LucideArrowUpSquare = Ze, e.LucideArrowUpToLine = q0, e.LucideArrowUpWideNarrow = b0, e.LucideArrowUpZA = S, e.LucideArrowUpZa = S, e.LucideArrowsUpFromLine = H0, e.LucideAsterisk = P0, e.LucideAsteriskSquare = We, e.LucideAtSign = z0, e.LucideAtom = B0, e.LucideAudioLines = F0, e.LucideAudioWaveform = V0, e.LucideAward = D0, e.LucideAxe = R0, e.LucideAxis3D = I, e.LucideAxis3d = I, e.LucideBaby = j0, e.LucideBackpack = T0, e.LucideBadge = at, e.LucideBadgeAlert = O0, e.LucideBadgeCent = U0, e.LucideBadgeCheck = q, e.LucideBadgeDollarSign = G0, e.LucideBadgeEuro = Z0, e.LucideBadgeHelp = W0, e.LucideBadgeIndianRupee = E0, e.LucideBadgeInfo = X0, e.LucideBadgeJapaneseYen = N0, e.LucideBadgeMinus = K0, e.LucideBadgePercent = J0, e.LucideBadgePlus = Q0, e.LucideBadgePoundSterling = Y0, e.LucideBadgeRussianRuble = _0, e.LucideBadgeSwissFranc = $0, e.LucideBadgeX = et, e.LucideBaggageClaim = tt, e.LucideBan = ct, e.LucideBanana = ot, e.LucideBandage = ht, e.LucideBanknote = it, e.LucideBarChart = U, e.LucideBarChart2 = G, e.LucideBarChart3 = T, e.LucideBarChart4 = j, e.LucideBarChartBig = R, e.LucideBarChartHorizontal = V, e.LucideBarChartHorizontalBig = F, e.LucideBarcode = dt, e.LucideBaseline = rt, e.LucideBath = nt, e.LucideBattery = ut, e.LucideBatteryCharging = yt, e.LucideBatteryFull = lt, e.LucideBatteryLow = kt, e.LucideBatteryMedium = pt, e.LucideBatteryWarning = st, e.LucideBeaker = Mt, e.LucideBean = vt, e.LucideBeanOff = gt, e.LucideBed = xt, e.LucideBedDouble = mt, e.LucideBedSingle = Lt, e.LucideBeef = Ct, e.LucideBeer = ft, e.LucideBeerOff = wt, e.LucideBell = Pt, e.LucideBellDot = St, e.LucideBellElectric = It, e.LucideBellMinus = qt, e.LucideBellOff = bt, e.LucideBellPlus = At, e.LucideBellRing = Ht, e.LucideBetweenHorizonalEnd = b, e.LucideBetweenHorizonalStart = A, e.LucideBetweenHorizontalEnd = b, e.LucideBetweenHorizontalStart = A, e.LucideBetweenVerticalEnd = zt, e.LucideBetweenVerticalStart = Bt, e.LucideBicepsFlexed = Ft, e.LucideBike = Vt, e.LucideBinary = Dt, e.LucideBinoculars = Rt, e.LucideBiohazard = jt, e.LucideBird = Tt, e.LucideBitcoin = Ot, e.LucideBlend = Ut, e.LucideBlinds = Gt, e.LucideBlocks = Zt, e.LucideBluetooth = Nt, e.LucideBluetoothConnected = Wt, e.LucideBluetoothOff = Et, e.LucideBluetoothSearching = Xt, e.LucideBold = Kt, e.LucideBolt = Jt, e.LucideBomb = Qt, e.LucideBone = Yt, e.LucideBook = Lc, e.LucideBookA = _t, e.LucideBookAudio = $t, e.LucideBookCheck = ec, e.LucideBookCopy = ac, e.LucideBookDashed = H, e.LucideBookDown = tc, e.LucideBookHeadphones = cc, e.LucideBookHeart = oc, e.LucideBookImage = hc, e.LucideBookKey = ic, e.LucideBookLock = dc, e.LucideBookMarked = rc, e.LucideBookMinus = nc, e.LucideBookOpen = kc, e.LucideBookOpenCheck = yc, e.LucideBookOpenText = lc, e.LucideBookPlus = pc, e.LucideBookTemplate = H, e.LucideBookText = sc, e.LucideBookType = uc, e.LucideBookUp = gc, e.LucideBookUp2 = Mc, e.LucideBookUser = vc, e.LucideBookX = mc, e.LucideBookmark = Sc, e.LucideBookmarkCheck = xc, e.LucideBookmarkMinus = Cc, e.LucideBookmarkPlus = wc, e.LucideBookmarkX = fc, e.LucideBoomBox = Ic, e.LucideBot = Ac, e.LucideBotMessageSquare = qc, e.LucideBotOff = bc, e.LucideBox = Hc, e.LucideBoxSelect = a2, e.LucideBoxes = Pc, e.LucideBraces = P, e.LucideBrackets = zc, e.LucideBrain = Vc, e.LucideBrainCircuit = Bc, e.LucideBrainCog = Fc, e.LucideBrickWall = Dc, e.LucideBriefcase = Oc, e.LucideBriefcaseBusiness = Rc, e.LucideBriefcaseConveyorBelt = jc, e.LucideBriefcaseMedical = Tc, e.LucideBringToFront = Uc, e.LucideBrush = Gc, e.LucideBug = Ec, e.LucideBugOff = Zc, e.LucideBugPlay = Wc, e.LucideBuilding = Nc, e.LucideBuilding2 = Xc, e.LucideBus = Jc, e.LucideBusFront = Kc, e.LucideCable = Yc, e.LucideCableCar = Qc, e.LucideCake = $c, e.LucideCakeSlice = _c, e.LucideCalculator = eo, e.LucideCalendar = Co, e.LucideCalendar1 = ao, e.LucideCalendarArrowDown = to, e.LucideCalendarArrowUp = co, e.LucideCalendarCheck = ho, e.LucideCalendarCheck2 = oo, e.LucideCalendarClock = io, e.LucideCalendarCog = ro, e.LucideCalendarDays = no, e.LucideCalendarFold = yo, e.LucideCalendarHeart = lo, e.LucideCalendarMinus = po, e.LucideCalendarMinus2 = ko, e.LucideCalendarOff = so, e.LucideCalendarPlus = Mo, e.LucideCalendarPlus2 = uo, e.LucideCalendarRange = go, e.LucideCalendarSearch = vo, e.LucideCalendarSync = mo, e.LucideCalendarX = xo, e.LucideCalendarX2 = Lo, e.LucideCamera = fo, e.LucideCameraOff = wo, e.LucideCandlestickChart = D, e.LucideCandy = qo, e.LucideCandyCane = So, e.LucideCandyOff = Io, e.LucideCannabis = bo, e.LucideCaptions = z, e.LucideCaptionsOff = Ao, e.LucideCar = zo, e.LucideCarFront = Ho, e.LucideCarTaxiFront = Po, e.LucideCaravan = Bo, e.LucideCarrot = Fo, e.LucideCaseLower = Vo, e.LucideCaseSensitive = Do, e.LucideCaseUpper = Ro, e.LucideCassetteTape = jo, e.LucideCast = To, e.LucideCastle = Oo, e.LucideCat = Uo, e.LucideCctv = Go, e.LucideChartArea = B, e.LucideChartBar = V, e.LucideChartBarBig = F, e.LucideChartBarDecreasing = Zo, e.LucideChartBarIncreasing = Wo, e.LucideChartBarStacked = Eo, e.LucideChartCandlestick = D, e.LucideChartColumn = T, e.LucideChartColumnBig = R, e.LucideChartColumnDecreasing = Xo, e.LucideChartColumnIncreasing = j, e.LucideChartColumnStacked = No, e.LucideChartGantt = Ko, e.LucideChartLine = O, e.LucideChartNetwork = Jo, e.LucideChartNoAxesColumn = G, e.LucideChartNoAxesColumnDecreasing = Qo, e.LucideChartNoAxesColumnIncreasing = U, e.LucideChartNoAxesCombined = Yo, e.LucideChartNoAxesGantt = Z, e.LucideChartPie = W, e.LucideChartScatter = E, e.LucideChartSpline = _o, e.LucideCheck = eh, e.LucideCheckCheck = $o, e.LucideCheckCircle = a1, e.LucideCheckCircle2 = t1, e.LucideCheckSquare = Xe, e.LucideCheckSquare2 = Ne, e.LucideChefHat = ah, e.LucideCherry = th, e.LucideChevronDown = ch, e.LucideChevronDownCircle = c1, e.LucideChevronDownSquare = Ke, e.LucideChevronFirst = oh, e.LucideChevronLast = hh, e.LucideChevronLeft = ih, e.LucideChevronLeftCircle = o1, e.LucideChevronLeftSquare = Je, e.LucideChevronRight = dh, e.LucideChevronRightCircle = h1, e.LucideChevronRightSquare = Qe, e.LucideChevronUp = rh, e.LucideChevronUpCircle = i1, e.LucideChevronUpSquare = Ye, e.LucideChevronsDown = yh, e.LucideChevronsDownUp = nh, e.LucideChevronsLeft = ph, e.LucideChevronsLeftRight = kh, e.LucideChevronsLeftRightEllipsis = lh, e.LucideChevronsRight = uh, e.LucideChevronsRightLeft = sh, e.LucideChevronsUp = gh, e.LucideChevronsUpDown = Mh, e.LucideChrome = vh, e.LucideChurch = mh, e.LucideCigarette = xh, e.LucideCigaretteOff = Lh, e.LucideCircle = zh, e.LucideCircleAlert = X, e.LucideCircleArrowDown = N, e.LucideCircleArrowLeft = K, e.LucideCircleArrowOutDownLeft = J, e.LucideCircleArrowOutDownRight = Q, e.LucideCircleArrowOutUpLeft = Y, e.LucideCircleArrowOutUpRight = _, e.LucideCircleArrowRight = $, e.LucideCircleArrowUp = e1, e.LucideCircleCheck = t1, e.LucideCircleCheckBig = a1, e.LucideCircleChevronDown = c1, e.LucideCircleChevronLeft = o1, e.LucideCircleChevronRight = h1, e.LucideCircleChevronUp = i1, e.LucideCircleDashed = Ch, e.LucideCircleDivide = d1, e.LucideCircleDollarSign = wh, e.LucideCircleDot = Sh, e.LucideCircleDotDashed = fh, e.LucideCircleEllipsis = Ih, e.LucideCircleEqual = qh, e.LucideCircleFadingArrowUp = bh, e.LucideCircleFadingPlus = Ah, e.LucideCircleGauge = r1, e.LucideCircleHelp = n1, e.LucideCircleMinus = y1, e.LucideCircleOff = Hh, e.LucideCircleParking = k1, e.LucideCircleParkingOff = l1, e.LucideCirclePause = p1, e.LucideCirclePercent = s1, e.LucideCirclePlay = u1, e.LucideCirclePlus = M1, e.LucideCirclePower = g1, e.LucideCircleSlash = Ph, e.LucideCircleSlash2 = v1, e.LucideCircleSlashed = v1, e.LucideCircleStop = m1, e.LucideCircleUser = x1, e.LucideCircleUserRound = L1, e.LucideCircleX = C1, e.LucideCircuitBoard = Bh, e.LucideCitrus = Fh, e.LucideClapperboard = Vh, e.LucideClipboard = Wh, e.LucideClipboardCheck = Dh, e.LucideClipboardCopy = Rh, e.LucideClipboardEdit = f1, e.LucideClipboardList = jh, e.LucideClipboardMinus = Th, e.LucideClipboardPaste = Oh, e.LucideClipboardPen = f1, e.LucideClipboardPenLine = w1, e.LucideClipboardPlus = Uh, e.LucideClipboardSignature = w1, e.LucideClipboardType = Gh, e.LucideClipboardX = Zh, e.LucideClock = ii, e.LucideClock1 = Eh, e.LucideClock10 = Xh, e.LucideClock11 = Nh, e.LucideClock12 = Kh, e.LucideClock2 = Jh, e.LucideClock3 = Qh, e.LucideClock4 = Yh, e.LucideClock5 = _h, e.LucideClock6 = $h, e.LucideClock7 = ei, e.LucideClock8 = ai, e.LucideClock9 = ti, e.LucideClockAlert = ci, e.LucideClockArrowDown = oi, e.LucideClockArrowUp = hi, e.LucideCloud = xi, e.LucideCloudAlert = di, e.LucideCloudCog = ri, e.LucideCloudDownload = S1, e.LucideCloudDrizzle = ni, e.LucideCloudFog = yi, e.LucideCloudHail = li, e.LucideCloudLightning = ki, e.LucideCloudMoon = si, e.LucideCloudMoonRain = pi, e.LucideCloudOff = ui, e.LucideCloudRain = gi, e.LucideCloudRainWind = Mi, e.LucideCloudSnow = vi, e.LucideCloudSun = Li, e.LucideCloudSunRain = mi, e.LucideCloudUpload = I1, e.LucideCloudy = Ci, e.LucideClover = wi, e.LucideClub = fi, e.LucideCode = Si, e.LucideCode2 = q1, e.LucideCodeSquare = _e, e.LucideCodeXml = q1, e.LucideCodepen = Ii, e.LucideCodesandbox = qi, e.LucideCoffee = bi, e.LucideCog = Ai, e.LucideCoins = Hi, e.LucideColumns = b1, e.LucideColumns2 = b1, e.LucideColumns3 = A1, e.LucideColumns4 = Pi, e.LucideCombine = zi, e.LucideCommand = Bi, e.LucideCompass = Fi, e.LucideComponent = Vi, e.LucideComputer = Di, e.LucideConciergeBell = Ri, e.LucideCone = ji, e.LucideConstruction = Ti, e.LucideContact = Oi, e.LucideContact2 = H1, e.LucideContactRound = H1, e.LucideContainer = Ui, e.LucideContrast = Gi, e.LucideCookie = Zi, e.LucideCookingPot = Wi, e.LucideCopy = Qi, e.LucideCopyCheck = Ei, e.LucideCopyMinus = Xi, e.LucideCopyPlus = Ni, e.LucideCopySlash = Ki, e.LucideCopyX = Ji, e.LucideCopyleft = Yi, e.LucideCopyright = _i, e.LucideCornerDownLeft = $i, e.LucideCornerDownRight = ed, e.LucideCornerLeftDown = ad, e.LucideCornerLeftUp = td, e.LucideCornerRightDown = cd, e.LucideCornerRightUp = od, e.LucideCornerUpLeft = hd, e.LucideCornerUpRight = id, e.LucideCpu = dd, e.LucideCreativeCommons = rd, e.LucideCreditCard = nd, e.LucideCroissant = yd, e.LucideCrop = ld, e.LucideCross = kd, e.LucideCrosshair = pd, e.LucideCrown = sd, e.LucideCuboid = ud, e.LucideCupSoda = Md, e.LucideCurlyBraces = P, e.LucideCurrency = gd, e.LucideCylinder = vd, e.LucideDam = md, e.LucideDatabase = Cd, e.LucideDatabaseBackup = Ld, e.LucideDatabaseZap = xd, e.LucideDelete = wd, e.LucideDessert = fd, e.LucideDiameter = Sd, e.LucideDiamond = bd, e.LucideDiamondMinus = Id, e.LucideDiamondPercent = P1, e.LucideDiamondPlus = qd, e.LucideDice1 = Ad, e.LucideDice2 = Hd, e.LucideDice3 = Pd, e.LucideDice4 = zd, e.LucideDice5 = Bd, e.LucideDice6 = Fd, e.LucideDices = Vd, e.LucideDiff = Dd, e.LucideDisc = Od, e.LucideDisc2 = Rd, e.LucideDisc3 = jd, e.LucideDiscAlbum = Td, e.LucideDivide = Ud, e.LucideDivideCircle = d1, e.LucideDivideSquare = t2, e.LucideDna = Zd, e.LucideDnaOff = Gd, e.LucideDock = Wd, e.LucideDog = Ed, e.LucideDollarSign = Xd, e.LucideDonut = Nd, e.LucideDoorClosed = Kd, e.LucideDoorOpen = Jd, e.LucideDot = Qd, e.LucideDotSquare = c2, e.LucideDownload = Yd, e.LucideDownloadCloud = S1, e.LucideDraftingCompass = _d, e.LucideDrama = $d, e.LucideDribbble = er, e.LucideDrill = ar, e.LucideDroplet = cr, e.LucideDropletOff = tr, e.LucideDroplets = or, e.LucideDrum = hr, e.LucideDrumstick = ir, e.LucideDumbbell = dr, e.LucideEar = nr, e.LucideEarOff = rr, e.LucideEarth = z1, e.LucideEarthLock = yr, e.LucideEclipse = lr, e.LucideEdit = r, e.LucideEdit2 = Le, e.LucideEdit3 = me, e.LucideEgg = sr, e.LucideEggFried = kr, e.LucideEggOff = pr, e.LucideEllipsis = F1, e.LucideEllipsisVertical = B1, e.LucideEqual = gr, e.LucideEqualApproximately = ur, e.LucideEqualNot = Mr, e.LucideEqualSquare = o2, e.LucideEraser = vr, e.LucideEthernetPort = mr, e.LucideEuro = Lr, e.LucideExpand = xr, e.LucideExternalLink = Cr, e.LucideEye = Sr, e.LucideEyeClosed = wr, e.LucideEyeOff = fr, e.LucideFacebook = Ir, e.LucideFactory = qr, e.LucideFan = br, e.LucideFastForward = Ar, e.LucideFeather = Hr, e.LucideFence = Pr, e.LucideFerrisWheel = zr, e.LucideFigma = Br, e.LucideFile = Pn, e.LucideFileArchive = Fr, e.LucideFileAudio = Dr, e.LucideFileAudio2 = Vr, e.LucideFileAxis3D = V1, e.LucideFileAxis3d = V1, e.LucideFileBadge = jr, e.LucideFileBadge2 = Rr, e.LucideFileBarChart = D1, e.LucideFileBarChart2 = R1, e.LucideFileBox = Tr, e.LucideFileChartColumn = R1, e.LucideFileChartColumnIncreasing = D1, e.LucideFileChartLine = j1, e.LucideFileChartPie = T1, e.LucideFileCheck = Ur, e.LucideFileCheck2 = Or, e.LucideFileClock = Gr, e.LucideFileCode = Wr, e.LucideFileCode2 = Zr, e.LucideFileCog = O1, e.LucideFileCog2 = O1, e.LucideFileDiff = Er, e.LucideFileDigit = Xr, e.LucideFileDown = Nr, e.LucideFileEdit = G1, e.LucideFileHeart = Kr, e.LucideFileImage = Jr, e.LucideFileInput = Qr, e.LucideFileJson = _r, e.LucideFileJson2 = Yr, e.LucideFileKey = en, e.LucideFileKey2 = $r, e.LucideFileLineChart = j1, e.LucideFileLock = tn, e.LucideFileLock2 = an, e.LucideFileMinus = on, e.LucideFileMinus2 = cn, e.LucideFileMusic = hn, e.LucideFileOutput = dn, e.LucideFilePen = G1, e.LucideFilePenLine = U1, e.LucideFilePieChart = T1, e.LucideFilePlus = nn, e.LucideFilePlus2 = rn, e.LucideFileQuestion = yn, e.LucideFileScan = ln, e.LucideFileSearch = pn, e.LucideFileSearch2 = kn, e.LucideFileSignature = U1, e.LucideFileSliders = sn, e.LucideFileSpreadsheet = un, e.LucideFileStack = Mn, e.LucideFileSymlink = gn, e.LucideFileTerminal = vn, e.LucideFileText = mn, e.LucideFileType = xn, e.LucideFileType2 = Ln, e.LucideFileUp = Cn, e.LucideFileUser = wn, e.LucideFileVideo = Sn, e.LucideFileVideo2 = fn, e.LucideFileVolume = qn, e.LucideFileVolume2 = In, e.LucideFileWarning = bn, e.LucideFileX = Hn, e.LucideFileX2 = An, e.LucideFiles = zn, e.LucideFilm = Bn, e.LucideFilter = Vn, e.LucideFilterX = Fn, e.LucideFingerprint = Dn, e.LucideFireExtinguisher = Rn, e.LucideFish = On, e.LucideFishOff = jn, e.LucideFishSymbol = Tn, e.LucideFlag = Wn, e.LucideFlagOff = Un, e.LucideFlagTriangleLeft = Gn, e.LucideFlagTriangleRight = Zn, e.LucideFlame = Xn, e.LucideFlameKindling = En, e.LucideFlashlight = Kn, e.LucideFlashlightOff = Nn, e.LucideFlaskConical = Qn, e.LucideFlaskConicalOff = Jn, e.LucideFlaskRound = Yn, e.LucideFlipHorizontal = $n, e.LucideFlipHorizontal2 = _n, e.LucideFlipVertical = ay, e.LucideFlipVertical2 = ey, e.LucideFlower = cy, e.LucideFlower2 = ty, e.LucideFocus = oy, e.LucideFoldHorizontal = hy, e.LucideFoldVertical = iy, e.LucideFolder = Fy, e.LucideFolderArchive = dy, e.LucideFolderCheck = ry, e.LucideFolderClock = ny, e.LucideFolderClosed = yy, e.LucideFolderCode = ly, e.LucideFolderCog = Z1, e.LucideFolderCog2 = Z1, e.LucideFolderDot = ky, e.LucideFolderDown = py, e.LucideFolderEdit = W1, e.LucideFolderGit = uy, e.LucideFolderGit2 = sy, e.LucideFolderHeart = My, e.LucideFolderInput = gy, e.LucideFolderKanban = vy, e.LucideFolderKey = my, e.LucideFolderLock = Ly, e.LucideFolderMinus = xy, e.LucideFolderOpen = wy, e.LucideFolderOpenDot = Cy, e.LucideFolderOutput = fy, e.LucideFolderPen = W1, e.LucideFolderPlus = Sy, e.LucideFolderRoot = Iy, e.LucideFolderSearch = by, e.LucideFolderSearch2 = qy, e.LucideFolderSymlink = Ay, e.LucideFolderSync = Hy, e.LucideFolderTree = Py, e.LucideFolderUp = zy, e.LucideFolderX = By, e.LucideFolders = Vy, e.LucideFootprints = Dy, e.LucideForkKnife = W2, e.LucideForkKnifeCrossed = Z2, e.LucideForklift = Ry, e.LucideFormInput = Ce, e.LucideForward = jy, e.LucideFrame = Ty, e.LucideFramer = Oy, e.LucideFrown = Uy, e.LucideFuel = Gy, e.LucideFullscreen = Zy, e.LucideFunctionSquare = h2, e.LucideGalleryHorizontal = Ey, e.LucideGalleryHorizontalEnd = Wy, e.LucideGalleryThumbnails = Xy, e.LucideGalleryVertical = Ky, e.LucideGalleryVerticalEnd = Ny, e.LucideGamepad = Qy, e.LucideGamepad2 = Jy, e.LucideGanttChart = Z, e.LucideGanttChartSquare = p, e.LucideGauge = Yy, e.LucideGaugeCircle = r1, e.LucideGavel = _y, e.LucideGem = $y, e.LucideGhost = el, e.LucideGift = al, e.LucideGitBranch = cl, e.LucideGitBranchPlus = tl, e.LucideGitCommit = E1, e.LucideGitCommitHorizontal = E1, e.LucideGitCommitVertical = ol, e.LucideGitCompare = il, e.LucideGitCompareArrows = hl, e.LucideGitFork = dl, e.LucideGitGraph = rl, e.LucideGitMerge = nl, e.LucideGitPullRequest = ul, e.LucideGitPullRequestArrow = yl, e.LucideGitPullRequestClosed = ll, e.LucideGitPullRequestCreate = pl, e.LucideGitPullRequestCreateArrow = kl, e.LucideGitPullRequestDraft = sl, e.LucideGithub = Ml, e.LucideGitlab = gl, e.LucideGlassWater = vl, e.LucideGlasses = ml, e.LucideGlobe = xl, e.LucideGlobe2 = z1, e.LucideGlobeLock = Ll, e.LucideGoal = Cl, e.LucideGrab = wl, e.LucideGraduationCap = fl, e.LucideGrape = Sl, e.LucideGrid = k, e.LucideGrid2X2 = N1, e.LucideGrid2X2Plus = X1, e.LucideGrid2x2 = N1, e.LucideGrid2x2Check = Il, e.LucideGrid2x2Plus = X1, e.LucideGrid2x2X = ql, e.LucideGrid3X3 = k, e.LucideGrid3x3 = k, e.LucideGrip = Hl, e.LucideGripHorizontal = bl, e.LucideGripVertical = Al, e.LucideGroup = Pl, e.LucideGuitar = zl, e.LucideHam = Bl, e.LucideHammer = Fl, e.LucideHand = Tl, e.LucideHandCoins = Vl, e.LucideHandHeart = Dl, e.LucideHandHelping = K1, e.LucideHandMetal = Rl, e.LucideHandPlatter = jl, e.LucideHandshake = Ol, e.LucideHardDrive = Zl, e.LucideHardDriveDownload = Ul, e.LucideHardDriveUpload = Gl, e.LucideHardHat = Wl, e.LucideHash = El, e.LucideHaze = Xl, e.LucideHdmiPort = Nl, e.LucideHeading = ek, e.LucideHeading1 = Kl, e.LucideHeading2 = Jl, e.LucideHeading3 = Ql, e.LucideHeading4 = Yl, e.LucideHeading5 = _l, e.LucideHeading6 = $l, e.LucideHeadphoneOff = ak, e.LucideHeadphones = tk, e.LucideHeadset = ck, e.LucideHeart = rk, e.LucideHeartCrack = ok, e.LucideHeartHandshake = hk, e.LucideHeartOff = ik, e.LucideHeartPulse = dk, e.LucideHeater = nk, e.LucideHelpCircle = n1, e.LucideHelpingHand = K1, e.LucideHexagon = yk, e.LucideHighlighter = lk, e.LucideHistory = kk, e.LucideHome = J1, e.LucideHop = sk, e.LucideHopOff = pk, e.LucideHospital = uk, e.LucideHotel = Mk, e.LucideHourglass = gk, e.LucideHouse = J1, e.LucideHousePlug = vk, e.LucideHousePlus = mk, e.LucideIceCream = Y1, e.LucideIceCream2 = Q1, e.LucideIceCreamBowl = Q1, e.LucideIceCreamCone = Y1, e.LucideIdCard = Lk, e.LucideImage = bk, e.LucideImageDown = xk, e.LucideImageMinus = Ck, e.LucideImageOff = wk, e.LucideImagePlay = fk, e.LucideImagePlus = Sk, e.LucideImageUp = Ik, e.LucideImageUpscale = qk, e.LucideImages = Ak, e.LucideImport = Hk, e.LucideInbox = Pk, e.LucideIndent = $1, e.LucideIndentDecrease = _1, e.LucideIndentIncrease = $1, e.LucideIndianRupee = zk, e.LucideInfinity = Bk, e.LucideInfo = Fk, e.LucideInspect = l2, e.LucideInspectionPanel = Vk, e.LucideInstagram = Dk, e.LucideItalic = Rk, e.LucideIterationCcw = jk, e.LucideIterationCw = Tk, e.LucideJapaneseYen = Ok, e.LucideJoystick = Uk, e.LucideKanban = Gk, e.LucideKanbanSquare = i2, e.LucideKanbanSquareDashed = $e, e.LucideKey = Ek, e.LucideKeyRound = Zk, e.LucideKeySquare = Wk, e.LucideKeyboard = Kk, e.LucideKeyboardMusic = Xk, e.LucideKeyboardOff = Nk, e.LucideLamp = e4, e.LucideLampCeiling = Jk, e.LucideLampDesk = Qk, e.LucideLampFloor = Yk, e.LucideLampWallDown = _k, e.LucideLampWallUp = $k, e.LucideLandPlot = a4, e.LucideLandmark = t4, e.LucideLanguages = c4, e.LucideLaptop = h4, e.LucideLaptop2 = ee, e.LucideLaptopMinimal = ee, e.LucideLaptopMinimalCheck = o4, e.LucideLasso = d4, e.LucideLassoSelect = i4, e.LucideLaugh = r4, e.LucideLayers = ae, e.LucideLayers2 = n4, e.LucideLayers3 = ae, e.LucideLayout = ve, e.LucideLayoutDashboard = y4, e.LucideLayoutGrid = l4, e.LucideLayoutList = k4, e.LucideLayoutPanelLeft = p4, e.LucideLayoutPanelTop = s4, e.LucideLayoutTemplate = u4, e.LucideLeaf = M4, e.LucideLeafyGreen = g4, e.LucideLectern = v4, e.LucideLetterText = m4, e.LucideLibrary = x4, e.LucideLibraryBig = L4, e.LucideLibrarySquare = d2, e.LucideLifeBuoy = C4, e.LucideLigature = w4, e.LucideLightbulb = S4, e.LucideLightbulbOff = f4, e.LucideLineChart = O, e.LucideLink = b4, e.LucideLink2 = q4, e.LucideLink2Off = I4, e.LucideLinkedin = A4, e.LucideList = X4, e.LucideListCheck = H4, e.LucideListChecks = P4, e.LucideListCollapse = z4, e.LucideListEnd = B4, e.LucideListFilter = V4, e.LucideListFilterPlus = F4, e.LucideListMinus = D4, e.LucideListMusic = R4, e.LucideListOrdered = j4, e.LucideListPlus = T4, e.LucideListRestart = O4, e.LucideListStart = U4, e.LucideListTodo = G4, e.LucideListTree = Z4, e.LucideListVideo = W4, e.LucideListX = E4, e.LucideLoader = K4, e.LucideLoader2 = te, e.LucideLoaderCircle = te, e.LucideLoaderPinwheel = N4, e.LucideLocate = Y4, e.LucideLocateFixed = J4, e.LucideLocateOff = Q4, e.LucideLock = $4, e.LucideLockKeyhole = _4, e.LucideLockKeyholeOpen = ce, e.LucideLockOpen = oe, e.LucideLogIn = ep, e.LucideLogOut = ap, e.LucideLogs = tp, e.LucideLollipop = cp, e.LucideLuggage = op, e.LucideMSquare = r2, e.LucideMagnet = hp, e.LucideMail = sp, e.LucideMailCheck = ip, e.LucideMailMinus = dp, e.LucideMailOpen = rp, e.LucideMailPlus = np, e.LucideMailQuestion = yp, e.LucideMailSearch = lp, e.LucideMailWarning = kp, e.LucideMailX = pp, e.LucideMailbox = up, e.LucideMails = Mp, e.LucideMap = Ap, e.LucideMapPin = qp, e.LucideMapPinCheck = vp, e.LucideMapPinCheckInside = gp, e.LucideMapPinHouse = mp, e.LucideMapPinMinus = xp, e.LucideMapPinMinusInside = Lp, e.LucideMapPinOff = Cp, e.LucideMapPinPlus = fp, e.LucideMapPinPlusInside = wp, e.LucideMapPinX = Ip, e.LucideMapPinXInside = Sp, e.LucideMapPinned = bp, e.LucideMartini = Hp, e.LucideMaximize = zp, e.LucideMaximize2 = Pp, e.LucideMedal = Bp, e.LucideMegaphone = Vp, e.LucideMegaphoneOff = Fp, e.LucideMeh = Dp, e.LucideMemoryStick = Rp, e.LucideMenu = jp, e.LucideMenuSquare = n2, e.LucideMerge = Tp, e.LucideMessageCircle = Qp, e.LucideMessageCircleCode = Op, e.LucideMessageCircleDashed = Up, e.LucideMessageCircleHeart = Gp, e.LucideMessageCircleMore = Zp, e.LucideMessageCircleOff = Wp, e.LucideMessageCirclePlus = Ep, e.LucideMessageCircleQuestion = Xp, e.LucideMessageCircleReply = Np, e.LucideMessageCircleWarning = Kp, e.LucideMessageCircleX = Jp, e.LucideMessageSquare = k5, e.LucideMessageSquareCode = Yp, e.LucideMessageSquareDashed = _p, e.LucideMessageSquareDiff = $p, e.LucideMessageSquareDot = e5, e.LucideMessageSquareHeart = a5, e.LucideMessageSquareLock = t5, e.LucideMessageSquareMore = c5, e.LucideMessageSquareOff = o5, e.LucideMessageSquarePlus = h5, e.LucideMessageSquareQuote = i5, e.LucideMessageSquareReply = d5, e.LucideMessageSquareShare = r5, e.LucideMessageSquareText = n5, e.LucideMessageSquareWarning = y5, e.LucideMessageSquareX = l5, e.LucideMessagesSquare = p5, e.LucideMic = u5, e.LucideMic2 = he, e.LucideMicOff = s5, e.LucideMicVocal = he, e.LucideMicrochip = M5, e.LucideMicroscope = g5, e.LucideMicrowave = v5, e.LucideMilestone = m5, e.LucideMilk = x5, e.LucideMilkOff = L5, e.LucideMinimize = w5, e.LucideMinimize2 = C5, e.LucideMinus = f5, e.LucideMinusCircle = y1, e.LucideMinusSquare = y2, e.LucideMonitor = R5, e.LucideMonitorCheck = S5, e.LucideMonitorCog = I5, e.LucideMonitorDot = q5, e.LucideMonitorDown = b5, e.LucideMonitorOff = A5, e.LucideMonitorPause = H5, e.LucideMonitorPlay = P5, e.LucideMonitorSmartphone = z5, e.LucideMonitorSpeaker = B5, e.LucideMonitorStop = F5, e.LucideMonitorUp = V5, e.LucideMonitorX = D5, e.LucideMoon = T5, e.LucideMoonStar = j5, e.LucideMoreHorizontal = F1, e.LucideMoreVertical = B1, e.LucideMountain = U5, e.LucideMountainSnow = O5, e.LucideMouse = N5, e.LucideMouseOff = G5, e.LucideMousePointer = X5, e.LucideMousePointer2 = Z5, e.LucideMousePointerBan = W5, e.LucideMousePointerClick = E5, e.LucideMousePointerSquareDashed = e2, e.LucideMove = i3, e.LucideMove3D = ie, e.LucideMove3d = ie, e.LucideMoveDiagonal = J5, e.LucideMoveDiagonal2 = K5, e.LucideMoveDown = _5, e.LucideMoveDownLeft = Q5, e.LucideMoveDownRight = Y5, e.LucideMoveHorizontal = $5, e.LucideMoveLeft = e3, e.LucideMoveRight = a3, e.LucideMoveUp = o3, e.LucideMoveUpLeft = t3, e.LucideMoveUpRight = c3, e.LucideMoveVertical = h3, e.LucideMusic = y3, e.LucideMusic2 = d3, e.LucideMusic3 = r3, e.LucideMusic4 = n3, e.LucideNavigation = s3, e.LucideNavigation2 = k3, e.LucideNavigation2Off = l3, e.LucideNavigationOff = p3, e.LucideNetwork = u3, e.LucideNewspaper = M3, e.LucideNfc = g3, e.LucideNotebook = x3, e.LucideNotebookPen = v3, e.LucideNotebookTabs = m3, e.LucideNotebookText = L3, e.LucideNotepadText = w3, e.LucideNotepadTextDashed = C3, e.LucideNut = S3, e.LucideNutOff = f3, e.LucideOctagon = q3, e.LucideOctagonAlert = de, e.LucideOctagonMinus = I3, e.LucideOctagonPause = re, e.LucideOctagonX = ne, e.LucideOmega = b3, e.LucideOption = A3, e.LucideOrbit = H3, e.LucideOrigami = P3, e.LucideOutdent = _1, e.LucidePackage = T3, e.LucidePackage2 = z3, e.LucidePackageCheck = B3, e.LucidePackageMinus = F3, e.LucidePackageOpen = V3, e.LucidePackagePlus = D3, e.LucidePackageSearch = R3, e.LucidePackageX = j3, e.LucidePaintBucket = O3, e.LucidePaintRoller = U3, e.LucidePaintbrush = G3, e.LucidePaintbrush2 = ye, e.LucidePaintbrushVertical = ye, e.LucidePalette = Z3, e.LucidePalmtree = z2, e.LucidePanelBottom = X3, e.LucidePanelBottomClose = W3, e.LucidePanelBottomDashed = le, e.LucidePanelBottomInactive = le, e.LucidePanelBottomOpen = E3, e.LucidePanelLeft = ue, e.LucidePanelLeftClose = ke, e.LucidePanelLeftDashed = pe, e.LucidePanelLeftInactive = pe, e.LucidePanelLeftOpen = se, e.LucidePanelRight = J3, e.LucidePanelRightClose = N3, e.LucidePanelRightDashed = Me, e.LucidePanelRightInactive = Me, e.LucidePanelRightOpen = K3, e.LucidePanelTop = _3, e.LucidePanelTopClose = Q3, e.LucidePanelTopDashed = ge, e.LucidePanelTopInactive = ge, e.LucidePanelTopOpen = Y3, e.LucidePanelsLeftBottom = $3, e.LucidePanelsLeftRight = A1, e.LucidePanelsRightBottom = e6, e.LucidePanelsTopBottom = Se, e.LucidePanelsTopLeft = ve, e.LucidePaperclip = a6, e.LucideParentheses = t6, e.LucideParkingCircle = k1, e.LucideParkingCircleOff = l1, e.LucideParkingMeter = c6, e.LucideParkingSquare = p2, e.LucideParkingSquareOff = k2, e.LucidePartyPopper = o6, e.LucidePause = h6, e.LucidePauseCircle = p1, e.LucidePauseOctagon = re, e.LucidePawPrint = i6, e.LucidePcCase = d6, e.LucidePen = Le, e.LucidePenBox = r, e.LucidePenLine = me, e.LucidePenOff = r6, e.LucidePenSquare = r, e.LucidePenTool = n6, e.LucidePencil = p6, e.LucidePencilLine = y6, e.LucidePencilOff = l6, e.LucidePencilRuler = k6, e.LucidePentagon = s6, e.LucidePercent = u6, e.LucidePercentCircle = s1, e.LucidePercentDiamond = P1, e.LucidePercentSquare = s2, e.LucidePersonStanding = M6, e.LucidePhilippinePeso = g6, e.LucidePhone = f6, e.LucidePhoneCall = v6, e.LucidePhoneForwarded = m6, e.LucidePhoneIncoming = L6, e.LucidePhoneMissed = x6, e.LucidePhoneOff = C6, e.LucidePhoneOutgoing = w6, e.LucidePi = S6, e.LucidePiSquare = u2, e.LucidePiano = I6, e.LucidePickaxe = q6, e.LucidePictureInPicture = A6, e.LucidePictureInPicture2 = b6, e.LucidePieChart = W, e.LucidePiggyBank = H6, e.LucidePilcrow = B6, e.LucidePilcrowLeft = P6, e.LucidePilcrowRight = z6, e.LucidePilcrowSquare = M2, e.LucidePill = V6, e.LucidePillBottle = F6, e.LucidePin = R6, e.LucidePinOff = D6, e.LucidePipette = j6, e.LucidePizza = T6, e.LucidePlane = G6, e.LucidePlaneLanding = O6, e.LucidePlaneTakeoff = U6, e.LucidePlay = Z6, e.LucidePlayCircle = u1, e.LucidePlaySquare = g2, e.LucidePlug = E6, e.LucidePlug2 = W6, e.LucidePlugZap = xe, e.LucidePlugZap2 = xe, e.LucidePlus = X6, e.LucidePlusCircle = M1, e.LucidePlusSquare = v2, e.LucidePocket = K6, e.LucidePocketKnife = N6, e.LucidePodcast = J6, e.LucidePointer = Y6, e.LucidePointerOff = Q6, e.LucidePopcorn = _6, e.LucidePopsicle = $6, e.LucidePoundSterling = es, e.LucidePower = ts, e.LucidePowerCircle = g1, e.LucidePowerOff = as, e.LucidePowerSquare = m2, e.LucidePresentation = cs, e.LucidePrinter = hs, e.LucidePrinterCheck = os, e.LucideProjector = is, e.LucideProportions = ds, e.LucidePuzzle = rs, e.LucidePyramid = ns, e.LucideQrCode = ys, e.LucideQuote = ls, e.LucideRabbit = ks, e.LucideRadar = ps, e.LucideRadiation = ss, e.LucideRadical = us, e.LucideRadio = vs, e.LucideRadioReceiver = Ms, e.LucideRadioTower = gs, e.LucideRadius = ms, e.LucideRailSymbol = Ls, e.LucideRainbow = xs, e.LucideRat = Cs, e.LucideRatio = ws, e.LucideReceipt = zs, e.LucideReceiptCent = fs, e.LucideReceiptEuro = Ss, e.LucideReceiptIndianRupee = Is, e.LucideReceiptJapaneseYen = qs, e.LucideReceiptPoundSterling = bs, e.LucideReceiptRussianRuble = As, e.LucideReceiptSwissFranc = Hs, e.LucideReceiptText = Ps, e.LucideRectangleEllipsis = Ce, e.LucideRectangleHorizontal = Bs, e.LucideRectangleVertical = Fs, e.LucideRecycle = Vs, e.LucideRedo = js, e.LucideRedo2 = Ds, e.LucideRedoDot = Rs, e.LucideRefreshCcw = Os, e.LucideRefreshCcwDot = Ts, e.LucideRefreshCw = Gs, e.LucideRefreshCwOff = Us, e.LucideRefrigerator = Zs, e.LucideRegex = Ws, e.LucideRemoveFormatting = Es, e.LucideRepeat = Ks, e.LucideRepeat1 = Xs, e.LucideRepeat2 = Ns, e.LucideReplace = Qs, e.LucideReplaceAll = Js, e.LucideReply = _s, e.LucideReplyAll = Ys, e.LucideRewind = $s, e.LucideRibbon = e8, e.LucideRocket = a8, e.LucideRockingChair = t8, e.LucideRollerCoaster = c8, e.LucideRotate3D = we, e.LucideRotate3d = we, e.LucideRotateCcw = h8, e.LucideRotateCcwSquare = o8, e.LucideRotateCw = d8, e.LucideRotateCwSquare = i8, e.LucideRoute = n8, e.LucideRouteOff = r8, e.LucideRouter = y8, e.LucideRows = fe, e.LucideRows2 = fe, e.LucideRows3 = Se, e.LucideRows4 = l8, e.LucideRss = k8, e.LucideRuler = p8, e.LucideRussianRuble = s8, e.LucideSailboat = u8, e.LucideSalad = M8, e.LucideSandwich = g8, e.LucideSatellite = m8, e.LucideSatelliteDish = v8, e.LucideSave = C8, e.LucideSaveAll = L8, e.LucideSaveOff = x8, e.LucideScale = w8, e.LucideScale3D = Ie, e.LucideScale3d = Ie, e.LucideScaling = f8, e.LucideScan = B8, e.LucideScanBarcode = S8, e.LucideScanEye = I8, e.LucideScanFace = q8, e.LucideScanHeart = b8, e.LucideScanLine = A8, e.LucideScanQrCode = H8, e.LucideScanSearch = P8, e.LucideScanText = z8, e.LucideScatterChart = E, e.LucideSchool = F8, e.LucideSchool2 = V2, e.LucideScissors = D8, e.LucideScissorsLineDashed = V8, e.LucideScissorsSquare = L2, e.LucideScissorsSquareDashedBottom = Ee, e.LucideScreenShare = j8, e.LucideScreenShareOff = R8, e.LucideScroll = O8, e.LucideScrollText = T8, e.LucideSearch = E8, e.LucideSearchCheck = U8, e.LucideSearchCode = G8, e.LucideSearchSlash = Z8, e.LucideSearchX = W8, e.LucideSection = X8, e.LucideSend = K8, e.LucideSendHorizonal = qe, e.LucideSendHorizontal = qe, e.LucideSendToBack = N8, e.LucideSeparatorHorizontal = J8, e.LucideSeparatorVertical = Q8, e.LucideServer = e7, e.LucideServerCog = Y8, e.LucideServerCrash = _8, e.LucideServerOff = $8, e.LucideSettings = t7, e.LucideSettings2 = a7, e.LucideShapes = c7, e.LucideShare = h7, e.LucideShare2 = o7, e.LucideSheet = i7, e.LucideShell = d7, e.LucideShield = g7, e.LucideShieldAlert = r7, e.LucideShieldBan = n7, e.LucideShieldCheck = y7, e.LucideShieldClose = be, e.LucideShieldEllipsis = l7, e.LucideShieldHalf = k7, e.LucideShieldMinus = p7, e.LucideShieldOff = s7, e.LucideShieldPlus = u7, e.LucideShieldQuestion = M7, e.LucideShieldX = be, e.LucideShip = m7, e.LucideShipWheel = v7, e.LucideShirt = L7, e.LucideShoppingBag = x7, e.LucideShoppingBasket = C7, e.LucideShoppingCart = w7, e.LucideShovel = f7, e.LucideShowerHead = S7, e.LucideShrink = I7, e.LucideShrub = q7, e.LucideShuffle = b7, e.LucideSidebar = ue, e.LucideSidebarClose = ke, e.LucideSidebarOpen = se, e.LucideSigma = A7, e.LucideSigmaSquare = x2, e.LucideSignal = F7, e.LucideSignalHigh = H7, e.LucideSignalLow = P7, e.LucideSignalMedium = z7, e.LucideSignalZero = B7, e.LucideSignature = V7, e.LucideSignpost = R7, e.LucideSignpostBig = D7, e.LucideSiren = j7, e.LucideSkipBack = T7, e.LucideSkipForward = O7, e.LucideSkull = U7, e.LucideSlack = G7, e.LucideSlash = Z7, e.LucideSlashSquare = C2, e.LucideSlice = W7, e.LucideSliders = Ae, e.LucideSlidersHorizontal = E7, e.LucideSlidersVertical = Ae, e.LucideSmartphone = K7, e.LucideSmartphoneCharging = X7, e.LucideSmartphoneNfc = N7, e.LucideSmile = Q7, e.LucideSmilePlus = J7, e.LucideSnail = Y7, e.LucideSnowflake = _7, e.LucideSofa = $7, e.LucideSortAsc = f, e.LucideSortDesc = x, e.LucideSoup = eu, e.LucideSpace = au, e.LucideSpade = tu, e.LucideSparkle = cu, e.LucideSparkles = He, e.LucideSpeaker = ou, e.LucideSpeech = hu, e.LucideSpellCheck = du, e.LucideSpellCheck2 = iu, e.LucideSpline = ru, e.LucideSplit = nu, e.LucideSplitSquareHorizontal = w2, e.LucideSplitSquareVertical = f2, e.LucideSprayCan = yu, e.LucideSprout = lu, e.LucideSquare = gu, e.LucideSquareActivity = Pe, e.LucideSquareArrowDown = Fe, e.LucideSquareArrowDownLeft = ze, e.LucideSquareArrowDownRight = Be, e.LucideSquareArrowLeft = Ve, e.LucideSquareArrowOutDownLeft = De, e.LucideSquareArrowOutDownRight = Re, e.LucideSquareArrowOutUpLeft = je, e.LucideSquareArrowOutUpRight = Te, e.LucideSquareArrowRight = Oe, e.LucideSquareArrowUp = Ze, e.LucideSquareArrowUpLeft = Ue, e.LucideSquareArrowUpRight = Ge, e.LucideSquareAsterisk = We, e.LucideSquareBottomDashedScissors = Ee, e.LucideSquareChartGantt = p, e.LucideSquareCheck = Ne, e.LucideSquareCheckBig = Xe, e.LucideSquareChevronDown = Ke, e.LucideSquareChevronLeft = Je, e.LucideSquareChevronRight = Qe, e.LucideSquareChevronUp = Ye, e.LucideSquareCode = _e, e.LucideSquareDashed = a2, e.LucideSquareDashedBottom = pu, e.LucideSquareDashedBottomCode = ku, e.LucideSquareDashedKanban = $e, e.LucideSquareDashedMousePointer = e2, e.LucideSquareDivide = t2, e.LucideSquareDot = c2, e.LucideSquareEqual = o2, e.LucideSquareFunction = h2, e.LucideSquareGanttChart = p, e.LucideSquareKanban = i2, e.LucideSquareLibrary = d2, e.LucideSquareM = r2, e.LucideSquareMenu = n2, e.LucideSquareMinus = y2, e.LucideSquareMousePointer = l2, e.LucideSquareParking = p2, e.LucideSquareParkingOff = k2, e.LucideSquarePen = r, e.LucideSquarePercent = s2, e.LucideSquarePi = u2, e.LucideSquarePilcrow = M2, e.LucideSquarePlay = g2, e.LucideSquarePlus = v2, e.LucideSquarePower = m2, e.LucideSquareRadical = su, e.LucideSquareScissors = L2, e.LucideSquareSigma = x2, e.LucideSquareSlash = C2, e.LucideSquareSplitHorizontal = w2, e.LucideSquareSplitVertical = f2, e.LucideSquareSquare = uu, e.LucideSquareStack = Mu, e.LucideSquareTerminal = S2, e.LucideSquareUser = q2, e.LucideSquareUserRound = I2, e.LucideSquareX = b2, e.LucideSquircle = vu, e.LucideSquirrel = mu, e.LucideStamp = Lu, e.LucideStar = wu, e.LucideStarHalf = xu, e.LucideStarOff = Cu, e.LucideStars = He, e.LucideStepBack = fu, e.LucideStepForward = Su, e.LucideStethoscope = Iu, e.LucideSticker = qu, e.LucideStickyNote = bu, e.LucideStopCircle = m1, e.LucideStore = Au, e.LucideStretchHorizontal = Hu, e.LucideStretchVertical = Pu, e.LucideStrikethrough = zu, e.LucideSubscript = Bu, e.LucideSubtitles = z, e.LucideSun = ju, e.LucideSunDim = Fu, e.LucideSunMedium = Vu, e.LucideSunMoon = Du, e.LucideSunSnow = Ru, e.LucideSunrise = Tu, e.LucideSunset = Ou, e.LucideSuperscript = Uu, e.LucideSwatchBook = Gu, e.LucideSwissFranc = Zu, e.LucideSwitchCamera = Wu, e.LucideSword = Eu, e.LucideSwords = Xu, e.LucideSyringe = Nu, e.LucideTable = aM, e.LucideTable2 = Ku, e.LucideTableCellsMerge = Ju, e.LucideTableCellsSplit = Qu, e.LucideTableColumnsSplit = Yu, e.LucideTableOfContents = _u, e.LucideTableProperties = $u, e.LucideTableRowsSplit = eM, e.LucideTablet = cM, e.LucideTabletSmartphone = tM, e.LucideTablets = oM, e.LucideTag = hM, e.LucideTags = iM, e.LucideTally1 = dM, e.LucideTally2 = rM, e.LucideTally3 = nM, e.LucideTally4 = yM, e.LucideTally5 = lM, e.LucideTangent = kM, e.LucideTarget = pM, e.LucideTelescope = sM, e.LucideTent = MM, e.LucideTentTree = uM, e.LucideTerminal = gM, e.LucideTerminalSquare = S2, e.LucideTestTube = vM, e.LucideTestTube2 = A2, e.LucideTestTubeDiagonal = A2, e.LucideTestTubes = mM, e.LucideText = fM, e.LucideTextCursor = xM, e.LucideTextCursorInput = LM, e.LucideTextQuote = CM, e.LucideTextSearch = wM, e.LucideTextSelect = H2, e.LucideTextSelection = H2, e.LucideTheater = SM, e.LucideThermometer = bM, e.LucideThermometerSnowflake = IM, e.LucideThermometerSun = qM, e.LucideThumbsDown = AM, e.LucideThumbsUp = HM, e.LucideTicket = RM, e.LucideTicketCheck = PM, e.LucideTicketMinus = zM, e.LucideTicketPercent = BM, e.LucideTicketPlus = FM, e.LucideTicketSlash = VM, e.LucideTicketX = DM, e.LucideTickets = TM, e.LucideTicketsPlane = jM, e.LucideTimer = GM, e.LucideTimerOff = OM, e.LucideTimerReset = UM, e.LucideToggleLeft = ZM, e.LucideToggleRight = WM, e.LucideToilet = EM, e.LucideTornado = XM, e.LucideTorus = NM, e.LucideTouchpad = JM, e.LucideTouchpadOff = KM, e.LucideTowerControl = QM, e.LucideToyBrick = YM, e.LucideTractor = _M, e.LucideTrafficCone = $M, e.LucideTrain = P2, e.LucideTrainFront = a9, e.LucideTrainFrontTunnel = e9, e.LucideTrainTrack = t9, e.LucideTramFront = P2, e.LucideTrash = o9, e.LucideTrash2 = c9, e.LucideTreeDeciduous = h9, e.LucideTreePalm = z2, e.LucideTreePine = i9, e.LucideTrees = d9, e.LucideTrello = r9, e.LucideTrendingDown = n9, e.LucideTrendingUp = l9, e.LucideTrendingUpDown = y9, e.LucideTriangle = p9, e.LucideTriangleAlert = B2, e.LucideTriangleRight = k9, e.LucideTrophy = s9, e.LucideTruck = u9, e.LucideTurtle = M9, e.LucideTv = v9, e.LucideTv2 = F2, e.LucideTvMinimal = F2, e.LucideTvMinimalPlay = g9, e.LucideTwitch = m9, e.LucideTwitter = L9, e.LucideType = C9, e.LucideTypeOutline = x9, e.LucideUmbrella = f9, e.LucideUmbrellaOff = w9, e.LucideUnderline = S9, e.LucideUndo = b9, e.LucideUndo2 = I9, e.LucideUndoDot = q9, e.LucideUnfoldHorizontal = A9, e.LucideUnfoldVertical = H9, e.LucideUngroup = P9, e.LucideUniversity = V2, e.LucideUnlink = B9, e.LucideUnlink2 = z9, e.LucideUnlock = oe, e.LucideUnlockKeyhole = ce, e.LucideUnplug = F9, e.LucideUpload = V9, e.LucideUploadCloud = I1, e.LucideUsb = D9, e.LucideUser = X9, e.LucideUser2 = U2, e.LucideUserCheck = R9, e.LucideUserCheck2 = D2, e.LucideUserCircle = x1, e.LucideUserCircle2 = L1, e.LucideUserCog = j9, e.LucideUserCog2 = R2, e.LucideUserMinus = T9, e.LucideUserMinus2 = j2, e.LucideUserPen = O9, e.LucideUserPlus = U9, e.LucideUserPlus2 = T2, e.LucideUserRound = U2, e.LucideUserRoundCheck = D2, e.LucideUserRoundCog = R2, e.LucideUserRoundMinus = j2, e.LucideUserRoundPen = G9, e.LucideUserRoundPlus = T2, e.LucideUserRoundSearch = Z9, e.LucideUserRoundX = O2, e.LucideUserSearch = W9, e.LucideUserSquare = q2, e.LucideUserSquare2 = I2, e.LucideUserX = E9, e.LucideUserX2 = O2, e.LucideUsers = N9, e.LucideUsers2 = G2, e.LucideUsersRound = G2, e.LucideUtensils = W2, e.LucideUtensilsCrossed = Z2, e.LucideUtilityPole = K9, e.LucideVariable = J9, e.LucideVault = Q9, e.LucideVegan = Y9, e.LucideVenetianMask = _9, e.LucideVerified = q, e.LucideVibrate = eg, e.LucideVibrateOff = $9, e.LucideVideo = tg, e.LucideVideoOff = ag, e.LucideVideotape = cg, e.LucideView = og, e.LucideVoicemail = hg, e.LucideVolleyball = ig, e.LucideVolume = lg, e.LucideVolume1 = dg, e.LucideVolume2 = rg, e.LucideVolumeOff = ng, e.LucideVolumeX = yg, e.LucideVote = kg, e.LucideWallet = sg, e.LucideWallet2 = E2, e.LucideWalletCards = pg, e.LucideWalletMinimal = E2, e.LucideWallpaper = ug, e.LucideWand = Mg, e.LucideWand2 = X2, e.LucideWandSparkles = X2, e.LucideWarehouse = gg, e.LucideWashingMachine = vg, e.LucideWatch = mg, e.LucideWaves = xg, e.LucideWavesLadder = Lg, e.LucideWaypoints = Cg, e.LucideWebcam = wg, e.LucideWebhook = Sg, e.LucideWebhookOff = fg, e.LucideWeight = Ig, e.LucideWheat = bg, e.LucideWheatOff = qg, e.LucideWholeWord = Ag, e.LucideWifi = Fg, e.LucideWifiHigh = Hg, e.LucideWifiLow = Pg, e.LucideWifiOff = zg, e.LucideWifiZero = Bg, e.LucideWind = Dg, e.LucideWindArrowDown = Vg, e.LucideWine = jg, e.LucideWineOff = Rg, e.LucideWorkflow = Tg, e.LucideWorm = Og, e.LucideWrapText = Ug, e.LucideWrench = Gg, e.LucideX = Zg, e.LucideXCircle = C1, e.LucideXOctagon = ne, e.LucideXSquare = b2, e.LucideYoutube = Wg, e.LucideZap = Xg, e.LucideZapOff = Eg, e.LucideZoomIn = Ng, e.LucideZoomOut = Kg, e.Luggage = op, e.LuggageIcon = op, e.MSquare = r2, e.MSquareIcon = r2, e.Magnet = hp, e.MagnetIcon = hp, e.Mail = sp, e.MailCheck = ip, e.MailCheckIcon = ip, e.MailIcon = sp, e.MailMinus = dp, e.MailMinusIcon = dp, e.MailOpen = rp, e.MailOpenIcon = rp, e.MailPlus = np, e.MailPlusIcon = np, e.MailQuestion = yp, e.MailQuestionIcon = yp, e.MailSearch = lp, e.MailSearchIcon = lp, e.MailWarning = kp, e.MailWarningIcon = kp, e.MailX = pp, e.MailXIcon = pp, e.Mailbox = up, e.MailboxIcon = up, e.Mails = Mp, e.MailsIcon = Mp, e.Map = Ap, e.MapIcon = Ap, e.MapPin = qp, e.MapPinCheck = vp, e.MapPinCheckIcon = vp, e.MapPinCheckInside = gp, e.MapPinCheckInsideIcon = gp, e.MapPinHouse = mp, e.MapPinHouseIcon = mp, e.MapPinIcon = qp, e.MapPinMinus = xp, e.MapPinMinusIcon = xp, e.MapPinMinusInside = Lp, e.MapPinMinusInsideIcon = Lp, e.MapPinOff = Cp, e.MapPinOffIcon = Cp, e.MapPinPlus = fp, e.MapPinPlusIcon = fp, e.MapPinPlusInside = wp, e.MapPinPlusInsideIcon = wp, e.MapPinX = Ip, e.MapPinXIcon = Ip, e.MapPinXInside = Sp, e.MapPinXInsideIcon = Sp, e.MapPinned = bp, e.MapPinnedIcon = bp, e.Martini = Hp, e.MartiniIcon = Hp, e.Maximize = zp, e.Maximize2 = Pp, e.Maximize2Icon = Pp, e.MaximizeIcon = zp, e.Medal = Bp, e.MedalIcon = Bp, e.Megaphone = Vp, e.MegaphoneIcon = Vp, e.MegaphoneOff = Fp, e.MegaphoneOffIcon = Fp, e.Meh = Dp, e.MehIcon = Dp, e.MemoryStick = Rp, e.MemoryStickIcon = Rp, e.Menu = jp, e.MenuIcon = jp, e.MenuSquare = n2, e.MenuSquareIcon = n2, e.Merge = Tp, e.MergeIcon = Tp, e.MessageCircle = Qp, e.MessageCircleCode = Op, e.MessageCircleCodeIcon = Op, e.MessageCircleDashed = Up, e.MessageCircleDashedIcon = Up, e.MessageCircleHeart = Gp, e.MessageCircleHeartIcon = Gp, e.MessageCircleIcon = Qp, e.MessageCircleMore = Zp, e.MessageCircleMoreIcon = Zp, e.MessageCircleOff = Wp, e.MessageCircleOffIcon = Wp, e.MessageCirclePlus = Ep, e.MessageCirclePlusIcon = Ep, e.MessageCircleQuestion = Xp, e.MessageCircleQuestionIcon = Xp, e.MessageCircleReply = Np, e.MessageCircleReplyIcon = Np, e.MessageCircleWarning = Kp, e.MessageCircleWarningIcon = Kp, e.MessageCircleX = Jp, e.MessageCircleXIcon = Jp, e.MessageSquare = k5, e.MessageSquareCode = Yp, e.MessageSquareCodeIcon = Yp, e.MessageSquareDashed = _p, e.MessageSquareDashedIcon = _p, e.MessageSquareDiff = $p, e.MessageSquareDiffIcon = $p, e.MessageSquareDot = e5, e.MessageSquareDotIcon = e5, e.MessageSquareHeart = a5, e.MessageSquareHeartIcon = a5, e.MessageSquareIcon = k5, e.MessageSquareLock = t5, e.MessageSquareLockIcon = t5, e.MessageSquareMore = c5, e.MessageSquareMoreIcon = c5, e.MessageSquareOff = o5, e.MessageSquareOffIcon = o5, e.MessageSquarePlus = h5, e.MessageSquarePlusIcon = h5, e.MessageSquareQuote = i5, e.MessageSquareQuoteIcon = i5, e.MessageSquareReply = d5, e.MessageSquareReplyIcon = d5, e.MessageSquareShare = r5, e.MessageSquareShareIcon = r5, e.MessageSquareText = n5, e.MessageSquareTextIcon = n5, e.MessageSquareWarning = y5, e.MessageSquareWarningIcon = y5, e.MessageSquareX = l5, e.MessageSquareXIcon = l5, e.MessagesSquare = p5, e.MessagesSquareIcon = p5, e.Mic = u5, e.Mic2 = he, e.Mic2Icon = he, e.MicIcon = u5, e.MicOff = s5, e.MicOffIcon = s5, e.MicVocal = he, e.MicVocalIcon = he, e.Microchip = M5, e.MicrochipIcon = M5, e.Microscope = g5, e.MicroscopeIcon = g5, e.Microwave = v5, e.MicrowaveIcon = v5, e.Milestone = m5, e.MilestoneIcon = m5, e.Milk = x5, e.MilkIcon = x5, e.MilkOff = L5, e.MilkOffIcon = L5, e.Minimize = w5, e.Minimize2 = C5, e.Minimize2Icon = C5, e.MinimizeIcon = w5, e.Minus = f5, e.MinusCircle = y1, e.MinusCircleIcon = y1, e.MinusIcon = f5, e.MinusSquare = y2, e.MinusSquareIcon = y2, e.Monitor = R5, e.MonitorCheck = S5, e.MonitorCheckIcon = S5, e.MonitorCog = I5, e.MonitorCogIcon = I5, e.MonitorDot = q5, e.MonitorDotIcon = q5, e.MonitorDown = b5, e.MonitorDownIcon = b5, e.MonitorIcon = R5, e.MonitorOff = A5, e.MonitorOffIcon = A5, e.MonitorPause = H5, e.MonitorPauseIcon = H5, e.MonitorPlay = P5, e.MonitorPlayIcon = P5, e.MonitorSmartphone = z5, e.MonitorSmartphoneIcon = z5, e.MonitorSpeaker = B5, e.MonitorSpeakerIcon = B5, e.MonitorStop = F5, e.MonitorStopIcon = F5, e.MonitorUp = V5, e.MonitorUpIcon = V5, e.MonitorX = D5, e.MonitorXIcon = D5, e.Moon = T5, e.MoonIcon = T5, e.MoonStar = j5, e.MoonStarIcon = j5, e.MoreHorizontal = F1, e.MoreHorizontalIcon = F1, e.MoreVertical = B1, e.MoreVerticalIcon = B1, e.Mountain = U5, e.MountainIcon = U5, e.MountainSnow = O5, e.MountainSnowIcon = O5, e.Mouse = N5, e.MouseIcon = N5, e.MouseOff = G5, e.MouseOffIcon = G5, e.MousePointer = X5, e.MousePointer2 = Z5, e.MousePointer2Icon = Z5, e.MousePointerBan = W5, e.MousePointerBanIcon = W5, e.MousePointerClick = E5, e.MousePointerClickIcon = E5, e.MousePointerIcon = X5, e.MousePointerSquareDashed = e2, e.MousePointerSquareDashedIcon = e2, e.Move = i3, e.Move3D = ie, e.Move3DIcon = ie, e.Move3d = ie, e.Move3dIcon = ie, e.MoveDiagonal = J5, e.MoveDiagonal2 = K5, e.MoveDiagonal2Icon = K5, e.MoveDiagonalIcon = J5, e.MoveDown = _5, e.MoveDownIcon = _5, e.MoveDownLeft = Q5, e.MoveDownLeftIcon = Q5, e.MoveDownRight = Y5, e.MoveDownRightIcon = Y5, e.MoveHorizontal = $5, e.MoveHorizontalIcon = $5, e.MoveIcon = i3, e.MoveLeft = e3, e.MoveLeftIcon = e3, e.MoveRight = a3, e.MoveRightIcon = a3, e.MoveUp = o3, e.MoveUpIcon = o3, e.MoveUpLeft = t3, e.MoveUpLeftIcon = t3, e.MoveUpRight = c3, e.MoveUpRightIcon = c3, e.MoveVertical = h3, e.MoveVerticalIcon = h3, e.Music = y3, e.Music2 = d3, e.Music2Icon = d3, e.Music3 = r3, e.Music3Icon = r3, e.Music4 = n3, e.Music4Icon = n3, e.MusicIcon = y3, e.Navigation = s3, e.Navigation2 = k3, e.Navigation2Icon = k3, e.Navigation2Off = l3, e.Navigation2OffIcon = l3, e.NavigationIcon = s3, e.NavigationOff = p3, e.NavigationOffIcon = p3, e.Network = u3, e.NetworkIcon = u3, e.Newspaper = M3, e.NewspaperIcon = M3, e.Nfc = g3, e.NfcIcon = g3, e.Notebook = x3, e.NotebookIcon = x3, e.NotebookPen = v3, e.NotebookPenIcon = v3, e.NotebookTabs = m3, e.NotebookTabsIcon = m3, e.NotebookText = L3, e.NotebookTextIcon = L3, e.NotepadText = w3, e.NotepadTextDashed = C3, e.NotepadTextDashedIcon = C3, e.NotepadTextIcon = w3, e.Nut = S3, e.NutIcon = S3, e.NutOff = f3, e.NutOffIcon = f3, e.Octagon = q3, e.OctagonAlert = de, e.OctagonAlertIcon = de, e.OctagonIcon = q3, e.OctagonMinus = I3, e.OctagonMinusIcon = I3, e.OctagonPause = re, e.OctagonPauseIcon = re, e.OctagonX = ne, e.OctagonXIcon = ne, e.Omega = b3, e.OmegaIcon = b3, e.Option = A3, e.OptionIcon = A3, e.Orbit = H3, e.OrbitIcon = H3, e.Origami = P3, e.OrigamiIcon = P3, e.Outdent = _1, e.OutdentIcon = _1, e.Package = T3, e.Package2 = z3, e.Package2Icon = z3, e.PackageCheck = B3, e.PackageCheckIcon = B3, e.PackageIcon = T3, e.PackageMinus = F3, e.PackageMinusIcon = F3, e.PackageOpen = V3, e.PackageOpenIcon = V3, e.PackagePlus = D3, e.PackagePlusIcon = D3, e.PackageSearch = R3, e.PackageSearchIcon = R3, e.PackageX = j3, e.PackageXIcon = j3, e.PaintBucket = O3, e.PaintBucketIcon = O3, e.PaintRoller = U3, e.PaintRollerIcon = U3, e.Paintbrush = G3, e.Paintbrush2 = ye, e.Paintbrush2Icon = ye, e.PaintbrushIcon = G3, e.PaintbrushVertical = ye, e.PaintbrushVerticalIcon = ye, e.Palette = Z3, e.PaletteIcon = Z3, e.Palmtree = z2, e.PalmtreeIcon = z2, e.PanelBottom = X3, e.PanelBottomClose = W3, e.PanelBottomCloseIcon = W3, e.PanelBottomDashed = le, e.PanelBottomDashedIcon = le, e.PanelBottomIcon = X3, e.PanelBottomInactive = le, e.PanelBottomInactiveIcon = le, e.PanelBottomOpen = E3, e.PanelBottomOpenIcon = E3, e.PanelLeft = ue, e.PanelLeftClose = ke, e.PanelLeftCloseIcon = ke, e.PanelLeftDashed = pe, e.PanelLeftDashedIcon = pe, e.PanelLeftIcon = ue, e.PanelLeftInactive = pe, e.PanelLeftInactiveIcon = pe, e.PanelLeftOpen = se, e.PanelLeftOpenIcon = se, e.PanelRight = J3, e.PanelRightClose = N3, e.PanelRightCloseIcon = N3, e.PanelRightDashed = Me, e.PanelRightDashedIcon = Me, e.PanelRightIcon = J3, e.PanelRightInactive = Me, e.PanelRightInactiveIcon = Me, e.PanelRightOpen = K3, e.PanelRightOpenIcon = K3, e.PanelTop = _3, e.PanelTopClose = Q3, e.PanelTopCloseIcon = Q3, e.PanelTopDashed = ge, e.PanelTopDashedIcon = ge, e.PanelTopIcon = _3, e.PanelTopInactive = ge, e.PanelTopInactiveIcon = ge, e.PanelTopOpen = Y3, e.PanelTopOpenIcon = Y3, e.PanelsLeftBottom = $3, e.PanelsLeftBottomIcon = $3, e.PanelsLeftRight = A1, e.PanelsLeftRightIcon = A1, e.PanelsRightBottom = e6, e.PanelsRightBottomIcon = e6, e.PanelsTopBottom = Se, e.PanelsTopBottomIcon = Se, e.PanelsTopLeft = ve, e.PanelsTopLeftIcon = ve, e.Paperclip = a6, e.PaperclipIcon = a6, e.Parentheses = t6, e.ParenthesesIcon = t6, e.ParkingCircle = k1, e.ParkingCircleIcon = k1, e.ParkingCircleOff = l1, e.ParkingCircleOffIcon = l1, e.ParkingMeter = c6, e.ParkingMeterIcon = c6, e.ParkingSquare = p2, e.ParkingSquareIcon = p2, e.ParkingSquareOff = k2, e.ParkingSquareOffIcon = k2, e.PartyPopper = o6, e.PartyPopperIcon = o6, e.Pause = h6, e.PauseCircle = p1, e.PauseCircleIcon = p1, e.PauseIcon = h6, e.PauseOctagon = re, e.PauseOctagonIcon = re, e.PawPrint = i6, e.PawPrintIcon = i6, e.PcCase = d6, e.PcCaseIcon = d6, e.Pen = Le, e.PenBox = r, e.PenBoxIcon = r, e.PenIcon = Le, e.PenLine = me, e.PenLineIcon = me, e.PenOff = r6, e.PenOffIcon = r6, e.PenSquare = r, e.PenSquareIcon = r, e.PenTool = n6, e.PenToolIcon = n6, e.Pencil = p6, e.PencilIcon = p6, e.PencilLine = y6, e.PencilLineIcon = y6, e.PencilOff = l6, e.PencilOffIcon = l6, e.PencilRuler = k6, e.PencilRulerIcon = k6, e.Pentagon = s6, e.PentagonIcon = s6, e.Percent = u6, e.PercentCircle = s1, e.PercentCircleIcon = s1, e.PercentDiamond = P1, e.PercentDiamondIcon = P1, e.PercentIcon = u6, e.PercentSquare = s2, e.PercentSquareIcon = s2, e.PersonStanding = M6, e.PersonStandingIcon = M6, e.PhilippinePeso = g6, e.PhilippinePesoIcon = g6, e.Phone = f6, e.PhoneCall = v6, e.PhoneCallIcon = v6, e.PhoneForwarded = m6, e.PhoneForwardedIcon = m6, e.PhoneIcon = f6, e.PhoneIncoming = L6, e.PhoneIncomingIcon = L6, e.PhoneMissed = x6, e.PhoneMissedIcon = x6, e.PhoneOff = C6, e.PhoneOffIcon = C6, e.PhoneOutgoing = w6, e.PhoneOutgoingIcon = w6, e.Pi = S6, e.PiIcon = S6, e.PiSquare = u2, e.PiSquareIcon = u2, e.Piano = I6, e.PianoIcon = I6, e.Pickaxe = q6, e.PickaxeIcon = q6, e.PictureInPicture = A6, e.PictureInPicture2 = b6, e.PictureInPicture2Icon = b6, e.PictureInPictureIcon = A6, e.PieChart = W, e.PieChartIcon = W, e.PiggyBank = H6, e.PiggyBankIcon = H6, e.Pilcrow = B6, e.PilcrowIcon = B6, e.PilcrowLeft = P6, e.PilcrowLeftIcon = P6, e.PilcrowRight = z6, e.PilcrowRightIcon = z6, e.PilcrowSquare = M2, e.PilcrowSquareIcon = M2, e.Pill = V6, e.PillBottle = F6, e.PillBottleIcon = F6, e.PillIcon = V6, e.Pin = R6, e.PinIcon = R6, e.PinOff = D6, e.PinOffIcon = D6, e.Pipette = j6, e.PipetteIcon = j6, e.Pizza = T6, e.PizzaIcon = T6, e.Plane = G6, e.PlaneIcon = G6, e.PlaneLanding = O6, e.PlaneLandingIcon = O6, e.PlaneTakeoff = U6, e.PlaneTakeoffIcon = U6, e.Play = Z6, e.PlayCircle = u1, e.PlayCircleIcon = u1, e.PlayIcon = Z6, e.PlaySquare = g2, e.PlaySquareIcon = g2, e.Plug = E6, e.Plug2 = W6, e.Plug2Icon = W6, e.PlugIcon = E6, e.PlugZap = xe, e.PlugZap2 = xe, e.PlugZap2Icon = xe, e.PlugZapIcon = xe, e.Plus = X6, e.PlusCircle = M1, e.PlusCircleIcon = M1, e.PlusIcon = X6, e.PlusSquare = v2, e.PlusSquareIcon = v2, e.Pocket = K6, e.PocketIcon = K6, e.PocketKnife = N6, e.PocketKnifeIcon = N6, e.Podcast = J6, e.PodcastIcon = J6, e.Pointer = Y6, e.PointerIcon = Y6, e.PointerOff = Q6, e.PointerOffIcon = Q6, e.Popcorn = _6, e.PopcornIcon = _6, e.Popsicle = $6, e.PopsicleIcon = $6, e.PoundSterling = es, e.PoundSterlingIcon = es, e.Power = ts, e.PowerCircle = g1, e.PowerCircleIcon = g1, e.PowerIcon = ts, e.PowerOff = as, e.PowerOffIcon = as, e.PowerSquare = m2, e.PowerSquareIcon = m2, e.Presentation = cs, e.PresentationIcon = cs, e.Printer = hs, e.PrinterCheck = os, e.PrinterCheckIcon = os, e.PrinterIcon = hs, e.Projector = is, e.ProjectorIcon = is, e.Proportions = ds, e.ProportionsIcon = ds, e.Puzzle = rs, e.PuzzleIcon = rs, e.Pyramid = ns, e.PyramidIcon = ns, e.QrCode = ys, e.QrCodeIcon = ys, e.Quote = ls, e.QuoteIcon = ls, e.Rabbit = ks, e.RabbitIcon = ks, e.Radar = ps, e.RadarIcon = ps, e.Radiation = ss, e.RadiationIcon = ss, e.Radical = us, e.RadicalIcon = us, e.Radio = vs, e.RadioIcon = vs, e.RadioReceiver = Ms, e.RadioReceiverIcon = Ms, e.RadioTower = gs, e.RadioTowerIcon = gs, e.Radius = ms, e.RadiusIcon = ms, e.RailSymbol = Ls, e.RailSymbolIcon = Ls, e.Rainbow = xs, e.RainbowIcon = xs, e.Rat = Cs, e.RatIcon = Cs, e.Ratio = ws, e.RatioIcon = ws, e.Receipt = zs, e.ReceiptCent = fs, e.ReceiptCentIcon = fs, e.ReceiptEuro = Ss, e.ReceiptEuroIcon = Ss, e.ReceiptIcon = zs, e.ReceiptIndianRupee = Is, e.ReceiptIndianRupeeIcon = Is, e.ReceiptJapaneseYen = qs, e.ReceiptJapaneseYenIcon = qs, e.ReceiptPoundSterling = bs, e.ReceiptPoundSterlingIcon = bs, e.ReceiptRussianRuble = As, e.ReceiptRussianRubleIcon = As, e.ReceiptSwissFranc = Hs, e.ReceiptSwissFrancIcon = Hs, e.ReceiptText = Ps, e.ReceiptTextIcon = Ps, e.RectangleEllipsis = Ce, e.RectangleEllipsisIcon = Ce, e.RectangleHorizontal = Bs, e.RectangleHorizontalIcon = Bs, e.RectangleVertical = Fs, e.RectangleVerticalIcon = Fs, e.Recycle = Vs, e.RecycleIcon = Vs, e.Redo = js, e.Redo2 = Ds, e.Redo2Icon = Ds, e.RedoDot = Rs, e.RedoDotIcon = Rs, e.RedoIcon = js, e.RefreshCcw = Os, e.RefreshCcwDot = Ts, e.RefreshCcwDotIcon = Ts, e.RefreshCcwIcon = Os, e.RefreshCw = Gs, e.RefreshCwIcon = Gs, e.RefreshCwOff = Us, e.RefreshCwOffIcon = Us, e.Refrigerator = Zs, e.RefrigeratorIcon = Zs, e.Regex = Ws, e.RegexIcon = Ws, e.RemoveFormatting = Es, e.RemoveFormattingIcon = Es, e.Repeat = Ks, e.Repeat1 = Xs, e.Repeat1Icon = Xs, e.Repeat2 = Ns, e.Repeat2Icon = Ns, e.RepeatIcon = Ks, e.Replace = Qs, e.ReplaceAll = Js, e.ReplaceAllIcon = Js, e.ReplaceIcon = Qs, e.Reply = _s, e.ReplyAll = Ys, e.ReplyAllIcon = Ys, e.ReplyIcon = _s, e.Rewind = $s, e.RewindIcon = $s, e.Ribbon = e8, e.RibbonIcon = e8, e.Rocket = a8, e.RocketIcon = a8, e.RockingChair = t8, e.RockingChairIcon = t8, e.RollerCoaster = c8, e.RollerCoasterIcon = c8, e.Rotate3D = we, e.Rotate3DIcon = we, e.Rotate3d = we, e.Rotate3dIcon = we, e.RotateCcw = h8, e.RotateCcwIcon = h8, e.RotateCcwSquare = o8, e.RotateCcwSquareIcon = o8, e.RotateCw = d8, e.RotateCwIcon = d8, e.RotateCwSquare = i8, e.RotateCwSquareIcon = i8, e.Route = n8, e.RouteIcon = n8, e.RouteOff = r8, e.RouteOffIcon = r8, e.Router = y8, e.RouterIcon = y8, e.Rows = fe, e.Rows2 = fe, e.Rows2Icon = fe, e.Rows3 = Se, e.Rows3Icon = Se, e.Rows4 = l8, e.Rows4Icon = l8, e.RowsIcon = fe, e.Rss = k8, e.RssIcon = k8, e.Ruler = p8, e.RulerIcon = p8, e.RussianRuble = s8, e.RussianRubleIcon = s8, e.Sailboat = u8, e.SailboatIcon = u8, e.Salad = M8, e.SaladIcon = M8, e.Sandwich = g8, e.SandwichIcon = g8, e.Satellite = m8, e.SatelliteDish = v8, e.SatelliteDishIcon = v8, e.SatelliteIcon = m8, e.Save = C8, e.SaveAll = L8, e.SaveAllIcon = L8, e.SaveIcon = C8, e.SaveOff = x8, e.SaveOffIcon = x8, e.Scale = w8, e.Scale3D = Ie, e.Scale3DIcon = Ie, e.Scale3d = Ie, e.Scale3dIcon = Ie, e.ScaleIcon = w8, e.Scaling = f8, e.ScalingIcon = f8, e.Scan = B8, e.ScanBarcode = S8, e.ScanBarcodeIcon = S8, e.ScanEye = I8, e.ScanEyeIcon = I8, e.ScanFace = q8, e.ScanFaceIcon = q8, e.ScanHeart = b8, e.ScanHeartIcon = b8, e.ScanIcon = B8, e.ScanLine = A8, e.ScanLineIcon = A8, e.ScanQrCode = H8, e.ScanQrCodeIcon = H8, e.ScanSearch = P8, e.ScanSearchIcon = P8, e.ScanText = z8, e.ScanTextIcon = z8, e.ScatterChart = E, e.ScatterChartIcon = E, e.School = F8, e.School2 = V2, e.School2Icon = V2, e.SchoolIcon = F8, e.Scissors = D8, e.ScissorsIcon = D8, e.ScissorsLineDashed = V8, e.ScissorsLineDashedIcon = V8, e.ScissorsSquare = L2, e.ScissorsSquareDashedBottom = Ee, e.ScissorsSquareDashedBottomIcon = Ee, e.ScissorsSquareIcon = L2, e.ScreenShare = j8, e.ScreenShareIcon = j8, e.ScreenShareOff = R8, e.ScreenShareOffIcon = R8, e.Scroll = O8, e.ScrollIcon = O8, e.ScrollText = T8, e.ScrollTextIcon = T8, e.Search = E8, e.SearchCheck = U8, e.SearchCheckIcon = U8, e.SearchCode = G8, e.SearchCodeIcon = G8, e.SearchIcon = E8, e.SearchSlash = Z8, e.SearchSlashIcon = Z8, e.SearchX = W8, e.SearchXIcon = W8, e.Section = X8, e.SectionIcon = X8, e.Send = K8, e.SendHorizonal = qe, e.SendHorizonalIcon = qe, e.SendHorizontal = qe, e.SendHorizontalIcon = qe, e.SendIcon = K8, e.SendToBack = N8, e.SendToBackIcon = N8, e.SeparatorHorizontal = J8, e.SeparatorHorizontalIcon = J8, e.SeparatorVertical = Q8, e.SeparatorVerticalIcon = Q8, e.Server = e7, e.ServerCog = Y8, e.ServerCogIcon = Y8, e.ServerCrash = _8, e.ServerCrashIcon = _8, e.ServerIcon = e7, e.ServerOff = $8, e.ServerOffIcon = $8, e.Settings = t7, e.Settings2 = a7, e.Settings2Icon = a7, e.SettingsIcon = t7, e.Shapes = c7, e.ShapesIcon = c7, e.Share = h7, e.Share2 = o7, e.Share2Icon = o7, e.ShareIcon = h7, e.Sheet = i7, e.SheetIcon = i7, e.Shell = d7, e.ShellIcon = d7, e.Shield = g7, e.ShieldAlert = r7, e.ShieldAlertIcon = r7, e.ShieldBan = n7, e.ShieldBanIcon = n7, e.ShieldCheck = y7, e.ShieldCheckIcon = y7, e.ShieldClose = be, e.ShieldCloseIcon = be, e.ShieldEllipsis = l7, e.ShieldEllipsisIcon = l7, e.ShieldHalf = k7, e.ShieldHalfIcon = k7, e.ShieldIcon = g7, e.ShieldMinus = p7, e.ShieldMinusIcon = p7, e.ShieldOff = s7, e.ShieldOffIcon = s7, e.ShieldPlus = u7, e.ShieldPlusIcon = u7, e.ShieldQuestion = M7, e.ShieldQuestionIcon = M7, e.ShieldX = be, e.ShieldXIcon = be, e.Ship = m7, e.ShipIcon = m7, e.ShipWheel = v7, e.ShipWheelIcon = v7, e.Shirt = L7, e.ShirtIcon = L7, e.ShoppingBag = x7, e.ShoppingBagIcon = x7, e.ShoppingBasket = C7, e.ShoppingBasketIcon = C7, e.ShoppingCart = w7, e.ShoppingCartIcon = w7, e.Shovel = f7, e.ShovelIcon = f7, e.ShowerHead = S7, e.ShowerHeadIcon = S7, e.Shrink = I7, e.ShrinkIcon = I7, e.Shrub = q7, e.ShrubIcon = q7, e.Shuffle = b7, e.ShuffleIcon = b7, e.Sidebar = ue, e.SidebarClose = ke, e.SidebarCloseIcon = ke, e.SidebarIcon = ue, e.SidebarOpen = se, e.SidebarOpenIcon = se, e.Sigma = A7, e.SigmaIcon = A7, e.SigmaSquare = x2, e.SigmaSquareIcon = x2, e.Signal = F7, e.SignalHigh = H7, e.SignalHighIcon = H7, e.SignalIcon = F7, e.SignalLow = P7, e.SignalLowIcon = P7, e.SignalMedium = z7, e.SignalMediumIcon = z7, e.SignalZero = B7, e.SignalZeroIcon = B7, e.Signature = V7, e.SignatureIcon = V7, e.Signpost = R7, e.SignpostBig = D7, e.SignpostBigIcon = D7, e.SignpostIcon = R7, e.Siren = j7, e.SirenIcon = j7, e.SkipBack = T7, e.SkipBackIcon = T7, e.SkipForward = O7, e.SkipForwardIcon = O7, e.Skull = U7, e.SkullIcon = U7, e.Slack = G7, e.SlackIcon = G7, e.Slash = Z7, e.SlashIcon = Z7, e.SlashSquare = C2, e.SlashSquareIcon = C2, e.Slice = W7, e.SliceIcon = W7, e.Sliders = Ae, e.SlidersHorizontal = E7, e.SlidersHorizontalIcon = E7, e.SlidersIcon = Ae, e.SlidersVertical = Ae, e.SlidersVerticalIcon = Ae, e.Smartphone = K7, e.SmartphoneCharging = X7, e.SmartphoneChargingIcon = X7, e.SmartphoneIcon = K7, e.SmartphoneNfc = N7, e.SmartphoneNfcIcon = N7, e.Smile = Q7, e.SmileIcon = Q7, e.SmilePlus = J7, e.SmilePlusIcon = J7, e.Snail = Y7, e.SnailIcon = Y7, e.Snowflake = _7, e.SnowflakeIcon = _7, e.Sofa = $7, e.SofaIcon = $7, e.SortAsc = f, e.SortAscIcon = f, e.SortDesc = x, e.SortDescIcon = x, e.Soup = eu, e.SoupIcon = eu, e.Space = au, e.SpaceIcon = au, e.Spade = tu, e.SpadeIcon = tu, e.Sparkle = cu, e.SparkleIcon = cu, e.Sparkles = He, e.SparklesIcon = He, e.Speaker = ou, e.SpeakerIcon = ou, e.Speech = hu, e.SpeechIcon = hu, e.SpellCheck = du, e.SpellCheck2 = iu, e.SpellCheck2Icon = iu, e.SpellCheckIcon = du, e.Spline = ru, e.SplineIcon = ru, e.Split = nu, e.SplitIcon = nu, e.SplitSquareHorizontal = w2, e.SplitSquareHorizontalIcon = w2, e.SplitSquareVertical = f2, e.SplitSquareVerticalIcon = f2, e.SprayCan = yu, e.SprayCanIcon = yu, e.Sprout = lu, e.SproutIcon = lu, e.Square = gu, e.SquareActivity = Pe, e.SquareActivityIcon = Pe, e.SquareArrowDown = Fe, e.SquareArrowDownIcon = Fe, e.SquareArrowDownLeft = ze, e.SquareArrowDownLeftIcon = ze, e.SquareArrowDownRight = Be, e.SquareArrowDownRightIcon = Be, e.SquareArrowLeft = Ve, e.SquareArrowLeftIcon = Ve, e.SquareArrowOutDownLeft = De, e.SquareArrowOutDownLeftIcon = De, e.SquareArrowOutDownRight = Re, e.SquareArrowOutDownRightIcon = Re, e.SquareArrowOutUpLeft = je, e.SquareArrowOutUpLeftIcon = je, e.SquareArrowOutUpRight = Te, e.SquareArrowOutUpRightIcon = Te, e.SquareArrowRight = Oe, e.SquareArrowRightIcon = Oe, e.SquareArrowUp = Ze, e.SquareArrowUpIcon = Ze, e.SquareArrowUpLeft = Ue, e.SquareArrowUpLeftIcon = Ue, e.SquareArrowUpRight = Ge, e.SquareArrowUpRightIcon = Ge, e.SquareAsterisk = We, e.SquareAsteriskIcon = We, e.SquareBottomDashedScissors = Ee, e.SquareBottomDashedScissorsIcon = Ee, e.SquareChartGantt = p, e.SquareChartGanttIcon = p, e.SquareCheck = Ne, e.SquareCheckBig = Xe, e.SquareCheckBigIcon = Xe, e.SquareCheckIcon = Ne, e.SquareChevronDown = Ke, e.SquareChevronDownIcon = Ke, e.SquareChevronLeft = Je, e.SquareChevronLeftIcon = Je, e.SquareChevronRight = Qe, e.SquareChevronRightIcon = Qe, e.SquareChevronUp = Ye, e.SquareChevronUpIcon = Ye, e.SquareCode = _e, e.SquareCodeIcon = _e, e.SquareDashed = a2, e.SquareDashedBottom = pu, e.SquareDashedBottomCode = ku, e.SquareDashedBottomCodeIcon = ku, e.SquareDashedBottomIcon = pu, e.SquareDashedIcon = a2, e.SquareDashedKanban = $e, e.SquareDashedKanbanIcon = $e, e.SquareDashedMousePointer = e2, e.SquareDashedMousePointerIcon = e2, e.SquareDivide = t2, e.SquareDivideIcon = t2, e.SquareDot = c2, e.SquareDotIcon = c2, e.SquareEqual = o2, e.SquareEqualIcon = o2, e.SquareFunction = h2, e.SquareFunctionIcon = h2, e.SquareGanttChart = p, e.SquareGanttChartIcon = p, e.SquareIcon = gu, e.SquareKanban = i2, e.SquareKanbanIcon = i2, e.SquareLibrary = d2, e.SquareLibraryIcon = d2, e.SquareM = r2, e.SquareMIcon = r2, e.SquareMenu = n2, e.SquareMenuIcon = n2, e.SquareMinus = y2, e.SquareMinusIcon = y2, e.SquareMousePointer = l2, e.SquareMousePointerIcon = l2, e.SquareParking = p2, e.SquareParkingIcon = p2, e.SquareParkingOff = k2, e.SquareParkingOffIcon = k2, e.SquarePen = r, e.SquarePenIcon = r, e.SquarePercent = s2, e.SquarePercentIcon = s2, e.SquarePi = u2, e.SquarePiIcon = u2, e.SquarePilcrow = M2, e.SquarePilcrowIcon = M2, e.SquarePlay = g2, e.SquarePlayIcon = g2, e.SquarePlus = v2, e.SquarePlusIcon = v2, e.SquarePower = m2, e.SquarePowerIcon = m2, e.SquareRadical = su, e.SquareRadicalIcon = su, e.SquareScissors = L2, e.SquareScissorsIcon = L2, e.SquareSigma = x2, e.SquareSigmaIcon = x2, e.SquareSlash = C2, e.SquareSlashIcon = C2, e.SquareSplitHorizontal = w2, e.SquareSplitHorizontalIcon = w2, e.SquareSplitVertical = f2, e.SquareSplitVerticalIcon = f2, e.SquareSquare = uu, e.SquareSquareIcon = uu, e.SquareStack = Mu, e.SquareStackIcon = Mu, e.SquareTerminal = S2, e.SquareTerminalIcon = S2, e.SquareUser = q2, e.SquareUserIcon = q2, e.SquareUserRound = I2, e.SquareUserRoundIcon = I2, e.SquareX = b2, e.SquareXIcon = b2, e.Squircle = vu, e.SquircleIcon = vu, e.Squirrel = mu, e.SquirrelIcon = mu, e.Stamp = Lu, e.StampIcon = Lu, e.Star = wu, e.StarHalf = xu, e.StarHalfIcon = xu, e.StarIcon = wu, e.StarOff = Cu, e.StarOffIcon = Cu, e.Stars = He, e.StarsIcon = He, e.StepBack = fu, e.StepBackIcon = fu, e.StepForward = Su, e.StepForwardIcon = Su, e.Stethoscope = Iu, e.StethoscopeIcon = Iu, e.Sticker = qu, e.StickerIcon = qu, e.StickyNote = bu, e.StickyNoteIcon = bu, e.StopCircle = m1, e.StopCircleIcon = m1, e.Store = Au, e.StoreIcon = Au, e.StretchHorizontal = Hu, e.StretchHorizontalIcon = Hu, e.StretchVertical = Pu, e.StretchVerticalIcon = Pu, e.Strikethrough = zu, e.StrikethroughIcon = zu, e.Subscript = Bu, e.SubscriptIcon = Bu, e.Subtitles = z, e.SubtitlesIcon = z, e.Sun = ju, e.SunDim = Fu, e.SunDimIcon = Fu, e.SunIcon = ju, e.SunMedium = Vu, e.SunMediumIcon = Vu, e.SunMoon = Du, e.SunMoonIcon = Du, e.SunSnow = Ru, e.SunSnowIcon = Ru, e.Sunrise = Tu, e.SunriseIcon = Tu, e.Sunset = Ou, e.SunsetIcon = Ou, e.Superscript = Uu, e.SuperscriptIcon = Uu, e.SwatchBook = Gu, e.SwatchBookIcon = Gu, e.SwissFranc = Zu, e.SwissFrancIcon = Zu, e.SwitchCamera = Wu, e.SwitchCameraIcon = Wu, e.Sword = Eu, e.SwordIcon = Eu, e.Swords = Xu, e.SwordsIcon = Xu, e.Syringe = Nu, e.SyringeIcon = Nu, e.Table = aM, e.Table2 = Ku, e.Table2Icon = Ku, e.TableCellsMerge = Ju, e.TableCellsMergeIcon = Ju, e.TableCellsSplit = Qu, e.TableCellsSplitIcon = Qu, e.TableColumnsSplit = Yu, e.TableColumnsSplitIcon = Yu, e.TableIcon = aM, e.TableOfContents = _u, e.TableOfContentsIcon = _u, e.TableProperties = $u, e.TablePropertiesIcon = $u, e.TableRowsSplit = eM, e.TableRowsSplitIcon = eM, e.Tablet = cM, e.TabletIcon = cM, e.TabletSmartphone = tM, e.TabletSmartphoneIcon = tM, e.Tablets = oM, e.TabletsIcon = oM, e.Tag = hM, e.TagIcon = hM, e.Tags = iM, e.TagsIcon = iM, e.Tally1 = dM, e.Tally1Icon = dM, e.Tally2 = rM, e.Tally2Icon = rM, e.Tally3 = nM, e.Tally3Icon = nM, e.Tally4 = yM, e.Tally4Icon = yM, e.Tally5 = lM, e.Tally5Icon = lM, e.Tangent = kM, e.TangentIcon = kM, e.Target = pM, e.TargetIcon = pM, e.Telescope = sM, e.TelescopeIcon = sM, e.Tent = MM, e.TentIcon = MM, e.TentTree = uM, e.TentTreeIcon = uM, e.Terminal = gM, e.TerminalIcon = gM, e.TerminalSquare = S2, e.TerminalSquareIcon = S2, e.TestTube = vM, e.TestTube2 = A2, e.TestTube2Icon = A2, e.TestTubeDiagonal = A2, e.TestTubeDiagonalIcon = A2, e.TestTubeIcon = vM, e.TestTubes = mM, e.TestTubesIcon = mM, e.Text = fM, e.TextCursor = xM, e.TextCursorIcon = xM, e.TextCursorInput = LM, e.TextCursorInputIcon = LM, e.TextIcon = fM, e.TextQuote = CM, e.TextQuoteIcon = CM, e.TextSearch = wM, e.TextSearchIcon = wM, e.TextSelect = H2, e.TextSelectIcon = H2, e.TextSelection = H2, e.TextSelectionIcon = H2, e.Theater = SM, e.TheaterIcon = SM, e.Thermometer = bM, e.ThermometerIcon = bM, e.ThermometerSnowflake = IM, e.ThermometerSnowflakeIcon = IM, e.ThermometerSun = qM, e.ThermometerSunIcon = qM, e.ThumbsDown = AM, e.ThumbsDownIcon = AM, e.ThumbsUp = HM, e.ThumbsUpIcon = HM, e.Ticket = RM, e.TicketCheck = PM, e.TicketCheckIcon = PM, e.TicketIcon = RM, e.TicketMinus = zM, e.TicketMinusIcon = zM, e.TicketPercent = BM, e.TicketPercentIcon = BM, e.TicketPlus = FM, e.TicketPlusIcon = FM, e.TicketSlash = VM, e.TicketSlashIcon = VM, e.TicketX = DM, e.TicketXIcon = DM, e.Tickets = TM, e.TicketsIcon = TM, e.TicketsPlane = jM, e.TicketsPlaneIcon = jM, e.Timer = GM, e.TimerIcon = GM, e.TimerOff = OM, e.TimerOffIcon = OM, e.TimerReset = UM, e.TimerResetIcon = UM, e.ToggleLeft = ZM, e.ToggleLeftIcon = ZM, e.ToggleRight = WM, e.ToggleRightIcon = WM, e.Toilet = EM, e.ToiletIcon = EM, e.Tornado = XM, e.TornadoIcon = XM, e.Torus = NM, e.TorusIcon = NM, e.Touchpad = JM, e.TouchpadIcon = JM, e.TouchpadOff = KM, e.TouchpadOffIcon = KM, e.TowerControl = QM, e.TowerControlIcon = QM, e.ToyBrick = YM, e.ToyBrickIcon = YM, e.Tractor = _M, e.TractorIcon = _M, e.TrafficCone = $M, e.TrafficConeIcon = $M, e.Train = P2, e.TrainFront = a9, e.TrainFrontIcon = a9, e.TrainFrontTunnel = e9, e.TrainFrontTunnelIcon = e9, e.TrainIcon = P2, e.TrainTrack = t9, e.TrainTrackIcon = t9, e.TramFront = P2, e.TramFrontIcon = P2, e.Trash = o9, e.Trash2 = c9, e.Trash2Icon = c9, e.TrashIcon = o9, e.TreeDeciduous = h9, e.TreeDeciduousIcon = h9, e.TreePalm = z2, e.TreePalmIcon = z2, e.TreePine = i9, e.TreePineIcon = i9, e.Trees = d9, e.TreesIcon = d9, e.Trello = r9, e.TrelloIcon = r9, e.TrendingDown = n9, e.TrendingDownIcon = n9, e.TrendingUp = l9, e.TrendingUpDown = y9, e.TrendingUpDownIcon = y9, e.TrendingUpIcon = l9, e.Triangle = p9, e.TriangleAlert = B2, e.TriangleAlertIcon = B2, e.TriangleIcon = p9, e.TriangleRight = k9, e.TriangleRightIcon = k9, e.Trophy = s9, e.TrophyIcon = s9, e.Truck = u9, e.TruckIcon = u9, e.Turtle = M9, e.TurtleIcon = M9, e.Tv = v9, e.Tv2 = F2, e.Tv2Icon = F2, e.TvIcon = v9, e.TvMinimal = F2, e.TvMinimalIcon = F2, e.TvMinimalPlay = g9, e.TvMinimalPlayIcon = g9, e.Twitch = m9, e.TwitchIcon = m9, e.Twitter = L9, e.TwitterIcon = L9, e.Type = C9, e.TypeIcon = C9, e.TypeOutline = x9, e.TypeOutlineIcon = x9, e.Umbrella = f9, e.UmbrellaIcon = f9, e.UmbrellaOff = w9, e.UmbrellaOffIcon = w9, e.Underline = S9, e.UnderlineIcon = S9, e.Undo = b9, e.Undo2 = I9, e.Undo2Icon = I9, e.UndoDot = q9, e.UndoDotIcon = q9, e.UndoIcon = b9, e.UnfoldHorizontal = A9, e.UnfoldHorizontalIcon = A9, e.UnfoldVertical = H9, e.UnfoldVerticalIcon = H9, e.Ungroup = P9, e.UngroupIcon = P9, e.University = V2, e.UniversityIcon = V2, e.Unlink = B9, e.Unlink2 = z9, e.Unlink2Icon = z9, e.UnlinkIcon = B9, e.Unlock = oe, e.UnlockIcon = oe, e.UnlockKeyhole = ce, e.UnlockKeyholeIcon = ce, e.Unplug = F9, e.UnplugIcon = F9, e.Upload = V9, e.UploadCloud = I1, e.UploadCloudIcon = I1, e.UploadIcon = V9, e.Usb = D9, e.UsbIcon = D9, e.User = X9, e.User2 = U2, e.User2Icon = U2, e.UserCheck = R9, e.UserCheck2 = D2, e.UserCheck2Icon = D2, e.UserCheckIcon = R9, e.UserCircle = x1, e.UserCircle2 = L1, e.UserCircle2Icon = L1, e.UserCircleIcon = x1, e.UserCog = j9, e.UserCog2 = R2, e.UserCog2Icon = R2, e.UserCogIcon = j9, e.UserIcon = X9, e.UserMinus = T9, e.UserMinus2 = j2, e.UserMinus2Icon = j2, e.UserMinusIcon = T9, e.UserPen = O9, e.UserPenIcon = O9, e.UserPlus = U9, e.UserPlus2 = T2, e.UserPlus2Icon = T2, e.UserPlusIcon = U9, e.UserRound = U2, e.UserRoundCheck = D2, e.UserRoundCheckIcon = D2, e.UserRoundCog = R2, e.UserRoundCogIcon = R2, e.UserRoundIcon = U2, e.UserRoundMinus = j2, e.UserRoundMinusIcon = j2, e.UserRoundPen = G9, e.UserRoundPenIcon = G9, e.UserRoundPlus = T2, e.UserRoundPlusIcon = T2, e.UserRoundSearch = Z9, e.UserRoundSearchIcon = Z9, e.UserRoundX = O2, e.UserRoundXIcon = O2, e.UserSearch = W9, e.UserSearchIcon = W9, e.UserSquare = q2, e.UserSquare2 = I2, e.UserSquare2Icon = I2, e.UserSquareIcon = q2, e.UserX = E9, e.UserX2 = O2, e.UserX2Icon = O2, e.UserXIcon = E9, e.Users = N9, e.Users2 = G2, e.Users2Icon = G2, e.UsersIcon = N9, e.UsersRound = G2, e.UsersRoundIcon = G2, e.Utensils = W2, e.UtensilsCrossed = Z2, e.UtensilsCrossedIcon = Z2, e.UtensilsIcon = W2, e.UtilityPole = K9, e.UtilityPoleIcon = K9, e.Variable = J9, e.VariableIcon = J9, e.Vault = Q9, e.VaultIcon = Q9, e.Vegan = Y9, e.VeganIcon = Y9, e.VenetianMask = _9, e.VenetianMaskIcon = _9, e.Verified = q, e.VerifiedIcon = q, e.Vibrate = eg, e.VibrateIcon = eg, e.VibrateOff = $9, e.VibrateOffIcon = $9, e.Video = tg, e.VideoIcon = tg, e.VideoOff = ag, e.VideoOffIcon = ag, e.Videotape = cg, e.VideotapeIcon = cg, e.View = og, e.ViewIcon = og, e.Voicemail = hg, e.VoicemailIcon = hg, e.Volleyball = ig, e.VolleyballIcon = ig, e.Volume = lg, e.Volume1 = dg, e.Volume1Icon = dg, e.Volume2 = rg, e.Volume2Icon = rg, e.VolumeIcon = lg, e.VolumeOff = ng, e.VolumeOffIcon = ng, e.VolumeX = yg, e.VolumeXIcon = yg, e.Vote = kg, e.VoteIcon = kg, e.Wallet = sg, e.Wallet2 = E2, e.Wallet2Icon = E2, e.WalletCards = pg, e.WalletCardsIcon = pg, e.WalletIcon = sg, e.WalletMinimal = E2, e.WalletMinimalIcon = E2, e.Wallpaper = ug, e.WallpaperIcon = ug, e.Wand = Mg, e.Wand2 = X2, e.Wand2Icon = X2, e.WandIcon = Mg, e.WandSparkles = X2, e.WandSparklesIcon = X2, e.Warehouse = gg, e.WarehouseIcon = gg, e.WashingMachine = vg, e.WashingMachineIcon = vg, e.Watch = mg, e.WatchIcon = mg, e.Waves = xg, e.WavesIcon = xg, e.WavesLadder = Lg, e.WavesLadderIcon = Lg, e.Waypoints = Cg, e.WaypointsIcon = Cg, e.Webcam = wg, e.WebcamIcon = wg, e.Webhook = Sg, e.WebhookIcon = Sg, e.WebhookOff = fg, e.WebhookOffIcon = fg, e.Weight = Ig, e.WeightIcon = Ig, e.Wheat = bg, e.WheatIcon = bg, e.WheatOff = qg, e.WheatOffIcon = qg, e.WholeWord = Ag, e.WholeWordIcon = Ag, e.Wifi = Fg, e.WifiHigh = Hg, e.WifiHighIcon = Hg, e.WifiIcon = Fg, e.WifiLow = Pg, e.WifiLowIcon = Pg, e.WifiOff = zg, e.WifiOffIcon = zg, e.WifiZero = Bg, e.WifiZeroIcon = Bg, e.Wind = Dg, e.WindArrowDown = Vg, e.WindArrowDownIcon = Vg, e.WindIcon = Dg, e.Wine = jg, e.WineIcon = jg, e.WineOff = Rg, e.WineOffIcon = Rg, e.Workflow = Tg, e.WorkflowIcon = Tg, e.Worm = Og, e.WormIcon = Og, e.WrapText = Ug, e.WrapTextIcon = Ug, e.Wrench = Gg, e.WrenchIcon = Gg, e.X = Zg, e.XCircle = C1, e.XCircleIcon = C1, e.XIcon = Zg, e.XOctagon = ne, e.XOctagonIcon = ne, e.XSquare = b2, e.XSquareIcon = b2, e.Youtube = Wg, e.YoutubeIcon = Wg, e.Zap = Xg, e.ZapIcon = Xg, e.ZapOff = Eg, e.ZapOffIcon = Eg, e.ZoomIn = Ng, e.ZoomInIcon = Ng, e.ZoomOut = Kg, e.ZoomOutIcon = Kg, e.createLucideIcon = a, e.icons = ev, e;
}
var c = Wv();
const Ev = {
  Trophy: c.Trophy,
  Landmark: c.Landmark,
  Film: c.Film,
  Building2: c.Building2,
  Moon: c.Moon,
  Sun: c.Sun,
  Music: c.Music,
  Shirt: c.Shirt,
  Laugh: c.Laugh,
  Headphones: c.Headphones,
  Car: c.Car,
  Trees: c.Trees,
  FlaskConical: c.FlaskConical,
  Rocket: c.Rocket,
  Scan: c.Scan,
  Sparkles: c.Sparkles,
  Globe: c.Globe,
  Watch: c.Watch,
  ShoppingBag: c.ShoppingBag,
  Music2: c.Music2,
  Star: c.Star,
  Share2: c.Share2,
  GraduationCap: c.GraduationCap,
  MessageCircle: c.MessageCircle,
  FileText: c.FileText,
  Gift: c.Gift
};
function Xv({ name: t, className: y }) {
  const d = Ev[t] ?? c.MessageCircle;
  return /* @__PURE__ */ h(d, { className: y, size: 22 });
}
function Nv(t) {
  return t.season === "2026-09-12" ? "2026 年 9—12 月" : "历史题库 · 考季未记录";
}
function Yg(t) {
  return t.region === "international" ? "非大陆地区" : t.region === "mainland" ? "大陆地区" : "";
}
function Kv({ question: t }) {
  return /* @__PURE__ */ i("div", { className: "mt-3 flex flex-wrap gap-2 text-xs font-bold text-[var(--ink-3)]", children: [
    /* @__PURE__ */ i("span", { children: [
      "Part ",
      t.part ?? 1
    ] }),
    /* @__PURE__ */ i("span", { children: [
      "出题考季：",
      Nv(t)
    ] }),
    Yg(t) && /* @__PURE__ */ h("span", { children: Yg(t) }),
    t.updatedAt && /* @__PURE__ */ h("span", { className: "text-[var(--teal)]", children: "本次新增" })
  ] });
}
function Yv({ topic: t, onPractice: y, showAnswer: d, setShowAnswer: l }) {
  const M = [1, 2, 3].filter((o) => t.questions.some((n) => (n.part ?? 1) === o)), [a, K2] = $g(M[0] ?? 1), J2 = t.questions.filter((o) => (o.part ?? 1) === a);
  return /* @__PURE__ */ i("div", { className: "mt-9 space-y-4", children: [
    /* @__PURE__ */ i("div", { className: "card p-6", children: [
      /* @__PURE__ */ i("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ h("div", { className: "flex h-12 w-12 items-center justify-center rounded-[8px] bg-[var(--yellow-soft)]", children: /* @__PURE__ */ h(Xv, { name: t.icon }) }),
        /* @__PURE__ */ i("div", { children: [
          /* @__PURE__ */ i("p", { className: "text-xs font-black text-[var(--teal)]", children: [
            "Topic ",
            t.num
          ] }),
          /* @__PURE__ */ h("h3", { className: "text-xl font-black", children: t.titleEn }),
          t.titleZh && /* @__PURE__ */ h("p", { className: "mt-1 text-sm text-[var(--ink-3)]", children: t.titleZh })
        ] })
      ] }),
      /* @__PURE__ */ h("div", { className: "mt-5 flex flex-wrap gap-2", role: "group", "aria-label": "选择口语考试 Part", children: [1, 2, 3].map((o) => {
        const n = t.questions.filter((Q2) => (Q2.part ?? 1) === o).length;
        return /* @__PURE__ */ i("button", { type: "button", disabled: !n, "aria-pressed": a === o, onClick: () => {
          K2(o), l(!1);
        }, className: "btn btn-outline !min-h-0 !px-4 !py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-40", style: { background: a === o ? "var(--charcoal)" : "transparent", color: a === o ? "#fff" : "var(--ink-2)" }, children: [
          "Part ",
          o,
          " · ",
          n
        ] }, o);
      }) }),
      /* @__PURE__ */ i("p", { className: "mt-4 text-sm text-[var(--ink-3)]", children: [
        a === 1 ? "Part 1 日常问答" : a === 2 ? "Part 2 个人陈述题卡" : "Part 3 延伸讨论",
        " · 本次新增优先展示"
      ] })
    ] }),
    J2.map((o, n) => /* @__PURE__ */ i("article", { className: "card overflow-hidden", children: [
      /* @__PURE__ */ i("div", { className: "p-6", style: { borderLeft: "5px solid var(--yellow)" }, children: [
        /* @__PURE__ */ i("span", { className: "pill bg-[var(--yellow-soft)] text-[var(--ink)]", children: [
          "Part ",
          a,
          " · Q",
          n + 1
        ] }),
        o.cueCardTitle && /* @__PURE__ */ h("h4", { className: "mt-3 text-sm font-black text-[var(--teal)]", children: o.cueCardTitle }),
        /* @__PURE__ */ h("p", { className: "mt-3 whitespace-pre-line text-lg font-black leading-relaxed", children: o.questionEn }),
        o.questionZh && a !== 2 && /* @__PURE__ */ h("p", { className: "mt-2 text-sm leading-7 text-[var(--ink-3)]", children: o.questionZh }),
        /* @__PURE__ */ h(Kv, { question: o }),
        /* @__PURE__ */ i("button", { type: "button", onClick: () => y(o), className: "btn btn-yellow mt-4 !min-h-0 !px-4 !py-2.5 text-sm", children: [
          /* @__PURE__ */ h(c.Mic, { size: 16 }),
          "练习这道题"
        ] })
      ] }),
      d && /* @__PURE__ */ i("div", { className: "border-t border-black/8 bg-[var(--bg)] px-6 py-5", children: [
        /* @__PURE__ */ h("p", { className: "text-xs font-black tracking-wide text-[var(--teal)]", children: "参考答案" }),
        /* @__PURE__ */ h("p", { className: "mt-3 text-[15px] leading-[1.8] text-[var(--ink-2)]", children: o.modelAnswerEn || "这道题暂未收录参考答案，可先录音练习。" })
      ] })
    ] }, o.id)),
    /* @__PURE__ */ i("button", { type: "button", onClick: () => l(!d), className: "btn btn-outline", children: [
      /* @__PURE__ */ h(c.Eye, { size: 16 }),
      d ? "隐藏示例答案" : "显示示例答案"
    ] })
  ] });
}
export {
  Yv as TopicDetail
};
