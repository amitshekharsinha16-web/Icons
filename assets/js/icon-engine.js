/*!
 * Ultimate 3D Icon Library - Icon Engine
 * Original vector icon renderer (no third-party icon art).
 * Draws every icon from simple shapes and renders it in 12 material styles.
 * Works in the browser (window.IconEngine) and in Node (require).
 * (c) Amit Shekhar Sinha / Amrit Tech Soft Pvt Ltd - MIT License
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.IconEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------------- colour helpers ---------------- */
  function h2r(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function r2h(r, g, b) {
    return '#' + [r, g, b].map(function (v) {
      v = Math.max(0, Math.min(255, Math.round(v)));
      return (v < 16 ? '0' : '') + v.toString(16);
    }).join('');
  }
  function toHsl(c) {
    var a = h2r(c), r = a[0] / 255, g = a[1] / 255, b = a[2] / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2;
    if (mx !== mn) {
      var d = mx - mn;
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s, l];
  }
  function fromHsl(h, s, l) {
    h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
    var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, r, g, b;
    if (h < 60) { r = c; g = x; b = 0; } else if (h < 120) { r = x; g = c; b = 0; }
    else if (h < 180) { r = 0; g = c; b = x; } else if (h < 240) { r = 0; g = x; b = c; }
    else if (h < 300) { r = x; g = 0; b = c; } else { r = c; g = 0; b = x; }
    return r2h((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }
  function mix(a, b, t) {
    var A = h2r(a), B = h2r(b);
    return r2h(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  }
  function lt(c, t) { return mix(c, '#ffffff', t); }
  function dk(c, t) { return mix(c, '#000000', t); }
  function hue(c, d) { var x = toHsl(c); return fromHsl(x[0] + d, x[1], x[2]); }
  function satF(c, f, dl) { var x = toHsl(c); return fromHsl(x[0], x[1] * f, x[2] + (dl || 0)); }

  /* ---------------- palette ---------------- */
  var K = {
    red: '#F0524A', org: '#FF9A2E', yel: '#FFC83D', grn: '#45BF5F', tea: '#22C2B0', blu: '#3B82F6',
    sky: '#4DB5F7', ind: '#6366F1', pur: '#9B5DE5', pnk: '#F2709C', brn: '#A86B3C', gry: '#8C96A8',
    drk: '#3A4254', wht: '#F3F5F9', crm: '#F6E3C2', skn: '#F5C49C', nav: '#1E3A8A', lgr: '#D5DBE5',
    blk: '#262B36', gld: '#F5B820', lgn: '#B7F0C2', lsk: '#BFE3FF'
  };

  /* ---------------- primitives ---------------- */
  function ex(o, a) { if (a) for (var k in a) o[k] = a[k]; return o; }
  function R(x, y, w, h, r, c, o) { return ex({ k: 'rect', x: x, y: y, w: w, h: h, r: r, c: c }, o); }
  function C(cx, cy, r, c, o) { return ex({ k: 'circle', cx: cx, cy: cy, r: r, c: c }, o); }
  function E(cx, cy, rx, ry, c, o) { return ex({ k: 'ellipse', cx: cx, cy: cy, rx: rx, ry: ry, c: c }, o); }
  function P(d, c, o) { return ex({ k: 'path', d: d, c: c }, o); }
  function T(t, x, y, s, c, o) { return ex({ k: 'text', t: t, x: x, y: y, s: s, c: c }, o); }
  function S(d, c, w, o) { return ex({ k: 'stroke', d: d, c: c, w: w || 4 }, o); }

  function tfAll(list, tf) {
    return list.map(function (p) { p.tf = p.tf ? tf + ' ' + p.tf : tf; return p; });
  }
  function polar(cx, cy, r, a) { return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function f1(n) { return Math.round(n * 100) / 100; }
  function gearPath(cx, cy, ro, ri, n, hole) {
    var st = Math.PI * 2 / n, d = '';
    for (var i = 0; i < n; i++) {
      var a = i * st - Math.PI / 2;
      var p1 = polar(cx, cy, ri, a - 0.30 * st), p2 = polar(cx, cy, ro, a - 0.18 * st),
          p3 = polar(cx, cy, ro, a + 0.18 * st), p4 = polar(cx, cy, ri, a + 0.30 * st),
          p5 = polar(cx, cy, ri, a + 0.70 * st);
      d += (i === 0 ? 'M' : 'L') + f1(p1[0]) + ' ' + f1(p1[1]) + ' L' + f1(p2[0]) + ' ' + f1(p2[1]) +
        ' L' + f1(p3[0]) + ' ' + f1(p3[1]) + ' L' + f1(p4[0]) + ' ' + f1(p4[1]) +
        ' A' + ri + ' ' + ri + ' 0 0 1 ' + f1(p5[0]) + ' ' + f1(p5[1]) + ' ';
    }
    d += 'Z';
    if (hole) d += ' ' + circlePath(cx, cy, hole);
    return d;
  }
  function circlePath(cx, cy, r) {
    return 'M' + (cx - r) + ' ' + cy + ' a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0 a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z';
  }
  function starPath(cx, cy, ro, ri, n, rot) {
    n = n || 5; rot = rot == null ? -Math.PI / 2 : rot;
    var d = '';
    for (var i = 0; i < n * 2; i++) {
      var r = i % 2 ? ri : ro, p = polar(cx, cy, r, rot + i * Math.PI / n);
      d += (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1]) + ' ';
    }
    return d + 'Z';
  }
  function polyPath(cx, cy, r, n, rot) {
    rot = rot == null ? -Math.PI / 2 : rot; var d = '';
    for (var i = 0; i < n; i++) { var p = polar(cx, cy, r, rot + i * 2 * Math.PI / n); d += (i ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1]) + ' '; }
    return d + 'Z';
  }
  function ringPath(cx, cy, ro, ri) { return circlePath(cx, cy, ro) + ' ' + circlePath(cx, cy, ri); }

  /* ---------------- styles (materials) ---------------- */
  var STYLES = {
    realistic: { name: 'Realistic 3D', desc: 'Strong light, deep shadows', grad: 'diag', g: [0.3, 0.24], inner: { a: 0.32, h: 0.6, b: 3, d: 3 }, shadow: { dy: 6, b: 4.5, o: 0.34 }, map: function (c) { return satF(c, 1.06); } },
    soft:      { name: 'Soft 3D', desc: 'Pastel, gentle depth', grad: 'diag', g: [0.12, 0.08], inner: { a: 0.15, h: 0.65, b: 4, d: 2.5 }, shadow: { dy: 5, b: 6, o: 0.18 }, map: function (c) { return mix(c, '#ffffff', 0.3); } },
    isometric: { name: 'Isometric 3D', desc: 'Extruded block depth', grad: 'diag', g: [0.16, 0.1], inner: { a: 0.14, h: 0.5, b: 2.5, d: 2 }, shadow: { dy: 3, b: 3, o: 0.22 }, extrude: 5 },
    glass:     { name: 'Glassmorphism', desc: 'Frosted transparent glass', grad: 'glass', inner: { a: 0, h: 0.7, b: 3, d: 2.5 }, shadow: { dy: 5, b: 5, o: 0.16 } },
    gradient:  { name: 'Gradient 3D', desc: 'Two-tone hue gradients', grad: 'hue', inner: { a: 0.2, h: 0.5, b: 3, d: 2.5 }, shadow: { dy: 4, b: 4, o: 0.25 } },
    clay:      { name: 'Clay 3D', desc: 'Soft clay / plasticine look (default)', grad: 'diag', g: [0.18, 0.13], inner: { a: 0.24, h: 0.55, b: 3, d: 2.6 }, shadow: { dy: 4, b: 3.5, o: 0.26 } },
    glossy:    { name: 'Glossy 3D', desc: 'Shiny glossy highlight band', grad: 'gloss', inner: { a: 0.22, h: 0.75, b: 2.2, d: 2 }, shadow: { dy: 4, b: 3.5, o: 0.28 } },
    minimal:   { name: 'Minimal 3D', desc: 'Flat colour with a subtle 3D depth', grad: 'flat', inner: { a: 0.12, h: 0, b: 1.5, d: 1.5 }, shadow: { dy: 2, b: 1.5, o: 0.16 } },
    colorful:  { name: 'Colorful 3D', desc: 'Extra vibrant colours', grad: 'colorful', inner: { a: 0.22, h: 0.55, b: 3, d: 2.5 }, shadow: { dy: 4, b: 4, o: 0.26 }, map: function (c) { return satF(c, 1.35, 0.02); } },
    corporate: { name: 'Professional Corporate 3D', desc: 'Navy / blue business palette', grad: 'diag', g: [0.16, 0.14], inner: { a: 0.2, h: 0.5, b: 3, d: 2.4 }, shadow: { dy: 4, b: 3.5, o: 0.25 },
      map: function (c) { var x = toHsl(c); if (x[2] > 0.88 || x[2] < 0.2) return c; return fromHsl(214, Math.min(0.78, x[1] * 0.35 + 0.35), Math.max(0.3, Math.min(0.78, x[2]))); } },
    neon:      { name: 'Neon 3D', desc: 'Glowing neon outlines', grad: 'neon', neon: true,
      map: function (c) { var x = toHsl(c); if (x[1] < 0.12) return '#D6E4FF'; return fromHsl(x[0], Math.max(x[1], 0.9), Math.max(0.55, Math.min(0.66, x[2]))); } },
    metallic:  { name: 'Metallic 3D', desc: 'Brushed metal reflections', grad: 'metal', inner: { a: 0.22, h: 0.6, b: 2.5, d: 2 }, shadow: { dy: 4, b: 3.5, o: 0.3 }, map: function (c) { return satF(c, 0.5); } },
    /* ---- normal (non-3D) icons ---- */
    flat:      { name: 'Flat (Normal)', desc: 'Normal flat icon - solid colours, no shadow, no gradient', grad: 'flat', group: 'normal' },
    line:      { name: 'Line (Normal)', desc: 'Normal outline / line icon - coloured strokes, white fill', grad: 'line', line: true, group: 'normal' }
  };
  Object.keys(STYLES).forEach(function (k) { if (!STYLES[k].group) STYLES[k].group = '3d'; });
  var STYLE_KEYS = Object.keys(STYLES);
  var STYLES_3D = STYLE_KEYS.filter(function (k) { return STYLES[k].group === '3d'; });
  var STYLES_NORMAL = STYLE_KEYS.filter(function (k) { return STYLES[k].group === 'normal'; });
  var DEFAULT_STYLE = 'clay';

  /* ---------------- categories ---------------- */
  var CATEGORIES = [
    { id: 'technology', name: 'Technology & Computer', icon: 'cpu' },
    { id: 'business', name: 'Business & Office', icon: 'briefcase' },
    { id: 'education', name: 'Education & School', icon: 'mortarboard' },
    { id: 'development', name: 'Web Development', icon: 'code-slash' },
    { id: 'files', name: 'File & Document', icon: 'file-earmark' },
    { id: 'communication', name: 'Communication', icon: 'chat-dots' },
    { id: 'security', name: 'Security', icon: 'shield-lock' },
    { id: 'transport', name: 'Transport & Vehicles', icon: 'truck' },
    { id: 'medical', name: 'Medical & Healthcare', icon: 'heart-pulse' },
    { id: 'ecommerce', name: 'E-Commerce, Payment & Banking', icon: 'cart3' },
    { id: 'social', name: 'Social & Emoji', icon: 'emoji-smile' },
    { id: 'weather', name: 'Weather', icon: 'cloud-sun' },
    { id: 'nature', name: 'Nature', icon: 'tree' },
    { id: 'food', name: 'Food', icon: 'cup-hot' },
    { id: 'sports', name: 'Sports', icon: 'trophy' },
    { id: 'games', name: 'Games', icon: 'controller' },
    { id: 'music', name: 'Music & Audio', icon: 'music-note-beamed' },
    { id: 'photography', name: 'Photography & Video', icon: 'camera' },
    { id: 'tools', name: 'Tools', icon: 'tools' },
    { id: 'interface', name: 'UI, Settings & Navigation', icon: 'grid' },
    { id: 'media', name: 'Media Controls', icon: 'play-circle' },
    { id: 'os', name: 'Operating Systems', icon: 'pc-display' }
  ];

  /* ---------------- registry ---------------- */
  var ICONS = [], BY_ID = {};
  function define(id, name, cat, tags, draw, extra) {
    if (BY_ID[id]) throw new Error('Duplicate icon id: ' + id);
    var ic = ex({ id: id, name: name, category: cat, tags: tags || [], draw: draw }, extra);
    ICONS.push(ic); BY_ID[id] = ic; return ic;
  }

  /* ---------------- renderer ---------------- */
  var FONT = "Inter, 'Segoe UI', Arial, Helvetica, sans-serif";
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function gradDef(ctx, st, c) {
    var key = st.grad + c;
    if (ctx.cache[key]) return ctx.cache[key];
    var id = ctx.pre + '-g' + (ctx.n++), stops, x2 = 1, y2 = 1, x1 = 0, y1 = 0;
    switch (st.grad) {
      case 'gloss': x2 = 0; stops = [[0, lt(c, 0.5)], [0.46, lt(c, 0.14)], [0.54, c], [1, dk(c, 0.22)]]; break;
      case 'metal': x2 = 0.25; stops = [[0, lt(c, 0.65)], [0.32, dk(c, 0.06)], [0.55, lt(c, 0.4)], [0.8, dk(c, 0.22)], [1, lt(c, 0.12)]]; break;
      case 'hue': stops = [[0, lt(hue(c, -30), 0.14)], [1, dk(hue(c, 34), 0.1)]]; break;
      case 'colorful': stops = [[0, lt(hue(c, -18), 0.22)], [0.5, c], [1, dk(hue(c, 26), 0.1)]]; break;
      case 'glass': x2 = 0.6; stops = [[0, lt(c, 0.4), 0.78], [1, c, 0.42]]; break;
      default: stops = [[0, lt(c, st.g[0])], [0.5, c], [1, dk(c, st.g[1])]];
    }
    var s = '<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' +
      stops.map(function (p) { return '<stop offset="' + p[0] + '" stop-color="' + p[1] + '"' + (p[2] != null ? ' stop-opacity="' + p[2] + '"' : '') + '/>'; }).join('') +
      '</linearGradient>';
    ctx.defs.push(s);
    ctx.cache[key] = id;
    return id;
  }

  function geom(p) {
    switch (p.k) {
      case 'rect': return ['rect', 'x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '"' + (p.r ? ' rx="' + p.r + '"' : '')];
      case 'circle': return ['circle', 'cx="' + p.cx + '" cy="' + p.cy + '" r="' + p.r + '"'];
      case 'ellipse': return ['ellipse', 'cx="' + p.cx + '" cy="' + p.cy + '" rx="' + p.rx + '" ry="' + p.ry + '"'];
      default: return ['path', 'd="' + p.d + '"'];
    }
  }

  function partSvg(p, st, ctx, flatDark) {
    var tf = p.tf ? ' transform="' + p.tf + '"' : '';
    var op = p.op != null ? ' opacity="' + p.op + '"' : '';
    var map = st.map || function (c) { return c; };
    var col = map(p.c);
    if (flatDark) col = dk(col, 0.38);
    if (st.line && !flatDark) {
      var lc = dk(col, 0.18), lw = 3.6;
      if (p.k === 'text') return '<text x="' + p.x + '" y="' + p.y + '" font-size="' + p.s + '" font-family="' + FONT + '" font-weight="' + (p.fw || 800) + '" text-anchor="' + (p.a || 'middle') + '" fill="' + (lt(p.c, 0) === '#ffffff' || toHsl(p.c)[2] > 0.9 ? '#1E2A44' : lc) + '"' + tf + op + '>' + esc(p.t) + '</text>';
      if (p.k === 'stroke') return '<path d="' + p.d + '" fill="none" stroke="' + lc + '" stroke-width="' + p.w + '" stroke-linecap="' + (p.cap || 'round') + '" stroke-linejoin="round"' + (p.dash ? ' stroke-dasharray="' + p.dash + '"' : '') + tf + op + '/>';
      var lg = geom(p), lfr = p.fr ? ' fill-rule="' + p.fr + '"' : '';
      if (p.flat) return '<' + lg[0] + ' ' + lg[1] + ' fill="' + (toHsl(p.c)[2] > 0.9 ? '#1E2A44' : lc) + '"' + lfr + tf + op + '/>';
      return '<' + lg[0] + ' ' + lg[1] + ' fill="#ffffff" stroke="' + lc + '" stroke-width="' + lw + '" stroke-linejoin="round"' + lfr + '' + tf + op + '/>';
    }
    if (p.k === 'text') {
      var tcol = col;
      return '<text x="' + p.x + '" y="' + p.y + '" font-size="' + p.s + '" font-family="' + FONT + '" font-weight="' + (p.fw || 800) +
        '" text-anchor="' + (p.a || 'middle') + '" fill="' + tcol + '"' + (st.neon && !flatDark ? ' filter="url(#' + ctx.pre + '-glow)"' : '') + tf + op + '>' + esc(p.t) + '</text>';
    }
    if (p.k === 'stroke') {
      var sAttr = ' fill="none" stroke-width="' + p.w + '" stroke-linecap="' + (p.cap || 'round') + '" stroke-linejoin="round"' + (p.dash ? ' stroke-dasharray="' + p.dash + '"' : '');
      var stroke = col, filt = '';
      if (!flatDark) {
        if (st.neon) { filt = ' filter="url(#' + ctx.pre + '-glow)"'; }
        else if (p.m && st.grad !== 'flat') { stroke = 'url(#' + gradDef(ctx, st, col) + ')'; if (st.inner) filt = ' filter="url(#' + ctx.pre + '-in)"'; }
      }
      return '<path d="' + p.d + '" stroke="' + stroke + '"' + sAttr + filt + tf + op + '/>';
    }
    var g = geom(p), fr = p.fr ? ' fill-rule="' + p.fr + '"' : '';
    var fill, extra = '', filter = '';
    if (flatDark) fill = col;
    else if (st.neon) {
      fill = col; extra = ' fill-opacity="' + (p.flat ? 0.55 : 0.16) + '" stroke="' + lt(col, 0.15) + '" stroke-width="' + (p.flat ? 1.4 : 2.4) + '" stroke-linejoin="round"';
      filter = ' filter="url(#' + ctx.pre + '-glow)"';
    } else if (p.flat || st.grad === 'flat') {
      fill = col;
      if (!p.flat && st.inner) filter = ' filter="url(#' + ctx.pre + '-in)"';
      if (st.grad === 'glass' && p.flat) extra = ' fill-opacity="0.8"';
    } else {
      fill = 'url(#' + gradDef(ctx, st, col) + ')';
      if (st.grad === 'glass') extra = ' stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.3"';
      if (st.inner) filter = ' filter="url(#' + ctx.pre + '-in)"';
    }
    return '<' + g[0] + ' ' + g[1] + ' fill="' + fill + '"' + fr + extra + filter + tf + op + '/>';
  }

  function filters(st, pre) {
    var f = '';
    if (st.inner) {
      var i = st.inner;
      f += '<filter id="' + pre + '-in" filterUnits="userSpaceOnUse" x="-64" y="-64" width="256" height="256" color-interpolation-filters="sRGB">' +
        '<feFlood flood-color="#000" flood-opacity="' + i.a + '"/><feComposite in2="SourceAlpha" operator="out"/>' +
        '<feGaussianBlur stdDeviation="' + i.b + '"/><feOffset dx="' + (-i.d) + '" dy="' + f1(-i.d * 1.3) + '" result="sh"/>' +
        '<feFlood flood-color="#fff" flood-opacity="' + i.h + '"/><feComposite in2="SourceAlpha" operator="out"/>' +
        '<feGaussianBlur stdDeviation="' + i.b + '"/><feOffset dx="' + i.d + '" dy="' + f1(i.d * 1.3) + '" result="hl"/>' +
        '<feComposite in="sh" in2="SourceAlpha" operator="in" result="sh2"/>' +
        '<feComposite in="hl" in2="SourceAlpha" operator="in" result="hl2"/>' +
        '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh2"/><feMergeNode in="hl2"/></feMerge></filter>';
    }
    if (st.shadow) {
      var s = st.shadow;
      f += '<filter id="' + pre + '-ds" filterUnits="userSpaceOnUse" x="-16" y="-16" width="160" height="160" color-interpolation-filters="sRGB">' +
        '<feDropShadow dx="0" dy="' + s.dy + '" stdDeviation="' + s.b + '" flood-color="#0B1530" flood-opacity="' + s.o + '"/></filter>';
    }
    if (st.neon) {
      f += '<filter id="' + pre + '-glow" filterUnits="userSpaceOnUse" x="-64" y="-64" width="256" height="256" color-interpolation-filters="sRGB">' +
        '<feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
    }
    return f;
  }

  /**
   * render(id|icon, style, opts) -> SVG string
   * opts: { size: px (width/height attrs), uid: extra id suffix for inline use, title: bool }
   */
  function render(icon, styleKey, opts) {
    opts = opts || {};
    if (typeof icon === 'string') icon = BY_ID[icon];
    if (!icon) return '';
    styleKey = STYLES[styleKey] ? styleKey : DEFAULT_STYLE;
    var st = STYLES[styleKey];
    var pre = ('u3d-' + icon.id + '-' + styleKey + (opts.uid ? '-' + opts.uid : '')).replace(/[^a-zA-Z0-9_-]/g, '');
    var ctx = { defs: [], cache: {}, n: 0, pre: pre };
    var parts = icon.draw();
    var body = parts.map(function (p) { return partSvg(p, st, ctx); }).join('');
    var inner;
    if (st.extrude) {
      var ext = parts.map(function (p) { return partSvg(p, st, ctx, true); }).join('');
      ctx.defs.push('<g id="' + pre + '-ext">' + ext + '</g>');
      var uses = '';
      for (var i = st.extrude; i >= 1; i--) uses += '<use href="#' + pre + '-ext" xlink:href="#' + pre + '-ext" x="' + (i * 0.9) + '" y="' + (i * 1.1) + '"/>';
      inner = '<g transform="translate(-2.2 -2.7)">' + uses + body + '</g>';
    } else inner = body;
    var size = opts.size ? ' width="' + opts.size + '" height="' + opts.size + '"' : '';
    var g = st.shadow ? '<g filter="url(#' + pre + '-ds)">' + inner + '</g>' : inner;
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 128 128"' + size + '>' +
      (opts.title === false ? '' : '<title>' + esc(icon.name) + '</title>') +
      '<defs>' + filters(st, pre) + ctx.defs.join('') + '</defs>' + g + '</svg>';
  }

  return {
    version: '1.1.0',
    K: K, STYLES: STYLES, STYLE_KEYS: STYLE_KEYS, STYLES_3D: STYLES_3D, STYLES_NORMAL: STYLES_NORMAL, DEFAULT_STYLE: DEFAULT_STYLE, CATEGORIES: CATEGORIES,
    ICONS: ICONS, get: function (id) { return BY_ID[id]; }, define: define, render: render,
    shapes: { R: R, C: C, E: E, P: P, T: T, S: S, tfAll: tfAll, gearPath: gearPath, circlePath: circlePath, starPath: starPath, polyPath: polyPath, ringPath: ringPath },
    color: { mix: mix, lt: lt, dk: dk, hue: hue }
  };
});
