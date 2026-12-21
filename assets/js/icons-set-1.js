/*! Ultimate 3D Icon Library - icon designs part 1 (technology, business, education, development, files)
 * All designs are original vector drawings. (c) Amit Shekhar Sinha / Amrit Tech Soft Pvt Ltd - MIT */
(function (E) {
  'use strict';
  var s = E.shapes, K = E.K, R = s.R, C = s.C, El = s.E, P = s.P, T = s.T, S = s.S, tfAll = s.tfAll;
  var I = E.define;

  /* ---------- shared helpers (also used by part 2) ---------- */
  var H = E.h = {};
  H.CLOUD = 'M36 92 a24 24 0 0 1 -2 -48 a30 30 0 0 1 57 -8 a22 22 0 0 1 4 56 z';
  H.HEART = 'M64 108 C24 82 10 62 14 42 C18 22 44 14 64 34 C84 14 110 22 114 42 C118 62 104 82 64 108Z';
  H.PAGE = 'M30 10 h46 l26 26 v74 q0 8 -8 8 h-64 q-8 0 -8 -8 v-92 q0 -8 8 -8z';
  H.FOLD = 'M76 10 v18 q0 8 8 8 h18z';
  H.person = function (body, o) {
    o = o || {};
    var a = [
      P('M22 120 C22 90 40 78 64 78 C88 78 106 90 106 120 Z', body),
      C(64, 46, 24, o.skin || K.skn),
      P('M40 44 a24 24 0 0 1 48 0 q-8 -10 -24 -10 q-16 0 -24 10z', o.hair || K.brn)
    ];
    return o.tf ? tfAll(a, o.tf) : a;
  };
  H.doc = function (label, c, tc) {
    return [
      P(H.PAGE, K.wht), P(H.FOLD, K.lgr),
      R(34, 30, 30, 5, 2.5, K.lgr, { flat: 1 }), R(34, 40, 46, 5, 2.5, K.lgr, { flat: 1 }),
      R(34, 100, 58, 5, 2.5, K.lgr, { flat: 1 }),
      R(12, 56, 80, 34, 9, c), T(label, 52, 80, label.length > 3 ? 16 : 20, tc || '#fff')
    ];
  };
  H.badge = function (c, label, size, sym, tc) {
    var a = [R(14, 14, 100, 100, 26, c)];
    if (sym) a.push(T(sym, 64, 52, 20, tc || '#fff', { op: 0.85 }));
    a.push(T(label, 64, sym ? 92 : 64 + size * 0.36, size, tc || '#fff'));
    return a;
  };
  H.pencil = function (tf) {
    return tfAll([
      R(-8, -52, 16, 12, 3, K.pnk), R(-8, -42, 16, 6, 0, K.gry), R(-8, -37, 16, 59, 2, K.yel),
      P('M-8 22 h16 l-8 18z', K.crm), P('M-3.2 31 h6.4 l-3.2 9z', K.drk)
    ], tf);
  };
  H.tray = function (c) { return P('M14 76 v24 q0 10 10 10 h80 q10 0 10 -10 v-24 h-14 v20 h-72 v-20z', c); };
  H.cylinder = function (body, top, line) {
    return [P('M26 30 v68 a38 12 0 0 0 76 0 v-68z', body), El(64, 30, 38, 12, top),
      S('M26 53 a38 12 0 0 0 76 0', line, 3, { op: 0.9 }), S('M26 76 a38 12 0 0 0 76 0', line, 3, { op: 0.9 })];
  };
  H.globe = function (cx, cy, r, c, line) {
    return [C(cx, cy, r, c),
      S('M' + (cx - r) + ' ' + cy + ' h' + (2 * r), line, 2.6),
      S('M' + cx + ' ' + (cy - r) + ' a' + (r * 0.45) + ' ' + r + ' 0 0 0 0 ' + (2 * r) + ' a' + (r * 0.45) + ' ' + r + ' 0 0 0 0 ' + (-2 * r), line, 2.6),
      S('M' + (cx - r * 0.85) + ' ' + (cy - r * 0.5) + ' q' + (r * 0.85) + ' ' + (r * 0.3) + ' ' + (r * 1.7) + ' 0', line, 2.6),
      S('M' + (cx - r * 0.85) + ' ' + (cy + r * 0.5) + ' q' + (r * 0.85) + ' ' + (-r * 0.3) + ' ' + (r * 1.7) + ' 0', line, 2.6)];
  };

  /* ================= TECHNOLOGY ================= */
  I('computer', 'Computer', 'technology', ['pc', 'system', 'tower', 'workstation', 'hardware'], function () {
    return [R(84, 22, 32, 88, 8, K.lgr), R(90, 32, 20, 4, 2, K.gry, { flat: 1 }), R(90, 40, 20, 4, 2, K.gry, { flat: 1 }), C(100, 96, 5, K.blu),
      R(8, 30, 72, 54, 8, K.drk), R(14, 36, 60, 42, 4, K.sky), P('M14 70 L50 36 h12 L26 78 h-8 q-4 0 -4 -4z', K.wht, { flat: 1, op: 0.25 }),
      R(38, 84, 12, 12, 0, K.gry), R(24, 94, 40, 9, 4.5, K.lgr)];
  });
  I('laptop', 'Laptop', 'technology', ['notebook', 'computer', 'portable'], function () {
    return [R(22, 18, 84, 60, 8, K.drk), R(28, 24, 72, 48, 4, K.sky), P('M28 64 L68 24 h14 L40 72 h-8 q-4 0 -4 -4z', K.wht, { flat: 1, op: 0.22 }),
      P('M8 80 h112 l-6 16 q-2 5 -7 5 h-86 q-5 0 -7 -5z', K.lgr), R(52, 80, 24, 5, 2.5, K.gry, { flat: 1 })];
  });
  I('desktop', 'Desktop Setup', 'technology', ['desktop', 'workstation', 'monitor', 'keyboard', 'mouse', 'office pc'], function () {
    var a = [R(16, 10, 96, 62, 9, K.drk), R(22, 16, 84, 50, 5, K.blu),
      R(28, 22, 30, 16, 3, K.wht, { flat: 1, op: 0.8 }), R(62, 22, 38, 6, 3, K.wht, { flat: 1, op: 0.6 }), R(62, 32, 28, 6, 3, K.wht, { flat: 1, op: 0.6 }),
      R(28, 44, 72, 16, 3, K.wht, { flat: 1, op: 0.35 }), R(58, 72, 12, 10, 0, K.gry), R(44, 80, 40, 7, 3.5, K.lgr),
      R(10, 93, 80, 22, 6, K.lgr)];
    for (var i = 0; i < 7; i++) a.push(R(16 + i * 10.4, 98, 8, 5, 1.5, K.gry, { flat: 1 }));
    a.push(R(30, 106, 40, 4, 2, K.gry, { flat: 1 }), El(106, 103, 10, 13, K.wht), S('M106 92 v7', K.gry, 2));
    return a;
  });
  I('monitor', 'Monitor', 'technology', ['screen', 'display', 'lcd', 'led'], function () {
    return [R(12, 18, 104, 72, 10, K.drk), R(19, 25, 90, 58, 5, K.sky), P('M19 74 L66 25 h18 L36 83 h-12 q-5 0 -5 -5z', K.wht, { flat: 1, op: 0.22 }),
      R(56, 90, 16, 12, 0, K.gry), R(36, 100, 56, 10, 5, K.lgr)];
  });
  I('keyboard', 'Keyboard', 'technology', ['keys', 'typing', 'input', 'hardware'], function () {
    var a = [R(8, 36, 112, 58, 12, K.lgr)];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 8; c++) a.push(R(16 + c * 12.4, 44 + r * 12, 9.5, 9, 2.5, K.wht));
    a.push(R(36, 80, 56, 8, 3, K.wht));
    return a;
  });
  I('mouse', 'Mouse', 'technology', ['click', 'pointer', 'input', 'hardware'], function () {
    return [S('M64 28 q0 -14 16 -16 q14 -2 22 -6', K.drk, 3), El(64, 72, 32, 44, K.lgr), S('M64 28 v34', K.gry, 2.5), R(59, 38, 10, 18, 5, K.blu)];
  });
  I('cpu', 'CPU Processor', 'technology', ['processor', 'chip', 'microchip', 'hardware', 'cpu'], function () {
    var a = [], pos = [40, 52, 64, 76, 88];
    pos.forEach(function (p) {
      a.push(R(p - 2.5, 14, 5, 16, 2.5, K.yel), R(p - 2.5, 98, 5, 16, 2.5, K.yel), R(14, p - 2.5, 16, 5, 2.5, K.yel), R(98, p - 2.5, 16, 5, 2.5, K.yel));
    });
    a.push(R(28, 28, 72, 72, 10, K.drk), R(42, 42, 44, 44, 6, K.blu), T('CPU', 64, 69, 13, '#fff'));
    return a;
  });
  I('server', 'Server', 'technology', ['rack', 'hosting', 'data center', 'network'], function () {
    var a = [];
    for (var i = 0; i < 3; i++) {
      var y = 14 + i * 34;
      a.push(R(18, y, 92, 28, 7, K.drk), C(32, y + 14, 4.5, K.grn), C(45, y + 14, 4.5, i === 1 ? K.yel : K.grn),
        R(58, y + 9, 40, 4, 2, K.gry, { flat: 1 }), R(58, y + 16, 40, 4, 2, K.gry, { flat: 1 }));
    }
    return a;
  });
  I('database', 'Database', 'technology', ['db', 'storage', 'data', 'sql', 'records'], function () {
    return H.cylinder(K.blu, K.sky, K.lsk);
  });
  I('cloud-computing', 'Cloud Computing', 'technology', ['cloud', 'network', 'saas', 'online'], function () {
    return [S('M44 80 v18', K.gry, 4), S('M64 80 v18', K.gry, 4), S('M84 80 v18', K.gry, 4),
      R(34, 96, 20, 16, 4, K.drk), R(54, 96, 20, 16, 4, K.drk), R(74, 96, 20, 16, 4, K.drk),
      P(H.CLOUD, K.blu, { tf: 'translate(8 -2) scale(.875)' })];
  });
  I('artificial-intelligence', 'Artificial Intelligence', 'technology', ['ai', 'machine learning', 'ml', 'neural', 'smart'], function () {
    return [S('M64 28 v-12', K.pur, 4), S('M64 100 v12', K.pur, 4), S('M28 64 h-12', K.pur, 4), S('M100 64 h12', K.pur, 4),
      S('M44 28 v-10 h-10', K.pur, 3), S('M84 100 v10 h10', K.pur, 3),
      C(64, 14, 6, K.pnk), C(64, 114, 6, K.pnk), C(14, 64, 6, K.pnk), C(114, 64, 6, K.pnk), C(31, 18, 5, K.sky), C(97, 110, 5, K.sky),
      R(28, 28, 72, 72, 18, K.pur), T('AI', 64, 76, 32, '#fff')];
  });
  I('robot', 'Robot', 'technology', ['robotics', 'bot', 'automation', 'android'], function () {
    return [R(34, 102, 60, 20, 8, K.blu), R(56, 94, 16, 10, 2, K.gry), R(14, 54, 12, 24, 5, K.gry), R(102, 54, 12, 24, 5, K.gry),
      S('M64 36 v-14', K.gry, 4), C(64, 18, 7, K.red), R(24, 36, 80, 60, 18, K.lgr),
      C(48, 62, 10, K.sky), C(80, 62, 10, K.sky), C(48, 62, 4, K.drk, { flat: 1 }), C(80, 62, 4, K.drk, { flat: 1 }),
      R(48, 80, 32, 6, 3, K.drk, { flat: 1 })];
  });
  I('programming', 'Programming', 'technology', ['code', 'developer', 'editor', 'source'], function () {
    return [R(10, 18, 108, 92, 12, '#2B3245'), C(26, 32, 4.5, K.red), C(40, 32, 4.5, K.yel), C(54, 32, 4.5, K.grn),
      T('</>', 64, 88, 38, K.sky)];
  });
  I('coding-terminal', 'Coding Terminal', 'technology', ['coding', 'terminal', 'console', 'command line', 'shell', 'cmd'], function () {
    return [R(10, 20, 108, 88, 12, K.blk), C(24, 33, 4, K.red), C(36, 33, 4, K.yel), C(48, 33, 4, K.grn),
      T('>_', 22, 76, 30, K.grn, { a: 'start' }), R(22, 88, 60, 5, 2.5, K.gry, { flat: 1, op: 0.7 }), R(22, 97, 40, 5, 2.5, K.gry, { flat: 1, op: 0.7 })];
  });
  I('software-development', 'Software Development', 'technology', ['software', 'development', 'gear', 'build', 'sdlc'], function () {
    return [P(s.gearPath(64, 64, 52, 42, 10), K.blu), C(64, 64, 27, K.wht), T('{ }', 64, 73, 26, K.blu)];
  });
  I('smartphone', 'Smartphone', 'technology', ['mobile', 'phone', 'android', 'iphone', 'device'], function () {
    var a = [R(36, 8, 56, 112, 13, K.drk), R(41, 18, 46, 88, 6, K.sky)];
    [47, 59, 71].forEach(function (x) { [26, 40].forEach(function (y) { a.push(R(x, y, 10, 10, 3, K.wht, { flat: 1, op: 0.8 })); }); });
    a.push(R(56, 111, 16, 3.5, 1.75, K.gry, { flat: 1 }), R(56, 12, 16, 3, 1.5, K.gry, { flat: 1 }));
    return a;
  });
  I('tablet', 'Tablet', 'technology', ['ipad', 'tab', 'device', 'touch'], function () {
    var a = [R(14, 20, 100, 88, 11, K.drk), R(21, 27, 86, 74, 5, '#7C9BFF')];
    for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) a.push(R(30 + c * 18, 36 + r * 20, 12, 12, 3, K.wht, { flat: 1, op: 0.85 }));
    a.push(R(30, 84, 68, 8, 4, K.wht, { flat: 1, op: 0.4 }), C(64, 23.5, 1.6, K.gry, { flat: 1 }));
    return a;
  });
  I('printer', 'Printer', 'technology', ['print', 'paper', 'office', 'hardware'], function () {
    return [R(34, 14, 60, 36, 3, K.wht), R(14, 44, 100, 46, 10, K.lgr), R(26, 40, 76, 12, 5, K.gry), C(100, 58, 4, K.grn),
      R(24, 72, 80, 7, 3.5, K.drk, { flat: 1 }), R(34, 76, 60, 40, 3, K.wht),
      R(42, 86, 44, 4, 2, K.lgr, { flat: 1 }), R(42, 94, 34, 4, 2, K.lgr, { flat: 1 }), R(42, 102, 40, 4, 2, K.lgr, { flat: 1 })];
  });
  I('wifi-router', 'Wi-Fi Router', 'technology', ['router', 'modem', 'internet', 'wifi', 'network'], function () {
    return [R(28, 24, 6, 50, 3, K.gry), R(94, 24, 6, 50, 3, K.gry), S('M50 42 a20 20 0 0 1 28 0', K.blu, 5), S('M42 32 a32 32 0 0 1 44 0', K.blu, 5),
      R(14, 66, 100, 36, 11, K.drk), C(30, 84, 4, K.grn), C(44, 84, 4, K.grn), C(58, 84, 4, K.yel), C(72, 84, 4, K.grn), R(84, 81, 18, 6, 3, K.gry, { flat: 1 })];
  });
  I('usb-drive', 'USB Drive', 'technology', ['pendrive', 'usb', 'flash drive', 'storage'], function () {
    return [R(50, 10, 28, 32, 4, K.lgr), R(56, 18, 6, 8, 1.5, K.gry, { flat: 1 }), R(66, 18, 6, 8, 1.5, K.gry, { flat: 1 }),
      R(40, 38, 48, 80, 14, K.blu), R(52, 56, 24, 36, 6, K.wht, { op: 0.9 }), C(64, 104, 3.5, K.grn)];
  });
  I('hard-disk', 'Hard Disk', 'technology', ['hdd', 'disk', 'drive', 'storage'], function () {
    return [R(16, 14, 96, 100, 12, K.gry), C(64, 56, 32, K.lgr), C(64, 56, 9, K.gry), S('M98 100 L70 64', K.drk, 7), C(98, 100, 7, K.drk),
      C(26, 24, 3, K.drk, { flat: 1 }), C(102, 24, 3, K.drk, { flat: 1 }), C(26, 104, 3, K.drk, { flat: 1 }), C(102, 104, 3, K.drk, { flat: 1 })];
  });

  /* ================= BUSINESS ================= */
  I('office-building', 'Office Building', 'business', ['office', 'company', 'corporate', 'headquarters', 'building'], function () {
    var a = [R(82, 48, 32, 68, 5, '#7DB9F5'), R(26, 18, 56, 98, 6, K.blu)];
    [34, 48, 62].forEach(function (x) { [28, 42, 56, 70].forEach(function (y) { a.push(R(x, y, 10, 9, 2, K.lsk, { flat: 1 })); }); });
    [88, 100].forEach(function (x) { [58, 72, 86].forEach(function (y) { a.push(R(x, y, 8, 8, 2, K.wht, { flat: 1, op: 0.85 })); }); });
    a.push(R(46, 92, 16, 24, 3, K.drk), R(14, 112, 104, 6, 3, K.gry));
    return a;
  });
  I('employee', 'Employee', 'business', ['staff', 'worker', 'person', 'user', 'team member'], function () {
    return H.person(K.blu).concat([P('M52 79 L64 96 L76 79z', K.wht), P('M61 86 h6 l3 22 l-6 7 l-6 -7z', K.red)]);
  });
  I('manager', 'Manager', 'business', ['boss', 'admin', 'leader', 'executive', 'head'], function () {
    return H.person(K.drk, { hair: K.blk }).concat([P('M52 79 L64 96 L76 79z', K.wht), P('M61 86 h6 l3 22 l-6 7 l-6 -7z', K.blu),
      P(s.starPath(100, 24, 17, 7.5), K.yel)]);
  });
  I('hr', 'HR (Human Resources)', 'business', ['human resources', 'people', 'team', 'staff', 'recruitment'], function () {
    return H.person(K.pur, { hair: K.drk, tf: 'translate(-22 18) scale(.78)' })
      .concat(H.person(K.tea, { tf: 'translate(36 18) scale(.78)' }))
      .concat([P(H.HEART, K.red, { tf: 'translate(48 0) scale(.26)' })]);
  });
  I('finance', 'Finance', 'business', ['money', 'growth', 'chart', 'profit', 'investment', 'rupee'], function () {
    return [R(16, 72, 20, 40, 4, K.sky), R(42, 56, 20, 56, 4, K.blu), R(68, 40, 20, 72, 4, K.ind),
      S('M14 58 L40 36 L58 48 L96 20', K.grn, 7), P('M84 12 h22 v22z', K.grn),
      C(100, 92, 20, K.yel), C(100, 92, 14, K.gld), T('₹', 100, 99.5, 19, '#9A6412')];
  });
  I('accounting', 'Accounting Calculator', 'business', ['calculator', 'accounts', 'maths', 'calculation', 'tally'], function () {
    var a = [R(26, 10, 76, 108, 14, K.drk), R(34, 20, 60, 24, 5, K.lgn), T('1250', 88, 39, 15, K.drk, { a: 'end' })];
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) a.push(R(34 + c * 16, 52 + r * 15.5, 12, 11, 3, c === 3 ? K.org : K.lgr));
    return a;
  });
  I('gst', 'GST Bill', 'business', ['gst', 'tax', 'receipt', 'india', 'invoice', 'percent'], function () {
    return [P('M28 10 h72 v104 l-9 -6 l-9 6 l-9 -6 l-9 6 l-9 -6 l-9 6 l-9 -6 l-9 6z', K.wht),
      R(36, 20, 56, 24, 6, K.org), T('GST', 64, 38, 17, '#fff'),
      R(36, 54, 56, 5, 2.5, K.lgr, { flat: 1 }), R(36, 64, 40, 5, 2.5, K.lgr, { flat: 1 }), R(36, 74, 48, 5, 2.5, K.lgr, { flat: 1 }),
      C(86, 94, 14, K.grn), T('%', 86, 100, 16, '#fff')];
  });
  I('invoice', 'Invoice', 'business', ['bill', 'receipt', 'payment', 'document', 'sales'], function () {
    return [P(H.PAGE, K.wht), P(H.FOLD, K.lgr), R(34, 24, 36, 9, 4.5, K.blu),
      R(34, 46, 58, 4, 2, K.lgr, { flat: 1 }), R(34, 56, 58, 4, 2, K.lgr, { flat: 1 }), R(34, 66, 58, 4, 2, K.lgr, { flat: 1 }), R(34, 76, 58, 4, 2, K.lgr, { flat: 1 }),
      R(52, 90, 42, 16, 6, K.grn), T('₹', 73, 103, 15, '#fff')];
  });
  I('billing', 'Billing Machine', 'business', ['billing', 'pos', 'cash register', 'counter', 'receipt'], function () {
    return [R(40, 10, 48, 56, 3, K.wht), R(46, 20, 36, 4, 2, K.lgr, { flat: 1 }), R(46, 28, 28, 4, 2, K.lgr, { flat: 1 }), R(46, 36, 32, 4, 2, K.lgr, { flat: 1 }),
      R(14, 54, 100, 54, 12, K.drk), R(24, 64, 46, 18, 4, K.lgn),
      R(24, 88, 12, 10, 3, K.lgr), R(40, 88, 12, 10, 3, K.lgr), R(56, 88, 12, 10, 3, K.lgr), R(78, 64, 26, 34, 6, K.org),
      R(18, 106, 92, 12, 4, K.gry)];
  });
  I('payroll', 'Payroll / Salary', 'business', ['salary', 'payroll', 'wages', 'envelope', 'pay'], function () {
    return [R(26, 18, 76, 44, 5, K.grn), C(64, 40, 10, '#7ED895', { flat: 1 }), R(14, 42, 100, 68, 10, '#F2B45A'),
      P('M14 54 L64 84 L114 54 v-2 q0 -10 -10 -10 h-80 q-10 0 -10 10z', '#E09A3A'), C(96, 96, 18, K.yel), T('₹', 96, 103, 19, '#9A6412')];
  });
  I('meeting', 'Meeting', 'business', ['conference', 'team', 'discussion', 'boardroom'], function () {
    var a = [];
    [[30, K.blu], [64, K.red], [98, K.grn]].forEach(function (p) {
      a.push(P('M' + (p[0] - 18) + ' 86 q0 -24 18 -24 q18 0 18 24z', p[1]), C(p[0], 48, 11, K.skn));
    });
    a.push(R(30, 98, 6, 18, 2, '#7A4A2A'), R(92, 98, 6, 18, 2, '#7A4A2A'), El(64, 90, 54, 16, K.brn));
    return a;
  });
  I('documents', 'Documents', 'business', ['papers', 'files', 'docs', 'records'], function () {
    return [R(42, 12, 60, 80, 6, K.lgr, { tf: 'rotate(10 72 52)' }), R(32, 18, 60, 82, 6, '#E4E9F1', { tf: 'rotate(-5 62 58)' }),
      R(26, 28, 62, 86, 6, K.wht), R(48, 22, 18, 12, 3, K.gry),
      R(36, 46, 42, 5, 2.5, K.lgr, { flat: 1 }), R(36, 58, 36, 5, 2.5, K.lgr, { flat: 1 }), R(36, 70, 42, 5, 2.5, K.lgr, { flat: 1 }), R(36, 82, 28, 5, 2.5, K.lgr, { flat: 1 }),
      R(36, 94, 22, 10, 3, K.blu)];
  });
  I('briefcase', 'Briefcase', 'business', ['bag', 'business', 'job', 'work', 'portfolio'], function () {
    return [S('M46 34 v-10 q0 -6 6 -6 h24 q6 0 6 6 v10', K.drk, 7), R(10, 32, 108, 80, 13, K.brn), R(10, 64, 108, 7, 0, '#8A5530', { flat: 1 }), R(54, 56, 20, 22, 5, K.yel)];
  });
  I('presentation', 'Presentation', 'business', ['board', 'slides', 'report', 'training', 'chart'], function () {
    return [S('M40 84 L28 116', K.drk, 6), S('M88 84 L100 116', K.drk, 6), S('M64 84 v26', K.drk, 6), R(58, 6, 12, 10, 3, K.drk),
      R(8, 14, 112, 74, 8, K.gry), R(14, 20, 100, 62, 4, K.wht),
      R(26, 58, 12, 16, 2, K.blu), R(44, 46, 12, 28, 2, K.sky), R(62, 36, 12, 38, 2, K.ind),
      C(94, 52, 14, K.org), P('M94 52 v-14 a14 14 0 0 1 13 9z', K.yel)];
  });
  I('pie-chart', 'Pie Chart', 'business', ['chart', 'analytics', 'report', 'statistics', 'graph'], function () {
    return [C(58, 68, 46, K.blu), P('M58 68 L12 68 A46 46 0 0 1 28 33 Z', K.yel), P('M58 68 L58 22 A46 46 0 0 1 103 58 Z', K.org, { tf: 'translate(8 -8)' })];
  });
  I('growth-chart', 'Growth Chart', 'business', ['line chart', 'growth', 'trend', 'analytics', 'sales'], function () {
    return [R(10, 14, 108, 100, 14, K.wht), S('M24 28 v72 h82', K.lgr, 4), P('M26 92 L46 66 L66 76 L98 38 V98 H26Z', K.grn, { flat: 1, op: 0.18 }),
      S('M26 92 L46 66 L66 76 L96 40', K.grn, 7), P('M86 32 h18 v18z', K.grn), C(46, 66, 5, K.wht, { flat: 1 }), C(66, 76, 5, K.wht, { flat: 1 })];
  });
  I('target', 'Target', 'business', ['goal', 'aim', 'objective', 'focus', 'bullseye'], function () {
    return [C(58, 70, 44, K.red), C(58, 70, 34, K.wht), C(58, 70, 24, K.red), C(58, 70, 13, K.wht), C(58, 70, 5, K.red),
      S('M58 70 L104 24', K.drk, 5), P('M102 26 L100 10 L108 18 L118 20 L110 28z', K.blu)];
  });
  I('idea', 'Idea Bulb', 'business', ['idea', 'bulb', 'light', 'creative', 'innovation', 'tips'], function () {
    return [P('M64 12 a34 34 0 0 1 20 61 q-6 6 -6 14 v5 h-28 v-5 q0 -8 -6 -14 a34 34 0 0 1 20 -61z', K.yel),
      El(50, 38, 6, 11, K.wht, { flat: 1, op: 0.55, tf: 'rotate(30 50 38)' }), S('M56 78 l4 -10 l4 8 l4 -8 l4 10', K.org, 3),
      R(48, 92, 32, 9, 4.5, K.gry), R(50, 103, 28, 9, 4.5, '#727D90'), R(56, 112, 16, 6, 3, K.drk)];
  });
  I('id-card', 'ID Card', 'business', ['identity', 'badge', 'employee card', 'pass'], function () {
    return [R(12, 24, 104, 82, 12, K.wht), P('M12 36 q0 -12 12 -12 h80 q12 0 12 12 v6 h-104z', K.blu), R(54, 14, 20, 16, 4, K.gry),
      R(24, 52, 30, 40, 5, K.lsk), C(39, 66, 7, K.blu, { flat: 1 }), P('M28 92 q0 -14 11 -14 q11 0 11 14z', K.blu, { flat: 1 }),
      R(62, 56, 42, 6, 3, K.lgr, { flat: 1 }), R(62, 68, 34, 6, 3, K.lgr, { flat: 1 }), R(62, 80, 40, 6, 3, K.lgr, { flat: 1 })];
  });

  /* ================= EDUCATION ================= */
  I('school', 'School', 'education', ['school', 'building', 'education', 'campus'], function () {
    return [S('M64 22 v-14', K.drk, 3), P('M64 8 h18 l-5 5 l5 5 h-18z', K.grn), R(22, 52, 84, 62, 4, K.red), P('M12 58 L64 20 L116 58z', K.org),
      C(64, 44, 8, K.wht), S('M64 44 v-5 M64 44 h4', K.drk, 1.8),
      R(30, 66, 16, 14, 3, K.lsk), R(82, 66, 16, 14, 3, K.lsk), R(52, 82, 24, 32, 4, K.brn), R(16, 112, 96, 6, 3, K.gry)];
  });
  I('college', 'College', 'education', ['college', 'institute', 'campus', 'building', 'mahavidyalaya'], function () {
    var a = [R(14, 40, 100, 74, 5, '#5B8DEF'), R(40, 18, 48, 26, 5, K.ind), C(64, 31, 8, K.wht), S('M64 31 v-5 M64 31 h4', K.drk, 1.8)];
    [22, 38, 78, 94].forEach(function (x) { [52, 72].forEach(function (y) { a.push(R(x, y, 12, 12, 2, K.lsk, { flat: 1 })); }); });
    a.push(R(50, 78, 28, 32, 4, K.drk), R(42, 108, 44, 8, 2, K.gry));
    return a;
  });
  I('university', 'University', 'education', ['university', 'campus', 'higher education', 'dome'], function () {
    var a = [S('M64 22 v-12', K.drk, 3), C(64, 9, 4, K.yel), P('M36 50 a28 28 0 0 1 56 0z', K.blu), R(14, 50, 100, 10, 3, K.crm)];
    for (var i = 0; i < 6; i++) a.push(R(19 + i * 17, 62, 9, 40, 2, K.wht));
    a.push(R(12, 102, 104, 8, 2, '#E9D3A8'), R(8, 110, 112, 8, 3, '#D8C29A'));
    return a;
  });
  I('student', 'Student', 'education', ['student', 'pupil', 'learner', 'kid', 'child'], function () {
    return H.person(K.sky, { hair: K.drk }).concat([S('M46 82 L50 104', K.org, 4), S('M82 82 L78 104', K.org, 4), R(42, 92, 44, 26, 4, K.red), R(46, 92, 36, 4, 1, K.wht, { flat: 1 })]);
  });
  I('teacher', 'Teacher', 'education', ['teacher', 'tutor', 'faculty', 'professor', 'class'], function () {
    return [R(8, 12, 84, 60, 6, K.brn), R(13, 17, 74, 50, 4, '#2F855A'), T('ABC', 50, 50, 18, '#fff'), S('M22 58 h30', K.wht, 2, { op: 0.7 })]
      .concat(H.person(K.pur, { hair: K.drk, tf: 'translate(52 36) scale(.66)' }))
      .concat([S('M70 96 L56 60', K.yel, 3)]);
  });
  I('principal', 'Principal', 'education', ['principal', 'head', 'director', 'administration'], function () {
    return H.person(K.drk, { hair: K.gry, tf: 'translate(14 0) scale(.78)' })
      .concat(tfAll([P('M52 79 L64 96 L76 79z', K.wht), P('M61 86 h6 l3 22 l-6 7 l-6 -7z', K.red)], 'translate(14 0) scale(.78)'))
      .concat([R(10, 84, 108, 32, 6, K.brn), R(30, 92, 68, 16, 4, K.yel), T('PRINCIPAL', 64, 103.5, 9, K.drk)]);
  });
  I('books', 'Books', 'education', ['books', 'reading', 'study', 'library', 'knowledge'], function () {
    return [R(14, 84, 96, 24, 5, K.red), R(98, 88, 10, 16, 2, K.wht, { flat: 1 }),
      R(22, 60, 88, 24, 5, K.blu), R(98, 64, 10, 16, 2, K.wht, { flat: 1 }),
      R(18, 36, 84, 24, 5, K.grn), R(90, 40, 10, 16, 2, K.wht, { flat: 1 }),
      C(44, 25, 11, K.red), P('M44 15 q4 -8 12 -6 q-2 8 -12 6z', K.grn)];
  });
  I('library', 'Library', 'education', ['bookshelf', 'library', 'books', 'reading room'], function () {
    var a = [R(12, 12, 104, 104, 8, K.brn), R(19, 19, 90, 40, 3, '#5A3A22', { flat: 1 }), R(19, 66, 90, 43, 3, '#5A3A22', { flat: 1 })];
    [[23, 10, 36, K.red], [35, 10, 32, K.blu], [47, 12, 38, K.yel], [61, 10, 30, K.grn], [73, 10, 36, K.pur], [85, 10, 34, K.org]].forEach(function (b) { a.push(R(b[0], 59 - b[2], b[1], b[2], 2, b[3])); });
    [[23, 12, 38, K.tea], [37, 10, 32, K.pnk], [49, 10, 40, K.blu], [61, 12, 34, K.org], [75, 10, 38, K.grn], [87, 12, 30, K.red]].forEach(function (b) { a.push(R(b[0], 109 - b[2], b[1], b[2], 2, b[3])); });
    return a;
  });
  I('examination', 'Examination', 'education', ['exam', 'test', 'result', 'marks', 'question paper'], function () {
    var a = [R(18, 10, 74, 104, 8, K.wht), R(28, 22, 26, 6, 3, K.lgr, { flat: 1 }), T('A+', 72, 33, 18, K.red)];
    [48, 66, 84].forEach(function (y) {
      a.push(R(28, y, 11, 11, 2.5, K.lgn), S('M30.5 ' + (y + 5.5) + ' l3 3 l5.5 -6', K.grn, 2.4), R(46, y + 3, 34, 6, 3, K.lgr, { flat: 1 }));
    });
    return a.concat(H.pencil('translate(96 68) rotate(-35) scale(.85)'));
  });
  I('certificate', 'Certificate', 'education', ['certificate', 'diploma', 'award', 'degree', 'achievement'], function () {
    return [R(8, 18, 112, 80, 6, K.crm), S('M16 26 h96 v64 h-96z', K.org, 2, { op: 0.6 }), T('CERTIFICATE', 64, 44, 10.5, K.brn),
      R(28, 54, 72, 5, 2.5, '#E2C79A', { flat: 1 }), R(36, 64, 44, 5, 2.5, '#E2C79A', { flat: 1 }),
      P('M80 94 L74 118 L82 112 L88 118 L88 96z', K.red), P('M96 94 L102 118 L94 112 L88 118 L88 96z', '#C93C35'),
      C(88, 86, 15, K.red), C(88, 86, 9, K.yel)];
  });
  I('graduation', 'Graduation Cap', 'education', ['graduation', 'cap', 'degree', 'convocation', 'mortarboard'], function () {
    return [P('M34 60 v22 q30 18 60 0 v-22 l-30 14z', '#2A3142'), P('M64 22 L118 46 L64 70 L10 46z', K.drk),
      S('M64 46 L100 58 V86', K.yel, 4), R(95, 84, 10, 18, 4, K.yel), C(64, 46, 5, K.yel)];
  });
  I('attendance', 'Attendance', 'education', ['attendance', 'present', 'checklist', 'register', 'roll call'], function () {
    var a = [R(22, 16, 84, 100, 10, K.brn), R(30, 28, 68, 80, 4, K.wht), R(44, 10, 40, 16, 6, K.gry)];
    [42, 60, 78, 96].forEach(function (y, i) {
      if (i < 3) a.push(S('M37 ' + y + ' l5 5 l9 -10', K.grn, 4)); else a.push(S('M38 ' + (y - 5) + ' l10 10 M48 ' + (y - 5) + ' l-10 10', K.red, 4));
      a.push(R(58, y - 3, 32, 6, 3, K.lgr, { flat: 1 }));
    });
    return a;
  });
  I('admission', 'Admission Form', 'education', ['admission', 'registration', 'enrollment', 'form', 'new student'], function () {
    return [R(16, 10, 76, 104, 8, K.wht), C(40, 32, 10, K.sky), P('M26 56 q0 -14 14 -14 q14 0 14 14z', K.sky),
      R(60, 26, 24, 6, 3, K.lgr, { flat: 1 }), R(60, 38, 18, 6, 3, K.lgr, { flat: 1 }),
      R(26, 66, 56, 6, 3, K.lgr, { flat: 1 }), R(26, 78, 48, 6, 3, K.lgr, { flat: 1 }), R(26, 90, 40, 6, 3, K.lgr, { flat: 1 }),
      C(94, 94, 22, K.grn), R(84, 91, 20, 6, 3, K.wht, { flat: 1 }), R(91, 84, 6, 20, 3, K.wht, { flat: 1 })];
  });
  I('classroom', 'Classroom', 'education', ['classroom', 'class', 'lecture', 'blackboard', 'desk'], function () {
    return [R(14, 10, 100, 56, 6, K.brn), R(19, 15, 90, 46, 4, '#2F855A'), S('M28 30 h30 M28 42 h44', K.wht, 3, { op: 0.75 }),
      C(38, 78, 9, K.skn), C(90, 78, 9, K.skn), P('M24 98 q0 -12 14 -12 q14 0 14 12z', K.blu), P('M76 98 q0 -12 14 -12 q14 0 14 12z', K.org),
      S('M22 102 v14 M54 102 v14 M74 102 v14 M106 102 v14', K.drk, 4), R(16, 94, 44, 8, 3, K.brn), R(68, 94, 44, 8, 3, K.brn)];
  });
  I('backpack', 'School Bag', 'education', ['bag', 'backpack', 'school bag', 'student'], function () {
    return [S('M50 30 v-8 q0 -8 8 -8 h12 q8 0 8 8 v8', K.drk, 6), R(28, 28, 72, 88, 22, K.red), R(40, 70, 48, 36, 10, '#C93C35'), R(58, 62, 12, 16, 4, K.yel)];
  });
  I('notebook', 'Notebook', 'education', ['notebook', 'copy', 'notes', 'diary', 'journal'], function () {
    var a = [R(28, 12, 78, 104, 8, K.blu), R(46, 32, 44, 22, 4, K.wht), R(52, 40, 32, 4, 2, K.lgr, { flat: 1 })];
    for (var i = 0; i < 7; i++) a.push(R(20, 22 + i * 13, 16, 6, 3, K.gry));
    return a;
  });
  I('abc-blocks', 'ABC Blocks', 'education', ['kids', 'alphabet', 'nursery', 'playschool', 'kindergarten'], function () {
    return [R(16, 68, 44, 44, 7, K.red), T('A', 38, 99, 26, '#fff'), R(68, 68, 44, 44, 7, K.blu), T('B', 90, 99, 26, '#fff'),
      R(42, 22, 44, 44, 7, K.yel), T('C', 64, 53, 26, '#B7791F')];
  });
  I('science-atom', 'Science Atom', 'education', ['science', 'atom', 'physics', 'chemistry', 'lab'], function () {
    var e = 'M14 64 a50 20 0 1 0 100 0 a50 20 0 1 0 -100 0';
    return [S(e, K.blu, 5, { m: 1 }), S(e, K.sky, 5, { m: 1, tf: 'rotate(60 64 64)' }), S(e, K.ind, 5, { m: 1, tf: 'rotate(-60 64 64)' }),
      C(114, 64, 6, K.pnk), C(114, 64, 6, K.pnk, { tf: 'rotate(120 64 64)' }), C(114, 64, 6, K.pnk, { tf: 'rotate(240 64 64)' }),
      C(64, 64, 12, K.red)];
  });

  /* ================= WEB DEVELOPMENT ================= */
  I('html', 'HTML', 'development', ['html', 'html5', 'markup', 'web', 'tag'], function () { return H.badge('#F0652A', 'HTML', 26, '</>'); });
  I('css', 'CSS', 'development', ['css', 'css3', 'style', 'stylesheet', 'design'], function () { return H.badge('#2D7FF9', 'CSS', 28, '{ }'); });
  I('javascript', 'JavaScript', 'development', ['js', 'javascript', 'script', 'es6', 'frontend'], function () { return [R(14, 14, 100, 100, 26, '#F7C531'), T('JS', 64, 82, 46, K.drk)]; });
  I('bootstrap', 'Bootstrap', 'development', ['bootstrap', 'bs5', 'framework', 'responsive', 'grid'], function () {
    return [R(14, 14, 100, 100, 26, '#7A3FF2'), R(44, 28, 17, 17, 4, K.wht, { flat: 1, op: 0.9 }), R(67, 28, 17, 17, 4, K.wht, { flat: 1, op: 0.6 }),
      R(44, 50, 40, 10, 4, K.wht, { flat: 1, op: 0.75 }), T('BS5', 64, 96, 28, '#fff')];
  });
  I('asp-net', 'ASP.NET', 'development', ['asp.net', 'aspx', 'web forms', 'microsoft', 'iis'], function () { return H.badge('#5C2D91', 'ASP.NET', 18, '<% %>'); });
  I('csharp', 'C#', 'development', ['c#', 'csharp', 'c sharp', '.net', 'wpf', 'winforms'], function () { return H.badge('#68217A', 'C#', 46); });
  I('dotnet', '.NET Framework', 'development', ['.net', 'dotnet', 'framework', 'microsoft', 'clr'], function () { return H.badge('#512BD4', '.NET', 34); });
  I('php', 'PHP', 'development', ['php', 'server side', 'backend', 'scripting'], function () { return H.badge('#777BB4', 'PHP', 30, '<?php'); });
  I('python', 'Python', 'development', ['python', 'py', 'scripting', 'data science'], function () { return H.badge('#3776AB', 'PY', 38, '>>>', K.yel); });
  I('sql-server', 'SQL Server', 'development', ['sql', 'sql server', 'mssql', 'database', 'query', 't-sql'], function () {
    return [P('M26 30 v68 a38 12 0 0 0 76 0 v-68z', '#CC2927'), El(64, 30, 38, 12, '#E8584F'), T('SQL', 64, 80, 24, '#fff')];
  });
  I('git-repository', 'Git Repository', 'development', ['git', 'repository', 'branch', 'version control', 'source control', 'commit'], function () {
    return [R(14, 14, 100, 100, 26, K.drk), S('M46 32 v64', K.org, 7, { m: 1 }), S('M46 82 q0 -24 24 -28 l12 -2', K.org, 7, { m: 1 }),
      C(46, 32, 9, K.org), C(46, 96, 9, K.org), C(84, 48, 9, K.org)];
  });
  I('api', 'API', 'development', ['api', 'rest', 'endpoint', 'integration', 'web service', 'json'], function () {
    return [R(14, 14, 100, 100, 26, K.tea), S('M34 40 h52', K.wht, 5), P('M86 32 l12 8 l-12 8z', K.wht),
      S('M94 58 h-52', K.wht, 5), P('M42 50 l-12 8 l12 8z', K.wht), T('API', 64, 98, 26, '#fff')];
  });
  I('website', 'Website', 'development', ['website', 'browser', 'web page', 'internet', 'www'], function () {
    return [P('M10 30 q0 -12 12 -12 h84 q12 0 12 12 v12 h-108z', K.drk), P('M10 42 h108 v56 q0 12 -12 12 h-84 q-12 0 -12 -12z', K.wht),
      C(22, 30, 3.5, K.red, { flat: 1 }), C(32, 30, 3.5, K.yel, { flat: 1 }), C(42, 30, 3.5, K.grn, { flat: 1 }), R(52, 25, 56, 10, 5, K.gry, { flat: 1, op: 0.6 }),
      R(20, 52, 40, 30, 4, K.sky), R(68, 54, 40, 6, 3, K.lgr, { flat: 1 }), R(68, 65, 32, 6, 3, K.lgr, { flat: 1 }), R(68, 76, 36, 6, 3, K.lgr, { flat: 1 }),
      R(20, 90, 88, 8, 4, K.lgr, { flat: 1 })];
  });
  I('web-hosting', 'Web Hosting', 'development', ['hosting', 'server', 'domain', 'deploy', 'cloud'], function () {
    return [R(12, 20, 74, 30, 7, K.drk), C(24, 35, 4, K.grn), R(36, 32, 40, 5, 2.5, K.gry, { flat: 1 }),
      R(12, 56, 74, 30, 7, K.drk), C(24, 71, 4, K.grn), R(36, 68, 40, 5, 2.5, K.gry, { flat: 1 })]
      .concat(H.globe(88, 86, 26, K.blu, K.lsk));
  });
  I('responsive-design', 'Responsive Design', 'development', ['responsive', 'mobile friendly', 'devices', 'adaptive'], function () {
    return [R(10, 16, 84, 60, 8, K.drk), R(16, 22, 72, 48, 4, K.sky), R(40, 76, 24, 6, 0, K.gry), R(30, 82, 44, 6, 3, K.lgr),
      R(80, 46, 38, 70, 8, K.blk), R(85, 54, 28, 52, 4, K.lsk)];
  });
  I('bug', 'Bug / Debug', 'development', ['bug', 'debug', 'error', 'issue', 'testing'], function () {
    return [S('M40 60 l-18 -8 M38 76 h-20 M40 92 l-18 10', K.drk, 4), S('M88 60 l18 -8 M90 76 h20 M88 92 l18 10', K.drk, 4),
      S('M56 28 l-8 -14 M72 28 l8 -14', K.drk, 3), C(64, 38, 14, K.drk), El(64, 78, 28, 36, K.red), S('M64 46 v64', '#B53A33', 3),
      C(52, 70, 5, K.drk, { flat: 1 }), C(76, 70, 5, K.drk, { flat: 1 }), C(54, 92, 4, K.drk, { flat: 1 }), C(74, 92, 4, K.drk, { flat: 1 })];
  });

  /* ================= FILES ================= */
  I('pdf', 'PDF File', 'files', ['pdf', 'acrobat', 'document', 'report'], function () { return H.doc('PDF', K.red); });
  I('word', 'Word Document', 'files', ['word', 'doc', 'docx', 'document', 'letter'], function () { return H.doc('DOC', K.blu); });
  I('excel', 'Excel Sheet', 'files', ['excel', 'xls', 'xlsx', 'spreadsheet', 'sheet'], function () { return H.doc('XLS', K.grn); });
  I('powerpoint', 'PowerPoint File', 'files', ['powerpoint', 'ppt', 'pptx', 'slides', 'presentation'], function () { return H.doc('PPT', K.org); });
  I('txt', 'Text File', 'files', ['txt', 'text', 'notepad', 'plain text'], function () { return H.doc('TXT', K.gry); });
  I('zip', 'ZIP Archive', 'files', ['zip', 'archive', 'compressed', 'package'], function () { return H.doc('ZIP', K.yel, K.drk); });
  I('rar', 'RAR Archive', 'files', ['rar', 'archive', 'compressed', 'winrar'], function () { return H.doc('RAR', K.pur); });
  I('csv', 'CSV File', 'files', ['csv', 'data', 'export', 'import'], function () { return H.doc('CSV', K.tea); });
  I('image-file', 'Image File', 'files', ['jpg', 'png', 'image', 'picture file', 'photo file'], function () { return H.doc('JPG', K.pnk); });
  I('file', 'File', 'files', ['file', 'document', 'page', 'blank'], function () {
    return [P(H.PAGE, K.lsk), P(H.FOLD, K.sky), R(36, 46, 52, 6, 3, K.wht, { flat: 1 }), R(36, 60, 52, 6, 3, K.wht, { flat: 1 }), R(36, 74, 52, 6, 3, K.wht, { flat: 1 }), R(36, 88, 34, 6, 3, K.wht, { flat: 1 })];
  });
  I('folder', 'Folder', 'files', ['folder', 'directory', 'files', 'storage'], function () {
    return [P('M10 34 q0 -10 10 -10 h30 l10 10 h48 q10 0 10 10 v62 q0 10 -10 10 h-88 q-10 0 -10 -10z', '#F2A93B'),
      R(22, 36, 84, 30, 4, K.wht), R(10, 48, 108, 64, 10, K.yel)];
  });
  I('folder-open', 'Open Folder', 'files', ['folder open', 'browse', 'explorer', 'directory'], function () {
    return [P('M10 34 q0 -10 10 -10 h30 l10 10 h48 q10 0 10 10 v62 q0 10 -10 10 h-88 q-10 0 -10 -10z', '#F2A93B'),
      R(24, 30, 80, 34, 4, K.wht, { tf: 'rotate(-4 64 47)' }),
      P('M26 52 h94 q4 0 3 4 l-12 52 q-1 4 -6 4 h-91 q-4 0 -3 -4 l11 -52 q1 -4 4 -4z', K.yel)];
  });
  I('upload', 'Upload', 'files', ['upload', 'send', 'export', 'arrow up'], function () {
    return [H.tray('#2F6FD8'), P('M64 10 l32 34 h-18 v40 h-28 v-40 h-18z', K.blu)];
  });
  I('download', 'Download', 'files', ['download', 'save', 'import', 'arrow down'], function () {
    return [H.tray('#2F9E4B'), P('M50 10 h28 v40 h18 l-32 34 l-32 -34 h18z', K.grn)];
  });
  I('cloud-storage', 'Cloud Storage', 'files', ['cloud storage', 'backup', 'drive', 'sync', 'online storage'], function () {
    return [P(H.CLOUD, K.blu, { tf: 'translate(0 8)' }), R(36, 56, 56, 9, 4.5, K.wht, { flat: 1, op: 0.9 }), R(36, 70, 56, 9, 4.5, K.wht, { flat: 1, op: 0.9 }),
      C(84, 60.5, 2.5, K.grn, { flat: 1 }), C(84, 74.5, 2.5, K.grn, { flat: 1 })];
  });
  I('save-disk', 'Save (Floppy)', 'files', ['save', 'floppy', 'disk', 'store'], function () {
    return [R(16, 16, 96, 96, 12, K.drk), R(36, 16, 50, 32, 4, K.gry), R(68, 22, 10, 20, 2, K.drk, { flat: 1 }),
      R(28, 62, 72, 50, 5, K.wht), R(38, 74, 52, 5, 2.5, K.lgr, { flat: 1 }), R(38, 86, 52, 5, 2.5, K.lgr, { flat: 1 }), R(38, 98, 36, 5, 2.5, K.lgr, { flat: 1 })];
  });
})(typeof module === 'object' && module.exports ? require('./icon-engine.js') : self.IconEngine);
