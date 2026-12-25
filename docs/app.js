"use strict";
(() => {
  // node_modules/preact/dist/preact.module.js
  var n, l, u, t, i, r, o, e, f, c, a, s, h, p, v, y, d = {}, w = [], _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, g = Array.isArray;
  function m(n2, l3) {
    for (var u3 in l3) n2[u3] = l3[u3];
    return n2;
  }
  function b(n2) {
    n2 && n2.parentNode && n2.parentNode.removeChild(n2);
  }
  function k(l3, u3, t3) {
    var i3, r3, o3, e3 = {};
    for (o3 in u3) o3 == "key" ? i3 = u3[o3] : o3 == "ref" ? r3 = u3[o3] : e3[o3] = u3[o3];
    if (arguments.length > 2 && (e3.children = arguments.length > 3 ? n.call(arguments, 2) : t3), typeof l3 == "function" && l3.defaultProps != null) for (o3 in l3.defaultProps) e3[o3] === void 0 && (e3[o3] = l3.defaultProps[o3]);
    return x(l3, e3, i3, r3, null);
  }
  function x(n2, t3, i3, r3, o3) {
    var e3 = { type: n2, props: t3, key: i3, ref: r3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: o3 ?? ++u, __i: -1, __u: 0 };
    return o3 == null && l.vnode != null && l.vnode(e3), e3;
  }
  function S(n2) {
    return n2.children;
  }
  function C(n2, l3) {
    this.props = n2, this.context = l3;
  }
  function $(n2, l3) {
    if (l3 == null) return n2.__ ? $(n2.__, n2.__i + 1) : null;
    for (var u3; l3 < n2.__k.length; l3++) if ((u3 = n2.__k[l3]) != null && u3.__e != null) return u3.__e;
    return typeof n2.type == "function" ? $(n2) : null;
  }
  function I(n2) {
    if (n2.__P && n2.__d) {
      var u3 = n2.__v, t3 = u3.__e, i3 = [], r3 = [], o3 = m({}, u3);
      o3.__v = u3.__v + 1, l.vnode && l.vnode(o3), q(n2.__P, o3, u3, n2.__n, n2.__P.namespaceURI, 32 & u3.__u ? [t3] : null, i3, t3 ?? $(u3), !!(32 & u3.__u), r3), o3.__v = u3.__v, o3.__.__k[o3.__i] = o3, D(i3, o3, r3), u3.__e = u3.__ = null, o3.__e != t3 && P(o3);
    }
  }
  function P(n2) {
    if ((n2 = n2.__) != null && n2.__c != null) return n2.__e = n2.__c.base = null, n2.__k.some(function(l3) {
      if (l3 != null && l3.__e != null) return n2.__e = n2.__c.base = l3.__e;
    }), P(n2);
  }
  function A(n2) {
    (!n2.__d && (n2.__d = !0) && i.push(n2) && !H.__r++ || r != l.debounceRendering) && ((r = l.debounceRendering) || o)(H);
  }
  function H() {
    try {
      for (var n2, l3 = 1; i.length; ) i.length > l3 && i.sort(e), n2 = i.shift(), l3 = i.length, I(n2);
    } finally {
      i.length = H.__r = 0;
    }
  }
  function L(n2, l3, u3, t3, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h3, p3, v3, y3, _2, g2 = t3 && t3.__k || w, m3 = l3.length;
    for (f3 = T(u3, l3, g2, f3, m3), s3 = 0; s3 < m3; s3++) (p3 = u3.__k[s3]) != null && (h3 = p3.__i != -1 && g2[p3.__i] || d, p3.__i = s3, _2 = q(n2, p3, h3, i3, r3, o3, e3, f3, c3, a3), v3 = p3.__e, p3.ref && h3.ref != p3.ref && (h3.ref && J(h3.ref, null, p3), a3.push(p3.ref, p3.__c || v3, p3)), y3 == null && v3 != null && (y3 = v3), 4 & p3.__u ? (f3 = j(p3, f3, n2), h3.__e && (h3.__e = null)) : typeof p3.type == "function" && _2 !== void 0 ? f3 = _2 : v3 && (f3 = v3.nextSibling), p3.__u &= -7);
    return u3.__e = y3, f3;
  }
  function T(n2, l3, u3, t3, i3) {
    var r3, o3, e3, f3, c3, a3 = u3.length, s3 = a3, h3 = 0;
    for (n2.__k = new Array(i3), r3 = 0; r3 < i3; r3++) (o3 = l3[r3]) != null && typeof o3 != "boolean" && typeof o3 != "function" ? (typeof o3 == "string" || typeof o3 == "number" || typeof o3 == "bigint" || o3.constructor == String ? o3 = n2.__k[r3] = x(null, o3, null, null, null) : g(o3) ? o3 = n2.__k[r3] = x(S, { children: o3 }, null, null, null) : o3.constructor === void 0 && o3.__b > 0 ? o3 = n2.__k[r3] = x(o3.type, o3.props, o3.key, o3.ref ? o3.ref : null, o3.__v) : n2.__k[r3] = o3, f3 = r3 + h3, o3.__ = n2, o3.__b = n2.__b + 1, e3 = null, (c3 = o3.__i = O(o3, u3, f3, s3)) != -1 && (s3--, (e3 = u3[c3]) && (e3.__u |= 2)), e3 == null || e3.__v == null ? (c3 == -1 && (i3 > a3 ? h3-- : i3 < a3 && h3++), typeof o3.type != "function" && (o3.__u |= 4)) : c3 != f3 && (c3 == f3 - 1 ? h3-- : c3 == f3 + 1 ? h3++ : (c3 > f3 ? h3-- : h3++, o3.__u |= 4))) : n2.__k[r3] = null;
    if (s3) for (r3 = 0; r3 < a3; r3++) (e3 = u3[r3]) != null && (2 & e3.__u) == 0 && (e3.__e == t3 && (t3 = $(e3)), K(e3, e3));
    return t3;
  }
  function j(n2, l3, u3) {
    var t3, i3;
    if (typeof n2.type == "function") {
      for (t3 = n2.__k, i3 = 0; t3 && i3 < t3.length; i3++) t3[i3] && (t3[i3].__ = n2, l3 = j(t3[i3], l3, u3));
      return l3;
    }
    n2.__e != l3 && (l3 && n2.type && !l3.parentNode && (l3 = $(n2)), l3 = u3.insertBefore(n2.__e, l3 || null));
    do
      l3 = l3 && l3.nextSibling;
    while (l3 != null && l3.nodeType == 8);
    return l3;
  }
  function O(n2, l3, u3, t3) {
    var i3, r3, o3, e3 = n2.key, f3 = n2.type, c3 = l3[u3], a3 = c3 != null && (2 & c3.__u) == 0;
    if (c3 === null && e3 == null || a3 && e3 == c3.key && f3 == c3.type) return u3;
    if (t3 > (a3 ? 1 : 0)) {
      for (i3 = u3 - 1, r3 = u3 + 1; i3 >= 0 || r3 < l3.length; ) if ((c3 = l3[o3 = i3 >= 0 ? i3-- : r3++]) != null && (2 & c3.__u) == 0 && e3 == c3.key && f3 == c3.type) return o3;
    }
    return -1;
  }
  function z(n2, l3, u3) {
    l3[0] == "-" ? n2.setProperty(l3, u3 ?? "") : n2[l3] = u3 == null ? "" : typeof u3 != "number" || _.test(l3) ? u3 : u3 + "px";
  }
  function N(n2, l3, u3, t3, i3) {
    var r3, o3;
    n: if (l3 == "style") if (typeof u3 == "string") n2.style.cssText = u3;
    else {
      if (typeof t3 == "string" && (n2.style.cssText = t3 = ""), t3) for (l3 in t3) u3 && l3 in u3 || z(n2.style, l3, "");
      if (u3) for (l3 in u3) t3 && u3[l3] == t3[l3] || z(n2.style, l3, u3[l3]);
    }
    else if (l3[0] == "o" && l3[1] == "n") r3 = l3 != (l3 = l3.replace(s, "$1")), o3 = l3.toLowerCase(), l3 = o3 in n2 || l3 == "onFocusOut" || l3 == "onFocusIn" ? o3.slice(2) : l3.slice(2), n2.l || (n2.l = {}), n2.l[l3 + r3] = u3, u3 ? t3 ? u3[a] = t3[a] : (u3[a] = h, n2.addEventListener(l3, r3 ? v : p, r3)) : n2.removeEventListener(l3, r3 ? v : p, r3);
    else {
      if (i3 == "http://www.w3.org/2000/svg") l3 = l3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if (l3 != "width" && l3 != "height" && l3 != "href" && l3 != "list" && l3 != "form" && l3 != "tabIndex" && l3 != "download" && l3 != "rowSpan" && l3 != "colSpan" && l3 != "role" && l3 != "popover" && l3 in n2) try {
        n2[l3] = u3 ?? "";
        break n;
      } catch {
      }
      typeof u3 == "function" || (u3 == null || u3 === !1 && l3[4] != "-" ? n2.removeAttribute(l3) : n2.setAttribute(l3, l3 == "popover" && u3 == 1 ? "" : u3));
    }
  }
  function V(n2) {
    return function(u3) {
      if (this.l) {
        var t3 = this.l[u3.type + n2];
        if (u3[c] == null) u3[c] = h++;
        else if (u3[c] < t3[a]) return;
        return t3(l.event ? l.event(u3) : u3);
      }
    };
  }
  function q(n2, u3, t3, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h3, p3, v3, y3, d3, _2, k3, x2, M, I2, P2, A3, H2, T3, j3, F = u3.type;
    if (u3.constructor !== void 0) return null;
    128 & t3.__u && (c3 = !!(32 & t3.__u), o3 = [f3 = u3.__e = t3.__e]), (s3 = l.__b) && s3(u3);
    n: if (typeof F == "function") {
      h3 = e3.length;
      try {
        if (x2 = u3.props, M = F.prototype && F.prototype.render, I2 = (s3 = F.contextType) && i3[s3.__c], P2 = s3 ? I2 ? I2.props.value : s3.__ : i3, t3.__c ? k3 = (p3 = u3.__c = t3.__c).__ = p3.__E : (M ? u3.__c = p3 = new F(x2, P2) : (u3.__c = p3 = new C(x2, P2), p3.constructor = F, p3.render = Q), I2 && I2.sub(p3), p3.state || (p3.state = {}), p3.__n = i3, v3 = p3.__d = !0, p3.__h = [], p3._sb = []), M && p3.__s == null && (p3.__s = p3.state), M && F.getDerivedStateFromProps != null && (p3.__s == p3.state && (p3.__s = m({}, p3.__s)), m(p3.__s, F.getDerivedStateFromProps(x2, p3.__s))), y3 = p3.props, d3 = p3.state, p3.__v = u3, v3) M && F.getDerivedStateFromProps == null && p3.componentWillMount != null && p3.componentWillMount(), M && p3.componentDidMount != null && p3.__h.push(p3.componentDidMount);
        else {
          if (M && F.getDerivedStateFromProps == null && x2 !== y3 && p3.componentWillReceiveProps != null && p3.componentWillReceiveProps(x2, P2), u3.__v == t3.__v || !p3.__e && p3.shouldComponentUpdate != null && p3.shouldComponentUpdate(x2, p3.__s, P2) === !1) {
            u3.__v != t3.__v && (p3.props = x2, p3.state = p3.__s, p3.__d = !1), u3.__e = t3.__e, u3.__k = t3.__k, u3.__k.some(function(n3) {
              n3 && (n3.__ = u3);
            }), w.push.apply(p3.__h, p3._sb), p3._sb = [], p3.__h.length && e3.push(p3), f3 = $(t3);
            break n;
          }
          p3.componentWillUpdate != null && p3.componentWillUpdate(x2, p3.__s, P2), M && p3.componentDidUpdate != null && p3.__h.push(function() {
            p3.componentDidUpdate(y3, d3, _2);
          });
        }
        if (p3.context = P2, p3.props = x2, p3.__P = n2, p3.__e = !1, A3 = l.__r, H2 = 0, M) p3.state = p3.__s, p3.__d = !1, A3 && A3(u3), s3 = p3.render(p3.props, p3.state, p3.context), w.push.apply(p3.__h, p3._sb), p3._sb = [];
        else do
          p3.__d = !1, A3 && A3(u3), s3 = p3.render(p3.props, p3.state, p3.context), p3.state = p3.__s;
        while (p3.__d && ++H2 < 25);
        p3.state = p3.__s, p3.getChildContext != null && (i3 = m(m({}, i3), p3.getChildContext())), M && !v3 && p3.getSnapshotBeforeUpdate != null && (_2 = p3.getSnapshotBeforeUpdate(y3, d3)), T3 = s3 != null && s3.type === S && s3.key == null ? E(s3.props.children) : s3, f3 = L(n2, g(T3) ? T3 : [T3], u3, t3, i3, r3, o3, e3, f3, c3, a3), p3.base = u3.__e, u3.__u &= -161, p3.__h.length && e3.push(p3), k3 && (p3.__E = p3.__ = null);
      } catch (n3) {
        if (e3.length = h3, u3.__v = null, c3 || o3 != null) {
          if (n3.then) {
            for (u3.__u |= c3 ? 160 : 128; f3 && f3.nodeType == 8 && f3.nextSibling; ) f3 = f3.nextSibling;
            o3 != null && (o3[o3.indexOf(f3)] = null), u3.__e = f3;
          } else if (o3 != null) for (j3 = o3.length; j3--; ) b(o3[j3]);
        } else u3.__e = t3.__e;
        u3.__k == null && (u3.__k = t3.__k || []), n3.then || B(u3), l.__e(n3, u3, t3);
      }
    } else o3 == null && u3.__v == t3.__v ? (u3.__k = t3.__k, u3.__e = t3.__e) : f3 = u3.__e = G(t3.__e, u3, t3, i3, r3, o3, e3, c3, a3);
    return (s3 = l.diffed) && s3(u3), 128 & u3.__u ? void 0 : f3;
  }
  function B(n2) {
    n2 && (n2.__c && (n2.__c.__e = !0), n2.__k && n2.__k.some(B));
  }
  function D(n2, u3, t3) {
    for (var i3 = 0; i3 < t3.length; i3++) J(t3[i3], t3[++i3], t3[++i3]);
    l.__c && l.__c(u3, n2), n2.some(function(u4) {
      try {
        n2 = u4.__h, u4.__h = [], n2.some(function(n3) {
          n3.call(u4);
        });
      } catch (n3) {
        l.__e(n3, u4.__v);
      }
    });
  }
  function E(n2) {
    return typeof n2 != "object" || n2 == null || n2.__b > 0 ? n2 : g(n2) ? n2.map(E) : n2.constructor !== void 0 ? null : m({}, n2);
  }
  function G(u3, t3, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h3, p3, v3, y3, w3, _2, m3 = i3.props || d, k3 = t3.props, x2 = t3.type;
    if (x2 == "svg" ? o3 = "http://www.w3.org/2000/svg" : x2 == "math" ? o3 = "http://www.w3.org/1998/Math/MathML" : o3 || (o3 = "http://www.w3.org/1999/xhtml"), e3 != null) {
      for (s3 = 0; s3 < e3.length; s3++) if ((y3 = e3[s3]) && "setAttribute" in y3 == !!x2 && (x2 ? y3.localName == x2 : y3.nodeType == 3)) {
        u3 = y3, e3[s3] = null;
        break;
      }
    }
    if (u3 == null) {
      if (x2 == null) return document.createTextNode(k3);
      u3 = document.createElementNS(o3, x2, k3.is && k3), c3 && (l.__m && l.__m(t3, e3), c3 = !1), e3 = null;
    }
    if (x2 == null) m3 === k3 || c3 && u3.data == k3 || (u3.data = k3);
    else {
      if (e3 = x2 == "textarea" && k3.defaultValue != null ? null : e3 && n.call(u3.childNodes), !c3 && e3 != null) for (m3 = {}, s3 = 0; s3 < u3.attributes.length; s3++) m3[(y3 = u3.attributes[s3]).name] = y3.value;
      for (s3 in m3) y3 = m3[s3], s3 == "dangerouslySetInnerHTML" ? p3 = y3 : s3 == "children" || s3 in k3 || s3 == "value" && "defaultValue" in k3 || s3 == "checked" && "defaultChecked" in k3 || N(u3, s3, null, y3, o3);
      for (s3 in k3) y3 = k3[s3], s3 == "children" ? v3 = y3 : s3 == "dangerouslySetInnerHTML" ? h3 = y3 : s3 == "value" ? w3 = y3 : s3 == "checked" ? _2 = y3 : c3 && typeof y3 != "function" || m3[s3] === y3 || N(u3, s3, y3, m3[s3], o3);
      if (h3) c3 || p3 && (h3.__html == p3.__html || h3.__html == u3.innerHTML) || (u3.innerHTML = h3.__html), t3.__k = [];
      else if (p3 && (u3.innerHTML = ""), L(t3.type == "template" ? u3.content : u3, g(v3) ? v3 : [v3], t3, i3, r3, x2 == "foreignObject" ? "http://www.w3.org/1999/xhtml" : o3, e3, f3, e3 ? e3[0] : i3.__k && $(i3, 0), c3, a3), e3 != null) for (s3 = e3.length; s3--; ) b(e3[s3]);
      c3 && x2 != "textarea" || (s3 = "value", x2 == "progress" && w3 == null ? u3.removeAttribute("value") : w3 != null && (w3 !== u3[s3] || x2 == "progress" && !w3 || x2 == "option" && w3 != m3[s3]) && N(u3, s3, w3, m3[s3], o3), s3 = "checked", _2 != null && _2 != u3[s3] && N(u3, s3, _2, m3[s3], o3));
    }
    return u3;
  }
  function J(n2, u3, t3) {
    try {
      if (typeof n2 == "function") {
        var i3 = typeof n2.__u == "function";
        i3 && n2.__u(), i3 && u3 == null || (n2.__u = n2(u3));
      } else n2.current = u3;
    } catch (n3) {
      l.__e(n3, t3);
    }
  }
  function K(n2, u3, t3) {
    var i3, r3;
    if (l.unmount && l.unmount(n2), (i3 = n2.ref) && (i3.current && i3.current != n2.__e || J(i3, null, u3)), (i3 = n2.__c) != null) {
      if (i3.componentWillUnmount) try {
        i3.componentWillUnmount();
      } catch (n3) {
        l.__e(n3, u3);
      }
      i3.base = i3.__P = i3.__n = null;
    }
    if (i3 = n2.__k) for (r3 = 0; r3 < i3.length; r3++) i3[r3] && K(i3[r3], u3, t3 || typeof n2.type != "function");
    t3 || b(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
  }
  function Q(n2, l3, u3) {
    return this.constructor(n2, u3);
  }
  function R(u3, t3, i3) {
    var r3, o3, e3, f3;
    t3 == document && (t3 = document.documentElement), l.__ && l.__(u3, t3), o3 = (r3 = typeof i3 == "function") ? null : i3 && i3.__k || t3.__k, e3 = [], f3 = [], q(t3, u3 = (!r3 && i3 || t3).__k = k(S, null, [u3]), o3 || d, d, t3.namespaceURI, !r3 && i3 ? [i3] : o3 ? null : t3.firstChild ? n.call(t3.childNodes) : null, e3, !r3 && i3 ? i3 : o3 ? o3.__e : t3.firstChild, r3, f3), D(e3, u3, f3), u3.props.children = null;
  }
  n = w.slice, l = { __e: function(n2, l3, u3, t3) {
    for (var i3, r3, o3; l3 = l3.__; ) if ((i3 = l3.__c) && !i3.__) try {
      if ((r3 = i3.constructor) && r3.getDerivedStateFromError != null && (i3.setState(r3.getDerivedStateFromError(n2)), o3 = i3.__d), i3.componentDidCatch != null && (i3.componentDidCatch(n2, t3 || {}), o3 = i3.__d), o3) return i3.__E = i3;
    } catch (l4) {
      n2 = l4;
    }
    throw n2;
  } }, u = 0, t = function(n2) {
    return n2 != null && n2.constructor === void 0;
  }, C.prototype.setState = function(n2, l3) {
    var u3;
    u3 = this.__s != null && this.__s != this.state ? this.__s : this.__s = m({}, this.state), typeof n2 == "function" && (n2 = n2(m({}, u3), this.props)), n2 && m(u3, n2), n2 != null && this.__v && (l3 && this._sb.push(l3), A(this));
  }, C.prototype.forceUpdate = function(n2) {
    this.__v && (this.__e = !0, n2 && this.__h.push(n2), A(this));
  }, C.prototype.render = S, i = [], o = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n2, l3) {
    return n2.__v.__b - l3.__v.__b;
  }, H.__r = 0, f = Math.random().toString(8), c = "__d" + f, a = "__a" + f, s = /(PointerCapture)$|Capture$/i, h = 0, p = V(!1), v = V(!0), y = 0;

  // node_modules/preact/hooks/dist/hooks.module.js
  var t2, r2, u2, i2, o2 = 0, f2 = [], c2 = l, e2 = c2.__b, a2 = c2.__r, v2 = c2.diffed, l2 = c2.__c, m2 = c2.unmount, p2 = c2.__;
  function s2(n2, t3) {
    c2.__h && c2.__h(r2, n2, o2 || t3), o2 = 0;
    var u3 = r2.__H || (r2.__H = { __: [], __h: [] });
    return n2 >= u3.__.length && u3.__.push({}), u3.__[n2];
  }
  function d2(n2) {
    return o2 = 1, y2(D2, n2);
  }
  function y2(n2, u3, i3) {
    var o3 = s2(t2++, 2);
    if (o3.t = n2, !o3.__c && (o3.__ = [i3 ? i3(u3) : D2(void 0, u3), function(n3) {
      var t3 = o3.__N ? o3.__N[0] : o3.__[0], r3 = o3.t(t3, n3);
      t3 !== r3 && (o3.__N = [r3, o3.__[1]], o3.__c.setState({}));
    }], o3.__c = r2, !r2.__f)) {
      var f3 = function(n3, t3, r3) {
        if (!o3.__c.__H) return !0;
        var u4 = !1, i4 = o3.__c.props !== n3;
        if (o3.__c.__H.__.some(function(n4) {
          if (n4.__N) {
            u4 = !0;
            var t4 = n4.__[0];
            n4.__ = n4.__N, n4.__N = void 0, t4 !== n4.__[0] && (i4 = !0);
          }
        }), c3) {
          var f4 = c3.call(this, n3, t3, r3);
          return u4 ? f4 || i4 : f4;
        }
        return !u4 || i4;
      };
      r2.__f = !0;
      var c3 = r2.shouldComponentUpdate, e3 = r2.componentWillUpdate;
      r2.componentWillUpdate = function(n3, t3, r3) {
        if (this.__e) {
          var u4 = c3;
          c3 = void 0, f3(n3, t3, r3), c3 = u4;
        }
        e3 && e3.call(this, n3, t3, r3);
      }, r2.shouldComponentUpdate = f3;
    }
    return o3.__N || o3.__;
  }
  function h2(n2, u3) {
    var i3 = s2(t2++, 3);
    !c2.__s && C2(i3.__H, u3) && (i3.__ = n2, i3.u = u3, r2.__H.__h.push(i3));
  }
  function A2(n2) {
    return o2 = 5, T2(function() {
      return { current: n2 };
    }, []);
  }
  function T2(n2, r3) {
    var u3 = s2(t2++, 7);
    return C2(u3.__H, r3) && (u3.__ = n2(), u3.__H = r3, u3.__h = n2), u3.__;
  }
  function j2() {
    for (var n2; n2 = f2.shift(); ) {
      var t3 = n2.__H;
      if (n2.__P && t3) try {
        t3.__h.some(z2), t3.__h.some(B2), t3.__h = [];
      } catch (r3) {
        t3.__h = [], c2.__e(r3, n2.__v);
      }
    }
  }
  c2.__b = function(n2) {
    r2 = null, e2 && e2(n2);
  }, c2.__ = function(n2, t3) {
    n2 && t3.__k && t3.__k.__m && (n2.__m = t3.__k.__m), p2 && p2(n2, t3);
  }, c2.__r = function(n2) {
    a2 && a2(n2), t2 = 0;
    var i3 = (r2 = n2.__c).__H;
    i3 && (u2 === r2 ? (i3.__h = [], r2.__h = [], i3.__.some(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })) : (i3.__h.some(z2), i3.__h.some(B2), i3.__h = [], t2 = 0)), u2 = r2;
  }, c2.diffed = function(n2) {
    v2 && v2(n2);
    var t3 = n2.__c;
    t3 && t3.__H && (t3.__H.__h.length && (f2.push(t3) !== 1 && i2 === c2.requestAnimationFrame || ((i2 = c2.requestAnimationFrame) || w2)(j2)), t3.__H.__.some(function(n3) {
      n3.u && (n3.__H = n3.u, n3.u = void 0);
    })), u2 = r2 = null;
  }, c2.__c = function(n2, t3) {
    t3.some(function(n3) {
      try {
        n3.__h.some(z2), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || B2(n4);
        });
      } catch (r3) {
        t3.some(function(n4) {
          n4.__h && (n4.__h = []);
        }), t3 = [], c2.__e(r3, n3.__v);
      }
    }), l2 && l2(n2, t3);
  }, c2.unmount = function(n2) {
    m2 && m2(n2);
    var t3, r3 = n2.__c;
    r3 && r3.__H && (r3.__H.__.some(function(n3) {
      try {
        z2(n3);
      } catch (n4) {
        t3 = n4;
      }
    }), r3.__H = void 0, t3 && c2.__e(t3, r3.__v));
  };
  var k2 = typeof requestAnimationFrame == "function";
  function w2(n2) {
    var t3, r3 = function() {
      clearTimeout(u3), k2 && cancelAnimationFrame(t3), setTimeout(n2);
    }, u3 = setTimeout(r3, 35);
    k2 && (t3 = requestAnimationFrame(r3));
  }
  function z2(n2) {
    var t3 = r2, u3 = n2.__c;
    typeof u3 == "function" && (n2.__c = void 0, u3()), r2 = t3;
  }
  function B2(n2) {
    var t3 = r2;
    n2.__c = n2.__(), r2 = t3;
  }
  function C2(n2, t3) {
    return !n2 || n2.length !== t3.length || t3.some(function(t4, r3) {
      return t4 !== n2[r3];
    });
  }
  function D2(n2, t3) {
    return typeof t3 == "function" ? t3(n2) : t3;
  }

  // src/box.ts
  var SIZES = [1e3, 2e3, 5e3], BoxError = class extends Error {
  }, need = (ok, m3) => {
    if (!ok) throw new BoxError(m3);
  }, hex = () => "0x" + [...crypto.getRandomValues(new Uint8Array(20))].map((b2) => b2.toString(16).padStart(2, "0")).join(""), Box = class {
    inside;
    matches = [];
    constructor(inside) {
      this.inside = inside;
    }
    /** Set sizes only. An odd amount would be a fingerprint. Every match gets a fresh address, never derived from another. */
    strike(size) {
      need(SIZES.includes(size), "Matches come in $10, $20 and $50."), need(size <= this.inside, "There isn't enough in your box for that match."), need(!this.live, "Burn the match you're holding first."), this.inside -= size;
      let m3 = { id: this.matches.length + 1, addr: hex(), size, left: size, lit: !0, spent: 0, stolen: 0 };
      return this.matches.push(m3), m3;
    }
    get live() {
      return this.matches.find((m3) => m3.lit) ?? null;
    }
    held(id) {
      let m3 = this.matches.find((x2) => x2.id === id);
      return need(m3, "No such match."), need(m3.lit, "That match is burnt. It can't be used again."), m3;
    }
    spend(id, n2) {
      let m3 = this.held(id);
      need(Number.isSafeInteger(n2) && n2 > 0, "Enter a valid amount."), need(n2 <= m3.left, "This match doesn't hold that much."), m3.left -= n2, m3.spent += n2;
    }
    /** A hostile site takes everything it can reach. It can only reach the match. */
    drain(id) {
      let m3 = this.held(id), n2 = m3.left;
      return m3.left = 0, m3.stolen += n2, n2;
    }
    burn(id) {
      let m3 = this.held(id), back = m3.left;
      return m3.left = 0, m3.lit = !1, this.inside += back, back;
    }
  };

  // src/art.tsx
  function MatchArt({ burnt = 0, used = !1, id }) {
    let b2 = burnt * 300;
    return /* @__PURE__ */ k("svg", { id, class: "match", viewBox: "-40 -40 80 360", "aria-hidden": "true" }, /* @__PURE__ */ k("path", { d: "M-7 8 L7 8 L6 302 L-6 302Z", fill: "#f6d9a6" }), /* @__PURE__ */ k("path", { d: "M2 8 L7 8 L6 302 L2.4 302Z", fill: "#dcb173" }), /* @__PURE__ */ k("g", { class: "char", style: { opacity: b2 > 2 || used ? 1 : 0 } }, /* @__PURE__ */ k("path", { class: "ash", d: `M-5 0 C ${-9 - b2 * 0.03} ${b2 * 0.35}, ${7 + b2 * 0.02} ${b2 * 0.6}, -6 ${b2 + 6} L6 ${b2 + 6} C ${15 + b2 * 0.02} ${b2 * 0.6}, ${-1 - b2 * 0.03} ${b2 * 0.35}, 5 0Z`, fill: "#211a2b" })), b2 > 2 && /* @__PURE__ */ k("rect", { x: "-8", y: "8", width: "16", height: Math.max(0, b2 - 2), fill: "none" }), /* @__PURE__ */ k("ellipse", { class: "tip", cx: "0", cy: "0", rx: "13", ry: "19", fill: used ? "#2a2233" : "#e4321b" }), !used && /* @__PURE__ */ k("ellipse", { cx: "-4.5", cy: "-6", rx: "3.4", ry: "6", fill: "#ff8d75" }));
  }
  function Label() {
    let rays = Array.from({ length: 28 }, (_2, i3) => i3);
    return /* @__PURE__ */ k("svg", { class: "label", viewBox: "0 0 760 420", preserveAspectRatio: "xMidYMin slice", "aria-hidden": "true" }, /* @__PURE__ */ k("rect", { width: "760", height: "420", fill: "#e4321b" }), /* @__PURE__ */ k("g", { transform: "translate(380 250)" }, rays.map((i3) => /* @__PURE__ */ k("path", { d: "M0 0 L-24 -620 L24 -620Z", fill: "#ffd23d", opacity: i3 % 2 ? 0 : 1, transform: `rotate(${i3 * 360 / 28})` })), /* @__PURE__ */ k("circle", { r: "142", fill: "#1c3ee0" }), /* @__PURE__ */ k("circle", { r: "126", fill: "none", stroke: "#fff", "stroke-width": "5" }), /* @__PURE__ */ k("path", { d: "M0 -98 C 44 -46 60 -14 46 26 C 38 58 16 72 0 72 C -18 72 -42 56 -46 22 C -50 -8 -28 -24 -20 -52 C -8 -44 -4 -34 -4 -22 C 8 -42 10 -70 0 -98Z", fill: "#ffd23d" }), /* @__PURE__ */ k("path", { d: "M2 -16 C 20 8 26 24 18 44 C 12 58 -12 58 -18 42 C -24 24 -6 14 2 -16Z", fill: "#e4321b" })), /* @__PURE__ */ k("rect", { x: "16", y: "16", width: "728", height: "500", fill: "none", stroke: "#fff", "stroke-width": "8" }));
  }

  // src/fire.ts
  var FRAG = `precision highp float;uniform vec2 r;uniform float t,power,wind;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(3.1,1.7);a*=.5;}return v;}
void main(){vec2 p=gl_FragCoord.xy/r;p.x=(p.x-.5)*2.*(r.x/r.y)*1.9;p.y=(p.y-.13)/.8;
float grow=max(power,.001);p/=mix(.35,1.,min(grow,1.))*(1.+max(grow-1.,0.)*.35);
float y=clamp(p.y,0.,1.);float x=p.x-(fb(vec2(p.y*1.4-t*1.1,4.))-.47)*.75*y-wind*y*y;
float e=fb(vec2(x*2.6,p.y*2.1-t*2.1));
float w=.36*pow(clamp(p.y+.13,.0005,1.),.5)*pow(clamp(1.02-p.y,.0005,1.),.85)*1.55;w*=.72+.62*e;
float d=min(abs(x)/max(w,.001),4.);float body=(1.-smoothstep(.62,1.,d))*step(-.13,p.y)*step(p.y,1.02);
float core=(1.-smoothstep(.0,.78,d+p.y*.62));float inner=(1.-smoothstep(.0,.5,length(vec2(x*1.9,(p.y-.02)*2.6))));
vec3 c=mix(vec3(1.,.27,.05),vec3(1.,.62,.12),smoothstep(.95,.3,d));c=mix(c,vec3(1.,.9,.48),core*.95);c=mix(c,vec3(1.,.99,.9),pow(core,2.2));
c=mix(c,vec3(.32,.5,1.),inner*.55*(1.-smoothstep(.0,.16,p.y)));
float a=body*(.9+.1*e)*smoothstep(0.,.12,power)*smoothstep(0.,.1,1.-gl_FragCoord.y/r.y);a*=1.-inner*.35*(1.-smoothstep(.0,.12,p.y));
vec2 q=gl_FragCoord.xy/r;float edge=smoothstep(0.,.22,q.x)*smoothstep(0.,.22,1.-q.x)*smoothstep(0.,.13,q.y)*smoothstep(0.,.2,1.-q.y);float g=edge*exp(-3.2*length(vec2(x*1.15,(p.y-.36)*.95)))*.42*min(power,1.4);
gl_FragColor=vec4(clamp(c,0.,1.)*a+vec3(1.,.55,.18)*g*(1.-a),a+g*(1.-a)*.55);}`, Flame = class {
    el = document.createElement("canvas");
    ok = !1;
    power = 0;
    target = 0;
    wind = 0;
    gl;
    u = {};
    constructor() {
      this.el.className = "flame", this.el.setAttribute("aria-hidden", "true"), this.el.width = 300, this.el.height = 440;
      let g2 = this.gl = this.el.getContext("webgl", { premultipliedAlpha: !0, alpha: !0 });
      if (!g2) return;
      let s3 = (k3, src) => {
        let x2 = g2.createShader(k3);
        return g2.shaderSource(x2, src), g2.compileShader(x2), x2;
      }, p3 = g2.createProgram();
      if (g2.attachShader(p3, s3(g2.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}")), g2.attachShader(p3, s3(g2.FRAGMENT_SHADER, FRAG)), g2.linkProgram(p3), !!g2.getProgramParameter(p3, g2.LINK_STATUS)) {
        g2.useProgram(p3), g2.bindBuffer(g2.ARRAY_BUFFER, g2.createBuffer()), g2.bufferData(g2.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g2.STATIC_DRAW), g2.enableVertexAttribArray(0), g2.bindAttribLocation(p3, 0, "a"), g2.vertexAttribPointer(g2.getAttribLocation(p3, "a"), 2, g2.FLOAT, !1, 0, 0);
        for (let k3 of ["r", "t", "power", "wind"]) this.u[k3] = g2.getUniformLocation(p3, k3);
        this.ok = !0;
      }
    }
    flare() {
      this.power = 1.9, this.target = 1;
    }
    draw(t3, dt) {
      if (this.power += (this.target - this.power) * Math.min(1, dt * (this.power > 1 ? 2.2 : 7)), !this.ok || !this.gl) return;
      let g2 = this.gl;
      if (this.power < 0.01 && this.target === 0) {
        g2.clearColor(0, 0, 0, 0), g2.clear(g2.COLOR_BUFFER_BIT);
        return;
      }
      g2.viewport(0, 0, this.el.width, this.el.height), g2.uniform2f(this.u.r, this.el.width, this.el.height), g2.uniform1f(this.u.t, t3), g2.uniform1f(this.u.power, this.power), g2.uniform1f(this.u.wind, this.wind), g2.drawArrays(g2.TRIANGLES, 0, 3);
    }
    /** Put the base of the flame at x, y. */
    place(x2, y3, s3) {
      this.el.style.transform = `translate(${x2 - 75 * s3}px, ${y3 - 188 * s3}px) scale(${s3})`;
    }
  }, Bits = class {
    el = document.createElement("canvas");
    c = this.el.getContext("2d");
    list = [];
    dark = !0;
    constructor() {
      this.el.className = "bits", this.el.setAttribute("aria-hidden", "true"), this.size();
    }
    size() {
      let d3 = Math.min(devicePixelRatio || 1, 2);
      this.el.width = innerWidth * d3, this.el.height = innerHeight * d3, this.c.setTransform(d3, 0, 0, d3, 0, 0);
    }
    sparks(x2, y3, n2, dir = 0) {
      for (let i3 = 0; i3 < n2 && this.list.length < 260; i3++) {
        let a3 = -Math.PI / 2 + (Math.random() - 0.5) * 2.6 + dir * 0.5, v3 = 120 + Math.random() * 520, m3 = 0.25 + Math.random() * 0.6;
        this.list.push({ x: x2, y: y3, vx: Math.cos(a3) * v3, vy: Math.sin(a3) * v3, life: m3, max: m3, size: 1 + Math.random() * 2.2, smoke: !1 });
      }
    }
    smoke(x2, y3, n2) {
      for (let i3 = 0; i3 < n2 && this.list.length < 260; i3++) {
        let m3 = 1.2 + Math.random() * 1.4;
        this.list.push({ x: x2 + (Math.random() - 0.5) * 8, y: y3, vx: (Math.random() - 0.5) * 26, vy: -46 - Math.random() * 50, life: m3, max: m3, size: 5 + Math.random() * 8, smoke: !0 });
      }
    }
    draw(dt) {
      let c3 = this.c;
      if (c3.clearRect(0, 0, innerWidth, innerHeight), !!this.list.length) {
        this.list = this.list.filter((b2) => (b2.life -= dt) > 0);
        for (let b2 of this.list) {
          let k3 = b2.life / b2.max;
          if (b2.smoke)
            b2.x += (b2.vx + Math.sin(b2.life * 5 + b2.size) * 16) * dt, b2.y += b2.vy * dt, c3.fillStyle = `rgba(${this.dark ? "200,205,235" : "60,62,80"},${0.16 * k3})`, c3.beginPath(), c3.arc(b2.x, b2.y, b2.size * (2.6 - k3 * 1.6), 0, 7), c3.fill();
          else {
            b2.vy += 900 * dt;
            let px = b2.x, py = b2.y;
            b2.x += b2.vx * dt, b2.y += b2.vy * dt, c3.strokeStyle = `rgba(255,${150 + 100 * k3 | 0},${60 + 140 * k3 | 0},${k3})`, c3.lineWidth = b2.size, c3.beginPath(), c3.moveTo(px, py), c3.lineTo(b2.x + b2.vx * 0.012, b2.y + b2.vy * 0.012), c3.stroke();
          }
        }
      }
    }
  };
  function strikeSound() {
    try {
      let A3 = new AudioContext(), n2 = A3.sampleRate * 1.3, b2 = A3.createBuffer(1, n2, A3.sampleRate), d3 = b2.getChannelData(0);
      for (let i3 = 0; i3 < n2; i3++) {
        let t3 = i3 / A3.sampleRate;
        d3[i3] = (Math.random() * 2 - 1) * (t3 < 0.16 ? 0.5 * (0.6 + 0.4 * Math.sin(t3 * 900)) : 0.55 * Math.exp(-(t3 - 0.16) * 4.2));
      }
      let s3 = A3.createBufferSource(), f3 = A3.createBiquadFilter();
      s3.buffer = b2, f3.type = "bandpass", f3.frequency.setValueAtTime(4200, A3.currentTime), f3.frequency.exponentialRampToValueAtTime(700, A3.currentTime + 1), f3.Q.value = 0.6, s3.connect(f3).connect(A3.destination), s3.start(), s3.onended = () => A3.close();
    } catch {
    }
  }

  // src/landing.tsx
  var calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches, clamp = (v3, a3 = 0, b2 = 1) => Math.max(a3, Math.min(b2, v3));
  function Landing({ open, wasLit }) {
    let [lit, setLit] = d2(wasLit), [dark, setDark] = d2(!wasLit), [sound, setSound] = d2(!1), [burnt, setBurnt] = d2(0), root = A2(null), stage = A2(null), stick = A2(null), strip = A2(null), day = A2(null), api = A2({ ignite() {
    }, auto() {
    } }), wantSound = A2(!1);
    return wantSound.current = sound, h2(() => {
      let flame = new Flame(), bits = new Bits(), still = calm();
      stage.current.append(flame.el, bits.el);
      let m3 = { x: innerWidth * 0.5, y: innerHeight * 0.3, r: 24, s: 1 }, ptr = { x: 0, y: 0, on: !1, seen: !1 }, last = { x: 0, y: 0, scrape: 0 }, on = wasLit, raf = 0, before = performance.now(), auto = 0, smoked = !1, shown = -1, alive = !0;
      on && (flame.target = 1, bits.dark = !1);
      let ignite = () => {
        if (on) return;
        on = !0, flame.flare(), wantSound.current && strikeSound(), still || bits.sparks(m3.x, m3.y, 90);
        let d3 = day.current, R2 = Math.hypot(innerWidth, innerHeight) * 1.1;
        d3.classList.add("rising"), setLit(!0), setTimeout(() => bits.dark = !1, 500);
        let finish = () => {
          d3.classList.remove("rising"), alive && setDark(!1);
        };
        if (still) return finish();
        let a3 = d3.animate([{ clipPath: `circle(0px at ${m3.x}px ${m3.y + scrollY}px)`, easing: "cubic-bezier(.23,1,.32,1)" }, { clipPath: `circle(${R2 * 0.16}px at ${m3.x}px ${m3.y + scrollY}px)`, offset: 0.32, easing: "cubic-bezier(.77,0,.175,1)" }, { clipPath: `circle(${R2}px at ${m3.x}px ${m3.y + scrollY}px)` }], { duration: 1500, easing: "linear" });
        a3.onfinish = finish, a3.oncancel = finish;
      };
      api.current = { ignite, auto: () => {
        if (!on) {
          if (still) return ignite();
          auto = performance.now();
        }
      } };
      let move = (e3) => {
        ptr.x = e3.clientX, ptr.y = e3.clientY, ptr.seen = !0, e3.pointerType === "mouse" && (ptr.on = !0);
      }, down = (e3) => {
        on || e3.target.closest("button,a") || (ptr.on = !0, move(e3));
      }, up = (e3) => {
        e3.pointerType !== "mouse" && (ptr.on = !1);
      }, wheel = () => {
        !on && scrollY > 60 && ignite();
      }, size = () => bits.size();
      addEventListener("pointermove", move, { passive: !0 }), addEventListener("pointerdown", down), addEventListener("pointerup", up), addEventListener("pointercancel", up), addEventListener("scroll", wheel, { passive: !0 }), addEventListener("resize", size);
      let frame = (now) => {
        if (!alive) return;
        let dt = Math.min(0.05, (now - before) / 1e3), W = innerWidth, H2 = innerHeight, small = W < 820;
        before = now;
        let t3 = now / 1e3, box2 = strip.current?.getBoundingClientRect(), tx = m3.x, ty = m3.y, tr = 24, ts = small ? 0.62 : 0.95, k3 = 12;
        if (!on && box2) {
          let sy = box2.top + box2.height * 0.5;
          if (auto) {
            let p3 = clamp((now - auto - 350) / 420);
            tx = box2.left + box2.width * (0.16 + 0.66 * p3), ty = p3 > 0 ? sy : box2.top - 40, tr = p3 > 0 ? 62 : 40, k3 = 26, p3 >= 1 ? (m3.x = tx, m3.y = ty, auto = 0, ignite()) : p3 > 0.05 && Math.random() < 0.7 && bits.sparks(m3.x, m3.y, 3, -1);
          } else ptr.on && ptr.seen ? (tx = ptr.x, ty = ptr.y, k3 = 30, tr = 24 + 36 * clamp(1 - Math.abs(ptr.y - sy) / 160), Math.abs(ptr.y - sy) < box2.height * 0.7 && (ty = sy)) : (tx = box2.left + box2.width * 0.24, ty = box2.top - (small ? 190 : 150) + Math.sin(t3 * 1.6) * 8, tr = 26 + Math.sin(t3 * 1.1) * 3);
          let v3 = Math.hypot(m3.x - last.x, m3.y - last.y) / Math.max(dt, 1e-3), touching = m3.x > box2.left && m3.x < box2.right && Math.abs(m3.y - sy) < box2.height * 0.62;
          touching && v3 > 340 && !auto ? (last.scrape += v3 * dt, bits.sparks(m3.x, m3.y, 2, m3.x > last.x ? -1 : 1), last.scrape > Math.min(230, box2.width * 0.4) && ignite()) : touching || (last.scrape = Math.max(0, last.scrape - 300 * dt));
        }
        let head = 0;
        if (on) {
          let max = Math.max(1, document.documentElement.scrollHeight - H2), sc = scrollY / max, h0 = clamp(scrollY / (H2 * 0.7));
          head = still ? 0 : clamp((sc - 0.05) / 0.86), tx = small ? W * (0.82 + 0.1 * h0) : W * 0.83 * (1 - h0) + (W - 74) * h0, ty = small ? H2 * (0.69 - 0.23 * h0) : H2 * (0.47 - 0.17 * h0), tr = 16 - 10 * h0 + (ptr.seen && !small ? (ptr.x / W - 0.5) * 10 * (1 - h0) : 0), ts = (small ? 0.7 : 1.35) * (1 - h0) + (small ? 0.42 : 0.86) * h0, k3 = 5.5;
          let q2 = Math.round(head * 60) / 60;
          q2 !== shown && (shown = q2, setBurnt(q2));
          let dead = head >= 0.999;
          flame.target = dead ? 0 : 1, dead && !smoked && (smoked = !0), dead || (smoked = !1), dead && Math.random() < 0.35 && bits.smoke(m3.x, m3.y + 300 * m3.s * 0.94, 1);
        }
        last.x = m3.x, last.y = m3.y;
        let g2 = 1 - Math.exp(-k3 * dt);
        still ? (m3.x = tx, m3.y = ty, m3.r = tr, m3.s = ts) : (m3.x += (tx - m3.x) * g2, m3.y += (ty - m3.y) * g2, m3.r += (tr - m3.r) * Math.min(1, g2 * 0.8), m3.s += (ts - m3.s) * g2), stick.current.style.transform = `translate(${m3.x}px, ${m3.y}px) rotate(${m3.r}deg) scale(${m3.s})`;
        let a3 = m3.r * Math.PI / 180, along = head * 300 * m3.s;
        flame.wind += (clamp((last.x - m3.x) / Math.max(dt, 1e-3) / 900, -0.8, 0.8) - flame.wind) * 0.14, flame.place(m3.x - Math.sin(a3) * along, m3.y + Math.cos(a3) * along, m3.s * (small ? 1 : 1.12)), (!still || flame.power < 0.98) && flame.draw(still ? 3 : t3, dt), bits.draw(dt), raf = requestAnimationFrame(frame);
      };
      return raf = requestAnimationFrame(frame), () => {
        alive = !1, cancelAnimationFrame(raf), removeEventListener("pointermove", move), removeEventListener("pointerdown", down), removeEventListener("pointerup", up), removeEventListener("pointercancel", up), removeEventListener("scroll", wheel), removeEventListener("resize", size), flame.el.remove(), bits.el.remove();
      };
    }, []), /* @__PURE__ */ k("div", { class: "land" + (lit ? " lit" : "") + (dark ? " dark" : ""), ref: root }, dark && /* @__PURE__ */ k("main", { class: "night", "aria-hidden": lit }, /* @__PURE__ */ k("div", { class: "nightcopy" }, /* @__PURE__ */ k("h1", { tabIndex: -1 }, "Right now, every site you connect to can see your whole wallet"), /* @__PURE__ */ k("p", { class: "hint" }, "Drag the match across the strip."), /* @__PURE__ */ k("div", { class: "row" }, /* @__PURE__ */ k("button", { class: "btn ghost", onClick: () => api.current.auto() }, "Strike it for me"), /* @__PURE__ */ k("button", { class: "btn ghost", "aria-pressed": sound, onClick: () => setSound(!sound) }, sound ? "Sound is on" : "Turn sound on"))), /* @__PURE__ */ k("div", { class: "bigbox" }, /* @__PURE__ */ k("div", { class: "strip", ref: strip }), /* @__PURE__ */ k(Label, null))), /* @__PURE__ */ k("div", { class: "day", ref: day, "aria-hidden": !lit }, lit && /* @__PURE__ */ k(Day, { open })), /* @__PURE__ */ k("div", { class: "stage", ref: stage, "aria-hidden": "true" }, /* @__PURE__ */ k("div", { class: "stick", ref: stick }, /* @__PURE__ */ k(MatchArt, { burnt, used: lit && burnt > 0 }))));
  }
  function Day({ open }) {
    return /* @__PURE__ */ k(S, null, /* @__PURE__ */ k("header", { class: "wrap top" }, /* @__PURE__ */ k("span", { class: "brand" }, "Matchbox"), /* @__PURE__ */ k("button", { class: "btn small yellow", onClick: open }, "Open the box")), /* @__PURE__ */ k("main", null, /* @__PURE__ */ k("section", { class: "wrap hero" }, /* @__PURE__ */ k("h1", { tabIndex: -1 }, "A wallet you use once"), /* @__PURE__ */ k("p", null, "Strike a fresh wallet with a little money in it. Use it on any crypto site. Then burn it. The site never sees your main wallet."), /* @__PURE__ */ k("div", { class: "row" }, /* @__PURE__ */ k("button", { class: "btn yellow", onClick: open }, "Open the box"))), /* @__PURE__ */ k(Trace, null), /* @__PURE__ */ k("section", { class: "yellowband" }, /* @__PURE__ */ k("div", { class: "wrap" }, /* @__PURE__ */ k("h2", { class: "huge" }, "Strike it, use it, burn it"), /* @__PURE__ */ k("ol", { class: "three" }, /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("div", { class: "pic" }, /* @__PURE__ */ k(MatchArt, null)), /* @__PURE__ */ k("h3", null, "Strike"), /* @__PURE__ */ k("p", null, "Pick a $10, $20 or $50 match. You get a brand new wallet, paid from your private box.")), /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("div", { class: "pic lift" }, /* @__PURE__ */ k(MatchArt, null)), /* @__PURE__ */ k("h3", null, "Use"), /* @__PURE__ */ k("p", null, "Connect it to the site. If the site is a scam, it can only reach what's in the match.")), /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("div", { class: "pic" }, /* @__PURE__ */ k(MatchArt, { burnt: 0.62, used: !0 })), /* @__PURE__ */ k("h3", null, "Burn"), /* @__PURE__ */ k("p", null, "What's left goes back in your box. The wallet is finished, and never used again."))))), /* @__PURE__ */ k("section", { class: "wrap limits" }, /* @__PURE__ */ k("h2", null, "What a match can't hide"), /* @__PURE__ */ k("ul", null, /* @__PURE__ */ k("li", null, "If you sign in with your name or email, the site knows who you are."), /* @__PURE__ */ k("li", null, "Your internet address still shows, unless you hide it another way."), /* @__PURE__ */ k("li", null, "Privacy comes from the crowd. When few people use AnomaPay, a match is easier to guess, and moving money in and out quickly makes it easier still."), /* @__PURE__ */ k("li", null, "AnomaPay's proving service can see the details of a transfer while it works on it.")), /* @__PURE__ */ k("p", { class: "small" }, "This is a practice version. It uses example money and hasn't been audited.")), /* @__PURE__ */ k("section", { class: "redband" }, /* @__PURE__ */ k("div", { class: "wrap end" }, /* @__PURE__ */ k("h2", { class: "huge" }, "Your savings don't need to meet every website"), /* @__PURE__ */ k("button", { class: "btn yellow", onClick: open }, "Open the box")))));
  }
  function Trace() {
    let [a3, setA] = d2(!1), [b2, setB] = d2(!1);
    return /* @__PURE__ */ k("section", { class: "whiteband" }, /* @__PURE__ */ k("div", { class: "wrap" }, /* @__PURE__ */ k("h2", { class: "huge" }, "Follow the money"), /* @__PURE__ */ k("p", { class: "lead" }, "Two throwaway wallets. Someone looks up where each one got its money."), /* @__PURE__ */ k("div", { class: "traces" }, /* @__PURE__ */ k("div", { class: "trace bad" + (a3 ? " go" : "") }, /* @__PURE__ */ k("h3", null, "A normal throwaway"), /* @__PURE__ */ k("div", { class: "nodes" }, /* @__PURE__ */ k("div", { class: "node" }, /* @__PURE__ */ k("b", null, "Throwaway"), /* @__PURE__ */ k("span", null, "$20")), /* @__PURE__ */ k("i", { class: "line" }), /* @__PURE__ */ k("div", { class: "node far" }, /* @__PURE__ */ k("b", null, "Your main wallet"), /* @__PURE__ */ k("span", { class: "sum" }, "$48,210"), /* @__PURE__ */ k("span", null, "Every payment you've made"))), a3 ? /* @__PURE__ */ k("p", { role: "status" }, "Found you in one step. You paid the throwaway from your own wallet, so they're linked for good.") : /* @__PURE__ */ k("button", { class: "btn blue", onClick: () => setA(!0) }, "Look it up")), /* @__PURE__ */ k("div", { class: "trace good" + (b2 ? " go" : "") }, /* @__PURE__ */ k("h3", null, "A match"), /* @__PURE__ */ k("div", { class: "nodes" }, /* @__PURE__ */ k("div", { class: "node" }, /* @__PURE__ */ k("b", null, "Match"), /* @__PURE__ */ k("span", null, "$20")), /* @__PURE__ */ k("i", { class: "line" }), /* @__PURE__ */ k("div", { class: "node far" }, /* @__PURE__ */ k("b", null, "AnomaPay"), /* @__PURE__ */ k("span", { class: "sum" }, "?"), /* @__PURE__ */ k("span", null, "Everyone's private money"))), b2 ? /* @__PURE__ */ k("p", { role: "status" }, "The trail stops at AnomaPay. It could have come from anyone who keeps money there.") : /* @__PURE__ */ k("button", { class: "btn blue", onClick: () => setB(!0) }, "Look it up"))), /* @__PURE__ */ k("p", { class: "small soft" }, "Example wallets and amounts.")));
  }

  // src/main.tsx
  var usd = (c3) => "$" + (c3 / 100).toLocaleString("en-US", { minimumFractionDigits: c3 % 100 ? 2 : 0 }), cut = (a3) => a3.slice(0, 6) + "\u2026" + a3.slice(-4), MAIN = { total: "$48,210", count: "1,204" }, box = new Box(24e3);
  function App() {
    let [view, setView] = d2("land"), [lit, setLit] = d2(!1);
    return h2(() => {
      scrollTo(0, 0), document.querySelector("h1")?.focus({ preventScroll: !0 });
    }, [view]), view === "land" ? /* @__PURE__ */ k(Landing, { wasLit: lit, open: () => {
      setLit(!0), setView("box");
    } }) : /* @__PURE__ */ k(Inside, { leave: () => setView("land") });
  }
  function LiveMatch({ m: m3, burning, done }) {
    let host = A2(null), [b2, setB] = d2(0), go = A2(!1), fin = A2(done);
    return go.current = burning, fin.current = done, h2(() => {
      let still = matchMedia("(prefers-reduced-motion:reduce)").matches, f3 = new Flame(), s3 = new Bits(), H2 = host.current;
      H2.append(f3.el), document.body.append(s3.el), s3.el.classList.add("over"), s3.dark = !1, f3.flare();
      let raf = 0, prev = performance.now(), p3 = 0, end = 0, alive = !0, TOP = () => innerWidth < 820 ? 176 : 262, at = () => {
        let r3 = H2.getBoundingClientRect();
        return { x: r3.left + r3.width / 2, y: r3.top + TOP() + p3 * 250 };
      };
      if (!still) {
        let q2 = at();
        s3.sparks(q2.x, q2.y, 60);
      }
      let loop = (now) => {
        if (!alive) return;
        let dt = Math.min(0.05, (now - prev) / 1e3);
        if (prev = now, go.current && !end && (p3 = still ? 1 : Math.min(1, p3 + dt / 1.15), setB(p3), p3 >= 1 && (f3.target = 0, end = now)), end) {
          let q2 = at();
          if (now - end < 900 && !still && s3.smoke(q2.x, q2.y, 1), now - end > (still ? 60 : 1100)) {
            alive = !1, fin.current();
            return;
          }
        }
        f3.place(H2.clientWidth / 2, TOP() + p3 * 250, innerWidth < 820 ? 0.85 : 1.15), f3.draw(still ? 3 : now / 1e3, dt), s3.draw(dt), raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      let size = () => s3.size();
      return addEventListener("resize", size), () => {
        alive = !1, cancelAnimationFrame(raf), removeEventListener("resize", size), f3.el.remove(), s3.el.remove();
      };
    }, [m3.id]), /* @__PURE__ */ k("div", { class: "live", ref: host }, /* @__PURE__ */ k("div", { class: "holder" }, /* @__PURE__ */ k(MatchArt, { burnt: b2, used: b2 > 0 })));
  }
  var SITES = [{ name: "Picnic Swap", line: "Swap some coins", does: "Swap $12", scam: !1, cost: 1200 }, { name: "Free Mint Party", line: "Claim a free picture", does: "Claim it for free", scam: !0, cost: 0 }];
  function Inside({ leave }) {
    let [size, setSize] = d2(2e3), [stage, setStage] = d2(box.live ? "held" : "pick"), [site, setSite] = d2(SITES[0]), [took, setTook] = d2(0), [back, setBack] = d2(0), [burning, setBurning] = d2(!1), [err, setErr] = d2(""), [holding, setHolding] = d2(box.live);
    h2(() => {
      document.querySelector("h1")?.focus({ preventScroll: !0 }), innerWidth < 900 && stage !== "pick" && scrollTo(0, 0);
    }, [stage]);
    let act = (f3) => {
      try {
        setErr(""), f3();
      } catch (e3) {
        if (!(e3 instanceof BoxError)) throw e3;
        setErr(e3.message);
      }
    }, strike = () => act(() => {
      setHolding(box.strike(size)), setStage("held");
    }), use = () => act(() => {
      let m3 = holding;
      site.scam ? setTook(box.drain(m3.id)) : (box.spend(m3.id, site.cost), setTook(site.cost)), setStage("after");
    }), burn = () => {
      burning || setBurning(!0);
    }, burnt = () => act(() => {
      setBack(box.burn(holding.id)), setBurning(!1), setHolding(null), setStage("ash");
    }), n2 = Math.min(12, Math.floor(box.inside / size)), old = box.matches.filter((m3) => !m3.lit);
    return /* @__PURE__ */ k("div", { class: "inside" }, /* @__PURE__ */ k("header", { class: "wrap top" }, /* @__PURE__ */ k("button", { class: "brand", onClick: leave, "aria-label": "Matchbox, home" }, "Matchbox"), /* @__PURE__ */ k("span", { class: "soft small" }, "Practice money")), /* @__PURE__ */ k("main", { class: "wrap room" }, /* @__PURE__ */ k("div", { class: "pic-side" }, holding ? /* @__PURE__ */ k(LiveMatch, { key: holding.id, m: holding, burning, done: burnt }) : /* @__PURE__ */ k("div", { class: "tray", role: "img", "aria-label": `${n2} matches in the box` }, /* @__PURE__ */ k("div", { class: "heads" }, Array.from({ length: n2 }, (_2, i3) => /* @__PURE__ */ k("span", { class: i3 === n2 - 1 ? "next" : "", key: i3 + "-" + size }, /* @__PURE__ */ k(MatchArt, null))), n2 === 0 && /* @__PURE__ */ k("p", null, "No ", usd(size), " matches left")), /* @__PURE__ */ k("div", { class: "lip" }))), /* @__PURE__ */ k("div", { class: "talk" }, stage === "pick" && /* @__PURE__ */ k(S, null, /* @__PURE__ */ k("h1", { tabIndex: -1 }, usd(box.inside), " in your box"), /* @__PURE__ */ k("p", { class: "soft" }, "Nobody can see this but you. Pick how much a site is allowed to touch."), /* @__PURE__ */ k("div", { role: "radiogroup", "aria-label": "Match size", class: "sizes" }, SIZES.map((s3) => /* @__PURE__ */ k("label", { key: s3 }, /* @__PURE__ */ k("input", { type: "radio", name: "size", checked: size === s3, onChange: () => setSize(s3) }), /* @__PURE__ */ k("span", null, usd(s3))))), err && /* @__PURE__ */ k("p", { class: "err", role: "alert" }, err), /* @__PURE__ */ k("div", null, /* @__PURE__ */ k("button", { class: "btn red", onClick: strike }, "Strike a ", usd(size), " match")), /* @__PURE__ */ k("p", { class: "small soft" }, "Everyone uses the same three sizes, so yours doesn't stand out.")), stage === "held" && holding && /* @__PURE__ */ k(S, null, /* @__PURE__ */ k("h1", { tabIndex: -1 }, "Your match is lit"), /* @__PURE__ */ k("p", { class: "soft" }, "A brand new wallet with ", usd(holding.left), " in it. It has no past."), /* @__PURE__ */ k("p", { class: "addr" }, cut(holding.addr)), /* @__PURE__ */ k("h2", null, "Where are you going?"), /* @__PURE__ */ k("div", { class: "sites" }, SITES.map((s3) => /* @__PURE__ */ k("button", { key: s3.name, onClick: () => {
      setSite(s3), setStage("site");
    } }, /* @__PURE__ */ k("b", null, s3.name), /* @__PURE__ */ k("span", null, s3.line)))), /* @__PURE__ */ k("p", { class: "small soft" }, "Two made-up sites to practise on. One of them isn't honest."), /* @__PURE__ */ k("div", null, /* @__PURE__ */ k("button", { class: "link", onClick: burn, "aria-disabled": burning }, burning ? "Burning\u2026" : "Burn it without using it"))), stage === "site" && holding && /* @__PURE__ */ k(S, null, /* @__PURE__ */ k("h1", { tabIndex: -1 }, site.name, " wants to connect"), /* @__PURE__ */ k("p", { class: "soft" }, "Here's everything it can learn about you."), /* @__PURE__ */ k("table", null, /* @__PURE__ */ k("thead", null, /* @__PURE__ */ k("tr", null, /* @__PURE__ */ k("td", null), /* @__PURE__ */ k("th", { scope: "col" }, "Your match"), /* @__PURE__ */ k("th", { scope: "col" }, "Your main wallet"))), /* @__PURE__ */ k("tbody", null, /* @__PURE__ */ k("tr", null, /* @__PURE__ */ k("th", { scope: "row" }, "Money"), /* @__PURE__ */ k("td", null, usd(holding.left)), /* @__PURE__ */ k("td", { class: "hot" }, MAIN.total)), /* @__PURE__ */ k("tr", null, /* @__PURE__ */ k("th", { scope: "row" }, "Past payments"), /* @__PURE__ */ k("td", null, "None"), /* @__PURE__ */ k("td", { class: "hot" }, MAIN.count)), /* @__PURE__ */ k("tr", null, /* @__PURE__ */ k("th", { scope: "row" }, "Most it can take"), /* @__PURE__ */ k("td", null, usd(holding.left)), /* @__PURE__ */ k("td", { class: "hot" }, MAIN.total)))), err && /* @__PURE__ */ k("p", { class: "err", role: "alert" }, err), /* @__PURE__ */ k("div", { class: "row" }, /* @__PURE__ */ k("button", { class: "btn red", onClick: use }, site.does), /* @__PURE__ */ k("button", { class: "link", onClick: () => setStage("held") }, "Go back")), /* @__PURE__ */ k("p", { class: "small soft" }, "The main wallet is an example.")), stage === "after" && holding && /* @__PURE__ */ k(S, null, site.scam ? /* @__PURE__ */ k(S, null, /* @__PURE__ */ k("h1", { tabIndex: -1 }, "It was a scam. It got ", usd(took), ", not ", MAIN.total), /* @__PURE__ */ k("p", { class: "soft" }, site.name, " took everything it could reach. All it could reach was one match. Your box still has ", usd(box.inside), ".")) : /* @__PURE__ */ k(S, null, /* @__PURE__ */ k("h1", { tabIndex: -1 }, "Done. You spent ", usd(took)), /* @__PURE__ */ k("p", { class: "soft" }, site.name, " saw a new wallet, and that's all. ", usd(holding.left), " is left in the match.")), /* @__PURE__ */ k("div", { class: "row" }, /* @__PURE__ */ k("button", { class: "btn red", onClick: burn, "aria-disabled": burning }, burning ? "Burning\u2026" : "Burn the match"), !site.scam && !burning && /* @__PURE__ */ k("button", { class: "link", onClick: () => setStage("held") }, "Use it somewhere else"))), stage === "ash" && /* @__PURE__ */ k(S, null, /* @__PURE__ */ k("h1", { tabIndex: -1 }, back ? `${usd(back)} went back in your box` : "Gone, and so is the danger"), /* @__PURE__ */ k("p", { class: "soft" }, "That wallet is finished. If the site tries it again, there's nothing there."), /* @__PURE__ */ k("div", { class: "row" }, /* @__PURE__ */ k("button", { class: "btn red", onClick: () => setStage("pick") }, "Strike another"), /* @__PURE__ */ k("button", { class: "link", onClick: leave }, "How it works"))), old.length > 0 && /* @__PURE__ */ k("section", { class: "ashes" }, /* @__PURE__ */ k("h2", null, "Burnt"), /* @__PURE__ */ k("ul", null, old.slice().reverse().slice(0, 5).map((m3) => /* @__PURE__ */ k("li", { key: m3.id }, /* @__PURE__ */ k("span", { class: "t" }, cut(m3.addr)), /* @__PURE__ */ k("span", null, m3.stolen ? `Lost ${usd(m3.stolen)} to a scam` : m3.spent ? `Spent ${usd(m3.spent)}` : "Not used"))))))));
  }
  R(/* @__PURE__ */ k(App, null), document.getElementById("root"));
})();
