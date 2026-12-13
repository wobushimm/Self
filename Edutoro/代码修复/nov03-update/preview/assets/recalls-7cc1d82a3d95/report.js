var is = Object.create, si = Object.defineProperty, as = Object.getOwnPropertyDescriptor, ss = Object.getOwnPropertyNames, os = Object.getPrototypeOf, ls = Object.prototype.hasOwnProperty, oi = (e, t, r) => () => {
  if (r) throw r[0];
  try {
    return e && (t = e(e = 0)), t;
  } catch (n) {
    throw r = [n], n;
  }
}, he = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), us = (e, t, r, n) => {
  if (t && typeof t == "object" || typeof t == "function") for (var s = ss(t), i = 0, u = s.length, a; i < u; i++)
    a = s[i], !ls.call(e, a) && a !== r && si(e, a, {
      get: ((c) => t[c]).bind(null, a),
      enumerable: !(n = as(t, a)) || n.enumerable
    });
  return e;
}, Xr = (e, t, r) => (r = e != null ? is(os(e)) : {}, us(si(r, "default", {
  value: e,
  enumerable: !0
}), e)), Zt = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (t, r) => (typeof require < "u" ? require : t)[r] }) : e)(function(e) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Calling `require` for "' + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
function Mt(e) {
  "@babel/helpers - typeof";
  return Mt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Mt(e);
}
function cs(e, t) {
  if (Mt(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Mt(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function hs(e) {
  var t = cs(e, "string");
  return Mt(t) == "symbol" ? t : t + "";
}
function Y(e, t, r) {
  return (t = hs(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var Ut = class {
  /**
  * Creates a new BaseXmlComponent with the specified XML element name.
  *
  * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
  */
  constructor(e) {
    Y(
      this,
      /** The XML element name for this component (e.g., "w:p" for paragraph). */
      "rootKey",
      void 0
    ), this.rootKey = e;
  }
  /**
  * The components written in this one's place, one after another, when it can't be written as a single element,
  * such as a run with another run in its children. Undefined when it is written as itself.
  *
  * @internal
  */
  get writtenAs() {
  }
}, fs = Object.seal({}), ae = class extends Ut {
  /**
  * Creates a new XmlComponent.
  *
  * @param rootKey - The XML element name (e.g., "w:p", "w:r", "w:t")
  */
  constructor(e) {
    super(e), Y(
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
    var t;
    e.stack.push(this);
    const r = this.root.flatMap((n) => {
      if (n instanceof Ut) {
        const s = n.writtenAs;
        return s ? s.map((i) => i.prepForXml(e)) : n.prepForXml(e);
      }
      return n;
    }).filter((n) => n !== void 0);
    return e.stack.pop(), { [this.rootKey]: r.length ? r.length === 1 && (!((t = r[0]) === null || t === void 0) && t._attr) ? r[0] : r : fs };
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
}, tt = class extends ae {
  constructor(e, t) {
    super(e), Y(this, "includeIfEmpty", void 0), this.includeIfEmpty = t;
  }
  /**
  * Prepares the component for XML serialization, excluding it if empty.
  *
  * @param context - The serialization context
  * @returns The XML-serializable object, or undefined if empty
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return this.includeIfEmpty || t && (typeof t[this.rootKey] != "object" || Object.keys(t[this.rootKey]).length) ? t : void 0;
  }
};
function Sn(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function fe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Sn(Object(r), !0).forEach(function(n) {
      Y(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Sn(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
var ve = class extends Ut {
  /**
  * Creates a new attribute component.
  *
  * @param root - The attribute data object
  */
  constructor(e) {
    super("_attr"), Y(this, "root", void 0), Y(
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
    const t = {};
    return Object.entries(this.root).forEach(([r, n]) => {
      if (n !== void 0) {
        const s = this.xmlKeys && this.xmlKeys[r] || r;
        t[s] = n;
      }
    }), { _attr: t };
  }
}, Zr = class extends Ut {
  /**
  * Creates a new NextAttributeComponent.
  *
  * @param root - Attribute payload with explicit key-value mappings
  */
  constructor(e) {
    super("_attr"), Y(this, "root", void 0), this.root = e;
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
    return { _attr: Object.values(this.root).filter(({ value: t }) => t !== void 0).reduce((t, { key: r, value: n }) => fe(fe({}, t), {}, { [r]: n }), {}) };
  }
}, Ne = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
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
}, Yr = /* @__PURE__ */ he(((e, t) => {
  var r = typeof Reflect == "object" ? Reflect : null, n = r && typeof r.apply == "function" ? r.apply : function(P, U, I) {
    return Function.prototype.apply.call(P, U, I);
  }, s;
  r && typeof r.ownKeys == "function" ? s = r.ownKeys : Object.getOwnPropertySymbols ? s = function(P) {
    return Object.getOwnPropertyNames(P).concat(Object.getOwnPropertySymbols(P));
  } : s = function(P) {
    return Object.getOwnPropertyNames(P);
  };
  function i(m) {
    console && console.warn && console.warn(m);
  }
  var u = Number.isNaN || function(P) {
    return P !== P;
  };
  function a() {
    a.init.call(this);
  }
  t.exports = a, t.exports.once = T, a.EventEmitter = a, a.prototype._events = void 0, a.prototype._eventsCount = 0, a.prototype._maxListeners = void 0;
  var c = 10;
  function d(m) {
    if (typeof m != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof m);
  }
  Object.defineProperty(a, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return c;
    },
    set: function(m) {
      if (typeof m != "number" || m < 0 || u(m)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + m + ".");
      c = m;
    }
  }), a.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, a.prototype.setMaxListeners = function(P) {
    if (typeof P != "number" || P < 0 || u(P)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + P + ".");
    return this._maxListeners = P, this;
  };
  function y(m) {
    return m._maxListeners === void 0 ? a.defaultMaxListeners : m._maxListeners;
  }
  a.prototype.getMaxListeners = function() {
    return y(this);
  }, a.prototype.emit = function(P) {
    for (var U = [], I = 1; I < arguments.length; I++) U.push(arguments[I]);
    var K = P === "error", ee = this._events;
    if (ee !== void 0) K = K && ee.error === void 0;
    else if (!K) return !1;
    if (K) {
      var O;
      if (U.length > 0 && (O = U[0]), O instanceof Error) throw O;
      var z = /* @__PURE__ */ new Error("Unhandled error." + (O ? " (" + O.message + ")" : ""));
      throw z.context = O, z;
    }
    var R = ee[P];
    if (R === void 0) return !1;
    if (typeof R == "function") n(R, this, U);
    else
      for (var H = R.length, Q = x(R, H), I = 0; I < H; ++I) n(Q[I], this, U);
    return !0;
  };
  function b(m, P, U, I) {
    var K, ee, O;
    if (d(U), ee = m._events, ee === void 0 ? (ee = m._events = /* @__PURE__ */ Object.create(null), m._eventsCount = 0) : (ee.newListener !== void 0 && (m.emit("newListener", P, U.listener ? U.listener : U), ee = m._events), O = ee[P]), O === void 0)
      O = ee[P] = U, ++m._eventsCount;
    else if (typeof O == "function" ? O = ee[P] = I ? [U, O] : [O, U] : I ? O.unshift(U) : O.push(U), K = y(m), K > 0 && O.length > K && !O.warned) {
      O.warned = !0;
      var z = /* @__PURE__ */ new Error("Possible EventEmitter memory leak detected. " + O.length + " " + String(P) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      z.name = "MaxListenersExceededWarning", z.emitter = m, z.type = P, z.count = O.length, i(z);
    }
    return m;
  }
  a.prototype.addListener = function(P, U) {
    return b(this, P, U, !1);
  }, a.prototype.on = a.prototype.addListener, a.prototype.prependListener = function(P, U) {
    return b(this, P, U, !0);
  };
  function S() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function w(m, P, U) {
    var I = {
      fired: !1,
      wrapFn: void 0,
      target: m,
      type: P,
      listener: U
    }, K = S.bind(I);
    return K.listener = U, I.wrapFn = K, K;
  }
  a.prototype.once = function(P, U) {
    return d(U), this.on(P, w(this, P, U)), this;
  }, a.prototype.prependOnceListener = function(P, U) {
    return d(U), this.prependListener(P, w(this, P, U)), this;
  }, a.prototype.removeListener = function(P, U) {
    var I, K, ee, O, z;
    if (d(U), K = this._events, K === void 0) return this;
    if (I = K[P], I === void 0) return this;
    if (I === U || I.listener === U)
      --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete K[P], K.removeListener && this.emit("removeListener", P, I.listener || U));
    else if (typeof I != "function") {
      for (ee = -1, O = I.length - 1; O >= 0; O--) if (I[O] === U || I[O].listener === U) {
        z = I[O].listener, ee = O;
        break;
      }
      if (ee < 0) return this;
      ee === 0 ? I.shift() : k(I, ee), I.length === 1 && (K[P] = I[0]), K.removeListener !== void 0 && this.emit("removeListener", P, z || U);
    }
    return this;
  }, a.prototype.off = a.prototype.removeListener, a.prototype.removeAllListeners = function(P) {
    var U, I = this._events, K;
    if (I === void 0) return this;
    if (I.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : I[P] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete I[P]), this;
    if (arguments.length === 0) {
      var ee = Object.keys(I), O;
      for (K = 0; K < ee.length; ++K)
        O = ee[K], O !== "removeListener" && this.removeAllListeners(O);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (U = I[P], typeof U == "function") this.removeListener(P, U);
    else if (U !== void 0) for (K = U.length - 1; K >= 0; K--) this.removeListener(P, U[K]);
    return this;
  };
  function f(m, P, U) {
    var I = m._events;
    if (I === void 0) return [];
    var K = I[P];
    return K === void 0 ? [] : typeof K == "function" ? U ? [K.listener || K] : [K] : U ? _(K) : x(K, K.length);
  }
  a.prototype.listeners = function(P) {
    return f(this, P, !0);
  }, a.prototype.rawListeners = function(P) {
    return f(this, P, !1);
  }, a.listenerCount = function(m, P) {
    return typeof m.listenerCount == "function" ? m.listenerCount(P) : v.call(m, P);
  }, a.prototype.listenerCount = v;
  function v(m) {
    var P = this._events;
    if (P !== void 0) {
      var U = P[m];
      if (typeof U == "function") return 1;
      if (U !== void 0) return U.length;
    }
    return 0;
  }
  a.prototype.eventNames = function() {
    return this._eventsCount > 0 ? s(this._events) : [];
  };
  function x(m, P) {
    for (var U = new Array(P), I = 0; I < P; ++I) U[I] = m[I];
    return U;
  }
  function k(m, P) {
    for (; P + 1 < m.length; P++) m[P] = m[P + 1];
    m.pop();
  }
  function _(m) {
    for (var P = new Array(m.length), U = 0; U < P.length; ++U) P[U] = m[U].listener || m[U];
    return P;
  }
  function T(m, P) {
    return new Promise(function(U, I) {
      function K(O) {
        m.removeListener(P, ee), I(O);
      }
      function ee() {
        typeof m.removeListener == "function" && m.removeListener("error", K), U([].slice.call(arguments));
      }
      E(m, P, ee, { once: !0 }), P !== "error" && A(m, K, { once: !0 });
    });
  }
  function A(m, P, U) {
    typeof m.on == "function" && E(m, "error", P, U);
  }
  function E(m, P, U, I) {
    if (typeof m.on == "function")
      I.once ? m.once(P, U) : m.on(P, U);
    else if (typeof m.addEventListener == "function") m.addEventListener(P, function K(ee) {
      I.once && m.removeEventListener(P, K), U(ee);
    });
    else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof m);
  }
})), rt = /* @__PURE__ */ he(((e, t) => {
  typeof Object.create == "function" ? t.exports = function(n, s) {
    s && (n.super_ = s, n.prototype = Object.create(s.prototype, { constructor: {
      value: n,
      enumerable: !1,
      writable: !0,
      configurable: !0
    } }));
  } : t.exports = function(n, s) {
    if (s) {
      n.super_ = s;
      var i = function() {
      };
      i.prototype = s.prototype, n.prototype = new i(), n.prototype.constructor = n;
    }
  };
})), Re, bt = oi((() => {
  Re = globalThis || self;
}));
function ds(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Mr() {
  throw new Error("setTimeout has not been defined");
}
function Ur() {
  throw new Error("clearTimeout has not been defined");
}
function li(e) {
  if (Me === setTimeout) return setTimeout(e, 0);
  if ((Me === Mr || !Me) && setTimeout)
    return Me = setTimeout, setTimeout(e, 0);
  try {
    return Me(e, 0);
  } catch {
    try {
      return Me.call(null, e, 0);
    } catch {
      return Me.call(this, e, 0);
    }
  }
}
function ps(e) {
  if (Ue === clearTimeout) return clearTimeout(e);
  if ((Ue === Ur || !Ue) && clearTimeout)
    return Ue = clearTimeout, clearTimeout(e);
  try {
    return Ue(e);
  } catch {
    try {
      return Ue.call(null, e);
    } catch {
      return Ue.call(this, e);
    }
  }
}
function ms() {
  !lt || !ot || (lt = !1, ot.length ? je = ot.concat(je) : Bt = -1, je.length && ui());
}
function ui() {
  if (!lt) {
    var e = li(ms);
    lt = !0;
    for (var t = je.length; t; ) {
      for (ot = je, je = []; ++Bt < t; ) ot && ot[Bt].run();
      Bt = -1, t = je.length;
    }
    ot = null, lt = !1, ps(e);
  }
}
function Tn(e, t) {
  this.fun = e, this.array = t;
}
function Ve() {
}
var gr, xe, Me, Ue, je, lt, ot, Bt, An, ge, nt = oi((() => {
  gr = { exports: {} }, xe = gr.exports = {}, (function() {
    try {
      typeof setTimeout == "function" ? Me = setTimeout : Me = Mr;
    } catch {
      Me = Mr;
    }
    try {
      typeof clearTimeout == "function" ? Ue = clearTimeout : Ue = Ur;
    } catch {
      Ue = Ur;
    }
  })(), je = [], lt = !1, Bt = -1, xe.nextTick = function(e) {
    var t = new Array(arguments.length - 1);
    if (arguments.length > 1) for (var r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
    je.push(new Tn(e, t)), je.length === 1 && !lt && li(ui);
  }, Tn.prototype.run = function() {
    this.fun.apply(null, this.array);
  }, xe.title = "browser", xe.browser = !0, xe.env = {}, xe.argv = [], xe.version = "", xe.versions = {}, xe.on = Ve, xe.addListener = Ve, xe.once = Ve, xe.off = Ve, xe.removeListener = Ve, xe.removeAllListeners = Ve, xe.emit = Ve, xe.prependListener = Ve, xe.prependOnceListener = Ve, xe.listeners = function(e) {
    return [];
  }, xe.binding = function(e) {
    throw new Error("process.binding is not supported");
  }, xe.cwd = function() {
    return "/";
  }, xe.chdir = function(e) {
    throw new Error("process.chdir is not supported");
  }, xe.umask = function() {
    return 0;
  }, An = gr.exports, ge = /* @__PURE__ */ ds(An);
})), ci = /* @__PURE__ */ he(((e, t) => {
  t.exports = Yr().EventEmitter;
})), vs = /* @__PURE__ */ he(((e) => {
  e.byteLength = c, e.toByteArray = y, e.fromByteArray = w;
  for (var t = [], r = [], n = typeof Uint8Array < "u" ? Uint8Array : Array, s = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", i = 0, u = s.length; i < u; ++i)
    t[i] = s[i], r[s.charCodeAt(i)] = i;
  r[45] = 62, r[95] = 63;
  function a(f) {
    var v = f.length;
    if (v % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var x = f.indexOf("=");
    x === -1 && (x = v);
    var k = x === v ? 0 : 4 - x % 4;
    return [x, k];
  }
  function c(f) {
    var v = a(f), x = v[0], k = v[1];
    return (x + k) * 3 / 4 - k;
  }
  function d(f, v, x) {
    return (v + x) * 3 / 4 - x;
  }
  function y(f) {
    for (var v, x = a(f), k = x[0], _ = x[1], T = new n(d(f, k, _)), A = 0, E = _ > 0 ? k - 4 : k, m = 0; m < E; m += 4)
      v = r[f.charCodeAt(m)] << 18 | r[f.charCodeAt(m + 1)] << 12 | r[f.charCodeAt(m + 2)] << 6 | r[f.charCodeAt(m + 3)], T[A++] = v >> 16 & 255, T[A++] = v >> 8 & 255, T[A++] = v & 255;
    return _ === 2 && (v = r[f.charCodeAt(m)] << 2 | r[f.charCodeAt(m + 1)] >> 4, T[A++] = v & 255), _ === 1 && (v = r[f.charCodeAt(m)] << 10 | r[f.charCodeAt(m + 1)] << 4 | r[f.charCodeAt(m + 2)] >> 2, T[A++] = v >> 8 & 255, T[A++] = v & 255), T;
  }
  function b(f) {
    return t[f >> 18 & 63] + t[f >> 12 & 63] + t[f >> 6 & 63] + t[f & 63];
  }
  function S(f, v, x) {
    for (var k, _ = [], T = v; T < x; T += 3)
      k = (f[T] << 16 & 16711680) + (f[T + 1] << 8 & 65280) + (f[T + 2] & 255), _.push(b(k));
    return _.join("");
  }
  function w(f) {
    for (var v, x = f.length, k = x % 3, _ = [], T = 16383, A = 0, E = x - k; A < E; A += T) _.push(S(f, A, A + T > E ? E : A + T));
    return k === 1 ? (v = f[x - 1], _.push(t[v >> 2] + t[v << 4 & 63] + "==")) : k === 2 && (v = (f[x - 2] << 8) + f[x - 1], _.push(t[v >> 10] + t[v >> 4 & 63] + t[v << 2 & 63] + "=")), _.join("");
  }
})), ws = /* @__PURE__ */ he(((e) => {
  /*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
  e.read = function(t, r, n, s, i) {
    var u, a, c = i * 8 - s - 1, d = (1 << c) - 1, y = d >> 1, b = -7, S = n ? i - 1 : 0, w = n ? -1 : 1, f = t[r + S];
    for (S += w, u = f & (1 << -b) - 1, f >>= -b, b += c; b > 0; u = u * 256 + t[r + S], S += w, b -= 8) ;
    for (a = u & (1 << -b) - 1, u >>= -b, b += s; b > 0; a = a * 256 + t[r + S], S += w, b -= 8) ;
    if (u === 0) u = 1 - y;
    else {
      if (u === d) return a ? NaN : (f ? -1 : 1) * (1 / 0);
      a = a + Math.pow(2, s), u = u - y;
    }
    return (f ? -1 : 1) * a * Math.pow(2, u - s);
  }, e.write = function(t, r, n, s, i, u) {
    var a, c, d, y = u * 8 - i - 1, b = (1 << y) - 1, S = b >> 1, w = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, f = s ? 0 : u - 1, v = s ? 1 : -1, x = r < 0 || r === 0 && 1 / r < 0 ? 1 : 0;
    for (r = Math.abs(r), isNaN(r) || r === 1 / 0 ? (c = isNaN(r) ? 1 : 0, a = b) : (a = Math.floor(Math.log(r) / Math.LN2), r * (d = Math.pow(2, -a)) < 1 && (a--, d *= 2), a + S >= 1 ? r += w / d : r += w * Math.pow(2, 1 - S), r * d >= 2 && (a++, d /= 2), a + S >= b ? (c = 0, a = b) : a + S >= 1 ? (c = (r * d - 1) * Math.pow(2, i), a = a + S) : (c = r * Math.pow(2, S - 1) * Math.pow(2, i), a = 0)); i >= 8; t[n + f] = c & 255, f += v, c /= 256, i -= 8) ;
    for (a = a << i | c, y += i; y > 0; t[n + f] = a & 255, f += v, a /= 256, y -= 8) ;
    t[n + f - v] |= x * 128;
  };
}));
/*!
* The buffer module from node.js, for the browser.
*
* @author   Feross Aboukhadijeh <https://feross.org>
* @license  MIT
*/
var sr = /* @__PURE__ */ he(((e) => {
  var t = vs(), r = ws(), n = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
  e.Buffer = a, e.SlowBuffer = _, e.INSPECT_MAX_BYTES = 50;
  var s = 2147483647;
  e.kMaxLength = s, a.TYPED_ARRAY_SUPPORT = i(), !a.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function i() {
    try {
      var N = /* @__PURE__ */ new Uint8Array(1), o = { foo: function() {
        return 42;
      } };
      return Object.setPrototypeOf(o, Uint8Array.prototype), Object.setPrototypeOf(N, o), N.foo() === 42;
    } catch {
      return !1;
    }
  }
  Object.defineProperty(a.prototype, "parent", {
    enumerable: !0,
    get: function() {
      if (a.isBuffer(this))
        return this.buffer;
    }
  }), Object.defineProperty(a.prototype, "offset", {
    enumerable: !0,
    get: function() {
      if (a.isBuffer(this))
        return this.byteOffset;
    }
  });
  function u(N) {
    if (N > s) throw new RangeError('The value "' + N + '" is invalid for option "size"');
    var o = new Uint8Array(N);
    return Object.setPrototypeOf(o, a.prototype), o;
  }
  function a(N, o, l) {
    if (typeof N == "number") {
      if (typeof o == "string") throw new TypeError('The "string" argument must be of type string. Received type number');
      return b(N);
    }
    return c(N, o, l);
  }
  a.poolSize = 8192;
  function c(N, o, l) {
    if (typeof N == "string") return S(N, o);
    if (ArrayBuffer.isView(N)) return f(N);
    if (N == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof N);
    if (B(N, ArrayBuffer) || N && B(N.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (B(N, SharedArrayBuffer) || N && B(N.buffer, SharedArrayBuffer))) return v(N, o, l);
    if (typeof N == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    var g = N.valueOf && N.valueOf();
    if (g != null && g !== N) return a.from(g, o, l);
    var L = x(N);
    if (L) return L;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof N[Symbol.toPrimitive] == "function") return a.from(N[Symbol.toPrimitive]("string"), o, l);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof N);
  }
  a.from = function(N, o, l) {
    return c(N, o, l);
  }, Object.setPrototypeOf(a.prototype, Uint8Array.prototype), Object.setPrototypeOf(a, Uint8Array);
  function d(N) {
    if (typeof N != "number") throw new TypeError('"size" argument must be of type number');
    if (N < 0) throw new RangeError('The value "' + N + '" is invalid for option "size"');
  }
  function y(N, o, l) {
    return d(N), N <= 0 ? u(N) : o !== void 0 ? typeof l == "string" ? u(N).fill(o, l) : u(N).fill(o) : u(N);
  }
  a.alloc = function(N, o, l) {
    return y(N, o, l);
  };
  function b(N) {
    return d(N), u(N < 0 ? 0 : k(N) | 0);
  }
  a.allocUnsafe = function(N) {
    return b(N);
  }, a.allocUnsafeSlow = function(N) {
    return b(N);
  };
  function S(N, o) {
    if ((typeof o != "string" || o === "") && (o = "utf8"), !a.isEncoding(o)) throw new TypeError("Unknown encoding: " + o);
    var l = T(N, o) | 0, g = u(l), L = g.write(N, o);
    return L !== l && (g = g.slice(0, L)), g;
  }
  function w(N) {
    for (var o = N.length < 0 ? 0 : k(N.length) | 0, l = u(o), g = 0; g < o; g += 1) l[g] = N[g] & 255;
    return l;
  }
  function f(N) {
    if (B(N, Uint8Array)) {
      var o = new Uint8Array(N);
      return v(o.buffer, o.byteOffset, o.byteLength);
    }
    return w(N);
  }
  function v(N, o, l) {
    if (o < 0 || N.byteLength < o) throw new RangeError('"offset" is outside of buffer bounds');
    if (N.byteLength < o + (l || 0)) throw new RangeError('"length" is outside of buffer bounds');
    var g;
    return o === void 0 && l === void 0 ? g = new Uint8Array(N) : l === void 0 ? g = new Uint8Array(N, o) : g = new Uint8Array(N, o, l), Object.setPrototypeOf(g, a.prototype), g;
  }
  function x(N) {
    if (a.isBuffer(N)) {
      var o = k(N.length) | 0, l = u(o);
      return l.length === 0 || N.copy(l, 0, 0, o), l;
    }
    if (N.length !== void 0)
      return typeof N.length != "number" || h(N.length) ? u(0) : w(N);
    if (N.type === "Buffer" && Array.isArray(N.data)) return w(N.data);
  }
  function k(N) {
    if (N >= s) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + s.toString(16) + " bytes");
    return N | 0;
  }
  function _(N) {
    return +N != N && (N = 0), a.alloc(+N);
  }
  a.isBuffer = function(o) {
    return o != null && o._isBuffer === !0 && o !== a.prototype;
  }, a.compare = function(o, l) {
    if (B(o, Uint8Array) && (o = a.from(o, o.offset, o.byteLength)), B(l, Uint8Array) && (l = a.from(l, l.offset, l.byteLength)), !a.isBuffer(o) || !a.isBuffer(l)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (o === l) return 0;
    for (var g = o.length, L = l.length, $ = 0, j = Math.min(g, L); $ < j; ++$) if (o[$] !== l[$]) {
      g = o[$], L = l[$];
      break;
    }
    return g < L ? -1 : L < g ? 1 : 0;
  }, a.isEncoding = function(o) {
    switch (String(o).toLowerCase()) {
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
  }, a.concat = function(o, l) {
    if (!Array.isArray(o)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (o.length === 0) return a.alloc(0);
    var g;
    if (l === void 0)
      for (l = 0, g = 0; g < o.length; ++g) l += o[g].length;
    var L = a.allocUnsafe(l), $ = 0;
    for (g = 0; g < o.length; ++g) {
      var j = o[g];
      if (B(j, Uint8Array))
        $ + j.length > L.length ? a.from(j).copy(L, $) : Uint8Array.prototype.set.call(L, j, $);
      else if (a.isBuffer(j)) j.copy(L, $);
      else throw new TypeError('"list" argument must be an Array of Buffers');
      $ += j.length;
    }
    return L;
  };
  function T(N, o) {
    if (a.isBuffer(N)) return N.length;
    if (ArrayBuffer.isView(N) || B(N, ArrayBuffer)) return N.byteLength;
    if (typeof N != "string") throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof N);
    var l = N.length, g = arguments.length > 2 && arguments[2] === !0;
    if (!g && l === 0) return 0;
    for (var L = !1; ; ) switch (o) {
      case "ascii":
      case "latin1":
      case "binary":
        return l;
      case "utf8":
      case "utf-8":
        return p(N).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return l * 2;
      case "hex":
        return l >>> 1;
      case "base64":
        return ne(N).length;
      default:
        if (L) return g ? -1 : p(N).length;
        o = ("" + o).toLowerCase(), L = !0;
    }
  }
  a.byteLength = T;
  function A(N, o, l) {
    var g = !1;
    if ((o === void 0 || o < 0) && (o = 0), o > this.length || ((l === void 0 || l > this.length) && (l = this.length), l <= 0) || (l >>>= 0, o >>>= 0, l <= o)) return "";
    for (N || (N = "utf8"); ; ) switch (N) {
      case "hex":
        return Z(this, o, l);
      case "utf8":
      case "utf-8":
        return R(this, o, l);
      case "ascii":
        return q(this, o, l);
      case "latin1":
      case "binary":
        return le(this, o, l);
      case "base64":
        return z(this, o, l);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return te(this, o, l);
      default:
        if (g) throw new TypeError("Unknown encoding: " + N);
        N = (N + "").toLowerCase(), g = !0;
    }
  }
  a.prototype._isBuffer = !0;
  function E(N, o, l) {
    var g = N[o];
    N[o] = N[l], N[l] = g;
  }
  a.prototype.swap16 = function() {
    var o = this.length;
    if (o % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var l = 0; l < o; l += 2) E(this, l, l + 1);
    return this;
  }, a.prototype.swap32 = function() {
    var o = this.length;
    if (o % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var l = 0; l < o; l += 4)
      E(this, l, l + 3), E(this, l + 1, l + 2);
    return this;
  }, a.prototype.swap64 = function() {
    var o = this.length;
    if (o % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var l = 0; l < o; l += 8)
      E(this, l, l + 7), E(this, l + 1, l + 6), E(this, l + 2, l + 5), E(this, l + 3, l + 4);
    return this;
  }, a.prototype.toString = function() {
    var o = this.length;
    return o === 0 ? "" : arguments.length === 0 ? R(this, 0, o) : A.apply(this, arguments);
  }, a.prototype.toLocaleString = a.prototype.toString, a.prototype.equals = function(o) {
    if (!a.isBuffer(o)) throw new TypeError("Argument must be a Buffer");
    return this === o ? !0 : a.compare(this, o) === 0;
  }, a.prototype.inspect = function() {
    var o = "", l = e.INSPECT_MAX_BYTES;
    return o = this.toString("hex", 0, l).replace(/(.{2})/g, "$1 ").trim(), this.length > l && (o += " ... "), "<Buffer " + o + ">";
  }, n && (a.prototype[n] = a.prototype.inspect), a.prototype.compare = function(o, l, g, L, $) {
    if (B(o, Uint8Array) && (o = a.from(o, o.offset, o.byteLength)), !a.isBuffer(o)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof o);
    if (l === void 0 && (l = 0), g === void 0 && (g = o ? o.length : 0), L === void 0 && (L = 0), $ === void 0 && ($ = this.length), l < 0 || g > o.length || L < 0 || $ > this.length) throw new RangeError("out of range index");
    if (L >= $ && l >= g) return 0;
    if (L >= $) return -1;
    if (l >= g) return 1;
    if (l >>>= 0, g >>>= 0, L >>>= 0, $ >>>= 0, this === o) return 0;
    for (var j = $ - L, ie = g - l, ue = Math.min(j, ie), oe = this.slice(L, $), de = o.slice(l, g), me = 0; me < ue; ++me) if (oe[me] !== de[me]) {
      j = oe[me], ie = de[me];
      break;
    }
    return j < ie ? -1 : ie < j ? 1 : 0;
  };
  function m(N, o, l, g, L) {
    if (N.length === 0) return -1;
    if (typeof l == "string" ? (g = l, l = 0) : l > 2147483647 ? l = 2147483647 : l < -2147483648 && (l = -2147483648), l = +l, h(l) && (l = L ? 0 : N.length - 1), l < 0 && (l = N.length + l), l >= N.length) {
      if (L) return -1;
      l = N.length - 1;
    } else if (l < 0)
      if (L) l = 0;
      else return -1;
    if (typeof o == "string" && (o = a.from(o, g)), a.isBuffer(o))
      return o.length === 0 ? -1 : P(N, o, l, g, L);
    if (typeof o == "number")
      return o = o & 255, typeof Uint8Array.prototype.indexOf == "function" ? L ? Uint8Array.prototype.indexOf.call(N, o, l) : Uint8Array.prototype.lastIndexOf.call(N, o, l) : P(N, [o], l, g, L);
    throw new TypeError("val must be string, number or Buffer");
  }
  function P(N, o, l, g, L) {
    var $ = 1, j = N.length, ie = o.length;
    if (g !== void 0 && (g = String(g).toLowerCase(), g === "ucs2" || g === "ucs-2" || g === "utf16le" || g === "utf-16le")) {
      if (N.length < 2 || o.length < 2) return -1;
      $ = 2, j /= 2, ie /= 2, l /= 2;
    }
    function ue(Te, Ze) {
      return $ === 1 ? Te[Ze] : Te.readUInt16BE(Ze * $);
    }
    var oe;
    if (L) {
      var de = -1;
      for (oe = l; oe < j; oe++) if (ue(N, oe) === ue(o, de === -1 ? 0 : oe - de)) {
        if (de === -1 && (de = oe), oe - de + 1 === ie) return de * $;
      } else
        de !== -1 && (oe -= oe - de), de = -1;
    } else
      for (l + ie > j && (l = j - ie), oe = l; oe >= 0; oe--) {
        for (var me = !0, we = 0; we < ie; we++) if (ue(N, oe + we) !== ue(o, we)) {
          me = !1;
          break;
        }
        if (me) return oe;
      }
    return -1;
  }
  a.prototype.includes = function(o, l, g) {
    return this.indexOf(o, l, g) !== -1;
  }, a.prototype.indexOf = function(o, l, g) {
    return m(this, o, l, g, !0);
  }, a.prototype.lastIndexOf = function(o, l, g) {
    return m(this, o, l, g, !1);
  };
  function U(N, o, l, g) {
    l = Number(l) || 0;
    var L = N.length - l;
    g ? (g = Number(g), g > L && (g = L)) : g = L;
    var $ = o.length;
    g > $ / 2 && (g = $ / 2);
    for (var j = 0; j < g; ++j) {
      var ie = parseInt(o.substr(j * 2, 2), 16);
      if (h(ie)) return j;
      N[l + j] = ie;
    }
    return j;
  }
  function I(N, o, l, g) {
    return D(p(o, N.length - l), N, l, g);
  }
  function K(N, o, l, g) {
    return D(W(o), N, l, g);
  }
  function ee(N, o, l, g) {
    return D(ne(o), N, l, g);
  }
  function O(N, o, l, g) {
    return D(M(o, N.length - l), N, l, g);
  }
  a.prototype.write = function(o, l, g, L) {
    if (l === void 0)
      L = "utf8", g = this.length, l = 0;
    else if (g === void 0 && typeof l == "string")
      L = l, g = this.length, l = 0;
    else if (isFinite(l))
      l = l >>> 0, isFinite(g) ? (g = g >>> 0, L === void 0 && (L = "utf8")) : (L = g, g = void 0);
    else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    var $ = this.length - l;
    if ((g === void 0 || g > $) && (g = $), o.length > 0 && (g < 0 || l < 0) || l > this.length) throw new RangeError("Attempt to write outside buffer bounds");
    L || (L = "utf8");
    for (var j = !1; ; ) switch (L) {
      case "hex":
        return U(this, o, l, g);
      case "utf8":
      case "utf-8":
        return I(this, o, l, g);
      case "ascii":
      case "latin1":
      case "binary":
        return K(this, o, l, g);
      case "base64":
        return ee(this, o, l, g);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return O(this, o, l, g);
      default:
        if (j) throw new TypeError("Unknown encoding: " + L);
        L = ("" + L).toLowerCase(), j = !0;
    }
  }, a.prototype.toJSON = function() {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0)
    };
  };
  function z(N, o, l) {
    return o === 0 && l === N.length ? t.fromByteArray(N) : t.fromByteArray(N.slice(o, l));
  }
  function R(N, o, l) {
    l = Math.min(N.length, l);
    for (var g = [], L = o; L < l; ) {
      var $ = N[L], j = null, ie = $ > 239 ? 4 : $ > 223 ? 3 : $ > 191 ? 2 : 1;
      if (L + ie <= l) {
        var ue, oe, de, me;
        switch (ie) {
          case 1:
            $ < 128 && (j = $);
            break;
          case 2:
            ue = N[L + 1], (ue & 192) === 128 && (me = ($ & 31) << 6 | ue & 63, me > 127 && (j = me));
            break;
          case 3:
            ue = N[L + 1], oe = N[L + 2], (ue & 192) === 128 && (oe & 192) === 128 && (me = ($ & 15) << 12 | (ue & 63) << 6 | oe & 63, me > 2047 && (me < 55296 || me > 57343) && (j = me));
            break;
          case 4:
            ue = N[L + 1], oe = N[L + 2], de = N[L + 3], (ue & 192) === 128 && (oe & 192) === 128 && (de & 192) === 128 && (me = ($ & 15) << 18 | (ue & 63) << 12 | (oe & 63) << 6 | de & 63, me > 65535 && me < 1114112 && (j = me));
        }
      }
      j === null ? (j = 65533, ie = 1) : j > 65535 && (j -= 65536, g.push(j >>> 10 & 1023 | 55296), j = 56320 | j & 1023), g.push(j), L += ie;
    }
    return Q(g);
  }
  var H = 4096;
  function Q(N) {
    var o = N.length;
    if (o <= H) return String.fromCharCode.apply(String, N);
    for (var l = "", g = 0; g < o; ) l += String.fromCharCode.apply(String, N.slice(g, g += H));
    return l;
  }
  function q(N, o, l) {
    var g = "";
    l = Math.min(N.length, l);
    for (var L = o; L < l; ++L) g += String.fromCharCode(N[L] & 127);
    return g;
  }
  function le(N, o, l) {
    var g = "";
    l = Math.min(N.length, l);
    for (var L = o; L < l; ++L) g += String.fromCharCode(N[L]);
    return g;
  }
  function Z(N, o, l) {
    var g = N.length;
    (!o || o < 0) && (o = 0), (!l || l < 0 || l > g) && (l = g);
    for (var L = "", $ = o; $ < l; ++$) L += G[N[$]];
    return L;
  }
  function te(N, o, l) {
    for (var g = N.slice(o, l), L = "", $ = 0; $ < g.length - 1; $ += 2) L += String.fromCharCode(g[$] + g[$ + 1] * 256);
    return L;
  }
  a.prototype.slice = function(o, l) {
    var g = this.length;
    o = ~~o, l = l === void 0 ? g : ~~l, o < 0 ? (o += g, o < 0 && (o = 0)) : o > g && (o = g), l < 0 ? (l += g, l < 0 && (l = 0)) : l > g && (l = g), l < o && (l = o);
    var L = this.subarray(o, l);
    return Object.setPrototypeOf(L, a.prototype), L;
  };
  function V(N, o, l) {
    if (N % 1 !== 0 || N < 0) throw new RangeError("offset is not uint");
    if (N + o > l) throw new RangeError("Trying to access beyond buffer length");
  }
  a.prototype.readUintLE = a.prototype.readUIntLE = function(o, l, g) {
    o = o >>> 0, l = l >>> 0, g || V(o, l, this.length);
    for (var L = this[o], $ = 1, j = 0; ++j < l && ($ *= 256); ) L += this[o + j] * $;
    return L;
  }, a.prototype.readUintBE = a.prototype.readUIntBE = function(o, l, g) {
    o = o >>> 0, l = l >>> 0, g || V(o, l, this.length);
    for (var L = this[o + --l], $ = 1; l > 0 && ($ *= 256); ) L += this[o + --l] * $;
    return L;
  }, a.prototype.readUint8 = a.prototype.readUInt8 = function(o, l) {
    return o = o >>> 0, l || V(o, 1, this.length), this[o];
  }, a.prototype.readUint16LE = a.prototype.readUInt16LE = function(o, l) {
    return o = o >>> 0, l || V(o, 2, this.length), this[o] | this[o + 1] << 8;
  }, a.prototype.readUint16BE = a.prototype.readUInt16BE = function(o, l) {
    return o = o >>> 0, l || V(o, 2, this.length), this[o] << 8 | this[o + 1];
  }, a.prototype.readUint32LE = a.prototype.readUInt32LE = function(o, l) {
    return o = o >>> 0, l || V(o, 4, this.length), (this[o] | this[o + 1] << 8 | this[o + 2] << 16) + this[o + 3] * 16777216;
  }, a.prototype.readUint32BE = a.prototype.readUInt32BE = function(o, l) {
    return o = o >>> 0, l || V(o, 4, this.length), this[o] * 16777216 + (this[o + 1] << 16 | this[o + 2] << 8 | this[o + 3]);
  }, a.prototype.readIntLE = function(o, l, g) {
    o = o >>> 0, l = l >>> 0, g || V(o, l, this.length);
    for (var L = this[o], $ = 1, j = 0; ++j < l && ($ *= 256); ) L += this[o + j] * $;
    return $ *= 128, L >= $ && (L -= Math.pow(2, 8 * l)), L;
  }, a.prototype.readIntBE = function(o, l, g) {
    o = o >>> 0, l = l >>> 0, g || V(o, l, this.length);
    for (var L = l, $ = 1, j = this[o + --L]; L > 0 && ($ *= 256); ) j += this[o + --L] * $;
    return $ *= 128, j >= $ && (j -= Math.pow(2, 8 * l)), j;
  }, a.prototype.readInt8 = function(o, l) {
    return o = o >>> 0, l || V(o, 1, this.length), this[o] & 128 ? (255 - this[o] + 1) * -1 : this[o];
  }, a.prototype.readInt16LE = function(o, l) {
    o = o >>> 0, l || V(o, 2, this.length);
    var g = this[o] | this[o + 1] << 8;
    return g & 32768 ? g | 4294901760 : g;
  }, a.prototype.readInt16BE = function(o, l) {
    o = o >>> 0, l || V(o, 2, this.length);
    var g = this[o + 1] | this[o] << 8;
    return g & 32768 ? g | 4294901760 : g;
  }, a.prototype.readInt32LE = function(o, l) {
    return o = o >>> 0, l || V(o, 4, this.length), this[o] | this[o + 1] << 8 | this[o + 2] << 16 | this[o + 3] << 24;
  }, a.prototype.readInt32BE = function(o, l) {
    return o = o >>> 0, l || V(o, 4, this.length), this[o] << 24 | this[o + 1] << 16 | this[o + 2] << 8 | this[o + 3];
  }, a.prototype.readFloatLE = function(o, l) {
    return o = o >>> 0, l || V(o, 4, this.length), r.read(this, o, !0, 23, 4);
  }, a.prototype.readFloatBE = function(o, l) {
    return o = o >>> 0, l || V(o, 4, this.length), r.read(this, o, !1, 23, 4);
  }, a.prototype.readDoubleLE = function(o, l) {
    return o = o >>> 0, l || V(o, 8, this.length), r.read(this, o, !0, 52, 8);
  }, a.prototype.readDoubleBE = function(o, l) {
    return o = o >>> 0, l || V(o, 8, this.length), r.read(this, o, !1, 52, 8);
  };
  function F(N, o, l, g, L, $) {
    if (!a.isBuffer(N)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (o > L || o < $) throw new RangeError('"value" argument is out of bounds');
    if (l + g > N.length) throw new RangeError("Index out of range");
  }
  a.prototype.writeUintLE = a.prototype.writeUIntLE = function(o, l, g, L) {
    if (o = +o, l = l >>> 0, g = g >>> 0, !L) {
      var $ = Math.pow(2, 8 * g) - 1;
      F(this, o, l, g, $, 0);
    }
    var j = 1, ie = 0;
    for (this[l] = o & 255; ++ie < g && (j *= 256); ) this[l + ie] = o / j & 255;
    return l + g;
  }, a.prototype.writeUintBE = a.prototype.writeUIntBE = function(o, l, g, L) {
    if (o = +o, l = l >>> 0, g = g >>> 0, !L) {
      var $ = Math.pow(2, 8 * g) - 1;
      F(this, o, l, g, $, 0);
    }
    var j = g - 1, ie = 1;
    for (this[l + j] = o & 255; --j >= 0 && (ie *= 256); ) this[l + j] = o / ie & 255;
    return l + g;
  }, a.prototype.writeUint8 = a.prototype.writeUInt8 = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 1, 255, 0), this[l] = o & 255, l + 1;
  }, a.prototype.writeUint16LE = a.prototype.writeUInt16LE = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 2, 65535, 0), this[l] = o & 255, this[l + 1] = o >>> 8, l + 2;
  }, a.prototype.writeUint16BE = a.prototype.writeUInt16BE = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 2, 65535, 0), this[l] = o >>> 8, this[l + 1] = o & 255, l + 2;
  }, a.prototype.writeUint32LE = a.prototype.writeUInt32LE = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 4, 4294967295, 0), this[l + 3] = o >>> 24, this[l + 2] = o >>> 16, this[l + 1] = o >>> 8, this[l] = o & 255, l + 4;
  }, a.prototype.writeUint32BE = a.prototype.writeUInt32BE = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 4, 4294967295, 0), this[l] = o >>> 24, this[l + 1] = o >>> 16, this[l + 2] = o >>> 8, this[l + 3] = o & 255, l + 4;
  }, a.prototype.writeIntLE = function(o, l, g, L) {
    if (o = +o, l = l >>> 0, !L) {
      var $ = Math.pow(2, 8 * g - 1);
      F(this, o, l, g, $ - 1, -$);
    }
    var j = 0, ie = 1, ue = 0;
    for (this[l] = o & 255; ++j < g && (ie *= 256); )
      o < 0 && ue === 0 && this[l + j - 1] !== 0 && (ue = 1), this[l + j] = (o / ie >> 0) - ue & 255;
    return l + g;
  }, a.prototype.writeIntBE = function(o, l, g, L) {
    if (o = +o, l = l >>> 0, !L) {
      var $ = Math.pow(2, 8 * g - 1);
      F(this, o, l, g, $ - 1, -$);
    }
    var j = g - 1, ie = 1, ue = 0;
    for (this[l + j] = o & 255; --j >= 0 && (ie *= 256); )
      o < 0 && ue === 0 && this[l + j + 1] !== 0 && (ue = 1), this[l + j] = (o / ie >> 0) - ue & 255;
    return l + g;
  }, a.prototype.writeInt8 = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 1, 127, -128), o < 0 && (o = 255 + o + 1), this[l] = o & 255, l + 1;
  }, a.prototype.writeInt16LE = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 2, 32767, -32768), this[l] = o & 255, this[l + 1] = o >>> 8, l + 2;
  }, a.prototype.writeInt16BE = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 2, 32767, -32768), this[l] = o >>> 8, this[l + 1] = o & 255, l + 2;
  }, a.prototype.writeInt32LE = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 4, 2147483647, -2147483648), this[l] = o & 255, this[l + 1] = o >>> 8, this[l + 2] = o >>> 16, this[l + 3] = o >>> 24, l + 4;
  }, a.prototype.writeInt32BE = function(o, l, g) {
    return o = +o, l = l >>> 0, g || F(this, o, l, 4, 2147483647, -2147483648), o < 0 && (o = 4294967295 + o + 1), this[l] = o >>> 24, this[l + 1] = o >>> 16, this[l + 2] = o >>> 8, this[l + 3] = o & 255, l + 4;
  };
  function X(N, o, l, g, L, $) {
    if (l + g > N.length) throw new RangeError("Index out of range");
    if (l < 0) throw new RangeError("Index out of range");
  }
  function J(N, o, l, g, L) {
    return o = +o, l = l >>> 0, L || X(N, o, l, 4), r.write(N, o, l, g, 23, 4), l + 4;
  }
  a.prototype.writeFloatLE = function(o, l, g) {
    return J(this, o, l, !0, g);
  }, a.prototype.writeFloatBE = function(o, l, g) {
    return J(this, o, l, !1, g);
  };
  function re(N, o, l, g, L) {
    return o = +o, l = l >>> 0, L || X(N, o, l, 8), r.write(N, o, l, g, 52, 8), l + 8;
  }
  a.prototype.writeDoubleLE = function(o, l, g) {
    return re(this, o, l, !0, g);
  }, a.prototype.writeDoubleBE = function(o, l, g) {
    return re(this, o, l, !1, g);
  }, a.prototype.copy = function(o, l, g, L) {
    if (!a.isBuffer(o)) throw new TypeError("argument should be a Buffer");
    if (g || (g = 0), !L && L !== 0 && (L = this.length), l >= o.length && (l = o.length), l || (l = 0), L > 0 && L < g && (L = g), L === g || o.length === 0 || this.length === 0) return 0;
    if (l < 0) throw new RangeError("targetStart out of bounds");
    if (g < 0 || g >= this.length) throw new RangeError("Index out of range");
    if (L < 0) throw new RangeError("sourceEnd out of bounds");
    L > this.length && (L = this.length), o.length - l < L - g && (L = o.length - l + g);
    var $ = L - g;
    return this === o && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(l, g, L) : Uint8Array.prototype.set.call(o, this.subarray(g, L), l), $;
  }, a.prototype.fill = function(o, l, g, L) {
    if (typeof o == "string") {
      if (typeof l == "string" ? (L = l, l = 0, g = this.length) : typeof g == "string" && (L = g, g = this.length), L !== void 0 && typeof L != "string") throw new TypeError("encoding must be a string");
      if (typeof L == "string" && !a.isEncoding(L)) throw new TypeError("Unknown encoding: " + L);
      if (o.length === 1) {
        var $ = o.charCodeAt(0);
        (L === "utf8" && $ < 128 || L === "latin1") && (o = $);
      }
    } else typeof o == "number" ? o = o & 255 : typeof o == "boolean" && (o = Number(o));
    if (l < 0 || this.length < l || this.length < g) throw new RangeError("Out of range index");
    if (g <= l) return this;
    l = l >>> 0, g = g === void 0 ? this.length : g >>> 0, o || (o = 0);
    var j;
    if (typeof o == "number") for (j = l; j < g; ++j) this[j] = o;
    else {
      var ie = a.isBuffer(o) ? o : a.from(o, L), ue = ie.length;
      if (ue === 0) throw new TypeError('The value "' + o + '" is invalid for argument "value"');
      for (j = 0; j < g - l; ++j) this[j + l] = ie[j % ue];
    }
    return this;
  };
  var pe = /[^+/0-9A-Za-z-_]/g;
  function C(N) {
    if (N = N.split("=")[0], N = N.trim().replace(pe, ""), N.length < 2) return "";
    for (; N.length % 4 !== 0; ) N = N + "=";
    return N;
  }
  function p(N, o) {
    o = o || 1 / 0;
    for (var l, g = N.length, L = null, $ = [], j = 0; j < g; ++j) {
      if (l = N.charCodeAt(j), l > 55295 && l < 57344) {
        if (!L) {
          if (l > 56319) {
            (o -= 3) > -1 && $.push(239, 191, 189);
            continue;
          } else if (j + 1 === g) {
            (o -= 3) > -1 && $.push(239, 191, 189);
            continue;
          }
          L = l;
          continue;
        }
        if (l < 56320) {
          (o -= 3) > -1 && $.push(239, 191, 189), L = l;
          continue;
        }
        l = (L - 55296 << 10 | l - 56320) + 65536;
      } else L && (o -= 3) > -1 && $.push(239, 191, 189);
      if (L = null, l < 128) {
        if ((o -= 1) < 0) break;
        $.push(l);
      } else if (l < 2048) {
        if ((o -= 2) < 0) break;
        $.push(l >> 6 | 192, l & 63 | 128);
      } else if (l < 65536) {
        if ((o -= 3) < 0) break;
        $.push(l >> 12 | 224, l >> 6 & 63 | 128, l & 63 | 128);
      } else if (l < 1114112) {
        if ((o -= 4) < 0) break;
        $.push(l >> 18 | 240, l >> 12 & 63 | 128, l >> 6 & 63 | 128, l & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return $;
  }
  function W(N) {
    for (var o = [], l = 0; l < N.length; ++l) o.push(N.charCodeAt(l) & 255);
    return o;
  }
  function M(N, o) {
    for (var l, g, L, $ = [], j = 0; j < N.length && !((o -= 2) < 0); ++j)
      l = N.charCodeAt(j), g = l >> 8, L = l % 256, $.push(L), $.push(g);
    return $;
  }
  function ne(N) {
    return t.toByteArray(C(N));
  }
  function D(N, o, l, g) {
    for (var L = 0; L < g && !(L + l >= o.length || L >= N.length); ++L)
      o[L + l] = N[L];
    return L;
  }
  function B(N, o) {
    return N instanceof o || N != null && N.constructor != null && N.constructor.name != null && N.constructor.name === o.name;
  }
  function h(N) {
    return N !== N;
  }
  var G = (function() {
    for (var N = "0123456789abcdef", o = new Array(256), l = 0; l < 16; ++l)
      for (var g = l * 16, L = 0; L < 16; ++L) o[g + L] = N[l] + N[L];
    return o;
  })();
})), hi = /* @__PURE__ */ he(((e, t) => {
  t.exports = function() {
    if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
    if (typeof Symbol.iterator == "symbol") return !0;
    var n = {}, s = Symbol("test"), i = Object(s);
    if (typeof s == "string" || Object.prototype.toString.call(s) !== "[object Symbol]" || Object.prototype.toString.call(i) !== "[object Symbol]") return !1;
    var u = 42;
    n[s] = u;
    for (var a in n) return !1;
    if (typeof Object.keys == "function" && Object.keys(n).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(n).length !== 0) return !1;
    var c = Object.getOwnPropertySymbols(n);
    if (c.length !== 1 || c[0] !== s || !Object.prototype.propertyIsEnumerable.call(n, s)) return !1;
    if (typeof Object.getOwnPropertyDescriptor == "function") {
      var d = Object.getOwnPropertyDescriptor(n, s);
      if (d.value !== u || d.enumerable !== !0) return !1;
    }
    return !0;
  };
})), Jr = /* @__PURE__ */ he(((e, t) => {
  var r = hi();
  t.exports = function() {
    return r() && !!Symbol.toStringTag;
  };
})), fi = /* @__PURE__ */ he(((e, t) => {
  t.exports = Object;
})), gs = /* @__PURE__ */ he(((e, t) => {
  t.exports = Error;
})), ys = /* @__PURE__ */ he(((e, t) => {
  t.exports = EvalError;
})), bs = /* @__PURE__ */ he(((e, t) => {
  t.exports = RangeError;
})), _s = /* @__PURE__ */ he(((e, t) => {
  t.exports = ReferenceError;
})), di = /* @__PURE__ */ he(((e, t) => {
  t.exports = SyntaxError;
})), or = /* @__PURE__ */ he(((e, t) => {
  t.exports = TypeError;
})), xs = /* @__PURE__ */ he(((e, t) => {
  t.exports = URIError;
})), Es = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.abs;
})), Ss = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.floor;
})), Ts = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.max;
})), As = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.min;
})), ks = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.pow;
})), Cs = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.round;
})), Rs = /* @__PURE__ */ he(((e, t) => {
  t.exports = Number.isNaN || function(n) {
    return n !== n;
  };
})), Is = /* @__PURE__ */ he(((e, t) => {
  var r = Rs();
  t.exports = function(s) {
    return r(s) || s === 0 ? s : s < 0 ? -1 : 1;
  };
})), Ns = /* @__PURE__ */ he(((e, t) => {
  t.exports = Object.getOwnPropertyDescriptor;
})), zt = /* @__PURE__ */ he(((e, t) => {
  var r = Ns();
  if (r) try {
    r([], "length");
  } catch {
    r = null;
  }
  t.exports = r;
})), lr = /* @__PURE__ */ he(((e, t) => {
  var r = Object.defineProperty || !1;
  if (r) try {
    r({}, "a", { value: 1 });
  } catch {
    r = !1;
  }
  t.exports = r;
})), Os = /* @__PURE__ */ he(((e, t) => {
  var r = typeof Symbol < "u" && Symbol, n = hi();
  t.exports = function() {
    return typeof r != "function" || typeof Symbol != "function" || typeof r("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : n();
  };
})), pi = /* @__PURE__ */ he(((e, t) => {
  t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), mi = /* @__PURE__ */ he(((e, t) => {
  t.exports = fi().getPrototypeOf || null;
})), Ps = /* @__PURE__ */ he(((e, t) => {
  var r = "Function.prototype.bind called on incompatible ", n = Object.prototype.toString, s = Math.max, i = "[object Function]", u = function(y, b) {
    for (var S = [], w = 0; w < y.length; w += 1) S[w] = y[w];
    for (var f = 0; f < b.length; f += 1) S[f + y.length] = b[f];
    return S;
  }, a = function(y, b) {
    for (var S = [], w = b, f = 0; w < y.length; w += 1, f += 1) S[f] = y[w];
    return S;
  }, c = function(d, y) {
    for (var b = "", S = 0; S < d.length; S += 1)
      b += d[S], S + 1 < d.length && (b += y);
    return b;
  };
  t.exports = function(y) {
    var b = this;
    if (typeof b != "function" || n.apply(b) !== i) throw new TypeError(r + b);
    for (var S = a(arguments, 1), w, f = function() {
      if (this instanceof w) {
        var T = b.apply(this, u(S, arguments));
        return Object(T) === T ? T : this;
      }
      return b.apply(y, u(S, arguments));
    }, v = s(0, b.length - S.length), x = [], k = 0; k < v; k++) x[k] = "$" + k;
    if (w = Function("binder", "return function (" + c(x, ",") + "){ return binder.apply(this,arguments); }")(f), b.prototype) {
      var _ = function() {
      };
      _.prototype = b.prototype, w.prototype = new _(), _.prototype = null;
    }
    return w;
  };
})), Ht = /* @__PURE__ */ he(((e, t) => {
  var r = Ps();
  t.exports = Function.prototype.bind || r;
})), Qr = /* @__PURE__ */ he(((e, t) => {
  t.exports = Function.prototype.call;
})), en = /* @__PURE__ */ he(((e, t) => {
  t.exports = Function.prototype.apply;
})), Fs = /* @__PURE__ */ he(((e, t) => {
  t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), vi = /* @__PURE__ */ he(((e, t) => {
  var r = Ht(), n = en(), s = Qr();
  t.exports = Fs() || r.call(s, n);
})), tn = /* @__PURE__ */ he(((e, t) => {
  var r = Ht(), n = or(), s = Qr(), i = vi();
  t.exports = function(a) {
    if (a.length < 1 || typeof a[0] != "function") throw new n("a function is required");
    return i(r, s, a);
  };
})), Ds = /* @__PURE__ */ he(((e, t) => {
  var r = tn(), n = zt(), s;
  try {
    s = [].__proto__ === Array.prototype;
  } catch (c) {
    if (!c || typeof c != "object" || !("code" in c) || c.code !== "ERR_PROTO_ACCESS") throw c;
  }
  var i = !!s && n && n(Object.prototype, "__proto__"), u = Object, a = u.getPrototypeOf;
  t.exports = i && typeof i.get == "function" ? r([i.get]) : typeof a == "function" ? function(d) {
    return a(d == null ? d : u(d));
  } : !1;
})), wi = /* @__PURE__ */ he(((e, t) => {
  var r = pi(), n = mi(), s = Ds();
  t.exports = r ? function(u) {
    return r(u);
  } : n ? function(u) {
    if (!u || typeof u != "object" && typeof u != "function") throw new TypeError("getProto: not an object");
    return n(u);
  } : s ? function(u) {
    return s(u);
  } : null;
})), Bs = /* @__PURE__ */ he(((e, t) => {
  var r = Function.prototype.call, n = Object.prototype.hasOwnProperty;
  t.exports = Ht().call(r, n);
})), gi = /* @__PURE__ */ he(((e, t) => {
  var r, n = fi(), s = gs(), i = ys(), u = bs(), a = _s(), c = di(), d = or(), y = xs(), b = Es(), S = Ss(), w = Ts(), f = As(), v = ks(), x = Cs(), k = Is(), _ = Function, T = function(M) {
    try {
      return _('"use strict"; return (' + M + ").constructor;")();
    } catch {
    }
  }, A = zt(), E = lr(), m = function() {
    throw new d();
  }, P = A ? (function() {
    try {
      return arguments.callee, m;
    } catch {
      try {
        return A(arguments, "callee").get;
      } catch {
        return m;
      }
    }
  })() : m, U = Os()(), I = wi(), K = mi(), ee = pi(), O = en(), z = Qr(), R = {}, H = typeof Uint8Array > "u" || !I ? r : I(Uint8Array), Q = {
    __proto__: null,
    "%AggregateError%": typeof AggregateError > "u" ? r : AggregateError,
    "%Array%": Array,
    "%ArrayBuffer%": typeof ArrayBuffer > "u" ? r : ArrayBuffer,
    "%ArrayIteratorPrototype%": U && I ? I([][Symbol.iterator]()) : r,
    "%AsyncFromSyncIteratorPrototype%": r,
    "%AsyncFunction%": R,
    "%AsyncGenerator%": R,
    "%AsyncGeneratorFunction%": R,
    "%AsyncIteratorPrototype%": R,
    "%Atomics%": typeof Atomics > "u" ? r : Atomics,
    "%BigInt%": typeof BigInt > "u" ? r : BigInt,
    "%BigInt64Array%": typeof BigInt64Array > "u" ? r : BigInt64Array,
    "%BigUint64Array%": typeof BigUint64Array > "u" ? r : BigUint64Array,
    "%Boolean%": Boolean,
    "%DataView%": typeof DataView > "u" ? r : DataView,
    "%Date%": Date,
    "%decodeURI%": decodeURI,
    "%decodeURIComponent%": decodeURIComponent,
    "%encodeURI%": encodeURI,
    "%encodeURIComponent%": encodeURIComponent,
    "%Error%": s,
    "%eval%": eval,
    "%EvalError%": i,
    "%Float16Array%": typeof Float16Array > "u" ? r : Float16Array,
    "%Float32Array%": typeof Float32Array > "u" ? r : Float32Array,
    "%Float64Array%": typeof Float64Array > "u" ? r : Float64Array,
    "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? r : FinalizationRegistry,
    "%Function%": _,
    "%GeneratorFunction%": R,
    "%Int8Array%": typeof Int8Array > "u" ? r : Int8Array,
    "%Int16Array%": typeof Int16Array > "u" ? r : Int16Array,
    "%Int32Array%": typeof Int32Array > "u" ? r : Int32Array,
    "%isFinite%": isFinite,
    "%isNaN%": isNaN,
    "%IteratorPrototype%": U && I ? I(I([][Symbol.iterator]())) : r,
    "%JSON%": typeof JSON == "object" ? JSON : r,
    "%Map%": typeof Map > "u" ? r : Map,
    "%MapIteratorPrototype%": typeof Map > "u" || !U || !I ? r : I((/* @__PURE__ */ new Map())[Symbol.iterator]()),
    "%Math%": Math,
    "%Number%": Number,
    "%Object%": n,
    "%Object.getOwnPropertyDescriptor%": A,
    "%parseFloat%": parseFloat,
    "%parseInt%": parseInt,
    "%Promise%": typeof Promise > "u" ? r : Promise,
    "%Proxy%": typeof Proxy > "u" ? r : Proxy,
    "%RangeError%": u,
    "%ReferenceError%": a,
    "%Reflect%": typeof Reflect > "u" ? r : Reflect,
    "%RegExp%": RegExp,
    "%Set%": typeof Set > "u" ? r : Set,
    "%SetIteratorPrototype%": typeof Set > "u" || !U || !I ? r : I((/* @__PURE__ */ new Set())[Symbol.iterator]()),
    "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? r : SharedArrayBuffer,
    "%String%": String,
    "%StringIteratorPrototype%": U && I ? I(""[Symbol.iterator]()) : r,
    "%Symbol%": U ? Symbol : r,
    "%SyntaxError%": c,
    "%ThrowTypeError%": P,
    "%TypedArray%": H,
    "%TypeError%": d,
    "%Uint8Array%": typeof Uint8Array > "u" ? r : Uint8Array,
    "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? r : Uint8ClampedArray,
    "%Uint16Array%": typeof Uint16Array > "u" ? r : Uint16Array,
    "%Uint32Array%": typeof Uint32Array > "u" ? r : Uint32Array,
    "%URIError%": y,
    "%WeakMap%": typeof WeakMap > "u" ? r : WeakMap,
    "%WeakRef%": typeof WeakRef > "u" ? r : WeakRef,
    "%WeakSet%": typeof WeakSet > "u" ? r : WeakSet,
    "%Function.prototype.call%": z,
    "%Function.prototype.apply%": O,
    "%Object.defineProperty%": E,
    "%Object.getPrototypeOf%": K,
    "%Math.abs%": b,
    "%Math.floor%": S,
    "%Math.max%": w,
    "%Math.min%": f,
    "%Math.pow%": v,
    "%Math.round%": x,
    "%Math.sign%": k,
    "%Reflect.getPrototypeOf%": ee
  };
  if (I) try {
    null.error;
  } catch (M) {
    Q["%Error.prototype%"] = I(I(M));
  }
  var q = function M(ne) {
    var D;
    if (ne === "%AsyncFunction%") D = T("async function () {}");
    else if (ne === "%GeneratorFunction%") D = T("function* () {}");
    else if (ne === "%AsyncGeneratorFunction%") D = T("async function* () {}");
    else if (ne === "%AsyncGenerator%") {
      var B = M("%AsyncGeneratorFunction%");
      B && (D = B.prototype);
    } else if (ne === "%AsyncIteratorPrototype%") {
      var h = M("%AsyncGenerator%");
      h && I && (D = I(h.prototype));
    }
    return Q[ne] = D, D;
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
  }, Z = Ht(), te = Bs(), V = Z.call(z, Array.prototype.concat), F = Z.call(O, Array.prototype.splice), X = Z.call(z, String.prototype.replace), J = Z.call(z, String.prototype.slice), re = Z.call(z, RegExp.prototype.exec), pe = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, C = /\\(\\)?/g, p = function(ne) {
    var D = J(ne, 0, 1), B = J(ne, -1);
    if (D === "%" && B !== "%") throw new c("invalid intrinsic syntax, expected closing `%`");
    if (B === "%" && D !== "%") throw new c("invalid intrinsic syntax, expected opening `%`");
    var h = [];
    return X(ne, pe, function(G, N, o, l) {
      h[h.length] = o ? X(l, C, "$1") : N || G;
    }), h;
  }, W = function(ne, D) {
    var B = ne, h;
    if (te(le, B) && (h = le[B], B = "%" + h[0] + "%"), te(Q, B)) {
      var G = Q[B];
      if (G === R && (G = q(B)), typeof G > "u" && !D) throw new d("intrinsic " + ne + " exists, but is not available. Please file an issue!");
      return {
        alias: h,
        name: B,
        value: G
      };
    }
    throw new c("intrinsic " + ne + " does not exist!");
  };
  t.exports = function(ne, D) {
    if (typeof ne != "string" || ne.length === 0) throw new d("intrinsic name must be a non-empty string");
    if (arguments.length > 1 && typeof D != "boolean") throw new d('"allowMissing" argument must be a boolean');
    if (re(/^%?[^%]*%?$/, ne) === null) throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var B = p(ne), h = B.length > 0 ? B[0] : "", G = W("%" + h + "%", D), N = G.name, o = G.value, l = !1, g = G.alias;
    g && (h = g[0], F(B, V([0, 1], g)));
    for (var L = 1, $ = !0; L < B.length; L += 1) {
      var j = B[L], ie = J(j, 0, 1), ue = J(j, -1);
      if ((ie === '"' || ie === "'" || ie === "`" || ue === '"' || ue === "'" || ue === "`") && ie !== ue) throw new c("property names with quotes must have matching quotes");
      if ((j === "constructor" || !$) && (l = !0), h += "." + j, N = "%" + h + "%", te(Q, N)) o = Q[N];
      else if (o != null) {
        if (!(j in o)) {
          if (!D) throw new d("base intrinsic for " + ne + " exists, but the property is not available.");
          return;
        }
        if (A && L + 1 >= B.length) {
          var oe = A(o, j);
          $ = !!oe, $ && "get" in oe && !("originalValue" in oe.get) ? o = oe.get : o = o[j];
        } else
          $ = te(o, j), o = o[j];
        $ && !l && (Q[N] = o);
      }
    }
    return o;
  };
})), yi = /* @__PURE__ */ he(((e, t) => {
  var r = gi(), n = tn(), s = n([r("%String.prototype.indexOf%")]);
  t.exports = function(u, a) {
    var c = r(u, !!a);
    return typeof c == "function" && s(u, ".prototype.") > -1 ? n([c]) : c;
  };
})), Ls = /* @__PURE__ */ he(((e, t) => {
  var r = Jr()(), n = yi()("Object.prototype.toString"), s = function(c) {
    return r && c && typeof c == "object" && Symbol.toStringTag in c ? !1 : n(c) === "[object Arguments]";
  }, i = function(c) {
    return s(c) ? !0 : c !== null && typeof c == "object" && "length" in c && typeof c.length == "number" && c.length >= 0 && n(c) !== "[object Array]" && "callee" in c && n(c.callee) === "[object Function]";
  }, u = (function() {
    return s(arguments);
  })();
  s.isLegacyArguments = i, t.exports = u ? s : i;
})), Ms = /* @__PURE__ */ he(((e, t) => {
  var r = Object.prototype.toString, n = Function.prototype.toString, s = /^\s*(?:function)?\*/, i = Jr()(), u = Object.getPrototypeOf, a = function() {
    if (!i) return !1;
    try {
      return Function("return function*() {}")();
    } catch {
    }
  }, c;
  t.exports = function(y) {
    if (typeof y != "function") return !1;
    if (s.test(n.call(y))) return !0;
    if (!i) return r.call(y) === "[object GeneratorFunction]";
    if (!u) return !1;
    if (typeof c > "u") {
      var b = a();
      c = b ? u(b) : !1;
    }
    return u(y) === c;
  };
})), Us = /* @__PURE__ */ he(((e, t) => {
  var r = Function.prototype.toString, n = typeof Reflect == "object" && Reflect !== null && Reflect.apply, s, i;
  if (typeof n == "function" && typeof Object.defineProperty == "function") try {
    s = Object.defineProperty({}, "length", { get: function() {
      throw i;
    } }), i = {}, n(function() {
      throw 42;
    }, null, s);
  } catch (A) {
    A !== i && (n = null);
  }
  else n = null;
  var u = /^\s*class\b/, a = function(E) {
    try {
      var m = r.call(E);
      return u.test(m);
    } catch {
      return !1;
    }
  }, c = function(E) {
    try {
      return a(E) ? !1 : (r.call(E), !0);
    } catch {
      return !1;
    }
  }, d = Object.prototype.toString, y = "[object Object]", b = "[object Function]", S = "[object GeneratorFunction]", w = "[object HTMLAllCollection]", f = "[object HTML document.all class]", v = "[object HTMLCollection]", x = typeof Symbol == "function" && !!Symbol.toStringTag, k = !(0 in [,]), _ = function() {
    return !1;
  };
  if (typeof document == "object") {
    var T = document.all;
    d.call(T) === d.call(document.all) && (_ = function(E) {
      if ((k || !E) && (typeof E > "u" || typeof E == "object")) try {
        var m = d.call(E);
        return (m === w || m === f || m === v || m === y) && E("") == null;
      } catch {
      }
      return !1;
    });
  }
  t.exports = n ? function(E) {
    if (_(E)) return !0;
    if (!E || typeof E != "function" && typeof E != "object") return !1;
    try {
      n(E, null, s);
    } catch (m) {
      if (m !== i) return !1;
    }
    return !a(E) && c(E);
  } : function(E) {
    if (_(E)) return !0;
    if (!E || typeof E != "function" && typeof E != "object") return !1;
    if (x) return c(E);
    if (a(E)) return !1;
    var m = d.call(E);
    return m !== b && m !== S && !/^\[object HTML/.test(m) ? !1 : c(E);
  };
})), Ws = /* @__PURE__ */ he(((e, t) => {
  var r = Us(), n = Object.prototype.toString, s = Object.prototype.hasOwnProperty, i = function(y, b, S) {
    for (var w = 0, f = y.length; w < f; w++) s.call(y, w) && (S == null ? b(y[w], w, y) : b.call(S, y[w], w, y));
  }, u = function(y, b, S) {
    for (var w = 0, f = y.length; w < f; w++) S == null ? b(y.charAt(w), w, y) : b.call(S, y.charAt(w), w, y);
  }, a = function(y, b, S) {
    for (var w in y) s.call(y, w) && (S == null ? b(y[w], w, y) : b.call(S, y[w], w, y));
  };
  function c(d) {
    return n.call(d) === "[object Array]";
  }
  t.exports = function(y, b, S) {
    if (!r(b)) throw new TypeError("iterator must be a function");
    var w;
    arguments.length >= 3 && (w = S), c(y) ? i(y, b, w) : typeof y == "string" ? u(y, b, w) : a(y, b, w);
  };
})), js = /* @__PURE__ */ he(((e, t) => {
  t.exports = [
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
})), zs = /* @__PURE__ */ he(((e, t) => {
  bt();
  var r = js(), n = typeof globalThis > "u" ? Re : globalThis;
  t.exports = function() {
    for (var i = [], u = 0; u < r.length; u++) typeof n[r[u]] == "function" && (i[i.length] = r[u]);
    return i;
  };
})), Hs = /* @__PURE__ */ he(((e, t) => {
  var r = lr(), n = di(), s = or(), i = zt();
  t.exports = function(a, c, d) {
    if (!a || typeof a != "object" && typeof a != "function") throw new s("`obj` must be an object or a function`");
    if (typeof c != "string" && typeof c != "symbol") throw new s("`property` must be a string or a symbol`");
    if (arguments.length > 3 && typeof arguments[3] != "boolean" && arguments[3] !== null) throw new s("`nonEnumerable`, if provided, must be a boolean or null");
    if (arguments.length > 4 && typeof arguments[4] != "boolean" && arguments[4] !== null) throw new s("`nonWritable`, if provided, must be a boolean or null");
    if (arguments.length > 5 && typeof arguments[5] != "boolean" && arguments[5] !== null) throw new s("`nonConfigurable`, if provided, must be a boolean or null");
    if (arguments.length > 6 && typeof arguments[6] != "boolean") throw new s("`loose`, if provided, must be a boolean");
    var y = arguments.length > 3 ? arguments[3] : null, b = arguments.length > 4 ? arguments[4] : null, S = arguments.length > 5 ? arguments[5] : null, w = arguments.length > 6 ? arguments[6] : !1, f = !!i && i(a, c);
    if (r) r(a, c, {
      configurable: S === null && f ? f.configurable : !S,
      enumerable: y === null && f ? f.enumerable : !y,
      value: d,
      writable: b === null && f ? f.writable : !b
    });
    else if (w || !y && !b && !S) a[c] = d;
    else throw new n("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
  };
})), $s = /* @__PURE__ */ he(((e, t) => {
  var r = lr(), n = function() {
    return !!r;
  };
  n.hasArrayLengthDefineBug = function() {
    if (!r) return null;
    try {
      return r([], "length", { value: 1 }).length !== 1;
    } catch {
      return !0;
    }
  }, t.exports = n;
})), Gs = /* @__PURE__ */ he(((e, t) => {
  var r = gi(), n = Hs(), s = $s()(), i = zt(), u = or(), a = r("%Math.floor%");
  t.exports = function(d, y) {
    if (typeof d != "function") throw new u("`fn` is not a function");
    if (typeof y != "number" || y < 0 || y > 4294967295 || a(y) !== y) throw new u("`length` must be a positive 32-bit integer");
    var b = arguments.length > 2 && !!arguments[2], S = !0, w = !0;
    if ("length" in d && i) {
      var f = i(d, "length");
      f && !f.configurable && (S = !1), f && !f.writable && (w = !1);
    }
    return (S || w || !b) && (s ? n(d, "length", y, !0, !0) : n(d, "length", y)), d;
  };
})), Ks = /* @__PURE__ */ he(((e, t) => {
  var r = Ht(), n = en(), s = vi();
  t.exports = function() {
    return s(r, n, arguments);
  };
})), Vs = /* @__PURE__ */ he(((e, t) => {
  var r = Gs(), n = lr(), s = tn(), i = Ks();
  t.exports = function(a) {
    var c = s(arguments), d = a.length - (arguments.length - 1);
    return r(c, 1 + (d > 0 ? d : 0), !0);
  }, n ? n(t.exports, "apply", { value: i }) : t.exports.apply = i;
})), bi = /* @__PURE__ */ he(((e, t) => {
  bt();
  var r = Ws(), n = zs(), s = Vs(), i = yi(), u = zt(), a = wi(), c = i("Object.prototype.toString"), d = Jr()(), y = typeof globalThis > "u" ? Re : globalThis, b = n(), S = i("String.prototype.slice"), w = i("Array.prototype.indexOf", !0) || function(_, T) {
    for (var A = 0; A < _.length; A += 1) if (_[A] === T) return A;
    return -1;
  }, f = { __proto__: null };
  d && u && a ? r(b, function(k) {
    var _ = new y[k]();
    if (Symbol.toStringTag in _ && a) {
      var T = a(_), A = u(T, Symbol.toStringTag);
      !A && T && (A = u(a(T), Symbol.toStringTag)), f["$" + k] = s(A.get);
    }
  }) : r(b, function(k) {
    var _ = new y[k](), T = _.slice || _.set;
    T && (f["$" + k] = s(T));
  });
  var v = function(_) {
    var T = !1;
    return r(
      f,
      /** @type {(getter: Getter, name: `\$${import('.').TypedArrayName}`) => void} */
      function(A, E) {
        if (!T) try {
          "$" + A(_) === E && (T = S(E, 1));
        } catch {
        }
      }
    ), T;
  }, x = function(_) {
    var T = !1;
    return r(
      f,
      /** @type {(getter: Getter, name: `\$${import('.').TypedArrayName}`) => void} */
      function(A, E) {
        if (!T) try {
          A(_), T = S(E, 1);
        } catch {
        }
      }
    ), T;
  };
  t.exports = function(_) {
    if (!_ || typeof _ != "object") return !1;
    if (!d) {
      var T = S(c(_), 8, -1);
      return w(b, T) > -1 ? T : T !== "Object" ? !1 : x(_);
    }
    return u ? v(_) : null;
  };
})), qs = /* @__PURE__ */ he(((e, t) => {
  var r = bi();
  t.exports = function(s) {
    return !!r(s);
  };
})), Xs = /* @__PURE__ */ he(((e) => {
  var t = Ls(), r = Ms(), n = bi(), s = qs();
  function i(g) {
    return g.call.bind(g);
  }
  var u = typeof BigInt < "u", a = typeof Symbol < "u", c = i(Object.prototype.toString), d = i(Number.prototype.valueOf), y = i(String.prototype.valueOf), b = i(Boolean.prototype.valueOf);
  if (u) var S = i(BigInt.prototype.valueOf);
  if (a) var w = i(Symbol.prototype.valueOf);
  function f(g, L) {
    if (typeof g != "object") return !1;
    try {
      return L(g), !0;
    } catch {
      return !1;
    }
  }
  e.isArgumentsObject = t, e.isGeneratorFunction = r, e.isTypedArray = s;
  function v(g) {
    return typeof Promise < "u" && g instanceof Promise || g !== null && typeof g == "object" && typeof g.then == "function" && typeof g.catch == "function";
  }
  e.isPromise = v;
  function x(g) {
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? ArrayBuffer.isView(g) : s(g) || X(g);
  }
  e.isArrayBufferView = x;
  function k(g) {
    return n(g) === "Uint8Array";
  }
  e.isUint8Array = k;
  function _(g) {
    return n(g) === "Uint8ClampedArray";
  }
  e.isUint8ClampedArray = _;
  function T(g) {
    return n(g) === "Uint16Array";
  }
  e.isUint16Array = T;
  function A(g) {
    return n(g) === "Uint32Array";
  }
  e.isUint32Array = A;
  function E(g) {
    return n(g) === "Int8Array";
  }
  e.isInt8Array = E;
  function m(g) {
    return n(g) === "Int16Array";
  }
  e.isInt16Array = m;
  function P(g) {
    return n(g) === "Int32Array";
  }
  e.isInt32Array = P;
  function U(g) {
    return n(g) === "Float32Array";
  }
  e.isFloat32Array = U;
  function I(g) {
    return n(g) === "Float64Array";
  }
  e.isFloat64Array = I;
  function K(g) {
    return n(g) === "BigInt64Array";
  }
  e.isBigInt64Array = K;
  function ee(g) {
    return n(g) === "BigUint64Array";
  }
  e.isBigUint64Array = ee;
  function O(g) {
    return c(g) === "[object Map]";
  }
  O.working = typeof Map < "u" && O(/* @__PURE__ */ new Map());
  function z(g) {
    return typeof Map > "u" ? !1 : O.working ? O(g) : g instanceof Map;
  }
  e.isMap = z;
  function R(g) {
    return c(g) === "[object Set]";
  }
  R.working = typeof Set < "u" && R(/* @__PURE__ */ new Set());
  function H(g) {
    return typeof Set > "u" ? !1 : R.working ? R(g) : g instanceof Set;
  }
  e.isSet = H;
  function Q(g) {
    return c(g) === "[object WeakMap]";
  }
  Q.working = typeof WeakMap < "u" && Q(/* @__PURE__ */ new WeakMap());
  function q(g) {
    return typeof WeakMap > "u" ? !1 : Q.working ? Q(g) : g instanceof WeakMap;
  }
  e.isWeakMap = q;
  function le(g) {
    return c(g) === "[object WeakSet]";
  }
  le.working = typeof WeakSet < "u" && le(/* @__PURE__ */ new WeakSet());
  function Z(g) {
    return le(g);
  }
  e.isWeakSet = Z;
  function te(g) {
    return c(g) === "[object ArrayBuffer]";
  }
  te.working = typeof ArrayBuffer < "u" && te(/* @__PURE__ */ new ArrayBuffer());
  function V(g) {
    return typeof ArrayBuffer > "u" ? !1 : te.working ? te(g) : g instanceof ArrayBuffer;
  }
  e.isArrayBuffer = V;
  function F(g) {
    return c(g) === "[object DataView]";
  }
  F.working = typeof ArrayBuffer < "u" && typeof DataView < "u" && F(new DataView(/* @__PURE__ */ new ArrayBuffer(1), 0, 1));
  function X(g) {
    return typeof DataView > "u" ? !1 : F.working ? F(g) : g instanceof DataView;
  }
  e.isDataView = X;
  var J = typeof SharedArrayBuffer < "u" ? SharedArrayBuffer : void 0;
  function re(g) {
    return c(g) === "[object SharedArrayBuffer]";
  }
  function pe(g) {
    return typeof J > "u" ? !1 : (typeof re.working > "u" && (re.working = re(new J())), re.working ? re(g) : g instanceof J);
  }
  e.isSharedArrayBuffer = pe;
  function C(g) {
    return c(g) === "[object AsyncFunction]";
  }
  e.isAsyncFunction = C;
  function p(g) {
    return c(g) === "[object Map Iterator]";
  }
  e.isMapIterator = p;
  function W(g) {
    return c(g) === "[object Set Iterator]";
  }
  e.isSetIterator = W;
  function M(g) {
    return c(g) === "[object Generator]";
  }
  e.isGeneratorObject = M;
  function ne(g) {
    return c(g) === "[object WebAssembly.Module]";
  }
  e.isWebAssemblyCompiledModule = ne;
  function D(g) {
    return f(g, d);
  }
  e.isNumberObject = D;
  function B(g) {
    return f(g, y);
  }
  e.isStringObject = B;
  function h(g) {
    return f(g, b);
  }
  e.isBooleanObject = h;
  function G(g) {
    return u && f(g, S);
  }
  e.isBigIntObject = G;
  function N(g) {
    return a && f(g, w);
  }
  e.isSymbolObject = N;
  function o(g) {
    return D(g) || B(g) || h(g) || G(g) || N(g);
  }
  e.isBoxedPrimitive = o;
  function l(g) {
    return typeof Uint8Array < "u" && (V(g) || pe(g));
  }
  e.isAnyArrayBuffer = l, [
    "isProxy",
    "isExternal",
    "isModuleNamespaceObject"
  ].forEach(function(g) {
    Object.defineProperty(e, g, {
      enumerable: !1,
      value: function() {
        throw new Error(g + " is not supported in userland");
      }
    });
  });
})), Zs = /* @__PURE__ */ he(((e, t) => {
  t.exports = function(n) {
    return n && typeof n == "object" && typeof n.copy == "function" && typeof n.fill == "function" && typeof n.readUInt8 == "function";
  };
})), _i = /* @__PURE__ */ he(((e) => {
  nt();
  var t = Object.getOwnPropertyDescriptors || function(X) {
    for (var J = Object.keys(X), re = {}, pe = 0; pe < J.length; pe++) re[J[pe]] = Object.getOwnPropertyDescriptor(X, J[pe]);
    return re;
  }, r = /%[sdj%]/g;
  e.format = function(F) {
    if (!E(F)) {
      for (var X = [], J = 0; J < arguments.length; J++) X.push(u(arguments[J]));
      return X.join(" ");
    }
    for (var J = 1, re = arguments, pe = re.length, C = String(F).replace(r, function(W) {
      if (W === "%%") return "%";
      if (J >= pe) return W;
      switch (W) {
        case "%s":
          return String(re[J++]);
        case "%d":
          return Number(re[J++]);
        case "%j":
          try {
            return JSON.stringify(re[J++]);
          } catch {
            return "[Circular]";
          }
        default:
          return W;
      }
    }), p = re[J]; J < pe; p = re[++J]) _(p) || !I(p) ? C += " " + p : C += " " + u(p);
    return C;
  }, e.deprecate = function(F, X) {
    if (typeof ge < "u" && ge.noDeprecation === !0) return F;
    if (typeof ge > "u") return function() {
      return e.deprecate(F, X).apply(this, arguments);
    };
    var J = !1;
    function re() {
      if (!J) {
        if (ge.throwDeprecation) throw new Error(X);
        ge.traceDeprecation ? console.trace(X) : console.error(X), J = !0;
      }
      return F.apply(this, arguments);
    }
    return re;
  };
  var n = {}, s = /^$/;
  if (ge.env.NODE_DEBUG) {
    var i = ge.env.NODE_DEBUG;
    i = i.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^").toUpperCase(), s = new RegExp("^" + i + "$", "i");
  }
  e.debuglog = function(F) {
    if (F = F.toUpperCase(), !n[F])
      if (s.test(F)) {
        var X = ge.pid;
        n[F] = function() {
          var J = e.format.apply(e, arguments);
          console.error("%s %d: %s", F, X, J);
        };
      } else n[F] = function() {
      };
    return n[F];
  };
  function u(F, X) {
    var J = {
      seen: [],
      stylize: c
    };
    return arguments.length >= 3 && (J.depth = arguments[2]), arguments.length >= 4 && (J.colors = arguments[3]), k(X) ? J.showHidden = X : X && e._extend(J, X), P(J.showHidden) && (J.showHidden = !1), P(J.depth) && (J.depth = 2), P(J.colors) && (J.colors = !1), P(J.customInspect) && (J.customInspect = !0), J.colors && (J.stylize = a), y(J, F, J.depth);
  }
  e.inspect = u, u.colors = {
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
  }, u.styles = {
    special: "cyan",
    number: "yellow",
    boolean: "yellow",
    undefined: "grey",
    null: "bold",
    string: "green",
    date: "magenta",
    regexp: "red"
  };
  function a(F, X) {
    var J = u.styles[X];
    return J ? "\x1B[" + u.colors[J][0] + "m" + F + "\x1B[" + u.colors[J][1] + "m" : F;
  }
  function c(F, X) {
    return F;
  }
  function d(F) {
    var X = {};
    return F.forEach(function(J, re) {
      X[J] = !0;
    }), X;
  }
  function y(F, X, J) {
    if (F.customInspect && X && O(X.inspect) && X.inspect !== e.inspect && !(X.constructor && X.constructor.prototype === X)) {
      var re = X.inspect(J, F);
      return E(re) || (re = y(F, re, J)), re;
    }
    var pe = b(F, X);
    if (pe) return pe;
    var C = Object.keys(X), p = d(C);
    if (F.showHidden && (C = Object.getOwnPropertyNames(X)), ee(X) && (C.indexOf("message") >= 0 || C.indexOf("description") >= 0)) return S(X);
    if (C.length === 0) {
      if (O(X)) {
        var W = X.name ? ": " + X.name : "";
        return F.stylize("[Function" + W + "]", "special");
      }
      if (U(X)) return F.stylize(RegExp.prototype.toString.call(X), "regexp");
      if (K(X)) return F.stylize(Date.prototype.toString.call(X), "date");
      if (ee(X)) return S(X);
    }
    var M = "", ne = !1, D = ["{", "}"];
    if (x(X) && (ne = !0, D = ["[", "]"]), O(X) && (M = " [Function" + (X.name ? ": " + X.name : "") + "]"), U(X) && (M = " " + RegExp.prototype.toString.call(X)), K(X) && (M = " " + Date.prototype.toUTCString.call(X)), ee(X) && (M = " " + S(X)), C.length === 0 && (!ne || X.length == 0)) return D[0] + M + D[1];
    if (J < 0)
      return U(X) ? F.stylize(RegExp.prototype.toString.call(X), "regexp") : F.stylize("[Object]", "special");
    F.seen.push(X);
    var B;
    return ne ? B = w(F, X, J, p, C) : B = C.map(function(h) {
      return f(F, X, J, p, h, ne);
    }), F.seen.pop(), v(B, M, D);
  }
  function b(F, X) {
    if (P(X)) return F.stylize("undefined", "undefined");
    if (E(X)) {
      var J = "'" + JSON.stringify(X).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
      return F.stylize(J, "string");
    }
    if (A(X)) return F.stylize("" + X, "number");
    if (k(X)) return F.stylize("" + X, "boolean");
    if (_(X)) return F.stylize("null", "null");
  }
  function S(F) {
    return "[" + Error.prototype.toString.call(F) + "]";
  }
  function w(F, X, J, re, pe) {
    for (var C = [], p = 0, W = X.length; p < W; ++p) le(X, String(p)) ? C.push(f(F, X, J, re, String(p), !0)) : C.push("");
    return pe.forEach(function(M) {
      M.match(/^\d+$/) || C.push(f(F, X, J, re, M, !0));
    }), C;
  }
  function f(F, X, J, re, pe, C) {
    var p, W, M = Object.getOwnPropertyDescriptor(X, pe) || { value: X[pe] };
    if (M.get ? M.set ? W = F.stylize("[Getter/Setter]", "special") : W = F.stylize("[Getter]", "special") : M.set && (W = F.stylize("[Setter]", "special")), le(re, pe) || (p = "[" + pe + "]"), W || (F.seen.indexOf(M.value) < 0 ? (_(J) ? W = y(F, M.value, null) : W = y(F, M.value, J - 1), W.indexOf(`
`) > -1 && (C ? W = W.split(`
`).map(function(ne) {
      return "  " + ne;
    }).join(`
`).slice(2) : W = `
` + W.split(`
`).map(function(ne) {
      return "   " + ne;
    }).join(`
`))) : W = F.stylize("[Circular]", "special")), P(p)) {
      if (C && pe.match(/^\d+$/)) return W;
      p = JSON.stringify("" + pe), p.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (p = p.slice(1, -1), p = F.stylize(p, "name")) : (p = p.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'"), p = F.stylize(p, "string"));
    }
    return p + ": " + W;
  }
  function v(F, X, J) {
    return F.reduce(function(re, pe) {
      return pe.indexOf(`
`) >= 0, re + pe.replace(/\u001b\[\d\d?m/g, "").length + 1;
    }, 0) > 60 ? J[0] + (X === "" ? "" : X + `
 `) + " " + F.join(`,
  `) + " " + J[1] : J[0] + X + " " + F.join(", ") + " " + J[1];
  }
  e.types = Xs();
  function x(F) {
    return Array.isArray(F);
  }
  e.isArray = x;
  function k(F) {
    return typeof F == "boolean";
  }
  e.isBoolean = k;
  function _(F) {
    return F === null;
  }
  e.isNull = _;
  function T(F) {
    return F == null;
  }
  e.isNullOrUndefined = T;
  function A(F) {
    return typeof F == "number";
  }
  e.isNumber = A;
  function E(F) {
    return typeof F == "string";
  }
  e.isString = E;
  function m(F) {
    return typeof F == "symbol";
  }
  e.isSymbol = m;
  function P(F) {
    return F === void 0;
  }
  e.isUndefined = P;
  function U(F) {
    return I(F) && R(F) === "[object RegExp]";
  }
  e.isRegExp = U, e.types.isRegExp = U;
  function I(F) {
    return typeof F == "object" && F !== null;
  }
  e.isObject = I;
  function K(F) {
    return I(F) && R(F) === "[object Date]";
  }
  e.isDate = K, e.types.isDate = K;
  function ee(F) {
    return I(F) && (R(F) === "[object Error]" || F instanceof Error);
  }
  e.isError = ee, e.types.isNativeError = ee;
  function O(F) {
    return typeof F == "function";
  }
  e.isFunction = O;
  function z(F) {
    return F === null || typeof F == "boolean" || typeof F == "number" || typeof F == "string" || typeof F == "symbol" || typeof F > "u";
  }
  e.isPrimitive = z, e.isBuffer = Zs();
  function R(F) {
    return Object.prototype.toString.call(F);
  }
  function H(F) {
    return F < 10 ? "0" + F.toString(10) : F.toString(10);
  }
  var Q = [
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
  function q() {
    var F = /* @__PURE__ */ new Date(), X = [
      H(F.getHours()),
      H(F.getMinutes()),
      H(F.getSeconds())
    ].join(":");
    return [
      F.getDate(),
      Q[F.getMonth()],
      X
    ].join(" ");
  }
  e.log = function() {
    console.log("%s - %s", q(), e.format.apply(e, arguments));
  }, e.inherits = rt(), e._extend = function(F, X) {
    if (!X || !I(X)) return F;
    for (var J = Object.keys(X), re = J.length; re--; ) F[J[re]] = X[J[re]];
    return F;
  };
  function le(F, X) {
    return Object.prototype.hasOwnProperty.call(F, X);
  }
  var Z = typeof Symbol < "u" ? Symbol("util.promisify.custom") : void 0;
  e.promisify = function(X) {
    if (typeof X != "function") throw new TypeError('The "original" argument must be of type Function');
    if (Z && X[Z]) {
      var J = X[Z];
      if (typeof J != "function") throw new TypeError('The "util.promisify.custom" argument must be of type Function');
      return Object.defineProperty(J, Z, {
        value: J,
        enumerable: !1,
        writable: !1,
        configurable: !0
      }), J;
    }
    function J() {
      for (var re, pe, C = new Promise(function(M, ne) {
        re = M, pe = ne;
      }), p = [], W = 0; W < arguments.length; W++) p.push(arguments[W]);
      p.push(function(M, ne) {
        M ? pe(M) : re(ne);
      });
      try {
        X.apply(this, p);
      } catch (M) {
        pe(M);
      }
      return C;
    }
    return Object.setPrototypeOf(J, Object.getPrototypeOf(X)), Z && Object.defineProperty(J, Z, {
      value: J,
      enumerable: !1,
      writable: !1,
      configurable: !0
    }), Object.defineProperties(J, t(X));
  }, e.promisify.custom = Z;
  function te(F, X) {
    if (!F) {
      var J = /* @__PURE__ */ new Error("Promise was rejected with a falsy value");
      J.reason = F, F = J;
    }
    return X(F);
  }
  function V(F) {
    if (typeof F != "function") throw new TypeError('The "original" argument must be of type Function');
    function X() {
      for (var J = [], re = 0; re < arguments.length; re++) J.push(arguments[re]);
      var pe = J.pop();
      if (typeof pe != "function") throw new TypeError("The last argument must be of type Function");
      var C = this, p = function() {
        return pe.apply(C, arguments);
      };
      F.apply(this, J).then(function(W) {
        ge.nextTick(p.bind(null, null, W));
      }, function(W) {
        ge.nextTick(te.bind(null, W, p));
      });
    }
    return Object.setPrototypeOf(X, Object.getPrototypeOf(F)), Object.defineProperties(X, t(F)), X;
  }
  e.callbackify = V;
})), Ys = /* @__PURE__ */ he(((e, t) => {
  function r(f, v) {
    var x = Object.keys(f);
    if (Object.getOwnPropertySymbols) {
      var k = Object.getOwnPropertySymbols(f);
      v && (k = k.filter(function(_) {
        return Object.getOwnPropertyDescriptor(f, _).enumerable;
      })), x.push.apply(x, k);
    }
    return x;
  }
  function n(f) {
    for (var v = 1; v < arguments.length; v++) {
      var x = arguments[v] != null ? arguments[v] : {};
      v % 2 ? r(Object(x), !0).forEach(function(k) {
        s(f, k, x[k]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(f, Object.getOwnPropertyDescriptors(x)) : r(Object(x)).forEach(function(k) {
        Object.defineProperty(f, k, Object.getOwnPropertyDescriptor(x, k));
      });
    }
    return f;
  }
  function s(f, v, x) {
    return v = c(v), v in f ? Object.defineProperty(f, v, {
      value: x,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : f[v] = x, f;
  }
  function i(f, v) {
    if (!(f instanceof v)) throw new TypeError("Cannot call a class as a function");
  }
  function u(f, v) {
    for (var x = 0; x < v.length; x++) {
      var k = v[x];
      k.enumerable = k.enumerable || !1, k.configurable = !0, "value" in k && (k.writable = !0), Object.defineProperty(f, c(k.key), k);
    }
  }
  function a(f, v, x) {
    return v && u(f.prototype, v), Object.defineProperty(f, "prototype", { writable: !1 }), f;
  }
  function c(f) {
    var v = d(f, "string");
    return typeof v == "symbol" ? v : String(v);
  }
  function d(f, v) {
    if (typeof f != "object" || f === null) return f;
    var x = f[Symbol.toPrimitive];
    if (x !== void 0) {
      var k = x.call(f, v);
      if (typeof k != "object") return k;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(f);
  }
  var y = sr().Buffer, b = _i().inspect, S = b && b.custom || "inspect";
  function w(f, v, x) {
    y.prototype.copy.call(f, v, x);
  }
  t.exports = /* @__PURE__ */ (function() {
    function f() {
      i(this, f), this.head = null, this.tail = null, this.length = 0;
    }
    return a(f, [
      {
        key: "push",
        value: function(x) {
          var k = {
            data: x,
            next: null
          };
          this.length > 0 ? this.tail.next = k : this.head = k, this.tail = k, ++this.length;
        }
      },
      {
        key: "unshift",
        value: function(x) {
          var k = {
            data: x,
            next: this.head
          };
          this.length === 0 && (this.tail = k), this.head = k, ++this.length;
        }
      },
      {
        key: "shift",
        value: function() {
          if (this.length !== 0) {
            var x = this.head.data;
            return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, x;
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
        value: function(x) {
          if (this.length === 0) return "";
          for (var k = this.head, _ = "" + k.data; k = k.next; ) _ += x + k.data;
          return _;
        }
      },
      {
        key: "concat",
        value: function(x) {
          if (this.length === 0) return y.alloc(0);
          for (var k = y.allocUnsafe(x >>> 0), _ = this.head, T = 0; _; )
            w(_.data, k, T), T += _.data.length, _ = _.next;
          return k;
        }
      },
      {
        key: "consume",
        value: function(x, k) {
          var _;
          return x < this.head.data.length ? (_ = this.head.data.slice(0, x), this.head.data = this.head.data.slice(x)) : x === this.head.data.length ? _ = this.shift() : _ = k ? this._getString(x) : this._getBuffer(x), _;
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
        value: function(x) {
          var k = this.head, _ = 1, T = k.data;
          for (x -= T.length; k = k.next; ) {
            var A = k.data, E = x > A.length ? A.length : x;
            if (E === A.length ? T += A : T += A.slice(0, x), x -= E, x === 0) {
              E === A.length ? (++_, k.next ? this.head = k.next : this.head = this.tail = null) : (this.head = k, k.data = A.slice(E));
              break;
            }
            ++_;
          }
          return this.length -= _, T;
        }
      },
      {
        key: "_getBuffer",
        value: function(x) {
          var k = y.allocUnsafe(x), _ = this.head, T = 1;
          for (_.data.copy(k), x -= _.data.length; _ = _.next; ) {
            var A = _.data, E = x > A.length ? A.length : x;
            if (A.copy(k, k.length - x, 0, E), x -= E, x === 0) {
              E === A.length ? (++T, _.next ? this.head = _.next : this.head = this.tail = null) : (this.head = _, _.data = A.slice(E));
              break;
            }
            ++T;
          }
          return this.length -= T, k;
        }
      },
      {
        key: S,
        value: function(x, k) {
          return b(this, n(n({}, k), {}, {
            depth: 0,
            customInspect: !1
          }));
        }
      }
    ]), f;
  })();
})), xi = /* @__PURE__ */ he(((e, t) => {
  nt();
  function r(c, d) {
    var y = this, b = this._readableState && this._readableState.destroyed, S = this._writableState && this._writableState.destroyed;
    return b || S ? (d ? d(c) : c && (this._writableState ? this._writableState.errorEmitted || (this._writableState.errorEmitted = !0, ge.nextTick(u, this, c)) : ge.nextTick(u, this, c)), this) : (this._readableState && (this._readableState.destroyed = !0), this._writableState && (this._writableState.destroyed = !0), this._destroy(c || null, function(w) {
      !d && w ? y._writableState ? y._writableState.errorEmitted ? ge.nextTick(s, y) : (y._writableState.errorEmitted = !0, ge.nextTick(n, y, w)) : ge.nextTick(n, y, w) : d ? (ge.nextTick(s, y), d(w)) : ge.nextTick(s, y);
    }), this);
  }
  function n(c, d) {
    u(c, d), s(c);
  }
  function s(c) {
    c._writableState && !c._writableState.emitClose || c._readableState && !c._readableState.emitClose || c.emit("close");
  }
  function i() {
    this._readableState && (this._readableState.destroyed = !1, this._readableState.reading = !1, this._readableState.ended = !1, this._readableState.endEmitted = !1), this._writableState && (this._writableState.destroyed = !1, this._writableState.ended = !1, this._writableState.ending = !1, this._writableState.finalCalled = !1, this._writableState.prefinished = !1, this._writableState.finished = !1, this._writableState.errorEmitted = !1);
  }
  function u(c, d) {
    c.emit("error", d);
  }
  function a(c, d) {
    var y = c._readableState, b = c._writableState;
    y && y.autoDestroy || b && b.autoDestroy ? c.destroy(d) : c.emit("error", d);
  }
  t.exports = {
    destroy: r,
    undestroy: i,
    errorOrDestroy: a
  };
})), _t = /* @__PURE__ */ he(((e, t) => {
  function r(d, y) {
    d.prototype = Object.create(y.prototype), d.prototype.constructor = d, d.__proto__ = y;
  }
  var n = {};
  function s(d, y, b) {
    b || (b = Error);
    function S(f, v, x) {
      return typeof y == "string" ? y : y(f, v, x);
    }
    var w = /* @__PURE__ */ (function(f) {
      r(v, f);
      function v(x, k, _) {
        return f.call(this, S(x, k, _)) || this;
      }
      return v;
    })(b);
    w.prototype.name = b.name, w.prototype.code = d, n[d] = w;
  }
  function i(d, y) {
    if (Array.isArray(d)) {
      var b = d.length;
      return d = d.map(function(S) {
        return String(S);
      }), b > 2 ? "one of ".concat(y, " ").concat(d.slice(0, b - 1).join(", "), ", or ") + d[b - 1] : b === 2 ? "one of ".concat(y, " ").concat(d[0], " or ").concat(d[1]) : "of ".concat(y, " ").concat(d[0]);
    } else return "of ".concat(y, " ").concat(String(d));
  }
  function u(d, y, b) {
    return d.substr(0, y.length) === y;
  }
  function a(d, y, b) {
    return (b === void 0 || b > d.length) && (b = d.length), d.substring(b - y.length, b) === y;
  }
  function c(d, y, b) {
    return typeof b != "number" && (b = 0), b + y.length > d.length ? !1 : d.indexOf(y, b) !== -1;
  }
  s("ERR_INVALID_OPT_VALUE", function(d, y) {
    return 'The value "' + y + '" is invalid for option "' + d + '"';
  }, TypeError), s("ERR_INVALID_ARG_TYPE", function(d, y, b) {
    var S;
    typeof y == "string" && u(y, "not ") ? (S = "must not be", y = y.replace(/^not /, "")) : S = "must be";
    var w;
    if (a(d, " argument")) w = "The ".concat(d, " ").concat(S, " ").concat(i(y, "type"));
    else {
      var f = c(d, ".") ? "property" : "argument";
      w = 'The "'.concat(d, '" ').concat(f, " ").concat(S, " ").concat(i(y, "type"));
    }
    return w += ". Received type ".concat(typeof b), w;
  }, TypeError), s("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF"), s("ERR_METHOD_NOT_IMPLEMENTED", function(d) {
    return "The " + d + " method is not implemented";
  }), s("ERR_STREAM_PREMATURE_CLOSE", "Premature close"), s("ERR_STREAM_DESTROYED", function(d) {
    return "Cannot call " + d + " after a stream was destroyed";
  }), s("ERR_MULTIPLE_CALLBACK", "Callback called multiple times"), s("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable"), s("ERR_STREAM_WRITE_AFTER_END", "write after end"), s("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), s("ERR_UNKNOWN_ENCODING", function(d) {
    return "Unknown encoding: " + d;
  }, TypeError), s("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event"), t.exports.codes = n;
})), Ei = /* @__PURE__ */ he(((e, t) => {
  var r = _t().codes.ERR_INVALID_OPT_VALUE;
  function n(i, u, a) {
    return i.highWaterMark != null ? i.highWaterMark : u ? i[a] : null;
  }
  function s(i, u, a, c) {
    var d = n(u, c, a);
    if (d != null) {
      if (!(isFinite(d) && Math.floor(d) === d) || d < 0) throw new r(c ? a : "highWaterMark", d);
      return Math.floor(d);
    }
    return i.objectMode ? 16 : 16384;
  }
  t.exports = { getHighWaterMark: s };
})), Js = /* @__PURE__ */ he(((e, t) => {
  bt(), t.exports = r;
  function r(s, i) {
    if (n("noDeprecation")) return s;
    var u = !1;
    function a() {
      if (!u) {
        if (n("throwDeprecation")) throw new Error(i);
        n("traceDeprecation") ? console.trace(i) : console.warn(i), u = !0;
      }
      return s.apply(this, arguments);
    }
    return a;
  }
  function n(s) {
    try {
      if (!Re.localStorage) return !1;
    } catch {
      return !1;
    }
    var i = Re.localStorage[s];
    return i == null ? !1 : String(i).toLowerCase() === "true";
  }
})), Si = /* @__PURE__ */ he(((e, t) => {
  bt(), nt(), t.exports = I;
  function r(C) {
    var p = this;
    this.next = null, this.entry = null, this.finish = function() {
      pe(p, C);
    };
  }
  var n;
  I.WritableState = P;
  var s = { deprecate: Js() }, i = ci(), u = sr().Buffer, a = (typeof Re < "u" ? Re : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function c(C) {
    return u.from(C);
  }
  function d(C) {
    return u.isBuffer(C) || C instanceof a;
  }
  var y = xi(), b = Ei().getHighWaterMark, S = _t().codes, w = S.ERR_INVALID_ARG_TYPE, f = S.ERR_METHOD_NOT_IMPLEMENTED, v = S.ERR_MULTIPLE_CALLBACK, x = S.ERR_STREAM_CANNOT_PIPE, k = S.ERR_STREAM_DESTROYED, _ = S.ERR_STREAM_NULL_VALUES, T = S.ERR_STREAM_WRITE_AFTER_END, A = S.ERR_UNKNOWN_ENCODING, E = y.errorOrDestroy;
  rt()(I, i);
  function m() {
  }
  function P(C, p, W) {
    n = n || wt(), C = C || {}, typeof W != "boolean" && (W = p instanceof n), this.objectMode = !!C.objectMode, W && (this.objectMode = this.objectMode || !!C.writableObjectMode), this.highWaterMark = b(this, C, "writableHighWaterMark", W), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
    var M = C.decodeStrings === !1;
    this.decodeStrings = !M, this.defaultEncoding = C.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = function(ne) {
      q(p, ne);
    }, this.writecb = null, this.writelen = 0, this.bufferedRequest = null, this.lastBufferedRequest = null, this.pendingcb = 0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = C.emitClose !== !1, this.autoDestroy = !!C.autoDestroy, this.bufferedRequestCount = 0, this.corkedRequestsFree = new r(this);
  }
  P.prototype.getBuffer = function() {
    for (var p = this.bufferedRequest, W = []; p; )
      W.push(p), p = p.next;
    return W;
  }, (function() {
    try {
      Object.defineProperty(P.prototype, "buffer", { get: s.deprecate(function() {
        return this.getBuffer();
      }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003") });
    } catch {
    }
  })();
  var U;
  typeof Symbol == "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] == "function" ? (U = Function.prototype[Symbol.hasInstance], Object.defineProperty(I, Symbol.hasInstance, { value: function(p) {
    return U.call(this, p) ? !0 : this !== I ? !1 : p && p._writableState instanceof P;
  } })) : U = function(p) {
    return p instanceof this;
  };
  function I(C) {
    n = n || wt();
    var p = this instanceof n;
    if (!p && !U.call(I, this)) return new I(C);
    this._writableState = new P(C, this, p), this.writable = !0, C && (typeof C.write == "function" && (this._write = C.write), typeof C.writev == "function" && (this._writev = C.writev), typeof C.destroy == "function" && (this._destroy = C.destroy), typeof C.final == "function" && (this._final = C.final)), i.call(this);
  }
  I.prototype.pipe = function() {
    E(this, new x());
  };
  function K(C, p) {
    var W = new T();
    E(C, W), ge.nextTick(p, W);
  }
  function ee(C, p, W, M) {
    var ne;
    return W === null ? ne = new _() : typeof W != "string" && !p.objectMode && (ne = new w("chunk", ["string", "Buffer"], W)), ne ? (E(C, ne), ge.nextTick(M, ne), !1) : !0;
  }
  I.prototype.write = function(C, p, W) {
    var M = this._writableState, ne = !1, D = !M.objectMode && d(C);
    return D && !u.isBuffer(C) && (C = c(C)), typeof p == "function" && (W = p, p = null), D ? p = "buffer" : p || (p = M.defaultEncoding), typeof W != "function" && (W = m), M.ending ? K(this, W) : (D || ee(this, M, C, W)) && (M.pendingcb++, ne = z(this, M, D, C, p, W)), ne;
  }, I.prototype.cork = function() {
    this._writableState.corked++;
  }, I.prototype.uncork = function() {
    var C = this._writableState;
    C.corked && (C.corked--, !C.writing && !C.corked && !C.bufferProcessing && C.bufferedRequest && te(this, C));
  }, I.prototype.setDefaultEncoding = function(p) {
    if (typeof p == "string" && (p = p.toLowerCase()), !([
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
    ].indexOf((p + "").toLowerCase()) > -1)) throw new A(p);
    return this._writableState.defaultEncoding = p, this;
  }, Object.defineProperty(I.prototype, "writableBuffer", {
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  });
  function O(C, p, W) {
    return !C.objectMode && C.decodeStrings !== !1 && typeof p == "string" && (p = u.from(p, W)), p;
  }
  Object.defineProperty(I.prototype, "writableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  });
  function z(C, p, W, M, ne, D) {
    if (!W) {
      var B = O(p, M, ne);
      M !== B && (W = !0, ne = "buffer", M = B);
    }
    var h = p.objectMode ? 1 : M.length;
    p.length += h;
    var G = p.length < p.highWaterMark;
    if (G || (p.needDrain = !0), p.writing || p.corked) {
      var N = p.lastBufferedRequest;
      p.lastBufferedRequest = {
        chunk: M,
        encoding: ne,
        isBuf: W,
        callback: D,
        next: null
      }, N ? N.next = p.lastBufferedRequest : p.bufferedRequest = p.lastBufferedRequest, p.bufferedRequestCount += 1;
    } else R(C, p, !1, h, M, ne, D);
    return G;
  }
  function R(C, p, W, M, ne, D, B) {
    p.writelen = M, p.writecb = B, p.writing = !0, p.sync = !0, p.destroyed ? p.onwrite(new k("write")) : W ? C._writev(ne, p.onwrite) : C._write(ne, D, p.onwrite), p.sync = !1;
  }
  function H(C, p, W, M, ne) {
    --p.pendingcb, W ? (ge.nextTick(ne, M), ge.nextTick(J, C, p), C._writableState.errorEmitted = !0, E(C, M)) : (ne(M), C._writableState.errorEmitted = !0, E(C, M), J(C, p));
  }
  function Q(C) {
    C.writing = !1, C.writecb = null, C.length -= C.writelen, C.writelen = 0;
  }
  function q(C, p) {
    var W = C._writableState, M = W.sync, ne = W.writecb;
    if (typeof ne != "function") throw new v();
    if (Q(W), p) H(C, W, M, p, ne);
    else {
      var D = V(W) || C.destroyed;
      !D && !W.corked && !W.bufferProcessing && W.bufferedRequest && te(C, W), M ? ge.nextTick(le, C, W, D, ne) : le(C, W, D, ne);
    }
  }
  function le(C, p, W, M) {
    W || Z(C, p), p.pendingcb--, M(), J(C, p);
  }
  function Z(C, p) {
    p.length === 0 && p.needDrain && (p.needDrain = !1, C.emit("drain"));
  }
  function te(C, p) {
    p.bufferProcessing = !0;
    var W = p.bufferedRequest;
    if (C._writev && W && W.next) {
      var M = p.bufferedRequestCount, ne = new Array(M), D = p.corkedRequestsFree;
      D.entry = W;
      for (var B = 0, h = !0; W; )
        ne[B] = W, W.isBuf || (h = !1), W = W.next, B += 1;
      ne.allBuffers = h, R(C, p, !0, p.length, ne, "", D.finish), p.pendingcb++, p.lastBufferedRequest = null, D.next ? (p.corkedRequestsFree = D.next, D.next = null) : p.corkedRequestsFree = new r(p), p.bufferedRequestCount = 0;
    } else {
      for (; W; ) {
        var G = W.chunk, N = W.encoding, o = W.callback;
        if (R(C, p, !1, p.objectMode ? 1 : G.length, G, N, o), W = W.next, p.bufferedRequestCount--, p.writing) break;
      }
      W === null && (p.lastBufferedRequest = null);
    }
    p.bufferedRequest = W, p.bufferProcessing = !1;
  }
  I.prototype._write = function(C, p, W) {
    W(new f("_write()"));
  }, I.prototype._writev = null, I.prototype.end = function(C, p, W) {
    var M = this._writableState;
    return typeof C == "function" ? (W = C, C = null, p = null) : typeof p == "function" && (W = p, p = null), C != null && this.write(C, p), M.corked && (M.corked = 1, this.uncork()), M.ending || re(this, M, W), this;
  }, Object.defineProperty(I.prototype, "writableLength", {
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function V(C) {
    return C.ending && C.length === 0 && C.bufferedRequest === null && !C.finished && !C.writing;
  }
  function F(C, p) {
    C._final(function(W) {
      p.pendingcb--, W && E(C, W), p.prefinished = !0, C.emit("prefinish"), J(C, p);
    });
  }
  function X(C, p) {
    !p.prefinished && !p.finalCalled && (typeof C._final == "function" && !p.destroyed ? (p.pendingcb++, p.finalCalled = !0, ge.nextTick(F, C, p)) : (p.prefinished = !0, C.emit("prefinish")));
  }
  function J(C, p) {
    var W = V(p);
    if (W && (X(C, p), p.pendingcb === 0 && (p.finished = !0, C.emit("finish"), p.autoDestroy))) {
      var M = C._readableState;
      (!M || M.autoDestroy && M.endEmitted) && C.destroy();
    }
    return W;
  }
  function re(C, p, W) {
    p.ending = !0, J(C, p), W && (p.finished ? ge.nextTick(W) : C.once("finish", W)), p.ended = !0, C.writable = !1;
  }
  function pe(C, p, W) {
    var M = C.entry;
    for (C.entry = null; M; ) {
      var ne = M.callback;
      p.pendingcb--, ne(W), M = M.next;
    }
    p.corkedRequestsFree.next = C;
  }
  Object.defineProperty(I.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._writableState === void 0 ? !1 : this._writableState.destroyed;
    },
    set: function(p) {
      this._writableState && (this._writableState.destroyed = p);
    }
  }), I.prototype.destroy = y.destroy, I.prototype._undestroy = y.undestroy, I.prototype._destroy = function(C, p) {
    p(C);
  };
})), wt = /* @__PURE__ */ he(((e, t) => {
  nt();
  var r = Object.keys || function(b) {
    var S = [];
    for (var w in b) S.push(w);
    return S;
  };
  t.exports = c;
  var n = Ti(), s = Si();
  rt()(c, n);
  for (var i = r(s.prototype), u = 0; u < i.length; u++) {
    var a = i[u];
    c.prototype[a] || (c.prototype[a] = s.prototype[a]);
  }
  function c(b) {
    if (!(this instanceof c)) return new c(b);
    n.call(this, b), s.call(this, b), this.allowHalfOpen = !0, b && (b.readable === !1 && (this.readable = !1), b.writable === !1 && (this.writable = !1), b.allowHalfOpen === !1 && (this.allowHalfOpen = !1, this.once("end", d)));
  }
  Object.defineProperty(c.prototype, "writableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  }), Object.defineProperty(c.prototype, "writableBuffer", {
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  }), Object.defineProperty(c.prototype, "writableLength", {
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function d() {
    this._writableState.ended || ge.nextTick(y, this);
  }
  function y(b) {
    b.end();
  }
  Object.defineProperty(c.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
    },
    set: function(S) {
      this._readableState === void 0 || this._writableState === void 0 || (this._readableState.destroyed = S, this._writableState.destroyed = S);
    }
  });
})), Qs = /* @__PURE__ */ he(((e, t) => {
  var r = sr(), n = r.Buffer;
  function s(u, a) {
    for (var c in u) a[c] = u[c];
  }
  n.from && n.alloc && n.allocUnsafe && n.allocUnsafeSlow ? t.exports = r : (s(r, e), e.Buffer = i);
  function i(u, a, c) {
    return n(u, a, c);
  }
  s(n, i), i.from = function(u, a, c) {
    if (typeof u == "number") throw new TypeError("Argument must not be a number");
    return n(u, a, c);
  }, i.alloc = function(u, a, c) {
    if (typeof u != "number") throw new TypeError("Argument must be a number");
    var d = n(u);
    return a !== void 0 ? typeof c == "string" ? d.fill(a, c) : d.fill(a) : d.fill(0), d;
  }, i.allocUnsafe = function(u) {
    if (typeof u != "number") throw new TypeError("Argument must be a number");
    return n(u);
  }, i.allocUnsafeSlow = function(u) {
    if (typeof u != "number") throw new TypeError("Argument must be a number");
    return r.SlowBuffer(u);
  };
})), Wr = /* @__PURE__ */ he(((e) => {
  var t = Qs().Buffer, r = t.isEncoding || function(_) {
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
  function n(_) {
    if (!_) return "utf8";
    for (var T; ; ) switch (_) {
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
        if (T) return;
        _ = ("" + _).toLowerCase(), T = !0;
    }
  }
  function s(_) {
    var T = n(_);
    if (typeof T != "string" && (t.isEncoding === r || !r(_))) throw new Error("Unknown encoding: " + _);
    return T || _;
  }
  e.StringDecoder = i;
  function i(_) {
    this.encoding = s(_);
    var T;
    switch (this.encoding) {
      case "utf16le":
        this.text = S, this.end = w, T = 4;
        break;
      case "utf8":
        this.fillLast = d, T = 4;
        break;
      case "base64":
        this.text = f, this.end = v, T = 3;
        break;
      default:
        this.write = x, this.end = k;
        return;
    }
    this.lastNeed = 0, this.lastTotal = 0, this.lastChar = t.allocUnsafe(T);
  }
  i.prototype.write = function(_) {
    if (_.length === 0) return "";
    var T, A;
    if (this.lastNeed) {
      if (T = this.fillLast(_), T === void 0) return "";
      A = this.lastNeed, this.lastNeed = 0;
    } else A = 0;
    return A < _.length ? T ? T + this.text(_, A) : this.text(_, A) : T || "";
  }, i.prototype.end = b, i.prototype.text = y, i.prototype.fillLast = function(_) {
    if (this.lastNeed <= _.length)
      return _.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    _.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, _.length), this.lastNeed -= _.length;
  };
  function u(_) {
    return _ <= 127 ? 0 : _ >> 5 === 6 ? 2 : _ >> 4 === 14 ? 3 : _ >> 3 === 30 ? 4 : _ >> 6 === 2 ? -1 : -2;
  }
  function a(_, T, A) {
    var E = T.length - 1;
    if (E < A) return 0;
    var m = u(T[E]);
    return m >= 0 ? (m > 0 && (_.lastNeed = m - 1), m) : --E < A || m === -2 ? 0 : (m = u(T[E]), m >= 0 ? (m > 0 && (_.lastNeed = m - 2), m) : --E < A || m === -2 ? 0 : (m = u(T[E]), m >= 0 ? (m > 0 && (m === 2 ? m = 0 : _.lastNeed = m - 3), m) : 0));
  }
  function c(_, T, A) {
    if ((T[0] & 192) !== 128)
      return _.lastNeed = 0, "�";
    if (_.lastNeed > 1 && T.length > 1) {
      if ((T[1] & 192) !== 128)
        return _.lastNeed = 1, "�";
      if (_.lastNeed > 2 && T.length > 2 && (T[2] & 192) !== 128)
        return _.lastNeed = 2, "�";
    }
  }
  function d(_) {
    var T = this.lastTotal - this.lastNeed, A = c(this, _);
    if (A !== void 0) return A;
    if (this.lastNeed <= _.length)
      return _.copy(this.lastChar, T, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    _.copy(this.lastChar, T, 0, _.length), this.lastNeed -= _.length;
  }
  function y(_, T) {
    var A = a(this, _, T);
    if (!this.lastNeed) return _.toString("utf8", T);
    this.lastTotal = A;
    var E = _.length - (A - this.lastNeed);
    return _.copy(this.lastChar, 0, E), _.toString("utf8", T, E);
  }
  function b(_) {
    var T = _ && _.length ? this.write(_) : "";
    return this.lastNeed ? T + "�" : T;
  }
  function S(_, T) {
    if ((_.length - T) % 2 === 0) {
      var A = _.toString("utf16le", T);
      if (A) {
        var E = A.charCodeAt(A.length - 1);
        if (E >= 55296 && E <= 56319)
          return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = _[_.length - 2], this.lastChar[1] = _[_.length - 1], A.slice(0, -1);
      }
      return A;
    }
    return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = _[_.length - 1], _.toString("utf16le", T, _.length - 1);
  }
  function w(_) {
    var T = _ && _.length ? this.write(_) : "";
    if (this.lastNeed) {
      var A = this.lastTotal - this.lastNeed;
      return T + this.lastChar.toString("utf16le", 0, A);
    }
    return T;
  }
  function f(_, T) {
    var A = (_.length - T) % 3;
    return A === 0 ? _.toString("base64", T) : (this.lastNeed = 3 - A, this.lastTotal = 3, A === 1 ? this.lastChar[0] = _[_.length - 1] : (this.lastChar[0] = _[_.length - 2], this.lastChar[1] = _[_.length - 1]), _.toString("base64", T, _.length - A));
  }
  function v(_) {
    var T = _ && _.length ? this.write(_) : "";
    return this.lastNeed ? T + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : T;
  }
  function x(_) {
    return _.toString(this.encoding);
  }
  function k(_) {
    return _ && _.length ? this.write(_) : "";
  }
})), rn = /* @__PURE__ */ he(((e, t) => {
  var r = _t().codes.ERR_STREAM_PREMATURE_CLOSE;
  function n(a) {
    var c = !1;
    return function() {
      if (!c) {
        c = !0;
        for (var d = arguments.length, y = new Array(d), b = 0; b < d; b++) y[b] = arguments[b];
        a.apply(this, y);
      }
    };
  }
  function s() {
  }
  function i(a) {
    return a.setHeader && typeof a.abort == "function";
  }
  function u(a, c, d) {
    if (typeof c == "function") return u(a, null, c);
    c || (c = {}), d = n(d || s);
    var y = c.readable || c.readable !== !1 && a.readable, b = c.writable || c.writable !== !1 && a.writable, S = function() {
      a.writable || f();
    }, w = a._writableState && a._writableState.finished, f = function() {
      b = !1, w = !0, y || d.call(a);
    }, v = a._readableState && a._readableState.endEmitted, x = function() {
      y = !1, v = !0, b || d.call(a);
    }, k = function(E) {
      d.call(a, E);
    }, _ = function() {
      var E;
      if (y && !v)
        return (!a._readableState || !a._readableState.ended) && (E = new r()), d.call(a, E);
      if (b && !w)
        return (!a._writableState || !a._writableState.ended) && (E = new r()), d.call(a, E);
    }, T = function() {
      a.req.on("finish", f);
    };
    return i(a) ? (a.on("complete", f), a.on("abort", _), a.req ? T() : a.on("request", T)) : b && !a._writableState && (a.on("end", S), a.on("close", S)), a.on("end", x), a.on("finish", f), c.error !== !1 && a.on("error", k), a.on("close", _), function() {
      a.removeListener("complete", f), a.removeListener("abort", _), a.removeListener("request", T), a.req && a.req.removeListener("finish", f), a.removeListener("end", S), a.removeListener("close", S), a.removeListener("finish", f), a.removeListener("end", x), a.removeListener("error", k), a.removeListener("close", _);
    };
  }
  t.exports = u;
})), eo = /* @__PURE__ */ he(((e, t) => {
  nt();
  var r;
  function n(A, E, m) {
    return E = s(E), E in A ? Object.defineProperty(A, E, {
      value: m,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : A[E] = m, A;
  }
  function s(A) {
    var E = i(A, "string");
    return typeof E == "symbol" ? E : String(E);
  }
  function i(A, E) {
    if (typeof A != "object" || A === null) return A;
    var m = A[Symbol.toPrimitive];
    if (m !== void 0) {
      var P = m.call(A, E);
      if (typeof P != "object") return P;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (E === "string" ? String : Number)(A);
  }
  var u = rn(), a = Symbol("lastResolve"), c = Symbol("lastReject"), d = Symbol("error"), y = Symbol("ended"), b = Symbol("lastPromise"), S = Symbol("handlePromise"), w = Symbol("stream");
  function f(A, E) {
    return {
      value: A,
      done: E
    };
  }
  function v(A) {
    var E = A[a];
    if (E !== null) {
      var m = A[w].read();
      m !== null && (A[b] = null, A[a] = null, A[c] = null, E(f(m, !1)));
    }
  }
  function x(A) {
    ge.nextTick(v, A);
  }
  function k(A, E) {
    return function(m, P) {
      A.then(function() {
        if (E[y]) {
          m(f(void 0, !0));
          return;
        }
        E[S](m, P);
      }, P);
    };
  }
  var _ = Object.getPrototypeOf(function() {
  }), T = Object.setPrototypeOf((r = {
    get stream() {
      return this[w];
    },
    next: function() {
      var E = this, m = this[d];
      if (m !== null) return Promise.reject(m);
      if (this[y]) return Promise.resolve(f(void 0, !0));
      if (this[w].destroyed) return new Promise(function(K, ee) {
        ge.nextTick(function() {
          E[d] ? ee(E[d]) : K(f(void 0, !0));
        });
      });
      var P = this[b], U;
      if (P) U = new Promise(k(P, this));
      else {
        var I = this[w].read();
        if (I !== null) return Promise.resolve(f(I, !1));
        U = new Promise(this[S]);
      }
      return this[b] = U, U;
    }
  }, n(r, Symbol.asyncIterator, function() {
    return this;
  }), n(r, "return", function() {
    var E = this;
    return new Promise(function(m, P) {
      E[w].destroy(null, function(U) {
        if (U) {
          P(U);
          return;
        }
        m(f(void 0, !0));
      });
    });
  }), r), _);
  t.exports = function(E) {
    var m, P = Object.create(T, (m = {}, n(m, w, {
      value: E,
      writable: !0
    }), n(m, a, {
      value: null,
      writable: !0
    }), n(m, c, {
      value: null,
      writable: !0
    }), n(m, d, {
      value: null,
      writable: !0
    }), n(m, y, {
      value: E._readableState.endEmitted,
      writable: !0
    }), n(m, S, {
      value: function(I, K) {
        var ee = P[w].read();
        ee ? (P[b] = null, P[a] = null, P[c] = null, I(f(ee, !1))) : (P[a] = I, P[c] = K);
      },
      writable: !0
    }), m));
    return P[b] = null, u(E, function(U) {
      if (U && U.code !== "ERR_STREAM_PREMATURE_CLOSE") {
        var I = P[c];
        I !== null && (P[b] = null, P[a] = null, P[c] = null, I(U)), P[d] = U;
        return;
      }
      var K = P[a];
      K !== null && (P[b] = null, P[a] = null, P[c] = null, K(f(void 0, !0))), P[y] = !0;
    }), E.on("readable", x.bind(null, P)), P;
  };
})), to = /* @__PURE__ */ he(((e, t) => {
  t.exports = function() {
    throw new Error("Readable.from is not available in the browser");
  };
})), Ti = /* @__PURE__ */ he(((e, t) => {
  bt(), nt(), t.exports = K;
  var r;
  K.ReadableState = I, Yr().EventEmitter;
  var n = function(B, h) {
    return B.listeners(h).length;
  }, s = ci(), i = sr().Buffer, u = (typeof Re < "u" ? Re : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function a(D) {
    return i.from(D);
  }
  function c(D) {
    return i.isBuffer(D) || D instanceof u;
  }
  var d = _i(), y;
  d && d.debuglog ? y = d.debuglog("stream") : y = function() {
  };
  var b = Ys(), S = xi(), w = Ei().getHighWaterMark, f = _t().codes, v = f.ERR_INVALID_ARG_TYPE, x = f.ERR_STREAM_PUSH_AFTER_EOF, k = f.ERR_METHOD_NOT_IMPLEMENTED, _ = f.ERR_STREAM_UNSHIFT_AFTER_END_EVENT, T, A, E;
  rt()(K, s);
  var m = S.errorOrDestroy, P = [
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
  function I(D, B, h) {
    r = r || wt(), D = D || {}, typeof h != "boolean" && (h = B instanceof r), this.objectMode = !!D.objectMode, h && (this.objectMode = this.objectMode || !!D.readableObjectMode), this.highWaterMark = w(this, D, "readableHighWaterMark", h), this.buffer = new b(), this.length = 0, this.pipes = null, this.pipesCount = 0, this.flowing = null, this.ended = !1, this.endEmitted = !1, this.reading = !1, this.sync = !0, this.needReadable = !1, this.emittedReadable = !1, this.readableListening = !1, this.resumeScheduled = !1, this.paused = !0, this.emitClose = D.emitClose !== !1, this.autoDestroy = !!D.autoDestroy, this.destroyed = !1, this.defaultEncoding = D.defaultEncoding || "utf8", this.awaitDrain = 0, this.readingMore = !1, this.decoder = null, this.encoding = null, D.encoding && (T || (T = Wr().StringDecoder), this.decoder = new T(D.encoding), this.encoding = D.encoding);
  }
  function K(D) {
    if (r = r || wt(), !(this instanceof K)) return new K(D);
    var B = this instanceof r;
    this._readableState = new I(D, this, B), this.readable = !0, D && (typeof D.read == "function" && (this._read = D.read), typeof D.destroy == "function" && (this._destroy = D.destroy)), s.call(this);
  }
  Object.defineProperty(K.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 ? !1 : this._readableState.destroyed;
    },
    set: function(B) {
      this._readableState && (this._readableState.destroyed = B);
    }
  }), K.prototype.destroy = S.destroy, K.prototype._undestroy = S.undestroy, K.prototype._destroy = function(D, B) {
    B(D);
  }, K.prototype.push = function(D, B) {
    var h = this._readableState, G;
    return h.objectMode ? G = !0 : typeof D == "string" && (B = B || h.defaultEncoding, B !== h.encoding && (D = i.from(D, B), B = ""), G = !0), ee(this, D, B, !1, G);
  }, K.prototype.unshift = function(D) {
    return ee(this, D, null, !0, !1);
  };
  function ee(D, B, h, G, N) {
    y("readableAddChunk", B);
    var o = D._readableState;
    if (B === null)
      o.reading = !1, q(D, o);
    else {
      var l;
      if (N || (l = z(o, B)), l) m(D, l);
      else if (o.objectMode || B && B.length > 0)
        if (typeof B != "string" && !o.objectMode && Object.getPrototypeOf(B) !== i.prototype && (B = a(B)), G)
          o.endEmitted ? m(D, new _()) : O(D, o, B, !0);
        else if (o.ended) m(D, new x());
        else {
          if (o.destroyed) return !1;
          o.reading = !1, o.decoder && !h ? (B = o.decoder.write(B), o.objectMode || B.length !== 0 ? O(D, o, B, !1) : te(D, o)) : O(D, o, B, !1);
        }
      else G || (o.reading = !1, te(D, o));
    }
    return !o.ended && (o.length < o.highWaterMark || o.length === 0);
  }
  function O(D, B, h, G) {
    B.flowing && B.length === 0 && !B.sync ? (B.awaitDrain = 0, D.emit("data", h)) : (B.length += B.objectMode ? 1 : h.length, G ? B.buffer.unshift(h) : B.buffer.push(h), B.needReadable && le(D)), te(D, B);
  }
  function z(D, B) {
    var h;
    return !c(B) && typeof B != "string" && B !== void 0 && !D.objectMode && (h = new v("chunk", [
      "string",
      "Buffer",
      "Uint8Array"
    ], B)), h;
  }
  K.prototype.isPaused = function() {
    return this._readableState.flowing === !1;
  }, K.prototype.setEncoding = function(D) {
    T || (T = Wr().StringDecoder);
    var B = new T(D);
    this._readableState.decoder = B, this._readableState.encoding = this._readableState.decoder.encoding;
    for (var h = this._readableState.buffer.head, G = ""; h !== null; )
      G += B.write(h.data), h = h.next;
    return this._readableState.buffer.clear(), G !== "" && this._readableState.buffer.push(G), this._readableState.length = G.length, this;
  };
  var R = 1073741824;
  function H(D) {
    return D >= R ? D = R : (D--, D |= D >>> 1, D |= D >>> 2, D |= D >>> 4, D |= D >>> 8, D |= D >>> 16, D++), D;
  }
  function Q(D, B) {
    return D <= 0 || B.length === 0 && B.ended ? 0 : B.objectMode ? 1 : D !== D ? B.flowing && B.length ? B.buffer.head.data.length : B.length : (D > B.highWaterMark && (B.highWaterMark = H(D)), D <= B.length ? D : B.ended ? B.length : (B.needReadable = !0, 0));
  }
  K.prototype.read = function(D) {
    y("read", D), D = parseInt(D, 10);
    var B = this._readableState, h = D;
    if (D !== 0 && (B.emittedReadable = !1), D === 0 && B.needReadable && ((B.highWaterMark !== 0 ? B.length >= B.highWaterMark : B.length > 0) || B.ended))
      return y("read: emitReadable", B.length, B.ended), B.length === 0 && B.ended ? W(this) : le(this), null;
    if (D = Q(D, B), D === 0 && B.ended)
      return B.length === 0 && W(this), null;
    var G = B.needReadable;
    y("need readable", G), (B.length === 0 || B.length - D < B.highWaterMark) && (G = !0, y("length less than watermark", G)), B.ended || B.reading ? (G = !1, y("reading or ended", G)) : G && (y("do read"), B.reading = !0, B.sync = !0, B.length === 0 && (B.needReadable = !0), this._read(B.highWaterMark), B.sync = !1, B.reading || (D = Q(h, B)));
    var N;
    return D > 0 ? N = p(D, B) : N = null, N === null ? (B.needReadable = B.length <= B.highWaterMark, D = 0) : (B.length -= D, B.awaitDrain = 0), B.length === 0 && (B.ended || (B.needReadable = !0), h !== D && B.ended && W(this)), N !== null && this.emit("data", N), N;
  };
  function q(D, B) {
    if (y("onEofChunk"), !B.ended) {
      if (B.decoder) {
        var h = B.decoder.end();
        h && h.length && (B.buffer.push(h), B.length += B.objectMode ? 1 : h.length);
      }
      B.ended = !0, B.sync ? le(D) : (B.needReadable = !1, B.emittedReadable || (B.emittedReadable = !0, Z(D)));
    }
  }
  function le(D) {
    var B = D._readableState;
    y("emitReadable", B.needReadable, B.emittedReadable), B.needReadable = !1, B.emittedReadable || (y("emitReadable", B.flowing), B.emittedReadable = !0, ge.nextTick(Z, D));
  }
  function Z(D) {
    var B = D._readableState;
    y("emitReadable_", B.destroyed, B.length, B.ended), !B.destroyed && (B.length || B.ended) && (D.emit("readable"), B.emittedReadable = !1), B.needReadable = !B.flowing && !B.ended && B.length <= B.highWaterMark, C(D);
  }
  function te(D, B) {
    B.readingMore || (B.readingMore = !0, ge.nextTick(V, D, B));
  }
  function V(D, B) {
    for (; !B.reading && !B.ended && (B.length < B.highWaterMark || B.flowing && B.length === 0); ) {
      var h = B.length;
      if (y("maybeReadMore read 0"), D.read(0), h === B.length) break;
    }
    B.readingMore = !1;
  }
  K.prototype._read = function(D) {
    m(this, new k("_read()"));
  }, K.prototype.pipe = function(D, B) {
    var h = this, G = this._readableState;
    switch (G.pipesCount) {
      case 0:
        G.pipes = D;
        break;
      case 1:
        G.pipes = [G.pipes, D];
        break;
      default:
        G.pipes.push(D);
    }
    G.pipesCount += 1, y("pipe count=%d opts=%j", G.pipesCount, B);
    var N = (!B || B.end !== !1) && D !== ge.stdout && D !== ge.stderr ? l : de;
    G.endEmitted ? ge.nextTick(N) : h.once("end", N), D.on("unpipe", o);
    function o(me, we) {
      y("onunpipe"), me === h && we && we.hasUnpiped === !1 && (we.hasUnpiped = !0, $());
    }
    function l() {
      y("onend"), D.end();
    }
    var g = F(h);
    D.on("drain", g);
    var L = !1;
    function $() {
      y("cleanup"), D.removeListener("close", ue), D.removeListener("finish", oe), D.removeListener("drain", g), D.removeListener("error", ie), D.removeListener("unpipe", o), h.removeListener("end", l), h.removeListener("end", de), h.removeListener("data", j), L = !0, G.awaitDrain && (!D._writableState || D._writableState.needDrain) && g();
    }
    h.on("data", j);
    function j(me) {
      y("ondata");
      var we = D.write(me);
      y("dest.write", we), we === !1 && ((G.pipesCount === 1 && G.pipes === D || G.pipesCount > 1 && ne(G.pipes, D) !== -1) && !L && (y("false write response, pause", G.awaitDrain), G.awaitDrain++), h.pause());
    }
    function ie(me) {
      y("onerror", me), de(), D.removeListener("error", ie), n(D, "error") === 0 && m(D, me);
    }
    U(D, "error", ie);
    function ue() {
      D.removeListener("finish", oe), de();
    }
    D.once("close", ue);
    function oe() {
      y("onfinish"), D.removeListener("close", ue), de();
    }
    D.once("finish", oe);
    function de() {
      y("unpipe"), h.unpipe(D);
    }
    return D.emit("pipe", h), G.flowing || (y("pipe resume"), h.resume()), D;
  };
  function F(D) {
    return function() {
      var h = D._readableState;
      y("pipeOnDrain", h.awaitDrain), h.awaitDrain && h.awaitDrain--, h.awaitDrain === 0 && n(D, "data") && (h.flowing = !0, C(D));
    };
  }
  K.prototype.unpipe = function(D) {
    var B = this._readableState, h = { hasUnpiped: !1 };
    if (B.pipesCount === 0) return this;
    if (B.pipesCount === 1)
      return D && D !== B.pipes ? this : (D || (D = B.pipes), B.pipes = null, B.pipesCount = 0, B.flowing = !1, D && D.emit("unpipe", this, h), this);
    if (!D) {
      var G = B.pipes, N = B.pipesCount;
      B.pipes = null, B.pipesCount = 0, B.flowing = !1;
      for (var o = 0; o < N; o++) G[o].emit("unpipe", this, { hasUnpiped: !1 });
      return this;
    }
    var l = ne(B.pipes, D);
    return l === -1 ? this : (B.pipes.splice(l, 1), B.pipesCount -= 1, B.pipesCount === 1 && (B.pipes = B.pipes[0]), D.emit("unpipe", this, h), this);
  }, K.prototype.on = function(D, B) {
    var h = s.prototype.on.call(this, D, B), G = this._readableState;
    return D === "data" ? (G.readableListening = this.listenerCount("readable") > 0, G.flowing !== !1 && this.resume()) : D === "readable" && !G.endEmitted && !G.readableListening && (G.readableListening = G.needReadable = !0, G.flowing = !1, G.emittedReadable = !1, y("on readable", G.length, G.reading), G.length ? le(this) : G.reading || ge.nextTick(J, this)), h;
  }, K.prototype.addListener = K.prototype.on, K.prototype.removeListener = function(D, B) {
    var h = s.prototype.removeListener.call(this, D, B);
    return D === "readable" && ge.nextTick(X, this), h;
  }, K.prototype.removeAllListeners = function(D) {
    var B = s.prototype.removeAllListeners.apply(this, arguments);
    return (D === "readable" || D === void 0) && ge.nextTick(X, this), B;
  };
  function X(D) {
    var B = D._readableState;
    B.readableListening = D.listenerCount("readable") > 0, B.resumeScheduled && !B.paused ? B.flowing = !0 : D.listenerCount("data") > 0 && D.resume();
  }
  function J(D) {
    y("readable nexttick read 0"), D.read(0);
  }
  K.prototype.resume = function() {
    var D = this._readableState;
    return D.flowing || (y("resume"), D.flowing = !D.readableListening, re(this, D)), D.paused = !1, this;
  };
  function re(D, B) {
    B.resumeScheduled || (B.resumeScheduled = !0, ge.nextTick(pe, D, B));
  }
  function pe(D, B) {
    y("resume", B.reading), B.reading || D.read(0), B.resumeScheduled = !1, D.emit("resume"), C(D), B.flowing && !B.reading && D.read(0);
  }
  K.prototype.pause = function() {
    return y("call pause flowing=%j", this._readableState.flowing), this._readableState.flowing !== !1 && (y("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState.paused = !0, this;
  };
  function C(D) {
    var B = D._readableState;
    for (y("flow", B.flowing); B.flowing && D.read() !== null; ) ;
  }
  K.prototype.wrap = function(D) {
    var B = this, h = this._readableState, G = !1;
    D.on("end", function() {
      if (y("wrapped end"), h.decoder && !h.ended) {
        var l = h.decoder.end();
        l && l.length && B.push(l);
      }
      B.push(null);
    }), D.on("data", function(l) {
      y("wrapped data"), h.decoder && (l = h.decoder.write(l)), !(h.objectMode && l == null) && (!h.objectMode && (!l || !l.length) || B.push(l) || (G = !0, D.pause()));
    });
    for (var N in D) this[N] === void 0 && typeof D[N] == "function" && (this[N] = /* @__PURE__ */ (function(g) {
      return function() {
        return D[g].apply(D, arguments);
      };
    })(N));
    for (var o = 0; o < P.length; o++) D.on(P[o], this.emit.bind(this, P[o]));
    return this._read = function(l) {
      y("wrapped _read", l), G && (G = !1, D.resume());
    }, this;
  }, typeof Symbol == "function" && (K.prototype[Symbol.asyncIterator] = function() {
    return A === void 0 && (A = eo()), A(this);
  }), Object.defineProperty(K.prototype, "readableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._readableState.highWaterMark;
    }
  }), Object.defineProperty(K.prototype, "readableBuffer", {
    enumerable: !1,
    get: function() {
      return this._readableState && this._readableState.buffer;
    }
  }), Object.defineProperty(K.prototype, "readableFlowing", {
    enumerable: !1,
    get: function() {
      return this._readableState.flowing;
    },
    set: function(B) {
      this._readableState && (this._readableState.flowing = B);
    }
  }), K._fromList = p, Object.defineProperty(K.prototype, "readableLength", {
    enumerable: !1,
    get: function() {
      return this._readableState.length;
    }
  });
  function p(D, B) {
    if (B.length === 0) return null;
    var h;
    return B.objectMode ? h = B.buffer.shift() : !D || D >= B.length ? (B.decoder ? h = B.buffer.join("") : B.buffer.length === 1 ? h = B.buffer.first() : h = B.buffer.concat(B.length), B.buffer.clear()) : h = B.buffer.consume(D, B.decoder), h;
  }
  function W(D) {
    var B = D._readableState;
    y("endReadable", B.endEmitted), B.endEmitted || (B.ended = !0, ge.nextTick(M, B, D));
  }
  function M(D, B) {
    if (y("endReadableNT", D.endEmitted, D.length), !D.endEmitted && D.length === 0 && (D.endEmitted = !0, B.readable = !1, B.emit("end"), D.autoDestroy)) {
      var h = B._writableState;
      (!h || h.autoDestroy && h.finished) && B.destroy();
    }
  }
  typeof Symbol == "function" && (K.from = function(D, B) {
    return E === void 0 && (E = to()), E(K, D, B);
  });
  function ne(D, B) {
    for (var h = 0, G = D.length; h < G; h++) if (D[h] === B) return h;
    return -1;
  }
})), Ai = /* @__PURE__ */ he(((e, t) => {
  t.exports = d;
  var r = _t().codes, n = r.ERR_METHOD_NOT_IMPLEMENTED, s = r.ERR_MULTIPLE_CALLBACK, i = r.ERR_TRANSFORM_ALREADY_TRANSFORMING, u = r.ERR_TRANSFORM_WITH_LENGTH_0, a = wt();
  rt()(d, a);
  function c(S, w) {
    var f = this._transformState;
    f.transforming = !1;
    var v = f.writecb;
    if (v === null) return this.emit("error", new s());
    f.writechunk = null, f.writecb = null, w != null && this.push(w), v(S);
    var x = this._readableState;
    x.reading = !1, (x.needReadable || x.length < x.highWaterMark) && this._read(x.highWaterMark);
  }
  function d(S) {
    if (!(this instanceof d)) return new d(S);
    a.call(this, S), this._transformState = {
      afterTransform: c.bind(this),
      needTransform: !1,
      transforming: !1,
      writecb: null,
      writechunk: null,
      writeencoding: null
    }, this._readableState.needReadable = !0, this._readableState.sync = !1, S && (typeof S.transform == "function" && (this._transform = S.transform), typeof S.flush == "function" && (this._flush = S.flush)), this.on("prefinish", y);
  }
  function y() {
    var S = this;
    typeof this._flush == "function" && !this._readableState.destroyed ? this._flush(function(w, f) {
      b(S, w, f);
    }) : b(this, null, null);
  }
  d.prototype.push = function(S, w) {
    return this._transformState.needTransform = !1, a.prototype.push.call(this, S, w);
  }, d.prototype._transform = function(S, w, f) {
    f(new n("_transform()"));
  }, d.prototype._write = function(S, w, f) {
    var v = this._transformState;
    if (v.writecb = f, v.writechunk = S, v.writeencoding = w, !v.transforming) {
      var x = this._readableState;
      (v.needTransform || x.needReadable || x.length < x.highWaterMark) && this._read(x.highWaterMark);
    }
  }, d.prototype._read = function(S) {
    var w = this._transformState;
    w.writechunk !== null && !w.transforming ? (w.transforming = !0, this._transform(w.writechunk, w.writeencoding, w.afterTransform)) : w.needTransform = !0;
  }, d.prototype._destroy = function(S, w) {
    a.prototype._destroy.call(this, S, function(f) {
      w(f);
    });
  };
  function b(S, w, f) {
    if (w) return S.emit("error", w);
    if (f != null && S.push(f), S._writableState.length) throw new u();
    if (S._transformState.transforming) throw new i();
    return S.push(null);
  }
})), ro = /* @__PURE__ */ he(((e, t) => {
  t.exports = n;
  var r = Ai();
  rt()(n, r);
  function n(s) {
    if (!(this instanceof n)) return new n(s);
    r.call(this, s);
  }
  n.prototype._transform = function(s, i, u) {
    u(null, s);
  };
})), no = /* @__PURE__ */ he(((e, t) => {
  var r;
  function n(f) {
    var v = !1;
    return function() {
      v || (v = !0, f.apply(void 0, arguments));
    };
  }
  var s = _t().codes, i = s.ERR_MISSING_ARGS, u = s.ERR_STREAM_DESTROYED;
  function a(f) {
    if (f) throw f;
  }
  function c(f) {
    return f.setHeader && typeof f.abort == "function";
  }
  function d(f, v, x, k) {
    k = n(k);
    var _ = !1;
    f.on("close", function() {
      _ = !0;
    }), r === void 0 && (r = rn()), r(f, {
      readable: v,
      writable: x
    }, function(A) {
      if (A) return k(A);
      _ = !0, k();
    });
    var T = !1;
    return function(A) {
      if (!_ && !T) {
        if (T = !0, c(f)) return f.abort();
        if (typeof f.destroy == "function") return f.destroy();
        k(A || new u("pipe"));
      }
    };
  }
  function y(f) {
    f();
  }
  function b(f, v) {
    return f.pipe(v);
  }
  function S(f) {
    return !f.length || typeof f[f.length - 1] != "function" ? a : f.pop();
  }
  function w() {
    for (var f = arguments.length, v = new Array(f), x = 0; x < f; x++) v[x] = arguments[x];
    var k = S(v);
    if (Array.isArray(v[0]) && (v = v[0]), v.length < 2) throw new i("streams");
    var _, T = v.map(function(A, E) {
      var m = E < v.length - 1;
      return d(A, m, E > 0, function(P) {
        _ || (_ = P), P && T.forEach(y), !m && (T.forEach(y), k(_));
      });
    });
    return v.reduce(b);
  }
  t.exports = w;
})), nn = /* @__PURE__ */ he(((e, t) => {
  t.exports = n;
  var r = Yr().EventEmitter;
  rt()(n, r), n.Readable = Ti(), n.Writable = Si(), n.Duplex = wt(), n.Transform = Ai(), n.PassThrough = ro(), n.finished = rn(), n.pipeline = no(), n.Stream = n;
  function n() {
    r.call(this);
  }
  n.prototype.pipe = function(s, i) {
    var u = this;
    function a(f) {
      s.writable && s.write(f) === !1 && u.pause && u.pause();
    }
    u.on("data", a);
    function c() {
      u.readable && u.resume && u.resume();
    }
    s.on("drain", c), !s._isStdio && (!i || i.end !== !1) && (u.on("end", y), u.on("close", b));
    var d = !1;
    function y() {
      d || (d = !0, s.end());
    }
    function b() {
      d || (d = !0, typeof s.destroy == "function" && s.destroy());
    }
    function S(f) {
      if (w(), r.listenerCount(this, "error") === 0) throw f;
    }
    u.on("error", S), s.on("error", S);
    function w() {
      u.removeListener("data", a), s.removeListener("drain", c), u.removeListener("end", y), u.removeListener("close", b), u.removeListener("error", S), s.removeListener("error", S), u.removeListener("end", w), u.removeListener("close", w), s.removeListener("close", w);
    }
    return u.on("end", w), u.on("close", w), s.on("close", w), s.emit("pipe", u), s;
  };
})), io = /* @__PURE__ */ he(((e) => {
  (function(t) {
    t.parser = function(C, p) {
      return new n(C, p);
    }, t.SAXParser = n, t.SAXStream = y, t.createStream = d, t.MAX_BUFFER_LENGTH = 65536;
    var r = [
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
    t.EVENTS = [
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
    function n(C, p) {
      if (!(this instanceof n)) return new n(C, p);
      var W = this;
      i(W), W.q = W.c = "", W.bufferCheckPosition = t.MAX_BUFFER_LENGTH, W.opt = p || {}, W.opt.lowercase = W.opt.lowercase || W.opt.lowercasetags, W.looseCase = W.opt.lowercase ? "toLowerCase" : "toUpperCase", W.tags = [], W.closed = W.closedRoot = W.sawRoot = !1, W.tag = W.error = null, W.strict = !!C, W.noscript = !!(C || W.opt.noscript), W.state = I.BEGIN, W.strictEntities = W.opt.strictEntities, W.ENTITIES = W.strictEntities ? Object.create(t.XML_ENTITIES) : Object.create(t.ENTITIES), W.attribList = [], W.opt.xmlns && (W.ns = Object.create(v)), W.trackPosition = W.opt.position !== !1, W.trackPosition && (W.position = W.line = W.column = 0), ee(W, "onready");
    }
    Object.create || (Object.create = function(C) {
      function p() {
      }
      return p.prototype = C, new p();
    }), Object.keys || (Object.keys = function(C) {
      var p = [];
      for (var W in C) C.hasOwnProperty(W) && p.push(W);
      return p;
    });
    function s(C) {
      for (var p = Math.max(t.MAX_BUFFER_LENGTH, 10), W = 0, M = 0, ne = r.length; M < ne; M++) {
        var D = C[r[M]].length;
        if (D > p) switch (r[M]) {
          case "textNode":
            z(C);
            break;
          case "cdata":
            O(C, "oncdata", C.cdata), C.cdata = "";
            break;
          case "script":
            O(C, "onscript", C.script), C.script = "";
            break;
          default:
            H(C, "Max buffer length exceeded: " + r[M]);
        }
        W = Math.max(W, D);
      }
      C.bufferCheckPosition = t.MAX_BUFFER_LENGTH - W + C.position;
    }
    function i(C) {
      for (var p = 0, W = r.length; p < W; p++) C[r[p]] = "";
    }
    function u(C) {
      z(C), C.cdata !== "" && (O(C, "oncdata", C.cdata), C.cdata = ""), C.script !== "" && (O(C, "onscript", C.script), C.script = "");
    }
    n.prototype = {
      end: function() {
        Q(this);
      },
      write: pe,
      resume: function() {
        return this.error = null, this;
      },
      close: function() {
        return this.write(null);
      },
      flush: function() {
        u(this);
      }
    };
    var a;
    try {
      a = nn().Stream;
    } catch {
      a = function() {
      };
    }
    var c = t.EVENTS.filter(function(C) {
      return C !== "error" && C !== "end";
    });
    function d(C, p) {
      return new y(C, p);
    }
    function y(C, p) {
      if (!(this instanceof y)) return new y(C, p);
      a.apply(this), this._parser = new n(C, p), this.writable = !0, this.readable = !0;
      var W = this;
      this._parser.onend = function() {
        W.emit("end");
      }, this._parser.onerror = function(M) {
        W.emit("error", M), W._parser.error = null;
      }, this._decoder = null, c.forEach(function(M) {
        Object.defineProperty(W, "on" + M, {
          get: function() {
            return W._parser["on" + M];
          },
          set: function(ne) {
            if (!ne)
              return W.removeAllListeners(M), W._parser["on" + M] = ne, ne;
            W.on(M, ne);
          },
          enumerable: !0,
          configurable: !1
        });
      });
    }
    y.prototype = Object.create(a.prototype, { constructor: { value: y } }), y.prototype.write = function(C) {
      if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(C)) {
        if (!this._decoder) {
          var p = Wr().StringDecoder;
          this._decoder = new p("utf8");
        }
        C = this._decoder.write(C);
      }
      return this._parser.write(C.toString()), this.emit("data", C), !0;
    }, y.prototype.end = function(C) {
      return C && C.length && this.write(C), this._parser.end(), !0;
    }, y.prototype.on = function(C, p) {
      var W = this;
      return !W._parser["on" + C] && c.indexOf(C) !== -1 && (W._parser["on" + C] = function() {
        var M = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
        M.splice(0, 0, C), W.emit.apply(W, M);
      }), a.prototype.on.call(W, C, p);
    };
    var b = "[CDATA[", S = "DOCTYPE", w = "http://www.w3.org/XML/1998/namespace", f = "http://www.w3.org/2000/xmlns/", v = {
      xml: w,
      xmlns: f
    }, x = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, k = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, _ = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, T = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
    function A(C) {
      return C === " " || C === `
` || C === "\r" || C === "	";
    }
    function E(C) {
      return C === '"' || C === "'";
    }
    function m(C) {
      return C === ">" || A(C);
    }
    function P(C, p) {
      return C.test(p);
    }
    function U(C, p) {
      return !P(C, p);
    }
    var I = 0;
    t.STATE = {
      BEGIN: I++,
      BEGIN_WHITESPACE: I++,
      TEXT: I++,
      TEXT_ENTITY: I++,
      OPEN_WAKA: I++,
      SGML_DECL: I++,
      SGML_DECL_QUOTED: I++,
      DOCTYPE: I++,
      DOCTYPE_QUOTED: I++,
      DOCTYPE_DTD: I++,
      DOCTYPE_DTD_QUOTED: I++,
      COMMENT_STARTING: I++,
      COMMENT: I++,
      COMMENT_ENDING: I++,
      COMMENT_ENDED: I++,
      CDATA: I++,
      CDATA_ENDING: I++,
      CDATA_ENDING_2: I++,
      PROC_INST: I++,
      PROC_INST_BODY: I++,
      PROC_INST_ENDING: I++,
      OPEN_TAG: I++,
      OPEN_TAG_SLASH: I++,
      ATTRIB: I++,
      ATTRIB_NAME: I++,
      ATTRIB_NAME_SAW_WHITE: I++,
      ATTRIB_VALUE: I++,
      ATTRIB_VALUE_QUOTED: I++,
      ATTRIB_VALUE_CLOSED: I++,
      ATTRIB_VALUE_UNQUOTED: I++,
      ATTRIB_VALUE_ENTITY_Q: I++,
      ATTRIB_VALUE_ENTITY_U: I++,
      CLOSE_TAG: I++,
      CLOSE_TAG_SAW_WHITE: I++,
      SCRIPT: I++,
      SCRIPT_ENDING: I++
    }, t.XML_ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    }, t.ENTITIES = {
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
    }, Object.keys(t.ENTITIES).forEach(function(C) {
      var p = t.ENTITIES[C], W = typeof p == "number" ? String.fromCharCode(p) : p;
      t.ENTITIES[C] = W;
    });
    for (var K in t.STATE) t.STATE[t.STATE[K]] = K;
    I = t.STATE;
    function ee(C, p, W) {
      C[p] && C[p](W);
    }
    function O(C, p, W) {
      C.textNode && z(C), ee(C, p, W);
    }
    function z(C) {
      C.textNode = R(C.opt, C.textNode), C.textNode && ee(C, "ontext", C.textNode), C.textNode = "";
    }
    function R(C, p) {
      return C.trim && (p = p.trim()), C.normalize && (p = p.replace(/\s+/g, " ")), p;
    }
    function H(C, p) {
      return z(C), C.trackPosition && (p += `
Line: ` + C.line + `
Column: ` + C.column + `
Char: ` + C.c), p = new Error(p), C.error = p, ee(C, "onerror", p), C;
    }
    function Q(C) {
      return C.sawRoot && !C.closedRoot && q(C, "Unclosed root tag"), C.state !== I.BEGIN && C.state !== I.BEGIN_WHITESPACE && C.state !== I.TEXT && H(C, "Unexpected end"), z(C), C.c = "", C.closed = !0, ee(C, "onend"), n.call(C, C.strict, C.opt), C;
    }
    function q(C, p) {
      if (typeof C != "object" || !(C instanceof n)) throw new Error("bad call to strictFail");
      C.strict && H(C, p);
    }
    function le(C) {
      C.strict || (C.tagName = C.tagName[C.looseCase]());
      var p = C.tags[C.tags.length - 1] || C, W = C.tag = {
        name: C.tagName,
        attributes: {}
      };
      C.opt.xmlns && (W.ns = p.ns), C.attribList.length = 0, O(C, "onopentagstart", W);
    }
    function Z(C, p) {
      var W = C.indexOf(":") < 0 ? ["", C] : C.split(":"), M = W[0], ne = W[1];
      return p && C === "xmlns" && (M = "xmlns", ne = ""), {
        prefix: M,
        local: ne
      };
    }
    function te(C) {
      if (C.strict || (C.attribName = C.attribName[C.looseCase]()), C.attribList.indexOf(C.attribName) !== -1 || C.tag.attributes.hasOwnProperty(C.attribName)) {
        C.attribName = C.attribValue = "";
        return;
      }
      if (C.opt.xmlns) {
        var p = Z(C.attribName, !0), W = p.prefix, M = p.local;
        if (W === "xmlns")
          if (M === "xml" && C.attribValue !== w) q(C, "xml: prefix must be bound to " + w + `
Actual: ` + C.attribValue);
          else if (M === "xmlns" && C.attribValue !== f) q(C, "xmlns: prefix must be bound to " + f + `
Actual: ` + C.attribValue);
          else {
            var ne = C.tag, D = C.tags[C.tags.length - 1] || C;
            ne.ns === D.ns && (ne.ns = Object.create(D.ns)), ne.ns[M] = C.attribValue;
          }
        C.attribList.push([C.attribName, C.attribValue]);
      } else
        C.tag.attributes[C.attribName] = C.attribValue, O(C, "onattribute", {
          name: C.attribName,
          value: C.attribValue
        });
      C.attribName = C.attribValue = "";
    }
    function V(C, p) {
      if (C.opt.xmlns) {
        var W = C.tag, M = Z(C.tagName);
        W.prefix = M.prefix, W.local = M.local, W.uri = W.ns[M.prefix] || "", W.prefix && !W.uri && (q(C, "Unbound namespace prefix: " + JSON.stringify(C.tagName)), W.uri = M.prefix);
        var ne = C.tags[C.tags.length - 1] || C;
        W.ns && ne.ns !== W.ns && Object.keys(W.ns).forEach(function(j) {
          O(C, "onopennamespace", {
            prefix: j,
            uri: W.ns[j]
          });
        });
        for (var D = 0, B = C.attribList.length; D < B; D++) {
          var h = C.attribList[D], G = h[0], N = h[1], o = Z(G, !0), l = o.prefix, g = o.local, L = l === "" ? "" : W.ns[l] || "", $ = {
            name: G,
            value: N,
            prefix: l,
            local: g,
            uri: L
          };
          l && l !== "xmlns" && !L && (q(C, "Unbound namespace prefix: " + JSON.stringify(l)), $.uri = l), C.tag.attributes[G] = $, O(C, "onattribute", $);
        }
        C.attribList.length = 0;
      }
      C.tag.isSelfClosing = !!p, C.sawRoot = !0, C.tags.push(C.tag), O(C, "onopentag", C.tag), p || (!C.noscript && C.tagName.toLowerCase() === "script" ? C.state = I.SCRIPT : C.state = I.TEXT, C.tag = null, C.tagName = ""), C.attribName = C.attribValue = "", C.attribList.length = 0;
    }
    function F(C) {
      if (!C.tagName) {
        q(C, "Weird empty close tag."), C.textNode += "</>", C.state = I.TEXT;
        return;
      }
      if (C.script) {
        if (C.tagName !== "script") {
          C.script += "</" + C.tagName + ">", C.tagName = "", C.state = I.SCRIPT;
          return;
        }
        O(C, "onscript", C.script), C.script = "";
      }
      var p = C.tags.length, W = C.tagName;
      C.strict || (W = W[C.looseCase]());
      for (var M = W; p-- && C.tags[p].name !== M; ) q(C, "Unexpected close tag");
      if (p < 0) {
        q(C, "Unmatched closing tag: " + C.tagName), C.textNode += "</" + C.tagName + ">", C.state = I.TEXT;
        return;
      }
      C.tagName = W;
      for (var ne = C.tags.length; ne-- > p; ) {
        var D = C.tag = C.tags.pop();
        C.tagName = C.tag.name, O(C, "onclosetag", C.tagName);
        var B = {};
        for (var h in D.ns) B[h] = D.ns[h];
        var G = C.tags[C.tags.length - 1] || C;
        C.opt.xmlns && D.ns !== G.ns && Object.keys(D.ns).forEach(function(N) {
          var o = D.ns[N];
          O(C, "onclosenamespace", {
            prefix: N,
            uri: o
          });
        });
      }
      p === 0 && (C.closedRoot = !0), C.tagName = C.attribValue = C.attribName = "", C.attribList.length = 0, C.state = I.TEXT;
    }
    function X(C) {
      var p = C.entity, W = p.toLowerCase(), M, ne = "";
      return C.ENTITIES[p] ? C.ENTITIES[p] : C.ENTITIES[W] ? C.ENTITIES[W] : (p = W, p.charAt(0) === "#" && (p.charAt(1) === "x" ? (p = p.slice(2), M = parseInt(p, 16), ne = M.toString(16)) : (p = p.slice(1), M = parseInt(p, 10), ne = M.toString(10))), p = p.replace(/^0+/, ""), isNaN(M) || ne.toLowerCase() !== p ? (q(C, "Invalid character entity"), "&" + C.entity + ";") : String.fromCodePoint(M));
    }
    function J(C, p) {
      p === "<" ? (C.state = I.OPEN_WAKA, C.startTagPosition = C.position) : A(p) || (q(C, "Non-whitespace before first tag."), C.textNode = p, C.state = I.TEXT);
    }
    function re(C, p) {
      var W = "";
      return p < C.length && (W = C.charAt(p)), W;
    }
    function pe(C) {
      var p = this;
      if (this.error) throw this.error;
      if (p.closed) return H(p, "Cannot write after close. Assign an onready handler.");
      if (C === null) return Q(p);
      typeof C == "object" && (C = C.toString());
      for (var W = 0, M = ""; M = re(C, W++), p.c = M, !!M; )
        switch (p.trackPosition && (p.position++, M === `
` ? (p.line++, p.column = 0) : p.column++), p.state) {
          case I.BEGIN:
            if (p.state = I.BEGIN_WHITESPACE, M === "\uFEFF") continue;
            J(p, M);
            continue;
          case I.BEGIN_WHITESPACE:
            J(p, M);
            continue;
          case I.TEXT:
            if (p.sawRoot && !p.closedRoot) {
              for (var ne = W - 1; M && M !== "<" && M !== "&"; )
                M = re(C, W++), M && p.trackPosition && (p.position++, M === `
` ? (p.line++, p.column = 0) : p.column++);
              p.textNode += C.substring(ne, W - 1);
            }
            M === "<" && !(p.sawRoot && p.closedRoot && !p.strict) ? (p.state = I.OPEN_WAKA, p.startTagPosition = p.position) : (!A(M) && (!p.sawRoot || p.closedRoot) && q(p, "Text data outside of root node."), M === "&" ? p.state = I.TEXT_ENTITY : p.textNode += M);
            continue;
          case I.SCRIPT:
            M === "<" ? p.state = I.SCRIPT_ENDING : p.script += M;
            continue;
          case I.SCRIPT_ENDING:
            M === "/" ? p.state = I.CLOSE_TAG : (p.script += "<" + M, p.state = I.SCRIPT);
            continue;
          case I.OPEN_WAKA:
            if (M === "!")
              p.state = I.SGML_DECL, p.sgmlDecl = "";
            else if (!A(M)) if (P(x, M))
              p.state = I.OPEN_TAG, p.tagName = M;
            else if (M === "/")
              p.state = I.CLOSE_TAG, p.tagName = "";
            else if (M === "?")
              p.state = I.PROC_INST, p.procInstName = p.procInstBody = "";
            else {
              if (q(p, "Unencoded <"), p.startTagPosition + 1 < p.position) {
                var D = p.position - p.startTagPosition;
                M = new Array(D).join(" ") + M;
              }
              p.textNode += "<" + M, p.state = I.TEXT;
            }
            continue;
          case I.SGML_DECL:
            (p.sgmlDecl + M).toUpperCase() === b ? (O(p, "onopencdata"), p.state = I.CDATA, p.sgmlDecl = "", p.cdata = "") : p.sgmlDecl + M === "--" ? (p.state = I.COMMENT, p.comment = "", p.sgmlDecl = "") : (p.sgmlDecl + M).toUpperCase() === S ? (p.state = I.DOCTYPE, (p.doctype || p.sawRoot) && q(p, "Inappropriately located doctype declaration"), p.doctype = "", p.sgmlDecl = "") : M === ">" ? (O(p, "onsgmldeclaration", p.sgmlDecl), p.sgmlDecl = "", p.state = I.TEXT) : (E(M) && (p.state = I.SGML_DECL_QUOTED), p.sgmlDecl += M);
            continue;
          case I.SGML_DECL_QUOTED:
            M === p.q && (p.state = I.SGML_DECL, p.q = ""), p.sgmlDecl += M;
            continue;
          case I.DOCTYPE:
            M === ">" ? (p.state = I.TEXT, O(p, "ondoctype", p.doctype), p.doctype = !0) : (p.doctype += M, M === "[" ? p.state = I.DOCTYPE_DTD : E(M) && (p.state = I.DOCTYPE_QUOTED, p.q = M));
            continue;
          case I.DOCTYPE_QUOTED:
            p.doctype += M, M === p.q && (p.q = "", p.state = I.DOCTYPE);
            continue;
          case I.DOCTYPE_DTD:
            p.doctype += M, M === "]" ? p.state = I.DOCTYPE : E(M) && (p.state = I.DOCTYPE_DTD_QUOTED, p.q = M);
            continue;
          case I.DOCTYPE_DTD_QUOTED:
            p.doctype += M, M === p.q && (p.state = I.DOCTYPE_DTD, p.q = "");
            continue;
          case I.COMMENT:
            M === "-" ? p.state = I.COMMENT_ENDING : p.comment += M;
            continue;
          case I.COMMENT_ENDING:
            M === "-" ? (p.state = I.COMMENT_ENDED, p.comment = R(p.opt, p.comment), p.comment && O(p, "oncomment", p.comment), p.comment = "") : (p.comment += "-" + M, p.state = I.COMMENT);
            continue;
          case I.COMMENT_ENDED:
            M !== ">" ? (q(p, "Malformed comment"), p.comment += "--" + M, p.state = I.COMMENT) : p.state = I.TEXT;
            continue;
          case I.CDATA:
            M === "]" ? p.state = I.CDATA_ENDING : p.cdata += M;
            continue;
          case I.CDATA_ENDING:
            M === "]" ? p.state = I.CDATA_ENDING_2 : (p.cdata += "]" + M, p.state = I.CDATA);
            continue;
          case I.CDATA_ENDING_2:
            M === ">" ? (p.cdata && O(p, "oncdata", p.cdata), O(p, "onclosecdata"), p.cdata = "", p.state = I.TEXT) : M === "]" ? p.cdata += "]" : (p.cdata += "]]" + M, p.state = I.CDATA);
            continue;
          case I.PROC_INST:
            M === "?" ? p.state = I.PROC_INST_ENDING : A(M) ? p.state = I.PROC_INST_BODY : p.procInstName += M;
            continue;
          case I.PROC_INST_BODY:
            if (!p.procInstBody && A(M)) continue;
            M === "?" ? p.state = I.PROC_INST_ENDING : p.procInstBody += M;
            continue;
          case I.PROC_INST_ENDING:
            M === ">" ? (O(p, "onprocessinginstruction", {
              name: p.procInstName,
              body: p.procInstBody
            }), p.procInstName = p.procInstBody = "", p.state = I.TEXT) : (p.procInstBody += "?" + M, p.state = I.PROC_INST_BODY);
            continue;
          case I.OPEN_TAG:
            P(k, M) ? p.tagName += M : (le(p), M === ">" ? V(p) : M === "/" ? p.state = I.OPEN_TAG_SLASH : (A(M) || q(p, "Invalid character in tag name"), p.state = I.ATTRIB));
            continue;
          case I.OPEN_TAG_SLASH:
            M === ">" ? (V(p, !0), F(p)) : (q(p, "Forward-slash in opening tag not followed by >"), p.state = I.ATTRIB);
            continue;
          case I.ATTRIB:
            if (A(M)) continue;
            M === ">" ? V(p) : M === "/" ? p.state = I.OPEN_TAG_SLASH : P(x, M) ? (p.attribName = M, p.attribValue = "", p.state = I.ATTRIB_NAME) : q(p, "Invalid attribute name");
            continue;
          case I.ATTRIB_NAME:
            M === "=" ? p.state = I.ATTRIB_VALUE : M === ">" ? (q(p, "Attribute without value"), p.attribValue = p.attribName, te(p), V(p)) : A(M) ? p.state = I.ATTRIB_NAME_SAW_WHITE : P(k, M) ? p.attribName += M : q(p, "Invalid attribute name");
            continue;
          case I.ATTRIB_NAME_SAW_WHITE:
            if (M === "=") p.state = I.ATTRIB_VALUE;
            else {
              if (A(M)) continue;
              q(p, "Attribute without value"), p.tag.attributes[p.attribName] = "", p.attribValue = "", O(p, "onattribute", {
                name: p.attribName,
                value: ""
              }), p.attribName = "", M === ">" ? V(p) : P(x, M) ? (p.attribName = M, p.state = I.ATTRIB_NAME) : (q(p, "Invalid attribute name"), p.state = I.ATTRIB);
            }
            continue;
          case I.ATTRIB_VALUE:
            if (A(M)) continue;
            E(M) ? (p.q = M, p.state = I.ATTRIB_VALUE_QUOTED) : (q(p, "Unquoted attribute value"), p.state = I.ATTRIB_VALUE_UNQUOTED, p.attribValue = M);
            continue;
          case I.ATTRIB_VALUE_QUOTED:
            if (M !== p.q) {
              M === "&" ? p.state = I.ATTRIB_VALUE_ENTITY_Q : p.attribValue += M;
              continue;
            }
            te(p), p.q = "", p.state = I.ATTRIB_VALUE_CLOSED;
            continue;
          case I.ATTRIB_VALUE_CLOSED:
            A(M) ? p.state = I.ATTRIB : M === ">" ? V(p) : M === "/" ? p.state = I.OPEN_TAG_SLASH : P(x, M) ? (q(p, "No whitespace between attributes"), p.attribName = M, p.attribValue = "", p.state = I.ATTRIB_NAME) : q(p, "Invalid attribute name");
            continue;
          case I.ATTRIB_VALUE_UNQUOTED:
            if (!m(M)) {
              M === "&" ? p.state = I.ATTRIB_VALUE_ENTITY_U : p.attribValue += M;
              continue;
            }
            te(p), M === ">" ? V(p) : p.state = I.ATTRIB;
            continue;
          case I.CLOSE_TAG:
            if (p.tagName)
              M === ">" ? F(p) : P(k, M) ? p.tagName += M : p.script ? (p.script += "</" + p.tagName, p.tagName = "", p.state = I.SCRIPT) : (A(M) || q(p, "Invalid tagname in closing tag"), p.state = I.CLOSE_TAG_SAW_WHITE);
            else {
              if (A(M)) continue;
              U(x, M) ? p.script ? (p.script += "</" + M, p.state = I.SCRIPT) : q(p, "Invalid tagname in closing tag.") : p.tagName = M;
            }
            continue;
          case I.CLOSE_TAG_SAW_WHITE:
            if (A(M)) continue;
            M === ">" ? F(p) : q(p, "Invalid characters in closing tag");
            continue;
          case I.TEXT_ENTITY:
          case I.ATTRIB_VALUE_ENTITY_Q:
          case I.ATTRIB_VALUE_ENTITY_U:
            var B, h;
            switch (p.state) {
              case I.TEXT_ENTITY:
                B = I.TEXT, h = "textNode";
                break;
              case I.ATTRIB_VALUE_ENTITY_Q:
                B = I.ATTRIB_VALUE_QUOTED, h = "attribValue";
                break;
              case I.ATTRIB_VALUE_ENTITY_U:
                B = I.ATTRIB_VALUE_UNQUOTED, h = "attribValue";
            }
            M === ";" ? (p[h] += X(p), p.entity = "", p.state = B) : P(p.entity.length ? T : _, M) ? p.entity += M : (q(p, "Invalid character in entity name"), p[h] += "&" + p.entity + M, p.entity = "", p.state = B);
            continue;
          default:
            throw new Error(p, "Unknown state: " + p.state);
        }
      return p.position >= p.bufferCheckPosition && s(p), p;
    }
    /*! http://mths.be/fromcodepoint v0.1.0 by @mathias */
    String.fromCodePoint || (function() {
      var C = String.fromCharCode, p = Math.floor, W = function() {
        var M = 16384, ne = [], D, B, h = -1, G = arguments.length;
        if (!G) return "";
        for (var N = ""; ++h < G; ) {
          var o = Number(arguments[h]);
          if (!isFinite(o) || o < 0 || o > 1114111 || p(o) !== o) throw RangeError("Invalid code point: " + o);
          o <= 65535 ? ne.push(o) : (o -= 65536, D = (o >> 10) + 55296, B = o % 1024 + 56320, ne.push(D, B)), (h + 1 === G || ne.length > M) && (N += C.apply(null, ne), ne.length = 0);
        }
        return N;
      };
      Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
        value: W,
        configurable: !0,
        writable: !0
      }) : String.fromCodePoint = W;
    })();
  })(typeof e > "u" ? e.sax = {} : e);
})), an = /* @__PURE__ */ he(((e, t) => {
  t.exports = { isArray: function(r) {
    return Array.isArray ? Array.isArray(r) : Object.prototype.toString.call(r) === "[object Array]";
  } };
})), sn = /* @__PURE__ */ he(((e, t) => {
  var r = an().isArray;
  t.exports = {
    copyOptions: function(n) {
      var s, i = {};
      for (s in n) n.hasOwnProperty(s) && (i[s] = n[s]);
      return i;
    },
    ensureFlagExists: function(n, s) {
      (!(n in s) || typeof s[n] != "boolean") && (s[n] = !1);
    },
    ensureSpacesExists: function(n) {
      (!("spaces" in n) || typeof n.spaces != "number" && typeof n.spaces != "string") && (n.spaces = 0);
    },
    ensureAlwaysArrayExists: function(n) {
      (!("alwaysArray" in n) || typeof n.alwaysArray != "boolean" && !r(n.alwaysArray)) && (n.alwaysArray = !1);
    },
    ensureKeyExists: function(n, s) {
      (!(n + "Key" in s) || typeof s[n + "Key"] != "string") && (s[n + "Key"] = s.compact ? "_" + n : n);
    },
    checkFnExists: function(n, s) {
      return n + "Fn" in s;
    }
  };
})), ki = /* @__PURE__ */ he(((e, t) => {
  var r = io(), n = sn(), s = an().isArray, i, u;
  function a(T) {
    return i = n.copyOptions(T), n.ensureFlagExists("ignoreDeclaration", i), n.ensureFlagExists("ignoreInstruction", i), n.ensureFlagExists("ignoreAttributes", i), n.ensureFlagExists("ignoreText", i), n.ensureFlagExists("ignoreComment", i), n.ensureFlagExists("ignoreCdata", i), n.ensureFlagExists("ignoreDoctype", i), n.ensureFlagExists("compact", i), n.ensureFlagExists("alwaysChildren", i), n.ensureFlagExists("addParent", i), n.ensureFlagExists("trim", i), n.ensureFlagExists("nativeType", i), n.ensureFlagExists("nativeTypeAttributes", i), n.ensureFlagExists("sanitize", i), n.ensureFlagExists("instructionHasAttributes", i), n.ensureFlagExists("captureSpacesBetweenElements", i), n.ensureAlwaysArrayExists(i), n.ensureKeyExists("declaration", i), n.ensureKeyExists("instruction", i), n.ensureKeyExists("attributes", i), n.ensureKeyExists("text", i), n.ensureKeyExists("comment", i), n.ensureKeyExists("cdata", i), n.ensureKeyExists("doctype", i), n.ensureKeyExists("type", i), n.ensureKeyExists("name", i), n.ensureKeyExists("elements", i), n.ensureKeyExists("parent", i), n.checkFnExists("doctype", i), n.checkFnExists("instruction", i), n.checkFnExists("cdata", i), n.checkFnExists("comment", i), n.checkFnExists("text", i), n.checkFnExists("instructionName", i), n.checkFnExists("elementName", i), n.checkFnExists("attributeName", i), n.checkFnExists("attributeValue", i), n.checkFnExists("attributes", i), i;
  }
  function c(T) {
    var A = Number(T);
    if (!isNaN(A)) return A;
    var E = T.toLowerCase();
    return E === "true" ? !0 : E === "false" ? !1 : T;
  }
  function d(T, A) {
    var E;
    if (i.compact) {
      if (!u[i[T + "Key"]] && (s(i.alwaysArray) ? i.alwaysArray.indexOf(i[T + "Key"]) !== -1 : i.alwaysArray) && (u[i[T + "Key"]] = []), u[i[T + "Key"]] && !s(u[i[T + "Key"]]) && (u[i[T + "Key"]] = [u[i[T + "Key"]]]), T + "Fn" in i && typeof A == "string" && (A = i[T + "Fn"](A, u)), T === "instruction" && ("instructionFn" in i || "instructionNameFn" in i)) {
        for (E in A) if (A.hasOwnProperty(E))
          if ("instructionFn" in i) A[E] = i.instructionFn(A[E], E, u);
          else {
            var m = A[E];
            delete A[E], A[i.instructionNameFn(E, m, u)] = m;
          }
      }
      s(u[i[T + "Key"]]) ? u[i[T + "Key"]].push(A) : u[i[T + "Key"]] = A;
    } else {
      u[i.elementsKey] || (u[i.elementsKey] = []);
      var P = {};
      if (P[i.typeKey] = T, T === "instruction") {
        for (E in A) if (A.hasOwnProperty(E)) break;
        P[i.nameKey] = "instructionNameFn" in i ? i.instructionNameFn(E, A, u) : E, i.instructionHasAttributes ? (P[i.attributesKey] = A[E][i.attributesKey], "instructionFn" in i && (P[i.attributesKey] = i.instructionFn(P[i.attributesKey], E, u))) : ("instructionFn" in i && (A[E] = i.instructionFn(A[E], E, u)), P[i.instructionKey] = A[E]);
      } else
        T + "Fn" in i && (A = i[T + "Fn"](A, u)), P[i[T + "Key"]] = A;
      i.addParent && (P[i.parentKey] = u), u[i.elementsKey].push(P);
    }
  }
  function y(T) {
    if ("attributesFn" in i && T && (T = i.attributesFn(T, u)), (i.trim || "attributeValueFn" in i || "attributeNameFn" in i || i.nativeTypeAttributes) && T) {
      var A;
      for (A in T) if (T.hasOwnProperty(A) && (i.trim && (T[A] = T[A].trim()), i.nativeTypeAttributes && (T[A] = c(T[A])), "attributeValueFn" in i && (T[A] = i.attributeValueFn(T[A], A, u)), "attributeNameFn" in i)) {
        var E = T[A];
        delete T[A], T[i.attributeNameFn(A, T[A], u)] = E;
      }
    }
    return T;
  }
  function b(T) {
    var A = {};
    if (T.body && (T.name.toLowerCase() === "xml" || i.instructionHasAttributes)) {
      for (var E = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|(\w+))\s*/g, m; (m = E.exec(T.body)) !== null; ) A[m[1]] = m[2] || m[3] || m[4];
      A = y(A);
    }
    if (T.name.toLowerCase() === "xml") {
      if (i.ignoreDeclaration) return;
      u[i.declarationKey] = {}, Object.keys(A).length && (u[i.declarationKey][i.attributesKey] = A), i.addParent && (u[i.declarationKey][i.parentKey] = u);
    } else {
      if (i.ignoreInstruction) return;
      i.trim && (T.body = T.body.trim());
      var P = {};
      i.instructionHasAttributes && Object.keys(A).length ? (P[T.name] = {}, P[T.name][i.attributesKey] = A) : P[T.name] = T.body, d("instruction", P);
    }
  }
  function S(T, A) {
    var E;
    if (typeof T == "object" && (A = T.attributes, T = T.name), A = y(A), "elementNameFn" in i && (T = i.elementNameFn(T, u)), i.compact) {
      if (E = {}, !i.ignoreAttributes && A && Object.keys(A).length) {
        E[i.attributesKey] = {};
        var m;
        for (m in A) A.hasOwnProperty(m) && (E[i.attributesKey][m] = A[m]);
      }
      !(T in u) && (s(i.alwaysArray) ? i.alwaysArray.indexOf(T) !== -1 : i.alwaysArray) && (u[T] = []), u[T] && !s(u[T]) && (u[T] = [u[T]]), s(u[T]) ? u[T].push(E) : u[T] = E;
    } else
      u[i.elementsKey] || (u[i.elementsKey] = []), E = {}, E[i.typeKey] = "element", E[i.nameKey] = T, !i.ignoreAttributes && A && Object.keys(A).length && (E[i.attributesKey] = A), i.alwaysChildren && (E[i.elementsKey] = []), u[i.elementsKey].push(E);
    E[i.parentKey] = u, u = E;
  }
  function w(T) {
    i.ignoreText || !T.trim() && !i.captureSpacesBetweenElements || (i.trim && (T = T.trim()), i.nativeType && (T = c(T)), i.sanitize && (T = T.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")), d("text", T));
  }
  function f(T) {
    i.ignoreComment || (i.trim && (T = T.trim()), d("comment", T));
  }
  function v(T) {
    var A = u[i.parentKey];
    i.addParent || delete u[i.parentKey], u = A;
  }
  function x(T) {
    i.ignoreCdata || (i.trim && (T = T.trim()), d("cdata", T));
  }
  function k(T) {
    i.ignoreDoctype || (T = T.replace(/^ /, ""), i.trim && (T = T.trim()), d("doctype", T));
  }
  function _(T) {
    T.note = T;
  }
  t.exports = function(T, A) {
    var E = r.parser(!0, {}), m = {};
    if (u = m, i = a(A), E.opt = { strictEntities: !0 }, E.onopentag = S, E.ontext = w, E.oncomment = f, E.onclosetag = v, E.onerror = _, E.oncdata = x, E.ondoctype = k, E.onprocessinginstruction = b, E.write(T).close(), m[i.elementsKey]) {
      var P = m[i.elementsKey];
      delete m[i.elementsKey], m[i.elementsKey] = P, delete m.text;
    }
    return m;
  };
})), ao = /* @__PURE__ */ he(((e, t) => {
  var r = sn(), n = ki();
  function s(i) {
    var u = r.copyOptions(i);
    return r.ensureSpacesExists(u), u;
  }
  t.exports = function(i, u) {
    var a = s(u), c = n(i, a), d, y = "compact" in a && a.compact ? "_parent" : "parent";
    return "addParent" in a && a.addParent ? d = JSON.stringify(c, function(b, S) {
      return b === y ? "_" : S;
    }, a.spaces) : d = JSON.stringify(c, null, a.spaces), d.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  };
})), Ci = /* @__PURE__ */ he(((e, t) => {
  var r = sn(), n = an().isArray, s, i;
  function u(E) {
    var m = r.copyOptions(E);
    return r.ensureFlagExists("ignoreDeclaration", m), r.ensureFlagExists("ignoreInstruction", m), r.ensureFlagExists("ignoreAttributes", m), r.ensureFlagExists("ignoreText", m), r.ensureFlagExists("ignoreComment", m), r.ensureFlagExists("ignoreCdata", m), r.ensureFlagExists("ignoreDoctype", m), r.ensureFlagExists("compact", m), r.ensureFlagExists("indentText", m), r.ensureFlagExists("indentCdata", m), r.ensureFlagExists("indentAttributes", m), r.ensureFlagExists("indentInstruction", m), r.ensureFlagExists("fullTagEmptyElement", m), r.ensureFlagExists("noQuotesForNativeAttributes", m), r.ensureSpacesExists(m), typeof m.spaces == "number" && (m.spaces = Array(m.spaces + 1).join(" ")), r.ensureKeyExists("declaration", m), r.ensureKeyExists("instruction", m), r.ensureKeyExists("attributes", m), r.ensureKeyExists("text", m), r.ensureKeyExists("comment", m), r.ensureKeyExists("cdata", m), r.ensureKeyExists("doctype", m), r.ensureKeyExists("type", m), r.ensureKeyExists("name", m), r.ensureKeyExists("elements", m), r.checkFnExists("doctype", m), r.checkFnExists("instruction", m), r.checkFnExists("cdata", m), r.checkFnExists("comment", m), r.checkFnExists("text", m), r.checkFnExists("instructionName", m), r.checkFnExists("elementName", m), r.checkFnExists("attributeName", m), r.checkFnExists("attributeValue", m), r.checkFnExists("attributes", m), r.checkFnExists("fullTagEmptyElement", m), m;
  }
  function a(E, m, P) {
    return (!P && E.spaces ? `
` : "") + Array(m + 1).join(E.spaces);
  }
  function c(E, m, P) {
    if (m.ignoreAttributes) return "";
    "attributesFn" in m && (E = m.attributesFn(E, i, s));
    var U, I, K, ee, O = [];
    for (U in E) E.hasOwnProperty(U) && E[U] !== null && E[U] !== void 0 && (ee = m.noQuotesForNativeAttributes && typeof E[U] != "string" ? "" : '"', I = "" + E[U], I = I.replace(/"/g, "&quot;"), K = "attributeNameFn" in m ? m.attributeNameFn(U, I, i, s) : U, O.push(m.spaces && m.indentAttributes ? a(m, P + 1, !1) : " "), O.push(K + "=" + ee + ("attributeValueFn" in m ? m.attributeValueFn(I, U, i, s) : I) + ee));
    return E && Object.keys(E).length && m.spaces && m.indentAttributes && O.push(a(m, P, !1)), O.join("");
  }
  function d(E, m, P) {
    return s = E, i = "xml", m.ignoreDeclaration ? "" : "<?xml" + c(E[m.attributesKey], m, P) + "?>";
  }
  function y(E, m, P) {
    if (m.ignoreInstruction) return "";
    var U;
    for (U in E) if (E.hasOwnProperty(U)) break;
    var I = "instructionNameFn" in m ? m.instructionNameFn(U, E[U], i, s) : U;
    if (typeof E[U] == "object")
      return s = E, i = I, "<?" + I + c(E[U][m.attributesKey], m, P) + "?>";
    var K = E[U] ? E[U] : "";
    return "instructionFn" in m && (K = m.instructionFn(K, U, i, s)), "<?" + I + (K ? " " + K : "") + "?>";
  }
  function b(E, m) {
    return m.ignoreComment ? "" : "<!--" + ("commentFn" in m ? m.commentFn(E, i, s) : E) + "-->";
  }
  function S(E, m) {
    return m.ignoreCdata ? "" : "<![CDATA[" + ("cdataFn" in m ? m.cdataFn(E, i, s) : E.replace("]]>", "]]]]><![CDATA[>")) + "]]>";
  }
  function w(E, m) {
    return m.ignoreDoctype ? "" : "<!DOCTYPE " + ("doctypeFn" in m ? m.doctypeFn(E, i, s) : E) + ">";
  }
  function f(E, m) {
    return m.ignoreText ? "" : (E = "" + E, E = E.replace(/&amp;/g, "&"), E = E.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), "textFn" in m ? m.textFn(E, i, s) : E);
  }
  function v(E, m) {
    var P;
    if (E.elements && E.elements.length) for (P = 0; P < E.elements.length; ++P) switch (E.elements[P][m.typeKey]) {
      case "text":
        if (m.indentText) return !0;
        break;
      case "cdata":
        if (m.indentCdata) return !0;
        break;
      case "instruction":
        if (m.indentInstruction) return !0;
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
  function x(E, m, P) {
    s = E, i = E.name;
    var U = [], I = "elementNameFn" in m ? m.elementNameFn(E.name, E) : E.name;
    U.push("<" + I), E[m.attributesKey] && U.push(c(E[m.attributesKey], m, P));
    var K = E[m.elementsKey] && E[m.elementsKey].length || E[m.attributesKey] && E[m.attributesKey]["xml:space"] === "preserve";
    return K || ("fullTagEmptyElementFn" in m ? K = m.fullTagEmptyElementFn(E.name, E) : K = m.fullTagEmptyElement), K ? (U.push(">"), E[m.elementsKey] && E[m.elementsKey].length && (U.push(k(E[m.elementsKey], m, P + 1)), s = E, i = E.name), U.push(m.spaces && v(E, m) ? `
` + Array(P + 1).join(m.spaces) : ""), U.push("</" + I + ">")) : U.push("/>"), U.join("");
  }
  function k(E, m, P, U) {
    return E.reduce(function(I, K) {
      var ee = a(m, P, U && !I);
      switch (K.type) {
        case "element":
          return I + ee + x(K, m, P);
        case "comment":
          return I + ee + b(K[m.commentKey], m);
        case "doctype":
          return I + ee + w(K[m.doctypeKey], m);
        case "cdata":
          return I + (m.indentCdata ? ee : "") + S(K[m.cdataKey], m);
        case "text":
          return I + (m.indentText ? ee : "") + f(K[m.textKey], m);
        case "instruction":
          var O = {};
          return O[K[m.nameKey]] = K[m.attributesKey] ? K : K[m.instructionKey], I + (m.indentInstruction ? ee : "") + y(O, m, P);
      }
    }, "");
  }
  function _(E, m, P) {
    var U;
    for (U in E) if (E.hasOwnProperty(U)) switch (U) {
      case m.parentKey:
      case m.attributesKey:
        break;
      case m.textKey:
        if (m.indentText || P) return !0;
        break;
      case m.cdataKey:
        if (m.indentCdata || P) return !0;
        break;
      case m.instructionKey:
        if (m.indentInstruction || P) return !0;
        break;
      case m.doctypeKey:
      case m.commentKey:
        return !0;
      default:
        return !0;
    }
    return !1;
  }
  function T(E, m, P, U, I) {
    s = E, i = m;
    var K = "elementNameFn" in P ? P.elementNameFn(m, E) : m;
    if (typeof E > "u" || E === null || E === "") return "fullTagEmptyElementFn" in P && P.fullTagEmptyElementFn(m, E) || P.fullTagEmptyElement ? "<" + K + "></" + K + ">" : "<" + K + "/>";
    var ee = [];
    if (m) {
      if (ee.push("<" + K), typeof E != "object")
        return ee.push(">" + f(E, P) + "</" + K + ">"), ee.join("");
      E[P.attributesKey] && ee.push(c(E[P.attributesKey], P, U));
      var O = _(E, P, !0) || E[P.attributesKey] && E[P.attributesKey]["xml:space"] === "preserve";
      if (O || ("fullTagEmptyElementFn" in P ? O = P.fullTagEmptyElementFn(m, E) : O = P.fullTagEmptyElement), O) ee.push(">");
      else
        return ee.push("/>"), ee.join("");
    }
    return ee.push(A(E, P, U + 1, !1)), s = E, i = m, m && ee.push((I ? a(P, U, !1) : "") + "</" + K + ">"), ee.join("");
  }
  function A(E, m, P, U) {
    var I, K, ee, O = [];
    for (K in E) if (E.hasOwnProperty(K))
      for (ee = n(E[K]) ? E[K] : [E[K]], I = 0; I < ee.length; ++I) {
        switch (K) {
          case m.declarationKey:
            O.push(d(ee[I], m, P));
            break;
          case m.instructionKey:
            O.push((m.indentInstruction ? a(m, P, U) : "") + y(ee[I], m, P));
            break;
          case m.attributesKey:
          case m.parentKey:
            break;
          case m.textKey:
            O.push((m.indentText ? a(m, P, U) : "") + f(ee[I], m));
            break;
          case m.cdataKey:
            O.push((m.indentCdata ? a(m, P, U) : "") + S(ee[I], m));
            break;
          case m.doctypeKey:
            O.push(a(m, P, U) + w(ee[I], m));
            break;
          case m.commentKey:
            O.push(a(m, P, U) + b(ee[I], m));
            break;
          default:
            O.push(a(m, P, U) + T(ee[I], K, m, P, _(ee[I], m)));
        }
        U = U && !O.length;
      }
    return O.join("");
  }
  t.exports = function(E, m) {
    m = u(m);
    var P = [];
    return s = E, i = "_root_", m.compact ? P.push(A(E, m, 0, !0)) : (E[m.declarationKey] && P.push(d(E[m.declarationKey], m, 0)), E[m.elementsKey] && E[m.elementsKey].length && P.push(k(E[m.elementsKey], m, 0, !P.length))), P.join("");
  };
})), so = /* @__PURE__ */ he(((e, t) => {
  var r = Ci();
  t.exports = function(n, s) {
    n instanceof Buffer && (n = n.toString());
    var i = null;
    if (typeof n == "string") try {
      i = JSON.parse(n);
    } catch {
      throw new Error("The JSON structure is invalid");
    }
    else i = n;
    return r(i, s);
  };
})), Ri = (/* @__PURE__ */ he(((e, t) => {
  t.exports = {
    xml2js: ki(),
    xml2json: ao(),
    js2xml: Ci(),
    json2xml: so()
  };
})))(), on = (e) => {
  switch (e.type) {
    case void 0:
    case "element":
      const t = new lo(e.name, e.attributes), r = e.elements || [];
      for (const n of r) {
        const s = on(n);
        s !== void 0 && t.push(s);
      }
      return t;
    case "text":
      return e.text;
    default:
      return;
  }
}, oo = class extends ve {
}, lo = class extends ae {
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
    return on((0, Ri.xml2js)(e, { compact: !1 }));
  }
  /**
  * Creates an ImportedXmlComponent.
  *
  * @param rootKey - The XML element name
  * @param _attr - Optional attributes for the root element
  */
  constructor(e, t) {
    super(e), t && this.root.push(new oo(t));
  }
  /**
  * Adds a child component or text to this element.
  *
  * @param xmlComponent - The child component or text string to add
  */
  push(e) {
    this.root.push(e);
  }
}, uo = class extends ae {
  /**
  * Creates an ImportedRootElementAttributes component.
  *
  * @param _attr - The attributes object to pass through
  */
  constructor(e) {
    super(""), Y(this, "_attr", void 0), this._attr = e;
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
}, Ii = class extends ae {
  /**
  * Creates a new InitializableXmlComponent.
  *
  * @param rootKey - The XML element name
  * @param initComponent - Optional component to copy children from
  */
  constructor(e, t) {
    super(e), t && (this.root = t.root);
  }
}, Se = (e) => {
  if (isNaN(e)) throw new Error(`Invalid value '${e}' specified. Must be an integer.`);
  return Math.floor(e);
}, ur = (e) => {
  const t = Se(e);
  if (t < 0) throw new Error(`Invalid value '${e}' specified. Must be a positive integer.`);
  return t;
}, Ni = (e, t) => {
  const r = t * 2;
  if (e.length !== r || isNaN(+`0x${e}`)) throw new Error(`Invalid hex value '${e}'. Expected ${r} digit hex value`);
  return e;
}, kn = (e) => Ni(e, 1), ln = (e) => {
  const t = e.slice(-2), r = e.substring(0, e.length - 2);
  return `${Number(r)}${t}`;
}, co = {
  in: 1440,
  cm: 1440 / 2.54,
  mm: 1440 / 25.4,
  pt: 20,
  pc: 240,
  pi: 240
}, ft = (e) => {
  if (typeof e == "number") return e;
  const t = e.slice(-2), r = Number(e.substring(0, e.length - 2)), n = co[t];
  if (n === void 0 || Number.isNaN(r)) throw new Error(`Invalid universal measure '${e}'. Expected a number followed by mm, cm, in, pt, pc or pi.`);
  return r * n;
}, Oi = (e) => {
  const t = ln(e);
  if (parseFloat(t) < 0) throw new Error(`Invalid value '${t}' specified. Expected a positive number.`);
  return t;
}, Pi = (e) => e === "auto" ? e : Ni(e.charAt(0) === "#" ? e.substring(1) : e, 3), ze = (e) => typeof e == "string" ? ln(e) : Se(e), ho = (e) => typeof e == "string" ? Oi(e) : ur(e), ke = (e) => typeof e == "string" ? Oi(e) : ur(e), fo = (e) => {
  const t = e.substring(0, e.length - 1);
  return `${Number(t)}%`;
}, Fi = (e) => typeof e == "number" ? Se(e) : e.slice(-1) === "%" ? fo(e) : ln(e), po = ur, mo = ur, vo = (e) => e.toISOString(), ce = class extends ae {
  /**
  * Creates an OnOffElement.
  *
  * @param name - The XML element name (e.g., "w:b", "w:i")
  * @param val - The boolean value (defaults to true)
  */
  constructor(e, t = !0) {
    super(e), t !== !0 && this.root.push(new Ne({ val: t }));
  }
}, yr = class extends ae {
  /**
  * Creates an HpsMeasureElement.
  *
  * @param name - The XML element name
  * @param val - The measurement value (number in half-points or string with units)
  */
  constructor(e, t) {
    super(e), this.root.push(new Ne({ val: ho(t) }));
  }
}, Di = class extends ae {
}, Ye = class extends ae {
  /**
  * Creates a StringValueElement.
  *
  * @param name - The XML element name
  * @param val - The string value
  */
  constructor(e, t) {
    super(e), this.root.push(new Ne({ val: t }));
  }
}, At = (e, t) => new se({
  name: e,
  attributes: { value: {
    key: "w:val",
    value: t
  } }
}), Lt = class extends ae {
  /**
  * Creates a NumberValueElement.
  *
  * @param name - The XML element name
  * @param val - The numeric value
  */
  constructor(e, t) {
    super(e), this.root.push(new Ne({ val: t }));
  }
}, st = class extends ae {
  /**
  * Creates a StringContainer.
  *
  * @param name - The XML element name
  * @param val - The text content
  */
  constructor(e, t) {
    super(e), this.root.push(t);
  }
}, se = class extends ae {
  /**
  * Creates a BuilderElement with the specified configuration.
  *
  * @param config - Element configuration
  * @param config.name - The XML element name
  * @param config.attributes - Optional attributes with explicit key-value pairs
  * @param config.children - Optional child elements
  */
  constructor({ name: e, attributes: t, children: r }) {
    super(e), t && this.root.push(new Zr(t)), r && this.root.push(...r);
  }
}, Ie = {
  /** Align Start: the left in a left-to-right paragraph, and the right in a `bidirectional` (right-to-left) paragraph */
  START: "start",
  /** Align Center */
  CENTER: "center",
  /** Align End: the right in a left-to-right paragraph, and the left in a `bidirectional` (right-to-left) paragraph */
  END: "end",
  /** Align Left: a paragraph stays on the left of the page even when it is `bidirectional` (right-to-left) */
  LEFT: "left",
  /** Align Right: a paragraph stays on the right of the page even when it is `bidirectional` (right-to-left) */
  RIGHT: "right"
}, Bi = (e) => new se({
  name: "w:jc",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), un = {
  dark1: "dk1",
  light1: "lt1",
  dark2: "dk2",
  light2: "lt2",
  accent1: "accent1",
  accent2: "accent2",
  accent3: "accent3",
  accent4: "accent4",
  accent5: "accent5",
  accent6: "accent6",
  hyperlink: "hlink",
  followedHyperlink: "folHlink"
}, Li = {
  dark2: "44546A",
  light2: "E7E6E6",
  accent1: "4472C4",
  accent2: "ED7D31",
  accent3: "A5A5A5",
  accent4: "FFC000",
  accent5: "5B9BD5",
  accent6: "70AD47",
  hyperlink: "0563C1",
  followedHyperlink: "954F72"
}, Mi = {
  dark1: {
    value: "windowText",
    lastColor: "000000"
  },
  light1: {
    value: "window",
    lastColor: "FFFFFF"
  }
}, Ui = (e, t) => {
  if (t === "auto") throw new Error(`Invalid theme color ${e} 'auto'. Expected 6 digit hex value`);
  return Pi(t);
}, Wi = (e = {}) => Object.fromEntries(Object.keys(un).map((t) => {
  const r = e[t], n = t === "dark1" || t === "light1" ? Mi[t].lastColor : Li[t];
  return [t, r === void 0 ? n : Ui(t, r)];
})), wo = (e, t) => new se({
  name: "a:srgbClr",
  attributes: { value: {
    key: "val",
    value: Ui(e, t)
  } }
}), go = (e, t) => {
  const r = t[e], n = e === "dark1" || e === "light1" ? Mi[e] : void 0;
  return new se({
    name: `a:${un[e]}`,
    children: [r === void 0 && n ? new se({
      name: "a:sysClr",
      attributes: {
        value: {
          key: "val",
          value: n.value
        },
        lastColor: {
          key: "lastClr",
          value: n.lastColor
        }
      }
    }) : wo(e, r ?? Li[e])]
  });
}, yo = (e, t = {}) => new se({
  name: "a:clrScheme",
  attributes: { name: {
    key: "name",
    value: e
  } },
  children: Object.keys(un).map((r) => go(r, t))
}), Cn = /* @__PURE__ */ new Set([
  "dark1",
  "light1",
  "dark2",
  "light2",
  "accent1",
  "accent2",
  "accent3",
  "accent4",
  "accent5",
  "accent6",
  "hyperlink",
  "followedHyperlink"
]), bo = /* @__PURE__ */ new Map([
  ["dk1", "dark1"],
  ["lt1", "light1"],
  ["dk2", "dark2"],
  ["lt2", "light2"],
  ["hlink", "hyperlink"],
  ["folHlink", "followedHyperlink"],
  ["text1", "dark1"],
  ["background1", "light1"],
  ["text2", "dark2"],
  ["background2", "light2"]
]), Rn = (e, t) => {
  if (!(e >= 0 && e <= 100)) throw new Error(`Invalid ${t} ${e}. Expected a number from 0 to 100`);
  return Math.round(255 * (1 - e / 100));
}, _o = ({ theme: e, lighter: t, darker: r }) => {
  if (!Cn.has(e)) {
    const i = bo.get(e);
    throw new Error(`Invalid theme color "${e}". ${i ? `Did you mean "${i}"?` : `Expected one of ${[...Cn].join(", ")}`}`);
  }
  if (t !== void 0 && r !== void 0) throw new Error("Invalid theme color. Expected lighter or darker, not both");
  const n = t === void 0 ? void 0 : Rn(t, "lighter"), s = r === void 0 ? void 0 : Rn(r, "darker");
  return {
    tint: n === 255 ? void 0 : n,
    shade: s === 255 ? void 0 : s
  };
}, xo = (e) => {
  const [t, r, n] = [
    0,
    2,
    4
  ].map((c) => parseInt(e.slice(c, c + 2), 16) / 255), s = Math.max(t, r, n), i = Math.min(t, r, n), u = (s + i) / 2, a = s - i;
  return a === 0 ? {
    hue: 0,
    saturation: 0,
    lightness: u
  } : {
    hue: (s === t ? ((r - n) / a + 6) % 6 : s === r ? (n - t) / a + 2 : (t - r) / a + 4) * 60,
    saturation: a / (1 - Math.abs(2 * u - 1)),
    lightness: u
  };
}, Eo = ({ hue: e, saturation: t, lightness: r }) => {
  const n = (1 - Math.abs(2 * r - 1)) * t, s = n * (1 - Math.abs(e / 60 % 2 - 1)), [i, u, a] = e < 60 ? [
    n,
    s,
    0
  ] : e < 120 ? [
    s,
    n,
    0
  ] : e < 180 ? [
    0,
    n,
    s
  ] : e < 240 ? [
    0,
    s,
    n
  ] : e < 300 ? [
    s,
    0,
    n
  ] : [
    n,
    0,
    s
  ], c = r - n / 2;
  return [
    i,
    u,
    a
  ].map((d) => Math.floor((d + c) * 255 + 1e-9).toString(16).padStart(2, "0")).join("").toUpperCase();
}, So = (e, { tint: t, shade: r }) => {
  if (t === void 0 && r === void 0) return e;
  const n = xo(e), s = t === void 0 ? n.lightness * r / 255 : n.lightness * t / 255 + (1 - t / 255);
  return Eo(fe(fe({}, n), {}, { lightness: s }));
}, In = (e) => e === void 0 ? void 0 : e.toString(16).padStart(2, "0").toUpperCase(), To = (e) => typeof e == "string" ? {
  type: "hex",
  value: Pi(e)
} : {
  type: "theme",
  color: e,
  change: _o(e)
}, Ao = (e, t) => e.type === "hex" ? { color: e.value } : {
  color: So(t[e.color.theme], e.change),
  theme: e.color.theme,
  tint: In(e.change.tint),
  shade: In(e.change.shade)
}, ko = Wi(), cn = class extends Ut {
  /**
  * @throws If a color isn't valid
  */
  constructor(e) {
    super("_attr"), Y(this, "attributes", void 0), this.attributes = e.map((t) => "keys" in t ? {
      keys: t.keys,
      color: t.color === void 0 ? void 0 : To(t.color)
    } : t);
  }
  prepForXml(e) {
    var t, r;
    const n = (t = (r = e.file) === null || r === void 0 || (r = r.Theme) === null || r === void 0 ? void 0 : r.Colors) !== null && t !== void 0 ? t : ko, s = this.attributes.flatMap((i) => {
      if (!("keys" in i)) return [[i.key, i.value]];
      if (i.color === void 0) return [];
      const { keys: u } = i, a = Ao(i.color, n);
      return [
        [u.color, a.color],
        [u.theme, a.theme],
        [u.tint, a.tint],
        [u.shade, a.shade]
      ];
    });
    return { _attr: Object.fromEntries(s.filter(([, i]) => i !== void 0)) };
  }
}, Co = class extends ae {
  constructor(e, t) {
    super(e), this.root.push(new cn(t));
  }
}, hn = (e, t) => new Co(e, t), $t = {
  color: "w:color",
  theme: "w:themeColor",
  tint: "w:themeTint",
  shade: "w:themeShade"
}, _e = (e, { color: t, size: r, space: n, style: s }) => hn(e, [
  {
    key: "w:val",
    value: s
  },
  {
    keys: $t,
    color: t
  },
  {
    key: "w:sz",
    value: r === void 0 ? void 0 : po(r)
  },
  {
    key: "w:space",
    value: n === void 0 ? void 0 : mo(n)
  }
]), cr = {
  /** a single line */
  SINGLE: "single",
  /** no border */
  NONE: "none"
}, Ro = class extends tt {
  constructor(e) {
    super("w:pBdr"), e.top && this.root.push(_e("w:top", e.top)), e.left && this.root.push(_e("w:left", e.left)), e.bottom && this.root.push(_e("w:bottom", e.bottom)), e.right && this.root.push(_e("w:right", e.right)), e.between && this.root.push(_e("w:between", e.between));
  }
}, Io = class extends ae {
  constructor() {
    super("w:pBdr");
    const e = _e("w:bottom", {
      color: "auto",
      space: 1,
      style: cr.SINGLE,
      size: 6
    });
    this.root.push(e);
  }
}, No = ({ start: e, end: t, left: r, right: n, hanging: s, firstLine: i, firstLineChars: u }) => new se({
  name: "w:ind",
  attributes: {
    start: {
      key: "w:start",
      value: e === void 0 ? void 0 : ze(e)
    },
    end: {
      key: "w:end",
      value: t === void 0 ? void 0 : ze(t)
    },
    left: {
      key: "w:left",
      value: r === void 0 ? void 0 : ze(r)
    },
    right: {
      key: "w:right",
      value: n === void 0 ? void 0 : ze(n)
    },
    hanging: {
      key: "w:hanging",
      value: s === void 0 ? void 0 : ke(s)
    },
    firstLine: {
      key: "w:firstLine",
      value: i === void 0 ? void 0 : ke(i)
    },
    firstLineChars: {
      key: "w:firstLineChars",
      value: u === void 0 ? void 0 : Se(u)
    }
  }
}), Oo = () => new se({ name: "w:br" }), hr = {
  BEGIN: "begin",
  END: "end",
  SEPARATE: "separate"
}, fn = (e, t) => new se({
  name: "w:fldChar",
  attributes: {
    type: {
      key: "w:fldCharType",
      value: e
    },
    dirty: {
      key: "w:dirty",
      value: t
    }
  }
}), Ot = (e) => fn(hr.BEGIN, e), ji = /* @__PURE__ */ new WeakSet(), Po = class extends se {
  constructor() {
    super({
      name: "w:fldChar",
      attributes: {
        type: {
          key: "w:fldCharType",
          value: hr.BEGIN
        },
        dirty: {
          key: "w:dirty",
          value: !0
        }
      }
    });
  }
  prepForXml(e) {
    const t = super.prepForXml(e);
    return ji.add(t), t;
  }
}, zi = () => new Po(), Fo = (e) => typeof e == "object" && e !== null && ji.has(e), pt = (e) => fn(hr.SEPARATE, e), mt = (e) => fn(hr.END, e), Do = {
  /** Center horizontally */
  CENTER: "center"
}, Bo = {
  /** Center vertically */
  CENTER: "center"
}, Je = {
  DEFAULT: "default",
  PRESERVE: "preserve"
}, Qe = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { space: "xml:space" });
  }
}, Lo = class extends ae {
  constructor() {
    super("w:instrText"), this.root.push(new Qe({ space: Je.PRESERVE })), this.root.push("PAGE");
  }
}, Mo = class extends ae {
  constructor() {
    super("w:instrText"), this.root.push(new Qe({ space: Je.PRESERVE })), this.root.push("NUMPAGES");
  }
}, Uo = class extends ae {
  constructor() {
    super("w:instrText"), this.root.push(new Qe({ space: Je.PRESERVE })), this.root.push("SECTIONPAGES");
  }
}, Wo = class extends ae {
  constructor() {
    super("w:instrText"), this.root.push(new Qe({ space: Je.PRESERVE })), this.root.push("SECTION");
  }
}, fr = ({ fill: e, color: t, type: r }) => hn("w:shd", [
  {
    keys: {
      color: "w:fill",
      theme: "w:themeFill",
      tint: "w:themeFillTint",
      shade: "w:themeFillShade"
    },
    color: e
  },
  {
    keys: $t,
    color: t
  },
  {
    key: "w:val",
    value: r ?? jo.CLEAR
  }
]), jo = {
  /** Clear shading - no pattern, fill color only */
  CLEAR: "clear"
}, Oe = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date"
    });
  }
}, zo = class extends ae {
  constructor(e) {
    super("w:del"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Ho = class extends ae {
  constructor(e) {
    super("w:ins"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, $o = {
  /** Dot emphasis mark */
  DOT: "dot"
}, Go = (e = $o.DOT) => new se({
  name: "w:em",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Ko = class extends ae {
  constructor(e) {
    super("w:spacing"), this.root.push(new Ne({ val: ze(e) }));
  }
}, Vo = class extends ae {
  constructor(e) {
    super("w:color"), this.root.push(new cn([{
      keys: fe(fe({}, $t), {}, { color: "w:val" }),
      color: e
    }]));
  }
}, qo = class extends ae {
  constructor(e) {
    super("w:highlight"), this.root.push(new Ne({ val: e }));
  }
}, Xo = (e) => new se({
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
}), br = (e, t) => {
  if (typeof e == "string") {
    const n = e;
    return new se({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:ascii",
          value: n
        },
        cs: {
          key: "w:cs",
          value: n
        },
        eastAsia: {
          key: "w:eastAsia",
          value: n
        },
        hAnsi: {
          key: "w:hAnsi",
          value: n
        },
        hint: {
          key: "w:hint",
          value: t
        }
      }
    });
  }
  if ("theme" in e) {
    const n = e.theme === "headings" ? "major" : "minor";
    return new se({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:asciiTheme",
          value: `${n}HAnsi`
        },
        eastAsia: {
          key: "w:eastAsiaTheme",
          value: `${n}EastAsia`
        },
        hAnsi: {
          key: "w:hAnsiTheme",
          value: `${n}HAnsi`
        },
        cs: {
          key: "w:cstheme",
          value: `${n}Bidi`
        }
      }
    });
  }
  const r = e;
  return new se({
    name: "w:rFonts",
    attributes: {
      ascii: {
        key: "w:ascii",
        value: r.ascii
      },
      cs: {
        key: "w:cs",
        value: r.cs
      },
      eastAsia: {
        key: "w:eastAsia",
        value: r.eastAsia
      },
      hAnsi: {
        key: "w:hAnsi",
        value: r.hAnsi
      },
      hint: {
        key: "w:hint",
        value: r.hint
      }
    }
  });
}, Hi = (e) => new se({
  name: "w:vertAlign",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Zo = () => Hi("superscript"), Yo = () => Hi("subscript"), $i = {
  /** Single underline */
  SINGLE: "single"
}, Jo = (e = $i.SINGLE, t) => hn("w:u", [{
  key: "w:val",
  value: e
}, {
  keys: $t,
  color: t
}]), it = class extends tt {
  constructor(e) {
    if (super("w:rPr"), !e) return;
    if (e.style && this.push(new Ye("w:rStyle", e.style)), e.font && (typeof e.font == "string" ? this.push(br(e.font)) : "name" in e.font ? this.push(br(e.font.name, e.font.hint)) : this.push(br(e.font))), e.bold !== void 0 && this.push(new ce("w:b", e.bold)), e.boldComplexScript === void 0 && e.bold !== void 0 || e.boldComplexScript) {
      var t;
      this.push(new ce("w:bCs", (t = e.boldComplexScript) !== null && t !== void 0 ? t : e.bold));
    }
    if (e.italics !== void 0 && this.push(new ce("w:i", e.italics)), e.italicsComplexScript === void 0 && e.italics !== void 0 || e.italicsComplexScript) {
      var r;
      this.push(new ce("w:iCs", (r = e.italicsComplexScript) !== null && r !== void 0 ? r : e.italics));
    }
    e.smallCaps !== void 0 ? this.push(new ce("w:smallCaps", e.smallCaps)) : e.allCaps !== void 0 && this.push(new ce("w:caps", e.allCaps)), e.strike !== void 0 && this.push(new ce("w:strike", e.strike)), e.doubleStrike !== void 0 && this.push(new ce("w:dstrike", e.doubleStrike)), e.emboss !== void 0 && this.push(new ce("w:emboss", e.emboss)), e.imprint !== void 0 && this.push(new ce("w:imprint", e.imprint)), e.noProof !== void 0 && this.push(new ce("w:noProof", e.noProof)), e.snapToGrid !== void 0 && this.push(new ce("w:snapToGrid", e.snapToGrid)), e.vanish !== void 0 && this.push(new ce("w:vanish", e.vanish)), e.color && this.push(new Vo(e.color)), e.characterSpacing && this.push(new Ko(e.characterSpacing)), e.scale !== void 0 && this.push(new Lt("w:w", e.scale)), e.kern && this.push(new yr("w:kern", e.kern)), e.position && this.push(new Ye("w:position", e.position)), e.size !== void 0 && this.push(new yr("w:sz", e.size));
    const n = e.sizeComplexScript === void 0 || e.sizeComplexScript === !0 ? e.size : e.sizeComplexScript;
    n && this.push(new yr("w:szCs", n)), e.highlight && this.push(new qo(e.highlight)), e.underline && this.push(Jo(e.underline.type, e.underline.color)), e.effect && this.push(new Ye("w:effect", e.effect)), e.border && this.push(_e("w:bdr", e.border)), e.shading && this.push(fr(e.shading)), e.subScript && this.push(Yo()), e.superScript && this.push(Zo()), e.rightToLeft !== void 0 && this.push(new ce("w:rtl", e.rightToLeft)), e.emphasisMark && this.push(Go(e.emphasisMark.type)), e.language && this.push(Xo(e.language)), e.specVanish !== void 0 && this.push(new ce("w:specVanish", e.specVanish)), e.math !== void 0 && this.push(new ce("w:oMath", e.math)), e.revision && this.push(new el(e.revision));
  }
  push(e) {
    this.root.push(e);
  }
}, Qo = class extends it {
  constructor(e) {
    super(e), e != null && e.insertion && this.push(new Ho(e.insertion)), e != null && e.deletion && this.push(new zo(e.deletion));
  }
}, el = class extends ae {
  constructor(e) {
    super("w:rPrChange"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.addChildElement(new it(e));
  }
}, Nn = class extends ae {
  constructor(e) {
    if (super("w:t"), typeof e == "string")
      this.root.push(new Qe({ space: Je.PRESERVE })), this.root.push(e);
    else {
      var t;
      this.root.push(new Qe({ space: (t = e.space) !== null && t !== void 0 ? t : Je.DEFAULT })), this.root.push(e.text);
    }
  }
}, Pt = {
  /** Inserts the current page number */
  CURRENT: "CURRENT",
  /** Inserts the total number of pages in the document */
  TOTAL_PAGES: "TOTAL_PAGES",
  /** Inserts the total number of pages in the current section */
  TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
  /** Inserts the current section number */
  CURRENT_SECTION: "SECTION"
}, et = class jr extends ae {
  constructor(t) {
    if (super("w:r"), Y(this, "properties", void 0), Y(this, "following", []), this.properties = new it(t), this.root.push(this.properties), t.break) for (let r = 0; r < t.break; r++) this.root.push(Oo());
    if (t.children) for (const [r, n] of t.children.entries()) {
      if (n instanceof jr) {
        const s = t.children.slice(r + 1);
        this.following = [n, ...s.length > 0 ? [new jr(fe(fe({}, t), {}, {
          break: void 0,
          children: s
        }))] : []];
        break;
      }
      if (typeof n == "string") {
        switch (n) {
          case Pt.CURRENT:
            this.root.push(Ot()), this.root.push(new Lo()), this.root.push(pt()), this.root.push(mt());
            break;
          case Pt.TOTAL_PAGES:
            this.root.push(Ot()), this.root.push(new Mo()), this.root.push(pt()), this.root.push(mt());
            break;
          case Pt.TOTAL_PAGES_IN_SECTION:
            this.root.push(Ot()), this.root.push(new Uo()), this.root.push(pt()), this.root.push(mt());
            break;
          case Pt.CURRENT_SECTION:
            this.root.push(Ot()), this.root.push(new Wo()), this.root.push(pt()), this.root.push(mt());
            break;
          default:
            this.root.push(new Nn(n));
        }
        continue;
      }
      this.root.push(n);
    }
    else t.text !== void 0 && this.root.push(new Nn(t.text));
  }
  get writtenAs() {
    return this.following.length > 0 ? [this, ...this.following.flatMap((t) => {
      var r;
      return (r = t.writtenAs) !== null && r !== void 0 ? r : t;
    })] : void 0;
  }
}, ut = class extends et {
  constructor(e) {
    super(typeof e == "string" ? { text: e } : e);
  }
}, Gt = /* @__PURE__ */ he(((e, t) => {
  t.exports = r;
  function r(n, s) {
    if (!n) throw new Error(s || "Assertion failed");
  }
  r.equal = function(s, i, u) {
    if (s != i) throw new Error(u || "Assertion failed: " + s + " != " + i);
  };
})), Ge = /* @__PURE__ */ he(((e) => {
  var t = Gt();
  e.inherits = rt();
  function r(O, z) {
    return (O.charCodeAt(z) & 64512) !== 55296 || z < 0 || z + 1 >= O.length ? !1 : (O.charCodeAt(z + 1) & 64512) === 56320;
  }
  function n(O, z) {
    if (Array.isArray(O)) return O.slice();
    if (!O) return [];
    var R = [];
    if (typeof O == "string")
      if (z) {
        if (z === "hex")
          for (O = O.replace(/[^a-z0-9]+/gi, ""), O.length % 2 !== 0 && (O = "0" + O), Q = 0; Q < O.length; Q += 2) R.push(parseInt(O[Q] + O[Q + 1], 16));
      } else for (var H = 0, Q = 0; Q < O.length; Q++) {
        var q = O.charCodeAt(Q);
        q < 128 ? R[H++] = q : q < 2048 ? (R[H++] = q >> 6 | 192, R[H++] = q & 63 | 128) : r(O, Q) ? (q = 65536 + ((q & 1023) << 10) + (O.charCodeAt(++Q) & 1023), R[H++] = q >> 18 | 240, R[H++] = q >> 12 & 63 | 128, R[H++] = q >> 6 & 63 | 128, R[H++] = q & 63 | 128) : (R[H++] = q >> 12 | 224, R[H++] = q >> 6 & 63 | 128, R[H++] = q & 63 | 128);
      }
    else for (Q = 0; Q < O.length; Q++) R[Q] = O[Q] | 0;
    return R;
  }
  e.toArray = n;
  function s(O) {
    for (var z = "", R = 0; R < O.length; R++) z += a(O[R].toString(16));
    return z;
  }
  e.toHex = s;
  function i(O) {
    return (O >>> 24 | O >>> 8 & 65280 | O << 8 & 16711680 | (O & 255) << 24) >>> 0;
  }
  e.htonl = i;
  function u(O, z) {
    for (var R = "", H = 0; H < O.length; H++) {
      var Q = O[H];
      z === "little" && (Q = i(Q)), R += c(Q.toString(16));
    }
    return R;
  }
  e.toHex32 = u;
  function a(O) {
    return O.length === 1 ? "0" + O : O;
  }
  e.zero2 = a;
  function c(O) {
    return O.length === 7 ? "0" + O : O.length === 6 ? "00" + O : O.length === 5 ? "000" + O : O.length === 4 ? "0000" + O : O.length === 3 ? "00000" + O : O.length === 2 ? "000000" + O : O.length === 1 ? "0000000" + O : O;
  }
  e.zero8 = c;
  function d(O, z, R, H) {
    var Q = R - z;
    t(Q % 4 === 0);
    for (var q = new Array(Q / 4), le = 0, Z = z; le < q.length; le++, Z += 4) {
      var te;
      H === "big" ? te = O[Z] << 24 | O[Z + 1] << 16 | O[Z + 2] << 8 | O[Z + 3] : te = O[Z + 3] << 24 | O[Z + 2] << 16 | O[Z + 1] << 8 | O[Z], q[le] = te >>> 0;
    }
    return q;
  }
  e.join32 = d;
  function y(O, z) {
    for (var R = new Array(O.length * 4), H = 0, Q = 0; H < O.length; H++, Q += 4) {
      var q = O[H];
      z === "big" ? (R[Q] = q >>> 24, R[Q + 1] = q >>> 16 & 255, R[Q + 2] = q >>> 8 & 255, R[Q + 3] = q & 255) : (R[Q + 3] = q >>> 24, R[Q + 2] = q >>> 16 & 255, R[Q + 1] = q >>> 8 & 255, R[Q] = q & 255);
    }
    return R;
  }
  e.split32 = y;
  function b(O, z) {
    return O >>> z | O << 32 - z;
  }
  e.rotr32 = b;
  function S(O, z) {
    return O << z | O >>> 32 - z;
  }
  e.rotl32 = S;
  function w(O, z) {
    return O + z >>> 0;
  }
  e.sum32 = w;
  function f(O, z, R) {
    return O + z + R >>> 0;
  }
  e.sum32_3 = f;
  function v(O, z, R, H) {
    return O + z + R + H >>> 0;
  }
  e.sum32_4 = v;
  function x(O, z, R, H, Q) {
    return O + z + R + H + Q >>> 0;
  }
  e.sum32_5 = x;
  function k(O, z, R, H) {
    var Q = O[z], q = H + O[z + 1] >>> 0;
    O[z] = (q < H ? 1 : 0) + R + Q >>> 0, O[z + 1] = q;
  }
  e.sum64 = k;
  function _(O, z, R, H) {
    return (z + H >>> 0 < z ? 1 : 0) + O + R >>> 0;
  }
  e.sum64_hi = _;
  function T(O, z, R, H) {
    return z + H >>> 0;
  }
  e.sum64_lo = T;
  function A(O, z, R, H, Q, q, le, Z) {
    var te = 0, V = z;
    return V = V + H >>> 0, te += V < z ? 1 : 0, V = V + q >>> 0, te += V < q ? 1 : 0, V = V + Z >>> 0, te += V < Z ? 1 : 0, O + R + Q + le + te >>> 0;
  }
  e.sum64_4_hi = A;
  function E(O, z, R, H, Q, q, le, Z) {
    return z + H + q + Z >>> 0;
  }
  e.sum64_4_lo = E;
  function m(O, z, R, H, Q, q, le, Z, te, V) {
    var F = 0, X = z;
    return X = X + H >>> 0, F += X < z ? 1 : 0, X = X + q >>> 0, F += X < q ? 1 : 0, X = X + Z >>> 0, F += X < Z ? 1 : 0, X = X + V >>> 0, F += X < V ? 1 : 0, O + R + Q + le + te + F >>> 0;
  }
  e.sum64_5_hi = m;
  function P(O, z, R, H, Q, q, le, Z, te, V) {
    return z + H + q + Z + V >>> 0;
  }
  e.sum64_5_lo = P;
  function U(O, z, R) {
    return (z << 32 - R | O >>> R) >>> 0;
  }
  e.rotr64_hi = U;
  function I(O, z, R) {
    return (O << 32 - R | z >>> R) >>> 0;
  }
  e.rotr64_lo = I;
  function K(O, z, R) {
    return O >>> R;
  }
  e.shr64_hi = K;
  function ee(O, z, R) {
    return (O << 32 - R | z >>> R) >>> 0;
  }
  e.shr64_lo = ee;
})), Kt = /* @__PURE__ */ he(((e) => {
  var t = Ge(), r = Gt();
  function n() {
    this.pending = null, this.pendingTotal = 0, this.blockSize = this.constructor.blockSize, this.outSize = this.constructor.outSize, this.hmacStrength = this.constructor.hmacStrength, this.padLength = this.constructor.padLength / 8, this.endian = "big", this._delta8 = this.blockSize / 8, this._delta32 = this.blockSize / 32;
  }
  e.BlockHash = n, n.prototype.update = function(i, u) {
    if (i = t.toArray(i, u), this.pending ? this.pending = this.pending.concat(i) : this.pending = i, this.pendingTotal += i.length, this.pending.length >= this._delta8) {
      i = this.pending;
      var a = i.length % this._delta8;
      this.pending = i.slice(i.length - a, i.length), this.pending.length === 0 && (this.pending = null), i = t.join32(i, 0, i.length - a, this.endian);
      for (var c = 0; c < i.length; c += this._delta32) this._update(i, c, c + this._delta32);
    }
    return this;
  }, n.prototype.digest = function(i) {
    return this.update(this._pad()), r(this.pending === null), this._digest(i);
  }, n.prototype._pad = function() {
    var i = this.pendingTotal, u = this._delta8, a = u - (i + this.padLength) % u, c = new Array(a + this.padLength);
    c[0] = 128;
    for (var d = 1; d < a; d++) c[d] = 0;
    if (i <<= 3, this.endian === "big") {
      for (var y = 8; y < this.padLength; y++) c[d++] = 0;
      c[d++] = 0, c[d++] = 0, c[d++] = 0, c[d++] = 0, c[d++] = i >>> 24 & 255, c[d++] = i >>> 16 & 255, c[d++] = i >>> 8 & 255, c[d++] = i & 255;
    } else
      for (c[d++] = i & 255, c[d++] = i >>> 8 & 255, c[d++] = i >>> 16 & 255, c[d++] = i >>> 24 & 255, c[d++] = 0, c[d++] = 0, c[d++] = 0, c[d++] = 0, y = 8; y < this.padLength; y++) c[d++] = 0;
    return c;
  };
})), Gi = /* @__PURE__ */ he(((e) => {
  var t = Ge().rotr32;
  function r(y, b, S, w) {
    if (y === 0) return n(b, S, w);
    if (y === 1 || y === 3) return i(b, S, w);
    if (y === 2) return s(b, S, w);
  }
  e.ft_1 = r;
  function n(y, b, S) {
    return y & b ^ ~y & S;
  }
  e.ch32 = n;
  function s(y, b, S) {
    return y & b ^ y & S ^ b & S;
  }
  e.maj32 = s;
  function i(y, b, S) {
    return y ^ b ^ S;
  }
  e.p32 = i;
  function u(y) {
    return t(y, 2) ^ t(y, 13) ^ t(y, 22);
  }
  e.s0_256 = u;
  function a(y) {
    return t(y, 6) ^ t(y, 11) ^ t(y, 25);
  }
  e.s1_256 = a;
  function c(y) {
    return t(y, 7) ^ t(y, 18) ^ y >>> 3;
  }
  e.g0_256 = c;
  function d(y) {
    return t(y, 17) ^ t(y, 19) ^ y >>> 10;
  }
  e.g1_256 = d;
})), tl = /* @__PURE__ */ he(((e, t) => {
  var r = Ge(), n = Kt(), s = Gi(), i = r.rotl32, u = r.sum32, a = r.sum32_5, c = s.ft_1, d = n.BlockHash, y = [
    1518500249,
    1859775393,
    2400959708,
    3395469782
  ];
  function b() {
    if (!(this instanceof b)) return new b();
    d.call(this), this.h = [
      1732584193,
      4023233417,
      2562383102,
      271733878,
      3285377520
    ], this.W = new Array(80);
  }
  r.inherits(b, d), t.exports = b, b.blockSize = 512, b.outSize = 160, b.hmacStrength = 80, b.padLength = 64, b.prototype._update = function(w, f) {
    for (var v = this.W, x = 0; x < 16; x++) v[x] = w[f + x];
    for (; x < v.length; x++) v[x] = i(v[x - 3] ^ v[x - 8] ^ v[x - 14] ^ v[x - 16], 1);
    var k = this.h[0], _ = this.h[1], T = this.h[2], A = this.h[3], E = this.h[4];
    for (x = 0; x < v.length; x++) {
      var m = ~~(x / 20), P = a(i(k, 5), c(m, _, T, A), E, v[x], y[m]);
      E = A, A = T, T = i(_, 30), _ = k, k = P;
    }
    this.h[0] = u(this.h[0], k), this.h[1] = u(this.h[1], _), this.h[2] = u(this.h[2], T), this.h[3] = u(this.h[3], A), this.h[4] = u(this.h[4], E);
  }, b.prototype._digest = function(w) {
    return w === "hex" ? r.toHex32(this.h, "big") : r.split32(this.h, "big");
  };
})), Ki = /* @__PURE__ */ he(((e, t) => {
  var r = Ge(), n = Kt(), s = Gi(), i = Gt(), u = r.sum32, a = r.sum32_4, c = r.sum32_5, d = s.ch32, y = s.maj32, b = s.s0_256, S = s.s1_256, w = s.g0_256, f = s.g1_256, v = n.BlockHash, x = [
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
  function k() {
    if (!(this instanceof k)) return new k();
    v.call(this), this.h = [
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ], this.k = x, this.W = new Array(64);
  }
  r.inherits(k, v), t.exports = k, k.blockSize = 512, k.outSize = 256, k.hmacStrength = 192, k.padLength = 64, k.prototype._update = function(T, A) {
    for (var E = this.W, m = 0; m < 16; m++) E[m] = T[A + m];
    for (; m < E.length; m++) E[m] = a(f(E[m - 2]), E[m - 7], w(E[m - 15]), E[m - 16]);
    var P = this.h[0], U = this.h[1], I = this.h[2], K = this.h[3], ee = this.h[4], O = this.h[5], z = this.h[6], R = this.h[7];
    for (i(this.k.length === E.length), m = 0; m < E.length; m++) {
      var H = c(R, S(ee), d(ee, O, z), this.k[m], E[m]), Q = u(b(P), y(P, U, I));
      R = z, z = O, O = ee, ee = u(K, H), K = I, I = U, U = P, P = u(H, Q);
    }
    this.h[0] = u(this.h[0], P), this.h[1] = u(this.h[1], U), this.h[2] = u(this.h[2], I), this.h[3] = u(this.h[3], K), this.h[4] = u(this.h[4], ee), this.h[5] = u(this.h[5], O), this.h[6] = u(this.h[6], z), this.h[7] = u(this.h[7], R);
  }, k.prototype._digest = function(T) {
    return T === "hex" ? r.toHex32(this.h, "big") : r.split32(this.h, "big");
  };
})), rl = /* @__PURE__ */ he(((e, t) => {
  var r = Ge(), n = Ki();
  function s() {
    if (!(this instanceof s)) return new s();
    n.call(this), this.h = [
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
  r.inherits(s, n), t.exports = s, s.blockSize = 512, s.outSize = 224, s.hmacStrength = 192, s.padLength = 64, s.prototype._digest = function(u) {
    return u === "hex" ? r.toHex32(this.h.slice(0, 7), "big") : r.split32(this.h.slice(0, 7), "big");
  };
})), Vi = /* @__PURE__ */ he(((e, t) => {
  var r = Ge(), n = Kt(), s = Gt(), i = r.rotr64_hi, u = r.rotr64_lo, a = r.shr64_hi, c = r.shr64_lo, d = r.sum64, y = r.sum64_hi, b = r.sum64_lo, S = r.sum64_4_hi, w = r.sum64_4_lo, f = r.sum64_5_hi, v = r.sum64_5_lo, x = n.BlockHash, k = [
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
    x.call(this), this.h = [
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
    ], this.k = k, this.W = new Array(160);
  }
  r.inherits(_, x), t.exports = _, _.blockSize = 1024, _.outSize = 512, _.hmacStrength = 192, _.padLength = 128, _.prototype._prepareBlock = function(Q, q) {
    for (var le = this.W, Z = 0; Z < 32; Z++) le[Z] = Q[q + Z];
    for (; Z < le.length; Z += 2) {
      var te = z(le[Z - 4], le[Z - 3]), V = R(le[Z - 4], le[Z - 3]), F = le[Z - 14], X = le[Z - 13], J = ee(le[Z - 30], le[Z - 29]), re = O(le[Z - 30], le[Z - 29]), pe = le[Z - 32], C = le[Z - 31];
      le[Z] = S(te, V, F, X, J, re, pe, C), le[Z + 1] = w(te, V, F, X, J, re, pe, C);
    }
  }, _.prototype._update = function(Q, q) {
    this._prepareBlock(Q, q);
    var le = this.W, Z = this.h[0], te = this.h[1], V = this.h[2], F = this.h[3], X = this.h[4], J = this.h[5], re = this.h[6], pe = this.h[7], C = this.h[8], p = this.h[9], W = this.h[10], M = this.h[11], ne = this.h[12], D = this.h[13], B = this.h[14], h = this.h[15];
    s(this.k.length === le.length);
    for (var G = 0; G < le.length; G += 2) {
      var N = B, o = h, l = I(C, p), g = K(C, p), L = T(C, p, W, M, ne), $ = A(C, p, W, M, ne, D), j = this.k[G], ie = this.k[G + 1], ue = le[G], oe = le[G + 1], de = f(N, o, l, g, L, $, j, ie, ue, oe), me = v(N, o, l, g, L, $, j, ie, ue, oe);
      N = P(Z, te), o = U(Z, te), l = E(Z, te, V, F, X), g = m(Z, te, V, F, X, J);
      var we = y(N, o, l, g), Te = b(N, o, l, g);
      B = ne, h = D, ne = W, D = M, W = C, M = p, C = y(re, pe, de, me), p = b(pe, pe, de, me), re = X, pe = J, X = V, J = F, V = Z, F = te, Z = y(de, me, we, Te), te = b(de, me, we, Te);
    }
    d(this.h, 0, Z, te), d(this.h, 2, V, F), d(this.h, 4, X, J), d(this.h, 6, re, pe), d(this.h, 8, C, p), d(this.h, 10, W, M), d(this.h, 12, ne, D), d(this.h, 14, B, h);
  }, _.prototype._digest = function(Q) {
    return Q === "hex" ? r.toHex32(this.h, "big") : r.split32(this.h, "big");
  };
  function T(H, Q, q, le, Z) {
    var te = H & q ^ ~H & Z;
    return te < 0 && (te += 4294967296), te;
  }
  function A(H, Q, q, le, Z, te) {
    var V = Q & le ^ ~Q & te;
    return V < 0 && (V += 4294967296), V;
  }
  function E(H, Q, q, le, Z) {
    var te = H & q ^ H & Z ^ q & Z;
    return te < 0 && (te += 4294967296), te;
  }
  function m(H, Q, q, le, Z, te) {
    var V = Q & le ^ Q & te ^ le & te;
    return V < 0 && (V += 4294967296), V;
  }
  function P(H, Q) {
    var q = i(H, Q, 28), le = i(Q, H, 2), Z = i(Q, H, 7), te = q ^ le ^ Z;
    return te < 0 && (te += 4294967296), te;
  }
  function U(H, Q) {
    var q = u(H, Q, 28), le = u(Q, H, 2), Z = u(Q, H, 7), te = q ^ le ^ Z;
    return te < 0 && (te += 4294967296), te;
  }
  function I(H, Q) {
    var q = i(H, Q, 14), le = i(H, Q, 18), Z = i(Q, H, 9), te = q ^ le ^ Z;
    return te < 0 && (te += 4294967296), te;
  }
  function K(H, Q) {
    var q = u(H, Q, 14), le = u(H, Q, 18), Z = u(Q, H, 9), te = q ^ le ^ Z;
    return te < 0 && (te += 4294967296), te;
  }
  function ee(H, Q) {
    var q = i(H, Q, 1), le = i(H, Q, 8), Z = a(H, Q, 7), te = q ^ le ^ Z;
    return te < 0 && (te += 4294967296), te;
  }
  function O(H, Q) {
    var q = u(H, Q, 1), le = u(H, Q, 8), Z = c(H, Q, 7), te = q ^ le ^ Z;
    return te < 0 && (te += 4294967296), te;
  }
  function z(H, Q) {
    var q = i(H, Q, 19), le = i(Q, H, 29), Z = a(H, Q, 6), te = q ^ le ^ Z;
    return te < 0 && (te += 4294967296), te;
  }
  function R(H, Q) {
    var q = u(H, Q, 19), le = u(Q, H, 29), Z = c(H, Q, 6), te = q ^ le ^ Z;
    return te < 0 && (te += 4294967296), te;
  }
})), nl = /* @__PURE__ */ he(((e, t) => {
  var r = Ge(), n = Vi();
  function s() {
    if (!(this instanceof s)) return new s();
    n.call(this), this.h = [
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
  r.inherits(s, n), t.exports = s, s.blockSize = 1024, s.outSize = 384, s.hmacStrength = 192, s.padLength = 128, s.prototype._digest = function(u) {
    return u === "hex" ? r.toHex32(this.h.slice(0, 12), "big") : r.split32(this.h.slice(0, 12), "big");
  };
})), il = /* @__PURE__ */ he(((e) => {
  e.sha1 = tl(), e.sha224 = rl(), e.sha256 = Ki(), e.sha384 = nl(), e.sha512 = Vi();
})), al = /* @__PURE__ */ he(((e) => {
  var t = Ge(), r = Kt(), n = t.rotl32, s = t.sum32, i = t.sum32_3, u = t.sum32_4, a = r.BlockHash;
  function c() {
    if (!(this instanceof c)) return new c();
    a.call(this), this.h = [
      1732584193,
      4023233417,
      2562383102,
      271733878,
      3285377520
    ], this.endian = "little";
  }
  t.inherits(c, a), e.ripemd160 = c, c.blockSize = 512, c.outSize = 160, c.hmacStrength = 192, c.padLength = 64, c.prototype._update = function(k, _) {
    for (var T = this.h[0], A = this.h[1], E = this.h[2], m = this.h[3], P = this.h[4], U = T, I = A, K = E, ee = m, O = P, z = 0; z < 80; z++) {
      var R = s(n(u(T, d(z, A, E, m), k[S[z] + _], y(z)), f[z]), P);
      T = P, P = m, m = n(E, 10), E = A, A = R, R = s(n(u(U, d(79 - z, I, K, ee), k[w[z] + _], b(z)), v[z]), O), U = O, O = ee, ee = n(K, 10), K = I, I = R;
    }
    R = i(this.h[1], E, ee), this.h[1] = i(this.h[2], m, O), this.h[2] = i(this.h[3], P, U), this.h[3] = i(this.h[4], T, I), this.h[4] = i(this.h[0], A, K), this.h[0] = R;
  }, c.prototype._digest = function(k) {
    return k === "hex" ? t.toHex32(this.h, "little") : t.split32(this.h, "little");
  };
  function d(x, k, _, T) {
    return x <= 15 ? k ^ _ ^ T : x <= 31 ? k & _ | ~k & T : x <= 47 ? (k | ~_) ^ T : x <= 63 ? k & T | _ & ~T : k ^ (_ | ~T);
  }
  function y(x) {
    return x <= 15 ? 0 : x <= 31 ? 1518500249 : x <= 47 ? 1859775393 : x <= 63 ? 2400959708 : 2840853838;
  }
  function b(x) {
    return x <= 15 ? 1352829926 : x <= 31 ? 1548603684 : x <= 47 ? 1836072691 : x <= 63 ? 2053994217 : 0;
  }
  var S = [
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
  ], w = [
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
  ], f = [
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
  ], v = [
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
})), sl = /* @__PURE__ */ he(((e, t) => {
  var r = Ge(), n = Gt();
  function s(i, u, a) {
    if (!(this instanceof s)) return new s(i, u, a);
    this.Hash = i, this.blockSize = i.blockSize / 8, this.outSize = i.outSize / 8, this.inner = null, this.outer = null, this._init(r.toArray(u, a));
  }
  t.exports = s, s.prototype._init = function(u) {
    u.length > this.blockSize && (u = new this.Hash().update(u).digest()), n(u.length <= this.blockSize);
    for (var a = u.length; a < this.blockSize; a++) u.push(0);
    for (a = 0; a < u.length; a++) u[a] ^= 54;
    for (this.inner = new this.Hash().update(u), a = 0; a < u.length; a++) u[a] ^= 106;
    this.outer = new this.Hash().update(u);
  }, s.prototype.update = function(u, a) {
    return this.inner.update(u, a), this;
  }, s.prototype.digest = function(u) {
    return this.outer.update(this.inner.digest()), this.outer.digest(u);
  };
})), ol = /* @__PURE__ */ Xr((/* @__PURE__ */ he(((e) => {
  var t = e;
  t.utils = Ge(), t.common = Kt(), t.sha = il(), t.ripemd = al(), t.hmac = sl(), t.sha1 = t.sha.sha1, t.sha256 = t.sha.sha256, t.sha224 = t.sha.sha224, t.sha384 = t.sha.sha384, t.sha512 = t.sha.sha512, t.ripemd160 = t.ripemd.ripemd160;
})))()), ll = "57X6y3wQZNzYjJB2L_10pxbackgroundhimselfUTF-8DEMOGRAPHICSVqvt4KW9", ul = (e, t = 21) => (r = t) => {
  let n = "", s = r | 0;
  for (; s-- > 0; ) n += e[Math.random() * e.length | 0];
  return n;
}, cl = (e = 21) => {
  let t = "", r = e | 0;
  for (; r-- > 0; ) t += ll[Math.random() * 64 | 0];
  return t;
}, Fe = (e) => Math.floor(e * 72 * 20), dr = (e = 0) => {
  let t = e;
  return () => ++t;
}, hl = () => dr(), fl = () => dr(1), dl = () => dr(), pl = dl(), ml = () => dr(), qi = ml(), dn = () => cl().toLowerCase(), On = (e) => ol.default.sha1().update(e instanceof ArrayBuffer ? new Uint8Array(e) : e).digest("hex"), kt = (e) => ul("1234567890abcdef", e)(), vl = () => `${kt(8)}-${kt(4)}-${kt(4)}-${kt(4)}-${kt(12)}`, Ft = (e) => new Uint8Array(new TextEncoder().encode(e)), Xi = {
  /**
  * ## Page Edge
  *
  * Specifies that the horizontal positioning shall be relative to the edge of the page.
  */
  PAGE: "page"
}, Zi = {
  /**
  * ## Page Edge
  *
  * Specifies that the vertical positioning shall be relative to the edge of the page.
  */
  PAGE: "page"
}, wl = () => new se({
  name: "wp:simplePos",
  attributes: {
    x: {
      key: "x",
      value: 0
    },
    y: {
      key: "y",
      value: 0
    }
  }
}), Yi = (e) => new se({
  name: "wp:align",
  children: [e]
}), Ji = (e) => new se({
  name: "wp:posOffset",
  children: [e.toString()]
}), gl = ({ relative: e, align: t, offset: r }) => new se({
  name: "wp:positionH",
  attributes: { relativeFrom: {
    key: "relativeFrom",
    value: e ?? Xi.PAGE
  } },
  children: [(() => {
    if (t) return Yi(t);
    if (r !== void 0) return Ji(r);
    throw new Error("There is no configuration provided for floating position (Align or offset)");
  })()]
}), yl = ({ relative: e, align: t, offset: r }) => new se({
  name: "wp:positionV",
  attributes: { relativeFrom: {
    key: "relativeFrom",
    value: e ?? Zi.PAGE
  } },
  children: [(() => {
    if (t) return Yi(t);
    if (r !== void 0) return Ji(r);
    throw new Error("There is no configuration provided for floating position (Align or offset)");
  })()]
}), bl = (e = {}) => {
  var t, r, n, s;
  return new se({
    name: "wps:bodyPr",
    attributes: {
      lIns: {
        key: "lIns",
        value: (t = e.margins) === null || t === void 0 ? void 0 : t.left
      },
      rIns: {
        key: "rIns",
        value: (r = e.margins) === null || r === void 0 ? void 0 : r.right
      },
      tIns: {
        key: "tIns",
        value: (n = e.margins) === null || n === void 0 ? void 0 : n.top
      },
      bIns: {
        key: "bIns",
        value: (s = e.margins) === null || s === void 0 ? void 0 : s.bottom
      },
      anchor: {
        key: "anchor",
        value: e.verticalAnchor
      }
    },
    children: [...e.noAutoFit ? [new ce("a:noAutofit", e.noAutoFit)] : []]
  });
}, _l = (e = { txBox: "1" }) => new se({
  name: "wps:cNvSpPr",
  attributes: { txBox: {
    key: "txBox",
    value: e.txBox
  } }
}), xl = (e) => new se({
  name: "w:txbxContent",
  children: [...e]
}), El = (e) => new se({
  name: "wps:txbx",
  children: [xl(e)]
}), Sl = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      cx: "cx",
      cy: "cy"
    });
  }
}, Qi = class extends ae {
  constructor(e, t) {
    super("a:ext"), Y(this, "attributes", void 0), this.attributes = new Sl({
      cx: e,
      cy: t
    }), this.root.push(this.attributes);
  }
}, Tl = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      x: "x",
      y: "y"
    });
  }
}, ea = class extends ae {
  constructor(e, t) {
    super("a:off"), this.root.push(new Tl({
      x: e ?? 0,
      y: t ?? 0
    }));
  }
}, Al = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      flipVertical: "flipV",
      flipHorizontal: "flipH",
      rotation: "rot"
    });
  }
}, kl = class extends ae {
  constructor(e) {
    var t, r, n, s;
    super("a:xfrm"), Y(this, "extents", void 0), Y(this, "offset", void 0), this.root.push(new Al({
      flipVertical: (t = e.flip) === null || t === void 0 ? void 0 : t.vertical,
      flipHorizontal: (r = e.flip) === null || r === void 0 ? void 0 : r.horizontal,
      rotation: e.rotation
    })), this.offset = new ea((n = e.offset) === null || n === void 0 || (n = n.emus) === null || n === void 0 ? void 0 : n.x, (s = e.offset) === null || s === void 0 || (s = s.emus) === null || s === void 0 ? void 0 : s.y), this.extents = new Qi(e.emus.x, e.emus.y), this.root.push(this.offset), this.root.push(this.extents);
  }
}, ta = () => new se({ name: "a:noFill" }), Cl = (e) => new se({
  name: "a:srgbClr",
  attributes: { value: {
    key: "val",
    value: e.value
  } }
}), Rl = (e) => new se({
  name: "a:schemeClr",
  attributes: { value: {
    key: "val",
    value: e.value
  } }
}), zr = (e) => new se({
  name: "a:solidFill",
  children: [e.type === "rgb" ? Cl(e) : Rl(e)]
}), Il = {
  /** Round cap style */
  ROUND: "rnd",
  /** Square cap style */
  SQUARE: "sq",
  /** Flat cap style */
  FLAT: "flat"
}, Nl = {
  /** Single line */
  SINGLE: "sng",
  /** Double line */
  DOUBLE: "dbl",
  /** Thick-thin double line */
  THICK_THIN: "thickThin",
  /** Thin-thick double line */
  THIN_THICK: "thinThick",
  /** Triple line */
  TRI: "tri"
}, Ol = {
  /** Center alignment */
  CENTER: "ctr",
  /** Inset alignment */
  INSET: "in"
}, Pl = (e) => new se({
  name: "a:ln",
  attributes: {
    width: {
      key: "w",
      value: e.width
    },
    cap: {
      key: "cap",
      value: e.cap === void 0 ? void 0 : Il[e.cap]
    },
    compoundLine: {
      key: "cmpd",
      value: e.compoundLine === void 0 ? void 0 : Nl[e.compoundLine]
    },
    align: {
      key: "algn",
      value: e.align === void 0 ? void 0 : Ol[e.align]
    }
  },
  children: [e.type === "noFill" ? ta() : e.solidFillType === "rgb" ? zr({
    type: "rgb",
    value: e.value
  }) : zr({
    type: "scheme",
    value: e.value
  })]
}), Fl = class extends ae {
  constructor() {
    super("a:avLst");
  }
}, Dl = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { prst: "prst" });
  }
}, Bl = class extends ae {
  constructor() {
    super("a:prstGeom"), this.root.push(new Dl({ prst: "rect" })), this.root.push(new Fl());
  }
}, Ll = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { bwMode: "bwMode" });
  }
}, ra = class extends ae {
  constructor({ element: e, outline: t, solidFill: r, transform: n }) {
    super(`${e}:spPr`), Y(this, "form", void 0), this.root.push(new Ll({ bwMode: "auto" })), this.form = new kl(n), this.root.push(this.form), this.root.push(new Bl()), r ? this.root.push(zr(r)) : t && this.root.push(ta()), t && this.root.push(Pl(t));
  }
}, Pn = (e) => new se({
  name: "wps:wsp",
  children: [
    _l(e.nonVisualProperties),
    new ra({
      element: "wps",
      transform: e.transformation,
      outline: e.outline,
      solidFill: e.solidFill
    }),
    El(e.children),
    bl(e.bodyProperties)
  ]
}), Yt = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { uri: "uri" });
  }
}, Ml = (e) => new se({
  name: "asvg:svgBlip",
  attributes: {
    asvg: {
      key: "xmlns:asvg",
      value: "http://schemas.microsoft.com/office/drawing/2016/SVG/main"
    },
    embed: {
      key: "r:embed",
      value: `rId{${e.fileName}}`
    }
  }
}), Ul = (e) => new se({
  name: "a:ext",
  attributes: { uri: {
    key: "uri",
    value: "{96DAC541-7B7A-43D3-8B79-37D633B846F1}"
  } },
  children: [Ml(e)]
}), Wl = (e) => new se({
  name: "a:extLst",
  children: [Ul(e)]
}), jl = (e) => new se({
  name: "a:blip",
  attributes: {
    embed: {
      key: "r:embed",
      value: `rId{${e.type === "svg" ? e.fallback.fileName : e.fileName}}`
    },
    cstate: {
      key: "cstate",
      value: "none"
    }
  },
  children: e.type === "svg" ? [Wl(e)] : []
}), zl = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      left: "l",
      top: "t",
      right: "r",
      bottom: "b"
    });
  }
}, Jt = (e, t) => {
  if (e !== void 0) {
    if (!(e >= 0 && e <= 100)) throw new Error(`Invalid crop ${t} ${e}. Expected a number from 0 to 100`);
    return Math.round(e * 1e3);
  }
}, Hl = class extends ae {
  constructor(e) {
    super("a:srcRect"), e && this.root.push(new zl({
      left: Jt(e.left, "left"),
      top: Jt(e.top, "top"),
      right: Jt(e.right, "right"),
      bottom: Jt(e.bottom, "bottom")
    }));
  }
}, $l = class extends ae {
  constructor() {
    super("a:fillRect");
  }
}, Gl = class extends ae {
  constructor() {
    super("a:stretch"), this.root.push(new $l());
  }
}, Kl = class extends ae {
  constructor(e, t) {
    super("pic:blipFill"), this.root.push(jl(e)), this.root.push(new Hl(t)), this.root.push(new Gl());
  }
}, Vl = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      noChangeAspect: "noChangeAspect",
      noChangeArrowheads: "noChangeArrowheads"
    });
  }
}, ql = class extends ae {
  constructor() {
    super("a:picLocks"), this.root.push(new Vl({
      noChangeAspect: 1,
      noChangeArrowheads: 1
    }));
  }
}, Xl = class extends ae {
  constructor() {
    super("pic:cNvPicPr"), this.root.push(new ql());
  }
}, Zl = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      id: "id",
      name: "name",
      descr: "descr"
    });
  }
}, Yl = class extends ae {
  constructor() {
    super("pic:cNvPr"), this.root.push(new Zl({
      id: 0,
      name: "",
      descr: ""
    }));
  }
  prepForXml(e) {
    for (let r = e.stack.length - 1; r >= 0; r--) {
      const n = e.stack[r];
      if (n instanceof mr) {
        this.root.push(n.createDrawingClick(e, !1));
        break;
      }
    }
    const t = super.prepForXml(e);
    return this.root.splice(1), t;
  }
}, Jl = class extends ae {
  constructor() {
    super("pic:nvPicPr"), this.root.push(new Yl()), this.root.push(new Xl());
  }
}, Ql = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { xmlns: "xmlns:pic" });
  }
}, Fn = class extends ae {
  constructor({ mediaData: e, transform: t, outline: r, solidFill: n, crop: s }) {
    super("pic:pic"), this.root.push(new Ql({ xmlns: "http://schemas.openxmlformats.org/drawingml/2006/picture" })), this.root.push(new Jl()), this.root.push(new Kl(e, s)), this.root.push(new ra({
      element: "pic",
      transform: t,
      outline: r,
      solidFill: n
    }));
  }
}, eu = (e) => {
  var t, r, n, s;
  return new se({
    name: "a:xfrm",
    attributes: {
      flipVertical: {
        key: "flipV",
        value: (t = e.flip) === null || t === void 0 ? void 0 : t.vertical
      },
      flipHorizontal: {
        key: "flipH",
        value: (r = e.flip) === null || r === void 0 ? void 0 : r.horizontal
      },
      rotation: {
        key: "rot",
        value: e.rotation
      }
    },
    children: [
      new ea((n = e.offset) === null || n === void 0 || (n = n.emus) === null || n === void 0 ? void 0 : n.x, (s = e.offset) === null || s === void 0 || (s = s.emus) === null || s === void 0 ? void 0 : s.y),
      new Qi(e.emus.x, e.emus.y),
      new se({
        name: "a:chOff",
        attributes: {
          x: {
            key: "x",
            value: 0
          },
          y: {
            key: "y",
            value: 0
          }
        }
      }),
      new se({
        name: "a:chExt",
        attributes: {
          x: {
            key: "cx",
            value: e.emus.x
          },
          y: {
            key: "cy",
            value: e.emus.y
          }
        }
      })
    ]
  });
}, tu = () => new se({ name: "wpg:cNvGrpSpPr" }), ru = (e) => new se({
  name: "wpg:wgp",
  children: [
    tu(),
    new se({
      name: "wpg:grpSpPr",
      children: [eu(e.transformation)]
    }),
    ...e.children
  ]
}), nu = class extends ae {
  constructor({ mediaData: e, transform: t, outline: r, solidFill: n, crop: s }) {
    if (super("a:graphicData"), e.type === "graphic")
      this.root.push(new Yt({ uri: e.uri })), this.root.push(e.content);
    else if (e.type === "wps") {
      this.root.push(new Yt({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape" }));
      const i = Pn(fe(fe({}, e.data), {}, {
        transformation: t,
        outline: r,
        solidFill: n
      }));
      this.root.push(i);
    } else if (e.type === "wpg") {
      this.root.push(new Yt({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" }));
      const i = ru({
        children: e.children.map((u) => u.type === "wps" ? Pn(fe(fe({}, u.data), {}, {
          transformation: u.transformation,
          outline: u.outline,
          solidFill: u.solidFill
        })) : new Fn({
          mediaData: u,
          transform: u.transformation,
          outline: u.outline,
          solidFill: u.solidFill
        })),
        transformation: t
      });
      this.root.push(i);
    } else {
      this.root.push(new Yt({ uri: "http://schemas.openxmlformats.org/drawingml/2006/picture" }));
      const i = new Fn({
        mediaData: e,
        transform: t,
        outline: r,
        solidFill: n,
        crop: s
      });
      this.root.push(i);
    }
  }
}, iu = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { a: "xmlns:a" });
  }
}, na = class extends ae {
  constructor({ mediaData: e, transform: t, outline: r, solidFill: n, crop: s }) {
    super("a:graphic"), Y(this, "data", void 0), this.root.push(new iu({ a: "http://schemas.openxmlformats.org/drawingml/2006/main" })), this.data = new nu({
      mediaData: e,
      transform: t,
      outline: r,
      solidFill: n,
      crop: s
    }), this.root.push(this.data);
  }
}, Ct = {
  /** Text doesn't wrap around the drawing. It is drawn in front of or behind the text */
  NONE: 0,
  /** Text wraps around the drawing's box */
  SQUARE: 1,
  /** Text wraps closely around the drawing's outline */
  TIGHT: 2,
  /** Text sits above and below the drawing, not beside it */
  TOP_AND_BOTTOM: 3,
  /** Text wraps closely around the drawing's outline, and fills any open space inside it */
  THROUGH: 4
}, ia = {
  /** Text wraps on both sides of the drawing */
  BOTH_SIDES: "bothSides"
}, Dn = () => new se({ name: "wp:wrapNone" }), au = (e, t = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0
}) => new se({
  name: "wp:wrapSquare",
  attributes: {
    wrapText: {
      key: "wrapText",
      value: e.side || ia.BOTH_SIDES
    },
    distT: {
      key: "distT",
      value: t.top
    },
    distB: {
      key: "distB",
      value: t.bottom
    },
    distL: {
      key: "distL",
      value: t.left
    },
    distR: {
      key: "distR",
      value: t.right
    }
  }
}), Qt = 21600, Rt = (e, { x: t, y: r }) => new se({
  name: e,
  attributes: {
    x: {
      key: "x",
      value: t
    },
    y: {
      key: "y",
      value: r
    }
  }
}), su = () => new se({
  name: "wp:wrapPolygon",
  attributes: { edited: {
    key: "edited",
    value: !1
  } },
  children: [
    Rt("wp:start", {
      x: 0,
      y: 0
    }),
    Rt("wp:lineTo", {
      x: 0,
      y: Qt
    }),
    Rt("wp:lineTo", {
      x: Qt,
      y: Qt
    }),
    Rt("wp:lineTo", {
      x: Qt,
      y: 0
    }),
    Rt("wp:lineTo", {
      x: 0,
      y: 0
    })
  ]
}), aa = (e, t = {}, r) => {
  var n;
  return new se({
    name: e,
    attributes: {
      wrapText: {
        key: "wrapText",
        value: (n = r == null ? void 0 : r.side) !== null && n !== void 0 ? n : ia.BOTH_SIDES
      },
      distL: {
        key: "distL",
        value: t.left
      },
      distR: {
        key: "distR",
        value: t.right
      }
    },
    children: [su()]
  });
}, ou = (e, t) => aa("wp:wrapTight", e, t), lu = (e, t) => aa("wp:wrapThrough", e, t), uu = (e = {
  top: 0,
  bottom: 0
}) => new se({
  name: "wp:wrapTopAndBottom",
  attributes: {
    distT: {
      key: "distT",
      value: e.top
    },
    distB: {
      key: "distB",
      value: e.bottom
    }
  }
}), sa = {
  /** Target is external to the package (e.g., hyperlink to a URL) */
  EXTERNAL: "External"
}, cu = (e, t, r, n) => new se({
  name: "Relationship",
  attributes: {
    id: {
      key: "Id",
      value: e
    },
    type: {
      key: "Type",
      value: t
    },
    target: {
      key: "Target",
      value: r
    },
    targetMode: {
      key: "TargetMode",
      value: n
    }
  }
}), oa = (e, t) => new se({
  name: "a:hlinkClick",
  attributes: fe(fe({}, t ? { xmlns: {
    key: "xmlns:a",
    value: "http://schemas.openxmlformats.org/drawingml/2006/main"
  } } : {}), {}, { id: {
    key: "r:id",
    value: `rId${e}`
  } })
}), hu = "{C183D7F6-B498-43B3-948B-1728B52AA6E4}", fu = (e) => new se({
  name: "a:extLst",
  attributes: { namespace: {
    key: "xmlns:a",
    value: "http://schemas.openxmlformats.org/drawingml/2006/main"
  } },
  children: [new se({
    name: "a:ext",
    attributes: { uri: {
      key: "uri",
      value: hu
    } },
    children: [new se({
      name: "adec:decorative",
      attributes: {
        namespace: {
          key: "xmlns:adec",
          value: "http://schemas.microsoft.com/office/drawing/2017/decorative"
        },
        value: {
          key: "val",
          value: 1
        }
      }
    })]
  })]
}), la = class {
  constructor(e) {
    Y(this, "link", void 0), Y(this, "linkId", dn()), Y(this, "addedTo", /* @__PURE__ */ new WeakSet()), this.link = e;
  }
  createClick(e) {
    return oa(this.linkId, e);
  }
  addRelationship(e) {
    const t = e.viewWrapper.Relationships;
    this.addedTo.has(t) || (this.addedTo.add(t), t.addRelationship(this.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", this.link, sa.EXTERNAL));
  }
}, ua = class extends ae {
  constructor({ name: e, description: t, title: r, id: n } = {
    name: "",
    description: "",
    title: ""
  }, { link: s, decorative: i } = {}) {
    super("wp:docPr"), Y(this, "link", void 0), Y(this, "decorative", void 0);
    const u = {
      id: {
        key: "id",
        value: n ?? pl()
      },
      name: {
        key: "name",
        value: e
      }
    };
    t != null && (u.description = {
      key: "descr",
      value: t
    }), r != null && (u.title = {
      key: "title",
      value: r
    }), this.root.push(new Zr(u)), this.link = s === void 0 ? void 0 : new la(s), this.decorative = i;
  }
  prepForXml(e) {
    if (this.link)
      this.link.addRelationship(e), this.root.push(this.link.createClick(!0));
    else for (let r = e.stack.length - 1; r >= 0; r--) {
      const n = e.stack[r];
      if (n instanceof mr) {
        this.root.push(n.createDrawingClick(e, !0));
        break;
      }
    }
    this.decorative && this.root.push(fu());
    const t = super.prepForXml(e);
    return this.root.splice(1), t;
  }
}, ca = ({ top: e, right: t, bottom: r, left: n }) => new se({
  name: "wp:effectExtent",
  attributes: {
    top: {
      key: "t",
      value: e
    },
    right: {
      key: "r",
      value: t
    },
    bottom: {
      key: "b",
      value: r
    },
    left: {
      key: "l",
      value: n
    }
  }
}), _r = 2147483647, Bn = 9525, Ln = (e, t) => {
  if (t !== void 0 && t > _r) throw new Error(`Invalid drawing ${e} ${t} EMUs (${Math.round(t / Bn)} pixels). Word won't open a drawing with a ${e} over ${_r} EMUs (${Math.floor(_r / Bn)} pixels). Sizes such as an ImageRun's transformation are in pixels, not EMUs`);
  return t;
}, ha = ({ x: e, y: t }) => new se({
  name: "wp:extent",
  attributes: {
    x: {
      key: "cx",
      value: Ln("width", e)
    },
    y: {
      key: "cy",
      value: Ln("height", t)
    }
  }
}), du = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      xmlns: "xmlns:a",
      noChangeAspect: "noChangeAspect"
    });
  }
}, pu = class extends ae {
  constructor() {
    super("a:graphicFrameLocks"), this.root.push(new du({
      xmlns: "http://schemas.openxmlformats.org/drawingml/2006/main",
      noChangeAspect: 1
    }));
  }
}, fa = (e = !0) => new se({
  name: "wp:cNvGraphicFramePr",
  children: e ? [new pu()] : []
}), mu = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      distT: "distT",
      distB: "distB",
      distL: "distL",
      distR: "distR",
      allowOverlap: "allowOverlap",
      behindDoc: "behindDoc",
      layoutInCell: "layoutInCell",
      locked: "locked",
      relativeHeight: "relativeHeight",
      simplePos: "simplePos"
    });
  }
}, vu = class extends ae {
  constructor({ mediaData: e, transform: t, drawingOptions: r }) {
    var n;
    super("wp:anchor");
    const s = fe({
      allowOverlap: !0,
      behindDocument: !1,
      lockAnchor: !1,
      layoutInCell: !0,
      verticalPosition: {},
      horizontalPosition: {}
    }, r.floating);
    if (this.root.push(new mu({
      distT: s.margins && s.margins.top || 0,
      distB: s.margins && s.margins.bottom || 0,
      distL: s.margins && s.margins.left || 0,
      distR: s.margins && s.margins.right || 0,
      simplePos: "0",
      allowOverlap: s.allowOverlap === !0 ? "1" : "0",
      behindDoc: s.behindDocument === !0 ? "1" : "0",
      locked: s.lockAnchor === !0 ? "1" : "0",
      layoutInCell: s.layoutInCell === !0 ? "1" : "0",
      relativeHeight: s.zIndex ? s.zIndex : t.emus.y
    })), this.root.push(wl()), this.root.push(gl(s.horizontalPosition)), this.root.push(yl(s.verticalPosition)), this.root.push(ha({
      x: t.emus.x,
      y: t.emus.y
    })), this.root.push(ca((n = r.effectExtent) !== null && n !== void 0 ? n : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    })), r.floating !== void 0 && r.floating.wrap !== void 0) switch (r.floating.wrap.type) {
      case Ct.SQUARE:
        this.root.push(au(r.floating.wrap, r.floating.margins));
        break;
      case Ct.TIGHT:
        this.root.push(ou(r.floating.margins, r.floating.wrap));
        break;
      case Ct.THROUGH:
        this.root.push(lu(r.floating.margins, r.floating.wrap));
        break;
      case Ct.TOP_AND_BOTTOM:
        this.root.push(uu(r.floating.margins));
        break;
      case Ct.NONE:
      default:
        this.root.push(Dn());
    }
    else this.root.push(Dn());
    this.root.push(new ua(r.docProperties, {
      link: r.link,
      decorative: r.decorative
    })), this.root.push(fa(e.type !== "graphic" || e.lockAspectRatio !== !1)), this.root.push(new na({
      mediaData: e,
      transform: t,
      outline: r.outline,
      solidFill: r.solidFill,
      crop: r.crop
    }));
  }
}, wu = ({ mediaData: e, transform: t, docProperties: r, outline: n, solidFill: s, crop: i, effectExtent: u, link: a, decorative: c }) => {
  var d, y, b, S;
  return new se({
    name: "wp:inline",
    attributes: {
      distanceTop: {
        key: "distT",
        value: 0
      },
      distanceBottom: {
        key: "distB",
        value: 0
      },
      distanceLeft: {
        key: "distL",
        value: 0
      },
      distanceRight: {
        key: "distR",
        value: 0
      }
    },
    children: [
      ha({
        x: t.emus.x,
        y: t.emus.y
      }),
      ca(u ?? (n ? {
        top: ((d = n.width) !== null && d !== void 0 ? d : 9525) * 2,
        right: ((y = n.width) !== null && y !== void 0 ? y : 9525) * 2,
        bottom: ((b = n.width) !== null && b !== void 0 ? b : 9525) * 2,
        left: ((S = n.width) !== null && S !== void 0 ? S : 9525) * 2
      } : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      })),
      new ua(r, {
        link: a,
        decorative: c
      }),
      fa(e.type !== "graphic" || e.lockAspectRatio !== !1),
      new na({
        mediaData: e,
        transform: t,
        outline: n,
        solidFill: s,
        crop: i
      })
    ]
  });
}, gu = class extends ae {
  constructor(e, t = {}) {
    super("w:drawing"), t.floating ? this.root.push(new vu({
      mediaData: e,
      transform: e.transformation,
      drawingOptions: t
    })) : this.root.push(wu({
      mediaData: e,
      transform: e.transformation,
      docProperties: t.docProperties,
      outline: t.outline,
      solidFill: t.solidFill,
      crop: t.crop,
      effectExtent: t.effectExtent,
      link: t.link,
      decorative: t.decorative
    }));
  }
}, yu = (e) => {
  const t = e.indexOf(";base64,"), r = t === -1 ? 0 : t + 8;
  return new Uint8Array(atob(e.substring(r)).split("").map((n) => n.charCodeAt(0)));
}, bu = (e) => typeof e == "string" ? yu(e) : e, xr = (e, t) => ({
  data: bu(e.data),
  fileName: t,
  transformation: {
    pixels: {
      x: Math.round(e.transformation.width),
      y: Math.round(e.transformation.height)
    },
    emus: {
      x: Math.round(e.transformation.width * 9525),
      y: Math.round(e.transformation.height * 9525)
    },
    flip: e.transformation.flip,
    rotation: e.transformation.rotation ? e.transformation.rotation * 6e4 : void 0
  }
}), _u = ({ id: e, author: t, date: r }, n) => new se({
  name: "w:del",
  attributes: {
    id: {
      key: "w:id",
      value: e
    },
    author: {
      key: "w:author",
      value: t
    },
    date: {
      key: "w:date",
      value: r
    }
  },
  children: [n]
}), Mn = class extends ae {
  constructor(e) {
    var t;
    const r = `${On(e.data)}.${e.type}`, n = e.type === "svg" ? fe(fe({ type: e.type }, xr(e, r)), {}, { fallback: fe({ type: e.fallback.type }, xr(fe(fe({}, e.fallback), {}, { transformation: e.transformation }), `${On(e.fallback.data)}.${e.fallback.type}`)) }) : fe({ type: e.type }, xr(e, r)), s = new gu(n, {
      floating: e.floating,
      docProperties: e.altText,
      outline: e.outline,
      solidFill: e.solidFill,
      crop: e.crop,
      link: e.link,
      decorative: e.decorative
    }), i = new it(e.run), u = (t = e.insertion) !== null && t !== void 0 ? t : e.deletion, a = e.insertion ? "w:ins" : e.deletion ? "w:del" : "w:r";
    if (super(a), Y(this, "imageData", void 0), u) {
      this.root.push(new Oe({
        id: u.id,
        author: u.author,
        date: u.date
      }));
      const c = new se({
        name: "w:r",
        children: [i, s]
      });
      this.addChildElement(e.insertion && e.deletion ? _u(e.deletion, c) : c);
    } else
      this.root.push(i), this.root.push(s);
    this.imageData = n;
  }
  prepForXml(e) {
    return e.file.Media.addImage(this.imageData.fileName, this.imageData), this.imageData.type === "svg" && e.file.Media.addImage(this.imageData.fallback.fileName, this.imageData.fallback), super.prepForXml(e);
  }
}, xu = 32767, Eu = 780, Su = [
  [1e3, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"]
], Tu = (e) => e <= xu ? Su.reduce(({ rest: t, text: r }, [n, s]) => ({
  rest: t % n,
  text: r + s.repeat(Math.floor(t / n))
}), {
  rest: e,
  text: ""
}).text : void 0, Au = (e) => e === 0 ? "" : e <= Eu ? String.fromCharCode(65 + (e - 1) % 26).repeat(Math.ceil(e / 26)) : void 0, ku = (e) => {
  var t;
  return `${e}${e % 100 >= 11 && e % 100 <= 13 ? "th" : (t = [
    "th",
    "st",
    "nd",
    "rd"
  ][e % 10]) !== null && t !== void 0 ? t : "th"}`;
}, pn = (e) => {
  const t = e.charAt(0) !== e.charAt(0).toUpperCase(), r = (n) => (s) => {
    var i;
    return t ? (i = n(s)) === null || i === void 0 ? void 0 : i.toLowerCase() : n(s);
  };
  switch (e.toLowerCase()) {
    case "arabic":
      return String;
    case "roman":
      return r(Tu);
    case "alphabetic":
      return r(Au);
    case "ordinal":
      return (n) => n > 0 ? ku(n) : void 0;
    case "arabicdash":
      return (n) => `- ${n} -`;
    default:
      return;
  }
}, da = /* @__PURE__ */ new Set([
  "mergeformat",
  "charformat",
  "mergeformatinet"
]), pa = /* @__PURE__ */ new Set([
  "upper",
  "lower",
  "firstcap",
  "caps"
]), Cu = (e) => /^[#0,]*[#0][#0,]*$/.test(e), Ru = (e, t) => {
  const r = [...t].filter((i) => i === "0").length, n = r + [...t].filter((i) => i === "#").length, s = String(e).padStart(r, "0");
  if (!(s.length < n || r === 0 && e === 0))
    return t.includes(",") ? s.replace(/\B(?=(\d{3})+$)/g, ",") : s;
}, Iu = (e, t) => {
  switch (t) {
    case "upper":
      return e.toUpperCase();
    case "lower":
      return e.toLowerCase();
    case "firstcap":
      return e.charAt(0).toUpperCase() + e.slice(1);
    default:
      return e;
  }
}, Nu = (e) => {
  var t;
  const r = new RegExp("^\\s*(PAGEREF|NUMPAGES|SECTIONPAGES)\\b(.*)$", "is").exec(e), n = (r == null ? void 0 : r[1].toUpperCase()) === "PAGEREF" ? new RegExp('^\\s*("?)([^\\s"\\\\]+)\\1(.*)$', "s").exec(r[2]) : void 0;
  if (!r || r[1].toUpperCase() === "PAGEREF" && !n) return;
  const s = (t = (n ? n[3] : r[2]).match(/"[^"]*"|\S+/g)) !== null && t !== void 0 ? t : [];
  let i, u;
  const a = [];
  let c = !1, d = !0;
  for (let w = 0; w < s.length; w++) {
    const f = s[w], v = () => {
      var x;
      return (f.length > 2 ? f.slice(2) : (x = s[++w]) !== null && x !== void 0 ? x : "").replace(/^"(.*)"$/, "$1");
    };
    if (/^\\p$/i.test(f)) c = !0;
    else if (f.startsWith("\\#")) {
      var y;
      const x = v();
      d && (d = u === void 0 && Cu(x)), (y = u) !== null && y !== void 0 || (u = x);
    } else if (f.startsWith("\\*")) {
      const x = v(), k = x.toLowerCase();
      if (pa.has(k)) a.push(k);
      else if (x !== "" && !da.has(k)) {
        var b;
        d && (d = i === void 0 && pn(x) !== void 0), (b = i) !== null && b !== void 0 || (i = x);
      }
    }
  }
  const S = fe(fe(fe(fe({}, i === void 0 ? {} : { numberFormat: i }), u === void 0 ? {} : { picture: u }), a.length === 0 ? {} : { capitals: a[0] }), {}, { written: d && a.length <= 1 && a[0] !== "caps" && (i === void 0 || u === void 0) });
  return fe(n ? {
    type: "pageReference",
    bookmark: n[2],
    relative: c
  } : {
    type: "pageCount",
    scope: r[1].toUpperCase() === "NUMPAGES" ? "document" : "section"
  }, S);
}, Ou = (e) => new RegExp("^\\s*TOC\\b.*\\\\s\\b", "is").test(e), ma = (e, { enclosing: t, within: r, inTextBox: n }, { estimate: s, sectionPageCount: i, blank: u, relativeTo: a }) => {
  const c = Nu(e);
  if (c === void 0) return;
  const { bookmarks: d, pageCount: y, bookmarkPageNumbers: b } = s, { numberFormat: S, picture: w, capitals: f, written: v } = c, x = S !== void 0 || w !== void 0, k = (A) => A === void 0 ? void 0 : w === void 0 ? pn(S ?? "arabic")(A) : Ru(A, w), _ = c.type === "pageReference" && c.relative && r === "counted" && !n ? a == null ? void 0 : a(c.bookmark) : void 0;
  let T;
  return v ? c.type === "pageCount" ? T = k(c.scope === "document" ? y : i) : t.some(Ou) ? T = void 0 : x ? T = k(b == null ? void 0 : b.get(c.bookmark)) : T = c.relative ? _ : d.get(c.bookmark) : T = void 0, T === void 0 ? u ? "" : void 0 : Iu(T, f);
}, Pu = (e, t) => e === "mc:Fallback" || t === "fallback" ? "fallback" : e === "w:del" || e === "w:moveFrom" ? "deleted" : t, Wt = (e, t, r, n, s = "counted", i = !1) => {
  for (let d = 0; d < t.length; d++) {
    const y = t[d], b = e.nameOf(y);
    if (b === void 0) continue;
    const S = r[r.length - 1];
    if (b === "w:fldChar") {
      const w = e.attributeOf(y, "w:fldCharType");
      w === "begin" ? r.push({
        begin: y,
        instruction: "",
        inResult: !1
      }) : w === "separate" && S ? (e.writeClean(S.begin, S.instruction), S.inResult = !0, S.result = n.resultOf(S.instruction, {
        within: s,
        enclosing: r.slice(0, -1).map((f) => f.instruction),
        inTextBox: i
      }), S.result !== void 0 && (t.splice(d + 1, 0, e.textElement(S.result)), d++)) : w === "end" && r.pop();
    } else if (b === "w:instrText" && S && !S.inResult) S.instruction += e.textOf(y);
    else if ((b === "w:t" || b === "w:tab" || b === "w:br" || b === "w:cr") && (S == null ? void 0 : S.result) !== void 0)
      t.splice(d, 1), d--;
    else if (b === "w:fldSimple") {
      const w = n.resultOf(String(e.attributeOf(y, "w:instr")), {
        within: s,
        enclosing: r.map((f) => f.instruction),
        inTextBox: i
      });
      if (w === void 0) {
        var u;
        Wt(e, (u = e.contentOf(y)) !== null && u !== void 0 ? u : [], [], n, s, i);
      } else e.setSimpleFieldResult(y, w);
    } else {
      var a;
      if (b === "w:p") {
        var c;
        (c = n.beforeParagraph) === null || c === void 0 || c.call(n, y);
      }
      Wt(e, (a = e.contentOf(y)) !== null && a !== void 0 ? a : [], r, n, Pu(b, s), i || b === "w:txbxContent"), b === "w:p" && n.afterParagraph(y);
    }
  }
}, va = (e, t) => t.flatMap((r) => {
  var n;
  const s = e.nameOf(r);
  return s === void 0 ? [] : s === "w:sectPr" ? [r] : va(e, (n = e.contentOf(r)) !== null && n !== void 0 ? n : []);
}), Fu = (e, t) => {
  var r;
  return ((r = e.contentOf(t)) !== null && r !== void 0 ? r : []).some((n) => {
    var s;
    return e.nameOf(n) === "w:pPr" && ((s = e.contentOf(n)) !== null && s !== void 0 ? s : []).some((i) => e.nameOf(i) === "w:sectPr");
  });
}, Du = (e, t, r) => {
  const n = va(e, [t]).reduce((s, i) => {
    var u, a;
    const c = ((u = e.contentOf(i)) !== null && u !== void 0 ? u : []).flatMap((d) => {
      const y = e.nameOf(d);
      return y === "w:headerReference" || y === "w:footerReference" ? [[`${y} ${String(e.attributeOf(d, "w:type"))}`, String(e.attributeOf(d, "r:id"))]] : [];
    });
    return [...s, new Map([...(a = s[s.length - 1]) !== null && a !== void 0 ? a : [], ...c])];
  }, []).reduce((s, i, u) => {
    for (const c of i.values()) {
      var a;
      s.set(c, [...(a = s.get(c)) !== null && a !== void 0 ? a : [], r[u]]);
    }
    return s;
  }, /* @__PURE__ */ new Map());
  return new Map([...n].flatMap(([s, [i, ...u]]) => i !== void 0 && u.every((a) => a === i) ? [[s, i]] : []));
}, Bu = (e, t, r, { blank: n }) => {
  const { sectionPageCounts: s = [], relativePositions: i } = r;
  let u = 0;
  const a = /* @__PURE__ */ new Map(), c = (d) => {
    var y, b;
    const S = (y = a.get(d)) !== null && y !== void 0 ? y : 0;
    return a.set(d, S + 1), i == null || (b = i.get(d)) === null || b === void 0 ? void 0 : b[S];
  };
  return Wt(e, [t], [], {
    resultOf: (d, y) => ma(d, y, {
      estimate: r,
      sectionPageCount: s[u],
      blank: n,
      relativeTo: c
    }),
    afterParagraph: (d) => {
      u += Fu(e, d) ? 1 : 0;
    }
  }), Du(e, t, s);
}, Lu = (e, t, r, { blank: n, sectionPageCount: s, notes: i = !1 }) => {
  const u = (a) => {
    const c = r.bookmarks.get(a);
    return c === void 0 ? void 0 : `on page ${c}`;
  };
  Wt(e, [t], [], {
    resultOf: (a, c) => ma(a, c, fe({
      estimate: r,
      sectionPageCount: s,
      blank: n
    }, i ? { relativeTo: u } : {})),
    afterParagraph: () => {
    }
  });
}, Mu = (e, t, { beforeParagraph: r, resultOf: n }) => Wt(e, [t], [], {
  resultOf: (s, { within: i }) => n(s, i),
  beforeParagraph: r,
  afterParagraph: () => {
  }
}), Uu = class extends ae {
  constructor(e = {}) {
    super("w:instrText"), Y(this, "properties", void 0), this.properties = e, this.root.push(new Qe({ space: Je.PRESERVE }));
    let t = "TOC";
    if (this.properties.captionLabel && (t = `${t} \\a "${this.properties.captionLabel}"`), this.properties.entriesFromBookmark && (t = `${t} \\b "${this.properties.entriesFromBookmark}"`), this.properties.captionLabelIncludingNumbers && (t = `${t} \\c "${this.properties.captionLabelIncludingNumbers}"`), this.properties.sequenceAndPageNumbersSeparator && (t = `${t} \\d "${this.properties.sequenceAndPageNumbersSeparator}"`), this.properties.tcFieldIdentifier && (t = `${t} \\f "${this.properties.tcFieldIdentifier}"`), this.properties.hyperlink && (t = `${t} \\h`), this.properties.tcFieldLevelRange && (t = `${t} \\l "${this.properties.tcFieldLevelRange}"`), this.properties.pageNumbersEntryLevelsRange && (t = `${t} \\n "${this.properties.pageNumbersEntryLevelsRange}"`), this.properties.headingStyleRange && (t = `${t} \\o "${this.properties.headingStyleRange}"`), this.properties.entryAndPageNumberSeparator && (t = `${t} \\p "${this.properties.entryAndPageNumberSeparator}"`), this.properties.seqFieldIdentifierForPrefix && (t = `${t} \\s "${this.properties.seqFieldIdentifierForPrefix}"`), this.properties.stylesWithLevels && this.properties.stylesWithLevels.length) {
      const r = this.properties.stylesWithLevels.map((n) => `${n.styleName},${n.level}`).join(",");
      t = `${t} \\t "${r}"`;
    }
    this.properties.useAppliedParagraphOutlineLevel && (t = `${t} \\u`), this.properties.preserveTabInEntries && (t = `${t} \\w`), this.properties.preserveNewLineInEntries && (t = `${t} \\x`), this.properties.hideTabAndPageNumbersInWebView && (t = `${t} \\z`), this.root.push(t);
  }
}, Wu = class extends ae {
  constructor() {
    super("w:sdtContent");
  }
}, ju = (e) => e === void 0 ? zi() : Ot(e), wa = /* @__PURE__ */ new WeakMap(), zu = class {
  constructor() {
    Y(this, "ids", []);
  }
  get(e) {
    var t, r;
    return (r = (t = this.ids)[e]) !== null && r !== void 0 || (t[e] = qi()), this.ids[e];
  }
}, He = (e) => typeof e == "object" && e !== null ? Object.keys(e)[0] : void 0, $e = (e) => {
  const t = He(e), r = t === void 0 ? void 0 : e[t];
  return Array.isArray(r) ? r : r === void 0 ? [] : [r];
}, De = (e, t) => $e(e).find((r) => He(r) === t), Pe = (e, t) => {
  var r;
  return (r = De(e, "_attr")) === null || r === void 0 || (r = r._attr) === null || r === void 0 ? void 0 : r[t];
}, mn = (e, t) => {
  const r = Pe(e, t);
  return r === void 0 ? void 0 : Number(r);
}, Hu = /* @__PURE__ */ new Set([
  "w:tbl",
  "w:tr",
  "w:tc",
  "w:sdt",
  "w:sdtContent",
  "w:customXml"
]), ga = (e) => e.flatMap((t) => {
  const r = He(t);
  return r === "w:p" || wa.has(t) ? [t] : r !== void 0 && Hu.has(r) ? ga($e(t)) : [];
}), $u = /* @__PURE__ */ new Set([
  "w:r",
  "w:hyperlink",
  "w:ins",
  "w:moveTo",
  "w:smartTag",
  "w:customXml",
  "w:sdt",
  "w:sdtContent",
  "w:fldSimple",
  "w:dir",
  "w:bdo"
]), Gu = (e) => {
  switch (He(e)) {
    case "w:t":
      return $e(e).filter((t) => typeof t == "string").join("");
    case "w:tab":
      return "	";
    case "w:br":
      return [void 0, "textWrapping"].includes(Pe(e, "w:type")) ? `
` : "";
    case "w:cr":
      return `
`;
    case "w:noBreakHyphen":
      return "-";
    default:
      return "";
  }
}, Ku = (e) => {
  const t = [], r = (n) => {
    const s = He(n);
    if (s !== void 0 && $u.has(s)) return $e(n).map(r).join("");
    if (s === "w:fldChar") {
      const i = Pe(n, "w:fldCharType");
      return i === "begin" ? t.push(!1) : i === "separate" ? t[t.length - 1] = !0 : t.pop(), "";
    }
    return t.every(Boolean) ? Gu(n) : "";
  };
  return $e(e).map(r).join("");
}, ya = (e) => {
  const t = He(e);
  return t === "w:bookmarkStart" ? [{
    start: !0,
    id: Pe(e, "w:id"),
    name: Pe(e, "w:name")
  }] : t === "w:bookmarkEnd" ? [{
    start: !1,
    id: Pe(e, "w:id")
  }] : t === void 0 || t === "_attr" ? [] : $e(e).flatMap(ya);
}, Vu = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.map((r) => {
    const n = ya(r), s = /* @__PURE__ */ new Set([...t.values(), ...n.flatMap((i) => i.start ? [i.name] : [])]);
    for (const i of n) i.start ? t.set(i.id, i.name) : t.delete(i.id);
    return s;
  });
}, qu = (e, t) => {
  const r = t ? Vu(e) : [];
  return e.map((n, s) => {
    var i;
    const u = De(n, "w:pPr");
    return {
      element: n,
      styleId: Pe(De(u, "w:pStyle"), "w:val"),
      outlineLevel: mn(De(u, "w:outlineLvl"), "w:val"),
      text: Ku(n),
      bookmarks: (i = r[s]) !== null && i !== void 0 ? i : /* @__PURE__ */ new Set()
    };
  });
}, ba = (e) => {
  var t;
  const r = (t = e.file) === null || t === void 0 || (t = t.Styles) === null || t === void 0 ? void 0 : t.prepForXml(e);
  return new Map($e(r).filter((n) => He(n) === "w:style" && ["paragraph", void 0].includes(Pe(n, "w:type"))).map((n) => [Pe(n, "w:styleId"), {
    name: Pe(De(n, "w:name"), "w:val"),
    basedOn: Pe(De(n, "w:basedOn"), "w:val"),
    outlineLevel: mn(De(De(n, "w:pPr"), "w:outlineLvl"), "w:val")
  }]));
}, _a = (e) => {
  const t = /^\s*(\d+)\s*-\s*(\d+)\s*$/.exec(e);
  return t ? [Number(t[1]), Number(t[2])] : void 0;
}, Hr = (e, [t, r]) => e >= t && e <= r, vn = (e, t) => {
  var r, n;
  if (e === void 0) return;
  const s = /^heading ?([1-9])$/i.exec((r = (n = t.get(e)) === null || n === void 0 ? void 0 : n.name) !== null && r !== void 0 ? r : e);
  return s ? Number(s[1]) : void 0;
}, xa = (e, t, r = 0) => {
  var n;
  if (e === void 0 || r > t.size) return;
  const s = t.get(e), i = vn(e, t);
  return (n = s == null ? void 0 : s.outlineLevel) !== null && n !== void 0 ? n : i === void 0 ? xa(s == null ? void 0 : s.basedOn, t, r + 1) : i - 1;
}, Xu = (e) => {
  const t = ba(e);
  return (r) => {
    const n = De(r, "w:pPr"), s = Pe(De(n, "w:pStyle"), "w:val"), i = vn(s, t), u = Ea({
      styleId: s,
      outlineLevel: mn(De(n, "w:outlineLvl"), "w:val")
    }, t), a = u === void 0 || u >= 9 ? void 0 : u + 1;
    return i !== void 0 && (a === void 0 || a === i) ? i : a === void 0 ? void 0 : "unclear";
  };
}, Ea = (e, t) => {
  var r;
  return (r = e.outlineLevel) !== null && r !== void 0 ? r : xa(e.styleId, t);
}, Zu = (e, t, r) => {
  var n;
  const { entriesFromBookmark: s, headingStyleRange: i, stylesWithLevels: u = [], useAppliedParagraphOutlineLevel: a } = e;
  if (t.text.trim() === "" || s && !t.bookmarks.has(s)) return;
  const c = [t.styleId, t.styleId === void 0 || (n = r.get(t.styleId)) === null || n === void 0 ? void 0 : n.name].filter((f) => f !== void 0).map((f) => f.toLowerCase()), d = u.find((f) => c.includes(f.styleName.toLowerCase()));
  if (d) return d.level;
  const y = !!i || u.length > 0 || !!a || !!e.tcFieldIdentifier || !!e.tcFieldLevelRange || !!e.captionLabel || !!e.captionLabelIncludingNumbers, b = i ? _a(i) : y ? void 0 : [1, 9], S = vn(t.styleId, r);
  if (b && S !== void 0 && Hr(S, b)) return S;
  const w = a ? Ea(t, r) : void 0;
  return w !== void 0 && Hr(w + 1, b ?? [1, 9]) ? w + 1 : void 0;
}, Yu = (e, t) => {
  const r = t.preserveTabInEntries ? e : e.replace(/\t/g, " ");
  return (t.preserveNewLineInEntries ? r.split(`
`) : [r.replace(/\n/g, " ")]).map((n, s) => new ut({
    break: s > 0 ? 1 : void 0,
    children: n.split("	").flatMap((i, u) => [...u > 0 ? [new Aa()] : [], ...i === "" ? [] : [i]])
  }));
}, Ju = (e, t) => {
  var r;
  const n = (r = [...t].find(([, i]) => {
    var u;
    return ((u = i.name) === null || u === void 0 ? void 0 : u.toLowerCase()) === `toc ${e}`;
  })) === null || r === void 0 ? void 0 : r[0], s = n ?? `TOC${e}`;
  return n !== void 0 || t.has(s) || e === 1 ? { id: s } : {
    id: s,
    indent: (e - 1) * 220
  };
}, Qu = ({ properties: e, beginDirty: t, textWidth: r }, n, s, i) => {
  var u;
  const a = e.pageNumbersEntryLevelsRange ? (u = _a(e.pageNumbersEntryLevelsRange)) !== null && u !== void 0 ? u : [1, 9] : void 0, c = new Wu();
  return n.forEach((d, y) => {
    const b = a === void 0 || !Hr(d.level, a), S = [...Yu(d.title, e), ...b ? [new ut({ children: [e.entryAndPageNumberSeparator || new Aa()] }), new Lc(d.bookmark, { hyperlink: e.hyperlink })] : []], w = Ju(d.level, s);
    c.addChildElement(new be({
      style: w.id,
      indent: w.indent === void 0 ? void 0 : { left: w.indent },
      tabStops: [{
        type: "right",
        position: r,
        leader: "dot"
      }],
      children: [...y === 0 ? [new et({ children: [
        ju(t),
        new Uu(e),
        pt()
      ] })] : [], ...e.hyperlink ? [new Ic({
        anchor: d.bookmark,
        children: S
      })] : S]
    }));
  }), c.addChildElement(new be({ children: [new et({ children: [mt()] })] })), c.prepForXml(i);
}, ec = (e, t, r, n) => {
  const s = $e(e), i = s.findIndex((u) => He(u) === "w:pPr") + 1;
  e["w:p"] = [
    ...s.slice(0, i),
    new Ra(t, r).prepForXml(n),
    ...s.slice(i),
    new Ia(r).prepForXml(n)
  ];
}, tc = (e, t, r) => {
  const n = ga($e(e)), s = n.flatMap((c) => {
    const d = wa.get(c);
    return d ? [[c, d]] : [];
  });
  if (s.length === 0) return;
  const i = ba(t), u = s.some(([, { properties: c }]) => !!c.entriesFromBookmark), a = qu(n.filter((c) => He(c) === "w:p"), u).map((c) => ({
    paragraph: c,
    levels: s.map(([, { properties: d }]) => Zu(d, c, i))
  })).filter(({ levels: c }) => c.some((d) => d !== void 0)).map((c, d) => fe(fe({}, c), {}, { id: r.get(d) }));
  for (const { paragraph: c, id: d } of a) ec(c.element, `_Toc${d}`, d, t);
  s.forEach(([c, d], y) => {
    const b = a.flatMap(({ paragraph: S, levels: w, id: f }) => {
      const v = w[y];
      return v === void 0 ? [] : [{
        title: S.text,
        level: v,
        bookmark: `_Toc${f}`
      }];
    });
    b.length !== 0 && (c["w:sdt"] = $e(c).map((S) => He(S) === "w:sdtContent" ? Qu(d, b, i, t) : S));
  });
}, rc = new RegExp("^\\p{L}[\\p{L}\\p{N}_]*$", "u"), nc = (e) => {
  var t, r;
  let n, s = !1, i, u = !1, a = !1;
  for (let b = 0; b < e.length; b++) {
    var c, d;
    const S = e[b], w = (c = e[b + 1]) !== null && c !== void 0 ? c : "";
    let f;
    if (b === 0 && !S.startsWith("\\")) f = { type: "bookmark" };
    else if (S === "\\c" || S === "\\n") f = { type: S === "\\c" ? "repeat" : "next" };
    else if ((S === "\\r" || S === "\\s") && /^\d+$/.test(w))
      b++, f = S === "\\r" ? {
        type: "reset",
        to: Number(w)
      } : {
        type: "heading",
        level: Number(w)
      };
    else if (S === "\\h") s = !0;
    else if (S === "\\#" && b + 1 < e.length)
      b++, a = !0;
    else if (S === "\\*" && b + 1 < e.length) {
      const v = e[++b];
      if (pa.has(v.toLowerCase())) u = !0;
      else if (!da.has(v.toLowerCase())) {
        if (i !== void 0) return;
        i = v;
      }
    } else return;
    if (f && n) return;
    n = (d = f) !== null && d !== void 0 ? d : n;
  }
  if ((n == null ? void 0 : n.type) === "bookmark" && e.length > 1) return;
  const y = !a && !(u && i !== void 0 && i.toLowerCase() !== "arabic");
  return {
    step: (t = n) !== null && t !== void 0 ? t : { type: "next" },
    hidden: s && i === void 0,
    format: y ? (r = i) !== null && r !== void 0 ? r : "ARABIC" : ""
  };
}, wn = (e) => {
  var t;
  const r = new RegExp("^\\s*SEQ\\b(.*)$", "is").exec(e);
  if (!r) return;
  const [n, ...s] = (t = r[1].match(/"[^"]*"|\S+/g)) !== null && t !== void 0 ? t : [];
  if (n === void 0) return {};
  const i = n.replace(/^"(.*)"$/, "$1");
  return rc.test(i) ? {
    identifier: i,
    sequence: nc(s)
  } : { identifier: i };
}, ic = (e) => wn(e) !== void 0, $r = (e) => typeof e != "object" || e === null ? [] : Array.isArray(e) ? e.flatMap($r) : Object.entries(e).flatMap(([t, r]) => [...(t === "w:instrText" && Array.isArray(r) ? r : t === "_attr" ? [r["w:instr"]] : []).flatMap((n) => {
  const s = typeof n == "string" ? wn(n) : void 0;
  return (s == null ? void 0 : s.identifier) === void 0 ? [] : [s.identifier.toLowerCase()];
}), ...$r(r)]), ac = (e) => {
  var t;
  const r = (t = e.file) === null || t === void 0 ? void 0 : t.Comments;
  if (!r) return /* @__PURE__ */ new Set();
  const n = {
    View: r,
    Relationships: r.Relationships
  };
  return new Set($r(r.prepForXml(fe(fe({}, e), {}, {
    viewWrapper: n,
    stack: []
  }))));
}, sc = (e) => {
  const t = Xu(e), r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), s = [];
  let i = -1, u = -1, a;
  const c = (d, y) => {
    var b;
    const S = Math.max(-1, ...s.slice(1, y + 1).filter((v) => v !== void 0)), w = ((b = n.get(d)) !== null && b !== void 0 ? b : []).filter((v) => v.paragraph >= S), f = w.every(({ step: v }) => (v == null ? void 0 : v.type) === "next" || (v == null ? void 0 : v.type) === "heading" && v.level === y);
    if (!(i > S || !f))
      return w.length + 1;
  };
  return {
    startParagraph: (d) => {
      u++;
      const y = t(d);
      y === "unclear" ? i = u : y !== void 0 && (s[y] = u);
    },
    numberOf: (d, y) => {
      var b, S, w;
      const { identifier: f, sequence: v } = wn(d);
      if (f === void 0 || y === "fallback") return;
      (b = a) !== null && b !== void 0 || (a = ac(e));
      const x = f.toLowerCase();
      if ((v == null ? void 0 : v.step.type) === "bookmark" && y === "counted" && !a.has(x)) return;
      const k = r.has(x) ? r.get(x) : 0, _ = a.has(x) || y === "deleted" || v == null ? void 0 : v.step, T = (_ == null ? void 0 : _.type) === "reset" ? _.to : (_ == null ? void 0 : _.type) === "repeat" ? k : (_ == null ? void 0 : _.type) === "heading" ? c(x, _.level) : (_ == null ? void 0 : _.type) === "next" && k !== void 0 ? k + 1 : void 0;
      return r.set(x, T), n.set(x, [...(S = n.get(x)) !== null && S !== void 0 ? S : [], fe({ paragraph: u }, T === void 0 ? {} : { step: _ })]), T === void 0 || v === void 0 ? void 0 : v.hidden ? "" : (w = pn(v.format)) === null || w === void 0 ? void 0 : w(T);
    }
  };
}, Er = (e) => {
  const t = typeof e == "object" && e !== null && !Array.isArray(e) ? Object.keys(e)[0] : void 0;
  return t === "_attr" ? void 0 : t;
}, Un = (e) => ({ "w:t": [{ _attr: { "xml:space": "preserve" } }, e] }), pr = {
  nameOf: Er,
  contentOf: (e) => {
    const t = e[Er(e)];
    return Array.isArray(t) ? t : void 0;
  },
  attributeOf: (e, t) => {
    var r;
    const n = e[Er(e)], s = Array.isArray(n) ? n.find((i) => typeof i == "object" && i !== null && "_attr" in i) : n;
    return s == null || (r = s._attr) === null || r === void 0 ? void 0 : r[t];
  },
  textOf: (e) => pr.contentOf(e).filter((t) => typeof t == "string").join(""),
  textElement: Un,
  writeClean: (e) => {
    if (Fo(e)) {
      const t = e["w:fldChar"]._attr;
      e["w:fldChar"] = { _attr: Object.fromEntries(Object.entries(t).filter(([r]) => r !== "w:dirty")) };
    }
  },
  setSimpleFieldResult: (e, t) => {
    const r = e["w:fldSimple"];
    e["w:fldSimple"] = [...(Array.isArray(r) ? r : [r]).filter((n) => typeof n == "object" && n !== null && "_attr" in n), { "w:r": [Un(t)] }];
  }
}, Sa = /* @__PURE__ */ new WeakMap(), oc = (e, t) => {
  const { startParagraph: r, numberOf: n } = sc(t);
  Mu(pr, e, {
    beforeParagraph: (s) => r(s),
    resultOf: (s, i) => ic(s) ? n(s, i) : void 0
  });
}, lc = (e, t, r) => {
  const n = r(e, t), s = Bu(pr, e, n, { blank: !1 });
  t.file && Sa.set(t.file, {
    estimate: n,
    partPageCounts: s
  });
}, Vt = (e, t, r) => {
  const n = t.file && Sa.get(t.file);
  if (!e || !n) return;
  const s = r === void 0 ? void 0 : n.partPageCounts.get(`rId${r}`), i = "w:footnotes" in e || "w:endnotes" in e;
  Lu(pr, e, n.estimate, {
    blank: !1,
    sectionPageCount: s,
    notes: i
  });
}, uc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, Ce = class Ta extends ae {
  constructor() {
    super("Relationships"), this.root.push(new uc({ xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }));
  }
  /**
  * Creates a new relationship to another part in the package.
  *
  * @param id - Unique identifier for this relationship (will be prefixed with "rId")
  * @param type - Relationship type URI (e.g., image, header, hyperlink)
  * @param target - Path to the target part
  * @param targetMode - Optional mode indicating if target is external
  */
  addRelationship(t, r, n, s) {
    this.root.push(cu(`rId${t}`, r, n, s));
  }
  /**
  * Creates a copy of the relationships given. Relationships added to the copy aren't added to them, so the compiler
  * adds the ones it writes for a part, such as to its images, to a copy, and packing a document again doesn't add
  * them a second time.
  *
  * Static, as `IContext` is public and has `Relationships`, so a new instance member would change the public API.
  *
  * @param relationships - The relationships to copy
  */
  static copy(t) {
    const r = new Ta();
    return r.root.push(...t.root.slice(1)), r;
  }
  /**
  * Gets the count of relationships in this collection.
  * Excludes the attributes element from the count.
  */
  get RelationshipCount() {
    return this.root.length - 1;
  }
}, cc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      id: "w:id",
      initials: "w:initials",
      author: "w:author",
      date: "w:date"
    });
  }
}, hc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      "xmlns:wpc": "xmlns:wpc",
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
      "xmlns:wps": "xmlns:wps",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
}, Wn = class extends ae {
  constructor({ id: e, initials: t, author: r, date: n = /* @__PURE__ */ new Date(), children: s }, i) {
    super("w:comment"), Y(this, "paraId", void 0), this.paraId = i, this.root.push(new cc({
      id: e,
      initials: t,
      author: r,
      date: n.toISOString()
    }));
    for (const u of s) this.root.push(u);
  }
  /**
  * Serializes this comment to XML, injecting w14:paraId and w14:textId into the last
  * paragraph when threading is active. These attributes link the comment to its
  * corresponding w15:commentEx entry in commentsExtended.xml.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    if (!t || !this.paraId) return t;
    const r = t["w:comment"];
    if (!Array.isArray(r)) return t;
    for (let n = r.length - 1; n >= 0; n--) {
      const s = r[n];
      if (s && typeof s == "object" && "w:p" in s) {
        const i = s["w:p"];
        Array.isArray(i) && i.unshift({ _attr: {
          "w14:paraId": this.paraId,
          "w14:textId": this.paraId
        } });
        break;
      }
    }
    return t;
  }
}, fc = (e) => (e + 1).toString(16).toUpperCase().padStart(8, "0"), dc = class extends ae {
  constructor({ children: e }) {
    super("w:comments"), Y(this, "relationships", void 0), Y(this, "threadData", void 0), Y(this, "commentIdsData", void 0), Y(this, "isEmpty", void 0), this.isEmpty = e.length === 0, this.root.push(new hc({
      "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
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
      "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      "mc:Ignorable": "w14 w15 wp14"
    }));
    const t = e.some((n) => n.parentId !== void 0), r = e.some((n) => n.durableId !== void 0);
    if (t || r) {
      const n = new Map(e.map((s) => [s.id, fc(s.id)]));
      for (const s of e) this.root.push(new Wn(s, n.get(s.id)));
      t && (this.threadData = e.map((s) => ({
        paraId: n.get(s.id),
        parentParaId: s.parentId !== void 0 ? n.get(s.parentId) : void 0,
        done: s.resolved
      }))), r && (this.commentIdsData = e.map((s) => {
        var i;
        return {
          paraId: n.get(s.id),
          durableId: (i = s.durableId) !== null && i !== void 0 ? i : n.get(s.id)
        };
      }));
    } else for (const n of e) this.root.push(new Wn(n));
    this.relationships = new Ce();
  }
  get Relationships() {
    return this.relationships;
  }
  /** Thread data for commentsExtended.xml, or undefined when no comments use parentId. */
  get ThreadData() {
    return this.threadData;
  }
  /** Comment id data for commentsIds.xml, or undefined when no comments carry a durableId. */
  get CommentIdsData() {
    return this.commentIdsData;
  }
  /** Whether there are no comments, in which case the document has no comments.xml part. */
  get IsEmpty() {
    return this.isEmpty;
  }
  /**
  * Formats the comments, with the page numbers worked out for their document written into their fields, when the
  * document's body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return Vt(t, e), t;
  }
}, pc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      "xmlns:wpc": "xmlns:wpc",
      "xmlns:mc": "xmlns:mc",
      "xmlns:w15": "xmlns:w15",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
}, mc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      paraId: "w15:paraId",
      paraIdParent: "w15:paraIdParent",
      done: "w15:done"
    });
  }
}, vc = class extends ae {
  constructor(e) {
    super("w15:commentEx"), this.root.push(new mc({
      paraId: e.paraId,
      paraIdParent: e.parentParaId,
      done: e.done !== void 0 ? e.done ? "1" : "0" : void 0
    }));
  }
}, wc = class extends ae {
  constructor(e) {
    super("w15:commentsEx"), this.root.push(new pc({
      "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "mc:Ignorable": "w15"
    }));
    for (const t of e) this.root.push(new vc(t));
  }
}, gc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      paraId: "w16cid:paraId",
      durableId: "w16cid:durableId"
    });
  }
}, yc = class extends ae {
  constructor(e) {
    super("w16cid:commentId"), this.root.push(new gc({
      paraId: e.paraId,
      durableId: e.durableId
    }));
  }
}, bc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      "xmlns:w16cid": "xmlns:w16cid",
      "xmlns:mc": "xmlns:mc",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
}, _c = class extends ae {
  constructor(e) {
    super("w16cid:commentsIds"), this.root.push(new bc({
      "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "mc:Ignorable": "w16cid"
    }));
    for (const t of e) this.root.push(new yc(t));
  }
}, xc = class extends Di {
  constructor() {
    super("w:endnoteRef");
  }
}, Aa = class extends Di {
  constructor() {
    super("w:tab");
  }
}, Ec = class extends ae {
  constructor() {
    super("w:pageBreakBefore");
  }
}, gt = {
  /** Line spacing is automatically determined based on content */
  AUTO: "auto"
}, Sc = ({ after: e, before: t, line: r, lineRule: n, beforeAutoSpacing: s, afterAutoSpacing: i }) => new se({
  name: "w:spacing",
  attributes: {
    after: {
      key: "w:after",
      value: e
    },
    before: {
      key: "w:before",
      value: t
    },
    line: {
      key: "w:line",
      value: r
    },
    lineRule: {
      key: "w:lineRule",
      value: n
    },
    beforeAutoSpacing: {
      key: "w:beforeAutospacing",
      value: s
    },
    afterAutoSpacing: {
      key: "w:afterAutospacing",
      value: i
    }
  }
}), Sr = {
  /** Heading 1 style */
  HEADING_1: "Heading1",
  /** Heading 2 style */
  HEADING_2: "Heading2",
  /** Title style */
  TITLE: "Title"
}, Dt = (e) => new se({
  name: "w:pStyle",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), jn = {
  /** Left-aligned tab stop */
  LEFT: "left",
  /** Right-aligned tab stop */
  RIGHT: "right"
}, Tc = ({ type: e, position: t, leader: r }) => new se({
  name: "w:tab",
  attributes: {
    val: {
      key: "w:val",
      value: e
    },
    pos: {
      key: "w:pos",
      value: ze(t)
    },
    leader: {
      key: "w:leader",
      value: r
    }
  }
}), Ac = (e) => new se({
  name: "w:tabs",
  children: e.map((t) => Tc(t))
}), Tr = class extends ae {
  constructor(e, t) {
    super("w:numPr"), this.root.push(new kc(t)), this.root.push(new Cc(e));
  }
}, kc = class extends ae {
  constructor(e) {
    if (super("w:ilvl"), e > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new Ne({ val: e }));
  }
}, Cc = class extends ae {
  constructor(e) {
    super("w:numId"), this.root.push(new Ne({ val: typeof e == "string" ? `{${e}}` : e }));
  }
}, ka = class extends ae {
  constructor(...e) {
    super(...e), Y(
      this,
      /** Marker property identifying this as a FileChild */
      "fileChild",
      Symbol()
    );
  }
}, Rc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      id: "r:id",
      history: "w:history",
      anchor: "w:anchor"
    });
  }
}, mr = class extends ae {
  /**
  * @param children - Inline content of the hyperlink
  * @param relationshipId - Id of the external relationship, without the rId prefix
  * @param anchor - Bookmark name or external URL fragment
  * @param externalLink - The full address of an external hyperlink, so the relationship id is kept alongside its anchor
  */
  constructor(e, t, r, n) {
    super("w:hyperlink"), Y(this, "linkId", void 0), Y(this, "drawingLink", void 0), this.linkId = t, this.drawingLink = r && n !== void 0 ? new la(n) : void 0;
    const s = new Rc({
      history: 1,
      anchor: r || void 0,
      id: !r || n !== void 0 ? `rId${this.linkId}` : void 0
    });
    this.root.push(s), e.forEach((i) => {
      this.root.push(i);
    });
  }
  /**
  * Creates the `a:hlinkClick` of a picture in the hyperlink, which links to the same address.
  *
  * The hyperlink decides which relationship its pictures use, rather than the pictures reading `linkId`, because only it
  * knows whether that relationship has lost the fragment to `w:anchor`. The picture's relationship is added as the
  * picture is written, through the context's relationships, so it lands in the part the picture is in, both when
  * packing and when patching.
  *
  * @param context - The context the picture is written in, whose relationships get the picture's link if it has its own
  * @param declareNamespace - Declares the DrawingML namespace, for elements outside `a:graphic` such as `wp:docPr`
  */
  createDrawingClick(e, t) {
    return this.drawingLink ? (this.drawingLink.addRelationship(e), this.drawingLink.createClick(t)) : oa(this.linkId, t);
  }
}, Ic = class extends mr {
  constructor(e) {
    super(e.children, dn(), e.anchor);
  }
}, Nc = class extends ae {
  constructor(e) {
    super("w:externalHyperlink"), Y(this, "options", void 0), this.options = e;
  }
}, Oc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      id: "w:id",
      name: "w:name"
    });
  }
}, Pc = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { id: "w:id" });
  }
}, Fc = class Ca {
  constructor(t) {
    Y(this, "start", void 0), Y(this, "children", void 0), Y(this, "end", void 0);
    const r = qi();
    this.start = new Ra(t.id, r), this.children = t.children, this.end = new Ia(r);
  }
  /**
  * The components written in this bookmark's place: its start, its children and its end. A bookmark in its
  * children is written the same way, so one bookmark can hold another.
  *
  * @internal
  */
  get writtenAs() {
    return [
      this.start,
      ...this.children.flatMap((t) => t instanceof Ca ? t.writtenAs : [t]),
      this.end
    ];
  }
}, Ra = class extends ae {
  constructor(e, t) {
    super("w:bookmarkStart");
    const r = new Oc({
      name: e,
      id: t
    });
    this.root.push(r);
  }
}, Ia = class extends ae {
  constructor(e) {
    super("w:bookmarkEnd");
    const t = new Pc({ id: e });
    this.root.push(t);
  }
}, Dc = (e) => new se({
  name: "w:outlineLvl",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Bc = class extends ae {
  constructor(e, t = {}) {
    super("w:instrText"), this.root.push(new Qe({ space: Je.PRESERVE }));
    let r = `PAGEREF ${e}`;
    t.hyperlink && (r = `${r} \\h`), t.useRelativePosition && (r = `${r} \\p`), this.root.push(r);
  }
}, Lc = class extends et {
  constructor(e, t = {}) {
    super({ children: [
      zi(),
      new Bc(e, t),
      pt(),
      mt()
    ] });
  }
}, Mc = 255, Uc = (e) => {
  const t = e.indexOf("#"), r = e.length - t - 1;
  return t > 0 && r > 0 && r <= Mc ? {
    target: e.slice(0, t),
    anchor: e.slice(t + 1)
  } : { target: e };
}, er = ({ id: e, fontKey: t, subsetted: r }, n) => new se({
  name: n,
  attributes: fe({ id: {
    key: "r:id",
    value: e
  } }, t ? { fontKey: {
    key: "w:fontKey",
    value: `{${t.toUpperCase()}}`
  } } : {}),
  children: [...r ? [new ce("w:subsetted", r)] : []]
}), Wc = ({ name: e, altName: t, panose1: r, charset: n, family: s, notTrueType: i, pitch: u, sig: a, embedRegular: c, embedBold: d, embedItalic: y, embedBoldItalic: b }) => new se({
  name: "w:font",
  attributes: { name: {
    key: "w:name",
    value: e
  } },
  children: [
    ...t ? [At("w:altName", t)] : [],
    ...r ? [At("w:panose1", r)] : [],
    ...n ? [At("w:charset", n)] : [],
    At("w:family", s),
    ...i ? [new ce("w:notTrueType", i)] : [],
    At("w:pitch", u),
    ...a ? [new se({
      name: "w:sig",
      attributes: {
        usb0: {
          key: "w:usb0",
          value: a.usb0
        },
        usb1: {
          key: "w:usb1",
          value: a.usb1
        },
        usb2: {
          key: "w:usb2",
          value: a.usb2
        },
        usb3: {
          key: "w:usb3",
          value: a.usb3
        },
        csb0: {
          key: "w:csb0",
          value: a.csb0
        },
        csb1: {
          key: "w:csb1",
          value: a.csb1
        }
      }
    })] : [],
    ...c ? [er(c, "w:embedRegular")] : [],
    ...d ? [er(d, "w:embedBold")] : [],
    ...y ? [er(y, "w:embedItalic")] : [],
    ...b ? [er(b, "w:embedBoldItalic")] : []
  ]
}), jc = ({ name: e, characterSet: t, embedRegular: r, embedBold: n, embedItalic: s, embedBoldItalic: i }) => Wc({
  name: e,
  sig: {
    usb0: "E0002AFF",
    usb1: "C000247B",
    usb2: "00000009",
    usb3: "00000000",
    csb0: "000001FF",
    csb1: "00000000"
  },
  charset: t,
  family: "auto",
  pitch: "variable",
  embedRegular: r,
  embedBold: n,
  embedItalic: s,
  embedBoldItalic: i
}), zc = (e) => new se({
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
  children: e.map(jc)
}), Hc = [
  {
    option: "data",
    element: "embedRegular",
    bold: !1,
    italic: !1
  },
  {
    option: "bold",
    element: "embedBold",
    bold: !0,
    italic: !1
  },
  {
    option: "italic",
    element: "embedItalic",
    bold: !1,
    italic: !0
  },
  {
    option: "boldItalic",
    element: "embedBoldItalic",
    bold: !0,
    italic: !0
  }
], Na = class {
  constructor(e) {
    Y(this, "options", void 0), Y(this, "fontTable", void 0), Y(this, "relationships", void 0), Y(
      this,
      /** @deprecated Use `files`, which has the file and key of each face a font embeds, not only the regular face's key */
      "fontOptionsWithKey",
      []
    ), Y(
      this,
      /** The files of the faces the fonts embed, in order: the Nth is `fonts/font<N>.odttf`, with the relationship `rId<N>` */
      "files",
      []
    ), this.options = e;
    const t = e.map((r) => Hc.flatMap(({ option: n, element: s, bold: i, italic: u }) => {
      const a = r[n];
      return a ? [{
        element: s,
        file: {
          name: r.name,
          data: a,
          bold: i,
          italic: u,
          fontKey: vl()
        }
      }] : [];
    }));
    this.files = t.flatMap((r) => r.map(({ file: n }) => n)), this.fontOptionsWithKey = e.map((r, n) => fe(fe({}, r), {}, { fontKey: t[n][0].file.fontKey })), this.fontTable = zc(e.map((r, n) => fe({
      name: r.name,
      characterSet: r.characterSet
    }, Object.fromEntries(t[n].map(({ element: s, file: i }) => [s, {
      id: `rId${this.files.indexOf(i) + 1}`,
      fontKey: i.fontKey
    }]))))), this.relationships = new Ce();
    for (let r = 0; r < this.files.length; r++) this.relationships.addRelationship(r + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/font${r + 1}.odttf`);
  }
  get View() {
    return this.fontTable;
  }
  get Relationships() {
    return this.relationships;
  }
}, $c = () => new se({
  name: "w:wordWrap",
  attributes: { val: {
    key: "w:val",
    value: 0
  } }
}), Gc = (e) => {
  var t, r;
  return new se({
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
        value: (t = e.space) === null || t === void 0 ? void 0 : t.horizontal
      },
      spaceVertical: {
        key: "w:vSpace",
        value: (r = e.space) === null || r === void 0 ? void 0 : r.vertical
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
}, Kc = {
  left: "right",
  right: "left"
}, yt = class extends tt {
  /**
  * Creates paragraph properties.
  *
  * @param options - The paragraph formatting to emit
  * @param config - Controls how the element is assembled; see {@link IParagraphPropertiesConfig}
  */
  constructor(e, { implicitListParagraphStyle: t = !0 } = {}) {
    if (super("w:pPr", e == null ? void 0 : e.includeIfEmpty), Y(this, "numberingReferences", []), !e) return this;
    if (e.heading && this.push(Dt(e.heading)), t && (e.bullet && this.push(Dt("ListParagraph")), e.numbering && !e.numbering.custom && !e.style && !e.heading && this.push(Dt("ListParagraph"))), e.style && this.push(Dt(e.style)), e.keepNext !== void 0 && this.push(new ce("w:keepNext", e.keepNext)), e.keepLines !== void 0 && this.push(new ce("w:keepLines", e.keepLines)), e.pageBreakBefore && this.push(new Ec()), e.frame && this.push(Gc(e.frame)), e.widowControl !== void 0 && this.push(new ce("w:widowControl", e.widowControl)), e.bullet && this.push(new Tr(1, e.bullet.level)), e.numbering) {
      const { reference: n, instance: s = 0, level: i } = e.numbering, u = typeof n == "string" ? n : n.reference;
      this.numberingReferences.push({
        reference: u,
        instance: s,
        definition: typeof n == "string" ? void 0 : n
      }), this.push(new Tr(`${u}-${s}`, i));
    } else e.numbering === !1 && this.push(new Tr(0, 0));
    e.border && this.push(new Ro(e.border)), e.thematicBreak && this.push(new Io()), e.shading && this.push(fr(e.shading)), e.wordWrap && this.push($c()), e.overflowPunctuation && this.push(new ce("w:overflowPunct", e.overflowPunctuation));
    const r = [
      ...e.rightTabStop !== void 0 ? [{
        type: jn.RIGHT,
        position: e.rightTabStop
      }] : [],
      ...e.tabStops ? e.tabStops : [],
      ...e.leftTabStop !== void 0 ? [{
        type: jn.LEFT,
        position: e.leftTabStop
      }] : []
    ];
    r.length > 0 && this.push(Ac(r)), e.bidirectional !== void 0 && this.push(new ce("w:bidi", e.bidirectional)), e.spacing && this.push(Sc(e.spacing)), e.indent && this.push(No(e.indent)), e.contextualSpacing !== void 0 && this.push(new ce("w:contextualSpacing", e.contextualSpacing)), e.alignment && this.push(Bi(e.bidirectional && Kc[e.alignment] || e.alignment)), e.outlineLevel !== void 0 && this.push(Dc(e.outlineLevel)), e.suppressLineNumbers !== void 0 && this.push(new ce("w:suppressLineNumbers", e.suppressLineNumbers)), e.autoSpaceEastAsianText !== void 0 && this.push(new ce("w:autoSpaceDN", e.autoSpaceEastAsianText)), e.run && this.push(new Qo(e.run)), e.revision && this.push(new zn(e.revision));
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
  * Adds the section properties (`w:sectPr`) of the section this paragraph ends.
  *
  * They go after the paragraph's run properties and before its revision (`w:pPrChange`),
  * the order CT_PPr gives them.
  *
  * @param sectionProperties - The properties of the section the paragraph ends
  */
  addSectionProperties(e) {
    const t = this.root.findIndex((r) => r instanceof zn);
    if (t === -1) {
      this.root.push(e);
      return;
    }
    this.root.splice(t, 0, e);
  }
  /**
  * Removes the section properties added with {@link addSectionProperties}.
  *
  * @param sectionProperties - The properties of the section to remove
  */
  removeSectionProperties(e) {
    const t = this.root.indexOf(e);
    t !== -1 && this.root.splice(t, 1);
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
    if (!(e.viewWrapper instanceof Na)) for (const { reference: t, instance: r, definition: n } of this.numberingReferences) e.file.Numbering.createConcreteNumberingInstance(t, r, n);
    return super.prepForXml(e);
  }
}, zn = class extends ae {
  constructor(e) {
    super("w:pPrChange"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new yt(fe(fe({}, e), {}, { includeIfEmpty: !0 })));
  }
}, be = class extends ka {
  constructor(e) {
    if (super("w:p"), Y(this, "properties", void 0), typeof e == "string")
      return this.properties = new yt({}), this.root.push(this.properties), this.root.push(new ut(e)), this;
    if (this.properties = new yt(e), this.root.push(this.properties), e.text && this.root.push(new ut(e.text)), e.children) for (const t of e.children) {
      if (t instanceof Fc) {
        this.root.push(...t.writtenAs);
        continue;
      }
      this.root.push(t);
    }
  }
  prepForXml(e) {
    for (const t of this.root) if (t instanceof Nc) {
      const r = this.root.indexOf(t), { target: n, anchor: s } = Uc(t.options.link), i = new mr(t.options.children, dn(), s, t.options.link);
      e.viewWrapper.Relationships.addRelationship(i.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", n, sa.EXTERNAL), this.root[r] = i;
    }
    return super.prepForXml(e);
  }
  /**
  * Ends a section at this paragraph by adding the section's properties to the paragraph's properties,
  * as Word does with the last paragraph of each section but the last.
  *
  * The body adds them only while it is written and removes them afterwards with
  * {@link removeSectionProperties}, so the same paragraph can be used in other documents.
  *
  * @internal
  * @param sectionProperties - The properties of the section the paragraph ends
  */
  addSectionProperties(e) {
    this.properties.addSectionProperties(e);
  }
  /**
  * Removes the section properties added with {@link addSectionProperties}.
  *
  * @internal
  * @param sectionProperties - The properties of the section to remove
  */
  removeSectionProperties(e) {
    this.properties.removeSectionProperties(e);
  }
  addRunToFront(e) {
    return this.root.splice(1, 0, e), this;
  }
};
function Vc(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.includes(n)) continue;
    r[n] = e[n];
  }
  return r;
}
function qc(e, t) {
  if (e == null) return {};
  var r, n, s = Vc(e, t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (n = 0; n < i.length; n++) r = i[n], t.includes(r) || {}.propertyIsEnumerable.call(e, r) && (s[r] = e[r]);
  }
  return s;
}
var Xc = {
  TOP: "top",
  CENTER: "center",
  BOTTOM: "bottom"
};
fe(fe({}, Xc), {}, { BOTH: "both" });
var Oa = (e) => new se({
  name: "w:vAlign",
  attributes: { verticalAlign: {
    key: "w:val",
    value: e
  } }
}), Zc = ({ space: e, count: t, separate: r, equalWidth: n, children: s }) => new se({
  name: "w:cols",
  attributes: {
    space: {
      key: "w:space",
      value: e === void 0 ? void 0 : ke(e)
    },
    count: {
      key: "w:num",
      value: t === void 0 ? void 0 : Se(t)
    },
    separate: {
      key: "w:sep",
      value: r
    },
    equalWidth: {
      key: "w:equalWidth",
      value: n
    }
  },
  children: !n && s ? s : void 0
}), Yc = ({ type: e, linePitch: t, charSpace: r }) => new se({
  name: "w:docGrid",
  attributes: {
    type: {
      key: "w:type",
      value: e
    },
    linePitch: {
      key: "w:linePitch",
      value: Se(t)
    },
    charSpace: {
      key: "w:charSpace",
      value: r ? Se(r) : void 0
    }
  }
}), vt = {
  /** Specifies that this header or footer shall appear on every page in this section which is not overridden with a specific `even` or `first` page header/footer. In a section with all three types specified, this type shall be used on all odd numbered pages (counting from the `first` page in the section, not the section numbering). */
  DEFAULT: "default",
  /** Specifies that this header or footer shall appear on the first page in this section. The appearance of this header or footer is contingent on the setting of the `titlePg` element (§2.10.6). */
  FIRST: "first",
  /** Specifies that this header or footer shall appear on all even numbered pages in this section (counting from the first page in the section, not the section numbering). The appearance of this header or footer is contingent on the setting of the `evenAndOddHeaders` element (§2.10.1). */
  EVEN: "even"
}, Hn = {
  HEADER: "w:headerReference",
  FOOTER: "w:footerReference"
}, Ar = (e, t) => new se({
  name: e,
  attributes: {
    type: {
      key: "w:type",
      value: t.type || vt.DEFAULT
    },
    id: {
      key: "r:id",
      value: `rId${t.id}`
    }
  }
}), Jc = ({ countBy: e, start: t, restart: r, distance: n }) => new se({
  name: "w:lnNumType",
  attributes: {
    countBy: {
      key: "w:countBy",
      value: e === void 0 ? void 0 : Se(e)
    },
    start: {
      key: "w:start",
      value: t === void 0 ? void 0 : Se(t)
    },
    restart: {
      key: "w:restart",
      value: r
    },
    distance: {
      key: "w:distance",
      value: n === void 0 ? void 0 : ke(n)
    }
  }
}), Pa = ({ name: e, position: t, numberFormat: r, start: n, restart: s }) => new se({
  name: e,
  children: [
    ...t === void 0 ? [] : [new se({
      name: "w:pos",
      attributes: { val: {
        key: "w:val",
        value: t
      } }
    })],
    ...r ? [new se({
      name: "w:numFmt",
      attributes: {
        val: {
          key: "w:val",
          value: r.type
        },
        format: {
          key: "w:format",
          value: r.format
        }
      }
    })] : [],
    ...n === void 0 ? [] : [new se({
      name: "w:numStart",
      attributes: { val: {
        key: "w:val",
        value: Se(n)
      } }
    })],
    ...s === void 0 ? [] : [new se({
      name: "w:numRestart",
      attributes: { val: {
        key: "w:val",
        value: s
      } }
    })]
  ]
}), Qc = (e) => Pa(fe({ name: "w:footnotePr" }, e)), eh = (e) => Pa(fe({ name: "w:endnotePr" }, e)), $n = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      display: "w:display",
      offsetFrom: "w:offsetFrom",
      zOrder: "w:zOrder"
    });
  }
}, th = class extends tt {
  constructor(e) {
    if (super("w:pgBorders"), !e) return this;
    e.pageBorders ? this.root.push(new $n({
      display: e.pageBorders.display,
      offsetFrom: e.pageBorders.offsetFrom,
      zOrder: e.pageBorders.zOrder
    })) : this.root.push(new $n({})), e.pageBorderTop && this.root.push(_e("w:top", e.pageBorderTop)), e.pageBorderLeft && this.root.push(_e("w:left", e.pageBorderLeft)), e.pageBorderBottom && this.root.push(_e("w:bottom", e.pageBorderBottom)), e.pageBorderRight && this.root.push(_e("w:right", e.pageBorderRight));
  }
}, rh = (e, t, r, n, s, i, u) => new se({
  name: "w:pgMar",
  attributes: {
    top: {
      key: "w:top",
      value: ze(e)
    },
    right: {
      key: "w:right",
      value: ke(t)
    },
    bottom: {
      key: "w:bottom",
      value: ze(r)
    },
    left: {
      key: "w:left",
      value: ke(n)
    },
    header: {
      key: "w:header",
      value: ke(s)
    },
    footer: {
      key: "w:footer",
      value: ke(i)
    },
    gutter: {
      key: "w:gutter",
      value: ke(u)
    }
  }
}), nh = {
  /** En dash separator (–), written as `enDash` */
  EN_DASH: "endash"
}, ih = ({ start: e, formatType: t, separator: r, chapterHeadingLevel: n }) => new se({
  name: "w:pgNumType",
  attributes: {
    start: {
      key: "w:start",
      value: e === void 0 ? void 0 : Se(e)
    },
    formatType: {
      key: "w:fmt",
      value: t
    },
    separator: {
      key: "w:chapSep",
      value: r === nh.EN_DASH ? "enDash" : r
    },
    chapterHeadingLevel: {
      key: "w:chapStyle",
      value: n === void 0 ? void 0 : Se(n)
    }
  }
}), ir = {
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
}, ah = ({ width: e, height: t, orientation: r, code: n }) => {
  const s = ke(e), i = ke(t);
  return new se({
    name: "w:pgSz",
    attributes: {
      width: {
        key: "w:w",
        value: r === ir.LANDSCAPE ? i : s
      },
      height: {
        key: "w:h",
        value: r === ir.LANDSCAPE ? s : i
      },
      orientation: {
        key: "w:orient",
        value: r
      },
      code: {
        key: "w:code",
        value: n
      }
    }
  });
}, sh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { val: "w:val" });
  }
}, oh = class extends ae {
  constructor(e) {
    super("w:textDirection"), this.root.push(new sh({ val: e }));
  }
}, lh = (e) => new se({
  name: "w:type",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), We = {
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
}, tr = {
  /** Page width: 11906 twips (8.27 inches, 210mm) */
  WIDTH: 11906,
  /** Page height: 16838 twips (11.69 inches, 297mm) */
  HEIGHT: 16838,
  /** Page orientation: portrait */
  ORIENTATION: ir.PORTRAIT
}, Gr = class Fa extends ae {
  constructor({ page: { size: { width: t = tr.WIDTH, height: r = tr.HEIGHT, orientation: n = tr.ORIENTATION, code: s } = {}, margin: { top: i = We.TOP, right: u = We.RIGHT, bottom: a = We.BOTTOM, left: c = We.LEFT, header: d = We.HEADER, footer: y = We.FOOTER, gutter: b = We.GUTTER } = {}, pageNumbers: S = {}, borders: w, textDirection: f } = {}, grid: { linePitch: v = 360, charSpace: x, type: k } = {}, headerWrapperGroup: _ = {}, footerWrapperGroup: T = {}, lineNumbers: A, titlePage: E, verticalAlign: m, column: P, type: U, footnoteProperties: I, endnoteProperties: K, revision: ee } = {}) {
    super("w:sectPr"), Y(
      this,
      /**
      * Width, in twips, available to block-level content in this section.
      *
      * This is the page width (accounting for orientation) minus the left and right
      * margins and the gutter. When the section is laid out in several columns, it is
      * the width of a single column. Percentage table widths are resolved against it.
      */
      "availableTextWidth",
      void 0
    ), this.availableTextWidth = Fa.calculateAvailableTextWidth({
      pageWidth: n === ir.LANDSCAPE ? r : t,
      left: c,
      right: u,
      gutter: b,
      column: P
    }), this.addHeaderFooterGroup(Hn.HEADER, _), this.addHeaderFooterGroup(Hn.FOOTER, T), I && this.root.push(Qc(I)), K && this.root.push(eh(K)), U && this.root.push(lh(U)), this.root.push(ah({
      width: t,
      height: r,
      orientation: n,
      code: s
    })), this.root.push(rh(i, u, a, c, d, y, b)), w && this.root.push(new th(w)), A && this.root.push(Jc(A)), this.root.push(ih(S)), P && this.root.push(Zc(P)), m && this.root.push(Oa(m)), E !== void 0 && this.root.push(new ce("w:titlePg", E)), f && this.root.push(new oh(f)), this.root.push(Yc({
      linePitch: v,
      charSpace: x,
      type: k
    })), ee && this.root.push(new uh(ee));
  }
  /**
  * Width, in twips, available to block-level content (paragraphs and tables) in this section.
  *
  * Page width minus the left and right margins and the gutter, divided among the
  * section's columns when there is more than one. Tables use this to resolve
  * percentage widths into the absolute twip grid that Google Docs, Apple Pages and
  * other consumers lay tables out from.
  *
  * @example
  * ```typescript
  * // A4 portrait with 1 inch margins
  * new SectionProperties().AvailableTextWidth; // 11906 - 1440 - 1440 = 9026
  * ```
  */
  get AvailableTextWidth() {
    return this.availableTextWidth;
  }
  static calculateAvailableTextWidth({ pageWidth: t, left: r, right: n, gutter: s, column: i }) {
    var u, a;
    const c = ft(t) - ft(r) - ft(n) - ft(s), d = (u = i == null ? void 0 : i.count) !== null && u !== void 0 ? u : 1;
    return d <= 1 ? c : (c - ft((a = i == null ? void 0 : i.space) !== null && a !== void 0 ? a : 720) * (d - 1)) / d;
  }
  addHeaderFooterGroup(t, r) {
    r.default && this.root.push(Ar(t, {
      type: vt.DEFAULT,
      id: r.default.View.ReferenceId
    })), r.first && this.root.push(Ar(t, {
      type: vt.FIRST,
      id: r.first.View.ReferenceId
    })), r.even && this.root.push(Ar(t, {
      type: vt.EVEN,
      id: r.even.View.ReferenceId
    }));
  }
}, uh = class extends ae {
  constructor(e) {
    super("w:sectPrChange"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new Gr(e));
  }
}, Da = class extends ae {
  constructor({ pageNumbers: e } = {}) {
    super("w:body"), Y(this, "sections", []), Y(
      this,
      /**
      * Section properties that were moved into a paragraph at the end of their section
      * by {@link addSection}, keyed by that paragraph. Used to find the section that
      * governs a given child of the body, and to write each section's properties into
      * its paragraph while the body is written.
      */
      "sectionParagraphs",
      /* @__PURE__ */ new Map()
    ), Y(this, "headingBookmarkIds", new zu()), Y(this, "pageNumbers", void 0), this.pageNumbers = e;
  }
  /**
  * Finds the section properties that govern a top-level child of the body.
  *
  * A section's properties are stored after its content (either in the closing
  * paragraph of the section or, for the last section, at the end of the body), so
  * the governing section is the first one found at or after the child. When no
  * child is given (or it is not a direct child of the body), the first section is
  * returned.
  *
  * @param child - A direct child of the body (paragraph, table, etc.)
  * @returns The governing section properties, or undefined if the body has no sections
  */
  getSectionPropertiesFor(e) {
    const t = e ? Math.max(this.root.indexOf(e), 0) : 0;
    for (let r = t; r < this.root.length; r++) {
      const n = this.root[r];
      if (n instanceof Gr) return n;
      const s = this.sectionParagraphs.get(n);
      if (s) return s;
    }
    return this.sections[this.sections.length - 1];
  }
  /**
  * Adds new section properties to the document body.
  *
  * Creates a new section by moving the previous section's properties into the last
  * paragraph of that section, and then adding the new section as the current section.
  * When that section doesn't end with a paragraph of its own (it ends with a table, or
  * it is empty), an empty paragraph is added to hold its properties.
  *
  * According to the OOXML specification:
  * - Section properties for all sections except the last must be stored in a paragraph's
  *   properties (pPr/sectPr) at the end of each section
  * - The last section's properties are stored as a direct child of the body element (w:body/w:sectPr)
  *
  * @param options - Section properties configuration (page size, margins, headers, footers, etc.)
  */
  addSection(e) {
    const t = this.sections.pop(), r = this.lastParagraphOfSection();
    if (t && r) this.sectionParagraphs.set(r, t);
    else {
      const n = this.createSectionParagraph();
      this.root.push(n), t && this.sectionParagraphs.set(n, t);
    }
    this.sections.push(new Gr(e));
  }
  /**
  * Prepares the body element for XML serialization.
  *
  * Ensures that the last section's properties are placed as a direct child of the body
  * element, as required by the OOXML specification. Once the body is written, its tables
  * of contents are filled in from its headings, and, when the body has a page number
  * estimator, its page references are given their page numbers. Its SEQ fields are given
  * their numbers after the tables of contents are filled in, as Word leaves a heading's SEQ
  * number out of its entry.
  *
  * @param context - The XML serialization context
  * @returns The prepared XML object or undefined
  */
  prepForXml(e) {
    this.sections.length === 1 && (this.root.splice(0, 1), this.root.push(this.sections.pop()));
    for (const [r, n] of this.sectionParagraphs) r.addSectionProperties(n);
    let t;
    try {
      t = super.prepForXml(e);
    } finally {
      for (const [r, n] of this.sectionParagraphs) r.removeSectionProperties(n);
    }
    return tc(t, e, this.headingBookmarkIds), this.pageNumbers && (oc(t, e), lc(t, e, this.pageNumbers)), t;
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
    const t = e instanceof be ? this.sectionParagraphs.get(e) : void 0;
    if (t) {
      const r = this.createSectionParagraph();
      this.root.splice(this.root.indexOf(e) + 1, 0, r), this.sectionParagraphs.delete(e), this.sectionParagraphs.set(r, t);
    }
    this.root.push(e);
  }
  /**
  * The paragraph the current section ends with, which can hold its properties.
  *
  * There is none when the section ends with something other than a paragraph, or is empty:
  * its last child is then the placeholder at the start of the body (removed when the body is
  * written) or the paragraph that ends the section before, which has properties of its own.
  */
  lastParagraphOfSection() {
    const e = this.root[this.root.length - 1];
    return e instanceof be && e !== this.root[0] && !this.sectionParagraphs.has(e) && this.root.indexOf(e) === this.root.length - 1 ? e : void 0;
  }
  /**
  * An empty paragraph to end a section that has no paragraph of its own to end it. The section's
  * properties are written into it with the others, when the body is written.
  */
  createSectionParagraph() {
    return new be({});
  }
}, Be = {
  /** Auto. */
  AUTO: "auto",
  /** Value is in twentieths of a point */
  DXA: "dxa",
  /** Value is in percentage. */
  PERCENTAGE: "pct"
}, jt = (e, { type: t = Be.AUTO, size: r }) => {
  let n = r;
  return t === Be.PERCENTAGE && typeof r == "number" && (n = Math.round(r * 50)), new se({
    name: e,
    attributes: {
      type: {
        key: "w:type",
        value: t
      },
      size: {
        key: "w:w",
        value: Fi(n)
      }
    }
  });
}, kr = tr.WIDTH - We.LEFT - We.RIGHT - We.GUTTER, Ba = (e) => e.options.columnSpan || 1, gn = (e, t) => {
  if (!e) return;
  const { type: r = Be.AUTO, size: n } = e;
  if (r !== Be.PERCENTAGE && r !== Be.DXA) return;
  const s = typeof n == "number" ? r === Be.PERCENTAGE ? n / 100 * t : n : n.endsWith("%") ? Number(n.slice(0, -1)) / 100 * t : ft(n);
  return s > 0 ? s : void 0;
}, ch = (e, t) => {
  var r;
  return (r = gn(e, t)) !== null && r !== void 0 ? r : t;
}, hh = (e) => Math.max(0, ...e.map((t) => t.cells.reduce((r, n) => r + Ba(n), 0))), Gn = ({ rows: e, width: t, availableWidth: r }) => {
  const n = hh(e);
  if (n === 0) return [];
  const s = ch(t, r), i = Array.from({ length: n }, () => {
  }), u = [];
  for (const y of e) {
    let b = 0;
    for (const S of y.cells) {
      const w = Ba(S), f = gn(S.options.width, s);
      if (f !== void 0)
        if (w === 1) {
          var a, c;
          (c = i[a = b]) !== null && c !== void 0 || (i[a] = f);
        } else u.push({
          start: b,
          span: w,
          width: f
        });
      b += w;
    }
  }
  for (const { start: y, span: b, width: S } of u) {
    const w = Array.from({ length: b }, (x, k) => y + k).filter((x) => x < n), f = w.filter((x) => i[x] === void 0), v = S - w.reduce((x, k) => {
      var _;
      return x + ((_ = i[k]) !== null && _ !== void 0 ? _ : 0);
    }, 0);
    if (f.length > 0 && v > 0) for (const x of f) i[x] = v / f.length;
  }
  const d = i.flatMap((y, b) => y === void 0 ? [b] : []);
  if (d.length > 0) {
    const y = s - i.reduce((S, w) => S + (w ?? 0), 0), b = y > 0 ? y / d.length : s / n;
    for (const S of d) i[S] = b;
  }
  return i.map((y) => Math.round(y));
}, fh = (e) => new se({
  name: "w:gridCol",
  attributes: e !== void 0 ? { width: {
    key: "w:w",
    value: ke(e)
  } } : void 0
}), rr = class extends ae {
  constructor(e, t) {
    super("w:tblGrid");
    for (const r of e) this.root.push(fh(r));
    t && this.root.push(new ph(t));
  }
}, dh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { id: "w:id" });
  }
}, ph = class extends ae {
  constructor(e) {
    super("w:tblGridChange"), this.root.push(new dh({ id: e.id })), this.root.push(new rr(e.columnWidths));
  }
}, mh = class extends ae {
  constructor(e) {
    super("w:ins"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, vh = class extends ae {
  constructor(e) {
    super("w:del"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, wh = class extends ae {
  constructor(e) {
    super("w:cellIns"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, gh = class extends ae {
  constructor(e) {
    super("w:cellDel"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, yh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date",
      verticalMerge: "w:vMerge",
      verticalMergeOriginal: "w:vMergeOrig"
    });
  }
}, bh = class extends ae {
  constructor(e) {
    super("w:cellMerge"), this.root.push(new yh(e));
  }
}, La = ({ marginUnitType: e = Be.DXA, top: t, left: r, bottom: n, right: s }) => [
  {
    name: "w:top",
    size: t
  },
  {
    name: "w:left",
    size: r
  },
  {
    name: "w:bottom",
    size: n
  },
  {
    name: "w:right",
    size: s
  }
].filter((i) => i.size !== void 0).map(({ name: i, size: u }) => jt(i, {
  type: e,
  size: u
})), _h = (e) => {
  const t = La(e);
  if (t.length !== 0)
    return new se({
      name: "w:tblCellMar",
      children: t
    });
}, xh = (e) => {
  const t = La(e);
  if (t.length !== 0)
    return new se({
      name: "w:tcMar",
      children: t
    });
}, Eh = class extends tt {
  constructor(e) {
    super("w:tcBorders"), e.top && this.root.push(_e("w:top", e.top)), e.start && this.root.push(_e("w:start", e.start)), e.left && this.root.push(_e("w:left", e.left)), e.bottom && this.root.push(_e("w:bottom", e.bottom)), e.end && this.root.push(_e("w:end", e.end)), e.right && this.root.push(_e("w:right", e.right));
  }
}, Sh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { val: "w:val" });
  }
}, Th = class extends ae {
  constructor(e) {
    super("w:gridSpan"), this.root.push(new Sh({ val: Se(e) }));
  }
}, Ma = {
  /**
  * Cell that is merged with upper one.
  * This cell continues a vertical merge started by a cell above it.
  */
  CONTINUE: "continue",
  /**
  * Cell that is starting the vertical merge.
  * This cell begins a new vertical merge region.
  */
  RESTART: "restart"
}, Ah = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { val: "w:val" });
  }
}, Kn = class extends ae {
  constructor(e) {
    super("w:vMerge"), this.root.push(new Ah({ val: e }));
  }
}, kh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { val: "w:val" });
  }
}, Ch = class extends ae {
  constructor(e) {
    super("w:textDirection"), this.root.push(new kh({ val: e }));
  }
}, Ua = class extends tt {
  constructor(e) {
    if (super("w:tcPr", e.includeIfEmpty), Y(this, "hasWidth", void 0), Y(this, "hasColumnWidth", !1), this.hasWidth = e.width !== void 0, e.width && this.root.push(jt("w:tcW", e.width)), e.columnSpan && this.root.push(new Th(e.columnSpan)), e.verticalMerge ? this.root.push(new Kn(e.verticalMerge)) : e.rowSpan && e.rowSpan > 1 && this.root.push(new Kn(Ma.RESTART)), e.borders && this.root.push(new Eh(e.borders)), e.shading && this.root.push(fr(e.shading)), e.margins) {
      const t = xh(e.margins);
      t && this.root.push(t);
    }
    e.textDirection && this.root.push(new Ch(e.textDirection)), e.verticalAlign && this.root.push(Oa(e.verticalAlign)), e.insertion && this.root.push(new wh(e.insertion)), e.deletion && this.root.push(new gh(e.deletion)), e.cellMerge && this.root.push(new bh(e.cellMerge)), e.revision && this.root.push(new Rh(e.revision));
  }
  /**
  * Gives a cell without a width of its own the width of the table's columns it spans, in twips.
  *
  * @internal
  */
  setColumnWidth(e) {
    this.hasWidth || (this.root.splice(0, this.hasColumnWidth ? 1 : 0, jt("w:tcW", {
      size: e,
      type: Be.DXA
    })), this.hasColumnWidth = !0);
  }
}, Rh = class extends ae {
  constructor(e) {
    super("w:tcPrChange"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new Ua(fe(fe({}, e), {}, { includeIfEmpty: !0 })));
  }
}, ar = class extends ae {
  constructor(e) {
    super("w:tc"), Y(
      this,
      /**
      * The options the cell was created with.
      *
      * Its borders and shading are declared with hex colors, as they were before they took colors of the document's
      * theme, so that code reading them still compiles. A cell given a theme color has it here as it was given.
      */
      "options",
      void 0
    ), Y(this, "properties", void 0), this.options = e, this.properties = new Ua(e), this.root.push(this.properties);
    for (const t of e.children) this.root.push(t);
  }
  /**
  * Gives the cell, unless it has a width of its own, the width of the table's columns it spans, in twips.
  *
  * @internal
  */
  setColumnWidth(e) {
    this.properties.setColumnWidth(e);
  }
  prepForXml(e) {
    return this.root[this.root.length - 1] instanceof be || this.root.push(new be({})), super.prepForXml(e);
  }
}, Kr = (e, t) => t ? new ce(e) : new Ye(e, "off"), ct = {
  style: cr.NONE,
  size: 0,
  color: "auto"
}, ht = {
  style: cr.SINGLE,
  size: 4,
  color: "auto"
}, Wa = class extends ae {
  constructor(e) {
    var t, r, n, s, i, u;
    super("w:tblBorders"), this.root.push(_e("w:top", (t = e.top) !== null && t !== void 0 ? t : ht)), this.root.push(_e("w:left", (r = e.left) !== null && r !== void 0 ? r : ht)), this.root.push(_e("w:bottom", (n = e.bottom) !== null && n !== void 0 ? n : ht)), this.root.push(_e("w:right", (s = e.right) !== null && s !== void 0 ? s : ht)), this.root.push(_e("w:insideH", (i = e.insideHorizontal) !== null && i !== void 0 ? i : ht)), this.root.push(_e("w:insideV", (u = e.insideVertical) !== null && u !== void 0 ? u : ht));
  }
};
Y(Wa, "NONE", {
  top: ct,
  bottom: ct,
  left: ct,
  right: ct,
  insideHorizontal: ct,
  insideVertical: ct
});
var Ih = ({ horizontalAnchor: e, verticalAnchor: t, absoluteHorizontalPosition: r, relativeHorizontalPosition: n, absoluteVerticalPosition: s, relativeVerticalPosition: i, bottomFromText: u, topFromText: a, leftFromText: c, rightFromText: d }) => new se({
  name: "w:tblpPr",
  attributes: {
    leftFromText: {
      key: "w:leftFromText",
      value: c === void 0 ? void 0 : ke(c)
    },
    rightFromText: {
      key: "w:rightFromText",
      value: d === void 0 ? void 0 : ke(d)
    },
    topFromText: {
      key: "w:topFromText",
      value: a === void 0 ? void 0 : ke(a)
    },
    bottomFromText: {
      key: "w:bottomFromText",
      value: u === void 0 ? void 0 : ke(u)
    },
    absoluteHorizontalPosition: {
      key: "w:tblpX",
      value: r === void 0 ? void 0 : ze(r)
    },
    absoluteVerticalPosition: {
      key: "w:tblpY",
      value: s === void 0 ? void 0 : ze(s)
    },
    horizontalAnchor: {
      key: "w:horzAnchor",
      value: e
    },
    relativeHorizontalPosition: {
      key: "w:tblpXSpec",
      value: n
    },
    relativeVerticalPosition: {
      key: "w:tblpYSpec",
      value: i
    },
    verticalAnchor: {
      key: "w:vertAnchor",
      value: t
    }
  }
}), Nh = (e) => new se({
  name: "w:tblLayout",
  attributes: { type: {
    key: "w:type",
    value: e
  } }
}), Oh = {
  /** Value is in twentieths of a point */
  DXA: "dxa"
}, ja = ({ type: e = Oh.DXA, value: t }) => new se({
  name: "w:tblCellSpacing",
  attributes: {
    type: {
      key: "w:type",
      value: e
    },
    value: {
      key: "w:w",
      value: Fi(t)
    }
  }
}), Ph = ({ firstRow: e, lastRow: t, firstColumn: r, lastColumn: n, noHBand: s, noVBand: i }) => new se({
  name: "w:tblLook",
  attributes: {
    firstRow: {
      key: "w:firstRow",
      value: e
    },
    lastRow: {
      key: "w:lastRow",
      value: t
    },
    firstColumn: {
      key: "w:firstColumn",
      value: r
    },
    lastColumn: {
      key: "w:lastColumn",
      value: n
    },
    noHBand: {
      key: "w:noHBand",
      value: s
    },
    noVBand: {
      key: "w:noVBand",
      value: i
    }
  }
}), Fh = (e) => new se({
  name: "w:tblOverlap",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), yn = class extends tt {
  constructor(e) {
    var t;
    if (super("w:tblPr", e.includeIfEmpty), e.style && this.root.push(new Ye("w:tblStyle", e.style)), e.float && this.root.push(Ih(e.float)), !((t = e.float) === null || t === void 0) && t.overlap && this.root.push(Fh(e.float.overlap)), e.visuallyRightToLeft !== void 0 && this.root.push(Kr("w:bidiVisual", e.visuallyRightToLeft)), e.width && this.root.push(jt("w:tblW", e.width)), e.alignment && this.root.push(Bi(e.alignment)), e.cellSpacing && this.root.push(ja(e.cellSpacing)), e.indent && this.root.push(jt("w:tblInd", e.indent)), e.borders && this.root.push(new Wa(e.borders)), e.shading && this.root.push(fr(e.shading)), e.layout && this.root.push(Nh(e.layout)), e.cellMargin) {
      const r = _h(e.cellMargin);
      r && this.root.push(r);
    }
    e.tableLook && this.root.push(Ph(e.tableLook)), e.revision && this.root.push(new Dh(e.revision));
  }
}, Dh = class extends ae {
  constructor(e) {
    super("w:tblPrChange"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new yn(fe(fe({}, e), {}, { includeIfEmpty: !0 })));
  }
}, Bh = (e, t) => new se({
  name: "w:trHeight",
  attributes: {
    value: {
      key: "w:val",
      value: ke(e)
    },
    rule: {
      key: "w:hRule",
      value: t
    }
  }
}), za = class extends tt {
  constructor(e) {
    super("w:trPr", e.includeIfEmpty), e.cantSplit !== void 0 && this.root.push(Kr("w:cantSplit", e.cantSplit)), e.tableHeader !== void 0 && this.root.push(Kr("w:tblHeader", e.tableHeader)), e.height && this.root.push(Bh(e.height.value, e.height.rule)), e.cellSpacing && this.root.push(ja(e.cellSpacing)), e.insertion && this.root.push(new mh(e.insertion)), e.deletion && this.root.push(new vh(e.deletion)), e.revision && this.root.push(new Lh(e.revision));
  }
}, Lh = class extends ae {
  constructor(e) {
    super("w:trPrChange"), this.root.push(new Oe({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new za(fe(fe({}, e), {}, { includeIfEmpty: !0 })));
  }
}, Vr = class extends ae {
  constructor(e) {
    super("w:tr"), Y(this, "options", void 0), this.options = e, this.root.push(new za(e));
    for (const t of e.children) this.root.push(t);
  }
  get CellCount() {
    return this.options.children.length;
  }
  get cells() {
    return this.root.filter((e) => e instanceof ar);
  }
  addCellToIndex(e, t) {
    this.root.splice(t + 1, 0, e);
  }
  addCellToColumnIndex(e, t) {
    const r = this.columnIndexToRootIndex(t, !0);
    this.addCellToIndex(e, r - 1);
  }
  rootIndexToColumnIndex(e) {
    if (e < 1 || e >= this.root.length) throw new Error(`cell 'rootIndex' should between 1 to ${this.root.length - 1}`);
    let t = 0;
    for (let r = 1; r < e; r++) {
      const n = this.root[r];
      t += n.options.columnSpan || 1;
    }
    return t;
  }
  columnIndexToRootIndex(e, t = !1) {
    if (e < 0) throw new Error("cell 'columnIndex' should not less than zero");
    let r = 0, n = 1;
    for (; r <= e; ) {
      if (n >= this.root.length) {
        if (t) return this.root.length;
        throw new Error(`cell 'columnIndex' should not great than ${r - 1}`);
      }
      const s = this.root[n];
      n += 1, r += s && s.options.columnSpan || 1;
    }
    return n - 1;
  }
}, Mh = class Ha extends ka {
  constructor({ rows: t, width: r, columnWidths: n, columnWidthsRevision: s, margins: i, indent: u, float: a, layout: c, style: d, borders: y, alignment: b, visuallyRightToLeft: S, tableLook: w, cellSpacing: f, revision: v }) {
    super("w:tbl"), Y(this, "rows", void 0), Y(this, "width", void 0), Y(this, "columnWidths", void 0), Y(this, "columnWidthsRevision", void 0), Y(
      this,
      /**
      * Grid column widths in twips: the explicit `columnWidths`, or the widths derived
      * from the table and cell widths (re-resolved against the actual page or parent
      * cell every time the table is serialized).
      */
      "resolvedColumnWidths",
      void 0
    ), this.rows = t, this.width = r ?? { size: 100 }, this.columnWidths = n, this.columnWidthsRevision = s, t.forEach((x, k) => {
      if (k === t.length - 1) return;
      let _ = 0;
      x.cells.forEach((T) => {
        if (T.options.rowSpan && T.options.rowSpan > 1) {
          const A = new ar({
            rowSpan: T.options.rowSpan - 1,
            columnSpan: T.options.columnSpan,
            borders: T.options.borders,
            children: [],
            verticalMerge: Ma.CONTINUE
          });
          t[k + 1].addCellToColumnIndex(A, _);
        }
        _ += T.options.columnSpan || 1;
      });
    }), this.setCellWidths(kr), this.resolvedColumnWidths = n ?? Gn({
      rows: t,
      width: this.width,
      availableWidth: kr
    }), this.root.push(new yn({
      borders: y ?? {},
      width: this.width,
      indent: u,
      float: a,
      layout: c,
      style: d,
      alignment: b,
      cellMargin: i,
      visuallyRightToLeft: S,
      tableLook: w,
      cellSpacing: f,
      revision: v
    })), this.root.push(new rr(this.resolvedColumnWidths, s));
    for (const x of t) this.root.push(x);
  }
  /**
  * Widths of the grid columns in twips, as they will be written to `w:tblGrid`.
  *
  * These are the explicit `columnWidths` when given, otherwise the widths derived
  * from the table and cell widths. Derived widths are resolved against the page (or
  * the parent cell for nested tables) during serialization, so before that they
  * reflect the default page size.
  */
  get ColumnWidths() {
    return this.resolvedColumnWidths;
  }
  /**
  * Width in twips, according to the grid, of a cell in one of this table's rows.
  *
  * Used by nested tables to resolve their own widths against the cell they sit in.
  *
  * @param row - A row of this table
  * @param cell - A cell of that row
  * @returns The summed width of the grid columns the cell spans, or undefined if the cell cannot be located on the grid
  */
  getCellWidth(t, r) {
    const { cells: n } = t, s = n.indexOf(r);
    if (s === -1) return;
    const i = n.slice(0, s).reduce((a, c) => a + (c.options.columnSpan || 1), 0), u = this.resolvedColumnWidths.slice(i, i + (r.options.columnSpan || 1));
    return u.length === 0 ? void 0 : u.reduce((a, c) => a + c, 0);
  }
  /**
  * Resolves derived grid column widths against the width actually available to the
  * table (the section's text width, or the parent cell for nested tables) before
  * serializing.
  */
  prepForXml(t) {
    if (this.setCellWidths(this.resolveAvailableWidth(t)), this.columnWidths === void 0) {
      this.resolvedColumnWidths = Gn({
        rows: this.rows,
        width: this.width,
        availableWidth: this.resolveAvailableWidth(t)
      });
      const r = this.root.findIndex((n) => n instanceof rr);
      this.root[r] = new rr(this.resolvedColumnWidths, this.columnWidthsRevision);
    }
    return super.prepForXml(t);
  }
  /**
  * Gives each cell without a width of its own the width of the `columnWidths` it spans, as Word sizes the columns of
  * cells without a width to their content, whatever the grid says. When the table's width is wider than the columns
  * add up to, they are scaled up to fill it, as Word and LibreOffice lay them out, so columns given as proportions
  * keep them.
  */
  setCellWidths(t) {
    var r;
    if (this.columnWidths === void 0) return;
    const n = this.columnWidths.reduce((u, a) => u + a, 0), s = (r = gn(this.width, t)) !== null && r !== void 0 ? r : 0, i = n > 0 && s > n ? s / n : 1;
    for (const u of this.rows) {
      let a = 0;
      for (const c of u.cells) {
        const d = c.options.columnSpan || 1, y = this.columnWidths.slice(a, a + d), b = Math.round(y.reduce((S, w) => S + w, 0) * i);
        y.length === d && b > 0 && c.setColumnWidth(b), a += d;
      }
    }
  }
  /**
  * Finds the width in twips available to this table from the serialization context:
  * the parent cell for a nested table, otherwise the text width of the section the
  * table belongs to (the first section for headers, footers and other parts). Falls
  * back to the default page when the context carries no document.
  */
  resolveAvailableWidth(t) {
    var r, n, s;
    const { stack: i } = t, u = i[i.length - 1], a = i[i.length - 2], c = i[i.length - 3];
    if (u instanceof ar && a instanceof Vr && c instanceof Ha) {
      const S = c.getCellWidth(a, u);
      if (S !== void 0) return S;
    }
    const d = i.findIndex((S) => S instanceof Da), y = (r = t.file) === null || r === void 0 || (r = r.Document) === null || r === void 0 ? void 0 : r.View.Body, b = d >= 0 ? i[d].getSectionPropertiesFor((n = i[d + 1]) !== null && n !== void 0 ? n : this) : y == null ? void 0 : y.getSectionPropertiesFor();
    return (s = b == null ? void 0 : b.AvailableTextWidth) !== null && s !== void 0 ? s : kr;
  }
}, Uh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, Wh = class extends ae {
  constructor() {
    super("Properties"), this.root.push(new Uh({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    }));
  }
}, jh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, qe = (e, t) => new se({
  name: "Default",
  attributes: {
    contentType: {
      key: "ContentType",
      value: e
    },
    extension: {
      key: "Extension",
      value: t
    }
  }
}), Ae = (e, t) => new se({
  name: "Override",
  attributes: {
    contentType: {
      key: "ContentType",
      value: e
    },
    partName: {
      key: "PartName",
      value: t
    }
  }
}), zh = class extends ae {
  constructor() {
    super("Types"), this.root.push(new jh({ xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" })), this.root.push(qe("image/png", "png")), this.root.push(qe("image/jpeg", "jpeg")), this.root.push(qe("image/jpeg", "jpg")), this.root.push(qe("image/bmp", "bmp")), this.root.push(qe("image/gif", "gif")), this.root.push(qe("image/svg+xml", "svg")), this.root.push(qe("application/vnd.openxmlformats-package.relationships+xml", "rels")), this.root.push(qe("application/xml", "xml")), this.root.push(qe("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml")), this.root.push(Ae("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml", "/word/endnotes.xml")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml")), this.root.push(Ae("application/vnd.openxmlformats-officedocument.theme+xml", "/word/theme/theme1.xml"));
  }
  /**
  * Registers the comments part in the content types.
  */
  addComments() {
    this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml"));
  }
  /**
  * Registers the commentsExtended part in the content types.
  */
  addCommentsExtended() {
    this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml", "/word/commentsExtended.xml"));
  }
  /**
  * Registers the commentsIds part in the content types.
  */
  addCommentsIds() {
    this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsIds+xml", "/word/commentsIds.xml"));
  }
  /**
  * Registers a footer part in the content types.
  *
  * @param index - Footer index number (e.g., 1 for footer1.xml)
  */
  addFooter(e) {
    this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${e}.xml`));
  }
  /**
  * Registers a part by its name, such as a chart or an embedded workbook that a drawing adds to the package.
  *
  * @param contentType - The part's content type
  * @param partName - The part's name, from the root of the package, such as "/word/charts/chart1.xml"
  */
  addOverride(e, t) {
    this.root.push(Ae(e, t));
  }
  /**
  * Registers a header part in the content types.
  *
  * @param index - Header index number (e.g., 1 for header1.xml)
  */
  addHeader(e) {
    this.root.push(Ae("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${e}.xml`));
  }
}, Vn = {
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
}, vr = class extends ve {
  constructor(e, t) {
    super(fe({ Ignorable: t }, Object.fromEntries(e.map((r) => [r, Vn[r]])))), Y(this, "xmlKeys", fe({ Ignorable: "mc:Ignorable" }, Object.fromEntries(Object.keys(Vn).map((r) => [r, `xmlns:${r}`]))));
  }
}, Hh = class extends ae {
  constructor(e) {
    super("cp:coreProperties"), this.root.push(new vr([
      "cp",
      "dc",
      "dcterms",
      "dcmitype",
      "xsi"
    ])), e.title && this.root.push(new st("dc:title", e.title)), e.subject && this.root.push(new st("dc:subject", e.subject)), e.creator && this.root.push(new st("dc:creator", e.creator)), e.keywords && this.root.push(new st("cp:keywords", e.keywords)), e.description && this.root.push(new st("dc:description", e.description)), e.lastModifiedBy && this.root.push(new st("cp:lastModifiedBy", e.lastModifiedBy)), e.revision && this.root.push(new st("cp:revision", String(e.revision))), this.root.push(new qn("dcterms:created")), this.root.push(new qn("dcterms:modified"));
  }
}, $h = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { type: "xsi:type" });
  }
}, qn = class extends ae {
  constructor(e) {
    super(e), this.root.push(new $h({ type: "dcterms:W3CDTF" })), this.root.push(vo(/* @__PURE__ */ new Date()));
  }
}, Gh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, Kh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      formatId: "fmtid",
      pid: "pid",
      name: "name"
    });
  }
}, Vh = class extends ae {
  constructor(e, t) {
    super("property"), this.root.push(new Kh({
      formatId: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: e.toString(),
      name: t.name
    })), this.root.push(new qh(t.value));
  }
}, qh = class extends ae {
  constructor(e) {
    super("vt:lpwstr"), this.root.push(e);
  }
}, Xh = class extends ae {
  constructor(e) {
    super("Properties"), Y(this, "nextId", void 0), Y(this, "properties", []), this.root.push(new Gh({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    })), this.nextId = 2;
    for (const t of e) this.addCustomProperty(t);
  }
  prepForXml(e) {
    return this.root.splice(1, this.root.length - 1, ...this.properties), super.prepForXml(e);
  }
  addCustomProperty(e) {
    this.properties.push(new Vh(this.nextId++, e));
  }
}, Zh = class extends ae {
  /**
  * @throws If a color isn't valid, or `color` is a theme color and `themeColor`, `themeShade` or `themeTint` is given
  */
  constructor({ color: e, themeColor: t, themeShade: r, themeTint: n }) {
    if (super("w:background"), typeof e == "object" && (t !== void 0 || r !== void 0 || n !== void 0)) throw new Error("Invalid background. Expected a theme color in color, or themeColor, themeShade and themeTint, not both");
    this.root.push(new cn([
      {
        keys: $t,
        color: e
      },
      {
        key: "w:themeColor",
        value: t
      },
      {
        key: "w:themeShade",
        value: r === void 0 ? void 0 : kn(r)
      },
      {
        key: "w:themeTint",
        value: n === void 0 ? void 0 : kn(n)
      }
    ]));
  }
}, Yh = class extends ae {
  constructor(e) {
    super("w:document"), Y(this, "body", void 0), this.root.push(new vr([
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
    ], "w14 w15 wp14")), this.body = new Da({ pageNumbers: e.pageNumbers }), e.background && this.root.push(new Zh(e.background)), this.root.push(this.body);
  }
  /**
  * Adds a block-level element to the document body.
  *
  * @param item - The element to add (paragraph, table, table of contents, hyperlink, or any other file child)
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
}, Jh = class {
  constructor(e) {
    Y(this, "document", void 0), Y(this, "relationships", void 0), this.document = new Yh(e), this.relationships = new Ce();
  }
  get View() {
    return this.document;
  }
  get Relationships() {
    return this.relationships;
  }
}, Qh = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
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
}, $a = class extends ae {
  constructor(e, t) {
    super("w:p"), Y(this, "paragraph", void 0), Y(this, "mark", void 0), this.paragraph = e, this.mark = t;
  }
  prepForXml(e) {
    const t = this.paragraph.prepForXml(e)["w:p"], r = Array.isArray(t) ? t : [], n = r.length > 0 && "w:pPr" in r[0] ? 1 : 0;
    return { "w:p": [
      ...r.slice(0, n),
      this.mark.prepForXml(e),
      ...r.slice(n)
    ] };
  }
}, ef = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, tf = class extends et {
  constructor() {
    super({ style: "EndnoteReference" }), this.root.push(new xc());
  }
}, Xn = {
  SEPARATOR: "separator",
  CONTINUATION_SEPARATOR: "continuationSeparator"
}, Cr = class extends ae {
  constructor(e) {
    super("w:endnote"), this.root.push(new ef({
      type: e.type,
      id: e.id
    }));
    for (const [t, r] of e.children.entries()) this.root.push(t === 0 ? new $a(r, new tf()) : r);
  }
}, rf = class extends ae {
  constructor() {
    super("w:continuationSeparator");
  }
}, Ga = class extends et {
  constructor() {
    super({}), this.root.push(new rf());
  }
}, nf = class extends ae {
  constructor() {
    super("w:separator");
  }
}, Ka = class extends et {
  constructor() {
    super({}), this.root.push(new nf());
  }
}, af = class extends ae {
  constructor() {
    super("w:endnotes"), Y(this, "ownNotes", /* @__PURE__ */ new Map()), Y(this, "highestId", 0), this.root.push(new Qh({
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
    const e = new Cr({
      id: -1,
      type: Xn.SEPARATOR,
      children: [new be({
        spacing: {
          after: 0,
          line: 240,
          lineRule: gt.AUTO
        },
        children: [new Ka()]
      })]
    });
    this.root.push(e);
    const t = new Cr({
      id: 0,
      type: Xn.CONTINUATION_SEPARATOR,
      children: [new be({
        spacing: {
          after: 0,
          line: 240,
          lineRule: gt.AUTO
        },
        children: [new Ga()]
      })]
    });
    this.root.push(t);
  }
  createEndnote(e, t) {
    const r = new Cr({
      id: e,
      children: t
    });
    this.root.push(r), Number.isFinite(e) && (this.highestId = Math.max(this.highestId, Math.floor(e)));
  }
  /**
  * The id of the endnote that a reference run brings with it, which is added to the endnotes the first time the run
  * is written, with an id no other endnote has. Word has endnotes only in a document's body, so a run written
  * anywhere else, such as in a header, has none, and its endnote isn't added.
  *
  * @internal
  * @param reference - The run, which has the same endnote each time it is written
  * @param endnote - The endnote's content
  * @param context - The context the run is written in
  * @returns The endnote's id, or undefined outside the document's body
  */
  idOf(e, t, r) {
    if (r.viewWrapper !== r.file.Document) return;
    const n = this.ownNotes.get(e);
    if (n !== void 0) return n;
    const s = this.highestId + 1;
    return this.createEndnote(s, t.children), this.ownNotes.set(e, s), s;
  }
  /**
  * Formats the endnotes, with the page numbers worked out for their document written into their fields, when the
  * document's body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return Vt(t, e), t;
  }
}, sf = class {
  constructor() {
    Y(this, "endnotes", void 0), Y(this, "relationships", void 0), this.endnotes = new af(), this.relationships = new Ce();
  }
  get View() {
    return this.endnotes;
  }
  get Relationships() {
    return this.relationships;
  }
}, of = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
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
}, lf = class extends Ii {
  constructor(e, t) {
    super("w:ftr", t), Y(this, "refId", void 0), this.refId = e, t || this.root.push(new of({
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
  /**
  * Formats the footer, with the page numbers worked out for its document written into its fields, when the document's
  * body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return Vt(t, e, this.refId), t;
  }
}, uf = class {
  constructor(e, t, r) {
    Y(this, "media", void 0), Y(this, "footer", void 0), Y(this, "relationships", void 0), this.media = e, this.footer = new lf(t, r), this.relationships = new Ce();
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
}, cf = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, hf = class extends ae {
  constructor() {
    super("w:footnoteRef");
  }
}, ff = class extends et {
  constructor() {
    super({ style: "FootnoteReference" }), this.root.push(new hf());
  }
}, Zn = {
  /** Separator line between body text and footnotes */
  SEPERATOR: "separator",
  /** Continuation separator for footnotes spanning pages */
  CONTINUATION_SEPERATOR: "continuationSeparator"
}, Rr = class extends ae {
  constructor(e) {
    super("w:footnote"), this.root.push(new cf({
      type: e.type,
      id: e.id
    }));
    for (const [t, r] of e.children.entries()) this.root.push(t === 0 ? new $a(r, new ff()) : r);
  }
}, df = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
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
}, pf = class extends ae {
  constructor() {
    super("w:footnotes"), Y(this, "ownNotes", /* @__PURE__ */ new Map()), Y(this, "highestId", 0), this.root.push(new df({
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
      type: Zn.SEPERATOR,
      children: [new be({
        spacing: {
          after: 0,
          line: 240,
          lineRule: gt.AUTO
        },
        children: [new Ka()]
      })]
    });
    this.root.push(e);
    const t = new Rr({
      id: 0,
      type: Zn.CONTINUATION_SEPERATOR,
      children: [new be({
        spacing: {
          after: 0,
          line: 240,
          lineRule: gt.AUTO
        },
        children: [new Ga()]
      })]
    });
    this.root.push(t);
  }
  /**
  * Creates and adds a new footnote to the collection.
  *
  * @param id - Unique numeric identifier for the footnote
  * @param paragraph - Array of paragraphs that make up the footnote content
  */
  createFootNote(e, t) {
    const r = new Rr({
      id: e,
      children: t
    });
    this.root.push(r), Number.isFinite(e) && (this.highestId = Math.max(this.highestId, Math.floor(e)));
  }
  /**
  * The id of the footnote that a reference run brings with it, which is added to the footnotes the first time the
  * run is written, with an id no other footnote has. Word has footnotes only in a document's body, so a run written
  * anywhere else, such as in a header, has none, and its footnote isn't added.
  *
  * @internal
  * @param reference - The run, which has the same footnote each time it is written
  * @param footnote - The footnote's content
  * @param context - The context the run is written in
  * @returns The footnote's id, or undefined outside the document's body
  */
  idOf(e, t, r) {
    if (r.viewWrapper !== r.file.Document) return;
    const n = this.ownNotes.get(e);
    if (n !== void 0) return n;
    const s = this.highestId + 1;
    return this.createFootNote(s, t.children), this.ownNotes.set(e, s), s;
  }
  /**
  * Formats the footnotes, with the page numbers worked out for their document written into their fields, when the
  * document's body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return Vt(t, e), t;
  }
}, mf = class {
  constructor() {
    Y(this, "footnotess", void 0), Y(this, "relationships", void 0), this.footnotess = new pf(), this.relationships = new Ce();
  }
  get View() {
    return this.footnotess;
  }
  get Relationships() {
    return this.relationships;
  }
}, vf = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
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
}, wf = class extends Ii {
  constructor(e, t) {
    super("w:hdr", t), Y(this, "refId", void 0), this.refId = e, t || this.root.push(new vf({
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
  /**
  * Formats the header, with the page numbers worked out for its document written into its fields, when the document's
  * body is written with an estimate of its pages.
  */
  prepForXml(e) {
    const t = super.prepForXml(e);
    return Vt(t, e, this.refId), t;
  }
}, gf = class {
  constructor(e, t, r) {
    Y(this, "media", void 0), Y(this, "header", void 0), Y(this, "relationships", void 0), this.media = e, this.header = new wf(t, r), this.relationships = new Ce();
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
}, yf = class {
  constructor() {
    Y(this, "map", void 0), this.map = /* @__PURE__ */ new Map();
  }
  /**
  * Adds an image to the media collection.
  *
  * @param key - Unique identifier for this image
  * @param mediaData - Complete image data including file name, transformation, and raw data
  */
  addImage(e, t) {
    this.map.set(e, t);
  }
  /**
  * Gets all images as an array.
  *
  * @returns Read-only array of all media data in the collection
  */
  get Array() {
    return Array.from(this.map.values());
  }
}, Xe = {
  /** Bullet points. */
  BULLET: "bullet"
}, bf = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      ilvl: "w:ilvl",
      tentative: "w:tentative"
    });
  }
}, _f = class extends ae {
  constructor(e) {
    super("w:numFmt"), this.root.push(new Ne({ val: e }));
  }
}, xf = class extends ae {
  constructor(e) {
    super("w:lvlText"), this.root.push(new Ne({ val: e }));
  }
}, Ef = (e) => {
  switch (e) {
    case Ie.CENTER:
      return "center";
    case Ie.END:
    case Ie.RIGHT:
      return "right";
    default:
      return "left";
  }
}, Sf = class extends ae {
  constructor(e) {
    super("w:lvlJc"), this.root.push(new Ne({ val: Ef(e) }));
  }
}, Tf = class extends ae {
  constructor(e) {
    super("w:suff"), this.root.push(new Ne({ val: e }));
  }
}, Af = class extends ae {
  constructor() {
    super("w:isLgl");
  }
}, kf = class extends ae {
  /**
  * Creates a new numbering level.
  *
  * @param options - Level configuration options
  * @throws Error if level is greater than 9 (Word limitation)
  */
  constructor({ level: e, format: t, text: r, alignment: n = Ie.START, start: s = 1, style: i, suffix: u, isLegalNumberingStyle: a }) {
    if (super("w:lvl"), Y(this, "paragraphProperties", void 0), Y(this, "runProperties", void 0), this.root.push(new Lt("w:start", Se(s))), t && this.root.push(new _f(t)), i != null && i.style && this.root.push(Dt(i.style)), a && this.root.push(new Af()), u && this.root.push(new Tf(u)), r && this.root.push(new xf(r)), this.root.push(new Sf(n)), this.paragraphProperties = new yt(i && i.paragraph, { implicitListParagraphStyle: !1 }), this.runProperties = new it((i == null ? void 0 : i.run) && fe(fe({}, i.run), {}, {
      highlight: void 0,
      math: void 0,
      revision: void 0
    })), this.root.push(this.paragraphProperties), this.root.push(this.runProperties), e > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new bf({
      ilvl: Se(e),
      tentative: 1
    }));
  }
}, Cf = class extends kf {
}, Rf = class extends ae {
  /**
  * Creates a new multi-level type specification.
  *
  * @param value - The multi-level type: "singleLevel", "multilevel", or "hybridMultilevel"
  */
  constructor(e) {
    super("w:multiLevelType"), this.root.push(new Ne({ val: e }));
  }
}, If = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      abstractNumId: "w:abstractNumId",
      restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
    });
  }
}, Ir = class extends ae {
  /**
  * Creates a new abstract numbering definition.
  *
  * @param id - Unique identifier for this abstract numbering definition
  * @param levelOptions - Array of level definitions (up to 9 levels)
  */
  constructor(e, t) {
    super("w:abstractNum"), Y(
      this,
      /** The unique identifier for this abstract numbering definition. */
      "id",
      void 0
    ), this.root.push(new If({
      abstractNumId: Se(e),
      restartNumberingAfterBreak: 0
    })), this.root.push(new Rf("hybridMultilevel")), this.id = e;
    for (const r of t) this.root.push(new Cf(r));
  }
}, Nf = class extends ae {
  constructor(e) {
    super("w:abstractNumId"), this.root.push(new Ne({ val: e }));
  }
}, Of = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { numId: "w:numId" });
  }
}, Yn = class extends ae {
  /**
  * Creates a new concrete numbering instance.
  *
  * @param options - Configuration options for the numbering instance
  */
  constructor(e) {
    if (super("w:num"), Y(
      this,
      /** The unique identifier for this numbering instance. */
      "numId",
      void 0
    ), Y(
      this,
      /** The reference name for this numbering instance. */
      "reference",
      void 0
    ), Y(
      this,
      /** The instance number for tracking multiple uses. */
      "instance",
      void 0
    ), this.numId = e.numId, this.reference = e.reference, this.instance = e.instance, this.root.push(new Of({ numId: Se(e.numId) })), this.root.push(new Nf(Se(e.abstractNumId))), e.overrideLevels && e.overrideLevels.length) for (const t of e.overrideLevels) this.root.push(new Ff(t.num, t.start));
  }
}, Pf = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { ilvl: "w:ilvl" });
  }
}, Ff = class extends ae {
  /**
  * Creates a new level override.
  *
  * @param levelNum - The level number to override (0-8)
  * @param start - Optional starting number for the level
  */
  constructor(e, t) {
    super("w:lvlOverride"), this.root.push(new Pf({ ilvl: e })), t !== void 0 && this.root.push(new Bf(t));
  }
}, Df = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { val: "w:val" });
  }
}, Bf = class extends ae {
  /**
  * Creates a new start override.
  *
  * @param start - The starting number
  */
  constructor(e) {
    super("w:startOverride"), this.root.push(new Df({ val: e }));
  }
}, Lf = class extends ae {
  /**
  * Creates a new numbering definition collection.
  *
  * Initializes the numbering with a default bullet list configuration and
  * any custom numbering configurations provided in the options.
  *
  * @param options - Configuration options for numbering definitions
  */
  constructor(e) {
    super("w:numbering"), Y(this, "abstractNumberingMap", /* @__PURE__ */ new Map()), Y(this, "concreteNumberingMap", /* @__PURE__ */ new Map()), Y(this, "referenceConfigMap", /* @__PURE__ */ new Map()), Y(this, "abstractNumUniqueNumericId", hl()), Y(this, "concreteNumUniqueNumericId", fl()), this.root.push(new vr([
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
    const t = new Ir(this.abstractNumUniqueNumericId(), [
      {
        level: 0,
        format: Xe.BULLET,
        text: "●",
        alignment: Ie.LEFT,
        style: { paragraph: { indent: {
          left: Fe(0.5),
          hanging: Fe(0.25)
        } } }
      },
      {
        level: 1,
        format: Xe.BULLET,
        text: "○",
        alignment: Ie.LEFT,
        style: { paragraph: { indent: {
          left: Fe(1),
          hanging: Fe(0.25)
        } } }
      },
      {
        level: 2,
        format: Xe.BULLET,
        text: "■",
        alignment: Ie.LEFT,
        style: { paragraph: { indent: {
          left: 2160,
          hanging: Fe(0.25)
        } } }
      },
      {
        level: 3,
        format: Xe.BULLET,
        text: "●",
        alignment: Ie.LEFT,
        style: { paragraph: { indent: {
          left: 2880,
          hanging: Fe(0.25)
        } } }
      },
      {
        level: 4,
        format: Xe.BULLET,
        text: "○",
        alignment: Ie.LEFT,
        style: { paragraph: { indent: {
          left: 3600,
          hanging: Fe(0.25)
        } } }
      },
      {
        level: 5,
        format: Xe.BULLET,
        text: "■",
        alignment: Ie.LEFT,
        style: { paragraph: { indent: {
          left: 4320,
          hanging: Fe(0.25)
        } } }
      },
      {
        level: 6,
        format: Xe.BULLET,
        text: "●",
        alignment: Ie.LEFT,
        style: { paragraph: { indent: {
          left: 5040,
          hanging: Fe(0.25)
        } } }
      },
      {
        level: 7,
        format: Xe.BULLET,
        text: "●",
        alignment: Ie.LEFT,
        style: { paragraph: { indent: {
          left: 5760,
          hanging: Fe(0.25)
        } } }
      },
      {
        level: 8,
        format: Xe.BULLET,
        text: "●",
        alignment: Ie.LEFT,
        style: { paragraph: { indent: {
          left: 6480,
          hanging: Fe(0.25)
        } } }
      }
    ]);
    this.concreteNumberingMap.set("default-bullet-numbering", new Yn({
      numId: 1,
      abstractNumId: t.id,
      reference: "default-bullet-numbering",
      instance: 0,
      overrideLevels: [{
        num: 0,
        start: 1
      }]
    })), this.abstractNumberingMap.set("default-bullet-numbering", t);
    for (const r of e.config)
      this.abstractNumberingMap.set(r.reference, new Ir(this.abstractNumUniqueNumericId(), r.levels)), this.referenceConfigMap.set(r.reference, r.levels);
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
    return this.root.splice(1, this.root.length - 1, ...this.abstractNumberingMap.values(), ...this.concreteNumberingMap.values()), super.prepForXml(e);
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
  * @param definition - The list's definition, for a list a paragraph gives its own definition of. It is added with
  * its reference, unless the numbering already has a list with that reference, such as one of the document's
  * `numbering` option, which is kept
  */
  createConcreteNumberingInstance(e, t, r) {
    r && !this.abstractNumberingMap.has(r.reference) && (this.abstractNumberingMap.set(r.reference, new Ir(this.abstractNumUniqueNumericId(), r.levels)), this.referenceConfigMap.set(r.reference, r.levels));
    const n = this.abstractNumberingMap.get(e);
    if (!n) return;
    const s = `${e}-${t}`;
    if (this.concreteNumberingMap.has(s)) return;
    const i = this.referenceConfigMap.get(e), u = i && i[0].start, a = {
      numId: this.concreteNumUniqueNumericId(),
      abstractNumId: n.id,
      reference: e,
      instance: t,
      overrideLevels: [typeof u == "number" && Number.isInteger(u) ? {
        num: 0,
        start: u
      } : {
        num: 0,
        start: 1
      }]
    };
    this.concreteNumberingMap.set(s, new Yn(a));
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
}, Mf = class {
  /**
  * @param contentTypes - Where each part's content type is added
  * @param existingPaths - The paths under word/ of the parts the package already has, such as a template's charts,
  * which new parts don't take
  */
  constructor(e, t = /* @__PURE__ */ new Set()) {
    Y(this, "contentTypes", void 0), Y(this, "existingPaths", void 0), Y(this, "paths", /* @__PURE__ */ new Map()), Y(this, "folders", /* @__PURE__ */ new WeakMap()), this.contentTypes = e, this.existingPaths = t;
  }
  /**
  * Adds a part, and its content type, once.
  *
  * @returns The part's path under word/, such as "charts/chart1.xml"
  */
  add(e) {
    const t = this.paths.get(e);
    if (t !== void 0) return t;
    const { folder: r, name: n, extension: s, contentType: i } = e.options, u = /* @__PURE__ */ new Set([...this.existingPaths, ...this.paths.values()]);
    let a = 1;
    for (; u.has(`${r}/${n}${a}.${s}`); ) a++;
    const c = `${r}/${n}${a}.${s}`;
    return this.paths.set(e, c), this.contentTypes.addOverride(i, `/word/${c}`), c;
  }
  /**
  * Each part added, with its path under word/, in the order they were added.
  */
  get Array() {
    return [...this.paths].map(([e, t]) => ({
      part: e,
      path: t
    }));
  }
  /**
  * Creates the relationships of a part whose XML is being written, so the parts its XML refers to are found from its
  * folder.
  *
  * @param path - The part's path under word/
  */
  createRelationships(e) {
    const t = new Ce();
    return this.folders.set(t, e.slice(0, e.indexOf("/"))), t;
  }
  /**
  * The target of a relationship to a part, relative to the part the relationships are from. The document, headers,
  * footers, footnotes, endnotes and comments are all in word/.
  *
  * @param path - The part's path under word/
  */
  getTarget(e, t) {
    const r = this.folders.get(e);
    return r === void 0 ? t : t.startsWith(`${r}/`) ? t.slice(r.length + 1) : `../${t}`;
  }
}, Uf = (e) => new se({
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
}), Wf = class extends ae {
  constructor(e) {
    super("w:compat"), e.useSingleBorderforContiguousCells && this.root.push(new ce("w:useSingleBorderforContiguousCells", e.useSingleBorderforContiguousCells)), e.wordPerfectJustification && this.root.push(new ce("w:wpJustification", e.wordPerfectJustification)), e.noTabStopForHangingIndent && this.root.push(new ce("w:noTabHangInd", e.noTabStopForHangingIndent)), e.noLeading && this.root.push(new ce("w:noLeading", e.noLeading)), e.spaceForUnderline && this.root.push(new ce("w:spaceForUL", e.spaceForUnderline)), e.noColumnBalance && this.root.push(new ce("w:noColumnBalance", e.noColumnBalance)), e.balanceSingleByteDoubleByteWidth && this.root.push(new ce("w:balanceSingleByteDoubleByteWidth", e.balanceSingleByteDoubleByteWidth)), e.noExtraLineSpacing && this.root.push(new ce("w:noExtraLineSpacing", e.noExtraLineSpacing)), e.doNotLeaveBackslashAlone && this.root.push(new ce("w:doNotLeaveBackslashAlone", e.doNotLeaveBackslashAlone)), e.underlineTrailingSpaces && this.root.push(new ce("w:ulTrailSpace", e.underlineTrailingSpaces)), e.doNotExpandShiftReturn && this.root.push(new ce("w:doNotExpandShiftReturn", e.doNotExpandShiftReturn)), e.spacingInWholePoints && this.root.push(new ce("w:spacingInWholePoints", e.spacingInWholePoints)), e.lineWrapLikeWord6 && this.root.push(new ce("w:lineWrapLikeWord6", e.lineWrapLikeWord6)), e.printBodyTextBeforeHeader && this.root.push(new ce("w:printBodyTextBeforeHeader", e.printBodyTextBeforeHeader)), e.printColorsBlack && this.root.push(new ce("w:printColBlack", e.printColorsBlack)), e.spaceWidth && this.root.push(new ce("w:wpSpaceWidth", e.spaceWidth)), e.showBreaksInFrames && this.root.push(new ce("w:showBreaksInFrames", e.showBreaksInFrames)), e.subFontBySize && this.root.push(new ce("w:subFontBySize", e.subFontBySize)), e.suppressBottomSpacing && this.root.push(new ce("w:suppressBottomSpacing", e.suppressBottomSpacing)), e.suppressTopSpacing && this.root.push(new ce("w:suppressTopSpacing", e.suppressTopSpacing)), e.suppressSpacingAtTopOfPage && this.root.push(new ce("w:suppressSpacingAtTopOfPage", e.suppressSpacingAtTopOfPage)), e.suppressTopSpacingWP && this.root.push(new ce("w:suppressTopSpacingWP", e.suppressTopSpacingWP)), e.suppressSpBfAfterPgBrk && this.root.push(new ce("w:suppressSpBfAfterPgBrk", e.suppressSpBfAfterPgBrk)), e.swapBordersFacingPages && this.root.push(new ce("w:swapBordersFacingPages", e.swapBordersFacingPages)), e.convertMailMergeEsc && this.root.push(new ce("w:convMailMergeEsc", e.convertMailMergeEsc)), e.truncateFontHeightsLikeWP6 && this.root.push(new ce("w:truncateFontHeightsLikeWP6", e.truncateFontHeightsLikeWP6)), e.macWordSmallCaps && this.root.push(new ce("w:mwSmallCaps", e.macWordSmallCaps)), e.usePrinterMetrics && this.root.push(new ce("w:usePrinterMetrics", e.usePrinterMetrics)), e.doNotSuppressParagraphBorders && this.root.push(new ce("w:doNotSuppressParagraphBorders", e.doNotSuppressParagraphBorders)), e.wrapTrailSpaces && this.root.push(new ce("w:wrapTrailSpaces", e.wrapTrailSpaces)), e.footnoteLayoutLikeWW8 && this.root.push(new ce("w:footnoteLayoutLikeWW8", e.footnoteLayoutLikeWW8)), e.shapeLayoutLikeWW8 && this.root.push(new ce("w:shapeLayoutLikeWW8", e.shapeLayoutLikeWW8)), e.alignTablesRowByRow && this.root.push(new ce("w:alignTablesRowByRow", e.alignTablesRowByRow)), e.forgetLastTabAlignment && this.root.push(new ce("w:forgetLastTabAlignment", e.forgetLastTabAlignment)), e.adjustLineHeightInTable && this.root.push(new ce("w:adjustLineHeightInTable", e.adjustLineHeightInTable)), e.autoSpaceLikeWord95 && this.root.push(new ce("w:autoSpaceLikeWord95", e.autoSpaceLikeWord95)), e.noSpaceRaiseLower && this.root.push(new ce("w:noSpaceRaiseLower", e.noSpaceRaiseLower)), e.doNotUseHTMLParagraphAutoSpacing && this.root.push(new ce("w:doNotUseHTMLParagraphAutoSpacing", e.doNotUseHTMLParagraphAutoSpacing)), e.layoutRawTableWidth && this.root.push(new ce("w:layoutRawTableWidth", e.layoutRawTableWidth)), e.layoutTableRowsApart && this.root.push(new ce("w:layoutTableRowsApart", e.layoutTableRowsApart)), e.useWord97LineBreakRules && this.root.push(new ce("w:useWord97LineBreakRules", e.useWord97LineBreakRules)), e.doNotBreakWrappedTables && this.root.push(new ce("w:doNotBreakWrappedTables", e.doNotBreakWrappedTables)), e.doNotSnapToGridInCell && this.root.push(new ce("w:doNotSnapToGridInCell", e.doNotSnapToGridInCell)), e.selectFieldWithFirstOrLastCharacter && this.root.push(new ce("w:selectFldWithFirstOrLastChar", e.selectFieldWithFirstOrLastCharacter)), e.applyBreakingRules && this.root.push(new ce("w:applyBreakingRules", e.applyBreakingRules)), e.doNotWrapTextWithPunctuation && this.root.push(new ce("w:doNotWrapTextWithPunct", e.doNotWrapTextWithPunctuation)), e.doNotUseEastAsianBreakRules && this.root.push(new ce("w:doNotUseEastAsianBreakRules", e.doNotUseEastAsianBreakRules)), e.useWord2002TableStyleRules && this.root.push(new ce("w:useWord2002TableStyleRules", e.useWord2002TableStyleRules)), e.growAutofit && this.root.push(new ce("w:growAutofit", e.growAutofit)), e.useFELayout && this.root.push(new ce("w:useFELayout", e.useFELayout)), e.useNormalStyleForList && this.root.push(new ce("w:useNormalStyleForList", e.useNormalStyleForList)), e.doNotUseIndentAsNumberingTabStop && this.root.push(new ce("w:doNotUseIndentAsNumberingTabStop", e.doNotUseIndentAsNumberingTabStop)), e.useAlternateEastAsianLineBreakRules && this.root.push(new ce("w:useAltKinsokuLineBreakRules", e.useAlternateEastAsianLineBreakRules)), e.allowSpaceOfSameStyleInTable && this.root.push(new ce("w:allowSpaceOfSameStyleInTable", e.allowSpaceOfSameStyleInTable)), e.doNotSuppressIndentation && this.root.push(new ce("w:doNotSuppressIndentation", e.doNotSuppressIndentation)), e.doNotAutofitConstrainedTables && this.root.push(new ce("w:doNotAutofitConstrainedTables", e.doNotAutofitConstrainedTables)), e.autofitToFirstFixedWidthCell && this.root.push(new ce("w:autofitToFirstFixedWidthCell", e.autofitToFirstFixedWidthCell)), e.underlineTabInNumberingList && this.root.push(new ce("w:underlineTabInNumList", e.underlineTabInNumberingList)), e.displayHangulFixedWidth && this.root.push(new ce("w:displayHangulFixedWidth", e.displayHangulFixedWidth)), e.splitPgBreakAndParaMark && this.root.push(new ce("w:splitPgBreakAndParaMark", e.splitPgBreakAndParaMark)), e.doNotVerticallyAlignCellWithSp && this.root.push(new ce("w:doNotVertAlignCellWithSp", e.doNotVerticallyAlignCellWithSp)), e.doNotBreakConstrainedForcedTable && this.root.push(new ce("w:doNotBreakConstrainedForcedTable", e.doNotBreakConstrainedForcedTable)), e.ignoreVerticalAlignmentInTextboxes && this.root.push(new ce("w:doNotVertAlignInTxbx", e.ignoreVerticalAlignmentInTextboxes)), e.useAnsiKerningPairs && this.root.push(new ce("w:useAnsiKerningPairs", e.useAnsiKerningPairs)), e.cachedColumnBalance && this.root.push(new ce("w:cachedColBalance", e.cachedColumnBalance)), e.version && this.root.push(Uf(e.version));
  }
}, jf = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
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
}, zf = class extends ae {
  constructor(e) {
    var t, r, n, s, i, u, a, c;
    super("w:settings"), this.root.push(new jf({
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
    })), this.root.push(new ce("w:displayBackgroundShape", !0)), e.embedFonts !== void 0 && this.root.push(new ce("w:embedTrueTypeFonts", e.embedFonts)), e.trackRevisions !== void 0 && this.root.push(new ce("w:trackRevisions", e.trackRevisions)), e.defaultTabStop !== void 0 && this.root.push(new Lt("w:defaultTabStop", e.defaultTabStop)), ((t = e.hyphenation) === null || t === void 0 ? void 0 : t.autoHyphenation) !== void 0 && this.root.push(new ce("w:autoHyphenation", e.hyphenation.autoHyphenation)), ((r = e.hyphenation) === null || r === void 0 ? void 0 : r.consecutiveHyphenLimit) !== void 0 && this.root.push(new Lt("w:consecutiveHyphenLimit", e.hyphenation.consecutiveHyphenLimit)), ((n = e.hyphenation) === null || n === void 0 ? void 0 : n.hyphenationZone) !== void 0 && this.root.push(new Lt("w:hyphenationZone", e.hyphenation.hyphenationZone)), ((s = e.hyphenation) === null || s === void 0 ? void 0 : s.doNotHyphenateCaps) !== void 0 && this.root.push(new ce("w:doNotHyphenateCaps", e.hyphenation.doNotHyphenateCaps)), e.evenAndOddHeaders !== void 0 && this.root.push(new ce("w:evenAndOddHeaders", e.evenAndOddHeaders)), e.updateFields !== void 0 && this.root.push(new ce("w:updateFields", e.updateFields)), this.root.push(new Wf(fe(fe({}, (i = e.compatibility) !== null && i !== void 0 ? i : {}), {}, { version: (u = (a = (c = e.compatibility) === null || c === void 0 ? void 0 : c.version) !== null && a !== void 0 ? a : e.compatibilityModeVersion) !== null && u !== void 0 ? u : 15 })));
  }
}, Va = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", { val: "w:val" });
  }
}, Hf = class extends ae {
  constructor(e) {
    super("w:name"), this.root.push(new Va({ val: e }));
  }
}, $f = class extends ae {
  constructor(e) {
    super("w:uiPriority"), this.root.push(new Va({ val: Se(e) }));
  }
}, Gf = class extends ve {
  constructor(...e) {
    super(...e), Y(this, "xmlKeys", {
      type: "w:type",
      styleId: "w:styleId",
      default: "w:default",
      customStyle: "w:customStyle"
    });
  }
}, bn = class extends ae {
  constructor(e, t) {
    super("w:style"), this.root.push(new Gf(e)), t.name && this.root.push(new Hf(t.name)), t.basedOn && this.root.push(new Ye("w:basedOn", t.basedOn)), t.next && this.root.push(new Ye("w:next", t.next)), t.link && this.root.push(new Ye("w:link", t.link)), t.uiPriority !== void 0 && this.root.push(new $f(t.uiPriority)), t.semiHidden !== void 0 && this.root.push(new ce("w:semiHidden", t.semiHidden)), t.unhideWhenUsed !== void 0 && this.root.push(new ce("w:unhideWhenUsed", t.unhideWhenUsed)), t.quickFormat !== void 0 && this.root.push(new ce("w:qFormat", t.quickFormat));
  }
}, xt = class extends bn {
  constructor(e) {
    super({
      type: "paragraph",
      styleId: e.id
    }, e), Y(this, "paragraphProperties", void 0), Y(this, "runProperties", void 0), this.paragraphProperties = new yt(e.paragraph, { implicitListParagraphStyle: !1 }), this.runProperties = new it(e.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties);
  }
}, Et = class extends bn {
  constructor(e) {
    super({
      type: "character",
      styleId: e.id
    }, fe({
      uiPriority: 99,
      unhideWhenUsed: !0
    }, e)), Y(this, "runProperties", void 0), this.runProperties = new it(e.run), this.root.push(this.runProperties);
  }
}, at = class extends xt {
  constructor(e) {
    super(fe({
      basedOn: "Normal",
      next: "Normal",
      quickFormat: !0
    }, e));
  }
}, Kf = class extends at {
  constructor(e) {
    super(fe({
      id: "Title",
      name: "Title"
    }, e));
  }
}, Vf = class extends at {
  constructor(e) {
    super(fe({
      id: "Heading1",
      name: "Heading 1"
    }, e));
  }
}, qf = class extends at {
  constructor(e) {
    super(fe({
      id: "Heading2",
      name: "Heading 2"
    }, e));
  }
}, Xf = class extends at {
  constructor(e) {
    super(fe({
      id: "Heading3",
      name: "Heading 3"
    }, e));
  }
}, Zf = class extends at {
  constructor(e) {
    super(fe({
      id: "Heading4",
      name: "Heading 4"
    }, e));
  }
}, Yf = class extends at {
  constructor(e) {
    super(fe({
      id: "Heading5",
      name: "Heading 5"
    }, e));
  }
}, Jf = class extends at {
  constructor(e) {
    super(fe({
      id: "Heading6",
      name: "Heading 6"
    }, e));
  }
}, Qf = class extends at {
  constructor(e) {
    super(fe({
      id: "Strong",
      name: "Strong"
    }, e));
  }
}, ed = class extends xt {
  constructor(e) {
    super(fe({
      id: "ListParagraph",
      name: "List Paragraph",
      basedOn: "Normal",
      quickFormat: !0
    }, e));
  }
}, td = class extends xt {
  constructor(e) {
    super(fe({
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
        lineRule: gt.AUTO
      } },
      run: { size: 20 }
    }, e));
  }
}, rd = class extends Et {
  constructor(e) {
    super(fe({
      id: "FootnoteReference",
      name: "footnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, e));
  }
}, nd = class extends Et {
  constructor(e) {
    super(fe({
      id: "FootnoteTextChar",
      name: "Footnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "FootnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, e));
  }
}, id = class extends xt {
  constructor(e) {
    super(fe({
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
        lineRule: gt.AUTO
      } },
      run: { size: 20 }
    }, e));
  }
}, ad = class extends Et {
  constructor(e) {
    super(fe({
      id: "EndnoteReference",
      name: "endnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, e));
  }
}, sd = class extends Et {
  constructor(e) {
    super(fe({
      id: "EndnoteTextChar",
      name: "Endnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "EndnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, e));
  }
}, od = class extends Et {
  constructor(e) {
    super(fe({
      id: "Hyperlink",
      name: "Hyperlink",
      basedOn: "DefaultParagraphFont",
      run: {
        color: "0563C1",
        underline: { type: $i.SINGLE }
      }
    }, e));
  }
}, ld = class extends bn {
  constructor() {
    super({
      type: "table",
      styleId: "TableNormal",
      default: !0
    }, {
      name: "Normal Table",
      uiPriority: 99,
      semiHidden: !0,
      unhideWhenUsed: !0
    }), this.root.push(new yn({
      indent: {
        size: 0,
        type: Be.DXA
      },
      cellMargin: {
        top: 0,
        left: 108,
        bottom: 0,
        right: 108
      }
    }));
  }
}, It = (e) => typeof e == "object" ? Object.keys(e)[0] : void 0, _n = (e) => {
  var t;
  return (t = [e["w:style"]].flat().find((r) => r._attr)) === null || t === void 0 ? void 0 : t._attr;
}, Jn = (e) => {
  var t;
  return (t = _n(e)) === null || t === void 0 ? void 0 : t["w:styleId"];
}, ud = (e) => {
  var t;
  const r = _n(e);
  return ((t = r == null ? void 0 : r["w:type"]) !== null && t !== void 0 ? t : "paragraph") === "paragraph" && (r == null ? void 0 : r["w:default"]) !== void 0 && ![
    "0",
    "false",
    "off"
  ].includes(String(r["w:default"]));
}, cd = (e) => ({ "w:style": [e["w:style"]].flat().map((t) => t._attr ? { _attr: fe(fe({}, t._attr), {}, { "w:default": "1" }) } : t) }), Nr = class extends ae {
  constructor(e) {
    if (super("w:styles"), e.initialStyles && this.root.push(e.initialStyles), e.importedStyles) for (const t of e.importedStyles) this.root.push(t);
    if (e.paragraphStyles) for (const t of e.paragraphStyles) this.root.push(new xt(t));
    if (e.characterStyles) for (const t of e.characterStyles) this.root.push(new Et(t));
  }
  /**
  * Writes the styles in the schema's order: the document defaults, the latent styles, then the styles. A style id
  * can only be used once, so a style replaces an earlier one with its id. That way external styles replace docx's
  * default styles, and paragraph and character styles replace the default and imported ones. Of several document
  * defaults, or several latent styles, the last is kept. Normal is marked as the default paragraph style when no
  * style is.
  */
  prepForXml(e) {
    const t = super.prepForXml(e), r = t["w:styles"];
    if (!Array.isArray(r)) return t;
    const n = (a) => r.filter((c) => It(c) === a), s = r.map((a) => It(a) === "w:style" ? Jn(a) : void 0), i = r.filter((a, c) => ![
      "_attr",
      "w:docDefaults",
      "w:latentStyles"
    ].includes(It(a)) && (s[c] === void 0 || s.lastIndexOf(s[c]) === c)), u = i.some((a) => It(a) === "w:style" && ud(a)) ? i : i.map((a) => {
      var c, d;
      return It(a) === "w:style" && Jn(a) === "Normal" && ((c = (d = _n(a)) === null || d === void 0 ? void 0 : d["w:type"]) !== null && c !== void 0 ? c : "paragraph") === "paragraph" ? cd(a) : a;
    });
    return { "w:styles": [
      ...n("_attr"),
      ...n("w:docDefaults").slice(-1),
      ...n("w:latentStyles").slice(-1),
      ...u
    ] };
  }
}, hd = class extends ae {
  constructor(e) {
    super("w:pPrDefault"), this.root.push(new yt(e, { implicitListParagraphStyle: !1 }));
  }
}, fd = class extends ae {
  constructor(e) {
    super("w:rPrDefault"), this.root.push(new it(e));
  }
}, dd = class extends ae {
  constructor(e) {
    super("w:docDefaults"), Y(this, "runPropertiesDefaults", void 0), Y(this, "paragraphPropertiesDefaults", void 0), this.runPropertiesDefaults = new fd(e.run), this.paragraphPropertiesDefaults = new hd(e.paragraph), this.root.push(this.runPropertiesDefaults), this.root.push(this.paragraphPropertiesDefaults);
  }
}, pd = class {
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
    const t = (0, Ri.xml2js)(e, { compact: !1 });
    let r;
    for (const s of t.elements || []) s.name === "w:styles" && (r = s);
    if (r === void 0) throw new Error("can not find styles element");
    const n = r.elements || [];
    return {
      initialStyles: new uo(r.attributes),
      importedStyles: n.map((s) => on(s))
    };
  }
}, qa = (e = {}) => {
  var t;
  return {
    normal: new xt({
      id: "Normal",
      name: "Normal",
      quickFormat: !0
    }),
    normalTable: new ld(),
    document: new dd((t = e.document) !== null && t !== void 0 ? t : {}),
    title: new Kf(fe({ run: { size: 56 } }, e.title)),
    heading1: new Vf(fe({ run: {
      color: "2E74B5",
      size: 32
    } }, e.heading1)),
    heading2: new qf(fe({ run: {
      color: "2E74B5",
      size: 26
    } }, e.heading2)),
    heading3: new Xf(fe({ run: {
      color: "1F4D78",
      size: 24
    } }, e.heading3)),
    heading4: new Zf(fe({ run: {
      color: "2E74B5",
      italics: !0
    } }, e.heading4)),
    heading5: new Yf(fe({ run: { color: "2E74B5" } }, e.heading5)),
    heading6: new Jf(fe({ run: { color: "1F4D78" } }, e.heading6)),
    strong: new Qf(fe({ run: { bold: !0 } }, e.strong)),
    listParagraph: new ed(e.listParagraph || {}),
    hyperlink: new od(e.hyperlink || {}),
    footnoteReference: new rd(e.footnoteReference || {}),
    footnoteText: new td(e.footnoteText || {}),
    footnoteTextChar: new nd(e.footnoteTextChar || {}),
    endnoteReference: new ad(e.endnoteReference || {}),
    endnoteText: new id(e.endnoteText || {}),
    endnoteTextChar: new sd(e.endnoteTextChar || {})
  };
}, Qn = class {
  newInstance(e = {}) {
    return {
      initialStyles: new vr([
        "mc",
        "r",
        "w",
        "w14",
        "w15"
      ], "w14 w15"),
      importedStyles: Object.values(qa(e))
    };
  }
}, Xa = {
  headings: {
    latin: "Calibri Light",
    panose: "020F0302020204030204"
  },
  body: {
    latin: "Calibri",
    panose: "020F0502020204030204"
  }
}, md = [
  [
    "Jpan",
    "游ゴシック Light",
    "游明朝"
  ],
  ["Hang", "맑은 고딕"],
  [
    "Hans",
    "等线 Light",
    "等线"
  ],
  ["Hant", "新細明體"],
  [
    "Arab",
    "Times New Roman",
    "Arial"
  ],
  [
    "Hebr",
    "Times New Roman",
    "Arial"
  ],
  [
    "Thai",
    "Angsana New",
    "Cordia New"
  ],
  ["Ethi", "Nyala"],
  ["Beng", "Vrinda"],
  ["Gujr", "Shruti"],
  [
    "Khmr",
    "MoolBoran",
    "DaunPenh"
  ],
  ["Knda", "Tunga"],
  ["Guru", "Raavi"],
  ["Cans", "Euphemia"],
  ["Cher", "Plantagenet Cherokee"],
  ["Yiii", "Microsoft Yi Baiti"],
  ["Tibt", "Microsoft Himalaya"],
  ["Thaa", "MV Boli"],
  ["Deva", "Mangal"],
  ["Telu", "Gautami"],
  ["Taml", "Latha"],
  ["Syrc", "Estrangelo Edessa"],
  ["Orya", "Kalinga"],
  ["Mlym", "Kartika"],
  ["Laoo", "DokChampa"],
  ["Sinh", "Iskoola Pota"],
  ["Mong", "Mongolian Baiti"],
  [
    "Viet",
    "Times New Roman",
    "Arial"
  ],
  ["Uigh", "Microsoft Uighur"],
  ["Geor", "Sylfaen"],
  ["Armn", "Arial"],
  ["Bugi", "Leelawadee UI"],
  ["Bopo", "Microsoft JhengHei"],
  ["Java", "Javanese Text"],
  ["Lisu", "Segoe UI"],
  ["Mymr", "Myanmar Text"],
  ["Nkoo", "Ebrima"],
  ["Olck", "Nirmala UI"],
  ["Osma", "Ebrima"],
  ["Phag", "Phagspa"],
  ["Syrn", "Estrangelo Edessa"],
  ["Syrj", "Estrangelo Edessa"],
  ["Syre", "Estrangelo Edessa"],
  ["Sora", "Nirmala UI"],
  ["Tale", "Microsoft Tai Le"],
  ["Talu", "Microsoft New Tai Lue"],
  ["Tfng", "Ebrima"]
], Or = (e, t, r) => new se({
  name: e,
  attributes: {
    typeface: {
      key: "typeface",
      value: t
    },
    panose: {
      key: "panose",
      value: r
    }
  }
}), vd = (e, t) => {
  const r = t[e], n = typeof r == "string" ? r : r == null ? void 0 : r.latin;
  return n ?? Xa[e].latin;
}, ei = (e, t) => {
  const r = t[e], { eastAsia: n = "", complexScript: s = "" } = typeof r == "object" ? r : {}, i = vd(e, t), u = Xa[e];
  return new se({
    name: e === "headings" ? "a:majorFont" : "a:minorFont",
    children: [
      Or("a:latin", i, i === u.latin ? u.panose : void 0),
      Or("a:ea", n),
      Or("a:cs", s),
      ...md.map(([a, c, d = c]) => new se({
        name: "a:font",
        attributes: {
          script: {
            key: "script",
            value: a
          },
          typeface: {
            key: "typeface",
            value: e === "headings" ? c : d
          }
        }
      }))
    ]
  });
}, wd = (e, t = {}) => new se({
  name: "a:fontScheme",
  attributes: { name: {
    key: "name",
    value: e
  } },
  children: [ei("headings", t), ei("body", t)]
}), Za = (e = []) => new se({
  name: "a:schemeClr",
  attributes: { value: {
    key: "val",
    value: "phClr"
  } },
  children: e.map(([t, r]) => new se({
    name: `a:${t}`,
    attributes: { value: {
      key: "val",
      value: r
    } }
  }))
}), nr = (e) => new se({
  name: "a:solidFill",
  children: [Za(e)]
}), Pr = (e) => new se({
  name: "a:gradFill",
  attributes: { rotateWithShape: {
    key: "rotWithShape",
    value: !0
  } },
  children: [new se({
    name: "a:gsLst",
    children: e.map((t, r) => new se({
      name: "a:gs",
      attributes: { position: {
        key: "pos",
        value: r * 5e4
      } },
      children: [Za(t)]
    }))
  }), new se({
    name: "a:lin",
    attributes: {
      angle: {
        key: "ang",
        value: 54e5
      },
      scaled: {
        key: "scaled",
        value: !1
      }
    }
  })]
}), Fr = (e) => new se({
  name: "a:ln",
  attributes: {
    width: {
      key: "w",
      value: e
    },
    cap: {
      key: "cap",
      value: "flat"
    },
    compound: {
      key: "cmpd",
      value: "sng"
    },
    alignment: {
      key: "algn",
      value: "ctr"
    }
  },
  children: [
    nr(),
    new se({
      name: "a:prstDash",
      attributes: { value: {
        key: "val",
        value: "solid"
      } }
    }),
    new se({
      name: "a:miter",
      attributes: { limit: {
        key: "lim",
        value: 8e5
      } }
    })
  ]
}), Dr = (e) => new se({
  name: "a:effectStyle",
  children: [new se({
    name: "a:effectLst",
    children: e
  })]
}), gd = () => new se({
  name: "a:outerShdw",
  attributes: {
    blurRadius: {
      key: "blurRad",
      value: 57150
    },
    distance: {
      key: "dist",
      value: 19050
    },
    direction: {
      key: "dir",
      value: 54e5
    },
    alignment: {
      key: "algn",
      value: "ctr"
    },
    rotateWithShape: {
      key: "rotWithShape",
      value: !1
    }
  },
  children: [new se({
    name: "a:srgbClr",
    attributes: { value: {
      key: "val",
      value: "000000"
    } },
    children: [new se({
      name: "a:alpha",
      attributes: { value: {
        key: "val",
        value: 63e3
      } }
    })]
  })]
}), yd = () => new se({
  name: "a:fmtScheme",
  attributes: { name: {
    key: "name",
    value: "Office"
  } },
  children: [
    new se({
      name: "a:fillStyleLst",
      children: [
        nr(),
        Pr([
          [
            ["lumMod", 11e4],
            ["satMod", 105e3],
            ["tint", 67e3]
          ],
          [
            ["lumMod", 105e3],
            ["satMod", 103e3],
            ["tint", 73e3]
          ],
          [
            ["lumMod", 105e3],
            ["satMod", 109e3],
            ["tint", 81e3]
          ]
        ]),
        Pr([
          [
            ["satMod", 103e3],
            ["lumMod", 102e3],
            ["tint", 94e3]
          ],
          [
            ["satMod", 11e4],
            ["lumMod", 1e5],
            ["shade", 1e5]
          ],
          [
            ["lumMod", 99e3],
            ["satMod", 12e4],
            ["shade", 78e3]
          ]
        ])
      ]
    }),
    new se({
      name: "a:lnStyleLst",
      children: [
        Fr(6350),
        Fr(12700),
        Fr(19050)
      ]
    }),
    new se({
      name: "a:effectStyleLst",
      children: [
        Dr([]),
        Dr([]),
        Dr([gd()])
      ]
    }),
    new se({
      name: "a:bgFillStyleLst",
      children: [
        nr(),
        nr([["tint", 95e3], ["satMod", 17e4]]),
        Pr([
          [
            ["tint", 93e3],
            ["satMod", 15e4],
            ["shade", 98e3],
            ["lumMod", 102e3]
          ],
          [
            ["tint", 98e3],
            ["satMod", 13e4],
            ["shade", 9e4],
            ["lumMod", 103e3]
          ],
          [["shade", 63e3], ["satMod", 12e4]]
        ])
      ]
    })
  ]
}), bd = class extends ae {
  constructor({ name: e = "Office Theme", colors: t, fonts: r } = {}) {
    super("a:theme"), Y(this, "colors", void 0), this.colors = Wi(t), this.root.push(new Zr({
      namespace: {
        key: "xmlns:a",
        value: "http://schemas.openxmlformats.org/drawingml/2006/main"
      },
      name: {
        key: "name",
        value: e
      }
    })), this.root.push(new se({
      name: "a:themeElements",
      children: [
        yo(t ? e : "Office", t),
        wd(r ? e : "Office", r),
        yd()
      ]
    })), this.root.push(new se({ name: "a:objectDefaults" })), this.root.push(new se({ name: "a:extraClrSchemeLst" }));
  }
  /**
  * The hex color of each of the theme's colors. The system's window text and window colors are black and white.
  */
  get Colors() {
    return this.colors;
  }
}, _d = class {
  constructor(e) {
    var t, r, n, s, i, u, a, c, d, y, b, S, w;
    if (Y(this, "currentRelationshipId", 1), Y(this, "documentWrapper", void 0), Y(this, "headers", []), Y(this, "footers", []), Y(this, "coreProperties", void 0), Y(this, "numbering", void 0), Y(this, "media", void 0), Y(this, "fileRelationships", void 0), Y(this, "footnotesWrapper", void 0), Y(this, "endnotesWrapper", void 0), Y(this, "settings", void 0), Y(this, "contentTypes", void 0), Y(this, "customProperties", void 0), Y(this, "appProperties", void 0), Y(this, "styles", void 0), Y(this, "comments", void 0), Y(
      this,
      /** Extended comment data for reply threading and resolved state (word/commentsExtended.xml). */
      "commentsExtended",
      void 0
    ), Y(
      this,
      /** Durable comment id mapping (word/commentsIds.xml). */
      "commentsIds",
      void 0
    ), Y(this, "fontWrapper", void 0), Y(this, "theme", void 0), Y(this, "packageParts", void 0), this.coreProperties = new Hh(fe(fe({}, e), {}, {
      creator: (t = e.creator) !== null && t !== void 0 ? t : "Un-named",
      revision: (r = e.revision) !== null && r !== void 0 ? r : 1,
      lastModifiedBy: (n = e.lastModifiedBy) !== null && n !== void 0 ? n : "Un-named"
    })), this.numbering = new Lf(e.numbering ? e.numbering : { config: [] }), this.comments = new dc((s = e.comments) !== null && s !== void 0 ? s : { children: [] }), this.comments.ThreadData && (this.commentsExtended = new wc(this.comments.ThreadData)), this.comments.CommentIdsData && (this.commentsIds = new _c(this.comments.CommentIdsData)), this.fileRelationships = new Ce(), this.customProperties = new Xh((i = e.customProperties) !== null && i !== void 0 ? i : []), this.appProperties = new Wh(), this.footnotesWrapper = new mf(), this.endnotesWrapper = new sf(), this.contentTypes = new zh(), this.packageParts = new Mf(this.contentTypes), this.documentWrapper = new Jh({
      background: e.background,
      pageNumbers: e.pageNumbers
    }), this.settings = new zf({
      compatibilityModeVersion: e.compatabilityModeVersion,
      compatibility: e.compatibility,
      evenAndOddHeaders: !!e.evenAndOddHeaderAndFooters,
      trackRevisions: (u = e.features) === null || u === void 0 ? void 0 : u.trackRevisions,
      updateFields: (a = e.features) === null || a === void 0 ? void 0 : a.updateFields,
      embedFonts: !((c = e.fonts) === null || c === void 0) && c.length ? !0 : void 0,
      defaultTabStop: e.defaultTabStop,
      hyphenation: {
        autoHyphenation: (d = e.hyphenation) === null || d === void 0 ? void 0 : d.autoHyphenation,
        hyphenationZone: (y = e.hyphenation) === null || y === void 0 ? void 0 : y.hyphenationZone,
        consecutiveHyphenLimit: (b = e.hyphenation) === null || b === void 0 ? void 0 : b.consecutiveHyphenLimit,
        doNotHyphenateCaps: (S = e.hyphenation) === null || S === void 0 ? void 0 : S.doNotHyphenateCaps
      }
    }), this.media = new yf(), e.externalStyles !== void 0) {
      var f, v, x, k;
      const _ = (f = (v = e.styles) === null || v === void 0 ? void 0 : v.default) !== null && f !== void 0 ? f : {}, T = Object.entries(qa(_)), A = ([m]) => _[m] !== void 0, E = new pd().newInstance(e.externalStyles);
      this.styles = new Nr(fe(fe({}, E), {}, {
        paragraphStyles: (x = e.styles) === null || x === void 0 ? void 0 : x.paragraphStyles,
        characterStyles: (k = e.styles) === null || k === void 0 ? void 0 : k.characterStyles,
        importedStyles: [
          ...T.filter((m) => !A(m)).map(([, m]) => m),
          ...E.importedStyles,
          ...T.filter(A).map(([, m]) => m)
        ]
      }));
    } else if (e.styles) {
      const _ = new Qn().newInstance(e.styles.default);
      this.styles = new Nr(fe(fe({}, _), e.styles));
    } else {
      const _ = new Qn();
      this.styles = new Nr(_.newInstance());
    }
    this.addDefaultRelationships();
    for (const _ of e.sections) this.addSection(_);
    if (e.footnotes) for (const _ in e.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(_), e.footnotes[_].children);
    if (e.endnotes) for (const _ in e.endnotes) this.endnotesWrapper.View.createEndnote(parseFloat(_), e.endnotes[_].children);
    this.fontWrapper = new Na((w = e.fonts) !== null && w !== void 0 ? w : []), this.theme = new bd(e.theme), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "theme/theme1.xml");
  }
  addSection({ headers: e = {}, footers: t = {}, children: r, properties: n }) {
    this.documentWrapper.View.Body.addSection(fe(fe({}, n), {}, {
      headerWrapperGroup: {
        default: e.default ? this.createHeader(e.default) : void 0,
        first: e.first ? this.createHeader(e.first) : void 0,
        even: e.even ? this.createHeader(e.even) : void 0
      },
      footerWrapperGroup: {
        default: t.default ? this.createFooter(t.default) : void 0,
        first: t.first ? this.createFooter(t.first) : void 0,
        even: t.even ? this.createFooter(t.even) : void 0
      }
    }));
    for (const s of r) this.documentWrapper.View.add(s);
  }
  createHeader(e) {
    const t = new gf(this.media, this.currentRelationshipId++);
    for (const r of e.options.children) t.add(r);
    return this.addHeaderToDocument(t), t;
  }
  createFooter(e) {
    const t = new uf(this.media, this.currentRelationshipId++);
    for (const r of e.options.children) t.add(r);
    return this.addFooterToDocument(t), t;
  }
  addHeaderToDocument(e, t = vt.DEFAULT) {
    this.headers.push({
      header: e,
      type: t
    }), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`), this.contentTypes.addHeader(this.headers.length);
  }
  addFooterToDocument(e, t = vt.DEFAULT) {
    this.footers.push({
      footer: e,
      type: t
    }), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`), this.contentTypes.addFooter(this.footers.length);
  }
  addDefaultRelationships() {
    this.fileRelationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", "word/document.xml"), this.fileRelationships.addRelationship(2, "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml"), this.fileRelationships.addRelationship(3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", "docProps/app.xml"), this.fileRelationships.addRelationship(4, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties", "docProps/custom.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", "styles.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", "numbering.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", "footnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes", "endnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", "settings.xml"), this.comments.IsEmpty || (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", "comments.xml"), this.contentTypes.addComments()), this.commentsExtended && (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2011/relationships/commentsExtended", "commentsExtended.xml"), this.contentTypes.addCommentsExtended()), this.commentsIds && (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2016/09/relationships/commentsIds", "commentsIds.xml"), this.contentTypes.addCommentsIds());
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
  /** Durable comment id part. Undefined when no comment carries a durableId. */
  get CommentsIds() {
    return this.commentsIds;
  }
  get FontTable() {
    return this.fontWrapper;
  }
  /** The document's theme (word/theme/theme1.xml). */
  get Theme() {
    return this.theme;
  }
  /** The parts that drawings, such as charts, add to the package when it is written. */
  get PackageParts() {
    return this.packageParts;
  }
}, xd = class {
  constructor(e = { children: [] }) {
    Y(this, "options", void 0), this.options = e;
  }
}, Ed = class {
  constructor(e = { children: [] }) {
    Y(this, "options", void 0), this.options = e;
  }
}, Sd = /* @__PURE__ */ he(((e, t) => {
  bt(), nt();
  /*!
  
  JSZip v3.10.2 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  */
  (function(r) {
    typeof e == "object" && typeof t < "u" ? t.exports = r() : typeof define == "function" && define.amd ? define([], r) : (typeof window < "u" ? window : typeof Re < "u" ? Re : typeof self < "u" ? self : this).JSZip = r();
  })(function() {
    return (function r(n, s, i) {
      function u(d, y) {
        if (!s[d]) {
          if (!n[d]) {
            var b = typeof Zt == "function" && Zt;
            if (!y && b) return b(d, !0);
            if (a) return a(d, !0);
            var S = /* @__PURE__ */ new Error("Cannot find module '" + d + "'");
            throw S.code = "MODULE_NOT_FOUND", S;
          }
          var w = s[d] = { exports: {} };
          n[d][0].call(w.exports, function(f) {
            var v = n[d][1][f];
            return u(v || f);
          }, w, w.exports, r, n, s, i);
        }
        return s[d].exports;
      }
      for (var a = typeof Zt == "function" && Zt, c = 0; c < i.length; c++) u(i[c]);
      return u;
    })({
      1: [function(r, n, s) {
        var i = r("./utils"), u = r("./support"), a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        s.encode = function(c) {
          for (var d, y, b, S, w, f, v, x = [], k = 0, _ = c.length, T = _, A = i.getTypeOf(c) !== "string"; k < c.length; ) T = _ - k, b = A ? (d = c[k++], y = k < _ ? c[k++] : 0, k < _ ? c[k++] : 0) : (d = c.charCodeAt(k++), y = k < _ ? c.charCodeAt(k++) : 0, k < _ ? c.charCodeAt(k++) : 0), S = d >> 2, w = (3 & d) << 4 | y >> 4, f = 1 < T ? (15 & y) << 2 | b >> 6 : 64, v = 2 < T ? 63 & b : 64, x.push(a.charAt(S) + a.charAt(w) + a.charAt(f) + a.charAt(v));
          return x.join("");
        }, s.decode = function(c) {
          var d, y, b, S, w, f, v = 0, x = 0, k = "data:";
          if (c.substr(0, k.length) === k) throw new Error("Invalid base64 input, it looks like a data url.");
          var _, T = 3 * (c = c.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
          if (c.charAt(c.length - 1) === a.charAt(64) && T--, c.charAt(c.length - 2) === a.charAt(64) && T--, T % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
          for (_ = u.uint8array ? new Uint8Array(0 | T) : new Array(0 | T); v < c.length; ) d = a.indexOf(c.charAt(v++)) << 2 | (S = a.indexOf(c.charAt(v++))) >> 4, y = (15 & S) << 4 | (w = a.indexOf(c.charAt(v++))) >> 2, b = (3 & w) << 6 | (f = a.indexOf(c.charAt(v++))), _[x++] = d, w !== 64 && (_[x++] = y), f !== 64 && (_[x++] = b);
          return _;
        };
      }, {
        "./support": 30,
        "./utils": 32
      }],
      2: [function(r, n, s) {
        var i = r("./external"), u = r("./stream/DataWorker"), a = r("./stream/Crc32Probe"), c = r("./stream/DataLengthProbe");
        function d(y, b, S, w, f) {
          this.compressedSize = y, this.uncompressedSize = b, this.crc32 = S, this.compression = w, this.compressedContent = f;
        }
        d.prototype = {
          getContentWorker: function() {
            var y = new u(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new c("data_length")), b = this;
            return y.on("end", function() {
              if (this.streamInfo.data_length !== b.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
            }), y;
          },
          getCompressedWorker: function() {
            return new u(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
          }
        }, d.createWorkerFrom = function(y, b, S) {
          return y.pipe(new a()).pipe(new c("uncompressedSize")).pipe(b.compressWorker(S)).pipe(new c("compressedSize")).withStreamInfo("compression", b);
        }, n.exports = d;
      }, {
        "./external": 6,
        "./stream/Crc32Probe": 25,
        "./stream/DataLengthProbe": 26,
        "./stream/DataWorker": 27
      }],
      3: [function(r, n, s) {
        var i = r("./stream/GenericWorker");
        s.STORE = {
          magic: "\0\0",
          compressWorker: function() {
            return new i("STORE compression");
          },
          uncompressWorker: function() {
            return new i("STORE decompression");
          }
        }, s.DEFLATE = r("./flate");
      }, {
        "./flate": 7,
        "./stream/GenericWorker": 28
      }],
      4: [function(r, n, s) {
        var i = r("./utils"), u = (function() {
          for (var a, c = [], d = 0; d < 256; d++) {
            a = d;
            for (var y = 0; y < 8; y++) a = 1 & a ? 3988292384 ^ a >>> 1 : a >>> 1;
            c[d] = a;
          }
          return c;
        })();
        n.exports = function(a, c) {
          return a !== void 0 && a.length ? i.getTypeOf(a) !== "string" ? (function(d, y, b, S) {
            var w = u, f = S + b;
            d ^= -1;
            for (var v = S; v < f; v++) d = d >>> 8 ^ w[255 & (d ^ y[v])];
            return -1 ^ d;
          })(0 | c, a, a.length, 0) : (function(d, y, b, S) {
            var w = u, f = S + b;
            d ^= -1;
            for (var v = S; v < f; v++) d = d >>> 8 ^ w[255 & (d ^ y.charCodeAt(v))];
            return -1 ^ d;
          })(0 | c, a, a.length, 0) : 0;
        };
      }, { "./utils": 32 }],
      5: [function(r, n, s) {
        s.base64 = !1, s.binary = !1, s.dir = !1, s.createFolders = !0, s.date = null, s.compression = null, s.compressionOptions = null, s.comment = null, s.unixPermissions = null, s.dosPermissions = null;
      }, {}],
      6: [function(r, n, s) {
        var i = null;
        i = typeof Promise < "u" ? Promise : r("lie"), n.exports = { Promise: i };
      }, { lie: 37 }],
      7: [function(r, n, s) {
        var i = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u", u = r("pako"), a = r("./utils"), c = r("./stream/GenericWorker"), d = i ? "uint8array" : "array";
        function y(b, S) {
          c.call(this, "FlateWorker/" + b), this._pako = null, this._pakoAction = b, this._pakoOptions = S, this.meta = {};
        }
        s.magic = "\b\0", a.inherits(y, c), y.prototype.processChunk = function(b) {
          this.meta = b.meta, this._pako === null && this._createPako(), this._pako.push(a.transformTo(d, b.data), !1);
        }, y.prototype.flush = function() {
          c.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0);
        }, y.prototype.cleanUp = function() {
          c.prototype.cleanUp.call(this), this._pako = null;
        }, y.prototype._createPako = function() {
          this._pako = new u[this._pakoAction]({
            raw: !0,
            level: this._pakoOptions.level || -1
          });
          var b = this;
          this._pako.onData = function(S) {
            b.push({
              data: S,
              meta: b.meta
            });
          };
        }, s.compressWorker = function(b) {
          return new y("Deflate", b);
        }, s.uncompressWorker = function() {
          return new y("Inflate", {});
        };
      }, {
        "./stream/GenericWorker": 28,
        "./utils": 32,
        pako: 38
      }],
      8: [function(r, n, s) {
        function i(w, f) {
          var v, x = "";
          for (v = 0; v < f; v++) x += String.fromCharCode(255 & w), w >>>= 8;
          return x;
        }
        function u(w, f, v, x, k, _) {
          var T, A, E = w.file, m = w.compression, P = _ !== d.utf8encode, U = a.transformTo("string", _(E.name)), I = a.transformTo("string", d.utf8encode(E.name)), K = E.comment, ee = a.transformTo("string", _(K)), O = a.transformTo("string", d.utf8encode(K)), z = I.length !== E.name.length, R = O.length !== K.length, H = "", Q = "", q = "", le = E.dir, Z = E.date, te = {
            crc32: 0,
            compressedSize: 0,
            uncompressedSize: 0
          };
          f && !v || (te.crc32 = w.crc32, te.compressedSize = w.compressedSize, te.uncompressedSize = w.uncompressedSize);
          var V = 0;
          f && (V |= 8), P || !z && !R || (V |= 2048);
          var F = 0, X = 0;
          le && (F |= 16), k === "UNIX" ? (X = 798, F |= (function(re, pe) {
            var C = re;
            return re || (C = pe ? 16893 : 33204), (65535 & C) << 16;
          })(E.unixPermissions, le)) : (X = 20, F |= (function(re) {
            return 63 & (re || 0);
          })(E.dosPermissions)), T = Z.getUTCHours(), T <<= 6, T |= Z.getUTCMinutes(), T <<= 5, T |= Z.getUTCSeconds() / 2, A = Z.getUTCFullYear() - 1980, A <<= 4, A |= Z.getUTCMonth() + 1, A <<= 5, A |= Z.getUTCDate(), z && (Q = i(1, 1) + i(y(U), 4) + I, H += "up" + i(Q.length, 2) + Q), R && (q = i(1, 1) + i(y(ee), 4) + O, H += "uc" + i(q.length, 2) + q);
          var J = "";
          return J += `
\0`, J += i(V, 2), J += m.magic, J += i(T, 2), J += i(A, 2), J += i(te.crc32, 4), J += i(te.compressedSize, 4), J += i(te.uncompressedSize, 4), J += i(U.length, 2), J += i(H.length, 2), {
            fileRecord: b.LOCAL_FILE_HEADER + J + U + H,
            dirRecord: b.CENTRAL_FILE_HEADER + i(X, 2) + J + i(ee.length, 2) + "\0\0\0\0" + i(F, 4) + i(x, 4) + U + H + ee
          };
        }
        var a = r("../utils"), c = r("../stream/GenericWorker"), d = r("../utf8"), y = r("../crc32"), b = r("../signature");
        function S(w, f, v, x) {
          c.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = f, this.zipPlatform = v, this.encodeFileName = x, this.streamFiles = w, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
        }
        a.inherits(S, c), S.prototype.push = function(w) {
          var f = w.meta.percent || 0, v = this.entriesCount, x = this._sources.length;
          this.accumulate ? this.contentBuffer.push(w) : (this.bytesWritten += w.data.length, c.prototype.push.call(this, {
            data: w.data,
            meta: {
              currentFile: this.currentFile,
              percent: v ? (f + 100 * (v - x - 1)) / v : 100
            }
          }));
        }, S.prototype.openedSource = function(w) {
          this.currentSourceOffset = this.bytesWritten, this.currentFile = w.file.name;
          var f = this.streamFiles && !w.file.dir;
          if (f) {
            var v = u(w, f, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            this.push({
              data: v.fileRecord,
              meta: { percent: 0 }
            });
          } else this.accumulate = !0;
        }, S.prototype.closedSource = function(w) {
          this.accumulate = !1;
          var f = this.streamFiles && !w.file.dir, v = u(w, f, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          if (this.dirRecords.push(v.dirRecord), f) this.push({
            data: (function(x) {
              return b.DATA_DESCRIPTOR + i(x.crc32, 4) + i(x.compressedSize, 4) + i(x.uncompressedSize, 4);
            })(w),
            meta: { percent: 100 }
          });
          else for (this.push({
            data: v.fileRecord,
            meta: { percent: 0 }
          }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
          this.currentFile = null;
        }, S.prototype.flush = function() {
          for (var w = this.bytesWritten, f = 0; f < this.dirRecords.length; f++) this.push({
            data: this.dirRecords[f],
            meta: { percent: 100 }
          });
          var v = this.bytesWritten - w, x = (function(k, _, T, A, E) {
            var m = a.transformTo("string", E(A));
            return b.CENTRAL_DIRECTORY_END + "\0\0\0\0" + i(k, 2) + i(k, 2) + i(_, 4) + i(T, 4) + i(m.length, 2) + m;
          })(this.dirRecords.length, v, w, this.zipComment, this.encodeFileName);
          this.push({
            data: x,
            meta: { percent: 100 }
          });
        }, S.prototype.prepareNextSource = function() {
          this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
        }, S.prototype.registerPrevious = function(w) {
          this._sources.push(w);
          var f = this;
          return w.on("data", function(v) {
            f.processChunk(v);
          }), w.on("end", function() {
            f.closedSource(f.previous.streamInfo), f._sources.length ? f.prepareNextSource() : f.end();
          }), w.on("error", function(v) {
            f.error(v);
          }), this;
        }, S.prototype.resume = function() {
          return !!c.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0));
        }, S.prototype.error = function(w) {
          var f = this._sources;
          if (!c.prototype.error.call(this, w)) return !1;
          for (var v = 0; v < f.length; v++) try {
            f[v].error(w);
          } catch {
          }
          return !0;
        }, S.prototype.lock = function() {
          c.prototype.lock.call(this);
          for (var w = this._sources, f = 0; f < w.length; f++) w[f].lock();
        }, n.exports = S;
      }, {
        "../crc32": 4,
        "../signature": 23,
        "../stream/GenericWorker": 28,
        "../utf8": 31,
        "../utils": 32
      }],
      9: [function(r, n, s) {
        var i = r("../compressions"), u = r("./ZipFileWorker");
        s.generateWorker = function(a, c, d) {
          var y = new u(c.streamFiles, d, c.platform, c.encodeFileName), b = 0;
          try {
            a.forEach(function(S, w) {
              b++;
              var f = (function(_, T) {
                var A = _ || T, E = i[A];
                if (!E) throw new Error(A + " is not a valid compression method !");
                return E;
              })(w.options.compression, c.compression), v = w.options.compressionOptions || c.compressionOptions || {}, x = w.dir, k = w.date;
              w._compressWorker(f, v).withStreamInfo("file", {
                name: S,
                dir: x,
                date: k,
                comment: w.comment || "",
                unixPermissions: w.unixPermissions,
                dosPermissions: w.dosPermissions
              }).pipe(y);
            }), y.entriesCount = b;
          } catch (S) {
            y.error(S);
          }
          return y;
        };
      }, {
        "../compressions": 3,
        "./ZipFileWorker": 8
      }],
      10: [function(r, n, s) {
        function i() {
          if (!(this instanceof i)) return new i();
          if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
          this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
            var u = new i();
            for (var a in this) typeof this[a] != "function" && (u[a] = this[a]);
            return u;
          };
        }
        (i.prototype = r("./object")).loadAsync = r("./load"), i.support = r("./support"), i.defaults = r("./defaults"), i.version = "3.10.2", i.loadAsync = function(u, a) {
          return new i().loadAsync(u, a);
        }, i.external = r("./external"), n.exports = i;
      }, {
        "./defaults": 5,
        "./external": 6,
        "./load": 11,
        "./object": 15,
        "./support": 30
      }],
      11: [function(r, n, s) {
        var i = r("./utils"), u = r("./external"), a = r("./utf8"), c = r("./zipEntries"), d = r("./stream/Crc32Probe"), y = r("./nodejsUtils");
        function b(S) {
          return new u.Promise(function(w, f) {
            var v = S.decompressed.getContentWorker().pipe(new d());
            v.on("error", function(x) {
              f(x);
            }).on("end", function() {
              v.streamInfo.crc32 !== S.decompressed.crc32 ? f(/* @__PURE__ */ new Error("Corrupted zip : CRC32 mismatch")) : w();
            }).resume();
          });
        }
        n.exports = function(S, w) {
          var f = this;
          return w = i.extend(w || {}, {
            base64: !1,
            checkCRC32: !1,
            optimizedBinaryString: !1,
            createFolders: !1,
            decodeFileName: a.utf8decode
          }), y.isNode && y.isStream(S) ? u.Promise.reject(/* @__PURE__ */ new Error("JSZip can't accept a stream when loading a zip file.")) : i.prepareContent("the loaded zip file", S, !0, w.optimizedBinaryString, w.base64).then(function(v) {
            var x = new c(w);
            return x.load(v), x;
          }).then(function(v) {
            var x = [u.Promise.resolve(v)], k = v.files;
            if (w.checkCRC32) for (var _ = 0; _ < k.length; _++) x.push(b(k[_]));
            return u.Promise.all(x);
          }).then(function(v) {
            for (var x = v.shift(), k = x.files, _ = 0; _ < k.length; _++) {
              var T = k[_], A = T.fileNameStr, E = i.resolve(T.fileNameStr);
              f.file(E, T.decompressed, {
                binary: !0,
                optimizedBinaryString: !0,
                date: T.date,
                dir: T.dir,
                comment: T.fileCommentStr.length ? T.fileCommentStr : null,
                unixPermissions: T.unixPermissions,
                dosPermissions: T.dosPermissions,
                createFolders: w.createFolders
              }), T.dir || (f.file(E).unsafeOriginalName = A);
            }
            return x.zipComment.length && (f.comment = x.zipComment), f;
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
      12: [function(r, n, s) {
        var i = r("../utils"), u = r("../stream/GenericWorker");
        function a(c, d) {
          u.call(this, "Nodejs stream input adapter for " + c), this._upstreamEnded = !1, this._bindStream(d);
        }
        i.inherits(a, u), a.prototype._bindStream = function(c) {
          var d = this;
          (this._stream = c).pause(), c.on("data", function(y) {
            d.push({
              data: y,
              meta: { percent: 0 }
            });
          }).on("error", function(y) {
            d.isPaused ? this.generatedError = y : d.error(y);
          }).on("end", function() {
            d.isPaused ? d._upstreamEnded = !0 : d.end();
          });
        }, a.prototype.pause = function() {
          return !!u.prototype.pause.call(this) && (this._stream.pause(), !0);
        }, a.prototype.resume = function() {
          return !!u.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
        }, n.exports = a;
      }, {
        "../stream/GenericWorker": 28,
        "../utils": 32
      }],
      13: [function(r, n, s) {
        var i = r("readable-stream").Readable;
        function u(a, c, d) {
          i.call(this, c), this._helper = a;
          var y = this;
          a.on("data", function(b, S) {
            y.push(b) || y._helper.pause(), d && d(S);
          }).on("error", function(b) {
            y.emit("error", b);
          }).on("end", function() {
            y.push(null);
          });
        }
        r("../utils").inherits(u, i), u.prototype._read = function() {
          this._helper.resume();
        }, n.exports = u;
      }, {
        "../utils": 32,
        "readable-stream": 16
      }],
      14: [function(r, n, s) {
        n.exports = {
          isNode: typeof Buffer < "u",
          newBufferFrom: function(i, u) {
            if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(i, u);
            if (typeof i == "number") throw new Error('The "data" argument must not be a number');
            return new Buffer(i, u);
          },
          allocBuffer: function(i) {
            if (Buffer.alloc) return Buffer.alloc(i);
            var u = new Buffer(i);
            return u.fill(0), u;
          },
          isBuffer: function(i) {
            return Buffer.isBuffer(i);
          },
          isStream: function(i) {
            return i && typeof i.on == "function" && typeof i.pause == "function" && typeof i.resume == "function";
          }
        };
      }, {}],
      15: [function(r, n, s) {
        function i(A, E, m) {
          var P, U = a.getTypeOf(E), I = a.extend(m || {}, y);
          I.date = I.date || /* @__PURE__ */ new Date(), I.compression !== null && (I.compression = I.compression.toUpperCase()), typeof I.unixPermissions == "string" && (I.unixPermissions = parseInt(I.unixPermissions, 8)), I.unixPermissions && 16384 & I.unixPermissions && (I.dir = !0), I.dosPermissions && 16 & I.dosPermissions && (I.dir = !0), I.dir && (A = k(A)), I.createFolders && (P = x(A)) && _.call(this, P, !0);
          var K = U === "string" && I.binary === !1 && I.base64 === !1;
          m && m.binary !== void 0 || (I.binary = !K), (E instanceof b && E.uncompressedSize === 0 || I.dir || !E || E.length === 0) && (I.base64 = !1, I.binary = !0, E = "", I.compression = "STORE", U = "string");
          var ee = null;
          ee = E instanceof b || E instanceof c ? E : f.isNode && f.isStream(E) ? new v(A, E) : a.prepareContent(A, E, I.binary, I.optimizedBinaryString, I.base64);
          var O = new S(A, ee, I);
          this.files[A] = O;
        }
        var u = r("./utf8"), a = r("./utils"), c = r("./stream/GenericWorker"), d = r("./stream/StreamHelper"), y = r("./defaults"), b = r("./compressedObject"), S = r("./zipObject"), w = r("./generate"), f = r("./nodejsUtils"), v = r("./nodejs/NodejsStreamInputAdapter"), x = function(A) {
          A.slice(-1) === "/" && (A = A.substring(0, A.length - 1));
          var E = A.lastIndexOf("/");
          return 0 < E ? A.substring(0, E) : "";
        }, k = function(A) {
          return A.slice(-1) !== "/" && (A += "/"), A;
        }, _ = function(A, E) {
          return E = E !== void 0 ? E : y.createFolders, A = k(A), this.files[A] || i.call(this, A, null, {
            dir: !0,
            createFolders: E
          }), this.files[A];
        };
        function T(A) {
          return Object.prototype.toString.call(A) === "[object RegExp]";
        }
        n.exports = {
          load: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          forEach: function(A) {
            var E, m, P;
            for (E in this.files) P = this.files[E], (m = E.slice(this.root.length, E.length)) && E.slice(0, this.root.length) === this.root && A(m, P);
          },
          filter: function(A) {
            var E = [];
            return this.forEach(function(m, P) {
              A(m, P) && E.push(P);
            }), E;
          },
          file: function(A, E, m) {
            if (arguments.length !== 1) return A = this.root + A, i.call(this, A, E, m), this;
            if (T(A)) {
              var P = A;
              return this.filter(function(I, K) {
                return !K.dir && P.test(I);
              });
            }
            var U = this.files[this.root + A];
            return U && !U.dir ? U : null;
          },
          folder: function(A) {
            if (!A) return this;
            if (T(A)) return this.filter(function(U, I) {
              return I.dir && A.test(U);
            });
            var E = this.root + A, m = _.call(this, E), P = this.clone();
            return P.root = m.name, P;
          },
          remove: function(A) {
            A = this.root + A;
            var E = this.files[A];
            if (E || (A.slice(-1) !== "/" && (A += "/"), E = this.files[A]), E && !E.dir) delete this.files[A];
            else for (var m = this.filter(function(U, I) {
              return I.name.slice(0, A.length) === A;
            }), P = 0; P < m.length; P++) delete this.files[m[P].name];
            return this;
          },
          generate: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          generateInternalStream: function(A) {
            var E, m = {};
            try {
              if ((m = a.extend(A || {}, {
                streamFiles: !1,
                compression: "STORE",
                compressionOptions: null,
                type: "",
                platform: "DOS",
                comment: null,
                mimeType: "application/zip",
                encodeFileName: u.utf8encode
              })).type = m.type.toLowerCase(), m.compression = m.compression.toUpperCase(), m.type === "binarystring" && (m.type = "string"), !m.type) throw new Error("No output type specified.");
              a.checkSupport(m.type), m.platform !== "darwin" && m.platform !== "freebsd" && m.platform !== "linux" && m.platform !== "sunos" || (m.platform = "UNIX"), m.platform === "win32" && (m.platform = "DOS");
              var P = m.comment || this.comment || "";
              E = w.generateWorker(this, m, P);
            } catch (U) {
              (E = new c("error")).error(U);
            }
            return new d(E, m.type || "string", m.mimeType);
          },
          generateAsync: function(A, E) {
            return this.generateInternalStream(A).accumulate(E);
          },
          generateNodeStream: function(A, E) {
            return (A = A || {}).type || (A.type = "nodebuffer"), this.generateInternalStream(A).toNodejsStream(E);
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
      16: [function(r, n, s) {
        n.exports = r("stream");
      }, { stream: void 0 }],
      17: [function(r, n, s) {
        var i = r("./DataReader");
        function u(a) {
          i.call(this, a);
          for (var c = 0; c < this.data.length; c++) a[c] = 255 & a[c];
        }
        r("../utils").inherits(u, i), u.prototype.byteAt = function(a) {
          return this.data[this.zero + a];
        }, u.prototype.lastIndexOfSignature = function(a) {
          for (var c = a.charCodeAt(0), d = a.charCodeAt(1), y = a.charCodeAt(2), b = a.charCodeAt(3), S = this.length - 4; 0 <= S; --S) if (this.data[S] === c && this.data[S + 1] === d && this.data[S + 2] === y && this.data[S + 3] === b) return S - this.zero;
          return -1;
        }, u.prototype.readAndCheckSignature = function(a) {
          var c = a.charCodeAt(0), d = a.charCodeAt(1), y = a.charCodeAt(2), b = a.charCodeAt(3), S = this.readData(4);
          return c === S[0] && d === S[1] && y === S[2] && b === S[3];
        }, u.prototype.readData = function(a) {
          if (this.checkOffset(a), a === 0) return [];
          var c = this.data.slice(this.zero + this.index, this.zero + this.index + a);
          return this.index += a, c;
        }, n.exports = u;
      }, {
        "../utils": 32,
        "./DataReader": 18
      }],
      18: [function(r, n, s) {
        var i = r("../utils");
        function u(a) {
          this.data = a, this.length = a.length, this.index = 0, this.zero = 0;
        }
        u.prototype = {
          checkOffset: function(a) {
            this.checkIndex(this.index + a);
          },
          checkIndex: function(a) {
            if (this.length < this.zero + a || a < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + a + "). Corrupted zip ?");
          },
          setIndex: function(a) {
            this.checkIndex(a), this.index = a;
          },
          skip: function(a) {
            this.setIndex(this.index + a);
          },
          byteAt: function() {
          },
          readInt: function(a) {
            var c, d = 0;
            for (this.checkOffset(a), c = this.index + a - 1; c >= this.index; c--) d = (d << 8) + this.byteAt(c);
            return this.index += a, d;
          },
          readString: function(a) {
            return i.transformTo("string", this.readData(a));
          },
          readData: function() {
          },
          lastIndexOfSignature: function() {
          },
          readAndCheckSignature: function() {
          },
          readDate: function() {
            var a = this.readInt(4);
            return new Date(Date.UTC(1980 + (a >> 25 & 127), (a >> 21 & 15) - 1, a >> 16 & 31, a >> 11 & 31, a >> 5 & 63, (31 & a) << 1));
          }
        }, n.exports = u;
      }, { "../utils": 32 }],
      19: [function(r, n, s) {
        var i = r("./Uint8ArrayReader");
        function u(a) {
          i.call(this, a);
        }
        r("../utils").inherits(u, i), u.prototype.readData = function(a) {
          this.checkOffset(a);
          var c = this.data.slice(this.zero + this.index, this.zero + this.index + a);
          return this.index += a, c;
        }, n.exports = u;
      }, {
        "../utils": 32,
        "./Uint8ArrayReader": 21
      }],
      20: [function(r, n, s) {
        var i = r("./DataReader");
        function u(a) {
          i.call(this, a);
        }
        r("../utils").inherits(u, i), u.prototype.byteAt = function(a) {
          return this.data.charCodeAt(this.zero + a);
        }, u.prototype.lastIndexOfSignature = function(a) {
          return this.data.lastIndexOf(a) - this.zero;
        }, u.prototype.readAndCheckSignature = function(a) {
          return a === this.readData(4);
        }, u.prototype.readData = function(a) {
          this.checkOffset(a);
          var c = this.data.slice(this.zero + this.index, this.zero + this.index + a);
          return this.index += a, c;
        }, n.exports = u;
      }, {
        "../utils": 32,
        "./DataReader": 18
      }],
      21: [function(r, n, s) {
        var i = r("./ArrayReader");
        function u(a) {
          i.call(this, a);
        }
        r("../utils").inherits(u, i), u.prototype.readData = function(a) {
          if (this.checkOffset(a), a === 0) return /* @__PURE__ */ new Uint8Array(0);
          var c = this.data.subarray(this.zero + this.index, this.zero + this.index + a);
          return this.index += a, c;
        }, n.exports = u;
      }, {
        "../utils": 32,
        "./ArrayReader": 17
      }],
      22: [function(r, n, s) {
        var i = r("../utils"), u = r("../support"), a = r("./ArrayReader"), c = r("./StringReader"), d = r("./NodeBufferReader"), y = r("./Uint8ArrayReader");
        n.exports = function(b) {
          var S = i.getTypeOf(b);
          return i.checkSupport(S), S !== "string" || u.uint8array ? S === "nodebuffer" ? new d(b) : u.uint8array ? new y(i.transformTo("uint8array", b)) : new a(i.transformTo("array", b)) : new c(b);
        };
      }, {
        "../support": 30,
        "../utils": 32,
        "./ArrayReader": 17,
        "./NodeBufferReader": 19,
        "./StringReader": 20,
        "./Uint8ArrayReader": 21
      }],
      23: [function(r, n, s) {
        s.LOCAL_FILE_HEADER = "PK", s.CENTRAL_FILE_HEADER = "PK", s.CENTRAL_DIRECTORY_END = "PK", s.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", s.ZIP64_CENTRAL_DIRECTORY_END = "PK", s.DATA_DESCRIPTOR = "PK\x07\b";
      }, {}],
      24: [function(r, n, s) {
        var i = r("./GenericWorker"), u = r("../utils");
        function a(c) {
          i.call(this, "ConvertWorker to " + c), this.destType = c;
        }
        u.inherits(a, i), a.prototype.processChunk = function(c) {
          this.push({
            data: u.transformTo(this.destType, c.data),
            meta: c.meta
          });
        }, n.exports = a;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      25: [function(r, n, s) {
        var i = r("./GenericWorker"), u = r("../crc32");
        function a() {
          i.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
        }
        r("../utils").inherits(a, i), a.prototype.processChunk = function(c) {
          this.streamInfo.crc32 = u(c.data, this.streamInfo.crc32 || 0), this.push(c);
        }, n.exports = a;
      }, {
        "../crc32": 4,
        "../utils": 32,
        "./GenericWorker": 28
      }],
      26: [function(r, n, s) {
        var i = r("../utils"), u = r("./GenericWorker");
        function a(c) {
          u.call(this, "DataLengthProbe for " + c), this.propName = c, this.withStreamInfo(c, 0);
        }
        i.inherits(a, u), a.prototype.processChunk = function(c) {
          if (c) {
            var d = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = d + c.data.length;
          }
          u.prototype.processChunk.call(this, c);
        }, n.exports = a;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      27: [function(r, n, s) {
        var i = r("../utils"), u = r("./GenericWorker");
        function a(c) {
          u.call(this, "DataWorker");
          var d = this;
          this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, c.then(function(y) {
            d.dataIsReady = !0, d.data = y, d.max = y && y.length || 0, d.type = i.getTypeOf(y), d.isPaused || d._tickAndRepeat();
          }, function(y) {
            d.error(y);
          });
        }
        i.inherits(a, u), a.prototype.cleanUp = function() {
          u.prototype.cleanUp.call(this), this.data = null;
        }, a.prototype.resume = function() {
          return !!u.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, i.delay(this._tickAndRepeat, [], this)), !0);
        }, a.prototype._tickAndRepeat = function() {
          this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (i.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
        }, a.prototype._tick = function() {
          if (this.isPaused || this.isFinished) return !1;
          var c = null, d = Math.min(this.max, this.index + 16384);
          if (this.index >= this.max) return this.end();
          switch (this.type) {
            case "string":
              c = this.data.substring(this.index, d);
              break;
            case "uint8array":
              c = this.data.subarray(this.index, d);
              break;
            case "array":
            case "nodebuffer":
              c = this.data.slice(this.index, d);
          }
          return this.index = d, this.push({
            data: c,
            meta: { percent: this.max ? this.index / this.max * 100 : 0 }
          });
        }, n.exports = a;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      28: [function(r, n, s) {
        function i(u) {
          this.name = u || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = {
            data: [],
            end: [],
            error: []
          }, this.previous = null;
        }
        i.prototype = {
          push: function(u) {
            this.emit("data", u);
          },
          end: function() {
            if (this.isFinished) return !1;
            this.flush();
            try {
              this.emit("end"), this.cleanUp(), this.isFinished = !0;
            } catch (u) {
              this.emit("error", u);
            }
            return !0;
          },
          error: function(u) {
            return !this.isFinished && (this.isPaused ? this.generatedError = u : (this.isFinished = !0, this.emit("error", u), this.previous && this.previous.error(u), this.cleanUp()), !0);
          },
          on: function(u, a) {
            return this._listeners[u].push(a), this;
          },
          cleanUp: function() {
            this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
          },
          emit: function(u, a) {
            if (this._listeners[u]) for (var c = 0; c < this._listeners[u].length; c++) this._listeners[u][c].call(this, a);
          },
          pipe: function(u) {
            return u.registerPrevious(this);
          },
          registerPrevious: function(u) {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.streamInfo = u.streamInfo, this.mergeStreamInfo(), this.previous = u;
            var a = this;
            return u.on("data", function(c) {
              a.processChunk(c);
            }), u.on("end", function() {
              a.end();
            }), u.on("error", function(c) {
              a.error(c);
            }), this;
          },
          pause: function() {
            return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0);
          },
          resume: function() {
            if (!this.isPaused || this.isFinished) return !1;
            var u = this.isPaused = !1;
            return this.generatedError && (this.error(this.generatedError), u = !0), this.previous && this.previous.resume(), !u;
          },
          flush: function() {
          },
          processChunk: function(u) {
            this.push(u);
          },
          withStreamInfo: function(u, a) {
            return this.extraStreamInfo[u] = a, this.mergeStreamInfo(), this;
          },
          mergeStreamInfo: function() {
            for (var u in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, u) && (this.streamInfo[u] = this.extraStreamInfo[u]);
          },
          lock: function() {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.isLocked = !0, this.previous && this.previous.lock();
          },
          toString: function() {
            var u = "Worker " + this.name;
            return this.previous ? this.previous + " -> " + u : u;
          }
        }, n.exports = i;
      }, {}],
      29: [function(r, n, s) {
        var i = r("../utils"), u = r("./ConvertWorker"), a = r("./GenericWorker"), c = r("../base64"), d = r("../support"), y = r("../external"), b = null;
        if (d.nodestream) try {
          b = r("../nodejs/NodejsStreamOutputAdapter");
        } catch {
        }
        function S(f, v) {
          return new y.Promise(function(x, k) {
            var _ = [], T = f._internalType, A = f._outputType, E = f._mimeType;
            f.on("data", function(m, P) {
              _.push(m), v && v(P);
            }).on("error", function(m) {
              _ = [], k(m);
            }).on("end", function() {
              try {
                x((function(m, P, U) {
                  switch (m) {
                    case "blob":
                      return i.newBlob(i.transformTo("arraybuffer", P), U);
                    case "base64":
                      return c.encode(P);
                    default:
                      return i.transformTo(m, P);
                  }
                })(A, (function(m, P) {
                  var U, I = 0, K = null, ee = 0;
                  for (U = 0; U < P.length; U++) ee += P[U].length;
                  switch (m) {
                    case "string":
                      return P.join("");
                    case "array":
                      return Array.prototype.concat.apply([], P);
                    case "uint8array":
                      for (K = new Uint8Array(ee), U = 0; U < P.length; U++) K.set(P[U], I), I += P[U].length;
                      return K;
                    case "nodebuffer":
                      return Buffer.concat(P);
                    default:
                      throw new Error("concat : unsupported type '" + m + "'");
                  }
                })(T, _), E));
              } catch (m) {
                k(m);
              }
              _ = [];
            }).resume();
          });
        }
        function w(f, v, x) {
          var k = v;
          switch (v) {
            case "blob":
            case "arraybuffer":
              k = "uint8array";
              break;
            case "base64":
              k = "string";
          }
          try {
            this._internalType = k, this._outputType = v, this._mimeType = x, i.checkSupport(k), this._worker = f.pipe(new u(k)), f.lock();
          } catch (_) {
            this._worker = new a("error"), this._worker.error(_);
          }
        }
        w.prototype = {
          accumulate: function(f) {
            return S(this, f);
          },
          on: function(f, v) {
            var x = this;
            return f === "data" ? this._worker.on(f, function(k) {
              v.call(x, k.data, k.meta);
            }) : this._worker.on(f, function() {
              i.delay(v, arguments, x);
            }), this;
          },
          resume: function() {
            return i.delay(this._worker.resume, [], this._worker), this;
          },
          pause: function() {
            return this._worker.pause(), this;
          },
          toNodejsStream: function(f) {
            if (i.checkSupport("nodestream"), this._outputType !== "nodebuffer") throw new Error(this._outputType + " is not supported by this method");
            return new b(this, { objectMode: this._outputType !== "nodebuffer" }, f);
          }
        }, n.exports = w;
      }, {
        "../base64": 1,
        "../external": 6,
        "../nodejs/NodejsStreamOutputAdapter": 13,
        "../support": 30,
        "../utils": 32,
        "./ConvertWorker": 24,
        "./GenericWorker": 28
      }],
      30: [function(r, n, s) {
        if (s.base64 = !0, s.array = !0, s.string = !0, s.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", s.nodebuffer = typeof Buffer < "u", s.uint8array = typeof Uint8Array < "u", typeof ArrayBuffer > "u") s.blob = !1;
        else {
          var i = /* @__PURE__ */ new ArrayBuffer(0);
          try {
            s.blob = new Blob([i], { type: "application/zip" }).size === 0;
          } catch {
            try {
              var u = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              u.append(i), s.blob = u.getBlob("application/zip").size === 0;
            } catch {
              s.blob = !1;
            }
          }
        }
        try {
          s.nodestream = !!r("readable-stream").Readable;
        } catch {
          s.nodestream = !1;
        }
      }, { "readable-stream": 16 }],
      31: [function(r, n, s) {
        for (var i = r("./utils"), u = r("./support"), a = r("./nodejsUtils"), c = r("./stream/GenericWorker"), d = new Array(256), y = 0; y < 256; y++) d[y] = 252 <= y ? 6 : 248 <= y ? 5 : 240 <= y ? 4 : 224 <= y ? 3 : 192 <= y ? 2 : 1;
        d[254] = d[254] = 1;
        function b() {
          c.call(this, "utf-8 decode"), this.leftOver = null;
        }
        function S() {
          c.call(this, "utf-8 encode");
        }
        s.utf8encode = function(w) {
          return u.nodebuffer ? a.newBufferFrom(w, "utf-8") : (function(f) {
            var v, x, k, _, T, A = f.length, E = 0;
            for (_ = 0; _ < A; _++) (64512 & (x = f.charCodeAt(_))) == 55296 && _ + 1 < A && (64512 & (k = f.charCodeAt(_ + 1))) == 56320 && (x = 65536 + (x - 55296 << 10) + (k - 56320), _++), E += x < 128 ? 1 : x < 2048 ? 2 : x < 65536 ? 3 : 4;
            for (v = u.uint8array ? new Uint8Array(E) : new Array(E), _ = T = 0; T < E; _++) (64512 & (x = f.charCodeAt(_))) == 55296 && _ + 1 < A && (64512 & (k = f.charCodeAt(_ + 1))) == 56320 && (x = 65536 + (x - 55296 << 10) + (k - 56320), _++), x < 128 ? v[T++] = x : (x < 2048 ? v[T++] = 192 | x >>> 6 : (x < 65536 ? v[T++] = 224 | x >>> 12 : (v[T++] = 240 | x >>> 18, v[T++] = 128 | x >>> 12 & 63), v[T++] = 128 | x >>> 6 & 63), v[T++] = 128 | 63 & x);
            return v;
          })(w);
        }, s.utf8decode = function(w) {
          return u.nodebuffer ? i.transformTo("nodebuffer", w).toString("utf-8") : (function(f) {
            var v, x, k, _, T = f.length, A = new Array(2 * T);
            for (v = x = 0; v < T; ) if ((k = f[v++]) < 128) A[x++] = k;
            else if (4 < (_ = d[k])) A[x++] = 65533, v += _ - 1;
            else {
              for (k &= _ === 2 ? 31 : _ === 3 ? 15 : 7; 1 < _ && v < T; ) k = k << 6 | 63 & f[v++], _--;
              1 < _ ? A[x++] = 65533 : k < 65536 ? A[x++] = k : (k -= 65536, A[x++] = 55296 | k >> 10 & 1023, A[x++] = 56320 | 1023 & k);
            }
            return A.length !== x && (A.subarray ? A = A.subarray(0, x) : A.length = x), i.applyFromCharCode(A);
          })(w = i.transformTo(u.uint8array ? "uint8array" : "array", w));
        }, i.inherits(b, c), b.prototype.processChunk = function(w) {
          var f = i.transformTo(u.uint8array ? "uint8array" : "array", w.data);
          if (this.leftOver && this.leftOver.length) {
            if (u.uint8array) {
              var v = f;
              (f = new Uint8Array(v.length + this.leftOver.length)).set(this.leftOver, 0), f.set(v, this.leftOver.length);
            } else f = this.leftOver.concat(f);
            this.leftOver = null;
          }
          var x = (function(_, T) {
            var A;
            for ((T = T || _.length) > _.length && (T = _.length), A = T - 1; 0 <= A && (192 & _[A]) == 128; ) A--;
            return A < 0 || A === 0 ? T : A + d[_[A]] > T ? A : T;
          })(f), k = f;
          x !== f.length && (u.uint8array ? (k = f.subarray(0, x), this.leftOver = f.subarray(x, f.length)) : (k = f.slice(0, x), this.leftOver = f.slice(x, f.length))), this.push({
            data: s.utf8decode(k),
            meta: w.meta
          });
        }, b.prototype.flush = function() {
          this.leftOver && this.leftOver.length && (this.push({
            data: s.utf8decode(this.leftOver),
            meta: {}
          }), this.leftOver = null);
        }, s.Utf8DecodeWorker = b, i.inherits(S, c), S.prototype.processChunk = function(w) {
          this.push({
            data: s.utf8encode(w.data),
            meta: w.meta
          });
        }, s.Utf8EncodeWorker = S;
      }, {
        "./nodejsUtils": 14,
        "./stream/GenericWorker": 28,
        "./support": 30,
        "./utils": 32
      }],
      32: [function(r, n, s) {
        var i = r("./support"), u = r("./base64"), a = r("./nodejsUtils"), c = r("./external");
        function d(v) {
          return v;
        }
        function y(v, x) {
          for (var k = 0; k < v.length; ++k) x[k] = 255 & v.charCodeAt(k);
          return x;
        }
        r("setimmediate"), s.newBlob = function(v, x) {
          s.checkSupport("blob");
          try {
            return new Blob([v], { type: x });
          } catch {
            try {
              var k = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              return k.append(v), k.getBlob(x);
            } catch {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        var b = {
          stringifyByChunk: function(v, x, k) {
            var _ = [], T = 0, A = v.length;
            if (A <= k) return String.fromCharCode.apply(null, v);
            for (; T < A; ) x === "array" || x === "nodebuffer" ? _.push(String.fromCharCode.apply(null, v.slice(T, Math.min(T + k, A)))) : _.push(String.fromCharCode.apply(null, v.subarray(T, Math.min(T + k, A)))), T += k;
            return _.join("");
          },
          stringifyByChar: function(v) {
            for (var x = "", k = 0; k < v.length; k++) x += String.fromCharCode(v[k]);
            return x;
          },
          applyCanBeUsed: {
            uint8array: (function() {
              try {
                return i.uint8array && String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1)).length === 1;
              } catch {
                return !1;
              }
            })(),
            nodebuffer: (function() {
              try {
                return i.nodebuffer && String.fromCharCode.apply(null, a.allocBuffer(1)).length === 1;
              } catch {
                return !1;
              }
            })()
          }
        };
        function S(v) {
          var x = 65536, k = s.getTypeOf(v), _ = !0;
          if (k === "uint8array" ? _ = b.applyCanBeUsed.uint8array : k === "nodebuffer" && (_ = b.applyCanBeUsed.nodebuffer), _) for (; 1 < x; ) try {
            return b.stringifyByChunk(v, k, x);
          } catch {
            x = Math.floor(x / 2);
          }
          return b.stringifyByChar(v);
        }
        function w(v, x) {
          for (var k = 0; k < v.length; k++) x[k] = v[k];
          return x;
        }
        s.applyFromCharCode = S;
        var f = {};
        f.string = {
          string: d,
          array: function(v) {
            return y(v, new Array(v.length));
          },
          arraybuffer: function(v) {
            return f.string.uint8array(v).buffer;
          },
          uint8array: function(v) {
            return y(v, new Uint8Array(v.length));
          },
          nodebuffer: function(v) {
            return y(v, a.allocBuffer(v.length));
          }
        }, f.array = {
          string: S,
          array: d,
          arraybuffer: function(v) {
            return new Uint8Array(v).buffer;
          },
          uint8array: function(v) {
            return new Uint8Array(v);
          },
          nodebuffer: function(v) {
            return a.newBufferFrom(v);
          }
        }, f.arraybuffer = {
          string: function(v) {
            return S(new Uint8Array(v));
          },
          array: function(v) {
            return w(new Uint8Array(v), new Array(v.byteLength));
          },
          arraybuffer: d,
          uint8array: function(v) {
            return new Uint8Array(v);
          },
          nodebuffer: function(v) {
            return a.newBufferFrom(new Uint8Array(v));
          }
        }, f.uint8array = {
          string: S,
          array: function(v) {
            return w(v, new Array(v.length));
          },
          arraybuffer: function(v) {
            return v.buffer;
          },
          uint8array: d,
          nodebuffer: function(v) {
            return a.newBufferFrom(v);
          }
        }, f.nodebuffer = {
          string: S,
          array: function(v) {
            return w(v, new Array(v.length));
          },
          arraybuffer: function(v) {
            return f.nodebuffer.uint8array(v).buffer;
          },
          uint8array: function(v) {
            return w(v, new Uint8Array(v.length));
          },
          nodebuffer: d
        }, s.transformTo = function(v, x) {
          return x = x || "", v ? (s.checkSupport(v), f[s.getTypeOf(x)][v](x)) : x;
        }, s.resolve = function(v) {
          for (var x = v.split("/"), k = [], _ = 0; _ < x.length; _++) {
            var T = x[_];
            T === "." || T === "" && _ !== 0 && _ !== x.length - 1 || (T === ".." ? k.pop() : k.push(T));
          }
          return k.join("/");
        }, s.getTypeOf = function(v) {
          if (typeof v == "string") return "string";
          var x = Object.prototype.toString.call(v);
          return x === "[object Array]" ? "array" : i.nodebuffer && a.isBuffer(v) ? "nodebuffer" : i.uint8array && x === "[object Uint8Array]" ? "uint8array" : i.arraybuffer && x === "[object ArrayBuffer]" ? "arraybuffer" : void 0;
        }, s.checkSupport = function(v) {
          if (!i[v.toLowerCase()]) throw new Error(v + " is not supported by this platform");
        }, s.MAX_VALUE_16BITS = 65535, s.MAX_VALUE_32BITS = -1, s.pretty = function(v) {
          var x, k, _ = "";
          for (k = 0; k < (v || "").length; k++) _ += "\\x" + ((x = v.charCodeAt(k)) < 16 ? "0" : "") + x.toString(16).toUpperCase();
          return _;
        }, s.delay = function(v, x, k) {
          setImmediate(function() {
            v.apply(k || null, x || []);
          });
        }, s.inherits = function(v, x) {
          function k() {
          }
          k.prototype = x.prototype, v.prototype = new k();
        }, s.extend = function() {
          var v, x, k = {};
          for (v = 0; v < arguments.length; v++) for (x in arguments[v]) Object.prototype.hasOwnProperty.call(arguments[v], x) && k[x] === void 0 && (k[x] = arguments[v][x]);
          return k;
        }, s.prepareContent = function(v, x, k, _, T) {
          return c.Promise.resolve(x).then(function(A) {
            return i.blob && (A instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(A)) !== -1) ? Blob.prototype.arrayBuffer !== void 0 ? A.arrayBuffer() : typeof FileReader < "u" ? new c.Promise(function(E, m) {
              var P = new FileReader();
              P.onload = function(U) {
                E(U.target.result);
              }, P.onerror = function(U) {
                m(U.target.error);
              }, P.readAsArrayBuffer(A);
            }) : c.Promise.reject(/* @__PURE__ */ new Error(v + " is a Blob, but we have no way of reading it.")) : A;
          }).then(function(A) {
            var E = s.getTypeOf(A);
            return E ? (E === "arraybuffer" ? A = s.transformTo("uint8array", A) : E === "string" && (T ? A = u.decode(A) : k && _ !== !0 && (A = (function(m) {
              return y(m, i.uint8array ? new Uint8Array(m.length) : new Array(m.length));
            })(A))), A) : c.Promise.reject(/* @__PURE__ */ new Error("Can't read the data of '" + v + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
          });
        };
      }, {
        "./base64": 1,
        "./external": 6,
        "./nodejsUtils": 14,
        "./support": 30,
        setimmediate: 54
      }],
      33: [function(r, n, s) {
        var i = r("./reader/readerFor"), u = r("./utils"), a = r("./signature"), c = r("./zipEntry"), d = r("./support");
        function y(b) {
          this.files = [], this.loadOptions = b;
        }
        y.prototype = {
          checkSignature: function(b) {
            if (!this.reader.readAndCheckSignature(b)) {
              this.reader.index -= 4;
              var S = this.reader.readString(4);
              throw new Error("Corrupted zip or bug: unexpected signature (" + u.pretty(S) + ", expected " + u.pretty(b) + ")");
            }
          },
          isSignature: function(b, S) {
            var w = this.reader.index;
            this.reader.setIndex(b);
            var f = this.reader.readString(4) === S;
            return this.reader.setIndex(w), f;
          },
          readBlockEndOfCentral: function() {
            this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
            var b = this.reader.readData(this.zipCommentLength), S = d.uint8array ? "uint8array" : "array", w = u.transformTo(S, b);
            this.zipComment = this.loadOptions.decodeFileName(w);
          },
          readBlockZip64EndOfCentral: function() {
            this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
            for (var b, S, w, f = this.zip64EndOfCentralSize - 44; 0 < f; ) b = this.reader.readInt(2), S = this.reader.readInt(4), w = this.reader.readData(S), this.zip64ExtensibleData[b] = {
              id: b,
              length: S,
              value: w
            };
          },
          readBlockZip64EndOfCentralLocator: function() {
            if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
          },
          readLocalFiles: function() {
            for (var b = 0, S; b < this.files.length; b++) S = this.files[b], this.reader.setIndex(S.localHeaderOffset), this.checkSignature(a.LOCAL_FILE_HEADER), S.readLocalPart(this.reader), S.handleUTF8(), S.processAttributes();
          },
          readCentralDir: function() {
            var b;
            for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER); ) (b = new c({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(b);
            if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
          },
          readEndOfCentral: function() {
            var b = this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);
            if (b < 0) throw this.isSignature(0, a.LOCAL_FILE_HEADER) ? /* @__PURE__ */ new Error("Corrupted zip: can't find end of central directory") : /* @__PURE__ */ new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
            this.reader.setIndex(b);
            var S = b;
            if (this.checkSignature(a.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === u.MAX_VALUE_16BITS || this.diskWithCentralDirStart === u.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === u.MAX_VALUE_16BITS || this.centralDirRecords === u.MAX_VALUE_16BITS || this.centralDirSize === u.MAX_VALUE_32BITS || this.centralDirOffset === u.MAX_VALUE_32BITS) {
              if (this.zip64 = !0, (b = this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
              if (this.reader.setIndex(b), this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, a.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
              this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
            }
            var w = this.centralDirOffset + this.centralDirSize;
            this.zip64 && (w += 20, w += 12 + this.zip64EndOfCentralSize);
            var f = S - w;
            if (0 < f) this.isSignature(S, a.CENTRAL_FILE_HEADER) || (this.reader.zero = f);
            else if (f < 0) throw new Error("Corrupted zip: missing " + Math.abs(f) + " bytes.");
          },
          prepareReader: function(b) {
            this.reader = i(b);
          },
          load: function(b) {
            this.prepareReader(b), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
          }
        }, n.exports = y;
      }, {
        "./reader/readerFor": 22,
        "./signature": 23,
        "./support": 30,
        "./utils": 32,
        "./zipEntry": 34
      }],
      34: [function(r, n, s) {
        var i = r("./reader/readerFor"), u = r("./utils"), a = r("./compressedObject"), c = r("./crc32"), d = r("./utf8"), y = r("./compressions"), b = r("./support");
        function S(w, f) {
          this.options = w, this.loadOptions = f;
        }
        S.prototype = {
          isEncrypted: function() {
            return (1 & this.bitFlag) == 1;
          },
          useUTF8: function() {
            return (2048 & this.bitFlag) == 2048;
          },
          readLocalPart: function(w) {
            var f, v;
            if (w.skip(22), this.fileNameLength = w.readInt(2), v = w.readInt(2), this.fileName = w.readData(this.fileNameLength), w.skip(v), this.compressedSize === -1 || this.uncompressedSize === -1) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
            if ((f = (function(x) {
              for (var k in y) if (Object.prototype.hasOwnProperty.call(y, k) && y[k].magic === x) return y[k];
              return null;
            })(this.compressionMethod)) === null) throw new Error("Corrupted zip : compression " + u.pretty(this.compressionMethod) + " unknown (inner file : " + u.transformTo("string", this.fileName) + ")");
            this.decompressed = new a(this.compressedSize, this.uncompressedSize, this.crc32, f, w.readData(this.compressedSize));
          },
          readCentralPart: function(w) {
            this.versionMadeBy = w.readInt(2), w.skip(2), this.bitFlag = w.readInt(2), this.compressionMethod = w.readString(2), this.date = w.readDate(), this.crc32 = w.readInt(4), this.compressedSize = w.readInt(4), this.uncompressedSize = w.readInt(4);
            var f = w.readInt(2);
            if (this.extraFieldsLength = w.readInt(2), this.fileCommentLength = w.readInt(2), this.diskNumberStart = w.readInt(2), this.internalFileAttributes = w.readInt(2), this.externalFileAttributes = w.readInt(4), this.localHeaderOffset = w.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
            w.skip(f), this.readExtraFields(w), this.parseZIP64ExtraField(w), this.fileComment = w.readData(this.fileCommentLength);
          },
          processAttributes: function() {
            this.unixPermissions = null, this.dosPermissions = null;
            var w = this.versionMadeBy >> 8;
            this.dir = !!(16 & this.externalFileAttributes), w == 0 && (this.dosPermissions = 63 & this.externalFileAttributes), w == 3 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0);
          },
          parseZIP64ExtraField: function() {
            if (this.extraFields[1]) {
              var w = i(this.extraFields[1].value);
              this.uncompressedSize === u.MAX_VALUE_32BITS && (this.uncompressedSize = w.readInt(8)), this.compressedSize === u.MAX_VALUE_32BITS && (this.compressedSize = w.readInt(8)), this.localHeaderOffset === u.MAX_VALUE_32BITS && (this.localHeaderOffset = w.readInt(8)), this.diskNumberStart === u.MAX_VALUE_32BITS && (this.diskNumberStart = w.readInt(4));
            }
          },
          readExtraFields: function(w) {
            var f, v, x, k = w.index + this.extraFieldsLength;
            for (this.extraFields || (this.extraFields = {}); w.index + 4 < k; ) f = w.readInt(2), v = w.readInt(2), x = w.readData(v), this.extraFields[f] = {
              id: f,
              length: v,
              value: x
            };
            w.setIndex(k);
          },
          handleUTF8: function() {
            var w = b.uint8array ? "uint8array" : "array";
            if (this.useUTF8()) this.fileNameStr = d.utf8decode(this.fileName), this.fileCommentStr = d.utf8decode(this.fileComment);
            else {
              var f = this.findExtraFieldUnicodePath();
              if (f !== null) this.fileNameStr = f;
              else {
                var v = u.transformTo(w, this.fileName);
                this.fileNameStr = this.loadOptions.decodeFileName(v);
              }
              var x = this.findExtraFieldUnicodeComment();
              if (x !== null) this.fileCommentStr = x;
              else {
                var k = u.transformTo(w, this.fileComment);
                this.fileCommentStr = this.loadOptions.decodeFileName(k);
              }
            }
          },
          findExtraFieldUnicodePath: function() {
            var w = this.extraFields[28789];
            if (w) {
              var f = i(w.value);
              return f.readInt(1) !== 1 || c(this.fileName) !== f.readInt(4) ? null : d.utf8decode(f.readData(w.length - 5));
            }
            return null;
          },
          findExtraFieldUnicodeComment: function() {
            var w = this.extraFields[25461];
            if (w) {
              var f = i(w.value);
              return f.readInt(1) !== 1 || c(this.fileComment) !== f.readInt(4) ? null : d.utf8decode(f.readData(w.length - 5));
            }
            return null;
          }
        }, n.exports = S;
      }, {
        "./compressedObject": 2,
        "./compressions": 3,
        "./crc32": 4,
        "./reader/readerFor": 22,
        "./support": 30,
        "./utf8": 31,
        "./utils": 32
      }],
      35: [function(r, n, s) {
        function i(f, v, x) {
          this.name = f, this.dir = x.dir, this.date = x.date, this.comment = x.comment, this.unixPermissions = x.unixPermissions, this.dosPermissions = x.dosPermissions, this._data = v, this._dataBinary = x.binary, this.options = {
            compression: x.compression,
            compressionOptions: x.compressionOptions
          };
        }
        var u = r("./stream/StreamHelper"), a = r("./stream/DataWorker"), c = r("./utf8"), d = r("./compressedObject"), y = r("./stream/GenericWorker");
        i.prototype = {
          internalStream: function(f) {
            var v = null, x = "string";
            try {
              if (!f) throw new Error("No output type specified.");
              var k = (x = f.toLowerCase()) === "string" || x === "text";
              x !== "binarystring" && x !== "text" || (x = "string"), v = this._decompressWorker();
              var _ = !this._dataBinary;
              _ && !k && (v = v.pipe(new c.Utf8EncodeWorker())), !_ && k && (v = v.pipe(new c.Utf8DecodeWorker()));
            } catch (T) {
              (v = new y("error")).error(T);
            }
            return new u(v, x, "");
          },
          async: function(f, v) {
            return this.internalStream(f).accumulate(v);
          },
          nodeStream: function(f, v) {
            return this.internalStream(f || "nodebuffer").toNodejsStream(v);
          },
          _compressWorker: function(f, v) {
            if (this._data instanceof d && this._data.compression.magic === f.magic) return this._data.getCompressedWorker();
            var x = this._decompressWorker();
            return this._dataBinary || (x = x.pipe(new c.Utf8EncodeWorker())), d.createWorkerFrom(x, f, v);
          },
          _decompressWorker: function() {
            return this._data instanceof d ? this._data.getContentWorker() : this._data instanceof y ? this._data : new a(this._data);
          }
        };
        for (var b = [
          "asText",
          "asBinary",
          "asNodeBuffer",
          "asUint8Array",
          "asArrayBuffer"
        ], S = function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, w = 0; w < b.length; w++) i.prototype[b[w]] = S;
        n.exports = i;
      }, {
        "./compressedObject": 2,
        "./stream/DataWorker": 27,
        "./stream/GenericWorker": 28,
        "./stream/StreamHelper": 29,
        "./utf8": 31
      }],
      36: [function(r, n, s) {
        (function(i) {
          var u, a, c = i.MutationObserver || i.WebKitMutationObserver;
          if (c) {
            var d = 0, y = new c(f), b = i.document.createTextNode("");
            y.observe(b, { characterData: !0 }), u = function() {
              b.data = d = ++d % 2;
            };
          } else if (i.setImmediate || i.MessageChannel === void 0) u = "document" in i && "onreadystatechange" in i.document.createElement("script") ? function() {
            var v = i.document.createElement("script");
            v.onreadystatechange = function() {
              f(), v.onreadystatechange = null, v.parentNode.removeChild(v), v = null;
            }, i.document.documentElement.appendChild(v);
          } : function() {
            setTimeout(f, 0);
          };
          else {
            var S = new i.MessageChannel();
            S.port1.onmessage = f, u = function() {
              S.port2.postMessage(0);
            };
          }
          var w = [];
          function f() {
            var v, x;
            a = !0;
            for (var k = w.length; k; ) {
              for (x = w, w = [], v = -1; ++v < k; ) x[v]();
              k = w.length;
            }
            a = !1;
          }
          n.exports = function(v) {
            w.push(v) !== 1 || a || u();
          };
        }).call(this, typeof Re < "u" ? Re : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}],
      37: [function(r, n, s) {
        var i = r("immediate");
        function u() {
        }
        var a = {}, c = ["REJECTED"], d = ["FULFILLED"], y = ["PENDING"];
        function b(k) {
          if (typeof k != "function") throw new TypeError("resolver must be a function");
          this.state = y, this.queue = [], this.outcome = void 0, k !== u && v(this, k);
        }
        function S(k, _, T) {
          this.promise = k, typeof _ == "function" && (this.onFulfilled = _, this.callFulfilled = this.otherCallFulfilled), typeof T == "function" && (this.onRejected = T, this.callRejected = this.otherCallRejected);
        }
        function w(k, _, T) {
          i(function() {
            var A;
            try {
              A = _(T);
            } catch (E) {
              return a.reject(k, E);
            }
            A === k ? a.reject(k, /* @__PURE__ */ new TypeError("Cannot resolve promise with itself")) : a.resolve(k, A);
          });
        }
        function f(k) {
          var _ = k && k.then;
          if (k && (typeof k == "object" || typeof k == "function") && typeof _ == "function") return function() {
            _.apply(k, arguments);
          };
        }
        function v(k, _) {
          var T = !1;
          function A(P) {
            T || (T = !0, a.reject(k, P));
          }
          function E(P) {
            T || (T = !0, a.resolve(k, P));
          }
          var m = x(function() {
            _(E, A);
          });
          m.status === "error" && A(m.value);
        }
        function x(k, _) {
          var T = {};
          try {
            T.value = k(_), T.status = "success";
          } catch (A) {
            T.status = "error", T.value = A;
          }
          return T;
        }
        (n.exports = b).prototype.finally = function(k) {
          if (typeof k != "function") return this;
          var _ = this.constructor;
          return this.then(function(T) {
            return _.resolve(k()).then(function() {
              return T;
            });
          }, function(T) {
            return _.resolve(k()).then(function() {
              throw T;
            });
          });
        }, b.prototype.catch = function(k) {
          return this.then(null, k);
        }, b.prototype.then = function(k, _) {
          if (typeof k != "function" && this.state === d || typeof _ != "function" && this.state === c) return this;
          var T = new this.constructor(u);
          return this.state !== y ? w(T, this.state === d ? k : _, this.outcome) : this.queue.push(new S(T, k, _)), T;
        }, S.prototype.callFulfilled = function(k) {
          a.resolve(this.promise, k);
        }, S.prototype.otherCallFulfilled = function(k) {
          w(this.promise, this.onFulfilled, k);
        }, S.prototype.callRejected = function(k) {
          a.reject(this.promise, k);
        }, S.prototype.otherCallRejected = function(k) {
          w(this.promise, this.onRejected, k);
        }, a.resolve = function(k, _) {
          var T = x(f, _);
          if (T.status === "error") return a.reject(k, T.value);
          var A = T.value;
          if (A) v(k, A);
          else {
            k.state = d, k.outcome = _;
            for (var E = -1, m = k.queue.length; ++E < m; ) k.queue[E].callFulfilled(_);
          }
          return k;
        }, a.reject = function(k, _) {
          k.state = c, k.outcome = _;
          for (var T = -1, A = k.queue.length; ++T < A; ) k.queue[T].callRejected(_);
          return k;
        }, b.resolve = function(k) {
          return k instanceof this ? k : a.resolve(new this(u), k);
        }, b.reject = function(k) {
          var _ = new this(u);
          return a.reject(_, k);
        }, b.all = function(k) {
          var _ = this;
          if (Object.prototype.toString.call(k) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
          var T = k.length, A = !1;
          if (!T) return this.resolve([]);
          for (var E = new Array(T), m = 0, P = -1, U = new this(u); ++P < T; ) I(k[P], P);
          return U;
          function I(K, ee) {
            _.resolve(K).then(function(O) {
              E[ee] = O, ++m !== T || A || (A = !0, a.resolve(U, E));
            }, function(O) {
              A || (A = !0, a.reject(U, O));
            });
          }
        }, b.race = function(k) {
          var _ = this;
          if (Object.prototype.toString.call(k) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
          var T = k.length, A = !1;
          if (!T) return this.resolve([]);
          for (var E = -1, m = new this(u); ++E < T; ) P = k[E], _.resolve(P).then(function(U) {
            A || (A = !0, a.resolve(m, U));
          }, function(U) {
            A || (A = !0, a.reject(m, U));
          });
          var P;
          return m;
        };
      }, { immediate: 36 }],
      38: [function(r, n, s) {
        var i = {};
        (0, r("./lib/utils/common").assign)(i, r("./lib/deflate"), r("./lib/inflate"), r("./lib/zlib/constants")), n.exports = i;
      }, {
        "./lib/deflate": 39,
        "./lib/inflate": 40,
        "./lib/utils/common": 41,
        "./lib/zlib/constants": 44
      }],
      39: [function(r, n, s) {
        var i = r("./zlib/deflate"), u = r("./utils/common"), a = r("./utils/strings"), c = r("./zlib/messages"), d = r("./zlib/zstream"), y = Object.prototype.toString, b = 0, S = -1, w = 0, f = 8;
        function v(k) {
          if (!(this instanceof v)) return new v(k);
          this.options = u.assign({
            level: S,
            method: f,
            chunkSize: 16384,
            windowBits: 15,
            memLevel: 8,
            strategy: w,
            to: ""
          }, k || {});
          var _ = this.options;
          _.raw && 0 < _.windowBits ? _.windowBits = -_.windowBits : _.gzip && 0 < _.windowBits && _.windowBits < 16 && (_.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new d(), this.strm.avail_out = 0;
          var T = i.deflateInit2(this.strm, _.level, _.method, _.windowBits, _.memLevel, _.strategy);
          if (T !== b) throw new Error(c[T]);
          if (_.header && i.deflateSetHeader(this.strm, _.header), _.dictionary) {
            var A = typeof _.dictionary == "string" ? a.string2buf(_.dictionary) : y.call(_.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(_.dictionary) : _.dictionary;
            if ((T = i.deflateSetDictionary(this.strm, A)) !== b) throw new Error(c[T]);
            this._dict_set = !0;
          }
        }
        function x(k, _) {
          var T = new v(_);
          if (T.push(k, !0), T.err) throw T.msg || c[T.err];
          return T.result;
        }
        v.prototype.push = function(k, _) {
          var T, A, E = this.strm, m = this.options.chunkSize;
          if (this.ended) return !1;
          A = _ === ~~_ ? _ : _ === !0 ? 4 : 0, typeof k == "string" ? E.input = a.string2buf(k) : y.call(k) === "[object ArrayBuffer]" ? E.input = new Uint8Array(k) : E.input = k, E.next_in = 0, E.avail_in = E.input.length;
          do {
            if (E.avail_out === 0 && (E.output = new u.Buf8(m), E.next_out = 0, E.avail_out = m), (T = i.deflate(E, A)) !== 1 && T !== b) return this.onEnd(T), !(this.ended = !0);
            E.avail_out !== 0 && (E.avail_in !== 0 || A !== 4 && A !== 2) || (this.options.to === "string" ? this.onData(a.buf2binstring(u.shrinkBuf(E.output, E.next_out))) : this.onData(u.shrinkBuf(E.output, E.next_out)));
          } while ((0 < E.avail_in || E.avail_out === 0) && T !== 1);
          return A === 4 ? (T = i.deflateEnd(this.strm), this.onEnd(T), this.ended = !0, T === b) : A !== 2 || (this.onEnd(b), !(E.avail_out = 0));
        }, v.prototype.onData = function(k) {
          this.chunks.push(k);
        }, v.prototype.onEnd = function(k) {
          k === b && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = u.flattenChunks(this.chunks)), this.chunks = [], this.err = k, this.msg = this.strm.msg;
        }, s.Deflate = v, s.deflate = x, s.deflateRaw = function(k, _) {
          return (_ = _ || {}).raw = !0, x(k, _);
        }, s.gzip = function(k, _) {
          return (_ = _ || {}).gzip = !0, x(k, _);
        };
      }, {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/deflate": 46,
        "./zlib/messages": 51,
        "./zlib/zstream": 53
      }],
      40: [function(r, n, s) {
        var i = r("./zlib/inflate"), u = r("./utils/common"), a = r("./utils/strings"), c = r("./zlib/constants"), d = r("./zlib/messages"), y = r("./zlib/zstream"), b = r("./zlib/gzheader"), S = Object.prototype.toString;
        function w(v) {
          if (!(this instanceof w)) return new w(v);
          this.options = u.assign({
            chunkSize: 16384,
            windowBits: 0,
            to: ""
          }, v || {});
          var x = this.options;
          x.raw && 0 <= x.windowBits && x.windowBits < 16 && (x.windowBits = -x.windowBits, x.windowBits === 0 && (x.windowBits = -15)), !(0 <= x.windowBits && x.windowBits < 16) || v && v.windowBits || (x.windowBits += 32), 15 < x.windowBits && x.windowBits < 48 && (15 & x.windowBits) == 0 && (x.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new y(), this.strm.avail_out = 0;
          var k = i.inflateInit2(this.strm, x.windowBits);
          if (k !== c.Z_OK) throw new Error(d[k]);
          this.header = new b(), i.inflateGetHeader(this.strm, this.header);
        }
        function f(v, x) {
          var k = new w(x);
          if (k.push(v, !0), k.err) throw k.msg || d[k.err];
          return k.result;
        }
        w.prototype.push = function(v, x) {
          var k, _, T, A, E, m, P = this.strm, U = this.options.chunkSize, I = this.options.dictionary, K = !1;
          if (this.ended) return !1;
          _ = x === ~~x ? x : x === !0 ? c.Z_FINISH : c.Z_NO_FLUSH, typeof v == "string" ? P.input = a.binstring2buf(v) : S.call(v) === "[object ArrayBuffer]" ? P.input = new Uint8Array(v) : P.input = v, P.next_in = 0, P.avail_in = P.input.length;
          do {
            if (P.avail_out === 0 && (P.output = new u.Buf8(U), P.next_out = 0, P.avail_out = U), (k = i.inflate(P, c.Z_NO_FLUSH)) === c.Z_NEED_DICT && I && (m = typeof I == "string" ? a.string2buf(I) : S.call(I) === "[object ArrayBuffer]" ? new Uint8Array(I) : I, k = i.inflateSetDictionary(this.strm, m)), k === c.Z_BUF_ERROR && K === !0 && (k = c.Z_OK, K = !1), k !== c.Z_STREAM_END && k !== c.Z_OK) return this.onEnd(k), !(this.ended = !0);
            P.next_out && (P.avail_out !== 0 && k !== c.Z_STREAM_END && (P.avail_in !== 0 || _ !== c.Z_FINISH && _ !== c.Z_SYNC_FLUSH) || (this.options.to === "string" ? (T = a.utf8border(P.output, P.next_out), A = P.next_out - T, E = a.buf2string(P.output, T), P.next_out = A, P.avail_out = U - A, A && u.arraySet(P.output, P.output, T, A, 0), this.onData(E)) : this.onData(u.shrinkBuf(P.output, P.next_out)))), P.avail_in === 0 && P.avail_out === 0 && (K = !0);
          } while ((0 < P.avail_in || P.avail_out === 0) && k !== c.Z_STREAM_END);
          return k === c.Z_STREAM_END && (_ = c.Z_FINISH), _ === c.Z_FINISH ? (k = i.inflateEnd(this.strm), this.onEnd(k), this.ended = !0, k === c.Z_OK) : _ !== c.Z_SYNC_FLUSH || (this.onEnd(c.Z_OK), !(P.avail_out = 0));
        }, w.prototype.onData = function(v) {
          this.chunks.push(v);
        }, w.prototype.onEnd = function(v) {
          v === c.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = u.flattenChunks(this.chunks)), this.chunks = [], this.err = v, this.msg = this.strm.msg;
        }, s.Inflate = w, s.inflate = f, s.inflateRaw = function(v, x) {
          return (x = x || {}).raw = !0, f(v, x);
        }, s.ungzip = f;
      }, {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/constants": 44,
        "./zlib/gzheader": 47,
        "./zlib/inflate": 49,
        "./zlib/messages": 51,
        "./zlib/zstream": 53
      }],
      41: [function(r, n, s) {
        var i = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
        s.assign = function(c) {
          for (var d = Array.prototype.slice.call(arguments, 1); d.length; ) {
            var y = d.shift();
            if (y) {
              if (typeof y != "object") throw new TypeError(y + "must be non-object");
              for (var b in y) y.hasOwnProperty(b) && (c[b] = y[b]);
            }
          }
          return c;
        }, s.shrinkBuf = function(c, d) {
          return c.length === d ? c : c.subarray ? c.subarray(0, d) : (c.length = d, c);
        };
        var u = {
          arraySet: function(c, d, y, b, S) {
            if (d.subarray && c.subarray) c.set(d.subarray(y, y + b), S);
            else for (var w = 0; w < b; w++) c[S + w] = d[y + w];
          },
          flattenChunks: function(c) {
            for (var d = b = 0, y = c.length, b, S, w, f; d < y; d++) b += c[d].length;
            for (f = new Uint8Array(b), d = S = 0, y = c.length; d < y; d++) w = c[d], f.set(w, S), S += w.length;
            return f;
          }
        }, a = {
          arraySet: function(c, d, y, b, S) {
            for (var w = 0; w < b; w++) c[S + w] = d[y + w];
          },
          flattenChunks: function(c) {
            return [].concat.apply([], c);
          }
        };
        s.setTyped = function(c) {
          c ? (s.Buf8 = Uint8Array, s.Buf16 = Uint16Array, s.Buf32 = Int32Array, s.assign(s, u)) : (s.Buf8 = Array, s.Buf16 = Array, s.Buf32 = Array, s.assign(s, a));
        }, s.setTyped(i);
      }, {}],
      42: [function(r, n, s) {
        var i = r("./common"), u = !0, a = !0;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch {
          u = !1;
        }
        try {
          String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
        } catch {
          a = !1;
        }
        for (var c = new i.Buf8(256), d = 0; d < 256; d++) c[d] = 252 <= d ? 6 : 248 <= d ? 5 : 240 <= d ? 4 : 224 <= d ? 3 : 192 <= d ? 2 : 1;
        function y(b, S) {
          if (S < 65537 && (b.subarray && a || !b.subarray && u)) return String.fromCharCode.apply(null, i.shrinkBuf(b, S));
          for (var w = "", f = 0; f < S; f++) w += String.fromCharCode(b[f]);
          return w;
        }
        c[254] = c[254] = 1, s.string2buf = function(b) {
          var S, w, f, v, x, k = b.length, _ = 0;
          for (v = 0; v < k; v++) (64512 & (w = b.charCodeAt(v))) == 55296 && v + 1 < k && (64512 & (f = b.charCodeAt(v + 1))) == 56320 && (w = 65536 + (w - 55296 << 10) + (f - 56320), v++), _ += w < 128 ? 1 : w < 2048 ? 2 : w < 65536 ? 3 : 4;
          for (S = new i.Buf8(_), v = x = 0; x < _; v++) (64512 & (w = b.charCodeAt(v))) == 55296 && v + 1 < k && (64512 & (f = b.charCodeAt(v + 1))) == 56320 && (w = 65536 + (w - 55296 << 10) + (f - 56320), v++), w < 128 ? S[x++] = w : (w < 2048 ? S[x++] = 192 | w >>> 6 : (w < 65536 ? S[x++] = 224 | w >>> 12 : (S[x++] = 240 | w >>> 18, S[x++] = 128 | w >>> 12 & 63), S[x++] = 128 | w >>> 6 & 63), S[x++] = 128 | 63 & w);
          return S;
        }, s.buf2binstring = function(b) {
          return y(b, b.length);
        }, s.binstring2buf = function(b) {
          for (var S = new i.Buf8(b.length), w = 0, f = S.length; w < f; w++) S[w] = b.charCodeAt(w);
          return S;
        }, s.buf2string = function(b, S) {
          var w, f, v, x, k = S || b.length, _ = new Array(2 * k);
          for (w = f = 0; w < k; ) if ((v = b[w++]) < 128) _[f++] = v;
          else if (4 < (x = c[v])) _[f++] = 65533, w += x - 1;
          else {
            for (v &= x === 2 ? 31 : x === 3 ? 15 : 7; 1 < x && w < k; ) v = v << 6 | 63 & b[w++], x--;
            1 < x ? _[f++] = 65533 : v < 65536 ? _[f++] = v : (v -= 65536, _[f++] = 55296 | v >> 10 & 1023, _[f++] = 56320 | 1023 & v);
          }
          return y(_, f);
        }, s.utf8border = function(b, S) {
          var w;
          for ((S = S || b.length) > b.length && (S = b.length), w = S - 1; 0 <= w && (192 & b[w]) == 128; ) w--;
          return w < 0 || w === 0 ? S : w + c[b[w]] > S ? w : S;
        };
      }, { "./common": 41 }],
      43: [function(r, n, s) {
        n.exports = function(i, u, a, c) {
          for (var d = 65535 & i | 0, y = i >>> 16 & 65535 | 0, b = 0; a !== 0; ) {
            for (a -= b = 2e3 < a ? 2e3 : a; y = y + (d = d + u[c++] | 0) | 0, --b; ) ;
            d %= 65521, y %= 65521;
          }
          return d | y << 16 | 0;
        };
      }, {}],
      44: [function(r, n, s) {
        n.exports = {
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
      45: [function(r, n, s) {
        var i = (function() {
          for (var u, a = [], c = 0; c < 256; c++) {
            u = c;
            for (var d = 0; d < 8; d++) u = 1 & u ? 3988292384 ^ u >>> 1 : u >>> 1;
            a[c] = u;
          }
          return a;
        })();
        n.exports = function(u, a, c, d) {
          var y = i, b = d + c;
          u ^= -1;
          for (var S = d; S < b; S++) u = u >>> 8 ^ y[255 & (u ^ a[S])];
          return -1 ^ u;
        };
      }, {}],
      46: [function(r, n, s) {
        var i, u = r("../utils/common"), a = r("./trees"), c = r("./adler32"), d = r("./crc32"), y = r("./messages"), b = 0, S = 4, w = 0, f = -2, v = -1, x = 4, k = 2, _ = 8, T = 9, A = 286, E = 30, m = 19, P = 2 * A + 1, U = 15, I = 3, K = 258, ee = K + I + 1, O = 42, z = 113, R = 1, H = 2, Q = 3, q = 4;
        function le(h, G) {
          return h.msg = y[G], G;
        }
        function Z(h) {
          return (h << 1) - (4 < h ? 9 : 0);
        }
        function te(h) {
          for (var G = h.length; 0 <= --G; ) h[G] = 0;
        }
        function V(h) {
          var G = h.state, N = G.pending;
          N > h.avail_out && (N = h.avail_out), N !== 0 && (u.arraySet(h.output, G.pending_buf, G.pending_out, N, h.next_out), h.next_out += N, G.pending_out += N, h.total_out += N, h.avail_out -= N, G.pending -= N, G.pending === 0 && (G.pending_out = 0));
        }
        function F(h, G) {
          a._tr_flush_block(h, 0 <= h.block_start ? h.block_start : -1, h.strstart - h.block_start, G), h.block_start = h.strstart, V(h.strm);
        }
        function X(h, G) {
          h.pending_buf[h.pending++] = G;
        }
        function J(h, G) {
          h.pending_buf[h.pending++] = G >>> 8 & 255, h.pending_buf[h.pending++] = 255 & G;
        }
        function re(h, G) {
          var N, o, l = h.max_chain_length, g = h.strstart, L = h.prev_length, $ = h.nice_match, j = h.strstart > h.w_size - ee ? h.strstart - (h.w_size - ee) : 0, ie = h.window, ue = h.w_mask, oe = h.prev, de = h.strstart + K, me = ie[g + L - 1], we = ie[g + L];
          h.prev_length >= h.good_match && (l >>= 2), $ > h.lookahead && ($ = h.lookahead);
          do
            if (ie[(N = G) + L] === we && ie[N + L - 1] === me && ie[N] === ie[g] && ie[++N] === ie[g + 1]) {
              g += 2, N++;
              do
                ;
              while (ie[++g] === ie[++N] && ie[++g] === ie[++N] && ie[++g] === ie[++N] && ie[++g] === ie[++N] && ie[++g] === ie[++N] && ie[++g] === ie[++N] && ie[++g] === ie[++N] && ie[++g] === ie[++N] && g < de);
              if (o = K - (de - g), g = de - K, L < o) {
                if (h.match_start = G, $ <= (L = o)) break;
                me = ie[g + L - 1], we = ie[g + L];
              }
            }
          while ((G = oe[G & ue]) > j && --l != 0);
          return L <= h.lookahead ? L : h.lookahead;
        }
        function pe(h) {
          var G, N, o, l, g, L, $, j, ie, ue, oe = h.w_size;
          do {
            if (l = h.window_size - h.lookahead - h.strstart, h.strstart >= oe + (oe - ee)) {
              for (u.arraySet(h.window, h.window, oe, oe, 0), h.match_start -= oe, h.strstart -= oe, h.block_start -= oe, G = N = h.hash_size; o = h.head[--G], h.head[G] = oe <= o ? o - oe : 0, --N; ) ;
              for (G = N = oe; o = h.prev[--G], h.prev[G] = oe <= o ? o - oe : 0, --N; ) ;
              l += oe;
            }
            if (h.strm.avail_in === 0) break;
            if (L = h.strm, $ = h.window, j = h.strstart + h.lookahead, ie = l, ue = void 0, ue = L.avail_in, ie < ue && (ue = ie), N = ue === 0 ? 0 : (L.avail_in -= ue, u.arraySet($, L.input, L.next_in, ue, j), L.state.wrap === 1 ? L.adler = c(L.adler, $, ue, j) : L.state.wrap === 2 && (L.adler = d(L.adler, $, ue, j)), L.next_in += ue, L.total_in += ue, ue), h.lookahead += N, h.lookahead + h.insert >= I) for (g = h.strstart - h.insert, h.ins_h = h.window[g], h.ins_h = (h.ins_h << h.hash_shift ^ h.window[g + 1]) & h.hash_mask; h.insert && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[g + I - 1]) & h.hash_mask, h.prev[g & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = g, g++, h.insert--, !(h.lookahead + h.insert < I)); ) ;
          } while (h.lookahead < ee && h.strm.avail_in !== 0);
        }
        function C(h, G) {
          for (var N, o; ; ) {
            if (h.lookahead < ee) {
              if (pe(h), h.lookahead < ee && G === b) return R;
              if (h.lookahead === 0) break;
            }
            if (N = 0, h.lookahead >= I && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + I - 1]) & h.hash_mask, N = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart), N !== 0 && h.strstart - N <= h.w_size - ee && (h.match_length = re(h, N)), h.match_length >= I) if (o = a._tr_tally(h, h.strstart - h.match_start, h.match_length - I), h.lookahead -= h.match_length, h.match_length <= h.max_lazy_match && h.lookahead >= I) {
              for (h.match_length--; h.strstart++, h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + I - 1]) & h.hash_mask, N = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart, --h.match_length != 0; ) ;
              h.strstart++;
            } else h.strstart += h.match_length, h.match_length = 0, h.ins_h = h.window[h.strstart], h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + 1]) & h.hash_mask;
            else o = a._tr_tally(h, 0, h.window[h.strstart]), h.lookahead--, h.strstart++;
            if (o && (F(h, !1), h.strm.avail_out === 0)) return R;
          }
          return h.insert = h.strstart < I - 1 ? h.strstart : I - 1, G === S ? (F(h, !0), h.strm.avail_out === 0 ? Q : q) : h.last_lit && (F(h, !1), h.strm.avail_out === 0) ? R : H;
        }
        function p(h, G) {
          for (var N, o, l; ; ) {
            if (h.lookahead < ee) {
              if (pe(h), h.lookahead < ee && G === b) return R;
              if (h.lookahead === 0) break;
            }
            if (N = 0, h.lookahead >= I && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + I - 1]) & h.hash_mask, N = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart), h.prev_length = h.match_length, h.prev_match = h.match_start, h.match_length = I - 1, N !== 0 && h.prev_length < h.max_lazy_match && h.strstart - N <= h.w_size - ee && (h.match_length = re(h, N), h.match_length <= 5 && (h.strategy === 1 || h.match_length === I && 4096 < h.strstart - h.match_start) && (h.match_length = I - 1)), h.prev_length >= I && h.match_length <= h.prev_length) {
              for (l = h.strstart + h.lookahead - I, o = a._tr_tally(h, h.strstart - 1 - h.prev_match, h.prev_length - I), h.lookahead -= h.prev_length - 1, h.prev_length -= 2; ++h.strstart <= l && (h.ins_h = (h.ins_h << h.hash_shift ^ h.window[h.strstart + I - 1]) & h.hash_mask, N = h.prev[h.strstart & h.w_mask] = h.head[h.ins_h], h.head[h.ins_h] = h.strstart), --h.prev_length != 0; ) ;
              if (h.match_available = 0, h.match_length = I - 1, h.strstart++, o && (F(h, !1), h.strm.avail_out === 0)) return R;
            } else if (h.match_available) {
              if ((o = a._tr_tally(h, 0, h.window[h.strstart - 1])) && F(h, !1), h.strstart++, h.lookahead--, h.strm.avail_out === 0) return R;
            } else h.match_available = 1, h.strstart++, h.lookahead--;
          }
          return h.match_available && (o = a._tr_tally(h, 0, h.window[h.strstart - 1]), h.match_available = 0), h.insert = h.strstart < I - 1 ? h.strstart : I - 1, G === S ? (F(h, !0), h.strm.avail_out === 0 ? Q : q) : h.last_lit && (F(h, !1), h.strm.avail_out === 0) ? R : H;
        }
        function W(h, G, N, o, l) {
          this.good_length = h, this.max_lazy = G, this.nice_length = N, this.max_chain = o, this.func = l;
        }
        function M() {
          this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = _, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new u.Buf16(2 * P), this.dyn_dtree = new u.Buf16(2 * (2 * E + 1)), this.bl_tree = new u.Buf16(2 * (2 * m + 1)), te(this.dyn_ltree), te(this.dyn_dtree), te(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new u.Buf16(U + 1), this.heap = new u.Buf16(2 * A + 1), te(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new u.Buf16(2 * A + 1), te(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
        }
        function ne(h) {
          var G;
          return h && h.state ? (h.total_in = h.total_out = 0, h.data_type = k, (G = h.state).pending = 0, G.pending_out = 0, G.wrap < 0 && (G.wrap = -G.wrap), G.status = G.wrap ? O : z, h.adler = G.wrap === 2 ? 0 : 1, G.last_flush = b, a._tr_init(G), w) : le(h, f);
        }
        function D(h) {
          var G = ne(h);
          return G === w && (function(N) {
            N.window_size = 2 * N.w_size, te(N.head), N.max_lazy_match = i[N.level].max_lazy, N.good_match = i[N.level].good_length, N.nice_match = i[N.level].nice_length, N.max_chain_length = i[N.level].max_chain, N.strstart = 0, N.block_start = 0, N.lookahead = 0, N.insert = 0, N.match_length = N.prev_length = I - 1, N.match_available = 0, N.ins_h = 0;
          })(h.state), G;
        }
        function B(h, G, N, o, l, g) {
          if (!h) return f;
          var L = 1;
          if (G === v && (G = 6), o < 0 ? (L = 0, o = -o) : 15 < o && (L = 2, o -= 16), l < 1 || T < l || N !== _ || o < 8 || 15 < o || G < 0 || 9 < G || g < 0 || x < g) return le(h, f);
          o === 8 && (o = 9);
          var $ = new M();
          return (h.state = $).strm = h, $.wrap = L, $.gzhead = null, $.w_bits = o, $.w_size = 1 << $.w_bits, $.w_mask = $.w_size - 1, $.hash_bits = l + 7, $.hash_size = 1 << $.hash_bits, $.hash_mask = $.hash_size - 1, $.hash_shift = ~~(($.hash_bits + I - 1) / I), $.window = new u.Buf8(2 * $.w_size), $.head = new u.Buf16($.hash_size), $.prev = new u.Buf16($.w_size), $.lit_bufsize = 1 << l + 6, $.pending_buf_size = 4 * $.lit_bufsize, $.pending_buf = new u.Buf8($.pending_buf_size), $.d_buf = 1 * $.lit_bufsize, $.l_buf = 3 * $.lit_bufsize, $.level = G, $.strategy = g, $.method = N, D(h);
        }
        i = [
          new W(0, 0, 0, 0, function(h, G) {
            var N = 65535;
            for (N > h.pending_buf_size - 5 && (N = h.pending_buf_size - 5); ; ) {
              if (h.lookahead <= 1) {
                if (pe(h), h.lookahead === 0 && G === b) return R;
                if (h.lookahead === 0) break;
              }
              h.strstart += h.lookahead, h.lookahead = 0;
              var o = h.block_start + N;
              if ((h.strstart === 0 || h.strstart >= o) && (h.lookahead = h.strstart - o, h.strstart = o, F(h, !1), h.strm.avail_out === 0) || h.strstart - h.block_start >= h.w_size - ee && (F(h, !1), h.strm.avail_out === 0)) return R;
            }
            return h.insert = 0, G === S ? (F(h, !0), h.strm.avail_out === 0 ? Q : q) : (h.strstart > h.block_start && (F(h, !1), h.strm.avail_out), R);
          }),
          new W(4, 4, 8, 4, C),
          new W(4, 5, 16, 8, C),
          new W(4, 6, 32, 32, C),
          new W(4, 4, 16, 16, p),
          new W(8, 16, 32, 32, p),
          new W(8, 16, 128, 128, p),
          new W(8, 32, 128, 256, p),
          new W(32, 128, 258, 1024, p),
          new W(32, 258, 258, 4096, p)
        ], s.deflateInit = function(h, G) {
          return B(h, G, _, 15, 8, 0);
        }, s.deflateInit2 = B, s.deflateReset = D, s.deflateResetKeep = ne, s.deflateSetHeader = function(h, G) {
          return h && h.state ? h.state.wrap !== 2 ? f : (h.state.gzhead = G, w) : f;
        }, s.deflate = function(h, G) {
          var N, o, l, g;
          if (!h || !h.state || 5 < G || G < 0) return h ? le(h, f) : f;
          if (o = h.state, !h.output || !h.input && h.avail_in !== 0 || o.status === 666 && G !== S) return le(h, h.avail_out === 0 ? -5 : f);
          if (o.strm = h, N = o.last_flush, o.last_flush = G, o.status === O) if (o.wrap === 2) h.adler = 0, X(o, 31), X(o, 139), X(o, 8), o.gzhead ? (X(o, (o.gzhead.text ? 1 : 0) + (o.gzhead.hcrc ? 2 : 0) + (o.gzhead.extra ? 4 : 0) + (o.gzhead.name ? 8 : 0) + (o.gzhead.comment ? 16 : 0)), X(o, 255 & o.gzhead.time), X(o, o.gzhead.time >> 8 & 255), X(o, o.gzhead.time >> 16 & 255), X(o, o.gzhead.time >> 24 & 255), X(o, o.level === 9 ? 2 : 2 <= o.strategy || o.level < 2 ? 4 : 0), X(o, 255 & o.gzhead.os), o.gzhead.extra && o.gzhead.extra.length && (X(o, 255 & o.gzhead.extra.length), X(o, o.gzhead.extra.length >> 8 & 255)), o.gzhead.hcrc && (h.adler = d(h.adler, o.pending_buf, o.pending, 0)), o.gzindex = 0, o.status = 69) : (X(o, 0), X(o, 0), X(o, 0), X(o, 0), X(o, 0), X(o, o.level === 9 ? 2 : 2 <= o.strategy || o.level < 2 ? 4 : 0), X(o, 3), o.status = z);
          else {
            var L = _ + (o.w_bits - 8 << 4) << 8;
            L |= (2 <= o.strategy || o.level < 2 ? 0 : o.level < 6 ? 1 : o.level === 6 ? 2 : 3) << 6, o.strstart !== 0 && (L |= 32), L += 31 - L % 31, o.status = z, J(o, L), o.strstart !== 0 && (J(o, h.adler >>> 16), J(o, 65535 & h.adler)), h.adler = 1;
          }
          if (o.status === 69) if (o.gzhead.extra) {
            for (l = o.pending; o.gzindex < (65535 & o.gzhead.extra.length) && (o.pending !== o.pending_buf_size || (o.gzhead.hcrc && o.pending > l && (h.adler = d(h.adler, o.pending_buf, o.pending - l, l)), V(h), l = o.pending, o.pending !== o.pending_buf_size)); ) X(o, 255 & o.gzhead.extra[o.gzindex]), o.gzindex++;
            o.gzhead.hcrc && o.pending > l && (h.adler = d(h.adler, o.pending_buf, o.pending - l, l)), o.gzindex === o.gzhead.extra.length && (o.gzindex = 0, o.status = 73);
          } else o.status = 73;
          if (o.status === 73) if (o.gzhead.name) {
            l = o.pending;
            do {
              if (o.pending === o.pending_buf_size && (o.gzhead.hcrc && o.pending > l && (h.adler = d(h.adler, o.pending_buf, o.pending - l, l)), V(h), l = o.pending, o.pending === o.pending_buf_size)) {
                g = 1;
                break;
              }
              g = o.gzindex < o.gzhead.name.length ? 255 & o.gzhead.name.charCodeAt(o.gzindex++) : 0, X(o, g);
            } while (g !== 0);
            o.gzhead.hcrc && o.pending > l && (h.adler = d(h.adler, o.pending_buf, o.pending - l, l)), g === 0 && (o.gzindex = 0, o.status = 91);
          } else o.status = 91;
          if (o.status === 91) if (o.gzhead.comment) {
            l = o.pending;
            do {
              if (o.pending === o.pending_buf_size && (o.gzhead.hcrc && o.pending > l && (h.adler = d(h.adler, o.pending_buf, o.pending - l, l)), V(h), l = o.pending, o.pending === o.pending_buf_size)) {
                g = 1;
                break;
              }
              g = o.gzindex < o.gzhead.comment.length ? 255 & o.gzhead.comment.charCodeAt(o.gzindex++) : 0, X(o, g);
            } while (g !== 0);
            o.gzhead.hcrc && o.pending > l && (h.adler = d(h.adler, o.pending_buf, o.pending - l, l)), g === 0 && (o.status = 103);
          } else o.status = 103;
          if (o.status === 103 && (o.gzhead.hcrc ? (o.pending + 2 > o.pending_buf_size && V(h), o.pending + 2 <= o.pending_buf_size && (X(o, 255 & h.adler), X(o, h.adler >> 8 & 255), h.adler = 0, o.status = z)) : o.status = z), o.pending !== 0) {
            if (V(h), h.avail_out === 0) return o.last_flush = -1, w;
          } else if (h.avail_in === 0 && Z(G) <= Z(N) && G !== S) return le(h, -5);
          if (o.status === 666 && h.avail_in !== 0) return le(h, -5);
          if (h.avail_in !== 0 || o.lookahead !== 0 || G !== b && o.status !== 666) {
            var $ = o.strategy === 2 ? (function(j, ie) {
              for (var ue; ; ) {
                if (j.lookahead === 0 && (pe(j), j.lookahead === 0)) {
                  if (ie === b) return R;
                  break;
                }
                if (j.match_length = 0, ue = a._tr_tally(j, 0, j.window[j.strstart]), j.lookahead--, j.strstart++, ue && (F(j, !1), j.strm.avail_out === 0)) return R;
              }
              return j.insert = 0, ie === S ? (F(j, !0), j.strm.avail_out === 0 ? Q : q) : j.last_lit && (F(j, !1), j.strm.avail_out === 0) ? R : H;
            })(o, G) : o.strategy === 3 ? (function(j, ie) {
              for (var ue, oe, de, me, we = j.window; ; ) {
                if (j.lookahead <= K) {
                  if (pe(j), j.lookahead <= K && ie === b) return R;
                  if (j.lookahead === 0) break;
                }
                if (j.match_length = 0, j.lookahead >= I && 0 < j.strstart && (oe = we[de = j.strstart - 1]) === we[++de] && oe === we[++de] && oe === we[++de]) {
                  me = j.strstart + K;
                  do
                    ;
                  while (oe === we[++de] && oe === we[++de] && oe === we[++de] && oe === we[++de] && oe === we[++de] && oe === we[++de] && oe === we[++de] && oe === we[++de] && de < me);
                  j.match_length = K - (me - de), j.match_length > j.lookahead && (j.match_length = j.lookahead);
                }
                if (j.match_length >= I ? (ue = a._tr_tally(j, 1, j.match_length - I), j.lookahead -= j.match_length, j.strstart += j.match_length, j.match_length = 0) : (ue = a._tr_tally(j, 0, j.window[j.strstart]), j.lookahead--, j.strstart++), ue && (F(j, !1), j.strm.avail_out === 0)) return R;
              }
              return j.insert = 0, ie === S ? (F(j, !0), j.strm.avail_out === 0 ? Q : q) : j.last_lit && (F(j, !1), j.strm.avail_out === 0) ? R : H;
            })(o, G) : i[o.level].func(o, G);
            if ($ !== Q && $ !== q || (o.status = 666), $ === R || $ === Q) return h.avail_out === 0 && (o.last_flush = -1), w;
            if ($ === H && (G === 1 ? a._tr_align(o) : G !== 5 && (a._tr_stored_block(o, 0, 0, !1), G === 3 && (te(o.head), o.lookahead === 0 && (o.strstart = 0, o.block_start = 0, o.insert = 0))), V(h), h.avail_out === 0)) return o.last_flush = -1, w;
          }
          return G !== S ? w : o.wrap <= 0 ? 1 : (o.wrap === 2 ? (X(o, 255 & h.adler), X(o, h.adler >> 8 & 255), X(o, h.adler >> 16 & 255), X(o, h.adler >> 24 & 255), X(o, 255 & h.total_in), X(o, h.total_in >> 8 & 255), X(o, h.total_in >> 16 & 255), X(o, h.total_in >> 24 & 255)) : (J(o, h.adler >>> 16), J(o, 65535 & h.adler)), V(h), 0 < o.wrap && (o.wrap = -o.wrap), o.pending !== 0 ? w : 1);
        }, s.deflateEnd = function(h) {
          var G;
          return h && h.state ? (G = h.state.status) !== O && G !== 69 && G !== 73 && G !== 91 && G !== 103 && G !== z && G !== 666 ? le(h, f) : (h.state = null, G === z ? le(h, -3) : w) : f;
        }, s.deflateSetDictionary = function(h, G) {
          var N, o, l, g, L, $, j, ie, ue = G.length;
          if (!h || !h.state || (g = (N = h.state).wrap) === 2 || g === 1 && N.status !== O || N.lookahead) return f;
          for (g === 1 && (h.adler = c(h.adler, G, ue, 0)), N.wrap = 0, ue >= N.w_size && (g === 0 && (te(N.head), N.strstart = 0, N.block_start = 0, N.insert = 0), ie = new u.Buf8(N.w_size), u.arraySet(ie, G, ue - N.w_size, N.w_size, 0), G = ie, ue = N.w_size), L = h.avail_in, $ = h.next_in, j = h.input, h.avail_in = ue, h.next_in = 0, h.input = G, pe(N); N.lookahead >= I; ) {
            for (o = N.strstart, l = N.lookahead - (I - 1); N.ins_h = (N.ins_h << N.hash_shift ^ N.window[o + I - 1]) & N.hash_mask, N.prev[o & N.w_mask] = N.head[N.ins_h], N.head[N.ins_h] = o, o++, --l; ) ;
            N.strstart = o, N.lookahead = I - 1, pe(N);
          }
          return N.strstart += N.lookahead, N.block_start = N.strstart, N.insert = N.lookahead, N.lookahead = 0, N.match_length = N.prev_length = I - 1, N.match_available = 0, h.next_in = $, h.input = j, h.avail_in = L, N.wrap = g, w;
        }, s.deflateInfo = "pako deflate (from Nodeca project)";
      }, {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./messages": 51,
        "./trees": 52
      }],
      47: [function(r, n, s) {
        n.exports = function() {
          this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
        };
      }, {}],
      48: [function(r, n, s) {
        n.exports = function(i, u) {
          var a = i.state, c = i.next_in, d, y, b, S, w, f, v, x, k, _, T, A, E, m, P, U, I, K, ee, O, z, R = i.input, H;
          d = c + (i.avail_in - 5), y = i.next_out, H = i.output, b = y - (u - i.avail_out), S = y + (i.avail_out - 257), w = a.dmax, f = a.wsize, v = a.whave, x = a.wnext, k = a.window, _ = a.hold, T = a.bits, A = a.lencode, E = a.distcode, m = (1 << a.lenbits) - 1, P = (1 << a.distbits) - 1;
          e: do {
            T < 15 && (_ += R[c++] << T, T += 8, _ += R[c++] << T, T += 8), U = A[_ & m];
            t: for (; ; ) {
              if (_ >>>= I = U >>> 24, T -= I, (I = U >>> 16 & 255) === 0) H[y++] = 65535 & U;
              else {
                if (!(16 & I)) {
                  if ((64 & I) == 0) {
                    U = A[(65535 & U) + (_ & (1 << I) - 1)];
                    continue t;
                  }
                  if (32 & I) {
                    a.mode = 12;
                    break e;
                  }
                  i.msg = "invalid literal/length code", a.mode = 30;
                  break e;
                }
                K = 65535 & U, (I &= 15) && (T < I && (_ += R[c++] << T, T += 8), K += _ & (1 << I) - 1, _ >>>= I, T -= I), T < 15 && (_ += R[c++] << T, T += 8, _ += R[c++] << T, T += 8), U = E[_ & P];
                r: for (; ; ) {
                  if (_ >>>= I = U >>> 24, T -= I, !(16 & (I = U >>> 16 & 255))) {
                    if ((64 & I) == 0) {
                      U = E[(65535 & U) + (_ & (1 << I) - 1)];
                      continue r;
                    }
                    i.msg = "invalid distance code", a.mode = 30;
                    break e;
                  }
                  if (ee = 65535 & U, T < (I &= 15) && (_ += R[c++] << T, (T += 8) < I && (_ += R[c++] << T, T += 8)), w < (ee += _ & (1 << I) - 1)) {
                    i.msg = "invalid distance too far back", a.mode = 30;
                    break e;
                  }
                  if (_ >>>= I, T -= I, (I = y - b) < ee) {
                    if (v < (I = ee - I) && a.sane) {
                      i.msg = "invalid distance too far back", a.mode = 30;
                      break e;
                    }
                    if (z = k, (O = 0) === x) {
                      if (O += f - I, I < K) {
                        for (K -= I; H[y++] = k[O++], --I; ) ;
                        O = y - ee, z = H;
                      }
                    } else if (x < I) {
                      if (O += f + x - I, (I -= x) < K) {
                        for (K -= I; H[y++] = k[O++], --I; ) ;
                        if (O = 0, x < K) {
                          for (K -= I = x; H[y++] = k[O++], --I; ) ;
                          O = y - ee, z = H;
                        }
                      }
                    } else if (O += x - I, I < K) {
                      for (K -= I; H[y++] = k[O++], --I; ) ;
                      O = y - ee, z = H;
                    }
                    for (; 2 < K; ) H[y++] = z[O++], H[y++] = z[O++], H[y++] = z[O++], K -= 3;
                    K && (H[y++] = z[O++], 1 < K && (H[y++] = z[O++]));
                  } else {
                    for (O = y - ee; H[y++] = H[O++], H[y++] = H[O++], H[y++] = H[O++], 2 < (K -= 3); ) ;
                    K && (H[y++] = H[O++], 1 < K && (H[y++] = H[O++]));
                  }
                  break;
                }
              }
              break;
            }
          } while (c < d && y < S);
          c -= K = T >> 3, _ &= (1 << (T -= K << 3)) - 1, i.next_in = c, i.next_out = y, i.avail_in = c < d ? d - c + 5 : 5 - (c - d), i.avail_out = y < S ? S - y + 257 : 257 - (y - S), a.hold = _, a.bits = T;
        };
      }, {}],
      49: [function(r, n, s) {
        var i = r("../utils/common"), u = r("./adler32"), a = r("./crc32"), c = r("./inffast"), d = r("./inftrees"), y = 1, b = 2, S = 0, w = -2, f = 1, v = 852, x = 592;
        function k(O) {
          return (O >>> 24 & 255) + (O >>> 8 & 65280) + ((65280 & O) << 8) + ((255 & O) << 24);
        }
        function _() {
          this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new i.Buf16(320), this.work = new i.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
        }
        function T(O) {
          var z;
          return O && O.state ? (z = O.state, O.total_in = O.total_out = z.total = 0, O.msg = "", z.wrap && (O.adler = 1 & z.wrap), z.mode = f, z.last = 0, z.havedict = 0, z.dmax = 32768, z.head = null, z.hold = 0, z.bits = 0, z.lencode = z.lendyn = new i.Buf32(v), z.distcode = z.distdyn = new i.Buf32(x), z.sane = 1, z.back = -1, S) : w;
        }
        function A(O) {
          var z;
          return O && O.state ? ((z = O.state).wsize = 0, z.whave = 0, z.wnext = 0, T(O)) : w;
        }
        function E(O, z) {
          var R, H;
          return O && O.state ? (H = O.state, z < 0 ? (R = 0, z = -z) : (R = 1 + (z >> 4), z < 48 && (z &= 15)), z && (z < 8 || 15 < z) ? w : (H.window !== null && H.wbits !== z && (H.window = null), H.wrap = R, H.wbits = z, A(O))) : w;
        }
        function m(O, z) {
          var R, H;
          return O ? (H = new _(), (O.state = H).window = null, (R = E(O, z)) !== S && (O.state = null), R) : w;
        }
        var P, U, I = !0;
        function K(O) {
          if (I) {
            var z;
            for (P = new i.Buf32(512), U = new i.Buf32(32), z = 0; z < 144; ) O.lens[z++] = 8;
            for (; z < 256; ) O.lens[z++] = 9;
            for (; z < 280; ) O.lens[z++] = 7;
            for (; z < 288; ) O.lens[z++] = 8;
            for (d(y, O.lens, 0, 288, P, 0, O.work, { bits: 9 }), z = 0; z < 32; ) O.lens[z++] = 5;
            d(b, O.lens, 0, 32, U, 0, O.work, { bits: 5 }), I = !1;
          }
          O.lencode = P, O.lenbits = 9, O.distcode = U, O.distbits = 5;
        }
        function ee(O, z, R, H) {
          var Q, q = O.state;
          return q.window === null && (q.wsize = 1 << q.wbits, q.wnext = 0, q.whave = 0, q.window = new i.Buf8(q.wsize)), H >= q.wsize ? (i.arraySet(q.window, z, R - q.wsize, q.wsize, 0), q.wnext = 0, q.whave = q.wsize) : (H < (Q = q.wsize - q.wnext) && (Q = H), i.arraySet(q.window, z, R - H, Q, q.wnext), (H -= Q) ? (i.arraySet(q.window, z, R - H, H, 0), q.wnext = H, q.whave = q.wsize) : (q.wnext += Q, q.wnext === q.wsize && (q.wnext = 0), q.whave < q.wsize && (q.whave += Q))), 0;
        }
        s.inflateReset = A, s.inflateReset2 = E, s.inflateResetKeep = T, s.inflateInit = function(O) {
          return m(O, 15);
        }, s.inflateInit2 = m, s.inflate = function(O, z) {
          var R, H, Q, q, le, Z, te, V, F, X, J, re, pe, C, p, W, M, ne, D, B, h, G, N, o, l = 0, g = new i.Buf8(4), L = [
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
          if (!O || !O.state || !O.output || !O.input && O.avail_in !== 0) return w;
          (R = O.state).mode === 12 && (R.mode = 13), le = O.next_out, Q = O.output, te = O.avail_out, q = O.next_in, H = O.input, Z = O.avail_in, V = R.hold, F = R.bits, X = Z, J = te, G = S;
          e: for (; ; ) switch (R.mode) {
            case f:
              if (R.wrap === 0) {
                R.mode = 13;
                break;
              }
              for (; F < 16; ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              if (2 & R.wrap && V === 35615) {
                g[R.check = 0] = 255 & V, g[1] = V >>> 8 & 255, R.check = a(R.check, g, 2, 0), F = V = 0, R.mode = 2;
                break;
              }
              if (R.flags = 0, R.head && (R.head.done = !1), !(1 & R.wrap) || (((255 & V) << 8) + (V >> 8)) % 31) {
                O.msg = "incorrect header check", R.mode = 30;
                break;
              }
              if ((15 & V) != 8) {
                O.msg = "unknown compression method", R.mode = 30;
                break;
              }
              if (F -= 4, h = 8 + (15 & (V >>>= 4)), R.wbits === 0) R.wbits = h;
              else if (h > R.wbits) {
                O.msg = "invalid window size", R.mode = 30;
                break;
              }
              R.dmax = 1 << h, O.adler = R.check = 1, R.mode = 512 & V ? 10 : 12, F = V = 0;
              break;
            case 2:
              for (; F < 16; ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              if (R.flags = V, (255 & R.flags) != 8) {
                O.msg = "unknown compression method", R.mode = 30;
                break;
              }
              if (57344 & R.flags) {
                O.msg = "unknown header flags set", R.mode = 30;
                break;
              }
              R.head && (R.head.text = V >> 8 & 1), 512 & R.flags && (g[0] = 255 & V, g[1] = V >>> 8 & 255, R.check = a(R.check, g, 2, 0)), F = V = 0, R.mode = 3;
            case 3:
              for (; F < 32; ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              R.head && (R.head.time = V), 512 & R.flags && (g[0] = 255 & V, g[1] = V >>> 8 & 255, g[2] = V >>> 16 & 255, g[3] = V >>> 24 & 255, R.check = a(R.check, g, 4, 0)), F = V = 0, R.mode = 4;
            case 4:
              for (; F < 16; ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              R.head && (R.head.xflags = 255 & V, R.head.os = V >> 8), 512 & R.flags && (g[0] = 255 & V, g[1] = V >>> 8 & 255, R.check = a(R.check, g, 2, 0)), F = V = 0, R.mode = 5;
            case 5:
              if (1024 & R.flags) {
                for (; F < 16; ) {
                  if (Z === 0) break e;
                  Z--, V += H[q++] << F, F += 8;
                }
                R.length = V, R.head && (R.head.extra_len = V), 512 & R.flags && (g[0] = 255 & V, g[1] = V >>> 8 & 255, R.check = a(R.check, g, 2, 0)), F = V = 0;
              } else R.head && (R.head.extra = null);
              R.mode = 6;
            case 6:
              if (1024 & R.flags && (Z < (re = R.length) && (re = Z), re && (R.head && (h = R.head.extra_len - R.length, R.head.extra || (R.head.extra = new Array(R.head.extra_len)), i.arraySet(R.head.extra, H, q, re, h)), 512 & R.flags && (R.check = a(R.check, H, re, q)), Z -= re, q += re, R.length -= re), R.length)) break e;
              R.length = 0, R.mode = 7;
            case 7:
              if (2048 & R.flags) {
                if (Z === 0) break e;
                for (re = 0; h = H[q + re++], R.head && h && R.length < 65536 && (R.head.name += String.fromCharCode(h)), h && re < Z; ) ;
                if (512 & R.flags && (R.check = a(R.check, H, re, q)), Z -= re, q += re, h) break e;
              } else R.head && (R.head.name = null);
              R.length = 0, R.mode = 8;
            case 8:
              if (4096 & R.flags) {
                if (Z === 0) break e;
                for (re = 0; h = H[q + re++], R.head && h && R.length < 65536 && (R.head.comment += String.fromCharCode(h)), h && re < Z; ) ;
                if (512 & R.flags && (R.check = a(R.check, H, re, q)), Z -= re, q += re, h) break e;
              } else R.head && (R.head.comment = null);
              R.mode = 9;
            case 9:
              if (512 & R.flags) {
                for (; F < 16; ) {
                  if (Z === 0) break e;
                  Z--, V += H[q++] << F, F += 8;
                }
                if (V !== (65535 & R.check)) {
                  O.msg = "header crc mismatch", R.mode = 30;
                  break;
                }
                F = V = 0;
              }
              R.head && (R.head.hcrc = R.flags >> 9 & 1, R.head.done = !0), O.adler = R.check = 0, R.mode = 12;
              break;
            case 10:
              for (; F < 32; ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              O.adler = R.check = k(V), F = V = 0, R.mode = 11;
            case 11:
              if (R.havedict === 0) return O.next_out = le, O.avail_out = te, O.next_in = q, O.avail_in = Z, R.hold = V, R.bits = F, 2;
              O.adler = R.check = 1, R.mode = 12;
            case 12:
              if (z === 5 || z === 6) break e;
            case 13:
              if (R.last) {
                V >>>= 7 & F, F -= 7 & F, R.mode = 27;
                break;
              }
              for (; F < 3; ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              switch (R.last = 1 & V, F -= 1, 3 & (V >>>= 1)) {
                case 0:
                  R.mode = 14;
                  break;
                case 1:
                  if (K(R), R.mode = 20, z !== 6) break;
                  V >>>= 2, F -= 2;
                  break e;
                case 2:
                  R.mode = 17;
                  break;
                case 3:
                  O.msg = "invalid block type", R.mode = 30;
              }
              V >>>= 2, F -= 2;
              break;
            case 14:
              for (V >>>= 7 & F, F -= 7 & F; F < 32; ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              if ((65535 & V) != (V >>> 16 ^ 65535)) {
                O.msg = "invalid stored block lengths", R.mode = 30;
                break;
              }
              if (R.length = 65535 & V, F = V = 0, R.mode = 15, z === 6) break e;
            case 15:
              R.mode = 16;
            case 16:
              if (re = R.length) {
                if (Z < re && (re = Z), te < re && (re = te), re === 0) break e;
                i.arraySet(Q, H, q, re, le), Z -= re, q += re, te -= re, le += re, R.length -= re;
                break;
              }
              R.mode = 12;
              break;
            case 17:
              for (; F < 14; ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              if (R.nlen = 257 + (31 & V), V >>>= 5, F -= 5, R.ndist = 1 + (31 & V), V >>>= 5, F -= 5, R.ncode = 4 + (15 & V), V >>>= 4, F -= 4, 286 < R.nlen || 30 < R.ndist) {
                O.msg = "too many length or distance symbols", R.mode = 30;
                break;
              }
              R.have = 0, R.mode = 18;
            case 18:
              for (; R.have < R.ncode; ) {
                for (; F < 3; ) {
                  if (Z === 0) break e;
                  Z--, V += H[q++] << F, F += 8;
                }
                R.lens[L[R.have++]] = 7 & V, V >>>= 3, F -= 3;
              }
              for (; R.have < 19; ) R.lens[L[R.have++]] = 0;
              if (R.lencode = R.lendyn, R.lenbits = 7, N = { bits: R.lenbits }, G = d(0, R.lens, 0, 19, R.lencode, 0, R.work, N), R.lenbits = N.bits, G) {
                O.msg = "invalid code lengths set", R.mode = 30;
                break;
              }
              R.have = 0, R.mode = 19;
            case 19:
              for (; R.have < R.nlen + R.ndist; ) {
                for (; W = (l = R.lencode[V & (1 << R.lenbits) - 1]) >>> 16 & 255, M = 65535 & l, !((p = l >>> 24) <= F); ) {
                  if (Z === 0) break e;
                  Z--, V += H[q++] << F, F += 8;
                }
                if (M < 16) V >>>= p, F -= p, R.lens[R.have++] = M;
                else {
                  if (M === 16) {
                    for (o = p + 2; F < o; ) {
                      if (Z === 0) break e;
                      Z--, V += H[q++] << F, F += 8;
                    }
                    if (V >>>= p, F -= p, R.have === 0) {
                      O.msg = "invalid bit length repeat", R.mode = 30;
                      break;
                    }
                    h = R.lens[R.have - 1], re = 3 + (3 & V), V >>>= 2, F -= 2;
                  } else if (M === 17) {
                    for (o = p + 3; F < o; ) {
                      if (Z === 0) break e;
                      Z--, V += H[q++] << F, F += 8;
                    }
                    F -= p, h = 0, re = 3 + (7 & (V >>>= p)), V >>>= 3, F -= 3;
                  } else {
                    for (o = p + 7; F < o; ) {
                      if (Z === 0) break e;
                      Z--, V += H[q++] << F, F += 8;
                    }
                    F -= p, h = 0, re = 11 + (127 & (V >>>= p)), V >>>= 7, F -= 7;
                  }
                  if (R.have + re > R.nlen + R.ndist) {
                    O.msg = "invalid bit length repeat", R.mode = 30;
                    break;
                  }
                  for (; re--; ) R.lens[R.have++] = h;
                }
              }
              if (R.mode === 30) break;
              if (R.lens[256] === 0) {
                O.msg = "invalid code -- missing end-of-block", R.mode = 30;
                break;
              }
              if (R.lenbits = 9, N = { bits: R.lenbits }, G = d(y, R.lens, 0, R.nlen, R.lencode, 0, R.work, N), R.lenbits = N.bits, G) {
                O.msg = "invalid literal/lengths set", R.mode = 30;
                break;
              }
              if (R.distbits = 6, R.distcode = R.distdyn, N = { bits: R.distbits }, G = d(b, R.lens, R.nlen, R.ndist, R.distcode, 0, R.work, N), R.distbits = N.bits, G) {
                O.msg = "invalid distances set", R.mode = 30;
                break;
              }
              if (R.mode = 20, z === 6) break e;
            case 20:
              R.mode = 21;
            case 21:
              if (6 <= Z && 258 <= te) {
                O.next_out = le, O.avail_out = te, O.next_in = q, O.avail_in = Z, R.hold = V, R.bits = F, c(O, J), le = O.next_out, Q = O.output, te = O.avail_out, q = O.next_in, H = O.input, Z = O.avail_in, V = R.hold, F = R.bits, R.mode === 12 && (R.back = -1);
                break;
              }
              for (R.back = 0; W = (l = R.lencode[V & (1 << R.lenbits) - 1]) >>> 16 & 255, M = 65535 & l, !((p = l >>> 24) <= F); ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              if (W && (240 & W) == 0) {
                for (ne = p, D = W, B = M; W = (l = R.lencode[B + ((V & (1 << ne + D) - 1) >> ne)]) >>> 16 & 255, M = 65535 & l, !(ne + (p = l >>> 24) <= F); ) {
                  if (Z === 0) break e;
                  Z--, V += H[q++] << F, F += 8;
                }
                V >>>= ne, F -= ne, R.back += ne;
              }
              if (V >>>= p, F -= p, R.back += p, R.length = M, W === 0) {
                R.mode = 26;
                break;
              }
              if (32 & W) {
                R.back = -1, R.mode = 12;
                break;
              }
              if (64 & W) {
                O.msg = "invalid literal/length code", R.mode = 30;
                break;
              }
              R.extra = 15 & W, R.mode = 22;
            case 22:
              if (R.extra) {
                for (o = R.extra; F < o; ) {
                  if (Z === 0) break e;
                  Z--, V += H[q++] << F, F += 8;
                }
                R.length += V & (1 << R.extra) - 1, V >>>= R.extra, F -= R.extra, R.back += R.extra;
              }
              R.was = R.length, R.mode = 23;
            case 23:
              for (; W = (l = R.distcode[V & (1 << R.distbits) - 1]) >>> 16 & 255, M = 65535 & l, !((p = l >>> 24) <= F); ) {
                if (Z === 0) break e;
                Z--, V += H[q++] << F, F += 8;
              }
              if ((240 & W) == 0) {
                for (ne = p, D = W, B = M; W = (l = R.distcode[B + ((V & (1 << ne + D) - 1) >> ne)]) >>> 16 & 255, M = 65535 & l, !(ne + (p = l >>> 24) <= F); ) {
                  if (Z === 0) break e;
                  Z--, V += H[q++] << F, F += 8;
                }
                V >>>= ne, F -= ne, R.back += ne;
              }
              if (V >>>= p, F -= p, R.back += p, 64 & W) {
                O.msg = "invalid distance code", R.mode = 30;
                break;
              }
              R.offset = M, R.extra = 15 & W, R.mode = 24;
            case 24:
              if (R.extra) {
                for (o = R.extra; F < o; ) {
                  if (Z === 0) break e;
                  Z--, V += H[q++] << F, F += 8;
                }
                R.offset += V & (1 << R.extra) - 1, V >>>= R.extra, F -= R.extra, R.back += R.extra;
              }
              if (R.offset > R.dmax) {
                O.msg = "invalid distance too far back", R.mode = 30;
                break;
              }
              R.mode = 25;
            case 25:
              if (te === 0) break e;
              if (re = J - te, R.offset > re) {
                if ((re = R.offset - re) > R.whave && R.sane) {
                  O.msg = "invalid distance too far back", R.mode = 30;
                  break;
                }
                pe = re > R.wnext ? (re -= R.wnext, R.wsize - re) : R.wnext - re, re > R.length && (re = R.length), C = R.window;
              } else C = Q, pe = le - R.offset, re = R.length;
              for (te < re && (re = te), te -= re, R.length -= re; Q[le++] = C[pe++], --re; ) ;
              R.length === 0 && (R.mode = 21);
              break;
            case 26:
              if (te === 0) break e;
              Q[le++] = R.length, te--, R.mode = 21;
              break;
            case 27:
              if (R.wrap) {
                for (; F < 32; ) {
                  if (Z === 0) break e;
                  Z--, V |= H[q++] << F, F += 8;
                }
                if (J -= te, O.total_out += J, R.total += J, J && (O.adler = R.check = R.flags ? a(R.check, Q, J, le - J) : u(R.check, Q, J, le - J)), J = te, (R.flags ? V : k(V)) !== R.check) {
                  O.msg = "incorrect data check", R.mode = 30;
                  break;
                }
                F = V = 0;
              }
              R.mode = 28;
            case 28:
              if (R.wrap && R.flags) {
                for (; F < 32; ) {
                  if (Z === 0) break e;
                  Z--, V += H[q++] << F, F += 8;
                }
                if (V !== (4294967295 & R.total)) {
                  O.msg = "incorrect length check", R.mode = 30;
                  break;
                }
                F = V = 0;
              }
              R.mode = 29;
            case 29:
              G = 1;
              break e;
            case 30:
              G = -3;
              break e;
            case 31:
              return -4;
            default:
              return w;
          }
          return O.next_out = le, O.avail_out = te, O.next_in = q, O.avail_in = Z, R.hold = V, R.bits = F, (R.wsize || J !== O.avail_out && R.mode < 30 && (R.mode < 27 || z !== 4)) && ee(O, O.output, O.next_out, J - O.avail_out) ? (R.mode = 31, -4) : (X -= O.avail_in, J -= O.avail_out, O.total_in += X, O.total_out += J, R.total += J, R.wrap && J && (O.adler = R.check = R.flags ? a(R.check, Q, J, O.next_out - J) : u(R.check, Q, J, O.next_out - J)), O.data_type = R.bits + (R.last ? 64 : 0) + (R.mode === 12 ? 128 : 0) + (R.mode === 20 || R.mode === 15 ? 256 : 0), (X == 0 && J === 0 || z === 4) && G === S && (G = -5), G);
        }, s.inflateEnd = function(O) {
          if (!O || !O.state) return w;
          var z = O.state;
          return z.window && (z.window = null), O.state = null, S;
        }, s.inflateGetHeader = function(O, z) {
          var R;
          return O && O.state ? (2 & (R = O.state).wrap) == 0 ? w : ((R.head = z).done = !1, S) : w;
        }, s.inflateSetDictionary = function(O, z) {
          var R, H = z.length;
          return O && O.state ? (R = O.state).wrap !== 0 && R.mode !== 11 ? w : R.mode === 11 && u(1, z, H, 0) !== R.check ? -3 : ee(O, z, H, H) ? (R.mode = 31, -4) : (R.havedict = 1, S) : w;
        }, s.inflateInfo = "pako inflate (from Nodeca project)";
      }, {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./inffast": 48,
        "./inftrees": 50
      }],
      50: [function(r, n, s) {
        var i = r("../utils/common"), u = [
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
        ], a = [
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
        ], c = [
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
        ], d = [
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
        n.exports = function(y, b, S, w, f, v, x, k) {
          var _, T, A, E, m, P, U, I, K, ee = k.bits, O = 0, z = 0, R = 0, H = 0, Q = 0, q = 0, le = 0, Z = 0, te = 0, V = 0, F = null, X = 0, J = new i.Buf16(16), re = new i.Buf16(16), pe = null, C = 0;
          for (O = 0; O <= 15; O++) J[O] = 0;
          for (z = 0; z < w; z++) J[b[S + z]]++;
          for (Q = ee, H = 15; 1 <= H && J[H] === 0; H--) ;
          if (H < Q && (Q = H), H === 0) return f[v++] = 20971520, f[v++] = 20971520, k.bits = 1, 0;
          for (R = 1; R < H && J[R] === 0; R++) ;
          for (Q < R && (Q = R), O = Z = 1; O <= 15; O++) if (Z <<= 1, (Z -= J[O]) < 0) return -1;
          if (0 < Z && (y === 0 || H !== 1)) return -1;
          for (re[1] = 0, O = 1; O < 15; O++) re[O + 1] = re[O] + J[O];
          for (z = 0; z < w; z++) b[S + z] !== 0 && (x[re[b[S + z]]++] = z);
          if (P = y === 0 ? (F = pe = x, 19) : y === 1 ? (F = u, X -= 257, pe = a, C -= 257, 256) : (F = c, pe = d, -1), O = R, m = v, le = z = V = 0, A = -1, E = (te = 1 << (q = Q)) - 1, y === 1 && 852 < te || y === 2 && 592 < te) return 1;
          for (; ; ) {
            for (U = O - le, K = x[z] < P ? (I = 0, x[z]) : x[z] > P ? (I = pe[C + x[z]], F[X + x[z]]) : (I = 96, 0), _ = 1 << O - le, R = T = 1 << q; f[m + (V >> le) + (T -= _)] = U << 24 | I << 16 | K | 0, T !== 0; ) ;
            for (_ = 1 << O - 1; V & _; ) _ >>= 1;
            if (_ !== 0 ? (V &= _ - 1, V += _) : V = 0, z++, --J[O] == 0) {
              if (O === H) break;
              O = b[S + x[z]];
            }
            if (Q < O && (V & E) !== A) {
              for (le === 0 && (le = Q), m += R, Z = 1 << (q = O - le); q + le < H && !((Z -= J[q + le]) <= 0); ) q++, Z <<= 1;
              if (te += 1 << q, y === 1 && 852 < te || y === 2 && 592 < te) return 1;
              f[A = V & E] = Q << 24 | q << 16 | m - v | 0;
            }
          }
          return V !== 0 && (f[m + V] = O - le << 24 | 4194304), k.bits = Q, 0;
        };
      }, { "../utils/common": 41 }],
      51: [function(r, n, s) {
        n.exports = {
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
      52: [function(r, n, s) {
        var i = r("../utils/common"), u = 0, a = 1;
        function c(l) {
          for (var g = l.length; 0 <= --g; ) l[g] = 0;
        }
        var d = 0, y = 29, b = 256, S = b + 1 + y, w = 30, f = 19, v = 2 * S + 1, x = 15, k = 16, _ = 7, T = 256, A = 16, E = 17, m = 18, P = [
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
        ], I = [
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
        ], K = [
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
        ], ee = new Array(2 * (S + 2));
        c(ee);
        var O = new Array(2 * w);
        c(O);
        var z = new Array(512);
        c(z);
        var R = new Array(256);
        c(R);
        var H = new Array(y);
        c(H);
        var Q, q, le, Z = new Array(w);
        function te(l, g, L, $, j) {
          this.static_tree = l, this.extra_bits = g, this.extra_base = L, this.elems = $, this.max_length = j, this.has_stree = l && l.length;
        }
        function V(l, g) {
          this.dyn_tree = l, this.max_code = 0, this.stat_desc = g;
        }
        function F(l) {
          return l < 256 ? z[l] : z[256 + (l >>> 7)];
        }
        function X(l, g) {
          l.pending_buf[l.pending++] = 255 & g, l.pending_buf[l.pending++] = g >>> 8 & 255;
        }
        function J(l, g, L) {
          l.bi_valid > k - L ? (l.bi_buf |= g << l.bi_valid & 65535, X(l, l.bi_buf), l.bi_buf = g >> k - l.bi_valid, l.bi_valid += L - k) : (l.bi_buf |= g << l.bi_valid & 65535, l.bi_valid += L);
        }
        function re(l, g, L) {
          J(l, L[2 * g], L[2 * g + 1]);
        }
        function pe(l, g) {
          for (var L = 0; L |= 1 & l, l >>>= 1, L <<= 1, 0 < --g; ) ;
          return L >>> 1;
        }
        function C(l, g, L) {
          var $, j, ie = new Array(x + 1), ue = 0;
          for ($ = 1; $ <= x; $++) ie[$] = ue = ue + L[$ - 1] << 1;
          for (j = 0; j <= g; j++) {
            var oe = l[2 * j + 1];
            oe !== 0 && (l[2 * j] = pe(ie[oe]++, oe));
          }
        }
        function p(l) {
          for (var g = 0; g < S; g++) l.dyn_ltree[2 * g] = 0;
          for (g = 0; g < w; g++) l.dyn_dtree[2 * g] = 0;
          for (g = 0; g < f; g++) l.bl_tree[2 * g] = 0;
          l.dyn_ltree[2 * T] = 1, l.opt_len = l.static_len = 0, l.last_lit = l.matches = 0;
        }
        function W(l) {
          8 < l.bi_valid ? X(l, l.bi_buf) : 0 < l.bi_valid && (l.pending_buf[l.pending++] = l.bi_buf), l.bi_buf = 0, l.bi_valid = 0;
        }
        function M(l, g, L, $) {
          var j = 2 * g, ie = 2 * L;
          return l[j] < l[ie] || l[j] === l[ie] && $[g] <= $[L];
        }
        function ne(l, g, L) {
          for (var $ = l.heap[L], j = L << 1; j <= l.heap_len && (j < l.heap_len && M(g, l.heap[j + 1], l.heap[j], l.depth) && j++, !M(g, $, l.heap[j], l.depth)); ) l.heap[L] = l.heap[j], L = j, j <<= 1;
          l.heap[L] = $;
        }
        function D(l, g, L) {
          var $, j, ie, ue, oe = 0;
          if (l.last_lit !== 0) for (; $ = l.pending_buf[l.d_buf + 2 * oe] << 8 | l.pending_buf[l.d_buf + 2 * oe + 1], j = l.pending_buf[l.l_buf + oe], oe++, $ === 0 ? re(l, j, g) : (re(l, (ie = R[j]) + b + 1, g), (ue = P[ie]) !== 0 && J(l, j -= H[ie], ue), re(l, ie = F(--$), L), (ue = U[ie]) !== 0 && J(l, $ -= Z[ie], ue)), oe < l.last_lit; ) ;
          re(l, T, g);
        }
        function B(l, g) {
          var L, $, j, ie = g.dyn_tree, ue = g.stat_desc.static_tree, oe = g.stat_desc.has_stree, de = g.stat_desc.elems, me = -1;
          for (l.heap_len = 0, l.heap_max = v, L = 0; L < de; L++) ie[2 * L] !== 0 ? (l.heap[++l.heap_len] = me = L, l.depth[L] = 0) : ie[2 * L + 1] = 0;
          for (; l.heap_len < 2; ) ie[2 * (j = l.heap[++l.heap_len] = me < 2 ? ++me : 0)] = 1, l.depth[j] = 0, l.opt_len--, oe && (l.static_len -= ue[2 * j + 1]);
          for (g.max_code = me, L = l.heap_len >> 1; 1 <= L; L--) ne(l, ie, L);
          for (j = de; L = l.heap[1], l.heap[1] = l.heap[l.heap_len--], ne(l, ie, 1), $ = l.heap[1], l.heap[--l.heap_max] = L, l.heap[--l.heap_max] = $, ie[2 * j] = ie[2 * L] + ie[2 * $], l.depth[j] = (l.depth[L] >= l.depth[$] ? l.depth[L] : l.depth[$]) + 1, ie[2 * L + 1] = ie[2 * $ + 1] = j, l.heap[1] = j++, ne(l, ie, 1), 2 <= l.heap_len; ) ;
          l.heap[--l.heap_max] = l.heap[1], (function(we, Te) {
            var Ze, Le, St, Ee, qt, wr, Ke = Te.dyn_tree, xn = Te.max_code, ts = Te.stat_desc.static_tree, rs = Te.stat_desc.has_stree, ns = Te.stat_desc.extra_bits, En = Te.stat_desc.extra_base, Tt = Te.stat_desc.max_length, Xt = 0;
            for (Ee = 0; Ee <= x; Ee++) we.bl_count[Ee] = 0;
            for (Ke[2 * we.heap[we.heap_max] + 1] = 0, Ze = we.heap_max + 1; Ze < v; Ze++) Tt < (Ee = Ke[2 * Ke[2 * (Le = we.heap[Ze]) + 1] + 1] + 1) && (Ee = Tt, Xt++), Ke[2 * Le + 1] = Ee, xn < Le || (we.bl_count[Ee]++, qt = 0, En <= Le && (qt = ns[Le - En]), wr = Ke[2 * Le], we.opt_len += wr * (Ee + qt), rs && (we.static_len += wr * (ts[2 * Le + 1] + qt)));
            if (Xt !== 0) {
              do {
                for (Ee = Tt - 1; we.bl_count[Ee] === 0; ) Ee--;
                we.bl_count[Ee]--, we.bl_count[Ee + 1] += 2, we.bl_count[Tt]--, Xt -= 2;
              } while (0 < Xt);
              for (Ee = Tt; Ee !== 0; Ee--) for (Le = we.bl_count[Ee]; Le !== 0; ) xn < (St = we.heap[--Ze]) || (Ke[2 * St + 1] !== Ee && (we.opt_len += (Ee - Ke[2 * St + 1]) * Ke[2 * St], Ke[2 * St + 1] = Ee), Le--);
            }
          })(l, g), C(ie, me, l.bl_count);
        }
        function h(l, g, L) {
          var $, j, ie = -1, ue = g[1], oe = 0, de = 7, me = 4;
          for (ue === 0 && (de = 138, me = 3), g[2 * (L + 1) + 1] = 65535, $ = 0; $ <= L; $++) j = ue, ue = g[2 * ($ + 1) + 1], ++oe < de && j === ue || (oe < me ? l.bl_tree[2 * j] += oe : j !== 0 ? (j !== ie && l.bl_tree[2 * j]++, l.bl_tree[2 * A]++) : oe <= 10 ? l.bl_tree[2 * E]++ : l.bl_tree[2 * m]++, ie = j, me = (oe = 0) === ue ? (de = 138, 3) : j === ue ? (de = 6, 3) : (de = 7, 4));
        }
        function G(l, g, L) {
          var $, j, ie = -1, ue = g[1], oe = 0, de = 7, me = 4;
          for (ue === 0 && (de = 138, me = 3), $ = 0; $ <= L; $++) if (j = ue, ue = g[2 * ($ + 1) + 1], !(++oe < de && j === ue)) {
            if (oe < me) for (; re(l, j, l.bl_tree), --oe != 0; ) ;
            else j !== 0 ? (j !== ie && (re(l, j, l.bl_tree), oe--), re(l, A, l.bl_tree), J(l, oe - 3, 2)) : oe <= 10 ? (re(l, E, l.bl_tree), J(l, oe - 3, 3)) : (re(l, m, l.bl_tree), J(l, oe - 11, 7));
            ie = j, me = (oe = 0) === ue ? (de = 138, 3) : j === ue ? (de = 6, 3) : (de = 7, 4);
          }
        }
        c(Z);
        var N = !1;
        function o(l, g, L, $) {
          J(l, (d << 1) + ($ ? 1 : 0), 3), (function(j, ie, ue, oe) {
            W(j), X(j, ue), X(j, ~ue), i.arraySet(j.pending_buf, j.window, ie, ue, j.pending), j.pending += ue;
          })(l, g, L);
        }
        s._tr_init = function(l) {
          N || ((function() {
            var g, L, $, j, ie, ue = new Array(x + 1);
            for (j = $ = 0; j < y - 1; j++) for (H[j] = $, g = 0; g < 1 << P[j]; g++) R[$++] = j;
            for (R[$ - 1] = j, j = ie = 0; j < 16; j++) for (Z[j] = ie, g = 0; g < 1 << U[j]; g++) z[ie++] = j;
            for (ie >>= 7; j < w; j++) for (Z[j] = ie << 7, g = 0; g < 1 << U[j] - 7; g++) z[256 + ie++] = j;
            for (L = 0; L <= x; L++) ue[L] = 0;
            for (g = 0; g <= 143; ) ee[2 * g + 1] = 8, g++, ue[8]++;
            for (; g <= 255; ) ee[2 * g + 1] = 9, g++, ue[9]++;
            for (; g <= 279; ) ee[2 * g + 1] = 7, g++, ue[7]++;
            for (; g <= 287; ) ee[2 * g + 1] = 8, g++, ue[8]++;
            for (C(ee, S + 1, ue), g = 0; g < w; g++) O[2 * g + 1] = 5, O[2 * g] = pe(g, 5);
            Q = new te(ee, P, b + 1, S, x), q = new te(O, U, 0, w, x), le = new te(new Array(0), I, 0, f, _);
          })(), N = !0), l.l_desc = new V(l.dyn_ltree, Q), l.d_desc = new V(l.dyn_dtree, q), l.bl_desc = new V(l.bl_tree, le), l.bi_buf = 0, l.bi_valid = 0, p(l);
        }, s._tr_stored_block = o, s._tr_flush_block = function(l, g, L, $) {
          var j, ie, ue = 0;
          0 < l.level ? (l.strm.data_type === 2 && (l.strm.data_type = (function(oe) {
            var de, me = 4093624447;
            for (de = 0; de <= 31; de++, me >>>= 1) if (1 & me && oe.dyn_ltree[2 * de] !== 0) return u;
            if (oe.dyn_ltree[18] !== 0 || oe.dyn_ltree[20] !== 0 || oe.dyn_ltree[26] !== 0) return a;
            for (de = 32; de < b; de++) if (oe.dyn_ltree[2 * de] !== 0) return a;
            return u;
          })(l)), B(l, l.l_desc), B(l, l.d_desc), ue = (function(oe) {
            var de;
            for (h(oe, oe.dyn_ltree, oe.l_desc.max_code), h(oe, oe.dyn_dtree, oe.d_desc.max_code), B(oe, oe.bl_desc), de = f - 1; 3 <= de && oe.bl_tree[2 * K[de] + 1] === 0; de--) ;
            return oe.opt_len += 3 * (de + 1) + 5 + 5 + 4, de;
          })(l), j = l.opt_len + 3 + 7 >>> 3, (ie = l.static_len + 3 + 7 >>> 3) <= j && (j = ie)) : j = ie = L + 5, L + 4 <= j && g !== -1 ? o(l, g, L, $) : l.strategy === 4 || ie === j ? (J(l, 2 + ($ ? 1 : 0), 3), D(l, ee, O)) : (J(l, 4 + ($ ? 1 : 0), 3), (function(oe, de, me, we) {
            var Te;
            for (J(oe, de - 257, 5), J(oe, me - 1, 5), J(oe, we - 4, 4), Te = 0; Te < we; Te++) J(oe, oe.bl_tree[2 * K[Te] + 1], 3);
            G(oe, oe.dyn_ltree, de - 1), G(oe, oe.dyn_dtree, me - 1);
          })(l, l.l_desc.max_code + 1, l.d_desc.max_code + 1, ue + 1), D(l, l.dyn_ltree, l.dyn_dtree)), p(l), $ && W(l);
        }, s._tr_tally = function(l, g, L) {
          return l.pending_buf[l.d_buf + 2 * l.last_lit] = g >>> 8 & 255, l.pending_buf[l.d_buf + 2 * l.last_lit + 1] = 255 & g, l.pending_buf[l.l_buf + l.last_lit] = 255 & L, l.last_lit++, g === 0 ? l.dyn_ltree[2 * L]++ : (l.matches++, g--, l.dyn_ltree[2 * (R[L] + b + 1)]++, l.dyn_dtree[2 * F(g)]++), l.last_lit === l.lit_bufsize - 1;
        }, s._tr_align = function(l) {
          J(l, 2, 3), re(l, T, ee), (function(g) {
            g.bi_valid === 16 ? (X(g, g.bi_buf), g.bi_buf = 0, g.bi_valid = 0) : 8 <= g.bi_valid && (g.pending_buf[g.pending++] = 255 & g.bi_buf, g.bi_buf >>= 8, g.bi_valid -= 8);
          })(l);
        };
      }, { "../utils/common": 41 }],
      53: [function(r, n, s) {
        n.exports = function() {
          this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
        };
      }, {}],
      54: [function(r, n, s) {
        (function(i) {
          (function(u, a) {
            if (!u.setImmediate) {
              var c, d, y, b, S = 1, w = {}, f = !1, v = u.document, x = Object.getPrototypeOf && Object.getPrototypeOf(u);
              x = x && x.setTimeout ? x : u, c = {}.toString.call(u.process) === "[object process]" ? function(A) {
                ge.nextTick(function() {
                  _(A);
                });
              } : (function() {
                if (u.postMessage && !u.importScripts) {
                  var A = !0, E = u.onmessage;
                  return u.onmessage = function() {
                    A = !1;
                  }, u.postMessage("", "*"), u.onmessage = E, A;
                }
              })() ? (b = "setImmediate$" + Math.random() + "$", u.addEventListener ? u.addEventListener("message", T, !1) : u.attachEvent("onmessage", T), function(A) {
                u.postMessage(b + A, "*");
              }) : u.MessageChannel ? ((y = new MessageChannel()).port1.onmessage = function(A) {
                _(A.data);
              }, function(A) {
                y.port2.postMessage(A);
              }) : v && "onreadystatechange" in v.createElement("script") ? (d = v.documentElement, function(A) {
                var E = v.createElement("script");
                E.onreadystatechange = function() {
                  _(A), E.onreadystatechange = null, d.removeChild(E), E = null;
                }, d.appendChild(E);
              }) : function(A) {
                setTimeout(_, 0, A);
              }, x.setImmediate = function(A) {
                typeof A != "function" && (A = new Function("" + A));
                for (var E = new Array(arguments.length - 1), m = 0; m < E.length; m++) E[m] = arguments[m + 1];
                return w[S] = {
                  callback: A,
                  args: E
                }, c(S), S++;
              }, x.clearImmediate = k;
            }
            function k(A) {
              delete w[A];
            }
            function _(A) {
              if (f) setTimeout(_, 0, A);
              else {
                var E = w[A];
                if (E) {
                  f = !0;
                  try {
                    (function(m) {
                      var P = m.callback, U = m.args;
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
                          P.apply(a, U);
                      }
                    })(E);
                  } finally {
                    k(A), f = !1;
                  }
                }
              }
            }
            function T(A) {
              A.source === u && typeof A.data == "string" && A.data.indexOf(b) === 0 && _(+A.data.slice(b.length));
            }
          })(typeof self > "u" ? i === void 0 ? this : i : self);
        }).call(this, typeof Re < "u" ? Re : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}]
    }, {}, [10])(10);
  });
})), Td = /* @__PURE__ */ he(((e, t) => {
  var r = {
    "&": "&amp;",
    '"': "&quot;",
    "'": "&apos;",
    "<": "&lt;",
    ">": "&gt;"
  };
  function n(s) {
    return s && s.replace ? s.replace(/([&"<>'])/g, function(i, u) {
      return r[u];
    }) : s;
  }
  t.exports = n;
})), Ad = /* @__PURE__ */ he(((e, t) => {
  nt();
  var r = Td(), n = nn().Stream, s = "    ";
  function i(b, S) {
    typeof S != "object" && (S = { indent: S });
    var w = S.stream ? new n() : null, f = "", v = !1, x = S.indent ? S.indent === !0 ? s : S.indent : "", k = !0;
    function _(P) {
      k ? ge.nextTick(P) : P();
    }
    function T(P, U) {
      if (U !== void 0 && (f += U), P && !v && (w = w || new n(), v = !0), P && v) {
        var I = f;
        _(function() {
          w.emit("data", I);
        }), f = "";
      }
    }
    function A(P, U) {
      d(T, c(P, x, x ? 1 : 0), U);
    }
    function E() {
      if (w) {
        var P = f;
        _(function() {
          w.emit("data", P), w.emit("end"), w.readable = !1, w.emit("close");
        });
      }
    }
    function m(P) {
      var U = {
        version: "1.0",
        encoding: P.encoding || "UTF-8"
      };
      P.standalone && (U.standalone = P.standalone), A({ "?xml": { _attr: U } }), f = f.replace("/>", "?>");
    }
    return _(function() {
      k = !1;
    }), S.declaration && m(S.declaration), b && b.forEach ? b.forEach(function(P, U) {
      var I;
      U + 1 === b.length && (I = E), A(P, I);
    }) : A(b, E), w ? (w.readable = !0, w) : f;
  }
  function u() {
    var b = { _elem: c(Array.prototype.slice.call(arguments)) };
    return b.push = function(S) {
      if (!this.append) throw new Error("not assigned to a parent!");
      var w = this, f = this._elem.indent;
      d(this.append, c(S, f, this._elem.icount + (f ? 1 : 0)), function() {
        w.append(!0);
      });
    }, b.close = function(S) {
      S !== void 0 && this.push(S), this.end && this.end();
    }, b;
  }
  function a(b, S) {
    return new Array(S || 0).join(b || "");
  }
  function c(b, S, w) {
    w = w || 0;
    var f = a(S, w), v, x = b, k = !1;
    if (typeof b == "object" && (v = Object.keys(b)[0], x = b[v], x && x._elem))
      return x._elem.name = v, x._elem.icount = w, x._elem.indent = S, x._elem.indents = f, x._elem.interrupt = x, x._elem;
    var _ = [], T = [], A;
    function E(m) {
      Object.keys(m).forEach(function(P) {
        _.push(y(P, m[P]));
      });
    }
    switch (typeof x) {
      case "object":
        if (x === null) break;
        x._attr && E(x._attr), x._cdata && T.push(("<![CDATA[" + x._cdata).replace(/\]\]>/g, "]]]]><![CDATA[>") + "]]>"), x.forEach && (A = !1, T.push(""), x.forEach(function(m) {
          typeof m == "object" ? Object.keys(m)[0] == "_attr" ? E(m._attr) : T.push(c(m, S, w + 1)) : (T.pop(), A = !0, T.push(r(m)));
        }), A || T.push(""));
        break;
      default:
        T.push(r(x));
    }
    return {
      name: v,
      interrupt: k,
      attributes: _,
      content: T,
      icount: w,
      indents: f,
      indent: S
    };
  }
  function d(b, S, w) {
    if (typeof S != "object") return b(!1, S);
    var f = S.interrupt ? 1 : S.content.length;
    function v() {
      for (; S.content.length; ) {
        var k = S.content.shift();
        if (k !== void 0) {
          if (x(k)) return;
          d(b, k);
        }
      }
      b(!1, (f > 1 ? S.indents : "") + (S.name ? "</" + S.name + ">" : "") + (S.indent && !w ? `
` : "")), w && w();
    }
    function x(k) {
      return k.interrupt ? (k.interrupt.append = b, k.interrupt.end = v, k.interrupt = !1, b(!0), !0) : !1;
    }
    if (b(!1, S.indents + (S.name ? "<" + S.name : "") + (S.attributes.length ? " " + S.attributes.join(" ") : "") + (f ? S.name ? ">" : "" : S.name ? "/>" : "") + (S.indent && f > 1 ? `
` : "")), !f) return b(!1, S.indent ? `
` : "");
    x(S) || v();
  }
  function y(b, S) {
    return b + '="' + r(S) + '"';
  }
  t.exports = i, t.exports.element = t.exports.Element = u;
})), kd = nn(), Ya = /* @__PURE__ */ Xr(Sd()), ye = /* @__PURE__ */ Xr(Ad()), Nt = 0, Br = 32, Cd = 32, Rd = (e, t) => {
  const r = t.replace(/-/g, "");
  if (r.length !== Cd) throw new Error(`Error: Cannot extract GUID from font filename: ${t}`);
  const n = r.replace(/(..)/g, "$1 ").trim().split(" ").map((u) => parseInt(u, 16));
  n.reverse();
  const s = e.slice(Nt, Br).map((u, a) => u ^ n[a % n.length]), i = new Uint8Array(Nt + s.length + Math.max(0, e.length - Br));
  return i.set(e.slice(0, Nt)), i.set(s, Nt), i.set(e.slice(Br), Nt + s.length), i;
}, Ja = class {
  /**
  * Formats an XML component into a serializable object.
  *
  * @param input - The XML component to format
  * @param context - The context containing file state and relationships
  * @returns A serializable XML object structure
  * @throws Error if the component cannot be formatted correctly
  */
  format(e, t = { stack: [] }) {
    const r = e.prepForXml(t);
    if (r) return r;
    throw Error("XMLComponent did not format correctly");
  }
}, Id = class {
  /**
  * Replaces image placeholder tokens with relationship IDs.
  *
  * @param xmlData - The XML string containing image placeholders
  * @param mediaData - Array of media data to replace
  * @param offset - Starting offset for relationship IDs
  * @returns XML string with placeholders replaced by relationship IDs
  */
  replace(e, t, r) {
    let n = e;
    return t.forEach((s, i) => {
      n = n.replace(new RegExp(`{${s.fileName}}`, "g"), (r + i).toString());
    }), n;
  }
  /**
  * Extracts media data referenced in the XML content.
  *
  * @param xmlData - The XML string to search for media references
  * @param media - The media collection to search within
  * @returns Array of media data found in the XML
  */
  getMediaData(e, t) {
    return t.Array.filter((r) => e.search(`{${r.fileName}}`) > 0);
  }
}, Nd = class {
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
  replace(e, t) {
    let r = e;
    for (const n of t) r = r.replace(new RegExp(`{${n.reference}-${n.instance}}`, "g"), n.numId.toString());
    return r;
  }
}, Od = new Ja(), Lr = (e, t, r, n, s = !0) => (0, ye.default)(Od.format(t, {
  viewWrapper: {
    View: t,
    Relationships: n
  },
  file: e,
  stack: []
}), {
  indent: r,
  declaration: s ? {
    standalone: "yes",
    encoding: "UTF-8"
  } : { encoding: "UTF-8" }
}), Pd = (e, t, r, n) => {
  const { content: s } = t.options;
  if (s instanceof Uint8Array) return [{
    data: s,
    path: `word/${r}`
  }];
  if ("files" in s) {
    const d = new Ya.default();
    for (const { path: y, content: b } of s.files) d.file(y, b instanceof Uint8Array ? b : Ft(Lr(e, b, n, new Ce())));
    return [{
      data: d.generateAsync({
        type: "uint8array",
        compression: "DEFLATE"
      }),
      path: `word/${r}`
    }];
  }
  const i = e.PackageParts.createRelationships(r), u = Lr(e, s, n, i), a = r.slice(0, r.lastIndexOf("/")), c = r.slice(r.lastIndexOf("/") + 1);
  return [{
    data: u,
    path: `word/${r}`
  }, ...i.RelationshipCount > 0 ? [{
    data: Lr(e, i, n, i, !1),
    path: `word/${a}/_rels/${c}.rels`
  }] : []];
}, Qa = (e, t, r = 0) => {
  const n = e.PackageParts.Array.slice(r);
  return n.length === 0 ? [] : [...n.flatMap(({ part: s, path: i }) => Pd(e, s, i, t)), ...Qa(e, t, r + n.length)];
}, Fd = ["PackageParts"], Dd = class {
  /**
  * Creates a new Compiler instance.
  *
  * Initializes the formatter and replacer utilities used during compilation.
  */
  constructor() {
    Y(this, "formatter", void 0), Y(this, "imageReplacer", void 0), Y(this, "numberingReplacer", void 0), this.formatter = new Ja(), this.imageReplacer = new Id(), this.numberingReplacer = new Nd();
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
  compile(e, t, r = []) {
    const n = new Ya.default(), s = this.xmlifyFile(e, t), { PackageParts: i } = s, u = qc(s, Fd), a = new Map(Object.entries(u));
    for (const [, c] of a) if (Array.isArray(c)) for (const d of c) n.file(d.path, Ft(d.data));
    else n.file(c.path, Ft(c.data));
    for (const { path: c, data: d } of i) n.file(c, typeof d == "string" ? Ft(d) : d);
    for (const c of r) n.file(c.path, Ft(c.data));
    for (const c of e.Media.Array) c.type !== "svg" ? n.file(`word/media/${c.fileName}`, c.data) : (n.file(`word/media/${c.fileName}`, c.data), n.file(`word/media/${c.fallback.fileName}`, c.fallback.data));
    for (const [c, { data: d, fontKey: y }] of e.FontTable.files.entries()) n.file(`word/fonts/font${c + 1}.odttf`, Rd(d, y));
    return n;
  }
  xmlifyFile(e, t) {
    const r = (0, ye.default)(this.formatter.format(e.Document.View, {
      viewWrapper: e.Document,
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), n = (0, ye.default)(this.formatter.format(e.Comments, {
      viewWrapper: {
        View: e.Comments,
        Relationships: e.Comments.Relationships
      },
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), s = (0, ye.default)(this.formatter.format(e.FootNotes.View, {
      viewWrapper: e.FootNotes,
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), i = (0, ye.default)(this.formatter.format(e.Endnotes.View, {
      viewWrapper: e.Endnotes,
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: { encoding: "UTF-8" }
    }), u = e.Document.Relationships.RelationshipCount + 1, a = e.Comments.Relationships.RelationshipCount + 1, c = e.FootNotes.Relationships.RelationshipCount + 1, d = e.Endnotes.Relationships.RelationshipCount + 1, y = this.imageReplacer.getMediaData(r, e.Media), b = this.imageReplacer.getMediaData(n, e.Media), S = this.imageReplacer.getMediaData(s, e.Media), w = this.imageReplacer.getMediaData(i, e.Media);
    return fe(fe(fe(fe({
      Relationships: {
        data: (() => {
          const f = Ce.copy(e.Document.Relationships);
          return y.forEach((v, x) => {
            f.addRelationship(u + x, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${v.fileName}`);
          }), f.addRelationship(f.RelationshipCount + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", "fontTable.xml"), (0, ye.default)(this.formatter.format(f, {
            viewWrapper: e.Document,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/document.xml.rels"
      },
      Document: {
        data: (() => {
          const f = this.imageReplacer.replace(r, y, u);
          return this.numberingReplacer.replace(f, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/document.xml"
      },
      Styles: {
        data: (() => {
          const f = (0, ye.default)(this.formatter.format(e.Styles, {
            viewWrapper: e.Document,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          });
          return this.numberingReplacer.replace(f, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/styles.xml"
      },
      Properties: {
        data: (0, ye.default)(this.formatter.format(e.CoreProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/core.xml"
      },
      FileRelationships: {
        data: (0, ye.default)(this.formatter.format(e.FileRelationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "_rels/.rels"
      },
      HeaderRelationships: e.Headers.map((f, v) => {
        const x = (0, ye.default)(this.formatter.format(f.View, {
          viewWrapper: f,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), k = this.imageReplacer.getMediaData(x, e.Media), _ = Ce.copy(f.Relationships);
        return k.forEach((T, A) => {
          _.addRelationship(A, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${T.fileName}`);
        }), {
          data: (0, ye.default)(this.formatter.format(_, {
            viewWrapper: f,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/header${v + 1}.xml.rels`
        };
      }),
      FooterRelationships: e.Footers.map((f, v) => {
        const x = (0, ye.default)(this.formatter.format(f.View, {
          viewWrapper: f,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), k = this.imageReplacer.getMediaData(x, e.Media), _ = Ce.copy(f.Relationships);
        return k.forEach((T, A) => {
          _.addRelationship(A, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${T.fileName}`);
        }), {
          data: (0, ye.default)(this.formatter.format(_, {
            viewWrapper: f,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/footer${v + 1}.xml.rels`
        };
      }),
      Headers: e.Headers.map((f, v) => {
        const x = (0, ye.default)(this.formatter.format(f.View, {
          viewWrapper: f,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), k = this.imageReplacer.getMediaData(x, e.Media), _ = this.imageReplacer.replace(x, k, 0);
        return {
          data: this.numberingReplacer.replace(_, e.Numbering.ConcreteNumbering),
          path: `word/header${v + 1}.xml`
        };
      }),
      Footers: e.Footers.map((f, v) => {
        const x = (0, ye.default)(this.formatter.format(f.View, {
          viewWrapper: f,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), k = this.imageReplacer.getMediaData(x, e.Media), _ = this.imageReplacer.replace(x, k, 0);
        return {
          data: this.numberingReplacer.replace(_, e.Numbering.ConcreteNumbering),
          path: `word/footer${v + 1}.xml`
        };
      }),
      CustomProperties: {
        data: (0, ye.default)(this.formatter.format(e.CustomProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/custom.xml"
      },
      AppProperties: {
        data: (0, ye.default)(this.formatter.format(e.AppProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/app.xml"
      },
      FootNotes: {
        data: (() => {
          const f = this.imageReplacer.replace(s, S, c);
          return this.numberingReplacer.replace(f, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/footnotes.xml"
      },
      FootNotesRelationships: {
        data: (() => {
          const f = Ce.copy(e.FootNotes.Relationships);
          return S.forEach((v, x) => {
            f.addRelationship(c + x, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${v.fileName}`);
          }), (0, ye.default)(this.formatter.format(f, {
            viewWrapper: e.FootNotes,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/footnotes.xml.rels"
      },
      Endnotes: {
        data: (() => {
          const f = this.imageReplacer.replace(i, w, d);
          return this.numberingReplacer.replace(f, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/endnotes.xml"
      },
      EndnotesRelationships: {
        data: (() => {
          const f = Ce.copy(e.Endnotes.Relationships);
          return w.forEach((v, x) => {
            f.addRelationship(d + x, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${v.fileName}`);
          }), (0, ye.default)(this.formatter.format(f, {
            viewWrapper: e.Endnotes,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/endnotes.xml.rels"
      },
      Settings: {
        data: (0, ye.default)(this.formatter.format(e.Settings, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/settings.xml"
      }
    }, e.Comments.IsEmpty ? {} : {
      Comments: {
        data: (() => {
          const f = this.imageReplacer.replace(n, b, a);
          return this.numberingReplacer.replace(f, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/comments.xml"
      },
      CommentsRelationships: {
        data: (() => {
          const f = Ce.copy(e.Comments.Relationships);
          return b.forEach((v, x) => {
            f.addRelationship(a + x, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${v.fileName}`);
          }), (0, ye.default)(this.formatter.format(f, {
            viewWrapper: {
              View: e.Comments,
              Relationships: e.Comments.Relationships
            },
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          });
        })(),
        path: "word/_rels/comments.xml.rels"
      }
    }), e.CommentsExtended ? { CommentsExtended: {
      data: (0, ye.default)(this.formatter.format(e.CommentsExtended, {
        viewWrapper: {
          View: e.CommentsExtended,
          Relationships: e.Comments.Relationships
        },
        file: e,
        stack: []
      }), {
        indent: t,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      }),
      path: "word/commentsExtended.xml"
    } } : {}), e.CommentsIds ? { CommentsIds: {
      data: (0, ye.default)(this.formatter.format(e.CommentsIds, {
        viewWrapper: {
          View: e.CommentsIds,
          Relationships: e.Comments.Relationships
        },
        file: e,
        stack: []
      }), {
        indent: t,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      }),
      path: "word/commentsIds.xml"
    } } : {}), {}, {
      FontTable: {
        data: (0, ye.default)(this.formatter.format(e.FontTable.View, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/fontTable.xml"
      },
      FontTableRelationships: {
        data: (0, ye.default)(this.formatter.format(e.FontTable.Relationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/fontTable.xml.rels"
      },
      Theme: {
        data: (0, ye.default)(this.formatter.format(e.Theme, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/theme/theme1.xml"
      },
      PackageParts: Qa(e, t),
      Numbering: {
        data: (0, ye.default)(this.formatter.format(e.Numbering, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/numbering.xml"
      },
      ContentTypes: {
        data: (0, ye.default)(this.formatter.format(e.ContentTypes, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "[Content_Types].xml"
      }
    });
  }
};
function ti(e, t, r, n, s, i, u) {
  try {
    var a = e[i](u), c = a.value;
  } catch (d) {
    r(d);
    return;
  }
  a.done ? t(c) : Promise.resolve(c).then(n, s);
}
function Bd(e) {
  return function() {
    var t = this, r = arguments;
    return new Promise(function(n, s) {
      var i = e.apply(t, r);
      function u(c) {
        ti(i, n, s, u, a, "next", c);
      }
      function a(c) {
        ti(i, n, s, u, a, "throw", c);
      }
      u(void 0);
    });
  };
}
var Ld = {
  /** Indent with 2 spaces */
  WITH_2_BLANKS: "  "
}, ri = (e) => e === !0 ? Ld.WITH_2_BLANKS : e === !1 ? void 0 : e, es = class dt {
  /**
  * Exports a document to the specified output format.
  *
  * @param file - The document to export
  * @param type - The output format type (e.g., "nodebuffer", "blob", "string")
  * @param prettify - Whether to prettify the XML output (boolean or PrettifyType)
  * @param overrides - Optional array of file overrides for custom XML content
  * @returns A promise resolving to the exported document in the specified format
  */
  static pack(t, r, n) {
    var s = this;
    return Bd(function* (i, u, a, c = []) {
      return s.compiler.compile(i, ri(a), c).generateAsync({
        type: u,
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
  static toString(t, r, n = []) {
    return dt.pack(t, "string", r, n);
  }
  /**
  * Exports a document to a Node.js Buffer.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a Buffer
  */
  static toBuffer(t, r, n = []) {
    return dt.pack(t, "nodebuffer", r, n);
  }
  /**
  * Exports a document to a base64-encoded string.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a base64 string
  */
  static toBase64String(t, r, n = []) {
    return dt.pack(t, "base64", r, n);
  }
  /**
  * Exports a document to a Blob (for browser environments).
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as a Blob
  */
  static toBlob(t, r, n = []) {
    return dt.pack(t, "blob", r, n);
  }
  /**
  * Exports a document to an ArrayBuffer.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A promise resolving to the document as an ArrayBuffer
  */
  static toArrayBuffer(t, r, n = []) {
    return dt.pack(t, "arraybuffer", r, n);
  }
  /**
  * Exports a document to a Node.js Stream.
  *
  * @param file - The document to export
  * @param prettify - Whether to prettify the XML output
  * @param overrides - Optional array of file overrides
  * @returns A readable stream containing the document data
  */
  static toStream(t, r, n = []) {
    const s = new kd.Stream();
    return this.compiler.compile(t, ri(r), n).generateAsync({
      type: "nodebuffer",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      compression: "DEFLATE"
    }).then((i) => {
      s.emit("data", i), s.emit("end");
    }), s;
  }
};
Y(es, "compiler", new Dd());
const ni = { high: 0, medium: 1, low: 2 };
function qr(e) {
  return /task|任务/i.test(e) ? "任务完成情况" : /coherence|cohesion|结构|连贯/i.test(e) ? "结构与连贯" : /grammar|语法/i.test(e) ? "语法" : /vocabulary|lexical|词汇/i.test(e) ? "词汇" : "表达";
}
const ii = ["任务完成情况", "结构与连贯", "语法", "词汇", "表达"];
function Md(e) {
  return [...e].sort(
    (t, r) => (ni[t.severity] ?? 1) - (ni[r.severity] ?? 1) || ii.indexOf(qr(t.issueType)) - ii.indexOf(qr(r.issueType))
  );
}
const ai = { taskResponse: "任务回应", taskAchievement: "任务完成度", coherenceCohesion: "连贯与衔接", lexicalResource: "词汇资源", grammaticalRangeAccuracy: "语法多样性与准确性", task: "任务完成度", coherence: "连贯与衔接", vocabulary: "词汇资源", grammar: "语法多样性与准确性" }, Ud = { high: "优先修改", medium: "建议修改", low: "可优化" };
async function Wd() {
  const e = await fetch("/edutoro-logo-yasi.png");
  if (!e.ok) throw new Error("报告 Logo 加载失败，请重试下载。");
  const t = document.createElement("canvas");
  t.width = 1600, t.height = 900;
  const r = t.getContext("2d");
  if (!r) throw new Error("报告水印生成失败，请重试下载。");
  r.translate(800, 450), r.rotate(-Math.PI / 7), r.textAlign = "center", r.textBaseline = "middle", r.font = "bold 240px Arial", r.fillStyle = "#f2efea", r.fillText("Edutoro", 0, 0);
  const n = await new Promise((s, i) => t.toBlob((u) => u ? s(u) : i(new Error("报告水印生成失败")), "image/png"));
  return { logo: new Uint8Array(await e.arrayBuffer()), watermark: new Uint8Array(await n.arrayBuffer()) };
}
async function jd(e, t, r, n) {
  const s = n ?? await Wd(), i = (E, m = {}) => new ut({ text: E, ...m }), u = (E, m = 120) => new be({ children: [i(E)], spacing: { after: m, line: 290 } }), a = (E, m = !1) => new be({ text: E, heading: Sr.HEADING_1, pageBreakBefore: m, keepNext: !0, spacing: { before: 220, after: 160 } }), c = (E) => new be({ text: E, heading: Sr.HEADING_2, keepNext: !0, spacing: { before: 180, after: 100 } }), d = (E, m) => new be({ children: [i(E + "  ", { bold: !0 }), i(m)], spacing: { after: 100, line: 290 } }), y = (E) => E.split(/\n\s*\n/).filter(Boolean).map((m) => new be({ children: m.split(`
`).flatMap((P, U) => U ? [new ut({ break: 1 }), i(P)] : [i(P)]), spacing: { after: 160, line: 300 } })), b = new xd({ children: [new be({ spacing: { after: 0 }, children: [
    new Mn({ type: "png", data: s.logo, transformation: { width: 170, height: 57 } }),
    new Mn({ type: "png", data: s.watermark, transformation: { width: 630, height: 354 }, floating: { horizontalPosition: { relative: Xi.PAGE, align: Do.CENTER }, verticalPosition: { relative: Zi.PAGE, align: Bo.CENTER }, behindDocument: !0, allowOverlap: !0, layoutInCell: !1 } })
  ] })] }), S = new Ed({ children: [new be({ alignment: Ie.RIGHT, children: [i("Edutoro 雅思  ·  写作反馈     ", { size: 16, color: "777777" }), new ut({ children: [Pt.CURRENT], size: 16, color: "777777" })] })] }), w = r.sentenceStats, f = r.issueStats, v = [
    new be({ text: "IELTS 写作批改报告", heading: Sr.TITLE, spacing: { after: 140 } }),
    new be({ children: [i("学习反馈与提分建议", { color: "666666", size: 20 })], spacing: { after: 220 } }),
    a("评分概览"),
    new be({ children: [i(Number(r.overallBand).toFixed(1), { bold: !0, size: 72 }), i("  参考分数  /  Band " + r.overallBand)], spacing: { after: 180 } }),
    u(r.summary || "暂无总结")
  ];
  w && v.push(u(`文本统计：${w.words} words，${w.sentences} 个句子，${w.paragraphs} 个段落，平均句长 ${w.averageSentenceLength} words。`)), f && v.push(u(`问题分布：任务回应 ${f.task}，连贯结构 ${f.coherence}，词汇 ${f.vocabulary}，语法 ${f.grammar}，风格 ${f.style}。`)), v.push(new be({ children: [i("AI 结果仅供备考参考，正式成绩以 IELTS 官方评分为准。", { size: 17, color: "666666" })], spacing: { after: 180 } }), a("写作题目"), ...y(e || r.taskPromptUsed || "未提供题目"), a("四项评分", !0));
  const x = { style: cr.SINGLE, size: 4, color: "D9D9D9" }, k = (E, m = !1, P = 7800) => new ar({ width: { size: P, type: Be.DXA }, margins: { top: 120, bottom: 120, left: 140, right: 140 }, borders: { top: x, bottom: x, left: x, right: x }, shading: m ? { fill: "EDF0F7" } : void 0, children: [new be({ children: [i(E, { bold: m })], spacing: { after: 0 } })] }), _ = Object.entries(r.criteria || {});
  v.push(new Mh({ width: { size: 9400, type: Be.DXA }, columnWidths: [7800, 1600], rows: [new Vr({ tableHeader: !0, children: [k("评分维度", !0), k("参考分数", !0, 1600)] }), ..._.map(([E, m]) => new Vr({ children: [k(ai[E] || E), k(Number(m.band).toFixed(1), !1, 1600)] }))] }));
  for (const [E, m] of _) v.push(c(ai[E] || E), u(m.comment));
  v.push(a("原文批注", !0));
  for (const [E, m] of Md(r.annotations || []).entries()) v.push(c(`${E + 1}  ${Ud[m.severity] || "建议修改"}  ${qr(m.issueType)}`), d("原句", m.original), d("建议", m.revision), d("原因", m.reason));
  v.push(a("高分词与可积累语料", !0));
  for (const E of r.vocabularyUpgrades || []) v.push(c(E.original), d("替换表达", E.upgrade), d("用法说明", E.reason || E.context));
  for (const E of r.collocations || []) v.push(c(E.phrase), u(E.example));
  v.push(a("提分指南", !0));
  const T = r.improvementPlan || (r.recommendations || []).map((E) => ({ title: E, priority: "medium", detail: E }));
  for (const E of T) v.push(c(`${E.priority === "high" ? "优先练习" : "进阶练习"}  ${E.title}`), u(E.detail));
  v.push(a("可复盘改写版本", !0), ...y(r.polishedEssay || (r.fallback ? "本次未生成改写参考。" : "暂无改写参考。")));
  const A = { ascii: "Arial", hAnsi: "Arial", eastAsia: "Hiragino Sans GB" };
  return es.toBlob(new _d({ creator: "Edutoro", title: "IELTS 写作批改报告", styles: { default: { document: { run: { font: A, size: 21, color: "000000" }, paragraph: { spacing: { after: 120, line: 290 } } }, title: { run: { font: A, size: 46, color: "000000", bold: !0 } }, heading1: { run: { font: A, size: 32, color: "000000", bold: !0 } }, heading2: { run: { font: A, size: 23, color: "000000", bold: !0 } } } }, sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1650, bottom: 1150, left: 1250, right: 1250, header: 560, footer: 560 } } }, headers: { default: b }, footers: { default: S }, children: v }] }));
}
export {
  jd as buildBrandedWritingReport
};
