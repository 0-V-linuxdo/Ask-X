// ==UserScript==
// @name         Ask X
// @namespace    0_V userscripts/Ask X
// @version      2.1.0
// @update-log   [20261219] v2.1.0 - Add PostGrokTop plugin: moves X's post Grok button from the bottom action bar back to the classic top-right position to the left of the More (···) button without reparenting React-owned nodes.
// @description  Select text on X and ask Grok in the side drawer (Userscript++): opens a new chat by default, Private Chat, quick prompts, AutoRetry, AutoReconnect, and adaptive ZH/EN UI.
// @author       0-V
// @license      GPL-3.0-or-later
// @icon         data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%231d9bf0%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%207h6v6c0%203-1.6%204.8-4.5%205.5%22%2F%3E%3Cpath%20d%3D%22M14%207h6v6c0%203-1.6%204.8-4.5%205.5%22%2F%3E%3C%2Fsvg%3E
// @updateURL    https://raw.githubusercontent.com/0-V-linuxdo/Ask-X/main/Ask%20X.user.js
// @downloadURL  https://raw.githubusercontent.com/0-V-linuxdo/Ask-X/main/Ask%20X.user.js
// @match        https://x.com/*
// @match        https://www.x.com/*
// @match        https://mobile.x.com/*
// @match        https://m.x.com/*
// @match        https://twitter.com/*
// @match        https://www.twitter.com/*
// @match        https://mobile.twitter.com/*
// @match        https://m.twitter.com/*
// @run-at       document-start
// @inject-into  auto
// @sandbox      JavaScript
// @noframes
// @grant        unsafeWindow
// @grant        GM_addValueChangeListener
// @grant        GM_deleteValue
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_notification
// @grant        GM_registerMenuCommand
// @grant        GM_removeValueChangeListener
// @grant        GM_setClipboard
// @grant        GM_setValue
// @grant        GM_unregisterMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        GM.setClipboard
// @grant        GM.notification
// @connect      *
// ==/UserScript==

(() => {
  var __defProp = Object.defineProperty;
  var __export = (target2, all) => {
    for (var name in all)
      __defProp(target2, name, { get: all[name], enumerable: true });
  };

  // <define:__ASKX_PLUGIN_UPDATED__>
  var define_ASKX_PLUGIN_UPDATED_default = { AutoReconnect: 1797695021e3, AutoRetry: 1797695021e3, BetterLinks: 1797393975e3, CompleteToast: 1793982017e3, ComposerOpacity: 1797393631e3, CustomGreeting: 1797393631e3, DrawerHeight: 1797164733e3, FollowUp: 1797695021e3, GrokScrollbars: 1797164733e3, GrokState: 1797393975e3, HideFollowUps: 1797393631e3, Incognito: 1797695021e3, InputHistory: 1797695021e3, Markdown: 1792922553e3, MenuCommands: 1797695021e3, MessageNavigator: 1797695021e3, ModelChips: 1797695021e3, NewChat: 1792922553e3, NoGrokComLink: 1797393631e3, NoLinkAccounts: 1792922553e3, NoLinkPrompt: 1797393631e3, NoSideScroll: 1792922553e3, NoSuggestions: 1797393631e3, NoVoiceMode: 1792922553e3, PostGrok: 1797393631e3, PostGrokTop: 1797699890480, PostTypography: 1797393631e3, QuickPrompts: 1797695021e3, QuoteFormat: 1792922553e3, ResponseNotification: 1797695021e3, StatusBadge: 1797695021e3, Toasts: 1797695021e3, UserQuotes: 1792922553e3 };

  // <define:__USPP_CHANGELOG__>
  var define_USPP_CHANGELOG_default = [];

  // <define:__USPP_CONNECT__>
  var define_USPP_CONNECT_default = ["*"];

  // <define:__USPP_SCRIPT__>
  var define_USPP_SCRIPT_default = { id: "ask-x", name: "Ask X", global: "AskX", supportURL: null };

  // <define:__USPP_SITES__>
  var define_USPP_SITES_default = ["ask-x"];

  // <define:__USPP_UPDATE__>
  var define_USPP_UPDATE_default = { meta: "https://raw.githubusercontent.com/0-V-linuxdo/Ask-X/main/Ask%20X.meta.js", download: "https://raw.githubusercontent.com/0-V-linuxdo/Ask-X/main/Ask%20X.user.js" };

  // ../../uspp-publish/repo/node_modules/preact/compat/dist/compat.module.js
  var compat_module_exports = {};
  __export(compat_module_exports, {
    Children: () => L2,
    Component: () => C,
    Fragment: () => S,
    PureComponent: () => M2,
    StrictMode: () => S,
    Suspense: () => P3,
    SuspenseList: () => B3,
    __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => an,
    cloneElement: () => mn,
    createContext: () => X,
    createElement: () => k,
    createFactory: () => sn,
    createPortal: () => $2,
    createRef: () => M,
    default: () => gn,
    findDOMNode: () => yn,
    flushSync: () => bn,
    forwardRef: () => D3,
    hydrate: () => tn,
    isElement: () => Sn,
    isFragment: () => vn,
    isMemo: () => dn,
    isValidElement: () => hn,
    lazy: () => z3,
    memo: () => N2,
    render: () => nn,
    startTransition: () => x3,
    unmountComponentAtNode: () => pn,
    unstable_batchedUpdates: () => _n,
    useCallback: () => q2,
    useContext: () => x2,
    useDebugValue: () => P2,
    useDeferredValue: () => w3,
    useEffect: () => h3,
    useErrorBoundary: () => b2,
    useId: () => g2,
    useImperativeHandle: () => F2,
    useInsertionEffect: () => I2,
    useLayoutEffect: () => _2,
    useMemo: () => T2,
    useReducer: () => y2,
    useRef: () => A2,
    useState: () => d2,
    useSyncExternalStore: () => C3,
    useTransition: () => k3,
    version: () => cn
  });

  // ../../uspp-publish/repo/node_modules/preact/dist/preact.module.js
  var n;
  var l;
  var u;
  var t;
  var i;
  var r;
  var o;
  var e;
  var f;
  var c;
  var a;
  var s;
  var h2;
  var p;
  var v;
  var y;
  var d = {};
  var w = [];
  var _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
  var g = Array.isArray;
  function m(n2, l3) {
    for (var u3 in l3) n2[u3] = l3[u3];
    return n2;
  }
  function b(n2) {
    n2 && n2.parentNode && n2.parentNode.removeChild(n2);
  }
  function k(l3, u3, t4) {
    var i3, r3, o3, e3 = {};
    for (o3 in u3) "key" == o3 ? i3 = u3[o3] : "ref" == o3 ? r3 = u3[o3] : e3[o3] = u3[o3];
    if (arguments.length > 2 && (e3.children = arguments.length > 3 ? n.call(arguments, 2) : t4), "function" == typeof l3 && null != l3.defaultProps) for (o3 in l3.defaultProps) void 0 === e3[o3] && (e3[o3] = l3.defaultProps[o3]);
    return x(l3, e3, i3, r3, null);
  }
  function x(n2, t4, i3, r3, o3) {
    var e3 = { type: n2, props: t4, key: i3, ref: r3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o3 ? ++u : o3, __i: -1, __u: 0 };
    return null == o3 && null != l.vnode && l.vnode(e3), e3;
  }
  function M() {
    return { current: null };
  }
  function S(n2) {
    return n2.children;
  }
  function C(n2, l3) {
    this.props = n2, this.context = l3;
  }
  function $(n2, l3) {
    if (null == l3) return n2.__ ? $(n2.__, n2.__i + 1) : null;
    for (var u3; l3 < n2.__k.length; l3++) if (null != (u3 = n2.__k[l3]) && null != u3.__e) return u3.__e;
    return "function" == typeof n2.type ? $(n2) : null;
  }
  function I(n2) {
    if (n2.__P && n2.__d) {
      var u3 = n2.__v, t4 = u3.__e, i3 = [], r3 = [], o3 = m({}, u3);
      o3.__v = u3.__v + 1, l.vnode && l.vnode(o3), q(n2.__P, o3, u3, n2.__n, n2.__P.namespaceURI, 32 & u3.__u ? [t4] : null, i3, null == t4 ? $(u3) : t4, !!(32 & u3.__u), r3), o3.__v = u3.__v, o3.__.__k[o3.__i] = o3, D(i3, o3, r3), u3.__e = u3.__ = null, o3.__e != t4 && P(o3);
    }
  }
  function P(n2) {
    if (null != (n2 = n2.__) && null != n2.__c) return n2.__e = n2.__c.base = null, n2.__k.some(function(l3) {
      if (null != l3 && null != l3.__e) return n2.__e = n2.__c.base = l3.__e;
    }), P(n2);
  }
  function A(n2) {
    (!n2.__d && (n2.__d = true) && i.push(n2) && !H.__r++ || r != l.debounceRendering) && ((r = l.debounceRendering) || o)(H);
  }
  function H() {
    try {
      for (var n2, l3 = 1; i.length; ) i.length > l3 && i.sort(e), n2 = i.shift(), l3 = i.length, I(n2);
    } finally {
      i.length = H.__r = 0;
    }
  }
  function L(n2, l3, u3, t4, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h4, p3, v3, y3, _3, g5 = t4 && t4.__k || w, m3 = l3.length;
    for (f3 = T(u3, l3, g5, f3, m3), s3 = 0; s3 < m3; s3++) null != (p3 = u3.__k[s3]) && (h4 = -1 != p3.__i && g5[p3.__i] || d, p3.__i = s3, _3 = q(n2, p3, h4, i3, r3, o3, e3, f3, c3, a3), v3 = p3.__e, p3.ref && h4.ref != p3.ref && (h4.ref && J(h4.ref, null, p3), a3.push(p3.ref, p3.__c || v3, p3)), null == y3 && null != v3 && (y3 = v3), 4 & p3.__u ? (f3 = j(p3, f3, n2), h4.__e && (h4.__e = null)) : "function" == typeof p3.type && void 0 !== _3 ? f3 = _3 : v3 && (f3 = v3.nextSibling), p3.__u &= -7);
    return u3.__e = y3, f3;
  }
  function T(n2, l3, u3, t4, i3) {
    var r3, o3, e3, f3, c3, a3 = u3.length, s3 = a3, h4 = 0;
    for (n2.__k = new Array(i3), r3 = 0; r3 < i3; r3++) null != (o3 = l3[r3]) && "boolean" != typeof o3 && "function" != typeof o3 ? ("string" == typeof o3 || "number" == typeof o3 || "bigint" == typeof o3 || o3.constructor == String ? o3 = n2.__k[r3] = x(null, o3, null, null, null) : g(o3) ? o3 = n2.__k[r3] = x(S, { children: o3 }, null, null, null) : void 0 === o3.constructor && o3.__b > 0 ? o3 = n2.__k[r3] = x(o3.type, o3.props, o3.key, o3.ref ? o3.ref : null, o3.__v) : n2.__k[r3] = o3, f3 = r3 + h4, o3.__ = n2, o3.__b = n2.__b + 1, e3 = null, -1 != (c3 = o3.__i = O(o3, u3, f3, s3)) && (s3--, (e3 = u3[c3]) && (e3.__u |= 2)), null == e3 || null == e3.__v ? (-1 == c3 && (i3 > a3 ? h4-- : i3 < a3 && h4++), "function" != typeof o3.type && (o3.__u |= 4)) : c3 != f3 && (c3 == f3 - 1 ? h4-- : c3 == f3 + 1 ? h4++ : (c3 > f3 ? h4-- : h4++, o3.__u |= 4))) : n2.__k[r3] = null;
    if (s3) for (r3 = 0; r3 < a3; r3++) null != (e3 = u3[r3]) && 0 == (2 & e3.__u) && (e3.__e == t4 && (t4 = $(e3)), K(e3, e3));
    return t4;
  }
  function j(n2, l3, u3) {
    var t4, i3;
    if ("function" == typeof n2.type) {
      for (t4 = n2.__k, i3 = 0; t4 && i3 < t4.length; i3++) t4[i3] && (t4[i3].__ = n2, l3 = j(t4[i3], l3, u3));
      return l3;
    }
    n2.__e != l3 && (l3 && n2.type && !l3.parentNode && (l3 = $(n2)), l3 = u3.insertBefore(n2.__e, l3 || null));
    do {
      l3 = l3 && l3.nextSibling;
    } while (null != l3 && 8 == l3.nodeType);
    return l3;
  }
  function F(n2, l3) {
    return l3 = l3 || [], null == n2 || "boolean" == typeof n2 || (g(n2) ? n2.some(function(n3) {
      F(n3, l3);
    }) : l3.push(n2)), l3;
  }
  function O(n2, l3, u3, t4) {
    var i3, r3, o3, e3 = n2.key, f3 = n2.type, c3 = l3[u3], a3 = null != c3 && 0 == (2 & c3.__u);
    if (null === c3 && null == e3 || a3 && e3 == c3.key && f3 == c3.type) return u3;
    if (t4 > (a3 ? 1 : 0)) {
      for (i3 = u3 - 1, r3 = u3 + 1; i3 >= 0 || r3 < l3.length; ) if (null != (c3 = l3[o3 = i3 >= 0 ? i3-- : r3++]) && 0 == (2 & c3.__u) && e3 == c3.key && f3 == c3.type) return o3;
    }
    return -1;
  }
  function z(n2, l3, u3) {
    "-" == l3[0] ? n2.setProperty(l3, null == u3 ? "" : u3) : n2[l3] = null == u3 ? "" : "number" != typeof u3 || _.test(l3) ? u3 : u3 + "px";
  }
  function N(n2, l3, u3, t4, i3) {
    var r3, o3;
    n: if ("style" == l3) if ("string" == typeof u3) n2.style.cssText = u3;
    else {
      if ("string" == typeof t4 && (n2.style.cssText = t4 = ""), t4) for (l3 in t4) u3 && l3 in u3 || z(n2.style, l3, "");
      if (u3) for (l3 in u3) t4 && u3[l3] == t4[l3] || z(n2.style, l3, u3[l3]);
    }
    else if ("o" == l3[0] && "n" == l3[1]) r3 = l3 != (l3 = l3.replace(s, "$1")), o3 = l3.toLowerCase(), l3 = o3 in n2 || "onFocusOut" == l3 || "onFocusIn" == l3 ? o3.slice(2) : l3.slice(2), n2.l || (n2.l = {}), n2.l[l3 + r3] = u3, u3 ? t4 ? u3[a] = t4[a] : (u3[a] = h2, n2.addEventListener(l3, r3 ? v : p, r3)) : n2.removeEventListener(l3, r3 ? v : p, r3);
    else {
      if ("http://www.w3.org/2000/svg" == i3) l3 = l3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != l3 && "height" != l3 && "href" != l3 && "list" != l3 && "form" != l3 && "tabIndex" != l3 && "download" != l3 && "rowSpan" != l3 && "colSpan" != l3 && "role" != l3 && "popover" != l3 && l3 in n2) try {
        n2[l3] = null == u3 ? "" : u3;
        break n;
      } catch (n3) {
      }
      "function" == typeof u3 || (null == u3 || false === u3 && "-" != l3[4] ? n2.removeAttribute(l3) : n2.setAttribute(l3, "popover" == l3 && 1 == u3 ? "" : u3));
    }
  }
  function V(n2) {
    return function(u3) {
      if (this.l) {
        var t4 = this.l[u3.type + n2];
        if (null == u3[c]) u3[c] = h2++;
        else if (u3[c] < t4[a]) return;
        return t4(l.event ? l.event(u3) : u3);
      }
    };
  }
  function q(n2, u3, t4, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h4, p3, v3, y3, d3, _3, k4, x4, M3, I3, P4, A4, H3, T4, j4, F4 = u3.type;
    if (void 0 !== u3.constructor) return null;
    128 & t4.__u && (c3 = !!(32 & t4.__u), o3 = [f3 = u3.__e = t4.__e]), (s3 = l.__b) && s3(u3);
    n: if ("function" == typeof F4) {
      h4 = e3.length;
      try {
        if (x4 = u3.props, M3 = F4.prototype && F4.prototype.render, I3 = (s3 = F4.contextType) && i3[s3.__c], P4 = s3 ? I3 ? I3.props.value : s3.__ : i3, t4.__c ? k4 = (p3 = u3.__c = t4.__c).__ = p3.__E : (M3 ? u3.__c = p3 = new F4(x4, P4) : (u3.__c = p3 = new C(x4, P4), p3.constructor = F4, p3.render = Q), I3 && I3.sub(p3), p3.state || (p3.state = {}), p3.__n = i3, v3 = p3.__d = true, p3.__h = [], p3._sb = []), M3 && null == p3.__s && (p3.__s = p3.state), M3 && null != F4.getDerivedStateFromProps && (p3.__s == p3.state && (p3.__s = m({}, p3.__s)), m(p3.__s, F4.getDerivedStateFromProps(x4, p3.__s))), y3 = p3.props, d3 = p3.state, p3.__v = u3, v3) M3 && null == F4.getDerivedStateFromProps && null != p3.componentWillMount && p3.componentWillMount(), M3 && null != p3.componentDidMount && p3.__h.push(p3.componentDidMount);
        else {
          if (M3 && null == F4.getDerivedStateFromProps && x4 !== y3 && null != p3.componentWillReceiveProps && p3.componentWillReceiveProps(x4, P4), u3.__v == t4.__v || !p3.__e && null != p3.shouldComponentUpdate && false === p3.shouldComponentUpdate(x4, p3.__s, P4)) {
            u3.__v != t4.__v && (p3.props = x4, p3.state = p3.__s, p3.__d = false), u3.__e = t4.__e, u3.__k = t4.__k, u3.__k.some(function(n3) {
              n3 && (n3.__ = u3);
            }), w.push.apply(p3.__h, p3._sb), p3._sb = [], p3.__h.length && e3.push(p3), f3 = $(t4);
            break n;
          }
          null != p3.componentWillUpdate && p3.componentWillUpdate(x4, p3.__s, P4), M3 && null != p3.componentDidUpdate && p3.__h.push(function() {
            p3.componentDidUpdate(y3, d3, _3);
          });
        }
        if (p3.context = P4, p3.props = x4, p3.__P = n2, p3.__e = false, A4 = l.__r, H3 = 0, M3) p3.state = p3.__s, p3.__d = false, A4 && A4(u3), s3 = p3.render(p3.props, p3.state, p3.context), w.push.apply(p3.__h, p3._sb), p3._sb = [];
        else do {
          p3.__d = false, A4 && A4(u3), s3 = p3.render(p3.props, p3.state, p3.context), p3.state = p3.__s;
        } while (p3.__d && ++H3 < 25);
        p3.state = p3.__s, null != p3.getChildContext && (i3 = m(m({}, i3), p3.getChildContext())), M3 && !v3 && null != p3.getSnapshotBeforeUpdate && (_3 = p3.getSnapshotBeforeUpdate(y3, d3)), T4 = null != s3 && s3.type === S && null == s3.key ? E(s3.props.children) : s3, f3 = L(n2, g(T4) ? T4 : [T4], u3, t4, i3, r3, o3, e3, f3, c3, a3), p3.base = u3.__e, u3.__u &= -161, p3.__h.length && e3.push(p3), k4 && (p3.__E = p3.__ = null);
      } catch (n3) {
        if (e3.length = h4, u3.__v = null, c3 || null != o3) {
          if (n3.then) {
            for (u3.__u |= c3 ? 160 : 128; f3 && 8 == f3.nodeType && f3.nextSibling; ) f3 = f3.nextSibling;
            null != o3 && (o3[o3.indexOf(f3)] = null), u3.__e = f3;
          } else if (null != o3) for (j4 = o3.length; j4--; ) b(o3[j4]);
        } else u3.__e = t4.__e;
        null == u3.__k && (u3.__k = t4.__k || []), n3.then || B(u3), l.__e(n3, u3, t4);
      }
    } else null == o3 && u3.__v == t4.__v ? (u3.__k = t4.__k, u3.__e = t4.__e) : f3 = u3.__e = G(t4.__e, u3, t4, i3, r3, o3, e3, c3, a3);
    return (s3 = l.diffed) && s3(u3), 128 & u3.__u ? void 0 : f3;
  }
  function B(n2) {
    n2 && (n2.__c && (n2.__c.__e = true), n2.__k && n2.__k.some(B));
  }
  function D(n2, u3, t4) {
    for (var i3 = 0; i3 < t4.length; i3++) J(t4[i3], t4[++i3], t4[++i3]);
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
    return "object" != typeof n2 || null == n2 || n2.__b > 0 ? n2 : g(n2) ? n2.map(E) : void 0 !== n2.constructor ? null : m({}, n2);
  }
  function G(u3, t4, i3, r3, o3, e3, f3, c3, a3) {
    var s3, h4, p3, v3, y3, w4, _3, m3 = i3.props || d, k4 = t4.props, x4 = t4.type;
    if ("svg" == x4 ? o3 = "http://www.w3.org/2000/svg" : "math" == x4 ? o3 = "http://www.w3.org/1998/Math/MathML" : o3 || (o3 = "http://www.w3.org/1999/xhtml"), null != e3) {
      for (s3 = 0; s3 < e3.length; s3++) if ((y3 = e3[s3]) && "setAttribute" in y3 == !!x4 && (x4 ? y3.localName == x4 : 3 == y3.nodeType)) {
        u3 = y3, e3[s3] = null;
        break;
      }
    }
    if (null == u3) {
      if (null == x4) return document.createTextNode(k4);
      u3 = document.createElementNS(o3, x4, k4.is && k4), c3 && (l.__m && l.__m(t4, e3), c3 = false), e3 = null;
    }
    if (null == x4) m3 === k4 || c3 && u3.data == k4 || (u3.data = k4);
    else {
      if (e3 = "textarea" == x4 && null != k4.defaultValue ? null : e3 && n.call(u3.childNodes), !c3 && null != e3) for (m3 = {}, s3 = 0; s3 < u3.attributes.length; s3++) m3[(y3 = u3.attributes[s3]).name] = y3.value;
      for (s3 in m3) y3 = m3[s3], "dangerouslySetInnerHTML" == s3 ? p3 = y3 : "children" == s3 || s3 in k4 || "value" == s3 && "defaultValue" in k4 || "checked" == s3 && "defaultChecked" in k4 || N(u3, s3, null, y3, o3);
      for (s3 in k4) y3 = k4[s3], "children" == s3 ? v3 = y3 : "dangerouslySetInnerHTML" == s3 ? h4 = y3 : "value" == s3 ? w4 = y3 : "checked" == s3 ? _3 = y3 : c3 && "function" != typeof y3 || m3[s3] === y3 || N(u3, s3, y3, m3[s3], o3);
      if (h4) c3 || p3 && (h4.__html == p3.__html || h4.__html == u3.innerHTML) || (u3.innerHTML = h4.__html), t4.__k = [];
      else if (p3 && (u3.innerHTML = ""), L("template" == t4.type ? u3.content : u3, g(v3) ? v3 : [v3], t4, i3, r3, "foreignObject" == x4 ? "http://www.w3.org/1999/xhtml" : o3, e3, f3, e3 ? e3[0] : i3.__k && $(i3, 0), c3, a3), null != e3) for (s3 = e3.length; s3--; ) b(e3[s3]);
      c3 && "textarea" != x4 || (s3 = "value", "progress" == x4 && null == w4 ? u3.removeAttribute("value") : null != w4 && (w4 !== u3[s3] || "progress" == x4 && !w4 || "option" == x4 && w4 != m3[s3]) && N(u3, s3, w4, m3[s3], o3), s3 = "checked", null != _3 && _3 != u3[s3] && N(u3, s3, _3, m3[s3], o3));
    }
    return u3;
  }
  function J(n2, u3, t4) {
    try {
      if ("function" == typeof n2) {
        var i3 = "function" == typeof n2.__u;
        i3 && n2.__u(), i3 && null == u3 || (n2.__u = n2(u3));
      } else n2.current = u3;
    } catch (n3) {
      l.__e(n3, t4);
    }
  }
  function K(n2, u3, t4) {
    var i3, r3;
    if (l.unmount && l.unmount(n2), (i3 = n2.ref) && (i3.current && i3.current != n2.__e || J(i3, null, u3)), null != (i3 = n2.__c)) {
      if (i3.componentWillUnmount) try {
        i3.componentWillUnmount();
      } catch (n3) {
        l.__e(n3, u3);
      }
      i3.base = i3.__P = i3.__n = null;
    }
    if (i3 = n2.__k) for (r3 = 0; r3 < i3.length; r3++) i3[r3] && K(i3[r3], u3, t4 || "function" != typeof n2.type);
    t4 || b(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
  }
  function Q(n2, l3, u3) {
    return this.constructor(n2, u3);
  }
  function R(u3, t4, i3) {
    var r3, o3, e3, f3;
    t4 == document && (t4 = document.documentElement), l.__ && l.__(u3, t4), o3 = (r3 = "function" == typeof i3) ? null : i3 && i3.__k || t4.__k, e3 = [], f3 = [], q(t4, u3 = (!r3 && i3 || t4).__k = k(S, null, [u3]), o3 || d, d, t4.namespaceURI, !r3 && i3 ? [i3] : o3 ? null : t4.firstChild ? n.call(t4.childNodes) : null, e3, !r3 && i3 ? i3 : o3 ? o3.__e : t4.firstChild, r3, f3), D(e3, u3, f3), u3.props.children = null;
  }
  function U(n2, l3) {
    R(n2, l3, U);
  }
  function W(l3, u3, t4) {
    var i3, r3, o3, e3, f3 = m({}, l3.props);
    for (o3 in l3.type && l3.type.defaultProps && (e3 = l3.type.defaultProps), u3) "key" == o3 ? i3 = u3[o3] : "ref" == o3 ? r3 = u3[o3] : f3[o3] = void 0 === u3[o3] && null != e3 ? e3[o3] : u3[o3];
    return arguments.length > 2 && (f3.children = arguments.length > 3 ? n.call(arguments, 2) : t4), x(l3.type, f3, i3 || l3.key, r3 || l3.ref, null);
  }
  function X(n2) {
    function l3(n3) {
      var u3, t4;
      return this.getChildContext || (u3 = /* @__PURE__ */ new Set(), (t4 = {})[l3.__c] = this, this.getChildContext = function() {
        return t4;
      }, this.componentWillUnmount = function() {
        u3 = null;
      }, this.shouldComponentUpdate = function(n4) {
        this.props.value != n4.value && u3.forEach(function(n5) {
          n5.__e = true, A(n5);
        });
      }, this.sub = function(n4) {
        u3.add(n4);
        var l4 = n4.componentWillUnmount;
        n4.componentWillUnmount = function() {
          u3 && u3.delete(n4), l4 && l4.call(n4);
        };
      }), n3.children;
    }
    return l3.__c = "__cC" + y++, l3.__ = n2, l3.Provider = l3.__l = (l3.Consumer = function(n3, l4) {
      return n3.children(l4);
    }).contextType = l3, l3;
  }
  n = w.slice, l = { __e: function(n2, l3, u3, t4) {
    for (var i3, r3, o3; l3 = l3.__; ) if ((i3 = l3.__c) && !i3.__) try {
      if ((r3 = i3.constructor) && null != r3.getDerivedStateFromError && (i3.setState(r3.getDerivedStateFromError(n2)), o3 = i3.__d), null != i3.componentDidCatch && (i3.componentDidCatch(n2, t4 || {}), o3 = i3.__d), o3) return i3.__E = i3;
    } catch (l4) {
      n2 = l4;
    }
    throw n2;
  } }, u = 0, t = function(n2) {
    return null != n2 && void 0 === n2.constructor;
  }, C.prototype.setState = function(n2, l3) {
    var u3;
    u3 = null != this.__s && this.__s != this.state ? this.__s : this.__s = m({}, this.state), "function" == typeof n2 && (n2 = n2(m({}, u3), this.props)), n2 && m(u3, n2), null != n2 && this.__v && (l3 && this._sb.push(l3), A(this));
  }, C.prototype.forceUpdate = function(n2) {
    this.__v && (this.__e = true, n2 && this.__h.push(n2), A(this));
  }, C.prototype.render = S, i = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n2, l3) {
    return n2.__v.__b - l3.__v.__b;
  }, H.__r = 0, f = Math.random().toString(8), c = "__d" + f, a = "__a" + f, s = /(PointerCapture)$|Capture$/i, h2 = 0, p = V(false), v = V(true), y = 0;

  // ../../uspp-publish/repo/node_modules/preact/hooks/dist/hooks.module.js
  var t2;
  var r2;
  var u2;
  var i2;
  var o2 = 0;
  var f2 = [];
  var c2 = l;
  var e2 = c2.__b;
  var a2 = c2.__r;
  var v2 = c2.diffed;
  var l2 = c2.__c;
  var m2 = c2.unmount;
  var p2 = c2.__;
  function s2(n2, t4) {
    c2.__h && c2.__h(r2, n2, o2 || t4), o2 = 0;
    var u3 = r2.__H || (r2.__H = { __: [], __h: [] });
    return n2 >= u3.__.length && u3.__.push({}), u3.__[n2];
  }
  function d2(n2) {
    return o2 = 1, y2(D2, n2);
  }
  function y2(n2, u3, i3) {
    var o3 = s2(t2++, 2);
    if (o3.t = n2, !o3.__c && (o3.__ = [i3 ? i3(u3) : D2(void 0, u3), function(n3) {
      var t4 = o3.__N ? o3.__N[0] : o3.__[0], r3 = o3.t(t4, n3);
      t4 !== r3 && (o3.__N = [r3, o3.__[1]], o3.__c.setState({}));
    }], o3.__c = r2, !r2.__f)) {
      var f3 = function(n3, t4, r3) {
        if (!o3.__c.__H) return true;
        var u4 = false, i4 = o3.__c.props !== n3;
        if (o3.__c.__H.__.some(function(n4) {
          if (n4.__N) {
            u4 = true;
            var t5 = n4.__[0];
            n4.__ = n4.__N, n4.__N = void 0, t5 !== n4.__[0] && (i4 = true);
          }
        }), c3) {
          var f4 = c3.call(this, n3, t4, r3);
          return u4 ? f4 || i4 : f4;
        }
        return !u4 || i4;
      };
      r2.__f = true;
      var c3 = r2.shouldComponentUpdate, e3 = r2.componentWillUpdate;
      r2.componentWillUpdate = function(n3, t4, r3) {
        if (this.__e) {
          var u4 = c3;
          c3 = void 0, f3(n3, t4, r3), c3 = u4;
        }
        e3 && e3.call(this, n3, t4, r3);
      }, r2.shouldComponentUpdate = f3;
    }
    return o3.__N || o3.__;
  }
  function h3(n2, u3) {
    var i3 = s2(t2++, 3);
    !c2.__s && C2(i3.__H, u3) && (i3.__ = n2, i3.u = u3, r2.__H.__h.push(i3));
  }
  function _2(n2, u3) {
    var i3 = s2(t2++, 4);
    !c2.__s && C2(i3.__H, u3) && (i3.__ = n2, i3.u = u3, r2.__h.push(i3));
  }
  function A2(n2) {
    return o2 = 5, T2(function() {
      return { current: n2 };
    }, []);
  }
  function F2(n2, t4, r3) {
    o2 = 6, _2(function() {
      if ("function" == typeof n2) {
        var r4 = n2(t4());
        return function() {
          n2(null), r4 && "function" == typeof r4 && r4();
        };
      }
      if (n2) return n2.current = t4(), function() {
        return n2.current = null;
      };
    }, null == r3 ? r3 : r3.concat(n2));
  }
  function T2(n2, r3) {
    var u3 = s2(t2++, 7);
    return C2(u3.__H, r3) && (u3.__ = n2(), u3.__H = r3, u3.__h = n2), u3.__;
  }
  function q2(n2, t4) {
    return o2 = 8, T2(function() {
      return n2;
    }, t4);
  }
  function x2(n2) {
    var u3 = r2.context[n2.__c], i3 = s2(t2++, 9);
    return i3.c = n2, u3 ? (null == i3.__ && (i3.__ = true, u3.sub(r2)), u3.props.value) : n2.__;
  }
  function P2(n2, t4) {
    c2.useDebugValue && c2.useDebugValue(t4 ? t4(n2) : n2);
  }
  function b2(n2) {
    var u3 = s2(t2++, 10), i3 = d2();
    return u3.__ = n2, r2.componentDidCatch || (r2.componentDidCatch = function(n3, t4) {
      u3.__ && u3.__(n3, t4), i3[1](n3);
    }), [i3[0], function() {
      i3[1](void 0);
    }];
  }
  function g2() {
    var n2 = s2(t2++, 11);
    if (!n2.__) {
      for (var u3 = r2.__v; null !== u3 && !u3.__m && null !== u3.__; ) u3 = u3.__;
      var i3 = u3.__m || (u3.__m = [0, 0]);
      n2.__ = "P" + i3[0] + "-" + i3[1]++;
    }
    return n2.__;
  }
  function j2() {
    for (var n2; n2 = f2.shift(); ) {
      var t4 = n2.__H;
      if (n2.__P && t4) try {
        t4.__h.some(z2), t4.__h.some(B2), t4.__h = [];
      } catch (r3) {
        t4.__h = [], c2.__e(r3, n2.__v);
      }
    }
  }
  c2.__b = function(n2) {
    r2 = null, e2 && e2(n2);
  }, c2.__ = function(n2, t4) {
    n2 && t4.__k && t4.__k.__m && (n2.__m = t4.__k.__m), p2 && p2(n2, t4);
  }, c2.__r = function(n2) {
    a2 && a2(n2), t2 = 0;
    var i3 = (r2 = n2.__c).__H;
    i3 && (u2 === r2 ? (i3.__h = [], r2.__h = [], i3.__.some(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })) : (i3.__h.some(z2), i3.__h.some(B2), i3.__h = [], t2 = 0)), u2 = r2;
  }, c2.diffed = function(n2) {
    v2 && v2(n2);
    var t4 = n2.__c;
    t4 && t4.__H && (t4.__H.__h.length && (1 !== f2.push(t4) && i2 === c2.requestAnimationFrame || ((i2 = c2.requestAnimationFrame) || w2)(j2)), t4.__H.__.some(function(n3) {
      n3.u && (n3.__H = n3.u, n3.u = void 0);
    })), u2 = r2 = null;
  }, c2.__c = function(n2, t4) {
    t4.some(function(n3) {
      try {
        n3.__h.some(z2), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || B2(n4);
        });
      } catch (r3) {
        t4.some(function(n4) {
          n4.__h && (n4.__h = []);
        }), t4 = [], c2.__e(r3, n3.__v);
      }
    }), l2 && l2(n2, t4);
  }, c2.unmount = function(n2) {
    m2 && m2(n2);
    var t4, r3 = n2.__c;
    r3 && r3.__H && (r3.__H.__.some(function(n3) {
      try {
        z2(n3);
      } catch (n4) {
        t4 = n4;
      }
    }), r3.__H = void 0, t4 && c2.__e(t4, r3.__v));
  };
  var k2 = "function" == typeof requestAnimationFrame;
  function w2(n2) {
    var t4, r3 = function() {
      clearTimeout(u3), k2 && cancelAnimationFrame(t4), setTimeout(n2);
    }, u3 = setTimeout(r3, 35);
    k2 && (t4 = requestAnimationFrame(r3));
  }
  function z2(n2) {
    var t4 = r2, u3 = n2.__c;
    "function" == typeof u3 && (n2.__c = void 0, u3()), r2 = t4;
  }
  function B2(n2) {
    var t4 = r2;
    n2.__c = n2.__(), r2 = t4;
  }
  function C2(n2, t4) {
    return !n2 || n2.length !== t4.length || t4.some(function(t5, r3) {
      return t5 !== n2[r3];
    });
  }
  function D2(n2, t4) {
    return "function" == typeof t4 ? t4(n2) : t4;
  }

  // ../../uspp-publish/repo/node_modules/preact/compat/dist/compat.module.js
  function g3(n2, t4) {
    for (var e3 in t4) n2[e3] = t4[e3];
    return n2;
  }
  function E2(n2, t4) {
    for (var e3 in n2) if ("__source" !== e3 && !(e3 in t4)) return true;
    for (var r3 in t4) if ("__source" !== r3 && n2[r3] !== t4[r3]) return true;
    return false;
  }
  function C3(n2, t4) {
    var e3 = t4(), r3 = d2({ t: { __: e3, u: t4 } }), u3 = r3[0].t, o3 = r3[1];
    return _2(function() {
      u3.__ = e3, u3.u = t4, R2(u3) && o3({ t: u3 });
    }, [n2, e3, t4]), h3(function() {
      return R2(u3) && o3({ t: u3 }), n2(function() {
        R2(u3) && o3({ t: u3 });
      });
    }, [n2]), e3;
  }
  function R2(n2) {
    try {
      return !((t4 = n2.__) === (e3 = n2.u()) && (0 !== t4 || 1 / t4 == 1 / e3) || t4 != t4 && e3 != e3);
    } catch (n3) {
      return true;
    }
    var t4, e3;
  }
  function x3(n2) {
    n2();
  }
  function w3(n2) {
    return n2;
  }
  function k3() {
    return [false, x3];
  }
  var I2 = _2;
  function M2(n2, t4) {
    this.props = n2, this.context = t4;
  }
  function N2(n2, e3) {
    function r3(n3) {
      var t4 = this.props.ref;
      return t4 != n3.ref && t4 && ("function" == typeof t4 ? t4(null) : t4.current = null), e3 ? !e3(this.props, n3) || t4 != n3.ref : E2(this.props, n3);
    }
    function u3(e4) {
      return this.shouldComponentUpdate = r3, k(n2, e4);
    }
    return u3.displayName = "Memo(" + (n2.displayName || n2.name) + ")", u3.__f = u3.prototype.isReactComponent = true, u3.type = n2, u3;
  }
  (M2.prototype = new C()).isPureReactComponent = true, M2.prototype.shouldComponentUpdate = function(n2, t4) {
    return E2(this.props, n2) || E2(this.state, t4);
  };
  var T3 = l.__b;
  l.__b = function(n2) {
    n2.type && n2.type.__f && n2.ref && (n2.props.ref = n2.ref, n2.ref = null), T3 && T3(n2);
  };
  var A3 = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.forward_ref") || 3911;
  function D3(n2) {
    function t4(t5) {
      var e3 = g3({}, t5);
      return delete e3.ref, n2(e3, t5.ref || null);
    }
    return t4.$$typeof = A3, t4.render = n2, t4.prototype.isReactComponent = t4.__f = true, t4.displayName = "ForwardRef(" + (n2.displayName || n2.name) + ")", t4;
  }
  var F3 = function(n2, t4) {
    return null == n2 ? null : F(F(n2).map(t4));
  };
  var L2 = { map: F3, forEach: F3, count: function(n2) {
    return n2 ? F(n2).length : 0;
  }, only: function(n2) {
    var t4 = F(n2);
    if (1 !== t4.length) throw "Children.only";
    return t4[0];
  }, toArray: F };
  var O2 = l.__e;
  l.__e = function(n2, t4, e3, r3) {
    if (n2.then) {
      for (var u3, o3 = t4; o3 = o3.__; ) if ((u3 = o3.__c) && u3.__c) return null == t4.__e && (t4.__e = e3.__e, t4.__k = e3.__k || []), u3.__c(n2, t4);
    }
    O2(n2, t4, e3, r3);
  };
  var U2 = l.unmount;
  function V2(n2, t4, e3) {
    return n2 && (n2.__c && n2.__c.__H && (n2.__c.__H.__.forEach(function(n3) {
      "function" == typeof n3.__c && n3.__c();
    }), n2.__c.__H = null), null != (n2 = g3({}, n2)).__c && (n2.__c.__P === e3 && (n2.__c.__P = t4), n2.__c.__e = true, n2.__c = null), n2.__k = n2.__k && n2.__k.map(function(n3) {
      return V2(n3, t4, e3);
    })), n2;
  }
  function W2(n2, t4, e3) {
    return n2 && e3 && (n2.__v = null, n2.__k = n2.__k && n2.__k.map(function(n3) {
      return W2(n3, t4, e3);
    }), n2.__c && n2.__c.__P === t4 && (n2.__e && e3.appendChild(n2.__e), n2.__c.__e = true, n2.__c.__P = e3)), n2;
  }
  function P3() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function j3(n2) {
    var t4 = n2.__ && n2.__.__c;
    return t4 && t4.__a && t4.__a(n2);
  }
  function z3(n2) {
    var e3, r3, u3, o3 = null;
    function i3(i4) {
      if (e3 || (e3 = n2()).then(function(n3) {
        n3 && (o3 = n3.default || n3), u3 = true;
      }, function(n3) {
        r3 = n3, u3 = true;
      }), r3) throw r3;
      if (!u3) throw e3;
      return o3 ? k(o3, i4) : null;
    }
    return i3.displayName = "Lazy", i3.__f = true, i3;
  }
  function B3() {
    this.i = null, this.l = null;
  }
  l.unmount = function(n2) {
    var t4 = n2.__c;
    t4 && (t4.__z = true), t4 && t4.__R && t4.__R(), t4 && 32 & n2.__u && (n2.type = null), U2 && U2(n2);
  }, (P3.prototype = new C()).__c = function(n2, t4) {
    var e3 = t4.__c, r3 = this;
    null == r3.o && (r3.o = []), r3.o.push(e3);
    var u3 = j3(r3.__v), o3 = false, i3 = function() {
      o3 || r3.__z || (o3 = true, e3.__R = null, u3 ? u3(f3) : f3());
    };
    e3.__R = i3;
    var l3 = e3.__P;
    e3.__P = null;
    var f3 = function() {
      if (!--r3.__u) {
        if (r3.state.__a) {
          var n3 = r3.state.__a;
          r3.__v.__k[0] = W2(n3, n3.__c.__P, n3.__c.__O);
        }
        var t5;
        for (r3.setState({ __a: r3.__b = null }); t5 = r3.o.pop(); ) t5.__P = l3, t5.forceUpdate();
      }
    };
    r3.__u++ || 32 & t4.__u || r3.setState({ __a: r3.__b = r3.__v.__k[0] }), n2.then(i3, i3);
  }, P3.prototype.componentWillUnmount = function() {
    this.o = [];
  }, P3.prototype.render = function(n2, e3) {
    if (this.__b) {
      if (this.__v.__k) {
        var r3 = document.createElement("div"), o3 = this.__v.__k[0].__c;
        this.__v.__k[0] = V2(this.__b, r3, o3.__O = o3.__P);
      }
      this.__b = null;
    }
    var i3 = e3.__a && k(S, null, n2.fallback);
    return i3 && (i3.__u &= -33), [k(S, null, e3.__a ? null : n2.children), i3];
  };
  var H2 = function(n2, t4, e3) {
    if (++e3[1] === e3[0] && n2.l.delete(t4), n2.props.revealOrder && ("t" !== n2.props.revealOrder[0] || !n2.l.size)) for (e3 = n2.i; e3; ) {
      for (; e3.length > 3; ) e3.pop()();
      if (e3[1] < e3[0]) break;
      n2.i = e3 = e3[2];
    }
  };
  function Z(n2) {
    return this.getChildContext = function() {
      return n2.context;
    }, n2.children;
  }
  function Y(n2) {
    var e3 = this, r3 = n2.h;
    if (e3.componentWillUnmount = function() {
      R(null, e3.v), e3.v = null, e3.h = null;
    }, e3.h && e3.h !== r3 && e3.componentWillUnmount(), !e3.v) {
      for (var u3 = e3.__v; null !== u3 && !u3.__m && null !== u3.__; ) u3 = u3.__;
      e3.h = r3, e3.v = { nodeType: 1, parentNode: r3, childNodes: [], __k: { __m: u3.__m }, contains: function() {
        return true;
      }, namespaceURI: r3.namespaceURI, insertBefore: function(n3, t4) {
        this.childNodes.push(n3), e3.h.insertBefore(n3, t4);
      }, removeChild: function(n3) {
        this.childNodes.splice(this.childNodes.indexOf(n3) >>> 1, 1), e3.h.removeChild(n3);
      } };
    }
    R(k(Z, { context: e3.context }, n2.__v), e3.v);
  }
  function $2(n2, e3) {
    var r3 = k(Y, { __v: n2, h: e3 });
    return r3.containerInfo = e3, r3;
  }
  (B3.prototype = new C()).__a = function(n2) {
    var t4 = this, e3 = j3(t4.__v), r3 = t4.l.get(n2);
    return r3[0]++, function(u3) {
      var o3 = function() {
        t4.props.revealOrder ? (r3.push(u3), H2(t4, n2, r3)) : u3();
      };
      e3 ? e3(o3) : o3();
    };
  }, B3.prototype.render = function(n2) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var t4 = F(n2.children);
    n2.revealOrder && "b" === n2.revealOrder[0] && t4.reverse();
    for (var e3 = t4.length; e3--; ) this.l.set(t4[e3], this.i = [1, 0, this.i]);
    return n2.children;
  }, B3.prototype.componentDidUpdate = B3.prototype.componentDidMount = function() {
    var n2 = this;
    this.l.forEach(function(t4, e3) {
      H2(n2, e3, t4);
    });
  };
  var q3 = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.element") || 60103;
  var G2 = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/;
  var J2 = /^on(Ani|Tra|Tou|BeforeInp|Compo)/;
  var K2 = /[A-Z0-9]/g;
  var Q2 = "undefined" != typeof document;
  var X2 = function(n2) {
    return ("undefined" != typeof Symbol && "symbol" == typeof Symbol() ? /fil|che|rad/ : /fil|che|ra/).test(n2);
  };
  function nn(n2, t4, e3) {
    return null == t4.__k && (t4.textContent = ""), R(n2, t4), "function" == typeof e3 && e3(), n2 ? n2.__c : null;
  }
  function tn(n2, t4, e3) {
    return U(n2, t4), "function" == typeof e3 && e3(), n2 ? n2.__c : null;
  }
  C.prototype.isReactComponent = true, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(t4) {
    Object.defineProperty(C.prototype, t4, { configurable: true, get: function() {
      return this["UNSAFE_" + t4];
    }, set: function(n2) {
      Object.defineProperty(this, t4, { configurable: true, writable: true, value: n2 });
    } });
  });
  var en = l.event;
  l.event = function(n2) {
    return en && (n2 = en(n2)), n2.persist = function() {
    }, n2.isPropagationStopped = function() {
      return this.cancelBubble;
    }, n2.isDefaultPrevented = function() {
      return this.defaultPrevented;
    }, n2.nativeEvent = n2;
  };
  var rn;
  var un = { configurable: true, get: function() {
    return this.class;
  } };
  var on = l.vnode;
  l.vnode = function(n2) {
    "string" == typeof n2.type && (function(n3) {
      var t4 = n3.props, e3 = n3.type, u3 = {}, o3 = -1 == e3.indexOf("-");
      for (var i3 in t4) {
        var l3 = t4[i3];
        if (!("value" === i3 && "defaultValue" in t4 && null == l3 || Q2 && "children" === i3 && "noscript" === e3 || "class" === i3 || "className" === i3)) {
          var f3 = i3.toLowerCase();
          "defaultValue" === i3 && "value" in t4 && null == t4.value ? i3 = "value" : "download" === i3 && true === l3 ? l3 = "" : "translate" === f3 && "no" === l3 ? l3 = false : "o" === f3[0] && "n" === f3[1] ? "ondoubleclick" === f3 ? i3 = "ondblclick" : "onchange" !== f3 || "input" !== e3 && "textarea" !== e3 || X2(t4.type) ? "onfocus" === f3 ? i3 = "onfocusin" : "onblur" === f3 ? i3 = "onfocusout" : J2.test(i3) && (i3 = f3) : f3 = i3 = "oninput" : o3 && G2.test(i3) ? i3 = i3.replace(K2, "-$&").toLowerCase() : null === l3 && (l3 = void 0), "oninput" === f3 && u3[i3 = f3] && (i3 = "oninputCapture"), u3[i3] = l3;
        }
      }
      "select" == e3 && (u3.multiple && Array.isArray(u3.value) && (u3.value = F(t4.children).forEach(function(n4) {
        n4.props.selected = -1 != u3.value.indexOf(n4.props.value);
      })), null != u3.defaultValue && (u3.value = F(t4.children).forEach(function(n4) {
        n4.props.selected = u3.multiple ? -1 != u3.defaultValue.indexOf(n4.props.value) : u3.defaultValue == n4.props.value;
      }))), t4.class && !t4.className ? (u3.class = t4.class, Object.defineProperty(u3, "className", un)) : t4.className && (u3.class = u3.className = t4.className), n3.props = u3;
    })(n2), n2.$$typeof = q3, on && on(n2);
  };
  var ln = l.__r;
  l.__r = function(n2) {
    ln && ln(n2), rn = n2.__c;
  };
  var fn = l.diffed;
  l.diffed = function(n2) {
    fn && fn(n2);
    var t4 = n2.props, e3 = n2.__e;
    null != e3 && "textarea" === n2.type && "value" in t4 && t4.value !== e3.value && (e3.value = null == t4.value ? "" : t4.value), rn = null;
  };
  var an = { ReactCurrentDispatcher: { current: { readContext: function(n2) {
    return rn.__n[n2.__c].props.value;
  }, useCallback: q2, useContext: x2, useDebugValue: P2, useDeferredValue: w3, useEffect: h3, useId: g2, useImperativeHandle: F2, useInsertionEffect: I2, useLayoutEffect: _2, useMemo: T2, useReducer: y2, useRef: A2, useState: d2, useSyncExternalStore: C3, useTransition: k3 } } };
  var cn = "18.3.1";
  function sn(n2) {
    return k.bind(null, n2);
  }
  function hn(n2) {
    return !!n2 && n2.$$typeof === q3;
  }
  function vn(n2) {
    return hn(n2) && n2.type === S;
  }
  function dn(n2) {
    return !!n2 && "string" == typeof n2.displayName && 0 == n2.displayName.indexOf("Memo(");
  }
  function mn(n2) {
    return hn(n2) ? W.apply(null, arguments) : n2;
  }
  function pn(n2) {
    return !!n2.__k && (R(null, n2), true);
  }
  function yn(n2) {
    return n2 && (n2.base || 1 === n2.nodeType && n2) || null;
  }
  var _n = function(n2, t4) {
    return n2(t4);
  };
  var bn = function(n2, t4) {
    var r3, u3 = l.debounceRendering;
    l.debounceRendering = function(n3) {
      r3 = n3;
    };
    try {
      var o3 = n2(t4);
      return r3 && r3(), o3;
    } finally {
      l.debounceRendering = u3;
    }
  };
  var Sn = hn;
  var gn = { useState: d2, useId: g2, useReducer: y2, useEffect: h3, useLayoutEffect: _2, useInsertionEffect: I2, useTransition: k3, useDeferredValue: w3, useSyncExternalStore: C3, startTransition: x3, useRef: A2, useImperativeHandle: F2, useMemo: T2, useCallback: q2, useContext: x2, useDebugValue: P2, version: "18.3.1", Children: L2, render: nn, hydrate: tn, unmountComponentAtNode: pn, createPortal: $2, createElement: k, createContext: X, createFactory: sn, cloneElement: mn, createRef: M, Fragment: S, isValidElement: hn, isElement: Sn, isFragment: vn, isMemo: dn, findDOMNode: yn, Component: C, PureComponent: M2, memo: N2, forwardRef: D3, flushSync: bn, unstable_batchedUpdates: _n, StrictMode: S, Suspense: P3, SuspenseList: B3, lazy: z3, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: an };

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/gm-object.js
  var GM_OBJECT = typeof GM !== "undefined" && GM && typeof GM === "object" ? GM : null;

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/env.js
  var W3 = typeof unsafeWindow !== "undefined" && unsafeWindow ? unsafeWindow : window;
  var GM2 = {
    get: typeof GM_getValue === "function" ? GM_getValue : null,
    set: typeof GM_setValue === "function" ? GM_setValue : null,
    del: typeof GM_deleteValue === "function" ? GM_deleteValue : null,
    xhr: typeof GM_xmlhttpRequest === "function" ? GM_xmlhttpRequest : null,
    addListener: typeof GM_addValueChangeListener === "function" ? GM_addValueChangeListener : null,
    removeListener: typeof GM_removeValueChangeListener === "function" ? GM_removeValueChangeListener : null,
    menu: typeof GM_registerMenuCommand === "function" ? GM_registerMenuCommand : null,
    unmenu: typeof GM_unregisterMenuCommand === "function" ? GM_unregisterMenuCommand : null,
    clipboard: typeof GM_setClipboard === "function" ? GM_setClipboard : g4("setClipboard"),
    // AdGuard 只有 GM.notification
    notification: typeof GM_notification === "function" ? GM_notification : g4("notification"),
    info: typeof GM_info !== "undefined" ? GM_info : GM_OBJECT?.info ?? null
  };
  function g4(name) {
    const f3 = GM_OBJECT && GM_OBJECT[name];
    return typeof f3 === "function" ? (...a3) => f3.apply(GM_OBJECT, a3) : null;
  }
  var MANAGER = (() => {
    const n2 = String(GM2.info?.scriptHandler || "").toLowerCase();
    if (!n2) return "unknown";
    for (const k4 of ["tampermonkey", "violentmonkey", "scriptcat", "adguard"]) if (n2.includes(k4)) return k4;
    return n2;
  })();
  var missingCapabilities = () => [
    ["storage", GM2.get && GM2.set],
    ["menu", GM2.menu],
    ["crossTabSync", GM2.addListener],
    ["xhr", GM2.xhr],
    ["notification", GM2.notification],
    ["clipboard", GM2.clipboard],
    ["unsafeWindow", typeof unsafeWindow !== "undefined"]
  ].filter(([, ok]) => !ok).map(([k4]) => k4);
  var FRAMEWORK_VERSION = true ? "0.1.0" : "0.0.0";
  var VERSION = true ? "2.1.0" : "0.0.0";
  var IS_DEV = true ? false : false;
  var BUILD_TYPE = IS_DEV ? "development" : "production";
  var isChromium = () => !!W3.chrome;
  var SCRIPT = typeof define_USPP_SCRIPT_default !== "undefined" ? define_USPP_SCRIPT_default : { id: "dev", name: "Userscript++ script", global: null };
  var SCRIPT_ID = SCRIPT.id;
  var SCRIPT_NAME = SCRIPT.name;
  var GLOBAL_NAME = SCRIPT.global || null;
  var SUPPORT_URL = SCRIPT.supportURL || null;
  var INSTANCE_KEY = Symbol.for(`uspp:${SCRIPT_ID}`);
  var INSTANCE_EXPR = `window[Symbol.for(${JSON.stringify(`uspp:${SCRIPT_ID}`)})]`;
  var API_VERSION = 1;

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/diag.js
  var DIAG_KEY = `UserscriptPP:${SCRIPT_ID}:diag`;
  var cfg = {};
  if (false) {
    try {
      cfg = JSON.parse(W3.localStorage.getItem(DIAG_KEY) || "{}") || {};
    } catch {
      cfg = {};
    }
  }
  var diag = Object.freeze({ ...cfg, disablePlugins: Array.isArray(cfg.disablePlugins) ? cfg.disablePlugins.slice() : [] });
  var diagOn = Object.keys(cfg).length > 0;
  var events = [];
  var counters = /* @__PURE__ */ Object.create(null);
  var now = () => Math.round(typeof performance !== "undefined" ? performance.now() : Date.now());
  function trace(kind2, data) {
    if (!diag.log) return;
    if (events.length < 2e4) events.push(data === void 0 ? [now(), kind2] : [now(), kind2, data]);
  }
  function count(kind2) {
    if (!diag.log) return;
    counters[kind2] = (counters[kind2] || 0) + 1;
  }
  if (diag.log) {
    try {
      new PerformanceObserver((list2) => {
        for (const e3 of list2.getEntries()) if (e3.initiatorType === "script" || /\.js(\?|$)/.test(e3.name)) {
          let name = e3.name;
          try {
            name = new URL(e3.name).pathname;
          } catch {
          }
          trace("page.script", { name, start: Math.round(e3.startTime) });
        }
      }).observe({ type: "resource", buffered: true });
    } catch {
    }
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/logger.js
  var COLORS = { log: "#a78bfa", info: "#38bdf8", warn: "#f59e0b", error: "#ef4444", debug: "#9ca3af" };
  var debugOn = false;
  function setDebugLogs(on3) {
    debugOn = !!on3;
  }
  var recent = [];
  var recentLogs = () => recent.slice();
  var brief = (a3) => {
    try {
      return a3 instanceof Error ? `${a3.name}: ${a3.message}` : typeof a3 === "string" ? a3 : JSON.stringify(a3)?.slice(0, 300) ?? String(a3);
    } catch {
      return String(a3);
    }
  };
  var Logger = class {
    constructor(name, color = "#a78bfa") {
      this.name = name;
      this.color = color;
    }
    _out(level, args) {
      if (level === "debug" && !debugOn) return;
      if (level === "warn" || level === "error") {
        recent.push({ at: (/* @__PURE__ */ new Date()).toISOString(), level, source: this.name, text: args.map(brief).join(" ").slice(0, 500) });
        if (recent.length > 20) recent.shift();
      }
      const fn2 = console[level] || console.log;
      fn2.call(
        console,
        `%c ${SCRIPT_NAME} %c %c ${this.name} `,
        `background:${COLORS[level]};color:#000;border-radius:4px 0 0 4px;font-weight:bold`,
        "",
        `background:${this.color};color:#000;border-radius:0 4px 4px 0`,
        ...args
      );
    }
    log(...a3) {
      this._out("log", a3);
    }
    info(...a3) {
      this._out("info", a3);
    }
    warn(...a3) {
      this._out("warn", a3);
    }
    error(...a3) {
      this._out("error", a3);
    }
    debug(...a3) {
      this._out("debug", a3);
    }
  };

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/match.js
  var reCache = /* @__PURE__ */ new Map();
  var globToRe = (s3, any) => s3.split("*").map((x4) => x4.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(any);
  function compile(pattern) {
    const p3 = String(pattern || "").trim();
    if (!p3) return null;
    if (p3 === "*" || p3 === "<all_urls>" || p3 === "*://*/*") return /^/;
    const m3 = /^(\*|https?|file):\/\/([^/]*)(\/.*)?$/.exec(p3);
    if (!m3) {
      const h4 = p3.replace(/^\*\./, "");
      return new RegExp(`^https?://([^/]*\\.)?${globToRe(h4, "[^/]*")}(?::\\d+)?(/|$)`, "i");
    }
    const [, scheme, hostPat, path = "/*"] = m3;
    const sch = scheme === "*" ? "https?" : scheme;
    let hostRe;
    if (hostPat === "*") hostRe = "[^/]*";
    else if (hostPat.startsWith("*.")) hostRe = `([^/]*\\.)?${globToRe(hostPat.slice(2), "[^/]*")}`;
    else hostRe = globToRe(hostPat, "[^/]*");
    return new RegExp(`^${sch}://${hostRe}(?::\\d+)?${globToRe(path, ".*")}$`, "i");
  }
  function matchPattern(pattern, url = location.href) {
    let re = reCache.get(pattern);
    if (re === void 0) {
      re = compile(pattern);
      reCache.set(pattern, re);
    }
    return !!re && re.test(url);
  }
  function matchesUrl(patterns, url = location.href) {
    const list2 = Array.isArray(patterns) ? patterns : typeof patterns === "string" ? [patterns] : [];
    return list2.some((p3) => matchPattern(p3, url));
  }
  function specificity(pattern) {
    const p3 = String(pattern || "");
    if (p3 === "*" || p3 === "<all_urls>") return 0;
    const m3 = /^[^:]+:\/\/([^/]*)(\/.*)?$/.exec(p3);
    const host2 = m3 ? m3[1] : p3;
    const path = m3 ? m3[2] || "" : "";
    return (host2.includes("*") ? 0 : 1e4) + host2.replace(/\*/g, "").length * 10 + path.replace(/\*/g, "").length;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/sites.js
  var logger = new Logger("Sites", "#5eead4");
  var GENERIC = Object.freeze({ id: "generic", name: "Generic", matches: [], generic: true });
  var registry = /* @__PURE__ */ new Map();
  var current = null;
  var runtimeSwitchListeners = /* @__PURE__ */ new Set();
  var ID_RE = /^[a-z0-9-]+$/;
  function defineSite(def) {
    if (!def || typeof def !== "object") throw new Error("defineSite 需要一个对象");
    if (!ID_RE.test(def.id || "")) throw new Error(`站点 ID 只能是小写字母、数字和 -:${def.id}`);
    if (def.id === GENERIC.id) throw new Error("generic 是保留的站点 ID");
    if (!def.name) throw new Error(`站点 ${def.id} 缺少 name`);
    if (!Array.isArray(def.matches) || !def.matches.length) throw new Error(`站点 ${def.id} 缺少 matches`);
    return def;
  }
  function addSite(def, { runtime: runtime2 = false } = {}) {
    defineSite(def);
    if (registry.has(def.id)) {
      logger.warn(`站点 ${def.id} 已注册,忽略`);
      return false;
    }
    if (runtime2 && def.driver) {
      logger.warn(`运行时注册的站点 ${def.id} 不能使用打包器驱动,已忽略 driver`);
      def = { ...def, driver: void 0 };
    }
    registry.set(def.id, def);
    return true;
  }
  var score = (def, url) => {
    if (!matchesUrl(def.matches, url)) return -1;
    if (def.excludeMatches && matchesUrl(def.excludeMatches, url)) return -1;
    return Math.max(...def.matches.filter((p3) => matchesUrl([p3], url)).map(specificity));
  };
  function pickSite(url = location.href, candidates2 = [...registry.values()]) {
    let best = null, bestScore = -1, tie = false;
    for (const def of candidates2) {
      const s3 = score(def, url);
      if (s3 < 0) continue;
      if (s3 > bestScore) {
        best = def;
        bestScore = s3;
        tie = false;
      } else if (s3 === bestScore) tie = true;
    }
    if (best && tie) logger.warn(`多个站点同样匹配当前网址,使用 ${best.id}`);
    return best;
  }
  function selectSite(url = location.href) {
    current = pickSite(url) || GENERIC;
    return current;
  }
  var getSite = () => current || GENERIC;
  var isGeneric = () => getSite() === GENERIC;
  var isSite = (id) => getSite().id === id;
  var getSites = () => [...registry.values()];
  var getSiteById = (id) => registry.get(id) || (id === GENERIC.id ? GENERIC : null);
  var siteKey = () => isGeneric() ? location.hostname || "local" : getSite().id;
  function switchTo(def) {
    if (!isGeneric() || current === def) return false;
    if (pickSite(location.href, [def]) !== def) return false;
    current = def;
    for (const fn2 of [...runtimeSwitchListeners]) {
      try {
        fn2(def);
      } catch (e3) {
        logger.error("站点切换监听者出错", e3);
      }
    }
    return true;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/react.js
  var bundled = Object.freeze({
    name: "preact",
    site: false,
    React: compat_module_exports,
    createRoot: (container2) => ({ render: (v3) => nn(v3, container2), unmount: () => nn(null, container2) }),
    createPortal: $2,
    flushSync: bn ?? ((fn2) => fn2())
  });
  var locked = null;
  var siteReadyFlag = false;
  function markSiteReady() {
    siteReadyFlag = true;
  }
  var INTERACTIVE_WAIT_MS = 1500;
  var wantedAt = 0;
  function wantUi() {
    if (!wantedAt) wantedAt = Date.now();
  }
  function getRenderer() {
    if (locked) return locked;
    const site = getSite();
    if (typeof site.renderer === "function") {
      let r3 = null;
      try {
        r3 = site.renderer();
      } catch {
        r3 = null;
      }
      if (r3 && r3.React && typeof r3.createRoot === "function") return locked = Object.freeze({ name: "site", site: true, flushSync: (fn2) => fn2(), ...r3 });
      if (!siteReadyFlag && !(wantedAt && Date.now() - wantedAt >= INTERACTIVE_WAIT_MS)) return null;
      if (!siteReadyFlag) console.info(`[Userscript++] 站点渲染器 ${INTERACTIVE_WAIT_MS} ms 内没就绪,界面改用内置渲染器`);
    }
    return locked = bundled;
  }
  var getReact = () => getRenderer()?.React ?? null;
  var usingSiteRenderer = () => !!getRenderer()?.site;
  function siteComponent(name) {
    if (!usingSiteRenderer() || diag.noSiteComponents) return null;
    const c3 = getSite().components;
    try {
      return (typeof c3 === "function" ? c3(name) : c3?.[name]) ?? null;
    } catch {
      return null;
    }
  }
  var Fragment = Symbol.for("react.fragment");
  function h(type, props, ...children) {
    const R3 = getReact();
    if (!R3) throw new Error("Userscript++: 渲染器尚未就绪");
    if (type === Fragment) type = R3.Fragment;
    return R3.createElement(type, props, ...children);
  }
  var hook = (name) => (...args) => getReact()[name](...args);
  var useState = hook("useState");
  var useEffect = hook("useEffect");
  var useLayoutEffect = hook("useLayoutEffect");
  var useMemo = hook("useMemo");
  var useRef = hook("useRef");
  var useCallback = hook("useCallback");
  var useReducer = hook("useReducer");
  var useContext = hook("useContext");
  var useId = hook("useId");
  var useSyncExternalStore = hook("useSyncExternalStore");
  function useForceUpdate() {
    const [, f3] = useReducer((x4) => x4 + 1, 0);
    return f3;
  }
  function useSubscription(subscribe6) {
    const force = useForceUpdate();
    useEffect(() => subscribe6(() => force()), []);
  }
  var EBs = /* @__PURE__ */ new WeakMap();
  function getErrorBoundary() {
    const R3 = getReact();
    if (!R3) return null;
    if (EBs.has(R3)) return EBs.get(R3);
    class ErrorBoundary2 extends R3.Component {
      constructor(props) {
        super(props);
        this.state = { error: null };
      }
      static getDerivedStateFromError(error) {
        return { error };
      }
      componentDidCatch(error, info) {
        console.error("[Userscript++] 组件渲染出错", this.props.label || "", error, info?.componentStack);
        this.props.onError?.(error);
      }
      render() {
        if (this.state.error) {
          const fb = this.props.fallback;
          return typeof fb === "function" ? fb(this.state.error) : fb ?? null;
        }
        return this.props.children ?? null;
      }
    }
    EBs.set(R3, ErrorBoundary2);
    return ErrorBoundary2;
  }
  function ErrorBoundary(props) {
    const C4 = getErrorBoundary();
    return C4 ? h(C4, props) : props.children;
  }
  ErrorBoundary.wrap = (Component, fallback = null) => {
    const Wrapped = (props) => h(ErrorBoundary, { fallback, label: Component.displayName || Component.name }, h(Component, props));
    Wrapped.displayName = `UsppBoundary(${Component.displayName || Component.name || "Component"})`;
    return Wrapped;
  };

  // src/app.js
  var app = {
    manager: null,
    uspp: null,
    doc: typeof document !== "undefined" ? document : null
  };

  // src/theme.js
  function pageTheme(doc = document) {
    const root2 = doc.documentElement;
    const named = (root2.getAttribute("data-theme") || "").toLowerCase();
    if (named === "light") return "light";
    if (named === "dark" || named === "dim") return "dark";
    const view = doc.defaultView;
    const scheme = (root2.style.colorScheme || view?.getComputedStyle?.(root2)?.colorScheme || "").toLowerCase();
    if (scheme.includes("dark")) return "dark";
    if (scheme.includes("light")) return "light";
    const bg = view?.getComputedStyle?.(doc.body || root2)?.backgroundColor || "";
    const rgb = bg.match(/\d+(\.\d+)?/g);
    if (rgb && rgb.length >= 3 && (rgb.length < 4 || Number(rgb[3]) > 0)) {
      const [r3, g5, b3] = rgb.map(Number);
      return (r3 * 299 + g5 * 587 + b3 * 114) / 1e3 > 128 ? "light" : "dark";
    }
    return view?.matchMedia?.("(prefers-color-scheme: light)")?.matches ? "light" : "dark";
  }
  function watchTheme(doc, apply5) {
    const run = () => apply5(pageTheme(doc));
    run();
    const view = doc.defaultView;
    const observer8 = typeof view?.MutationObserver === "function" ? new view.MutationObserver(run) : null;
    observer8?.observe(doc.documentElement, { attributes: true, attributeFilter: ["data-theme", "style", "class"] });
    if (doc.body) observer8?.observe(doc.body, { attributes: true, attributeFilter: ["style", "class"] });
    const media = view?.matchMedia?.("(prefers-color-scheme: dark)");
    media?.addEventListener?.("change", run);
    return () => {
      observer8?.disconnect();
      media?.removeEventListener?.("change", run);
    };
  }

  // src/i18n.js
  function localeOf(doc = app.doc) {
    const pref = app.manager?.plugins?.Settings?.settings?.store?.language;
    if (pref === "zh" || pref === "en") return pref;
    const htmlLang = (doc?.documentElement?.lang || "").trim();
    if (htmlLang) return /^zh\b/i.test(htmlLang) ? "zh" : "en";
    const nav = doc?.defaultView?.navigator || (typeof navigator !== "undefined" ? navigator : null);
    const ua = nav?.userAgent || "";
    if (!/jsdom/i.test(ua)) {
      const lang = nav?.language || nav?.languages?.[0] || "";
      if (lang) return /^zh\b/i.test(lang) ? "zh" : "en";
    }
    return "zh";
  }
  var isEn = (doc = app.doc) => localeOf(doc) === "en";
  var t3 = (zh, en2, doc = app.doc) => isEn(doc) ? en2 : zh;
  var tr = (text, doc = app.doc) => isEn(doc) ? EN_STRINGS[text] ?? text : text;
  var EN_STRINGS = {
    // Categories & Filters
    "收藏": "Favorites",
    "最近": "Recent",
    "全部": "All",
    "输入框": "Composer",
    "外观": "Appearance",
    "消息": "Messages",
    "对话": "Chats",
    "隐私": "Privacy",
    "通知": "Notifications",
    "导航": "Navigation",
    "精简": "Declutter",
    "开发": "Developer",
    "已启用": "Enabled",
    "已停用": "Disabled",
    // Settings Modal & Dialog Chrome
    "Ask X 设置": "Ask X Settings",
    "插件": "Plugins",
    "关于": "About",
    "关闭": "Close",
    "取消": "Cancel",
    "重置": "Reset",
    "保存": "Save",
    "完成": "Done",
    "删除": "Delete",
    "设置": "Settings",
    "作者": "Authors",
    "取消收藏": "Unfavorite",
    "置顶": "Pin",
    "取消置顶": "Unpin",
    "搜索插件": "Search plugins",
    "Ask X 运行必需的插件": "Required for Ask X to run",
    "没有匹配的插件。": "No matching plugins.",
    "还没有收藏。点插件上的星标收藏到这里。": "No favorites yet. Click the star on a plugin to add it here.",
    "最近 7 天没有更新的插件。": "No plugins updated in the last 7 days.",
    "这个分类下没有插件。": "No plugins in this category.",
    "开关功能，点调节图标设置插件。改动即时生效。": "Toggle features or click the sliders icon to configure. Changes take effect immediately.",
    "在 X 上划词问 Grok 小窗。每个功能都是一个插件，可单独开关和设置。": "Select text on X to ask Grok in the side drawer. Every feature is an independent plugin.",
    "重置全部设置": "Reset all settings",
    "恢复所有插件的开关和设置为默认值，并清空收藏和置顶？此操作无法撤销。": "Reset all plugin toggles and settings to defaults, and clear favorites and pins? This cannot be undone.",
    "这个插件没有可调的设置。": "This plugin has no configurable settings.",
    "重置设置": "Reset settings",
    // Preset Editor
    "请填写 https:// 图片地址或 data:image/… URL。": "Enter an https:// image URL or data:image/… URL.",
    "这个地址返回的不是图片。": "This URL did not return an image.",
    "图片太大（上限 512 KB）。": "Image is too large (max 512 KB).",
    "图标加载失败，请检查地址是否能打开。": "Failed to load icon. Check that the URL is reachable.",
    "添加图标": "Add icon",
    "已设置（data URL）": "Set (data URL)",
    "已设置（图片地址）": "Set (image URL)",
    "https://… 或 data:image/…": "https://… or data:image/…",
    "图标 URL": "Icon URL",
    "图标": "Icon",
    "支持 https 图片地址或 data:image URL。外站图片会通过脚本管理器下载并缓存。": "Supports https image URLs or data:image URLs. External images are fetched and cached via the userscript manager.",
    "移除图标": "Remove icon",
    "无痕": "Private",
    "自动发送": "Auto-send",
    "还没有快捷提问。": "No quick prompts yet.",
    "添加快捷提问": "Add quick prompt",
    "例如：总结": "e.g. Summarize",
    "名称": "Name",
    "提问模板": "Prompt template",
    "{quote}\n\n你的问题": "{quote}\n\nYour question",
    "快捷提问": "Quick prompts",
    "可选。显示在工具条按钮的名字前面。": "Optional. Shown before the button label on the toolbar.",
    "占位符：{quote} 带 > 的原文、{text} 原文、{url} 推文链接、{author} 作者。": "Placeholders: {quote} quoted text (> ), {text} raw text, {url} post URL, {author} author.",
    "选项": "Options",
    "用 Grok 的 Private Chat 新对话提问。": "Ask in a new Grok Private Chat.",
    "写入后直接发送。适合问题已经写好的提问，例如翻译。": "Send immediately after inserting. Useful for ready-made prompts like Translate.",
    "还没有提示词历史": "No prompt history yet",
    // Settings plugin language option
    "界面语言": "Interface language",
    "默认跟随 X 页面语言自动切换中/英文，也可手动锁定。": "Follows X’s page language automatically, or lock to Chinese or English.",
    "跟随 X（自动）": "Auto (follow X)",
    // Toolbar & Menu Commands
    "问 Grok": "Ask Grok",
    "无痕问 Grok": "Ask Grok privately",
    "追问": "Follow up",
    "问 Grok（当前划词）": "Ask Grok (selection)",
    "无痕问 Grok（当前划词）": "Ask Grok privately (selection)",
    // Plugin Descriptions
    "划词后弹出工具条，点引号把选中文字和推文链接写进 Grok 小窗。其他插件都挂在它上面。": "Shows a floating toolbar on text selection to send the quote and post link into the Grok drawer. Core plugin for all features.",
    "Grok 断开连接（Grok has been disconnected）时，自动点击 X 自带的 Reconnect 按钮重连。支持自定义等待秒数与每分钟重试上限。": "Automatically clicks X’s Reconnect button when Grok disconnects (“Grok has been disconnected”), with configurable delay and per-minute cap.",
    "Grok 回复出错（Something went wrong）时，自动点一次 X 自带的 Retry。每次出错只重试一次，一分钟内最多一次（移植自 void++）。": "Automatically clicks X’s Retry button once when a Grok reply fails (“Something went wrong”), at most once per minute (ported from void++).",
    "Grok 回复里只写了域名的地方（如 pearltrees.com）变成可点击的链接，在新标签页打开。不改动 X 的消息内容（移植自 void++）。": "Turns bare domain names in Grok replies (like pearltrees.com) into clickable links that open in a new tab without mutating X’s DOM (ported from void++).",
    "Grok“回复完成”的页面提示一直显示，直到点 × 或打开小窗；还能显示回复开头的一小段（移植自 void++）。": "Keeps the “Grok reply ready” toast on screen until dismissed or the drawer opens, with an optional reply preview (ported from void++).",
    "调整 Grok 输入框背景的不透明度和模糊程度（移植自 void++）。": "Adjusts the background opacity and backdrop blur of the Grok composer (ported from void++).",
    "把 Grok 空对话的问候语（How can I help you today?）换成你自己的句子，可以每次新对话、定时或点击时轮换（移植自 void++）。": "Replaces Grok’s empty-chat greeting (“How can I help you today?”) with your own phrases, rotating per chat, on a timer, or on click (ported from void++).",
    "调整 Grok 小窗的高度。默认拉满整个右侧边栏，也可以自定义高度或保持 X 默认。": "Adjusts the Grok drawer height. Defaults to full sidebar height, with custom px or X default options.",
    "在 Grok 小窗（或 Grok 全页）里划选回复中的文字，点“追问”把它引用到当前对话的输入框，接着问。": "Select text inside a Grok reply and click “Follow up” to quote it into the current chat composer.",
    "Grok 小窗和 Grok 页面里的滚动条去掉灰色导轨，仅在滚动时显示细圆角滑块，停止滚动后自动隐藏。不影响 X 其他页面的滚动条。": "Replaces Grok’s scrollbars with thin, trackless overlay scrollbars that appear only while scrolling, without affecting other X pages.",
    "Grok 的状态显示在 Grok 按钮上（小窗收起时）：回复中蓝、完成绿、待发送黄、出错红，样式和 Void++ 一致可选（默认 Grok 标志变色）。可选在 X 标签页图标上加状态点（默认关闭，不替换 X 图标）。": "Shows Grok’s status on the collapsed Grok button (blue replying, green done, yellow draft, red error), with optional favicon status dot.",
    "隐藏 Grok 回复下方的“猜你想问”建议问题；默认保留最新一条回复下的。关闭插件时这些问题照常显示（并由 NoSideScroll 自动换行）。": "Hides follow-up suggestion chips under Grok replies (keeping the latest reply’s suggestions by default).",
    "划词工具条上的幽灵按钮：用 Grok 的 Private Chat（无痕）新对话提问。普通提问时会先关掉小窗里残留的无痕。输入框里的“Private”标记默认只显示图标。": "Adds a ghost button on the toolbar to ask in Grok Private Chat, and turns off lingering Private mode on normal asks.",
    "在 Grok 输入框里用 ↑ ↓ 调出以前发过的提问，像终端一样；Esc 恢复草稿，点计数可以搜索和挑选历史（移植自 void++）。": "Cycle through sent prompts in the Grok composer with ↑ / ↓ like a terminal, press Esc to restore draft, or click the counter to search history (ported from void++).",
    "像 grok.com 一样把你发给 Grok 的消息按 Markdown 显示：标题、粗体、斜体、删除线、代码、代码块、列表、链接和分隔线；Grok 回复里漏渲染的 **粗体** 也补上（不改动 X 的消息内容）。": "Renders your sent messages in Markdown (headings, bold, italic, code blocks, lists, links) and fixes unrendered **bold** in Grok replies.",
    "在脚本管理器菜单里加“问 Grok（当前划词）”和“无痕问 Grok（当前划词）”，不用工具条也能提问。": "Adds “Ask Grok (selection)” and “Ask Grok privately (selection)” to the userscript manager menu.",
    "在 Grok 对话右侧加一条消息导航：每条消息一个刻度，正在看的那条高亮；鼠标移上去展开整段对话的目录，点一下跳过去。不在输入时，↑ ↓ 切换消息，Home / End 跳到首尾（移植自 void++ BetterNavigator）。": "Adds a message navigator rail on the right side of Grok chats with hover table of contents and ↑ / ↓ / Home / End shortcuts (ported from void++).",
    "在 Grok 输入框里放 Auto / Fast / Expert 图标按钮（悬停显示名称），一点就切换模型，不用每次打开模型菜单；可选隐藏原菜单按钮（移植自 void++）。": "Adds one-click Auto / Fast / Expert model chips inside the Grok composer, optionally hiding the original model dropdown (ported from void++).",
    "每次提问前先点 Grok 小窗的 New Chat，在新对话里问，不接着旧对话。输入框里没发的草稿会带到新对话。": "Starts a New Chat in the Grok drawer before inserting your question, while preserving any unsent draft.",
    "隐藏 Grok 模型菜单（Auto / Fast / Expert）最下面的 “Go to grok.com” 和它上面的分隔线，其余选项不变。": "Hides “Go to grok.com” and its divider at the bottom of the Grok model menu.",
    "隐藏 Grok 全页（x.com/i/grok）右上角的“Link accounts”连接提示：空对话时的按钮和对话里的链条图标。": "Hides the “Link accounts” prompt button and link icon on x.com/i/grok.",
    "打开 Grok 时 X 弹出的“One Grok, everywhere”关联/合并账号提示（Agree and continue / Not now、Continue / Keep accounts separate 及错误页），自动跳过并回到目标页，不会点同意。": "Automatically dismisses X’s “One Grok, everywhere” account-linking prompts without agreeing.",
    "Grok 回复下面的建议问题太长时会把小窗撑宽、出现横向滚动条。这个插件让建议问题自动换行，Grok 对话区不再横向滚动；代码块仍可左右滚动。": "Wraps long follow-up chips so Grok conversations never overflow horizontally, while keeping code blocks scrollable.",
    "隐藏 Grok 输入框下面那排功能提示按钮（Create Videos、Create Images、Edit Image、Latest News 等），小窗和 Grok 全页都生效。": "Hides the suggestion buttons below the Grok composer (Create Videos, Create Images, Edit Image, Latest News, etc.).",
    "隐藏 Grok 输入框里的语音模式按钮（输入框为空时那个圆形声波按钮）。输入文字后出现的发送按钮不受影响。": "Hides the voice mode button inside the empty Grok composer without affecting the send button.",
    "接管帖子上 X 自带的 Grok 按钮：点一下用你自己的提示词（默认“解释一下”）问 Grok 这条帖子，而不是 X 固定的问法；悬停提示也可以自定义；可选自动发送、无痕。": "Takes over X’s native Grok button on posts to ask with your own prompt, tooltip, auto-send, and Private Chat options.",
    "把 X 新 UI 里帖子底部的 Grok 按钮移回原来的位置：帖子右上角三个点（···）按钮的左侧。": "Moves the post Grok button from X’s bottom action bar back to its classic spot to the left of the top-right More (···) button.",
    "Grok 里的消息文字改用和 X 帖子一样的字号与行距（15px / 20px），不再有过大的行距和段距，列表的项距和缩进也随之收紧；小窗和 Grok 全页都生效，全页可单独关闭。": "Matches Grok message typography to X posts (15px / 20px) with tighter spacing and list indentation.",
    "在划词工具条上加“解释”“翻译”这类一键提问按钮，每个按钮有自己的图标和提问模板。": "Adds one-click preset buttons (like Explain and Translate) with custom icons and prompt templates to the selection toolbar.",
    "自定义写进 Grok 的引用格式。关闭时用默认格式“来源：链接 + > 原文”。": "Customizes the quote format inserted into Grok. Uses the default link + > quote format when off.",
    "Grok 回复结束时提醒你：提示音、系统通知，小窗收起时还有页面提示（移植自 void++）。": "Notifies you when Grok finishes replying via sound, system notification, and in-page toast when the drawer is collapsed (ported from void++).",
    "Ask X 的设置界面：插件列表、开关和各插件的设置。可从脚本管理器菜单“Ask X 设置”或 Grok 历史记录按钮左侧的设置图标打开。": "Ask X settings modal: manage plugins, toggles, and options from the userscript menu or the gear icon next to Grok Chat History.",
    "Grok 小窗收起时，在小窗按钮右上角用圆点显示状态：蓝点闪动表示正在回复，绿点表示有新回复，红点表示出错。GrokState 的“Grok 按钮变色”开启时不显示，两者只用其一。": "Shows a corner status dot on the collapsed Grok button (blue replying, green ready, red error) when GrokState button tinting is off.",
    "在页面底部提示结果：写入了哪种对话、无痕是否生效、出了什么错。": "Shows bottom-of-page status toasts for where a prompt was written, Private Chat status, and errors.",
    "给你自己发给 Grok 的消息里以 > 开头的引用行加上左侧竖线，可选斜体和引号（移植自 void++）。": "Styles > quote lines in your sent Grok messages with a left accent bar, optional italics, and decorative quotation marks (ported from void++).",
    // Plugin Setting Labels, Descriptions & Select Options
    "等待秒数": "Delay (seconds)",
    "断连后等几秒再自动点击 Reconnect。": "Seconds to wait after disconnect before clicking Reconnect.",
    "每分钟最多重连次数": "Max reconnects per minute",
    "1 分钟内最多自动重连几次，避免网络彻底断开时死循环。": "Maximum automatic reconnect attempts per minute to avoid loops when offline.",
    "出错后等几秒再自动重试。": "Seconds to wait after an error before retrying.",
    "已访问链接变色": "Color visited links",
    "点过的域名链接改用紫色显示（移植自 void++）。": "Display clicked domain links in purple (ported from void++).",
    "一直显示": "Keep visible",
    "“回复完成”提示不自动消失，点 × 或打开 Grok 小窗才关闭。": "Keep the “reply ready” toast until dismissed or the drawer opens.",
    "显示秒数": "Duration (seconds)",
    "关闭“一直显示”时，提示停留的秒数。": "How many seconds the toast stays when “Keep visible” is off.",
    "回复预览": "Reply preview",
    "在提示里显示回复开头的一小段（X 收起小窗时会卸掉对话内容，读不到时只显示标题）。": "Show a short snippet of the reply in the toast when available.",
    "不透明度": "Opacity",
    "输入框背景的不透明度，100 为完全不透明。": "Composer background opacity (100 = fully opaque).",
    "背景模糊（px）": "Backdrop blur (px)",
    "不透明度低于 100 时，模糊输入框后面的内容。": "Blurs content behind the composer when opacity is below 100.",
    "问候语": "Greetings",
    "每行一句。留空则保留 Grok 自己的问候语。": "One phrase per line. Leave blank to keep Grok’s default greeting.",
    "切换时机": "Rotation mode",
    "什么时候换下一句。": "When to switch to the next phrase.",
    "每次新对话": "Every new chat",
    "定时切换": "On an interval",
    "点击问候语": "On click",
    "顺序": "Order",
    "按列表顺序还是随机挑一句。": "Cycle sequentially or pick randomly.",
    "随机": "Random",
    "切换间隔（秒）": "Interval (seconds)",
    "“定时切换”时每隔多少秒换一句。": "Seconds between phrases in interval mode.",
    "替换输入框提示": "Replace composer placeholder",
    "同时把输入框里的灰色提示（Ask anything）换成当前这句问候语。": "Also replace the composer placeholder (“Ask anything”) with the current greeting.",
    "弹窗高度": "Drawer height",
    "“完整侧边栏”从窗口顶部一直到底部；“X 默认”不做改动。": "“Full sidebar” spans top to bottom; “X default” leaves height untouched.",
    "完整侧边栏": "Full sidebar",
    "自定义": "Custom",
    "X 默认": "X default",
    "自定义高度（px）": "Custom height (px)",
    "选“自定义”时使用；超过窗口时自动缩到窗口高度。": "Used in Custom mode; clamped to viewport height.",
    "追问模板": "Follow-up template",
    "占位符：{text} 原文、{quote} 每行加 > 的原文。写在输入框已有内容的后面。": "Placeholders: {text} raw text, {quote} > quoted text. Appended to the composer.",
    "粗细": "Style",
    "“细”仅在滚动时显示细滚动条；“隐藏”始终不显示滚动条，仍可用滚轮和触控板滚动。": "“Thin” shows slim scrollbars only while scrolling; “Hidden” hides them completely.",
    "细": "Thin",
    "隐藏": "Hidden",
    "Grok 按钮样式": "Grok button style",
    "小窗收起后 Grok 按钮怎样显示状态（回复中蓝、完成绿、待发送黄、出错红），样式和 Void++ 一致，只用其中一种。选“不显示”时由 StatusBadge 的角标圆点接管。": "How the collapsed Grok button shows status (blue replying, green done, yellow draft, red error). Select “None” to let StatusBadge take over.",
    "Grok 标志变色": "Tint Grok icon",
    "背景变色": "Tint background",
    "彩色圆点": "Color dot",
    "徽标 + 符号": "Badge + symbol",
    "只用表情": "Emoji only",
    "不显示": "None",
    "标签页图标显示状态": "Show status on tab favicon",
    "在 X 自己的图标右下角加一个彩色状态点。空闲时恢复 X 原图标。": "Adds a colored status dot to X’s favicon; restores the original icon when idle.",
    "标签页图标样式": "Favicon status style",
    "状态点的样式。": "Style of the favicon status indicator.",
    "保留最新消息的猜你想问": "Keep suggestions on latest reply",
    "只隐藏较早回复下的建议问题，最新一条回复下的照常显示。": "Only hide follow-up suggestions on older replies, keeping the newest one.",
    "按钮图标": "Button icon",
    "划词工具条上无痕按钮用哪个图标。": "Icon used for the Private Chat button on the toolbar.",
    "X 原生": "X native",
    "输入框无痕标记只显示图标": "Icon-only Private badge in composer",
    "Private Chat 时，Grok 输入框里的“Private”标记只留幽灵图标，悬停显示文字。关闭则保留文字。": "In Private Chat, show only the ghost icon in the composer badge (label on hover).",
    "最多保存条数": "Max saved entries",
    "超出后丢掉最早的。": "Oldest entries are dropped when exceeded.",
    "只记录提示词": "Prompts only",
    "去掉引用的原文（> 开头的行）、来源链接等 Ask X 写进去的内容，只保存你自己写的提示词。只有引用、没写提示词时不记录。": "Strip > quote lines and source URLs added by Ask X, saving only your own prompt.",
    "无痕对话不记录": "Skip Private Chats",
    "在 Private Chat 里发的内容不存进历史。": "Do not record prompts sent in Private Chat.",
    "历史记录": "History",
    "保存在本机的脚本管理器里。可以搜索、复制和删除。": "Stored locally in your userscript manager. Search, copy, or delete entries.",
    "包含 Grok 的回复": "Include Grok replies",
    "导航里同时列出 Grok 的回复，而不只是你的消息。": "List Grok’s replies in the navigator as well as your own messages.",
    "跳转效果": "Jump highlight",
    "跳到某条消息后是否高亮它。": "Highlight the target message after jumping to it.",
    "高亮边框": "Highlight border",
    "无": "None",
    "显示 Auto": "Show Auto",
    "固定显示 Auto 按钮。": "Always show the Auto button.",
    "显示 Fast": "Show Fast",
    "固定显示 Fast 按钮。": "Always show the Fast button.",
    "显示 Expert": "Show Expert",
    "固定显示 Expert 按钮。": "Always show the Expert button.",
    "隐藏原模型菜单按钮": "Hide native model button",
    "用快捷按钮替代输入框右侧 X 原来的模型菜单按钮（小窗里放不下两者时更整齐）。": "Replace X’s native model dropdown button with the quick chips.",
    "提示词": "Prompt",
    "跟在帖子链接后面的问题，比如“用中文解释一下”。帖子像 X 原生按钮一样以链接附上，不粘贴正文。": "Question appended after the post URL (e.g. “Explain this”). Attaches the post by URL just like X’s native button.",
    "悬停提示": "Hover tooltip",
    "鼠标停在按钮上时显示的文字，代替 X 的 “Explain this post”。留空则显示提示词。": "Tooltip shown on hover instead of “Explain this post”. Defaults to your prompt when blank.",
    "写入后直接发送，像 X 原来的按钮一样。关闭则只写入输入框。": "Send immediately like X’s native button. Turn off to only fill the composer.",
    "用无痕对话": "Use Private Chat",
    "在 Grok 的 Private Chat 里提问。": "Ask inside Grok Private Chat.",
    "Grok 全页也生效": "Also apply on /i/grok",
    "在 x.com/i/grok 全页里同样使用帖子字号和行距。关闭则只影响小窗。": "Apply post typography on the full x.com/i/grok page as well as the drawer.",
    "划词工具条上额外的按钮。点一条可以编辑它的名称、图标、提问模板和选项。": "Extra buttons on the selection toolbar. Click an item to edit its name, icon, template, and options.",
    "显示文字": "Show labels",
    "按钮上除了图标再显示名称。关闭时只显示图标，悬停可看名称；没有图标的按钮仍显示文字。": "Show button labels alongside icons. When off, icon buttons show tooltips on hover.",
    "引用模板": "Quote template",
    "占位符：{text} 原文、{quote} 每行加 > 的原文、{url} 推文链接、{author} 作者。整行占位符都为空时，该行连同其后一个空行一起省略。": "Placeholders: {text} raw text, {quote} > quoted text, {url} post URL, {author} author. Empty lines are omitted automatically.",
    "提示音": "Sound",
    "回复结束时播放提示音。": "Play a sound when a reply finishes.",
    "自定义提示音": "Custom sound URL",
    "音频地址（https 或 data URL）。留空使用内置提示音。": "Audio URL (https or data URL). Leave blank for the built-in chime.",
    "试听": "Preview",
    "播放一次当前的提示音。": "Play the current notification sound once.",
    "系统通知": "System notification",
    "回复结束时弹出系统通知，点通知回到 X 并展开 Grok 小窗。": "Show a desktop notification when a reply finishes; clicking it focuses X and opens Grok.",
    "页面提示": "In-page toast",
    "只在 Grok 小窗收起时，在页面底部提示“Grok 回复完成”，点一下展开小窗；小窗开着时不提示。": "Show a bottom toast when Grok finishes while the drawer is collapsed.",
    "仅在看不到回复时提醒": "Only notify when away",
    "标签页在后台或小窗已收起时才响铃和弹通知。": "Only play sound and notify when the tab is hidden or the drawer is collapsed.",
    "回复中": "Replying",
    "Grok 正在回复时显示闪动的蓝点。": "Show a pulsing blue dot while Grok is replying.",
    "有新回复": "New reply",
    "回复完成后显示绿点，直到你展开小窗。": "Show a green dot when a reply finishes until you open the drawer.",
    "出错": "Error",
    "回复失败时显示红点。": "Show a red dot when a reply fails.",
    "小窗开着时不提示成功": "Quiet when drawer is open",
    "内容已经写进你眼前的 Grok 小窗时，不再弹“已写入/已发送”；出错、无痕切换失败、自动发送失败照样提示。": "Skip success toasts when Grok is already open on screen; errors and warnings still appear.",
    "斜体": "Italic",
    "引用行用斜体显示。": "Render quoted lines in italics.",
    "引号": "Quotation marks",
    "在引用行前后加上装饰性的引号。": "Add decorative quotation marks around quoted lines.",
    // Input History UI
    "浏览输入历史": "Browse input history",
    "输入历史": "Input history",
    "搜索历史": "Search history",
    "清空历史": "Clear history",
    "清空输入历史": "Clear input history",
    "删除所有保存的提问？此操作无法撤销。": "Delete all saved prompts? This cannot be undone.",
    "清空": "Clear",
    "没有匹配的记录。": "No matching entries.",
    "还没有保存的提问。": "No saved prompts yet.",
    "展开 / 收起": "Expand / collapse",
    "使用": "Use",
    "复制": "Copy",
    "点一条展开全文，点“使用”放回输入框。": "Click an entry to expand, or click “Use” to insert it into the composer.",
    // Navigator, ModelChips, StatusBadge, Notifications, Toasts
    "消息导航": "Message navigator",
    "（无文字）": "(No text)",
    "Grok 模型": "Grok model",
    "Grok 正在回复": "Grok is replying",
    "Grok 回复完成": "Grok reply ready",
    "Grok 回复失败": "Grok reply failed",
    "Grok 回复完成，点这里查看。": "Grok finished replying. Click to view.",
    "回复完成。": "Reply finished.",
    "Grok 回复出错，已自动重试一次。": "Grok reply failed. Automatically retried once.",
    "Grok 连接已断开，已自动重新连接。": "Grok disconnected. Automatically reconnected.",
    "没有可用的划词。": "No selected text available.",
    "这个页面没有 Grok 小窗（Grok 全页里请直接输入）。": "No Grok drawer on this page (type directly on /i/grok).",
    "Grok 小窗没能展开，请稍后再试。": "Grok drawer did not open in time. Please try again.",
    "找不到 Grok 输入框。": "Could not find the Grok composer.",
    "无法写入 Grok 输入框。": "Could not write to the Grok composer.",
    "发送到 Grok 失败。": "Failed to send to Grok."
  };

  // src/icons.js
  var svg = (body) => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  var ICONS = {
    quote: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="currentColor"><path d="M4 6h6.5v6.2c0 3.6-1.9 5.8-5.6 6.6l-.9-1.9c2.1-.6 3.2-1.9 3.3-3.9H4z"/><path d="M13.5 6H20v6.2c0 3.6-1.9 5.8-5.6 6.6l-.9-1.9c2.1-.6 3.2-1.9 3.3-3.9h-3.3z"/></svg>',
    ghost: svg('<path d="M5 20V10a7 7 0 0 1 14 0v10l-2.4-1.6L14.3 20 12 18.4 9.7 20l-2.3-1.6z"/><circle cx="9.5" cy="10.5" r=".6" fill="currentColor"/><circle cx="14.5" cy="10.5" r=".6" fill="currentColor"/>'),
    // X's own Private Chat ghost (from the Grok drawer header), without its
    // masks so the ids never clash with X's copy on the page.
    ghostNative: '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><ellipse cx="8.334" cy="8.541" rx="1.042" ry="1.458" fill="currentColor"/><ellipse cx="11.667" cy="8.541" rx="1.042" ry="1.458" fill="currentColor"/><path d="M10 3.333c-6.667 0-3.27 5.601-7.5 7.5 0 1.374 1.17 1.25 1.608 2.308.367.886-.545 2.658-.775 3.525h3.334L10 17.5l3.333-.834h3.334c-.315-1.066-.993-2.38-.771-3.521.227-1.172 1.604-.86 1.604-2.312-4.23-1.899-.833-7.5-7.5-7.5z" fill="none" stroke="currentColor" stroke-width="1.333" stroke-linejoin="round"/></svg>',
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    chevron: svg('<path d="M6 9l6 6 6-6"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    trash: svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
    newChat: svg('<path d="M12 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M18 15v6M15 18h6"/>'),
    textQuote: svg('<path d="M17 6H3M21 12H8M21 18H8M3 12v6"/>'),
    zap: svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    bell: svg('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>'),
    command: svg('<path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/>'),
    settings: svg('<path d="M20 7h-9M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>'),
    plug: svg('<path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>'),
    info: svg('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),
    star: svg('<path d="M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2 2 0 0 0 1.6 1.2l5.2.7a.5.5 0 0 1 .3.9l-3.8 3.7a2 2 0 0 0-.6 1.9l.9 5.1a.5.5 0 0 1-.8.6l-4.6-2.5a2 2 0 0 0-2 0L5.4 21a.5.5 0 0 1-.8-.6l.9-5.1a2 2 0 0 0-.6-1.9L1.2 9.8a.5.5 0 0 1 .3-.9l5.2-.7a2 2 0 0 0 1.6-1.2z"/>'),
    pin: svg('<path d="M12 17v5M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>'),
    eyeOff: svg('<path d="M10.7 5.1A10.8 10.8 0 0 1 12 5c7 0 10 7 10 7a13.2 13.2 0 0 1-1.7 2.7M6.6 6.6A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2M2 2l20 20"/>'),
    userQuotes: svg('<path d="M21 6H8"/><path d="M21 12H8"/><path d="M3 6v6"/><path d="M21 18H3"/>'),
    greeting: svg('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>'),
    markdown: svg('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 15V9l3 3 3-3v6M15 12l2 3 2-3M17 9v6"/>'),
    height: svg('<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>'),
    bellRing: svg('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0M4 2C2.8 3.7 2 5.7 2 8M22 8c0-2.3-.8-4.3-2-6"/>'),
    badge: svg('<rect x="3" y="6" width="15" height="15" rx="3"/><circle cx="18" cy="6" r="3" fill="currentColor"/>'),
    blend: svg('<circle cx="9" cy="9" r="7"/><circle cx="15" cy="15" r="7"/>'),
    followUp: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>'),
    navigator: svg('<path d="M15 12h-5M15 8h-5M19 17V5a2 2 0 0 0-2-2H4M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"/>'),
    history: svg('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>'),
    copy: svg('<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
    cornerDownLeft: svg('<path d="M9 10 4 15l5 5"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/>'),
    scrollbar: svg('<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M15 7v5"/>'),
    wrap: svg('<path d="M3 6h18M3 12h15a3 3 0 1 1 0 6h-4"/><path d="m16 16-2 2 2 2M3 18h7"/>'),
    tabIcon: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><circle cx="17" cy="15" r="2" fill="currentColor"/>'),
    micOff: svg('<path d="M12 19v3M15 9.3V5a3 3 0 0 0-5.7-1.3M9 9v3a3 3 0 0 0 5.1 2.1M19 10v2a7 7 0 0 1-.3 2M5 10v2a7 7 0 0 0 11.8 5.1M2 2l20 20"/>'),
    linkOff: svg('<path d="M9 17H7A5 5 0 0 1 7 7M15 7h2a5 5 0 0 1 4 8M8 12h4M2 2l20 20"/>'),
    retry: svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
    reconnect: svg('<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>'),
    link: svg('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
    type: svg('<path d="M4 7V4h16v3M9 20h6M12 4v16"/>'),
    arrowUpRight: svg('<path d="M7 17 17 7"/><path d="M7 7h10v10"/>'),
    sliders: svg('<path d="M14 17H5M19 7h-9"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>')
  };
  ICONS.starFilled = ICONS.star.replace('fill="none"', 'fill="currentColor"');
  ICONS.pinFilled = ICONS.pin.replace('fill="none"', 'fill="currentColor"');

  // src/meta-info.js
  var META = { name: "Ask X", version: "2.1.0", release: "20261219" };

  // src/ui/dom.js
  function el(doc, tag, attrs = {}, children = []) {
    const node2 = doc.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key === "text") node2.textContent = value;
      else if (key === "html") node2.innerHTML = value;
      else if (key.startsWith("on")) node2.addEventListener(key.slice(2), value);
      else if (value !== false && value != null) node2.setAttribute(key, value === true ? "" : value);
    }
    for (const child of children) if (child) node2.appendChild(child);
    return node2;
  }

  // src/ui/controls.js
  function createSwitch(doc, checked, onChange, { label: label3, disabled } = {}) {
    const sw = el(doc, "button", { type: "button", role: "switch", class: "askx-switch", "aria-label": label3 || null, disabled: Boolean(disabled) }, [
      el(doc, "span", { class: "askx-switch-thumb" })
    ]);
    const set = (value) => {
      sw.setAttribute("aria-checked", String(value));
      sw.dataset.state = value ? "checked" : "unchecked";
    };
    set(Boolean(checked));
    sw.addEventListener("click", (event) => {
      event.stopPropagation();
      if (sw.disabled) return;
      const next = sw.getAttribute("aria-checked") !== "true";
      set(next);
      onChange(next);
    });
    return sw;
  }
  function createSelect(doc, options, value, onChange, layer, { className = "" } = {}) {
    const text = el(doc, "span", { class: "askx-select-value" });
    const trigger = el(doc, "button", { type: "button", role: "combobox", class: `askx-select ${className}`.trim(), "aria-expanded": "false", "aria-haspopup": "listbox" }, [
      text,
      el(doc, "span", { class: "askx-select-chevron", html: ICONS.chevron })
    ]);
    const setValue = (v3) => {
      trigger.dataset.value = String(v3);
      text.textContent = (options.find((o3) => String(o3.value) === String(v3)) || options[0]).label;
    };
    setValue(value);
    let menu = null;
    const close = () => {
      menu?.remove();
      menu = null;
      trigger.setAttribute("aria-expanded", "false");
    };
    const open2 = () => {
      menu = el(doc, "div", { role: "listbox", class: "askx-select-content" }, options.map((o3) => {
        const selected = String(o3.value) === trigger.dataset.value;
        return el(doc, "div", {
          role: "option",
          class: "askx-select-item",
          "aria-selected": String(selected),
          "data-state": selected ? "checked" : "unchecked",
          onclick: () => {
            setValue(o3.value);
            close();
            onChange(o3.value);
          }
        }, [el(doc, "span", { text: o3.label }), selected ? el(doc, "span", { class: "askx-select-check", html: ICONS.check }) : null]);
      }));
      layer.appendChild(menu);
      const box = trigger.getBoundingClientRect();
      const view = doc.defaultView;
      menu.style.minWidth = `${Math.max(128, Math.round(box.width))}px`;
      const left = Math.max(8, Math.min(box.left, view.innerWidth - menu.offsetWidth - 8));
      let top = box.bottom + 4;
      if (top + menu.offsetHeight > view.innerHeight - 8) top = Math.max(8, box.top - menu.offsetHeight - 4);
      menu.style.left = `${Math.round(left)}px`;
      menu.style.top = `${Math.round(top)}px`;
      trigger.setAttribute("aria-expanded", "true");
    };
    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      if (menu) close();
      else {
        layer.dispatchEvent(new doc.defaultView.Event("askx-close-popups"));
        open2();
      }
    });
    layer.addEventListener("askx-close-popups", close);
    return trigger;
  }
  function createTextArea(doc, value, onChange, { rows = 4, placeholder = "", label: label3 } = {}) {
    const area = el(doc, "textarea", { rows, spellcheck: "false", placeholder, class: "askx-textarea", "aria-label": label3 || null });
    area.value = value;
    area.addEventListener("change", () => onChange(area));
    return el(doc, "div", { class: "askx-textarea-wrap" }, [area]);
  }
  function createSlider(doc, value, { min, max }, onChange) {
    const wrap2 = el(doc, "div", { class: "askx-slider-row" });
    const rail = el(doc, "div", { class: "askx-slider-rail" }, [el(doc, "div", { class: "askx-slider-fill" }), el(doc, "div", { class: "askx-slider-thumb" })]);
    const input = el(doc, "input", { type: "range", min, max, step: 1, class: "askx-slider" });
    const out = el(doc, "span", { class: "askx-slider-value" });
    const paint6 = (n2) => {
      const pct = max === min ? 100 : (n2 - min) / (max - min) * 100;
      rail.firstChild.style.width = `${pct}%`;
      rail.lastChild.style.left = `${pct}%`;
      out.textContent = String(n2);
    };
    input.value = value;
    paint6(Number(value));
    input.addEventListener("input", () => {
      paint6(Number(input.value));
      onChange(Number(input.value));
    });
    wrap2.append(el(doc, "div", { class: "askx-slider-wrap" }, [rail, input]), out);
    return wrap2;
  }

  // src/ui/gutter.js
  function keepEdges(list2, gutter) {
    const apply5 = () => {
      const bar2 = list2.offsetWidth - list2.clientWidth;
      list2.style.paddingRight = `${Math.max(0, gutter - bar2)}px`;
    };
    apply5();
    const view = list2.ownerDocument.defaultView;
    if (typeof view?.ResizeObserver === "function") {
      const ro = new view.ResizeObserver(apply5);
      ro.observe(list2);
      for (const child of list2.children) ro.observe(child);
    }
    return apply5;
  }

  // src/api/plugins.js
  var OptionType = Object.freeze({
    STRING: "string",
    NUMBER: "number",
    BOOLEAN: "boolean",
    SELECT: "select",
    SLIDER: "slider",
    COMPONENT: "component"
  });
  var STORAGE_KEY = "askx.settings.v2";
  var clone = (value) => value === void 0 ? void 0 : JSON.parse(JSON.stringify(value));
  function defaultStorage() {
    if (typeof GM_getValue === "function" && typeof GM_setValue === "function") {
      return { read: (key) => GM_getValue(key, null), write: (key, value) => GM_setValue(key, value) };
    }
    return {
      read: (key) => {
        try {
          return JSON.parse(globalThis.localStorage.getItem(key));
        } catch {
          return null;
        }
      },
      write: (key, value) => {
        try {
          globalThis.localStorage.setItem(key, JSON.stringify(value));
        } catch {
        }
      }
    };
  }
  function coerce(def, value) {
    switch (def.type) {
      case OptionType.BOOLEAN:
        return typeof value === "boolean" ? value : void 0;
      case OptionType.SELECT:
        return def.options.some((o3) => o3.value === value) ? value : void 0;
      case OptionType.NUMBER:
      case OptionType.SLIDER: {
        const n2 = Math.round(Number(value));
        if (!Number.isFinite(n2)) return void 0;
        return Math.min(def.max ?? Infinity, Math.max(def.min ?? -Infinity, n2));
      }
      case OptionType.STRING:
        return typeof value === "string" && (def.allowEmpty || value.trim()) ? value : void 0;
      case OptionType.COMPONENT:
        return def.validate ? def.validate(value) : value;
      default:
        return void 0;
    }
  }
  function definePluginSettings(def) {
    const settings26 = {
      def,
      pluginName: "",
      manager: null,
      get(key) {
        const saved = settings26.manager?.pluginData(settings26.pluginName)?.[key];
        const value = saved === void 0 ? void 0 : coerce(def[key], saved);
        return value === void 0 ? clone(def[key].default) : value;
      },
      set(key, value) {
        const next = coerce(def[key], value);
        settings26.manager?.mergePluginData(settings26.pluginName, { [key]: next === void 0 ? clone(def[key].default) : next });
      },
      reset() {
        settings26.manager?.resetPluginData(settings26.pluginName, Object.keys(def).filter((k4) => !def[k4].keepOnReset));
      }
    };
    settings26.store = new Proxy({}, {
      get: (_3, key) => typeof key === "string" && key in def ? settings26.get(key) : void 0,
      set: (_3, key, value) => {
        settings26.set(key, value);
        return true;
      }
    });
    return settings26;
  }
  function definePlugin(plugin) {
    return { authors: ["0_V"], tags: [], enabledByDefault: false, ...plugin, started: false };
  }
  function createPluginManager(storage = defaultStorage()) {
    let data = null;
    try {
      data = storage.read(STORAGE_KEY);
    } catch {
    }
    if (!data || typeof data !== "object") data = {};
    data.plugins ??= {};
    data.starred ??= [];
    data.pinned ??= [];
    const plugins2 = {};
    const order = [];
    const listeners11 = /* @__PURE__ */ new Set();
    const save2 = () => {
      try {
        storage.write(STORAGE_KEY, clone(data));
      } catch {
      }
      for (const fn2 of listeners11) fn2();
    };
    const manager = {
      plugins: plugins2,
      data,
      order,
      register(plugin) {
        plugins2[plugin.name] = plugin;
        order.push(plugin.name);
        if (plugin.settings) {
          plugin.settings.pluginName = plugin.name;
          plugin.settings.manager = manager;
        }
        return plugin;
      },
      pluginData: (name) => data.plugins[name],
      mergePluginData(name, patch) {
        data.plugins[name] = { ...data.plugins[name] || {}, ...patch };
        save2();
        const plugin = plugins2[name];
        if (plugin?.started && Object.keys(patch).some((k4) => k4 !== "enabled")) {
          try {
            plugin.onSettingsChange?.();
          } catch (error) {
            console.error("[Ask X]", name, error);
          }
        }
      },
      resetPluginData(name, keys) {
        const current4 = data.plugins[name];
        if (!current4) return;
        for (const key of keys) delete current4[key];
        save2();
        if (plugins2[name]?.started) plugins2[name].onSettingsChange?.();
      },
      isEnabled(name) {
        const plugin = plugins2[name];
        if (!plugin) return false;
        if (plugin.required) return true;
        return data.plugins[name]?.enabled ?? plugin.enabledByDefault;
      },
      start(plugin) {
        if (plugin.started) return true;
        try {
          plugin.start?.();
          plugin.started = true;
        } catch (error) {
          console.error("[Ask X] failed to start", plugin.name, error);
        }
        return plugin.started;
      },
      stop(plugin) {
        if (!plugin.started) return;
        try {
          plugin.stop?.();
        } catch (error) {
          console.error("[Ask X] failed to stop", plugin.name, error);
        }
        plugin.started = false;
      },
      startAll() {
        for (const name of order) if (manager.isEnabled(name)) manager.start(plugins2[name]);
      },
      toggle(name) {
        const plugin = plugins2[name];
        if (!plugin || plugin.required) return false;
        const next = !manager.isEnabled(name);
        data.plugins[name] = { ...data.plugins[name] || {}, enabled: next };
        if (next) manager.start(plugin);
        else manager.stop(plugin);
        save2();
        return next;
      },
      enabledPlugins: () => order.map((n2) => plugins2[n2]).filter((p3) => manager.isEnabled(p3.name)),
      isStarred: (name) => data.starred.includes(name),
      isPinned: (name) => data.pinned.includes(name),
      toggleStar(name) {
        data.starred = manager.isStarred(name) ? data.starred.filter((n2) => n2 !== name) : [...data.starred, name];
        save2();
      },
      togglePin(name) {
        data.pinned = manager.isPinned(name) ? data.pinned.filter((n2) => n2 !== name) : [...data.pinned, name];
        save2();
      },
      // Drops saved data for plugins that no longer exist (e.g. a removed one).
      pruneUnknown() {
        const known = (name) => Boolean(plugins2[name]);
        const stale = Object.keys(data.plugins).filter((name) => !known(name));
        const starred = data.starred.filter(known);
        const pinned = data.pinned.filter(known);
        const staleKeys = [];
        for (const [name, saved] of Object.entries(data.plugins)) {
          if (!known(name)) continue;
          const def = plugins2[name].settings?.def || {};
          for (const key of Object.keys(saved)) if (key !== "enabled" && !(key in def)) staleKeys.push([name, key]);
        }
        if (!stale.length && !staleKeys.length && starred.length === data.starred.length && pinned.length === data.pinned.length) return false;
        for (const name of stale) delete data.plugins[name];
        for (const [name, key] of staleKeys) delete data.plugins[name][key];
        data.starred = starred;
        data.pinned = pinned;
        save2();
        return true;
      },
      resetAll() {
        for (const name of order) {
          const plugin = plugins2[name];
          const was = manager.isEnabled(name);
          delete data.plugins[name];
          const now2 = manager.isEnabled(name);
          if (was && !now2) manager.stop(plugin);
          if (!was && now2) manager.start(plugin);
          if (plugin.started) plugin.onSettingsChange?.();
        }
        data.starred = [];
        data.pinned = [];
        save2();
      },
      subscribe(fn2) {
        listeners11.add(fn2);
        return () => listeners11.delete(fn2);
      }
    };
    return manager;
  }

  // src/iconLoader.js
  var CACHE_KEY = "askx.iconCache.v1";
  var MAX_BYTES = 512 * 1024;
  var MAX_ENTRIES = 40;
  var memory = /* @__PURE__ */ new Map();
  var HTTP = /^https?:\/\/[^\s]+$/i;
  var DATA = /^data:image\/[a-z0-9.+-]+(?:;[a-z0-9=.+-]+)*,/i;
  function iconUrlKind(value) {
    const v3 = String(value || "").trim();
    if (!v3) return "empty";
    if (DATA.test(v3)) return "data";
    if (HTTP.test(v3)) return "http";
    return "invalid";
  }
  function isTintable(dataUrl) {
    if (!/^data:image\/svg\+xml/i.test(dataUrl)) return false;
    try {
      const body = dataUrl.includes(";base64,") ? atob(dataUrl.split(",")[1]) : decodeURIComponent(dataUrl.slice(dataUrl.indexOf(",") + 1));
      return body.includes("currentColor");
    } catch {
      return false;
    }
  }
  function readCache() {
    try {
      return typeof GM_getValue === "function" ? GM_getValue(CACHE_KEY, {}) || {} : {};
    } catch {
      return {};
    }
  }
  function writeCache(url, dataUrl) {
    if (typeof GM_setValue !== "function") return;
    try {
      const cache2 = readCache();
      delete cache2[url];
      cache2[url] = dataUrl;
      const keys = Object.keys(cache2);
      for (const key of keys.slice(0, Math.max(0, keys.length - MAX_ENTRIES))) delete cache2[key];
      GM_setValue(CACHE_KEY, cache2);
    } catch {
    }
  }
  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("read-failed"));
      reader.readAsDataURL(blob);
    });
  }
  function download(url) {
    if (typeof GM_xmlhttpRequest === "function") {
      return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({
          method: "GET",
          url,
          responseType: "blob",
          timeout: 15e3,
          anonymous: true,
          onload: (res) => res.status >= 200 && res.status < 300 && res.response ? resolve(res.response) : reject(new Error(`http-${res.status}`)),
          onerror: () => reject(new Error("network")),
          ontimeout: () => reject(new Error("timeout"))
        });
      });
    }
    return fetch(url, { mode: "cors", credentials: "omit" }).then((res) => {
      if (!res.ok) throw new Error(`http-${res.status}`);
      return res.blob();
    });
  }
  function decodes(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => img.naturalWidth || img.width ? resolve() : reject(new Error("empty"));
      img.onerror = () => reject(new Error("decode"));
      img.src = dataUrl;
    });
  }
  async function resolveIcon(value) {
    const url = String(value || "").trim();
    const kind2 = iconUrlKind(url);
    if (kind2 === "empty") return "";
    if (kind2 === "invalid") throw new Error("invalid");
    if (memory.has(url)) return memory.get(url);
    const job = (async () => {
      let dataUrl = kind2 === "data" ? url : readCache()[url];
      if (!dataUrl) {
        const blob = await download(url);
        if (blob.size > MAX_BYTES) throw new Error("too-large");
        if (blob.type && !/^image\//i.test(blob.type)) throw new Error("not-image");
        dataUrl = await blobToDataUrl(blob);
        if (!/^data:image\//i.test(dataUrl)) dataUrl = dataUrl.replace(/^data:[^;,]*/, "data:image/png");
        await decodes(dataUrl);
        writeCache(url, dataUrl);
      } else {
        await decodes(dataUrl);
      }
      return dataUrl;
    })();
    memory.set(url, job);
    job.catch(() => memory.delete(url));
    return job;
  }
  function paintIcon(holder, value) {
    holder.textContent = "";
    holder.style.removeProperty("-webkit-mask-image");
    holder.style.removeProperty("mask-image");
    holder.classList.remove("askx-icon-mask");
    const kind2 = iconUrlKind(value);
    if (kind2 === "empty") {
      holder.dataset.state = "empty";
      return Promise.resolve("empty");
    }
    holder.dataset.state = "loading";
    const token = Symbol("paint");
    holder._askxPaint = token;
    return resolveIcon(value).then((dataUrl) => {
      if (holder._askxPaint !== token) return "stale";
      if (isTintable(dataUrl)) {
        holder.classList.add("askx-icon-mask");
        const css5 = `url("${dataUrl.replace(/"/g, "%22")}")`;
        holder.style.setProperty("-webkit-mask-image", css5);
        holder.style.setProperty("mask-image", css5);
      } else {
        const img = holder.ownerDocument.createElement("img");
        img.alt = "";
        img.src = dataUrl;
        holder.appendChild(img);
      }
      holder.dataset.state = "ok";
      return "ok";
    }, (error) => {
      if (holder._askxPaint !== token) return "stale";
      holder.dataset.state = "error";
      holder.dataset.error = error.message;
      return "error";
    });
  }

  // src/ui/presetEditor.js
  var ICON_ERRORS = {
    invalid: "请填写 https:// 图片地址或 data:image/… URL。",
    "not-image": "这个地址返回的不是图片。",
    "too-large": "图片太大（上限 512 KB）。"
  };
  function iconErrorText(code, doc) {
    if (!code) return "";
    const http = /^http-(\d+)$/.exec(code);
    return ICON_ERRORS[code] ? tr(ICON_ERRORS[code], doc) : http ? t3(`图片地址返回错误（HTTP ${http[1]}），请换一个地址。`, `Image URL returned HTTP ${http[1]}. Try another URL.`, doc) : tr("图标加载失败，请检查地址是否能打开。", doc);
  }
  function iconBox(doc, url, cls) {
    const box = el(doc, "span", { class: cls, "aria-hidden": "true" });
    const holder = el(doc, "span", { class: "askx-icon-holder" });
    box.appendChild(holder);
    const paint6 = (value) => {
      box.dataset.state = iconUrlKind(value) === "empty" ? "empty" : "loading";
      return paintIcon(holder, value).then((state4) => {
        if (state4 !== "stale") box.dataset.state = holder.dataset.state;
        return holder.dataset;
      });
    };
    void paint6(url);
    return { box, paint: paint6 };
  }
  function iconPicker(doc, layer, value, onChange) {
    let current4 = value;
    const preview = iconBox(doc, current4, "askx-icon-preview");
    const trigger = el(doc, "button", { type: "button", class: "askx-icon-trigger", "aria-haspopup": "dialog", "aria-expanded": "false" }, [
      preview.box,
      el(doc, "span", { class: "askx-icon-trigger-text" })
    ]);
    const label3 = () => {
      const kind2 = iconUrlKind(current4);
      trigger.querySelector(".askx-icon-trigger-text").textContent = tr(kind2 === "empty" ? "添加图标" : kind2 === "data" ? "已设置（data URL）" : "已设置（图片地址）", doc);
    };
    label3();
    let pop = null;
    const close = () => {
      pop?.remove();
      pop = null;
      trigger.setAttribute("aria-expanded", "false");
    };
    const open2 = () => {
      const input = el(doc, "input", { class: "askx-input", placeholder: tr("https://… 或 data:image/…", doc), "aria-label": tr("图标 URL", doc), spellcheck: "false" });
      input.value = current4;
      const big = iconBox(doc, current4, "askx-icon-preview askx-icon-preview-lg");
      const error = el(doc, "p", { class: "askx-icon-error", role: "status", hidden: true });
      let timer4 = 0;
      const check4 = () => big.paint(input.value.trim()).then((data) => {
        const bad = data.state === "error";
        input.classList.toggle("askx-input-error", bad);
        error.hidden = !bad;
        error.textContent = bad ? iconErrorText(data.error, doc) : "";
      });
      input.addEventListener("input", () => {
        clearTimeout(timer4);
        timer4 = setTimeout(check4, 350);
      });
      const apply5 = (next) => {
        current4 = next;
        label3();
        void preview.paint(current4);
        onChange(current4);
        close();
      };
      pop = el(doc, "div", { class: "askx-select-content askx-icon-pop", role: "dialog", "aria-label": tr("图标", doc) }, [
        el(doc, "div", { class: "askx-field-label", text: tr("图标 URL", doc) }),
        el(doc, "div", { class: "askx-icon-pop-row" }, [big.box, input]),
        error,
        el(doc, "p", { class: "askx-label-desc", text: tr("支持 https 图片地址或 data:image URL。外站图片会通过脚本管理器下载并缓存。", doc) }),
        el(doc, "div", { class: "askx-icon-pop-actions" }, [
          el(doc, "button", { type: "button", class: "askx-button askx-button-ghost", text: tr("移除图标", doc), onclick: () => apply5("") }),
          el(doc, "button", { type: "button", class: "askx-button askx-button-primary", text: tr("完成", doc), onclick: () => apply5(input.value.trim()) })
        ])
      ]);
      input.addEventListener("keydown", (e3) => {
        if (e3.key === "Enter") {
          e3.preventDefault();
          apply5(input.value.trim());
        }
      });
      layer.appendChild(pop);
      void check4();
      const box = trigger.getBoundingClientRect();
      const view = doc.defaultView;
      let top = box.bottom + 6;
      if (top + pop.offsetHeight > view.innerHeight - 8) top = Math.max(8, box.top - pop.offsetHeight - 6);
      pop.style.left = `${Math.round(Math.max(8, Math.min(box.left, view.innerWidth - pop.offsetWidth - 8)))}px`;
      pop.style.top = `${Math.round(top)}px`;
      trigger.setAttribute("aria-expanded", "true");
    };
    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      if (pop) close();
      else {
        layer.dispatchEvent(new doc.defaultView.Event("askx-close-popups"));
        open2();
      }
    });
    layer.addEventListener("askx-close-popups", close);
    return { element: trigger, get value() {
      return current4;
    } };
  }
  function badge(doc, text) {
    return el(doc, "span", { class: "askx-badge", text });
  }
  function oneLine(template) {
    return String(template || "").replace(/\s+/g, " ").trim();
  }
  function createPresetEditor(doc, settings26, key, layer) {
    const root2 = el(doc, "div", { class: "askx-presets" });
    const setEditing = (on3) => root2.closest(".askx-dialog")?.classList.toggle("askx-dialog-editing", on3);
    function showList() {
      setEditing(false);
      root2.textContent = "";
      const presets = settings26.get(key);
      const list2 = el(doc, "div", { class: "askx-prompt-list", role: "list" });
      presets.forEach((preset, index2) => {
        const remove = el(doc, "button", {
          type: "button",
          class: "askx-card-btn",
          title: tr("删除", doc),
          "aria-label": t3(`删除 ${preset.name}`, `Delete ${preset.name}`, doc),
          html: ICONS.trash,
          onclick: (e3) => {
            e3.stopPropagation();
            const next = settings26.get(key).filter((_3, i3) => i3 !== index2);
            settings26.set(key, next);
            showList();
          }
        });
        const row2 = el(doc, "div", { class: "askx-prompt-row", role: "listitem" }, [
          el(doc, "button", { type: "button", class: "askx-prompt-open", "aria-label": t3(`编辑 ${preset.name}`, `Edit ${preset.name}`, doc), onclick: () => showEditor(index2) }, [
            iconBox(doc, preset.icon, "askx-prompt-icon").box,
            el(doc, "span", { class: "askx-prompt-text" }, [
              el(doc, "span", { class: "askx-prompt-name" }, [
                el(doc, "span", { class: "askx-prompt-name-text", text: preset.name }),
                preset.private ? badge(doc, tr("无痕", doc)) : null,
                preset.autoSend ? badge(doc, tr("自动发送", doc)) : null
              ]),
              el(doc, "span", { class: "askx-prompt-preview", text: oneLine(preset.template) })
            ]),
            el(doc, "span", { class: "askx-prompt-chevron", html: ICONS.chevron })
          ]),
          remove
        ]);
        list2.appendChild(row2);
      });
      if (!presets.length) list2.appendChild(el(doc, "p", { class: "askx-empty askx-empty-sm", text: tr("还没有快捷提问。", doc) }));
      root2.append(list2, el(doc, "button", {
        type: "button",
        class: "askx-button askx-button-secondary askx-add",
        html: `${ICONS.plus}<span>${tr("添加快捷提问", doc)}</span>`,
        onclick: () => showEditor(-1)
      }));
    }
    function showEditor(index2) {
      setEditing(true);
      const presets = settings26.get(key);
      const draft2 = index2 >= 0 ? { ...presets[index2] } : { name: "", icon: "", template: "{quote}\n\n", private: false, autoSend: false };
      root2.textContent = "";
      const name = el(doc, "input", { class: "askx-input", placeholder: tr("例如：总结", doc), maxlength: 12, "aria-label": tr("名称", doc) });
      name.value = draft2.name;
      const picker = iconPicker(doc, layer, draft2.icon || "", (value) => {
        draft2.icon = value;
      });
      const template = createTextArea(doc, draft2.template, () => {
      }, { rows: 5, label: tr("提问模板", doc), placeholder: tr("{quote}\n\n你的问题", doc) });
      const area = template.querySelector("textarea");
      const save2 = el(doc, "button", { type: "button", class: "askx-button askx-button-primary", text: tr("保存", doc) });
      const sync4 = () => {
        save2.disabled = !name.value.trim() || !area.value.trim();
      };
      name.addEventListener("input", sync4);
      area.addEventListener("input", sync4);
      sync4();
      const field3 = (labelText, control, hint) => el(doc, "div", { class: "askx-form-field" }, [
        el(doc, "div", { class: "askx-label-title", text: labelText }),
        control,
        hint ? el(doc, "div", { class: "askx-label-desc", text: hint }) : null
      ]);
      const option = (title, desc, prop) => el(doc, "div", { class: "askx-row" }, [
        el(doc, "div", { class: "askx-label" }, [
          el(doc, "div", { class: "askx-label-title", text: title }),
          el(doc, "div", { class: "askx-label-desc", text: desc })
        ]),
        createSwitch(doc, draft2[prop], (v3) => {
          draft2[prop] = v3;
        }, { label: title })
      ]);
      save2.addEventListener("click", () => {
        const next = { ...draft2, name: name.value.trim(), template: area.value };
        const list2 = settings26.get(key);
        if (index2 >= 0) list2[index2] = next;
        else list2.push(next);
        settings26.set(key, list2);
        showList();
      });
      root2.append(
        el(doc, "button", { type: "button", class: "askx-back", html: `${ICONS.chevron}<span>${tr("快捷提问", doc)}</span>`, onclick: showList }),
        el(doc, "div", { class: "askx-form" }, [
          field3(tr("名称", doc), name),
          field3(tr("图标", doc), picker.element, tr("可选。显示在工具条按钮的名字前面。", doc)),
          field3(tr("提问模板", doc), template, tr("占位符：{quote} 带 > 的原文、{text} 原文、{url} 推文链接、{author} 作者。", doc)),
          el(doc, "div", { class: "askx-form-field" }, [
            el(doc, "div", { class: "askx-label-title", text: tr("选项", doc) }),
            option(tr("无痕", doc), tr("用 Grok 的 Private Chat 新对话提问。", doc), "private"),
            option(tr("自动发送", doc), tr("写入后直接发送。适合问题已经写好的提问，例如翻译。", doc), "autoSend")
          ])
        ]),
        el(doc, "div", { class: "askx-form-actions" }, [
          el(doc, "button", { type: "button", class: "askx-button askx-button-secondary", text: tr("取消", doc), onclick: showList }),
          save2
        ])
      );
    }
    showList();
    return root2;
  }

  // src/ui/pluginDialog.js
  function label(doc, title, description) {
    return el(doc, "div", { class: "askx-label" }, [
      el(doc, "div", { class: "askx-label-title", text: title }),
      description ? el(doc, "div", { class: "askx-label-desc", text: description }) : null
    ]);
  }
  var row = (doc, def, control) => el(doc, "div", { class: "askx-row" }, [label(doc, tr(def.label, doc), def.description ? tr(def.description, doc) : ""), control]);
  var stacked = (doc, def, control) => el(doc, "div", { class: "askx-stacked" }, [label(doc, tr(def.label, doc), def.description ? tr(def.description, doc) : ""), control]);
  function field(doc, settings26, key, def, layer) {
    const value = settings26.get(key);
    const fieldLabel = tr(def.label, doc);
    switch (def.type) {
      case OptionType.BOOLEAN:
        return row(doc, def, createSwitch(doc, value, (v3) => settings26.set(key, v3), { label: fieldLabel }));
      case OptionType.SELECT:
        return row(doc, def, createSelect(doc, def.options.map((o3) => ({ ...o3, label: tr(o3.label, doc) })), value, (v3) => settings26.set(key, v3), layer));
      case OptionType.NUMBER: {
        const input = el(doc, "input", { type: "number", min: def.min, max: def.max, class: "askx-input askx-number", "aria-label": fieldLabel });
        input.value = value;
        input.addEventListener("change", () => {
          settings26.set(key, input.value);
          input.value = settings26.get(key);
        });
        return row(doc, def, input);
      }
      case OptionType.SLIDER:
        return stacked(doc, def, createSlider(doc, value, def, (v3) => settings26.set(key, v3)));
      case OptionType.STRING:
        if (def.multiline) {
          return stacked(doc, def, createTextArea(doc, value, (area) => {
            settings26.set(key, area.value);
            area.value = settings26.get(key);
          }, { label: fieldLabel }));
        }
        {
          const input = el(doc, "input", { type: "text", class: "askx-input", placeholder: def.placeholder ? tr(def.placeholder, doc) : "", spellcheck: "false", "aria-label": fieldLabel });
          input.value = value;
          input.addEventListener("change", () => {
            settings26.set(key, input.value);
            input.value = settings26.get(key);
          });
          return stacked(doc, def, input);
        }
      case OptionType.COMPONENT:
        if (def.component === "presets") return stacked(doc, def, createPresetEditor(doc, settings26, key, layer));
        if (typeof def.component === "function") return (def.stacked ? stacked : row)(doc, def, def.component(doc, layer));
        return null;
      default:
        return null;
    }
  }
  function confirmDialog(doc, layer, { title, description, confirmText, onConfirm }) {
    const close = () => box.remove();
    const box = el(doc, "div", { class: "askx-overlay askx-overlay-nested", "data-askx-modal": "", onmousedown: (e3) => {
      if (e3.target === box) close();
    } }, [
      el(doc, "div", { class: "askx-dialog askx-dialog-sm", role: "alertdialog", "aria-modal": "true", "aria-label": title }, [
        el(doc, "div", { class: "askx-dialog-header" }, [
          el(doc, "h2", { class: "askx-dialog-title", text: title }),
          el(doc, "p", { class: "askx-dialog-desc", text: description })
        ]),
        el(doc, "div", { class: "askx-dialog-footer" }, [
          el(doc, "button", { type: "button", class: "askx-button askx-button-secondary", text: tr("取消", doc), onclick: close }),
          el(doc, "button", { type: "button", class: "askx-button askx-button-danger", text: confirmText, onclick: () => {
            close();
            onConfirm();
          } })
        ])
      ])
    ]);
    layer.appendChild(box);
    return close;
  }
  function openPluginDialog(doc, layer, plugin) {
    const settings26 = plugin.settings;
    const entries3 = settings26 ? Object.entries(settings26.def).filter(([, d3]) => !d3.hidden) : [];
    const list2 = el(doc, "div", { class: "askx-settings-list" });
    const render4 = () => {
      list2.textContent = "";
      if (!entries3.length) list2.appendChild(el(doc, "p", { class: "askx-paragraph", text: tr("这个插件没有可调的设置。", doc) }));
      for (const [key, def] of entries3) {
        const node2 = field(doc, settings26, key, def, layer);
        if (node2) list2.appendChild(node2);
      }
    };
    render4();
    const close = () => box.remove();
    const dialog = el(doc, "div", { class: "askx-dialog", role: "dialog", "aria-modal": "true", "aria-label": plugin.name }, [
      el(doc, "button", { type: "button", class: "askx-icon-btn askx-dialog-close", "aria-label": tr("关闭", doc), title: tr("关闭", doc), html: ICONS.close, onclick: close }),
      el(doc, "div", { class: "askx-dialog-header" }, [
        el(doc, "h2", { class: "askx-dialog-title", text: plugin.name }),
        el(doc, "p", { class: "askx-dialog-desc", text: tr(plugin.description, doc) })
      ]),
      el(doc, "div", { class: "askx-separator", role: "separator" }),
      el(doc, "div", { class: "askx-field" }, [
        el(doc, "div", { class: "askx-field-label", text: tr("作者", doc) }),
        el(doc, "p", { class: "askx-paragraph", text: plugin.authors.join(", ") })
      ]),
      el(doc, "div", { class: "askx-field askx-settings" }, [
        el(doc, "div", { class: "askx-field-label", text: tr("设置", doc) }),
        list2
      ]),
      entries3.length ? el(doc, "div", { class: "askx-dialog-footer" }, [
        el(doc, "button", {
          type: "button",
          class: "askx-button askx-button-ghost",
          text: tr("重置", doc),
          onclick: () => confirmDialog(doc, layer, {
            title: tr("重置设置", doc),
            description: t3(`把 ${plugin.name} 的设置恢复为默认值？此操作无法撤销。`, `Reset ${plugin.name} settings to defaults? This cannot be undone.`, doc),
            confirmText: tr("重置", doc),
            onConfirm: () => {
              settings26.reset();
              render4();
            }
          })
        })
      ]) : null
    ]);
    const box = el(doc, "div", { class: "askx-overlay askx-overlay-nested", "data-askx-modal": "", onmousedown: (e3) => {
      if (e3.target === box) close();
    } }, [dialog]);
    layer.appendChild(box);
    keepEdges(list2, 24);
    return { element: box, close };
  }

  // src/ui/settingsModal.js
  var RECENT_DAYS = 7;
  var DAY_MS = 864e5;
  var CATEGORIES = [
    { id: "favorites", label: "收藏" },
    { id: "recent", label: "最近" },
    { id: "all", label: "全部" },
    { id: "composer", label: "输入框" },
    { id: "appearance", label: "外观" },
    { id: "messages", label: "消息" },
    { id: "chats", label: "对话" },
    { id: "privacy", label: "隐私" },
    { id: "notifications", label: "通知" },
    { id: "navigation", label: "导航" },
    { id: "declutter", label: "精简" },
    { id: "developer", label: "开发" }
  ];
  var FILTERS = [
    { value: "all", label: "全部" },
    { value: "enabled", label: "已启用" },
    { value: "disabled", label: "已停用" }
  ];
  function pluginCard(doc, manager, plugin, onConfig, onChange) {
    const enabled = manager.isEnabled(plugin.name);
    const starred = manager.isStarred(plugin.name);
    const pinned = manager.isPinned(plugin.name);
    const iconButton = (icon2, labelText, cls, onclick) => el(doc, "button", {
      type: "button",
      class: `askx-card-btn ${cls}`,
      title: labelText,
      "aria-label": labelText,
      html: icon2,
      onclick: (e3) => {
        e3.stopPropagation();
        onclick();
      }
    });
    const spacer = () => el(doc, "span", { class: "askx-card-btn askx-card-spacer", "aria-hidden": "true" });
    const controls = [
      iconButton(starred ? ICONS.starFilled : ICONS.star, tr(starred ? "取消收藏" : "收藏", doc), starred ? "askx-active" : "", () => {
        manager.toggleStar(plugin.name);
        onChange();
      }),
      plugin.required ? spacer() : iconButton(pinned ? ICONS.pinFilled : ICONS.pin, tr(pinned ? "取消置顶" : "置顶", doc), pinned ? "askx-active" : "", () => {
        manager.togglePin(plugin.name);
        onChange();
      }),
      plugin.settings ? iconButton(ICONS.sliders, tr("设置", doc), "askx-card-config", () => onConfig(plugin)) : spacer(),
      createSwitch(doc, enabled, () => {
        manager.toggle(plugin.name);
        onChange();
      }, { label: t3(`启用 ${plugin.name}`, `Enable ${plugin.name}`, doc), disabled: plugin.required })
    ];
    return el(doc, "div", { class: `askx-card${plugin.required ? " askx-card-required" : ""}`, "data-plugin": plugin.name }, [
      el(doc, "div", { class: "askx-card-body" }, [
        el(doc, "div", { class: "askx-card-head" }, [
          el(doc, "div", { class: "askx-card-name" }, [
            el(doc, "span", { class: "askx-card-icon", html: plugin.icon || ICONS.plug }),
            el(doc, "span", { class: "askx-card-title", text: plugin.name, title: plugin.name }),
            plugin.required ? el(doc, "span", { class: "askx-card-badge", title: tr("Ask X 运行必需的插件", doc), html: ICONS.info }) : null
          ]),
          el(doc, "div", { class: "askx-card-controls" }, controls)
        ]),
        el(doc, "div", { class: "askx-card-desc", text: tr(plugin.description, doc) })
      ]),
      el(doc, "div", { class: "askx-card-separator" }),
      el(doc, "div", { class: "askx-card-footer" }, [el(doc, "span", { class: "askx-card-author", text: plugin.authors.join(", ") })])
    ]);
  }
  function pluginsTab(doc, manager, layer) {
    const all = manager.order.map((n2) => manager.plugins[n2]);
    const state4 = {
      category: manager.data.starred.length ? "favorites" : "all",
      search: "",
      filter: "all"
    };
    const root2 = el(doc, "div", { class: "askx-tab askx-plugins" });
    const tabs = el(doc, "div", { class: "askx-plugins-tabs", role: "tablist" });
    tabs.addEventListener("wheel", (e3) => {
      if (tabs.scrollWidth <= tabs.clientWidth) return;
      if (Math.abs(e3.deltaY) > Math.abs(e3.deltaX)) {
        tabs.scrollLeft += e3.deltaY;
        e3.preventDefault();
      }
    }, { passive: false });
    const list2 = el(doc, "div", { class: "askx-plugins-list" });
    const search2 = el(doc, "input", { type: "text", class: "askx-input askx-search", placeholder: t3(`搜索 ${all.length} 个插件…`, `Search ${all.length} plugins…`, doc), "aria-label": tr("搜索插件", doc) });
    search2.addEventListener("input", () => {
      state4.search = search2.value;
      renderList();
    });
    const filters2 = FILTERS.map((f3) => ({ ...f3, label: tr(f3.label, doc) }));
    const filter = createSelect(doc, filters2, state4.filter, (v3) => {
      state4.filter = v3;
      renderList();
    }, layer, { className: "askx-filter" });
    const hasRecent = () => all.some((p3) => !p3.required && Number(p3.updatedAt) > 0);
    const inCategory = (p3) => {
      if (state4.category === "favorites") return manager.isStarred(p3.name);
      if (state4.category === "recent") return !p3.required && Number(p3.updatedAt) >= Date.now() - RECENT_DAYS * DAY_MS;
      if (state4.category === "all") return true;
      return p3.tags.includes(state4.category);
    };
    const visibleTabs = () => CATEGORIES.filter((c3) => c3.id === "favorites" || c3.id === "all" || (c3.id === "recent" ? hasRecent() : all.some((p3) => p3.tags.includes(c3.id))));
    function renderTabs() {
      if (state4.category === "recent" && !hasRecent()) state4.category = "all";
      const prevScroll = tabs.scrollLeft;
      tabs.textContent = "";
      let activeBtn = null;
      for (const c3 of visibleTabs()) {
        const active2 = state4.category === c3.id;
        const btn = el(doc, "button", {
          type: "button",
          role: "tab",
          class: `askx-plugins-tab${active2 ? " askx-plugins-tab-active" : ""}`,
          "aria-selected": String(active2),
          text: tr(c3.label, doc),
          onclick: () => {
            state4.category = c3.id;
            renderTabs();
            renderList();
          }
        });
        if (active2) activeBtn = btn;
        tabs.appendChild(btn);
      }
      tabs.scrollLeft = prevScroll;
      activeBtn?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    }
    function renderList() {
      const q4 = state4.search.trim().toLowerCase();
      const match = (p3) => inCategory(p3) && (!q4 || p3.name.toLowerCase().includes(q4) || p3.description.toLowerCase().includes(q4) || tr(p3.description, doc).toLowerCase().includes(q4)) && (state4.filter === "all" || state4.filter === "enabled" === manager.isEnabled(p3.name));
      const byPin = (a3, b3) => Number(manager.isPinned(b3.name)) - Number(manager.isPinned(a3.name));
      const byRecent = (a3, b3) => (Number(b3.updatedAt) || 0) - (Number(a3.updatedAt) || 0) || a3.name.localeCompare(b3.name, void 0, { sensitivity: "base" });
      const user = all.filter((p3) => !p3.required && match(p3)).sort(state4.category === "recent" ? byRecent : byPin);
      const required = state4.category === "recent" ? [] : all.filter((p3) => p3.required && match(p3));
      const card = (p3) => pluginCard(doc, manager, p3, (plugin) => openPluginDialog(doc, layer, plugin), renderList);
      list2.textContent = "";
      if (user.length) list2.appendChild(el(doc, "div", { class: "askx-grid" }, user.map(card)));
      if (required.length) {
        if (user.length) list2.appendChild(el(doc, "div", { class: "askx-separator" }));
        list2.appendChild(el(doc, "div", { class: "askx-grid" }, required.map(card)));
      }
      fitList?.();
      if (!user.length && !required.length) {
        const hint = tr(
          q4 ? "没有匹配的插件。" : state4.category === "favorites" ? "还没有收藏。点插件上的星标收藏到这里。" : state4.category === "recent" ? `最近 ${RECENT_DAYS} 天没有更新的插件。` : "这个分类下没有插件。",
          doc
        );
        list2.appendChild(el(doc, "p", { class: "askx-empty", text: hint }));
      }
    }
    let fitList = null;
    renderTabs();
    renderList();
    root2.append(
      el(doc, "div", { class: "askx-tab-header" }, [
        el(doc, "h2", { class: "askx-tab-title", text: tr("插件", doc) }),
        el(doc, "span", { class: "askx-tab-info", title: tr("开关功能，点调节图标设置插件。改动即时生效。", doc), html: ICONS.info })
      ]),
      tabs,
      el(doc, "div", { class: "askx-search-bar" }, [search2, filter]),
      list2
    );
    queueMicrotask(() => {
      fitList = keepEdges(list2, 20);
    });
    return root2;
  }
  function aboutTab(doc, manager, layer, rerender) {
    const settingsPlugin = manager.plugins.Settings;
    const langDef = settingsPlugin?.settings?.def?.language;
    const langRow = langDef ? el(doc, "div", { class: "askx-row" }, [
      el(doc, "div", { class: "askx-label" }, [
        el(doc, "div", { class: "askx-label-title", text: tr(langDef.label, doc) }),
        el(doc, "div", { class: "askx-label-desc", text: tr(langDef.description, doc) })
      ]),
      createSelect(
        doc,
        langDef.options.map((o3) => ({ ...o3, label: tr(o3.label, doc) })),
        settingsPlugin.settings.get("language"),
        (v3) => {
          settingsPlugin.settings.set("language", v3);
          rerender();
        },
        layer
      )
    ]) : null;
    return el(doc, "div", { class: "askx-tab askx-about" }, [
      el(doc, "div", { class: "askx-tab-header" }, [el(doc, "h2", { class: "askx-tab-title", text: tr("关于", doc) })]),
      el(doc, "p", { class: "askx-paragraph", text: `${META.name} · v${META.version} · ${META.release}` }),
      el(doc, "p", { class: "askx-paragraph", text: tr("在 X 上划词问 Grok 小窗。每个功能都是一个插件，可单独开关和设置。", doc) }),
      langRow,
      el(doc, "div", { class: "askx-about-actions" }, [
        el(doc, "button", {
          type: "button",
          class: "askx-button askx-button-secondary",
          text: tr("重置全部设置", doc),
          onclick: () => confirmDialog(doc, layer, {
            title: tr("重置全部设置", doc),
            description: tr("恢复所有插件的开关和设置为默认值，并清空收藏和置顶？此操作无法撤销。", doc),
            confirmText: tr("重置", doc),
            onConfirm: () => {
              manager.resetAll();
              rerender();
            }
          })
        })
      ])
    ]);
  }
  function openSettings(manager, doc = document, { tab = "plugins" } = {}) {
    doc.querySelector(".askx-layer")?.remove();
    const layer = el(doc, "div", { class: "askx-layer", "data-theme": pageTheme(doc) });
    const pane = el(doc, "div", { class: "askx-pane" });
    let current4 = tab;
    const navItem = (id, text, icon2) => el(doc, "button", {
      type: "button",
      class: `askx-nav-item${current4 === id ? " askx-nav-item-active" : ""}`,
      "data-tab": id,
      html: `${icon2}<span>${text}</span>`,
      onclick: () => show(id)
    });
    const nav = el(doc, "nav", { class: "askx-nav", "aria-label": tr("Ask X 设置", doc) });
    const closeBtn = el(doc, "button", { type: "button", class: "askx-icon-btn askx-dialog-close", "aria-label": tr("关闭", doc), title: tr("关闭", doc), html: ICONS.close, onclick: () => close() });
    function show(id) {
      current4 = id;
      const settingsLabel = tr("Ask X 设置", doc);
      const closeLabel = tr("关闭", doc);
      nav.setAttribute("aria-label", settingsLabel);
      dialog.setAttribute("aria-label", settingsLabel);
      closeBtn.setAttribute("aria-label", closeLabel);
      closeBtn.title = closeLabel;
      nav.textContent = "";
      nav.append(
        el(doc, "div", { class: "askx-nav-group", text: "Ask X" }),
        navItem("plugins", tr("插件", doc), ICONS.plug),
        navItem("about", tr("关于", doc), ICONS.info)
      );
      pane.textContent = "";
      pane.appendChild(id === "about" ? aboutTab(doc, manager, layer, () => show("about")) : pluginsTab(doc, manager, layer));
    }
    const close = () => {
      layer.remove();
      doc.removeEventListener("keydown", onKey2, true);
    };
    const onKey2 = (event) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      if (layer.querySelector(".askx-select-content")) {
        layer.dispatchEvent(new doc.defaultView.Event("askx-close-popups"));
        return;
      }
      const modals2 = layer.querySelectorAll("[data-askx-modal]");
      if (modals2.length) modals2[modals2.length - 1].remove();
      else close();
    };
    const dialog = el(doc, "div", { class: "askx-settings-dialog", role: "dialog", "aria-modal": "true", "aria-label": tr("Ask X 设置", doc) }, [
      nav,
      el(doc, "div", { class: "askx-main" }, [
        closeBtn,
        pane
      ])
    ]);
    const overlay = el(doc, "div", { class: "askx-overlay", onmousedown: (e3) => {
      if (e3.target === overlay) close();
    } }, [dialog]);
    layer.appendChild(overlay);
    layer.addEventListener("askx-rerender", () => show(current4));
    layer.addEventListener("mousedown", (e3) => {
      if (!e3.target.closest(".askx-select-content, .askx-select, .askx-icon-trigger")) layer.dispatchEvent(new doc.defaultView.Event("askx-close-popups"));
    });
    layer.addEventListener("keydown", (e3) => {
      if (e3.key !== "Escape") e3.stopPropagation();
    });
    show(tab);
    doc.body.appendChild(layer);
    doc.addEventListener("keydown", onKey2, true);
    return { element: layer, close, show };
  }

  // sites/ask-x/index.js
  var ASKX_MATCHES = [
    "https://x.com/*",
    "https://www.x.com/*",
    "https://mobile.x.com/*",
    "https://m.x.com/*",
    "https://twitter.com/*",
    "https://www.twitter.com/*",
    "https://mobile.twitter.com/*",
    "https://m.twitter.com/*"
  ];
  var ask_x_default = (U3) => U3.defineSite({
    id: "ask-x",
    name: "Ask X",
    matches: ASKX_MATCHES,
    ready: { element: "body", timeout: 15e3 },
    styleHost: "element",
    uiShadow: false,
    theme: () => typeof document !== "undefined" ? pageTheme(document) : "dark",
    settingsHost: {
      open(opts = {}) {
        if (!app.manager || !app.doc) return false;
        try {
          openSettings(app.manager, app.doc, opts);
          return true;
        } catch {
          return false;
        }
      },
      isOpen() {
        return typeof document !== "undefined" && Boolean(document.querySelector(".askx-layer .askx-settings-dialog"));
      }
    },
    start() {
      app.uspp = U3;
      try {
        const g5 = globalThis.AskX;
        if (g5 && typeof g5 === "object") {
          Object.defineProperty(g5, "uspp", { value: U3, configurable: true });
        }
      } catch {
      }
    }
  });

  // src/api/migrate.js
  var LEGACY_KEY = "askx.settings.v1";
  function migrateLegacy(legacy, manager) {
    if (!legacy || typeof legacy !== "object" || manager.data.migratedV1) return false;
    const set = (name, patch) => manager.mergePluginData(name, patch);
    if (legacy.openIn === "current") set("NewChat", { enabled: false });
    if (typeof legacy.template === "string" && legacy.template.trim()) set("QuoteFormat", { template: legacy.template });
    if (Array.isArray(legacy.presets)) set("QuickPrompts", { presets: legacy.presets });
    manager.data.migratedV1 = true;
    manager.mergePluginData("Settings", {});
    return true;
  }

  // src/api/events.js
  var handlers = /* @__PURE__ */ new Map();
  function on2(type, fn2) {
    if (!handlers.has(type)) handlers.set(type, /* @__PURE__ */ new Set());
    handlers.get(type).add(fn2);
    return () => handlers.get(type)?.delete(fn2);
  }
  function emit(type, payload) {
    for (const fn2 of handlers.get(type) || []) {
      try {
        fn2(payload);
      } catch (error) {
        console.error("[Ask X] event handler failed", type, error);
      }
    }
  }

  // src/text.js
  var HAS_WORD = /[\p{L}\p{N}]/u;
  var DEFAULT_TEMPLATE = "来源：{url}\n\n>{text}\n\n";
  function cleanSelection(raw2, maxLength = 2e3) {
    let text = String(raw2 ?? "").replace(/\r\n?/g, "\n").split("\n").map((line) => line.replace(/[ \t]+$/u, "").replace(/[ \t]{2,}/g, " ")).join("\n").replace(/\n{3,}/g, "\n\n").trim();
    if (!HAS_WORD.test(text)) return "";
    const limit = Number(maxLength);
    if (Number.isFinite(limit) && limit > 0 && text.length > limit) text = text.slice(0, limit);
    return text;
  }
  function quoteLines(text) {
    return text.split("\n").map((line) => `>${line}`).join("\n");
  }
  function renderTemplate(template, values) {
    const source = String(template || DEFAULT_TEMPLATE);
    const fields = {
      text: values.text || "",
      quote: values.text ? quoteLines(values.text) : "",
      url: values.url || "",
      author: values.author || ""
    };
    const lines = source.split("\n");
    const out = [];
    for (let i3 = 0; i3 < lines.length; i3 += 1) {
      const line = lines[i3];
      const keys = [...line.matchAll(/\{(text|quote|url|author)\}/g)].map((m3) => m3[1]);
      if (keys.length && keys.every((key) => !fields[key])) {
        if (lines[i3 + 1] === "") i3 += 1;
        continue;
      }
      const quoted = /^(\s*>+\s?)\{text\}/.exec(line);
      if (quoted && fields.text.includes("\n")) {
        const prefix = quoted[1];
        const body = fields.text.split("\n").map((l3, j4) => j4 ? `${prefix}${l3}` : l3).join("\n");
        out.push(line.replace("{text}", body).replace(/\{(text|quote|url|author)\}/g, (_3, key) => fields[key]));
        continue;
      }
      out.push(line.replace(/\{(text|quote|url|author)\}/g, (_3, key) => fields[key]));
    }
    return out.join("\n");
  }
  function appendPrompt(existing, prompt) {
    const head2 = String(existing || "").replace(/[\s​]+$/u, "");
    return head2 ? `${head2}

${prompt}` : prompt;
  }

  // src/x-strings.js
  var X_KEYS = {
    newChat: "ica55d24",
    privateChat: "d285710e",
    privateNotice: "c590ddd2",
    send: "b5df32b0"
  };
  var FALLBACK = {
    newChat: ["New Chat", "新聊天", "新对话", "新建聊天"],
    privateChat: ["Private Chat", "私密聊天", "隐私聊天", "私人聊天"],
    privateNotice: ["This chat won’t appear in your history"],
    send: ["Grok something", "Grok 一下", "Send", "发送"]
  };
  var cache = null;
  var scannedAt = 0;
  var RESCAN_MS = 3e5;
  function pageWindow() {
    return typeof unsafeWindow !== "undefined" ? unsafeWindow : globalThis;
  }
  function readFromChunks(win) {
    const found = {};
    const chunkKey = Object.keys(win).find((key) => key.startsWith("webpackChunk"));
    const chunks = chunkKey ? win[chunkKey] : null;
    if (!Array.isArray(chunks)) return found;
    const wanted = Object.entries(X_KEYS);
    for (const chunk of chunks) {
      const modules = chunk?.[1];
      if (!modules) continue;
      for (const id of Object.keys(modules)) {
        let src;
        try {
          src = String(modules[id]);
        } catch {
          continue;
        }
        if (!src.includes(X_KEYS.newChat) && !src.includes(X_KEYS.privateChat)) continue;
        for (const [name, key] of wanted) {
          if (found[name]) continue;
          const m3 = new RegExp(`\\("${key}",\\s*"((?:[^"\\\\]|\\\\.)*)"`).exec(src);
          if (m3) {
            try {
              found[name] = JSON.parse(`"${m3[1]}"`);
            } catch {
              found[name] = m3[1];
            }
          }
        }
        if (wanted.every(([name]) => found[name])) return found;
      }
    }
    return found;
  }
  var partial = null;
  function xLabels(win = pageWindow()) {
    if (cache) return cache;
    if (partial && Date.now() - scannedAt < RESCAN_MS) return partial;
    scannedAt = Date.now();
    let found = {};
    try {
      found = readFromChunks(win);
    } catch {
    }
    const labels = {};
    for (const name of Object.keys(X_KEYS)) {
      labels[name] = [...new Set([found[name], ...FALLBACK[name]].filter(Boolean))];
    }
    if (found.newChat && found.privateChat) cache = labels;
    else partial = labels;
    return labels;
  }

  // src/drawer.js
  var DRAWER = '[data-testid="GrokDrawer"]';
  var HEADER = '[data-testid="GrokDrawerHeader"]';
  var PAD = "​";
  var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  async function waitFor(check4, { timeout = 2e3, step: step4 = 50 } = {}) {
    const end = Date.now() + timeout;
    for (; ; ) {
      const value = check4();
      if (value) return value;
      if (Date.now() >= end) return null;
      await sleep(step4);
    }
  }
  function getDrawer(doc = document) {
    return doc.querySelector(`#layers ${DRAWER}`) || doc.querySelector(DRAWER);
  }
  function usable(el2) {
    return Boolean(el2) && !el2.disabled && el2.getAttribute("aria-disabled") !== "true" && el2.getAttribute("aria-hidden") !== "true";
  }
  function getComposer(drawer) {
    if (!drawer) return null;
    const fields = [...drawer.querySelectorAll('textarea, [contenteditable="true"], [role="textbox"]')].filter(usable);
    return fields[fields.length - 1] || null;
  }
  function findButton(drawer, names) {
    if (!drawer) return null;
    const wanted = names.map((n2) => n2.toLowerCase());
    return [...drawer.querySelectorAll('button, [role="button"]')].find((el2) => {
      const label3 = (el2.getAttribute("aria-label") || "").trim().toLowerCase();
      return label3 && wanted.includes(label3) && usable(el2);
    }) || null;
  }
  function isPrivateOn(drawer, labels = xLabels()) {
    const button = findButton(drawer, labels.privateChat);
    if (button) {
      const pressed = button.getAttribute("aria-pressed");
      if (pressed === "true" || pressed === "false") return pressed === "true";
      const icon2 = button.querySelector("svg");
      const view = drawer.ownerDocument.defaultView;
      const base = button.firstElementChild || button;
      if (icon2 && view?.getComputedStyle) {
        const iconColor = view.getComputedStyle(icon2).color;
        const textColor = view.getComputedStyle(base).color;
        if (iconColor && textColor) return iconColor !== textColor;
      }
    }
    const text = drawer?.textContent || "";
    return labels.privateNotice.some((notice2) => text.includes(notice2));
  }
  function liveDrawer(drawer) {
    if (!drawer) return null;
    return drawer.isConnected ? drawer : getDrawer(drawer.ownerDocument);
  }
  async function openDrawer(doc = document, timeout = 6e3) {
    let drawer = getDrawer(doc);
    if (!drawer) return null;
    if (getComposer(drawer)) return drawer;
    const header = drawer.querySelector(HEADER);
    const opener = header?.matches("button") ? header : header?.querySelector("button:not(.askx-header-settings-btn)") || drawer.querySelector("button:not(.askx-header-settings-btn)");
    opener?.click();
    return waitFor(() => {
      drawer = getDrawer(doc);
      return getComposer(drawer) ? drawer : null;
    }, { timeout });
  }
  async function startNewChat(drawer, labels = xLabels()) {
    const button = findButton(drawer, labels.newChat);
    if (!button) return { changed: false };
    button.click();
    const ok = await waitFor(() => {
      const live2 = liveDrawer(drawer);
      return live2 && !findButton(live2, labels.newChat) && getComposer(live2);
    }, { timeout: 3500 });
    return { changed: true, ok: Boolean(ok) };
  }
  async function setPrivate(drawer, wanted, labels = xLabels()) {
    const initial = liveDrawer(drawer);
    if (isPrivateOn(initial, labels) === wanted) return { ok: true, changed: false };
    const button = findButton(initial, labels.privateChat);
    if (!button) return { ok: false, changed: false };
    button.click();
    const ok = await waitFor(() => {
      const live2 = liveDrawer(drawer);
      return live2 && isPrivateOn(live2, labels) === wanted;
    }, { timeout: 2e3 });
    return { ok: Boolean(ok), changed: true };
  }
  function readValue(el2) {
    if ("value" in el2 && typeof el2.value === "string") return el2.value;
    const text = typeof el2.innerText === "string" && el2.isConnected ? el2.innerText : el2.textContent || "";
    return text.replace(/\n$/u, "");
  }
  function writeTextarea(el2, value) {
    const view = el2.ownerDocument.defaultView;
    const proto = el2 instanceof view.HTMLTextAreaElement ? view.HTMLTextAreaElement.prototype : view.HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(el2, value);
    const InputEvt = typeof view.InputEvent === "function" ? view.InputEvent : view.Event;
    el2.dispatchEvent(new InputEvt("input", { bubbles: true, inputType: "insertText", data: value }));
    el2.dispatchEvent(new view.Event("change", { bubbles: true }));
  }
  var tick = (view) => new Promise((resolve) => view.setTimeout(resolve, 0));
  function selectIn(el2, atEnd2) {
    const doc = el2.ownerDocument;
    const sel2 = doc.getSelection();
    const range = doc.createRange();
    range.selectNodeContents(el2);
    if (atEnd2) range.collapse(false);
    sel2.removeAllRanges();
    sel2.addRange(range);
  }
  async function pasteInto(el2, text) {
    const doc = el2.ownerDocument;
    const view = doc.defaultView;
    const before = readValue(el2);
    let handled = false;
    try {
      const data = new view.DataTransfer();
      data.setData("text/plain", text);
      handled = !el2.dispatchEvent(new view.ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
    } catch {
    }
    if (!handled || readValue(el2) === before) {
      try {
        doc.execCommand?.("insertText", false, text);
      } catch {
      }
    }
  }
  async function writeEditable(el2, value) {
    const view = el2.ownerDocument.defaultView;
    el2.focus();
    const current4 = readValue(el2);
    if (current4.trim() && value.startsWith(current4)) {
      selectIn(el2, true);
      await tick(view);
      await pasteInto(el2, value.slice(current4.length));
      return;
    }
    selectIn(el2, false);
    await tick(view);
    if (current4.trim()) {
      try {
        el2.ownerDocument.execCommand?.("delete");
      } catch {
      }
      await tick(view);
    }
    await pasteInto(el2, value);
  }
  function composeValue(existing, prompt, mode) {
    const body = prompt.replace(/\n+$/u, "");
    const tail = /\n\s*$/u.test(prompt) ? `

${PAD}` : "";
    const text = `${body}${tail}`;
    const left = String(existing || "").replace(new RegExp(PAD, "g"), "").trim();
    if (mode === "replace" || left && body.startsWith(left)) return text;
    return appendPrompt(existing, text);
  }
  async function writePrompt(composer, prompt, mode = "append", draft2 = readValue(composer)) {
    const next = composeValue(draft2, prompt, mode);
    composer.focus();
    if (composer.tagName === "TEXTAREA" || composer.tagName === "INPUT") {
      writeTextarea(composer, next);
      try {
        composer.setSelectionRange(next.length, next.length);
      } catch {
      }
    } else {
      await writeEditable(composer, next);
    }
    return readValue(composer).includes(prompt.replace(/\n+$/u, "").split("\n")[0]);
  }
  async function sendPrompt(drawer, labels = xLabels()) {
    const button = await waitFor(() => findButton(liveDrawer(drawer), labels.send), { timeout: 2e3 });
    if (!button) return false;
    button.click();
    return true;
  }
  async function askGrok(prompt, plan, doc = document) {
    let drawer = await openDrawer(doc);
    if (!drawer) return { ok: false, reason: getDrawer(doc) ? "not-ready" : "no-drawer" };
    const labels = xLabels();
    const notes = [];
    const needsEmpty = plan.newChat || plan.privateMode !== "keep" && isPrivateOn(drawer, labels) !== (plan.privateMode === "on");
    const draft2 = readValue(getComposer(drawer) || { textContent: "" });
    if (needsEmpty) {
      const result = await startNewChat(drawer, labels);
      if (result.changed && !result.ok) notes.push("new-chat-slow");
      drawer = liveDrawer(drawer) || getDrawer(doc) || drawer;
    }
    if (plan.privateMode !== "keep") {
      const result = await setPrivate(drawer, plan.privateMode === "on", labels);
      if (!result.ok) notes.push("private-unavailable");
      drawer = liveDrawer(drawer) || getDrawer(doc) || drawer;
    }
    const composer = getComposer(drawer);
    if (!composer) return { ok: false, reason: "no-composer", notes };
    const current4 = readValue(composer);
    if (!await writePrompt(composer, prompt, plan.writeMode, current4.trim() ? current4 : draft2)) return { ok: false, reason: "write-failed", notes };
    let sent = false;
    if (plan.autoSend) {
      await sleep(120);
      sent = await sendPrompt(drawer, labels);
      if (!sent) notes.push("send-failed");
    }
    return { ok: true, sent, private: isPrivateOn(liveDrawer(drawer), labels), notes, composer };
  }

  // src/grok.js
  function onGrokPage(doc) {
    try {
      return /^\/i\/grok/.test(doc.defaultView?.location?.pathname || "");
    } catch {
      return false;
    }
  }
  function isDrawerOpen(doc) {
    return Boolean(getComposer(getDrawer(doc)));
  }
  function isGrokShown(doc) {
    return onGrokPage(doc) || isDrawerOpen(doc);
  }
  function grokRoots(doc) {
    const roots3 = [];
    const drawer = getDrawer(doc);
    if (drawer && getComposer(drawer)) roots3.push(drawer);
    if (onGrokPage(doc)) {
      const main2 = doc.querySelector("main");
      if (main2) roots3.push(main2);
    }
    return roots3;
  }
  function rootOf(node2, doc = node2?.ownerDocument) {
    const el2 = node2?.nodeType === 1 ? node2 : node2?.parentElement;
    if (!el2 || !doc) return null;
    const drawer = el2.closest(DRAWER);
    if (drawer) return drawer;
    if (onGrokPage(doc)) return el2.closest("main");
    return null;
  }
  var clear = (bg) => !bg || bg === "transparent" || /rgba\(0, 0, 0, 0\)/.test(bg);
  var isEndAligned = (v3) => /^(?:flex-end|flow-end|end|right)$/.test(String(v3 || "").trim());
  function isUserMessage(textBlock) {
    if (textBlock.closest('button, [role="button"], a')) return false;
    const view = textBlock.ownerDocument.defaultView;
    for (let node2 = textBlock.parentElement, depth = 0; node2 && depth < 2; node2 = node2.parentElement, depth += 1) {
      if (clear(view.getComputedStyle(node2).backgroundColor)) continue;
      const parentStyle = node2.parentElement ? view.getComputedStyle(node2.parentElement) : null;
      const column = node2.parentElement?.parentElement;
      const outerStyle = column ? view.getComputedStyle(column) : null;
      return isEndAligned(parentStyle?.alignItems) || isEndAligned(parentStyle?.justifyContent) || isEndAligned(outerStyle?.alignItems) || isEndAligned(outerStyle?.justifyContent);
    }
    return false;
  }
  var isUserBlock = (b3) => Boolean(b3.textContent.trim()) && !b3.closest('textarea, [contenteditable="true"], .askx-um') && isUserMessage(b3);
  function firstUserBlock(root2) {
    if (!root2) return null;
    for (const b3 of root2.querySelectorAll("div[dir]")) {
      if (isUserBlock(b3)) return b3;
    }
    return null;
  }
  function userBlocks(root2) {
    return [...root2.querySelectorAll("div[dir]")].filter(isUserBlock);
  }
  function messageList(root2) {
    const first = firstUserBlock(root2);
    if (!first) return null;
    let row2 = first;
    while (row2.parentElement && row2.parentElement !== root2 && row2.parentElement.children.length < 3) row2 = row2.parentElement;
    return row2.parentElement && row2.parentElement !== root2 ? row2.parentElement : null;
  }
  var NOISE = /^(thoughts?|thinking|思考|想法|已思考.*|thought for .*)$/i;
  function summarize(row2, role, max = 60) {
    const scope = role === "user" ? firstUserBlock(row2) || row2 : row2;
    const lines = (scope.innerText ?? scope.textContent ?? "").split("\n").map((l3) => l3.trim()).filter(Boolean);
    const text = lines.filter((l3) => !NOISE.test(l3)).join(" ").replace(/\s+/g, " ").trim();
    return text.length > max ? `${text.slice(0, max)}…` : text;
  }
  function getMessages(root2) {
    const list2 = messageList(root2);
    if (!list2) return [];
    const users2 = userBlocks(list2);
    const out = [];
    for (const row2 of list2.children) {
      if (!row2.textContent.trim()) continue;
      const role = users2.some((b3) => row2.contains(b3)) ? "user" : "assistant";
      out.push({ el: row2, role, text: summarize(row2, role) });
    }
    return out;
  }
  function scrollerOf(el2) {
    const doc = el2.ownerDocument;
    const view = doc.defaultView;
    for (let node2 = el2.parentElement; node2 && node2 !== doc.body; node2 = node2.parentElement) {
      const { overflowY } = view.getComputedStyle(node2);
      if (/(auto|scroll)/.test(overflowY) && node2.scrollHeight > node2.clientHeight + 1) return node2;
    }
    return doc.scrollingElement || doc.documentElement;
  }
  function viewportOf(scroller) {
    const doc = scroller.ownerDocument;
    if (scroller === doc.scrollingElement || scroller === doc.documentElement) {
      return { top: 0, bottom: doc.defaultView.innerHeight };
    }
    const r3 = scroller.getBoundingClientRect();
    return { top: r3.top, bottom: r3.bottom };
  }
  function activeIndex(messages, scroller) {
    if (!messages.length) return -1;
    const { top, bottom } = viewportOf(scroller);
    const line = top + (bottom - top) * 0.3;
    let idx = 0;
    messages.forEach((m3, i3) => {
      if (m3.el.getBoundingClientRect().top <= line) idx = i3;
    });
    return idx;
  }
  function jumpTo(message, { effect = "border", smooth = true } = {}) {
    const el2 = message.el;
    const scroller = scrollerOf(el2);
    const doc = el2.ownerDocument;
    const isDoc = scroller === doc.scrollingElement || scroller === doc.documentElement;
    const offset = isDoc ? 64 : 12;
    const delta = el2.getBoundingClientRect().top - viewportOf(scroller).top - offset;
    const target2 = Math.max(0, scroller.scrollTop + delta);
    try {
      scroller.scrollTo({ top: target2, behavior: smooth ? "smooth" : "auto" });
    } catch {
      scroller.scrollTop = target2;
    }
    if (effect === "border") {
      el2.setAttribute("data-askx-flash", "");
      doc.defaultView.setTimeout(() => el2.removeAttribute("data-askx-flash"), 1200);
    }
  }
  function overlaidAt(doc, root2, x4, y3, own) {
    if (typeof doc.elementsFromPoint !== "function") return false;
    const top = doc.elementsFromPoint(x4, y3).find((el2) => !own?.contains(el2));
    return Boolean(top) && Boolean(top.closest("#layers")) && !root2.contains(top);
  }
  function touchesLayers(records2) {
    return records2.some((r3) => {
      const el2 = r3.target.nodeType === 1 ? r3.target : r3.target.parentElement;
      return Boolean(el2?.closest("#layers")) && !el2.closest(DRAWER);
    });
  }
  function isTypingTarget(node2) {
    const el2 = node2?.nodeType === 1 ? node2 : node2?.parentElement;
    return Boolean(el2?.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="textbox"]'));
  }
  function frameThrottle(view, fn2) {
    let pending3 = 0;
    const run = () => {
      pending3 = 0;
      fn2();
    };
    const schedule5 = () => {
      if (!pending3) pending3 = (view.requestAnimationFrame || ((f3) => view.setTimeout(f3, 16)))(run);
    };
    schedule5.cancel = () => {
      if (pending3) (view.cancelAnimationFrame || view.clearTimeout)(pending3);
      pending3 = 0;
    };
    return schedule5;
  }
  function timeThrottle(view, fn2, ms = 150) {
    let timer4 = 0;
    let last3 = 0;
    const run = () => {
      timer4 = 0;
      last3 = Date.now();
      fn2();
    };
    const schedule5 = () => {
      if (timer4) return;
      timer4 = view.setTimeout(run, Math.max(0, last3 + ms - Date.now()));
    };
    schedule5.cancel = () => {
      if (timer4) view.clearTimeout(timer4);
      timer4 = 0;
    };
    return schedule5;
  }
  function touchesGrok(records2, doc) {
    const page2 = onGrokPage(doc);
    const layers3 = doc.getElementById("layers");
    for (const record of records2) {
      const target2 = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      if (!target2) continue;
      if (target2.closest(DRAWER) || page2 && target2.closest("main")) return true;
      if (layers3 && target2 !== doc.body && target2 !== doc.documentElement && !layers3.contains(target2) && !target2.contains(layers3)) continue;
      for (const node2 of record.addedNodes) {
        if (node2.nodeType === 1 && (node2.matches(DRAWER) || node2.childElementCount > 0 && node2.querySelector(DRAWER))) return true;
      }
      for (const node2 of record.removedNodes) {
        if (node2.nodeType === 1 && (node2.matches(DRAWER) || node2.childElementCount > 0 && node2.querySelector(DRAWER))) return true;
      }
    }
    return false;
  }
  function observeLayers(doc, onRecords, options = { childList: true, subtree: true }) {
    let target2 = doc.getElementById("layers") || doc.body;
    if (!target2) return { disconnect() {
    } };
    const observer8 = new doc.defaultView.MutationObserver((records2) => {
      const layers3 = doc.getElementById("layers");
      if (layers3 && target2 !== layers3) {
        target2 = layers3;
        observer8.disconnect();
        observer8.observe(layers3, options);
      }
      onRecords(records2);
    });
    observer8.observe(target2, options);
    return observer8;
  }

  // src/source.js
  var POST = 'article[data-testid="tweet"]';
  var X_HOSTS = /^(?:www\.|mobile\.|m\.)?(?:x|twitter)\.com$/i;
  var USER_STATUS = /^\/(\w{1,15})\/status\/(\d+)/;
  var ANON_STATUS = /^\/i\/(?:web\/)?status\/(\d+)/;
  function asElement(node2) {
    if (!node2) return null;
    return node2.nodeType === 1 ? node2 : node2.parentElement;
  }
  function normalizePostUrl(href, base = "https://x.com/") {
    let url;
    try {
      url = new URL(String(href || ""), base);
    } catch {
      return null;
    }
    if (!X_HOSTS.test(url.hostname)) return null;
    const user = USER_STATUS.exec(url.pathname);
    if (user) return { url: `https://x.com/${user[1]}/status/${user[2]}`, author: user[1] };
    const anon = ANON_STATUS.exec(url.pathname);
    if (anon) return { url: `https://x.com/i/status/${anon[1]}`, author: "" };
    return null;
  }
  function quotedPostOf(node2, post2) {
    let el2 = asElement(node2);
    while (el2 && el2 !== post2) {
      if (el2.tagName !== "A" && el2.getAttribute?.("role") === "link" && el2.querySelector?.('[data-testid="User-Name"], [data-testid="tweetText"]')) {
        return el2;
      }
      el2 = el2.parentElement;
    }
    return null;
  }
  function pickStatusLink(links2, base) {
    for (const link2 of links2) {
      const hit = normalizePostUrl(link2.getAttribute("href"), base);
      if (hit) return hit;
    }
    return null;
  }
  function findPostSource(node2, doc = asElement(node2)?.ownerDocument || document) {
    const base = doc.defaultView?.location?.href || "https://x.com/";
    const start2 = asElement(node2);
    const post2 = start2?.closest(POST);
    if (post2) {
      const quote = quotedPostOf(start2, post2);
      if (quote) {
        const qLinks = [...quote.querySelectorAll('a[href*="/status/"]')];
        const qHit = pickStatusLink(qLinks.filter((l3) => l3.querySelector("time")), base) || pickStatusLink(qLinks.filter((l3) => !l3.closest('[data-testid="tweetText"]')), base);
        if (qHit) return qHit;
      }
      const ownLinks = [...post2.querySelectorAll('a[href*="/status/"]')].filter(
        (l3) => l3.closest(POST) === post2 && !quotedPostOf(l3, post2)
      );
      const hit = pickStatusLink(ownLinks.filter((l3) => l3.querySelector("time") && !l3.closest('[data-testid="tweetText"]')), base) || pickStatusLink(ownLinks.filter((l3) => !l3.closest('[data-testid="tweetText"]')), base);
      if (hit) return hit;
    }
    return normalizePostUrl(base, base) || { url: "", author: "" };
  }

  // src/ui/promptMenu.js
  var MENU = "askx-prompt-menu";
  var closeOpen = null;
  var oneLine2 = (text, max = 40) => {
    const line = text.replace(/\s+/g, " ").trim();
    return line.length > max ? `${line.slice(0, max)}…` : line;
  };
  function closePromptMenu() {
    closeOpen?.();
  }
  function openPromptMenu(doc, anchor, prompts, onPick) {
    closePromptMenu();
    const view = doc.defaultView;
    const menu = el(doc, "div", { class: MENU, role: "menu", "data-theme": pageTheme(doc) });
    if (!prompts.length) menu.appendChild(el(doc, "div", { class: "askx-prompt-menu-empty", text: tr("还没有提示词历史", doc) }));
    for (const prompt of prompts) {
      menu.appendChild(el(doc, "button", {
        type: "button",
        role: "menuitem",
        class: "askx-prompt-menu-item",
        title: prompt,
        text: oneLine2(prompt),
        onclick: (event) => {
          event.preventDefault();
          event.stopPropagation();
          close();
          onPick(prompt);
        }
      }));
    }
    menu.addEventListener("mousedown", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    doc.body.appendChild(menu);
    const r3 = anchor.getBoundingClientRect();
    const w4 = menu.offsetWidth;
    const h4 = menu.offsetHeight;
    const left = Math.min(view.innerWidth - w4 - 8, Math.max(8, r3.left));
    let top = r3.bottom + 6;
    if (top + h4 > view.innerHeight - 8) top = Math.max(8, r3.top - h4 - 6);
    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;
    menu.querySelector("button")?.focus({ preventScroll: true });
    const onDown = (event) => {
      if (!menu.contains(event.target)) close();
    };
    const onKey2 = (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      close();
    };
    function close() {
      if (closeOpen !== close) return;
      closeOpen = null;
      menu.remove();
      doc.removeEventListener("mousedown", onDown, true);
      doc.removeEventListener("keydown", onKey2, true);
      view.removeEventListener("scroll", close, true);
      view.removeEventListener("resize", close);
    }
    closeOpen = close;
    doc.addEventListener("mousedown", onDown, true);
    doc.addEventListener("keydown", onKey2, true);
    view.addEventListener("scroll", close, true);
    view.addEventListener("resize", close);
    return close;
  }
  var PROMPT_MENU_CSS = `
.${MENU} {
  --askx-bg: #000; --askx-fg: #e7e9ea; --askx-muted: #71767b; --askx-hover: rgba(231, 233, 234, 0.1);
  --askx-shadow: 0 0 15px rgba(255, 255, 255, 0.2), 0 0 3px 1px rgba(255, 255, 255, 0.15);
  position: fixed; z-index: 2147483647; display: flex; flex-direction: column; min-width: 160px; max-width: min(320px, calc(100vw - 16px)); max-height: calc(100vh - 16px); overflow-y: auto; overflow-x: hidden;
  padding: 4px; border-radius: 12px; color: var(--askx-fg); background: var(--askx-bg); box-shadow: var(--askx-shadow);
  font: 400 14px/20px TwitterChirp, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; user-select: none;
}
.${MENU}[data-theme="light"] {
  --askx-bg: #fff; --askx-fg: #0f1419; --askx-muted: #536471; --askx-hover: rgba(15, 20, 25, 0.1);
  --askx-shadow: 0 0 15px rgba(101, 119, 134, 0.2), 0 0 3px 1px rgba(101, 119, 134, 0.15);
}
.askx-prompt-menu-item {
  display: block; width: 100%; margin: 0; padding: 6px 10px; border: 0; border-radius: 8px; color: inherit; background: transparent;
  font: inherit; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer;
}
.askx-prompt-menu-item:hover, .askx-prompt-menu-item:focus-visible { background: var(--askx-hover); outline: none; }
.askx-prompt-menu-empty { padding: 6px 10px; color: var(--askx-muted); }
`;

  // src/toolbar.js
  var ROOT_CLASS = "askx-bar";
  var SKIP = [
    `.${ROOT_CLASS}`,
    ".askx-toast",
    ".askx-layer",
    '[data-testid="GrokDrawerHeader"]',
    "#x-reply-blocker-ui",
    ".xrb-rule-dialog",
    "input",
    "textarea",
    "select",
    '[contenteditable="true"]'
  ].join(",");
  function asElement2(node2) {
    if (!node2) return null;
    return node2.nodeType === 1 ? node2 : node2.parentElement;
  }
  function currentSelection(win = window) {
    const doc = win.document;
    const sel2 = win.getSelection?.();
    if (!sel2 || sel2.isCollapsed || !sel2.rangeCount) return null;
    const text = sel2.toString();
    if (!/[\p{L}\p{N}]/u.test(text)) return null;
    const range = sel2.getRangeAt(0);
    const el2 = asElement2(range.commonAncestorContainer);
    if (!el2 || !doc.contains(el2) || el2.closest(SKIP)) return null;
    const rect = range.getBoundingClientRect();
    if (!rect || !rect.width && !rect.height) return null;
    const context = rootOf(el2, doc) ? "grok" : "post";
    return { text, node: range.commonAncestorContainer, rect, context };
  }
  var DOUBLE_MS = 250;
  function createToolbar({ getButtons, onAsk, recentPrompts: recentPrompts2 = () => [], win = window }) {
    const doc = win.document;
    const bar2 = doc.createElement("div");
    bar2.className = ROOT_CLASS;
    bar2.setAttribute("role", "toolbar");
    bar2.hidden = true;
    (doc.body || doc.documentElement).appendChild(bar2);
    let buttons = [];
    let builtFor = "post";
    let current4 = null;
    let lastPicked = "";
    let quietUntil = 0;
    let timer4 = 0;
    let pending3 = 0;
    function build2(context = builtFor) {
      builtFor = context;
      buttons = getButtons(context);
      bar2.textContent = "";
      buttons.forEach((def, index2) => {
        const el2 = doc.createElement("button");
        el2.type = "button";
        el2.className = `askx-btn ${def.className || ""}`.trim();
        el2.title = def.prompts === false ? def.label : `${def.label}（双击：用上次的提示词并发送；右键：选最近的提示词）`;
        el2.setAttribute("aria-label", def.label);
        el2.dataset.index = String(index2);
        if (def.icon) el2.innerHTML = def.icon;
        else {
          if (def.iconUrl) {
            const icon2 = doc.createElement("span");
            icon2.className = "askx-btn-icon";
            el2.appendChild(icon2);
            void paintIcon(icon2, def.iconUrl);
          }
          const text = doc.createElement("span");
          text.className = "askx-btn-label";
          text.textContent = def.text || def.label;
          el2.appendChild(text);
        }
        for (const [key, value] of Object.entries(def.data || {})) el2.dataset[key] = value;
        bar2.appendChild(el2);
      });
    }
    function hide() {
      win.clearTimeout(pending3);
      pending3 = 0;
      closePromptMenu();
      current4 = null;
      lastPoint = null;
      bar2.hidden = true;
    }
    let lastPoint = null;
    let downPoint = null;
    let downText = "";
    function place2(rect, point) {
      bar2.hidden = false;
      const w4 = bar2.offsetWidth || 40;
      const h4 = bar2.offsetHeight || 36;
      const anchorX = point ? point.x - w4 / 2 : rect.left;
      const anchorTop = point ? point.y - h4 - 10 : rect.top - h4 - 8;
      const anchorBottom = point ? point.y + 12 : rect.bottom + 8;
      const left = Math.max(8, Math.min(win.innerWidth - w4 - 8, anchorX));
      let top = anchorTop;
      if (top < 8) top = Math.max(8, Math.min(win.innerHeight - h4 - 8, anchorBottom));
      bar2.style.left = `${Math.round(left)}px`;
      bar2.style.top = `${Math.round(top)}px`;
    }
    function refresh2() {
      const sel2 = currentSelection(win);
      if (sel2 && sel2.context !== builtFor) build2(sel2.context);
      if (!sel2 || !buttons.length) {
        hide();
        lastPoint = null;
        if (Date.now() > quietUntil) lastPicked = "";
        return;
      }
      if (lastPicked && sel2.text === lastPicked && Date.now() <= quietUntil) {
        hide();
        return;
      }
      if (!bar2.hidden && current4 && current4.text === sel2.text) {
        current4 = sel2;
        return;
      }
      lastPicked = "";
      current4 = sel2;
      place2(sel2.rect, lastPoint);
    }
    let dragging = false;
    const KEY_PAUSE_MS = 350;
    function schedule5(event) {
      if (event?.target?.closest?.(`.${ROOT_CLASS}, .askx-prompt-menu`)) return;
      win.clearTimeout(timer4);
      if (event?.type === "keyup") lastPoint = null;
      if (event?.type === "selectionchange" || event?.type === "keyup") {
        if (dragging) return;
        timer4 = win.setTimeout(refresh2, KEY_PAUSE_MS);
        return;
      }
      timer4 = win.setTimeout(refresh2, 0);
    }
    function onDown(event) {
      if (event.button !== 0 || event.target?.closest?.(`.${ROOT_CLASS}, .askx-prompt-menu`)) return;
      dragging = true;
      lastPoint = null;
      downPoint = { x: event.clientX, y: event.clientY };
      downText = win.getSelection?.()?.toString() || "";
      win.clearTimeout(timer4);
      hide();
    }
    function onUp(event) {
      const wasDragging = dragging;
      dragging = false;
      if (!wasDragging || event.button !== 0 || event.target?.closest?.(`.${ROOT_CLASS}, .askx-prompt-menu`)) return;
      const sel2 = currentSelection(win);
      if (!sel2) {
        lastPoint = null;
        hide();
        return;
      }
      const moved = downPoint ? Math.hypot(event.clientX - downPoint.x, event.clientY - downPoint.y) : 99;
      if (moved < 4 && event.detail < 2 && sel2.text === downText) {
        lastPoint = null;
        hide();
        return;
      }
      const r3 = sel2.rect;
      const x4 = event.clientX;
      const y3 = event.clientY;
      const nearRect = Number.isFinite(x4) && Number.isFinite(y3) && x4 >= r3.left - 48 && x4 <= r3.right + 48 && y3 >= r3.top - 48 && y3 <= r3.bottom + 48;
      lastPoint = nearRect ? { x: x4, y: y3 } : null;
      schedule5(event);
    }
    bar2.addEventListener("mousedown", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    function fire(picked, def, event, prompt, options) {
      lastPicked = picked.text;
      quietUntil = Date.now() + 2e3;
      hide();
      try {
        win.getSelection()?.removeAllRanges();
      } catch {
      }
      onAsk(picked, def, event, prompt, options);
    }
    bar2.addEventListener("click", (event) => {
      const target2 = event.target.closest("button");
      if (!target2 || !current4) return;
      event.preventDefault();
      event.stopPropagation();
      const picked = current4;
      const def = buttons[Number(target2.dataset.index)];
      if (!def || def.prompts === false) {
        fire(picked, def, event);
        return;
      }
      win.clearTimeout(pending3);
      pending3 = 0;
      if (event.detail >= 2) {
        const last3 = recentPrompts2()[0];
        fire(picked, def, event, last3, { send: Boolean(last3) });
        return;
      }
      pending3 = win.setTimeout(() => {
        pending3 = 0;
        fire(picked, def, event);
      }, DOUBLE_MS);
    });
    bar2.addEventListener("contextmenu", (event) => {
      const target2 = event.target.closest("button");
      const def = target2 && buttons[Number(target2.dataset.index)];
      event.preventDefault();
      event.stopPropagation();
      if (!def || def.prompts === false || !current4) return;
      const picked = current4;
      openPromptMenu(doc, target2, recentPrompts2(), (prompt) => fire(picked, def, event, prompt));
    });
    const stopTheme2 = watchTheme(doc, (theme2) => {
      bar2.dataset.theme = theme2;
    });
    build2();
    doc.addEventListener("mousedown", onDown, true);
    doc.addEventListener("mouseup", onUp);
    doc.addEventListener("keyup", schedule5);
    doc.addEventListener("selectionchange", schedule5);
    win.addEventListener("scroll", hide, true);
    win.addEventListener("resize", hide);
    return {
      element: bar2,
      rebuild: () => build2(),
      refresh: refresh2,
      hide,
      destroy() {
        win.clearTimeout(timer4);
        stopTheme2();
        doc.removeEventListener("mousedown", onDown, true);
        doc.removeEventListener("mouseup", onUp);
        doc.removeEventListener("keyup", schedule5);
        doc.removeEventListener("selectionchange", schedule5);
        win.removeEventListener("scroll", hide, true);
        win.removeEventListener("resize", hide);
        bar2.remove();
      }
    };
  }

  // src/plugins/inputHistory.js
  var MAX_MIN = 10;
  var MAX_MAX = 500;
  var DEDUPE_MS = 2e3;
  var HUD = "askx-ih-hud";
  var STYLE_ID = "askx-input-history";
  var cleanList = (value) => Array.isArray(value) ? value.filter((x4) => typeof x4 === "string" && x4.trim()) : void 0;
  var settings = definePluginSettings({
    maxEntries: {
      type: OptionType.SLIDER,
      label: "最多保存条数",
      description: "超出后丢掉最早的。",
      min: MAX_MIN,
      max: MAX_MAX,
      default: 100
    },
    promptOnly: {
      type: OptionType.BOOLEAN,
      label: "只记录提示词",
      description: "去掉引用的原文（> 开头的行）、来源链接等 Ask X 写进去的内容，只保存你自己写的提示词。只有引用、没写提示词时不记录。",
      default: true
    },
    skipPrivate: {
      type: OptionType.BOOLEAN,
      label: "无痕对话不记录",
      description: "在 Private Chat 里发的内容不存进历史。",
      default: true
    },
    history: {
      type: OptionType.COMPONENT,
      stacked: true,
      label: "历史记录",
      description: "保存在本机的脚本管理器里。可以搜索、复制和删除。",
      component: (doc, layer) => historyPanel(doc, layer)
    },
    entries: {
      type: OptionType.COMPONENT,
      hidden: true,
      keepOnReset: true,
      validate: cleanList,
      default: []
    }
  });
  var cursor = -1;
  var draft = "";
  var head = "";
  var shown = null;
  var field2 = null;
  var recent2 = /* @__PURE__ */ new Map();
  var normalize = (text) => String(text ?? "").replace(/​/g, "").replace(/\r\n?/g, "\n").replace(/\s+$/u, "");
  var inserted = [];
  var offInsert = null;
  var escapeRe = (s3) => s3.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function isQuoteLine(line, quotes) {
    if (/^\s*>/.test(line)) return true;
    if (/^\s*(\S{0,12}[:：]\s*)?https?:\/\/\S+\s*$/u.test(line)) return true;
    return quotes.some((q4) => q4.author && new RegExp(`^\\s*(\\S{0,12}[:：]\\s*)?@?${escapeRe(String(q4.author).replace(/^@/, ""))}\\s*$`).test(line));
  }
  function promptOnly(text, quotes = inserted) {
    let value = normalize(text);
    for (const q4 of quotes) {
      if (q4.text && q4.text.length > 1) value = value.split(q4.text).join("\0");
    }
    const lines = value.split("\n").filter((line) => !isQuoteLine(line, quotes) && !/^\s*(\S{0,12}[:：]\s*)?\u0000[\s\u0000]*$/u.test(line)).map((line) => line.replace(/\u0000/g, ""));
    return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }
  function splitQuote(text, quotes = inserted) {
    const value = String(text ?? "");
    const lines = value.split("\n");
    let n2 = 0;
    let seen2 = false;
    while (n2 < lines.length) {
      const line = lines[n2];
      const trimmed = line.trim();
      const quoted = isQuoteLine(line, quotes) || trimmed && quotes.some((q4) => q4.text && q4.text.includes(trimmed));
      if (!quoted && trimmed) break;
      if (quoted) seen2 = true;
      n2 += 1;
    }
    if (!seen2) return { head: "", body: value };
    const head2 = lines.slice(0, n2).join("\n");
    const rest = lines.slice(n2).join("\n");
    return n2 >= lines.length ? { head: value.replace(/\n*$/u, "\n\n"), body: "" } : { head: `${head2}
`, body: rest };
  }
  function entries() {
    return settings.store.entries;
  }
  function recentPrompts(limit = 8) {
    const out = [];
    for (const entry of [...entries()].reverse()) {
      const prompt = promptOnly(entry, []);
      if (prompt && !out.includes(prompt)) out.push(prompt);
      if (out.length >= limit) break;
    }
    return out;
  }
  function pushEntry(text, now2 = Date.now()) {
    const value = normalize(text);
    if (!value.trim()) return false;
    if (recent2.has(value) && now2 - recent2.get(value) < DEDUPE_MS) return false;
    recent2.set(value, now2);
    if (recent2.size > 20) recent2.delete(recent2.keys().next().value);
    const list2 = entries().filter((e3) => e3 !== value);
    list2.push(value);
    const max = Math.min(MAX_MAX, Math.max(MAX_MIN, settings.store.maxEntries));
    settings.store.entries = list2.slice(-max);
    return true;
  }
  function cleanEntries() {
    const list2 = entries();
    const clean = [...new Set(list2.map((e3) => promptOnly(e3, [])).filter((e3) => e3.trim()).reverse())].reverse();
    if (clean.length !== list2.length || clean.some((e3, i3) => e3 !== list2[i3])) settings.store.entries = clean;
  }
  function removeEntry(index2) {
    settings.store.entries = entries().filter((_3, i3) => i3 !== index2);
  }
  function isComposer(target2) {
    if (!target2 || !rootOf(target2, target2.ownerDocument)) return false;
    return target2.tagName === "TEXTAREA" || target2.isContentEditable && target2.getAttribute("role") === "textbox";
  }
  var writing = false;
  function placeCaret(area, atStart2) {
    if (area.tagName === "TEXTAREA") {
      const pos = atStart2 ? 0 : area.value.length;
      try {
        area.setSelectionRange(pos, pos);
      } catch {
      }
      return;
    }
    const doc = area.ownerDocument;
    const range = doc.createRange();
    range.selectNodeContents(area);
    range.collapse(atStart2);
    const sel2 = doc.getSelection();
    sel2.removeAllRanges();
    sel2.addRange(range);
  }
  function setText(area, text, caretAtStart) {
    shown = text;
    if (area.tagName === "TEXTAREA") {
      writeTextarea(area, text);
      placeCaret(area, caretAtStart);
      return;
    }
    writing = true;
    void writeEditable(area, text).finally(() => {
      writing = false;
      placeCaret(area, caretAtStart);
    });
  }
  function stopBrowsing() {
    cursor = -1;
    shown = null;
    hideHud();
  }
  function step(area, older) {
    const list2 = entries();
    if (!list2.length) return false;
    if (cursor < 0) {
      if (!older) return false;
      draft = readValue(area);
      head = settings.store.promptOnly ? splitQuote(draft).head : "";
      cursor = list2.length;
    }
    const next = older ? cursor - 1 : cursor + 1;
    if (next < 0) return true;
    if (next >= list2.length) {
      setText(area, draft, false);
      stopBrowsing();
      return true;
    }
    cursor = next;
    field2 = area;
    setText(area, head + list2[next], older);
    showHud(area, `${next + 1} / ${list2.length}`);
    return true;
  }
  function restoreDraft(area) {
    setText(area, draft, false);
    stopBrowsing();
  }
  function aroundCaret(area, before) {
    const doc = area.ownerDocument;
    const sel2 = doc.getSelection();
    if (!sel2 || !sel2.rangeCount || !sel2.isCollapsed || !area.contains(sel2.anchorNode)) return null;
    const range = doc.createRange();
    range.selectNodeContents(area);
    if (before) range.setEnd(sel2.anchorNode, sel2.anchorOffset);
    else range.setStart(sel2.anchorNode, sel2.anchorOffset);
    return range.toString();
  }
  function atStart(area) {
    const top = settings.store.promptOnly ? splitQuote(readValue(area)).head : "";
    const squash = (s3) => s3.replace(/[\s\u200B]/g, "");
    if (area.tagName === "TEXTAREA") {
      if (area.selectionStart !== area.selectionEnd) return false;
      return area.selectionStart === 0 || Boolean(top) && squash(area.value.slice(0, area.selectionStart)) === squash(top);
    }
    const text = aroundCaret(area, true);
    return text !== null && (!squash(text) || Boolean(top) && squash(text) === squash(top));
  }
  function atEnd(area) {
    if (area.tagName === "TEXTAREA") {
      const n2 = area.value.length;
      return area.selectionStart === n2 && area.selectionEnd === n2;
    }
    const text = aroundCaret(area, false);
    return text !== null && !text.replace(/[\u200B\n]/g, "");
  }
  function skip(area) {
    if (!settings.store.skipPrivate) return false;
    const root2 = rootOf(area);
    return Boolean(root2 && isPrivateOn(root2));
  }
  function capture(area) {
    if (!skip(area)) pushEntry(settings.store.promptOnly ? promptOnly(readValue(area)) : readValue(area));
    stopBrowsing();
  }
  function onKeyDown(event) {
    const area = event.target;
    if (!isComposer(area) || event.isComposing || event.keyCode === 229) return;
    if (event.key === "Escape" && cursor >= 0 && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      event.stopPropagation();
      restoreDraft(area);
      return;
    }
    if (event.key === "Enter" && !event.shiftKey && !event.altKey) {
      capture(area);
      return;
    }
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    if (event.shiftKey || event.metaKey || event.ctrlKey) return;
    const older = event.key === "ArrowUp";
    const value = readValue(area);
    const empty = !(settings.store.promptOnly ? splitQuote(value).body : value).trim();
    const edge = older ? atStart(area) || empty : atEnd(area) && cursor >= 0;
    if (!event.altKey && !edge) return;
    if (!step(area, older)) return;
    event.preventDefault();
    event.stopPropagation();
  }
  function onInput(event) {
    if (writing || cursor < 0 || !isComposer(event.target)) return;
    if (readValue(event.target) !== shown) stopBrowsing();
  }
  function onClick(event) {
    const button = event.target.closest?.('button, [role="button"]');
    if (!button) return;
    const root2 = rootOf(button, app.doc);
    if (!root2) return;
    const send = findButton(root2, xLabels().send);
    if (button !== send) return;
    const area = root2.querySelector('textarea, [contenteditable="true"][role="textbox"]');
    if (area) capture(area);
  }
  function showHud(area, text) {
    const doc = area.ownerDocument;
    let hud = doc.querySelector(`.${HUD}`);
    if (!hud) {
      hud = el(doc, "button", { type: "button", class: HUD, title: tr("浏览输入历史", doc), onmousedown: (e3) => e3.preventDefault(), onclick: () => openPicker(doc) });
      doc.body.appendChild(hud);
    }
    hud.textContent = text;
    hud.dataset.theme = pageTheme(doc);
    const box = area.getBoundingClientRect();
    hud.style.top = `${Math.round(box.top - 26)}px`;
    hud.style.left = `${Math.round(box.right - 64)}px`;
  }
  function onFocusOut(event) {
    if (event.target === field2 && !event.relatedTarget?.closest?.(`.${HUD}`)) hideHud();
  }
  function hideHud() {
    app.doc?.querySelector(`.${HUD}`)?.remove();
  }
  function historyPanel(doc, layer, { onUse } = {}) {
    const root2 = el(doc, "div", { class: "askx-ih-panel" });
    const search2 = el(doc, "input", { type: "text", class: "askx-input", placeholder: tr("搜索历史", doc), "aria-label": tr("搜索历史", doc) });
    const count2 = el(doc, "span", { class: "askx-label-desc" });
    const clear3 = el(doc, "button", {
      type: "button",
      class: "askx-button askx-button-secondary",
      text: tr("清空历史", doc),
      onclick: () => confirmDialog(doc, layer, {
        title: tr("清空输入历史", doc),
        description: tr("删除所有保存的提问？此操作无法撤销。", doc),
        confirmText: tr("清空", doc),
        onConfirm: () => {
          settings.store.entries = [];
          render4();
        }
      })
    });
    const list2 = el(doc, "div", { class: "askx-ih-list" });
    const render4 = () => {
      const all = entries();
      const needle = search2.value.trim().toLowerCase();
      const rows = all.map((text, index2) => ({ text, index: index2 })).filter((r3) => !needle || r3.text.toLowerCase().includes(needle)).reverse();
      search2.hidden = !all.length;
      clear3.disabled = !all.length;
      count2.textContent = needle ? t3(`${rows.length} 条匹配`, `${rows.length} matching`, doc) : t3(`共 ${all.length} 条`, `${all.length} total`, doc);
      list2.textContent = "";
      if (!rows.length) {
        list2.appendChild(el(doc, "p", { class: "askx-paragraph askx-ih-empty", text: tr(all.length ? "没有匹配的记录。" : "还没有保存的提问。", doc) }));
        return;
      }
      for (const r3 of rows) {
        const body = el(doc, "span", { class: "askx-ih-body", text: r3.text });
        const main2 = el(doc, "div", { class: "askx-ih-main", role: "button", tabindex: "0", title: tr("展开 / 收起", doc), onclick: () => item.classList.toggle("askx-ih-open") });
        main2.appendChild(body);
        const actions = [
          onUse ? el(doc, "button", { type: "button", class: "askx-card-btn", title: tr("使用", doc), "aria-label": tr("使用", doc), html: ICONS.cornerDownLeft, onclick: () => onUse(r3.text, r3.index) }) : null,
          el(doc, "button", { type: "button", class: "askx-card-btn", title: tr("复制", doc), "aria-label": tr("复制", doc), html: ICONS.copy, onclick: () => {
            try {
              void doc.defaultView.navigator.clipboard.writeText(r3.text);
            } catch {
            }
          } }),
          el(doc, "button", { type: "button", class: "askx-card-btn", title: tr("删除", doc), "aria-label": tr("删除", doc), html: ICONS.trash, onclick: () => {
            removeEntry(r3.index);
            render4();
          } })
        ];
        const item = el(doc, "div", { class: "askx-ih-item" }, [
          el(doc, "span", { class: "askx-ih-index", text: String(r3.index + 1) }),
          main2,
          el(doc, "div", { class: "askx-ih-actions" }, actions)
        ]);
        list2.appendChild(item);
      }
    };
    search2.addEventListener("input", render4);
    root2.append(search2, el(doc, "div", { class: "askx-ih-meta" }, [count2, clear3]), list2);
    render4();
    return root2;
  }
  function openPicker(doc) {
    const area = field2;
    doc.querySelector(".askx-layer")?.remove();
    const layer = el(doc, "div", { class: "askx-layer", "data-theme": pageTheme(doc) });
    const close = () => {
      layer.remove();
      doc.removeEventListener("keydown", onKey2, true);
    };
    const onKey2 = (e3) => {
      if (e3.key !== "Escape") return;
      e3.stopPropagation();
      const modals2 = layer.querySelectorAll("[data-askx-modal]");
      if (modals2.length > 1) modals2[modals2.length - 1].remove();
      else close();
    };
    const use = (text, index2) => {
      close();
      if (!area?.isConnected) return;
      if (cursor < 0) {
        draft = readValue(area);
        head = settings.store.promptOnly ? splitQuote(draft).head : "";
      }
      cursor = index2;
      setText(area, head + text, false);
      area.focus();
      showHud(area, `${index2 + 1} / ${entries().length}`);
    };
    const dialog = el(doc, "div", { class: "askx-dialog", role: "dialog", "aria-modal": "true", "aria-label": tr("输入历史", doc) }, [
      el(doc, "button", { type: "button", class: "askx-icon-btn askx-dialog-close", "aria-label": tr("关闭", doc), title: tr("关闭", doc), html: ICONS.close, onclick: close }),
      el(doc, "div", { class: "askx-dialog-header" }, [
        el(doc, "h2", { class: "askx-dialog-title", text: tr("输入历史", doc) }),
        el(doc, "p", { class: "askx-dialog-desc", text: tr("点一条展开全文，点“使用”放回输入框。", doc) })
      ]),
      el(doc, "div", { class: "askx-separator", role: "separator" }),
      historyPanel(doc, layer, { onUse: use })
    ]);
    const box = el(doc, "div", { class: "askx-overlay", "data-askx-modal": "", onmousedown: (e3) => {
      if (e3.target === box) close();
    } }, [dialog]);
    layer.appendChild(box);
    layer.addEventListener("keydown", (e3) => {
      if (e3.key !== "Escape") e3.stopPropagation();
    });
    doc.body.appendChild(layer);
    doc.addEventListener("keydown", onKey2, true);
  }
  var CSS = `
.${HUD} { position: fixed; z-index: 2147483000; min-width: 56px; padding: 2px 10px; border: 1px solid rgba(113, 118, 123, 0.5); border-radius: 9999px;
  background: rgba(0, 0, 0, 0.85); color: #e7e9ea; font: 500 12px/18px TwitterChirp, -apple-system, BlinkMacSystemFont, sans-serif; cursor: pointer; text-align: center; }
.${HUD}[data-theme="light"] { background: rgba(255, 255, 255, 0.92); color: #0f1419; }
.${HUD}:hover { border-color: #1d9bf0; }
.askx-ih-panel { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.askx-ih-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.askx-ih-list { display: flex; flex-direction: column; gap: 4px; max-height: 320px; overflow-y: auto; }
.askx-ih-item { display: flex; align-items: flex-start; gap: 8px; padding: 6px 4px 6px 8px; border-radius: 10px; }
.askx-ih-item:hover { background: var(--askx-d-hover); }
.askx-ih-index { flex: 0 0 auto; min-width: 20px; color: var(--askx-d-muted); font-size: 12px; line-height: 20px; text-align: right; }
.askx-ih-main { flex: 1 1 auto; min-width: 0; cursor: pointer; }
.askx-ih-body { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; white-space: pre-wrap; word-break: break-word; font-size: 14px; line-height: 20px; }
.askx-ih-open .askx-ih-body { display: block; -webkit-line-clamp: unset; }
.askx-ih-actions { display: flex; flex: 0 0 auto; gap: 2px; }
.askx-ih-empty { color: var(--askx-d-muted); }
`;
  var inputHistory_default = definePlugin({
    name: "InputHistory",
    description: "在 Grok 输入框里用 ↑ ↓ 调出以前发过的提问，像终端一样；Esc 恢复草稿，点计数可以搜索和挑选历史（移植自 void++）。",
    icon: ICONS.history,
    tags: ["composer"],
    enabledByDefault: true,
    settings,
    start() {
      const doc = app.doc;
      if (!doc.getElementById(STYLE_ID)) {
        const style = doc.createElement("style");
        style.id = STYLE_ID;
        style.textContent = CSS;
        (doc.head || doc.documentElement).appendChild(style);
      }
      if (settings.store.promptOnly) cleanEntries();
      offInsert = on2("askInsert", (quote) => {
        inserted.push(quote);
        if (inserted.length > 20) inserted.shift();
      });
      doc.addEventListener("keydown", onKeyDown, true);
      doc.addEventListener("input", onInput, true);
      doc.addEventListener("click", onClick, true);
      doc.addEventListener("focusout", onFocusOut, true);
    },
    onSettingsChange() {
      if (settings.store.promptOnly) cleanEntries();
    },
    stop() {
      const doc = app.doc;
      offInsert?.();
      offInsert = null;
      doc.removeEventListener("keydown", onKeyDown, true);
      doc.removeEventListener("input", onInput, true);
      doc.removeEventListener("click", onClick, true);
      doc.removeEventListener("focusout", onFocusOut, true);
      stopBrowsing();
      doc.getElementById(STYLE_ID)?.remove();
    }
  });

  // src/plugins/askGrok.js
  var toolbar = null;
  var unsubscribe = null;
  var busy = false;
  function toolbarButtons(context = "post") {
    const buttons = [];
    for (const plugin of app.manager.enabledPlugins()) {
      if (typeof plugin.toolbarButtons !== "function") continue;
      for (const button of plugin.toolbarButtons(context)) {
        if ((button.contexts || ["post"]).includes(context)) buttons.push({ ...button, plugin: plugin.name });
      }
    }
    return buttons.sort((a3, b3) => (a3.order ?? 50) - (b3.order ?? 50));
  }
  function buildRequest(selection, trigger) {
    const ctx2 = {
      selection,
      trigger,
      template: DEFAULT_TEMPLATE,
      // A prompt picked with a double or right click; appended to the quote
      // unless a plugin (PostGrok) puts it in its own template.
      prompt: trigger?.prompt || "",
      maxLength: 2e3,
      plan: { newChat: false, privateMode: "keep", writeMode: "append", autoSend: false }
    };
    const hooks2 = app.manager.enabledPlugins().filter((p3) => typeof p3.onAsk === "function").sort((a3, b3) => (a3.askOrder ?? 50) - (b3.askOrder ?? 50));
    for (const plugin of hooks2) plugin.onAsk(ctx2);
    if (trigger?.send) ctx2.plan.autoSend = true;
    if (selection?.context === "grok") {
      ctx2.plan.newChat = false;
      ctx2.plan.privateMode = "keep";
    }
    return ctx2;
  }
  async function ask(selection, trigger = { id: "ask" }) {
    if (busy) return null;
    const ctx2 = buildRequest(selection, trigger);
    const text = cleanSelection(selection?.text, ctx2.maxLength);
    if (!text) {
      const result = { ok: false, reason: "empty" };
      emit("askResult", { result, ctx: ctx2 });
      return result;
    }
    const source = findPostSource(selection.node);
    const quoted = renderTemplate(ctx2.template, { text, url: source.url, author: source.author });
    const prompt = ctx2.prompt ? appendPrompt(quoted, ctx2.prompt) : quoted;
    emit("askInsert", { text, url: source.url, author: source.author });
    busy = true;
    try {
      const result = selection.context === "grok" ? await followUp(selection, prompt, ctx2.plan) : await askGrok(prompt, ctx2.plan, app.doc);
      if (result.ok && !result.sent) result.composer?.focus();
      emit("askResult", { result, ctx: ctx2 });
      return result;
    } catch (error) {
      console.error("[Ask X]", error);
      const result = { ok: false, reason: "error" };
      emit("askResult", { result, ctx: ctx2 });
      return result;
    } finally {
      busy = false;
    }
  }
  async function followUp(selection, prompt, plan) {
    const root2 = rootOf(selection.node, app.doc);
    const composer = getComposer(root2);
    if (!composer) return { ok: false, reason: "no-composer" };
    if (!await writePrompt(composer, prompt, plan.writeMode)) return { ok: false, reason: "write-failed" };
    let sent = false;
    const notes = [];
    if (plan.autoSend) {
      sent = await sendPrompt(root2);
      if (!sent) notes.push("send-failed");
    }
    return { ok: true, sent, followUp: true, notes, composer };
  }
  var askGrok_default = definePlugin({
    name: "AskGrok",
    description: "划词后弹出工具条，点引号把选中文字和推文链接写进 Grok 小窗。其他插件都挂在它上面。",
    icon: ICONS.quote,
    required: true,
    tags: ["composer"],
    askOrder: 0,
    toolbarButtons: () => [{ id: "ask", label: tr("问 Grok", app.doc), icon: ICONS.quote, className: "askx-main", order: 0 }],
    start() {
      toolbar = createToolbar({
        getButtons: toolbarButtons,
        onAsk: (selection, button, event, prompt, options) => void ask(selection, { ...button, altKey: Boolean(event?.altKey), prompt, send: Boolean(options?.send) }),
        recentPrompts
      });
      unsubscribe = app.manager.subscribe(() => toolbar?.rebuild());
    },
    stop() {
      unsubscribe?.();
      toolbar?.destroy();
      toolbar = null;
    }
  });

  // src/grokScope.js
  var PAGE_FLAG = "data-askx-grok-page";
  var GROK = `:is(${DRAWER}, html[${PAGE_FLAG}] main)`;
  var users = /* @__PURE__ */ new Set();
  var observer = null;
  var schedule = null;
  var lastPage = null;
  function sync(doc) {
    const page2 = onGrokPage(doc);
    if (page2 !== lastPage) {
      lastPage = page2;
      doc.documentElement.toggleAttribute(PAGE_FLAG, page2);
    }
    for (const fn2 of users) {
      try {
        fn2(doc);
      } catch (error) {
        console.error("[Ask X] grok scope update failed", error);
      }
    }
  }
  function watchGrok(doc, onChange = () => {
  }) {
    users.add(onChange);
    if (!observer) {
      const view = doc.defaultView;
      schedule = timeThrottle(view, () => sync(doc), 120);
      observer = new view.MutationObserver((records2) => {
        if (onGrokPage(doc) !== lastPage || touchesGrok(records2, doc)) schedule();
      });
      observer.observe(doc.body, { childList: true, subtree: true });
    }
    sync(doc);
    return () => {
      users.delete(onChange);
      if (users.size) return;
      observer?.disconnect();
      observer = null;
      schedule?.cancel();
      schedule = null;
      lastPage = null;
      doc.documentElement.removeAttribute(PAGE_FLAG);
    };
  }
  function addStyle(doc, id, css5) {
    let style = doc.getElementById(id);
    if (!style) {
      style = doc.createElement("style");
      style.id = id;
      (doc.head || doc.documentElement).appendChild(style);
    }
    if (style.textContent !== css5) style.textContent = css5;
    return style;
  }

  // src/plugins/toasts.js
  var DURATION_MS = 2600;
  var FAILURES = {
    empty: "没有可用的划词。",
    "no-drawer": "这个页面没有 Grok 小窗（Grok 全页里请直接输入）。",
    "not-ready": "Grok 小窗没能展开，请稍后再试。",
    "no-composer": "找不到 Grok 输入框。",
    "write-failed": "无法写入 Grok 输入框。"
  };
  var settings2 = definePluginSettings({
    quietWhenShown: {
      type: OptionType.BOOLEAN,
      label: "小窗开着时不提示成功",
      description: "内容已经写进你眼前的 Grok 小窗时，不再弹“已写入/已发送”；出错、无痕切换失败、自动发送失败照样提示。",
      default: true
    }
  });
  var off = null;
  var timer = 0;
  var WARNINGS = ["private-unavailable", "send-failed"];
  function needsToast({ result }, doc = app.doc, opts = settings2.store) {
    if (!result.ok) return true;
    if (result.notes?.some((n2) => WARNINGS.includes(n2))) return true;
    return !(opts.quietWhenShown && isGrokShown(doc));
  }
  function describe({ result, ctx: ctx2 }, doc = app.doc) {
    if (!result.ok) return { kind: "error", text: tr(FAILURES[result.reason] || "发送到 Grok 失败。", doc) };
    if (isEn(doc)) {
      const where2 = result.private ? "Private Chat" : ctx2.plan.newChat && !result.followUp ? "new chat" : "current chat";
      let text2 = result.sent ? `Sent to Grok in ${where2}.` : `Inserted into Grok ${where2}.`;
      if (result.notes?.includes("private-unavailable")) text2 += " (Private mode unavailable)";
      if (result.notes?.includes("send-failed")) text2 += " (Auto-send failed; please send manually)";
      return { kind: result.private ? "private" : "info", text: text2 };
    }
    const where = result.private ? "无痕对话" : ctx2.plan.newChat && !result.followUp ? "新对话" : "当前对话";
    let text = result.sent ? `已在${where}中发送给 Grok。` : `已写入 Grok ${where}。`;
    if (result.notes?.includes("private-unavailable")) text += "（无痕切换失败）";
    if (result.notes?.includes("send-failed")) text += "（自动发送失败，请手动发送）";
    return { kind: result.private ? "private" : "info", text };
  }
  function showToast(text, kind2 = "info", doc = app.doc, { duration = DURATION_MS, closable = false, detail = "", onClick: onClick6 = null } = {}) {
    doc.querySelector(".askx-toast")?.remove();
    const node2 = doc.createElement("div");
    node2.className = "askx-toast";
    node2.dataset.kind = kind2;
    node2.setAttribute("role", "status");
    const title = doc.createElement("div");
    title.className = "askx-toast-text";
    title.textContent = text;
    node2.appendChild(title);
    if (detail) {
      const line = doc.createElement("div");
      line.className = "askx-toast-detail";
      line.textContent = detail;
      node2.appendChild(line);
    }
    if (closable) {
      const close = doc.createElement("button");
      close.type = "button";
      close.className = "askx-toast-close";
      close.setAttribute("aria-label", tr("关闭", doc));
      close.textContent = "×";
      close.addEventListener("click", (event) => {
        event.stopPropagation();
        node2.remove();
      });
      node2.appendChild(close);
      node2.dataset.closable = "true";
    }
    if (onClick6) {
      node2.style.cursor = "pointer";
      node2.addEventListener("click", () => {
        node2.remove();
        onClick6();
      });
    }
    doc.body.appendChild(node2);
    clearTimeout(timer);
    if (duration > 0) timer = setTimeout(() => node2.remove(), duration);
    return node2;
  }
  var toasts_default = definePlugin({
    name: "Toasts",
    description: "在页面底部提示结果：写入了哪种对话、无痕是否生效、出了什么错。",
    icon: ICONS.bell,
    tags: ["notifications"],
    enabledByDefault: true,
    settings: settings2,
    start() {
      off = on2("askResult", (event) => {
        if (!needsToast(event)) return;
        const { kind: kind2, text } = describe(event);
        showToast(text, kind2);
      });
    },
    stop() {
      off?.();
      app.doc.querySelector(".askx-toast")?.remove();
    }
  });

  // src/plugins/autoReconnect.js
  var settings3 = definePluginSettings({
    delay: {
      type: OptionType.SLIDER,
      label: "等待秒数",
      description: "断连后等几秒再自动点击 Reconnect。",
      min: 0,
      max: 10,
      default: 1
    },
    maxAttempts: {
      type: OptionType.SLIDER,
      label: "每分钟最多重连次数",
      description: "1 分钟内最多自动重连几次，避免网络彻底断开时死循环。",
      min: 1,
      max: 10,
      default: 3
    }
  });
  var RECONNECT_LABELS = [
    "Reconnect",
    "Try reconnecting",
    "重新连接",
    "重连",
    "重新連線",
    "再接続",
    "다시 연결"
  ];
  var FALLBACK_LABELS = ["retry", "try again", "重试", "再试一次"];
  var DISCONNECT_RE = /grok has been disconnected|please try reconnecting|已断开连接|连接已断开|連線已中斷/i;
  var WINDOW_MS = 6e4;
  var norm = (s3) => String(s3 || "").replace(/\s+/g, " ").trim().toLowerCase();
  var isDisabled = (b3) => Boolean(b3.disabled || b3.getAttribute("aria-disabled") === "true");
  function reconnectRoots(doc) {
    const roots3 = [];
    const drawer = getDrawer(doc);
    if (drawer) roots3.push(drawer);
    if (onGrokPage(doc)) {
      const main2 = doc.querySelector("main");
      if (main2 && !roots3.includes(main2)) roots3.push(main2);
    }
    return roots3;
  }
  function matchesAny(el2, wanted) {
    const aria = norm(el2.getAttribute("aria-label"));
    const text = norm(el2.textContent);
    return aria && wanted.includes(aria) || text && wanted.includes(text);
  }
  function hasDisconnectContext(button, root2) {
    for (let el2 = button.parentElement, depth = 0; el2 && el2 !== root2 && depth < 4; el2 = el2.parentElement, depth += 1) {
      if (DISCONNECT_RE.test(el2.textContent || "")) return true;
    }
    return false;
  }
  function findReconnect(root2) {
    if (!root2) return null;
    const wanted = RECONNECT_LABELS.map(norm);
    const buttons = [...root2.querySelectorAll('button, [role="button"]')];
    let fallback = null;
    for (let i3 = buttons.length - 1; i3 >= 0; i3 -= 1) {
      const b3 = buttons[i3];
      if (isDisabled(b3) || b3.closest('textarea, [contenteditable="true"], .askx-um, .askx-toolbar, .askx-modal')) continue;
      if (matchesAny(b3, wanted)) return b3;
      if (!fallback && matchesAny(b3, FALLBACK_LABELS) && hasDisconnectContext(b3, root2)) fallback = b3;
    }
    return fallback;
  }
  var tried = /* @__PURE__ */ new WeakSet();
  var attempts = [];
  var pending = 0;
  function check(doc = app.doc, now2 = Date.now()) {
    for (const root2 of reconnectRoots(doc)) {
      const button = findReconnect(root2);
      if (!button || tried.has(button)) continue;
      tried.add(button);
      attempts = attempts.filter((ts) => now2 - ts < WINDOW_MS);
      const limit = Math.max(1, Number(settings3.store.maxAttempts) || 3);
      if (attempts.length >= limit) return "cooldown";
      attempts.push(now2);
      const view = doc.defaultView;
      view.clearTimeout(pending);
      const waitMs = Math.max(0, Number(settings3.store.delay) || 0) * 1e3;
      pending = view.setTimeout(() => {
        pending = 0;
        if (!button.isConnected || isDisabled(button)) return;
        button.click();
        showToast(tr("Grok 连接已断开，已自动重新连接。", doc), "info", doc);
      }, waitMs);
      return "scheduled";
    }
    return null;
  }
  var stop = null;
  var autoReconnect_default = definePlugin({
    name: "AutoReconnect",
    description: "Grok 断开连接（Grok has been disconnected）时，自动点击 X 自带的 Reconnect 按钮重连。支持自定义等待秒数与每分钟重试上限。",
    icon: ICONS.reconnect,
    tags: ["chats"],
    enabledByDefault: true,
    settings: settings3,
    start() {
      stop = watchGrok(app.doc, (doc) => check(doc));
    },
    stop() {
      stop?.();
      stop = null;
      app.doc.defaultView.clearTimeout(pending);
      pending = 0;
    }
  });

  // src/plugins/autoRetry.js
  var settings4 = definePluginSettings({
    delay: {
      type: OptionType.SLIDER,
      label: "等待秒数",
      description: "出错后等几秒再自动重试。",
      min: 1,
      max: 10,
      default: 2
    }
  });
  var RETRY_LABELS = ["Retry", "Try again", "重试", "再试一次", "重新尝试", "重新整理"];
  var COOLDOWN_MS = 6e4;
  var tried2 = /* @__PURE__ */ new WeakSet();
  var lastAuto = -Infinity;
  var pending2 = 0;
  var label2 = (el2) => (el2.getAttribute("aria-label") || el2.textContent || "").trim().toLowerCase();
  function findRetry(root2) {
    const list2 = messageList(root2);
    const last3 = list2?.lastElementChild;
    if (!last3) return null;
    const wanted = RETRY_LABELS.map((l3) => l3.toLowerCase());
    for (let row2 = last3; row2; row2 = row2.previousElementSibling) {
      if (!row2.textContent.trim()) continue;
      return [...row2.querySelectorAll('button, [role="button"]')].find((b3) => wanted.includes(label2(b3)) && !b3.disabled) || null;
    }
    return null;
  }
  function check2(doc = app.doc, now2 = Date.now()) {
    for (const root2 of grokRoots(doc)) {
      const button = findRetry(root2);
      if (!button || tried2.has(button)) continue;
      tried2.add(button);
      if (now2 - lastAuto < COOLDOWN_MS) return "cooldown";
      lastAuto = now2;
      const view = doc.defaultView;
      view.clearTimeout(pending2);
      pending2 = view.setTimeout(() => {
        if (!button.isConnected) return;
        button.click();
        showToast(tr("Grok 回复出错，已自动重试一次。", doc), "info", doc);
      }, Math.max(1, settings4.store.delay) * 1e3);
      return "scheduled";
    }
    return null;
  }
  var stop2 = null;
  var autoRetry_default = definePlugin({
    name: "AutoRetry",
    description: "Grok 回复出错（Something went wrong）时，自动点一次 X 自带的 Retry。每次出错只重试一次，一分钟内最多一次（移植自 void++）。",
    icon: ICONS.retry,
    tags: ["chats"],
    enabledByDefault: true,
    settings: settings4,
    start() {
      stop2 = watchGrok(app.doc, (doc) => check2(doc));
    },
    stop() {
      stop2?.();
      stop2 = null;
      app.doc.defaultView.clearTimeout(pending2);
    }
  });

  // src/plugins/betterLinks.js
  var HIGHLIGHT = "askx-bare-link";
  var VISITED = "askx-bare-link-visited";
  var MAX_VISITED = 500;
  var settings5 = definePluginSettings({
    visitedColor: {
      type: OptionType.BOOLEAN,
      label: "已访问链接变色",
      description: "点过的域名链接改用紫色显示（移植自 void++）。",
      default: true
    }
  });
  function visitedList() {
    const list2 = app.manager?.pluginData?.("BetterLinks")?.visited;
    return Array.isArray(list2) ? list2 : [];
  }
  function markVisited(href) {
    const list2 = visitedList().filter((h4) => h4 !== href);
    list2.push(href);
    app.manager?.mergePluginData?.("BetterLinks", { visited: list2.slice(-MAX_VISITED) });
  }
  var STYLE_ID2 = "askx-better-links";
  var TLDS = "com|org|net|io|ai|dev|app|co|me|gg|tv|xyz|info|edu|gov|so|sh|tech|site|wiki|page|link|cn|jp|kr|uk|de|fr|ru|us|ca|au|in|eu|hk|tw|sg";
  var DOMAIN = new RegExp(`(?<![@\\w.-])(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+(?:${TLDS})(?![\\w-])(?:/[^\\s，。、；：！？）)」』"'<>]*)?`, "gi");
  var SKIP2 = 'a, code, pre, textarea, [contenteditable="true"], button, .askx-um';
  function findDomains(text) {
    const out = [];
    for (const m3 of text.matchAll(DOMAIN)) {
      const value = m3[0].replace(/[.,:;!?]+$/u, "");
      out.push({ index: m3.index, text: value });
    }
    return out;
  }
  function hrefFor(text) {
    return /^https?:\/\//i.test(text) ? text : `https://${text}`;
  }
  function textNodes(root2) {
    const doc = root2.ownerDocument;
    const walker = doc.createTreeWalker(root2, 4, {
      acceptNode: (n2) => n2.nodeValue && n2.nodeValue.includes(".") && !n2.parentElement?.closest(SKIP2) ? 1 : 3
    });
    const out = [];
    for (let n2 = walker.nextNode(); n2; n2 = walker.nextNode()) out.push(n2);
    return out;
  }
  function collect(doc = app.doc) {
    const found = [];
    for (const root2 of grokRoots(doc)) {
      const list2 = messageList(root2);
      if (!list2) continue;
      for (const node2 of textNodes(list2)) {
        for (const { index: index2, text } of findDomains(node2.nodeValue)) {
          const range = doc.createRange();
          range.setStart(node2, index2);
          range.setEnd(node2, index2 + text.length);
          found.push({ range, href: hrefFor(text) });
        }
      }
    }
    return found;
  }
  var links = [];
  function paint(doc) {
    links = collect(doc);
    const view = doc.defaultView;
    if (!view.CSS?.highlights || typeof view.Highlight !== "function") return;
    const visited = settings5.store.visitedColor ? new Set(visitedList()) : /* @__PURE__ */ new Set();
    const fresh = links.filter((l3) => !visited.has(l3.href)).map((l3) => l3.range);
    const seen2 = links.filter((l3) => visited.has(l3.href)).map((l3) => l3.range);
    if (fresh.length) view.CSS.highlights.set(HIGHLIGHT, new view.Highlight(...fresh));
    else view.CSS.highlights.delete(HIGHLIGHT);
    if (seen2.length) view.CSS.highlights.set(VISITED, new view.Highlight(...seen2));
    else view.CSS.highlights.delete(VISITED);
  }
  function linkAt(doc, x4, y3) {
    const pos = doc.caretPositionFromPoint?.(x4, y3);
    const cr = pos ? null : doc.caretRangeFromPoint?.(x4, y3);
    const node2 = pos ? pos.offsetNode : cr?.startContainer;
    const offset = pos ? pos.offset : cr?.startOffset;
    if (!node2 || node2.nodeType !== 3) return null;
    return links.find(({ range }) => range.startContainer === node2 && offset >= range.startOffset && offset <= range.endOffset && (() => {
      const r3 = range.getBoundingClientRect();
      return x4 >= r3.left && x4 <= r3.right && y3 >= r3.top && y3 <= r3.bottom;
    })()) || null;
  }
  var inGrok = (target2) => Boolean(target2?.closest?.('[data-testid="GrokDrawer"], html[data-askx-grok-page] main'));
  function onClick2(event) {
    if (event.button !== 0 || !links.length || !inGrok(event.target)) return;
    const doc = event.target.ownerDocument;
    if (doc.defaultView.getSelection?.()?.toString()) return;
    const hit = linkAt(doc, event.clientX, event.clientY);
    if (!hit) return;
    event.preventDefault();
    event.stopPropagation();
    doc.defaultView.open(hit.href, "_blank", "noopener");
    markVisited(hit.href);
    paint(doc);
  }
  var lastCursor = null;
  var movePoint = null;
  var scheduleMove = null;
  function applyHover() {
    const pt = movePoint;
    movePoint = null;
    if (!pt) return;
    const host2 = links.length ? pt.target?.closest?.('[data-testid="GrokDrawer"], html[data-askx-grok-page] main') : null;
    const over = Boolean(host2 && linkAt(pt.target.ownerDocument, pt.x, pt.y));
    if (over && host2) {
      host2.style.cursor = "pointer";
      lastCursor = host2;
    } else if (lastCursor) {
      lastCursor.style.removeProperty("cursor");
      lastCursor = null;
    }
  }
  function onMove(event) {
    if (!links.length) {
      if (lastCursor) {
        lastCursor.style.removeProperty("cursor");
        lastCursor = null;
      }
      return;
    }
    movePoint = { target: event.target, x: event.clientX, y: event.clientY };
    scheduleMove?.();
  }
  var stop3 = null;
  var betterLinks_default = definePlugin({
    name: "BetterLinks",
    description: "Grok 回复里只写了域名的地方（如 pearltrees.com）变成可点击的链接，在新标签页打开。不改动 X 的消息内容（移植自 void++）。",
    icon: ICONS.link,
    tags: ["messages"],
    enabledByDefault: true,
    settings: settings5,
    onSettingsChange: () => paint(app.doc),
    start() {
      const doc = app.doc;
      addStyle(doc, STYLE_ID2, `::highlight(${HIGHLIGHT}){color:rgb(29,155,240);text-decoration:underline;text-underline-offset:2px}::highlight(${VISITED}){color:rgb(149,117,205);text-decoration:underline;text-underline-offset:2px}`);
      scheduleMove = frameThrottle(doc.defaultView, applyHover);
      stop3 = watchGrok(doc, paint);
      doc.addEventListener("click", onClick2, true);
      doc.addEventListener("mousemove", onMove, { passive: true });
    },
    stop() {
      const doc = app.doc;
      stop3?.();
      stop3 = null;
      scheduleMove?.cancel();
      scheduleMove = null;
      movePoint = null;
      doc.removeEventListener("click", onClick2, true);
      doc.removeEventListener("mousemove", onMove);
      doc.defaultView.CSS?.highlights?.delete(HIGHLIGHT);
      doc.defaultView.CSS?.highlights?.delete(VISITED);
      doc.getElementById(STYLE_ID2)?.remove();
      lastCursor?.style.removeProperty("cursor");
      lastCursor = null;
      links = [];
    }
  });

  // src/streamWatch.js
  var EVENT = "askx:grok-stream";
  var REPLY_URL = /\/2\/grok\/add_response\.json|\/rest\/app-chat\/conversations\/(?:new|[^/?#]+\/responses)(?:[?#]|$)/;
  var STALE_MS = 5 * 6e4;
  var isReplyUrl = (url) => REPLY_URL.test(String(url || ""));
  var listeners = /* @__PURE__ */ new Set();
  var live = /* @__PURE__ */ new Map();
  var seq = 0;
  var installedOn = null;
  var perf = null;
  function emit2(detail) {
    for (const fn2 of listeners) {
      try {
        fn2(detail);
      } catch (error) {
        console.error("[Ask X] stream listener failed", error);
      }
    }
  }
  function start() {
    const now2 = Date.now();
    for (const [id2, at] of live) if (now2 - at > STALE_MS) live.delete(id2);
    const id = ++seq;
    live.set(id, now2);
    emit2({ id, phase: "start" });
  }
  function handleEntry(entry) {
    if (!isReplyUrl(entry?.name)) return false;
    if (!live.size) return false;
    const status = entry.responseStatus || 0;
    const id = live.keys().next().value;
    live.delete(id);
    emit2({ id, phase: "end", ok: !status || status < 400 });
    return true;
  }
  function isComposer2(el2) {
    return Boolean(el2 && (el2.tagName === "TEXTAREA" || el2.isContentEditable && el2.getAttribute?.("role") === "textbox") && rootOf(el2, el2.ownerDocument));
  }
  function hasText(el2) {
    const text = el2.tagName === "TEXTAREA" ? el2.value : el2.textContent;
    return /\S/.test(String(text || "").replace(/​/g, ""));
  }
  function onKeyDown2(event) {
    if (event.key !== "Enter" || event.shiftKey || event.altKey || event.isComposing || event.keyCode === 229) return;
    const el2 = event.target;
    if (isComposer2(el2) && hasText(el2)) start();
  }
  function onClick3(event) {
    const button = event.target.closest?.('button, [role="button"]');
    const root2 = button && rootOf(button, button.ownerDocument);
    if (!root2 || button !== findButton(root2, xLabels().send)) return;
    const field3 = root2.querySelector('textarea, [contenteditable="true"][role="textbox"]');
    if (field3 && hasText(field3)) start();
  }
  function onEvent(event) {
    let detail;
    try {
      detail = JSON.parse(event.detail);
    } catch {
      return;
    }
    if (detail?.phase === "start") start();
    else if (detail?.phase === "end") {
      if (!live.size) return;
      const id = live.keys().next().value;
      live.delete(id);
      emit2({ id, phase: "end", ok: detail.ok !== false });
    }
  }
  function install(doc) {
    const view = doc.defaultView;
    doc.addEventListener("keydown", onKeyDown2, { capture: true, passive: true });
    doc.addEventListener("click", onClick3, { capture: true, passive: true });
    doc.addEventListener(EVENT, onEvent);
    if (typeof view?.PerformanceObserver === "function") {
      try {
        perf = new view.PerformanceObserver((list2) => {
          for (const entry of list2.getEntries()) handleEntry(entry);
        });
        perf.observe({ type: "resource" });
      } catch (error) {
        console.warn("[Ask X] resource timing unavailable", error);
      }
    }
  }
  function cancelAll() {
    if (!live.size) return false;
    const ids2 = [...live.keys()];
    live.clear();
    for (const id of ids2) emit2({ id, phase: "end", ok: true, cancelled: true });
    return true;
  }
  function isStreaming() {
    return live.size > 0;
  }
  function watchStreams(doc, fn2) {
    if (installedOn !== doc) {
      installedOn = doc;
      install(doc);
    }
    listeners.add(fn2);
    return () => listeners.delete(fn2);
  }

  // src/plugins/grokState.js
  var ICON_ID = "askx-chat-state-favicon";
  var STYLE_ID3 = "askx-grok-state";
  var STATE = "data-askx-grok-state";
  var STYLE = "data-askx-grok-style";
  var settings6 = definePluginSettings({
    buttonStyle: {
      type: OptionType.SELECT,
      label: "Grok 按钮样式",
      description: "小窗收起后 Grok 按钮怎样显示状态（回复中蓝、完成绿、待发送黄、出错红），样式和 Void++ 一致，只用其中一种。选“不显示”时由 StatusBadge 的角标圆点接管。",
      options: [
        { value: "hole", label: "Grok 标志变色" },
        { value: "bg", label: "背景变色" },
        { value: "dot", label: "彩色圆点" },
        { value: "badge", label: "徽标 + 符号" },
        { value: "original", label: "只用表情" },
        { value: "none", label: "不显示" }
      ],
      default: "hole"
    },
    favicon: {
      type: OptionType.BOOLEAN,
      label: "标签页图标显示状态",
      description: "在 X 自己的图标右下角加一个彩色状态点。空闲时恢复 X 原图标。",
      default: false
    },
    faviconStyle: {
      type: OptionType.SELECT,
      label: "标签页图标样式",
      description: "状态点的样式。",
      options: [
        { value: "dot", label: "彩色圆点" },
        { value: "badge", label: "徽标 + 符号" }
      ],
      default: "dot"
    }
  });
  function tintsButton() {
    return Boolean(app.manager?.isEnabled?.("GrokState") && settings6.store.buttonStyle !== "none");
  }
  var KIND_COLOR = { rotate: "#3B82F6", done: "#22C55E", ready: "#F59E0B", error: "#EF4444" };
  var X_MARK = "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z";
  var xTile = () => `<rect width="64" height="64" rx="12" fill="#000"/><g transform="translate(12 12) scale(1.6667)" fill="#fff"><path d="${X_MARK}"/></g>`;
  var svgData = (inner) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">${inner}</svg>`)}`;
  function glyph(kind2) {
    if (kind2 === "rotate") return '<g transform="translate(50 50)"><g><path d="M0-6.1 A6.1 6.1 0 1 1 -5.3 3.05" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.85s" repeatCount="indefinite"/></g></g>';
    if (kind2 === "done") return '<path d="M45 50.2 L48.6 53.8 L55.2 46" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
    if (kind2 === "ready") return '<path d="M50 55V45M45.2 49.8 50 45l4.8 4.8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
    return '<path d="M45.8 45.8 54.2 54.2M54.2 45.8 45.8 54.2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>';
  }
  function iconFor(style, kind2) {
    const color = KIND_COLOR[kind2];
    if (!color) return "";
    if (style === "badge") return svgData(`${xTile()}<circle cx="50" cy="50" r="13" fill="#000"/><circle cx="50" cy="50" r="10.5" fill="${color}"/>${glyph(kind2)}`);
    return svgData(`${xTile()}<circle cx="51" cy="51" r="11.5" fill="#000"/><circle cx="51" cy="51" r="8.5" fill="${color}"/>`);
  }
  var kind = "wait";
  var streaming = false;
  var finished = null;
  var wasDrawerOpen = false;
  function composerText(doc) {
    for (const root2 of grokRoots(doc)) {
      const field3 = getComposer(root2);
      if (field3 && /\S/.test(readValue(field3).replace(/​/g, ""))) return true;
    }
    return false;
  }
  function hasConversation(doc) {
    return grokRoots(doc).some((root2) => getMessages(root2).length > 0);
  }
  function nextKind({ streaming: live2, finished: last3, typed, conversation }) {
    if (live2) return "rotate";
    if (typed) return "ready";
    if (last3 && conversation !== false) return last3;
    return "wait";
  }
  function apply(doc = app.doc) {
    const drawerOpen = isDrawerOpen(doc);
    if ((drawerOpen || wasDrawerOpen && !drawerOpen) && !streaming && finished) finished = null;
    wasDrawerOpen = drawerOpen;
    const typed = composerText(doc);
    if (finished && !streaming && typed) finished = null;
    const conversation = grokRoots(doc).length ? hasConversation(doc) : null;
    if (finished && conversation === false) finished = null;
    const next = nextKind({ streaming, finished, typed, conversation });
    if (next !== kind) kind = next;
    paint2(doc);
  }
  function paintButton(doc) {
    const style = settings6.store.buttonStyle;
    const value = style !== "none" && KIND_COLOR[kind] ? kind : "";
    for (const drawer of doc.querySelectorAll(DRAWER)) {
      if (value && !getComposer(drawer)) {
        if (drawer.getAttribute(STATE) !== value) drawer.setAttribute(STATE, value);
        if (drawer.getAttribute(STYLE) !== style) drawer.setAttribute(STYLE, style);
      } else {
        drawer.removeAttribute(STATE);
        drawer.removeAttribute(STYLE);
      }
    }
  }
  function paintFavicon(doc) {
    const href = settings6.store.favicon ? iconFor(settings6.store.faviconStyle, kind) : "";
    let link2 = doc.getElementById(ICON_ID);
    if (!href) {
      link2?.remove();
      return;
    }
    const head2 = doc.head;
    if (!head2) return;
    if (!link2) {
      link2 = doc.createElement("link");
      link2.id = ICON_ID;
      link2.rel = "icon";
      link2.type = "image/svg+xml";
      link2.setAttribute("sizes", "any");
    }
    if (link2.getAttribute("href") !== href) link2.setAttribute("href", href);
    if (head2.lastElementChild !== link2) head2.appendChild(link2);
  }
  function paint2(doc) {
    paintButton(doc);
    paintFavicon(doc);
  }
  function onStream(detail, doc = app.doc) {
    if (detail.phase === "start") {
      streaming = true;
      finished = null;
    } else {
      streaming = false;
      finished = detail.cancelled ? null : detail.ok === false ? "error" : "done";
    }
    apply(doc);
  }
  var offStreams = null;
  var offGrok = null;
  var headObserver = null;
  var onInput2 = (event) => {
    if (rootOf(event.target, app.doc)) apply();
  };
  var EMOJI = { rotate: "🔄", done: "✔️", ready: "👍", error: "🚫" };
  var MARK = ':is([data-testid="GrokDrawerHeader"] > button:only-child > svg, button[data-testid="GrokDrawerHeader"] > svg)';
  var sel = (style, k4, tail = "") => `${DRAWER}[${STYLE}="${style}"][${STATE}="${k4}"]${tail}`;
  var glyphUrl = (k4, c3) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="37 37 26 26"><circle cx="50" cy="50" r="12.5" fill="#000"/><circle cx="50" cy="50" r="10.5" fill="${c3}"/>${glyph(k4)}</svg>`)}")`;
  var BUTTON_CSS = Object.entries(KIND_COLOR).map(([k4, c3]) => [
    `${sel("hole", k4)} ${MARK}{color:${c3}!important;fill:${c3}!important;transition:color .2s,fill .2s}`,
    `${sel("bg", k4)} > div:first-child{background-color:${c3}!important}`,
    `${sel("bg", k4)} ${MARK}{color:#fff!important;fill:#fff!important}`,
    `${sel("dot", k4, "::after")},${sel("badge", k4, "::after")},${sel("original", k4, "::after")}{content:"";position:absolute;z-index:2;pointer-events:none}`,
    `${sel("dot", k4, "::after")}{top:6px;right:6px;width:10px;height:10px;border-radius:50%;background:${c3};box-shadow:0 0 0 2px #000}`,
    `${sel("badge", k4, "::after")}{top:3px;right:3px;width:18px;height:18px;background:${glyphUrl(k4, c3)} center/contain no-repeat}`,
    `${sel("original", k4)} ${MARK}{opacity:0!important}`,
    `${sel("original", k4, "::after")}{content:"${EMOJI[k4]}";inset:0;display:flex;align-items:center;justify-content:center;font-size:22px;line-height:1}`
  ].join("")).join("") + `${DRAWER}[${STYLE}="hole"][${STATE}="rotate"] ${MARK},${DRAWER}[${STYLE}="bg"][${STATE}="rotate"] > div:first-child,${DRAWER}[${STYLE}="dot"][${STATE}="rotate"]::after{animation:askx-grok-pulse 1.2s ease-in-out infinite}@keyframes askx-grok-pulse{0%,100%{opacity:1}50%{opacity:.45}}@media (prefers-reduced-motion: reduce){${DRAWER}[${STATE}] *,${DRAWER}[${STATE}]::after{animation:none!important}}`;
  var CSS2 = BUTTON_CSS;
  var grokState_default = definePlugin({
    name: "GrokState",
    description: "Grok 的状态显示在 Grok 按钮上（小窗收起时）：回复中蓝、完成绿、待发送黄、出错红，样式和 Void++ 一致可选（默认 Grok 标志变色）。可选在 X 标签页图标上加状态点（默认关闭，不替换 X 图标）。",
    icon: ICONS.tabIcon,
    tags: ["notifications"],
    enabledByDefault: true,
    settings: settings6,
    start() {
      const doc = app.doc;
      kind = "wait";
      streaming = false;
      finished = null;
      addStyle(doc, STYLE_ID3, CSS2);
      offStreams = watchStreams(doc, (detail) => onStream(detail, doc));
      offGrok = watchGrok(doc, () => apply(doc));
      doc.addEventListener("input", onInput2, true);
      headObserver = new doc.defaultView.MutationObserver(() => {
        if (doc.getElementById(ICON_ID)) paintFavicon(doc);
      });
      if (doc.head) headObserver.observe(doc.head, { childList: true });
    },
    onSettingsChange: () => paint2(app.doc),
    stop() {
      const doc = app.doc;
      offStreams?.();
      offGrok?.();
      offStreams = null;
      offGrok = null;
      headObserver?.disconnect();
      headObserver = null;
      doc.removeEventListener("input", onInput2, true);
      doc.getElementById(ICON_ID)?.remove();
      doc.getElementById(STYLE_ID3)?.remove();
      for (const el2 of doc.querySelectorAll(`[${STATE}]`)) {
        el2.removeAttribute(STATE);
        el2.removeAttribute(STYLE);
      }
      kind = "wait";
    }
  });

  // src/plugins/completeToast.js
  var settings7 = definePluginSettings({
    keep: {
      type: OptionType.BOOLEAN,
      label: "一直显示",
      description: "“回复完成”提示不自动消失，点 × 或打开 Grok 小窗才关闭。",
      default: true
    },
    seconds: {
      type: OptionType.SLIDER,
      label: "显示秒数",
      description: "关闭“一直显示”时，提示停留的秒数。",
      min: 2,
      max: 30,
      default: 8
    },
    preview: {
      type: OptionType.BOOLEAN,
      label: "回复预览",
      description: "在提示里显示回复开头的一小段（X 收起小窗时会卸掉对话内容，读不到时只显示标题）。",
      default: true
    }
  });
  var PREVIEW_CHARS = 80;
  var THINKING = /^(thoughts?|thinking…?|thought for .*|思考中?…?|已思考.*|想了.*)$/i;
  function replyPreview(doc = app.doc, max = PREVIEW_CHARS) {
    for (const root2 of grokRoots(doc)) {
      const last3 = getMessages(root2).filter((m3) => m3.role === "assistant").pop();
      if (!last3) continue;
      const text = (last3.el.innerText || last3.el.textContent || "").split("\n").map((l3) => l3.trim()).filter((l3) => l3 && !THINKING.test(l3)).join(" ").replace(/\s+/g, " ").trim();
      if (text) return text.length > max ? `${text.slice(0, max)}…` : text;
    }
    return "";
  }
  function toastOptions(doc = app.doc) {
    if (!app.manager?.isEnabled?.("CompleteToast")) return null;
    const { keep, seconds, preview } = settings7.store;
    return {
      duration: keep ? 0 : Math.max(2, seconds) * 1e3,
      closable: true,
      detail: preview ? replyPreview(doc) : "",
      // Shown even with the tab in the background, so it is there on return.
      whileHidden: keep
    };
  }
  var stopWatch = null;
  function dropIfShown(doc = app.doc) {
    if (!isGrokShown(doc)) return false;
    const toast = doc.querySelector(".askx-toast[data-reply-done]");
    toast?.remove();
    return Boolean(toast);
  }
  var completeToast_default = definePlugin({
    name: "CompleteToast",
    description: "Grok“回复完成”的页面提示一直显示，直到点 × 或打开小窗；还能显示回复开头的一小段（移植自 void++）。",
    icon: ICONS.bellRing,
    tags: ["notifications"],
    enabledByDefault: true,
    settings: settings7,
    start() {
      stopWatch = watchGrok(app.doc, dropIfShown);
    },
    stop() {
      stopWatch?.();
      stopWatch = null;
    }
  });

  // src/plugins/composerOpacity.js
  var MARK2 = "data-askx-composer";
  var STYLE_ID4 = "askx-composer-opacity";
  var settings8 = definePluginSettings({
    opacity: {
      type: OptionType.SLIDER,
      label: "不透明度",
      description: "输入框背景的不透明度，100 为完全不透明。",
      min: 0,
      max: 100,
      default: 100
    },
    blur: {
      type: OptionType.SLIDER,
      label: "背景模糊（px）",
      description: "不透明度低于 100 时，模糊输入框后面的内容。",
      min: 0,
      max: 40,
      default: 16
    }
  });
  var isClear = (bg) => !bg || bg === "transparent" || /rgba\(\s*0,\s*0,\s*0,\s*0\s*\)/.test(bg);
  function findComposerBox(root2) {
    const field3 = getComposer(root2);
    if (!field3) return null;
    const view = root2.ownerDocument.defaultView;
    for (let node2 = field3.parentElement; node2 && node2 !== root2; node2 = node2.parentElement) {
      const style = view.getComputedStyle(node2);
      if (!isClear(style.backgroundColor) && parseFloat(style.borderTopLeftRadius || style.borderRadius) > 0) return node2;
    }
    return null;
  }
  function rgbOf(color) {
    const m3 = String(color).match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);
    return m3 ? `${Math.round(m3[1])}, ${Math.round(m3[2])}, ${Math.round(m3[3])}` : null;
  }
  var stopWatch2 = null;
  function apply2(doc = app.doc) {
    const { opacity, blur } = settings8.store;
    let count2 = 0;
    for (const root2 of grokRoots(doc)) {
      const box = findComposerBox(root2);
      if (!box) continue;
      if (!box.hasAttribute(MARK2)) {
        const rgb = rgbOf(doc.defaultView.getComputedStyle(box).backgroundColor);
        if (!rgb) continue;
        box.style.setProperty("--askx-composer-rgb", rgb);
        box.setAttribute(MARK2, "");
      }
      count2 += 1;
    }
    const style = doc.getElementById(STYLE_ID4);
    if (style) {
      const alpha = Math.min(100, Math.max(0, opacity)) / 100;
      const frost = alpha < 1 && blur > 0 ? `-webkit-backdrop-filter:blur(${blur}px)!important;backdrop-filter:blur(${blur}px)!important;` : "";
      const text = alpha >= 1 ? "" : `[${MARK2}]{background-color:rgba(var(--askx-composer-rgb),${alpha})!important;${frost}}`;
      if (style.textContent !== text) style.textContent = text;
    }
    return count2;
  }
  var composerOpacity_default = definePlugin({
    name: "ComposerOpacity",
    description: "调整 Grok 输入框背景的不透明度和模糊程度（移植自 void++）。",
    icon: ICONS.blend,
    tags: ["composer", "appearance"],
    enabledByDefault: true,
    settings: settings8,
    start() {
      const doc = app.doc;
      if (!doc.getElementById(STYLE_ID4)) {
        const style = doc.createElement("style");
        style.id = STYLE_ID4;
        (doc.head || doc.documentElement).appendChild(style);
      }
      stopWatch2 = watchGrok(doc, apply2);
    },
    onSettingsChange: () => apply2(),
    stop() {
      stopWatch2?.();
      stopWatch2 = null;
      for (const box of app.doc.querySelectorAll(`[${MARK2}]`)) {
        box.removeAttribute(MARK2);
        box.style.removeProperty("--askx-composer-rgb");
      }
      app.doc.getElementById(STYLE_ID4)?.remove();
    }
  });

  // src/plugins/customGreeting.js
  var MARK3 = "data-askx-greet";
  var SVG_MARK = "data-askx-greet-svg";
  var SLOT_CLASS = "askx-greet-slot";
  var PH_MARK = "data-askx-greet-ph";
  var STYLE_ID5 = "askx-greeting";
  var MIN_FONT = 20;
  var SKIP_GREET = 'button, [role="button"], a, [data-testid="GrokDrawerHeader"], header, nav';
  var DEFAULT_PHRASES = [
    "今天想弄明白点什么？",
    "划一段文字，问问 Grok。",
    "好问题，值得一个好答案。"
  ].join("\n");
  var settings9 = definePluginSettings({
    phrases: {
      type: OptionType.STRING,
      multiline: true,
      allowEmpty: true,
      label: "问候语",
      description: "每行一句。留空则保留 Grok 自己的问候语。",
      default: DEFAULT_PHRASES
    },
    mode: {
      type: OptionType.SELECT,
      label: "切换时机",
      description: "什么时候换下一句。",
      options: [
        { value: "refresh", label: "每次新对话" },
        { value: "interval", label: "定时切换" },
        { value: "manual", label: "点击问候语" }
      ],
      default: "refresh"
    },
    order: {
      type: OptionType.SELECT,
      label: "顺序",
      description: "按列表顺序还是随机挑一句。",
      options: [
        { value: "sequential", label: "顺序" },
        { value: "random", label: "随机" }
      ],
      default: "sequential"
    },
    intervalSec: {
      type: OptionType.SLIDER,
      label: "切换间隔（秒）",
      description: "“定时切换”时每隔多少秒换一句。",
      min: 1,
      max: 3600,
      default: 10
    },
    placeholder: {
      type: OptionType.BOOLEAN,
      label: "替换输入框提示",
      description: "同时把输入框里的灰色提示（Ask anything）换成当前这句问候语。",
      default: false
    }
  });
  function parsePhrases(raw2) {
    return String(raw2 ?? "").split("\n").map((s3) => s3.trim()).filter(Boolean);
  }
  var stopWatch3 = null;
  var phObserver = null;
  var phTarget = null;
  var timer2 = 0;
  var index = -1;
  var shownOnce = false;
  var seen = /* @__PURE__ */ new WeakSet();
  function phrases() {
    return parsePhrases(settings9.store.phrases);
  }
  function nextIndex(current4, count2, order, random = Math.random) {
    if (count2 <= 1) return 0;
    if (order === "random") {
      let next = current4;
      while (next === current4) next = Math.floor(random() * count2);
      return next;
    }
    return (current4 + 1) % count2;
  }
  function current2() {
    const list2 = phrases();
    if (!list2.length) return "";
    if (index < 0 || index >= list2.length) index = 0;
    return list2[index];
  }
  function rotate() {
    const list2 = phrases();
    index = nextIndex(index, list2.length, settings9.store.order);
    paint3();
  }
  function findGreetingSvg(root2, composer) {
    if (!composer) return null;
    const composerRect = composer.getBoundingClientRect();
    if (!composerRect.height) return null;
    for (let branch = composer; branch && branch !== root2; branch = branch.parentElement) {
      const parent = branch.parentElement;
      if (!parent || !root2.contains(parent)) break;
      for (const child of parent.children) {
        if (child === branch) break;
        if (child.matches?.(SKIP_GREET)) continue;
        const svg4 = child.tagName?.toLowerCase() === "svg" ? child : child.querySelector?.("svg");
        if (!svg4 || svg4.closest(SKIP_GREET)) continue;
        if (svg4.hasAttribute(SVG_MARK)) return svg4;
        const rect = svg4.getBoundingClientRect();
        if (rect.width >= 100 && rect.height >= 20 && rect.bottom <= composerRect.top + 48) return svg4;
      }
    }
    return null;
  }
  function ensureSvgSlot(svg4) {
    const next = svg4.nextElementSibling;
    if (next?.classList.contains(SLOT_CLASS)) return next;
    const slot = svg4.ownerDocument.createElement("div");
    slot.className = SLOT_CLASS;
    svg4.after(slot);
    return slot;
  }
  function hasConversationContent(root2) {
    if (getMessages(root2).length) return true;
    if (findButton(root2, xLabels().newChat)) return true;
    if (root2.querySelector('ul, ol, pre, [aria-label="Copy text"], [aria-label="Regenerate"], [aria-label="复制文本"], [aria-label="重新生成"]')) return true;
    return false;
  }
  function findGreeting(root2) {
    if (hasConversationContent(root2)) return null;
    const view = root2.ownerDocument.defaultView;
    const composer = getComposer(root2);
    if (!composer) return null;
    const painted = root2.querySelector(`[${MARK3}]`);
    if (painted && !(painted.contains(composer) || composer.contains(painted)) && !painted.closest(SKIP_GREET) && parseFloat(painted.style.getPropertyValue("--askx-greet-size")) >= MIN_FONT) return painted;
    for (const el2 of root2.querySelectorAll("span, h1, h2, div[dir]")) {
      if (el2.childElementCount || !el2.textContent.trim()) continue;
      if (el2.contains(composer) || composer.contains(el2)) continue;
      if (el2.closest(SKIP_GREET)) continue;
      if (parseFloat(view.getComputedStyle(el2).fontSize) < MIN_FONT) continue;
      const heading = el2.closest("h1, h2, h3");
      return heading && root2.contains(heading) && !heading.closest(SKIP_GREET) ? heading : el2;
    }
    const heroSvg = findGreetingSvg(root2, composer);
    if (heroSvg) {
      heroSvg.setAttribute(SVG_MARK, "");
      const slot = ensureSvgSlot(heroSvg);
      slot.style.setProperty("--askx-greet-size", "28px");
      return slot;
    }
    return null;
  }
  function css() {
    return `[${MARK3}]{font-size:0!important;white-space:normal!important}[${MARK3}]>*{display:none!important}[${MARK3}]::after{content:attr(${MARK3});display:inline-block;max-width:100%;font-size:var(--askx-greet-size,26px);line-height:1.3;white-space:normal;overflow-wrap:anywhere;text-wrap:balance}[${MARK3}][data-askx-greet-click]{cursor:pointer}[${SVG_MARK}]{display:none!important}.${SLOT_CLASS}{display:flex;align-items:center;justify-content:center;width:100%;min-height:40px;text-align:center;color:inherit}`;
  }
  function clearMarks(doc) {
    for (const el2 of doc.querySelectorAll(`[${MARK3}]`)) {
      el2.removeAttribute(MARK3);
      el2.removeAttribute("data-askx-greet-click");
      el2.style.removeProperty("--askx-greet-size");
    }
    for (const slot of doc.querySelectorAll(`.${SLOT_CLASS}`)) slot.remove();
    for (const svg4 of doc.querySelectorAll(`[${SVG_MARK}]`)) svg4.removeAttribute(SVG_MARK);
    for (const el2 of doc.querySelectorAll(`[${PH_MARK}]`)) {
      el2.setAttribute("placeholder", el2.getAttribute(PH_MARK));
      el2.removeAttribute(PH_MARK);
    }
  }
  function onClick4(event) {
    if (settings9.store.mode !== "manual") return;
    if (!event.target.closest?.(`[${MARK3}]`)) return;
    event.preventDefault();
    rotate();
  }
  function paint3(doc = app.doc) {
    const text = current2();
    let painted = 0;
    const titles = /* @__PURE__ */ new Set();
    for (const root2 of grokRoots(doc)) {
      const title = text ? findGreeting(root2) : null;
      if (title && text) {
        titles.add(title);
        if (!seen.has(title)) {
          seen.add(title);
          if (shownOnce && settings9.store.mode === "refresh") index = nextIndex(index, phrases().length, settings9.store.order);
          shownOnce = true;
        }
        const phrase = current2();
        if (!title.hasAttribute(MARK3) && !title.style.getPropertyValue("--askx-greet-size")) {
          title.style.setProperty("--askx-greet-size", doc.defaultView.getComputedStyle(title).fontSize);
        }
        if (title.getAttribute(MARK3) !== phrase) title.setAttribute(MARK3, phrase);
        if (settings9.store.mode === "manual") title.setAttribute("data-askx-greet-click", "");
        else title.removeAttribute("data-askx-greet-click");
        painted += 1;
      }
      const composer = getComposer(root2);
      if (composer && composer.tagName === "TEXTAREA") {
        if (settings9.store.placeholder && text) {
          if (!composer.hasAttribute(PH_MARK)) composer.setAttribute(PH_MARK, composer.getAttribute("placeholder") || "");
          if (composer.getAttribute("placeholder") !== current2()) composer.setAttribute("placeholder", current2());
          watchPlaceholder(doc, composer);
        } else if (composer.hasAttribute(PH_MARK)) {
          composer.setAttribute("placeholder", composer.getAttribute(PH_MARK));
          composer.removeAttribute(PH_MARK);
        }
      }
    }
    for (const el2 of doc.querySelectorAll(`[${MARK3}]`)) {
      if (titles.has(el2)) continue;
      el2.removeAttribute(MARK3);
      el2.removeAttribute("data-askx-greet-click");
      el2.style.removeProperty("--askx-greet-size");
    }
    for (const slot of doc.querySelectorAll(`.${SLOT_CLASS}`)) {
      if (titles.has(slot)) continue;
      const prev = slot.previousElementSibling;
      if (prev?.hasAttribute?.(SVG_MARK)) prev.removeAttribute(SVG_MARK);
      slot.remove();
    }
    for (const svg4 of doc.querySelectorAll(`[${SVG_MARK}]`)) {
      if (titles.has(svg4.nextElementSibling)) continue;
      svg4.removeAttribute(SVG_MARK);
    }
    return painted;
  }
  function watchPlaceholder(doc, composer) {
    if (!phObserver || phTarget === composer) return;
    phObserver.disconnect();
    phTarget = composer;
    if (composer) phObserver.observe(composer, { attributes: true, attributeFilter: ["placeholder"] });
  }
  function restartTimer() {
    const view = app.doc.defaultView;
    view.clearInterval(timer2);
    timer2 = 0;
    if (settings9.store.mode === "interval") timer2 = view.setInterval(rotate, Math.max(1, settings9.store.intervalSec) * 1e3);
  }
  var customGreeting_default = definePlugin({
    name: "CustomGreeting",
    description: "把 Grok 空对话的问候语（How can I help you today?）换成你自己的句子，可以每次新对话、定时或点击时轮换（移植自 void++）。",
    icon: ICONS.greeting,
    tags: ["appearance"],
    enabledByDefault: true,
    settings: settings9,
    start() {
      const doc = app.doc;
      addStyle(doc, STYLE_ID5, css());
      index = settings9.store.order === "random" ? nextIndex(-1, phrases().length, "random") : 0;
      shownOnce = false;
      phTarget = null;
      phObserver = new doc.defaultView.MutationObserver(() => {
        if (settings9.store.placeholder) paint3(doc);
      });
      stopWatch3 = watchGrok(doc, paint3);
      doc.addEventListener("click", onClick4, true);
      restartTimer();
    },
    onSettingsChange() {
      phObserver?.disconnect();
      phTarget = null;
      clearMarks(app.doc);
      restartTimer();
      paint3(app.doc);
    },
    stop() {
      stopWatch3?.();
      stopWatch3 = null;
      phObserver?.disconnect();
      phObserver = null;
      phTarget = null;
      app.doc.defaultView.clearInterval(timer2);
      app.doc.removeEventListener("click", onClick4, true);
      clearMarks(app.doc);
      app.doc.getElementById(STYLE_ID5)?.remove();
    }
  });

  // src/plugins/drawerHeight.js
  var MARK4 = "data-askx-height";
  var STYLE_ID6 = "askx-drawer-height";
  var LAYER = "data-askx-height-layer";
  var TOP_GAP = 8;
  var EDGE_GAP = 8;
  var FULL_V_GAP = 0;
  var settings10 = definePluginSettings({
    preset: {
      type: OptionType.SELECT,
      label: "弹窗高度",
      description: "“完整侧边栏”从窗口顶部一直到底部；“X 默认”不做改动。",
      options: [
        { value: "sidebar", label: "完整侧边栏" },
        { value: "custom", label: "自定义" },
        { value: "x", label: "X 默认" }
      ],
      default: "sidebar"
    },
    height: {
      type: OptionType.SLIDER,
      label: "自定义高度（px）",
      description: "选“自定义”时使用；超过窗口时自动缩到窗口高度。",
      min: 300,
      max: 1600,
      default: 640
    }
  });
  function targetHeight({ preset, height }, drawerBottom, viewHeight = drawerBottom) {
    const room = Math.max(0, Math.round(drawerBottom - TOP_GAP));
    if (preset === "sidebar") return Math.max(0, Math.round(viewHeight - 2 * FULL_V_GAP));
    if (preset === "custom") return Math.min(room, Math.max(300, Math.round(height)));
    return 0;
  }
  function layerOf(drawer) {
    return drawer.parentElement?.parentElement || null;
  }
  function clear2(drawer) {
    drawer.removeAttribute(MARK4);
    for (const prop of ["--askx-drawer-h", "--askx-drawer-shift", "--askx-drawer-mr", "--askx-drawer-w"]) drawer.style.removeProperty(prop);
    layerOf(drawer)?.removeAttribute(LAYER);
  }
  var observer2 = null;
  var schedule2 = null;
  var onResize = null;
  var settle = 0;
  var unwatch = null;
  var sizeObserver = null;
  var watchSizes = null;
  function apply3(doc = app.doc) {
    const drawer = getDrawer(doc);
    if (!drawer) return 0;
    if (!getComposer(drawer)) {
      if (drawer.hasAttribute(MARK4)) clear2(drawer);
      return 0;
    }
    const view = doc.defaultView;
    const store = settings10.store;
    const rect = drawer.getBoundingClientRect();
    const shifted = parseFloat(drawer.style.getPropertyValue("--askx-drawer-shift")) || 0;
    const bottom = rect.bottom - shifted;
    const h4 = targetHeight(store, bottom, view.innerHeight);
    if (!h4) {
      if (drawer.hasAttribute(MARK4)) clear2(drawer);
      return 0;
    }
    const full = store.preset === "sidebar";
    const set = (prop, value) => {
      if (drawer.style.getPropertyValue(prop) !== value) drawer.style.setProperty(prop, value);
    };
    set("--askx-drawer-h", `${h4}px`);
    set("--askx-drawer-mr", full ? `${EDGE_GAP}px` : "");
    const side = full ? doc.querySelector('[data-testid="sidebarColumn"]')?.getBoundingClientRect() : null;
    const right = doc.documentElement.clientWidth - EDGE_GAP;
    set("--askx-drawer-w", side?.width ? `${Math.round(right - (side.left - EDGE_GAP))}px` : "");
    if (!drawer.hasAttribute(MARK4)) drawer.setAttribute(MARK4, "");
    if (full) {
      const now2 = drawer.getBoundingClientRect();
      set("--askx-drawer-shift", `${Math.round(shifted + FULL_V_GAP - now2.top)}px`);
    } else {
      set("--askx-drawer-shift", "0px");
    }
    const layer = layerOf(drawer);
    if (layer) {
      if (full && !layer.hasAttribute(LAYER)) layer.setAttribute(LAYER, "");
      else if (!full && layer.hasAttribute(LAYER)) layer.removeAttribute(LAYER);
    }
    return h4;
  }
  function reset(doc) {
    for (const el2 of doc.querySelectorAll(`[${MARK4}]`)) clear2(el2);
    for (const el2 of doc.querySelectorAll(`[${LAYER}]`)) el2.removeAttribute(LAYER);
  }
  var drawerHeight_default = definePlugin({
    name: "DrawerHeight",
    description: "调整 Grok 小窗的高度。默认拉满整个右侧边栏，也可以自定义高度或保持 X 默认。",
    icon: ICONS.height,
    tags: ["appearance"],
    enabledByDefault: true,
    settings: settings10,
    start() {
      const doc = app.doc;
      const view = doc.defaultView;
      if (!doc.getElementById(STYLE_ID6)) {
        const style = doc.createElement("style");
        style.id = STYLE_ID6;
        style.textContent = `[${MARK4}]{height:var(--askx-drawer-h)!important;max-height:none!important;top:var(--askx-drawer-shift,0px)!important;transition:none!important}[${MARK4}][style*="--askx-drawer-mr"]{margin-right:var(--askx-drawer-mr)!important}[${MARK4}][style*="--askx-drawer-w"]{width:var(--askx-drawer-w)!important;max-width:none!important}[${MARK4}]>div:first-child{height:100%!important;min-height:100%!important;max-height:none!important;transition:none!important}[${LAYER}]{z-index:1!important}`;
        (doc.head || doc.documentElement).appendChild(style);
      }
      schedule2 = frameThrottle(view, () => apply3(doc));
      apply3(doc);
      observer2 = new view.MutationObserver((records2) => {
        if (touchesGrok(records2, doc)) {
          const d3 = getDrawer(doc);
          if (d3 && !d3.hasAttribute(MARK4) && getComposer(d3)) apply3(doc);
          else schedule2();
          watchSizes?.();
        }
      });
      observer2.observe(doc.body, { childList: true, subtree: true });
      onResize = () => {
        if (!isDrawerOpen(doc)) return;
        schedule2();
        view.clearTimeout(settle);
        settle = view.setTimeout(() => {
          if (isDrawerOpen(doc)) apply3(doc);
        }, 400);
      };
      const onMoved = (event) => {
        if (event.propertyName === "transform" || event.propertyName === "top") schedule2();
      };
      let watched2 = null;
      let watchedNodes = [];
      sizeObserver = typeof view.ResizeObserver === "function" ? new view.ResizeObserver(() => onResize()) : null;
      watchSizes = () => {
        const drawer = getDrawer(doc);
        if (drawer === watched2) return;
        watched2 = drawer;
        for (const node2 of watchedNodes) node2.removeEventListener("transitionend", onMoved);
        watchedNodes = [];
        sizeObserver?.disconnect();
        if (!drawer) return;
        const layer = layerOf(drawer);
        for (let node2 = drawer.parentElement; node2 && node2 !== doc.body; node2 = node2.parentElement) {
          node2.addEventListener("transitionend", onMoved);
          watchedNodes.push(node2);
          if (node2 === layer?.parentElement) break;
        }
        if (drawer.parentElement) sizeObserver?.observe(drawer.parentElement);
      };
      unwatch = () => {
        for (const node2 of watchedNodes) node2.removeEventListener("transitionend", onMoved);
        watchedNodes = [];
      };
      watchSizes();
      view.addEventListener("resize", onResize);
      view.visualViewport?.addEventListener("resize", onResize);
    },
    onSettingsChange: () => apply3(),
    stop() {
      observer2?.disconnect();
      observer2 = null;
      const view = app.doc.defaultView;
      if (onResize) {
        view.removeEventListener("resize", onResize);
        view.visualViewport?.removeEventListener("resize", onResize);
      }
      view.clearTimeout(settle);
      unwatch?.();
      unwatch = null;
      sizeObserver?.disconnect();
      sizeObserver = null;
      watchSizes = null;
      onResize = null;
      schedule2?.cancel();
      reset(app.doc);
      app.doc.getElementById(STYLE_ID6)?.remove();
    }
  });

  // src/plugins/followUp.js
  var DEFAULT_FOLLOW_UP = "{quote}\n\n";
  var settings11 = definePluginSettings({
    template: {
      type: OptionType.STRING,
      multiline: true,
      label: "追问模板",
      description: "占位符：{text} 原文、{quote} 每行加 > 的原文。写在输入框已有内容的后面。",
      default: DEFAULT_FOLLOW_UP
    }
  });
  var followUp_default = definePlugin({
    name: "FollowUp",
    description: "在 Grok 小窗（或 Grok 全页）里划选回复中的文字，点“追问”把它引用到当前对话的输入框，接着问。",
    icon: ICONS.followUp,
    tags: ["composer", "messages"],
    enabledByDefault: true,
    settings: settings11,
    askOrder: 40,
    toolbarButtons: () => [{ id: "follow-up", label: tr("追问", app.doc), icon: ICONS.followUp, className: "askx-main", contexts: ["grok"], order: 0 }],
    onAsk(ctx2) {
      if (ctx2.trigger.id === "follow-up") ctx2.template = settings11.store.template;
    }
  });

  // src/plugins/grokScrollbars.js
  var STYLE_ID7 = "askx-grok-scrollbars";
  var SCROLL_MARK = "data-askx-scrolling";
  var SCROLL_HIDE_MS = 800;
  var settings12 = definePluginSettings({
    width: {
      type: OptionType.SELECT,
      label: "粗细",
      description: "“细”仅在滚动时显示细滚动条；“隐藏”始终不显示滚动条，仍可用滚轮和触控板滚动。",
      options: [
        { value: "thin", label: "细" },
        { value: "none", label: "隐藏" }
      ],
      default: "thin"
    }
  });
  function css2({ width } = settings12.store) {
    const scope = `${GROK}, ${GROK} *, html[${PAGE_FLAG}]`;
    if (width === "none") return `:is(${scope}){scrollbar-width:none!important}`;
    return `:is(${scope}){scrollbar-width:thin!important;scrollbar-color:transparent transparent!important}:is(${scope})[${SCROLL_MARK}]{scrollbar-color:rgba(128,134,139,.55) transparent!important}:is(${scope})[${SCROLL_MARK}]:hover{scrollbar-color:rgba(128,134,139,.75) transparent!important}`;
  }
  var stop4 = null;
  var onGrokScroll = null;
  var scrollTimers = /* @__PURE__ */ new Map();
  function markScrolling(target2, doc) {
    const view = doc.defaultView;
    const el2 = target2 === doc || target2 === view ? onGrokPage(doc) ? doc.documentElement : null : target2?.nodeType === 1 ? target2 : null;
    if (!el2) return;
    if (el2 !== doc.documentElement && !rootOf(el2, doc)) return;
    if (!el2.hasAttribute(SCROLL_MARK)) el2.setAttribute(SCROLL_MARK, "");
    const prev = scrollTimers.get(el2);
    if (prev) view.clearTimeout(prev);
    scrollTimers.set(el2, view.setTimeout(() => {
      scrollTimers.delete(el2);
      el2.removeAttribute(SCROLL_MARK);
    }, SCROLL_HIDE_MS));
  }
  var grokScrollbars_default = definePlugin({
    name: "GrokScrollbars",
    description: "Grok 小窗和 Grok 页面里的滚动条去掉灰色导轨，仅在滚动时显示细圆角滑块，停止滚动后自动隐藏。不影响 X 其他页面的滚动条。",
    icon: ICONS.scrollbar,
    tags: ["appearance"],
    enabledByDefault: true,
    settings: settings12,
    start() {
      const doc = app.doc;
      addStyle(doc, STYLE_ID7, css2());
      stop4 = watchGrok(doc);
      onGrokScroll = (event) => markScrolling(event.target, doc);
      doc.addEventListener("scroll", onGrokScroll, { capture: true, passive: true });
      doc.defaultView.addEventListener("scroll", onGrokScroll, { passive: true });
    },
    onSettingsChange: () => addStyle(app.doc, STYLE_ID7, css2()),
    stop() {
      const doc = app.doc;
      const view = doc.defaultView;
      stop4?.();
      stop4 = null;
      if (onGrokScroll) {
        doc.removeEventListener("scroll", onGrokScroll, { capture: true });
        view.removeEventListener("scroll", onGrokScroll);
        onGrokScroll = null;
      }
      for (const [el2, t4] of scrollTimers) {
        view.clearTimeout(t4);
        el2.removeAttribute(SCROLL_MARK);
      }
      scrollTimers.clear();
      for (const el2 of doc.querySelectorAll(`[${SCROLL_MARK}]`)) el2.removeAttribute(SCROLL_MARK);
      doc.getElementById(STYLE_ID7)?.remove();
    }
  });

  // src/plugins/hideFollowUps.js
  var MARK5 = "data-askx-hidden-followups";
  var STYLE_ID8 = "askx-hide-followups";
  var settings13 = definePluginSettings({
    keepLatest: {
      type: OptionType.BOOLEAN,
      label: "保留最新消息的猜你想问",
      description: "只隐藏较早回复下的建议问题，最新一条回复下的照常显示。",
      default: true
    }
  });
  var buttonsOf = (el2) => [...el2.querySelectorAll('button, [role="button"]')];
  function isActionBar(el2) {
    if (el2.textContent.trim()) return false;
    const buttons = buttonsOf(el2);
    return buttons.length >= 3 && buttons.every((b3) => b3.getAttribute("aria-label"));
  }
  function isFollowUpBlock(el2) {
    const buttons = buttonsOf(el2);
    return buttons.length >= 1 && buttons.every((b3) => !b3.getAttribute("aria-label") && b3.querySelector("svg") && b3.textContent.trim()) && Boolean(el2.previousElementSibling && isActionBar(el2.previousElementSibling));
  }
  function findFollowUps(root2) {
    const list2 = messageList(root2);
    if (!list2) return [];
    const out = [];
    for (const bar2 of list2.querySelectorAll("div")) {
      const next = bar2.nextElementSibling;
      if (!next || !isActionBar(bar2)) continue;
      if (isFollowUpBlock(next)) out.push(next);
    }
    return out;
  }
  function hideAll(doc = app.doc, keepLatest = settings13.store.keepLatest) {
    const hidden = /* @__PURE__ */ new Set();
    for (const root2 of grokRoots(doc)) {
      const blocks = findFollowUps(root2);
      const keep = keepLatest ? blocks[blocks.length - 1] : null;
      for (const block of blocks) if (block !== keep) hidden.add(block);
    }
    for (const block of hidden) if (!block.hasAttribute(MARK5)) block.setAttribute(MARK5, "");
    for (const el2 of doc.querySelectorAll(`[${MARK5}]`)) if (!hidden.has(el2)) el2.removeAttribute(MARK5);
    return hidden.size;
  }
  var stop5 = null;
  var hideFollowUps_default = definePlugin({
    name: "HideFollowUps",
    description: "隐藏 Grok 回复下方的“猜你想问”建议问题；默认保留最新一条回复下的。关闭插件时这些问题照常显示（并由 NoSideScroll 自动换行）。",
    icon: ICONS.eyeOff,
    tags: ["declutter"],
    enabledByDefault: true,
    settings: settings13,
    onSettingsChange: () => hideAll(app.doc),
    start() {
      addStyle(app.doc, STYLE_ID8, `[${MARK5}]{display:none!important}`);
      stop5 = watchGrok(app.doc, hideAll);
    },
    stop() {
      stop5?.();
      stop5 = null;
      app.doc.getElementById(STYLE_ID8)?.remove();
      for (const el2 of app.doc.querySelectorAll(`[${MARK5}]`)) el2.removeAttribute(MARK5);
    }
  });

  // src/replyBold.js
  var VIEW = "askx-rb";
  var SOURCE = "data-askx-rb-src";
  var STYLE_ID9 = "askx-reply-bold-style";
  var SKIP3 = 'code, pre, textarea, [contenteditable="true"], .askx-um, .askx-rb';
  var PAIR = /\*\*(?=\S)([^*\n]+?)\*\*/g;
  function findBold(text) {
    const out = [];
    for (const m3 of String(text).matchAll(PAIR)) {
      if (/\s$/.test(m3[1])) continue;
      out.push({ start: m3.index, end: m3.index + m3[0].length });
    }
    return out;
  }
  function boldTextNode(doc, node2) {
    const text = node2.nodeValue;
    const pairs = findBold(text);
    if (!pairs.length) return false;
    const frag = doc.createDocumentFragment();
    let at = 0;
    for (const { start: start2, end } of pairs) {
      if (start2 > at) frag.appendChild(doc.createTextNode(text.slice(at, start2)));
      const strong = doc.createElement("strong");
      strong.textContent = text.slice(start2 + 2, end - 2);
      frag.appendChild(strong);
      at = end;
    }
    if (at < text.length) frag.appendChild(doc.createTextNode(text.slice(at)));
    node2.parentNode.replaceChild(frag, node2);
    return true;
  }
  function textNodesWithPairs(doc, el2) {
    const walker = doc.createTreeWalker(el2, 4, {
      acceptNode: (n2) => n2.nodeValue.includes("**") && !n2.parentElement?.closest(SKIP3) && findBold(n2.nodeValue).length ? 1 : 3
    });
    const out = [];
    for (let n2 = walker.nextNode(); n2; n2 = walker.nextNode()) out.push(n2);
    return out;
  }
  function blockOf(doc, node2, stop12) {
    for (let e3 = node2.parentElement; e3 && e3 !== stop12; e3 = e3.parentElement) {
      if (doc.defaultView.getComputedStyle(e3).display !== "inline") return e3;
    }
    return null;
  }
  var viewFor = (block) => {
    const next = block.nextElementSibling;
    return next?.classList.contains(VIEW) && next.dataset.src === block.dataset.askxRbId ? next : null;
  };
  var nextId = 1;
  function redraw(doc, block) {
    const text = block.textContent;
    let view = viewFor(block);
    if (view && view.dataset.text === text) return;
    view?.remove();
    view = block.cloneNode(true);
    view.removeAttribute(SOURCE);
    view.removeAttribute("data-askx-rb-id");
    for (const n2 of view.querySelectorAll("[id]")) n2.removeAttribute("id");
    view.removeAttribute("id");
    let changed = false;
    for (const n2 of textNodesWithPairs(doc, view)) changed = boldTextNode(doc, n2) || changed;
    if (!changed) {
      block.removeAttribute(SOURCE);
      return;
    }
    view.classList.add(VIEW);
    if (!block.dataset.askxRbId) block.dataset.askxRbId = String(nextId++);
    view.dataset.src = block.dataset.askxRbId;
    view.dataset.text = text;
    block.after(view);
    block.setAttribute(SOURCE, "");
  }
  function paint4(doc) {
    const blocks = /* @__PURE__ */ new Set();
    for (const root2 of grokRoots(doc)) {
      for (const { el: el2, role } of getMessages(root2)) {
        if (role !== "assistant") continue;
        for (const n2 of textNodesWithPairs(doc, el2)) {
          const block = blockOf(doc, n2, el2);
          if (block) blocks.add(block);
        }
        for (const b3 of el2.querySelectorAll(`[${SOURCE}]`)) blocks.add(b3);
      }
    }
    for (const block of blocks) redraw(doc, block);
    for (const view of doc.querySelectorAll(`.${VIEW}`)) {
      const prev = view.previousElementSibling;
      if (!prev || prev.dataset.askxRbId !== view.dataset.src || !prev.hasAttribute(SOURCE)) view.remove();
    }
  }
  var stop6 = null;
  function startReplyBold(doc) {
    addStyle(doc, STYLE_ID9, `[${SOURCE}]{display:none!important}.${VIEW} strong{font-weight:700}`);
    stop6 = watchGrok(doc, paint4);
    paint4(doc);
  }
  function stopReplyBold(doc) {
    stop6?.();
    stop6 = null;
    for (const view of doc.querySelectorAll(`.${VIEW}`)) view.remove();
    for (const el2 of doc.querySelectorAll(`[${SOURCE}]`)) el2.removeAttribute(SOURCE);
    doc.getElementById(STYLE_ID9)?.remove();
  }

  // src/userMessages.js
  var VIEW2 = "askx-um";
  var SOURCE2 = "data-askx-um-src";
  var STYLE_ID10 = "askx-user-messages";
  var OBSERVE = { childList: true, subtree: true, characterData: true };
  var transforms = /* @__PURE__ */ new Map();
  var sourceOf = /* @__PURE__ */ new WeakMap();
  var observer3 = null;
  var observedDoc = null;
  function roots(doc) {
    const list2 = [...doc.querySelectorAll(DRAWER)];
    if (onGrokPage(doc)) {
      const main2 = doc.querySelector("main");
      if (main2) list2.push(main2);
    }
    return list2;
  }
  var isView = (el2) => Boolean(el2?.closest?.(`.${VIEW2}`));
  function viewFor2(block) {
    const next = block.nextElementSibling;
    return next?.classList.contains(VIEW2) && sourceOf.get(next) === block ? next : null;
  }
  function build(doc, block, text) {
    const el2 = block.cloneNode(true);
    el2.removeAttribute("id");
    for (const n2 of el2.querySelectorAll("[id]")) n2.removeAttribute("id");
    el2.removeAttribute(SOURCE2);
    el2.classList.add(VIEW2);
    let changed = false;
    for (const t4 of [...transforms.values()].sort((a3, b3) => a3.order - b3.order)) {
      try {
        changed = t4.apply(doc, el2, text) || changed;
      } catch (error) {
        console.error("[Ask X] message transform failed", error);
      }
    }
    return changed ? el2 : null;
  }
  function unhide(block) {
    block.removeAttribute(SOURCE2);
    viewFor2(block)?.remove();
  }
  function refreshBlock(doc, block) {
    if (isView(block) || block.closest('textarea, [contenteditable="true"]')) return 0;
    if (!isUserMessage(block)) return 0;
    const text = block.textContent;
    const current4 = viewFor2(block);
    if (current4 && current4.dataset.text === text) return 0;
    const next = transforms.size ? build(doc, block, text) : null;
    if (!next) {
      if (current4 || block.hasAttribute(SOURCE2)) unhide(block);
      return 0;
    }
    next.dataset.text = text;
    sourceOf.set(next, block);
    if (current4) current4.replaceWith(next);
    else block.after(next);
    block.setAttribute(SOURCE2, "");
    return 1;
  }
  function sweep(scope) {
    for (const view of scope.querySelectorAll(`.${VIEW2}`)) {
      const block = sourceOf.get(view);
      if (!block || !block.isConnected || block.nextElementSibling !== view) view.remove();
    }
  }
  function refreshAll(doc = app.doc) {
    let count2 = 0;
    for (const root2 of roots(doc)) {
      sweep(root2);
      for (const block of root2.querySelectorAll("div[dir]")) count2 += refreshBlock(doc, block);
    }
    return count2;
  }
  function refreshFromMutations(records2, doc = app.doc) {
    const blocks = /* @__PURE__ */ new Set();
    const scopes2 = /* @__PURE__ */ new Set();
    const layers3 = doc.getElementById("layers");
    const consider = (node2) => {
      const el2 = node2?.nodeType === 1 ? node2 : node2?.parentElement;
      if (!el2 || isView(el2)) return;
      const root2 = rootOf(el2, doc);
      if (!root2) {
        if (layers3 && el2 !== doc.body && el2 !== doc.documentElement && !layers3.contains(el2) && !el2.contains(layers3)) return;
        if (node2.nodeType === 1 && (node2.matches?.(DRAWER) || node2.childElementCount > 0 && node2.querySelector?.(DRAWER))) {
          for (const r3 of roots(doc)) for (const b3 of r3.querySelectorAll("div[dir]")) blocks.add(b3);
        }
        return;
      }
      scopes2.add(root2);
      const own = el2.closest("div[dir]");
      if (own) blocks.add(own);
      if (node2.nodeType === 1) for (const inner of node2.querySelectorAll("div[dir]")) blocks.add(inner);
    };
    for (const record of records2) {
      if (record.type === "characterData") consider(record.target);
      else {
        for (const added of record.addedNodes) consider(added);
        if (record.removedNodes?.length) {
          const root2 = rootOf(record.target, doc);
          if (root2) scopes2.add(root2);
        }
      }
    }
    for (const scope of scopes2) sweep(scope);
    let count2 = 0;
    for (const block of blocks) if (block.isConnected) count2 += refreshBlock(doc, block);
    return count2;
  }
  function restoreAll(doc) {
    for (const view of doc.querySelectorAll(`.${VIEW2}`)) view.remove();
    for (const block of doc.querySelectorAll(`[${SOURCE2}]`)) block.removeAttribute(SOURCE2);
  }
  function watcher(doc) {
    const mo3 = new doc.defaultView.MutationObserver((records2) => {
      if (!touchesGrok(records2, doc)) return;
      mo3.disconnect();
      try {
        refreshFromMutations(records2, doc);
      } finally {
        if (observer3 === mo3 && doc.body) mo3.observe(doc.body, OBSERVE);
      }
    });
    mo3.observe(doc.body, OBSERVE);
    return mo3;
  }
  function ensureObserver() {
    const doc = app.doc;
    if (observer3 && observedDoc !== doc) {
      observer3.disconnect();
      observer3 = null;
    }
    if (transforms.size && !observer3) {
      observedDoc = doc;
      if (!doc.getElementById(STYLE_ID10)) {
        const style = doc.createElement("style");
        style.id = STYLE_ID10;
        style.textContent = `[${SOURCE2}]{display:none!important}`;
        (doc.head || doc.documentElement).appendChild(style);
      }
      observer3 = watcher(doc);
    } else if (!transforms.size && observer3) {
      observer3.disconnect();
      observer3 = null;
      doc.getElementById(STYLE_ID10)?.remove();
    }
  }
  function setTransform(name, transform3) {
    if (transform3) transforms.set(name, transform3);
    else transforms.delete(name);
    const doc = app.doc;
    restoreAll(doc);
    ensureObserver();
    return transforms.size ? refreshAll(doc) : 0;
  }

  // src/plugins/markdown.js
  var DONE = "data-askx-md";
  var STYLE_ID11 = "askx-markdown";
  var HINT = /(^|\n)(#{1,6}\s|\s*[-*+]\s+\S|\s*\d+[.)]\s+\S|```|(?:-{3,}|\*{3,}|_{3,})\s*(\n|$))|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|`[^`\n]+`|\[[^\]\n]+\]\(https?:\/\/[^)\s]+\)|(^|[\s(])\*[^*\s][^*\n]*\*(?=$|[\s).,!?:;])|(^|[\s(])_[^_\s][^_\n]*_(?=$|[\s).,!?:;])/;
  function looksLikeMarkdown(text) {
    return HINT.test(String(text || ""));
  }
  var INLINE = [
    { re: /`([^`\n]+)`/, make: (doc, m3) => node(doc, "code", "askx-md-code", [doc.createTextNode(m3[1])]) },
    { re: /\[([^\]\n]+)\]\((https?:\/\/[^)\s]+)\)/, make: (doc, m3) => link(doc, m3[2], m3[1]) },
    { re: /(\*\*|__)([^\n]+?)\1/, make: (doc, m3) => node(doc, "strong", "", inline(doc, m3[2])) },
    { re: /~~([^~\n]+)~~/, make: (doc, m3) => node(doc, "s", "", inline(doc, m3[1])) },
    { re: /(^|[\s(])\*([^*\s][^*\n]*?)\*(?=$|[\s).,!?:;，。！？：；])/, lead: true, make: (doc, m3) => node(doc, "em", "", inline(doc, m3[2])) },
    { re: /(^|[\s(])_([^_\s][^_\n]*?)_(?=$|[\s).,!?:;，。！？：；])/, lead: true, make: (doc, m3) => node(doc, "em", "", inline(doc, m3[2])) },
    { re: /https?:\/\/[^\s<>"'）)]+[^\s<>"'）).,!?:;，。！？：；]/, make: (doc, m3) => link(doc, m3[0], m3[0]) }
  ];
  function node(doc, tag, cls, children = []) {
    const el2 = doc.createElement(tag);
    if (cls) el2.className = cls;
    for (const child of children) el2.appendChild(child);
    return el2;
  }
  function link(doc, href, text) {
    const a3 = node(doc, "a", "askx-md-link", [doc.createTextNode(text)]);
    a3.href = href;
    a3.target = "_blank";
    a3.rel = "noopener noreferrer";
    return a3;
  }
  function inline(doc, text) {
    const out = [];
    let rest = String(text);
    while (rest) {
      let best = null;
      for (const rule of INLINE) {
        const m3 = rule.re.exec(rest);
        if (!m3) continue;
        const start2 = m3.index + (rule.lead ? m3[1].length : 0);
        if (!best || start2 < best.start) best = { rule, m: m3, start: start2, end: m3.index + m3[0].length };
      }
      if (!best) {
        out.push(doc.createTextNode(rest));
        break;
      }
      if (best.start) out.push(doc.createTextNode(rest.slice(0, best.start)));
      out.push(best.rule.make(doc, best.m));
      rest = rest.slice(best.end);
    }
    return out;
  }
  function render(doc, text) {
    const frag = doc.createDocumentFragment();
    const lines = String(text).replace(/\r\n?/g, "\n").split("\n");
    let para = [];
    const flush2 = () => {
      if (!para.length) return;
      const p3 = node(doc, "div", "askx-md-p");
      para.forEach((line, i3) => {
        if (i3) p3.appendChild(doc.createTextNode("\n"));
        if (line.startsWith(">")) p3.appendChild(doc.createTextNode(line));
        else for (const n2 of inline(doc, line)) p3.appendChild(n2);
      });
      frag.appendChild(p3);
      para = [];
    };
    for (let i3 = 0; i3 < lines.length; i3 += 1) {
      const line = lines[i3];
      const fence = /^\s*```(.*)$/.exec(line);
      if (fence) {
        flush2();
        const body = [];
        for (i3 += 1; i3 < lines.length && !/^\s*```\s*$/.test(lines[i3]); i3 += 1) body.push(lines[i3]);
        const pre = node(doc, "pre", "askx-md-pre", [node(doc, "code", "", [doc.createTextNode(body.join("\n"))])]);
        if (fence[1].trim()) pre.dataset.lang = fence[1].trim();
        frag.appendChild(pre);
        continue;
      }
      const heading = /^(#{1,6})\s+(.*)$/.exec(line);
      if (heading) {
        flush2();
        frag.appendChild(node(doc, "div", `askx-md-h askx-md-h${heading[1].length}`, inline(doc, heading[2])));
        continue;
      }
      if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
        flush2();
        frag.appendChild(node(doc, "hr", "askx-md-hr"));
        continue;
      }
      const item = /^\s*([-*+]|\d+[.)])\s+(.*)$/.exec(line);
      if (item) {
        flush2();
        const ordered = /\d/.test(item[1]);
        const list2 = node(doc, ordered ? "ol" : "ul", "askx-md-list");
        if (ordered) list2.start = parseInt(item[1], 10) || 1;
        for (; i3 < lines.length; i3 += 1) {
          const m3 = /^\s*([-*+]|\d+[.)])\s+(.*)$/.exec(lines[i3]);
          if (!m3 || /\d/.test(m3[1]) !== ordered) {
            i3 -= 1;
            break;
          }
          list2.appendChild(node(doc, "li", "", inline(doc, m3[2])));
        }
        frag.appendChild(list2);
        continue;
      }
      if (!line.trim()) {
        flush2();
        continue;
      }
      para.push(line);
    }
    flush2();
    return frag;
  }
  var transform = {
    order: 10,
    apply(doc, el2, text) {
      if (!looksLikeMarkdown(text)) return false;
      el2.textContent = "";
      el2.appendChild(render(doc, text));
      el2.setAttribute(DONE, "");
      return true;
    }
  };
  var CSS3 = `
[${DONE}] .askx-md-p { white-space: pre-wrap; }
[${DONE}] .askx-md-p + .askx-md-p, [${DONE}] .askx-md-p + .askx-md-list, [${DONE}] .askx-md-list + .askx-md-p,
[${DONE}] .askx-md-pre + *, [${DONE}] * + .askx-md-pre, [${DONE}] .askx-md-h + *, [${DONE}] * + .askx-md-h { margin-top: 0.6em; }
[${DONE}] .askx-md-h { font-weight: 700; line-height: 1.3; }
[${DONE}] .askx-md-h1 { font-size: 1.35em; } [${DONE}] .askx-md-h2 { font-size: 1.22em; } [${DONE}] .askx-md-h3 { font-size: 1.1em; }
[${DONE}] .askx-md-list { margin: 0; padding-left: 1.4em; white-space: normal; }
[${DONE}] .askx-md-list li + li { margin-top: 0.2em; }
[${DONE}] .askx-md-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.9em; padding: 0.1em 0.35em; border-radius: 4px; background: rgba(127, 127, 127, 0.22); }
[${DONE}] .askx-md-pre { margin: 0; padding: 10px 12px; border-radius: 8px; background: rgba(0, 0, 0, 0.28); overflow-x: auto; white-space: pre; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.88em; line-height: 1.5; }
[${DONE}] .askx-md-link { color: rgb(29, 155, 240); text-decoration: none; }
[${DONE}] .askx-md-link:hover { text-decoration: underline; }
[${DONE}] .askx-md-hr { border: 0; border-top: 1px solid rgba(127, 127, 127, 0.4); margin: 0.6em 0; }
`;
  var stopRescan = null;
  var markdown_default = definePlugin({
    name: "Markdown",
    description: "像 grok.com 一样把你发给 Grok 的消息按 Markdown 显示：标题、粗体、斜体、删除线、代码、代码块、列表、链接和分隔线；Grok 回复里漏渲染的 **粗体** 也补上（不改动 X 的消息内容）。",
    icon: ICONS.markdown,
    tags: ["messages"],
    enabledByDefault: true,
    start() {
      const doc = app.doc;
      if (!doc.getElementById(STYLE_ID11)) {
        const style = doc.createElement("style");
        style.id = STYLE_ID11;
        style.textContent = CSS3;
        (doc.head || doc.documentElement).appendChild(style);
      }
      setTransform("markdown", transform);
      stopRescan = watchGrok(doc, (d3) => refreshAll(d3));
      startReplyBold(doc);
    },
    stop() {
      stopRescan?.();
      stopRescan = null;
      stopReplyBold(app.doc);
      setTransform("markdown", null);
      app.doc.getElementById(STYLE_ID11)?.remove();
    }
  });

  // src/messageKeys.js
  var onlyUserFn = () => false;
  var overDrawer = false;
  var last = { root: null, idx: -1, at: 0 };
  function onPointer(event) {
    overDrawer = Boolean(event.target?.closest?.(DRAWER));
  }
  function targetRoot(doc = app.doc) {
    const roots3 = grokRoots(doc);
    const drawer = getDrawer(doc);
    const inDrawer = roots3.find((r3) => r3 === drawer);
    if (inDrawer && (overDrawer || drawer.contains(doc.activeElement))) return inDrawer;
    if (onGrokPage(doc)) return roots3.find((r3) => r3 !== drawer) || null;
    return null;
  }
  function step2(root2, key, { meta = false, onlyUser = onlyUserFn() } = {}) {
    const all = getMessages(root2);
    const messages = onlyUser ? all.filter((m3) => m3.role === "user") : all;
    if (!messages.length) return -1;
    if (meta) {
      const scroller = scrollerOf(messages[0].el);
      const top = key === "ArrowUp" ? 0 : scroller.scrollHeight;
      try {
        scroller.scrollTo({ top, behavior: "smooth" });
      } catch {
        scroller.scrollTop = top;
      }
      return key === "ArrowUp" ? 0 : messages.length - 1;
    }
    let idx;
    if (key === "Home") idx = 0;
    else if (key === "End") idx = messages.length - 1;
    else {
      const scroller = scrollerOf(messages[0].el);
      const recent3 = last.root === root2 && Date.now() - last.at < 700 && last.idx < messages.length;
      const current4 = recent3 ? last.idx : activeIndex(messages, scroller);
      const head2 = messages[current4].el.getBoundingClientRect().top;
      const viewTop = scroller === app.doc.scrollingElement ? 0 : scroller.getBoundingClientRect().top;
      if (key === "ArrowUp") idx = !recent3 && head2 < viewTop - 8 ? current4 : current4 - 1;
      else idx = current4 + 1;
    }
    idx = Math.max(0, Math.min(messages.length - 1, idx));
    jumpTo(messages[idx], { effect: "none" });
    last = { root: root2, idx, at: Date.now() };
    return idx;
  }
  function onKeyDown3(event) {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    if (event.altKey || event.shiftKey) return;
    if (isTypingTarget(event.target) || isTypingTarget(app.doc.activeElement)) return;
    if (event.target.closest?.('.askx-layer, [role="menu"], [role="listbox"], [role="dialog"]')) return;
    const root2 = targetRoot();
    if (!root2) return;
    const meta = (event.metaKey || event.ctrlKey) && (event.key === "ArrowUp" || event.key === "ArrowDown");
    if ((event.metaKey || event.ctrlKey) && !meta) return;
    if (step2(root2, event.key, { meta }) < 0) return;
    event.preventDefault();
    event.stopPropagation();
  }
  function startMessageKeys(onlyUser = () => false) {
    onlyUserFn = onlyUser;
    app.doc.addEventListener("keydown", onKeyDown3, true);
    app.doc.addEventListener("pointerover", onPointer, { capture: true, passive: true });
  }
  function stopMessageKeys() {
    app.doc.removeEventListener("keydown", onKeyDown3, true);
    app.doc.removeEventListener("pointerover", onPointer, true);
    overDrawer = false;
  }

  // src/plugins/messageNavigator.js
  var RAIL = "askx-msgnav";
  var STYLE_ID12 = "askx-nav-style";
  var settings14 = definePluginSettings({
    showAssistant: {
      type: OptionType.BOOLEAN,
      label: "包含 Grok 的回复",
      description: "导航里同时列出 Grok 的回复，而不只是你的消息。",
      default: true
    },
    jumpEffect: {
      type: OptionType.SELECT,
      label: "跳转效果",
      description: "跳到某条消息后是否高亮它。",
      options: [
        { value: "border", label: "高亮边框" },
        { value: "none", label: "无" }
      ],
      default: "border"
    }
  });
  var rails = /* @__PURE__ */ new Map();
  var observer4 = null;
  var schedule3 = null;
  var reposition = null;
  var stopTheme = null;
  var settle2 = 0;
  var theme = "dark";
  function navMessages(root2) {
    const all = getMessages(root2);
    return settings14.store.showAssistant ? all : all.filter((m3) => m3.role === "user");
  }
  function makeRail(doc, root2) {
    const rail = doc.createElement("div");
    rail.className = RAIL;
    rail.dataset.theme = theme;
    rail.dataset.surface = root2.matches(DRAWER) ? "drawer" : "page";
    const ticks = doc.createElement("div");
    ticks.className = `${RAIL}-ticks`;
    const panel = doc.createElement("div");
    panel.className = `${RAIL}-menu`;
    const meta = doc.createElement("div");
    meta.className = `${RAIL}-meta`;
    const list2 = doc.createElement("ul");
    list2.className = `${RAIL}-list`;
    list2.setAttribute("aria-label", tr("消息导航", doc));
    panel.append(meta, list2);
    rail.append(panel, ticks);
    const entry = { rail, ticks, panel, meta, list: list2, items: [], key: "" };
    const jump = (i3) => {
      const m3 = entry.items[i3];
      if (m3) jumpTo(m3, { effect: settings14.store.jumpEffect });
    };
    rail.addEventListener("click", (event) => {
      const hit = event.target.closest("[data-index]");
      if (!hit) return;
      event.preventDefault();
      jump(Number(hit.dataset.index));
    });
    doc.body.appendChild(rail);
    return entry;
  }
  function render2(doc, entry, items) {
    const key = items.map((m3) => `${m3.role}:${m3.text}`).join("\n");
    entry.items = items;
    if (key === entry.key) return;
    entry.key = key;
    entry.ticks.textContent = "";
    entry.list.textContent = "";
    entry.ticks.classList.toggle(`${RAIL}-dense`, items.length > 16);
    items.forEach((m3, i3) => {
      const tick2 = doc.createElement("button");
      tick2.type = "button";
      tick2.className = `${RAIL}-tick ${RAIL}-tick-${m3.role === "user" ? "user" : "asst"}`;
      tick2.dataset.index = String(i3);
      tick2.setAttribute("aria-label", t3(`跳到第 ${i3 + 1} 条，共 ${items.length} 条`, `Jump to message ${i3 + 1} of ${items.length}`, doc));
      entry.ticks.appendChild(tick2);
      const li = doc.createElement("li");
      const line = doc.createElement("button");
      line.type = "button";
      line.className = `${RAIL}-item`;
      line.dataset.index = String(i3);
      const emoji = doc.createElement("span");
      emoji.className = `${RAIL}-emoji`;
      emoji.textContent = m3.role === "user" ? "❓" : "🤖";
      const label3 = doc.createElement("span");
      label3.className = `${RAIL}-label`;
      label3.textContent = m3.text || tr("（无文字）", doc);
      line.append(emoji, label3);
      li.appendChild(line);
      entry.list.appendChild(li);
    });
  }
  function place(entry, root2) {
    const items = entry.items;
    if (!root2.isConnected || !getComposer(root2) || items.length < 2 || !items[0]?.el?.isConnected) {
      entry.rail.hidden = true;
      return;
    }
    const scroller = scrollerOf(items[0].el);
    if (!scroller) {
      entry.rail.hidden = true;
      return;
    }
    const view = root2.ownerDocument.defaultView;
    const box = root2.getBoundingClientRect();
    const { top, bottom } = viewportOf(scroller);
    const list2 = items[0].el.parentElement.getBoundingClientRect();
    const right = entry.rail.dataset.surface === "drawer" ? box.right - 4 : list2.right + 28;
    const listRight = Math.min(right, view.innerWidth - 4);
    const height = Math.max(0, Math.min(bottom, box.bottom) - Math.max(top, box.top));
    if (height < 80) {
      entry.rail.hidden = true;
      return;
    }
    entry.rail.hidden = false;
    const railTop = Math.round(Math.max(top, box.top));
    entry.rail.style.top = `${railTop}px`;
    entry.rail.style.height = `${Math.round(height)}px`;
    entry.rail.style.left = `${Math.round(listRight - 40)}px`;
    if (overlaidAt(root2.ownerDocument, root2, listRight - 8, railTop + height / 2, entry.rail)) {
      entry.rail.hidden = true;
      return;
    }
    const active2 = activeIndex(items, scroller);
    for (const node2 of entry.ticks.children) node2.classList.toggle(`${RAIL}-current`, Number(node2.dataset.index) === active2);
    for (const node2 of entry.list.querySelectorAll("[data-index]")) node2.classList.toggle(`${RAIL}-active`, Number(node2.dataset.index) === active2);
    const text = `${active2 + 1} / ${items.length}`;
    if (entry.meta.textContent !== text) entry.meta.textContent = text;
  }
  function placeAll() {
    for (const [root2, entry] of rails) if (!entry.rail.hidden || entry.items.length) place(entry, root2);
  }
  function refresh(doc = app.doc) {
    const roots3 = new Set(grokRoots(doc));
    for (const [root2, entry] of rails) {
      if (!roots3.has(root2) || !root2.isConnected) {
        entry.rail.remove();
        rails.delete(root2);
      }
    }
    for (const root2 of roots3) {
      const items = navMessages(root2);
      let entry = rails.get(root2);
      if (!items.length) {
        if (entry) entry.rail.hidden = true;
        continue;
      }
      if (!entry) {
        entry = makeRail(doc, root2);
        rails.set(root2, entry);
      }
      entry.rail.dataset.theme = theme;
      render2(doc, entry, items);
      place(entry, root2);
    }
    return rails.size;
  }
  var CSS4 = `
.${RAIL} { position: fixed; z-index: 2147483000; width: 40px; display: flex; flex-direction: column; align-items: flex-end; justify-content: center; pointer-events: none; box-sizing: border-box;
  --nav-fg: #e7e9ea; --nav-fg2: #a3a7ab; --nav-fg3: rgba(113, 118, 123, 0.5); --nav-surface: #16181c; --nav-border: #2f3336; --nav-hover: rgba(255, 255, 255, 0.08);
  font: 400 14px/1.4 TwitterChirp, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; letter-spacing: -0.2px; }
.${RAIL}[data-theme="light"] { --nav-fg: #0f1419; --nav-fg2: #536471; --nav-fg3: rgba(83, 100, 113, 0.5); --nav-surface: #fff; --nav-border: #eff3f4; --nav-hover: rgba(15, 20, 25, 0.06); }
.${RAIL}[hidden] { display: none; }
.${RAIL} *, .${RAIL} *::before, .${RAIL} *::after { box-sizing: border-box; }
.${RAIL}-ticks { display: flex; flex-direction: column; align-items: flex-end; flex: 0 0 auto; max-height: 100%; overflow: hidden; pointer-events: auto; scrollbar-width: none; }
.${RAIL}-tick { display: flex; align-items: center; justify-content: flex-end; width: 40px; flex: 0 0 auto; height: 12px; padding: 0 4px; margin: 0; border: 0; background: transparent; cursor: pointer; }
.${RAIL}-dense .${RAIL}-tick { height: 7.2px; }
.${RAIL}-tick::after { content: ""; display: block; height: 1px; width: 6px; border-radius: 9999px; background: var(--nav-fg3); transition: width 0.15s ease, background-color 0.15s ease, opacity 0.15s ease; }
.${RAIL}-tick-asst::after { width: 12px; }
.${RAIL}-tick.${RAIL}-current::after { width: 16px; background: var(--nav-fg); opacity: 1; }
.${RAIL}-tick:focus-visible { outline: none; }
.${RAIL}-tick:focus-visible::after { background: var(--nav-fg); }
.${RAIL}-menu { pointer-events: auto; position: absolute; top: 50%; right: calc(100% + 4px); z-index: 50; width: min(288px, 70vw); max-height: 100%; overflow: auto; padding: 6px;
  border: 1px solid var(--nav-border); border-radius: 20px; background: var(--nav-surface); color: var(--nav-fg);
  opacity: 0; visibility: hidden; transform: translate(8px, -50%); transition: opacity 0.2s ease, visibility 0.2s ease, transform 0.2s ease; scrollbar-width: thin; }
.${RAIL}:hover .${RAIL}-menu, .${RAIL}:focus-within .${RAIL}-menu { opacity: 1; visibility: visible; transform: translate(0, -50%); }
.${RAIL}-meta { padding: 4px 10px 6px; color: var(--nav-fg2); font-size: 12px; line-height: 1.4; }
.${RAIL}-list { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 0; list-style: none; }
.${RAIL}-item { display: flex; align-items: center; gap: 6px; width: 100%; padding: 6.4px 8px; margin: 0; border: 1px solid transparent; border-radius: 12px; background: transparent;
  color: var(--nav-fg2); font: inherit; text-align: start; cursor: pointer; }
.${RAIL}-item:hover, .${RAIL}-item:focus-visible { background: var(--nav-hover); color: var(--nav-fg); outline: none; }
.${RAIL}-item.${RAIL}-active { background: transparent; color: var(--nav-fg); border-color: var(--nav-border); }
.${RAIL}-item.${RAIL}-active:hover, .${RAIL}-item.${RAIL}-active:focus-visible { background: var(--nav-hover); }
.${RAIL}-emoji { flex: none; font-size: 16px; line-height: 1; }
.${RAIL}-label { overflow: hidden; min-width: 0; text-overflow: ellipsis; white-space: nowrap; }
[data-askx-flash] { outline: 2px solid currentColor; outline-offset: 4px; border-radius: 12px; }
@media (prefers-reduced-motion: reduce) { .${RAIL}-menu, .${RAIL}-tick::after { transition: none; } }
`;
  function onScroll() {
    if (rails.size) reposition?.();
  }
  var messageNavigator_default = definePlugin({
    name: "MessageNavigator",
    description: "在 Grok 对话右侧加一条消息导航：每条消息一个刻度，正在看的那条高亮；鼠标移上去展开整段对话的目录，点一下跳过去。不在输入时，↑ ↓ 切换消息，Home / End 跳到首尾（移植自 void++ BetterNavigator）。",
    icon: ICONS.navigator,
    tags: ["navigation", "messages"],
    enabledByDefault: true,
    settings: settings14,
    start() {
      const doc = app.doc;
      const view = doc.defaultView;
      if (!doc.getElementById(STYLE_ID12)) {
        const style = doc.createElement("style");
        style.id = STYLE_ID12;
        style.textContent = CSS4;
        (doc.head || doc.documentElement).appendChild(style);
      }
      stopTheme = watchTheme(doc, (t4) => {
        theme = t4;
        for (const { rail } of rails.values()) rail.dataset.theme = t4;
      });
      schedule3 = timeThrottle(view, () => refresh(doc), 150);
      reposition = frameThrottle(view, placeAll);
      observer4 = new view.MutationObserver((records2) => {
        if (records2.every((r3) => r3.target.closest?.(`.${RAIL}`))) return;
        if (touchesGrok(records2, doc)) schedule3();
        if (rails.size && touchesLayers(records2)) {
          reposition();
          view.clearTimeout(settle2);
          settle2 = view.setTimeout(placeAll, 400);
        }
      });
      observer4.observe(doc.body, { childList: true, subtree: true });
      view.addEventListener("scroll", onScroll, { capture: true, passive: true });
      view.addEventListener("resize", onScroll, { passive: true });
      refresh(doc);
      startMessageKeys(() => !settings14.store.showAssistant);
    },
    onSettingsChange() {
      for (const entry of rails.values()) entry.key = "";
      refresh();
    },
    stop() {
      const view = app.doc.defaultView;
      observer4?.disconnect();
      observer4 = null;
      view.clearTimeout(settle2);
      settle2 = 0;
      view.removeEventListener("scroll", onScroll, true);
      view.removeEventListener("resize", onScroll);
      schedule3?.cancel();
      reposition?.cancel();
      stopTheme?.();
      for (const { rail } of rails.values()) rail.remove();
      rails.clear();
      stopMessageKeys();
      app.doc.getElementById(STYLE_ID12)?.remove();
    }
  });

  // src/plugins/modelChips.js
  var MODES = ["Auto", "Fast", "Expert"];
  var icon = (body) => `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  var MODE_ICONS = {
    Auto: icon('<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>'),
    Fast: icon('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    Expert: icon('<path d="M15 14c.2-1 .7-1.7 1.5-2.5A4.6 4.6 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>')
  };
  var BAR = "askx-model-chips";
  var STYLE_ID13 = "askx-model-chips-style";
  var HIDE_MENU = "data-askx-hide-model-menu";
  var HIDE_BUTTON = "data-askx-hide-model-button";
  var GAP = 6;
  var settings15 = definePluginSettings({
    Auto: { type: OptionType.BOOLEAN, label: "显示 Auto", description: "固定显示 Auto 按钮。", default: true },
    Fast: { type: OptionType.BOOLEAN, label: "显示 Fast", description: "固定显示 Fast 按钮。", default: true },
    Expert: { type: OptionType.BOOLEAN, label: "显示 Expert", description: "固定显示 Expert 按钮。", default: true },
    hideMenuButton: {
      type: OptionType.BOOLEAN,
      label: "隐藏原模型菜单按钮",
      description: "用快捷按钮替代输入框右侧 X 原来的模型菜单按钮（小窗里放不下两者时更整齐）。",
      default: true
    }
  });
  var CSS5 = `
.${BAR} { position: fixed; z-index: 2147483000; display: flex; gap: 3px; align-items: center; pointer-events: auto; }
.${BAR}[hidden] { display: none !important; }
.${BAR} button { display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px; padding: 0; border: 0; border-radius: 9999px; color: var(--chip-fg); background: transparent; cursor: pointer; }
.${BAR} button svg { display: block; pointer-events: none; }
.${BAR} button:hover { background: var(--chip-hover); }
.${BAR} button[aria-pressed="true"] { color: var(--chip-on-fg); background: var(--chip-on-bg); border-color: var(--chip-on-bg); }
.${BAR}[data-theme="dark"] { --chip-fg: #e7e9ea; --chip-line: #3e4144; --chip-hover: rgba(231,233,234,.1); --chip-on-fg: #1d9bf0; --chip-on-bg: rgba(29,155,240,.15); }
.${BAR}[data-theme="light"] { --chip-fg: #0f1419; --chip-line: #cfd9de; --chip-hover: rgba(15,20,25,.08); --chip-on-fg: #1d9bf0; --chip-on-bg: rgba(29,155,240,.12); }
html[${HIDE_MENU}] [role="menu"] { opacity: 0 !important; pointer-events: none !important; }
[${HIDE_BUTTON}="replace"] { visibility: hidden !important; width: var(--askx-chips-w) !important; min-width: 0 !important; padding: 0 !important; border: 0 !important; overflow: hidden !important; }
[${HIDE_BUTTON}="before"] { margin-left: calc(var(--askx-chips-w) + ${GAP}px) !important; }
`;
  function modelButton(root2) {
    return [...root2.querySelectorAll("button")].find((b3) => MODES.includes((b3.getAttribute("aria-label") || "").trim())) || null;
  }
  function currentMode(root2) {
    return modelButton(root2)?.getAttribute("aria-label")?.trim() || "";
  }
  function menuItemFor(menu, mode) {
    const items = [...menu.querySelectorAll('[role="menuitem"]')];
    return items.find((i3) => (i3.textContent || "").trim().startsWith(mode)) || items[MODES.indexOf(mode)] || null;
  }
  var sleep2 = (view, ms) => new Promise((r3) => view.setTimeout(r3, ms));
  var busy2 = false;
  async function chooseMode(root2, mode) {
    const doc = root2.ownerDocument;
    const view = doc.defaultView;
    const button = modelButton(root2);
    if (!button || busy2 || currentMode(root2) === mode) return currentMode(root2) === mode;
    busy2 = true;
    doc.documentElement.setAttribute(HIDE_MENU, "");
    try {
      button.click();
      let menu = null;
      for (let i3 = 0; i3 < 40 && !menu; i3 += 1) {
        await sleep2(view, 25);
        menu = doc.querySelector('[role="menu"]');
      }
      const item = menu && menuItemFor(menu, mode);
      if (item) item.click();
      else if (menu) doc.dispatchEvent(new view.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await sleep2(view, 60);
      return currentMode(root2) === mode;
    } finally {
      doc.documentElement.removeAttribute(HIDE_MENU);
      busy2 = false;
    }
  }
  var bar = null;
  var settleRaf = 0;
  var settleUntil = 0;
  var lastBox = "";
  var stableFrames = 0;
  function stopSettle(doc) {
    if (settleRaf) {
      (doc.defaultView.cancelAnimationFrame || doc.defaultView.clearTimeout)(settleRaf);
      settleRaf = 0;
    }
    settleUntil = 0;
  }
  function kickSettle(doc, ms = 500) {
    const view = doc.defaultView;
    const end = Date.now() + ms;
    if (end > settleUntil) settleUntil = end;
    stableFrames = 0;
    if (settleRaf) return;
    const step4 = () => {
      settleRaf = 0;
      const alive = render3(doc, true);
      if (alive && Date.now() < settleUntil && stableFrames < 3) {
        settleRaf = (view.requestAnimationFrame || ((f3) => view.setTimeout(f3, 16)))(step4);
      }
    };
    settleRaf = (view.requestAnimationFrame || ((f3) => view.setTimeout(f3, 16)))(step4);
  }
  function watchLayers(doc) {
    if (layers) return;
    const host2 = doc.getElementById("layers");
    if (!host2) return;
    const view = doc.defaultView;
    const now2 = frameThrottle(view, () => render3(doc));
    let timer4 = 0;
    layers = new view.MutationObserver((records2) => {
      const relevant = records2.some((r3) => r3.type === "childList" || r3.target?.matches?.(DRAWER));
      if (!relevant) return;
      now2();
      view.clearTimeout(timer4);
      if (isGrokShown(doc)) {
        timer4 = view.setTimeout(() => render3(doc), 350);
      }
    });
    layers.observe(host2, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "data-askx-height"] });
    layers.cancel = () => {
      now2.cancel();
      view.clearTimeout(timer4);
    };
  }
  function render3(doc, fromSettle = false) {
    watchLayers(doc);
    const root2 = grokRoots(doc).find((r3) => getComposer(r3) && modelButton(r3));
    const button = root2 && modelButton(root2);
    const shown3 = MODES.filter((m3) => settings15.store[m3]);
    const giveBack = () => {
      stopSettle(doc);
      if (bar) bar.hidden = true;
      lastBox = "";
      for (const el2 of doc.querySelectorAll(`[${HIDE_BUTTON}]`)) {
        el2.removeAttribute(HIDE_BUTTON);
        el2.style.removeProperty("--askx-chips-w");
      }
    };
    if (!button || !shown3.length) {
      giveBack();
      return false;
    }
    if (!bar) {
      bar = doc.createElement("div");
      bar.className = BAR;
      bar.setAttribute("role", "group");
      bar.setAttribute("aria-label", tr("Grok 模型", doc));
      bar.addEventListener("mousedown", (e3) => e3.preventDefault());
      doc.body.appendChild(bar);
    }
    bar.dataset.theme = pageTheme(doc);
    if (bar.dataset.modes !== shown3.join()) {
      bar.dataset.modes = shown3.join();
      bar.textContent = "";
      for (const mode2 of shown3) {
        const chip = doc.createElement("button");
        chip.type = "button";
        chip.innerHTML = MODE_ICONS[mode2];
        chip.dataset.mode = mode2;
        chip.title = mode2;
        chip.setAttribute("aria-label", mode2);
        chip.addEventListener("click", () => {
          const r3 = grokRoots(doc).find((x4) => modelButton(x4));
          if (r3) void chooseMode(r3, mode2).then(() => render3(doc));
        });
        bar.appendChild(chip);
      }
    }
    const now2 = currentMode(root2);
    for (const chip of bar.children) chip.setAttribute("aria-pressed", String(chip.dataset.mode === now2));
    const wasHidden = bar.hidden;
    if (wasHidden) {
      bar.style.visibility = "hidden";
      bar.hidden = false;
    }
    const width = bar.offsetWidth;
    const height = bar.offsetHeight;
    const mode = settings15.store.hideMenuButton ? "replace" : "before";
    if (button.getAttribute(HIDE_BUTTON) !== mode) button.setAttribute(HIDE_BUTTON, mode);
    if (button.style.getPropertyValue("--askx-chips-w") !== `${width}px`) button.style.setProperty("--askx-chips-w", `${width}px`);
    const own = button.getBoundingClientRect();
    if (!own.width || !own.height) {
      bar.style.removeProperty("visibility");
      giveBack();
      return false;
    }
    const right = mode === "replace" ? own.right : own.left - GAP;
    const left = Math.round(right - width);
    const top = Math.round(own.top + own.height / 2 - height / 2);
    bar.style.left = `${left}px`;
    bar.style.top = `${top}px`;
    const sig = `${left},${top},${Math.round(own.width)},${Math.round(own.height)}`;
    if (sig === lastBox) stableFrames += 1;
    else {
      lastBox = sig;
      stableFrames = 0;
      if (!fromSettle) kickSettle(doc, 500);
    }
    if (!fromSettle || stableFrames >= 2) {
      bar.hidden = isCovered(doc, root2, left + width / 2, top + height / 2);
    }
    bar.style.removeProperty("visibility");
    return true;
  }
  function isCovered(doc, root2, x4, y3) {
    if (typeof doc.elementsFromPoint !== "function") return false;
    const hit = doc.elementsFromPoint(x4, y3).find((el2) => !el2.closest(`.${BAR}`));
    return Boolean(hit) && !root2.contains(hit);
  }
  var stop7 = null;
  var onScroll2 = null;
  var onTransition = null;
  var layers = null;
  var modelChips_default = definePlugin({
    name: "ModelChips",
    description: "在 Grok 输入框里放 Auto / Fast / Expert 图标按钮（悬停显示名称），一点就切换模型，不用每次打开模型菜单；可选隐藏原菜单按钮（移植自 void++）。",
    icon: ICONS.zap,
    tags: ["composer"],
    enabledByDefault: true,
    settings: settings15,
    start() {
      const doc = app.doc;
      addStyle(doc, STYLE_ID13, CSS5);
      stop7 = watchGrok(doc, (d3) => render3(d3));
      onScroll2 = () => {
        if (isGrokShown(doc)) render3(doc, true);
      };
      onTransition = (event) => {
        if (!isGrokShown(doc)) return;
        const t4 = event.target;
        if (t4?.nodeType === 1 && (t4.closest?.("#layers") || t4.querySelector?.(DRAWER))) render3(doc);
      };
      doc.defaultView.addEventListener("resize", onScroll2);
      doc.addEventListener("scroll", onScroll2, { capture: true, passive: true });
      doc.addEventListener("transitionend", onTransition, true);
      render3(doc);
    },
    onSettingsChange: () => render3(app.doc),
    stop() {
      const doc = app.doc;
      stop7?.();
      stop7 = null;
      stopSettle(doc);
      doc.defaultView.removeEventListener("resize", onScroll2);
      doc.removeEventListener("scroll", onScroll2, { capture: true });
      if (onTransition) {
        doc.removeEventListener("transitionend", onTransition, true);
        onTransition = null;
      }
      layers?.disconnect();
      layers?.cancel();
      layers = null;
      bar?.remove();
      bar = null;
      for (const el2 of doc.querySelectorAll(`[${HIDE_BUTTON}]`)) {
        el2.removeAttribute(HIDE_BUTTON);
        el2.style.removeProperty("--askx-chips-w");
      }
      doc.getElementById(STYLE_ID13)?.remove();
    }
  });

  // src/plugins/responseNotification.js
  var settings16 = definePluginSettings({
    sound: {
      type: OptionType.BOOLEAN,
      label: "提示音",
      description: "回复结束时播放提示音。",
      default: true
    },
    soundUrl: {
      type: OptionType.STRING,
      allowEmpty: true,
      label: "自定义提示音",
      description: "音频地址（https 或 data URL）。留空使用内置提示音。",
      placeholder: "https://example.com/done.mp3",
      default: ""
    },
    preview: {
      type: OptionType.COMPONENT,
      label: "试听",
      description: "播放一次当前的提示音。",
      component: (doc) => el(doc, "button", { type: "button", class: "askx-button askx-button-secondary", text: tr("试听", doc), onclick: () => {
        unlock();
        void playSound();
      } })
    },
    browserNotification: {
      type: OptionType.BOOLEAN,
      label: "系统通知",
      description: "回复结束时弹出系统通知，点通知回到 X 并展开 Grok 小窗。",
      default: true
    },
    toast: {
      type: OptionType.BOOLEAN,
      label: "页面提示",
      description: "只在 Grok 小窗收起时，在页面底部提示“Grok 回复完成”，点一下展开小窗；小窗开着时不提示。",
      default: true
    },
    onlyWhenAway: {
      type: OptionType.BOOLEAN,
      label: "仅在看不到回复时提醒",
      description: "标签页在后台或小窗已收起时才响铃和弹通知。",
      default: true
    }
  });
  var ctx = null;
  var off2 = null;
  var buffers = /* @__PURE__ */ new Map();
  function audio() {
    const view = app.doc.defaultView;
    const Ctx = view.AudioContext || view.webkitAudioContext;
    if (!Ctx) return null;
    if (!ctx || ctx.state === "closed") {
      try {
        ctx = new Ctx();
      } catch {
        ctx = null;
      }
    }
    return ctx;
  }
  function unlock() {
    const c3 = audio();
    if (c3 && c3.state === "suspended") void c3.resume().catch(() => {
    });
  }
  function chime(c3) {
    const now2 = c3.currentTime;
    [[880, 0], [1318.5, 0.12]].forEach(([freq, at]) => {
      const osc = c3.createOscillator();
      const gain = c3.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(1e-4, now2 + at);
      gain.gain.exponentialRampToValueAtTime(0.25, now2 + at + 0.02);
      gain.gain.exponentialRampToValueAtTime(1e-4, now2 + at + 0.6);
      osc.connect(gain).connect(c3.destination);
      osc.start(now2 + at);
      osc.stop(now2 + at + 0.65);
    });
  }
  function fetchBytes(url) {
    if (url.startsWith("data:")) {
      const bin = atob(url.slice(url.indexOf(",") + 1));
      const bytes = new Uint8Array(bin.length);
      for (let i3 = 0; i3 < bin.length; i3 += 1) bytes[i3] = bin.charCodeAt(i3);
      return Promise.resolve(bytes.buffer);
    }
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest !== "function") {
        reject(new Error("no GM_xmlhttpRequest"));
        return;
      }
      GM_xmlhttpRequest({
        method: "GET",
        url,
        responseType: "arraybuffer",
        timeout: 15e3,
        onload: (r3) => r3.status >= 200 && r3.status < 300 ? resolve(r3.response) : reject(new Error(`HTTP ${r3.status}`)),
        onerror: () => reject(new Error("network")),
        ontimeout: () => reject(new Error("timeout"))
      });
    });
  }
  async function playSound() {
    const c3 = audio();
    if (!c3) return false;
    if (c3.state === "suspended") {
      try {
        await c3.resume();
      } catch {
      }
    }
    const url = settings16.store.soundUrl.trim();
    if (!url) {
      chime(c3);
      return true;
    }
    try {
      let buf = buffers.get(url);
      if (!buf) {
        buf = await c3.decodeAudioData((await fetchBytes(url)).slice(0));
        buffers.set(url, buf);
      }
      const src = c3.createBufferSource();
      const gain = c3.createGain();
      gain.gain.value = 0.5;
      src.buffer = buf;
      src.connect(gain).connect(c3.destination);
      src.start();
    } catch (error) {
      console.info("[Ask X] custom sound failed, using the built-in chime", error);
      chime(c3);
    }
    return true;
  }
  var reveal = () => {
    try {
      app.doc.defaultView.focus();
    } catch {
    }
    void openDrawer(app.doc);
  };
  function isAway(doc = app.doc) {
    if (doc.hidden || doc.visibilityState === "hidden") return true;
    return !isGrokShown(doc);
  }
  function onStreamEnd(detail, doc = app.doc) {
    if (detail.phase !== "end" || detail.ok === false || detail.cancelled) return null;
    const away = isAway(doc);
    const done = { sound: false, notification: false, toast: false };
    const extra = toastOptions(doc);
    if (settings16.store.toast && !isGrokShown(doc) && (!doc.hidden || extra?.whileHidden)) {
      const toast = showToast(tr("Grok 回复完成，点这里查看。", doc), "info", doc, { ...extra || {}, onClick: reveal });
      toast.dataset.replyDone = "";
      done.toast = true;
    }
    if (settings16.store.onlyWhenAway && !away) return done;
    if (settings16.store.sound) {
      void playSound();
      done.sound = true;
    }
    if (settings16.store.browserNotification && typeof GM_notification === "function") {
      GM_notification({ title: "Grok", text: tr("回复完成。", doc), silent: true, onclick: reveal });
      done.notification = true;
    }
    return done;
  }
  var responseNotification_default = definePlugin({
    name: "ResponseNotification",
    description: "Grok 回复结束时提醒你：提示音、系统通知，小窗收起时还有页面提示（移植自 void++）。",
    icon: ICONS.bellRing,
    tags: ["notifications"],
    enabledByDefault: true,
    settings: settings16,
    start() {
      const doc = app.doc;
      doc.addEventListener("pointerdown", unlock, true);
      doc.addEventListener("keydown", unlock, true);
      off2 = watchStreams(doc, (detail) => onStreamEnd(detail, doc));
    },
    stop() {
      off2?.();
      off2 = null;
      app.doc.removeEventListener("pointerdown", unlock, true);
      app.doc.removeEventListener("keydown", unlock, true);
    }
  });

  // src/plugins/statusBadge.js
  var BADGE = "askx-status-dot";
  var STYLE_ID14 = "askx-badge-style";
  var settings17 = definePluginSettings({
    showStreaming: {
      type: OptionType.BOOLEAN,
      label: "回复中",
      description: "Grok 正在回复时显示闪动的蓝点。",
      default: true
    },
    showDone: {
      type: OptionType.BOOLEAN,
      label: "有新回复",
      description: "回复完成后显示绿点，直到你展开小窗。",
      default: true
    },
    showError: {
      type: OptionType.BOOLEAN,
      label: "出错",
      description: "回复失败时显示红点。",
      default: true
    }
  });
  var state = "idle";
  var startedAt = 0;
  var SHOW_UP_MS = 8e3;
  var off3 = null;
  var stopWatch4 = null;
  function visibleState(s3 = state, opts = settings17.store) {
    if (s3 === "streaming" && opts.showStreaming) return "streaming";
    if (s3 === "done" && opts.showDone) return "done";
    if (s3 === "error" && opts.showError) return "error";
    return "";
  }
  function paint5(doc = app.doc) {
    const drawer = getDrawer(doc);
    const open2 = isDrawerOpen(doc);
    if (open2 && (state === "done" || state === "error")) state = "idle";
    if (open2 && state === "streaming" && drawer && Date.now() - startedAt > SHOW_UP_MS && !getMessages(drawer).length) {
      state = "idle";
      cancelAll();
    }
    const show = drawer && !open2 && !tintsButton() ? visibleState() : "";
    let badge2 = drawer?.querySelector(`:scope > .${BADGE}`);
    for (const stray of doc.querySelectorAll(`.${BADGE}`)) if (stray !== badge2) stray.remove();
    if (!show) {
      badge2?.remove();
      return "";
    }
    if (!badge2) {
      badge2 = doc.createElement("span");
      badge2.className = BADGE;
      badge2.setAttribute("aria-hidden", "true");
      drawer.appendChild(badge2);
    }
    if (badge2.dataset.state !== show) badge2.dataset.state = show;
    badge2.title = tr({ streaming: "Grok 正在回复", done: "Grok 回复完成", error: "Grok 回复失败" }[show], doc);
    return show;
  }
  function onStream2(detail, doc = app.doc) {
    if (detail.phase === "start") {
      state = "streaming";
      startedAt = Date.now();
    } else if (detail.cancelled) state = "idle";
    else if (!isStreaming()) state = detail.ok === false ? "error" : isDrawerOpen(doc) ? "idle" : "done";
    paint5(doc);
  }
  var CSS6 = `
.${BADGE} { position: absolute !important; top: 6px; right: 6px; display: block !important; box-sizing: border-box !important; width: 10px !important; height: 10px !important; min-width: 0 !important; padding: 0 !important; margin: 0 !important; flex: none !important; border-radius: 50%; z-index: 2; pointer-events: none; box-shadow: 0 0 0 2px var(--askx-badge-ring, #000); }
.${BADGE}[data-state="streaming"] { background: #1d9bf0; animation: askx-badge-pulse 1.2s ease-in-out infinite; }
.${BADGE}[data-state="done"] { background: #00ba7c; }
.${BADGE}[data-state="error"] { background: #f4212e; }
@keyframes askx-badge-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.8); } }
@media (prefers-reduced-motion: reduce) { .${BADGE}[data-state="streaming"] { animation: none; } }
`;
  var statusBadge_default = definePlugin({
    name: "StatusBadge",
    description: "Grok 小窗收起时，在小窗按钮右上角用圆点显示状态：蓝点闪动表示正在回复，绿点表示有新回复，红点表示出错。GrokState 的“Grok 按钮变色”开启时不显示，两者只用其一。",
    icon: ICONS.badge,
    tags: ["notifications"],
    enabledByDefault: true,
    settings: settings17,
    start() {
      const doc = app.doc;
      addStyle(doc, STYLE_ID14, CSS6);
      state = isStreaming() ? "streaming" : "idle";
      off3 = watchStreams(doc, (detail) => onStream2(detail, doc));
      stopWatch4 = watchGrok(doc, paint5);
    },
    onSettingsChange: () => paint5(),
    stop() {
      off3?.();
      off3 = null;
      stopWatch4?.();
      stopWatch4 = null;
      for (const badge2 of app.doc.querySelectorAll(`.${BADGE}`)) badge2.remove();
      app.doc.getElementById(STYLE_ID14)?.remove();
    }
  });

  // src/plugins/incognito.js
  var LABEL_MARK = "data-askx-private-label";
  var STYLE_ID15 = "askx-private-compact";
  var settings18 = definePluginSettings({
    icon: {
      type: OptionType.SELECT,
      label: "按钮图标",
      description: "划词工具条上无痕按钮用哪个图标。",
      options: [
        { value: "native", label: "X 原生" },
        { value: "askx", label: "Ask X" }
      ],
      default: "native"
    },
    compactBadge: {
      type: OptionType.BOOLEAN,
      label: "输入框无痕标记只显示图标",
      description: "Private Chat 时，Grok 输入框里的“Private”标记只留幽灵图标，悬停显示文字。关闭则保留文字。",
      default: true
    }
  });
  function findPrivateLabels(root2) {
    const box = findComposerBox(root2);
    if (!box) return [];
    const out = [];
    for (const span2 of box.querySelectorAll("span")) {
      const text = span2.textContent.trim();
      if (!text || text.length > 16 || span2.childElementCount || span2.closest('button, [role="button"], textarea')) continue;
      const badge2 = span2.parentElement?.parentElement;
      if (badge2 && box.contains(badge2) && badge2.querySelector("svg") && !badge2.querySelector("button")) out.push({ span: span2, badge: badge2, text });
    }
    return out;
  }
  function compact(doc) {
    const on3 = settings18.store.compactBadge;
    const kept = /* @__PURE__ */ new Set();
    for (const root2 of grokRoots(doc)) {
      for (const { span: span2, badge: badge2, text } of findPrivateLabels(root2)) {
        if (on3) {
          kept.add(span2);
          if (!span2.hasAttribute(LABEL_MARK)) span2.setAttribute(LABEL_MARK, "");
          if (badge2.getAttribute("title") !== text) badge2.setAttribute("title", text);
        } else if (span2.hasAttribute(LABEL_MARK)) {
          badge2.removeAttribute("title");
        }
      }
    }
    for (const el2 of doc.querySelectorAll(`[${LABEL_MARK}]`)) if (!kept.has(el2)) el2.removeAttribute(LABEL_MARK);
  }
  var stopWatch5 = null;
  var incognito_default = definePlugin({
    name: "Incognito",
    description: "划词工具条上的幽灵按钮：用 Grok 的 Private Chat（无痕）新对话提问。普通提问时会先关掉小窗里残留的无痕。输入框里的“Private”标记默认只显示图标。",
    icon: ICONS.ghost,
    tags: ["privacy"],
    enabledByDefault: true,
    settings: settings18,
    askOrder: 20,
    toolbarButtons: () => [{
      id: "private",
      label: tr("无痕问 Grok", app.doc),
      icon: settings18.store.icon === "askx" ? ICONS.ghost : ICONS.ghostNative,
      className: "askx-ghost",
      order: 10
    }],
    onAsk(ctx2) {
      ctx2.plan.privateMode = ctx2.trigger.id === "private" ? "on" : "off";
    },
    start() {
      addStyle(app.doc, STYLE_ID15, `[${LABEL_MARK}]{display:none!important}`);
      stopWatch5 = watchGrok(app.doc, compact);
    },
    onSettingsChange: () => compact(app.doc),
    stop() {
      stopWatch5?.();
      stopWatch5 = null;
      app.doc.getElementById(STYLE_ID15)?.remove();
      for (const el2 of app.doc.querySelectorAll(`[${LABEL_MARK}]`)) el2.removeAttribute(LABEL_MARK);
    }
  });

  // src/plugins/menuCommands.js
  var ids = [];
  var menuCommands_default = definePlugin({
    name: "MenuCommands",
    description: "在脚本管理器菜单里加“问 Grok（当前划词）”和“无痕问 Grok（当前划词）”，不用工具条也能提问。",
    icon: ICONS.command,
    tags: ["navigation"],
    enabledByDefault: true,
    start() {
      if (typeof GM_registerMenuCommand !== "function") return;
      const run = (trigger) => () => {
        const selection = currentSelection(app.doc.defaultView);
        void ask(selection || { text: "" }, trigger);
      };
      ids = [
        GM_registerMenuCommand(tr("问 Grok（当前划词）", app.doc), run({ id: "ask" })),
        GM_registerMenuCommand(tr("无痕问 Grok（当前划词）", app.doc), run({ id: "private" }))
      ];
    },
    stop() {
      if (typeof GM_unregisterMenuCommand === "function") ids.forEach((id) => GM_unregisterMenuCommand(id));
      ids = [];
    }
  });

  // src/plugins/newChat.js
  var newChat_default = definePlugin({
    name: "NewChat",
    description: "每次提问前先点 Grok 小窗的 New Chat，在新对话里问，不接着旧对话。输入框里没发的草稿会带到新对话。",
    icon: ICONS.newChat,
    tags: ["chats"],
    enabledByDefault: true,
    askOrder: 10,
    onAsk(ctx2) {
      ctx2.plan.newChat = true;
    }
  });

  // src/plugins/noGrokComLink.js
  var MARK6 = "data-askx-hidden-grokcom";
  var STYLE_ID16 = "askx-no-grokcom";
  var LINK_TEXT = /grok\.com/i;
  function divider(item) {
    const prev = item.previousElementSibling;
    return prev && !prev.childElementCount && !prev.textContent.trim() ? prev : null;
  }
  function hideIn(root2) {
    let count2 = 0;
    for (const item of root2.querySelectorAll('[role="menu"] [role="menuitem"]')) {
      if (item.hasAttribute(MARK6) || !LINK_TEXT.test(item.textContent || "")) continue;
      item.setAttribute(MARK6, "");
      divider(item)?.setAttribute(MARK6, "");
      count2 += 1;
    }
    return count2;
  }
  var observer5 = null;
  var noGrokComLink_default = definePlugin({
    name: "NoGrokComLink",
    description: "隐藏 Grok 模型菜单（Auto / Fast / Expert）最下面的 “Go to grok.com” 和它上面的分隔线，其余选项不变。",
    icon: ICONS.linkOff,
    tags: ["declutter"],
    enabledByDefault: true,
    start() {
      const doc = app.doc;
      if (!doc.getElementById(STYLE_ID16)) {
        const style = doc.createElement("style");
        style.id = STYLE_ID16;
        style.textContent = `[${MARK6}]{display:none!important}`;
        (doc.head || doc.documentElement).appendChild(style);
      }
      hideIn(doc);
      observer5 = observeLayers(doc, (records2) => {
        for (const record of records2) {
          for (const node2 of record.addedNodes) {
            if (node2.nodeType !== 1) continue;
            const menu = node2.closest('[role="menu"]');
            if (menu) hideIn(menu.parentElement || menu);
            else if (node2.querySelector('[role="menu"]')) hideIn(node2);
          }
        }
      });
    },
    stop() {
      observer5?.disconnect();
      observer5 = null;
      app.doc.getElementById(STYLE_ID16)?.remove();
      for (const el2 of app.doc.querySelectorAll(`[${MARK6}]`)) el2.removeAttribute(MARK6);
    }
  });

  // src/plugins/noLinkAccounts.js
  var STYLE_ID17 = "askx-no-link-accounts";
  var CHAIN_ICON = "M18.36 5.64c-1.95-1.96-5.11-1.96-7.07 0";
  var LINK_LABELS = ["Link accounts", "关联账号", "連結帳號"];
  var CSS7 = `html[${PAGE_FLAG}] main :is(button, [role="button"]):is(${LINK_LABELS.map((label3) => `[aria-label="${label3}" i]`).join(", ")}, :has(svg path[d^="${CHAIN_ICON}"])){display:none!important}`;
  var stop8 = null;
  var noLinkAccounts_default = definePlugin({
    name: "NoLinkAccounts",
    description: "隐藏 Grok 全页（x.com/i/grok）右上角的“Link accounts”连接提示：空对话时的按钮和对话里的链条图标。",
    icon: ICONS.linkOff,
    tags: ["declutter"],
    enabledByDefault: true,
    start() {
      addStyle(app.doc, STYLE_ID17, CSS7);
      stop8 = watchGrok(app.doc);
    },
    stop() {
      stop8?.();
      stop8 = null;
      app.doc.getElementById(STYLE_ID17)?.remove();
    }
  });

  // src/plugins/noLinkPrompt.js
  var HERO = 'img[src*="/jf/grok/entry_hero"]';
  var DONE2 = "data-askx-not-now";
  var ENTRY_OR_ERROR_RE = /^\/i\/jf\/grok\/(?:entry|error)(?:\/|$)/;
  var SEPARATE_LABELS = [
    "Keep accounts separate",
    "保持账号独立",
    "保持账户独立",
    "保持账号分开",
    "保持帳號分開",
    "保持帳戶獨立",
    "独立保留账号",
    "分开保留账号"
  ];
  var NOT_NOW_LABELS = ["Not now", "暂时不要", "以后再说", "暫時不要", "稍後再說", ...SEPARATE_LABELS];
  var norm2 = (text) => (text || "").replace(/\s+/g, " ").trim().toLowerCase();
  var SEPARATE_SET = new Set(SEPARATE_LABELS.map(norm2));
  var lastBypassByView = /* @__PURE__ */ new WeakMap();
  function isVisible(el2) {
    const r3 = el2.getBoundingClientRect?.();
    return Boolean(r3 && r3.width > 0 && r3.height > 0);
  }
  function findNotNow(root2) {
    const hero = root2.querySelector?.(HERO);
    const dialog = hero?.closest('[role="dialog"]');
    if (!dialog) return null;
    const allButtons = [...dialog.querySelectorAll("button")].filter((b3) => norm2(b3.textContent));
    const visible = allButtons.filter(isVisible);
    const buttons = visible.length ? visible : allButtons;
    const labels = NOT_NOW_LABELS.map(norm2);
    const byText = buttons.find((b3) => labels.includes(norm2(b3.textContent)));
    if (byText) return byText;
    const [agree, next] = buttons;
    if (!next) return null;
    if (agree.nextElementSibling === next) return next;
    if (agree.nextElementSibling?.contains?.(next)) return next;
    return null;
  }
  function press(button) {
    const view = button.ownerDocument.defaultView;
    const r3 = button.getBoundingClientRect();
    const init = { bubbles: true, cancelable: true, composed: true, button: 0, clientX: r3.x + r3.width / 2, clientY: r3.y + r3.height / 2 };
    const Pointer = view.PointerEvent || view.MouseEvent;
    const pointer = { ...init, pointerId: 1, pointerType: "mouse", isPrimary: true };
    button.dispatchEvent(new Pointer("pointerdown", { ...pointer, buttons: 1 }));
    button.dispatchEvent(new view.MouseEvent("mousedown", { ...init, buttons: 1 }));
    button.dispatchEvent(new Pointer("pointerup", pointer));
    button.dispatchEvent(new view.MouseEvent("mouseup", init));
    button.dispatchEvent(new view.MouseEvent("click", init));
  }
  function isGrokEntryRoute(loc) {
    return Boolean(loc?.pathname && ENTRY_OR_ERROR_RE.test(loc.pathname));
  }
  function redirectPath(loc) {
    if (!isGrokEntryRoute(loc)) return null;
    try {
      const raw2 = new URLSearchParams(loc.search).get("redirect");
      if (!raw2) return null;
      const url = new URL(raw2, loc.origin);
      return url.origin === loc.origin ? url.pathname + url.search : null;
    } catch {
      return null;
    }
  }
  function isMergeAccountPrompt(button) {
    if (!button) return false;
    return Boolean(button.closest?.("form")) || SEPARATE_SET.has(norm2(button.textContent));
  }
  function goTo(view, path) {
    view.history.pushState({}, "", path);
    view.dispatchEvent(new view.PopStateEvent("popstate", { state: {} }));
  }
  function dismissIn(root2) {
    const doc = root2?.nodeType === 9 ? root2 : root2?.ownerDocument;
    const view = doc?.defaultView;
    const loc = view?.location;
    const onEntryRoute = isGrokEntryRoute(loc);
    const target2 = redirectPath(loc) || (onEntryRoute ? "/i/grok" : null);
    const button = findNotNow(root2);
    if (onEntryRoute && target2 && (!button || isMergeAccountPrompt(button))) {
      const now2 = Date.now();
      const prev = lastBypassByView.get(view) || 0;
      if (now2 - prev < 300) return false;
      lastBypassByView.set(view, now2);
      if (button) button.setAttribute(DONE2, "");
      goTo(view, target2);
      view.setTimeout(() => {
        if (isGrokEntryRoute(view.location)) goTo(view, target2);
      }, 600);
      return true;
    }
    if (!button || button.hasAttribute(DONE2)) return false;
    button.setAttribute(DONE2, "");
    press(button);
    if (target2) {
      view.setTimeout(() => {
        const cur = view.location;
        if (cur.pathname + cur.search !== target2) goTo(view, target2);
      }, 800);
    }
    return true;
  }
  var observer6 = null;
  var onPopState = null;
  var noLinkPrompt_default = definePlugin({
    name: "NoLinkPrompt",
    description: "打开 Grok 时 X 弹出的“One Grok, everywhere”关联/合并账号提示（Agree and continue / Not now、Continue / Keep accounts separate 及错误页），自动跳过并回到目标页，不会点同意。",
    icon: ICONS.linkOff,
    tags: ["declutter"],
    enabledByDefault: true,
    start() {
      const doc = app.doc;
      const view = doc.defaultView;
      dismissIn(doc);
      observer6 = observeLayers(doc, (records2) => {
        if (isGrokEntryRoute(view.location)) {
          dismissIn(doc);
          return;
        }
        for (const record of records2) {
          for (const node2 of record.addedNodes) {
            if (node2.nodeType !== 1) continue;
            if (node2.matches(HERO) || node2.querySelector(HERO)) {
              dismissIn(doc);
              return;
            }
          }
        }
      });
      onPopState = () => {
        if (isGrokEntryRoute(view.location)) dismissIn(doc);
      };
      view.addEventListener("popstate", onPopState);
    },
    stop() {
      observer6?.disconnect();
      observer6 = null;
      if (onPopState) {
        app.doc.defaultView?.removeEventListener("popstate", onPopState);
        onPopState = null;
      }
    }
  });

  // src/plugins/postGrok.js
  var POST2 = 'article[data-testid="tweet"]';
  var POST_TEXT = '[data-testid="tweetText"]';
  var GROK_MARK = "M12.745 20.54l10.97-8.19";
  var settings19 = definePluginSettings({
    prompt: {
      type: OptionType.STRING,
      multiline: true,
      label: "提示词",
      description: "跟在帖子链接后面的问题，比如“用中文解释一下”。帖子像 X 原生按钮一样以链接附上，不粘贴正文。",
      default: "解释一下"
    },
    tooltip: {
      type: OptionType.STRING,
      allowEmpty: true,
      label: "悬停提示",
      description: "鼠标停在按钮上时显示的文字，代替 X 的 “Explain this post”。留空则显示提示词。",
      default: ""
    },
    autoSend: {
      type: OptionType.BOOLEAN,
      label: "自动发送",
      description: "写入后直接发送，像 X 原来的按钮一样。关闭则只写入输入框。",
      default: true
    },
    private: {
      type: OptionType.BOOLEAN,
      label: "用无痕对话",
      description: "在 Grok 的 Private Chat 里提问。",
      default: false
    }
  });
  function postGrokButton(target2) {
    const button = target2?.closest?.('button, [role="button"]');
    if (!button || !button.closest(POST2)) return null;
    return [...button.querySelectorAll("svg path")].some((p3) => (p3.getAttribute("d") || "").startsWith(GROK_MARK)) ? button : null;
  }
  function postText(post2) {
    const own = [...post2.querySelectorAll(POST_TEXT)].find((el2) => el2.closest(POST2) === post2 && !quotedPostOf(el2, post2));
    if (!own) return "";
    const copy = own.cloneNode(true);
    for (const img of copy.querySelectorAll("img[alt]")) img.replaceWith(img.getAttribute("alt"));
    return copy.textContent.trim();
  }
  function swallow(event) {
    if (!postGrokButton(event.target)) return false;
    event.preventDefault();
    event.stopImmediatePropagation();
    return true;
  }
  function onClick5(event) {
    if (!swallow(event)) return;
    const post2 = event.target.closest(POST2);
    const text = postText(post2) || findPostSource(post2).url;
    void ask({ text, node: post2, context: "post" }, { id: "post-grok" });
  }
  function onKey(event) {
    if ((event.key === "Enter" || event.key === " ") && postGrokButton(event.target)) onClick5(event);
  }
  var TIP_MARK = "data-askx-tip";
  var STYLE_ID18 = "askx-post-grok";
  var CSS8 = `[${TIP_MARK}]{display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:0!important;line-height:0!important}[${TIP_MARK}]>*{display:none!important}[${TIP_MARK}]::after{content:attr(${TIP_MARK});display:block;font-size:11px;line-height:12px;font-weight:500;white-space:nowrap}`;
  function tooltipText() {
    const custom = String(settings19.store.tooltip || "").trim();
    return custom || String(settings19.store.prompt || "").trim().split("\n")[0];
  }
  var hovered = null;
  var tips = null;
  function onOver(event) {
    hovered = postGrokButton(event.target);
  }
  function centerTip(box, anchor) {
    const btnRect = anchor.getBoundingClientRect();
    const tipRect = box.getBoundingClientRect();
    const curLeft = parseFloat(box.style.left);
    if (!btnRect.width || !tipRect.width || !Number.isFinite(curLeft)) return;
    const delta = btnRect.left + btnRect.width / 2 - (tipRect.left + tipRect.width / 2);
    if (Math.abs(delta) > 0.5) box.style.left = `${Math.round((curLeft + delta) * 100) / 100}px`;
  }
  function relabel(label3) {
    const text = tooltipText();
    const anchor = hovered;
    if (!text || !anchor?.matches(":hover")) return;
    const box = label3.closest('[role="tooltip"]') || label3.parentElement;
    label3.setAttribute(TIP_MARK, text);
    centerTip(box, anchor);
    label3.ownerDocument.defaultView.requestAnimationFrame?.(() => {
      if (label3.isConnected && anchor.isConnected) centerTip(box, anchor);
    });
  }
  function watchTips(doc) {
    tips = observeLayers(doc, (records2) => {
      if (!hovered) return;
      for (const record of records2) {
        for (const node2 of record.addedNodes) {
          if (node2.nodeType !== 1) continue;
          const label3 = node2.matches('[data-testid="HoverLabel"]') ? node2 : node2.querySelector('[data-testid="HoverLabel"]');
          if (label3) relabel(label3);
        }
      }
    });
  }
  var PRESS = ["pointerdown", "mousedown", "pointerup", "mouseup", "touchstart", "touchend"];
  var postGrok_default = definePlugin({
    name: "PostGrok",
    description: "接管帖子上 X 自带的 Grok 按钮：点一下用你自己的提示词（默认“解释一下”）问 Grok 这条帖子，而不是 X 固定的问法；悬停提示也可以自定义；可选自动发送、无痕。",
    icon: ICONS.quote,
    tags: ["composer"],
    enabledByDefault: true,
    settings: settings19,
    // After QuickPrompts, so nothing else rewrites this request.
    askOrder: 95,
    onAsk(ctx2) {
      if (ctx2.trigger.id !== "post-grok") return;
      const prompt = String(settings19.store.prompt || "").trim();
      ctx2.template = prompt ? `{url}

${prompt}` : "{url}";
      ctx2.plan.autoSend = Boolean(settings19.store.autoSend);
      ctx2.plan.privateMode = settings19.store.private ? "on" : "off";
    },
    start() {
      const doc = app.doc;
      addStyle(doc, STYLE_ID18, CSS8);
      doc.addEventListener("pointerover", onOver, true);
      watchTips(doc);
      for (const type of PRESS) doc.addEventListener(type, swallow, true);
      doc.addEventListener("click", onClick5, true);
      doc.addEventListener("keydown", onKey, true);
    },
    stop() {
      const doc = app.doc;
      doc.removeEventListener("pointerover", onOver, true);
      tips?.disconnect();
      tips = null;
      hovered = null;
      doc.getElementById(STYLE_ID18)?.remove();
      for (const el2 of doc.querySelectorAll(`[${TIP_MARK}]`)) el2.removeAttribute(TIP_MARK);
      for (const type of PRESS) doc.removeEventListener(type, swallow, true);
      doc.removeEventListener("click", onClick5, true);
      doc.removeEventListener("keydown", onKey, true);
    }
  });

  // src/plugins/postGrokTop.js
  var STYLE_ID19 = "askx-post-grok-top-style";
  var BTN_CLASS = "askx-top-grok-btn";
  var HIDDEN_ATTR = "data-askx-top-grok-hidden";
  var GROK_PATH = "M12.745 20.54";
  var MORE_PATH = "M3 12c0-1.1";
  var CSS9 = `
[${HIDDEN_ATTR}] { display: none !important; }
.${BTN_CLASS} {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 20px;
  height: 20px;
  margin: 0 12px 0 0;
  padding: 0;
  border: 0;
  border-radius: 9999px;
  background: transparent;
  color: rgb(113, 118, 123);
  cursor: pointer;
  transition: color .15s;
}
.${BTN_CLASS}::before {
  content: "";
  position: absolute;
  inset: -7px;
  border-radius: 9999px;
  background: rgba(29, 155, 240, 0.1);
  opacity: 0;
  transition: opacity .15s;
  pointer-events: none;
}
.${BTN_CLASS}:hover, .${BTN_CLASS}:focus-visible { color: rgb(29, 155, 240); outline: none; }
.${BTN_CLASS}:hover::before, .${BTN_CLASS}:focus-visible::before { opacity: 1; }
.${BTN_CLASS} svg {
  position: relative;
  display: block;
  width: 18.75px;
  height: 18.75px;
  fill: currentColor;
  pointer-events: none;
}
`;
  function hasGrokPath(btn) {
    for (const p3 of btn.querySelectorAll("path")) {
      if ((p3.getAttribute("d") || "").startsWith(GROK_PATH)) return true;
    }
    return false;
  }
  function findBottomGrokButton(article) {
    if (!article) return null;
    for (const btn of article.querySelectorAll('[role="group"] button, [role="group"] [role="button"]')) {
      if (btn.classList.contains(BTN_CLASS)) continue;
      if (btn.closest("article") !== article) continue;
      const aria = btn.getAttribute("aria-label") || "";
      if (/grok/i.test(aria) || hasGrokPath(btn)) return btn;
    }
    return null;
  }
  function findMoreButton(article) {
    if (!article) return null;
    const caret = article.querySelector('[data-testid="caret"]');
    if (caret && caret.closest("article") === article && !caret.closest('[role="group"]')) return caret;
    for (const btn of article.querySelectorAll('button, [role="button"]')) {
      if (btn.classList.contains(BTN_CLASS)) continue;
      if (btn.closest("article") !== article || btn.closest('[role="group"]')) continue;
      const d3 = btn.querySelector("path")?.getAttribute("d") || "";
      if (d3.startsWith(MORE_PATH)) return btn;
    }
    return null;
  }
  function slotInGroup(btn, group) {
    let slot = btn;
    while (slot.parentElement && slot.parentElement !== group && slot.parentElement.children.length === 1) {
      slot = slot.parentElement;
    }
    return slot;
  }
  function relocateInArticle(article, doc = article?.ownerDocument || app.doc) {
    if (!article || !doc) return false;
    const grokBtn = findBottomGrokButton(article);
    const moreBtn = findMoreButton(article);
    if (!grokBtn || !moreBtn || !moreBtn.parentElement) return false;
    const group = grokBtn.closest('[role="group"]');
    if (!group) return false;
    const slot = slotInGroup(grokBtn, group);
    if (!slot.hasAttribute(HIDDEN_ATTR)) slot.setAttribute(HIDDEN_ATTR, "");
    const existing = moreBtn.previousElementSibling?.classList?.contains(BTN_CLASS) ? moreBtn.previousElementSibling : null;
    if (existing) {
      existing._askxOrigGrok = grokBtn;
      return true;
    }
    const topBtn = doc.createElement("button");
    topBtn.type = "button";
    topBtn.className = BTN_CLASS;
    const label3 = grokBtn.getAttribute("aria-label") || "Grok actions";
    topBtn.setAttribute("aria-label", label3);
    topBtn.title = label3;
    const svg4 = grokBtn.querySelector("svg");
    if (svg4) {
      const clone4 = svg4.cloneNode(true);
      clone4.removeAttribute("class");
      clone4.removeAttribute("style");
      clone4.setAttribute("aria-hidden", "true");
      topBtn.appendChild(clone4);
    }
    topBtn._askxOrigGrok = grokBtn;
    topBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const orig = topBtn._askxOrigGrok;
      if (orig?.isConnected) orig.click();
    });
    moreBtn.before(topBtn);
    return true;
  }
  function syncAll(doc = app.doc) {
    let moved = 0;
    for (const article of doc.querySelectorAll('article[data-testid="tweet"], article')) {
      if (relocateInArticle(article, doc)) moved += 1;
    }
    return moved;
  }
  var observer7 = null;
  var schedule4 = null;
  var postGrokTop_default = definePlugin({
    name: "PostGrokTop",
    description: "把 X 新 UI 里帖子底部的 Grok 按钮移回原来的位置：帖子右上角三个点（···）按钮的左侧。",
    icon: ICONS.arrowUpRight,
    tags: ["appearance"],
    enabledByDefault: true,
    start() {
      const doc = app.doc;
      addStyle(doc, STYLE_ID19, CSS9);
      schedule4 = timeThrottle(doc.defaultView, () => syncAll(doc), 150);
      syncAll(doc);
      const root2 = doc.querySelector("main") || doc.body;
      if (!root2) return;
      observer7 = new doc.defaultView.MutationObserver((records2) => {
        for (const r3 of records2) {
          if (r3.addedNodes.length > 0) {
            schedule4();
            return;
          }
        }
      });
      observer7.observe(root2, { childList: true, subtree: true });
    },
    stop() {
      schedule4?.cancel();
      schedule4 = null;
      observer7?.disconnect();
      observer7 = null;
      const doc = app.doc;
      doc.getElementById(STYLE_ID19)?.remove();
      for (const btn of doc.querySelectorAll(`.${BTN_CLASS}`)) btn.remove();
      for (const el2 of doc.querySelectorAll(`[${HIDDEN_ATTR}]`)) el2.removeAttribute(HIDDEN_ATTR);
    }
  });

  // src/plugins/noSideScroll.js
  var STYLE_ID20 = "askx-no-side-scroll";
  var MARK7 = "data-askx-no-xscroll";
  var CSS10 = `[${MARK7}]{overflow-x:hidden!important}[${MARK7}] button{max-width:100%;min-width:0}[${MARK7}] button *{white-space:normal!important;overflow-wrap:anywhere;min-width:0}`;
  function findScrollers(root2) {
    const view = root2.ownerDocument.defaultView;
    const out = [];
    for (let el2 = messageList(root2); el2 && root2.contains(el2); el2 = el2.parentElement) {
      if (/(auto|scroll)/.test(view.getComputedStyle(el2).overflowY)) out.push(el2);
      if (el2 === root2) break;
    }
    if (!out.length && messageList(root2)) out.push(root2);
    return out;
  }
  function mark(doc = app.doc) {
    let count2 = 0;
    for (const root2 of grokRoots(doc)) {
      for (const el2 of findScrollers(root2)) {
        if (!el2.hasAttribute(MARK7)) el2.setAttribute(MARK7, "");
        count2 += 1;
      }
    }
    return count2;
  }
  var stop9 = null;
  var noSideScroll_default = definePlugin({
    name: "NoSideScroll",
    description: "Grok 回复下面的建议问题太长时会把小窗撑宽、出现横向滚动条。这个插件让建议问题自动换行，Grok 对话区不再横向滚动；代码块仍可左右滚动。",
    icon: ICONS.wrap,
    tags: ["appearance"],
    enabledByDefault: true,
    start() {
      addStyle(app.doc, STYLE_ID20, CSS10);
      stop9 = watchGrok(app.doc, (doc) => mark(doc));
    },
    stop() {
      stop9?.();
      stop9 = null;
      app.doc.getElementById(STYLE_ID20)?.remove();
      for (const el2 of app.doc.querySelectorAll(`[${MARK7}]`)) el2.removeAttribute(MARK7);
    }
  });

  // src/plugins/postTypography.js
  var MARK8 = "data-askx-post-text";
  var MSGS = "data-askx-msgs";
  var STYLE_ID21 = "askx-post-typography";
  var settings20 = definePluginSettings({
    fullPage: {
      type: OptionType.BOOLEAN,
      label: "Grok 全页也生效",
      description: "在 x.com/i/grok 全页里同样使用帖子字号和行距。关闭则只影响小窗。",
      default: true
    }
  });
  function roots2(doc) {
    const out = [];
    const drawer = doc.querySelector(DRAWER);
    if (drawer) out.push(drawer);
    if (settings20.store.fullPage && doc.documentElement.hasAttribute(PAGE_FLAG)) {
      const main2 = doc.querySelector("main");
      if (main2) out.push(main2);
    }
    return out;
  }
  function css3() {
    const scope = settings20.store.fullPage ? `:is(${DRAWER}, html[${PAGE_FLAG}] main)` : DRAWER;
    return `${scope} [${MARK8}]{font-size:15px!important;line-height:20px!important}` + listCss(`${scope} [${MSGS}]`);
  }
  function listCss(base) {
    const L3 = `${base} :is(ul, ol):not(.askx-md-list)`;
    return [
      `${L3}{margin:6px 0 8px!important;padding:0 0 0 1.4em!important;gap:0!important;list-style-position:outside!important}`,
      `${L3} :is(ul, ol){margin:4px 0 0!important}`,
      `${L3} > li{margin:0!important;padding-block:0!important}`,
      `${L3} > li + li{margin-top:4px!important}`,
      `${L3} > li > :is(p, div){margin-block:0!important;padding-block:0!important}`
    ].join("");
  }
  function isLooseBody(fontSize, lineHeight) {
    return fontSize >= 14.5 && fontSize <= 16.5 && lineHeight / fontSize >= 1.5;
  }
  function hasOwnText(el2) {
    for (const n2 of el2.childNodes) {
      if (n2.nodeType === 3 && n2.nodeValue.trim()) return true;
      if (n2.nodeType === 1 && n2.classList.contains("askx-uq")) return true;
    }
    return false;
  }
  function markAll(doc = app.doc) {
    let count2 = 0;
    for (const root2 of roots2(doc)) count2 += markList(doc, messageList(root2));
    return count2;
  }
  var checkedNonLoose = /* @__PURE__ */ new WeakMap();
  var styleKey = (el2) => `${el2.className || ""}|${el2.getAttribute("style") || ""}`;
  function markList(doc, list2) {
    if (!list2) return 0;
    if (!list2.hasAttribute(MSGS)) list2.setAttribute(MSGS, "");
    const view = doc.defaultView;
    const looseCache = /* @__PURE__ */ new Map();
    const toMark = /* @__PURE__ */ new Set();
    const isLoose = (e3) => {
      let v3 = looseCache.get(e3);
      if (v3 === void 0) {
        const s3 = view.getComputedStyle(e3);
        v3 = isLooseBody(parseFloat(s3.fontSize), parseFloat(s3.lineHeight));
        looseCache.set(e3, v3);
      }
      return v3;
    };
    let count2 = 0;
    for (const el2 of list2.querySelectorAll("span, div, p, li")) {
      if (el2.hasAttribute(MARK8)) {
        count2 += 1;
        continue;
      }
      const key = styleKey(el2);
      if (checkedNonLoose.get(el2) === key) continue;
      if (!hasOwnText(el2) || el2.closest("pre, code, h1, h2, h3, h4, h5, h6")) continue;
      let target2 = null;
      for (let e3 = el2; e3 && e3 !== list2; e3 = e3.parentElement) {
        if (!isLoose(e3)) break;
        target2 = e3;
      }
      if (target2) {
        if (!target2.hasAttribute(MARK8) && !toMark.has(target2)) {
          toMark.add(target2);
          count2 += 1;
        }
      } else {
        checkedNonLoose.set(el2, key);
      }
    }
    for (const target2 of toMark) target2.setAttribute(MARK8, "");
    return count2;
  }
  var stop10 = null;
  var postTypography_default = definePlugin({
    name: "PostTypography",
    description: "Grok 里的消息文字改用和 X 帖子一样的字号与行距（15px / 20px），不再有过大的行距和段距，列表的项距和缩进也随之收紧；小窗和 Grok 全页都生效，全页可单独关闭。",
    icon: ICONS.type,
    tags: ["messages"],
    enabledByDefault: true,
    settings: settings20,
    start() {
      const doc = app.doc;
      addStyle(doc, STYLE_ID21, css3());
      stop10 = watchGrok(doc, markAll);
      markAll(doc);
    },
    onSettingsChange() {
      const doc = app.doc;
      checkedNonLoose = /* @__PURE__ */ new WeakMap();
      addStyle(doc, STYLE_ID21, css3());
      if (!settings20.store.fullPage) {
        for (const el2 of doc.querySelectorAll(`main [${MARK8}]`)) el2.removeAttribute(MARK8);
        for (const el2 of doc.querySelectorAll(`main [${MSGS}]`)) el2.removeAttribute(MSGS);
      }
      markAll(doc);
    },
    stop() {
      const doc = app.doc;
      stop10?.();
      stop10 = null;
      checkedNonLoose = /* @__PURE__ */ new WeakMap();
      doc.getElementById(STYLE_ID21)?.remove();
      for (const el2 of doc.querySelectorAll(`[${MARK8}]`)) el2.removeAttribute(MARK8);
      for (const el2 of doc.querySelectorAll(`[${MSGS}]`)) el2.removeAttribute(MSGS);
    }
  });

  // src/plugins/noVoiceMode.js
  var STYLE_ID22 = "askx-no-voice-mode";
  var VOICE_LABELS = ["Enter voice mode", "Voice mode", "进入语音模式", "语音模式", "進入語音模式", "語音模式"];
  var CSS11 = VOICE_LABELS.map((label3) => `${GROK} :is(button, [role="button"])[aria-label="${label3}" i]`).join(",") + "{display:none!important}";
  var stop11 = null;
  var noVoiceMode_default = definePlugin({
    name: "NoVoiceMode",
    description: "隐藏 Grok 输入框里的语音模式按钮（输入框为空时那个圆形声波按钮）。输入文字后出现的发送按钮不受影响。",
    icon: ICONS.micOff,
    tags: ["declutter"],
    enabledByDefault: true,
    start() {
      addStyle(app.doc, STYLE_ID22, CSS11);
      stop11 = watchGrok(app.doc);
    },
    stop() {
      stop11?.();
      stop11 = null;
      app.doc.getElementById(STYLE_ID22)?.remove();
    }
  });

  // src/plugins/noSuggestions.js
  var MARK9 = "data-askx-no-suggestions";
  var stopWatch6 = null;
  function isSuggestionRow(node2, composer) {
    if (node2.contains(composer) || node2.querySelector('textarea, [contenteditable="true"]')) return false;
    const buttons = [...node2.querySelectorAll('button, [role="button"]')];
    return buttons.length >= 2 && buttons.every((b3) => !b3.hasAttribute("aria-label") && b3.textContent.trim());
  }
  function findSuggestionRows(root2) {
    const composer = getComposer(root2);
    if (!composer) return [];
    for (let node2 = composer; node2 && node2.parentElement && node2 !== root2; node2 = node2.parentElement) {
      const siblings = [...node2.parentElement.children];
      const rows = siblings.slice(siblings.indexOf(node2) + 1).filter((s3) => isSuggestionRow(s3, composer));
      if (rows.length) return rows;
    }
    return [];
  }
  function hideSuggestions(doc = app.doc) {
    const rows = /* @__PURE__ */ new Set();
    for (const root2 of grokRoots(doc)) for (const row2 of findSuggestionRows(root2)) rows.add(row2);
    for (const row2 of rows) if (!row2.hasAttribute(MARK9)) row2.setAttribute(MARK9, "");
    for (const el2 of doc.querySelectorAll(`[${MARK9}]`)) if (!rows.has(el2)) el2.removeAttribute(MARK9);
    return rows.size;
  }
  var noSuggestions_default = definePlugin({
    name: "NoSuggestions",
    description: "隐藏 Grok 输入框下面那排功能提示按钮（Create Videos、Create Images、Edit Image、Latest News 等），小窗和 Grok 全页都生效。",
    icon: ICONS.eyeOff,
    tags: ["declutter"],
    enabledByDefault: true,
    start() {
      const doc = app.doc;
      addStyle(doc, "askx-no-suggestions", `[${MARK9}] { display: none !important; }`);
      stopWatch6 = watchGrok(doc, hideSuggestions);
    },
    stop() {
      stopWatch6?.();
      stopWatch6 = null;
      app.doc.getElementById("askx-no-suggestions")?.remove();
      for (const node2 of app.doc.querySelectorAll(`[${MARK9}]`)) node2.removeAttribute(MARK9);
    }
  });

  // src/presetIcons.js
  var svg2 = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  var PRESET_ICONS = {
    lightbulb: { label: "解释", svg: svg2('<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>') },
    languages: { label: "翻译", svg: svg2('<path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>') },
    list: { label: "总结", svg: svg2('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>') },
    help: { label: "提问", svg: svg2('<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>') },
    search: { label: "查证", svg: svg2('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>') },
    sparkles: { label: "润色", svg: svg2('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>') },
    message: { label: "评论", svg: svg2('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>') },
    book: { label: "背景", svg: svg2('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>') },
    code: { label: "代码", svg: svg2('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>') },
    pen: { label: "改写", svg: svg2('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>') },
    check: { label: "核对", svg: svg2('<path d="M20 6 9 17l-5-5"/>') },
    alert: { label: "风险", svg: svg2('<path d="m10.3 3.9-8.2 14A2 2 0 0 0 3.8 21h16.4a2 2 0 0 0 1.7-3.1l-8.2-14a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>') },
    link: { label: "来源", svg: svg2('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>') },
    smile: { label: "有趣", svg: svg2('<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>') },
    chart: { label: "数据", svg: svg2('<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>') },
    zap: { label: "快速", svg: svg2('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>') }
  };
  var svgDataUrl = (markup) => `data:image/svg+xml,${encodeURIComponent(markup)}`;
  function legacyIconUrl(key) {
    return PRESET_ICONS[key] ? svgDataUrl(PRESET_ICONS[key].svg) : "";
  }
  var DEFAULT_PRESET_ICON = { 解释: legacyIconUrl("lightbulb"), 翻译: legacyIconUrl("languages") };

  // src/plugins/quickPrompts.js
  var MAX_ICON_LENGTH = 4e5;
  function cleanIcon(raw2, name) {
    if (raw2 === void 0) return DEFAULT_PRESET_ICON[name] || "";
    const value = String(raw2).trim();
    if (value in PRESET_ICONS) return legacyIconUrl(value);
    return value.length > MAX_ICON_LENGTH ? "" : value;
  }
  function cleanPreset(raw2) {
    if (!raw2 || typeof raw2 !== "object") return null;
    const name = String(raw2.name || "").trim().slice(0, 12);
    const template = String(raw2.template || "");
    if (!name || !template.trim()) return null;
    const icon2 = cleanIcon(raw2.icon, name);
    return { name, icon: icon2, template, private: Boolean(raw2.private), autoSend: Boolean(raw2.autoSend) };
  }
  var settings21 = definePluginSettings({
    presets: {
      type: OptionType.COMPONENT,
      component: "presets",
      label: "快捷提问",
      description: "划词工具条上额外的按钮。点一条可以编辑它的名称、图标、提问模板和选项。",
      validate: (value) => Array.isArray(value) ? value.map(cleanPreset).filter(Boolean).slice(0, 8) : void 0,
      default: [
        { name: "解释", icon: DEFAULT_PRESET_ICON.解释, template: "{url}\n\n{quote}\n\n解释一下这段话。", private: false, autoSend: false },
        { name: "翻译", icon: DEFAULT_PRESET_ICON.翻译, template: "{quote}\n\n翻译成中文。", private: false, autoSend: false }
      ]
    },
    showLabels: {
      type: OptionType.BOOLEAN,
      label: "显示文字",
      description: "按钮上除了图标再显示名称。关闭时只显示图标，悬停可看名称；没有图标的按钮仍显示文字。",
      default: false
    }
  });
  var quickPrompts_default = definePlugin({
    name: "QuickPrompts",
    description: "在划词工具条上加“解释”“翻译”这类一键提问按钮，每个按钮有自己的图标和提问模板。",
    icon: ICONS.zap,
    tags: ["composer"],
    enabledByDefault: true,
    settings: settings21,
    // Runs last so a preset's own template, private and auto-send win.
    askOrder: 90,
    // Inside Grok (follow-up) only the non-private presets make sense: a
    // private chat would have to start over.
    toolbarButtons: () => settings21.store.presets.map((preset, index2) => ({
      id: "preset",
      label: `${preset.name}${preset.private ? t3("（无痕）", " (Private)", app.doc) : ""}`,
      text: preset.name,
      iconUrl: iconUrlKind(preset.icon) === "invalid" ? "" : preset.icon,
      className: settings21.store.showLabels ? "askx-prompt" : "askx-prompt askx-icon-only",
      data: preset.private ? { private: "true" } : {},
      preset: index2,
      contexts: preset.private ? ["post"] : ["post", "grok"],
      order: 20 + index2
    })),
    onAsk(ctx2) {
      if (ctx2.trigger.id !== "preset") return;
      const preset = settings21.store.presets[ctx2.trigger.preset];
      if (!preset) return;
      if (!ctx2.prompt) ctx2.template = preset.template;
      ctx2.plan.autoSend = preset.autoSend;
      if (preset.private) ctx2.plan.privateMode = "on";
    }
  });

  // src/plugins/quoteFormat.js
  var settings22 = definePluginSettings({
    template: {
      type: OptionType.STRING,
      multiline: true,
      label: "引用模板",
      description: "占位符：{text} 原文、{quote} 每行加 > 的原文、{url} 推文链接、{author} 作者。整行占位符都为空时，该行连同其后一个空行一起省略。",
      default: DEFAULT_TEMPLATE
    }
  });
  var quoteFormat_default = definePlugin({
    name: "QuoteFormat",
    description: "自定义写进 Grok 的引用格式。关闭时用默认格式“来源：链接 + > 原文”。",
    icon: ICONS.textQuote,
    tags: ["composer"],
    enabledByDefault: true,
    settings: settings22,
    askOrder: 30,
    onAsk(ctx2) {
      ctx2.template = settings22.store.template;
    }
  });

  // src/plugins/settings.js
  var settings23 = definePluginSettings({
    language: {
      type: OptionType.SELECT,
      label: "界面语言",
      description: "默认跟随 X 页面语言自动切换中/英文，也可手动锁定。",
      options: [
        { value: "auto", label: "跟随 X（自动）" },
        { value: "zh", label: "简体中文" },
        { value: "en", label: "English" }
      ],
      default: "auto"
    }
  });
  var open = () => openSettings(app.manager, app.doc);
  var SETTINGS_BTN_CLASS = "askx-header-settings-btn";
  var SETTINGS_STYLE_ID = "askx-settings-entry-style";
  var HISTORY_LABELS = ["chat history", "history", "聊天记录", "历史记录", "聊天紀錄", "歷史記錄"];
  var SETTINGS_ENTRY_CSS = `.${SETTINGS_BTN_CLASS}{display:inline-flex;align-items:center;justify-content:center;flex:none;align-self:center;width:32px;height:32px;padding:0;margin:0 2px 0 0;border:0;border-radius:9999px;background:transparent;color:inherit;cursor:pointer;transition:background-color .15s}.${SETTINGS_BTN_CLASS}:hover{background:rgba(231,233,234,.1)}[data-theme="light"] .${SETTINGS_BTN_CLASS}:hover{background:rgba(15,20,25,.1)}.${SETTINGS_BTN_CLASS} svg{display:block;width:18px;height:18px;pointer-events:none}`;
  function findHistoryButton(root2) {
    const scope = root2.querySelector(HEADER) || root2;
    const buttons = [...scope.querySelectorAll('button, [role="button"]')];
    return buttons.find((b3) => {
      if (b3.classList.contains(SETTINGS_BTN_CLASS)) return false;
      const aria = (b3.getAttribute("aria-label") || "").trim().toLowerCase();
      const txt = (b3.textContent || "").trim().toLowerCase();
      return HISTORY_LABELS.includes(aria) || HISTORY_LABELS.includes(txt);
    }) || null;
  }
  function syncSettingsButtons(doc = app.doc) {
    const active2 = /* @__PURE__ */ new Set();
    for (const root2 of grokRoots(doc)) {
      const hist = findHistoryButton(root2);
      if (!hist || !hist.parentElement) continue;
      let anchor = hist;
      while (anchor.parentElement && anchor.parentElement !== root2 && anchor.parentElement.children.length === 1) {
        anchor = anchor.parentElement;
      }
      const label3 = tr("Ask X 设置", doc);
      const existing = anchor.previousElementSibling?.classList?.contains(SETTINGS_BTN_CLASS) ? anchor.previousElementSibling : null;
      if (existing) {
        existing.setAttribute("aria-label", label3);
        existing.title = label3;
        active2.add(existing);
        continue;
      }
      const btn = doc.createElement("button");
      btn.type = "button";
      btn.className = SETTINGS_BTN_CLASS;
      btn.setAttribute("aria-label", label3);
      btn.title = label3;
      btn.innerHTML = ICONS.settings;
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        open();
      });
      anchor.before(btn);
      active2.add(btn);
    }
    for (const btn of doc.querySelectorAll(`.${SETTINGS_BTN_CLASS}`)) {
      if (!active2.has(btn)) btn.remove();
    }
  }
  var stopSettingsWatch = null;
  var settings_default = definePlugin({
    name: "Settings",
    description: "Ask X 的设置界面：插件列表、开关和各插件的设置。可从脚本管理器菜单“Ask X 设置”或 Grok 历史记录按钮左侧的设置图标打开。",
    icon: ICONS.settings,
    required: true,
    tags: ["developer"],
    settings: settings23,
    onSettingsChange() {
      const doc = app.doc;
      syncSettingsButtons(doc);
      doc.querySelector(".askx-layer")?.dispatchEvent(new doc.defaultView.Event("askx-rerender"));
    },
    start() {
      const doc = app.doc;
      if (!app.uspp && typeof GM_registerMenuCommand === "function") GM_registerMenuCommand(tr("Ask X 设置", doc), open);
      doc.addEventListener("askx:settings", open);
      addStyle(doc, SETTINGS_STYLE_ID, SETTINGS_ENTRY_CSS);
      stopSettingsWatch = watchGrok(doc, syncSettingsButtons);
    },
    stop() {
      const doc = app.doc;
      doc.removeEventListener("askx:settings", open);
      stopSettingsWatch?.();
      stopSettingsWatch = null;
      doc.getElementById(SETTINGS_STYLE_ID)?.remove();
      for (const btn of doc.querySelectorAll(`.${SETTINGS_BTN_CLASS}`)) btn.remove();
    }
  });

  // src/plugins/userQuotes.js
  var QUOTE = "askx-uq";
  var MARK10 = "askx-uq-mark";
  var STYLE_ID23 = "askx-user-quotes";
  var settings24 = definePluginSettings({
    italic: {
      type: OptionType.BOOLEAN,
      label: "斜体",
      description: "引用行用斜体显示。",
      default: true
    },
    quotes: {
      type: OptionType.BOOLEAN,
      label: "引号",
      description: "在引用行前后加上装饰性的引号。",
      default: false
    }
  });
  function css4() {
    return [
      // One box per quote line, so the bar runs down every wrapped line.
      // min-height keeps the bar on blank lines inside a multi-paragraph quote.
      `.${QUOTE}{display:inline-block;max-width:100%;min-height:1.3em;vertical-align:top;box-sizing:border-box;border-left:3px solid rgb(113,118,123);padding-left:8px;font-style:${settings24.store.italic ? "italic" : "inherit"}}`,
      // The ">" stays in the text (copying keeps it) but takes no space.
      `.${MARK10}{font-size:0;line-height:0;font-style:normal;user-select:text}`,
      settings24.store.quotes ? `.${QUOTE}-text::before{content:"\\201C"}.${QUOTE}-text::after{content:"\\201D"}` : ""
    ].join("\n");
  }
  function applyStyle(doc = app.doc) {
    let style = doc.getElementById(STYLE_ID23);
    if (!style) {
      style = doc.createElement("style");
      style.id = STYLE_ID23;
      (doc.head || doc.documentElement).appendChild(style);
    }
    style.textContent = css4();
  }
  function quoteLine(doc, line) {
    const block = doc.createElement("span");
    block.className = QUOTE;
    block.dataset.line = line;
    const mark2 = doc.createElement("span");
    mark2.className = MARK10;
    mark2.textContent = ">";
    const body = doc.createElement("span");
    body.className = `${QUOTE}-text`;
    body.textContent = line.slice(1);
    block.append(mark2, body);
    return block;
  }
  function decorateTextNode(node2) {
    const text = node2.nodeValue || "";
    if (!/(^|\n)>/.test(text)) return false;
    const doc = node2.ownerDocument;
    const frag = doc.createDocumentFragment();
    const parts = text.split(/(\n)/);
    let buffer = "";
    const flush2 = () => {
      if (buffer) frag.appendChild(doc.createTextNode(buffer));
      buffer = "";
    };
    for (const part of parts) {
      if (part.startsWith(">")) {
        flush2();
        frag.appendChild(quoteLine(doc, part));
      } else {
        buffer += part;
      }
    }
    flush2();
    node2.parentNode.replaceChild(frag, node2);
    return true;
  }
  function decorateElement(doc, el2) {
    const walker = doc.createTreeWalker(el2, 4);
    const nodes = [];
    for (let n2 = walker.nextNode(); n2; n2 = walker.nextNode()) {
      if (!n2.parentElement.closest(`.${QUOTE}, pre, code`)) nodes.push(n2);
    }
    let changed = false;
    for (const n2 of nodes) changed = decorateTextNode(n2) || changed;
    return changed;
  }
  var transform2 = { order: 50, apply: (doc, el2) => decorateElement(doc, el2) };
  var userQuotes_default = definePlugin({
    name: "UserQuotes",
    description: "给你自己发给 Grok 的消息里以 > 开头的引用行加上左侧竖线，可选斜体和引号（移植自 void++）。",
    icon: ICONS.userQuotes,
    tags: ["messages"],
    enabledByDefault: true,
    settings: settings24,
    start() {
      applyStyle();
      setTransform("quotes", transform2);
    },
    onSettingsChange: () => applyStyle(),
    stop() {
      setTransform("quotes", null);
      app.doc.getElementById(STYLE_ID23)?.remove();
    }
  });

  // src/plugins/index.js
  var ALL_PLUGINS = [
    askGrok_default,
    newChat_default,
    incognito_default,
    quoteFormat_default,
    quickPrompts_default,
    followUp_default,
    postGrok_default,
    postGrokTop_default,
    markdown_default,
    userQuotes_default,
    betterLinks_default,
    postTypography_default,
    customGreeting_default,
    drawerHeight_default,
    composerOpacity_default,
    grokScrollbars_default,
    noSideScroll_default,
    modelChips_default,
    messageNavigator_default,
    inputHistory_default,
    responseNotification_default,
    completeToast_default,
    statusBadge_default,
    grokState_default,
    autoRetry_default,
    autoReconnect_default,
    toasts_default,
    menuCommands_default,
    noSuggestions_default,
    hideFollowUps_default,
    noVoiceMode_default,
    noGrokComLink_default,
    noLinkAccounts_default,
    noLinkPrompt_default,
    settings_default
  ];
  function readBuildPluginUpdated() {
    try {
      return typeof define_ASKX_PLUGIN_UPDATED_default === "object" && define_ASKX_PLUGIN_UPDATED_default ? define_ASKX_PLUGIN_UPDATED_default : null;
    } catch {
      return null;
    }
  }
  var buildUpdated = readBuildPluginUpdated();
  if (buildUpdated) {
    for (const plugin of ALL_PLUGINS) {
      if (plugin.required) continue;
      const ts = Number(buildUpdated[plugin.name]);
      if (Number.isFinite(ts) && ts > 0) plugin.updatedAt = Math.max(Number(plugin.updatedAt) || 0, ts);
    }
  }

  // src/styles.js
  var STYLE_ID24 = "askx-styles";
  var CSS12 = `
.askx-bar, .askx-toast {
  --askx-bg: #000;
  --askx-fg: #e7e9ea;
  --askx-muted: #71767b;
  --askx-line: #2f3336;
  --askx-hover: rgba(231, 233, 234, 0.1);
  --askx-accent: #1d9bf0;
  --askx-shadow: 0 0 15px rgba(255, 255, 255, 0.2), 0 0 3px 1px rgba(255, 255, 255, 0.15);
  font: 400 14px/20px TwitterChirp, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
.askx-bar[data-theme="light"] {
  --askx-bg: #fff;
  --askx-fg: #0f1419;
  --askx-muted: #536471;
  --askx-line: #eff3f4;
  --askx-hover: rgba(15, 20, 25, 0.1);
  --askx-shadow: 0 0 15px rgba(101, 119, 134, 0.2), 0 0 3px 1px rgba(101, 119, 134, 0.15);
}

.askx-bar {
  position: fixed;
  z-index: 2147483646;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 9999px;
  color: var(--askx-fg);
  background: var(--askx-bg);
  box-shadow: var(--askx-shadow);
  user-select: none;
}
.askx-bar[hidden] { display: none !important; }
.askx-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 30px;
  min-width: 30px;
  margin: 0;
  padding: 0 6px;
  border: 0;
  border-radius: 9999px;
  color: inherit;
  background: transparent;
  font: inherit;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
}
.askx-btn:hover, .askx-btn:focus-visible { background: var(--askx-hover); outline: none; }
.askx-btn svg { display: block; pointer-events: none; }
.askx-ghost { color: var(--askx-accent); }
.askx-prompt { gap: 5px; padding: 0 10px; }
.askx-btn-icon { width: 15px; height: 15px; }
.askx-btn-icon[data-state="error"], .askx-btn-icon[data-state="loading"] { display: none; }
.askx-prompt.askx-icon-only:has(> .askx-btn-icon[data-state="ok"]) { padding: 0 6px; }
.askx-prompt.askx-icon-only:has(> .askx-btn-icon[data-state="ok"]) > .askx-btn-label { display: none; }
.askx-prompt[data-private="true"]::after { content: "·"; margin-left: 3px; color: var(--askx-accent); }

.askx-toast {
  position: fixed;
  z-index: 2147483647;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  max-width: min(420px, calc(100vw - 32px));
  padding: 12px 16px;
  border-radius: 6px;
  color: #fff;
  background: var(--askx-accent);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  font-weight: 500;
}
.askx-toast[data-closable="true"] { padding-right: 36px; }
.askx-toast-detail { margin-top: 4px; font-weight: 400; font-size: 13px; opacity: 0.85; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.askx-toast-close { position: absolute; top: 6px; right: 8px; width: 22px; height: 22px; padding: 0; border: 0; border-radius: 50%; color: inherit; background: transparent; font-size: 18px; line-height: 22px; cursor: pointer; opacity: 0.8; }
.askx-toast-close:hover { opacity: 1; background: rgba(255, 255, 255, 0.15); }
.askx-toast[data-kind="error"] { background: #f4212e; }
.askx-toast[data-kind="private"] { background: #3c3f44; }

/* Settings dialog: mirrors the Void++ plugin dialog (Grok design tokens). */
.askx-layer {
  --askx-d-surface: #181716;
  --askx-d-raised: #201f1d;
  --askx-d-pop: #363636;
  --askx-d-fg: #fcfcfc;
  --askx-d-muted: #9e9e9e;
  --askx-d-line: rgba(252, 252, 252, 0.06);
  --askx-d-line-strong: rgba(252, 252, 252, 0.1);
  --askx-d-input: rgba(83, 83, 83, 0.3);
  --askx-d-hover: rgba(252, 252, 252, 0.08);
  --askx-d-track: rgba(252, 252, 252, 0.2);
  --askx-d-accent: #427eff;
  --askx-d-danger: #e5484d;
  --askx-d-overlay: rgba(0, 0, 0, 0.5);
  --askx-d-nav: #131211;
  --askx-d-chip: rgba(252, 252, 252, 0.1);
  --askx-d-tertiary: #858585;
  --askx-d-scroll: rgba(252, 252, 252, 0.18);
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  color: var(--askx-d-fg);
  font: 400 15px/1.5 universalSans, Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.askx-layer[data-theme="light"] {
  --askx-d-surface: #ffffff;
  --askx-d-raised: #f7f7f7;
  --askx-d-pop: #ffffff;
  --askx-d-fg: #0d0d0d;
  --askx-d-muted: #6b6b6b;
  --askx-d-line: rgba(13, 13, 13, 0.08);
  --askx-d-line-strong: rgba(13, 13, 13, 0.12);
  --askx-d-input: rgba(13, 13, 13, 0.02);
  --askx-d-hover: rgba(13, 13, 13, 0.06);
  --askx-d-track: rgba(13, 13, 13, 0.15);
  --askx-d-overlay: rgba(0, 0, 0, 0.3);
  --askx-d-nav: #f7f7f7;
  --askx-d-chip: rgba(13, 13, 13, 0.06);
  --askx-d-tertiary: #8a8a8a;
  --askx-d-scroll: rgba(13, 13, 13, 0.2);
}
.askx-layer *, .askx-layer *::before, .askx-layer *::after { box-sizing: border-box; }
.askx-layer button, .askx-layer input, .askx-layer textarea { font: inherit; color: inherit; }
.askx-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: var(--askx-d-overlay);
}
.askx-overlay-nested { background: var(--askx-d-overlay); }
.askx-overlay-nested .askx-dialog { box-shadow: 0 16px 48px rgba(0, 0, 0, 0.45); }
.askx-dialog {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 512px;
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 32px);
  padding: 24px;
  border: 1px solid var(--askx-d-line);
  border-radius: 16px;
  background: var(--askx-d-surface);
  overflow: hidden;
}
.askx-dialog-sm { width: 448px; }
/* Close button centred on the title line and flush with the content edge. */
.askx-dialog-close { position: absolute; top: 24px; right: 24px; z-index: 1; }
.askx-settings-dialog .askx-dialog-close { right: 20px; }
.askx-dialog-header { display: flex; flex-direction: column; gap: 8px; padding-right: 40px; text-align: left; }
.askx-dialog-title { margin: 0; font-size: 15px; line-height: 24px; font-weight: 550; letter-spacing: 0; }
.askx-dialog-desc { margin: 0; color: var(--askx-d-muted); font-size: 14px; line-height: 21px; }
.askx-separator { flex: none; height: 1px; background: var(--askx-d-line); }
.askx-field { display: flex; flex-direction: column; gap: 4px; }
.askx-field-label { font-size: 14px; line-height: 21px; font-weight: 500; }
.askx-paragraph { margin: 0; color: var(--askx-d-muted); font-size: 14px; line-height: 21px; }
.askx-settings { flex: 1 1 auto; min-height: 0; }
.askx-settings-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1 1 auto;
  margin: 8px -24px 0;
  padding: 0 24px;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.askx-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 0; }
.askx-stacked { display: flex; flex-direction: column; gap: 8px; }
.askx-label { display: flex; flex-direction: column; min-width: 0; }
.askx-label-title { font-size: 14px; line-height: 21px; font-weight: 500; }
.askx-label-desc { color: var(--askx-d-muted); font-size: 13px; line-height: 19.5px; }

.askx-switch {
  position: relative;
  flex: none;
  width: 32px;
  height: 18px;
  padding: 2px;
  border: 0;
  border-radius: 9999px;
  background: var(--askx-d-track);
  box-shadow: inset 0 0 0 1px var(--askx-d-line-strong);
  cursor: pointer;
  transition: background-color 0.15s;
}
.askx-switch[data-state="checked"] { background: var(--askx-d-accent); }
.askx-switch-thumb {
  display: block;
  width: 14px;
  height: 14px;
  border-radius: 9999px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  transition: transform 0.15s;
}
.askx-switch[data-state="checked"] .askx-switch-thumb { transform: translateX(14px); }
.askx-switch:focus-visible, .askx-select:focus-visible, .askx-button:focus-visible, .askx-icon-btn:focus-visible,
.askx-card-btn:focus-visible, .askx-nav-item:focus-visible, .askx-plugins-tab:focus-visible { outline: 2px solid var(--askx-d-accent); outline-offset: 2px; }
.askx-layer button:focus:not(:focus-visible) { outline: none; }

.askx-select {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 36px;
  padding: 8px 12px;
  border: 1px solid var(--askx-d-line);
  border-radius: 6px;
  background: var(--askx-d-input);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  font-size: 14px !important;
  line-height: 21px;
  white-space: nowrap;
  cursor: pointer;
}
.askx-select:hover { background: var(--askx-d-hover); }
.askx-select-chevron { display: inline-flex; opacity: 0.5; }
.askx-select-chevron svg { width: 16px; height: 16px; }
.askx-select[aria-expanded="true"] .askx-select-chevron { transform: rotate(180deg); }
.askx-select-content {
  position: fixed;
  z-index: 2;
  padding: 4px;
  border: 1px solid var(--askx-d-line);
  border-radius: 16px;
  background: var(--askx-d-pop);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}
.askx-select-item {
  position: relative;
  display: flex;
  align-items: center;
  padding: 6px 40px 6px 8px;
  border-radius: 8px;
  font-size: 14px;
  line-height: 21px;
  white-space: nowrap;
  cursor: default;
  user-select: none;
}
.askx-select-item:hover, .askx-select-item[data-state="checked"] { background: var(--askx-d-hover); }
.askx-select-check { position: absolute; right: 10px; display: inline-flex; }
.askx-select-check svg { width: 16px; height: 16px; }

.askx-input {
  height: 36px;
  padding: 8px 12px;
  border: 1px solid var(--askx-d-line-strong);
  border-radius: 6px;
  background: var(--askx-d-input);
  font-size: 14px !important;
  outline: none;
}
.askx-number { flex: none; width: 96px; }
.askx-input:focus { border-color: var(--askx-d-accent); }
.askx-textarea-wrap {
  border: 1px solid var(--askx-d-line-strong);
  border-radius: 12px;
  background: var(--askx-d-raised);
}
.askx-textarea {
  display: block;
  width: 100%;
  min-height: 60px;
  padding: 12px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  font-size: 14px !important;
  line-height: 21px;
  resize: vertical;
  outline: none;
}
.askx-textarea-wrap:focus-within { border-color: var(--askx-d-accent); }
.askx-textarea::placeholder, .askx-input::placeholder { color: var(--askx-d-muted); }

.askx-presets { display: flex; flex-direction: column; gap: 8px; }
/* Text starts where the name input's text starts (1px border + 12px padding). */

.askx-dialog-footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: auto; }
.askx-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 8px;
  font-size: 13px !important;
  font-weight: 500 !important;
  cursor: pointer;
}
.askx-button svg { width: 16px; height: 16px; }
.askx-button-ghost { height: 24px; padding: 0 10px; background: transparent; }
/* Ghost button text lines up with the content edge above it. */
.askx-dialog-footer .askx-button-ghost:last-child { margin-right: -10px; }
.askx-button-ghost:hover { background: var(--askx-d-hover); }
.askx-button-secondary { background: var(--askx-d-hover); }
.askx-button-secondary:hover { background: var(--askx-d-line-strong); }
.askx-button-danger { color: #fff !important; background: var(--askx-d-danger); }
.askx-button-danger:hover { filter: brightness(1.1); }
.askx-add { align-self: flex-start; }
.askx-icon-btn {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 4px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}
.askx-icon-btn:hover { background: var(--askx-d-hover); }
.askx-icon-btn svg { width: 16px; height: 16px; }

/* Settings window: side nav + plugin list, after the Void++ settings layout. */
.askx-settings-dialog {
  position: relative;
  display: flex;
  width: 1000px;
  max-width: calc(100vw - 32px);
  height: 640px;
  max-height: calc(100vh - 32px);
  border: 1px solid var(--askx-d-line);
  border-radius: 16px;
  background: var(--askx-d-surface);
  overflow: hidden;
}
.askx-nav {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 2px;
  width: 200px;
  padding: 24px 12px;
  border-right: 1px solid var(--askx-d-line);
  background: var(--askx-d-nav);
}
.askx-nav-group { padding: 0 10px 6px; color: var(--askx-d-muted); font-size: 13px; line-height: 20px; }
.askx-nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 10px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  font-size: 15px !important;
  text-align: left;
  cursor: pointer;
}
.askx-nav-item svg { width: 16px; height: 16px; }
.askx-nav-item:hover { background: var(--askx-d-hover); }
.askx-nav-item-active { background: var(--askx-d-hover); }
.askx-main { position: relative; flex: 1; min-width: 0; display: flex; flex-direction: column; }
.askx-pane { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.askx-tab { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 16px; padding: 24px 20px 0; }
.askx-tab-header { display: flex; align-items: center; gap: 8px; padding-right: 40px; }
.askx-tab-title { margin: 0; font-size: 15px; line-height: 24px; font-weight: 550; }
.askx-tab-info { display: inline-flex; color: var(--askx-d-muted); }
.askx-tab-info svg { width: 16px; height: 16px; }
.askx-plugins-tabs {
  display: flex;
  flex-wrap: nowrap;
  gap: 2px;
  overflow-x: auto;
  overflow-y: hidden;
  flex-shrink: 0;
  border-bottom: 1px solid var(--askx-d-line);
}
.askx-plugins-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: 8px;
  color: var(--askx-d-muted) !important;
  background: transparent;
  font-size: 13px !important;
  font-weight: 500 !important;
  white-space: nowrap;
  cursor: pointer;
}
.askx-plugins-tab:hover { color: var(--askx-d-fg) !important; }
.askx-plugins-tab-active { color: var(--askx-d-fg) !important; }
.askx-plugins-tab-active::after {
  content: "";
  position: absolute;
  inset-inline: 8px;
  bottom: 0;
  height: 2px;
  border-radius: 1px;
  background: var(--askx-d-fg);
}
.askx-search-bar { display: flex; flex-wrap: nowrap; flex-shrink: 0; align-items: center; gap: 12px; }
.askx-search { flex: 1; min-width: 0; background: transparent; border-color: var(--askx-d-line); }
.askx-filter { width: 120px; }
.askx-plugins-list {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-inline: -20px;
  padding: 0 20px 20px;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.askx-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; }
.askx-empty { margin: 0; padding: 32px 0; color: var(--askx-d-muted); font-size: 14px; text-align: center; }
.askx-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 120px;
  border: 1px solid var(--askx-d-line);
  border-radius: 8px;
  background: var(--askx-d-surface);
  overflow: hidden;
}
.askx-card-required { opacity: 0.4; }
.askx-card-body { flex: 1; display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; }
.askx-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.askx-card-name { display: flex; flex: 1; align-items: center; gap: 6px; min-width: 0; overflow: hidden; }
.askx-card-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: var(--askx-d-chip);
}
.askx-card-icon svg { width: 14px; height: 14px; }
.askx-card-title { min-width: 0; overflow: hidden; font-size: 14px; font-weight: 500; text-overflow: ellipsis; white-space: nowrap; }
.askx-card-badge { display: inline-flex; flex: none; color: var(--askx-d-tertiary); }
.askx-card-badge svg { width: 14px; height: 14px; }
.askx-card-controls { display: flex; flex: none; align-items: center; gap: 6px; }
.askx-card-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 2px;
  border: 0;
  border-radius: 6px;
  color: var(--askx-d-tertiary) !important;
  background: transparent;
  cursor: pointer;
}
.askx-card-btn svg { width: 14px; height: 14px; }
.askx-card-spacer { visibility: hidden; pointer-events: none; }
.askx-card-btn:hover, .askx-card-btn.askx-active { color: var(--askx-d-fg) !important; }
.askx-card-desc {
  display: -webkit-box;
  margin-top: 4px;
  overflow: hidden;
  color: var(--askx-d-muted);
  font-size: 13px;
  line-height: 1.5;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
}
.askx-card-separator { height: 1px; background: var(--askx-d-line); }
.askx-card-footer { display: flex; align-items: center; gap: 6px; padding: 6px 12px; }
.askx-card-author { overflow: hidden; color: var(--askx-d-tertiary); font-size: 11.2px; text-overflow: ellipsis; white-space: nowrap; }
.askx-switch:disabled { cursor: not-allowed; }
.askx-about-actions { display: flex; gap: 8px; }
.askx-slider-row { display: flex; align-items: center; gap: 12px; width: 100%; }
.askx-slider-wrap { position: relative; flex: 1; min-width: 0; height: 20px; }
.askx-slider-rail { position: absolute; left: 8px; right: 8px; top: 50%; height: 6px; transform: translateY(-50%); border-radius: 999px; background: var(--askx-d-track); pointer-events: none; }
.askx-slider-fill { height: 100%; border-radius: inherit; background: var(--askx-d-fg); }
.askx-slider-thumb { position: absolute; top: 50%; width: 16px; height: 16px; border-radius: 50%; background: var(--askx-d-fg); transform: translate(-50%, -50%); }
.askx-slider { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.askx-slider-value { flex: none; min-width: 3ch; color: var(--askx-d-muted); font-size: 14px; font-variant-numeric: tabular-nums; text-align: right; }

/* Scrollbars: thin thumb on a transparent track (as Void++ does), so a
   scrolling textarea or list never paints a dark strip over rounded corners
   or the focus border. Applies to every scroll area in the settings UI. */
.askx-layer, .askx-layer * {
  scrollbar-width: thin;
  scrollbar-color: var(--askx-d-scroll) transparent;
}
.askx-layer ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
.askx-layer ::-webkit-scrollbar-track, .askx-layer ::-webkit-scrollbar-corner { background: transparent; }
.askx-layer ::-webkit-scrollbar-thumb { border-radius: 999px; background: var(--askx-d-scroll); }
.askx-layer ::-webkit-resizer { background: transparent; }
/* Keep the thumb off the rounded corners of text boxes. */
.askx-textarea { scrollbar-gutter: auto; clip-path: inset(0 round 11px); }
/* Number fields: no native spinner block clashing with the dark field. */
.askx-number { appearance: textfield; -moz-appearance: textfield; }
.askx-number::-webkit-inner-spin-button, .askx-number::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }

/* Quick prompts: list rows + one-at-a-time editor (list/detail). */
.askx-prompt-list { display: flex; flex-direction: column; gap: 8px; }
.askx-prompt-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-right: 12px;
  border: 1px solid var(--askx-d-line);
  border-radius: 8px;
  background: var(--askx-d-surface);
}
.askx-prompt-row:hover { background: var(--askx-d-hover); }
.askx-prompt-open {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 10px 0 10px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  text-align: left;
  cursor: pointer;
}
.askx-prompt-open:focus-visible { outline: 2px solid var(--askx-d-accent); outline-offset: 2px; }
.askx-prompt-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--askx-d-chip);
}
.askx-prompt-icon .askx-icon-holder { width: 16px; height: 16px; }
.askx-prompt-icon[data-state="empty"] .askx-icon-holder, .askx-prompt-icon[data-state="error"] .askx-icon-holder { display: none; }
.askx-prompt-text { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
.askx-prompt-name { display: flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 500; line-height: 20px; }
.askx-prompt-preview { overflow: hidden; color: var(--askx-d-muted); font-size: 12.5px; line-height: 18px; text-overflow: ellipsis; white-space: nowrap; }
.askx-prompt-chevron { display: inline-flex; flex: none; color: var(--askx-d-tertiary); transform: rotate(-90deg); }
.askx-prompt-chevron svg { width: 14px; height: 14px; }
.askx-badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  color: var(--askx-d-muted);
  background: var(--askx-d-chip);
  font-size: 11px;
  font-weight: 500;
  line-height: 18px;
}
.askx-empty-sm { padding: 12px 0; font-size: 13px; }

.askx-back {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 4px;
  height: 24px;
  margin-left: -6px;
  padding: 0 6px;
  border: 0;
  border-radius: 6px;
  color: var(--askx-d-muted) !important;
  background: transparent;
  font-size: 13px !important;
  cursor: pointer;
}
.askx-back:hover { color: var(--askx-d-fg) !important; background: var(--askx-d-hover); }
.askx-back:focus-visible { outline: 2px solid var(--askx-d-accent); outline-offset: 2px; }
.askx-back svg { width: 14px; height: 14px; transform: rotate(90deg); }
.askx-form { display: flex; flex-direction: column; gap: 16px; }
.askx-form-field { display: flex; flex-direction: column; gap: 6px; }
.askx-form-field > .askx-row + .askx-row { margin-top: 6px; }
.askx-form-actions { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
.askx-dialog-editing > .askx-dialog-footer { display: none; }
/* While editing one prompt, the back link replaces the section heading. */
.askx-dialog-editing .askx-stacked > .askx-label { display: none; }
.askx-button-primary { color: #fff !important; background: var(--askx-d-accent); }
.askx-button-primary:hover { filter: brightness(1.1); }
.askx-button:disabled { opacity: 0.4; cursor: not-allowed; filter: none; }

.askx-icon-trigger {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 12px 0 3px;
  border: 1px solid var(--askx-d-line-strong);
  border-radius: 6px;
  background: var(--askx-d-input);
  font-size: 13px !important;
  cursor: pointer;
}
.askx-icon-trigger:hover { background: var(--askx-d-hover); }
.askx-icon-trigger[aria-expanded="true"] { border-color: var(--askx-d-accent); }
.askx-icon-trigger:focus-visible { outline: 2px solid var(--askx-d-accent); outline-offset: 2px; }
.askx-icon-trigger-text { color: var(--askx-d-muted); }
.askx-icon-preview {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px dashed var(--askx-d-line-strong);
  border-radius: 5px;
}
.askx-icon-preview-lg { width: 36px; height: 36px; border-radius: 6px; background: var(--askx-d-input); }
.askx-icon-preview[data-state="ok"] { border-style: solid; border-color: transparent; background: var(--askx-d-chip); }
.askx-icon-preview[data-state="error"] { border: 1px solid var(--askx-d-danger); }
.askx-icon-preview[data-state="error"]::after { content: "!"; color: var(--askx-d-danger); font-weight: 700; font-size: 14px; }
.askx-icon-preview[data-state="error"] .askx-icon-holder, .askx-icon-preview[data-state="empty"] .askx-icon-holder { display: none; }
.askx-icon-preview .askx-icon-holder { width: 16px; height: 16px; }
.askx-icon-preview-lg .askx-icon-holder { width: 20px; height: 20px; }
.askx-icon-holder, .askx-btn-icon { display: inline-flex; align-items: center; justify-content: center; }
.askx-icon-holder img, .askx-btn-icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.askx-icon-mask {
  background-color: currentColor;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
}
.askx-icon-pop { display: flex; flex-direction: column; gap: 8px; width: 360px; padding: 12px; border-radius: 12px; }
.askx-icon-pop-row { display: flex; align-items: center; gap: 8px; }
.askx-icon-pop-row .askx-input { flex: 1; min-width: 0; }
.askx-icon-pop-actions { display: flex; justify-content: flex-end; gap: 8px; }
.askx-icon-pop-actions .askx-button-ghost { height: 32px; margin: 0; }
.askx-input.askx-input-error { border-color: var(--askx-d-danger); }
.askx-icon-error { margin: 0; color: var(--askx-d-danger); font-size: 12px; line-height: 16px; }
.askx-icon-error[hidden] { display: none; }

/* Overflow, truncation, horizontal-scroll & narrow-viewport polish */
.askx-layer .askx-plugins-tabs { scrollbar-width: none; }
.askx-layer .askx-plugins-tabs::-webkit-scrollbar { display: none; }
.askx-bar { max-width: calc(100vw - 16px); flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
.askx-bar::-webkit-scrollbar { display: none; }
.askx-btn { flex-shrink: 0; white-space: nowrap; }
.askx-btn-icon { flex: none; }
.askx-toast, .askx-toast-detail, .askx-card-desc, .askx-dialog-title, .askx-dialog-desc, .askx-paragraph, .askx-label-title, .askx-label-desc { overflow-wrap: anywhere; }
.askx-tab-header, .askx-card-head, .askx-card-footer, .askx-card-author, .askx-row, .askx-input, .askx-field, .askx-prompt-row, .askx-prompt-name { min-width: 0; }
.askx-tab-title, .askx-nav-group, .askx-nav-item span, .askx-select-value, .askx-select-item, .askx-prompt-name-text, .askx-icon-trigger-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.askx-tab-info, .askx-nav-item svg, .askx-select-chevron, .askx-button svg, .askx-back svg { flex: none; }
.askx-nav-item { flex-shrink: 0; white-space: nowrap; overflow: hidden; }
.askx-dialog-header, .askx-field { flex: none; }
.askx-settings { flex: 1 1 auto; min-height: 0; }
.askx-settings-list { overflow-y: auto; overflow-x: hidden; }
.askx-select { max-width: 100%; min-width: 0; }
.askx-select-content { max-width: calc(100vw - 16px); max-height: calc(100vh - 16px); overflow-y: auto; overflow-x: hidden; }
.askx-button { white-space: nowrap; flex-shrink: 0; }
.askx-dialog-footer { flex: none; flex-wrap: wrap; }
.askx-about-actions, .askx-form-actions { flex-wrap: wrap; }
.askx-prompt-row, .askx-prompt-name { overflow: hidden; }
.askx-badge { flex-shrink: 0; white-space: nowrap; }
.askx-back { white-space: nowrap; max-width: 100%; }
.askx-icon-trigger { max-width: 100%; min-width: 0; }
.askx-icon-pop { max-width: calc(100vw - 16px); }
@media (width <= 720px) {
  .askx-settings-dialog { flex-direction: column; }
  .askx-nav { width: auto; flex-direction: row; overflow-x: auto; overflow-y: hidden; padding: 12px; border-right: 0; border-bottom: 1px solid var(--askx-d-line); }
  .askx-layer .askx-nav { scrollbar-width: none; }
  .askx-layer .askx-nav::-webkit-scrollbar { display: none; }
  .askx-nav-group { display: none; }
}
`;
  function injectStyles(doc = document) {
    if (doc.getElementById(STYLE_ID24)) return;
    const style = doc.createElement("style");
    style.id = STYLE_ID24;
    style.textContent = CSS12 + PROMPT_MENU_CSS;
    (doc.head || doc.documentElement).appendChild(style);
  }

  // sites/ask-x/plugins/askx-core/index.js
  function whenDocumentBody(fn2) {
    if (typeof document === "undefined") return () => {
    };
    if (document.body) {
      fn2(document.body);
      return () => {
      };
    }
    const onReady = () => {
      document.removeEventListener("DOMContentLoaded", onReady);
      if (document.body) fn2(document.body);
    };
    document.addEventListener("DOMContentLoaded", onReady, { once: true });
    return () => document.removeEventListener("DOMContentLoaded", onReady);
  }
  var cancelBodyWait = null;
  var unregisterCommand = null;
  function bootAskX(U3, doc = document) {
    if (doc.documentElement.dataset.askx === "on") return app.manager;
    doc.documentElement.dataset.askx = "on";
    app.uspp = U3 || app.uspp;
    const storage = defaultStorage();
    const manager = createPluginManager(storage);
    app.manager = manager;
    app.doc = doc;
    for (const plugin of ALL_PLUGINS) manager.register(plugin);
    try {
      migrateLegacy(storage.read(LEGACY_KEY), manager);
    } catch {
    }
    manager.pruneUnknown();
    injectStyles(doc);
    manager.startAll();
    try {
      const g5 = globalThis.AskX;
      if (g5 && typeof g5 === "object") {
        Object.defineProperty(g5, "manager", { value: manager, configurable: true });
      }
    } catch {
    }
    if (typeof U3?.registerCommand === "function") {
      try {
        unregisterCommand = U3.registerCommand({
          id: "askx.openSettings",
          label: tr("Ask X 设置", doc),
          run: () => openSettings(app.manager, app.doc)
        });
      } catch {
      }
    }
    return manager;
  }
  var askx_core_default = (U3) => U3.definePlugin({
    name: "AskXCore",
    description: "Ask X core plugin runtime on Userscript++.",
    authors: [{ name: "0-V" }],
    required: true,
    enabledByDefault: true,
    startAt: U3.StartAt?.DOMContentLoaded || "DOMContentLoaded",
    start() {
      cancelBodyWait = whenDocumentBody(() => bootAskX(U3, document));
    },
    stop() {
      cancelBodyWait?.();
      cancelBodyWait = null;
      if (typeof unregisterCommand === "function") {
        try {
          unregisterCommand();
        } catch {
        }
        unregisterCommand = null;
      }
      if (app.manager) {
        for (const name of [...app.manager.order].reverse()) {
          try {
            app.manager.stop(app.manager.plugins[name]);
          } catch {
          }
        }
      }
      if (typeof document !== "undefined") delete document.documentElement.dataset.askx;
    }
  });

  // uspp:sites
  var sites_default = [{ id: "ask-x", site: ask_x_default, plugins: [((U3) => {
    const d3 = typeof askx_core_default === "function" ? askx_core_default(U3) : askx_core_default;
    d3.site = "ask-x";
    return d3;
  })] }];

  // uspp:plugins
  var plugins_default = [];

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/utils.js
  var sleep3 = (ms) => new Promise((r3) => setTimeout(r3, ms));
  function debounce(fn2, ms = 100) {
    let t4;
    const d3 = function(...args) {
      clearTimeout(t4);
      t4 = setTimeout(() => fn2.apply(this, args), ms);
    };
    d3.flush = () => {
      clearTimeout(t4);
      fn2();
    };
    d3.cancel = () => clearTimeout(t4);
    return d3;
  }
  function onlyOnce(fn2) {
    let done = false, result;
    return function(...args) {
      if (done) return result;
      done = true;
      return result = fn2.apply(this, args);
    };
  }
  var escapeRegExp = (s3) => String(s3).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function humanizeKey(key) {
    return String(key).replace(/[-_]+/g, " ").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").trim().split(/\s+/).map((w4) => w4.charAt(0).toUpperCase() + w4.slice(1)).join(" ");
  }
  function classNameFactory(prefix = "") {
    return (...names) => names.flat(Infinity).filter(Boolean).map((n2) => prefix + n2).join(" ");
  }
  function classes(...names) {
    const out = [];
    for (const n2 of names.flat(Infinity)) {
      if (!n2) continue;
      if (typeof n2 === "object") {
        for (const k4 in n2) if (n2[k4]) out.push(k4);
      } else out.push(String(n2));
    }
    return out.join(" ");
  }
  async function copyToClipboard(text) {
    if (GM2.clipboard) {
      try {
        const r3 = GM2.clipboard(String(text), "text");
        if (r3 && typeof r3.then === "function") await r3;
        return true;
      } catch {
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
      }
      ta.remove();
      return ok;
    }
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/lazy.js
  function makeLazy(factory, attempts2 = 5) {
    let tries = 0, cache2;
    return () => {
      if (cache2 == null && tries++ < attempts2) cache2 = factory();
      return cache2;
    };
  }
  function proxyLazy(factory, shouldRetry = () => true) {
    let resolved = false, value;
    const resolve = () => {
      if (!resolved && shouldRetry()) {
        value = factory();
        if (value != null) resolved = true;
      }
      return value;
    };
    const target2 = () => {
    };
    return new Proxy(target2, {
      get(_3, key) {
        if (key === "$$uspp_ask_x_Resolve") return resolve;
        const real = resolve();
        if (real == null) return void 0;
        return Reflect.get(real, key);
      },
      set(_3, key, v3) {
        const real = resolve();
        if (real == null) return false;
        return Reflect.set(real, key, v3);
      },
      has(_3, key) {
        const real = resolve();
        return real != null && Reflect.has(real, key);
      },
      ownKeys() {
        const real = resolve();
        const keys = real == null ? [] : Reflect.ownKeys(real).filter((k4) => k4 !== "length" && k4 !== "name");
        return [...keys, "length", "name"];
      },
      getOwnPropertyDescriptor(_3, key) {
        if (key === "length" || key === "name") return Reflect.getOwnPropertyDescriptor(target2, key);
        const real = resolve();
        if (real == null) return void 0;
        const d3 = Reflect.getOwnPropertyDescriptor(real, key);
        if (d3) d3.configurable = true;
        return d3;
      },
      deleteProperty(_3, key) {
        const real = resolve();
        return real != null && Reflect.deleteProperty(real, key);
      },
      apply(_3, thisArg, args) {
        const real = resolve();
        if (typeof real !== "function") throw new Error("Userscript++: 懒加载的值尚未找到");
        return Reflect.apply(real, thisArg, args);
      },
      getPrototypeOf() {
        const real = resolve();
        return real == null ? Function.prototype : Reflect.getPrototypeOf(real);
      }
    });
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/events.js
  var logger2 = new Logger("Events", "#fde68a");
  var handlers2 = /* @__PURE__ */ new Map();
  var Events = Object.freeze({
    PLUGIN_TOGGLE: "pluginToggle",
    /** 插件阶段变了:{ changes: [{ name, from, to }] }(收敛结束、熔断、async start 完成或失败时发) */
    PLUGIN_PHASE: "pluginPhase",
    PLUGIN_PIN: "pluginPin",
    PLUGIN_STAR: "pluginStar",
    RELOAD_NEEDED: "reloadNeeded",
    SETTINGS_SYNC: "settingsSync",
    SITE_READY: "siteReady",
    ROUTE_CHANGE: "routeChange"
  });
  var CORE = new Set(Object.values(Events));
  var siteEvents = /* @__PURE__ */ new Set();
  function setSiteEvents(list2) {
    siteEvents = new Set(Array.isArray(list2) ? list2 : []);
  }
  var isKnownEvent = (name) => CORE.has(name) || siteEvents.has(name);
  function subscribe(event, handler) {
    if (!isKnownEvent(event)) logger2.debug(`订阅了当前站点没有声明的事件 ${event}`);
    let set = handlers2.get(event);
    if (!set) handlers2.set(event, set = /* @__PURE__ */ new Set());
    set.add(handler);
    return () => set.delete(handler);
  }
  function dispatch(event, data) {
    const set = handlers2.get(event);
    if (!set) return;
    for (const h4 of [...set]) {
      try {
        h4(data);
      } catch (e3) {
        logger2.error(`事件 ${event} 的处理函数出错`, e3);
      }
    }
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/settings.js
  var logger3 = new Logger("Settings", "#86efac");
  var STORAGE_KEY2 = "UserscriptPPSettings";
  var SITE_STORAGE_KEY = `UserscriptPP:${SCRIPT_ID}:settings`;
  var IDB_NAME = `UserscriptPP:${SCRIPT_ID}`;
  var IDB_STORE = "kv";
  var BIGINT_TAG = "$usppBigint";
  var PlainSettings = { plugins: {} };
  var defaultResolver = () => void 0;
  function setDefaultResolver(fn2) {
    defaultResolver = fn2;
  }
  var isRegisteredPlugin = () => false;
  function setPluginRegistry(fn2) {
    isRegisteredPlugin = fn2;
  }
  var ready = false;
  var globalListeners = /* @__PURE__ */ new Set();
  var pathListeners = /* @__PURE__ */ new Map();
  var prefixListeners = /* @__PURE__ */ new Map();
  function addTo(map, key, fn2) {
    let s3 = map.get(key);
    if (!s3) map.set(key, s3 = /* @__PURE__ */ new Set());
    s3.add(fn2);
  }
  function callSafe(fn2, ...args) {
    try {
      fn2(...args);
    } catch (e3) {
      logger3.error("设置监听者出错", e3);
    }
  }
  var dirty = /* @__PURE__ */ new Set();
  function emitChange(path, value) {
    for (const fn2 of [...globalListeners]) callSafe(fn2, value, path);
    const exact = pathListeners.get(path);
    if (exact) for (const fn2 of [...exact]) callSafe(fn2, value, path);
    for (const [prefix, set] of prefixListeners) {
      if (path.startsWith(prefix)) {
        for (const fn2 of [...set]) callSafe(fn2, value, path);
      }
    }
  }
  var explicit = /* @__PURE__ */ new Set();
  function markExplicit(path, value) {
    const parts = path.split(".");
    if (parts[0] !== "plugins") return;
    if (parts.length === 1) {
      markExplicitFrom({ plugins: value });
      return;
    }
    if (parts.length === 2) {
      const prefix = path + ".";
      for (const k4 of [...explicit]) if (k4.startsWith(prefix)) explicit.delete(k4);
      if (value && typeof value === "object" && !Array.isArray(value)) for (const k4 of Object.keys(value)) explicit.add(prefix + k4);
      return;
    }
    const key = parts.slice(0, 3).join(".");
    if (parts.length === 3 && value === void 0) explicit.delete(key);
    else explicit.add(key);
  }
  function markExplicitFrom(data) {
    explicit.clear();
    const plugins2 = data?.plugins;
    if (!plugins2 || typeof plugins2 !== "object") return;
    for (const [name, entry] of Object.entries(plugins2)) {
      if (entry && typeof entry === "object" && !Array.isArray(entry)) for (const k4 of Object.keys(entry)) explicit.add(`plugins.${name}.${k4}`);
    }
  }
  function notify(path, value) {
    markExplicit(path, value);
    emitChange(path, value);
    if (ready) dirty.add(path);
    scheduleSave();
  }
  var SettingsStore = {
    addChangeListener(path, fn2) {
      addTo(pathListeners, path, fn2);
    },
    removeChangeListener(path, fn2) {
      pathListeners.get(path)?.delete(fn2);
    },
    addPrefixChangeListener(prefix, fn2) {
      addTo(prefixListeners, prefix, fn2);
    },
    removePrefixChangeListener(prefix, fn2) {
      prefixListeners.get(prefix)?.delete(fn2);
    },
    addGlobalChangeListener(fn2) {
      globalListeners.add(fn2);
    },
    removeGlobalChangeListener(fn2) {
      globalListeners.delete(fn2);
    },
    /** 直接改了 PlainSettings 之后调用:给出改动的路径时按普通写入处理(记为本页未落盘的改动,不会被别的标签页的同步盖掉) */
    markAsChanged(path) {
      if (typeof path === "string" && path) {
        const v3 = getPath(PlainSettings, path);
        markExplicit(path, v3);
        if (ready) dirty.add(path);
        emitChange(path, v3);
      } else for (const fn2 of [...globalListeners]) callSafe(fn2, PlainSettings, "");
      scheduleSave();
    }
  };
  var getPath = (obj, path) => path.split(".").reduce((o3, k4) => o3 == null ? void 0 : o3[k4], obj);
  var RAW = Symbol("uspp.raw");
  var proxyCache = /* @__PURE__ */ new WeakMap();
  function makeProxy(obj, path) {
    let byPath = proxyCache.get(obj);
    if (!byPath) proxyCache.set(obj, byPath = /* @__PURE__ */ new Map());
    const cached = byPath.get(path);
    if (cached) return cached;
    const proxy = new Proxy(obj, {
      get(target2, key, receiver) {
        if (key === RAW) return target2;
        if (typeof key === "symbol") return Reflect.get(target2, key, receiver);
        let v3 = target2[key];
        const full = path ? `${path}.${key}` : key;
        if (v3 === void 0) {
          const parts = full.split(".");
          if (parts.length === 3 && parts[0] === "plugins") {
            const def = defaultOf(parts[1], parts[2]);
            if (def !== void 0) {
              target2[key] = def;
              v3 = def;
            }
          }
        }
        if (v3 !== null && typeof v3 === "object" && !(v3 instanceof Date)) return makeProxy(v3, full);
        return v3;
      },
      set(target2, key, value) {
        if (typeof key === "symbol") return Reflect.set(target2, key, value);
        if (value && typeof value === "object" && value[RAW]) value = value[RAW];
        if (Object.is(target2[key], value) && key in target2) return true;
        target2[key] = value;
        notify(path ? `${path}.${key}` : key, value);
        return true;
      },
      deleteProperty(target2, key) {
        if (!(key in target2)) return true;
        delete target2[key];
        if (typeof key !== "symbol") notify(path ? `${path}.${key}` : key, void 0);
        return true;
      }
    });
    byPath.set(path, proxy);
    return proxy;
  }
  var Settings = makeProxy(PlainSettings, "");
  function replacer(_3, v3) {
    return typeof v3 === "bigint" ? { [BIGINT_TAG]: v3.toString() } : v3;
  }
  function reviver(_3, v3) {
    if (v3 && typeof v3 === "object" && typeof v3[BIGINT_TAG] === "string" && Object.keys(v3).length === 1) {
      try {
        return BigInt(v3[BIGINT_TAG]);
      } catch {
        return 0n;
      }
    }
    return v3;
  }
  var serialize = (obj) => JSON.stringify(obj, replacer);
  function defaultOf(plugin, key) {
    const def = defaultResolver(plugin, key);
    return def !== null && typeof def === "object" ? JSON.parse(serialize(def), reviver) : def;
  }
  var isDefault = (plugin, key, value) => {
    const def = defaultResolver(plugin, key);
    return def !== void 0 && serialize(def) === serialize(value);
  };
  function persistable() {
    const out = { ...PlainSettings };
    const plugins2 = PlainSettings.plugins;
    if (plugins2 && typeof plugins2 === "object") {
      out.plugins = {};
      for (const [name, entry] of Object.entries(plugins2)) {
        if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
          out.plugins[name] = entry;
          continue;
        }
        const kept = {};
        for (const [k4, v3] of Object.entries(entry)) if (explicit.has(`plugins.${name}.${k4}`) || !isDefault(name, k4, v3)) kept[k4] = v3;
        out.plugins[name] = kept;
      }
    }
    return out;
  }
  var SAVED_AT = "$savedAt";
  var REV = "$rev";
  var WRITER = "$writer";
  var META_KEYS = [SAVED_AT, REV, WRITER];
  var savedAtOf = (data) => data && Number(data[SAVED_AT]) || 0;
  var revOf = (data) => data && Number(data[REV]) || 0;
  var cmpVer = (a3, b3) => a3.rev - b3.rev || (a3.writer < b3.writer ? -1 : a3.writer > b3.writer ? 1 : 0);
  var TAB_WRITER = (() => {
    try {
      if (W3.crypto?.randomUUID) return W3.crypto.randomUUID().replace(/-/g, "").slice(0, 16);
    } catch {
    }
    return Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
  })();
  function parseStored(raw2) {
    try {
      let v3 = raw2;
      for (let i3 = 0; i3 < 3 && typeof v3 === "string"; i3++) v3 = JSON.parse(v3, reviver);
      if (v3 && typeof v3 === "object" && !Array.isArray(v3)) {
        v3 = JSON.parse(JSON.stringify(v3), reviver);
        for (const k4 of META_KEYS) {
          const n2 = k4 === WRITER ? typeof v3[k4] === "string" ? v3[k4] : "" : Number(v3[k4]) || 0;
          delete v3[k4];
          Object.defineProperty(v3, k4, { value: n2, enumerable: false, configurable: true });
        }
        delete v3.$mirror;
        if (v3.plugins && typeof v3.plugins === "object" && Object.keys(v3.plugins).length > 0) return v3;
      }
    } catch {
    }
    return null;
  }
  function idbOpen() {
    return new Promise((resolve, reject) => {
      const idb = W3.indexedDB || window.indexedDB;
      if (!idb) return reject(new Error("no indexedDB"));
      const req = idb.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function idbGet(key) {
    const db2 = await idbOpen();
    try {
      return await new Promise((resolve, reject) => {
        const r3 = db2.transaction(IDB_STORE, "readonly").objectStore(IDB_STORE).get(key);
        r3.onsuccess = () => resolve(r3.result);
        r3.onerror = () => reject(r3.error);
      });
    } finally {
      db2.close();
    }
  }
  async function idbSet(key, value) {
    const db2 = await idbOpen();
    try {
      await new Promise((resolve, reject) => {
        const tx2 = db2.transaction(IDB_STORE, "readwrite");
        tx2.objectStore(IDB_STORE).put(value, key);
        tx2.oncomplete = () => resolve();
        tx2.onerror = () => reject(tx2.error);
      });
    } finally {
      db2.close();
    }
  }
  function lsGet() {
    try {
      return (W3.localStorage || localStorage).getItem(SITE_STORAGE_KEY);
    } catch {
      return null;
    }
  }
  function replaceContents(data) {
    for (const k4 of Object.keys(PlainSettings)) delete PlainSettings[k4];
    Object.assign(PlainSettings, data);
    if (!PlainSettings.plugins || typeof PlainSettings.plugins !== "object") PlainSettings.plugins = {};
  }
  function mergeMissing(into, from) {
    for (const k4 of Object.keys(from)) {
      if (!(k4 in into)) into[k4] = from[k4];
      else if (into[k4] && from[k4] && typeof into[k4] === "object" && typeof from[k4] === "object" && !Array.isArray(into[k4])) mergeMissing(into[k4], from[k4]);
    }
    return into;
  }
  var syncBase = null;
  function withoutSame(from, base) {
    if (!base || typeof base !== "object") return from;
    for (const k4 of Object.keys(from)) {
      if (!(k4 in base)) continue;
      const a3 = from[k4], b3 = base[k4];
      if (a3 && b3 && typeof a3 === "object" && typeof b3 === "object" && !Array.isArray(a3) && !Array.isArray(b3)) {
        withoutSame(a3, b3);
        if (Object.keys(a3).length === 0) delete from[k4];
      } else if (JSON.stringify(a3, replacer) === JSON.stringify(b3, replacer)) delete from[k4];
    }
    return from;
  }
  var asyncOnlyGm = false;
  var BOOT_KEY = `${SITE_STORAGE_KEY}:boot`;
  function loadSync() {
    if (!GM2.get) {
      asyncOnlyGm = true;
      return false;
    }
    try {
      const probe = GM2.get(META_KEY);
      if (probe && typeof probe.then === "function") {
        asyncOnlyGm = true;
        return false;
      }
      const v22 = readV2();
      let data = null;
      if (v22) {
        data = v22.data;
        adoptV2(v22);
      } else {
        const raw2 = GM2.get(STORAGE_KEY2);
        if (raw2 && typeof raw2.then === "function") {
          asyncOnlyGm = true;
          return false;
        }
        data = parseStored(raw2);
        if (data) migrate = true;
      }
      if (data && data.plugins && Object.keys(data.plugins).length) {
        syncBase = JSON.parse(serialize(data), reviver);
        const pre = [...explicit];
        replaceContents(data);
        markExplicitFrom(data);
        for (const k4 of pre) explicit.add(k4);
        return true;
      }
    } catch (e3) {
      logger3.warn("同步读取设置失败", e3);
    }
    return false;
  }
  function applyBootSnapshot() {
    if (!useSiteStorage()) return false;
    let snap;
    try {
      snap = JSON.parse((W3.localStorage || localStorage).getItem(BOOT_KEY) || "null");
    } catch {
      return false;
    }
    const enabled = snap && typeof snap.enabled === "object" ? snap.enabled : null;
    if (!enabled) return false;
    const base = { plugins: {} };
    for (const [name, on3] of Object.entries(enabled)) {
      if (typeof on3 !== "boolean") continue;
      (PlainSettings.plugins[name] ??= {}).enabled = on3;
      base.plugins[name] = { enabled: on3 };
    }
    syncBase = base;
    return true;
  }
  function writeBootSnapshot() {
    if (!ready || !asyncOnlyGm || !useSiteStorage()) return;
    const enabled = {};
    for (const [name, entry] of Object.entries(PlainSettings.plugins || {})) {
      if (typeof entry?.enabled === "boolean") enabled[name] = entry.enabled;
    }
    try {
      (W3.localStorage || localStorage).setItem(BOOT_KEY, JSON.stringify({ enabled }));
    } catch {
    }
  }
  function richness(v3, key) {
    if (key === "enabled") return 0;
    if (Array.isArray(v3)) return 1 + v3.reduce((n2, x4) => n2 + richness(x4), 0);
    if (v3 && typeof v3 === "object") return 1 + Object.keys(v3).reduce((n2, k4) => n2 + richness(v3[k4], k4), 0);
    if (v3 === "" || v3 == null) return 0;
    return 1;
  }
  var isEmpty = (v3) => v3 == null || v3 === "" || Array.isArray(v3) && v3.length === 0 || typeof v3 === "object" && !Array.isArray(v3) && Object.keys(v3).length === 0;
  function fillFrom(into, from) {
    for (const k4 of Object.keys(from)) {
      const a3 = into[k4], b3 = from[k4];
      if (!(k4 in into) || isEmpty(a3) && !isEmpty(b3)) into[k4] = b3;
      else if (a3 && b3 && typeof a3 === "object" && typeof b3 === "object" && !Array.isArray(a3) && !Array.isArray(b3)) fillFrom(a3, b3);
    }
    return into;
  }
  var useSiteStorage = () => !isGeneric();
  async function loadAsync() {
    let v22 = null, legacy = null;
    try {
      v22 = await awaitMaybe(readV2());
      if (!v22 && GM2.get) legacy = parseStored(await awaitMaybe(GM2.get(STORAGE_KEY2)));
    } catch (e3) {
      logger3.debug("从 GM 读取失败", e3);
    }
    if (v22 && !Object.keys(v22.data.plugins).length) v22 = null;
    const stamped = (d3) => !!(revOf(d3) || savedAtOf(d3));
    let chosen = null, restored = false;
    if (v22) {
      adoptV2(v22);
      chosen = { name: "GM", data: v22.data };
      const m3 = readMirror();
      if (m3) for (const [part, ver] of m3.vers) {
        const gmVer = v22.vers.get(part) || noVer;
        const base = m3.base.get(part);
        if (!base || cmpVer(ver, gmVer) <= 0 || cmpVer(base, gmVer) !== 0) continue;
        if (part === META2) Object.assign(chosen.data, metaContentOf(m3.doc));
        else if (m3.doc.plugins[part] !== void 0) chosen.data.plugins[part] = m3.doc.plugins[part];
        else delete chosen.data.plugins[part];
        forceParts.add(part);
        lastBody.delete(part);
        restored = true;
        logger3.info(`本页上次写入的 ${part === META2 ? "顶层设置" : part} 没落到脚本管理器存储里,已从本站镜像补回`);
      }
    } else if (legacy && stamped(legacy)) {
      chosen = { name: "GM", data: legacy };
      migrate = true;
    } else {
      const found = legacy ? [{ name: "GM", data: legacy, rev: revOf(legacy), at: savedAtOf(legacy), score: richness(legacy) }] : [];
      if (useSiteStorage()) {
        for (const [name, read2] of [["IndexedDB", () => idbGet(SITE_STORAGE_KEY)], ["localStorage", lsGet]]) {
          try {
            const data = parseStored(await read2());
            if (data) found.push({ name, data, rev: revOf(data), at: savedAtOf(data), score: richness(data) });
          } catch (e3) {
            logger3.debug(`从 ${name} 读取失败`, e3);
          }
        }
      }
      if (found.length) {
        found.sort((a3, b3) => b3.rev - a3.rev || b3.at - a3.at || b3.score - a3.score);
        chosen = found[0];
        if (!chosen.at && !chosen.rev) for (const f3 of found.slice(1)) fillFrom(chosen.data, f3.data);
        restored = chosen.name !== "GM";
        migrate = true;
      }
    }
    if (chosen) {
      const data = chosen.data;
      const memory3 = withoutSame(JSON.parse(serialize(PlainSettings), reviver), syncBase);
      syncBase = null;
      const pre = [...explicit];
      markExplicitFrom(data);
      for (const k4 of pre) explicit.add(k4);
      replaceContents(mergeMissing(data, memory3));
      logger3.info(`设置已从 ${chosen.name} 读取`);
    }
    ready = true;
    writeBootSnapshot();
    if ((restored || migrate) && GM2.set) {
      if (restored) logger3.info(`已从本站的 ${chosen.name === "GM" ? "镜像" : chosen.name} 救回设置并写回脚本管理器存储`);
      scheduleSave();
    }
    for (const [part, x4] of [...pendingParts]) {
      pendingParts.delete(part);
      applyRemotePart(part, x4.content, x4.ver, x4.extra);
    }
    return !!chosen;
  }
  var META_KEY = `${STORAGE_KEY2}:meta`;
  var PART_PREFIX = `${STORAGE_KEY2}:p:`;
  var META2 = "$meta";
  var FORMAT = 2;
  var partKey = (part) => part === META2 ? META_KEY : PART_PREFIX + part;
  function partsOfPath(path) {
    const parts = path.split(".");
    if (parts[0] !== "plugins") return [META2];
    if (parts.length === 1) return Object.keys(PlainSettings.plugins || {});
    return [parts[1]];
  }
  var noVer = { rev: 0, writer: "" };
  var partVer = /* @__PURE__ */ new Map();
  var lastBody = /* @__PURE__ */ new Map();
  var knownParts = /* @__PURE__ */ new Set();
  var migrate = false;
  function parsePart(raw2) {
    try {
      let v3 = raw2;
      for (let i3 = 0; i3 < 3 && typeof v3 === "string"; i3++) v3 = JSON.parse(v3, reviver);
      if (!v3 || typeof v3 !== "object" || Array.isArray(v3)) return null;
      v3 = JSON.parse(JSON.stringify(v3), reviver);
      const ver = { rev: Number(v3[REV]) || 0, writer: typeof v3[WRITER] === "string" ? v3[WRITER] : "" };
      const out = { content: v3, ver, savedAt: Number(v3[SAVED_AT]) || 0, parts: Array.isArray(v3.$parts) ? v3.$parts.filter((x4) => typeof x4 === "string") : [], deleted: v3.$deleted === true };
      for (const k4 of [...META_KEYS, "$parts", "$v", "$deleted"]) delete v3[k4];
      if (Object.keys(v3).length === 1 && "$value" in v3) out.content = v3.$value;
      return out;
    } catch {
      return null;
    }
  }
  function readPart(part) {
    if (!GM2.get) return null;
    try {
      const raw2 = GM2.get(partKey(part));
      if (raw2 && typeof raw2.then === "function") return raw2.then(parsePart, () => null);
      return parsePart(raw2);
    } catch {
      return null;
    }
  }
  var awaitMaybe = async (v3) => v3 && typeof v3.then === "function" ? await v3 : v3;
  function readV2() {
    const meta = readPart(META2);
    const build2 = async (metaV) => {
      if (!metaV) return null;
      const data2 = { ...metaV.content, plugins: {} };
      const vers2 = /* @__PURE__ */ new Map([[META2, metaV.ver]]);
      const parts2 = new Set(metaV.parts);
      for (const name of parts2) {
        const p3 = await awaitMaybe(readPart(name));
        if (!p3) continue;
        vers2.set(name, p3.ver);
        if (!p3.deleted) data2.plugins[name] = p3.content;
      }
      return { data: data2, vers: vers2, parts: parts2, savedAt: metaV.savedAt };
    };
    if (meta && typeof meta.then === "function") return meta.then(build2);
    if (!meta) return null;
    const data = { ...meta.content, plugins: {} };
    const vers = /* @__PURE__ */ new Map([[META2, meta.ver]]);
    const parts = new Set(meta.parts);
    for (const name of parts) {
      const p3 = readPart(name);
      if (!p3 || typeof p3.then === "function") continue;
      vers.set(name, p3.ver);
      if (!p3.deleted) data.plugins[name] = p3.content;
    }
    return { data, vers, parts, savedAt: meta.savedAt };
  }
  function adoptV2(v22) {
    for (const [k4, v3] of v22.vers) partVer.set(k4, v3);
    for (const n2 of v22.parts) knownParts.add(n2);
    lastBody.clear();
    lastBody.set(META2, serialize(metaContentOf(v22.data)));
    for (const n2 of v22.parts) if (v22.data.plugins[n2]) lastBody.set(n2, serialize(v22.data.plugins[n2]));
  }
  var metaContentOf = (data) => {
    const out = { ...data };
    delete out.plugins;
    return out;
  };
  function persistablePart(part) {
    if (part === META2) return metaContentOf(PlainSettings);
    const entry = PlainSettings.plugins?.[part];
    if (entry === void 0) return void 0;
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return entry;
    const kept = {};
    for (const [k4, v3] of Object.entries(entry)) if (explicit.has(`plugins.${part}.${k4}`) || !isDefault(part, k4, v3)) kept[k4] = v3;
    return kept;
  }
  var sortedParts = () => [...knownParts].sort();
  var bodyOf = (part, content) => part === META2 ? serialize({ ...content, $parts: sortedParts() }) : content === void 0 ? "$deleted" : serialize(content);
  var under = (set, path) => {
    for (const d3 of set) if (d3 === path || d3.startsWith(path + ".") || path.startsWith(d3 + ".")) return true;
    return false;
  };
  var getRel = (obj, rel) => rel === "" ? obj : getPath(obj, rel);
  var prefixOf = (part) => part === META2 ? "" : `plugins.${part}`;
  var relOf = (part, p3) => {
    const pre = prefixOf(part);
    return pre === "" ? p3 : p3 === pre ? "" : p3.slice(pre.length + 1);
  };
  var inflight = /* @__PURE__ */ new Map();
  var forceParts = /* @__PURE__ */ new Set();
  var reasserts = 0;
  var MAX_REASSERTS = 3;
  var VERIFY_MS = 400;
  var verifyTimer = 0;
  var pendingParts = /* @__PURE__ */ new Map();
  function protectAndReassert(paths) {
    if (!paths.length) {
      reasserts = 0;
      return;
    }
    if (++reasserts > MAX_REASSERTS) {
      logger3.warn(`设置和别的标签页反复冲突,已放弃重写:${paths.join(", ")}`);
      reasserts = 0;
      return;
    }
    for (const p3 of paths) {
      dirty.add(p3);
      for (const part of partsOfPath(p3)) lastBody.delete(part);
    }
    scheduleSave();
  }
  var staleTimers = /* @__PURE__ */ new Map();
  function staleSeen(part) {
    if (staleTimers.has(part)) return;
    staleTimers.set(part, setTimeout(async () => {
      staleTimers.delete(part);
      const cur = partVer.get(part) || noVer;
      let r3;
      try {
        r3 = await awaitMaybe(readPart(part));
      } catch {
        r3 = null;
      }
      if (r3 && cmpVer(r3.ver, cur) >= 0) {
        if (cmpVer(r3.ver, cur) > 0) applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
        return;
      }
      forceParts.add(part);
      lastBody.delete(part);
      scheduleSave();
    }, VERIFY_MS));
  }
  function applyRemotePart(part, content, ver, extra = {}) {
    if (!part || !ver) return 0;
    if (!ready) {
      const prev = pendingParts.get(part);
      if (!prev || cmpVer(ver, prev.ver) > 0) pendingParts.set(part, { content, ver, extra });
      return 0;
    }
    const discovered = [];
    if (part === META2 && Array.isArray(extra.parts)) {
      for (const n2 of extra.parts) if (!knownParts.has(n2)) {
        knownParts.add(n2);
        discovered.push(n2);
      }
    }
    const cur = partVer.get(part) || noVer;
    const fromOther = ver.writer !== TAB_WRITER;
    const fl = inflight.get(part);
    const sibling = !!(fl && fromOther && ver.rev && ver.rev === fl.ver.rev);
    const c3 = cmpVer(ver, cur);
    let changed = 0;
    if (sibling || c3 > 0) changed = mergePart(part, content, ver, extra, fl, sibling);
    else if (c3 < 0 && fromOther) staleSeen(part);
    for (const n2 of discovered) {
      watchPart(n2);
      catchUpPart(n2);
    }
    return changed;
  }
  function mergePart(part, content, ver, extra, fl, sibling) {
    if (fl && !sibling && ver.rev > fl.ver.rev) inflight.delete(part);
    const protect = new Set(dirty);
    const keep = [];
    if (sibling) {
      const theirsWin = cmpVer(ver, fl.ver) > 0;
      for (const [p3, ours] of fl.paths) {
        const rel = relOf(part, p3);
        const theirs = content == null ? void 0 : getRel(content, rel);
        const changedByThem = !fl.base || serialize(theirs ?? null) !== serialize((fl.base && getRel(fl.base, rel)) ?? null);
        if (changedByThem && theirsWin) continue;
        protect.add(p3);
        if (serialize(theirs ?? null) !== serialize(ours ?? null)) keep.push(p3);
      }
      inflight.delete(part);
    }
    const cur = partVer.get(part) || noVer;
    if (cmpVer(ver, cur) > 0) partVer.set(part, ver);
    const deleted = !!extra.deleted || part !== META2 && content == null;
    if (part === META2) lastBody.set(META2, serialize({ ...content, $parts: [...new Set(extra.parts || [])].sort() }));
    else lastBody.set(part, deleted ? "$deleted" : serialize(content));
    const changedPaths = [];
    const removed = (full, gone) => {
      if (gone && typeof gone === "object" && !Array.isArray(gone) && Object.keys(gone).length) {
        for (const k4 of Object.keys(gone)) removed(`${full}.${k4}`, gone[k4]);
        return;
      }
      changedPaths.push(full);
      emitChange(full, void 0);
    };
    const walk = (target2, src, path) => {
      for (const k4 of Object.keys(src)) {
        if (path === "" && k4 === "plugins") continue;
        const full = path ? `${path}.${k4}` : k4;
        const a3 = target2[k4], b3 = src[k4];
        if (a3 && b3 && typeof a3 === "object" && typeof b3 === "object" && !Array.isArray(a3) && !Array.isArray(b3)) {
          walk(a3, b3, full);
          continue;
        }
        if (under(protect, full)) continue;
        markExplicit(full, b3);
        if (JSON.stringify(a3, replacer) === JSON.stringify(b3, replacer)) continue;
        target2[k4] = b3;
        changedPaths.push(full);
        emitChange(full, b3);
      }
      for (const k4 of Object.keys(target2)) {
        if (Object.prototype.hasOwnProperty.call(src, k4)) continue;
        if (path === "" && k4 === "plugins") continue;
        const full = path ? `${path}.${k4}` : k4;
        if (under(protect, full)) continue;
        const parts = full.split(".");
        if (parts.length === 3 && parts[0] === "plugins") {
          explicit.delete(full);
          const def = defaultOf(parts[1], parts[2]);
          if (def !== void 0) {
            if (serialize(target2[k4]) === serialize(def)) continue;
            target2[k4] = def;
            changedPaths.push(full);
            emitChange(full, def);
            continue;
          }
        }
        const gone = target2[k4];
        delete target2[k4];
        removed(full, gone);
      }
    };
    if (part === META2) walk(PlainSettings, content || {}, "");
    else {
      const full = `plugins.${part}`;
      const plugins2 = PlainSettings.plugins;
      if (deleted && !isRegisteredPlugin(part)) {
        if (plugins2[part] !== void 0 && !under(protect, full)) {
          const gone = plugins2[part];
          delete plugins2[part];
          markExplicit(full, void 0);
          removed(full, gone);
        }
      } else {
        const target2 = plugins2[part] && typeof plugins2[part] === "object" && !Array.isArray(plugins2[part]) ? plugins2[part] : plugins2[part] = {};
        const src = deleted ? {} : content;
        if (src && typeof src === "object" && !Array.isArray(src)) walk(target2, src, full);
        else if (!under(protect, full) && JSON.stringify(plugins2[part], replacer) !== JSON.stringify(src, replacer)) {
          plugins2[part] = src;
          changedPaths.push(full);
          emitChange(full, src);
        }
      }
    }
    if (changedPaths.length) {
      logger3.debug(`已从其他标签页同步 ${changedPaths.length} 项设置`);
      dispatch(Events.SETTINGS_SYNC, { paths: changedPaths });
    }
    if (sibling) {
      if (keep.length) logger3.debug(`和别的标签页同时保存,重写本页的 ${keep.length} 项`);
      protectAndReassert(keep);
    }
    writeBootSnapshot();
    return changedPaths.length;
  }
  function replaceAll(data) {
    const before = JSON.parse(serialize(PlainSettings), reviver);
    replaceContents(data);
    markExplicitFrom(PlainSettings);
    const paths = [];
    const diff = (a3, b3, path) => {
      const isObj = (v3) => v3 && typeof v3 === "object" && !Array.isArray(v3);
      if (isObj(a3) && isObj(b3)) {
        for (const k4 of /* @__PURE__ */ new Set([...Object.keys(a3), ...Object.keys(b3)])) diff(a3[k4], b3[k4], path ? `${path}.${k4}` : k4);
        return;
      }
      if (JSON.stringify(a3, replacer) !== JSON.stringify(b3, replacer)) paths.push(path);
    };
    diff(before, PlainSettings, "");
    for (const path of paths) {
      const v3 = path.split(".").reduce((o3, k4) => o3 == null ? void 0 : o3[k4], PlainSettings);
      emitChange(path, v3);
      if (ready) dirty.add(path);
    }
    scheduleSave();
    return paths.length;
  }
  var CHANNEL = `uspp-ask-x-settings:${SCRIPT_ID}`;
  var channel = null;
  var openWriters = /* @__PURE__ */ new Map();
  function getChannel() {
    if (channel !== null) return channel || null;
    channel = false;
    try {
      const BC = W3.BroadcastChannel || (typeof BroadcastChannel !== "undefined" ? BroadcastChannel : null);
      if (!BC) return null;
      channel = new BC(CHANNEL);
      channel.onmessage = (e3) => onChannel(e3.data);
    } catch {
      channel = false;
    }
    return channel || null;
  }
  function post(msg) {
    try {
      getChannel()?.postMessage({ ...msg, w: TAB_WRITER });
    } catch {
    }
  }
  function onChannel(m3) {
    if (!m3 || typeof m3 !== "object" || m3.w === TAB_WRITER) return;
    if (m3.t === "begin") {
      openWriters.set(m3.w, Date.now());
      return;
    }
    if (m3.t !== "done") return;
    openWriters.delete(m3.w);
    for (const x4 of Array.isArray(m3.parts) ? m3.parts : []) {
      if (!x4 || typeof x4.part !== "string" || !x4.ver) continue;
      let content;
      try {
        content = x4.body == null ? void 0 : JSON.parse(x4.body, reviver);
      } catch {
        continue;
      }
      applyRemotePart(x4.part, content, { rev: Number(x4.ver.rev) || 0, writer: String(x4.ver.writer || "") }, { parts: x4.parts, deleted: !!x4.deleted });
    }
  }
  var sleep4 = (ms) => new Promise((r3) => setTimeout(r3, ms));
  async function waitOpenWriters() {
    const t0 = Date.now();
    for (; ; ) {
      const now2 = Date.now();
      for (const [w4, at] of openWriters) if (now2 - at > 1500) openWriters.delete(w4);
      if (!openWriters.size || now2 - t0 > 300) return;
      await sleep4(10);
    }
  }
  var LOCK = `uspp-ask-x-settings:${SCRIPT_ID}`;
  var lockManager = () => {
    try {
      return W3.navigator?.locks?.request ? W3.navigator.locks : null;
    } catch {
      return null;
    }
  };
  async function withLock(fn2) {
    const L3 = lockManager();
    if (!L3) return fn2(false);
    let granted = false;
    const ac = typeof AbortController === "function" ? new AbortController() : null;
    const timer4 = ac ? setTimeout(() => {
      if (!granted) ac.abort();
    }, 3e3) : 0;
    try {
      return await L3.request(LOCK, ac ? { signal: ac.signal } : {}, async () => {
        granted = true;
        clearTimeout(timer4);
        return fn2(true);
      });
    } catch (e3) {
      if (granted) throw e3;
      logger3.debug("拿不到设置写入锁,直接写", e3);
      return fn2(false);
    } finally {
      clearTimeout(timer4);
    }
  }
  var MIRROR = "$mirror";
  function readMirror() {
    if (!useSiteStorage()) return null;
    try {
      const raw2 = (W3.localStorage || localStorage).getItem(SITE_STORAGE_KEY);
      if (!raw2) return null;
      const v3 = JSON.parse(raw2, reviver);
      const m3 = v3 && v3[MIRROR];
      if (!m3 || m3.v !== FORMAT || typeof m3.vers !== "object") return null;
      const doc = { ...v3 };
      for (const k4 of [...META_KEYS, MIRROR]) delete doc[k4];
      if (!doc.plugins || typeof doc.plugins !== "object") doc.plugins = {};
      const ver = (x4) => Array.isArray(x4) ? { rev: Number(x4[0]) || 0, writer: String(x4[1] || "") } : null;
      const vers = new Map(Object.entries(m3.vers).map(([k4, x4]) => [k4, ver(x4)]).filter(([, x4]) => x4));
      const base = new Map(Object.entries(m3.base || {}).map(([k4, x4]) => [k4, ver(x4)]).filter(([, x4]) => x4));
      return { doc, vers, base, parts: Array.isArray(m3.parts) ? m3.parts : [] };
    } catch {
      return null;
    }
  }
  function writeMirror(bases) {
    if (!useSiteStorage()) return;
    const vers = {}, base = {};
    for (const [k4, v3] of partVer) vers[k4] = [v3.rev, v3.writer];
    for (const [k4, v3] of bases) base[k4] = [v3.rev, v3.writer];
    for (const k4 of Object.keys(vers)) if (!(k4 in base)) base[k4] = vers[k4];
    try {
      const doc = persistable();
      const rev = Math.max(0, ...[...partVer.values()].map((v3) => v3.rev));
      (W3.localStorage || localStorage).setItem(SITE_STORAGE_KEY, serialize({ ...doc, [SAVED_AT]: Date.now(), [REV]: rev, [WRITER]: TAB_WRITER, [MIRROR]: { v: FORMAT, vers, base, parts: sortedParts() } }));
    } catch (e3) {
      logger3.debug("写入 localStorage 镜像失败", e3);
    }
  }
  function applyMirror(m3) {
    if (!m3) return;
    for (const [part, ver] of m3.vers) {
      if (cmpVer(ver, partVer.get(part) || noVer) <= 0) continue;
      if (part === META2) applyRemotePart(META2, metaContentOf(m3.doc), ver, { parts: m3.parts });
      else applyRemotePart(part, m3.doc.plugins[part], ver, { deleted: m3.doc.plugins[part] === void 0 });
    }
  }
  var SITE_BACKUP_DELAY = 2e3;
  var siteTimer = 0;
  var siteJson = null;
  var lastSiteBody = null;
  function setPart(part, value) {
    const json = serialize(value);
    try {
      return GM2.set(partKey(part), JSON.parse(json));
    } catch {
      return GM2.set(partKey(part), json);
    }
  }
  function planWrites(wrote) {
    const touched = new Set(forceParts);
    if (migrate) {
      touched.add(META2);
      for (const n2 of Object.keys(PlainSettings.plugins || {})) touched.add(n2);
    }
    for (const p3 of wrote) for (const part of partsOfPath(p3)) touched.add(part);
    const out = [];
    const order = [...touched].filter((p3) => p3 !== META2).concat(touched.has(META2) ? [META2] : []);
    for (const part of order) {
      const content = persistablePart(part);
      if (part !== META2 && !knownParts.has(part) && (content === void 0 || content && typeof content === "object" && !Array.isArray(content) && !Object.keys(content).length)) continue;
      if (part !== META2 && !knownParts.has(part)) {
        knownParts.add(part);
        watchPart(part);
      }
      out.push({ part, content });
    }
    if (!touched.has(META2) && bodyOf(META2, persistablePart(META2)) !== lastBody.get(META2)) out.push({ part: META2, content: persistablePart(META2) });
    return out.filter((w4) => forceParts.has(w4.part) || bodyOf(w4.part, w4.content) !== lastBody.get(w4.part));
  }
  function writeOne(w4, wrote) {
    const prev = partVer.get(w4.part) || noVer;
    const ver = { rev: prev.rev + 1, writer: TAB_WRITER };
    const meta = { [REV]: ver.rev, [WRITER]: ver.writer };
    let value;
    if (w4.part === META2) value = { ...w4.content, ...meta, [SAVED_AT]: Date.now(), $v: FORMAT, $parts: sortedParts() };
    else if (w4.content === void 0) value = { ...meta, $deleted: true };
    else if (w4.content && typeof w4.content === "object" && !Array.isArray(w4.content)) value = { ...w4.content, ...meta };
    else value = { $value: w4.content, ...meta };
    const r3 = setPart(w4.part, value);
    const base = w4.part === META2 ? (() => {
      try {
        return JSON.parse(lastBody.get(META2) || "null", reviver);
      } catch {
        return null;
      }
    })() : (() => {
      const b3 = lastBody.get(w4.part);
      if (!b3 || b3 === "$deleted") return null;
      try {
        return JSON.parse(b3, reviver);
      } catch {
        return null;
      }
    })();
    const commit = () => {
      partVer.set(w4.part, ver);
      lastBody.set(w4.part, bodyOf(w4.part, w4.content));
      forceParts.delete(w4.part);
      const mine = wrote.filter((p3) => partsOfPath(p3).includes(w4.part));
      const stored = w4.content === void 0 ? void 0 : JSON.parse(serialize({ v: w4.content }), reviver).v;
      inflight.set(w4.part, { ver, base, paths: new Map(mine.map((p3) => [p3, stored === void 0 ? null : getRel(stored, relOf(w4.part, p3)) ?? null])) });
      return { part: w4.part, ver, prev };
    };
    return { r: r3, commit };
  }
  function armVerify() {
    clearTimeout(verifyTimer);
    verifyTimer = setTimeout(async () => {
      verifyTimer = 0;
      for (const [part, fl] of [...inflight]) {
        const r3 = await awaitMaybe(readPart(part));
        if (inflight.get(part) !== fl) continue;
        if (!r3 || r3.ver.writer === TAB_WRITER && r3.ver.rev === fl.ver.rev) {
          inflight.delete(part);
          continue;
        }
        applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
        if (inflight.get(part) === fl && r3.ver.rev > fl.ver.rev) inflight.delete(part);
      }
      if (!inflight.size) reasserts = 0;
    }, VERIFY_MS);
  }
  async function refreshFromStores() {
    applyMirror(readMirror());
    if (!GM2.get) return;
    for (const part of [META2, ...knownParts]) {
      const r3 = await awaitMaybe(readPart(part));
      if (r3 && cmpVer(r3.ver, partVer.get(part) || noVer) > 0) applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
    }
  }
  function noteSiteBackup() {
    if (!useSiteStorage()) return;
    let body;
    try {
      body = serialize(persistable());
    } catch {
      return;
    }
    if (body === lastSiteBody) return;
    const rev = Math.max(0, ...[...partVer.values()].map((v3) => v3.rev));
    siteJson = { body, json: serialize({ ...persistable(), [SAVED_AT]: Date.now(), [REV]: rev, [WRITER]: TAB_WRITER }) };
  }
  var pendingSave = false;
  var saving = null;
  var saveAgain = false;
  var flushWanted = false;
  function saveNow({ flushBackup = false } = {}) {
    if (flushBackup) flushWanted = true;
    if (saving) {
      saveAgain = true;
      return saving;
    }
    saving = (async () => {
      try {
        do {
          saveAgain = false;
          await saveOnce();
        } while (saveAgain);
        if (flushWanted) {
          flushWanted = false;
          await flushSiteBackup();
        }
      } finally {
        saving = null;
      }
    })();
    return saving;
  }
  async function saveOnce() {
    if (!ready) return;
    if (!PlainSettings.plugins || Object.keys(PlainSettings.plugins).length === 0) return;
    pendingSave = false;
    await withLock(async (locked2) => {
      if (locked2) {
        post({ t: "begin" });
        await waitOpenWriters();
      }
      try {
        await refreshFromStores();
        writeBootSnapshot();
        const wrote = [...dirty];
        dirty.clear();
        let plan;
        try {
          plan = planWrites(wrote);
        } catch (e3) {
          logger3.warn("设置序列化失败", e3);
          for (const p3 of wrote) dirty.add(p3);
          return;
        }
        const done = [], bases = /* @__PURE__ */ new Map();
        if (GM2.set) {
          for (const w4 of plan) {
            let job;
            try {
              job = writeOne(w4, wrote);
              if (job.r && typeof job.r.then === "function") await job.r;
            } catch (e3) {
              logger3.warn("写入设置失败", e3);
              for (const p3 of wrote) if (partsOfPath(p3).includes(w4.part)) dirty.add(p3);
              pendingSave = true;
              continue;
            }
            const c3 = job.commit();
            bases.set(c3.part, c3.prev);
            done.push(c3);
          }
        }
        if (done.length) {
          migrate = false;
          writeMirror(bases);
          post({ t: "done", parts: done.map((c3) => {
            const content = persistablePart(c3.part);
            return { part: c3.part, ver: c3.ver, body: content === void 0 ? null : serialize(content), deleted: c3.part !== META2 && content === void 0, parts: c3.part === META2 ? sortedParts() : void 0 };
          }) });
          armVerify();
        } else if (locked2) post({ t: "done", parts: [] });
        noteSiteBackup();
      } catch (e3) {
        if (locked2) post({ t: "done", parts: [] });
        throw e3;
      }
    });
    if (siteJson && !siteTimer) siteTimer = setTimeout(() => {
      flushSiteBackup();
    }, SITE_BACKUP_DELAY);
  }
  function flushSync() {
    if (!ready || !GM2.set) return;
    const wrote = [...dirty];
    dirty.clear();
    pendingSave = false;
    let plan;
    try {
      plan = planWrites(wrote);
    } catch {
      return;
    }
    const bases = /* @__PURE__ */ new Map(), done = [];
    for (const w4 of plan) {
      try {
        const job = writeOne(w4, wrote);
        if (job.r && typeof job.r.then === "function") job.r.catch(() => {
        });
        const c3 = job.commit();
        bases.set(c3.part, c3.prev);
        done.push(c3);
      } catch (e3) {
        logger3.warn("写入设置失败", e3);
      }
    }
    if (done.length) {
      writeMirror(bases);
      post({ t: "done", parts: done.map((c3) => {
        const content = persistablePart(c3.part);
        return { part: c3.part, ver: c3.ver, body: content === void 0 ? null : serialize(content), deleted: c3.part !== META2 && content === void 0, parts: c3.part === META2 ? sortedParts() : void 0 };
      }) });
    }
    noteSiteBackup();
    flushSiteBackup();
  }
  async function flushSiteBackup() {
    clearTimeout(siteTimer);
    siteTimer = 0;
    const pending3 = siteJson;
    siteJson = null;
    if (!pending3) return;
    try {
      await idbSet(SITE_STORAGE_KEY, pending3.json);
      lastSiteBody = pending3.body;
    } catch (e3) {
      logger3.debug("写入 IndexedDB 备份失败", e3);
    }
  }
  var debouncedSave = debounce(() => {
    saveNow();
  }, 100);
  var scheduleSave = Object.assign(() => {
    pendingSave = true;
    debouncedSave();
  }, { cancel: () => debouncedSave.cancel() });
  function installUnloadSave() {
    const flush2 = () => {
      if (!pendingSave && !siteJson && !dirty.size) return;
      scheduleSave.cancel();
      flushSync();
    };
    W3.addEventListener("beforeunload", flush2);
    W3.addEventListener("pagehide", flush2);
  }
  var watched = /* @__PURE__ */ new Set();
  function watchPart(part) {
    if (!syncInstalled || !GM2.addListener || watched.has(part)) return;
    watched.add(part);
    try {
      GM2.addListener(partKey(part), (_name, _old, value, remote) => {
        if (!remote) return;
        const r3 = parsePart(value);
        if (!r3) return;
        applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
      });
    } catch (e3) {
      logger3.debug("监听脚本管理器存储失败", e3);
    }
  }
  function catchUpPart(part) {
    const r3 = readPart(part);
    if (!r3 || typeof r3.then === "function") {
      if (r3) r3.then((x4) => {
        if (x4 && cmpVer(x4.ver, partVer.get(part) || noVer) > 0) applyRemotePart(part, x4.deleted ? void 0 : x4.content, x4.ver, { parts: x4.parts, deleted: x4.deleted });
      });
      return;
    }
    if (cmpVer(r3.ver, partVer.get(part) || noVer) > 0) applyRemotePart(part, r3.deleted ? void 0 : r3.content, r3.ver, { parts: r3.parts, deleted: r3.deleted });
  }
  var syncInstalled = false;
  function installCrossTabSync() {
    if (syncInstalled) return;
    syncInstalled = true;
    getChannel();
    for (const part of [META2, ...knownParts]) {
      watchPart(part);
      catchUpPart(part);
    }
    if (useSiteStorage()) {
      W3.addEventListener("storage", (e3) => {
        if (e3.key !== SITE_STORAGE_KEY || e3.newValue == null) return;
        applyMirror(readMirror());
      });
    }
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/net.js
  var CONNECT = typeof define_USPP_CONNECT_default !== "undefined" ? define_USPP_CONNECT_default : ["*"];
  var allowedHosts = () => CONNECT.slice();
  function hostAllowed(host2, list2 = CONNECT) {
    const hn2 = String(host2 || "").toLowerCase();
    if (!hn2) return false;
    const self = (() => {
      try {
        return W3.location.hostname.toLowerCase();
      } catch {
        return "";
      }
    })();
    if (hn2 === self) return true;
    return list2.some((raw2) => {
      const h4 = String(raw2).toLowerCase();
      return h4 === "*" || h4 === "self" && hn2 === self || hn2 === h4 || hn2.endsWith("." + h4);
    });
  }
  var blocked = [];
  var blockedRequests = () => blocked.slice();
  function denyReason(url, plugin, pluginHosts) {
    let u3, base;
    try {
      base = W3.location.href;
    } catch {
    }
    try {
      u3 = new URL(url, base);
    } catch {
      return `invalid URL: ${String(url).slice(0, 100)}`;
    }
    if (!/^https?:$/.test(u3.protocol)) return `only http(s) URLs are allowed (${u3.protocol})`;
    const host2 = u3.hostname;
    let why = null;
    if (!hostAllowed(host2)) why = `${host2} is not in this script's allowed hosts (${CONNECT.join(", ") || "none"})`;
    else if (plugin && pluginHosts && !hostAllowed(host2, pluginHosts)) why = `${host2} is not in ${plugin}'s declared hosts (${pluginHosts.join(", ") || "none"})`;
    if (why) {
      if (blocked.length >= 50) blocked.shift();
      blocked.push({ host: host2, plugin: plugin || null, at: (/* @__PURE__ */ new Date()).toISOString() });
    }
    return why;
  }
  function fetchExternalFor(plugin, hosts2) {
    const list2 = Array.isArray(hosts2) ? hosts2.map(String) : null;
    return (url, opts) => request(url, opts, plugin, list2);
  }
  function fetchExternal(url, opts) {
    return request(url, opts, null, null);
  }
  function request(url, { timeout = 3e4 } = {}, plugin, pluginHosts) {
    const why = denyReason(url, plugin, pluginHosts);
    if (why) return Promise.reject(new Error(`Request blocked: ${why}`));
    if (!GM2.xhr) return W3.fetch(url);
    return new Promise((resolve, reject) => {
      GM2.xhr({
        method: "GET",
        url,
        timeout,
        responseType: "text",
        onload: (r3) => {
          const headers = new Headers();
          for (const line of String(r3.responseHeaders || "").split(/\r?\n/)) {
            const i3 = line.indexOf(":");
            if (i3 > 0) {
              try {
                headers.append(line.slice(0, i3).trim(), line.slice(i3 + 1).trim());
              } catch {
              }
            }
          }
          const status = r3.status || 200;
          const body = status === 204 || status === 304 ? null : r3.responseText ?? r3.response ?? "";
          try {
            resolve(new Response(body, { status: status < 200 || status > 599 ? 200 : status, statusText: r3.statusText || "", headers }));
          } catch (e3) {
            reject(e3);
          }
        },
        onerror: () => reject(new Error("网络错误")),
        ontimeout: () => reject(new Error("请求超时")),
        onabort: () => reject(new Error("请求被中止"))
      });
    });
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/bridge.js
  var allowed = /* @__PURE__ */ new Map();
  var resolvers = /* @__PURE__ */ new Map();
  var pluginResolver = () => null;
  var facades = /* @__PURE__ */ new Map();
  var boundCache = /* @__PURE__ */ new WeakMap();
  var SELF_REF = /\$self\.([A-Za-z_$][\w$]*)/g;
  var pluginSelfKey = (name) => `plugin:${name}`;
  function allowSelfRefs(key, code) {
    if (typeof code !== "string") return;
    let set = allowed.get(key);
    for (const m3 of code.matchAll(SELF_REF)) {
      if (!set) allowed.set(key, set = /* @__PURE__ */ new Set());
      set.add(m3[1]);
    }
  }
  function setPluginResolver(fn2) {
    pluginResolver = typeof fn2 === "function" ? fn2 : () => null;
  }
  var pluginDead = () => false;
  function setPluginDeadCheck(fn2) {
    pluginDead = typeof fn2 === "function" ? fn2 : () => false;
  }
  var PASS = (a3) => a3;
  var deadHits = /* @__PURE__ */ new Map();
  var deadSelfHits = () => Object.fromEntries(deadHits);
  function setSelfTarget(key, getTarget) {
    resolvers.set(key, getTarget);
  }
  var invoke = (t4, fn2, a3) => fn2.apply(t4, a3);
  function setSelfInvoker(fn2) {
    invoke = typeof fn2 === "function" ? fn2 : (t4, f3, a3) => f3.apply(t4, a3);
  }
  var targetOf = (key) => key.startsWith("plugin:") ? pluginResolver(key.slice(7)) : resolvers.get(key)?.() ?? null;
  function bound(target2, fn2) {
    let byFn = boundCache.get(target2);
    if (!byFn) boundCache.set(target2, byFn = /* @__PURE__ */ new Map());
    let b3 = byFn.get(fn2);
    if (!b3) byFn.set(fn2, b3 = function(...a3) {
      return invoke(target2, fn2, a3);
    });
    return b3;
  }
  function selfFacade(key) {
    let f3 = facades.get(key);
    if (f3) return f3;
    f3 = new Proxy(Object.freeze(/* @__PURE__ */ Object.create(null)), {
      get(_3, prop) {
        if (typeof prop !== "string" || !allowed.get(key)?.has(prop)) return void 0;
        const t4 = targetOf(key);
        if (!t4) return void 0;
        const v3 = t4[prop];
        if (key.startsWith("plugin:") && pluginDead(t4)) {
          deadHits.set(t4.name, (deadHits.get(t4.name) || 0) + 1);
          const fb = t4.selfFallback && Object.prototype.hasOwnProperty.call(t4.selfFallback, prop) ? t4.selfFallback[prop] : void 0;
          if (typeof v3 === "function") return typeof fb === "function" ? fb : PASS;
          return fb;
        }
        return typeof v3 === "function" ? bound(t4, v3) : v3;
      },
      has(_3, prop) {
        return typeof prop === "string" && !!allowed.get(key)?.has(prop);
      },
      set() {
        return false;
      },
      defineProperty() {
        return false;
      },
      deleteProperty() {
        return false;
      },
      setPrototypeOf() {
        return false;
      }
    });
    facades.set(key, f3);
    return f3;
  }
  var bridge = /* @__PURE__ */ Object.create(null);
  Object.defineProperties(bridge, {
    scriptId: { value: SCRIPT_ID, enumerable: true },
    version: { value: VERSION, enumerable: true },
    // bridge.plugins[名字] -> 该插件的门面(补丁里 $self 展开成这个)
    plugins: { enumerable: true, value: new Proxy(Object.freeze(/* @__PURE__ */ Object.create(null)), { get: (_3, name) => typeof name === "string" ? selfFacade(pluginSelfKey(name)) : void 0, set: () => false, defineProperty: () => false }) },
    site: { enumerable: true, value: Object.freeze({ get settingsHost() {
      return selfFacade("settingsHost");
    } }) },
    // 编译用的临时槽:内联 <script> 把编译结果放进来,compile() 立刻取走
    [Symbol.for("uspp.ask-x.compiled")]: { value: /* @__PURE__ */ Object.create(null) }
  });
  function installBridge(W4, api) {
    if (false) Object.defineProperty(bridge, "api", { value: api });
    Object.preventExtensions(bridge);
    Object.defineProperty(W4, INSTANCE_KEY, { value: bridge, writable: false, configurable: true, enumerable: false });
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/patches.js
  var logger4 = new Logger("Patcher", "#c4b5fd");
  var IDENT = "(?:[A-Za-z_$][\\w$]*)";
  function expandIdent(source) {
    let out = "";
    for (let i3 = 0; i3 < source.length; i3++) {
      const c3 = source[i3];
      if (c3 === "\\") {
        const n2 = source[i3 + 1];
        if (n2 === "i") out += IDENT;
        else out += c3 + (n2 ?? "");
        i3++;
      } else out += c3;
    }
    return out;
  }
  function canonicalizeRegex(re) {
    if (!(re instanceof RegExp)) return re;
    if (re.$$uspp_ask_x_Canonical) return re;
    const expanded = new RegExp(expandIdent(re.source), re.flags);
    const original = re.toString();
    Object.defineProperty(expanded, "toString", { value: () => original, configurable: true });
    Object.defineProperty(expanded, "$$uspp_ask_x_Canonical", { value: true });
    return expanded;
  }
  function canonicalizeFind(find2) {
    if (Array.isArray(find2)) return find2.map(canonicalizeRegex);
    return canonicalizeRegex(find2);
  }
  function matchesOne(code, f3) {
    if (typeof f3 === "string") return code.includes(f3);
    if (f3 instanceof RegExp) {
      f3.lastIndex = 0;
      return f3.test(code);
    }
    return false;
  }
  function matchesFind(code, find2) {
    if (Array.isArray(find2)) return find2.length > 0 && find2.every((f3) => matchesOne(code, f3));
    return matchesOne(code, find2);
  }
  var describeFind = (find2) => Array.isArray(find2) ? find2.map(String).join(" & ") : String(find2);
  var selfExpr = (name) => `${INSTANCE_EXPR}.plugins[${JSON.stringify(name)}]`;
  var pluginSelf = (name) => ({ key: pluginSelfKey(name), expr: selfExpr(name) });
  function canonicalizeReplacement(r3, pluginName, self = pluginSelf(pluginName)) {
    const match = canonicalizeRegex(r3.match);
    let replace = r3.replace;
    if (typeof replace === "string") {
      if (false) {
        const refs = [...replace.matchAll(/\$(\d+)/g)].map((m3) => +m3[1]);
        const max = refs.length ? Math.max(...refs) : 0;
        if (max > countGroups(match)) logger4.warn(`${pluginName}: 替换引用了 $${max},但 match 只有 ${countGroups(match)} 个捕获组`, String(match));
      }
      allowSelfRefs(self.key, replace);
      replace = replace.replaceAll("$self", self.expr);
    } else if (typeof replace === "function") {
      const fn2 = replace;
      replace = (...args) => {
        const out = String(fn2(...args));
        allowSelfRefs(self.key, out);
        return out.replaceAll("$self", self.expr);
      };
    }
    return { ...r3, match, replace };
  }
  var seq2 = 0;
  function canonicalizePatch(patch, pluginName, checkOnly = false, self) {
    const reps = Array.isArray(patch.replacement) ? patch.replacement : patch.replacement ? [patch.replacement] : [];
    return {
      id: ++seq2,
      plugin: pluginName,
      find: canonicalizeFind(patch.find),
      rawFind: patch.find,
      replacement: reps.map((r3) => canonicalizeReplacement(r3, pluginName, self)),
      all: !!patch.all,
      group: !!patch.group,
      noWarn: !!patch.noWarn,
      predicate: patch.predicate,
      checkOnly,
      consumed: false
    };
  }
  function runPredicate(pred, label3) {
    if (typeof pred !== "function") return true;
    try {
      return !!pred();
    } catch (e3) {
      logger4.error(`${label3} 的 predicate 抛出异常`, e3);
      return false;
    }
  }
  function requiredLiteral(re) {
    if (!(re instanceof RegExp) || re.flags.includes("i")) return null;
    const src = re.source;
    let best = "", run = "", depth = 0;
    const flush2 = () => {
      if (run.length > best.length) best = run;
      run = "";
    };
    for (let i3 = 0; i3 < src.length; i3++) {
      const c3 = src[i3];
      if (c3 === "\\") {
        const n2 = src[i3 + 1];
        i3++;
        if (n2 === void 0) break;
        if (depth === 0 && /[^\w]/.test(n2)) {
          if ("?*{".includes(src[i3 + 1])) flush2();
          else run += n2;
        } else {
          if (depth === 0) flush2();
          const skip2 = { x: /^[0-9a-fA-F]{0,2}/, u: /^(\{[^}]*\}|[0-9a-fA-F]{0,4})/, c: /^[A-Za-z]?/, k: /^<[^>]*>/, p: /^\{[^}]*\}/, P: /^\{[^}]*\}/ }[n2] ?? (/\d/.test(n2) ? /^\d*/ : null);
          if (skip2) i3 += skip2.exec(src.slice(i3 + 1))[0].length;
        }
        continue;
      }
      if (c3 === "[") {
        flush2();
        for (i3++; i3 < src.length && src[i3] !== "]"; i3++) if (src[i3] === "\\") i3++;
        continue;
      }
      if (c3 === "(") {
        if (depth === 0) flush2();
        depth++;
        continue;
      }
      if (c3 === ")") {
        depth = Math.max(0, depth - 1);
        continue;
      }
      if (depth > 0) continue;
      if (c3 === "|") return null;
      if (c3 === "?" || c3 === "*" || c3 === "{") {
        run = run.slice(0, -1);
        flush2();
        if (c3 === "{") {
          while (i3 < src.length && src[i3] !== "}") i3++;
        }
        continue;
      }
      if (c3 === "+") {
        flush2();
        continue;
      }
      if (c3 === "." || c3 === "^" || c3 === "$") {
        flush2();
        continue;
      }
      run += c3;
    }
    flush2();
    return best.length >= 3 ? best : null;
  }
  function literalOfFind(find2) {
    const one = (f3) => typeof f3 === "string" ? f3.length ? f3 : null : requiredLiteral(f3);
    if (!Array.isArray(find2)) return one(find2);
    let best = null;
    for (const f3 of find2) {
      const l3 = one(f3);
      if (l3 && (!best || l3.length > best.length)) best = l3;
    }
    return best;
  }
  var escapeRe2 = (s3) => s3.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var prefilters = /* @__PURE__ */ new WeakMap();
  function prefilterOf(patchList) {
    let pf = prefilters.get(patchList);
    if (pf && pf.length === patchList.length) return pf;
    const members = /* @__PURE__ */ new Set(), lits = /* @__PURE__ */ new Set();
    for (const p3 of patchList) {
      const lit = literalOfFind(p3.find);
      if (!lit) continue;
      members.add(p3);
      lits.add(lit);
    }
    pf = { length: patchList.length, members, re: lits.size ? new RegExp([...lits].map(escapeRe2).join("|")) : null };
    prefilters.set(patchList, pf);
    return pf;
  }
  function applyPatches(moduleId, source, patchList, stats2) {
    let code = source;
    const appliedPlugins = /* @__PURE__ */ new Set();
    const results = [];
    const mismatches = [];
    const pf = prefilterOf(patchList);
    const skipMembers = !!pf.re && !pf.re.test(source);
    for (const p3 of patchList) {
      if (p3.consumed) continue;
      if (skipMembers && code === source && pf.members.has(p3)) continue;
      if (!runPredicate(p3.predicate, p3.plugin)) continue;
      let hit;
      const t0 = false ? now() : 0;
      try {
        hit = matchesFind(code, p3.find);
      } catch (e3) {
        logger4.error(`${p3.plugin}: find 出错`, e3);
        continue;
      }
      if (false) p3.ms = (p3.ms || 0) + (now() - t0);
      if (!hit) continue;
      if (!p3.all) p3.consumed = true;
      if (p3.checkOnly) {
        for (const r3 of p3.replacement) {
          if (!matchesOne(code, r3.match)) mismatches.push({ plugin: p3.plugin, find: describeFind(p3.rawFind), match: String(r3.match), moduleId });
        }
        continue;
      }
      const before = code;
      const statuses = [];
      let failed2 = false;
      for (const r3 of p3.replacement) {
        if (!runPredicate(r3.predicate, p3.plugin)) {
          statuses.push({ match: String(r3.match), status: "skipped" });
          continue;
        }
        try {
          if (r3.match instanceof RegExp) r3.match.lastIndex = 0;
          const next = code.replace(r3.match, r3.replace);
          if (next === code) {
            statuses.push({ match: String(r3.match), status: "noEffect" });
            stats2.noEffect++;
            failed2 = true;
            if (!p3.noWarn && !r3.noWarn) logger4.warn(`${p3.plugin}: 替换无效果(模块 ${moduleId})`, describeFind(p3.rawFind), String(r3.match));
          } else {
            code = next;
            statuses.push({ match: String(r3.match), status: "applied" });
          }
        } catch (e3) {
          statuses.push({ match: String(r3.match), status: "error", error: String(e3) });
          stats2.errors++;
          failed2 = true;
          logger4.error(`${p3.plugin}: 替换出错(模块 ${moduleId})`, describeFind(p3.rawFind), e3);
        }
      }
      if (p3.group && failed2) {
        code = before;
        for (const s3 of statuses) if (s3.status === "applied" || s3.status === "noEffect") s3.status = "reverted";
        if (!p3.noWarn) logger4.warn(`${p3.plugin}: 成组补丁未全部生效,已撤销(模块 ${moduleId})`, describeFind(p3.rawFind));
      }
      const appliedCount = statuses.filter((s3) => s3.status === "applied").length;
      if (appliedCount) appliedPlugins.add(p3.plugin);
      results.push({ plugin: p3.plugin, find: describeFind(p3.rawFind), moduleId, replacements: statuses });
    }
    return { code, applied: [...appliedPlugins], results, mismatches };
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/turbopack.js
  var logger5 = new Logger("Turbopack", "#93c5fd");
  var fnToString = Function.prototype.toString;
  var META3 = Symbol.for("uspp.ask-x.factory");
  var patches = [];
  var patchResults = [];
  var patchStats = { applied: 0, bypassed: 0, noEffect: 0, errors: 0, runtimeFallbacks: 0, patchedModules: /* @__PURE__ */ new Set(), injectionFallbacks: /* @__PURE__ */ new Set() };
  var checkOnlyMismatches = [];
  var moduleCache = /* @__PURE__ */ new Map();
  var factories = /* @__PURE__ */ new Map();
  var chunkPaths = /* @__PURE__ */ new Set();
  var wrapperOf = /* @__PURE__ */ new WeakMap();
  var wrappers = /* @__PURE__ */ new WeakSet();
  var metaById = /* @__PURE__ */ new Map();
  var loadListeners = /* @__PURE__ */ new Set();
  var cacheVersion = 0;
  var getCacheVersion = () => cacheVersion;
  var resetVersion = 0;
  var getResetVersion = () => resetVersion;
  var runtime = { registry: null, cache: null, ctx: null };
  var hasOwnToString = (f3) => {
    try {
      return Object.prototype.hasOwnProperty.call(f3, "toString");
    } catch {
      return false;
    }
  };
  function isForeignWrapper(f3) {
    try {
      if (!Object.prototype.hasOwnProperty.call(f3, "toString")) return false;
      return fnToString.call(f3) !== String(f3.toString());
    } catch {
      return false;
    }
  }
  var lostListeners = /* @__PURE__ */ new Set();
  var lostModules = /* @__PURE__ */ new Set();
  var onPatchLost = (cb) => {
    lostListeners.add(cb);
    for (const id of lostModules) safeLost(cb, id);
    return () => lostListeners.delete(cb);
  };
  function onPatchBypassed(pluginName, cb) {
    return onPatchLost((id, _plugins, results) => {
      const mine = results.filter((r3) => r3.plugin === pluginName);
      if (mine.length) cb(mine, id);
    });
  }
  function safeLost(cb, id) {
    if (diag.noFallback) {
      trace("fallback.suppressed", String(id));
      return;
    }
    const meta = metaById.get(id);
    try {
      cb(id, meta ? meta.plugins.slice() : [], meta ? meta.results.filter((r3) => r3.replacements.some((x4) => x4.status === "bypassed")) : []);
    } catch (e3) {
      logger5.error("补丁失效监听者出错", e3);
    }
  }
  var appliedEntries = (meta) => meta.results.flatMap((r3) => r3.replacements.filter((x4) => x4.status === "applied"));
  function markRan(meta) {
    if (meta.ranPatched) return;
    meta.ranPatched = true;
    patchStats.applied += appliedEntries(meta).length;
  }
  function markLost(id, why) {
    if (lostModules.has(id)) return;
    lostModules.add(id);
    const meta = metaById.get(id);
    if (meta) {
      const entries3 = appliedEntries(meta);
      for (const e3 of entries3) {
        e3.status = "bypassed";
        e3.reason = why;
      }
      patchStats.bypassed += entries3.length;
    }
    logger5.warn(`模块 ${id} 的补丁没有生效(${why}),相关插件改用运行时兜底:${meta ? meta.plugins.join(", ") : ""}`);
    trace("patch.lost", { id, why, plugins: meta ? meta.plugins : [] });
    for (const cb of [...lostListeners]) safeLost(cb, id);
  }
  function registerInjectionFallback(pluginName, detail) {
    if (patchStats.injectionFallbacks.has(pluginName)) return;
    patchStats.injectionFallbacks.add(pluginName);
    trace("fallback.enabled", { plugin: pluginName, detail });
    logger5.info(`${pluginName} 的补丁被绕过,已启用运行时兜底${detail ? `(${detail})` : ""}`);
  }
  function checkLostPatches() {
    const c3 = runtime.cache;
    if (!c3) return;
    for (const [id, meta] of metaById) {
      if (meta.ranPatched || lostModules.has(id)) continue;
      const m0 = c3[id];
      if (!(m0 && m0.exports != null)) continue;
      meta.resolve?.();
      if (!meta.patched) continue;
      const m3 = c3[id];
      if (m3 && m3.exports != null && !meta.executing) markLost(id, "被其他脚本的包装绕过");
    }
  }
  var registeredKeys = /* @__PURE__ */ new Set();
  function addPatch(patch, pluginName, { checkOnly = false, key, self } = {}) {
    if (key) {
      if (registeredKeys.has(key)) return null;
      registeredKeys.add(key);
    }
    if (!runPredicate(patch.predicate, pluginName)) return null;
    const p3 = canonicalizePatch(patch, pluginName, checkOnly, self);
    patches.push(p3);
    if (replacedByOther || yieldedTo) queueMicrotask(bypassPending);
    return p3;
  }
  function onModuleLoad(cb) {
    loadListeners.add(cb);
    return () => loadListeners.delete(cb);
  }
  function registerExports(id, exports) {
    if (exports == null) return;
    applyInjections(id, exports);
    if (moduleCache.has(id)) resetVersion++;
    moduleCache.set(id, exports);
    cacheVersion++;
    for (const cb of [...loadListeners]) {
      try {
        cb(exports, id);
      } catch (e3) {
        logger5.error("模块加载监听者出错", e3);
      }
    }
  }
  function rescanRuntimeCache() {
    const c3 = runtime.cache;
    if (!c3) return 0;
    const fresh = [];
    for (const id of Object.keys(c3)) {
      const key = isNaN(+id) ? id : +id;
      if (moduleCache.has(key)) continue;
      const m3 = c3[id];
      if (m3 && !m3.error && m3.exports != null) {
        applyInjections(key, m3.exports);
        moduleCache.set(key, m3.exports);
        fresh.push([key, m3.exports]);
      }
    }
    if (fresh.length) cacheVersion++;
    for (const [key, exports] of fresh) {
      for (const cb of [...loadListeners]) {
        try {
          cb(exports, key);
        } catch (e3) {
          logger5.error("模块加载监听者出错", e3);
        }
      }
    }
    return fresh.length;
  }
  var lastRuntimeCount = -1;
  function syncRuntimeCache() {
    const c3 = runtime.cache;
    if (!c3) return 0;
    let n2;
    try {
      n2 = Object.keys(c3).length;
    } catch {
      return 0;
    }
    if (n2 === lastRuntimeCount) return 0;
    lastRuntimeCount = n2;
    return rescanRuntimeCache();
  }
  var injections = [];
  function sourceOf2(id) {
    const f3 = factories.get(id) ?? factories.get(+id) ?? runtime.registry?.get?.(id) ?? runtime.registry?.get?.(+id);
    if (typeof f3 !== "function") return null;
    try {
      const o3 = f3[META3]?.original ?? f3;
      return isForeignWrapper(o3) ? String(o3.toString()) : fnToString.call(o3);
    } catch {
      return null;
    }
  }
  function applyInjection(inj, id, exports) {
    if (inj.removed || inj.targets.has(exports)) return false;
    let added = false;
    for (const [name, get] of Object.entries(inj.exports)) {
      if (name in exports) {
        if (!inj.warned) {
          inj.warned = true;
          logger5.warn(`injectExports:模块 ${id} 已有导出 ${name},不覆盖`);
        }
        continue;
      }
      try {
        Object.defineProperty(exports, name, { get: () => get(exports), enumerable: true, configurable: true });
        inj.added.push([exports, name]);
        added = true;
      } catch (e3) {
        logger5.warn(`injectExports:模块 ${id} 的导出对象不能追加属性`, e3);
      }
    }
    inj.targets.add(exports);
    if (added) inj.modules.add(id);
    return added;
  }
  function applyInjections(id, exports) {
    if (!injections.length || exports == null || typeof exports !== "object" && typeof exports !== "function") return;
    let src;
    for (const inj of injections) {
      if (inj.removed) continue;
      src ??= sourceOf2(id) ?? "";
      if (src && matchesFind(src, inj.find)) applyInjection(inj, id, exports);
    }
  }
  function injectExports(find2, exports) {
    const inj = { find: canonicalizeFind(find2), exports: exports || {}, targets: /* @__PURE__ */ new WeakSet(), added: [], modules: /* @__PURE__ */ new Set(), removed: false, warned: false };
    injections.push(inj);
    let changed = false;
    for (const [id] of findInRegistry((src) => matchesFind(src, inj.find))) {
      const ex = moduleCache.get(id) ?? (runtime.cache && runtime.cache[id] && !runtime.cache[id].error ? runtime.cache[id].exports : null);
      if (ex != null && applyInjection(inj, id, ex)) changed = true;
    }
    if (changed) {
      cacheVersion++;
      resetVersion++;
    }
    const undo = () => {
      if (inj.removed) return;
      inj.removed = true;
      for (const [ex, name] of inj.added) {
        try {
          delete ex[name];
        } catch {
        }
      }
      injections.splice(injections.indexOf(inj), 1);
      cacheVersion++;
      resetVersion++;
    };
    undo.modules = inj.modules;
    return undo;
  }
  var COMPILED = Symbol.for("uspp.ask-x.compiled");
  function getNonce() {
    const s3 = document.querySelector("script[nonce]");
    return s3 ? s3.nonce || s3.getAttribute("nonce") || "" : "";
  }
  function compile2(id, code, kind2 = "turbopack") {
    const sourceURL = `
//# sourceURL=uspp:///${kind2}/module-${String(id).replace(/[^\w.-]/g, "_")}.js`;
    const ns = W3[INSTANCE_KEY];
    try {
      if (ns && document.documentElement) {
        const bag = ns[COMPILED];
        if (!bag) throw new Error("页面桥上没有编译槽");
        const key = "m" + String(id).replace(/[^\w]/g, "_");
        delete bag[key];
        const el2 = document.createElement("script");
        const nonce = getNonce();
        if (nonce) el2.nonce = nonce;
        el2.textContent = `${INSTANCE_EXPR}[Symbol.for("uspp.ask-x.compiled")][${JSON.stringify(key)}]=(${code}
);${sourceURL}`;
        (document.head || document.documentElement).appendChild(el2);
        el2.remove();
        const fn2 = bag[key];
        delete bag[key];
        if (typeof fn2 === "function") return fn2;
      }
    } catch (e3) {
      logger5.debug("内联 script 编译失败,改用 Function", e3);
    }
    const F4 = W3.Function || Function;
    return new F4(`return (${code}
);${sourceURL}`)();
  }
  function captureRuntime(ctx2) {
    if (runtime.registry || !ctx2 || typeof ctx2 !== "object") return;
    try {
      const proto = Object.getPrototypeOf(ctx2);
      const reg = proto && proto.M;
      const cache2 = proto && proto.c;
      if (!(reg instanceof W3.Map || reg instanceof Map) || !cache2 || typeof cache2 !== "object") return;
      runtime.registry = reg;
      runtime.cache = cache2;
      runtime.ctx = ctx2;
      trace("runtime.captured", { registry: reg.size, cache: Object.keys(cache2).length });
      if (diag.noRegistry) trace("registry.skipped");
      else hookRegistry(reg);
      rescanRuntimeCache();
    } catch (e3) {
      logger5.error("获取运行时注册表失败", e3);
    }
  }
  var nativeMapSet = Map.prototype.set;
  var seenModule = (id) => metaById.has(id) || metaById.has(String(id)) || metaById.has(+id);
  function hookRegistry(reg) {
    const prevSet = reg.set;
    for (const [id, f3] of reg) {
      if (typeof f3 !== "function" || wrappers.has(f3) || seenModule(id)) continue;
      if (runtime.cache && runtime.cache[id]) {
        if (!factories.has(id)) factories.set(id, f3);
        continue;
      }
      try {
        nativeMapSet.call(reg, id, wrapFactory(id, f3));
        trace("registry.rewrap", id);
      } catch {
      }
    }
    trace("registry.hooked", { size: reg.size });
    reg.set = function(id, f3) {
      count("registry.set");
      if (typeof f3 === "function" && !wrappers.has(f3) && !seenModule(id)) {
        f3 = wrapFactory(id, f3);
        trace("registry.wrapOnSet", id);
      }
      return prevSet.call(this, id, f3);
    };
  }
  var TURBOPACK_ADAPTER = {
    kind: "turbopack",
    capture: (a3) => captureRuntime(a3[0]),
    exportsOf: (a3) => a3[1] && a3[1].exports,
    fresh: (self, original, a3) => runOriginalFresh(self, original, a3[0], a3[1], a3[2], a3)
  };
  function wrapFactory(id, original, adapter = TURBOPACK_ADAPTER) {
    if (wrappers.has(original)) return original;
    const existing = wrapperOf.get(original);
    if (existing) return existing;
    if (!factories.has(id)) factories.set(id, original);
    const lazy = hasOwnToString(original);
    let foreign = false;
    let source = null;
    let resolved = false;
    trace("factory.wrap", { id, lazy });
    const meta = { id, original, patched: false, plugins: [], results: [], code: null, compiled: null, compileFailed: false, deferred: false, ranPatched: false, executing: false };
    const resolve = () => {
      if (resolved) return;
      resolved = true;
      try {
        if (lazy) {
          const own = String(original.toString());
          foreign = own !== fnToString.call(original);
          source = own;
        } else source = fnToString.call(original);
      } catch {
      }
      if (!source) return;
      if (adapter.normalize) source = adapter.normalize(source);
      const res = applyPatches(id, source, patches, patchStats);
      if (res.results.length) patchResults.push(...res.results);
      if (res.mismatches.length) checkOnlyMismatches.push(...res.mismatches);
      if (res.code !== source) {
        meta.patched = true;
        meta.results = res.results;
        meta.plugins = res.applied;
        meta.code = res.code;
        patchStats.patchedModules.add(id);
        meta.deferred = foreign;
      }
    };
    meta.resolve = resolve;
    if (!lazy) resolve();
    const wrapper = function(a0, a1, a22) {
      adapter.capture(arguments);
      resolve();
      trace("factory.run", { id, patched: meta.patched, deferred: meta.deferred });
      let fn2 = original;
      if (meta.patched && meta.deferred) {
        markLost(id, "内层是其他脚本的包装");
      } else if (meta.patched && !meta.compileFailed) {
        if (!meta.compiled) {
          try {
            meta.compiled = compile2(id, meta.code, adapter.kind);
          } catch (e3) {
            meta.compileFailed = true;
            patchStats.errors++;
            logger5.error(`模块 ${id} 补丁后编译失败,改用原始代码(${meta.plugins.join(", ")})`, e3);
          }
        }
        if (meta.compiled) fn2 = meta.compiled;
        else markLost(id, "编译失败");
      }
      let ret;
      meta.executing = true;
      try {
        ret = fn2.apply(this, arguments);
        if (fn2 !== original) markRan(meta);
      } catch (e3) {
        if (fn2 === original) throw e3;
        meta.ranPatched = false;
        markLost(id, "运行出错");
        patchStats.runtimeFallbacks++;
        logger5.error(`模块 ${id} 补丁后运行出错,改用原始代码重新执行(${meta.plugins.join(", ")})`, e3);
        ret = adapter.fresh(this, original, arguments);
      } finally {
        meta.executing = false;
      }
      try {
        registerExports(id, adapter.exportsOf(arguments));
      } catch (e3) {
        logger5.error(e3);
      }
      return ret;
    };
    Object.defineProperty(wrapper, "toString", { value: () => {
      resolve();
      return source != null ? source : fnToString.call(original);
    }, configurable: true, writable: true });
    Object.defineProperty(wrapper, "name", { value: original.name, configurable: true });
    Object.defineProperty(wrapper, META3, { value: meta });
    wrappers.add(wrapper);
    wrapperOf.set(original, wrapper);
    if (!metaById.has(id)) metaById.set(id, meta);
    return wrapper;
  }
  function runOriginalFresh(self, original, ctx2, mod, exp, args) {
    try {
      if (mod && ctx2 && typeof ctx2 === "object") {
        const fresh = {};
        mod.exports = fresh;
        mod.namespaceObject = void 0;
        mod.error = void 0;
        const Ctor = Object.getPrototypeOf(ctx2).constructor;
        const freshCtx = new Ctor(mod, fresh);
        return original.call(self, freshCtx, mod, fresh);
      }
    } catch (e3) {
      if (!(e3 instanceof TypeError)) throw e3;
    }
    return original.apply(self, args);
  }
  function getPatchedCode(id) {
    const meta = metaById.get(id) ?? metaById.get(+id) ?? metaById.get(String(id));
    meta?.resolve?.();
    return meta && meta.patched ? meta.code : null;
  }
  function chunkName(head2) {
    try {
      if (typeof head2 === "string") return head2;
      if (head2 && typeof head2.getAttribute === "function") return head2.getAttribute("src") || "";
      if (head2 && typeof head2.src === "string") return head2.src;
    } catch {
    }
    return "";
  }
  var seenChunks = /* @__PURE__ */ new WeakSet();
  function handleChunk(chunk) {
    if (!Array.isArray(chunk) || seenChunks.has(chunk)) return;
    seenChunks.add(chunk);
    const name = chunkName(chunk[0]);
    if (name) chunkPaths.add(name);
    trace("chunk", { name, length: chunk.length });
    let ids2 = [];
    for (let i3 = 1; i3 < chunk.length; i3++) {
      const v3 = chunk[i3];
      if (typeof v3 === "function") {
        if (ids2.length) {
          if (diag.noOwnWrap || diag.noForeignWrap && hasOwnToString(v3)) {
            if (!factories.has(ids2[0])) factories.set(ids2[0], v3);
            trace("factory.foreignLeft", ids2[0]);
          } else {
            try {
              chunk[i3] = wrapFactory(ids2[0], v3);
            } catch (e3) {
              logger5.error("包装工厂失败", e3);
            }
          }
        }
        ids2 = [];
      } else if (typeof v3 === "number" || typeof v3 === "string") {
        ids2.push(v3);
      } else {
        ids2 = [];
      }
    }
  }
  var instrumented = /* @__PURE__ */ new WeakSet();
  var pushWrapperOf = /* @__PURE__ */ new WeakMap();
  var chainedPushOf = /* @__PURE__ */ new WeakMap();
  var pushCalls = 0;
  var isNativePush = (f3) => {
    try {
      return f3 === Array.prototype.push || f3 === W3.Array?.prototype?.push;
    } catch {
      return false;
    }
  };
  var probed = 0;
  function instrument(value, { existing = false } = {}) {
    if (!value || typeof value !== "object" && typeof value !== "function" || instrumented.has(value)) return value;
    const origPush = value.push;
    const after = diag.pushAfter || existing && Array.isArray(value) && typeof origPush === "function" && !isNativePush(origPush);
    if (after) trace("push.after", { existing, array: Array.isArray(value) });
    if (Array.isArray(value)) {
      for (const c3 of value) handleChunk(c3);
    }
    if (typeof origPush === "function") {
      const mine = function(...chunks) {
        pushCalls++;
        count("push");
        try {
          const outer = value.push;
          if (outer !== mine) chainedPushOf.set(value, outer);
        } catch {
        }
        if (diag.noRead) return origPush.apply(this, chunks);
        if (diag.probeChunks && probed < 5) {
          probed++;
          const desc = (c3) => {
            try {
              return [0, 1, 2].map((i3) => {
                const d3 = Object.getOwnPropertyDescriptor(c3, i3);
                return d3 ? "get" in d3 ? "get" : typeof d3.value : "none";
              });
            } catch (e3) {
              return "err:" + e3.message;
            }
          };
          trace("chunk.probe", { phase: Array.isArray(value) ? "array" : "runtime", after, n: chunks.length, isArray: chunks.map((c3) => Array.isArray(c3)), desc: chunks.map(desc), protoNative: chunks.map((c3) => {
            try {
              return Object.getPrototypeOf(c3) === Array.prototype;
            } catch {
              return null;
            }
          }) });
        }
        if (after) {
          const r3 = origPush.apply(this, chunks);
          for (const c3 of chunks) {
            try {
              handleChunk(c3);
            } catch (e3) {
              logger5.error("处理分块失败", e3);
            }
          }
          return r3;
        }
        for (const c3 of chunks) {
          try {
            handleChunk(c3);
          } catch (e3) {
            logger5.error("处理分块失败", e3);
          }
        }
        return origPush.apply(this, chunks);
      };
      try {
        value.push = mine;
      } catch (e3) {
        logger5.warn("无法包装 TURBOPACK.push", e3);
      }
      if (value.push === mine) pushWrapperOf.set(value, mine);
    }
    instrumented.add(value);
    return value;
  }
  var installed = false;
  var ourGetter = null;
  var yieldedTo = null;
  function installInterceptor() {
    if (installed) return;
    installed = true;
    const desc = Object.getOwnPropertyDescriptor(W3, "TURBOPACK");
    const pre = desc && ("get" in desc || "set" in desc) ? "TURBOPACK 已是别的脚本装的访问器" : desc && Array.isArray(desc.value) && typeof desc.value.push === "function" && !isNativePush(desc.value.push) ? "TURBOPACK.push 已被别的脚本换过" : null;
    if (pre && !diag.coexistActive) {
      yieldedTo = pre;
      trace("turbopack.yield", pre);
      logger5.info(`${pre},本脚本不再挂接,以免改变对方的行为;依赖补丁的功能改用渲染兜底或停用`);
      setTimeout(() => {
        bypassPending();
        notifyInactive();
      }, 0);
      return;
    }
    let current4;
    let chainGet = null, chainSet = null;
    if (desc && ("get" in desc || "set" in desc)) {
      chainGet = desc.get;
      chainSet = desc.set;
      try {
        instrument(chainGet ? chainGet.call(W3) : void 0, { existing: true });
      } catch (e3) {
        logger5.warn(e3);
      }
    } else if (desc) {
      current4 = instrument(desc.value, { existing: true });
    }
    if (diag.noSet) {
      try {
        instrument(W3.TURBOPACK, { existing: true });
      } catch {
      }
      trace("turbopack.install", { existing: desc ? "get" in desc || "set" in desc ? "accessor" : "value" : "none", noSet: true });
      return;
    }
    if (desc && !desc.configurable) {
      logger5.warn("TURBOPACK 不可配置,只能包装其 push");
      try {
        instrument(W3.TURBOPACK, { existing: true });
      } catch {
      }
      return;
    }
    Object.defineProperty(W3, "TURBOPACK", {
      configurable: true,
      enumerable: desc ? desc.enumerable : true,
      get: ourGetter = function() {
        count("turbopack.get");
        if (chainGet) {
          const v3 = chainGet.call(this);
          return instrument(v3, { existing: true });
        }
        return current4;
      },
      set: function(v3) {
        trace("turbopack.set", Array.isArray(v3) ? "array" : typeof v3);
        v3 = instrument(v3);
        if (chainSet) chainSet.call(this, v3);
        else if (!chainGet) current4 = v3;
      }
    });
    logger5.debug("已安装打包器拦截");
    trace("turbopack.install", { existing: desc ? "get" in desc || "set" in desc ? "accessor" : "value" : "none" });
  }
  function findInRegistry(test2) {
    const out = [];
    const seen2 = /* @__PURE__ */ new Set();
    const consider = (id, f3) => {
      if (seen2.has(id) || typeof f3 !== "function") return;
      seen2.add(id);
      let src;
      try {
        const o3 = f3[META3]?.original ?? f3;
        src = isForeignWrapper(o3) ? String(o3.toString()) : fnToString.call(o3);
      } catch {
        return;
      }
      if (test2(src, id)) out.push([id, f3]);
    };
    const reg = runtime.registry;
    if (reg instanceof Map || reg instanceof W3.Map) for (const [id, f3] of reg) consider(id, f3);
    else if (reg && typeof reg === "object") for (const id of Object.keys(reg)) consider(isNaN(+id) ? id : +id, reg[id]);
    for (const [id, f3] of factories) consider(id, f3);
    return out;
  }
  function buildReport() {
    const orphaned = [], pending3 = [];
    for (const p3 of patches) {
      if (p3.consumed || p3.all || p3.checkOnly) continue;
      const pend = findInRegistry((src) => {
        try {
          return matchesFind(src, p3.find);
        } catch {
          return false;
        }
      });
      const entry = `${p3.plugin}: ${describeFind(p3.rawFind)}`;
      if (pend.length) pending3.push(entry);
      else if (!p3.noWarn) orphaned.push(entry);
    }
    return { orphaned, pending: pending3 };
  }
  function patchReport() {
    const { orphaned, pending: pending3 } = buildReport();
    return {
      stats: { ...patchStats, patchedModules: [...patchStats.patchedModules], injectionFallbacks: [...patchStats.injectionFallbacks], takenOver: replacedByOther, yielded: !!yieldedTo },
      results: patchResults.slice(),
      orphaned,
      pending: pending3,
      // 已停用插件的补丁只校验不应用(开发构建):find 命中了但 match 失配的
      validateMisses: checkOnlyMismatches.slice(),
      ...false ? { timings: patchTimings() } : {}
    };
  }
  function logHealthReport() {
    const { orphaned } = buildReport();
    if (replacedByOther || yieldedTo) {
      logger5.info(`补丁统计:${yieldedTo ? "TURBOPACK 让给了先装的脚本" : "TURBOPACK 已被其他脚本接管"},${patchStats.bypassed} 条补丁记为 bypassed,依赖它的功能改用渲染兜底或停用`);
      return { siteChanged: false };
    }
    if (orphaned.length) logger5.warn(`以下补丁找不到对应模块(孤儿):
${orphaned.join("\n")}`);
    const noEffect = patchResults.some((r3) => r3.replacements.some((s3) => s3.status === "noEffect"));
    const siteChanged = patchStats.applied === 0 && (orphaned.length > 0 || noEffect);
    if (siteChanged) logger5.warn("本次没有任何补丁生效,站点构建很可能已变化");
    if (false) {
      logger5.warn("已禁用插件中失配的补丁:", checkOnlyMismatches);
    }
    if (false) {
      const slow = patchTimings().filter((t4) => t4.ms >= 5).slice(0, 5);
      if (slow.length) logger5.debug(`最慢的 find:${slow.map((t4) => `${t4.plugin} ${t4.ms}ms`).join(",")}`);
    }
    logger5.info(`补丁统计:applied ${patchStats.applied},bypassed ${patchStats.bypassed},noEffect ${patchStats.noEffect},errors ${patchStats.errors},运行时回退 ${patchStats.runtimeFallbacks},被补丁模块 ${patchStats.patchedModules.size}`);
    return { siteChanged };
  }
  var lostCheckTimer = 0;
  onModuleLoad(() => {
    if (lostCheckTimer) return;
    lostCheckTimer = setTimeout(() => {
      lostCheckTimer = 0;
      checkLostPatches();
    }, 300);
  });
  var replacedByOther = false;
  var takeoverListeners = /* @__PURE__ */ new Set();
  function onTakeover(cb) {
    if (replacedByOther || yieldedTo && inactiveNotified) {
      try {
        cb();
      } catch (e3) {
        logger5.error(e3);
      }
      return () => {
      };
    }
    takeoverListeners.add(cb);
    return () => takeoverListeners.delete(cb);
  }
  var TAKEOVER_GRACE_MS = 1e3;
  var suspect = null;
  var chainedValue = null;
  function takeoverReason() {
    const d3 = Object.getOwnPropertyDescriptor(W3, "TURBOPACK");
    if (!d3) return null;
    const v3 = "value" in d3 ? d3.value : (() => {
      try {
        return W3.TURBOPACK;
      } catch {
        return void 0;
      }
    })();
    if (v3 == null) return null;
    if (!instrumented.has(v3)) {
      if (v3 === chainedValue) return null;
      return d3.get && d3.get !== ourGetter ? "属性被重定义成别人的访问器,取到的值没经过本脚本" : "值被换掉,没经过本脚本";
    }
    const mine = pushWrapperOf.get(v3);
    if (!mine) return null;
    const push = v3.push;
    if (push === mine || chainedPushOf.get(v3) === push) return null;
    return "push 被换掉";
  }
  function declareTakeover(why) {
    replacedByOther = true;
    trace("takeover", why);
    logger5.warn(`TURBOPACK 被其他脚本接管且没有串联本脚本的处理(${why}),不再争夺;之后加载的模块不打补丁,依赖补丁的功能改用渲染兜底或停用`);
    bypassPending();
    notifyInactive();
  }
  var inactiveNotified = false;
  function notifyInactive() {
    inactiveNotified = true;
    for (const cb of [...takeoverListeners]) {
      try {
        cb();
      } catch (e3) {
        logger5.error(e3);
      }
    }
    if (!runtime.registry) (yieldedTo ? logger5.info : logger5.warn).call(logger5, "没取到打包器的运行时,依赖站点模块的界面入口(渲染兜底等)无法启用;框架设置从脚本管理器菜单打开");
  }
  var takeoverSeq = 0;
  function bypassPending() {
    const results = [];
    for (const p3 of patches) {
      if (p3.consumed || p3.checkOnly || p3.all) continue;
      p3.consumed = true;
      const replacements = p3.replacement.map((r3) => ({ match: String(r3.match), status: "bypassed", reason: yieldedTo ? "TURBOPACK 让给先装的脚本" : "TURBOPACK 被接管" }));
      patchStats.bypassed += replacements.length;
      results.push({ plugin: p3.plugin, find: describeFind(p3.rawFind), moduleId: null, replacements });
    }
    patchResults.push(...results);
    if (!results.length) return;
    const id = `(${yieldedTo ? "TURBOPACK 让给先装的脚本" : "TURBOPACK 被接管"} #${++takeoverSeq})`;
    metaById.set(id, { id, patched: true, plugins: [...new Set(results.map((r3) => r3.plugin))], results, ranPatched: false });
    lostModules.add(id);
    for (const cb of [...lostListeners]) safeLost(cb, id);
  }
  function watchInstrumentation(durationMs = 2e4) {
    if (!installed || yieldedTo) return;
    const until = Date.now() + durationMs;
    const tick2 = () => {
      if (replacedByOther) return;
      try {
        const why = takeoverReason();
        if (!why) suspect = null;
        else if (!suspect) suspect = { why, since: Date.now(), calls: pushCalls };
        else if (pushCalls > suspect.calls) {
          if (why !== "push 被换掉") {
            try {
              chainedValue = W3.TURBOPACK;
            } catch {
            }
          }
          suspect = null;
        } else if (Date.now() - suspect.since >= TAKEOVER_GRACE_MS) {
          declareTakeover(why);
          return;
        }
      } catch {
      }
      if (Date.now() < until || suspect) setTimeout(tick2, 50);
    };
    tick2();
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/styles.js
  var logger6 = new Logger("Styles", "#f9a8d4");
  var styles = /* @__PURE__ */ new Map();
  var container = null;
  var pendingDom = false;
  var useSheets = /* @__PURE__ */ (() => {
    let v3 = null;
    return () => {
      if (v3 === null) {
        try {
          v3 = getSite().styleHost !== "element" && "adoptedStyleSheets" in Document.prototype && typeof CSSStyleSheet.prototype.replaceSync === "function";
        } catch {
          v3 = false;
        }
      }
      return v3;
    };
  })();
  var ourSheets = /* @__PURE__ */ new WeakSet();
  function syncSheet(name) {
    const s3 = styles.get(name);
    const doc = document;
    if (s3) {
      if (!s3.sheet) {
        s3.sheet = new CSSStyleSheet();
        ourSheets.add(s3.sheet);
      }
      if (s3.sheetCss !== s3.css) {
        try {
          s3.sheet.replaceSync(s3.css);
        } catch (e3) {
          logger6.warn(`样式 ${name} 解析失败`, e3);
        }
        s3.sheetCss = s3.css;
      }
    }
    const others = doc.adoptedStyleSheets.filter((x4) => !ourSheets.has(x4));
    const ours = [...styles.values()].filter((x4) => x4.enabled && x4.sheet).map((x4) => x4.sheet);
    doc.adoptedStyleSheets = [...others, ...ours];
  }
  function ensureContainer() {
    if (!document.head) {
      if (!pendingDom) {
        pendingDom = true;
        const go = () => {
          pendingDom = false;
          rebuild();
        };
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go, { once: true });
        else queueMicrotask(go);
        const mo3 = new MutationObserver(() => {
          if (document.head) {
            mo3.disconnect();
            go();
          }
        });
        mo3.observe(document.documentElement || document, { childList: true, subtree: true });
      }
      return null;
    }
    if (container && container.isConnected) return container;
    container = document.createElement("uspp-ask-x-styles");
    container.style.display = "none";
    document.head.appendChild(container);
    return container;
  }
  function rebuild() {
    const c3 = ensureContainer();
    if (!c3) return;
    for (const [name, s3] of styles) {
      if (!s3.enabled) {
        s3.el?.remove();
        continue;
      }
      if (!s3.el || s3.el.parentNode !== c3) {
        s3.el = document.createElement("style");
        s3.el.setAttribute("data-uspp-ask-x", name);
        s3.el.textContent = s3.css;
        c3.appendChild(s3.el);
      }
    }
  }
  function sync2(name) {
    if (useSheets()) return syncSheet(name);
    const s3 = styles.get(name);
    if (!s3) return;
    const c3 = ensureContainer();
    if (!c3) return;
    if (!container.isConnected) return rebuild();
    if (!s3.enabled) {
      s3.el?.remove();
      return;
    }
    if (!s3.el || s3.el.parentNode !== c3) {
      if (s3.el && s3.el.parentNode !== c3) return rebuild();
      s3.el = document.createElement("style");
      s3.el.setAttribute("data-uspp-ask-x", name);
      c3.appendChild(s3.el);
    }
    if (s3.el.textContent !== s3.css) s3.el.textContent = s3.css;
  }
  var shadows = /* @__PURE__ */ new Set();
  function syncShadows() {
    if (!shadows.size) return;
    const enabled = [...styles.entries()].filter(([, s3]) => s3.enabled);
    for (const sr of shadows) {
      if (!sr.host?.isConnected) continue;
      if (useSheets()) {
        for (const [name, s3] of enabled) if (!s3.sheet) {
          s3.sheet = new CSSStyleSheet();
          ourSheets.add(s3.sheet);
          try {
            s3.sheet.replaceSync(s3.css);
            s3.sheetCss = s3.css;
          } catch (e3) {
            logger6.warn(`样式 ${name} 解析失败`, e3);
          }
        }
        sr.adoptedStyleSheets = enabled.map(([, s3]) => s3.sheet).filter(Boolean);
      } else {
        let el2 = sr.querySelector("style[data-uspp-ask-x-shadow]");
        if (!el2) {
          el2 = document.createElement("style");
          el2.setAttribute("data-uspp-ask-x-shadow", "");
          sr.prepend(el2);
        }
        const css5 = enabled.map(([, s3]) => s3.css).join("\n");
        if (el2.textContent !== css5) el2.textContent = css5;
      }
    }
  }
  function attachShadowStyles(sr) {
    shadows.add(sr);
    syncShadows();
    return () => shadows.delete(sr);
  }
  function registerStyle(name, css5, enabled = true) {
    const s3 = styles.get(name);
    if (s3) {
      s3.css = css5;
      if (enabled) s3.enabled = true;
    } else styles.set(name, { css: css5, enabled, el: null });
    if (!useSheets() && container && !container.isConnected) {
      container = null;
      rebuild();
    } else sync2(name);
    syncShadows();
  }
  function enableStyle(name) {
    const s3 = styles.get(name);
    if (!s3) {
      logger6.warn(`样式 ${name} 未注册`);
      return false;
    }
    if (s3.enabled) return false;
    s3.enabled = true;
    sync2(name);
    syncShadows();
    return true;
  }
  function disableStyle(name) {
    const s3 = styles.get(name);
    if (!s3 || !s3.enabled) return false;
    s3.enabled = false;
    s3.el?.remove();
    s3.el = null;
    if (useSheets()) syncSheet(name);
    syncShadows();
    return true;
  }
  function unregisterStyle(name) {
    const s3 = styles.get(name);
    if (!s3) return false;
    s3.el?.remove();
    styles.delete(name);
    if (useSheets()) syncSheet(null);
    syncShadows();
    return true;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/finders.js
  var logger7 = new Logger("Finders", "#67e8f9");
  var fnToString2 = Function.prototype.toString;
  var REACT_MEMO = Symbol.for("react.memo");
  var REACT_FORWARD_REF = Symbol.for("react.forward_ref");
  function isSkippable(v3) {
    if (v3 == null) return true;
    const t4 = typeof v3;
    if (t4 !== "object" && t4 !== "function") return true;
    try {
      if (v3 === W3 || v3 === window || v3 === W3.document || v3 === document) return true;
      if (typeof W3.Node === "function" && v3 instanceof W3.Node) return true;
      if (v3 instanceof Map || v3 instanceof Set || v3 instanceof WeakMap || v3 instanceof WeakSet) return true;
      if (W3.Map && (v3 instanceof W3.Map || v3 instanceof W3.Set || v3 instanceof W3.WeakMap || v3 instanceof W3.WeakSet)) return true;
      if (v3 instanceof ArrayBuffer || ArrayBuffer.isView(v3)) return true;
      if (W3.ArrayBuffer && (v3 instanceof W3.ArrayBuffer || W3.ArrayBuffer.isView(v3))) return true;
      if (W3.WebSocket && v3 instanceof W3.WebSocket) return true;
      if (W3.MessagePort && v3 instanceof W3.MessagePort) return true;
      if (W3.EventTarget && v3 instanceof W3.EventTarget && !(t4 === "function")) return true;
      if (W3.Promise && v3 instanceof W3.Promise) return true;
      if (t4 === "function" || t4 === "object") {
        const probe = v3["$$uspp_probe_x"];
        if (probe != null) return true;
      }
    } catch {
      return true;
    }
    return false;
  }
  function quietly(fn2) {
    const c3 = W3.console || console;
    const ow = c3.warn, oe = c3.error;
    c3.warn = () => {
    };
    c3.error = () => {
    };
    try {
      return fn2();
    } finally {
      c3.warn = ow;
      c3.error = oe;
    }
  }
  function testSafe(filter, v3) {
    try {
      return !!filter(v3);
    } catch {
      return false;
    }
  }
  var SKIP_KEYS = /* @__PURE__ */ new Set(["default"]);
  function* candidates(exports) {
    yield exports;
    if (isSkippable(exports)) return;
    let keys;
    try {
      keys = Object.keys(exports);
    } catch {
      return;
    }
    for (const k4 of keys) {
      if (k4.startsWith("__") || k4.startsWith("unstable_") || k4.startsWith("UNSAFE_")) continue;
      let v3;
      try {
        v3 = exports[k4];
      } catch {
        continue;
      }
      if (v3 == null || SKIP_KEYS.has(k4) && v3 === exports) continue;
      yield v3;
    }
  }
  function scan(filter, { all = false, start: start2 = 0 } = {}) {
    const found = [];
    const seen2 = /* @__PURE__ */ new Set();
    let i3 = 0, hit = null;
    for (const exports of moduleCache.values()) {
      if (i3++ < start2) continue;
      for (const v3 of candidates(exports)) {
        if (v3 == null || typeof v3 !== "object" && typeof v3 !== "function") continue;
        if (seen2.has(v3)) continue;
        if (v3 !== exports && isSkippable(v3)) continue;
        if (testSafe(filter, v3)) {
          if (!all) {
            hit = v3;
            return { hit, end: i3 };
          }
          seen2.add(v3);
          found.push(v3);
        }
      }
    }
    return { hit: all ? found : null, end: i3 };
  }
  function find(filter, { all = false } = {}) {
    if (typeof filter !== "function") throw new TypeError("filter 必须是函数");
    return quietly(() => {
      syncRuntimeCache();
      return scan(filter, { all }).hit;
    });
  }
  var findAll = (filter) => find(filter, { all: true });
  var codeCache = /* @__PURE__ */ new WeakMap();
  var codeOf = (f3) => {
    let c3 = codeCache.get(f3);
    if (c3 === void 0) {
      try {
        c3 = fnToString2.call(f3);
      } catch {
        c3 = "";
      }
      codeCache.set(f3, c3);
    }
    return c3;
  };
  var toPatterns = (ps) => ps.map(canonicalizeRegex);
  var isZustandStore = (v3) => typeof v3 === "function" && typeof v3.getState === "function" && typeof v3.subscribe === "function" && typeof v3.setState === "function";
  var storeKey = (name) => "use" + (name.startsWith("use") ? name.slice(3) : name).replace(/Store$/, "") + "Store";
  var filters = {
    byProps: (...keys) => (v3) => keys.every((k4) => v3[k4] != null),
    byCode: (...patterns) => {
      const ps = toPatterns(patterns);
      return (v3) => typeof v3 === "function" && ps.every((p3) => matchesOne(codeOf(v3), p3));
    },
    byDisplayName: (name) => (v3) => v3.displayName === name || v3.render?.displayName === name || v3.type?.displayName === name,
    // CSS 模块:导出对象的值是混淆后的类名字符串,每个类名都能在某个值里找到
    byClassName: (...classes2) => {
      const res = classes2.map((c3) => new RegExp(`(?:\\b|_)${escapeRegExp(c3)}(?:\\b|_)`));
      return (v3) => {
        if (!v3 || typeof v3 !== "object") return false;
        const vals = Object.values(v3);
        return vals.length > 0 && vals.every((x4) => typeof x4 === "string") && res.every((re) => vals.some((x4) => re.test(x4)));
      };
    },
    byStoreName: (name) => {
      const key = storeKey(name);
      return (v3) => isZustandStore(v3[key]);
    },
    componentByCode: (...patterns) => {
      const ps = toPatterns(patterns);
      const check4 = (f3) => typeof f3 === "function" && ps.every((p3) => matchesOne(codeOf(f3), p3));
      return (v3) => {
        if (check4(v3)) return true;
        if (v3.$$typeof === REACT_MEMO) return check4(v3.type) || check4(v3.type?.render);
        if (v3.$$typeof === REACT_FORWARD_REF) return check4(v3.render);
        return false;
      };
    }
  };
  var findByProps = (...keys) => find(filters.byProps(...keys));
  var findByCode = (...ps) => find(filters.byCode(...ps));
  var findByDisplayName = (name) => find(filters.byDisplayName(name));
  var findComponentByCode = (...ps) => find(filters.componentByCode(...ps));
  function findExportedComponent(...names) {
    const m3 = find(exportedComponentFilter(names));
    return m3 ? pickExported(names)(m3) : null;
  }
  function findStore(name) {
    const key = storeKey(name);
    const m3 = find((v3) => isZustandStore(v3[key]));
    return m3 ? m3[key] : null;
  }
  function mapMangledCssClasses(mod, classes2) {
    const out = {};
    if (!mod) return out;
    for (const name of classes2) {
      const re = new RegExp(`(?:\\b|_)${escapeRegExp(name)}(?:\\b|_)`);
      for (const k4 of Object.keys(mod)) {
        const v3 = mod[k4];
        if (typeof v3 === "string" && re.test(v3)) {
          out[name] = v3;
          break;
        }
      }
      if (!(name in out)) logger7.debug(`mapMangledCssClasses:模块里没有类名 ${name}`);
    }
    return out;
  }
  function findCssClasses(...classes2) {
    const mod = find(filters.byClassName(...classes2));
    return mod ? mapMangledCssClasses(mod, classes2) : {};
  }
  function findBulk(...filterFns) {
    const results = new Array(filterFns.length).fill(null);
    let left = filterFns.length;
    if (!left) return results;
    quietly(() => {
      syncRuntimeCache();
      outer: for (const exports of moduleCache.values()) {
        for (const v3 of candidates(exports)) {
          if (v3 == null || typeof v3 !== "object" && typeof v3 !== "function") continue;
          if (v3 !== exports && isSkippable(v3)) continue;
          for (let i3 = 0; i3 < filterFns.length; i3++) {
            if (results[i3] === null && testSafe(filterFns[i3], v3)) {
              results[i3] = v3;
              if (--left === 0) break outer;
            }
          }
        }
      }
    });
    if (left) logger7.debug(`findBulk:${filterFns.length} 个过滤器只找到 ${filterFns.length - left} 个`);
    return results;
  }
  function incremental(filter, pick = (v3) => v3) {
    let cursor2 = 0, reset2 = -1, last3 = -1;
    return () => {
      const v3 = getCacheVersion();
      if (v3 === last3) return null;
      last3 = v3;
      const r3 = getResetVersion();
      if (r3 !== reset2) {
        reset2 = r3;
        cursor2 = 0;
      }
      return quietly(() => {
        syncRuntimeCache();
        const res = scan(filter, { start: cursor2 });
        cursor2 = res.hit ? res.end - 1 : res.end;
        return res.hit ? pick(res.hit) : null;
      });
    };
  }
  var lazyFind = (filter, pick) => proxyLazy(incremental(filter, pick));
  function lazyComponent(resolveFn, label3) {
    let cached = null;
    const get = () => {
      if (cached) return cached;
      cached = resolveFn() ?? null;
      return cached;
    };
    const Lazy = (props) => {
      const C4 = get();
      if (!C4) return null;
      const React = getReact2();
      return React ? React.createElement(C4, props) : null;
    };
    Lazy.displayName = `UsppLazy(${label3})`;
    Lazy.$$uspp_ask_x_Resolve = get;
    return Lazy;
  }
  var exportedComponentFilter = (names) => (v3) => names.some((n2) => v3[n2] != null && (typeof v3[n2] === "function" || typeof v3[n2] === "object"));
  var pickExported = (names) => (m3) => {
    for (const n2 of names) if (m3[n2] != null) return m3[n2];
    return null;
  };
  var findLazy = (filter) => lazyFind(filter);
  var findByPropsLazy = (...keys) => lazyFind(filters.byProps(...keys));
  var findByCodeLazy = (...ps) => lazyFind(filters.byCode(...ps));
  var findByDisplayNameLazy = (name) => lazyComponent(incremental(filters.byDisplayName(name)), name);
  var findComponentByCodeLazy = (...ps) => lazyComponent(incremental(filters.componentByCode(...ps)), String(ps[0]));
  var findExportedComponentLazy = (...names) => lazyComponent(incremental(exportedComponentFilter(names), pickExported(names)), names[0]);
  var findStoreLazy = (name) => {
    const key = storeKey(name);
    return lazyFind((v3) => isZustandStore(v3[key]), (m3) => m3[key]);
  };
  var findCssClassesLazy = (...classes2) => lazyFind(filters.byClassName(...classes2), (m3) => {
    const r3 = mapMangledCssClasses(m3, classes2);
    return Object.keys(r3).length ? r3 : null;
  });
  var retryOnChange = () => {
    let last3 = -1;
    return () => {
      const v3 = getCacheVersion();
      if (v3 === last3) return false;
      last3 = v3;
      return true;
    };
  };
  var mapMangledModuleLazy = (patterns, mappers) => proxyLazy(() => {
    const r3 = mapMangledModule(patterns, mappers);
    return Object.keys(r3).length ? r3 : null;
  }, retryOnChange());
  function srcMatcher(patterns) {
    const ps = toPatterns(patterns);
    return (src) => ps.every((p3) => matchesOne(src, p3));
  }
  function findModuleFactory(...patterns) {
    const hit = findInRegistry(srcMatcher(patterns))[0];
    return hit ?? null;
  }
  function findModuleId(...patterns) {
    const hit = findModuleFactory(...patterns);
    return hit ? hit[0] : null;
  }
  function search(...patterns) {
    const out = {};
    for (const [id, f3] of findInRegistry(srcMatcher(patterns))) out[id] = f3;
    return out;
  }
  function requireModule(id) {
    if (moduleCache.has(id)) return moduleCache.get(id);
    if (moduleCache.has(+id)) return moduleCache.get(+id);
    try {
      const c3 = runtime.cache;
      if (c3 && c3[id] && !c3[id].error) return c3[id].exports;
      if (runtime.ctx && typeof runtime.ctx.r === "function") return runtime.ctx.r(isNaN(+id) ? id : +id);
      if (typeof runtime.require === "function" && runtime.registry && Object.prototype.hasOwnProperty.call(runtime.registry, id)) return runtime.require(isNaN(+id) ? id : +id);
    } catch (e3) {
      logger7.debug(`加载模块 ${id} 失败`, e3);
    }
    return null;
  }
  function mapMangledModule(patterns, mappers) {
    const out = {};
    const id = findModuleId(...Array.isArray(patterns) ? patterns : [patterns]);
    if (id == null) return out;
    const exports = requireModule(id);
    if (!exports) return out;
    quietly(() => {
      for (const k4 of Object.keys(exports)) {
        let v3;
        try {
          v3 = exports[k4];
        } catch {
          continue;
        }
        if (v3 == null) continue;
        for (const [name, filter] of Object.entries(mappers)) {
          if (out[name] === void 0 && testSafe(filter, v3)) out[name] = v3;
        }
      }
    });
    return out;
  }
  var IDENT2 = "[A-Za-z_$][\\w$]*";
  var DefaultChunkLoadRegex = new RegExp(`Promise\\.all\\(\\[([^\\]]*)\\]\\.map\\(\\(?${IDENT2}\\)?=>${IDENT2}\\.[lL]\\(${IDENT2}\\)\\)\\)\\.then\\(\\(\\)=>${IDENT2}\\((\\d+|"[^"]+")\\)\\)`);
  var WebpackChunkLoadRegex = new RegExp(`((?:Promise\\.all\\(\\[(?:${IDENT2}\\.e\\((?:\\d+|"[^"]+")\\),?)+\\]\\))|${IDENT2}\\.e\\((?:\\d+|"[^"]+")\\))\\.then\\(${IDENT2}\\.bind\\(${IDENT2},(\\d+|"[^"]+")\\)\\)`);
  var WEBPACK_CHUNK_ID = /\.e\((\d+|"[^"]+")\)/g;
  var isWebpack = () => typeof runtime.require === "function";
  var CHUNK_IN_LIST = /["'`]((?:\/?_next\/)?static\/chunks\/[^"'`]+?\.js)["'`]/g;
  var chunkPrefix = "/_next/";
  function setChunkPrefix(chunkPath) {
    if (typeof chunkPath === "string" && chunkPath) chunkPrefix = chunkPath.replace(/static\/chunks\/?$/, "") || "/";
  }
  var loadingChunks = /* @__PURE__ */ new Map();
  function loadChunk(path) {
    if (isWebpack()) {
      const e3 = runtime.require.e;
      if (typeof e3 !== "function") return Promise.reject(new Error("webpack 运行时没有分块加载函数(__webpack_require__.e)"));
      const key = String(path);
      if (!loadingChunks.has(key)) loadingChunks.set(key, Promise.resolve(e3(/^\d+$/.test(key) ? +key : key)).then(() => true, (err) => {
        loadingChunks.delete(key);
        throw err;
      }));
      return loadingChunks.get(key);
    }
    const p3 = String(path).replace(/^\/?_next\//, "");
    if (chunkPaths.has(p3) || [...chunkPaths].some((x4) => String(x4).endsWith(p3))) return Promise.resolve(true);
    if (loadingChunks.has(p3)) return loadingChunks.get(p3);
    const ctx2 = runtime.ctx;
    let promise;
    if (ctx2 && typeof ctx2.l === "function") promise = Promise.resolve(ctx2.l(p3)).then(() => true);
    else {
      promise = new Promise((resolve, reject) => {
        const el2 = document.createElement("script");
        el2.src = new URL(chunkPrefix + p3, location.origin).href;
        el2.async = true;
        el2.onload = () => {
          el2.remove();
          resolve(true);
        };
        el2.onerror = () => {
          el2.remove();
          reject(new Error(`加载分块失败:${p3}`));
        };
        (document.head || document.documentElement).appendChild(el2);
      });
    }
    promise = promise.catch((e3) => {
      loadingChunks.delete(p3);
      throw e3;
    });
    loadingChunks.set(p3, promise);
    return promise;
  }
  var sleep5 = (ms) => new Promise((r3) => setTimeout(r3, ms));
  async function waitRegistered(id, ms = 5e3) {
    const inObject = () => {
      const r3 = runtime.registry;
      return !!r3 && !(r3 instanceof Map) && typeof r3.has !== "function" && Object.prototype.hasOwnProperty.call(r3, id);
    };
    const has = () => !!(inObject() || runtime.registry?.has?.(id) || runtime.registry?.has?.(String(id)) || moduleCache.has(id) || findInRegistry((_3, x4) => x4 == id).length);
    for (let t4 = 0; !has() && t4 < ms; t4 += 50) await sleep5(50);
    return has();
  }
  async function extractAndLoadChunks(code, matcher) {
    matcher ??= isWebpack() ? WebpackChunkLoadRegex : DefaultChunkLoadRegex;
    const patterns = Array.isArray(code) ? code : [code];
    const hit = findInRegistry(srcMatcher(patterns))[0];
    if (!hit) {
      logger7.warn("extractAndLoadChunks:没有找到匹配的模块", patterns.map(String));
      return false;
    }
    let src = "";
    try {
      src = String(hit[1].toString());
    } catch {
    }
    const re = matcher instanceof RegExp ? new RegExp(matcher.source, matcher.flags.replace("g", "")) : canonicalizeRegex(matcher);
    const m3 = re.exec(src);
    if (!m3) {
      logger7.warn("extractAndLoadChunks:模块里没有加载分块的写法", patterns.map(String));
      return false;
    }
    const paths = isWebpack() ? [...String(m3[1] || "").matchAll(WEBPACK_CHUNK_ID)].map((x4) => x4[1].replace(/^"|"$/g, "")) : [...String(m3[1] || "").matchAll(CHUNK_IN_LIST)].map((x4) => x4[1]);
    try {
      await Promise.all(paths.map(loadChunk));
    } catch (e3) {
      logger7.warn("extractAndLoadChunks:加载分块失败", e3);
      return false;
    }
    if (m3[2] == null) return true;
    const id = /^\d+$/.test(m3[2]) ? +m3[2] : m3[2].replace(/^"|"$/g, "");
    if (!await waitRegistered(id)) {
      logger7.warn(`extractAndLoadChunks:入口模块 ${id} 没有注册`);
      return false;
    }
    const exports = requireModule(id);
    if (exports == null) {
      logger7.warn(`extractAndLoadChunks:入口模块 ${id} 执行失败`);
      return false;
    }
    rescanRuntimeCache();
    return true;
  }
  function extractAndLoadChunksLazy(code, matcher) {
    let cache2 = null;
    return () => {
      if (cache2) return cache2;
      cache2 = extractAndLoadChunks(code, matcher).then((ok) => {
        if (!ok) cache2 = null;
        return ok;
      }, (e3) => {
        cache2 = null;
        throw e3;
      });
      return cache2;
    };
  }
  async function importModule(id) {
    const now2 = requireModule(id);
    if (now2 != null) return now2;
    const ctx2 = runtime.ctx;
    if (ctx2 && typeof ctx2.A === "function") return ctx2.A(id);
    if (await waitRegistered(id, 3e3)) return requireModule(id);
    throw new Error(`importModule:模块 ${id} 不可用`);
  }
  function waitFor2(filter, callback, timeoutMs) {
    const existing = find(filter);
    if (existing) {
      try {
        callback(existing);
      } catch (e3) {
        logger7.error("waitFor 回调出错", e3);
      }
      return () => {
      };
    }
    let timer4;
    const unsub = onModuleLoad((exports) => {
      let hit = null;
      quietly(() => {
        for (const v3 of candidates(exports)) {
          if (v3 == null || typeof v3 !== "object" && typeof v3 !== "function") continue;
          if (v3 !== exports && isSkippable(v3)) continue;
          if (testSafe(filter, v3)) {
            hit = v3;
            break;
          }
        }
      });
      if (hit) {
        cancel();
        try {
          callback(hit);
        } catch (e3) {
          logger7.error("waitFor 回调出错", e3);
        }
      }
    });
    const cancel = () => {
      unsub();
      clearTimeout(timer4);
    };
    if (timeoutMs) timer4 = setTimeout(() => {
      unsub();
      logger7.warn(`waitFor 超时(${timeoutMs} ms)`, filter);
    }, timeoutMs);
    return cancel;
  }
  function getAllStores() {
    const out = /* @__PURE__ */ new Map();
    quietly(() => {
      syncRuntimeCache();
      for (const exports of moduleCache.values()) {
        if (isSkippable(exports)) continue;
        let keys;
        try {
          keys = Object.keys(exports);
        } catch {
          continue;
        }
        for (const k4 of keys) {
          if (!k4.startsWith("use") || out.has(k4)) continue;
          let v3;
          try {
            v3 = exports[k4];
          } catch {
            continue;
          }
          if (isZustandStore(v3)) out.set(k4, v3);
        }
      }
    });
    return out;
  }
  var reactCache = null;
  function getReact2() {
    if (reactCache) return reactCache;
    reactCache = find((v3) => typeof v3.createElement === "function" && typeof v3.useState === "function" && typeof v3.Component === "function" && typeof v3.Fragment !== "undefined" && v3.version != null) || null;
    return reactCache;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/dom.js
  var logger8 = new Logger("DOM", "#a7f3d0");
  var subs = /* @__PURE__ */ new Set();
  var mo = null;
  var pendingAdded = /* @__PURE__ */ new Set();
  var pendingRemoved = /* @__PURE__ */ new Set();
  var scheduled = false;
  var selfNodes = /* @__PURE__ */ new WeakSet();
  var selfWrites = /* @__PURE__ */ new WeakMap();
  var raf = (cb) => typeof requestAnimationFrame === "function" ? requestAnimationFrame(cb) : setTimeout(cb, 16);
  function isSelfRecord(r3) {
    if (r3.type === "childList") {
      const nodes = [...r3.addedNodes, ...r3.removedNodes];
      return nodes.length > 0 && nodes.every((n2) => selfNodes.has(n2));
    }
    const set = selfWrites.get(r3.target);
    if (!set) return false;
    if (r3.type === "attributes") return set.has(r3.attributeName);
    return set.has("#text");
  }
  function collect2(records2) {
    for (const r3 of records2) {
      if (isSelfRecord(r3)) continue;
      if (r3.type !== "childList") continue;
      for (const n2 of r3.addedNodes) if (n2.nodeType === 1) pendingAdded.add(n2);
      for (const n2 of r3.removedNodes) if (n2.nodeType === 1) pendingRemoved.add(n2);
    }
    if ((pendingAdded.size || pendingRemoved.size) && !scheduled) {
      scheduled = true;
      raf(flush);
    }
  }
  function matchesIn(node2, selector) {
    const out = [];
    try {
      if (node2.matches?.(selector)) out.push(node2);
      if (node2.querySelectorAll) out.push(...node2.querySelectorAll(selector));
    } catch {
    }
    return out;
  }
  function flush() {
    scheduled = false;
    const added = [...pendingAdded].filter((n2) => n2.isConnected), removed = [...pendingRemoved].filter((n2) => !n2.isConnected);
    pendingAdded = /* @__PURE__ */ new Set();
    pendingRemoved = /* @__PURE__ */ new Set();
    for (const s3 of [...subs]) {
      if (s3.added) {
        const hits = /* @__PURE__ */ new Set();
        for (const n2 of added) for (const m3 of matchesIn(n2, s3.selector)) if (!s3.root || s3.root.contains(m3)) hits.add(m3);
        for (const el2 of hits) {
          try {
            s3.added(el2);
          } catch (e3) {
            logger8.error("observe 回调出错", e3);
          }
        }
      }
      if (s3.removed) {
        const hits = /* @__PURE__ */ new Set();
        for (const n2 of removed) for (const m3 of matchesIn(n2, s3.selector)) hits.add(m3);
        for (const el2 of hits) {
          try {
            s3.removed(el2);
          } catch (e3) {
            logger8.error("observe 回调出错", e3);
          }
        }
      }
    }
  }
  function ensureObserver2() {
    if (mo) return;
    const target2 = document.documentElement || document;
    mo = new MutationObserver(collect2);
    mo.observe(target2, { childList: true, subtree: true });
  }
  function observe(selector, { added, removed, root: root2 } = {}) {
    const s3 = { selector, added, removed, root: root2 };
    subs.add(s3);
    ensureObserver2();
    if (added) raf(() => {
      if (!subs.has(s3)) return;
      for (const el2 of matchesIn(root2 || document, selector)) {
        try {
          added(el2);
        } catch (e3) {
          logger8.error("observe 回调出错", e3);
        }
      }
    });
    return () => subs.delete(s3);
  }
  function waitForElement(selector, { root: root2, timeout = 0 } = {}) {
    const now2 = (root2 || document).querySelector?.(selector);
    if (now2) return Promise.resolve(now2);
    return new Promise((resolve) => {
      let timer4 = 0;
      const off4 = observe(selector, { root: root2, added: (el2) => {
        off4();
        clearTimeout(timer4);
        resolve(el2);
      } });
      if (timeout > 0) timer4 = setTimeout(() => {
        off4();
        resolve(null);
      }, timeout);
    });
  }
  function markWrite(el2, key) {
    let set = selfWrites.get(el2);
    if (!set) selfWrites.set(el2, set = /* @__PURE__ */ new Set());
    set.add(key);
    if (mo) collect2(mo.takeRecords());
  }
  function setAttr(el2, name, value) {
    if (!el2) return false;
    if (value == null || value === false) {
      if (!el2.hasAttribute(name)) return false;
      el2.removeAttribute(name);
    } else {
      const v3 = value === true ? "" : String(value);
      if (el2.getAttribute(name) === v3) return false;
      el2.setAttribute(name, v3);
    }
    markWrite(el2, name);
    return true;
  }
  function setText2(el2, text) {
    if (!el2) return false;
    const v3 = String(text ?? "");
    if (el2.textContent === v3) return false;
    el2.textContent = v3;
    markWrite(el2, "#text");
    for (const n2 of el2.childNodes) selfNodes.add(n2);
    return true;
  }
  function toggleClass(el2, name, force) {
    if (!el2) return false;
    const has = el2.classList.contains(name);
    const want = force === void 0 ? !has : !!force;
    if (has === want) return false;
    el2.classList.toggle(name, want);
    markWrite(el2, "class");
    return true;
  }
  function setStyle(el2, prop, value) {
    if (!el2) return false;
    const v3 = value == null ? "" : String(value);
    if (el2.style.getPropertyValue(prop) === v3) return false;
    if (v3) el2.style.setProperty(prop, v3);
    else el2.style.removeProperty(prop);
    markWrite(el2, "style");
    return true;
  }
  function mount(parent, node2, before = null) {
    if (!parent || !node2) return node2;
    selfNodes.add(node2);
    if (node2.parentNode === parent && (before == null ? node2 === parent.lastChild || node2.nextSibling == null : node2.nextSibling === before)) return node2;
    parent.insertBefore(node2, before);
    if (mo) collect2(mo.takeRecords());
    return node2;
  }
  function unmount(node2) {
    if (!node2?.parentNode) return;
    selfNodes.add(node2);
    node2.remove();
    if (mo) collect2(mo.takeRecords());
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/route.js
  var installed2 = false;
  var last2 = null;
  var parser = null;
  function setRouteParser(fn2) {
    parser = typeof fn2 === "function" ? fn2 : null;
  }
  function check3() {
    const url = location.href;
    if (url === last2) return;
    const prev = last2;
    last2 = url;
    let info;
    if (parser) {
      try {
        info = parser(new URL(url));
      } catch {
        info = void 0;
      }
    }
    dispatch(Events.ROUTE_CHANGE, { url, previous: prev, info });
  }
  function installRouteWatcher() {
    if (installed2) return;
    installed2 = true;
    last2 = location.href;
    const H3 = W3.history;
    for (const name of ["pushState", "replaceState"]) {
      const orig = H3[name];
      if (typeof orig !== "function") continue;
      const wrapped2 = function(...args) {
        const r3 = orig.apply(this, args);
        try {
          check3();
        } catch {
        }
        return r3;
      };
      try {
        H3[name] = wrapped2;
      } catch {
      }
    }
    W3.addEventListener("popstate", check3);
    W3.addEventListener("hashchange", check3);
  }
  function onRouteChange(fn2) {
    installRouteWatcher();
    return subscribe(Events.ROUTE_CHANGE, fn2);
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/network.js
  var logger9 = new Logger("Network", "#c4b5fd");
  var reqSubs = /* @__PURE__ */ new Set();
  var resSubs = /* @__PURE__ */ new Set();
  var reqRw = /* @__PURE__ */ new Set();
  var resRw = /* @__PURE__ */ new Set();
  var wsSubs = /* @__PURE__ */ new Set();
  var esSubs = /* @__PURE__ */ new Set();
  var installed3 = false;
  var wsInstalled = false;
  var esInstalled = false;
  var test = (matcher, url, method) => {
    try {
      if (!matcher) return true;
      if (typeof matcher === "string") return url.includes(matcher);
      if (matcher instanceof RegExp) {
        matcher.lastIndex = 0;
        return matcher.test(url);
      }
      if (typeof matcher === "function") return !!matcher(url, method);
    } catch {
    }
    return false;
  };
  var call = (fn2, ctx2) => {
    try {
      const r3 = fn2(ctx2);
      r3?.catch?.((e3) => logger9.error("网络回调出错", e3));
    } catch (e3) {
      logger9.error("网络回调出错", e3);
    }
  };
  var isResponse = (r3) => !!r3 && typeof r3 === "object" && typeof r3.clone === "function" && typeof r3.text === "function" && "status" in r3;
  var absUrl = (u3) => {
    try {
      return new URL(u3, location.href).href;
    } catch {
      return String(u3);
    }
  };
  function makeResponse(body, init = {}) {
    const R3 = W3.Response || Response;
    if (body != null && typeof body === "object" && !(body instanceof ArrayBuffer) && !ArrayBuffer.isView(body) && !(typeof Blob !== "undefined" && body instanceof Blob) && typeof body.getReader !== "function") {
      const headers = new (W3.Headers || Headers)(init.headers || {});
      if (!headers.has("content-type")) headers.set("content-type", "application/json");
      return new R3(JSON.stringify(body), { status: 200, ...init, headers });
    }
    return new R3(body, { status: 200, ...init });
  }
  async function readChunks(res, onChunk) {
    const reader = res.body?.getReader?.();
    if (!reader) {
      onChunk(await res.text(), true);
      return;
    }
    const dec = new TextDecoder();
    for (; ; ) {
      const { value, done } = await reader.read();
      if (done) {
        onChunk("", true);
        break;
      }
      onChunk(dec.decode(value, { stream: true }), false);
    }
  }
  var resCtx = (res, url, method) => ({
    url,
    method,
    status: res.status,
    headers: res.headers,
    type: "fetch",
    clone: () => res.clone(),
    text: () => res.clone().text(),
    json: () => res.clone().json(),
    onChunk: (cb) => readChunks(res.clone(), cb)
  });
  var bodyText = (b3) => typeof b3 === "string" ? b3 : null;
  function wrapFetch() {
    const orig = W3.fetch;
    if (typeof orig !== "function") return;
    const fireRead = (res, url, method) => {
      for (const s3 of resSubs) if (test(s3.matcher, url, method)) call(s3.handler, resCtx(res, url, method));
    };
    const wrapped2 = function(input, init) {
      let url = "", method = "GET";
      try {
        url = typeof input === "string" ? input : input?.url ?? String(input);
        method = (init?.method || input?.method || "GET").toUpperCase();
      } catch {
      }
      for (const s3 of reqSubs) if (test(s3.matcher, url, method)) call(s3.handler, { url, method, init, input, type: "fetch" });
      const rq = [...reqRw].filter((s3) => test(s3.matcher, url, method));
      const rs = [...resRw].filter((s3) => test(s3.matcher, url, method));
      const self = this;
      if (!rq.length && !rs.length) {
        const p3 = orig.apply(self, arguments);
        if (resSubs.size) p3.then((res) => fireRead(res, url, method), () => {
        });
        return p3;
      }
      return (async () => {
        let curInput = input, curInit = init, curUrl = url, early = null;
        for (const s3 of rq) {
          const ctx2 = {
            url: curUrl,
            method,
            init: curInit,
            input: curInput,
            type: "fetch",
            body: bodyText(curInit?.body),
            json: () => JSON.parse(bodyText(curInit?.body) ?? "null"),
            respond: makeResponse
          };
          let r3;
          try {
            r3 = await s3.handler(ctx2);
          } catch (e3) {
            logger9.error("请求改写出错,跳过", e3);
            continue;
          }
          if (!r3) continue;
          if (isResponse(r3)) {
            early = r3;
            break;
          }
          if (r3.block) throw new TypeError("Failed to fetch");
          if (r3.url != null && String(r3.url) !== curUrl) {
            curUrl = String(r3.url);
            curInput = typeof curInput === "string" || curInput instanceof URL || !curInput?.url ? curUrl : new (W3.Request || Request)(curUrl, curInput);
          }
          if (r3.body !== void 0) curInit = { ...curInit || {}, body: typeof r3.body === "string" ? r3.body : JSON.stringify(r3.body) };
          if (r3.init) curInit = { ...curInit || {}, ...r3.init };
        }
        let res = early ?? await orig.call(self, curInput, curInit);
        for (const s3 of rs) {
          let r3;
          try {
            r3 = await s3.handler({ ...resCtx(res, curUrl, method), respond: makeResponse });
          } catch (e3) {
            logger9.error("响应改写出错,跳过", e3);
            continue;
          }
          if (isResponse(r3)) res = r3;
        }
        if (resSubs.size) fireRead(res, curUrl, method);
        return res;
      })();
    };
    try {
      W3.fetch = wrapped2;
    } catch (e3) {
      logger9.warn("无法包装 fetch", e3);
    }
  }
  function wrapXhr() {
    const X3 = W3.XMLHttpRequest;
    if (!X3?.prototype) return;
    const open2 = X3.prototype.open, send = X3.prototype.send;
    X3.prototype.open = function(method, url, ...rest) {
      const info = { method: String(method || "GET").toUpperCase(), url: String(url), blocked: false };
      for (const s3 of reqRw) {
        if (!test(s3.matcher, info.url, info.method)) continue;
        let r3;
        try {
          r3 = s3.handler({ url: info.url, method: info.method, type: "xhr", phase: "open", respond: makeResponse });
        } catch (e3) {
          logger9.error("请求改写出错,跳过", e3);
          continue;
        }
        if (r3?.then) {
          logger9.warn("XHR 请求的改写函数必须同步返回,已忽略");
          continue;
        }
        if (r3?.block) info.blocked = true;
        else if (r3?.url != null) info.url = String(r3.url);
      }
      this.__uspp_ask_x_Req = info;
      return open2.call(this, method, info.url, ...rest);
    };
    X3.prototype.send = function(body) {
      const info = this.__uspp_ask_x_Req;
      if (info) {
        if (info.blocked) {
          const xhr = this;
          setTimeout(() => {
            try {
              xhr.abort();
            } catch {
            }
            try {
              xhr.dispatchEvent(new (W3.ProgressEvent || Event)("error"));
              xhr.dispatchEvent(new (W3.ProgressEvent || Event)("loadend"));
            } catch {
            }
          }, 0);
          return void 0;
        }
        for (const s3 of reqRw) {
          if (!test(s3.matcher, info.url, info.method) || typeof body !== "string") continue;
          let r3;
          try {
            r3 = s3.handler({ url: info.url, method: info.method, type: "xhr", phase: "send", body, json: () => JSON.parse(body), respond: makeResponse });
          } catch (e3) {
            logger9.error("请求改写出错,跳过", e3);
            continue;
          }
          if (r3?.then) continue;
          if (r3?.body !== void 0) body = typeof r3.body === "string" ? r3.body : JSON.stringify(r3.body);
        }
        for (const s3 of reqSubs) if (test(s3.matcher, info.url, info.method)) call(s3.handler, { ...info, body, type: "xhr" });
        const rs = [...resRw].filter((s3) => test(s3.matcher, info.url, info.method));
        if (rs.length) installXhrRewrite(this, info, rs);
        if (resSubs.size) this.addEventListener("load", () => {
          for (const s3 of resSubs) if (test(s3.matcher, info.url, info.method)) {
            const rt = this.responseType;
            const text = () => Promise.resolve(rt === "" || rt === "text" ? this.responseText : rt === "json" ? JSON.stringify(this.response) : "");
            const json = () => rt === "json" ? Promise.resolve(this.response) : text().then(JSON.parse);
            call(s3.handler, { ...info, status: this.status, type: "xhr", text, json, clone: () => null, onChunk: (cb) => text().then((t4) => cb(t4, true)) });
          }
        });
      }
      return send.call(this, body);
    };
  }
  function installXhrRewrite(xhr, info, subs2) {
    const proto = Object.getPrototypeOf(xhr);
    const getText = Object.getOwnPropertyDescriptor(W3.XMLHttpRequest.prototype, "responseText")?.get;
    const getResp = Object.getOwnPropertyDescriptor(W3.XMLHttpRequest.prototype, "response")?.get;
    if (!getText || !getResp) return;
    let computed = null;
    const compute = () => {
      if (computed) return computed;
      if (xhr.readyState !== 4) return null;
      const rt = xhr.responseType;
      if (rt !== "" && rt !== "text" && rt !== "json") return null;
      let text = rt === "json" ? JSON.stringify(getResp.call(xhr)) : getText.call(xhr);
      for (const s3 of subs2) {
        let r3;
        try {
          r3 = s3.handler({ ...info, status: xhr.status, type: "xhr", text: () => text, json: () => JSON.parse(text) });
        } catch (e3) {
          logger9.error("响应改写出错,跳过", e3);
          continue;
        }
        if (r3?.then) {
          logger9.warn("XHR 响应的改写函数必须同步返回,已忽略");
          continue;
        }
        if (r3 === void 0 || r3 === null) continue;
        text = typeof r3 === "string" ? r3 : JSON.stringify(r3);
      }
      return computed = { text, rt };
    };
    try {
      Object.defineProperty(xhr, "responseText", { configurable: true, get() {
        const c3 = compute();
        return c3 && c3.rt !== "json" ? c3.text : getText.call(this);
      } });
      Object.defineProperty(xhr, "response", { configurable: true, get() {
        const c3 = compute();
        if (!c3) return getResp.call(this);
        try {
          return c3.rt === "json" ? JSON.parse(c3.text) : c3.text;
        } catch {
          return null;
        }
      } });
    } catch (e3) {
      logger9.debug("无法改写 XHR 响应", e3, proto);
    }
  }
  function installNetworkHooks() {
    if (installed3) return;
    installed3 = true;
    wrapFetch();
    wrapXhr();
  }
  var addSub = (set, matcher, handler) => {
    installNetworkHooks();
    const s3 = { matcher, handler };
    set.add(s3);
    return () => set.delete(s3);
  };
  var onRequest = (matcher, handler) => addSub(reqSubs, matcher, handler);
  var onResponse = (matcher, handler) => addSub(resSubs, matcher, handler);
  var rewriteRequest = (matcher, handler) => addSub(reqRw, matcher, handler);
  var rewriteResponse = (matcher, handler) => addSub(resRw, matcher, handler);
  var liveSubs = (set, url, kind2, hook2) => {
    const out = [];
    for (const s3 of set) if (s3.hooks[hook2] && test(s3.matcher, url, kind2)) out.push(s3);
    return out;
  };
  function hookMessages(target2, url, subsSet, kind2) {
    target2.addEventListener("message", (e3) => {
      let data = e3.data, changed = false;
      for (const s3 of liveSubs(subsSet, url, kind2, "message")) {
        if (!s3.hooks.message) continue;
        let r3;
        try {
          r3 = s3.hooks.message(data, target2);
        } catch (err) {
          logger9.error(`${kind2} 消息处理出错`, err);
          continue;
        }
        if (r3 === false) {
          e3.stopImmediatePropagation();
          return;
        }
        if (r3 !== void 0) {
          data = r3;
          changed = true;
        }
      }
      if (changed) {
        try {
          Object.defineProperty(e3, "data", { value: data, configurable: true });
        } catch {
        }
      }
    });
  }
  function wrapConstructor(name, subsSet, onCreate) {
    const Orig = W3[name];
    if (typeof Orig !== "function") return false;
    const P4 = new Proxy(Orig, {
      construct(target2, args, newTarget) {
        const obj = Reflect.construct(target2, args, newTarget === P4 ? target2 : newTarget);
        try {
          onCreate(obj, absUrl(args[0]));
        } catch (e3) {
          logger9.error(`${name} 包装出错`, e3);
        }
        return obj;
      }
    });
    try {
      W3[name] = P4;
      return true;
    } catch (e3) {
      logger9.warn(`无法包装 ${name}`, e3);
      return false;
    }
  }
  function onWebSocket(matcher, hooks2 = {}) {
    if (!wsInstalled) {
      wsInstalled = true;
      wrapConstructor("WebSocket", wsSubs, (ws, url) => {
        hookMessages(ws, url, wsSubs, "WebSocket");
        const send = ws.send;
        Object.defineProperty(ws, "send", {
          configurable: true,
          writable: true,
          value: function(data) {
            for (const s4 of liveSubs(wsSubs, url, "WebSocket", "send")) {
              let r3;
              try {
                r3 = s4.hooks.send(data, ws);
              } catch (e3) {
                logger9.error("WebSocket 发送处理出错", e3);
                continue;
              }
              if (r3 === false) return void 0;
              if (r3 !== void 0) data = r3;
            }
            return send.call(this, data);
          }
        });
        for (const s4 of liveSubs(wsSubs, url, "WebSocket", "open")) {
          try {
            s4.hooks.open(ws, url);
          } catch (e3) {
            logger9.error("WebSocket open 处理出错", e3);
          }
        }
      });
    }
    const s3 = { matcher, hooks: hooks2 };
    wsSubs.add(s3);
    return () => wsSubs.delete(s3);
  }
  function onEventSource(matcher, hooks2 = {}) {
    if (!esInstalled) {
      esInstalled = true;
      wrapConstructor("EventSource", esSubs, (es, url) => {
        hookMessages(es, url, esSubs, "EventSource");
        for (const s4 of liveSubs(esSubs, url, "EventSource", "open")) {
          try {
            s4.hooks.open(es, url);
          } catch (e3) {
            logger9.error("EventSource open 处理出错", e3);
          }
        }
      });
    }
    const s3 = { matcher, hooks: hooks2 };
    esSubs.add(s3);
    return () => esSubs.delete(s3);
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/jsxhook.js
  var logger10 = new Logger("RenderHook", "#fca5a5");
  var hooks = /* @__PURE__ */ new Map();
  var stringHooks = /* @__PURE__ */ new Map();
  var installed4 = false;
  var target = null;
  function isWritableJsx(exp) {
    try {
      if (!exp || typeof exp !== "object") return false;
      const d3 = Object.getOwnPropertyDescriptor(exp, "jsx");
      const d22 = Object.getOwnPropertyDescriptor(exp, "jsxs");
      return !!(d3 && d22 && "value" in d3 && d3.writable && typeof d3.value === "function" && typeof d22.value === "function" && exp.Fragment);
    } catch {
      return false;
    }
  }
  function locate() {
    const c3 = runtime.cache;
    if (c3) for (const id of Object.keys(c3)) {
      const exp = c3[id]?.exports;
      if (isWritableJsx(exp)) return exp;
    }
    for (const exp of moduleCache.values()) if (isWritableJsx(exp)) return exp;
    return null;
  }
  var busy3 = false;
  function wrap(orig) {
    const wrapped2 = function(type, props, key) {
      const set = typeof type === "string" ? stringHooks.get(type) : hooks.get(type);
      if (!set || busy3 || !props) return orig.apply(this, arguments);
      busy3 = true;
      try {
        for (const fn2 of set) {
          try {
            const out = fn2(props, key, (p3 = props) => orig.call(this, type, p3, key));
            if (out !== void 0) return out;
          } catch (e3) {
            logger10.error("渲染兜底钩子出错", e3);
          }
        }
      } finally {
        busy3 = false;
      }
      return orig.apply(this, arguments);
    };
    wrapped2.$$uspp_ask_x_Original = orig;
    return wrapped2;
  }
  function install2() {
    if (installed4) return true;
    target = locate();
    if (!target) return false;
    try {
      target.jsx = wrap(target.jsx);
      target.jsxs = wrap(target.jsxs);
      installed4 = true;
      logger10.debug("已挂接 jsx 运行时");
      return true;
    } catch (e3) {
      logger10.warn("挂接 jsx 运行时失败", e3);
      return false;
    }
  }
  var waiting = false;
  function ensureInstalled() {
    if (install2() || waiting) return;
    waiting = true;
    const off4 = onModuleLoad(() => {
      if (install2()) {
        off4();
        waiting = false;
      }
    });
  }
  function addRenderHook(type, fn2) {
    if (!type) return () => {
    };
    const map = typeof type === "string" ? stringHooks : hooks;
    let set = map.get(type);
    if (!set) map.set(type, set = /* @__PURE__ */ new Set());
    set.add(fn2);
    ensureInstalled();
    return () => set.delete(fn2);
  }
  var asArray = (c3) => c3 == null ? [] : Array.isArray(c3) ? c3 : [c3];
  function treeHas(node2, test2, depth = 6) {
    if (node2 == null || depth < 0) return false;
    if (Array.isArray(node2)) return node2.some((n2) => treeHas(n2, test2, depth));
    if (typeof node2 !== "object") return false;
    if (test2(node2)) return true;
    return treeHas(node2.props?.children, test2, depth - 1);
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/slots.js
  var logger11 = new Logger("Slots", "#fdba74");
  var slots = /* @__PURE__ */ new Map();
  var listeners2 = /* @__PURE__ */ new Map();
  var anyListeners = /* @__PURE__ */ new Set();
  var version = 0;
  function emit3(slot) {
    version++;
    for (const fn2 of [...listeners2.get(slot) || [], ...anyListeners]) {
      try {
        fn2(slot);
      } catch (e3) {
        logger11.error("注入点监听者出错", e3);
      }
    }
  }
  function addSlotItem(slot, id, def) {
    if (!slot || id == null) throw new Error("addSlotItem 需要注入点名和 ID");
    let m3 = slots.get(slot);
    if (!m3) slots.set(slot, m3 = /* @__PURE__ */ new Map());
    m3.set(String(id), { ...def, id: String(id) });
    emit3(slot);
  }
  function removeSlotItem(slot, id) {
    if (slots.get(slot)?.delete(String(id))) emit3(slot);
  }
  function getSlotItems(slot, { all = false } = {}) {
    const list2 = [...slots.get(slot)?.values() ?? []].sort((a3, b3) => (a3.order ?? 0) - (b3.order ?? 0));
    return all ? list2 : list2.filter((d3) => !isPatchOnly(d3));
  }
  function onSlotChange(slot, fn2) {
    const set = slot === "*" ? anyListeners : listeners2.get(slot) || (listeners2.set(slot, /* @__PURE__ */ new Set()), listeners2.get(slot));
    set.add(fn2);
    return () => set.delete(fn2);
  }
  var getSlotVersion = () => version;
  var slotValue = (v3, ctx2) => typeof v3 === "function" ? !!v3(ctx2) : !!v3;
  function applyMenuPatches(slot, items, ctx2) {
    let cur = Array.isArray(items) ? items.slice() : [];
    for (const def of getSlotItems(slot, { all: true })) {
      if (typeof def.patch !== "function") continue;
      try {
        const r3 = def.patch(cur, ctx2);
        if (Array.isArray(r3)) cur = r3;
      } catch (e3) {
        logger11.error(`菜单补丁 ${def.id} 出错,已跳过`, e3);
      }
    }
    return cur;
  }
  var isPatchOnly = (def) => typeof def.patch === "function" && def.label == null && def.render == null;

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/patcher.js
  var logger12 = new Logger("Patcher", "#f9a8d4");
  var records = /* @__PURE__ */ new WeakMap();
  var safe = (label3, fn2) => {
    try {
      return fn2();
    } catch (e3) {
      logger12.error(`${label3} 出错`, e3);
      return void 0;
    }
  };
  function install3(obj, name) {
    const orig = obj[name];
    if (typeof orig !== "function") throw new TypeError(`patchMethod:${String(name)} 不是函数`);
    const own = Object.prototype.hasOwnProperty.call(obj, name);
    const desc = own ? Object.getOwnPropertyDescriptor(obj, name) : null;
    const rec = { orig, own, desc, hooks: [], wrapper: null, installed: true };
    const wrapper = function(...args) {
      const self = this;
      const call2 = (a3) => new.target ? Reflect.construct(rec.orig, a3, new.target) : rec.orig.apply(self, a3);
      if (!rec.hooks.length) return call2(args);
      let skip2 = false;
      for (const hk of rec.hooks) {
        if (!hk.before) continue;
        const r3 = safe(`before 补丁(${hk.label})`, () => hk.before(args, self));
        if (r3 === false) skip2 = true;
      }
      let result;
      if (!skip2) {
        let next = call2;
        for (const hk of rec.hooks) {
          if (!hk.instead) continue;
          const inner = next;
          next = (a3) => {
            let innerThrew = false;
            const callInner = (x4) => {
              try {
                return inner(x4);
              } catch (e3) {
                innerThrew = true;
                throw e3;
              }
            };
            try {
              return hk.instead(a3, (...x4) => callInner(x4.length ? x4 : a3), self);
            } catch (e3) {
              if (innerThrew) throw e3;
              logger12.error(`instead 补丁(${hk.label})出错,改用原方法`, e3);
              return inner(a3);
            }
          };
        }
        result = next(args);
      }
      for (const hk of rec.hooks) {
        if (!hk.after) continue;
        const r3 = safe(`after 补丁(${hk.label})`, () => hk.after(args, result, self));
        if (r3 !== void 0) result = r3;
      }
      return result;
    };
    try {
      Object.defineProperty(wrapper, "name", { value: orig.name, configurable: true });
      Object.defineProperty(wrapper, "length", { value: orig.length, configurable: true });
      Object.defineProperty(wrapper, "toString", { value: function toString() {
        return Function.prototype.toString.call(rec.orig);
      }, configurable: true, writable: true });
      if (orig.prototype) wrapper.prototype = orig.prototype;
    } catch {
    }
    rec.wrapper = wrapper;
    if (desc && !desc.writable && !desc.set && !desc.configurable) throw new TypeError(`patchMethod:${String(name)} 只读,无法补丁`);
    if (desc && "value" in desc) Object.defineProperty(obj, name, { ...desc, value: wrapper });
    else obj[name] = wrapper;
    return rec;
  }
  function patchMethod(obj, name, hooks2 = {}, label3 = "") {
    if (!obj || typeof obj !== "object" && typeof obj !== "function") throw new TypeError("patchMethod 需要对象");
    let map = records.get(obj);
    if (!map) records.set(obj, map = /* @__PURE__ */ new Map());
    let rec = map.get(name);
    if (!rec || !rec.installed) {
      rec = install3(obj, name);
      map.set(name, rec);
    }
    const hk = { before: hooks2.before, instead: hooks2.instead, after: hooks2.after, label: label3 || hooks2.label || String(name) };
    rec.hooks.push(hk);
    let done = false;
    return () => {
      if (done) return;
      done = true;
      const i3 = rec.hooks.indexOf(hk);
      if (i3 >= 0) rec.hooks.splice(i3, 1);
      if (rec.hooks.length || !rec.installed) return;
      let currentValue;
      try {
        currentValue = obj[name];
      } catch {
        return;
      }
      if (currentValue !== rec.wrapper) return;
      try {
        if (rec.own) Object.defineProperty(obj, name, { ...rec.desc, value: rec.orig });
        else delete obj[name];
        rec.installed = false;
        map.delete(name);
      } catch (e3) {
        logger12.debug("还原方法失败,保留透传", e3);
      }
    };
  }
  var isPatched = (obj, name) => !!records.get(obj)?.get(name)?.hooks.length;

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/datastore.js
  var logger13 = new Logger("DataStore", "#99f6e4");
  var DATA_DB = `UserscriptPP:${SCRIPT_ID}:data`;
  var STORE = "kv";
  var SEP = "\0";
  var GM_PREFIX = "data:";
  var dbp = null;
  var memory2 = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      const idb = W3.indexedDB || (typeof indexedDB !== "undefined" ? indexedDB : null);
      if (!idb) return reject(new Error("no indexedDB"));
      const req = idb.open(DATA_DB, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      req.onblocked = () => reject(new Error("blocked"));
    }).catch((e3) => {
      logger13.warn("IndexedDB 不可用,插件数据只保存在本次页面的内存里", e3?.message ?? e3);
      memory2 ??= /* @__PURE__ */ new Map();
      return null;
    });
    return dbp;
  }
  var tx = async (mode, fn2) => {
    const d3 = await db();
    return new Promise((resolve, reject) => {
      const t4 = d3.transaction(STORE, mode);
      fn2(t4.objectStore(STORE));
      t4.oncomplete = () => resolve();
      t4.onerror = () => reject(t4.error);
      t4.onabort = () => reject(t4.error);
    });
  };
  var reqValue = (r3) => new Promise((resolve, reject) => {
    r3.onsuccess = () => resolve(r3.result);
    r3.onerror = () => reject(r3.error);
  });
  async function idbGet2(k4) {
    const d3 = await db();
    if (!d3) return memory2.get(k4);
    return reqValue(d3.transaction(STORE, "readonly").objectStore(STORE).get(k4));
  }
  async function idbSet2(k4, v3) {
    const d3 = await db();
    if (!d3) {
      memory2.set(k4, v3);
      return;
    }
    await tx("readwrite", (s3) => {
      s3.put(v3, k4);
    });
  }
  async function idbDel(k4) {
    const d3 = await db();
    if (!d3) {
      memory2.delete(k4);
      return;
    }
    await tx("readwrite", (s3) => {
      s3.delete(k4);
    });
  }
  async function idbKeys() {
    const d3 = await db();
    if (!d3) return [...memory2.keys()];
    return reqValue(d3.transaction(STORE, "readonly").objectStore(STORE).getAllKeys());
  }
  var gmIndexKey = (plugin) => `${GM_PREFIX}${plugin}${SEP}__keys`;
  var gmKey = (plugin, key) => `${GM_PREFIX}${plugin}${SEP}${key}`;
  var gmMem = /* @__PURE__ */ new Map();
  var gmGet = (k4, d3) => GM2.get ? GM2.get(k4, d3) : gmMem.has(k4) ? gmMem.get(k4) : d3;
  var gmSet = (k4, v3) => GM2.set ? GM2.set(k4, v3) : gmMem.set(k4, v3);
  var gmDel = (k4) => GM2.del ? GM2.del(k4) : gmMem.delete(k4);
  var gmIndex = (plugin) => {
    const v3 = gmGet(gmIndexKey(plugin), []);
    return Array.isArray(v3) ? v3 : [];
  };
  var clone2 = (v3) => v3 === void 0 ? void 0 : typeof structuredClone === "function" ? structuredClone(v3) : JSON.parse(JSON.stringify(v3));
  var stores = /* @__PURE__ */ new Map();
  function dataStoreFor(plugin) {
    if (stores.has(plugin)) return stores.get(plugin);
    const k4 = (key) => `${plugin}${SEP}${String(key)}`;
    const global = Object.freeze({
      async get(key, fallback) {
        const v3 = gmGet(gmKey(plugin, key), void 0);
        return v3 === void 0 ? fallback : clone2(v3);
      },
      async set(key, value) {
        gmSet(gmKey(plugin, key), clone2(value));
        const idx = gmIndex(plugin);
        if (!idx.includes(String(key))) gmSet(gmIndexKey(plugin), [...idx, String(key)]);
      },
      async del(key) {
        gmDel(gmKey(plugin, key));
        gmSet(gmIndexKey(plugin), gmIndex(plugin).filter((x4) => x4 !== String(key)));
      },
      async keys() {
        return gmIndex(plugin);
      },
      async clear() {
        for (const key of gmIndex(plugin)) gmDel(gmKey(plugin, key));
        gmDel(gmIndexKey(plugin));
      }
    });
    const store = Object.freeze({
      async get(key, fallback) {
        try {
          const v3 = await idbGet2(k4(key));
          return v3 === void 0 ? fallback : v3;
        } catch (e3) {
          logger13.error(`${plugin} 读取数据失败`, e3);
          return fallback;
        }
      },
      async set(key, value) {
        await idbSet2(k4(key), value);
      },
      async del(key) {
        await idbDel(k4(key));
      },
      async keys() {
        const p3 = `${plugin}${SEP}`;
        return (await idbKeys()).filter((x4) => typeof x4 === "string" && x4.startsWith(p3)).map((x4) => x4.slice(p3.length));
      },
      async clear() {
        for (const key of await this.keys()) await idbDel(k4(key));
      },
      global
    });
    stores.set(plugin, store);
    return store;
  }
  async function exportData(pluginNames) {
    const out = {};
    for (const name of pluginNames) {
      const s3 = dataStoreFor(name);
      const site = {}, glob = {};
      for (const key of await s3.keys()) site[key] = await s3.get(key);
      for (const key of await s3.global.keys()) glob[key] = await s3.global.get(key);
      if (Object.keys(site).length || Object.keys(glob).length) out[name] = { site, global: glob };
    }
    return out;
  }
  async function importData(data) {
    if (!data || typeof data !== "object") return;
    for (const [name, v3] of Object.entries(data)) {
      const s3 = dataStoreFor(name);
      await s3.clear();
      await s3.global.clear();
      for (const [key, val] of Object.entries(v3?.site || {})) await s3.set(key, val);
      for (const [key, val] of Object.entries(v3?.global || {})) await s3.global.set(key, val);
    }
  }
  async function pruneData(keepNames) {
    const keep = new Set(keepNames);
    const idb = W3.indexedDB || (typeof indexedDB !== "undefined" ? indexedDB : null);
    if (typeof idb?.databases !== "function") return;
    try {
      if (!(await idb.databases()).some((d3) => d3.name === DATA_DB)) return;
    } catch {
      return;
    }
    try {
      for (const key of await idbKeys()) {
        if (typeof key !== "string") continue;
        const name = key.split(SEP)[0];
        if (!keep.has(name)) await idbDel(key);
      }
    } catch (e3) {
      logger13.debug("清理插件数据失败", e3);
    }
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/plugin-errors.js
  var logger14 = new Logger("Plugins", "#a7f3d0");
  var stats = /* @__PURE__ */ new Map();
  var listeners3 = /* @__PURE__ */ new Set();
  var BREAKER_LIMIT = 10;
  var BREAKER_WINDOW_MS = 3e4;
  var breaker = null;
  var setBreaker = (fn2) => {
    breaker = fn2;
  };
  var onPluginError = (fn2) => {
    listeners3.add(fn2);
    return () => listeners3.delete(fn2);
  };
  var tripListeners = /* @__PURE__ */ new Set();
  var onPluginTripped = (fn2) => {
    tripListeners.add(fn2);
    return () => tripListeners.delete(fn2);
  };
  function reportPluginError(plugin, where, err) {
    if (!plugin) {
      logger14.error(`${where} 出错`, err);
      return;
    }
    let s3 = stats.get(plugin);
    if (!s3) stats.set(plugin, s3 = { count: 0, last: null, recent: [], tripped: false });
    const now2 = Date.now();
    s3.count++;
    s3.last = { where, message: String(err?.message ?? err).slice(0, 300), at: now2 };
    s3.recent = [...s3.recent.filter((t4) => now2 - t4 < BREAKER_WINDOW_MS), now2];
    logger14.error(`${plugin}(${where})出错`, err);
    for (const fn2 of [...listeners3]) {
      try {
        fn2(plugin, s3);
      } catch {
      }
    }
    if (!s3.tripped && s3.recent.length >= BREAKER_LIMIT && breaker) {
      s3.tripped = true;
      let stopped = false;
      try {
        stopped = breaker(plugin, s3) !== false;
      } catch (e3) {
        logger14.error(`停用 ${plugin} 失败`, e3);
      }
      if (stopped) {
        logger14.warn(`${plugin} 在 ${BREAKER_WINDOW_MS / 1e3} 秒内出错 ${BREAKER_LIMIT} 次,本页已停用`);
        for (const fn2 of [...tripListeners]) {
          try {
            fn2(plugin, s3);
          } catch {
          }
        }
      } else s3.tripped = false;
    }
  }
  function guard(plugin, where, fn2, rethrow = false, live2 = null) {
    if (typeof fn2 !== "function" || !plugin) return fn2;
    return function(...a3) {
      if (live2 && !live2()) return void 0;
      let r3;
      try {
        r3 = fn2.apply(this, a3);
      } catch (e3) {
        reportPluginError(plugin, where, e3);
        if (rethrow) throw e3;
        return void 0;
      }
      if (r3 && typeof r3.then === "function") {
        const report = (e3) => {
          if (!live2 || live2()) reportPluginError(plugin, where, e3);
        };
        return rethrow ? r3.then(void 0, (e3) => {
          report(e3);
          throw e3;
        }) : r3.then(void 0, report);
      }
      return r3;
    };
  }
  function pluginErrorStats() {
    return [...stats.entries()].map(([name, s3]) => ({ name, count: s3.count, last: s3.last, tripped: s3.tripped })).sort((a3, b3) => b3.count - a3.count);
  }
  var pluginErrorsOf = (name) => {
    const s3 = stats.get(name);
    return s3 ? { count: s3.count, last: s3.last, tripped: s3.tripped } : null;
  };
  function resetBreaker(name) {
    const s3 = stats.get(name);
    if (s3) {
      s3.recent = [];
      s3.tripped = false;
    }
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/scope.js
  var logger15 = new Logger("Scope", "#a5b4fc");
  var scopes = /* @__PURE__ */ new Map();
  var current3 = null;
  var currentOwner = () => current3;
  function runAs(name, fn2) {
    const prev = current3;
    current3 = name;
    try {
      return fn2();
    } finally {
      current3 = prev;
    }
  }
  var runUnowned = (fn2) => runAs(null, fn2);
  function bindTo(name, where, fn2, rethrow = false) {
    if (typeof fn2 !== "function") return fn2;
    const s3 = scopes.get(name);
    const live2 = s3 ? s3.live : () => false;
    return guard(name, where, function(...a3) {
      const prev = current3;
      current3 = name;
      try {
        return fn2.apply(this, a3);
      } finally {
        current3 = prev;
      }
    }, rethrow, live2);
  }
  function adopt(fn2, fallback) {
    if (typeof fn2 !== "function") return fn2;
    const owner = current3;
    const scope = owner ? scopes.get(owner) : null;
    return function(...a3) {
      if (scope && !scope.live()) return fallback ? fallback.apply(this, a3) : void 0;
      const prev = current3;
      current3 = owner;
      try {
        return fn2.apply(this, a3);
      } finally {
        current3 = prev;
      }
    };
  }
  function createScope(name) {
    const list2 = /* @__PURE__ */ new Set();
    const ac = typeof AbortController === "function" ? new AbortController() : null;
    let disposed = false, suspended = false;
    const live2 = () => !disposed && !suspended;
    const register = (fn2) => {
      if (typeof fn2 !== "function") return fn2;
      if (disposed) {
        try {
          fn2();
        } catch (e3) {
          logger15.error(`${name} 清理出错`, e3);
        }
        return fn2;
      }
      list2.add(fn2);
      return fn2;
    };
    const unregister = (fn2) => list2.delete(fn2);
    const own = (off4) => {
      if (typeof off4 !== "function") return off4;
      let done = false;
      const once = () => {
        if (done) return;
        done = true;
        list2.delete(once);
        off4();
      };
      register(once);
      return once;
    };
    const as = (fn2) => typeof fn2 === "function" ? function(...a3) {
      const prev = current3;
      current3 = name;
      try {
        return fn2.apply(this, a3);
      } finally {
        current3 = prev;
      }
    } : fn2;
    const g5 = (where, fn2) => guard(name, where, as(fn2), false, live2);
    const t4 = (where, fn2) => guard(name, where, as(fn2), true, live2);
    const unownedNext = (next) => (...x4) => runUnowned(() => next(...x4));
    const insteadOf = (fn2) => typeof fn2 === "function" ? guard(name, "patch:instead", as((args, next, self) => live2() ? fn2(args, unownedNext(next), self) : runUnowned(() => next(...args))), true) : fn2;
    const wrapHooks = (kind2, hooks2) => hooks2 && typeof hooks2 === "object" ? Object.fromEntries(Object.entries(hooks2).map(([k4, v3]) => [k4, t4(`${kind2}:${k4}`, v3)])) : hooks2;
    const wrapItem = (slot, def) => def && typeof def === "object" ? {
      ...def,
      ...Object.fromEntries(["onClick", "onSelect"].filter((k4) => typeof def[k4] === "function").map((k4) => [k4, g5(`${slot}:${k4}`, def[k4])])),
      ...Object.fromEntries(["render", "patch"].filter((k4) => typeof def[k4] === "function" && !(def[k4].prototype && def[k4].prototype.isReactComponent)).map((k4) => [k4, as(def[k4])]))
    } : def;
    const slotGen = /* @__PURE__ */ new Map();
    const addOwnSlotItem = (slot, id, def) => {
      const k4 = `${slot}\0${id}`;
      const prev = slotGen.get(k4);
      if (prev) unregister(prev.once);
      addSlotItem(slot, id, wrapItem(slot, def));
      const rec = {};
      rec.once = own(() => {
        if (slotGen.get(k4) !== rec) return;
        slotGen.delete(k4);
        removeSlotItem(slot, id);
      });
      slotGen.set(k4, rec);
      return rec.once;
    };
    const ctx2 = {
      plugin: name,
      get signal() {
        return ac?.signal;
      },
      get disposed() {
        return disposed;
      },
      /** 插件是否还在运行(没停止、没被熔断);异步工作完成后可以据此决定要不要继续 */
      get live() {
        return live2();
      },
      get pending() {
        return list2.size;
      },
      register,
      // 插件给的回调都包一层,出错记到本插件名下(见 plugin-errors.js)。返回值有意义的(网络改写、渲染钩子、方法补丁)照常抛给调用方
      observe: (selector, opts = {}) => own(observe(selector, { ...opts, added: g5("observe", opts.added), removed: g5("observe", opts.removed) })),
      onRouteChange: (fn2) => own(onRouteChange(g5("route", fn2))),
      onRequest: (m3, fn2) => own(onRequest(m3, g5("onRequest", fn2))),
      onResponse: (m3, fn2) => own(onResponse(m3, g5("onResponse", fn2))),
      rewriteRequest: (m3, fn2) => own(rewriteRequest(m3, t4("rewriteRequest", fn2))),
      rewriteResponse: (m3, fn2) => own(rewriteResponse(m3, t4("rewriteResponse", fn2))),
      onWebSocket: (m3, hooks2) => own(onWebSocket(m3, wrapHooks("WebSocket", hooks2))),
      onEventSource: (m3, hooks2) => own(onEventSource(m3, wrapHooks("EventSource", hooks2))),
      addRenderHook: (type, fn2) => own(addRenderHook(type, t4("renderHook", fn2))),
      subscribe: (ev, fn2) => own(subscribe(ev, g5(`event:${ev}`, fn2))),
      onSlotChange: (slot, fn2) => own(onSlotChange(slot, g5(`slot:${slot}`, fn2))),
      addSlotItem: addOwnSlotItem,
      patch: (obj, method, hooks2) => own(patchMethod(obj, method, hooks2 && typeof hooks2 === "object" ? Object.fromEntries(Object.entries(hooks2).map(([k4, v3]) => [k4, k4 === "instead" ? insteadOf(v3) : t4(`patch:${method}`, v3)])) : hooks2)),
      listen: (target2, type, fn2, opts) => {
        if (!target2?.addEventListener) return () => {
        };
        const wrapped2 = typeof fn2 === "function" ? g5(`listen:${type}`, fn2) : fn2;
        target2.addEventListener(type, wrapped2, opts);
        return own(() => target2.removeEventListener(type, wrapped2, opts));
      },
      setTimeout: (fn2, ms, ...a3) => {
        let off4 = null;
        const run = g5("timer", fn2);
        const id = W3.setTimeout(() => {
          off4?.();
          run(...a3);
        }, ms);
        off4 = own(() => W3.clearTimeout(id));
        return off4;
      },
      setInterval: (fn2, ms, ...a3) => {
        const run = g5("interval", fn2);
        const id = W3.setInterval(() => run(...a3), ms);
        return own(() => W3.clearInterval(id));
      },
      /** 插件自己捕获的错误也可以记到自己名下 */
      reportError: (err, where = "reported") => reportPluginError(name, where, err),
      get data() {
        return dataStoreFor(name);
      }
    };
    const dispose = () => {
      if (disposed) return;
      disposed = true;
      try {
        ac?.abort();
      } catch {
      }
      const fns = [...list2].reverse();
      list2.clear();
      runUnowned(() => {
        for (const fn2 of fns) {
          try {
            fn2();
          } catch (e3) {
            logger15.error(`${name} 清理出错`, e3);
          }
        }
      });
    };
    const suspend = () => {
      suspended = true;
    };
    return { ctx: ctx2, dispose, register, unregister, suspend, live: live2, addSlotItem: addOwnSlotItem };
  }
  function openScope(name) {
    scopes.get(name)?.dispose();
    const s3 = createScope(name);
    scopes.set(name, s3);
    return s3.ctx;
  }
  function closeScope(name) {
    const s3 = scopes.get(name);
    if (!s3) return;
    scopes.delete(name);
    s3.dispose();
  }
  var getScope = (name) => scopes.get(name)?.ctx ?? null;
  var addScopedSlotItem = (name, slot, id, def) => scopes.get(name)?.addSlotItem(slot, id, def) ?? null;
  var suspendScope = (name) => scopes.get(name)?.suspend();
  function ownByCurrent(off4) {
    if (!current3 || typeof off4 !== "function") return off4;
    const s3 = scopes.get(current3);
    if (!s3) return off4;
    let done = false;
    const once = () => {
      if (done) return;
      done = true;
      s3.unregister(once);
      off4();
    };
    s3.register(once);
    return once;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/commands.js
  var logger16 = new Logger("Commands", "#bef264");
  var commands = /* @__PURE__ */ new Map();
  var listeners4 = /* @__PURE__ */ new Set();
  var emit4 = () => {
    for (const l3 of [...listeners4]) {
      try {
        l3();
      } catch {
      }
    }
  };
  var subscribeCommands = (fn2) => {
    listeners4.add(fn2);
    return () => listeners4.delete(fn2);
  };
  function registerCommand(def) {
    if (!def?.id || typeof def.run !== "function") throw new Error("registerCommand 需要 id 和 run");
    const id = String(def.id);
    commands.set(id, { ...def, id, name: def.name || id });
    emit4();
    return () => {
      if (commands.get(id)?.run === def.run) {
        commands.delete(id);
        emit4();
      }
    };
  }
  var getCommands = () => [...commands.values()].filter((c3) => {
    try {
      return c3.when ? !!c3.when() : true;
    } catch {
      return false;
    }
  });
  var getCommand = (id) => commands.get(id) ?? null;
  var sys = () => PlainSettings.plugins.Settings ??= {};
  var userKeybinds = () => sys().keybinds && typeof sys().keybinds === "object" ? sys().keybinds : {};
  function keyFor(id) {
    const u3 = userKeybinds();
    if (Object.prototype.hasOwnProperty.call(u3, id)) return u3[id] || "";
    return normalizeCombo(commands.get(id)?.defaultKey || "");
  }
  function setKeybind(id, combo) {
    Settings.plugins.Settings.keybinds = { ...userKeybinds(), [id]: normalizeCombo(combo || "") };
  }
  function resetKeybind(id) {
    const next = { ...userKeybinds() };
    delete next[id];
    Settings.plugins.Settings.keybinds = next;
  }
  function conflictsOf(id) {
    const k4 = keyFor(id);
    if (!k4) return [];
    return getCommands().filter((c3) => c3.id !== id && keyFor(c3.id) === k4).map((c3) => c3.id);
  }
  async function runCommand(id) {
    const c3 = commands.get(id);
    if (!c3) return false;
    try {
      await c3.run();
      const usage = { ...sys().commandUsage || {} };
      usage[id] = (usage[id] || 0) + 1;
      Settings.plugins.Settings.commandUsage = usage;
      return true;
    } catch (e3) {
      logger16.error(`命令 ${c3.name} 出错`, e3);
      return false;
    }
  }
  var usageOf = (id) => sys().commandUsage?.[id] || 0;
  var MODS = ["Ctrl", "Alt", "Shift", "Meta"];
  var keyName = (k4) => k4 === " " ? "Space" : k4.length === 1 ? k4.toUpperCase() : k4;
  function normalizeCombo(s3) {
    if (!s3) return "";
    const parts = String(s3).split("+").map((x4) => x4.trim()).filter(Boolean);
    const mods = MODS.filter((m3) => parts.some((p3) => p3.toLowerCase() === m3.toLowerCase() || m3 === "Meta" && /^(cmd|command)$/i.test(p3) || m3 === "Ctrl" && /^control$/i.test(p3)));
    const key = parts.find((p3) => !MODS.some((m3) => m3.toLowerCase() === p3.toLowerCase()) && !/^(cmd|command|control)$/i.test(p3));
    return key ? [...mods, keyName(key)].join("+") : "";
  }
  function comboOf(e3) {
    if (["Control", "Alt", "Shift", "Meta"].includes(e3.key)) return "";
    let key = e3.code?.startsWith("Key") ? e3.code.slice(3) : e3.code?.startsWith("Digit") ? e3.code.slice(5) : e3.key;
    if (!key) return "";
    const mods = [e3.ctrlKey && "Ctrl", e3.altKey && "Alt", e3.shiftKey && "Shift", e3.metaKey && "Meta"].filter(Boolean);
    return [...mods, keyName(key)].join("+");
  }
  var isEditable = (el2) => !!el2 && (el2.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el2.tagName));
  var installed5 = false;
  var recording = null;
  function recordNextKey(cb) {
    recording = cb;
    return () => {
      if (recording === cb) recording = null;
    };
  }
  function installKeybinds() {
    if (installed5) return;
    installed5 = true;
    W3.document.addEventListener("keydown", (e3) => {
      const combo = comboOf(e3);
      if (!combo) return;
      if (recording) {
        const cb = recording;
        recording = null;
        e3.preventDefault();
        e3.stopPropagation();
        cb(combo === "Escape" ? null : combo);
        return;
      }
      const hasMod = e3.ctrlKey || e3.altKey || e3.metaKey;
      if (!hasMod && isEditable(e3.composedPath?.()[0] || e3.target)) return;
      const hit = getCommands().find((c3) => keyFor(c3.id) === combo);
      if (!hit) return;
      e3.preventDefault();
      e3.stopPropagation();
      runCommand(hit.id);
    }, true);
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/interceptors.js
  var logger17 = new Logger("Interceptors", "#fca5a5");
  var chains = /* @__PURE__ */ new Map();
  var declared = /* @__PURE__ */ new Set();
  function setSiteInterceptors(list2) {
    declared = new Set(Array.isArray(list2) ? list2 : []);
  }
  function addInterceptor(name, fn2, { id = "", order = 0 } = {}) {
    if (typeof fn2 !== "function") return () => {
    };
    if (!declared.has(name)) logger17.debug(`登记了当前站点没有声明的拦截器 ${name}`);
    let list2 = chains.get(name);
    if (!list2) chains.set(name, list2 = []);
    const entry = { id, fn: fn2, order };
    list2.push(entry);
    list2.sort((a3, b3) => a3.order - b3.order);
    return () => {
      const i3 = list2.indexOf(entry);
      if (i3 >= 0) list2.splice(i3, 1);
    };
  }
  var hasInterceptors = (name) => !!chains.get(name)?.length;
  var withTimeout = (p3, ms) => new Promise((resolve, reject) => {
    const t4 = setTimeout(() => reject(new Error(`超过 ${ms} 毫秒`)), ms);
    Promise.resolve(p3).then((v3) => {
      clearTimeout(t4);
      resolve(v3);
    }, (e3) => {
      clearTimeout(t4);
      reject(e3);
    });
  });
  async function runInterceptors(name, value, { timeout = 3e3 } = {}) {
    let cur = value;
    for (const { id, fn: fn2 } of [...chains.get(name) || []]) {
      let r3;
      try {
        r3 = await withTimeout(fn2(cur), timeout);
      } catch (e3) {
        logger17.error(`拦截器 ${name}(${id})出错或超时,已跳过`, e3);
        continue;
      }
      if (r3 === void 0) continue;
      if (r3 && typeof r3 === "object" && r3.cancel === true) return { value: cur, cancelled: true, by: id };
      cur = r3;
    }
    return { value: cur, cancelled: false, by: null };
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/settings-pages.js
  var pages = /* @__PURE__ */ new Map();
  var listeners5 = /* @__PURE__ */ new Set();
  var emit5 = () => {
    for (const l3 of [...listeners5]) {
      try {
        l3();
      } catch {
      }
    }
  };
  var subscribeSettingsPages = (fn2) => {
    listeners5.add(fn2);
    return () => listeners5.delete(fn2);
  };
  function registerSettingsPage(def) {
    if (!def?.id || !def.component) throw new Error("registerSettingsPage 需要 id 和 component");
    const key = String(def.id);
    const entry = { order: 0, ...def, key, id: `uspp_ask_x_page_${key.replace(/[^\w-]/g, "_")}`, label: def.label || key, custom: true };
    pages.set(key, entry);
    emit5();
    return () => {
      if (pages.get(key) === entry) {
        pages.delete(key);
        emit5();
      }
    };
  }
  var getRegisteredPages = () => [...pages.values()].sort((a3, b3) => (a3.order ?? 0) - (b3.order ?? 0));

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/safemode.js
  var logger18 = new Logger("SafeMode", "#fca5a5");
  var LEGACY_BOOT_KEY = "UserscriptPPBoot";
  var BOOT_KEY2 = `UserscriptPPBoot:${SCRIPT_ID}`;
  var RAPID_MS = 2 * 60 * 1e3;
  var mem = /* @__PURE__ */ new Map();
  var storageOk = true;
  var ss = () => {
    try {
      return W3.sessionStorage || null;
    } catch {
      return null;
    }
  };
  var read = () => {
    try {
      const s3 = ss();
      if (!s3) {
        storageOk = false;
        return mem.get(BOOT_KEY2) || {};
      }
      const v3 = JSON.parse(s3.getItem(BOOT_KEY2) || "null");
      return v3 && typeof v3 === "object" ? v3 : {};
    } catch {
      storageOk = false;
      return mem.get(BOOT_KEY2) || {};
    }
  };
  var write = (v3) => {
    mem.set(BOOT_KEY2, v3);
    try {
      const s3 = ss();
      if (s3) s3.setItem(BOOT_KEY2, JSON.stringify(v3));
      else storageOk = false;
    } catch {
      storageOk = false;
    }
  };
  var bootTrackingAvailable = () => storageOk;
  var active = false;
  var reason = null;
  var previous = {};
  var state2 = {};
  var failedThisBoot = false;
  var healthy = false;
  var isSafeMode = () => active;
  var safeModeReason = () => reason;
  var lastBootInfo = () => ({ lastPlugin: previous.lastPlugin ?? null, failed: previous.failed ?? [] });
  var save = (v3) => {
    state2 = v3;
    write(v3);
  };
  function beginBoot() {
    previous = read();
    try {
      if (GM2.del && GM2.get && GM2.get(LEGACY_BOOT_KEY, null) != null) GM2.del(LEGACY_BOOT_KEY);
    } catch {
    }
    const now2 = Date.now();
    const hash = (() => {
      try {
        return W3.location.hash.includes("uspp-ask-x-safe");
      } catch {
        return false;
      }
    })();
    const rapid = previous.pending && now2 - (previous.at || 0) < RAPID_MS;
    const pending3 = rapid ? previous.pending || 0 : 0;
    if (previous.force) {
      active = true;
      reason = "manual";
    } else if (hash) {
      active = true;
      reason = "url";
    } else if (pending3 >= 2) {
      active = true;
      reason = "crash";
    }
    save({ pending: active ? 0 : pending3 + 1, at: now2, lastPlugin: null, failed: [] });
    if (active) logger18.warn(`已进入安全模式(${reason}):只启动必需插件`);
  }
  function markBootHealthy(delay = 1e4) {
    const done = () => {
      if (healthy) return;
      healthy = true;
      if (state2.pending) save({ ...state2, pending: 0 });
    };
    setTimeout(done, delay);
    try {
      W3.addEventListener("pagehide", () => {
        if (!failedThisBoot) done();
      }, { once: true });
    } catch {
    }
  }
  function noteStarting(name) {
    if (!state2.pending || state2.lastPlugin === name) return;
    save({ ...state2, lastPlugin: name });
  }
  function noteFailed(name) {
    failedThisBoot = true;
    save({ ...state2, failed: [.../* @__PURE__ */ new Set([...state2.failed || [], name])].slice(-10) });
  }
  function reloadInSafeMode() {
    save({ ...state2, force: true });
    W3.location.reload();
  }
  function exitSafeMode() {
    write({ pending: 0, at: Date.now() });
    try {
      if (W3.location.hash.includes("uspp-ask-x-safe")) W3.location.hash = "";
    } catch {
    }
    W3.location.reload();
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/plugins.js
  var perfNow = () => typeof performance !== "undefined" ? performance.now() : Date.now();
  var logger19 = new Logger("PluginManager", "#a5b4fc");
  var StartAt = Object.freeze({
    Init: "Init",
    DOMContentLoaded: "DOMContentLoaded",
    SiteReady: "SiteReady",
    // 旧名:Turbopack 站点上"模块稳定"就是站点就绪
    TurbopackReady: "SiteReady"
  });
  var OptionType2 = Object.freeze({
    STRING: 0,
    NUMBER: 1,
    BIGINT: 2,
    BOOLEAN: 3,
    SELECT: 4,
    SLIDER: 5,
    COMPONENT: 6,
    CUSTOM: 7
  });
  var plugins = {};
  var reachedStages = /* @__PURE__ */ new Set();
  var runtimeRegistered = /* @__PURE__ */ new Set();
  var otherSites = /* @__PURE__ */ new Set();
  var cleanup = /* @__PURE__ */ new Map();
  var definePlugin2 = (def) => def;
  function definePluginSettings2(def, checks) {
    const ds = {
      def,
      checks: checks ?? {},
      pluginName: null,
      get store() {
        if (!this.pluginName) throw new Error("插件注册前不能访问 settings.store");
        return Settings.plugins[this.pluginName];
      },
      get plain() {
        if (!this.pluginName) throw new Error("插件注册前不能访问 settings.plain");
        return PlainSettings.plugins[this.pluginName] ??= {};
      },
      use(keys) {
        const React = getReact();
        const [, force] = React.useReducer((x4) => x4 + 1, 0);
        const name = this.pluginName;
        React.useEffect(() => {
          const prefix = `plugins.${name}.`;
          const fn2 = (_3, path) => {
            const key = path.slice(prefix.length).split(".")[0];
            if (!keys || keys.includes(key)) force();
          };
          SettingsStore.addPrefixChangeListener(prefix, fn2);
          return () => SettingsStore.removePrefixChangeListener(prefix, fn2);
        }, [name]);
        return this.store;
      },
      withPrivateSettings() {
        return this;
      }
    };
    return ds;
  }
  function getSettingDefault(setting) {
    if (!setting) return void 0;
    if (setting.type === OptionType2.SELECT) return setting.options?.find((o3) => o3.default)?.value;
    return setting.default;
  }
  setPluginRegistry((name) => !!plugins[name]);
  setDefaultResolver((pluginName, key) => {
    if (key === "enabled") return void 0;
    const s3 = plugins[pluginName]?.settings?.def?.[key];
    return getSettingDefault(s3);
  });
  var supported = (p3) => !(p3.chromiumOnly && !isChromium());
  function intentOn(name) {
    const p3 = plugins[name];
    if (!p3 || !supported(p3)) return false;
    if (p3.required) return true;
    const stored = PlainSettings.plugins[name]?.enabled;
    if (typeof stored === "boolean") return stored;
    return !!p3.enabledByDefault;
  }
  function dependencyClosure() {
    const need = /* @__PURE__ */ new Set();
    const visit = (name) => {
      for (const d3 of plugins[name]?.dependencies || []) {
        if (!plugins[d3] || need.has(d3)) continue;
        need.add(d3);
        visit(d3);
      }
    };
    for (const name of Object.keys(plugins)) if (intentOn(name)) visit(name);
    return need;
  }
  function isPluginEnabled(name) {
    const p3 = plugins[name];
    if (!p3 || !supported(p3)) return false;
    return intentOn(name) || dependencyClosure().has(name);
  }
  var isEnabledAsDependency = (name) => !!plugins[name] && supported(plugins[name]) && !intentOn(name) && dependencyClosure().has(name);
  function dependentsOf(name) {
    const out = [];
    for (const p3 of Object.values(plugins)) {
      if (p3.name === name || !isPluginEnabled(p3.name)) continue;
      if (allDependencies(p3).has(name)) out.push(p3.name);
    }
    return out;
  }
  function allDependencies(p3, seen2 = /* @__PURE__ */ new Set()) {
    for (const d3 of p3.dependencies || []) {
      if (seen2.has(d3) || !plugins[d3]) continue;
      seen2.add(d3);
      allDependencies(plugins[d3], seen2);
    }
    return seen2;
  }
  var pluginHasPatches = (p3) => Array.isArray(p3.patches) && p3.patches.length > 0;
  function bindMethods(p3) {
    for (const k4 of Object.keys(p3)) {
      if (k4 === "start" || k4 === "stop") continue;
      const v3 = p3[k4];
      if (typeof v3 === "function" && !v3.$$uspp_ask_x_Bound && !(v3.prototype && v3.prototype.isReactComponent) && k4 !== "icon") {
        const bound2 = v3.bind(p3);
        Object.defineProperty(bound2, "$$uspp_ask_x_Bound", { value: true });
        p3[k4] = bound2;
      }
    }
  }
  function addPlugin(def, { runtime: runtime2 = false } = {}) {
    if (!def || !def.name) throw new Error("插件必须有 name");
    if (plugins[def.name]) return false;
    if (def.dev && true) return false;
    if (def.site == null) def.site = runtime2 ? getSite().id : "*";
    if (def.site !== "*" && def.site !== getSite().id) {
      otherSites.add(def.name);
      if (runtime2) logger19.warn(`${def.name} 属于站点 ${def.site},不是当前站点,未注册`);
      return false;
    }
    const p3 = def;
    p3.started = false;
    if (p3.settings) p3.settings.pluginName = p3.name;
    bindMethods(p3);
    PlainSettings.plugins[p3.name] ??= {};
    plugins[p3.name] = p3;
    if (runtime2) runtimeRegistered.add(p3.name);
    return true;
  }
  var patchesNotApplicable = /* @__PURE__ */ new Set();
  var siteHasDriver = () => !!getSite().driver;
  function patchPlan() {
    const plan = {};
    if (!siteHasDriver()) return plan;
    for (const p3 of Object.values(plugins)) {
      if (!pluginHasPatches(p3) || runtimeRegistered.has(p3.name)) continue;
      const on3 = isPluginEnabled(p3.name) && (!isSafeMode() || !!p3.required);
      if (on3 || false) plan[p3.name] = on3;
    }
    return plan;
  }
  var bootPlan = null;
  var pendingReload = /* @__PURE__ */ new Set();
  function registerPatches() {
    if (bootPlan) return;
    for (const p3 of Object.values(plugins)) {
      if (pluginHasPatches(p3) && !runtimeRegistered.has(p3.name) && !siteHasDriver()) patchesNotApplicable.add(p3.name);
    }
    bootPlan = patchPlan();
    for (const [name, enabled] of Object.entries(bootPlan)) {
      const p3 = plugins[name];
      p3.patches.forEach((patch, i3) => {
        try {
          addPatch(patch, p3.name, { checkOnly: !enabled, key: `${p3.name}#${i3}` });
        } catch (e3) {
          logger19.error(`登记 ${p3.name} 的第 ${i3} 条补丁失败`, e3);
        }
      });
    }
  }
  var patchGated = (p3) => !!bootPlan && siteHasDriver() && pluginHasPatches(p3) && !runtimeRegistered.has(p3.name);
  var patchesLive = (p3) => bootPlan?.[p3.name] === true;
  var bootChecked = false;
  var bootEnabled = /* @__PURE__ */ new Map();
  var bootSettings = /* @__PURE__ */ new Map();
  function computeReload() {
    const out = /* @__PURE__ */ new Set();
    if (bootPlan) {
      const now2 = patchPlan();
      for (const name of /* @__PURE__ */ new Set([...Object.keys(bootPlan), ...Object.keys(now2)])) if (!!bootPlan[name] !== !!now2[name]) out.add(name);
    }
    for (const [name, was] of bootEnabled) if (plugins[name] && was !== isPluginEnabled(name)) out.add(name);
    for (const [k4, was] of bootSettings) {
      const i3 = k4.indexOf(".");
      const name = k4.slice(0, i3), key = k4.slice(i3 + 1);
      if (plugins[name] && JSON.stringify(PlainSettings.plugins[name]?.[key] ?? null) !== JSON.stringify(was ?? null)) out.add(name);
    }
    return out;
  }
  function refreshReload() {
    if (!bootChecked) return [];
    const next = computeReload();
    const added = [...next].filter((n2) => !pendingReload.has(n2));
    const changed = added.length || [...pendingReload].some((n2) => !next.has(n2));
    pendingReload.clear();
    for (const n2 of next) pendingReload.add(n2);
    if (changed) dispatch(Events.RELOAD_NEEDED, { reason: "settings", plugins: [...pendingReload], added });
    return added;
  }
  var restartKeys = (p3) => Object.entries(p3?.settings?.def || {}).filter(([, s3]) => s3 && s3.restartNeeded).map(([k4]) => k4);
  function bootSnapshot() {
    if (bootChecked) return;
    for (const p3 of Object.values(plugins)) {
      if (p3.requiresRestart) bootEnabled.set(p3.name, isPluginEnabled(p3.name));
      for (const k4 of restartKeys(p3)) bootSettings.set(`${p3.name}.${k4}`, JSON.parse(JSON.stringify(PlainSettings.plugins[p3.name]?.[k4] ?? null)));
    }
    bootChecked = true;
  }
  var checkReload = () => refreshReload();
  function noteRestartSetting(name, key, before) {
    const k4 = `${name}.${key}`;
    if (!bootSettings.has(k4)) bootSettings.set(k4, before);
    return refreshReload();
  }
  function checkPatchPlan() {
    bootSnapshot();
    const added = [...computeReload()].filter((n2) => !pendingReload.has(n2));
    for (const n2 of computeReload()) pendingReload.add(n2);
    if (added.length) logger19.info(`补丁要重新加载页面才生效:${added.join(", ")}`);
    return added;
  }
  function pluginSlots(p3) {
    const out = { ...p3.slots || {} };
    const aliases = getSite().pluginAliases || {};
    for (const [field3, map] of Object.entries(aliases)) {
      if (p3[field3] == null || typeof map !== "function") continue;
      let extra = null;
      try {
        extra = map(p3[field3], p3);
      } catch (e3) {
        logger19.error(`${p3.name}.${field3} 转换失败`, e3);
      }
      for (const [slot, v3] of Object.entries(extra || {})) {
        if (v3 == null) continue;
        out[slot] = out[slot] ? [].concat(out[slot], v3) : v3;
      }
    }
    return out;
  }
  function track(name, fn2) {
    let list2 = cleanup.get(name);
    if (!list2) cleanup.set(name, list2 = []);
    list2.push(fn2);
  }
  function runCleanup(name) {
    const list2 = cleanup.get(name) || [];
    cleanup.delete(name);
    for (const fn2 of list2.reverse()) {
      try {
        fn2();
      } catch (e3) {
        logger19.error(`${name} 清理出错`, e3);
      }
    }
  }
  function subscribeZustand(p3) {
    for (const [storeName, conf] of Object.entries(p3.zustand || {})) {
      let unsub = null, cancelled = false;
      const attach = (store2) => {
        if (cancelled) return;
        const handler = bindTo(p3.name, `zustand:${storeName}`, (cur, prev) => conf.handler.call(p3, cur, prev));
        if (conf.selector) {
          if (store2.subscribe.length >= 2) {
            try {
              unsub = store2.subscribe(conf.selector, handler);
              if (typeof unsub === "function") return;
            } catch {
            }
          }
          let last3 = conf.selector(store2.getState());
          unsub = store2.subscribe((state4) => {
            const next = conf.selector(state4);
            if (Object.is(next, last3)) return;
            const prev = last3;
            last3 = next;
            handler(next, prev);
          });
        } else {
          unsub = store2.subscribe(handler);
        }
      };
      const store = findStore(storeName);
      let cancelWait = null;
      if (store) attach(store);
      else cancelWait = waitFor2(filters.byStoreName(storeName), (m3) => {
        const key = "use" + storeName.replace(/^use/, "").replace(/Store$/, "") + "Store";
        attach(m3[key]);
      });
      track(p3.name, () => {
        cancelled = true;
        cancelWait?.();
        if (typeof unsub === "function") unsub();
      });
    }
  }
  function startPlugin(p3, stack = []) {
    if (typeof p3 === "string") p3 = plugins[p3];
    if (!p3) return false;
    if (p3.started) return true;
    if (diag.disablePlugins.includes(p3.name)) {
      trace("plugin.start.skipped", p3.name);
      return false;
    }
    trace("plugin.start", p3.name);
    if (stack.includes(p3.name)) {
      logger19.error(`发现循环依赖:${[...stack, p3.name].join(" -> ")}`);
      return false;
    }
    for (const dep of p3.dependencies || []) {
      const d3 = plugins[dep];
      if (!d3) {
        logger19.warn(`${p3.name} 依赖的插件 ${dep} 不存在`);
        return false;
      }
      if (!d3.started) {
        logger19.debug(`${p3.name} 依赖的插件 ${dep} 没在运行,暂不启动`);
        return false;
      }
    }
    noteStarting(p3.name);
    p3.startError = null;
    resetBreaker(p3.name);
    const t0 = perfNow();
    const ctx2 = openScope(p3.name);
    p3.suspended = false;
    let finishStart;
    p3.startSettled = new Promise((r3) => {
      finishStart = r3;
    });
    p3.finishStart = finishStart;
    ctx2.fetchExternal = fetchExternalFor(p3.name, p3.connect);
    try {
      if (p3.managedStyle) {
        enableStyle(p3.managedStyle);
        if (!pluginHasPatches(p3)) track(p3.name, () => disableStyle(p3.managedStyle));
      }
      const started = runAs(p3.name, () => p3.start?.(ctx2));
      if (started && typeof started.then === "function") {
        const pr = p3.startPromise = Promise.resolve(started).then(() => {
          if (p3.startPromise !== pr) return;
          const from = pluginPhase(p3);
          p3.startPromise = null;
          resetBreaker(p3.name);
          finishStart();
          phaseChanged([{ name: p3.name, from, to: pluginPhase(p3) }]);
        }, (e3) => {
          if (p3.startPromise !== pr) return;
          p3.startPromise = null;
          logger19.error(`启动 ${p3.name} 失败(async start)`, e3);
          afterReconcile(() => {
            if (!p3.started || p3.startPromise) return;
            const from = pluginPhase(p3);
            stopPlugin(p3);
            p3.startError = e3;
            p3.startFailedAsync = true;
            noteFailed(p3.name);
            phaseChanged([{ name: p3.name, from, to: pluginPhase(p3) }]);
            reconcile(affectedBy(p3.name));
          });
        });
      } else finishStart();
      for (const c3 of p3.commands || []) {
        if (!c3) continue;
        track(p3.name, registerCommand({ ...c3, run: bindTo(p3.name, `command:${c3.id ?? c3.name}`, c3.run, true), id: String(c3.id ?? c3.name).includes(".") ? String(c3.id ?? c3.name) : `${p3.name}.${c3.id ?? c3.name}`, plugin: p3.name }));
      }
      for (const [name, fn2] of Object.entries(p3.interceptors || {})) {
        if (typeof fn2 === "function") track(p3.name, addInterceptor(name, bindTo(p3.name, `interceptor:${name}`, fn2.bind(p3), true), { id: p3.name }));
      }
      for (const page2 of p3.settingsPages || []) {
        if (page2) track(p3.name, registerSettingsPage({ ...page2, plugin: p3.name }));
      }
      const addDefSlots = () => {
        for (const [slot, value] of Object.entries(pluginSlots(p3))) {
          const list2 = Array.isArray(value) ? value : [value];
          list2.forEach((item, i3) => {
            if (!item) return;
            addScopedSlotItem(p3.name, slot, list2.length > 1 ? `${p3.name}:${i3}` : p3.name, item);
          });
        }
      };
      if (p3.startPromise) p3.startPromise.then(() => {
        if (p3.started && !p3.startPromise && getScope(p3.name) === ctx2) addDefSlots();
      });
      else addDefSlots();
      for (const [ev, handler] of Object.entries(p3.events || {})) {
        const off4 = subscribe(ev, bindTo(p3.name, `event:${ev}`, (data) => handler.call(p3, data)));
        track(p3.name, off4);
      }
      if (p3.zustand) subscribeZustand(p3);
      if (typeof p3.onSettingsChange === "function") {
        const prefix = `plugins.${p3.name}.`;
        const call2 = bindTo(p3.name, "onSettingsChange", (v3, path) => p3.onSettingsChange(v3, path));
        const fn2 = (v3, path) => {
          if (path !== `${prefix}enabled`) call2(v3, path);
        };
        SettingsStore.addPrefixChangeListener(prefix, fn2);
        track(p3.name, () => SettingsStore.removePrefixChangeListener(prefix, fn2));
      }
      p3.started = true;
      p3.tripped = false;
      resetBreaker(p3.name);
      p3.startMs = Math.round((perfNow() - t0) * 10) / 10;
      logger19.debug(`已启动 ${p3.name}(${p3.startMs} ms)`);
      return true;
    } catch (e3) {
      logger19.error(`启动 ${p3.name} 失败`, e3);
      p3.startError = e3;
      p3.startFailedAsync = false;
      noteFailed(p3.name);
      finishStart();
      try {
        runAs(p3.name, () => p3.stop?.(ctx2));
      } catch (e22) {
        logger19.error(`${p3.name}.stop 出错`, e22);
      }
      runCleanup(p3.name);
      closeScope(p3.name);
      if (p3.managedStyle && !pluginHasPatches(p3)) disableStyle(p3.managedStyle);
      p3.started = false;
      return false;
    }
  }
  setBreaker((name) => {
    const p3 = plugins[name];
    if (!p3 || p3.required || !p3.started) return false;
    const before = phasesOf([name, ...dependentsOf(name)]);
    p3.tripped = true;
    const names = [name, ...dependentsOf(name)];
    for (const n2 of names) {
      suspendScope(n2);
      if (plugins[n2]) plugins[n2].suspended = true;
    }
    phaseChanged(diffPhases(before));
    queueMicrotask(() => reconcile(names));
    return true;
  });
  function slowestStarts(limit = 5) {
    return Object.values(plugins).filter((p3) => p3.started && typeof p3.startMs === "number").sort((a3, b3) => b3.startMs - a3.startMs).slice(0, limit).map((p3) => ({ name: p3.name, ms: p3.startMs }));
  }
  function stopPlugin(p3) {
    if (typeof p3 === "string") p3 = plugins[p3];
    if (!p3) return false;
    if (!p3.started) return true;
    try {
      runAs(p3.name, () => p3.stop?.(getScope(p3.name) ?? void 0));
    } catch (e3) {
      logger19.error(`${p3.name}.stop 出错`, e3);
    }
    runCleanup(p3.name);
    closeScope(p3.name);
    if (p3.managedStyle && !pluginHasPatches(p3)) {
      try {
        disableStyle(p3.managedStyle);
      } catch (e3) {
        logger19.error(e3);
      }
    }
    for (const sel2 of p3.cleanupSelectors || []) {
      try {
        document.querySelectorAll(sel2).forEach((el2) => el2.remove());
      } catch (e3) {
        logger19.error(`${p3.name} 清理选择器 ${sel2} 出错`, e3);
      }
    }
    p3.started = false;
    p3.startPromise = null;
    p3.suspended = false;
    p3.finishStart?.();
    logger19.debug(`已停止 ${p3.name}`);
    return true;
  }
  function shouldRun(p3, seen2 = /* @__PURE__ */ new Set()) {
    if (!isPluginEnabled(p3.name)) return false;
    if (patchGated(p3) && !patchesLive(p3)) return false;
    if (isSafeMode() && !p3.required) return false;
    if (!reachedStages.has(p3.startAt ?? StartAt.Init)) return false;
    if (p3.tripped) return false;
    for (const d3 of p3.dependencies || []) {
      const q4 = plugins[d3];
      if (!q4 || seen2.has(d3)) return false;
      if (q4.startError && !q4.started) return false;
      if (!shouldRun(q4, /* @__PURE__ */ new Set([...seen2, p3.name]))) return false;
    }
    return true;
  }
  var depsRunning = (p3) => (p3.dependencies || []).every((d3) => plugins[d3]?.started);
  function withRelated(names) {
    const out = new Set(names);
    for (let grew = true; grew; ) {
      grew = false;
      for (const n2 of [...out]) {
        const p3 = plugins[n2];
        if (!p3) continue;
        for (const d3 of allDependencies(p3)) if (!out.has(d3)) {
          out.add(d3);
          grew = true;
        }
      }
      for (const q4 of Object.values(plugins)) {
        if (out.has(q4.name)) continue;
        for (const d3 of allDependencies(q4)) if (out.has(d3)) {
          out.add(q4.name);
          grew = true;
          break;
        }
      }
    }
    return out;
  }
  function pluginPhase(p3) {
    if (typeof p3 === "string") p3 = plugins[p3];
    if (!p3) return "missing";
    if (p3.tripped) return "tripped";
    if (p3.started && p3.suspended) return "blocked";
    if (p3.started) return p3.startPromise ? "starting" : "running";
    if (p3.startError) return "failed";
    if (!isPluginEnabled(p3.name)) return patchGated(p3) && patchesLive(p3) ? "reloadToDisable" : "idle";
    if (patchGated(p3) && !patchesLive(p3)) return "reloadToEnable";
    if (isSafeMode() && !p3.required) return "safeMode";
    if (!reachedStages.has(p3.startAt ?? StartAt.Init)) return "waiting";
    if ((p3.dependencies || []).some((d3) => !plugins[d3]?.started)) return "blocked";
    return "idle";
  }
  function pluginStatus(p3) {
    if (typeof p3 === "string") p3 = plugins[p3];
    const phase = pluginPhase(p3);
    if (!p3) return { phase, reason: "missing", detail: null };
    if (phase === "failed") return { phase, reason: p3.startFailedAsync ? "startRejected" : "startThrew", detail: String(p3.startError?.message ?? p3.startError ?? "") };
    if (phase === "tripped") return { phase, reason: "tooManyErrors", detail: null };
    if (phase === "idle") return { phase, reason: isPluginEnabled(p3.name) && diag.disablePlugins.includes(p3.name) ? "debugDisabled" : "off", detail: null };
    if (phase !== "blocked") return { phase, reason: phase, detail: null };
    const walk = (q4, seen2) => {
      for (const d3 of q4.dependencies || []) {
        const dep = plugins[d3];
        if (!dep) return { reason: "depMissing", detail: d3 };
        if (seen2.has(d3)) return { reason: "depCycle", detail: d3 };
        if (dep.started && !dep.suspended) {
          const r4 = walk(dep, /* @__PURE__ */ new Set([...seen2, q4.name]));
          if (r4) return r4;
          continue;
        }
        if (diag.disablePlugins.includes(d3)) return { reason: "depDisabled", detail: d3 };
        const ph = pluginPhase(dep);
        if (ph === "waiting") return { reason: "depWaiting", detail: d3 };
        if (ph === "reloadToEnable") return { reason: "depReload", detail: d3 };
        if (ph === "safeMode") return { reason: "depSafeMode", detail: d3 };
        if (ph === "blocked") return walk(dep, /* @__PURE__ */ new Set([...seen2, q4.name])) || { reason: "depStopped", detail: d3 };
        return { reason: "depStopped", detail: d3 };
      }
      return null;
    };
    const r3 = (p3.started && p3.suspended ? { reason: "depStopped", detail: (p3.dependencies || []).find((d3) => plugins[d3]?.tripped || plugins[d3]?.suspended) ?? null } : null) || walk(p3, /* @__PURE__ */ new Set()) || { reason: "depStopped", detail: null };
    return { phase, ...r3 };
  }
  var canRestartPlugin = (p3) => {
    const s3 = pluginStatus(p3);
    return s3.phase === "tripped" || s3.phase === "failed" || s3.phase === "blocked" && s3.reason === "depStopped";
  };
  var phasesOf = (names) => new Map([...names].filter((n2) => plugins[n2]).map((n2) => [n2, pluginPhase(n2)]));
  var diffPhases = (before) => [...before].map(([name, from]) => ({ name, from, to: pluginPhase(name) })).filter((c3) => c3.from !== c3.to);
  function phaseChanged(changes) {
    if (!changes.length) return;
    try {
      dispatch(Events.PLUGIN_PHASE, { changes });
    } catch (e3) {
      logger19.error("阶段通知出错", e3);
    }
  }
  var reconciling = false;
  var reconcileAgain = null;
  var settled = [];
  function afterReconcile(fn2) {
    if (reconciling) settled.push(fn2);
    else fn2();
  }
  function reconcile(names) {
    const set = names ? withRelated(names) : new Set(Object.keys(plugins));
    if (reconciling) {
      for (const n2 of set) (reconcileAgain ??= /* @__PURE__ */ new Set()).add(n2);
      return [];
    }
    reconciling = true;
    const failed2 = [];
    const before = phasesOf(set);
    try {
      let todo = set;
      while (todo) {
        reconcileAgain = null;
        const list2 = [...todo].map((n2) => plugins[n2]).filter(Boolean);
        const toStop = list2.filter((p3) => p3.started && (p3.suspended || !shouldRun(p3)));
        toStop.sort((a3, b3) => allDependencies(b3).size - allDependencies(a3).size);
        for (const p3 of toStop) stopPlugin(p3);
        list2.sort((a3, b3) => allDependencies(a3).size - allDependencies(b3).size);
        for (const p3 of list2) {
          if (p3.started || p3.startError || !shouldRun(p3) || !depsRunning(p3)) continue;
          if (!startPlugin(p3)) failed2.push(p3);
        }
        if (reconcileAgain) {
          for (const n2 of reconcileAgain) if (!before.has(n2) && plugins[n2]) before.set(n2, pluginPhase(n2));
        }
        todo = reconcileAgain;
      }
    } finally {
      reconciling = false;
      reconcileAgain = null;
    }
    phaseChanged(diffPhases(before));
    try {
      refreshReload();
    } catch (e3) {
      logger19.error("重算要刷新的插件出错", e3);
    }
    while (settled.length && !reconciling) {
      try {
        settled.shift()();
      } catch (e3) {
        logger19.error("收敛后续步骤出错", e3);
      }
    }
    return failed2;
  }
  function retryPlugins(names) {
    for (const n2 of names) if (plugins[n2]?.startError) plugins[n2].startError = null;
    reconcile(names);
    return names.filter((n2) => plugins[n2] && isPluginEnabled(n2) && !plugins[n2].started);
  }
  var affectedBy = (name) => {
    const p3 = plugins[name];
    if (!p3) return [];
    const out = /* @__PURE__ */ new Set([name, ...allDependencies(p3)]);
    for (const q4 of Object.values(plugins)) if (allDependencies(q4).has(name)) out.add(q4.name);
    return [...out];
  };
  SettingsStore.addPrefixChangeListener("plugins.", (_3, path) => {
    const parts = path.split(".");
    if (parts.length < 3 || !plugins[parts[1]]) return;
    if (parts[2] !== "enabled") {
      if (parts.length === 3 && restartKeys(plugins[parts[1]]).includes(parts[2])) refreshReload();
      return;
    }
    if (parts.length !== 3) return;
    const p3 = plugins[parts[1]];
    if (!isPluginEnabled(p3.name) && (p3.startError || p3.tripped)) clearFailure(p3);
    reconcile(affectedBy(parts[1]));
  });
  function clearFailure(p3) {
    p3.startError = null;
    if (p3.tripped) {
      p3.tripped = false;
      resetBreaker(p3.name);
    }
  }
  function setIntent(p3, on3) {
    clearFailure(p3);
    if (intentOn(p3.name) === on3) {
      reconcile(affectedBy(p3.name));
      return;
    }
    Settings.plugins[p3.name].enabled = on3;
  }
  function startPluginApi(p3) {
    if (typeof p3 === "string") p3 = plugins[p3];
    if (!p3) return false;
    const was = isPluginEnabled(p3.name);
    setIntent(p3, true);
    if (!was && isPluginEnabled(p3.name)) dispatch(Events.PLUGIN_TOGGLE, { name: p3.name, enabled: true });
    return !!p3.started;
  }
  function stopPluginApi(p3) {
    if (typeof p3 === "string") p3 = plugins[p3];
    if (!p3 || p3.required) return false;
    const was = isPluginEnabled(p3.name);
    setIntent(p3, false);
    if (was && !isPluginEnabled(p3.name)) dispatch(Events.PLUGIN_TOGGLE, { name: p3.name, enabled: false });
    return !p3.started;
  }
  var settle3 = (name) => new Promise((resolve) => afterReconcile(() => {
    const p3 = plugins[name];
    const pending3 = p3?.startPromise ? p3.startSettled : null;
    (pending3 || Promise.resolve()).then(() => new Promise((r3) => setTimeout(r3, 0))).then(() => afterReconcile(() => resolve(pluginPhase(name))));
  }));
  function startPluginAsync(p3) {
    const name = typeof p3 === "string" ? p3 : p3?.name;
    startPluginApi(name);
    return settle3(name);
  }
  function stopPluginAsync(p3) {
    const name = typeof p3 === "string" ? p3 : p3?.name;
    stopPluginApi(name);
    return settle3(name);
  }
  function setPluginEnabled(name, on3) {
    const p3 = plugins[name];
    if (!p3 || p3.required) return false;
    on3 = !!on3;
    const was = isPluginEnabled(name);
    const before = new Set(pendingReload);
    setIntent(p3, on3);
    if (was !== isPluginEnabled(name)) dispatch(Events.PLUGIN_TOGGLE, { name, enabled: isPluginEnabled(name) });
    return pendingReload.has(name) || [...pendingReload].some((n2) => !before.has(n2));
  }
  function restartPlugin(name) {
    const p3 = plugins[name];
    if (!p3) return false;
    for (const n2 of [name, ...allDependencies(p3)]) if (plugins[n2]) clearFailure(plugins[n2]);
    reconcile(affectedBy(name));
    dispatch(Events.PLUGIN_TOGGLE, { name, enabled: isPluginEnabled(name) });
    return !!p3.started;
  }
  function togglePlugin(name, enabled) {
    if (typeof enabled === "boolean") return setPluginEnabled(name, enabled);
    const p3 = plugins[name];
    if (!p3) return false;
    if (p3.required || isEnabledAsDependency(name)) return false;
    if (p3.tripped && intentOn(name)) {
      clearFailure(p3);
      reconcile(affectedBy(name));
      dispatch(Events.PLUGIN_TOGGLE, { name, enabled: true });
      return false;
    }
    return setPluginEnabled(name, !intentOn(name));
  }
  function registerPlugin(def) {
    if (!addPlugin(def, { runtime: true })) return false;
    const known = Settings.plugins.Settings?.knownPlugins;
    if (known && known[def.name] == null) {
      const now2 = Date.now();
      known[def.name] = now2 - now2 % DAY_MS2;
    }
    reconcile([def.name]);
    return true;
  }
  var STALE_MS2 = 90 * 24 * 60 * 60 * 1e3;
  var DAY_MS2 = 24 * 60 * 60 * 1e3;
  function cleanStaleSettings(now2 = Date.now()) {
    const sys4 = Settings.plugins.Settings;
    if (!PlainSettings.plugins.Settings?.pluginsLastSeen || typeof PlainSettings.plugins.Settings.pluginsLastSeen !== "object") sys4.pluginsLastSeen = {};
    const seen2 = sys4.pluginsLastSeen;
    const plain = PlainSettings.plugins.Settings.pluginsLastSeen;
    const present = (name) => !!plugins[name] || otherSites.has(name);
    const today = now2 - now2 % DAY_MS2;
    for (const name of Object.keys(plugins)) if (!(now2 - (plain[name] || 0) < DAY_MS2)) seen2[name] = today;
    const keep = /* @__PURE__ */ new Set([...Object.keys(plugins), ...otherSites]);
    for (const name of Object.keys(PlainSettings.plugins)) {
      if (present(name)) continue;
      const at = plain[name];
      if (!at) {
        seen2[name] = today;
        keep.add(name);
        continue;
      }
      if (now2 - at < STALE_MS2) {
        keep.add(name);
        continue;
      }
      delete Settings.plugins[name];
      delete seen2[name];
      logger19.info(`插件 ${name} 已 ${Math.round((now2 - at) / DAY_MS2)} 天没出现,删除它的设置和数据`);
    }
    for (const name of Object.keys(plain)) if (!present(name) && now2 - plain[name] < STALE_MS2) keep.add(name);
    return [...keep];
  }
  function recordKnownPlugins() {
    const s3 = Settings.plugins.Settings;
    if (!s3) return;
    if (!PlainSettings.plugins.Settings.knownPlugins || typeof PlainSettings.plugins.Settings.knownPlugins !== "object") s3.knownPlugins = {};
    const known = s3.knownPlugins;
    const now2 = Date.now();
    const today = now2 - now2 % DAY_MS2;
    for (const name of Object.keys(plugins)) if (known[name] == null) known[name] = today;
  }
  function enforceDependencies() {
    for (const p3 of Object.values(plugins)) {
      if (!isPluginEnabled(p3.name)) continue;
      for (const d3 of p3.dependencies || []) if (!plugins[d3]) logger19.warn(`${p3.name} 依赖的插件 ${d3} 不在当前站点`);
    }
    if (PlainSettings.plugins.Settings && PlainSettings.plugins.Settings.enabled === false) Settings.plugins.Settings.enabled = true;
  }
  function startAllAt(stage) {
    reachedStages.add(stage);
    return reconcile(Object.values(plugins).filter((p3) => (p3.startAt ?? StartAt.Init) === stage).map((p3) => p3.name));
  }
  function sensitiveKeys(name) {
    const def = plugins[name]?.settings?.def;
    return def ? Object.keys(def).filter((k4) => def[k4]?.sensitive) : [];
  }
  function getVisibleSettings(p3) {
    const def = p3?.settings?.def;
    if (!def) return [];
    return Object.entries(def).filter(([, s3]) => s3 && !s3.hidden && s3.type !== OptionType2.CUSTOM);
  }
  function migratePluginSettings(name, ...oldNames) {
    const all = PlainSettings.plugins;
    const cur = all[name];
    if (cur && Object.keys(cur).length) return false;
    for (const old of oldNames) {
      if (old !== name && all[old] && typeof all[old] === "object") {
        Settings.plugins[name] = { ...all[old] };
        delete Settings.plugins[old];
        logger19.info(`已把插件设置 ${old} 迁移到 ${name}`);
        return true;
      }
    }
    return false;
  }
  function migratePluginSetting(pluginName, newKey, oldKey) {
    const s3 = PlainSettings.plugins[pluginName];
    if (!s3 || !(oldKey in s3) || newKey in s3) return false;
    Settings.plugins[pluginName][newKey] = s3[oldKey];
    delete Settings.plugins[pluginName][oldKey];
    return true;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/backup.js
  var logger20 = new Logger("Backup", "#93c5fd");
  var BACKUP_FORMAT = "userscript-pp-settings";
  var clone3 = (v3) => parseStored(serialize(v3)) ?? JSON.parse(serialize(v3));
  function exportSettings({ includeSensitive = false } = {}) {
    const settings26 = clone3(PlainSettings);
    if (!includeSensitive) {
      for (const name of Object.keys(settings26.plugins || {})) {
        for (const k4 of sensitiveKeys(name)) if (settings26.plugins[name] && k4 in settings26.plugins[name]) delete settings26.plugins[name][k4];
      }
    }
    return { format: BACKUP_FORMAT, version: VERSION, exportedAt: (/* @__PURE__ */ new Date()).toISOString(), settings: settings26 };
  }
  async function exportSettingsWithData(opts = {}) {
    const out = exportSettings(opts);
    out.data = await exportData(Object.keys(plugins));
    return out;
  }
  function parseBackup(text) {
    let obj;
    try {
      obj = typeof text === "string" ? JSON.parse(text) : text;
    } catch {
      throw new Error("This file is not valid JSON.");
    }
    const settings26 = obj && obj.format === BACKUP_FORMAT ? obj.settings : obj;
    const data = parseStored(settings26);
    if (!data) throw new Error("No Userscript++ settings found in this file.");
    const names = Object.keys(data.plugins);
    const s3 = data.plugins.Settings || {};
    const parts = s3.sites && typeof s3.sites === "object" ? Object.values(s3.sites) : [];
    const themes = parts.reduce((n2, p3) => n2 + (Array.isArray(p3?.themes) ? p3.themes.length : 0), Array.isArray(s3.themes) ? s3.themes.length : 0);
    const pluginData = obj && obj.format === BACKUP_FORMAT && obj.data && typeof obj.data === "object" ? obj.data : null;
    return {
      settings: data,
      data: pluginData,
      summary: {
        dataPlugins: pluginData ? Object.keys(pluginData).length : 0,
        plugins: names.length,
        enabled: names.filter((n2) => data.plugins[n2]?.enabled === true).length,
        themes,
        sites: parts.length,
        quickCss: parts.some((p3) => typeof p3?.customCSS === "string" && p3.customCSS.length > 0) || typeof s3.customCSS === "string" && s3.customCSS.length > 0,
        version: obj?.version ?? null,
        exportedAt: obj?.exportedAt ?? null
      }
    };
  }
  function checkValue(def, check4, v3) {
    if (!def) return null;
    const t4 = def.type;
    if (t4 === OptionType2.BOOLEAN && typeof v3 !== "boolean") return "expected true or false";
    if ((t4 === OptionType2.NUMBER || t4 === OptionType2.SLIDER) && !(typeof v3 === "number" && Number.isFinite(v3))) return "expected a number";
    if (t4 === OptionType2.SLIDER && (v3 < def.min || v3 > def.max)) return `expected ${def.min}–${def.max}`;
    if (t4 === OptionType2.BIGINT && typeof v3 !== "bigint") return "expected an integer";
    if (t4 === OptionType2.STRING && typeof v3 !== "string") return "expected text";
    if (t4 === OptionType2.SELECT && !(def.options || []).some((o3) => o3.value === v3)) return "not one of the options";
    if (typeof check4?.isValid === "function") {
      let r3;
      try {
        r3 = check4.isValid(v3);
      } catch (e3) {
        return e3?.message || "invalid value";
      }
      if (r3 === false) return "invalid value";
      if (typeof r3 === "string") return r3;
    }
    return null;
  }
  function sanitizeImport(data) {
    const invalid = [];
    for (const [name, conf] of Object.entries(data?.plugins || {})) {
      if (!conf || typeof conf !== "object" || Array.isArray(conf)) {
        delete data.plugins[name];
        invalid.push({ plugin: name, key: "*", reason: "not an object" });
        continue;
      }
      const p3 = plugins[name];
      if (!p3) continue;
      if ("enabled" in conf && typeof conf.enabled !== "boolean") {
        delete conf.enabled;
        invalid.push({ plugin: name, key: "enabled", reason: "expected true or false" });
      }
      const def = p3.settings?.def || {};
      const checks = p3.settings?.checks || {};
      for (const key of Object.keys(conf)) {
        if (key === "enabled" || !(key in def)) continue;
        const why = checkValue(def[key], checks[key], conf[key]);
        if (why) {
          delete conf[key];
          invalid.push({ plugin: name, key, reason: why });
        }
      }
    }
    return invalid;
  }
  function previewImport(settings26) {
    const data = clone3(settings26);
    const invalid = sanitizeImport(data);
    const turnOn = [], turnOff = [];
    let changed = 0;
    for (const [name, p3] of Object.entries(plugins)) {
      if (p3.required || p3.hidden) continue;
      const inc = data.plugins?.[name];
      const next = typeof inc?.enabled === "boolean" ? inc.enabled : !!p3.enabledByDefault;
      const now2 = isPluginEnabled(name);
      if (next !== now2) (next ? turnOn : turnOff).push(name);
      for (const key of Object.keys(p3.settings?.def || {})) {
        if (inc && key in inc && serialize(inc[key]) !== serialize(PlainSettings.plugins[name]?.[key])) changed++;
      }
    }
    return { turnOn, turnOff, changed, invalid };
  }
  var UNDO_KEY = "UserscriptPPImportUndo";
  var UNDO_MS = 7 * 24 * 60 * 60 * 1e3;
  var undoCache;
  async function readUndo() {
    if (undoCache !== void 0) return undoCache;
    let v3 = null;
    try {
      v3 = GM2.get ? await GM2.get(UNDO_KEY) : null;
    } catch {
      v3 = null;
    }
    if (typeof v3 === "string") {
      try {
        v3 = JSON.parse(v3);
      } catch {
        v3 = null;
      }
    }
    undoCache = v3 && typeof v3 === "object" && Date.now() - (v3.at || 0) < UNDO_MS ? v3 : null;
    return undoCache;
  }
  async function writeUndo(v3) {
    undoCache = v3;
    try {
      if (!GM2.set) return;
      const r3 = v3 ? GM2.set(UNDO_KEY, JSON.stringify(v3)) : GM2.del ? GM2.del(UNDO_KEY) : GM2.set(UNDO_KEY, "");
      if (r3 && typeof r3.then === "function") await r3;
    } catch (e3) {
      logger20.warn("保存导入前的设置失败", e3);
    }
  }
  var canUndoImport = () => !!undoCache;
  async function lastImport() {
    const u3 = await readUndo();
    return u3 ? { at: u3.at } : null;
  }
  async function apply4(data, pluginData) {
    const before = Object.fromEntries(Object.keys(plugins).map((n2) => [n2, isPluginEnabled(n2)]));
    const reloadBefore = new Set(pendingReload);
    for (const name of Object.keys(plugins)) data.plugins[name] ??= {};
    replaceAll(data);
    for (const [name, was] of Object.entries(before)) {
      const now2 = isPluginEnabled(name);
      if (was !== now2) dispatch(Events.PLUGIN_TOGGLE, { name, enabled: now2 });
    }
    try {
      reconcile();
    } catch (e3) {
      logger20.error("导入后启停插件失败", e3);
    }
    try {
      checkReload();
    } catch (e3) {
      logger20.error("重算要刷新的插件出错", e3);
    }
    const reload = [...pendingReload].some((n2) => !reloadBefore.has(n2));
    await saveNow({ flushBackup: true });
    if (pluginData) {
      try {
        await importData(pluginData);
      } catch (e3) {
        logger20.error("导入插件数据失败", e3);
      }
    }
    return reload;
  }
  var lastInvalid = [];
  var lastImportInvalid = () => lastInvalid.slice();
  async function importSettings(settings26, { data: pluginData } = {}) {
    const data = clone3(settings26);
    data.plugins ??= {};
    lastInvalid = sanitizeImport(data);
    if (lastInvalid.length) logger20.warn(`导入时丢掉了 ${lastInvalid.length} 个不合法的设置项`, lastInvalid);
    for (const name of Object.keys(PlainSettings.plugins)) {
      for (const k4 of sensitiveKeys(name)) {
        const cur = PlainSettings.plugins[name]?.[k4];
        const inc = data.plugins[name]?.[k4];
        if ((inc == null || inc === "") && cur != null && cur !== "") (data.plugins[name] ??= {})[k4] = cur;
      }
    }
    let prevData = null;
    if (pluginData) {
      try {
        prevData = await exportData(Object.keys(pluginData));
      } catch {
        prevData = null;
      }
    }
    await writeUndo({ at: Date.now(), settings: serialize(PlainSettings), data: prevData });
    return apply4(data, pluginData);
  }
  async function undoImport() {
    const u3 = await readUndo();
    if (!u3) return null;
    const data = parseStored(u3.settings);
    if (!data) {
      await writeUndo(null);
      return null;
    }
    const reload = await apply4(data, u3.data || null);
    await writeUndo(null);
    lastInvalid = [];
    return reload;
  }
  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a3 = document.createElement("a");
    a3.href = url;
    a3.download = filename;
    a3.style.display = "none";
    (document.body || document.documentElement).appendChild(a3);
    a3.click();
    setTimeout(() => {
      a3.remove();
      URL.revokeObjectURL(url);
    }, 1e3);
  }
  var backupFilename = () => `userscript-pp-settings-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
  function pickJsonFile() {
    return new Promise((resolve) => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "application/json,.json";
      input.style.display = "none";
      input.onchange = () => {
        const f3 = input.files?.[0];
        input.remove();
        if (!f3) return resolve(null);
        f3.text().then(resolve, () => resolve(null));
      };
      (document.body || document.documentElement).appendChild(input);
      input.click();
    });
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/themes.js
  var CONNECT2 = allowedHosts();
  var logger21 = new Logger("Themes", "#fcd34d");
  var cssCache = /* @__PURE__ */ new Map();
  var applied = /* @__PURE__ */ new Set();
  var CACHE_KEY2 = "UserscriptPPThemeCache";
  var REFRESH_MS = 24 * 60 * 60 * 1e3;
  var diskCache = null;
  function readDisk() {
    if (diskCache) return diskCache;
    diskCache = {};
    try {
      const v3 = GM2.get ? GM2.get(CACHE_KEY2) : null;
      if (v3 && typeof v3 === "object" && typeof v3.then !== "function") diskCache = { ...v3 };
      else if (typeof v3 === "string") diskCache = JSON.parse(v3) || {};
    } catch {
      diskCache = {};
    }
    return diskCache;
  }
  function writeDisk() {
    try {
      const r3 = GM2.set?.(CACHE_KEY2, diskCache || {});
      r3?.catch?.(() => {
      });
    } catch (e3) {
      logger21.debug("写入主题缓存失败", e3);
    }
  }
  function cacheCss(url, css5) {
    cssCache.set(url, css5);
    readDisk()[url] = { css: css5, at: Date.now() };
    writeDisk();
  }
  function dropCache(url) {
    cssCache.delete(url);
    if (readDisk()[url]) {
      delete diskCache[url];
      writeDisk();
    }
  }
  var SITES_PATH = "plugins.Settings.sites";
  var EMPTY = Object.freeze({});
  function readPartition(key = siteKey()) {
    const p3 = raw().sites?.[key];
    return p3 && typeof p3 === "object" ? p3 : EMPTY;
  }
  function writePartition(key = siteKey()) {
    const r3 = raw();
    if (!r3.sites || typeof r3.sites !== "object" || Array.isArray(r3.sites)) S2().sites = {};
    if (!r3.sites[key] || typeof r3.sites[key] !== "object") S2().sites[key] = {};
    return S2().sites[key];
  }
  var themesOf = (part) => Array.isArray(part?.themes) ? part.themes : [];
  var listeners6 = /* @__PURE__ */ new Set();
  var emit6 = () => {
    for (const l3 of [...listeners6]) {
      try {
        l3();
      } catch {
      }
    }
  };
  var subscribeThemes = (fn2) => {
    listeners6.add(fn2);
    return () => listeners6.delete(fn2);
  };
  var S2 = () => Settings.plugins.Settings;
  var raw = () => PlainSettings.plugins.Settings ??= {};
  var styleName = (id) => `theme:${id}`;
  function themesList() {
    return themesOf(readPartition());
  }
  var getThemes = () => themesList().map((t4) => ({ ...t4 }));
  function foreignAllSiteThemes() {
    const key = siteKey(), out = [];
    for (const [k4, part] of Object.entries(raw().sites || {})) if (k4 !== key) {
      for (const t4 of themesOf(part)) if (t4?.allSites) out.push(t4);
    }
    return out;
  }
  var isThemesEnabled = () => raw().themesEnabled !== false;
  var isOnlineThemesEnabled = () => raw().onlineThemesEnabled !== false;
  function saveThemes(list2) {
    writePartition().themes = list2.map((t4) => ({ ...t4 }));
    emit6();
  }
  function parseThemeMeta(css5) {
    const meta = {};
    const m3 = /\/\*\*([\s\S]*?)\*\//.exec(css5);
    if (m3) {
      for (const line of m3[1].split(/\r?\n/)) {
        const mm = /@(name|author|description)\s+(.+)$/.exec(line.replace(/^\s*\*?\s*/, ""));
        if (mm) meta[mm[1]] = mm[2].trim();
      }
    }
    return meta;
  }
  function nameFromUrl(url) {
    try {
      const file = decodeURIComponent(new URL(url).pathname.split("/").pop() || "");
      return file.replace(/\.css$/i, "").replace(/[-_]+/g, " ").trim() || url;
    } catch {
      return url;
    }
  }
  function validateThemeUrl(url) {
    let u3;
    try {
      u3 = new URL(String(url).trim());
    } catch {
      return "Enter a valid URL.";
    }
    if (u3.protocol !== "https:") return "Enter a valid URL.";
    if (!/\.css$/i.test(u3.pathname)) return "URL must point to a .css file.";
    return null;
  }
  async function fetchCss(url) {
    let res;
    try {
      res = await fetchExternal(url, { timeout: 3e4 });
    } catch (e3) {
      const host2 = (() => {
        try {
          return new URL(url).hostname;
        } catch {
          return "";
        }
      })();
      const allowed2 = hostAllowed(host2);
      if (host2 && !allowed2) throw new Error(`Failed to fetch theme: ${host2} is not in this script's allowed hosts (${CONNECT2.join(", ")}). Host the CSS there, or ask the script's developer to add the host.`);
      throw new Error(`Failed to fetch theme (${e3?.message || "network error"}).`);
    }
    if (!res.ok) throw new Error(`Failed to fetch theme (${res.status}).`);
    const css5 = await res.text();
    if (!css5.trim()) throw new Error("Theme file is empty.");
    return css5;
  }
  function applyTheme(t4) {
    const name = styleName(t4.url);
    if (!isThemesEnabled() || !t4.enabled) {
      disableStyle(name);
      return;
    }
    applied.add(t4.url);
    if (t4.local) {
      registerStyle(name, t4.css || "");
      return;
    }
    if (!isOnlineThemesEnabled()) {
      disableStyle(name);
      return;
    }
    const mem2 = cssCache.get(t4.url);
    if (mem2 != null) {
      registerStyle(name, mem2);
      return;
    }
    const disk = readDisk()[t4.url];
    if (disk && typeof disk.css === "string") {
      cssCache.set(t4.url, disk.css);
      registerStyle(name, disk.css);
      if (Date.now() - (disk.at || 0) < REFRESH_MS) return;
    }
    fetchCss(t4.url).then((css5) => {
      cacheCss(t4.url, css5);
      const cur = [...themesList(), ...foreignAllSiteThemes()].find((x4) => x4.url === t4.url);
      if (!cur || !cur.enabled || !isThemesEnabled() || !isOnlineThemesEnabled()) return;
      registerStyle(name, css5);
    }).catch((e3) => logger21.warn(`加载在线主题失败${disk ? "(继续使用缓存)" : ""}:${t4.url}`, e3.message));
  }
  function applyAllThemes() {
    const list2 = [...themesList(), ...foreignAllSiteThemes()];
    const ids2 = new Set(list2.map((t4) => t4.url));
    for (const id of [...applied]) if (!ids2.has(id)) {
      unregisterStyle(styleName(id));
      applied.delete(id);
    }
    for (const t4 of list2) applyTheme(t4);
  }
  async function addTheme(url) {
    url = String(url || "").trim();
    const err = validateThemeUrl(url);
    if (err) throw new Error(err);
    if (themesList().some((t4) => t4.url === url)) throw new Error("This theme is already added.");
    const css5 = await fetchCss(url);
    cacheCss(url, css5);
    const meta = parseThemeMeta(css5);
    const theme2 = { url, name: meta.name || nameFromUrl(url), author: meta.author || "", description: meta.description || "", enabled: false };
    if (themesList().some((t4) => t4.url === url)) throw new Error("This theme is already added.");
    saveThemes([...themesList(), theme2]);
    return { ...theme2 };
  }
  var randomId = () => "local-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
  function addLocalTheme(name, css5) {
    const meta = parseThemeMeta(css5 || "");
    const theme2 = {
      url: randomId(),
      name: String(name || "").trim() || meta.name || "Untitled",
      author: meta.author || "Local",
      description: meta.description || "",
      enabled: false,
      local: true,
      css: String(css5 || "")
    };
    saveThemes([...themesList(), theme2]);
    return { ...theme2 };
  }
  function updateLocalTheme(id, { name, css: css5 } = {}) {
    const list2 = themesList().map((t5) => ({ ...t5 }));
    const t4 = list2.find((x4) => x4.url === id && x4.local);
    if (!t4) return false;
    if (name != null) t4.name = String(name);
    if (css5 != null) {
      t4.css = String(css5);
      const meta = parseThemeMeta(t4.css);
      if (meta.description != null) t4.description = meta.description;
      if (meta.author) t4.author = meta.author;
    }
    saveThemes(list2);
    applyTheme(t4);
    return true;
  }
  function removeTheme(id) {
    const list2 = themesList();
    if (!list2.some((t4) => t4.url === id)) return false;
    unregisterStyle(styleName(id));
    applied.delete(id);
    dropCache(id);
    saveThemes(list2.filter((t4) => t4.url !== id));
    return true;
  }
  function setEnabled(id, enabled) {
    const list2 = themesList().map((t5) => ({ ...t5 }));
    const t4 = list2.find((x4) => x4.url === id);
    if (!t4) return false;
    t4.enabled = enabled;
    saveThemes(list2);
    if (enabled) applyTheme(t4);
    else disableStyle(styleName(id));
    return true;
  }
  var enableTheme = (id) => setEnabled(id, true);
  var disableTheme = (id) => setEnabled(id, false);
  function setThemeAllSites(id, allSites) {
    const list2 = themesList().map((t5) => ({ ...t5 }));
    const t4 = list2.find((x4) => x4.url === id);
    if (!t4) return false;
    if (allSites) t4.allSites = true;
    else delete t4.allSites;
    saveThemes(list2);
    applyTheme(t4);
    return true;
  }
  function setThemesEnabled(b3) {
    S2().themesEnabled = !!b3;
    if (b3) applyAllThemes();
    else for (const t4 of [...themesList(), ...foreignAllSiteThemes()]) disableStyle(styleName(t4.url));
    emit6();
  }
  function setOnlineThemesEnabled(b3) {
    S2().onlineThemesEnabled = !!b3;
    for (const t4 of [...themesList(), ...foreignAllSiteThemes()]) if (!t4.local) {
      if (b3) applyTheme(t4);
      else disableStyle(styleName(t4.url));
    }
    emit6();
  }
  var QUICK_CSS = "quick-css";
  function getQuickCss() {
    const p3 = readPartition();
    return { css: p3.customCSS || "", enabled: p3.customCSSEnabled !== false };
  }
  function setQuickCss({ css: css5, enabled } = {}) {
    const st = writePartition();
    if (css5 != null) st.customCSS = String(css5);
    if (enabled != null) st.customCSSEnabled = !!enabled;
  }
  function applyQuickCss() {
    const { css: css5, enabled } = getQuickCss();
    if (enabled && css5) registerStyle(QUICK_CSS, css5);
    else disableStyle(QUICK_CSS);
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/menu.js
  var logger22 = new Logger("Menu", "#fcd34d");
  var registered = /* @__PURE__ */ new Map();
  function sync3() {
    if (!GM2.menu) return;
    const items = getSlotItems("menuCommand");
    const ids2 = new Set(items.map((d3) => d3.id));
    for (const [id, r3] of registered) {
      if (ids2.has(id)) continue;
      try {
        GM2.unmenu?.(r3.handle);
      } catch {
      }
      registered.delete(id);
    }
    for (const d3 of items) {
      const label3 = String(d3.label ?? d3.id);
      const r3 = registered.get(d3.id);
      if (r3 && r3.label === label3) {
        r3.def = d3;
        continue;
      }
      if (r3) {
        try {
          GM2.unmenu?.(r3.handle);
        } catch {
        }
      }
      const entry = { label: label3, def: d3, handle: null };
      try {
        entry.handle = GM2.menu(label3, () => {
          try {
            (entry.def.onSelect || entry.def.onClick)?.({});
          } catch (e3) {
            logger22.error(`菜单命令 ${label3} 出错`, e3);
          }
        });
      } catch (e3) {
        logger22.debug("注册菜单命令失败", e3);
      }
      registered.set(d3.id, entry);
    }
  }
  var installed6 = false;
  function installMenuCommands() {
    if (installed6) return;
    installed6 = true;
    onSlotChange("menuCommand", sync3);
    sync3();
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/fiber.js
  function getFiber(el2) {
    if (!el2) return null;
    for (const k4 of Object.keys(el2)) {
      if (k4.startsWith("__reactFiber$") || k4.startsWith("__reactInternalInstance$")) return el2[k4];
    }
    return null;
  }
  function getProps(el2) {
    if (!el2) return null;
    for (const k4 of Object.keys(el2)) if (k4.startsWith("__reactProps$")) return el2[k4];
    return null;
  }
  function walkFiberUp(fiber, predicate, max = 200) {
    for (let f3 = fiber, i3 = 0; f3 && i3 < max; f3 = f3.return, i3++) {
      try {
        if (predicate(f3)) return f3;
      } catch {
      }
    }
    return null;
  }
  function findFiberProps(el2, key, max = 200) {
    const f3 = walkFiberUp(getFiber(el2), (f4) => f4.memoizedProps && key in f4.memoizedProps, max);
    return f3 ? f3.memoizedProps : null;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/components.js
  var components_exports = {};
  __export(components_exports, {
    Button: () => Button,
    CodeEditor: () => CodeEditor,
    Fragment: () => Fragment,
    IconButton: () => IconButton,
    Input: () => Input,
    Row: () => Row,
    Select: () => Select,
    Switch: () => Switch,
    Textarea: () => Textarea,
    Tooltip: () => Tooltip
  });

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/highlight.js
  var esc = (s3) => s3.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  var span = (k4, t4) => `<span class="uspp-ask-x-hl-${k4}">${esc(t4)}</span>`;
  var TOKEN = /\/\*[\s\S]*?(?:\*\/|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|@[\w-]+|#[\da-fA-F]{3,8}\b|-?(?:\d+\.?\d*|\.\d+)(?:%|[a-zA-Z]+)?|!important\b|--[\w-]+|[\w-]+|[{}:;,()]/g;
  function highlightCss(css5) {
    let out = "", last3 = 0, depth = 0, afterColon = false, inParen = 0;
    const src = String(css5 ?? "");
    for (const m3 of src.matchAll(TOKEN)) {
      const t4 = m3[0], i3 = m3.index;
      if (i3 > last3) out += esc(src.slice(last3, i3));
      last3 = i3 + t4.length;
      const c3 = t4[0];
      if (t4.startsWith("/*")) out += span("comment", t4);
      else if (c3 === '"' || c3 === "'") out += span("string", t4);
      else if (c3 === "@") out += span("at", t4);
      else if (t4 === "{") {
        depth++;
        afterColon = false;
        out += span("punct", t4);
      } else if (t4 === "}") {
        depth = Math.max(0, depth - 1);
        afterColon = false;
        out += span("punct", t4);
      } else if (t4 === ";") {
        afterColon = false;
        out += span("punct", t4);
      } else if (t4 === ":") {
        if (depth > 0 && !inParen) afterColon = true;
        out += span("punct", t4);
      } else if (t4 === "(") {
        inParen++;
        out += span("punct", t4);
      } else if (t4 === ")") {
        inParen = Math.max(0, inParen - 1);
        out += span("punct", t4);
      } else if (t4 === ",") out += span("punct", t4);
      else if (c3 === "#" && afterColon) out += span("color", t4);
      else if (t4 === "!important") out += span("important", t4);
      else if (/^-?[\d.]/.test(t4)) out += span(afterColon || depth === 0 ? "number" : "selector", t4);
      else if (t4.startsWith("--")) out += span(afterColon ? "value" : "variable", t4);
      else if (depth > 0 && !afterColon) out += span(inParen ? "value" : "property", t4);
      else if (afterColon) out += span(src[last3] === "(" ? "function" : "value", t4);
      else out += span("selector", t4);
    }
    if (last3 < src.length) out += esc(src.slice(last3));
    return out;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/components.js
  function withFallback(nativeRender, fallbackRender, label3) {
    return (props) => {
      const fb = fallbackRender(props);
      let g5 = null;
      try {
        g5 = nativeRender(props);
      } catch {
        g5 = null;
      }
      if (!g5) return fb;
      return h(ErrorBoundary, { fallback: fb, label: label3 }, g5);
    };
  }
  var Button = withFallback(
    ({ variant = "outline", size = "md", onClick: onClick6, disabled, children, title, className, type = "button" }) => {
      const B4 = siteComponent("Button");
      if (!B4) return null;
      const v3 = variant === "danger" ? "danger" : variant;
      return h(B4, { variant: v3, size, shape: "pill", onClick: onClick6, disabled, title, className, type }, children);
    },
    ({ variant = "outline", size, onClick: onClick6, disabled, children, title, className, type = "button" }) => h("button", {
      type,
      onClick: onClick6,
      disabled,
      title,
      className: classes("uspp-ask-x-btn", variant === "primary" && "uspp-ask-x-btn-primary", variant === "danger" && "uspp-ask-x-btn-danger", variant === "ghost" && "uspp-ask-x-btn-ghost", size === "sm" && "uspp-ask-x-btn-sm", className)
    }, children),
    "Button"
  );
  function IconButton({ icon: Icon, label: label3, onClick: onClick6, active: active2, disabled, className, size = 4 }) {
    return h("button", {
      type: "button",
      "aria-label": label3,
      title: label3,
      onClick: onClick6,
      disabled,
      className: classes("uspp-ask-x-btn", "uspp-ask-x-btn-icon", active2 && "uspp-ask-x-active", className)
    }, h(Icon, { size }));
  }
  var Switch = withFallback(
    ({ checked, onChange, disabled, label: label3 }) => {
      const S3 = siteComponent("Switch");
      if (!S3) return null;
      return h(S3, { checked: !!checked, onCheckedChange: (v3) => onChange?.(!!v3), disabled: !!disabled, "aria-label": label3 });
    },
    ({ checked, onChange, disabled, label: label3 }) => h("button", {
      type: "button",
      role: "switch",
      "aria-checked": !!checked,
      "aria-label": label3,
      "data-checked": String(!!checked),
      className: "uspp-ask-x-switch",
      disabled: !!disabled,
      onClick: () => onChange?.(!checked)
    }),
    "Switch"
  );
  var Select = withFallback(
    ({ value, options, onChange, label: label3 }) => {
      const [S3, SelectTrigger, SelectValue, SelectContent, SelectItem] = ["Select", "SelectTrigger", "SelectValue", "SelectContent", "SelectItem"].map(siteComponent);
      if (!S3 || !SelectTrigger || !SelectValue || !SelectContent || !SelectItem) return null;
      const idx = options.findIndex((o3) => Object.is(o3.value, value));
      return h(
        S3,
        { value: idx >= 0 ? String(idx) : void 0, onValueChange: (v3) => onChange?.(options[+v3]?.value) },
        h(SelectTrigger, { "aria-label": label3, style: { minWidth: 140 } }, h(SelectValue, null)),
        h(SelectContent, null, options.map((o3, i3) => h(SelectItem, { key: i3, value: String(i3) }, o3.label)))
      );
    },
    ({ value, options, onChange, label: label3 }) => {
      const idx = options.findIndex((o3) => Object.is(o3.value, value));
      return h(
        "select",
        { className: "uspp-ask-x-select", "aria-label": label3, value: idx >= 0 ? String(idx) : "", onChange: (e3) => onChange?.(options[+e3.target.value]?.value) },
        idx < 0 && h("option", { value: "" }, ""),
        options.map((o3, i3) => h("option", { key: i3, value: String(i3) }, o3.label))
      );
    },
    "Select"
  );
  function Input(props) {
    const { className, onEnter, ...rest } = props;
    return h("input", {
      ...rest,
      className: classes("uspp-ask-x-input", className),
      onKeyDown: (e3) => {
        if (e3.key === "Enter" && onEnter) {
          e3.preventDefault();
          onEnter(e3);
        }
        rest.onKeyDown?.(e3);
      }
    });
  }
  function CodeEditor({ value, onChange, placeholder, readOnly, minHeight = 240, language }) {
    const pre = useRef(null);
    const sync4 = (t4) => {
      if (pre.current) {
        pre.current.scrollTop = t4.scrollTop;
        pre.current.scrollLeft = t4.scrollLeft;
      }
    };
    const area = h("textarea", {
      className: classes("uspp-ask-x-textarea", language && "uspp-ask-x-code-input"),
      value,
      placeholder,
      readOnly: !!readOnly,
      spellCheck: false,
      style: { minHeight },
      "data-language": language || void 0,
      onChange: (e3) => onChange?.(e3.target.value),
      onScroll: (e3) => sync4(e3.target),
      onKeyDown: (e3) => {
        if (e3.key === "Tab" && !readOnly) {
          e3.preventDefault();
          const t4 = e3.target, s3 = t4.selectionStart, en2 = t4.selectionEnd;
          const next = t4.value.slice(0, s3) + "    " + t4.value.slice(en2);
          onChange?.(next);
          requestAnimationFrame(() => {
            t4.selectionStart = t4.selectionEnd = s3 + 4;
          });
        }
      }
    });
    if (language !== "css") return area;
    return h(
      "div",
      { className: classes("uspp-ask-x-code", readOnly && "uspp-ask-x-code-readonly") },
      h("pre", { ref: pre, className: "uspp-ask-x-code-hl", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: highlightCss(value || "") + "\n" } }),
      area
    );
  }
  var Tooltip = withFallback(
    ({ content, children }) => {
      const [T4, TooltipTrigger, TooltipContent] = ["Tooltip", "TooltipTrigger", "TooltipContent"].map(siteComponent);
      if (!T4 || !TooltipTrigger || !TooltipContent || !content) return null;
      return h(T4, null, h(TooltipTrigger, { asChild: true }, children), h(TooltipContent, null, content));
    },
    ({ content, children }) => h("span", { title: typeof content === "string" ? content : void 0, style: { display: "inline-flex" } }, children),
    "Tooltip"
  );
  function Textarea(props) {
    const { className, rows = 4, ...rest } = props;
    return h("textarea", { ...rest, rows, className: classes("uspp-ask-x-input", "uspp-ask-x-textarea-plain", className) });
  }
  function Row({ title, description, children }) {
    return h(
      "div",
      { className: "uspp-ask-x-row" },
      h(
        "div",
        { className: "uspp-ask-x-row-text" },
        h("div", { className: "uspp-ask-x-row-title" }, title),
        description && h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, description)
      ),
      children
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/kit.js
  var kit_exports = {};
  __export(kit_exports, {
    ColorSettingRow: () => ColorSettingRow,
    ErrorCard: () => ErrorCard,
    Flex: () => Flex,
    Grid: () => Grid,
    InfoHint: () => InfoHint,
    Paragraph: () => Paragraph,
    SectionHeader: () => SectionHeader,
    SelectionActionBar: () => SelectionActionBar,
    SelectionCheckbox: () => SelectionCheckbox,
    Text: () => Text,
    useAsyncAction: () => useAsyncAction,
    useExternalStore: () => useExternalStore,
    useFiltered: () => useFiltered
  });
  var gap = (v3) => typeof v3 === "number" ? `${v3}px` : v3;
  function Flex({ direction = "row", gap: g5 = 8, align, justify, wrap: wrap2, className, style, children, ...rest }) {
    return h("div", {
      ...rest,
      className: classes("uspp-ask-x-flex", className),
      style: { display: "flex", flexDirection: direction, gap: gap(g5), alignItems: align, justifyContent: justify, flexWrap: wrap2 ? "wrap" : void 0, ...style }
    }, children);
  }
  function Grid({ columns = 2, minWidth, gap: g5 = 12, className, style, children, ...rest }) {
    const tpl = minWidth ? `repeat(auto-fill, minmax(${gap(minWidth)}, 1fr))` : typeof columns === "number" ? `repeat(${columns}, minmax(0, 1fr))` : columns;
    return h("div", { ...rest, className: classes("uspp-ask-x-grid", className), style: { display: "grid", gridTemplateColumns: tpl, gap: gap(g5), ...style } }, children);
  }
  var SIZES = { xs: 11, sm: 12, md: 14, lg: 16, xl: 20 };
  var WEIGHTS = { normal: 400, medium: 500, semibold: 600, bold: 700 };
  var COLORS2 = { primary: "var(--uspp-ask-x-fg-primary)", secondary: "var(--uspp-ask-x-fg-secondary)", tertiary: "var(--uspp-ask-x-fg-tertiary)", danger: "var(--uspp-ask-x-fg-danger)" };
  function Text({ as = "span", size = "md", weight = "normal", color = "primary", mono, className, style, children, ...rest }) {
    return h(as, {
      ...rest,
      className: classes("uspp-ask-x-text", className),
      style: { fontSize: SIZES[size] ?? size, fontWeight: WEIGHTS[weight] ?? weight, color: COLORS2[color] ?? color, fontFamily: mono ? "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" : void 0, ...style }
    }, children);
  }
  function Paragraph({ size = "sm", color = "secondary", children, ...rest }) {
    return h(Text, { as: "p", size, color, style: { margin: 0, lineHeight: 1.5 }, ...rest }, children);
  }
  function SectionHeader({ title, description, action, className }) {
    return h(
      "div",
      { className: classes("uspp-ask-x-section-header", className) },
      h(
        "div",
        { className: "uspp-ask-x-row-text" },
        h(Text, { as: "h3", size: "lg", weight: "semibold", style: { margin: 0 } }, title),
        description && h(Paragraph, null, description)
      ),
      action || null
    );
  }
  function InfoHint({ type = "info", title, children, className }) {
    return h(
      "div",
      { className: classes("uspp-ask-x-hint", className), "data-type": type, role: type === "danger" ? "alert" : "note" },
      title && h("div", { className: "uspp-ask-x-hint-title" }, title),
      children && h("div", null, children)
    );
  }
  function ErrorCard({ title = "Something went wrong", error, onRetry, className }) {
    const [open2, setOpen] = useState(false);
    const detail = error == null ? "" : error instanceof Error ? error.stack || String(error) : String(error);
    return h(
      "div",
      { className: classes("uspp-ask-x-hint", "uspp-ask-x-error-card", className), "data-type": "danger", role: "alert" },
      h("div", { className: "uspp-ask-x-hint-title" }, title),
      error != null && h("div", { className: "uspp-ask-x-small" }, error instanceof Error ? error.message : String(error).split("\n")[0]),
      h(
        "div",
        { style: { display: "flex", gap: 8, marginTop: 6 } },
        onRetry && h("button", { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-sm", onClick: onRetry }, "Retry"),
        detail && h("button", { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-sm uspp-ask-x-btn-ghost", onClick: () => setOpen(!open2) }, open2 ? "Hide details" : "Details")
      ),
      open2 && h("pre", { className: "uspp-ask-x-error-detail" }, detail)
    );
  }
  var HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
  function ColorSettingRow({ title, description, value, onChange, allowClear = true }) {
    const [text, setText3] = useState(value || "");
    useEffect(() => {
      setText3(value || "");
    }, [value]);
    const commit = (v3) => {
      const t4 = String(v3).trim();
      if (!t4 && allowClear) return onChange?.(null);
      if (HEX.test(t4)) onChange?.(t4.length === 4 ? `#${[...t4.slice(1)].map((c3) => c3 + c3).join("")}`.toLowerCase() : t4.toLowerCase());
      else setText3(value || "");
    };
    return h(
      "div",
      { className: "uspp-ask-x-row" },
      h("div", { className: "uspp-ask-x-row-text" }, h("div", { className: "uspp-ask-x-row-title" }, title), description && h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, description)),
      h(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 8 } },
        h("input", { type: "color", className: "uspp-ask-x-color-swatch", "aria-label": title, value: HEX.test(value || "") ? value : "#000000", onChange: (e3) => {
          setText3(e3.target.value);
          onChange?.(e3.target.value);
        } }),
        h("input", { type: "text", className: "uspp-ask-x-input", style: { width: 96 }, value: text, placeholder: allowClear ? "default" : "#000000", "aria-label": `${title} hex`, onChange: (e3) => setText3(e3.target.value), onBlur: (e3) => commit(e3.target.value), onKeyDown: (e3) => {
          if (e3.key === "Enter") commit(e3.target.value);
        } })
      )
    );
  }
  function useExternalStore(store) {
    const [, force] = useReducer((x4) => x4 + 1, 0);
    useEffect(() => store.subscribe(() => force()), [store]);
    return store;
  }
  function SelectionCheckbox({ selection, id, label: label3 }) {
    useExternalStore(selection);
    return h("input", { type: "checkbox", className: "uspp-ask-x-checkbox", "aria-label": label3 || "Select", checked: selection.has(id), onChange: () => selection.toggle(id), onClick: (e3) => e3.stopPropagation() });
  }
  function SelectionActionBar({ selection, noun = "item", allIds, actions = [], onDelete }) {
    useExternalStore(selection);
    const n2 = selection.size;
    if (!n2) return null;
    const list2 = [...actions, ...onDelete ? [{ label: "Delete", danger: true, onClick: onDelete }] : []];
    return h(
      "div",
      { className: "uspp-ask-x-selection-bar", role: "toolbar" },
      h("span", { className: "uspp-ask-x-small" }, `${n2} ${noun}${n2 === 1 ? "" : "s"} selected`),
      h(
        "div",
        { style: { display: "flex", gap: 8, marginInlineStart: "auto" } },
        allIds && n2 < allIds.length && h("button", { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-sm uspp-ask-x-btn-ghost", onClick: () => selection.setAll(allIds) }, "Select all"),
        h("button", { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-sm uspp-ask-x-btn-ghost", onClick: () => selection.clear() }, "Clear"),
        list2.map((a3, i3) => h("button", { key: i3, type: "button", className: classes("uspp-ask-x-btn", "uspp-ask-x-btn-sm", a3.danger && "uspp-ask-x-btn-danger"), onClick: () => a3.onClick(selection.values()) }, a3.label))
      )
    );
  }
  function useFiltered(list2, search2, getKey = String) {
    return useMemo(() => {
      const words = String(search2 || "").toLowerCase().split(/\s+/).filter(Boolean);
      if (!words.length) return list2;
      return list2.filter((item) => {
        const k4 = String(getKey(item)).toLowerCase();
        return words.every((w4) => k4.includes(w4));
      });
    }, [list2, search2]);
  }
  function useAsyncAction(fn2) {
    const [busy4, setBusy] = useState(false);
    const ref = useRef(false);
    const run = async (...args) => {
      if (ref.current) return;
      ref.current = true;
      setBusy(true);
      try {
        await fn2(...args);
      } finally {
        ref.current = false;
        setBusy(false);
      }
    };
    return [busy4, run];
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/stores.js
  function createExternalStore() {
    const listeners11 = /* @__PURE__ */ new Set();
    let version2 = 0;
    return {
      subscribe(fn2) {
        listeners11.add(fn2);
        return () => listeners11.delete(fn2);
      },
      emit() {
        version2++;
        for (const fn2 of [...listeners11]) {
          try {
            fn2();
          } catch (e3) {
            console.error(e3);
          }
        }
      },
      getVersion: () => version2
    };
  }
  function createSelectionStore() {
    const base = createExternalStore();
    const set = /* @__PURE__ */ new Set();
    const changed = (fn2) => (...a3) => {
      const before = set.size;
      const r3 = fn2(...a3);
      if (r3 !== false || set.size !== before) base.emit();
      return r3;
    };
    return {
      ...base,
      has: (id) => set.has(id),
      get size() {
        return set.size;
      },
      values: () => [...set],
      add: changed((id) => {
        if (set.has(id)) return false;
        set.add(id);
      }),
      delete: changed((id) => {
        if (!set.has(id)) return false;
        set.delete(id);
      }),
      toggle: changed((id) => {
        if (set.has(id)) set.delete(id);
        else set.add(id);
      }),
      setAll: changed((ids2) => {
        set.clear();
        for (const id of ids2) set.add(id);
      }),
      clear: changed(() => {
        if (!set.size) return false;
        set.clear();
      })
    };
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/icons.js
  var icons_exports = {};
  __export(icons_exports, {
    ArchiveIcon: () => ArchiveIcon,
    BellIcon: () => BellIcon,
    CheckIcon: () => CheckIcon,
    ChevronRightIcon: () => ChevronRightIcon,
    ChromiumIcon: () => ChromiumIcon,
    CircleAlertIcon: () => CircleAlertIcon,
    CloseIcon: () => CloseIcon,
    CodeIcon: () => CodeIcon,
    CopyIcon: () => CopyIcon,
    EditIcon: () => EditIcon,
    EyeIcon: () => EyeIcon,
    InfoIcon: () => InfoIcon,
    KeyboardIcon: () => KeyboardIcon,
    LockIcon: () => LockIcon,
    LogoIcon: () => LogoIcon,
    PaletteIcon: () => PaletteIcon,
    PinFillIcon: () => PinFillIcon,
    PinIcon: () => PinIcon,
    PlugIcon: () => PlugIcon,
    PuzzleIcon: () => PuzzleIcon,
    ReloadIcon: () => ReloadIcon,
    SearchIcon: () => SearchIcon,
    SlidersIcon: () => SlidersIcon,
    StarFillIcon: () => StarFillIcon,
    StarIcon: () => StarIcon,
    TrashIcon: () => TrashIcon,
    WarningIcon: () => WarningIcon,
    WrenchIcon: () => WrenchIcon
  });
  function svg3(paths, { viewBox = "0 0 24 24", fill = "none" } = {}) {
    const Icon = ({ size = 4, className, color, style }) => h("svg", {
      width: size * 4,
      height: size * 4,
      viewBox,
      fill,
      className,
      stroke: fill === "none" ? color || "currentColor" : void 0,
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: { flexShrink: 0, color, ...style },
      "aria-hidden": true
    }, ...paths.map((d3, i3) => typeof d3 === "string" ? h("path", { d: d3, key: i3 }) : { ...d3, key: i3 }));
    return Icon;
  }
  var PlugIcon = svg3(["M9 2v6", "M15 2v6", "M6 8h12v3a6 6 0 0 1-12 0V8z", "M12 17v5"]);
  var PuzzleIcon = svg3(["M19.4 13a2 2 0 1 0 0-4H18V6a2 2 0 0 0-2-2h-3v1.6a2 2 0 1 1-4 0V4H6a2 2 0 0 0-2 2v3h1.6a2 2 0 1 1 0 4H4v3a2 2 0 0 0 2 2h3v-1.6a2 2 0 1 1 4 0V18h3a2 2 0 0 0 2-2v-3h1.4z"]);
  var PaletteIcon = svg3(["M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.4 3.4A1.5 1.5 0 0 1 12 22z", "M7.5 10.5h.01", "M10.5 7h.01", "M15 7.5h.01"]);
  var CodeIcon = svg3(["M16 18l6-6-6-6", "M8 6l-6 6 6 6"]);
  var InfoIcon = svg3(["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 16v-4", "M12 8h.01"]);
  var StarIcon = svg3(["M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"]);
  var StarFillIcon = svg3(["M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"], { fill: "currentColor" });
  var PinIcon = svg3(["M12 17v5", "M9 3h6l-1 6 4 4H6l4-4z"]);
  var PinFillIcon = svg3(["M12 17v5", "M9 3h6l-1 6 4 4H6l4-4z"], { fill: "currentColor" });
  var SlidersIcon = svg3(["M4 6h10", "M18 6h2", "M4 12h4", "M12 12h8", "M4 18h12", "M20 18h0", "M16 4v4", "M10 10v4", "M18 16v4"]);
  var WarningIcon = svg3(["M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z", "M12 9v4", "M12 17h.01"]);
  var LockIcon = svg3(["M5 11h14v10H5z", "M8 11V7a4 4 0 0 1 8 0v4"]);
  var CloseIcon = svg3(["M18 6L6 18", "M6 6l12 12"]);
  var ChromiumIcon = svg3(["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M21.2 8H12", "M3.9 6.1l4.6 7.9", "M10.9 21.9l4.6-7.9"]);
  var WrenchIcon = svg3(["M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8z", "M14.7 6.3L10 2 2 10l4.3 4.7"]);
  var TrashIcon = svg3(["M3 6h18", "M8 6V4h8v2", "M19 6l-1 14H6L5 6"]);
  var EditIcon = svg3(["M12 20h9", "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"]);
  var CopyIcon = svg3(["M9 9h11v11H9z", "M5 15H4V4h11v1"]);
  var CheckIcon = svg3(["M20 6L9 17l-5-5"]);
  var ReloadIcon = svg3(["M21 12a9 9 0 1 1-3-6.7", "M21 3v6h-6"]);
  var ChevronRightIcon = svg3(["M9 6l6 6-6 6"]);
  var LogoIcon = svg3(["M12 3l8 4.5v9L12 21l-8-4.5v-9z", "M12 8v8", "M8 12h8"]);
  var CircleAlertIcon = svg3(["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 8v4", "M12 16h.01"]);
  var EyeIcon = svg3(["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"]);
  var ArchiveIcon = svg3(["M3 4h18v4H3z", "M5 8v12h14V8", "M10 12h4"]);
  var KeyboardIcon = svg3(["M2 6h20v12H2z", "M6 10h.01", "M10 10h.01", "M14 10h.01", "M18 10h.01", "M7 14h10"]);
  var BellIcon = svg3(["M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", "M10.3 21a1.9 1.9 0 0 0 3.4 0"]);
  var SearchIcon = svg3(["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "M21 21l-4.3-4.3"]);

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/theme.js
  function luminance(color) {
    const m3 = /rgba?\(([^)]+)\)/.exec(color || "");
    if (!m3) return null;
    const [r3, g5, b3, a3 = 1] = m3[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (!(a3 > 0)) return null;
    return (0.2126 * r3 + 0.7152 * g5 + 0.0722 * b3) / 255;
  }
  function detectTheme() {
    const site = getSite();
    if (typeof site.theme === "function") {
      try {
        const t4 = site.theme();
        if (t4 === "dark" || t4 === "light") return t4;
      } catch {
      }
    }
    for (const el2 of [document.body, document.documentElement]) {
      if (!el2) continue;
      const l3 = luminance(getComputedStyle(el2).backgroundColor);
      if (l3 != null) return l3 < 0.5 ? "dark" : "light";
    }
    try {
      return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } catch {
      return "light";
    }
  }
  var currentTheme = () => document.documentElement?.getAttribute("data-uspp-ask-x-theme") || detectTheme();
  var installed7 = false;
  function installThemeWatcher() {
    if (installed7) return;
    installed7 = true;
    const update = () => {
      if (document.documentElement) setAttr(document.documentElement, "data-uspp-ask-x-theme", detectTheme());
    };
    update();
    try {
      matchMedia("(prefers-color-scheme: dark)").addEventListener("change", update);
    } catch {
    }
    let t4 = 0;
    const later = () => {
      clearTimeout(t4);
      t4 = setTimeout(update, 50);
    };
    const mo3 = new MutationObserver((recs) => {
      if (recs.some((r3) => r3.attributeName !== "data-uspp-ask-x-theme")) later();
    });
    const watch = () => {
      mo3.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-color-mode"] });
      if (document.body) mo3.observe(document.body, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
    };
    if (document.body) watch();
    else document.addEventListener("DOMContentLoaded", () => {
      watch();
      update();
    }, { once: true });
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/root.js
  var logger23 = new Logger("UI", "#fbcfe8");
  var root = null;
  var host = null;
  var shadow = null;
  var retry = 0;
  var layers2 = /* @__PURE__ */ new Map();
  var listeners7 = /* @__PURE__ */ new Set();
  var emit7 = () => {
    for (const l3 of [...listeners7]) l3();
  };
  var subscribe2 = (fn2) => {
    listeners7.add(fn2);
    return () => listeners7.delete(fn2);
  };
  function addLayer(key, Component) {
    layers2.set(key, Component);
    emit7();
  }
  function Root() {
    useSubscription(subscribe2);
    return h(Fragment, null, [...layers2].map(([key, C4]) => h(ErrorBoundary, { key, label: key }, h(C4, null))));
  }
  var STOP = ["pointerdown", "mousedown", "touchstart", "focusin", "focusout", "wheel"];
  function ensureRoot({ interactive = false } = {}) {
    if (interactive) wantUi();
    if (root) {
      if (host && !host.isConnected && document.body) document.body.appendChild(host);
      return true;
    }
    const R3 = getRenderer();
    if (!R3 || !document.body) {
      if (!retry) retry = setTimeout(() => {
        retry = 0;
        ensureRoot();
      }, 300);
      return false;
    }
    installThemeWatcher();
    try {
      host = document.createElement("uspp-ask-x-root");
      for (const t4 of STOP) host.addEventListener(t4, (e3) => e3.stopPropagation());
      document.body.appendChild(host);
      let mount2 = host;
      if (getSite()?.uiShadow !== false && typeof host.attachShadow === "function") {
        shadow = host.attachShadow({ mode: "open" });
        mount2 = document.createElement("div");
        mount2.className = "uspp-ask-x-shadow-mount";
        shadow.appendChild(mount2);
        attachShadowStyles(shadow);
      }
      root = R3.createRoot(mount2);
      root.render(h(Root, null));
      return true;
    } catch (e3) {
      logger23.error("创建界面根失败", e3);
      host?.remove();
      root = null;
      host = null;
      shadow = null;
      return false;
    }
  }
  var queryUi = (sel2) => shadow && shadow.querySelector(sel2) || document.querySelector(sel2);
  function activeElement() {
    let a3 = document.activeElement;
    while (a3 && a3.shadowRoot && a3.shadowRoot.activeElement) a3 = a3.shadowRoot.activeElement;
    return a3;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/modal.js
  var logger24 = new Logger("Modal", "#fbcfe8");
  var modals = [];
  var listeners8 = /* @__PURE__ */ new Set();
  var emit8 = () => {
    for (const l3 of [...listeners8]) l3();
  };
  var subscribe3 = (fn2) => {
    listeners8.add(fn2);
    return () => listeners8.delete(fn2);
  };
  var seq3 = 0;
  function topHostDialog() {
    const list2 = [...document.querySelectorAll('[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"]')].filter((el2) => !el2.closest("uspp-ask-x-root") && !el2.closest(".uspp-ask-x-overlay"));
    return list2[list2.length - 1] || null;
  }
  function openModal(render4, { modalKey } = {}) {
    const key = modalKey ?? `uspp-ask-x-modal-${++seq3}`;
    modals = modals.filter((m3) => m3.key !== key);
    modals.push({ key, render: render4, container: topHostDialog() });
    if (!ensureRoot({ interactive: true })) logger24.debug("界面根尚未就绪,弹窗会在就绪后显示");
    emit8();
    return key;
  }
  function closeModal(key) {
    const before = modals.length;
    modals = modals.filter((m3) => m3.key !== key);
    if (modals.length !== before) emit8();
  }
  function closeAllModals() {
    if (!modals.length) return;
    modals = [];
    emit8();
  }
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
  var focusables = (el2) => [...el2.querySelectorAll(FOCUSABLE)].filter((x4) => x4.offsetParent !== null || x4.getClientRects().length > 0);
  var focusSafe = (el2) => {
    try {
      el2?.focus({ preventScroll: true });
    } catch {
    }
  };
  function ModalFrame({ entry, isTop }) {
    const onClose = () => closeModal(entry.key);
    const ref = useRef(null);
    useEffect(() => {
      const prev = activeElement();
      const el2 = ref.current;
      if (el2 && !el2.contains(activeElement())) focusSafe(el2.querySelector("[autofocus]") || el2.querySelector('[role="dialog"]') || focusables(el2)[0]);
      return () => {
        const now2 = activeElement();
        if (prev && prev.isConnected && (!now2 || now2 === document.body || el2?.contains(now2) || !now2.isConnected)) focusSafe(prev);
      };
    }, []);
    useEffect(() => {
      if (!isTop) return;
      const onKey2 = (e3) => {
        if (e3.key === "Tab") {
          const el2 = ref.current;
          if (!el2) return;
          const list2 = focusables(el2);
          if (!list2.length) {
            e3.preventDefault();
            return;
          }
          const first = list2[0], last3 = list2[list2.length - 1], cur = activeElement();
          if (!el2.contains(cur)) {
            e3.preventDefault();
            focusSafe(e3.shiftKey ? last3 : first);
          } else if (e3.shiftKey && (cur === first || !list2.includes(cur))) {
            e3.preventDefault();
            focusSafe(last3);
          } else if (!e3.shiftKey && cur === last3) {
            e3.preventDefault();
            focusSafe(first);
          }
          return;
        }
        if (e3.key !== "Escape") return;
        e3.stopImmediatePropagation();
        e3.preventDefault();
        onClose();
      };
      window.addEventListener("keydown", onKey2, true);
      return () => window.removeEventListener("keydown", onKey2, true);
    }, [isTop]);
    let content;
    try {
      content = entry.render({ onClose, modalKey: entry.key });
    } catch (e3) {
      logger24.error("弹窗渲染出错", e3);
      content = null;
    }
    const overlay = h("div", {
      ref,
      className: "uspp-ask-x-overlay",
      style: entry.container ? { position: "fixed", zIndex: 2147483e3 } : void 0,
      onMouseDown: (e3) => {
        if (e3.target === e3.currentTarget) e3.currentTarget.dataset.down = "1";
      },
      onClick: (e3) => {
        if (e3.target === e3.currentTarget && e3.currentTarget.dataset.down === "1") onClose();
        e3.currentTarget.dataset.down = "";
      },
      onKeyDown: (e3) => e3.stopPropagation()
    }, h(ErrorBoundary, { fallback: null, label: "modal" }, content));
    const R3 = getRenderer();
    if (entry.container && entry.container.isConnected && R3?.createPortal) return R3.createPortal(overlay, entry.container);
    return overlay;
  }
  function ModalHost() {
    useSubscription(subscribe3);
    return h(Fragment, null, modals.map((m3, i3) => h(ModalFrame, { key: m3.key, entry: m3, isTop: i3 === modals.length - 1 })));
  }
  addLayer("modals", ModalHost);
  function ModalCard({ title, subtitle, children, footer, onClose, width }) {
    return h(
      "div",
      { className: "uspp-ask-x-modal", role: "dialog", "aria-modal": "true", "aria-label": typeof title === "string" ? title : void 0, tabIndex: -1, style: width ? { width: `min(${width}px, 100%)` } : void 0, onClick: (e3) => e3.stopPropagation() },
      h("button", { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-icon uspp-ask-x-modal-close", "aria-label": "Close", onClick: onClose }, h(CloseIcon, { size: 4 })),
      (title || subtitle) && h(
        "div",
        { className: "uspp-ask-x-modal-header" },
        title && h("h2", { className: "uspp-ask-x-modal-title" }, title),
        subtitle && h("div", { className: "uspp-ask-x-modal-subtitle" }, subtitle)
      ),
      h("div", { className: "uspp-ask-x-modal-body" }, children),
      footer && h("div", { className: "uspp-ask-x-modal-footer" }, footer)
    );
  }
  function confirmDialog2({ title, body, confirmText = "Confirm", cancelText = "Cancel", danger = false }) {
    return new Promise((resolve) => {
      let done = false;
      const finish = (v3) => {
        if (!done) {
          done = true;
          resolve(v3);
        }
      };
      const key = openModal(({ onClose }) => h(ModalCard, {
        title,
        width: 420,
        onClose: () => {
          finish(false);
          onClose();
        },
        footer: [
          h("button", { key: "c", type: "button", className: "uspp-ask-x-btn", onClick: () => {
            finish(false);
            onClose();
          } }, cancelText),
          h("button", { key: "o", type: "button", className: `uspp-ask-x-btn ${danger ? "uspp-ask-x-btn-danger" : "uspp-ask-x-btn-primary"}`, onClick: () => {
            finish(true);
            onClose();
          } }, confirmText)
        ]
      }, h("div", { className: "uspp-ask-x-muted" }, body)));
      const off4 = subscribe3(() => {
        if (!modals.some((m3) => m3.key === key)) {
          off4();
          finish(false);
        }
      });
    });
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/toast.js
  var logger25 = new Logger("Toast", "#fbcfe8");
  var ToastType = Object.freeze({
    MESSAGE: "MESSAGE",
    SUCCESS: "SUCCESS",
    ERROR: "ERROR",
    INFO: "INFO",
    WARNING: "WARNING",
    LOADING: "LOADING"
  });
  function showToast2(message, type = ToastType.MESSAGE, options = {}) {
    const toast = siteToast();
    if (!toast) return fallbackToast(message, type, options);
    try {
      const fn2 = {
        SUCCESS: toast.success,
        ERROR: toast.error,
        INFO: toast.info,
        WARNING: toast.warning,
        LOADING: toast.loading,
        MESSAGE: toast.message
      }[String(type).toUpperCase()] || toast;
      return fn2.call(toast, message, options);
    } catch (e3) {
      logger25.warn("显示 toast 失败", e3);
      return -1;
    }
  }
  function dismissToast(id) {
    if (id && typeof id === "object" && typeof id.remove === "function") {
      id.remove();
      return;
    }
    try {
      siteToast()?.dismiss?.(id);
    } catch {
    }
  }
  function siteToast() {
    const c3 = getSite().components;
    try {
      return (typeof c3 === "function" ? c3("toast") : c3?.toast) ?? null;
    } catch {
      return null;
    }
  }
  var notice = null;
  var listeners9 = /* @__PURE__ */ new Set();
  var emit9 = () => {
    for (const l3 of [...listeners9]) l3();
  };
  var subscribe4 = (fn2) => {
    listeners9.add(fn2);
    return () => listeners9.delete(fn2);
  };
  var timer3 = 0;
  function showNotice({ message, type = "INFO", action, duration } = {}) {
    clearTimeout(timer3);
    notice = { message, type: String(type).toUpperCase(), action, id: Date.now() };
    ensureRoot({ interactive: true });
    emit9();
    if (duration > 0) timer3 = setTimeout(closeNotice, duration);
  }
  function closeNotice() {
    clearTimeout(timer3);
    if (!notice) return;
    notice = null;
    emit9();
  }
  var ICONS2 = { ERROR: WarningIcon, WARNING: WarningIcon, SUCCESS: CheckIcon };
  function NoticeHost() {
    useSubscription(subscribe4);
    if (!notice) return null;
    const Icon = ICONS2[notice.type] || InfoIcon;
    const { action } = notice;
    return h(
      "div",
      { className: "uspp-ask-x-notice", "data-type": notice.type, role: "status" },
      h(Icon, { size: 4.5 }),
      h("div", { className: "uspp-ask-x-notice-msg" }, notice.message),
      action && h("button", { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-sm", onClick: () => {
        try {
          action.onClick?.();
        } finally {
          if (action.close !== false) closeNotice();
        }
      } }, action.label),
      h("button", { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-icon", "aria-label": "Close", onClick: closeNotice }, h(CloseIcon, { size: 4 }))
    );
  }
  addLayer("notice", NoticeHost);
  var toastHost = null;
  function fallbackToast(message, type = "MESSAGE", { duration = 3500 } = {}) {
    if (!document.body && !document.documentElement) return -1;
    if (!toastHost || !toastHost.isConnected) {
      toastHost = document.createElement("uspp-ask-x-toasts");
      const r3 = toastHost.attachShadow({ mode: "open" });
      try {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(`:host{all:initial}.list{position:fixed;right:16px;bottom:16px;z-index:2147483647;display:flex;flex-direction:column;gap:8px;font:13px/1.4 system-ui,sans-serif}
.t{background:#222;color:#fff;padding:9px 14px;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.3);max-width:360px}.t[data-type=ERROR]{background:#b3261e}.t[data-type=SUCCESS]{background:#1b5e20}`);
        r3.adoptedStyleSheets = [sheet];
      } catch {
      }
      const list2 = document.createElement("div");
      list2.className = "list";
      r3.append(list2);
      (document.body || document.documentElement).appendChild(toastHost);
    }
    const t4 = document.createElement("div");
    t4.className = "t";
    t4.dataset.type = String(type).toUpperCase();
    t4.setAttribute("role", "status");
    t4.textContent = String(message);
    toastHost.shadowRoot.querySelector(".list").append(t4);
    setTimeout(() => t4.remove(), duration);
    return t4;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/floating.js
  var subscribe5 = (fn2) => {
    const off4 = onSlotChange("floating", fn2);
    SettingsStore.addChangeListener("plugins.Settings.floatingPosition", fn2);
    return () => {
      off4();
      SettingsStore.removeChangeListener("plugins.Settings.floatingPosition", fn2);
    };
  };
  function FloatingHost() {
    useSubscription(subscribe5);
    const items = getSlotItems("floating");
    if (!items.length) return null;
    const pos = String(PlainSettings.plugins.Settings?.floatingPosition || "bottom-right");
    return h("div", { className: "uspp-ask-x-floating", "data-pos": pos, "data-uspp-ask-x-floating": "" }, items.map((d3) => {
      const ctx2 = {};
      return h(
        ErrorBoundary,
        { key: d3.id, fallback: null, label: `floating:${d3.id}` },
        d3.render ? h(d3.render, ctx2) : h("button", {
          type: "button",
          className: "uspp-ask-x-floating-btn " + (d3.className || ""),
          title: d3.tooltip ?? d3.label,
          "aria-label": d3.label ?? d3.id,
          disabled: slotValue(d3.disabled, ctx2),
          "data-active": String(slotValue(d3.active, ctx2)),
          "data-uspp-ask-x-floating-item": d3.id,
          onClick: () => {
            try {
              (d3.onSelect || d3.onClick)?.(ctx2);
            } catch (e3) {
              console.error("[Userscript++] 悬浮按钮出错", e3);
            }
          }
        }, typeof d3.icon === "function" ? h(d3.icon, { size: 4 }) : d3.icon, d3.icon != null && d3.label ? " " : null, d3.icon == null || d3.showLabel ? d3.label : null)
      );
    }));
  }
  var installed8 = false;
  function installFloating() {
    if (installed8) return;
    installed8 = true;
    addLayer("floating", FloatingHost);
    const tryMount = () => {
      if (getSlotItems("floating").length && !ensureRoot()) setTimeout(tryMount, 500);
    };
    onSlotChange("floating", tryMount);
    tryMount();
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/styles.css.js
  var LIGHT = `--uspp-ask-x-surface-base:#fff;--uspp-ask-x-surface-l1:#fff;--uspp-ask-x-surface-l2:#f4f4f5;--uspp-ask-x-surface-l3:#d4d4d8;--uspp-ask-x-fg-primary:#111;--uspp-ask-x-fg-secondary:#5f5f66;--uspp-ask-x-fg-tertiary:#8a8a93;--uspp-ask-x-fg-danger:#e5484d;--uspp-ask-x-border-l1:rgb(0 0 0 / .1);--uspp-ask-x-border-l2:rgb(0 0 0 / .16);--uspp-ask-x-ring:#888;--uspp-ask-x-button-ghost-hover:rgb(0 0 0 / .06);`;
  var DARK = `--uspp-ask-x-surface-base:#151517;--uspp-ask-x-surface-l1:#1c1c1f;--uspp-ask-x-surface-l2:#26262a;--uspp-ask-x-surface-l3:#3f3f46;--uspp-ask-x-fg-primary:#f4f4f5;--uspp-ask-x-fg-secondary:#a1a1aa;--uspp-ask-x-fg-tertiary:#71717a;--uspp-ask-x-fg-danger:#f06a6e;--uspp-ask-x-border-l1:rgb(255 255 255 / .1);--uspp-ask-x-border-l2:rgb(255 255 255 / .16);--uspp-ask-x-ring:#a1a1aa;--uspp-ask-x-button-ghost-hover:rgb(255 255 255 / .08);`;
  var UI_CSS = `
:root { ${LIGHT} }
:root[data-uspp-ask-x-theme="dark"] { ${DARK} }
uspp-ask-x-root { color-scheme: light dark; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
uspp-ask-x-root { position: fixed; inset: 0; z-index: 2147483000; pointer-events: none; }
uspp-ask-x-root > *, .uspp-ask-x-shadow-mount > * { pointer-events: auto; }
.uspp-ask-x-shadow-mount { display: contents; }
.uspp-ask-x-overlay { position: fixed; inset: 0; background: rgb(0 0 0 / 0.5); display: flex; align-items: center; justify-content: center; padding: 16px; pointer-events: auto; animation: uspp-ask-x-fade .12s ease-out; }
.uspp-ask-x-modal { position: relative; background: var(--uspp-ask-x-surface-l1); color: var(--uspp-ask-x-fg-primary); border: 1px solid var(--uspp-ask-x-border-l1); border-radius: 24px; box-shadow: 0 16px 48px rgb(0 0 0 / .35); width: min(560px, 100%); max-height: min(85vh, 760px); display: flex; flex-direction: column; overflow: hidden; font-size: 14px; animation: uspp-ask-x-pop .14s ease-out; }
.uspp-ask-x-modal-header { padding: 20px 56px 8px 24px; }
.uspp-ask-x-modal-title { font-size: 18px; font-weight: 600; margin: 0; }
.uspp-ask-x-modal-subtitle { color: var(--uspp-ask-x-fg-secondary); margin-top: 4px; }
.uspp-ask-x-modal-body { padding: 8px 24px 16px; overflow-y: auto; }
.uspp-ask-x-modal-footer { padding: 12px 24px 20px; display: flex; gap: 8px; justify-content: flex-end; border-top: 1px solid var(--uspp-ask-x-border-l1); }
.uspp-ask-x-modal-close { position: absolute; top: 14px; right: 14px; }
@keyframes uspp-ask-x-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes uspp-ask-x-pop { from { opacity: 0; transform: scale(.97) } to { opacity: 1; transform: none } }

.uspp-ask-x-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 36px; padding: 0 14px; border-radius: 9999px; border: 1px solid var(--uspp-ask-x-border-l2); background: transparent; color: var(--uspp-ask-x-fg-primary); font: inherit; font-weight: 500; cursor: pointer; white-space: nowrap; }
.uspp-ask-x-btn:hover:not(:disabled) { background: var(--uspp-ask-x-button-ghost-hover); }
.uspp-ask-x-btn:disabled { opacity: .5; cursor: default; }
.uspp-ask-x-btn-primary { background: var(--uspp-ask-x-fg-primary); color: var(--uspp-ask-x-surface-base); border-color: transparent; }
.uspp-ask-x-btn-primary:hover:not(:disabled) { background: var(--uspp-ask-x-fg-primary); opacity: .88; }
.uspp-ask-x-btn-danger { background: var(--uspp-ask-x-fg-danger); color: #fff; border-color: transparent; }
.uspp-ask-x-btn-danger:hover:not(:disabled) { background: var(--uspp-ask-x-fg-danger); opacity: .88; }
.uspp-ask-x-btn-ghost { border-color: transparent; }
.uspp-ask-x-btn-icon { width: 32px; height: 32px; padding: 0; border-color: transparent; color: var(--uspp-ask-x-fg-secondary); }
.uspp-ask-x-btn-icon:hover:not(:disabled) { color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-btn-icon.uspp-ask-x-active { color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-btn-sm { height: 30px; padding: 0 10px; font-size: 13px; }

.uspp-ask-x-switch { position: relative; width: 44px; height: 24px; border-radius: 9999px; background: var(--uspp-ask-x-surface-l3); border: none; cursor: pointer; flex-shrink: 0; padding: 0; transition: background .15s; }
.uspp-ask-x-switch[data-checked="true"] { background: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 20px; height: 20px; border-radius: 50%; background: var(--uspp-ask-x-surface-base); transition: transform .15s; }
.uspp-ask-x-switch[data-checked="true"]::after { transform: translateX(20px); }
.uspp-ask-x-switch:disabled { opacity: .5; cursor: not-allowed; }

.uspp-ask-x-input, .uspp-ask-x-textarea, .uspp-ask-x-select { width: 100%; box-sizing: border-box; background: var(--uspp-ask-x-surface-l2); color: var(--uspp-ask-x-fg-primary); border: 1px solid var(--uspp-ask-x-border-l1); border-radius: 12px; padding: 8px 12px; font: inherit; outline: none; }
.uspp-ask-x-input:focus, .uspp-ask-x-textarea:focus, .uspp-ask-x-select:focus { border-color: var(--uspp-ask-x-ring); }
.uspp-ask-x-select { width: auto; min-width: 140px; }
.uspp-ask-x-textarea { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; line-height: 1.5; resize: vertical; min-height: 240px; white-space: pre; tab-size: 4; }
.uspp-ask-x-textarea[readonly] { opacity: .6; }

.uspp-ask-x-page { display: flex; flex-direction: column; gap: 16px; padding-bottom: 24px; padding-inline-end: 24px; color: var(--uspp-ask-x-fg-primary); font-size: 14px; }
.uspp-ask-x-row { display: flex; align-items: center; gap: 12px; justify-content: space-between; }
.uspp-ask-x-row-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.uspp-ask-x-row-title { font-weight: 500; }
.uspp-ask-x-muted { color: var(--uspp-ask-x-fg-secondary); }
.uspp-ask-x-small { font-size: 12px; }
.uspp-ask-x-section { display: flex; flex-direction: column; gap: 10px; padding: 16px; border: 1px solid var(--uspp-ask-x-border-l1); border-radius: 16px; background: var(--uspp-ask-x-surface-l1); }
.uspp-ask-x-tabs { display: flex; flex-wrap: nowrap; gap: 2px; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; flex-shrink: 0; border-bottom: 1px solid var(--uspp-ask-x-border-l1); }
.uspp-ask-x-tabs::-webkit-scrollbar { display: none; }
.uspp-ask-x-chip { position: relative; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; height: 32px; padding: 0 10px; border: none; border-radius: 8px; background: transparent; color: var(--uspp-ask-x-fg-secondary); font: inherit; font-size: 14px; font-weight: 500; white-space: nowrap; cursor: pointer; }
.uspp-ask-x-chip:hover { background: var(--uspp-ask-x-button-ghost-hover); color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-chip[aria-selected="true"] { color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-chip[aria-selected="true"]::after { content: ""; position: absolute; inset-inline: 8px; bottom: -1px; height: 2px; border-radius: 1px; background: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-toolbar { display: flex; flex-wrap: nowrap; gap: 8px; align-items: center; }
.uspp-ask-x-toolbar > :not(.uspp-ask-x-input) { flex-shrink: 0; width: auto; }
.uspp-ask-x-toolbar .uspp-ask-x-input { flex: 1; min-width: 0; }
.uspp-ask-x-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.uspp-ask-x-divider { display: flex; align-items: center; gap: 8px; color: var(--uspp-ask-x-fg-tertiary); font-size: 12px; margin: 4px 0; }
.uspp-ask-x-divider::before, .uspp-ask-x-divider::after { content: ""; flex: 1; height: 1px; background: var(--uspp-ask-x-border-l1); }
.uspp-ask-x-card { display: flex; flex-direction: column; padding: 0; min-height: 120px; min-width: 0; overflow: hidden; contain: content; border: 1px solid var(--uspp-ask-x-border-l1); border-radius: 8px; background: var(--uspp-ask-x-surface-l1); }
.uspp-ask-x-switch-lock { display: inline-flex; cursor: not-allowed; }
.uspp-ask-x-switch-lock button, .uspp-ask-x-switch-lock [role="switch"] { opacity: 1 !important; pointer-events: none; }
.uspp-ask-x-card[data-failed="true"] { opacity: .5; border-color: color-mix(in srgb, var(--uspp-ask-x-fg-danger) 45%, transparent); }
.uspp-ask-x-card-body { flex: 1; display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; }
.uspp-ask-x-card-head { display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; }
.uspp-ask-x-card-title { flex: 1; display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; }
.uspp-ask-x-card-icon { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; width: 24px; height: 24px; border-radius: 8px; line-height: 0; color: var(--uspp-ask-x-fg-primary); background: color-mix(in srgb, var(--uspp-ask-x-fg-primary) 10%, transparent); }
.uspp-ask-x-card-icon svg { width: 14px; height: 14px; }
.uspp-ask-x-card-name { flex-shrink: 1; min-width: 56px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; font-weight: 500; }
.uspp-ask-x-card-controls { flex-shrink: 0; display: flex; align-items: center; gap: 6px; }
.uspp-ask-x-card-btn { width: 28px; height: 28px; border-radius: 8px; color: var(--uspp-ask-x-fg-tertiary); }
.uspp-ask-x-card-btn.uspp-ask-x-active { color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-card-desc { margin-top: 4px; font-size: 13px; line-height: 1.5; color: var(--uspp-ask-x-fg-secondary); display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.uspp-ask-x-card-sep { height: 1px; background: var(--uspp-ask-x-border-l1); }
.uspp-ask-x-card-foot { display: flex; flex-wrap: nowrap; align-items: center; gap: 6px; padding: 6px 12px; min-height: 22px; }
.uspp-ask-x-card-authors { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; color: var(--uspp-ask-x-fg-tertiary); }
.uspp-ask-x-card-foot .uspp-ask-x-sites { margin-top: 0; flex-shrink: 0; }
.uspp-ask-x-card-preview { display: inline-flex; align-items: center; gap: 4px; height: 22px; padding: 0 8px; border-radius: 6px; border: none; background: transparent; color: var(--uspp-ask-x-fg-tertiary); font: inherit; font-size: 11px; cursor: pointer; flex-shrink: 0; }
.uspp-ask-x-card-preview:hover { color: var(--uspp-ask-x-fg-primary); background: var(--uspp-ask-x-button-ghost-hover); }
.uspp-ask-x-badge { flex-shrink: 0; white-space: nowrap; display: inline-flex; align-items: center; height: 18px; padding: 0 6px; border-radius: 6px; font-size: 11px; font-weight: 600; background: var(--uspp-ask-x-fg-primary); color: var(--uspp-ask-x-surface-base); }
.uspp-ask-x-icon-badge { display: inline-flex; align-items: center; flex-shrink: 0; line-height: 0; color: var(--uspp-ask-x-fg-tertiary); }
.uspp-ask-x-icon-badge.uspp-ask-x-warn { color: var(--uspp-ask-x-fg-danger); }
.uspp-ask-x-empty { padding: 32px 8px; text-align: center; color: var(--uspp-ask-x-fg-secondary); }
.uspp-ask-x-banner { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 14px; background: var(--uspp-ask-x-surface-l2); }
.uspp-ask-x-backup { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 12px; margin-top: 18px; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--uspp-ask-x-border-l1); }
.uspp-ask-x-backup-text { flex: 1 1 220px; display: flex; flex-direction: column; gap: 2px; }
.uspp-ask-x-sites { white-space: nowrap; display: flex; align-items: center; gap: 8px; margin-top: 6px; }
.uspp-ask-x-card-timing { flex-shrink: 0; font-size: 11px; color: var(--uspp-ask-x-fg-secondary); white-space: nowrap; font-variant-numeric: tabular-nums; }
.uspp-ask-x-card-timing[data-error="true"] { color: var(--uspp-ask-x-fg-danger); }
.uspp-ask-x-site-badge { flex-shrink: 0; font-size: 11px; padding: 0 6px; border-radius: 6px; color: var(--uspp-ask-x-fg-secondary); border: 1px solid var(--uspp-ask-x-border-l1); white-space: nowrap; }
.uspp-ask-x-panel { display: grid; grid-template-columns: 168px minmax(0, 1fr); gap: 20px; align-items: start; }
.uspp-ask-x-panel-nav { position: sticky; top: 0; display: flex; flex-direction: column; gap: 2px; }
.uspp-ask-x-panel-nav-item { display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 10px; border: none; border-radius: 10px; background: transparent; color: var(--uspp-ask-x-fg-secondary); font: inherit; font-size: 14px; font-weight: 500; white-space: nowrap; text-align: start; cursor: pointer; }
.uspp-ask-x-panel-nav-item:hover { background: var(--uspp-ask-x-button-ghost-hover); color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-panel-nav-item[aria-selected="true"] { background: var(--uspp-ask-x-surface-l2); color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-panel-nav-item span { overflow: hidden; text-overflow: ellipsis; }
.uspp-ask-x-panel-content { min-width: 0; }
.uspp-ask-x-modal:has(.uspp-ask-x-panel) { container-type: inline-size; }
@container (max-width: 760px) {
  .uspp-ask-x-panel { grid-template-columns: 44px minmax(0, 1fr); gap: 14px; }
  .uspp-ask-x-panel-nav-item { justify-content: center; padding: 0; }
  .uspp-ask-x-panel-nav-item span { display: none; }
}
.uspp-ask-x-panel .uspp-ask-x-page { padding-inline-end: 0; }
.uspp-ask-x-floating { position: fixed; z-index: 2147482000; display: flex; flex-direction: column; gap: 8px; pointer-events: auto; }
.uspp-ask-x-floating[data-pos="bottom-right"] { right: 16px; bottom: 16px; }
.uspp-ask-x-floating[data-pos="bottom-left"] { left: 16px; bottom: 16px; }
.uspp-ask-x-floating[data-pos="top-right"] { right: 16px; top: 16px; }
.uspp-ask-x-floating[data-pos="top-left"] { left: 16px; top: 16px; }
.uspp-ask-x-floating-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 40px; height: 40px; padding: 0 12px; border-radius: 9999px; border: 1px solid var(--uspp-ask-x-border-l2); background: var(--uspp-ask-x-surface-l1); color: var(--uspp-ask-x-fg-primary); box-shadow: 0 4px 16px rgb(0 0 0 / .18); font: inherit; cursor: pointer; }
.uspp-ask-x-floating-btn:hover:not(:disabled) { background: var(--uspp-ask-x-surface-l2); }
.uspp-ask-x-floating-btn[data-active="true"] { background: var(--uspp-ask-x-fg-primary); color: var(--uspp-ask-x-surface-base); }
.uspp-ask-x-error { color: var(--uspp-ask-x-fg-danger); font-size: 13px; }
.uspp-ask-x-setting { display: flex; flex-direction: column; gap: 6px; padding: 12px 0; border-bottom: 1px solid var(--uspp-ask-x-border-l1); }
.uspp-ask-x-setting:last-child { border-bottom: none; }
.uspp-ask-x-slider-row { display: flex; gap: 12px; align-items: center; }
.uspp-ask-x-slider-row input[type=range] { flex: 1; }
.uspp-ask-x-tip { display: inline-flex; align-items: center; color: var(--uspp-ask-x-fg-secondary); cursor: help; margin-left: 4px; }

.uspp-ask-x-notice { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); display: flex; align-items: center; gap: 10px; max-width: min(640px, calc(100vw - 32px)); padding: 10px 12px 10px 16px; border-radius: 16px; background: var(--uspp-ask-x-surface-l2); color: var(--uspp-ask-x-fg-primary); border: 1px solid var(--uspp-ask-x-border-l2); box-shadow: 0 8px 32px rgb(0 0 0 / .3); font-size: 14px; pointer-events: auto; }
.uspp-ask-x-notice[data-type="ERROR"] { border-color: var(--uspp-ask-x-fg-danger); }
.uspp-ask-x-notice-msg { flex: 1; }

.uspp-ask-x-menu-icon { display: inline-flex; margin-inline-end: 8px; color: var(--uspp-ask-x-fg-secondary); }
.uspp-ask-x-preview { display: flex; flex-direction: column; gap: 8px; margin: 4px 0 12px; }
.uspp-ask-x-preview-head { display: flex; align-items: center; gap: 8px; min-height: 32px; }
.uspp-ask-x-preview-title { font-weight: 600; }
.uspp-ask-x-preview-nav { margin-left: auto; display: flex; align-items: center; gap: 2px; }
.uspp-ask-x-preview-img { display: block; max-width: 100%; max-height: 300px; margin: 0 auto; border-radius: 12px; border: 1px solid var(--uspp-ask-x-border-l1); object-fit: contain; background: var(--uspp-ask-x-surface-l2); }
.uspp-ask-x-preview-live { padding: 14px; border-radius: 14px; border: 1px dashed var(--uspp-ask-x-border-l2); background: var(--uspp-ask-x-surface-l2); overflow: auto; max-height: 320px; }
.uspp-ask-x-preview-empty { padding: 24px 8px; text-align: center; border-radius: 14px; background: var(--uspp-ask-x-surface-l2); }
.uspp-ask-x-preview-compare { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; }
.uspp-ask-x-preview-compare figure { margin: 0; display: flex; flex-direction: column; gap: 4px; }
.uspp-ask-x-preview-compare figcaption { text-align: center; font-size: 12px; color: var(--uspp-ask-x-fg-secondary); }
.uspp-ask-x-preview-caption { text-align: center; }
.uspp-ask-x-preview-slots { display: flex; flex-direction: column; gap: 8px; border-style: solid; }
.uspp-ask-x-preview-slot { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.uspp-ask-x-preview-chip { display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px; border-radius: 9999px; border: 1px solid var(--uspp-ask-x-border-l2); background: var(--uspp-ask-x-surface-l1); font-weight: 500; font-size: 13px; }
.uspp-ask-x-code { position: relative; }
.uspp-ask-x-code-hl { position: absolute; inset: 0; margin: 0; overflow: hidden; pointer-events: none; box-sizing: border-box; border: 1px solid transparent; border-radius: 12px; padding: 8px 12px; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; line-height: 1.5; white-space: pre; tab-size: 4; color: var(--uspp-ask-x-fg-primary); background: var(--uspp-ask-x-surface-l2); }
.uspp-ask-x-code .uspp-ask-x-code-input { position: relative; background: transparent; color: transparent; caret-color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-code .uspp-ask-x-code-input::selection { background: color-mix(in srgb, var(--uspp-ask-x-ring) 40%, transparent); color: transparent; }
.uspp-ask-x-code .uspp-ask-x-code-input::placeholder { color: var(--uspp-ask-x-fg-tertiary); }
.uspp-ask-x-code-readonly .uspp-ask-x-code-hl { opacity: .6; }
.uspp-ask-x-code .uspp-ask-x-code-input[readonly] { opacity: 1; }
.uspp-ask-x-hl-comment { color: var(--uspp-ask-x-fg-tertiary); font-style: italic; }
.uspp-ask-x-hl-string { color: #16a34a; }
.uspp-ask-x-hl-at, .uspp-ask-x-hl-important { color: #c026d3; }
.uspp-ask-x-hl-selector { color: #2563eb; }
.uspp-ask-x-hl-property, .uspp-ask-x-hl-variable { color: #0891b2; }
.uspp-ask-x-hl-value, .uspp-ask-x-hl-function { color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-hl-number, .uspp-ask-x-hl-color { color: #ea580c; }
.uspp-ask-x-hl-punct { color: var(--uspp-ask-x-fg-secondary); }
[data-uspp-ask-x-theme="dark"] .uspp-ask-x-hl-string { color: #4ade80; }
[data-uspp-ask-x-theme="dark"] .uspp-ask-x-hl-at, [data-uspp-ask-x-theme="dark"] .uspp-ask-x-hl-important { color: #e879f9; }
[data-uspp-ask-x-theme="dark"] .uspp-ask-x-hl-selector { color: #60a5fa; }
[data-uspp-ask-x-theme="dark"] .uspp-ask-x-hl-property, [data-uspp-ask-x-theme="dark"] .uspp-ask-x-hl-variable { color: #22d3ee; }
[data-uspp-ask-x-theme="dark"] .uspp-ask-x-hl-number, [data-uspp-ask-x-theme="dark"] .uspp-ask-x-hl-color { color: #fb923c; }
.uspp-ask-x-textarea-plain { resize: vertical; min-height: 72px; line-height: 1.5; }
.uspp-ask-x-section-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.uspp-ask-x-hint { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--uspp-ask-x-border-l1); background: var(--uspp-ask-x-surface-l2); font-size: 13px; color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-hint[data-type="warn"] { border-color: color-mix(in srgb, #f59e0b 45%, transparent); background: color-mix(in srgb, #f59e0b 10%, var(--uspp-ask-x-surface-l1)); }
.uspp-ask-x-hint[data-type="danger"] { border-color: color-mix(in srgb, var(--uspp-ask-x-fg-danger) 45%, transparent); background: color-mix(in srgb, var(--uspp-ask-x-fg-danger) 8%, var(--uspp-ask-x-surface-l1)); }
.uspp-ask-x-hint[data-type="success"] { border-color: color-mix(in srgb, #22c55e 45%, transparent); background: color-mix(in srgb, #22c55e 8%, var(--uspp-ask-x-surface-l1)); }
.uspp-ask-x-hint-title { font-weight: 600; }
.uspp-ask-x-error-detail { margin: 6px 0 0; max-height: 200px; overflow: auto; font-size: 12px; white-space: pre-wrap; word-break: break-word; color: var(--uspp-ask-x-fg-secondary); }
.uspp-ask-x-color-swatch { width: 32px; height: 32px; padding: 0; border: 1px solid var(--uspp-ask-x-border-l2); border-radius: 8px; background: none; cursor: pointer; }
.uspp-ask-x-checkbox { width: 16px; height: 16px; accent-color: var(--uspp-ask-x-fg-primary); cursor: pointer; }
.uspp-ask-x-selection-bar { position: sticky; bottom: 0; display: flex; align-items: center; gap: 12px; padding: 8px 12px; border: 1px solid var(--uspp-ask-x-border-l2); border-radius: 12px; background: var(--uspp-ask-x-surface-l1); box-shadow: 0 6px 20px rgb(0 0 0 / .15); }
.uspp-ask-x-setting-fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
.uspp-ask-x-setting-disabled { opacity: .5; }
.uspp-ask-x-setting-error { margin-top: 6px; font-size: 12px; color: var(--uspp-ask-x-fg-danger); }
.uspp-ask-x-setting-flash { outline: 2px solid var(--uspp-ask-x-ring); outline-offset: 4px; border-radius: 8px; transition: outline-color .4s; }
.uspp-ask-x-plugin-about { margin-bottom: 12px; }
.uspp-ask-x-notify-stack { position: fixed; right: 16px; bottom: 16px; z-index: 2147483600; display: flex; flex-direction: column; gap: 8px; width: min(360px, calc(100vw - 32px)); pointer-events: none; }
.uspp-ask-x-notify { display: flex; align-items: flex-start; gap: 10px; padding: 10px 8px 10px 14px; border-radius: 14px; background: var(--uspp-ask-x-surface-l2); color: var(--uspp-ask-x-fg-primary); border: 1px solid var(--uspp-ask-x-border-l2); box-shadow: 0 8px 32px rgb(0 0 0 / .3); font-size: 14px; pointer-events: auto; animation: uspp-ask-x-fade .12s ease-out; }
.uspp-ask-x-notify[data-clickable] { cursor: pointer; }
.uspp-ask-x-notify[data-type="ERROR"] { border-color: var(--uspp-ask-x-fg-danger); }
.uspp-ask-x-notify-text { flex: 1; min-width: 0; }
.uspp-ask-x-notify-title { font-weight: 600; }
.uspp-ask-x-notify-body { color: var(--uspp-ask-x-fg-secondary); font-size: 13px; margin-top: 2px; word-break: break-word; }
.uspp-ask-x-notify-log[data-clickable] { cursor: pointer; }
.uspp-ask-x-palette { width: min(640px, calc(100vw - 32px)); max-height: min(520px, calc(100vh - 96px)); align-self: flex-start; margin-top: 10vh; display: flex; flex-direction: column; border-radius: 16px; background: var(--uspp-ask-x-surface-l1); color: var(--uspp-ask-x-fg-primary); border: 1px solid var(--uspp-ask-x-border-l2); box-shadow: 0 16px 48px rgb(0 0 0 / .35); overflow: hidden; }
.uspp-ask-x-palette-input { margin: 10px; width: auto; }
.uspp-ask-x-palette-list { overflow: auto; padding: 0 6px 6px; }
.uspp-ask-x-palette-item { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 10px; cursor: pointer; }
.uspp-ask-x-palette-item[aria-selected="true"] { background: var(--uspp-ask-x-button-ghost-hover); }
.uspp-ask-x-palette-kind { flex: none; width: 64px; font-size: 11px; text-transform: uppercase; letter-spacing: .04em; color: var(--uspp-ask-x-fg-tertiary); }
.uspp-ask-x-palette-text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.uspp-ask-x-palette-text > * { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.uspp-ask-x-kbd { display: inline-block; min-width: 48px; padding: 2px 8px; border-radius: 6px; border: 1px solid var(--uspp-ask-x-border-l2); background: var(--uspp-ask-x-surface-l2); font: 12px ui-monospace, monospace; text-align: center; color: var(--uspp-ask-x-fg-primary); }
.uspp-ask-x-kbd[data-empty] { color: var(--uspp-ask-x-fg-tertiary); }
.uspp-ask-x-keybind { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px; }
.uspp-ask-x-keybind .uspp-ask-x-setting-error { flex-basis: 100%; text-align: right; }
.uspp-ask-x-stack { margin: 6px 0 0; max-height: 180px; overflow: auto; font-size: 12px; white-space: pre-wrap; word-break: break-word; color: var(--uspp-ask-x-fg-secondary); }
.uspp-ask-x-slot-button { display: inline-flex; align-items: center; gap: 4px; }
.uspp-ask-x-changelog { display: flex; flex-direction: column; gap: 10px; }
.uspp-ask-x-changelog-notes { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; }
/* 弹窗本身获得焦点时(打开弹窗时焦点先放在这里)不画焦点框 */
.uspp-ask-x-modal:focus { outline: none; }
/* 系统设置了"减少动态效果"时去掉动画和过渡 */
@media (prefers-reduced-motion: reduce) {
  [class^="uspp-ask-x-"], [class*=" uspp-ask-x-"], [class^="uspp-ask-x-"]::after, [class*=" uspp-ask-x-"]::after { animation: none !important; transition: none !important; }
}
`;

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/diagnostics.js
  var patchSummary = () => null;
  function setPatchSummary(fn2) {
    patchSummary = fn2;
  }
  function collectDiagnostics() {
    const info = GM2.info;
    const ua = (() => {
      try {
        return W3.navigator.userAgent;
      } catch {
        return "?";
      }
    })();
    const all = Object.values(plugins);
    const enabled = all.filter((p3) => isPluginEnabled(p3.name));
    const failed2 = enabled.filter((p3) => pluginPhase(p3) === "failed");
    let patches2 = null;
    try {
      patches2 = patchSummary();
    } catch {
      patches2 = null;
    }
    const lines = [
      `${SCRIPT_NAME} ${VERSION} (${BUILD_TYPE}) · script ID ${SCRIPT_ID} · Userscript++ ${FRAMEWORK_VERSION} · API ${API_VERSION}`,
      `Script manager: ${`${info?.scriptHandler ?? "unknown"} ${info?.version ?? ""}`.trim()}${missingCapabilities().length ? ` · missing: ${missingCapabilities().join(", ")}` : ""}`,
      `Browser: ${ua}`,
      `Site: ${getSite().id} · ${(() => {
        try {
          return W3.location.origin + W3.location.pathname;
        } catch {
          return "?";
        }
      })()}`,
      `Safe mode: ${isSafeMode() ? `on (${safeModeReason()})` : "off"}${bootTrackingAvailable() ? "" : " · crash detection unavailable (no sessionStorage)"}`,
      `Plugins: ${enabled.length} enabled of ${all.length}`,
      `Enabled: ${enabled.map((p3) => p3.name + (p3.started ? "" : ` (${pluginPhase(p3)})`)).join(", ") || "none"}`,
      `Failed to start: ${failed2.map((p3) => `${p3.name}: ${p3.startError?.message ?? "unknown"}`).join("; ") || "none"}`
    ];
    const blocked2 = blockedRequests();
    if (blocked2.length) lines.push(`Blocked requests: ${[...new Set(blocked2.map((b3) => b3.plugin ? `${b3.host} (${b3.plugin})` : b3.host))].join(", ")}`);
    const errs = pluginErrorStats();
    if (errs.length) lines.push(`Runtime errors: ${errs.slice(0, 8).map((e3) => `${e3.name} ×${e3.count}${e3.tripped ? " (turned off)" : ""}: ${e3.last?.where ?? "?"}: ${e3.last?.message ?? ""}`.slice(0, 200)).join("; ")}`);
    const dead = Object.entries(deadSelfHits());
    if (dead.length) lines.push(`Patches calling stopped plugins: ${dead.map(([n2, c3]) => `${n2} ×${c3}`).join(", ")}`);
    const slow = slowestStarts(5);
    if (slow.length) lines.push(`Slowest starts: ${slow.map((s3) => `${s3.name} ${s3.ms} ms`).join(", ")}`);
    if (patches2) lines.push(`Patches: ${JSON.stringify(patches2)}`);
    const logs = recentLogs();
    lines.push(`Recent warnings and errors (${logs.length}):`);
    for (const l3 of logs) lines.push(`  ${l3.at} [${l3.level}] ${l3.source}: ${l3.text}`);
    return lines.join("\n");
  }
  var MAX_URL = 7e3;
  function githubIssueUrl(supportURL, title, body) {
    const m3 = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)/.exec(String(supportURL || ""));
    if (!m3) return null;
    const repo = m3[2].replace(/\.git$/, "");
    return `https://github.com/${m3[1]}/${repo}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }
  function issueBody(diagnostics) {
    return [
      "**What happened?**",
      "",
      "",
      "**Steps to reproduce**",
      "",
      "1. ",
      "",
      "<details><summary>Diagnostic info</summary>",
      "",
      "```",
      diagnostics,
      "```",
      "",
      "</details>"
    ].join("\n");
  }
  function reportIssueTarget(supportURL, diagnostics) {
    const title = `[${SCRIPT_NAME} ${VERSION}] `;
    let url = githubIssueUrl(supportURL, title, issueBody(diagnostics));
    if (!url) return { url: supportURL, copied: true, truncated: false };
    if (url.length <= MAX_URL) return { url, copied: false, truncated: false };
    let lines = diagnostics.split("\n");
    while (lines.length > 1 && url.length > MAX_URL) {
      lines = lines.slice(0, -1);
      url = githubIssueUrl(supportURL, title, issueBody([...lines, "… (truncated; the full text is on your clipboard)"].join("\n")));
    }
    return { url, copied: true, truncated: true };
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/Palette.js
  var PALETTE_KEY = "uspp-ask-x-palette";
  var openPluginFn = () => {
  };
  function setPaletteOpener(fn2) {
    openPluginFn = fn2;
  }
  function fuzzyScore(query, text) {
    const q4 = query.toLowerCase().trim(), t4 = String(text || "").toLowerCase();
    if (!q4) return 0;
    if (t4.includes(q4)) return 100 - t4.indexOf(q4) + (t4.startsWith(q4) ? 50 : 0);
    let ti = 0, score2 = 0, streak = 0;
    for (const ch of q4) {
      if (ch === " ") continue;
      const i3 = t4.indexOf(ch, ti);
      if (i3 < 0) return -1;
      streak = i3 === ti ? streak + 1 : 0;
      score2 += 1 + streak + (i3 === 0 || /[\s._-]/.test(t4[i3 - 1]) ? 3 : 0);
      ti = i3 + 1;
    }
    return score2;
  }
  function entries2() {
    const out = [];
    for (const c3 of getCommands()) out.push({ kind: "Command", id: `cmd:${c3.id}`, title: c3.name, sub: c3.description || c3.plugin || "", key: keyFor(c3.id), words: [c3.name, ...c3.keywords || [], c3.plugin || ""].join(" "), usage: usageOf(c3.id), run: () => runCommand(c3.id) });
    for (const p3 of Object.values(plugins)) {
      if (p3.hidden || p3.chromiumOnly && !isChromium()) continue;
      out.push({ kind: "Plugin", id: `plugin:${p3.name}`, title: p3.name, sub: `${isPluginEnabled(p3.name) ? "Enabled" : "Disabled"} · ${p3.description || ""}`, words: [p3.name, p3.description, ...p3.tags || []].join(" "), usage: 0, run: () => openPluginFn(p3.name) });
      for (const [key, s3] of getVisibleSettings(p3)) {
        out.push({ kind: "Setting", id: `setting:${p3.name}.${key}`, title: humanizeKey(key), sub: `${p3.name}${s3.description ? ` · ${s3.description}` : ""}`, words: [key, humanizeKey(key), s3.description, p3.name].join(" "), usage: 0, run: () => openPluginFn(p3.name, key) });
      }
    }
    return out;
  }
  function Palette({ onClose }) {
    const [q4, setQ] = useState("");
    const [sel2, setSel] = useState(0);
    const input = useRef(null);
    const all = useMemo(entries2, []);
    const list2 = useMemo(() => {
      if (!q4.trim()) return all.filter((e3) => e3.kind === "Command").sort((a3, b3) => b3.usage - a3.usage || a3.title.localeCompare(b3.title)).slice(0, 30);
      return all.map((e3) => ({ e: e3, s: Math.max(fuzzyScore(q4, e3.title) * 2, fuzzyScore(q4, e3.words)) })).filter((x4) => x4.s >= 0).sort((a3, b3) => b3.s - a3.s || b3.e.usage - a3.e.usage).slice(0, 30).map((x4) => x4.e);
    }, [q4, all]);
    useEffect(() => {
      input.current?.focus();
    }, []);
    useEffect(() => {
      setSel(0);
    }, [q4]);
    const pick = (e3) => {
      if (!e3) return;
      onClose();
      setTimeout(() => e3.run(), 0);
    };
    const onKeyDown4 = (ev) => {
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        setSel((i3) => Math.min(i3 + 1, list2.length - 1));
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        setSel((i3) => Math.max(i3 - 1, 0));
      } else if (ev.key === "Enter") {
        ev.preventDefault();
        pick(list2[sel2]);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        onClose();
      }
    };
    return h(
      "div",
      { className: "uspp-ask-x-palette", role: "dialog", "aria-label": "Search", "data-uspp-ask-x-palette": "" },
      h("input", { ref: input, className: "uspp-ask-x-input uspp-ask-x-palette-input", placeholder: "Search commands, plugins and settings…", value: q4, onInput: (e3) => setQ(e3.target.value), onChange: (e3) => setQ(e3.target.value), onKeyDown: onKeyDown4 }),
      h("div", { className: "uspp-ask-x-palette-list", role: "listbox" }, list2.length ? list2.map((e3, i3) => h(
        "div",
        {
          key: e3.id,
          role: "option",
          "aria-selected": String(i3 === sel2),
          className: "uspp-ask-x-palette-item",
          "data-uspp-ask-x-palette-item": e3.id,
          onMouseEnter: () => setSel(i3),
          onClick: () => pick(e3)
        },
        h("span", { className: "uspp-ask-x-palette-kind" }, e3.kind),
        h("span", { className: "uspp-ask-x-palette-text" }, h("span", { className: "uspp-ask-x-palette-title" }, e3.title), e3.sub && h("span", { className: "uspp-ask-x-muted uspp-ask-x-small" }, e3.sub)),
        e3.key && h("kbd", { className: "uspp-ask-x-kbd" }, e3.key)
      )) : h("div", { className: "uspp-ask-x-empty" }, "No results."))
    );
  }
  function openPalette() {
    openModal(({ onClose }) => h(Palette, { onClose }), { modalKey: PALETTE_KEY });
  }
  var closePalette = () => closeModal(PALETTE_KEY);

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/notify.js
  var logger26 = new Logger("Notify", "#fbcfe8");
  var MAX_HISTORY = 50;
  var MAX_SHOWN = 4;
  var shown2 = [];
  var history = [];
  var listeners10 = /* @__PURE__ */ new Set();
  var emit10 = () => {
    for (const l3 of [...listeners10]) l3();
  };
  var subscribeNotifications = (fn2) => {
    listeners10.add(fn2);
    return () => listeners10.delete(fn2);
  };
  var getNotificationHistory = () => history.slice();
  function clearNotificationHistory() {
    history.length = 0;
    emit10();
  }
  var seq4 = 0;
  function notify2(opts = {}) {
    const n2 = { id: ++seq4, at: Date.now(), type: String(opts.type || "INFO").toUpperCase(), title: opts.title ?? SCRIPT_NAME, body: opts.body ?? "", icon: opts.icon, onClick: opts.onClick, plugin: opts.plugin };
    history.unshift(n2);
    if (history.length > MAX_HISTORY) history.length = MAX_HISTORY;
    shown2 = [n2, ...shown2].slice(0, MAX_SHOWN);
    ensureRoot();
    emit10();
    const close = () => {
      if (!shown2.includes(n2)) return;
      shown2 = shown2.filter((x4) => x4 !== n2);
      emit10();
    };
    const duration = opts.duration ?? 5e3;
    if (duration > 0) setTimeout(close, duration);
    if (opts.system) sendSystem(n2);
    return close;
  }
  function sendSystem(n2) {
    const text = typeof n2.body === "string" ? n2.body : "";
    try {
      if (GM2.notification) {
        GM2.notification({ title: String(n2.title), text: text || " ", onclick: () => {
          try {
            n2.onClick?.();
          } catch (e3) {
            logger26.error(e3);
          }
        } });
        return;
      }
      const N3 = W3.Notification;
      if (N3?.permission === "granted") {
        const x4 = new N3(String(n2.title), { body: text });
        x4.onclick = () => n2.onClick?.();
      }
    } catch (e3) {
      logger26.debug("系统通知失败", e3);
    }
  }
  function NotifyHost() {
    useSubscription(subscribeNotifications);
    if (!shown2.length) return null;
    return h("div", { className: "uspp-ask-x-notify-stack" }, shown2.map((n2) => h(
      "div",
      {
        key: n2.id,
        className: "uspp-ask-x-notify",
        "data-type": n2.type,
        role: "status",
        "data-clickable": n2.onClick ? "" : void 0,
        onClick: () => {
          if (!n2.onClick) return;
          try {
            n2.onClick();
          } catch (e3) {
            logger26.error("通知点击处理出错", e3);
          }
          shown2 = shown2.filter((x4) => x4 !== n2);
          emit10();
        }
      },
      n2.icon && h("div", { className: "uspp-ask-x-notify-icon" }, typeof n2.icon === "function" ? h(n2.icon, { size: 5 }) : n2.icon),
      h(
        "div",
        { className: "uspp-ask-x-notify-text" },
        h("div", { className: "uspp-ask-x-notify-title" }, n2.title),
        n2.body && h("div", { className: "uspp-ask-x-notify-body" }, n2.body)
      ),
      h("button", { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-icon", "aria-label": "Close", onClick: (e3) => {
        e3.stopPropagation();
        shown2 = shown2.filter((x4) => x4 !== n2);
        emit10();
      } }, h(CloseIcon, { size: 4 }))
    )));
  }
  addLayer("notify", NotifyHost);

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/updater.js
  var logger27 = new Logger("Updater", "#fda4af");
  var UPDATE_INFO = typeof define_USPP_UPDATE_default !== "undefined" ? define_USPP_UPDATE_default : null;
  var CHANGELOG = typeof define_USPP_CHANGELOG_default !== "undefined" ? define_USPP_CHANGELOG_default : [];
  var DAY = 24 * 60 * 60 * 1e3;
  function compareVersions(a3, b3) {
    const split = (v3) => {
      const s3 = String(v3 ?? "").trim().replace(/^v/i, "").split("+")[0];
      const i3 = s3.indexOf("-");
      return i3 < 0 ? [s3, null] : [s3.slice(0, i3), s3.slice(i3 + 1)];
    };
    const [ma, pa] = split(a3), [mb, pb] = split(b3);
    const na = ma.split(/[^\d]+/).filter(Boolean).map(Number), nb = mb.split(/[^\d]+/).filter(Boolean).map(Number);
    for (let i3 = 0; i3 < Math.max(na.length, nb.length); i3++) {
      const x4 = na[i3] ?? 0, y3 = nb[i3] ?? 0;
      if (x4 !== y3) return x4 > y3 ? 1 : -1;
    }
    if (pa === pb) return 0;
    if (pa === null) return 1;
    if (pb === null) return -1;
    const ia = pa.split("."), ib = pb.split(".");
    for (let i3 = 0; i3 < Math.max(ia.length, ib.length); i3++) {
      const x4 = ia[i3], y3 = ib[i3];
      if (x4 === void 0) return -1;
      if (y3 === void 0) return 1;
      if (x4 === y3) continue;
      const dx = /^\d+$/.test(x4), dy = /^\d+$/.test(y3);
      if (dx && dy) return Number(x4) > Number(y3) ? 1 : -1;
      if (dx !== dy) return dx ? -1 : 1;
      return x4 > y3 ? 1 : -1;
    }
    return 0;
  }
  var parseMetaVersion = (text) => /^\/\/\s*@version\s+(\S+)/m.exec(String(text))?.[1] ?? null;
  var state3 = { checking: false, last: null, listeners: /* @__PURE__ */ new Set() };
  var emit11 = () => {
    for (const fn2 of [...state3.listeners]) {
      try {
        fn2();
      } catch {
      }
    }
  };
  var subscribeUpdates = (fn2) => {
    state3.listeners.add(fn2);
    return () => state3.listeners.delete(fn2);
  };
  var lastCheck = () => state3.last;
  var isChecking = () => state3.checking;
  var canUpdate = () => !!UPDATE_INFO?.meta;
  var sys2 = () => Settings.plugins.Settings;
  var RETRY_AFTER = [5 * 60 * 1e3, 30 * 60 * 1e3, 2 * 60 * 60 * 1e3, 6 * 60 * 60 * 1e3];
  var inflight2 = null;
  function checkForUpdate() {
    if (!canUpdate()) return Promise.resolve({ hasUpdate: false, error: "no-update-url" });
    if (inflight2) return inflight2;
    state3.checking = true;
    emit11();
    inflight2 = (async () => {
      let res;
      try {
        const r3 = await fetchExternal(`${UPDATE_INFO.meta}${UPDATE_INFO.meta.includes("?") ? "&" : "?"}t=${Date.now()}`);
        if (!r3.ok) throw new Error(`HTTP ${r3.status}`);
        const latest = parseMetaVersion(await r3.text());
        if (!latest) throw new Error("no @version in meta file");
        res = { at: Date.now(), current: VERSION, latest, hasUpdate: compareVersions(latest, VERSION) > 0, error: null };
      } catch (e3) {
        logger27.debug("检查更新失败", e3);
        res = { at: Date.now(), current: VERSION, latest: null, hasUpdate: false, error: String(e3?.message ?? e3) };
      }
      try {
        const s3 = sys2();
        if (res.error) {
          s3.updateCheckFailures = (Number(PlainSettings.plugins.Settings?.updateCheckFailures) || 0) + 1;
          s3.lastUpdateFailedAt = res.at;
        } else {
          s3.lastUpdateCheck = res.at;
          if (PlainSettings.plugins.Settings?.updateCheckFailures) s3.updateCheckFailures = 0;
        }
      } catch {
      }
      state3.last = res;
      return res;
    })();
    inflight2.finally(() => {
      inflight2 = null;
      state3.checking = false;
      emit11();
    });
    return inflight2;
  }
  function installUpdate() {
    if (!UPDATE_INFO?.download) return false;
    const url = `${UPDATE_INFO.download}${UPDATE_INFO.download.includes("?") ? "&" : "?"}t=${Date.now()}`;
    W3.open(url, "_blank", "noopener");
    return true;
  }
  function noteRunningVersion() {
    const plain = PlainSettings.plugins.Settings ??= {};
    const prev = typeof plain.lastVersion === "string" ? plain.lastVersion : null;
    if (prev !== VERSION) sys2().lastVersion = VERSION;
    if (!prev || compareVersions(VERSION, prev) <= 0) return null;
    const entries3 = CHANGELOG.filter((e3) => compareVersions(e3.version, prev) > 0 && compareVersions(e3.version, VERSION) <= 0);
    return { from: prev, to: VERSION, entries: entries3 };
  }
  async function maybeAutoCheck(onUpdate, { every = DAY } = {}) {
    if (!canUpdate()) return null;
    const plain = PlainSettings.plugins.Settings ?? {};
    if (plain.autoCheckUpdates === false) return null;
    const fails = Number(plain.updateCheckFailures) || 0;
    if (fails > 0) {
      const wait = Math.min(every, RETRY_AFTER[Math.min(fails, RETRY_AFTER.length) - 1]);
      if (Date.now() - (Number(plain.lastUpdateFailedAt) || 0) < wait) return null;
    } else if (Date.now() - (Number(plain.lastUpdateCheck) || 0) < every) return null;
    const res = await checkForUpdate();
    if (res?.hasUpdate) onUpdate?.(res);
    return res;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/UpdatesTab.js
  var when = (t4) => t4 ? new Date(t4).toLocaleString() : "never";
  function ChangelogList({ entries: entries3 = CHANGELOG, current: current4 = VERSION }) {
    if (!entries3.length) return h("div", { className: "uspp-ask-x-empty" }, "No changelog in this build.");
    return h("div", { className: "uspp-ask-x-changelog" }, entries3.map((e3) => h(
      "div",
      { key: e3.version, className: "uspp-ask-x-section", "data-uspp-ask-x-changelog-version": e3.version },
      h(
        "div",
        { className: "uspp-ask-x-row-title" },
        `v${e3.version}`,
        e3.date && h("span", { className: "uspp-ask-x-muted uspp-ask-x-small" }, ` · ${e3.date}`),
        compareVersions(e3.version, current4) === 0 && h("span", { className: "uspp-ask-x-muted uspp-ask-x-small" }, " · installed")
      ),
      e3.notes.length > 0 && h("ul", { className: "uspp-ask-x-changelog-notes" }, e3.notes.map((n2, i3) => h("li", { key: i3 }, n2)))
    )));
  }
  function openChangelog({ entries: entries3 = CHANGELOG, title = "What's new" } = {}) {
    const key = "uspp-ask-x-changelog";
    openModal(() => h(ModalCard, { title, subtitle: `Installed: v${VERSION}`, width: 560, onClose: () => closeModal(key) }, h(ChangelogList, { entries: entries3 })), { modalKey: key });
    return key;
  }
  var AUTO_PATH = "plugins.Settings.autoCheckUpdates";
  var subscribeAuto = (fn2) => {
    SettingsStore.addChangeListener(AUTO_PATH, fn2);
    return () => SettingsStore.removeChangeListener(AUTO_PATH, fn2);
  };
  function UpdatesTab() {
    useSubscription(subscribeUpdates);
    useSubscription(subscribeAuto);
    const last3 = lastCheck();
    const checking = isChecking();
    const plain = PlainSettings.plugins.Settings ?? {};
    const auto = plain.autoCheckUpdates !== false;
    let status = null;
    if (!canUpdate()) status = "This build has no update address; your script manager handles updates.";
    else if (checking) status = "Checking…";
    else if (last3?.error) status = `Couldn't check for updates: ${last3.error}`;
    else if (last3?.hasUpdate) status = `v${last3.latest} is available.`;
    else if (last3) status = "You're on the latest version.";
    return h(
      "div",
      { className: "uspp-ask-x-page", "data-uspp-ask-x-page": "updates" },
      h(
        "div",
        { className: "uspp-ask-x-section" },
        h(
          Row,
          { title: `Installed: v${VERSION}`, description: `${BUILD_TYPE} build · last checked ${when(last3?.at ?? plain.lastUpdateCheck)}` },
          canUpdate() && h(Button, { size: "sm", disabled: checking, onClick: () => checkForUpdate() }, "Check now")
        ),
        status && h("div", { className: "uspp-ask-x-muted uspp-ask-x-small", "data-uspp-ask-x-update-status": "" }, status),
        last3?.hasUpdate && h(Button, { variant: "primary", onClick: () => installUpdate() }, `Update to v${last3.latest}`),
        canUpdate() && h(
          Row,
          { title: "Check for updates automatically", description: "Once a day, and notify when a new version is out." },
          h(Switch, { checked: auto, label: "Check for updates automatically", onChange: (v3) => {
            Settings.plugins.Settings.autoCheckUpdates = v3;
          } })
        )
      ),
      h("h3", { className: "uspp-ask-x-row-title", style: { margin: "16px 0 8px" } }, "Changelog"),
      h(ChangelogList, {})
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/BackupTab.js
  var list = (names) => names.length > 6 ? `${names.slice(0, 6).join(", ")} and ${names.length - 6} more` : names.join(", ");
  var invalidText = (inv) => inv.map((x4) => x4.key === "*" ? x4.plugin : `${x4.plugin}.${x4.key} (${x4.reason})`);
  var reloadList = () => [...pendingReload].join(", ") || "Some plugins";
  async function runUndoImport() {
    const reload = await undoImport();
    if (reload === null) {
      showToast2("There is no import to undo.", ToastType.INFO);
      return false;
    }
    showToast2("Import undone. Your previous settings are back.", ToastType.SUCCESS);
    if (reload && await confirmDialog2({ title: "Reload required", body: `${reloadList()} ${pendingReload.size === 1 ? "needs" : "need"} a page reload to apply the restored settings.`, confirmText: "Reload", cancelText: "Later" })) location.reload();
    return true;
  }
  async function runImport() {
    const text = await pickJsonFile();
    if (text == null) return false;
    let parsed;
    try {
      parsed = parseBackup(text);
    } catch (e3) {
      showToast2(e3.message, ToastType.ERROR);
      return false;
    }
    const s3 = parsed.summary;
    const pv = previewImport(parsed.settings);
    const ok = await confirmDialog2({
      title: "Import settings?",
      body: h(
        "div",
        { "data-uspp-ask-x-import-preview": "" },
        h("p", null, `This replaces all current ${SCRIPT_NAME} settings with the file's: ${s3.plugins} plugins (${s3.enabled} enabled), ${s3.themes} themes in ${s3.sites} site${s3.sites === 1 ? "" : "s"}${s3.dataPlugins ? `, and stored data for ${s3.dataPlugins} plugin${s3.dataPlugins === 1 ? "" : "s"}` : ""}${s3.exportedAt ? `, exported ${s3.exportedAt.slice(0, 10)}` : ""}.`),
        pv.turnOn.length > 0 && h("p", null, `Turns on: ${list(pv.turnOn)}.`),
        pv.turnOff.length > 0 && h("p", null, `Turns off: ${list(pv.turnOff)}.`),
        pv.changed > 0 && h("p", null, `Changes ${pv.changed} plugin setting${pv.changed === 1 ? "" : "s"}.`),
        pv.invalid.length > 0 && h("p", null, `Skips ${pv.invalid.length} invalid value${pv.invalid.length === 1 ? "" : "s"}, which keep their defaults: ${list(invalidText(pv.invalid))}.`),
        h("p", null, "You can undo the import afterwards.")
      ),
      confirmText: "Import",
      danger: true
    });
    if (!ok) return false;
    const reload = await importSettings(parsed.settings, { data: parsed.data });
    const skipped = lastImportInvalid().length;
    showNotice({
      message: `Settings imported${skipped ? ` (${skipped} invalid value${skipped === 1 ? "" : "s"} skipped)` : ""}.`,
      type: "SUCCESS",
      duration: 2e4,
      action: { label: "Undo", onClick: () => {
        runUndoImport();
      } }
    });
    if (reload && await confirmDialog2({ title: "Reload required", body: `${reloadList()} ${pendingReload.size === 1 ? "needs" : "need"} a page reload to apply the imported settings.`, confirmText: "Reload", cancelText: "Later" })) location.reload();
    return true;
  }
  function UndoRow() {
    const [last3, setLast] = useState(null);
    useEffect(() => {
      let live2 = true;
      lastImport().then((v3) => {
        if (live2) setLast(v3);
      });
      return () => {
        live2 = false;
      };
    }, []);
    if (!last3) return null;
    return h(
      Row,
      { title: "Undo last import", description: `Restores the settings you had before the import on ${new Date(last3.at).toLocaleString()}.` },
      h(Button, { onClick: async () => {
        if (await runUndoImport()) setLast(null);
      } }, "Undo import")
    );
  }
  function BackupTab() {
    const [secrets, setSecrets] = useState(false);
    const [withData, setWithData] = useState(false);
    const doExport = async () => downloadJson(withData ? await exportSettingsWithData({ includeSensitive: secrets }) : exportSettings({ includeSensitive: secrets }), backupFilename());
    return h(
      "div",
      { className: "uspp-ask-x-page", "data-uspp-ask-x-page": "backup" },
      h(
        "div",
        { className: "uspp-ask-x-section" },
        h(
          Row,
          { title: "Export settings", description: `Saves all ${SCRIPT_NAME} settings, for every site, to a JSON file.` },
          h(Button, { onClick: () => {
            doExport();
          } }, "Export")
        ),
        h(
          Row,
          { title: "Include sensitive values", description: "Plugin settings marked sensitive (such as keys) are left out unless this is on." },
          h(Switch, { checked: secrets, label: "Include sensitive values", onChange: setSecrets })
        ),
        h(
          Row,
          { title: "Include plugin data", description: "Also saves data plugins keep outside their settings, such as caches and history. Can make the file large." },
          h(Switch, { checked: withData, label: "Include plugin data", onChange: setWithData })
        )
      ),
      h(
        "div",
        { className: "uspp-ask-x-section" },
        h(
          Row,
          { title: "Import settings", description: "Replaces all current settings with a file you exported before. You'll be asked to confirm." },
          h(Button, { onClick: () => {
            runImport();
          } }, "Import")
        ),
        h(UndoRow, null)
      )
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/index.js
  var NAME = "Settings";
  var MENU_COMMAND_ID = "uspp-ask-x-settings";
  var MENU_SEARCH_ID = "uspp-ask-x-search";
  var MENU_SAFE_ID = "uspp-ask-x-safe-reload";
  async function reportIssue() {
    if (!SUPPORT_URL) return false;
    const text = collectDiagnostics();
    const target2 = reportIssueTarget(SUPPORT_URL, text);
    if (target2.copied) {
      const ok = await copyToClipboard(text);
      if (ok !== false) showToast2(target2.truncated ? "Full diagnostic info copied: paste it into the issue." : "Diagnostic info copied: paste it into your report.", "SUCCESS");
    }
    try {
      W3.open(target2.url, "_blank", "noopener");
    } catch {
      return false;
    }
    return true;
  }
  async function copyDiagnostics() {
    const ok = await copyToClipboard(collectDiagnostics());
    showToast2(ok === false ? "Couldn't copy diagnostic info." : "Diagnostic info copied.", ok === false ? "ERROR" : "SUCCESS");
    return ok;
  }
  var settings25 = definePluginSettings2({
    showSiteEntry: {
      type: OptionType2.BOOLEAN,
      default: true,
      description: "Show this script's entry in the site's own menus and settings.",
      // 只有声明了 settingsHost 的站点才有站点入口
      get hidden() {
        return !getSite().settingsHost;
      }
    },
    floatingPosition: {
      type: OptionType2.SELECT,
      description: "Where floating buttons from plugins appear.",
      options: [
        { label: "Bottom right", value: "bottom-right", default: true },
        { label: "Bottom left", value: "bottom-left" },
        { label: "Top right", value: "top-right" },
        { label: "Top left", value: "top-left" }
      ]
    },
    debugLogs: {
      type: OptionType2.BOOLEAN,
      default: false,
      description: "Print debug logs to the browser console (useful when reporting a problem).",
      onChange: (v3) => setDebugLogs(v3)
    }
  });
  async function checkNow() {
    const r3 = await checkForUpdate();
    if (r3?.error) showToast2(`Couldn't check for updates: ${r3.error}`, "ERROR");
    else if (r3?.hasUpdate) announceUpdate(r3);
    else showToast2(`${SCRIPT_NAME} is up to date (v${r3?.current}).`, "SUCCESS");
    return r3;
  }
  var announceUpdate = (r3) => notify2({ title: `${SCRIPT_NAME} v${r3.latest} is available`, body: `You have v${r3.current}. Click to update.`, type: "info", duration: 15e3, onClick: () => installUpdate() });
  function afterStart() {
    const changed = noteRunningVersion();
    if (changed) notify2({
      title: `${SCRIPT_NAME} updated to v${changed.to}`,
      body: changed.entries.length ? `${changed.entries.flatMap((e3) => e3.notes).slice(0, 2).join(" · ")}${changed.entries.flatMap((e3) => e3.notes).length > 2 ? " …" : ""} — click for details.` : `Updated from v${changed.from}.`,
      type: "success",
      duration: 12e3,
      onClick: changed.entries.length ? () => openChangelog({ entries: changed.entries, title: `What's new since v${changed.from}` }) : void 0
    });
    maybeAutoCheck(announceUpdate).catch(() => {
    });
  }
  var FLOATING_ENTRY_ID = "uspp.settingsEntry";
  function addFloatingEntry() {
    if (GM2.menu) return;
    addSlotItem("floating", FLOATING_ENTRY_ID, { label: `${SCRIPT_NAME} settings`, icon: SlidersIcon, order: -1e3, onSelect: () => openSettings2() });
  }
  var openSettings2 = () => {
  };
  function setSettingsOpener(fn2) {
    openSettings2 = fn2;
  }
  var settings_default2 = definePlugin2({
    name: NAME,
    description: "Userscript++ settings panel and menu command, and loads themes and Quick CSS.",
    authors: ["Userscript++"],
    required: true,
    site: "*",
    settings: settings25,
    commands: [
      { id: "uspp.palette", name: "Search commands, plugins and settings", keywords: ["palette", "find"], defaultKey: "Alt+Shift+P", run: () => openPalette() },
      { id: "uspp.settings", name: "Open settings", keywords: ["preferences", "options"], run: () => openSettings2() },
      { id: "uspp.safeReload", name: "Reload in safe mode", description: "Reload with only required plugins, no themes and no Quick CSS.", keywords: ["crash", "broken"], run: () => reloadInSafeMode() },
      { id: "uspp.checkUpdates", name: "Check for updates", keywords: ["update", "version", "upgrade"], when: () => canUpdate(), run: () => checkNow() },
      { id: "uspp.changelog", name: "Show changelog", keywords: ["what's new", "release notes", "version"], run: () => openChangelog() },
      { id: "uspp.reportIssue", name: "Report a problem", description: "Open the issue page with diagnostic info filled in. Nothing is sent until you submit it.", keywords: ["bug", "issue", "support", "feedback"], when: () => !!SUPPORT_URL, run: () => reportIssue() },
      { id: "uspp.undoImport", name: "Undo last import", description: "Restore the settings you had before the last backup import.", keywords: ["backup", "restore", "revert"], when: () => canUndoImport(), run: () => runUndoImport() },
      { id: "uspp.diagnostics", name: "Copy diagnostic info", description: "Versions, enabled plugins, patch status and recent errors, for bug reports.", keywords: ["debug", "support", "report"], run: () => copyDiagnostics() }
    ],
    start() {
      migratePluginSetting(NAME, "showSiteEntry", "showMenu");
      setDebugLogs(settings25.store.debugLogs);
      lastImport().catch(() => {
      });
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", afterStart, { once: true });
      else setTimeout(afterStart, 0);
      if (isSafeMode()) {
        addSlotItem("menuCommand", MENU_COMMAND_ID, { label: `${SCRIPT_NAME} settings`, order: -1e3, onSelect: () => openSettings2() });
        addSlotItem("menuCommand", MENU_SEARCH_ID, { label: `${SCRIPT_NAME}: search…`, order: -999, onSelect: () => openPalette() });
        addFloatingEntry();
        return;
      }
      applyQuickCss();
      if (isThemesEnabled()) applyAllThemes();
      let queued = false;
      this._apply = () => {
        if (queued) return;
        queued = true;
        queueMicrotask(() => {
          queued = false;
          applyQuickCss();
          applyAllThemes();
        });
      };
      for (const k4 of [SITES_PATH, "plugins.Settings.themesEnabled", "plugins.Settings.onlineThemesEnabled"]) SettingsStore.addPrefixChangeListener(k4, this._apply);
      addSlotItem("menuCommand", MENU_COMMAND_ID, { label: `${SCRIPT_NAME} settings`, order: -1e3, onSelect: () => openSettings2() });
      addSlotItem("menuCommand", MENU_SEARCH_ID, { label: `${SCRIPT_NAME}: search…`, order: -999, onSelect: () => openPalette() });
      addSlotItem("menuCommand", MENU_SAFE_ID, { label: `${SCRIPT_NAME}: reload in safe mode`, order: -998, onSelect: () => reloadInSafeMode() });
      addFloatingEntry();
    },
    stop() {
      if (this._apply) for (const k4 of [SITES_PATH, "plugins.Settings.themesEnabled", "plugins.Settings.onlineThemesEnabled"]) SettingsStore.removePrefixChangeListener(k4, this._apply);
      for (const id of [MENU_COMMAND_ID, MENU_SEARCH_ID, MENU_SAFE_ID]) removeSlotItem("menuCommand", id);
      removeSlotItem("floating", FLOATING_ENTRY_ID);
    }
  });

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/PluginPreview.js
  var SLOT_LABELS = {
    toolbar: "Toolbar button",
    menuCommand: "Script menu command",
    floating: "Floating button",
    chatBar: "Composer button",
    conversationMenu: "Conversation menu item",
    messageMenu: "Message menu item",
    userMenu: "Avatar menu item",
    "settings.pluginActions": "Plugin card button"
  };
  var toSrc = (s3) => typeof s3 === "string" && /^\s*<svg[\s>]/i.test(s3) ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s3.trim()) : s3;
  function normalize2(v3) {
    if (v3 == null || v3 === false) return [];
    if (Array.isArray(v3)) return v3.flatMap(normalize2);
    if (typeof v3 === "function") return [{ component: v3 }];
    if (typeof v3 === "string") return v3.trim() ? [{ src: v3 }] : [];
    if (typeof v3 === "object" && (v3.component || v3.src || v3.before || v3.after)) return [v3];
    return [];
  }
  var declaredPreviews = (p3) => {
    try {
      return normalize2(p3.preview);
    } catch {
      return [];
    }
  };
  function slotSummary(p3) {
    let slots2 = {};
    try {
      slots2 = pluginSlots(p3);
    } catch {
      slots2 = p3.slots || {};
    }
    const out = [];
    for (const [slot, v3] of Object.entries(slots2 || {})) {
      for (const def of [].concat(v3)) {
        if (!def || typeof def !== "object") continue;
        const label3 = typeof def.label === "string" ? def.label : typeof def.tooltip === "string" ? def.tooltip : typeof def["aria-label"] === "string" ? def["aria-label"] : def.id ?? p3.name;
        out.push({ slot, label: label3, icon: def.icon });
      }
    }
    return out;
  }
  function hasPreview(p3) {
    if (p3.preview === false) return false;
    return declaredPreviews(p3).length > 0 || slotSummary(p3).length > 0;
  }
  var failed = () => h("div", { className: "uspp-ask-x-muted uspp-ask-x-small uspp-ask-x-preview-empty" }, "Preview failed to render.");
  function Img({ src, alt }) {
    const [bad, setBad] = useState(false);
    if (bad) return h("div", { className: "uspp-ask-x-muted uspp-ask-x-small uspp-ask-x-preview-empty" }, "Image could not be loaded.");
    return h("img", { className: "uspp-ask-x-preview-img", src: toSrc(src), alt: alt || "", loading: "lazy", draggable: false, onError: () => setBad(true) });
  }
  function Frame({ item, plugin }) {
    if (item.component) {
      const ctx2 = { plugin, settings: Settings.plugins[plugin.name], enabled: isPluginEnabled(plugin.name) };
      return h("div", { className: "uspp-ask-x-preview-live" }, h(ErrorBoundary, { fallback: failed(), label: `preview:${plugin.name}` }, h(item.component, ctx2)));
    }
    if (item.before || item.after) {
      return h("div", { className: "uspp-ask-x-preview-compare" }, [["Before", item.before], ["After", item.after]].filter(([, s3]) => s3).map(([label3, s3]) => h("figure", { key: label3 }, h(Img, { src: s3, alt: `${plugin.name} ${label3.toLowerCase()}` }), h("figcaption", null, label3))));
    }
    return h(Img, { src: item.src, alt: item.alt || plugin.name });
  }
  function SlotSummary({ items }) {
    return h(
      "div",
      { className: "uspp-ask-x-preview-live uspp-ask-x-preview-slots" },
      h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, "Adds to the page:"),
      items.map((it, i3) => h(
        "div",
        { key: i3, className: "uspp-ask-x-preview-slot" },
        h(
          "span",
          { className: "uspp-ask-x-preview-chip" },
          typeof it.icon === "function" ? h(ErrorBoundary, { fallback: null }, h(it.icon, { size: 4 })) : null,
          String(it.label)
        ),
        h("span", { className: "uspp-ask-x-muted uspp-ask-x-small" }, SLOT_LABELS[it.slot] ?? humanizeKey(it.slot))
      ))
    );
  }
  function PluginPreview({ plugin }) {
    const [idx, setIdx] = useState(0);
    if (plugin.preview === false) return null;
    const items = declaredPreviews(plugin);
    const summary = items.length ? [] : slotSummary(plugin);
    if (!items.length && !summary.length) return null;
    const n2 = items.length;
    const i3 = n2 ? Math.min(idx, n2 - 1) : 0;
    const item = items[i3];
    return h(
      "section",
      { className: "uspp-ask-x-preview", "data-uspp-ask-x-preview": plugin.name, "aria-label": "Preview" },
      h(
        "div",
        { className: "uspp-ask-x-preview-head" },
        h("span", { className: "uspp-ask-x-preview-title" }, "Preview"),
        n2 > 1 && h(
          "div",
          { className: "uspp-ask-x-preview-nav" },
          h(
            "button",
            { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-icon", "aria-label": "Previous preview", onClick: () => setIdx((i3 - 1 + n2) % n2) },
            h(ChevronRightIcon, { size: 4, style: { transform: "rotate(180deg)" } })
          ),
          h("span", { className: "uspp-ask-x-muted uspp-ask-x-small" }, `${i3 + 1} / ${n2}`),
          h(
            "button",
            { type: "button", className: "uspp-ask-x-btn uspp-ask-x-btn-icon", "aria-label": "Next preview", onClick: () => setIdx((i3 + 1) % n2) },
            h(ChevronRightIcon, { size: 4 })
          )
        )
      ),
      item ? h(Frame, { key: i3, item, plugin }) : h(SlotSummary, { items: summary }),
      item?.caption && h("div", { className: "uspp-ask-x-muted uspp-ask-x-small uspp-ask-x-preview-caption" }, item.caption)
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/PluginModal.js
  function usePluginSettings(name) {
    const force = useForceUpdate();
    useEffect(() => {
      const prefix = `plugins.${name}.`;
      const fn2 = () => force();
      SettingsStore.addPrefixChangeListener(prefix, fn2);
      return () => SettingsStore.removePrefixChangeListener(prefix, fn2);
    }, [name]);
  }
  function NumberInput({ value, onCommit, bigint }) {
    const shown3 = value == null ? "" : String(value);
    const [text, setText3] = useState(shown3);
    const focused = useRef(false);
    useEffect(() => {
      if (!focused.current) setText3(shown3);
    }, [shown3]);
    return h(Input, {
      type: "text",
      inputMode: bigint ? "numeric" : "decimal",
      value: text,
      onFocus: () => {
        focused.current = true;
      },
      onBlur: () => {
        focused.current = false;
        setText3(shown3);
      },
      onChange: (e3) => {
        const raw2 = e3.target.value;
        setText3(raw2);
        const t4 = raw2.trim();
        if (bigint) {
          if (t4 === "") return onCommit(0n);
          try {
            onCommit(BigInt(t4));
          } catch {
          }
        } else if (t4 !== "" && !isNaN(Number(t4))) {
          onCommit(Number(t4));
        }
      }
    });
  }
  function TextInput({ value, onCommit, multiline, setting }) {
    const shown3 = value ?? "";
    const [text, setText3] = useState(shown3);
    const focused = useRef(false);
    useEffect(() => {
      if (!focused.current) setText3(shown3);
    }, [shown3]);
    const props = {
      value: text,
      placeholder: setting.placeholder,
      onFocus: () => {
        focused.current = true;
      },
      onBlur: () => {
        focused.current = false;
      },
      onChange: (e3) => {
        setText3(e3.target.value);
        onCommit(e3.target.value);
      }
    };
    return multiline ? h(Textarea, { rows: setting.rows ?? 4, ...props, ...setting.componentProps || {} }) : h(Input, { type: "text", ...props });
  }
  function checkOf(plugin, key) {
    return plugin.settings?.checks?.[key] ?? null;
  }
  function isDisabled2(check4) {
    try {
      return !!check4?.disabled?.();
    } catch {
      return false;
    }
  }
  function validate(check4, v3) {
    if (typeof check4?.isValid !== "function") return null;
    let r3;
    try {
      r3 = check4.isValid(v3);
    } catch (e3) {
      return e3?.message || "Invalid value.";
    }
    if (r3 === true || r3 === void 0 || r3 === null) return null;
    return typeof r3 === "string" && r3 ? r3 : "Invalid value.";
  }
  function SettingControl({ plugin, keyName: keyName2, setting, onRestartChange }) {
    const store = Settings.plugins[plugin.name];
    const value = store[keyName2];
    const check4 = checkOf(plugin, keyName2);
    const disabled = isDisabled2(check4);
    const [error, setError] = useState(null);
    const set = (v3) => {
      const err2 = validate(check4, v3);
      setError(err2);
      if (err2) return false;
      const before = PlainSettings.plugins[plugin.name]?.[keyName2];
      store[keyName2] = v3;
      try {
        setting.onChange?.(v3);
      } catch (e3) {
        console.error("[Userscript++] 设置 onChange 出错", e3);
      }
      if (setting.restartNeeded) onRestartChange?.(plugin.name, keyName2, before, v3);
      return true;
    };
    const title = humanizeKey(keyName2);
    const desc = setting.description && h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, setting.description);
    const err = error && h("div", { className: "uspp-ask-x-setting-error", role: "alert" }, error);
    const wrap2 = (control) => h("fieldset", { className: "uspp-ask-x-setting-fieldset", disabled }, control);
    const cls = disabled ? "uspp-ask-x-setting uspp-ask-x-setting-disabled" : "uspp-ask-x-setting";
    const inline2 = (control) => h(
      "div",
      { className: cls, "data-uspp-ask-x-setting": keyName2, "aria-disabled": disabled || void 0 },
      h("div", { className: "uspp-ask-x-row" }, h("div", { className: "uspp-ask-x-row-text" }, h("div", { className: "uspp-ask-x-row-title" }, title), desc), wrap2(control)),
      err
    );
    const stacked2 = (control) => h(
      "div",
      { className: cls, "data-uspp-ask-x-setting": keyName2, "aria-disabled": disabled || void 0 },
      h("div", { className: "uspp-ask-x-row-text" }, h("div", { className: "uspp-ask-x-row-title" }, title), desc),
      wrap2(control),
      err
    );
    switch (setting.type) {
      case OptionType2.BOOLEAN:
        return inline2(h(Switch, { checked: !!value, onChange: set, label: title, disabled }));
      case OptionType2.SELECT:
        return inline2(h(Select, { value, options: setting.options || [], onChange: set, label: title }));
      case OptionType2.SLIDER: {
        const min = setting.min ?? 0, max = setting.max ?? 100;
        return stacked2(h(
          "div",
          { className: "uspp-ask-x-slider-row" },
          h("input", { type: "range", min, max, step: 1, value: Number(value ?? min), onChange: (e3) => set(Number(e3.target.value)), "aria-label": title }),
          h("span", { className: "uspp-ask-x-muted", style: { minWidth: 36, textAlign: "right" } }, String(value ?? min))
        ));
      }
      case OptionType2.NUMBER:
        return stacked2(h(NumberInput, { value, onCommit: set }));
      case OptionType2.BIGINT:
        return stacked2(h(NumberInput, { value, onCommit: set, bigint: true }));
      case OptionType2.STRING:
        return stacked2(h(TextInput, { value, onCommit: set, multiline: !!setting.multiline, setting }));
      case OptionType2.COMPONENT: {
        const C4 = setting.component;
        if (!C4) return null;
        return stacked2(h(ErrorBoundary, { fallback: null }, h(C4, { setValue: set, setting, option: setting, value })));
      }
      default:
        return null;
    }
  }
  function PluginModal({ plugin, onClose, onRestartChange }) {
    usePluginSettings(plugin.name);
    const visible = getVisibleSettings(plugin);
    const reset2 = async () => {
      const ok = await confirmDialog2({ title: "Reset settings", body: "Reset this plugin's settings to defaults? This cannot be undone.", confirmText: "Reset", danger: true });
      if (!ok) return;
      const store = Settings.plugins[plugin.name];
      for (const [key, s3] of visible) {
        const before = PlainSettings.plugins[plugin.name]?.[key];
        delete store[key];
        const after = store[key];
        try {
          s3.onChange?.(after);
        } catch {
        }
        if (s3.restartNeeded) onRestartChange?.(plugin.name, key, before, after);
      }
    };
    return h(
      ModalCard,
      {
        title: plugin.name,
        subtitle: plugin.description,
        onClose,
        footer: visible.length ? h(Button, { variant: "danger", onClick: reset2 }, "Reset") : null
      },
      h("div", { className: "uspp-ask-x-muted uspp-ask-x-small", style: { marginBottom: 8 } }, "Authors: ", (plugin.authors || []).join(", ") || "Unknown"),
      plugin.about && h("div", { className: "uspp-ask-x-plugin-about" }, h(ErrorBoundary, { fallback: null }, h(plugin.about, { plugin }))),
      h(ErrorBoundary, { fallback: null }, h(PluginPreview, { plugin })),
      visible.length ? visible.map(([key, s3]) => h(ErrorBoundary, { key, fallback: null }, h(SettingControl, { plugin, keyName: key, setting: s3, onRestartChange }))) : !hasPreview(plugin) && !plugin.about && h("div", { className: "uspp-ask-x-empty" }, "No configurable settings.")
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/toggle.js
  var userDependents = (name) => dependentsOf(name).filter((n2) => !isEnabledAsDependency(n2));
  async function turnOffPlugin(name, onToggled = () => {
  }) {
    if (userDependents(name).length) {
      const needs = userDependents(name);
      const ok = await confirmDialog2({ title: `Turn off ${name}?`, body: `${needs.join(", ")} ${needs.length === 1 ? "needs" : "need"} it. Turn ${needs.length === 1 ? "it" : "them"} off too?`, confirmText: "Turn off all", danger: true });
      if (!ok) return false;
      for (const n2 of userDependents(name)) onToggled(plugins[n2], setPluginEnabled(n2, false));
    }
    onToggled(plugins[name], setPluginEnabled(name, false));
    return true;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/BaseCard.js
  function BaseCard({ className, attrs, name, icon: icon2, badges, description, controls, footer }) {
    return h(
      "div",
      { ...attrs, className: classes("uspp-ask-x-card", className) },
      h(
        "div",
        { className: "uspp-ask-x-card-body" },
        h(
          "div",
          { className: "uspp-ask-x-card-head" },
          h(
            "div",
            { className: "uspp-ask-x-card-title" },
            icon2 != null && h("span", { className: "uspp-ask-x-card-icon" }, icon2),
            h("span", { className: "uspp-ask-x-card-name", title: name }, name),
            badges
          ),
          h("div", { className: "uspp-ask-x-card-controls" }, controls)
        ),
        description && h("div", { className: "uspp-ask-x-card-desc", title: description }, description)
      ),
      h("div", { className: "uspp-ask-x-card-sep" }),
      h("div", { className: "uspp-ask-x-card-foot" }, footer)
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/site-label.js
  var siteLabel = () => isGeneric() ? location.hostname || "this site" : getSite().name;
  var pluginSiteLabel = (p3) => p3.site === "*" ? "All sites" : getSiteById(p3.site)?.name ?? p3.site;

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/shared.js
  var TAB_IDS = { plugins: "uspp_ask_x_plugins_tab", themes: "uspp_ask_x_themes_tab", quickCss: "uspp_ask_x_quickcss_tab", backup: "uspp_ask_x_backup_tab", keybinds: "uspp_ask_x_keybinds_tab", notifications: "uspp_ask_x_notifications_tab", updates: "uspp_ask_x_updates_tab" };
  var sys3 = () => Settings.plugins.Settings;
  var sysPlain = () => PlainSettings.plugins.Settings ??= {};
  function listSetting(key) {
    const v3 = sysPlain()[key];
    return Array.isArray(v3) ? v3.slice() : [];
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/PluginsTab.js
  var SLOW_START_MS = 10;
  var TAGS = [
    ["composer", "Composer"],
    ["messages", "Messages"],
    ["chats", "Chats"],
    ["media", "Media"],
    ["navigation", "Navigation"],
    ["notifications", "Notifications"],
    ["appearance", "Appearance"],
    ["declutter", "Declutter"],
    ["privacy", "Privacy"],
    ["developer", "Developer"]
  ];
  var DAY2 = 864e5;
  var MULTI_SITE = (typeof define_USPP_SITES_default !== "undefined" ? define_USPP_SITES_default : []).length > 1;
  function visiblePlugins() {
    return Object.values(plugins).filter((p3) => !p3.hidden && !(p3.chromiumOnly && !isChromium()));
  }
  function useLive() {
    const force = useForceUpdate();
    useEffect(() => {
      const offs = [Events.PLUGIN_TOGGLE, Events.PLUGIN_PIN, Events.PLUGIN_STAR, Events.PLUGIN_PHASE].map((e3) => subscribe(e3, () => force()));
      const fn2 = () => force();
      SettingsStore.addPrefixChangeListener("plugins.", fn2);
      const offSlot = onSlotChange("settings.pluginActions", fn2);
      return () => {
        offs.forEach((o3) => o3());
        offSlot();
        SettingsStore.removePrefixChangeListener("plugins.", fn2);
      };
    }, []);
  }
  function useReloadTracker() {
    const ref = useRef({ dismissed: false, prompting: false });
    const [, setTick] = useState(0);
    const t4 = ref.current;
    useEffect(() => subscribe(Events.RELOAD_NEEDED, () => {
      if (!pendingReload.size) t4.dismissed = false;
      setTick((x4) => x4 + 1);
    }), []);
    const prompt = async () => {
      setTick((x4) => x4 + 1);
      if (!pendingReload.size) {
        t4.dismissed = false;
        return;
      }
      if (t4.dismissed || t4.prompting) return;
      t4.prompting = true;
      let ok = false;
      try {
        ok = await confirmDialog2({ title: "Reload required", body: `${[...pendingReload].join(", ")} ${pendingReload.size === 1 ? "changes" : "change"} the site's code or ${pendingReload.size === 1 ? "needs" : "need"} a fresh start, so reload the page to apply.`, confirmText: "Reload", cancelText: "Later" });
      } finally {
        t4.prompting = false;
      }
      if (ok) location.reload();
      else {
        t4.dismissed = true;
        setTick((x4) => x4 + 1);
      }
    };
    return {
      get showBanner() {
        return t4.dismissed && pendingReload.size > 0;
      },
      // need:这次切换新增了要刷新的插件(含连带的依赖)
      onToggled: (p3, need) => {
        if (need || pendingReload.has(p3.name)) prompt();
        else setTick((x4) => x4 + 1);
      },
      onSettingRestart: (name, key, before) => {
        noteRestartSetting(name, key, before);
        if (pendingReload.has(name)) prompt();
        else setTick((x4) => x4 + 1);
      }
    };
  }
  function blockedText(st) {
    const d3 = st.detail ?? "a plugin it needs";
    switch (st.reason) {
      case "depWaiting":
        return `Waiting for ${d3} to start`;
      case "depReload":
        return `${d3} needs a page reload first`;
      case "depSafeMode":
        return `${d3} doesn't run in safe mode`;
      case "depMissing":
        return `${d3} isn't available on this site`;
      case "depCycle":
        return `Circular dependency on ${d3}`;
      case "depDisabled":
        return `${d3} is disabled by a debug switch`;
      default:
        return null;
    }
  }
  function Badges({ p: p3 }) {
    const out = [];
    const failed2 = !p3.started && !!p3.startError;
    const icon2 = (key, tip, Icon, cls) => h(Tooltip, { key, content: tip }, h("span", { className: classes("uspp-ask-x-icon-badge", cls) }, h(Icon, { size: 3.5 })));
    if (failed2) out.push(icon2("fail", "This plugin failed to start", WarningIcon, "uspp-ask-x-warn"));
    if (pendingReload.has(p3.name)) out.push(icon2("reload", "Its settings changed after this page started; reload the page to apply them", WarningIcon));
    if (p3.required) out.push(icon2("req", `This plugin is required for ${SCRIPT_NAME} to work`, LockIcon));
    if (p3.dev) out.push(icon2("dev", "Development build only", WrenchIcon));
    if (p3.chromiumOnly) out.push(icon2("chr", "Chromium only", ChromiumIcon));
    const seen2 = sys3().knownPlugins?.[p3.name];
    if (seen2 && Date.now() - seen2 < 2 * DAY2) out.push(h("span", { key: "new", className: "uspp-ask-x-badge" }, "New"));
    return out;
  }
  var subscribeErrors = (fn2) => {
    const a3 = onPluginError(fn2), b3 = onPluginTripped(fn2);
    return () => {
      a3();
      b3();
    };
  };
  function PluginCard({ p: p3, tracker }) {
    useSubscription(subscribeErrors);
    const errs = pluginErrorsOf(p3.name);
    const enabled = isPluginEnabled(p3.name);
    const starred = listSetting("starredPlugins").includes(p3.name);
    const pinned = listSetting("pinnedPlugins").includes(p3.name);
    const failed2 = !p3.started && !!p3.startError;
    const byDependency = isEnabledAsDependency(p3.name);
    const status = pluginStatus(p3);
    const phase = status.phase;
    const canRestart = enabled && canRestartPlugin(p3);
    const blockedWhy = phase === "blocked" ? blockedText(status) : null;
    const onToggle = async () => {
      if (isPluginEnabled(p3.name)) await turnOffPlugin(p3.name, (q4) => tracker.onToggled(q4));
      else tracker.onToggled(p3, setPluginEnabled(p3.name, true));
    };
    const hasSettings = getVisibleSettings(p3).length > 0;
    const showPreview = hasPreview(p3);
    const Icon = p3.icon || PlugIcon;
    const toggleStar = () => {
      const list2 = listSetting("starredPlugins").filter((n2) => n2 !== p3.name);
      if (!starred) list2.push(p3.name);
      sys3().starredPlugins = list2;
      dispatch(Events.PLUGIN_STAR, { name: p3.name, starred: !starred });
    };
    const togglePin = () => {
      const list2 = listSetting("pinnedPlugins").filter((n2) => n2 !== p3.name);
      if (!pinned) list2.unshift(p3.name);
      sys3().pinnedPlugins = list2;
      dispatch(Events.PLUGIN_PIN, { name: p3.name, pinned: !pinned });
    };
    const openConfig = () => openModal(({ onClose }) => h(PluginModal, { plugin: p3, onClose, onRestartChange: tracker.onSettingRestart }), { modalKey: `uspp-ask-x-plugin-${p3.name}` });
    const btn = (key, icon2, label3, onClick6, active2) => h(IconButton, { key, icon: icon2, label: label3, onClick: onClick6, active: active2, size: 3.5, className: "uspp-ask-x-card-btn" });
    return h(BaseCard, {
      attrs: { "data-failed": String(failed2), "data-required": String(!!p3.required), "data-uspp-ask-x-plugin": p3.name },
      name: p3.name,
      icon: h(ErrorBoundary, { fallback: h(PlugIcon, { size: 3.5 }) }, h(Icon, { size: 3.5 })),
      badges: h(Badges, { p: p3 }),
      description: p3.description,
      controls: [
        h(PluginActions, { key: "actions", p: p3 }),
        btn("star", starred ? StarFillIcon : StarIcon, starred ? "Unstar" : "Star", toggleStar, starred),
        !p3.required && btn("pin", pinned ? PinFillIcon : PinIcon, pinned ? "Unpin" : "Pin", togglePin, pinned),
        hasSettings && h(Tooltip, { key: "cfg", content: "config" }, btn(null, SlidersIcon, "config", openConfig)),
        !canRestart && blockedWhy && h(Tooltip, { key: "blocked", content: blockedWhy }, h("span", { className: "uspp-ask-x-badge", "data-uspp-ask-x-blocked": p3.name }, "Waiting")),
        canRestart && h(
          Tooltip,
          { key: "restart", content: phase === "blocked" ? `${status.detail ?? "A plugin it needs"} was stopped; restart both` : phase === "failed" ? "Failed to start; try again" : "Turned off on this page after too many errors; start it again" },
          h(Button, { size: "sm", "data-uspp-ask-x-restart": p3.name, onClick: () => restartPlugin(p3.name) }, "Restart")
        ),
        p3.required ? h(
          Tooltip,
          { key: "switch", content: `Required for ${SCRIPT_NAME} to work, can't be turned off` },
          h(
            "span",
            { className: "uspp-ask-x-switch-lock", "data-uspp-ask-x-locked": "true" },
            h(Switch, { checked: true, disabled: true, label: p3.name })
          )
        ) : byDependency ? h(
          Tooltip,
          { key: "switch", content: `Needed by ${dependentsOf(p3.name).join(", ")}` },
          h(
            "span",
            { className: "uspp-ask-x-switch-lock", "data-uspp-ask-x-locked": "dependency" },
            h(Switch, { checked: true, disabled: true, label: p3.name })
          )
        ) : h(Switch, { key: "switch", checked: enabled, label: p3.name, onChange: onToggle })
      ],
      footer: [
        h("span", { key: "a", className: "uspp-ask-x-card-authors" }, (p3.authors || []).join(", ") || " "),
        // 插件声明会访问的外部主机,用户在卡片上就能看到
        Array.isArray(p3.connect) && p3.connect.length > 0 && h("span", { key: "c", className: "uspp-ask-x-card-timing", title: `This plugin can send requests to: ${p3.connect.join(", ")}` }, `Connects to ${p3.connect.length > 2 ? `${p3.connect.slice(0, 2).join(", ")} +${p3.connect.length - 2}` : p3.connect.join(", ")}`),
        // 启动较慢(>= 10 ms)的插件在卡片上标出启动耗时,排查页面变卡时一眼能看到
        // 运行期错误(启动之后的回调出错):数量和最近一条;出错太多被停掉时另标出
        errs && h(
          "span",
          { key: "e", className: "uspp-ask-x-card-timing", "data-uspp-ask-x-plugin-errors": p3.name, "data-error": "true", title: `Last error (${errs.last?.where ?? "?"}): ${errs.last?.message ?? ""}` },
          errs.tripped ? `Turned off after ${errs.count} errors` : `${errs.count} error${errs.count === 1 ? "" : "s"}`
        ),
        p3.started && p3.startMs >= SLOW_START_MS && h("span", { key: "t", className: "uspp-ask-x-card-timing", title: "Time this plugin took to start on this page" }, `${p3.startMs} ms`),
        MULTI_SITE && h("span", { key: "s", className: "uspp-ask-x-site-badge", "data-uspp-ask-x-plugin-site": p3.site ?? "*" }, pluginSiteLabel(p3)),
        showPreview && h(
          "button",
          { key: "p", type: "button", className: "uspp-ask-x-card-preview", "aria-label": "Preview", title: "Preview", onClick: openConfig },
          h(EyeIcon, { size: 3.5 }),
          "Preview"
        )
      ]
    });
  }
  function PluginActions({ p: p3 }) {
    const items = getSlotItems("settings.pluginActions").filter((d3) => !d3.plugin || d3.plugin === p3.name);
    const ctx2 = { plugin: p3 };
    return items.map((d3) => h(
      ErrorBoundary,
      { key: d3.id, fallback: null },
      d3.render ? h(d3.render, ctx2) : h("button", {
        type: "button",
        className: "uspp-ask-x-btn uspp-ask-x-btn-icon " + (d3.className || ""),
        title: d3.tooltip ?? d3.label,
        "aria-label": d3.label ?? d3.id,
        disabled: slotValue(d3.disabled, ctx2),
        "data-active": String(slotValue(d3.active, ctx2)),
        onClick: () => {
          try {
            (d3.onSelect || d3.onClick)?.(ctx2);
          } catch (e3) {
            console.error("[Userscript++] 插件卡片按钮出错", e3);
          }
        }
      }, typeof d3.icon === "function" ? h(d3.icon, { size: 4 }) : d3.icon ?? d3.label)
    ));
  }
  function sortPinned(list2) {
    const pins = listSetting("pinnedPlugins");
    const pinned = pins.map((n2) => list2.find((p3) => p3.name === n2)).filter(Boolean);
    return [...pinned, ...list2.filter((p3) => !pins.includes(p3.name)).sort((a3, b3) => a3.name.localeCompare(b3.name))];
  }
  function PluginsTab() {
    useLive();
    const tracker = useReloadTracker();
    const [cat, setCat] = useState("favorites");
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("all");
    const all = visiblePlugins();
    const hasRecent = all.some((p3) => p3.updatedAt);
    const cats = [["favorites", "Favorites"], ...hasRecent ? [["recent", "Recent"]] : [], ["all", "All"], ...TAGS.filter(([t4]) => all.some((p3) => p3.tags?.includes(t4)))];
    const q4 = query.trim().toLowerCase();
    const pass = (p3) => (!q4 || `${p3.name} ${p3.description}`.toLowerCase().includes(q4)) && (filter === "all" || filter === "enabled" === isPluginEnabled(p3.name));
    let body;
    const grid = (list2) => h("div", { className: "uspp-ask-x-grid" }, list2.map((p3) => h(ErrorBoundary, { key: p3.name, fallback: null }, h(PluginCard, { p: p3, tracker }))));
    const empty = (text) => h("div", { className: "uspp-ask-x-empty" }, text);
    if (cat === "favorites") {
      const stars = listSetting("starredPlugins").slice().reverse();
      const list2 = stars.map((n2) => all.find((p3) => p3.name === n2)).filter(Boolean).filter(pass);
      body = list2.length ? grid(list2) : empty(stars.length && q4 ? "No plugins match your search." : "No favorites yet. Star a plugin to see it here.");
    } else if (cat === "recent") {
      const list2 = all.filter((p3) => p3.updatedAt && Date.now() - p3.updatedAt < 7 * DAY2).sort((a3, b3) => b3.updatedAt - a3.updatedAt).filter(pass);
      body = list2.length ? grid(list2) : empty(q4 ? "No plugins match your search." : "No plugins updated in the last 7 days.");
    } else if (cat === "all") {
      const normal = sortPinned(all.filter((p3) => !p3.required)).filter(pass);
      const req = all.filter((p3) => p3.required).sort((a3, b3) => a3.name.localeCompare(b3.name)).filter(pass);
      body = normal.length + req.length === 0 ? empty("No plugins match your search.") : h(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: 10 } },
        normal.length > 0 && grid(normal),
        req.length > 0 && h("div", { className: "uspp-ask-x-divider" }, "Required"),
        req.length > 0 && grid(req)
      );
    } else {
      const list2 = sortPinned(all.filter((p3) => p3.tags?.includes(cat))).filter(pass);
      body = list2.length ? grid(list2) : empty("No plugins match your search.");
    }
    return h(
      "div",
      { className: "uspp-ask-x-page", "data-uspp-ask-x-page": "plugins" },
      tracker.showBanner && h(
        "div",
        { className: "uspp-ask-x-banner" },
        h("span", { style: { flex: 1 } }, "Reload the page to apply plugin changes."),
        h(Button, { variant: "primary", size: "sm", onClick: () => location.reload() }, "Reload")
      ),
      h("div", { className: "uspp-ask-x-tabs", role: "tablist" }, cats.map(([id, label3]) => h("button", {
        key: id,
        type: "button",
        role: "tab",
        className: "uspp-ask-x-chip",
        "aria-selected": String(cat === id),
        onClick: () => setCat(id)
      }, label3))),
      h(
        "div",
        { className: "uspp-ask-x-toolbar" },
        h(Input, { type: "search", placeholder: `Search ${all.length} plugins...`, value: query, onChange: (e3) => setQuery(e3.target.value) }),
        h(Select, { value: filter, label: "Filter", onChange: setFilter, options: [{ label: "All", value: "all" }, { label: "Enabled", value: "enabled" }, { label: "Disabled", value: "disabled" }] })
      ),
      body
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/ThemesTab.js
  function OnlineThemeModal({ onClose }) {
    const [url, setUrl] = useState("");
    const [busy4, setBusy] = useState(false);
    const [error, setError] = useState(null);
    const submit = async () => {
      if (busy4) return;
      setBusy(true);
      setError(null);
      try {
        await addTheme(url);
        onClose();
      } catch (e3) {
        setError(e3?.message || String(e3));
        setBusy(false);
      }
    };
    return h(
      ModalCard,
      {
        title: "Add online theme",
        subtitle: "Paste a link to a .css file.",
        onClose,
        width: 480,
        footer: [
          h(Button, { key: "c", onClick: onClose }, "Cancel"),
          h(Button, { key: "i", variant: "primary", onClick: submit, disabled: busy4 || !url.trim() }, busy4 ? "Importing..." : "Import")
        ]
      },
      h(Input, { autoFocus: true, type: "url", placeholder: "https://example.com/theme.css", value: url, onChange: (e3) => setUrl(e3.target.value), onEnter: submit, disabled: busy4 }),
      error && h("div", { className: "uspp-ask-x-error", role: "alert", style: { marginTop: 8 } }, error)
    );
  }
  function LocalThemeModal({ onClose, theme: theme2 }) {
    const [name, setName] = useState(theme2?.name || "");
    const [css5, setCss] = useState(theme2?.css || "");
    const ok = name.trim() && css5.trim();
    const save2 = () => {
      if (!ok) return;
      if (theme2) updateLocalTheme(theme2.url, { name: name.trim(), css: css5 });
      else addLocalTheme(name.trim(), css5);
      onClose();
    };
    return h(
      ModalCard,
      {
        title: theme2 ? "Edit local theme" : "New local theme",
        onClose,
        width: 640,
        footer: [
          h(Button, { key: "c", onClick: onClose }, "Cancel"),
          h(Button, { key: "s", variant: "primary", onClick: save2, disabled: !ok }, theme2 ? "Save" : "Create")
        ]
      },
      h(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: 10 } },
        h("label", { className: "uspp-ask-x-row-title" }, "Name"),
        h(Input, { autoFocus: true, placeholder: "My theme", value: name, onChange: (e3) => setName(e3.target.value) }),
        h("label", { className: "uspp-ask-x-row-title" }, "CSS"),
        h(CodeEditor, { value: css5, onChange: setCss, placeholder: "/* your CSS */", minHeight: 260, language: "css" })
      )
    );
  }
  function ThemeCard({ t: t4 }) {
    const remove = async () => {
      const ok = await confirmDialog2({ title: "Remove theme", body: `Are you sure you want to remove "${t4.name}"?`, confirmText: "Remove", danger: true });
      if (ok) removeTheme(t4.url);
    };
    const copy = async () => {
      const ok = await copyToClipboard(t4.url);
      showToast2(ok ? "Copied URL" : "Couldn't copy URL", ok ? ToastType.SUCCESS : ToastType.ERROR);
    };
    const btn = (key, icon2, label3, onClick6) => h(IconButton, { key, icon: icon2, label: label3, onClick: onClick6, size: 3.5, className: "uspp-ask-x-card-btn" });
    return h(BaseCard, {
      attrs: { "data-uspp-ask-x-theme": t4.url },
      name: t4.name,
      badges: h("span", { className: "uspp-ask-x-badge" }, t4.local ? "Local" : "Online"),
      description: t4.description,
      controls: [
        t4.local ? btn("edit", EditIcon, "Edit", () => openModal(({ onClose }) => h(LocalThemeModal, { onClose, theme: t4 }), { modalKey: "uspp-ask-x-local-theme" })) : btn("copy", CopyIcon, "Copy URL", copy),
        btn("del", TrashIcon, "Delete", remove),
        h(Switch, { key: "switch", checked: t4.enabled, label: t4.name, onChange: (v3) => (v3 ? enableTheme : disableTheme)(t4.url) })
      ],
      footer: [
        h("span", { key: "a", className: "uspp-ask-x-card-authors" }, t4.author || " "),
        h(
          "label",
          { key: "s", className: "uspp-ask-x-sites uspp-ask-x-muted uspp-ask-x-small" },
          h("input", { type: "checkbox", checked: !!t4.allSites, onChange: (e3) => setThemeAllSites(t4.url, e3.target.checked), "data-uspp-ask-x-theme-all": t4.url }),
          "Use on all sites"
        )
      ]
    });
  }
  function ThemesTab() {
    const force = useForceUpdate();
    useEffect(() => subscribeThemes(() => force()), []);
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("all");
    const themes = getThemes();
    const q4 = query.trim().toLowerCase();
    const list2 = themes.filter((t4) => (!q4 || `${t4.name} ${t4.author || ""} ${t4.description || ""}`.toLowerCase().includes(q4)) && (filter === "all" || filter === "enabled" && t4.enabled || filter === "disabled" && !t4.enabled || filter === "online" && !t4.local || filter === "local" && t4.local));
    const section = (title, desc, onManage) => h(
      "div",
      { className: "uspp-ask-x-section" },
      h(
        "div",
        { className: "uspp-ask-x-row" },
        h(
          "div",
          { className: "uspp-ask-x-row-text" },
          h("div", { className: "uspp-ask-x-row-title" }, title),
          h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, desc)
        ),
        h(Button, { onClick: onManage }, "Manage")
      )
    );
    return h(
      "div",
      { className: "uspp-ask-x-page", "data-uspp-ask-x-page": "themes" },
      h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, `Themes for ${siteLabel()}. Turn on "Use on all sites" to apply a theme everywhere.`),
      section(
        "Online Themes",
        "Load themes from a URL. They're cached on this device and checked for updates once a day.",
        () => openModal(({ onClose }) => h(OnlineThemeModal, { onClose }), { modalKey: "uspp-ask-x-online-theme" })
      ),
      section(
        "Local Themes",
        "Custom CSS that only lives on this device.",
        () => openModal(({ onClose }) => h(LocalThemeModal, { onClose }), { modalKey: "uspp-ask-x-local-theme" })
      ),
      themes.length > 0 && h(
        "div",
        { className: "uspp-ask-x-toolbar" },
        h(Input, { type: "search", placeholder: `Search ${themes.length} themes...`, value: query, onChange: (e3) => setQuery(e3.target.value) }),
        h(Select, {
          value: filter,
          label: "Filter",
          onChange: setFilter,
          options: [["all", "All"], ["enabled", "Enabled"], ["disabled", "Disabled"], ["online", "Online"], ["local", "Local"]].map(([value, label3]) => ({ value, label: label3 }))
        })
      ),
      themes.length > 0 && (list2.length ? h("div", { className: "uspp-ask-x-grid" }, list2.map((t4) => h(ErrorBoundary, { key: t4.url, fallback: null }, h(ThemeCard, { t: t4 })))) : h("div", { className: "uspp-ask-x-empty" }, "No themes match your search."))
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/QuickCssTab.js
  function QuickCssTab() {
    const force = useForceUpdate();
    useEffect(() => {
      const fn2 = () => force();
      SettingsStore.addPrefixChangeListener(SITES_PATH, fn2);
      return () => SettingsStore.removePrefixChangeListener(SITES_PATH, fn2);
    }, []);
    const { css: css5, enabled } = getQuickCss();
    return h(
      "div",
      { className: "uspp-ask-x-page", "data-uspp-ask-x-page": "quickcss" },
      h(
        Row,
        { title: "Enable Quick CSS", description: `Applies as you type, only on ${siteLabel()}. Turning it off keeps your code but stops applying it.` },
        h(Switch, { checked: enabled, label: "Enable Quick CSS", onChange: (v3) => setQuickCss({ enabled: v3 }) })
      ),
      h(CodeEditor, { value: css5, readOnly: !enabled, placeholder: "Paste your CSS here...", minHeight: 360, language: "css", onChange: (v3) => setQuickCss({ css: v3 }) })
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/KeybindsTab.js
  var subKeybinds = (fn2) => {
    const offs = [subscribeCommands(fn2)];
    const l3 = () => fn2();
    SettingsStore.addPrefixChangeListener("plugins.Settings.keybinds", l3);
    offs.push(() => SettingsStore.removePrefixChangeListener("plugins.Settings.keybinds", l3));
    return () => offs.forEach((o3) => o3());
  };
  function KeyCell({ id }) {
    const [rec, setRec] = useState(false);
    useEffect(() => {
      if (!rec) return void 0;
      return recordNextKey((combo) => {
        setRec(false);
        if (combo) setKeybind(id, combo);
      });
    }, [rec]);
    const k4 = keyFor(id);
    const conflicts = conflictsOf(id);
    const custom = Object.prototype.hasOwnProperty.call(userKeybinds(), id);
    return h(
      "div",
      { className: "uspp-ask-x-keybind" },
      h("kbd", { className: "uspp-ask-x-kbd", "data-empty": k4 ? void 0 : "" }, rec ? "Press keys…" : k4 || "None"),
      h(Button, { size: "sm", variant: "outline", onClick: () => setRec(!rec) }, rec ? "Cancel" : "Change"),
      k4 && h(Button, { size: "sm", variant: "ghost", onClick: () => setKeybind(id, "") }, "Clear"),
      custom && h(Button, { size: "sm", variant: "ghost", onClick: () => resetKeybind(id) }, "Reset"),
      conflicts.length > 0 && h("div", { className: "uspp-ask-x-setting-error" }, `Also used by: ${conflicts.map((c3) => getCommand(c3)?.name ?? c3).join(", ")}`)
    );
  }
  function KeybindsTab() {
    useSubscription(subKeybinds);
    const list2 = getCommands().sort((a3, b3) => (a3.plugin ? 1 : 0) - (b3.plugin ? 1 : 0) || a3.name.localeCompare(b3.name));
    return h(
      "div",
      { className: "uspp-ask-x-page", "data-uspp-ask-x-page": "keybinds" },
      h("div", { className: "uspp-ask-x-muted uspp-ask-x-small", style: { marginBottom: 12 } }, "Click Change, then press the keys. Esc cancels. Shortcuts without Ctrl, Alt or Meta don't fire while you're typing in a text field."),
      list2.length ? h("div", { className: "uspp-ask-x-section" }, list2.map((c3) => h(
        "div",
        { key: c3.id, className: "uspp-ask-x-row", "data-uspp-ask-x-command": c3.id },
        h(
          "div",
          { className: "uspp-ask-x-row-text" },
          h("div", { className: "uspp-ask-x-row-title" }, c3.name),
          h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, c3.description || (c3.plugin ? `From ${c3.plugin}` : "Built in"))
        ),
        h(KeyCell, { id: c3.id })
      ))) : h("div", { className: "uspp-ask-x-empty" }, "No commands.")
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/NotificationsTab.js
  var time = (t4) => new Date(t4).toLocaleTimeString();
  function NotificationsTab() {
    useSubscription(subscribeNotifications);
    const list2 = getNotificationHistory();
    return h(
      "div",
      { className: "uspp-ask-x-page", "data-uspp-ask-x-page": "notifications" },
      h(
        "div",
        { className: "uspp-ask-x-row", style: { marginBottom: 8 } },
        h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, "Notifications shown since this page was opened (latest 50)."),
        list2.length > 0 && h(Button, { size: "sm", variant: "outline", onClick: clearNotificationHistory }, "Clear")
      ),
      list2.length ? h("div", { className: "uspp-ask-x-section" }, list2.map((n2) => h(
        "div",
        {
          key: n2.id,
          className: "uspp-ask-x-row uspp-ask-x-notify-log",
          "data-type": n2.type,
          "data-clickable": n2.onClick ? "" : void 0,
          onClick: () => {
            try {
              n2.onClick?.();
            } catch {
            }
          }
        },
        h(
          "div",
          { className: "uspp-ask-x-row-text" },
          h("div", { className: "uspp-ask-x-row-title" }, n2.title),
          n2.body && h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, n2.body)
        ),
        h("span", { className: "uspp-ask-x-muted uspp-ask-x-small" }, time(n2.at))
      ))) : h("div", { className: "uspp-ask-x-empty" }, "No notifications yet.")
    );
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/pages.js
  var page = (C4, label3) => {
    const P4 = () => h(ErrorBoundary, { fallback: h("div", { className: "uspp-ask-x-page uspp-ask-x-error" }, `${label3} failed to render.`) }, h(C4));
    P4.displayName = `Uspp${label3.replace(/\s/g, "")}Page`;
    return P4;
  };
  var BUILTIN_PAGES = Object.freeze([
    { id: TAB_IDS.plugins, key: "plugins", label: "Plugins", icon: PuzzleIcon, component: page(PluginsTab, "Plugins") },
    { id: TAB_IDS.themes, key: "themes", label: "Themes", icon: PaletteIcon, component: page(ThemesTab, "Themes") },
    { id: TAB_IDS.quickCss, key: "quickCss", label: "Quick CSS", icon: CodeIcon, component: page(QuickCssTab, "Quick CSS") },
    { id: TAB_IDS.keybinds, key: "keybinds", label: "Keybinds", icon: KeyboardIcon, component: page(KeybindsTab, "Keybinds") },
    { id: TAB_IDS.notifications, key: "notifications", label: "Notifications", icon: BellIcon, component: page(NotificationsTab, "Notifications") },
    { id: TAB_IDS.updates, key: "updates", label: "Updates", icon: ReloadIcon, component: page(UpdatesTab, "Updates") },
    { id: TAB_IDS.backup, key: "backup", label: "Backup", icon: ArchiveIcon, component: page(BackupTab, "Backup") }
  ]);
  var wrapped = /* @__PURE__ */ new WeakMap();
  var customPage = (def) => {
    let C4 = wrapped.get(def);
    if (!C4) {
      const Inner = def.component;
      C4 = () => h("div", { className: "uspp-ask-x-page", "data-uspp-ask-x-page": def.key }, h(ErrorBoundary, { fallback: h("div", { className: "uspp-ask-x-error" }, `${def.label} failed to render.`) }, h(Inner)));
      C4.displayName = `UsppCustomPage_${def.key}`;
      wrapped.set(def, C4);
    }
    return { id: def.id, key: def.key, label: def.label, icon: def.icon || SlidersIcon, component: C4, custom: true, plugin: def.plugin };
  };
  var getSettingsPages = () => [...BUILTIN_PAGES, ...getRegisteredPages().map(customPage)];
  var pageByKey = (key) => getSettingsPages().find((p3) => p3.key === key || p3.id === key) || BUILTIN_PAGES[0];

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/SettingsPanel.js
  var PANEL_KEY = "uspp-ask-x-settings-panel";
  function SettingsPanel({ tab, onClose }) {
    useSubscription(subscribeSettingsPages);
    const [cur, setCur] = useState(pageByKey(tab).key);
    const page2 = pageByKey(cur);
    return h(
      ModalCard,
      { title: SCRIPT_NAME, subtitle: `${VERSION} · ${siteLabel()}`, onClose, width: 860 },
      h(
        "div",
        { className: "uspp-ask-x-panel", "data-uspp-ask-x-panel": "" },
        // 页面导航放左侧边栏(同站点设置弹窗的布局),内容区顶部只留插件页自己的一排分类标签
        h("nav", { className: "uspp-ask-x-panel-nav", role: "tablist", "aria-orientation": "vertical" }, getSettingsPages().map((p3) => h("button", {
          key: p3.key,
          type: "button",
          role: "tab",
          className: "uspp-ask-x-panel-nav-item",
          "aria-selected": String(p3.key === cur),
          "data-uspp-ask-x-panel-tab": p3.key,
          title: p3.label,
          onClick: () => setCur(p3.key)
        }, p3.icon && h(p3.icon, { size: 4 }), h("span", null, p3.label)))),
        h("div", { className: "uspp-ask-x-panel-content" }, h(page2.component, { key: page2.key }))
      )
    );
  }
  function openSettingsPanel({ tab = "plugins", plugin } = {}) {
    openModal(({ onClose }) => h(SettingsPanel, { tab, onClose }), { modalKey: PANEL_KEY });
    const p3 = typeof plugin === "string" ? plugins[plugin] : plugin;
    if (p3) openModal(({ onClose }) => h(PluginModal, { plugin: p3, onClose }), { modalKey: `uspp-ask-x-plugin-${p3.name}` });
  }
  var closeSettingsPanel = () => closeModal(PANEL_KEY);

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/ui/slot-render.js
  var logger28 = new Logger("SlotRender", "#fdba74");
  function DefaultButton({ def, ctx: ctx2 }) {
    const Icon = def.icon;
    return h("button", {
      type: "button",
      className: "uspp-ask-x-btn uspp-ask-x-btn-ghost uspp-ask-x-btn-sm uspp-ask-x-slot-button",
      title: def.tooltip ?? def.label,
      "data-uspp-ask-x-slot-item": def.id,
      disabled: slotValue(def.disabled, ctx2),
      onClick: (e3) => {
        try {
          (def.onClick ?? def.onSelect)?.(e3, ctx2);
        } catch (err) {
          logger28.error(`注入点项 ${def.id} 出错`, err);
        }
      }
    }, Icon != null && (typeof Icon === "function" ? h(Icon, { size: 4 }) : Icon), def.label != null && h("span", null, def.label));
  }
  function SlotOutlet({ slot, ctx: ctx2 = {}, filter }) {
    useSubscription((fn2) => onSlotChange(slot, fn2));
    const items = getSlotItems(slot).filter((d3) => {
      if (filter && !filter(d3)) return false;
      try {
        return d3.when ? !!d3.when(ctx2) : true;
      } catch {
        return false;
      }
    });
    if (!items.length) return null;
    return h(Fragment, null, items.map((def) => h(
      ErrorBoundary,
      { key: def.id, fallback: null, label: `slot:${slot}:${def.id}` },
      def.render ? h(def.render, ctx2) : h(DefaultButton, { def, ctx: ctx2 })
    )));
  }
  var hosts = /* @__PURE__ */ new Set();
  var mo2 = null;
  function watchDetach() {
    if (mo2 || typeof MutationObserver === "undefined") return;
    let queued = false;
    mo2 = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      setTimeout(() => {
        queued = false;
        for (const x4 of [...hosts]) if (!x4.container.isConnected) x4.unmount();
        if (!hosts.size) {
          mo2?.disconnect();
          mo2 = null;
        }
      }, 100);
    });
    mo2.observe(document.documentElement, { childList: true, subtree: true });
  }
  function renderSlot(slot, container2, ctx2 = {}) {
    const x4 = { slot, container: container2, ctx: ctx2, root: null, dead: false };
    const draw = () => {
      if (x4.dead) return;
      const R3 = getRenderer();
      if (!R3) {
        setTimeout(draw, 200);
        return;
      }
      try {
        x4.root ??= R3.createRoot(container2);
        x4.root.render(h(SlotOutlet, { slot, ctx: x4.ctx }));
      } catch (e3) {
        logger28.error(`渲染注入点 ${slot} 失败`, e3);
      }
    };
    x4.update = (next) => {
      x4.ctx = next ?? x4.ctx;
      draw();
    };
    x4.unmount = () => {
      if (x4.dead) return;
      x4.dead = true;
      hosts.delete(x4);
      try {
        x4.root?.unmount();
      } catch {
      }
    };
    hosts.add(x4);
    watchDetach();
    draw();
    return { update: x4.update, unmount: x4.unmount };
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/settings/FailedPlugins.js
  var failedPlugins = () => Object.values(plugins).filter((p3) => isPluginEnabled(p3.name) && !p3.started && p3.startError);
  async function promptReload() {
    if (!pendingReload.size) return;
    if (await confirmDialog2({ title: "Reload required", body: `${[...pendingReload].join(", ")} ${pendingReload.size === 1 ? "needs" : "need"} a page reload to apply.`, confirmText: "Reload", cancelText: "Later" })) location.reload();
  }
  var errText = (e3) => e3?.stack || `${e3?.name ?? "Error"}: ${e3?.message ?? e3}`;
  function FailedList({ onClose }) {
    const [, force] = useState(0);
    const list2 = failedPlugins();
    return h(
      ModalCard,
      { title: "Plugins that failed to start", subtitle: "Each one is still enabled. Disable it if it keeps failing.", onClose, width: 720 },
      list2.length ? list2.map((p3) => h(
        "div",
        { key: p3.name, className: "uspp-ask-x-section uspp-ask-x-failed", "data-uspp-ask-x-failed": p3.name },
        h(
          "div",
          { className: "uspp-ask-x-row" },
          h(
            "div",
            { className: "uspp-ask-x-row-text" },
            h("div", { className: "uspp-ask-x-row-title" }, p3.name),
            h("div", { className: "uspp-ask-x-muted uspp-ask-x-small" }, String(p3.startError?.message ?? p3.startError))
          ),
          !p3.required && h(Button, { size: "sm", variant: "danger", onClick: async () => {
            await turnOffPlugin(p3.name, (_3, need) => {
              if (need) promptReload();
            });
            force((x4) => x4 + 1);
          } }, "Disable")
        ),
        h("pre", { className: "uspp-ask-x-stack" }, errText(p3.startError))
      )) : h("div", { className: "uspp-ask-x-empty" }, "All plugins are running now.")
    );
  }
  var openFailedList = () => openModal(({ onClose }) => h(FailedList, { onClose }), { modalKey: "uspp-ask-x-failed-plugins" });
  function showFailureSummary() {
    const list2 = failedPlugins();
    if (!list2.length) return 0;
    showNotice({
      type: "WARNING",
      message: `${list2.length} plugin${list2.length === 1 ? "" : "s"} failed to start: ${list2.map((p3) => p3.name).join(", ")}`,
      action: { label: "Details", onClick: openFailedList }
    });
    return list2.length;
  }

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/lib/webpack.js
  var fnToString3 = Function.prototype.toString;

  // ../../../../../../private/var/folders/f5/13dry0vs60j7qgw6g88_14tr0000gn/T/askx-uspp-Z2PmwT/core/index.js
  var adoptItem = (def) => def && typeof def === "object" ? { ...def, ...Object.fromEntries(["onClick", "onSelect", "render", "patch"].filter((k4) => typeof def[k4] === "function" && !(def[k4].prototype && def[k4].prototype.isReactComponent)).map((k4) => [k4, adopt(def[k4])])) } : def;
  var adoptHooks = (hooks2) => hooks2 && typeof hooks2 === "object" ? Object.fromEntries(Object.entries(hooks2).map(([k4, v3]) => [k4, k4 === "instead" ? adopt(v3, (args, next) => next(...args)) : adopt(v3)])) : hooks2;
  var logger29 = new Logger("Core", "#c4b5fd");
  var DEFAULT_READY_TIMEOUT = 15e3;
  var BUILD_SITES = typeof define_USPP_SITES_default !== "undefined" ? define_USPP_SITES_default : [];
  function step3(label3, fn2) {
    try {
      return fn2();
    } catch (e3) {
      logger29.error(`${label3} 失败`, e3);
    }
  }
  function openPluginSettings(plugin, focusKey) {
    const p3 = typeof plugin === "string" ? plugins[plugin] : plugin;
    if (!p3) return false;
    openModal(({ onClose }) => h(PluginModal, { plugin: p3, onClose }), { modalKey: `uspp-ask-x-plugin-${p3.name}` });
    if (focusKey) setTimeout(() => {
      const el2 = queryUi(`[data-uspp-ask-x-setting="${String(focusKey).replace(/["\\]/g, "")}"]`);
      if (!el2) return;
      try {
        el2.scrollIntoView({ block: "center" });
      } catch {
      }
      el2.classList.add("uspp-ask-x-setting-flash");
      setTimeout(() => el2.classList.remove("uspp-ask-x-setting-flash"), 1600);
    }, 80);
    return true;
  }
  function showSafeModeNotice() {
    const info = lastBootInfo();
    const why = safeModeReason() === "crash" ? `The page may have been broken by a plugin${info.lastPlugin ? ` (last starting: ${info.lastPlugin})` : ""}${info.failed.length ? `; failed: ${info.failed.join(", ")}` : ""}.` : "Started in safe mode on request.";
    showNotice({ type: "WARNING", message: `${SCRIPT_NAME} is in safe mode: only required plugins run, no themes or Quick CSS. ${why}`, action: { label: "Exit safe mode", onClick: exitSafeMode, close: false } });
  }
  function openSettings3(opts = {}) {
    const host2 = getSite().settingsHost;
    if (host2 && typeof host2.open === "function" && PlainSettings.plugins.Settings?.showSiteEntry !== false) {
      let ok = false;
      try {
        ok = !!host2.open(opts);
      } catch (e3) {
        logger29.warn("站点设置界面打开失败", e3);
      }
      if (ok) {
        setTimeout(() => {
          const shown3 = typeof host2.isOpen === "function" ? host2.isOpen() : !!queryUi("[data-uspp-ask-x-page]");
          if (!shown3) openSettingsPanel(opts);
        }, 800);
        return "site";
      }
    }
    openSettingsPanel(opts);
    return "panel";
  }
  function countIdleMutations(ms = 8e3) {
    const ours = (n2) => n2 && n2.nodeType === 1 && (n2.tagName.toLowerCase().startsWith("uspp-ask-x-") || [...n2.attributes].some((a3) => a3.name.startsWith("data-uspp-ask-x")) || [...n2.classList].some((c3) => c3.startsWith("uspp-ask-x-")) || !!n2.querySelector?.("[data-uspp-ask-x],[class*='uspp-ask-x-'],uspp-ask-x-root"));
    return new Promise((resolve) => {
      let count2 = 0;
      const samples = [];
      const mo3 = new MutationObserver((list2) => {
        for (const m3 of list2) {
          const hit = [...m3.addedNodes, ...m3.removedNodes].some(ours) || m3.type === "attributes" && (ours(m3.target) || m3.attributeName?.startsWith("data-uspp-ask-x"));
          if (hit) {
            count2++;
            if (samples.length < 10) samples.push(m3.target?.nodeName);
          }
        }
      });
      mo3.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
      setTimeout(() => {
        mo3.disconnect();
        resolve({ count: count2, samples });
      }, ms);
    });
  }
  function installAliases(api) {
    const names = /* @__PURE__ */ new Set();
    for (const s3 of getSites()) for (const k4 of Object.keys(s3.api || {})) names.add(k4);
    for (const name of names) {
      if (name in api) continue;
      Object.defineProperty(api, name, {
        enumerable: true,
        get() {
          const own = getSite().api;
          if (own && name in own) return own[name];
          const sample = getSites().map((s3) => s3.api?.[name]).find((v3) => v3 != null);
          if (typeof sample === "function") return (...args) => {
            logger29.debug(`${name} 只在 ${siteNamesWith(name)} 上可用,当前站点忽略`, args[0]);
          };
          return {};
        }
      });
    }
  }
  var siteNamesWith = (name) => getSites().filter((s3) => s3.api && name in s3.api).map((s3) => s3.name).join("、");
  function registerHostPatches() {
    const host2 = getSite().settingsHost;
    (host2?.patches || []).forEach((patch, i3) => {
      try {
        addPatch(patch, "Settings", { key: `Settings#host${i3}`, self: { key: "settingsHost", expr: `${INSTANCE_EXPR}.site.settingsHost` } });
      } catch (e3) {
        logger29.error(`登记站点设置入口的第 ${i3} 条补丁失败`, e3);
      }
    });
  }
  function waitSiteReady(site, cb) {
    let fired = false;
    const r3 = site.ready;
    const timeoutMs = r3 && typeof r3 === "object" && r3.timeout || site.readyTimeout || DEFAULT_READY_TIMEOUT;
    const offs = [];
    const fire = () => {
      if (fired) return;
      fired = true;
      offs.forEach((o3) => {
        try {
          o3();
        } catch {
        }
      });
      clearTimeout(timer4);
      cb();
    };
    const timer4 = setTimeout(fire, r3 ? timeoutMs : 0);
    if (!r3) return;
    if (typeof r3 === "function") {
      const check4 = () => {
        try {
          if (r3()) fire();
        } catch {
        }
      };
      const iv = setInterval(check4, 200);
      offs.push(() => clearInterval(iv), onModuleLoad(check4));
      check4();
      return;
    }
    if (typeof r3.module === "function") {
      offs.push(waitFor2(r3.module, () => setTimeout(fire, 0)));
      offs.push(onTakeover(() => {
        if (!runtime.registry) fire();
      }));
      step3("扫描模块缓存", rescanRuntimeCache);
    }
    if (r3.element) waitForElement(r3.element).then((el2) => {
      if (el2) fire();
    });
  }
  function checkFingerprint(site) {
    const chunkPath = site.driverOptions?.chunkPath;
    const base = (s3) => {
      try {
        return new URL(s3, location.href).pathname.split("/").pop();
      } catch {
        return String(s3).split("/").pop();
      }
    };
    const names = /* @__PURE__ */ new Set();
    if (site.driver === "webpack") {
      for (const s3 of document.querySelectorAll("script[src]")) {
        try {
          if (new URL(s3.src, location.href).origin === location.origin) names.add(base(s3.src));
        } catch {
        }
      }
    } else {
      if (chunkPath) for (const s3 of document.querySelectorAll(`script[src*="${chunkPath}"]`)) names.add(base(s3.src));
      for (const p3 of chunkPaths) names.add(base(p3));
    }
    const now2 = [...names].filter(Boolean).sort();
    if (!now2.length) return;
    const prev = Array.isArray(readPartition().chunkFingerprint) ? readPartition().chunkFingerprint : null;
    if (prev && prev.length) {
      const set = new Set(prev);
      const overlap = now2.filter((n2) => set.has(n2)).length;
      if (overlap / Math.max(now2.length, prev.length) < 0.5) {
        logger29.warn(`${site.name} 的构建已变化(分块文件重合不到一半),部分补丁可能失效`);
        alertSiteChange(site, `build:${now2.slice(0, 3).join(",")}`);
      }
    }
    if (!prev || prev.join("\n") !== now2.join("\n")) writePartition().chunkFingerprint = now2;
  }
  function alertSiteChange(site, reason2) {
    const key = `${VERSION}|${reason2}`;
    const part = readPartition();
    if (part.siteChangeNotice === key) return;
    writePartition().siteChangeNotice = key;
    notify2({
      title: `${site.name} has changed`,
      body: `${SCRIPT_NAME} may not work fully on this version of the site until it is updated.${SUPPORT_URL ? " Click to report it." : ""}`,
      type: "warning",
      duration: 15e3,
      onClick: SUPPORT_URL ? () => reportIssue() : void 0
    });
  }
  onPluginTripped((name, s3) => notify2({
    title: `${name} was turned off`,
    body: `It kept failing on this page (${s3.recent.length} errors in a short time). It will start again when you reload. Last error: ${s3.last?.message ?? "unknown"}`,
    type: "error",
    duration: 15e3,
    plugin: name
  }));
  function retryFailed(list2) {
    let pending3 = list2.map((p3) => p3.name);
    const attempt = () => {
      rescanRuntimeCache();
      pending3 = retryPlugins(pending3);
    };
    const tick2 = debounce(() => {
      attempt();
      if (!pending3.length) {
        off4();
        clearTimeout(last3);
        logger29.info("之前启动失败的插件已全部启动");
      }
    }, 200);
    const off4 = onModuleLoad(tick2);
    const last3 = setTimeout(() => {
      off4();
      tick2.cancel?.();
      attempt();
      if (pending3.length) logger29.warn(`以下插件启动失败:${pending3.join(", ")}`);
      else logger29.info("之前启动失败的插件已全部启动");
      step3("启动失败汇总", showFailureSummary);
    }, DEFAULT_READY_TIMEOUT);
  }
  var NAMESPACES = {
    webpack: [
      "filters",
      "find",
      "findAll",
      "findByProps",
      "findByCode",
      "findByDisplayName",
      "findComponentByCode",
      "findExportedComponent",
      "findStore",
      "findModuleId",
      "findModuleFactory",
      "mapMangledModule",
      "requireModule",
      "waitFor",
      "findCssClasses",
      "mapMangledCssClasses",
      "findBulk",
      "extractAndLoadChunks",
      "extractAndLoadChunksLazy",
      "DefaultChunkLoadRegex",
      "loadChunk",
      "importModule",
      "injectExports",
      "search",
      "onModuleLoad",
      "getAllStores",
      "isZustandStore",
      "findReact",
      "syncModuleCache",
      "moduleCacheVersion",
      "addPatch",
      "patches",
      "patchStats",
      "patchResults",
      "patchReport",
      "getPatchedCode",
      "onPatchBypassed",
      "registerInjectionFallback"
    ],
    dom: [
      "waitForElement",
      "observe",
      "setAttr",
      "setText",
      "toggleClass",
      "setStyle",
      "mount",
      "unmount",
      "getFiber",
      "getProps",
      "walkFiberUp",
      "findFiberProps",
      "addRenderHook",
      "asArray",
      "treeHas",
      "onRouteChange"
    ],
    net: ["onRequest", "onResponse", "rewriteRequest", "rewriteResponse", "onWebSocket", "onEventSource", "makeResponse", "fetchExternal"],
    ui: [
      "react",
      "components",
      "icons",
      "openModal",
      "closeModal",
      "closeAllModals",
      "ensureUiRoot",
      "showToast",
      "dismissToast",
      "ToastType",
      "showNotice",
      "closeNotice",
      "notify",
      "getNotificationHistory",
      "theme",
      "highlightCss",
      "createExternalStore",
      "createSelectionStore",
      "useExternalStore",
      "useFiltered",
      "useAsyncAction",
      "ErrorBoundary",
      "openPalette",
      "closePalette",
      "renderSlot",
      "SlotOutlet"
    ],
    settings: [
      "Settings",
      "PlainSettings",
      "SettingsStore",
      "openSettings",
      "openSettingsPanel",
      "closeSettingsPanel",
      "openPluginSettings",
      "settingsPages",
      "registerSettingsPage",
      "exportSettings",
      "importSettings",
      "previewImport",
      "undoImport",
      "lastImport",
      "parseBackup",
      "exportData",
      "importData",
      "DataStore"
    ],
    themes: [
      "getThemes",
      "addTheme",
      "addLocalTheme",
      "updateLocalTheme",
      "removeTheme",
      "enableTheme",
      "disableTheme",
      "setThemeAllSites",
      "isThemesEnabled",
      "setThemesEnabled",
      "isOnlineThemesEnabled",
      "setOnlineThemesEnabled",
      "getQuickCss",
      "setQuickCss",
      "registerStyle",
      "enableStyle",
      "disableStyle",
      "unregisterStyle"
    ]
  };
  var LAZY_NAMES = {
    find: "findLazy",
    byProps: "findByPropsLazy",
    byCode: "findByCodeLazy",
    byDisplayName: "findByDisplayNameLazy",
    componentByCode: "findComponentByCodeLazy",
    exportedComponent: "findExportedComponentLazy",
    store: "findStoreLazy",
    cssClasses: "findCssClassesLazy",
    mapMangledModule: "mapMangledModuleLazy"
  };
  function forwardTo(api, map, extra = {}) {
    const o3 = { ...extra };
    for (const [k4, name] of Object.entries(map)) {
      if (!(name in api)) continue;
      Object.defineProperty(o3, k4, { get: () => api[name], enumerable: true });
    }
    return Object.freeze(o3);
  }
  function installNamespaces(api) {
    for (const [ns, names] of Object.entries(NAMESPACES)) {
      if (ns in api) {
        logger29.warn(`接口分组 ${ns} 和已有名字冲突,跳过`);
        continue;
      }
      const map = Object.fromEntries(names.map((n2) => [n2, n2]));
      if (ns === "webpack") api[ns] = forwardTo(api, map, { lazy: forwardTo(api, LAZY_NAMES) });
      else api[ns] = forwardTo(api, map);
    }
  }
  var materialize = (entry, api) => typeof entry === "function" ? entry(api) : entry;
  function main() {
    if (W3.top !== W3.self) return;
    if (W3[INSTANCE_KEY]) {
      console.info(`[${SCRIPT_NAME}] 本脚本已在运行,跳过重复注入`);
      return;
    }
    step3("安全模式判定", beginBoot);
    let resolveReady;
    const onceReady = new Promise((r3) => {
      resolveReady = r3;
    });
    let siteReadyDone = false;
    const api = {
      version: VERSION,
      frameworkVersion: FRAMEWORK_VERSION,
      apiVersion: API_VERSION,
      buildType: BUILD_TYPE,
      scriptId: SCRIPT_ID,
      scriptName: SCRIPT_NAME,
      // 本脚本页面上名字的前缀(类名、元素名、data- 标记都以它开头),站点适配拼名字时用
      prefix: "uspp-ask-x-",
      buildSites: BUILD_SITES.slice(),
      // 站点
      defineSite,
      // 运行时注册站点只作开发构建里的控制台调试手段
      registerSite: (def) => {
        if (true) {
          logger29.warn("registerSite 只在开发构建里可用");
          return false;
        }
        return registerSiteRuntime(def);
      },
      get site() {
        return getSite();
      },
      get sites() {
        return Object.fromEntries(getSites().map((s3) => [s3.id, s3]));
      },
      isSite,
      siteKey,
      // 插件
      plugins,
      registerPlugin,
      startPlugin: startPluginApi,
      stopPlugin: stopPluginApi,
      startPluginAsync,
      stopPluginAsync,
      isPluginEnabled,
      togglePlugin,
      setPluginEnabled,
      restartPlugin,
      pluginPhase,
      pluginStatus,
      reloadNeeded: () => [...pendingReload],
      definePlugin: definePlugin2,
      definePluginSettings: definePluginSettings2,
      migratePluginSettings,
      migratePluginSetting,
      getVisibleSettings,
      OptionType: OptionType2,
      StartAt,
      // 设置
      Settings,
      PlainSettings,
      SettingsStore,
      openSettings: openSettings3,
      openSettingsPanel,
      closeSettingsPanel,
      openPluginSettings,
      get settingsPages() {
        return getSettingsPages();
      },
      registerSettingsPage: (def) => ownByCurrent(registerSettingsPage(def)),
      exportSettings,
      importSettings,
      previewImport,
      undoImport,
      lastImport,
      parseBackup,
      exportData,
      importData,
      // 打包器(只在使用打包器驱动的站点上有内容)
      addPatch: (patch, pluginName) => addPatch(patch, pluginName),
      patches,
      patchStats,
      patchResults,
      patchReport: () => ({ ...patchReport(), notApplicable: [...patchesNotApplicable] }),
      getPatchedCode,
      // 这几个登记函数的回调也以登记它的插件身份运行(站点兜底钩子在回调里装,不能归到恰好在栈上的别的插件)
      onPatchBypassed: (name, cb) => ownByCurrent(onPatchBypassed(name, adopt(cb))),
      registerInjectionFallback,
      // 模块查找
      filters,
      find,
      findAll,
      findByProps,
      findByCode,
      findByDisplayName,
      findComponentByCode,
      findExportedComponent,
      findStore,
      findLazy,
      findByPropsLazy,
      findByCodeLazy,
      findByDisplayNameLazy,
      findComponentByCodeLazy,
      findExportedComponentLazy,
      findStoreLazy,
      findModuleId,
      findModuleFactory,
      mapMangledModule,
      mapMangledModuleLazy,
      requireModule,
      waitFor: (filter, cb, ms) => ownByCurrent(waitFor2(filter, adopt(cb), ms)),
      findCssClasses,
      findCssClassesLazy,
      mapMangledCssClasses,
      findBulk,
      extractAndLoadChunks,
      extractAndLoadChunksLazy,
      DefaultChunkLoadRegex,
      loadChunk,
      importModule,
      injectExports,
      search,
      onModuleLoad: (cb) => ownByCurrent(onModuleLoad(adopt(cb))),
      onceReady,
      getAllStores,
      isZustandStore,
      findReact: getReact2,
      // 被其他脚本包装执行的模块只在运行时缓存里:并入本系统的缓存;版本号在缓存变化时递增
      syncModuleCache: () => {
        try {
          syncRuntimeCache();
        } catch {
        }
      },
      moduleCacheVersion: getCacheVersion,
      // DOM / fiber / JSX
      waitForElement,
      observe: (sel2, opts) => ownByCurrent(observe(sel2, opts && typeof opts === "object" ? { ...opts, added: adopt(opts.added), removed: adopt(opts.removed) } : opts)),
      setAttr,
      setText: setText2,
      toggleClass,
      setStyle,
      mount,
      unmount,
      getFiber,
      getProps,
      walkFiberUp,
      findFiberProps,
      addRenderHook: (type, fn2) => ownByCurrent(addRenderHook(type, adopt(fn2))),
      asArray,
      treeHas,
      // 方法补丁器
      patchMethod: (obj, name, hooks2) => ownByCurrent(patchMethod(obj, name, adoptHooks(hooks2))),
      isPatched,
      // 路由 / 网络
      onRouteChange: (fn2) => ownByCurrent(onRouteChange(adopt(fn2))),
      onRequest: (m3, fn2) => ownByCurrent(onRequest(m3, adopt(fn2))),
      onResponse: (m3, fn2) => ownByCurrent(onResponse(m3, adopt(fn2))),
      rewriteRequest: (m3, fn2) => ownByCurrent(rewriteRequest(m3, adopt(fn2))),
      rewriteResponse: (m3, fn2) => ownByCurrent(rewriteResponse(m3, adopt(fn2))),
      onWebSocket: (m3, hooks2) => ownByCurrent(onWebSocket(m3, adoptHooks(hooks2))),
      onEventSource: (m3, hooks2) => ownByCurrent(onEventSource(m3, adoptHooks(hooks2))),
      makeResponse,
      // 插件数据
      DataStore: { for: dataStoreFor },
      // 注入点
      // 在插件里调用时归这个插件(停了自动撤掉,同 id 再加是替换);不在任何插件里调用时不归谁,回调也以无主身份运行
      addSlotItem: (slot, id, def) => {
        const owner = currentOwner();
        const own = owner ? addScopedSlotItem(owner, slot, id, def) : null;
        if (own) return own;
        addSlotItem(slot, id, adoptItem(def));
        return () => removeSlotItem(slot, id);
      },
      removeSlotItem,
      getSlotItems,
      onSlotChange: (slot, fn2) => ownByCurrent(onSlotChange(slot, adopt(fn2))),
      getSlotVersion,
      renderSlot,
      SlotOutlet,
      applyMenuPatches,
      // 拦截器
      addInterceptor: (name, fn2, opts) => ownByCurrent(addInterceptor(name, adopt(fn2), opts)),
      runInterceptors,
      hasInterceptors,
      // 命令、搜索栏、快捷键
      registerCommand: (def) => ownByCurrent(registerCommand(def && typeof def.run === "function" ? { ...def, run: adopt(def.run) } : def)),
      runCommand,
      getCommands,
      keyFor,
      openPalette,
      closePalette,
      // 安全模式、诊断
      isSafeMode,
      reloadInSafeMode,
      exitSafeMode,
      collectDiagnostics,
      copyDiagnostics,
      pluginErrorStats,
      openFailedPlugins: openFailedList,
      // 更新
      checkForUpdate,
      installUpdate,
      openChangelog,
      changelog: CHANGELOG,
      // 界面
      react: {
        h,
        Fragment,
        getReact,
        getRenderer,
        usingSiteRenderer,
        useState,
        useEffect,
        useLayoutEffect,
        useMemo,
        useRef,
        useCallback,
        useReducer,
        useContext,
        useId,
        useSyncExternalStore,
        useForceUpdate,
        useSubscription
      },
      components: { ...components_exports, ...kit_exports, ModalCard, confirmDialog: confirmDialog2, SlotOutlet },
      highlightCss,
      createExternalStore,
      createSelectionStore,
      useExternalStore,
      useFiltered,
      useAsyncAction,
      icons: icons_exports,
      openModal,
      closeModal,
      closeAllModals,
      ensureUiRoot: () => diag.noEarlyUiRoot ? trace("uiRoot.early.skipped") : ensureRoot(),
      showToast: showToast2,
      dismissToast,
      ToastType,
      showNotice,
      closeNotice,
      notify: notify2,
      getNotificationHistory,
      theme: currentTheme,
      // 样式与主题(作用于当前站点分区)
      registerStyle: (name, css5) => registerStyle(name, css5),
      enableStyle,
      disableStyle,
      unregisterStyle,
      classNameFactory,
      classes,
      getThemes,
      addTheme,
      addLocalTheme,
      updateLocalTheme,
      removeTheme,
      enableTheme,
      disableTheme,
      setThemeAllSites,
      isThemesEnabled,
      setThemesEnabled,
      isOnlineThemesEnabled,
      setOnlineThemesEnabled,
      getQuickCss,
      setQuickCss,
      // 事件
      subscribe: (ev, fn2) => ownByCurrent(subscribe(ev, adopt(fn2))),
      dispatch,
      Events,
      // 工具
      Logger,
      ErrorBoundary,
      makeLazy,
      proxyLazy,
      fetchExternal,
      copyToClipboard,
      debounce,
      sleep: sleep3,
      onlyOnce,
      escapeRegExp,
      humanizeKey,
      matchesUrl,
      matchPattern,
      isChromium,
      countIdleMutations
    };
    if (false) {
      api.checkPatches = checkPatchesInPage;
      api.failedFinders = failedFinders;
      api.replacePlugin = replacePlugin;
      trackFinders(api, [
        "find",
        "findAll",
        "findByProps",
        "findByCode",
        "findByDisplayName",
        "findComponentByCode",
        "findExportedComponent",
        "findStore",
        "findModuleId",
        "findModuleFactory",
        "mapMangledModule",
        "findCssClasses",
        "findLazy",
        "findByPropsLazy",
        "findByCodeLazy",
        "findByDisplayNameLazy",
        "findComponentByCodeLazy",
        "findExportedComponentLazy",
        "findStoreLazy",
        "findCssClassesLazy",
        "mapMangledModuleLazy"
      ]);
      api.diag = { key: DIAG_KEY, config: diag, report: diagReport, set: (c3) => {
        W3.localStorage.setItem(DIAG_KEY, JSON.stringify(c3));
        return "已保存,硬刷新后生效";
      }, clear: () => {
        W3.localStorage.removeItem(DIAG_KEY);
        return "已清除,硬刷新后生效";
      } };
      setDiagExtra(() => {
        const rep = patchReport();
        let cacheIds = null;
        try {
          cacheIds = runtime.cache ? Object.keys(runtime.cache) : null;
        } catch {
        }
        return {
          stats: { ...rep.stats, orphaned: rep.orphaned.length },
          plugins: Object.values(plugins).map((p3) => `${p3.name}:${p3.started}`),
          moduleCache: moduleCache.size,
          runtimeCache: cacheIds ? cacheIds.length : null,
          runtimeCacheIds: cacheIds
        };
      });
      if (diagOn) logger29.warn(`诊断开关已打开:${JSON.stringify(diag)}(${DIAG_KEY})`);
    }
    installNamespaces(api);
    setPluginResolver((name) => plugins[name] ?? null);
    setSelfInvoker((t4, fn2, a3) => t4 && plugins[t4.name] === t4 ? runAs(t4.name, () => fn2.apply(t4, a3)) : fn2.apply(t4, a3));
    setPluginDeadCheck((p3) => !["running", "starting", "waiting"].includes(pluginPhase(p3)));
    setSelfTarget("settingsHost", () => getSite().settingsHost ?? null);
    installBridge(W3, api);
    if (GLOBAL_NAME) {
      if (GLOBAL_NAME in W3) logger29.warn(`全局名字 ${GLOBAL_NAME} 已被占用,未挂调试入口`);
      else Object.defineProperty(W3, GLOBAL_NAME, { value: api, writable: false, configurable: true, enumerable: false });
    }
    const syncLoaded = step3("同步读取设置", loadSync);
    step3("注册核心插件", () => addPlugin(settings_default2));
    setSettingsOpener(() => openSettings3());
    setPaletteOpener((name, key) => {
      openSettingsPanel({ tab: "plugins" });
      openPluginSettings(name, key);
    });
    setPatchSummary(() => {
      const r3 = patchReport();
      return r3?.stats ? { ...r3.stats, orphaned: r3.orphaned?.length ?? 0 } : null;
    });
    const sitePlugins = [];
    for (const entry of sites_default) {
      step3(`载入站点 ${entry?.id ?? ""}`, () => {
        const def = materialize(entry.site, api);
        if (!def) return;
        addSite(def);
        for (const pe of entry.plugins || []) {
          const pd = materialize(pe, api);
          if (pd) {
            pd.site = def.id;
            sitePlugins.push(pd);
          }
        }
        for (const pd of def.plugins || []) {
          pd.site ??= def.id;
          sitePlugins.push(pd);
        }
      });
    }
    const site = selectSite();
    step3("站点事件", () => setSiteEvents(site.events));
    step3("站点拦截器", () => setSiteInterceptors(site.interceptors));
    step3("站点别名", () => installAliases(api));
    const genericPlugins = plugins_default.map((e3) => step3("载入通用插件", () => materialize(e3, api))).filter(Boolean);
    for (const def of genericPlugins) {
      def.site ??= "*";
      step3(`注册插件 ${def.name}`, () => addPlugin(def));
    }
    for (const def of sitePlugins) step3(`注册插件 ${def.name}`, () => addPlugin(def));
    step3("菜单命令", installMenuCommands);
    step3("悬浮按钮", installFloating);
    step3("注册界面样式", () => registerStyle("uspp-ask-x-ui", UI_CSS));
    if (typeof site.routeInfo === "function") setRouteParser(site.routeInfo);
    if (site.network) step3("网络旁路", installNetworkHooks);
    if (site.route) step3("路由工具", installRouteWatcher);
    function registerPatchesOnce() {
      if (!syncLoaded) step3("读取启动快照", applyBootSnapshot);
      registerPatches();
    }
    if (site.driver === "turbopack") {
      setChunkPrefix(site.driverOptions?.chunkPath);
      step3("登记补丁", registerPatchesOnce);
      if (diag.noHostPatches) trace("hostPatches.skipped");
      else step3("登记站点设置入口补丁", registerHostPatches);
      if (diag.noTurbopack) trace("turbopack.skipped");
      else {
        step3("安装打包器拦截", installInterceptor);
        step3("监视打包器", () => watchInstrumentation(2e4));
      }
    } else if (site.driver === "webpack") {
      step3("登记补丁", registerPatchesOnce);
      if (diag.noHostPatches) trace("hostPatches.skipped");
      else step3("登记站点设置入口补丁", registerHostPatches);
      if (false) step3("安装打包器拦截", () => installWebpack(site.driverOptions || {}));
    } else if (site.driver) {
      logger29.warn(`不支持的打包器驱动:${site.driver}`);
    }
    logger29.info(`${SCRIPT_NAME} ${VERSION}(${BUILD_TYPE}),脚本 ID ${SCRIPT_ID},当前站点 ${site.id},已注册 ${Object.keys(plugins).length} 个插件`);
    (async () => {
      try {
        await loadAsync();
      } catch (e3) {
        logger29.error("读取设置失败", e3);
      }
      step3("安装卸载保存", installUnloadSave);
      step3("多标签页同步", installCrossTabSync);
      const keepData = step3("清理旧设置", () => cleanStaleSettings());
      if (keepData) step3("清理旧插件数据", () => {
        pruneData(keepData);
      });
      step3("快捷键", installKeybinds);
      if (false) step3("热重载", () => startHotClient(HOT_URL, {
        onPlugin(ev) {
          if (!plugins[ev.name]) {
            notify2({ title: "Hot reload", body: `${ev.name} is new: reinstall the dev build to load it.`, type: "info" });
            return;
          }
          const def = evalPluginChunk(ev.code, api, ev.name);
          if (ev.dev) def.dev = true;
          if (ev.chromium) def.chromiumOnly = true;
          def.site ??= ev.site;
          const r3 = replacePlugin(def);
          trace("hot.replace", ev.name, r3);
          if (r3.reason === "patches") notify2({ title: "Hot reload", body: `${ev.name} has bundler patches: reinstall the dev build and reload.`, type: "warning" });
          else if (!r3.ok) showToast2(`${ev.name} failed to restart: ${r3.error?.message ?? r3.reason}`, ToastType.ERROR);
          else if (r3.started) showToast2(`Reloaded ${ev.name}`, ToastType.SUCCESS);
          else showToast2(`Replaced ${ev.name} (not running: ${r3.phase})`, ToastType.INFO);
        },
        onFull(reason2) {
          notify2({ title: "Dev build rebuilt", body: `Reinstall the dev build and reload the page${reason2 ? ` (${reason2})` : ""}.`, type: "info" });
        }
      }));
      step3("记录插件", recordKnownPlugins);
      step3("强制依赖", enforceDependencies);
      step3("记下启动配置", bootSnapshot);
      if (site.driver === "turbopack" || site.driver === "webpack") step3("核对补丁计划", () => {
        const changed = checkPatchPlan();
        if (!changed.length) return;
        dispatch(Events.RELOAD_NEEDED, { reason: "patches", plugins: changed });
        notify2({ title: "Reload to apply", body: `Settings for ${changed.join(", ")} differ from what this page started with; reload the page to apply them.`, type: "info" });
      });
      step3("启动 Init 插件", () => startAllAt(StartAt.Init));
      const onDom = () => {
        step3("启动 DOMContentLoaded 插件", () => startAllAt(StartAt.DOMContentLoaded));
        if (isSafeMode()) step3("安全模式提示", showSafeModeNotice);
        if (diag.noSiteStart) trace("site.start.skipped");
        else {
          trace("site.start");
          step3("站点启动", () => site.start?.call(site, api));
        }
        waitSiteReady(site, () => onSiteReady(site));
      };
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onDom, { once: true });
      else onDom();
    })();
    function onSiteReady(s3) {
      if (siteReadyDone) return;
      siteReadyDone = true;
      trace("site.ready", s3.id);
      markSiteReady();
      if (s3.driver) step3("扫描模块缓存", rescanRuntimeCache);
      step3("onceReady", () => resolveReady());
      dispatch(Events.SITE_READY, { site: s3.id });
      afterReconcile(() => {
        const failed2 = step3("启动 SiteReady 插件", () => startAllAt(StartAt.SiteReady)) || [];
        if (failed2.length) retryFailed(failed2);
        else setTimeout(() => step3("启动失败汇总", showFailureSummary), 0);
        step3("启动完成", () => markBootHealthy());
      });
      if (s3.driver) {
        logger29.info(`站点已就绪,已加载 ${moduleCache.size} 个模块`);
        setInterval(() => {
          try {
            syncRuntimeCache();
          } catch {
          }
        }, 2e3);
        setTimeout(() => step3("补丁健康报告", () => {
          if (logHealthReport()?.siteChanged) alertSiteChange(s3, "patches");
        }), 5e3);
        if (false) setTimeout(() => step3("查找器报告", () => {
          const bad = failedFinders();
          if (bad.length) logger29.debug(`${bad.length} 个查找器解析为空(站点改版时最先失效):`, bad.map((f3) => f3.finder));
        }), 8e3);
        setTimeout(() => step3("构建指纹", () => checkFingerprint(s3)), 0);
      }
    }
    function registerSiteRuntime(entry) {
      const def = typeof entry === "function" ? entry(api) : entry;
      if (!addSite(def, { runtime: true })) return false;
      const stored = getSiteById(def.id);
      if (!switchTo(stored)) return true;
      logger29.info(`已切换到运行时注册的站点 ${stored.id}`);
      setSiteEvents(stored.events);
      setSiteInterceptors(stored.interceptors);
      installAliases(api);
      if (typeof stored.routeInfo === "function") setRouteParser(stored.routeInfo);
      if (stored.route) installRouteWatcher();
      for (const pd of stored.plugins || []) {
        pd.site ??= stored.id;
        addPlugin(pd, { runtime: true });
      }
      enforceDependencies();
      for (const stage of [StartAt.Init, StartAt.DOMContentLoaded]) startAllAt(stage);
      step3("站点启动", () => stored.start?.call(stored, api));
      siteReadyDone = false;
      waitSiteReady(stored, () => onSiteReady(stored));
      return true;
    }
  }
  try {
    main();
  } catch (e3) {
    console.error(`[${SCRIPT_NAME}] 启动失败`, e3);
  }
})();
