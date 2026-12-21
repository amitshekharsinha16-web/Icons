/*! Ultimate 3D Icon Library - icon designs part 3 (weather, nature, food, sports, games, music, photo, tools, UI, media)
 * All designs are original vector drawings. (c) Amit Shekhar Sinha / Amrit Tech Soft Pvt Ltd - MIT */
(function (E) {
  'use strict';
  var s = E.shapes, K = E.K, H = E.h, R = s.R, C = s.C, El = s.E, P = s.P, T = s.T, S = s.S, tfAll = s.tfAll;
  var I = E.define;
  function drop(x, y, c) { return P('M' + x + ' ' + (y - 12) + ' q8 10 8 15 a8 8 0 0 1 -16 0 q0 -5 8 -15z', c); }
  function rays(cx, cy, n, len, w, dist, c) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(R(cx - w / 2, cy - dist - len, w, len, w / 2, c, { tf: 'rotate(' + (i * 360 / n) + ' ' + cx + ' ' + cy + ')' }));
    return a;
  }

  /* ================= WEATHER ================= */
  I('sun', 'Sun', 'weather', ['sun', 'sunny', 'day', 'summer', 'brightness'], function () { return rays(64, 64, 8, 16, 9, 36, K.org).concat([C(64, 64, 30, K.yel)]); });
  I('cloud', 'Cloud', 'weather', ['cloud', 'cloudy', 'overcast', 'sky'], function () { return [P(H.CLOUD, K.wht, { tf: 'translate(0 10)' })]; });
  I('rain', 'Rain', 'weather', ['rain', 'rainy', 'monsoon', 'shower', 'barish'], function () {
    return [P(H.CLOUD, '#9AA6BA', { tf: 'translate(0 -8)' }), drop(40, 104, K.sky), drop(64, 114, K.sky), drop(88, 104, K.sky)];
  });
  I('storm', 'Thunderstorm', 'weather', ['storm', 'thunder', 'lightning', 'thunderstorm'], function () {
    return [P(H.CLOUD, K.drk, { tf: 'translate(0 -8)' }), P('M66 70 l-18 28 h16 l-8 26 l28 -36 h-16 l10 -18z', K.yel)];
  });
  I('snow', 'Snow', 'weather', ['snow', 'winter', 'cold', 'snowfall'], function () {
    var a = [P(H.CLOUD, '#CFE6FA', { tf: 'translate(0 -8)' })];
    [[40, 102], [64, 112], [88, 102]].forEach(function (p) {
      a.push(S('M' + (p[0] - 7) + ' ' + p[1] + ' h14 M' + p[0] + ' ' + (p[1] - 7) + ' v14 M' + (p[0] - 5) + ' ' + (p[1] - 5) + ' l10 10 M' + (p[0] + 5) + ' ' + (p[1] - 5) + ' l-10 10', K.sky, 3));
    });
    return a;
  });
  I('partly-cloudy', 'Partly Cloudy', 'weather', ['partly cloudy', 'sun cloud', 'weather', 'forecast'], function () {
    return rays(82, 42, 8, 10, 6, 26, K.org).concat([C(82, 42, 21, K.yel), P(H.CLOUD, K.wht, { tf: 'translate(-4 36) scale(.8)' })]);
  });
  I('moon', 'Moon', 'weather', ['moon', 'night', 'dark mode', 'sleep'], function () {
    return [P('M78 16 a48 48 0 1 0 34 78 a40 40 0 0 1 -34 -78z', K.yel), P(s.starPath(98, 36, 9, 4), K.yel), P(s.starPath(110, 60, 5, 2.2), K.yel)];
  });
  I('rainbow', 'Rainbow', 'weather', ['rainbow', 'colors', 'after rain', 'pride'], function () {
    var a = [], cs = [K.red, K.org, K.yel, K.grn, K.blu];
    cs.forEach(function (c, i) { var r = 50 - i * 8; a.push(S('M' + (64 - r) + ' 100 a' + r + ' ' + r + ' 0 0 1 ' + (2 * r) + ' 0', c, 8, { cap: 'butt', m: 1 })); });
    a.push(P(H.CLOUD, K.wht, { tf: 'translate(-2 70) scale(.4)' }), P(H.CLOUD, K.wht, { tf: 'translate(76 70) scale(.4)' }));
    return a;
  });
  I('thermometer', 'Thermometer', 'weather', ['temperature', 'thermometer', 'hot', 'fever', 'heat'], function () {
    return [R(54, 10, 20, 82, 10, K.wht), C(64, 98, 18, K.red), R(60, 40, 8, 58, 4, K.red),
      S('M80 24 h8 M80 36 h8 M80 48 h8 M80 60 h8', K.gry, 3)];
  });
  I('wind', 'Wind', 'weather', ['wind', 'breeze', 'air', 'windy'], function () {
    return [S('M12 50 h62 a14 14 0 1 0 -14 -14', K.sky, 8, { m: 1 }), S('M12 74 h86 a14 14 0 1 1 -14 14', K.blu, 8, { m: 1 }), S('M24 98 h30', K.sky, 8, { m: 1 })];
  });

  /* ================= NATURE ================= */
  I('tree', 'Tree', 'nature', ['tree', 'plant', 'green', 'forest', 'environment'], function () {
    return [R(56, 76, 16, 40, 4, K.brn), C(40, 66, 22, '#3BAA54'), C(88, 66, 22, '#3BAA54'), C(64, 48, 34, K.grn)];
  });
  I('leaf', 'Leaf', 'nature', ['leaf', 'eco', 'nature', 'green', 'organic'], function () {
    return [P('M24 104 q-4 -60 40 -82 q36 -12 52 -10 q2 16 -10 52 q-22 44 -82 40z', K.grn), S('M30 98 Q60 60 96 22', '#2E9E48', 3)];
  });
  I('flower', 'Flower', 'nature', ['flower', 'blossom', 'garden', 'spring'], function () {
    var a = [S('M64 70 q-4 26 0 46', K.grn, 5), P('M62 104 q-22 -2 -28 -18 q20 -4 28 18z', K.grn)];
    for (var i = 0; i < 6; i++) { var ang = i * Math.PI / 3; a.push(C(64 + 22 * Math.cos(ang), 44 + 22 * Math.sin(ang), 16, K.pnk)); }
    a.push(C(64, 44, 13, K.yel));
    return a;
  });
  I('mountain', 'Mountain', 'nature', ['mountain', 'hill', 'landscape', 'trekking'], function () {
    return [C(100, 26, 12, K.yel), P('M6 110 L46 36 L66 70 L84 48 L122 110z', K.gry),
      P('M46 36 L58 58 l-6 -4 l-6 6 l-6 -6 l-6 4z', K.wht), P('M84 48 L94 64 l-5 -3 l-5 5 l-4 -5 l-5 3z', K.wht)];
  });
  I('water-drop', 'Water Drop', 'nature', ['water', 'drop', 'liquid', 'rain', 'hydration'], function () {
    return [P('M64 10 q38 44 38 70 a38 38 0 0 1 -76 0 q0 -26 38 -70z', K.sky), El(48, 80, 6, 12, K.wht, { flat: 1, op: 0.55, tf: 'rotate(-20 48 80)' })];
  });
  I('fire', 'Fire', 'nature', ['fire', 'flame', 'hot', 'trending', 'burn'], function () {
    return [P('M64 10 q30 26 30 56 a30 30 0 0 1 -60 0 q0 -16 12 -28 q0 12 8 18 q-2 -26 10 -46z', K.org, { tf: 'translate(0 12)' }),
      P('M64 56 q16 14 16 30 a16 16 0 0 1 -32 0 q0 -16 16 -30z', K.yel, { tf: 'translate(0 8)' })];
  });
  I('planet-earth', 'Planet Earth', 'nature', ['earth', 'planet', 'world', 'environment', 'eco'], function () {
    return [C(64, 64, 50, K.blu),
      P('M34 40 q10 -12 24 -8 q6 8 -2 16 q-10 2 -8 14 q-8 6 -16 -2 q-6 -10 2 -20z', K.grn),
      P('M76 60 q14 -6 22 6 q4 14 -8 24 q-10 8 -16 -4 q-6 -12 2 -26z', K.grn), P('M52 92 q10 -4 14 4 q-2 8 -12 8 q-6 -6 -2 -12z', K.grn)];
  });
  I('cactus', 'Cactus Plant', 'nature', ['cactus', 'plant', 'pot', 'desert', 'succulent'], function () {
    return [S('M52 70 h-14 q-6 0 -6 -6 v-18', K.grn, 14, { m: 1 }), S('M76 58 h12 q6 0 6 -6 v-14', K.grn, 14, { m: 1 }), R(50, 18, 28, 84, 14, K.grn),
      P('M34 96 h60 l-6 22 h-48z', K.org), R(30, 90, 68, 10, 4, '#E8873A')];
  });

  /* ================= FOOD ================= */
  I('pizza', 'Pizza', 'food', ['pizza', 'fast food', 'slice', 'restaurant'], function () {
    return [P('M64 118 L18 34 q46 -26 92 0z', K.yel), P('M18 34 q46 -26 92 0 l-5 9 q-41 -22 -82 0z', '#D9893B'),
      C(56, 56, 8, K.red), C(78, 68, 7, K.red), C(62, 88, 6, K.red), C(42, 46, 5, K.red)];
  });
  I('burger', 'Burger', 'food', ['burger', 'fast food', 'sandwich', 'meal'], function () {
    return [R(16, 86, 96, 22, 10, '#F2A33A'), R(12, 68, 104, 18, 9, '#7A4A2A'), P('M16 66 h96 l-8 10 l-8 -6 l-8 8 l-8 -8 h-56z', K.yel),
      R(10, 58, 108, 9, 4.5, K.grn), P('M14 58 q0 -40 50 -40 q50 0 50 40z', '#F2A33A'),
      El(44, 34, 3, 2, K.wht, { flat: 1 }), El(64, 28, 3, 2, K.wht, { flat: 1 }), El(82, 36, 3, 2, K.wht, { flat: 1 }), El(56, 44, 3, 2, K.wht, { flat: 1 }), El(74, 46, 3, 2, K.wht, { flat: 1 })];
  });
  I('coffee', 'Coffee Cup', 'food', ['coffee', 'tea', 'chai', 'cafe', 'cup', 'break'], function () {
    return [S('M48 30 q-6 -8 0 -14 q6 -6 0 -12', K.gry, 3, { op: 0.6 }), S('M66 30 q-6 -8 0 -14 q6 -6 0 -12', K.gry, 3, { op: 0.6 }),
      El(58, 114, 46, 7, K.lgr), S('M94 54 h6 q12 0 12 14 q0 14 -14 14 h-6', K.wht, 8, { m: 1 }),
      P('M20 40 h76 l-8 60 q-2 12 -14 12 h-32 q-12 0 -14 -12z', K.wht), El(58, 41, 37, 7, K.brn)];
  });
  I('apple', 'Apple Fruit', 'food', ['apple', 'fruit', 'healthy', 'food'], function () {
    return [S('M64 34 q0 -14 6 -20', K.brn, 5), P('M70 22 q14 -14 28 -8 q-10 14 -28 8z', K.grn),
      P('M64 34 q-14 -10 -30 0 q-18 14 -10 44 q8 30 26 32 q8 0 14 -4 q6 4 14 4 q18 -2 26 -32 q8 -30 -10 -44 q-16 -10 -30 0z', K.red),
      El(40, 56, 6, 12, K.wht, { flat: 1, op: 0.45, tf: 'rotate(20 40 56)' })];
  });
  I('ice-cream', 'Ice Cream', 'food', ['ice cream', 'dessert', 'cone', 'sweet', 'summer'], function () {
    return [P('M38 62 h52 l-26 56z', '#E3A857'), S('M48 70 l20 26 M60 66 l14 18 M80 70 l-20 26 M68 66 l-14 18', '#C98A3A', 2, { op: 0.7 }),
      C(64, 44, 28, K.pnk), P('M40 56 q4 12 10 6 q6 8 12 0 q6 8 12 0 q6 6 10 -6z', '#E2578A'), S('M64 16 q2 -8 8 -10', K.brn, 2.5), C(64, 18, 7, K.red)];
  });
  I('cake', 'Birthday Cake', 'food', ['cake', 'birthday', 'celebration', 'party', 'dessert'], function () {
    function flame(x, y) { return P('M' + x + ' ' + (y - 12) + ' q6 8 6 12 a6 6 0 0 1 -12 0 q0 -4 6 -12z', K.org); }
    return [El(64, 112, 54, 6, K.lgr), R(16, 66, 96, 46, 10, K.pnk),
      P('M16 76 v-4 q0 -6 6 -6 h84 q6 0 6 6 v4 q-6 10 -12 0 q-6 10 -12 0 q-6 10 -12 0 q-6 10 -12 0 q-6 10 -12 0 q-6 10 -12 0 q-6 10 -12 0 q-6 10 -12 0z', K.wht),
      R(38, 40, 8, 26, 3, K.sky), R(60, 36, 8, 30, 3, K.yel), R(82, 40, 8, 26, 3, K.grn), flame(42, 34), flame(64, 30), flame(86, 34)];
  });
  I('donut', 'Donut', 'food', ['donut', 'doughnut', 'sweet', 'bakery', 'snack'], function () {
    var a = [P(s.ringPath(64, 64, 50, 16), '#E8B07A', { fr: 'evenodd' }), P(s.ringPath(64, 64, 42, 19), K.pnk, { fr: 'evenodd' })];
    [[40, 44, 20, K.yel], [86, 40, -30, K.sky], [96, 72, 60, K.wht], [76, 94, 10, K.yel], [44, 90, -40, K.sky], [32, 66, 80, K.wht], [62, 32, 0, K.grn]].forEach(function (p) {
      a.push(R(p[0] - 5, p[1] - 2, 10, 4, 2, p[3], { flat: 1, tf: 'rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')' }));
    });
    return a;
  });

  /* ================= SPORTS ================= */
  I('trophy', 'Trophy', 'sports', ['trophy', 'winner', 'award', 'champion', 'cup', 'achievement'], function () {
    return [S('M34 30 h-14 q0 26 22 30', K.gld, 6, { m: 1 }), S('M94 30 h14 q0 26 -22 30', K.gld, 6, { m: 1 }),
      P('M32 16 h64 v26 q0 32 -32 36 q-32 -4 -32 -36z', K.yel), R(56, 76, 16, 14, 2, K.gld),
      R(40, 88, 48, 10, 3, K.brn), R(32, 98, 64, 18, 5, '#7A4A2A'), R(48, 103, 32, 7, 2, K.yel, { flat: 1 }), P(s.starPath(64, 42, 12, 5), K.wht, { op: 0.9 })];
  });
  I('medal', 'Medal', 'sports', ['medal', 'gold', 'rank', 'first', 'winner'], function () {
    return [P('M40 8 h18 l16 44 h-18z', K.blu), P('M88 8 h-18 l-16 44 h18z', K.red), C(64, 80, 32, K.gld), C(64, 80, 24, K.yel), P(s.starPath(64, 81, 14, 6), K.gld)];
  });
  I('football', 'Football', 'sports', ['football', 'soccer', 'ball', 'sports', 'fifa'], function () {
    var a = [C(64, 64, 50, K.wht)], i;
    for (i = 0; i < 5; i++) {
      var ang = -Math.PI / 2 + i * 2 * Math.PI / 5, x = 64 + 36 * Math.cos(ang), y = 64 + 36 * Math.sin(ang);
      var vx = 64 + 14 * Math.cos(ang), vy = 64 + 14 * Math.sin(ang);
      a.push(S('M' + vx.toFixed(1) + ' ' + vy.toFixed(1) + ' L' + x.toFixed(1) + ' ' + y.toFixed(1), K.drk, 3));
      a.push(P(s.polyPath(x, y, 10, 5, ang + Math.PI), K.drk));
    }
    a.push(P(s.polyPath(64, 64, 15, 5), K.drk));
    return a;
  });
  I('cricket', 'Cricket', 'sports', ['cricket', 'bat', 'ball', 'ipl', 'sports'], function () {
    return [R(57, 6, 14, 40, 6, K.drk, { tf: 'rotate(30 64 64)' }), R(48, 42, 32, 72, 10, '#E9C98F', { tf: 'rotate(30 64 64)' }),
      C(98, 100, 15, K.red), S('M86 92 q12 6 22 16', K.wht, 2, { op: 0.8 })];
  });
  I('basketball', 'Basketball', 'sports', ['basketball', 'ball', 'nba', 'sports'], function () {
    return [C(64, 64, 50, K.org), S('M14 64 h100 M64 14 v100', '#7A3E12', 3), S('M30 28 q22 36 0 72', '#7A3E12', 3), S('M98 28 q-22 36 0 72', '#7A3E12', 3)];
  });
  I('dumbbell', 'Dumbbell', 'sports', ['gym', 'fitness', 'workout', 'exercise', 'dumbbell'], function () {
    return [R(30, 58, 68, 12, 6, K.gry), R(12, 34, 16, 60, 6, K.drk), R(26, 42, 10, 44, 4, '#4E586D'), R(100, 34, 16, 60, 6, K.drk), R(92, 42, 10, 44, 4, '#4E586D')];
  });
  I('stopwatch', 'Stopwatch', 'sports', ['stopwatch', 'timer', 'time', 'speed', 'race'], function () {
    return [R(56, 6, 16, 10, 3, K.gry), R(60, 14, 8, 10, 0, K.gry), R(94, 24, 12, 8, 3, K.gry, { tf: 'rotate(40 100 28)' }),
      C(64, 72, 46, K.red), C(64, 72, 37, K.wht), S('M64 72 V46', K.drk, 4), S('M64 72 l14 10', K.red, 3), C(64, 72, 4, K.drk)];
  });

  /* ================= GAMES ================= */
  I('gamepad', 'Gamepad', 'games', ['game', 'controller', 'gaming', 'joystick', 'play'], function () {
    var tf = 'translate(9.6 8) scale(.85)';
    return tfAll([P('M30 36 h68 q22 0 26 26 l6 34 q4 20 -14 20 q-12 0 -20 -14 l-6 -10 h-52 l-6 10 q-8 14 -20 14 q-18 0 -14 -20 l6 -34 q4 -26 26 -26z', K.ind),
      R(26, 58, 28, 9, 2.5, K.wht), R(35.5, 48.5, 9, 28, 2.5, K.wht),
      C(92, 50, 6, K.yel), C(105, 62, 6, K.red), C(92, 74, 6, K.grn), C(79, 62, 6, K.sky)], tf);
  });
  I('dice', 'Dice', 'games', ['dice', 'ludo', 'board game', 'random', 'luck'], function () {
    return [R(18, 18, 92, 92, 20, K.wht), C(40, 40, 8, K.red, { flat: 1 }), C(88, 40, 8, K.drk, { flat: 1 }), C(64, 64, 8, K.drk, { flat: 1 }), C(40, 88, 8, K.drk, { flat: 1 }), C(88, 88, 8, K.drk, { flat: 1 })];
  });
  I('puzzle', 'Puzzle Piece', 'games', ['puzzle', 'jigsaw', 'plugin', 'solution', 'extension'], function () {
    return [P('M24 40 h22 a10 10 0 1 1 20 0 h22 v22 a10 10 0 1 1 0 20 v22 h-22 a10 10 0 1 0 -20 0 h-22z', K.grn, { tf: 'translate(3 -3)' })];
  });
  I('chess-pawn', 'Chess Pawn', 'games', ['chess', 'strategy', 'pawn', 'board game'], function () {
    return [R(34, 98, 60, 16, 7, K.drk), P('M50 58 h28 l-4 6 q10 20 12 36 h-44 q2 -16 12 -36z', K.drk), R(44, 52, 40, 9, 4.5, K.drk), C(64, 36, 17, K.drk)];
  });
  I('playing-cards', 'Playing Cards', 'games', ['cards', 'poker', 'casino', 'card game', 'teen patti'], function () {
    var t2 = 'rotate(10 78 64)';
    return [R(22, 20, 56, 80, 8, K.wht, { tf: 'rotate(-14 50 60)' }), T('K', 36, 42, 14, K.drk, { tf: 'rotate(-14 50 60)' }),
      R(50, 24, 56, 80, 8, K.wht, { tf: t2 }), T('A', 62, 42, 14, K.red, { tf: t2 }), P(H.HEART, K.red, { tf: t2 + ' translate(62 50) scale(.32)' })];
  });

  /* ================= MUSIC ================= */
  I('music-note', 'Music Note', 'music', ['music', 'song', 'audio', 'melody', 'note'], function () {
    return [R(46, 26, 8, 66, 2, K.pur), R(94, 16, 8, 66, 2, K.pur), P('M46 26 L102 14 v16 L46 42z', K.pur),
      El(38, 92, 16, 12, K.pur, { tf: 'rotate(-20 38 92)' }), El(86, 82, 16, 12, K.pur, { tf: 'rotate(-20 86 82)' })];
  });
  I('headphones', 'Headphones', 'music', ['headphones', 'audio', 'listen', 'music', 'earphones'], function () {
    return [S('M22 72 v-10 a42 42 0 0 1 84 0 v10', K.drk, 8, { m: 1 }), R(12, 62, 26, 46, 12, K.red), R(90, 62, 26, 46, 12, K.red),
      R(30, 68, 10, 34, 5, K.drk, { flat: 1 }), R(88, 68, 10, 34, 5, K.drk, { flat: 1 })];
  });
  I('microphone', 'Microphone', 'music', ['mic', 'microphone', 'record', 'voice', 'podcast'], function () {
    return [S('M32 56 q0 32 32 32 q32 0 32 -32', K.drk, 6), R(60, 88, 8, 18, 2, K.drk), R(40, 104, 48, 9, 4.5, K.drk),
      R(44, 10, 40, 60, 20, K.gry), S('M50 30 h28 M50 40 h28 M50 50 h28', K.lgr, 2.5, { op: 0.8 })];
  });
  I('vinyl-record', 'Vinyl Record', 'music', ['vinyl', 'record', 'disc', 'music', 'album'], function () {
    return [C(64, 64, 50, K.blk), S(s.circlePath(64, 64, 40), '#4E586D', 2), S(s.circlePath(64, 64, 32), '#4E586D', 2), C(64, 64, 18, K.red), C(64, 64, 4, K.wht, { flat: 1 })];
  });
  I('equalizer', 'Equalizer', 'music', ['equalizer', 'sound', 'audio level', 'volume bars', 'spectrum'], function () {
    return [R(16, 60, 18, 50, 6, K.grn), R(41, 30, 18, 80, 6, K.tea), R(66, 48, 18, 62, 6, K.blu), R(91, 18, 18, 92, 6, K.ind)];
  });

  /* ================= PHOTOGRAPHY ================= */
  I('camera', 'Camera', 'photography', ['camera', 'photo', 'dslr', 'capture', 'photography'], function () {
    return [P('M40 36 l8 -14 h32 l8 14z', K.drk), R(10, 36, 108, 72, 12, K.drk), P('M10 56 v-8 q0 -12 12 -12 h84 q12 0 12 12 v8z', K.lgr),
      C(64, 72, 28, K.gry), C(64, 72, 20, '#1F2A44'), C(64, 72, 11, K.blu), C(71, 65, 4, K.wht, { flat: 1 }), R(92, 42, 16, 8, 3, K.wht), C(24, 46, 4, K.red)];
  });
  I('photo', 'Photo / Image', 'photography', ['image', 'photo', 'picture', 'gallery', 'landscape'], function () {
    return [R(12, 20, 104, 88, 12, K.wht), R(20, 28, 88, 72, 6, K.lsk), P('M20 94 L50 60 L68 82 L82 68 L108 94 q0 6 -6 6 h-76 q-6 0 -6 -6z', K.grn), C(88, 46, 9, K.yel)];
  });
  I('clapperboard', 'Clapperboard', 'photography', ['movie', 'film', 'video', 'cinema', 'clapper'], function () {
    var tf = 'rotate(-14 14 46)', a = [R(14, 28, 98, 18, 4, K.drk, { tf: tf })];
    [26, 50, 74, 98].forEach(function (x) { a.push(R(x, 28, 11, 18, 0, K.wht, { flat: 1, tf: tf })); });
    a.push(R(16, 50, 96, 62, 8, K.drk));
    [26, 50, 74, 98].forEach(function (x) { a.push(R(x, 50, 11, 14, 0, K.wht, { flat: 1 })); });
    a.push(R(28, 76, 72, 5, 2.5, K.gry, { flat: 1 }), R(28, 88, 50, 5, 2.5, K.gry, { flat: 1 }), R(28, 100, 60, 5, 2.5, K.gry, { flat: 1 }));
    return a;
  });
  I('film-reel', 'Film Reel', 'photography', ['film', 'reel', 'cinema', 'video', 'movie'], function () {
    var a = [S('M64 114 h50', K.drk, 8), C(64, 64, 50, K.lgr)];
    for (var i = 0; i < 5; i++) { var ang = -Math.PI / 2 + i * 2 * Math.PI / 5; a.push(C(64 + 28 * Math.cos(ang), 64 + 28 * Math.sin(ang), 11, K.drk, { flat: 1 })); }
    a.push(C(64, 64, 7, K.gry));
    return a;
  });
  I('photo-gallery', 'Photo Gallery', 'photography', ['gallery', 'album', 'photos', 'images', 'collection'], function () {
    return [R(30, 12, 86, 70, 10, K.lgr, { tf: 'rotate(8 73 47)' }), R(12, 38, 90, 76, 10, K.wht), R(19, 45, 76, 62, 6, '#FBD3E0'),
      P('M19 101 L44 72 L60 90 L72 78 L95 101 q0 6 -6 6 h-64 q-6 0 -6 -6z', K.pnk), C(78, 60, 7, K.yel)];
  });

  /* ================= TOOLS ================= */
  I('wrench', 'Wrench', 'tools', ['wrench', 'spanner', 'repair', 'fix', 'maintenance'], function () {
    return [P('M11.4 72.2 L30 72 L30 56 L11.4 55.8 A24 24 0 0 1 51 47 L106 56 a8 8 0 0 1 0 16 L51 81 A24 24 0 0 1 11.4 72.2 Z', K.gry, { tf: 'rotate(-35 64 64)' })];
  });
  I('hammer', 'Hammer', 'tools', ['hammer', 'build', 'construction', 'tool'], function () {
    return tfAll([R(56, 44, 16, 74, 7, K.brn), R(24, 18, 80, 30, 8, K.gry), R(24, 18, 14, 30, 4, '#6F7A8E')], 'rotate(-30 64 64)');
  });
  I('screwdriver', 'Screwdriver', 'tools', ['screwdriver', 'repair', 'tool', 'fix'], function () {
    return tfAll([R(50, 6, 28, 50, 12, K.red), R(56, 56, 16, 8, 2, K.gry), R(61, 64, 6, 40, 2, K.lgr), P('M61 104 h6 l-1 10 h-4z', K.gry)], 'rotate(40 64 64)');
  });
  I('toolbox', 'Toolbox', 'tools', ['toolbox', 'tools', 'kit', 'service', 'maintenance'], function () {
    return [S('M46 40 v-12 q0 -6 6 -6 h24 q6 0 6 6 v12', K.drk, 7), R(12, 48, 104, 62, 10, K.red), R(12, 38, 104, 22, 8, '#D9423B'), R(56, 54, 16, 14, 3, K.yel)];
  });
  I('paint-brush', 'Paint Brush', 'tools', ['brush', 'paint', 'design', 'art', 'theme'], function () {
    return tfAll([R(56, 6, 16, 56, 8, K.brn), R(52, 60, 24, 18, 3, K.gry), P('M50 78 h28 v12 q0 18 -14 28 q-14 -10 -14 -28z', K.blu)], 'rotate(35 64 64)');
  });
  I('scissors', 'Scissors', 'tools', ['scissors', 'cut', 'trim', 'tailor'], function () {
    return [P('M46 80 L96 14 q4 -2 4 4 L56 86z', K.lgr), P('M82 80 L32 14 q-4 -2 -4 4 L72 86z', K.lgr), C(64, 62, 4, K.drk),
      P(s.ringPath(38, 94, 17, 9), K.red, { fr: 'evenodd' }), P(s.ringPath(90, 94, 17, 9), K.red, { fr: 'evenodd' })];
  });
  I('magnet', 'Magnet', 'tools', ['magnet', 'attract', 'physics', 'lead generation'], function () {
    return [S('M34 26 v38 a30 30 0 0 0 60 0 v-38', K.red, 22, { m: 1, cap: 'butt' }), R(23, 12, 22, 18, 3, K.lgr), R(83, 12, 22, 18, 3, K.lgr)];
  });
  I('ruler', 'Ruler', 'tools', ['ruler', 'scale', 'measure', 'length'], function () {
    var tf = 'rotate(-30 64 64)', a = [R(8, 46, 112, 36, 5, K.yel, { tf: tf })], d = '';
    for (var x = 18; x <= 110; x += 9.2) d += 'M' + x.toFixed(1) + ' 46 v' + (((x - 18) / 9.2) % 2 ? 9 : 15) + ' ';
    a.push(S(d, '#9A6412', 2.5, { tf: tf }));
    return a;
  });

  /* ================= UI / SETTINGS / NAVIGATION ================= */
  I('home', 'Home', 'interface', ['home', 'house', 'dashboard', 'main', 'start'], function () {
    return [R(88, 20, 12, 26, 2, '#C93C35'), P('M26 60 L64 28 L102 60 v48 q0 8 -8 8 h-60 q-8 0 -8 -8z', K.wht),
      P('M64 10 L120 58 L110 70 L64 30 L18 70 L8 58z', K.red), R(54, 80, 20, 36, 4, K.brn), R(80, 72, 14, 14, 3, K.lsk)];
  });
  I('search', 'Search', 'interface', ['search', 'find', 'magnifier', 'zoom', 'lookup'], function () {
    return [R(76, 70, 16, 46, 8, K.drk, { tf: 'rotate(-45 84 93)' }), C(52, 52, 25, K.lsk, { op: 0.85 }),
      P(s.ringPath(52, 52, 36, 25), K.drk, { fr: 'evenodd' }), El(44, 42, 6, 10, K.wht, { flat: 1, op: 0.6, tf: 'rotate(40 44 42)' })];
  });
  I('user', 'User', 'interface', ['user', 'profile', 'account', 'person', 'avatar'], function () {
    return [P('M20 116 q0 -44 44 -44 q44 0 44 44z', K.blu), C(64, 40, 24, K.blu)];
  });
  I('settings', 'Settings', 'interface', ['settings', 'gear', 'configuration', 'options', 'setup'], function () {
    return [P(s.gearPath(64, 64, 52, 42, 8, 16), K.gry, { fr: 'evenodd' })];
  });
  I('menu', 'Menu', 'interface', ['menu', 'hamburger', 'navigation', 'list', 'more'], function () {
    return [R(16, 24, 96, 16, 8, K.drk), R(16, 56, 96, 16, 8, K.drk), R(16, 88, 96, 16, 8, K.drk)];
  });
  I('close', 'Close', 'interface', ['close', 'cancel', 'remove', 'exit', 'x'], function () { return [C(64, 64, 50, K.red), S('M46 46 L82 82 M82 46 L46 82', K.wht, 10)]; });
  I('check', 'Check / Success', 'interface', ['check', 'ok', 'done', 'success', 'approve', 'tick'], function () { return [C(64, 64, 50, K.grn), S('M40 66 l16 16 l32 -34', K.wht, 10)]; });
  I('add', 'Add', 'interface', ['add', 'plus', 'new', 'create', 'insert'], function () { return [C(64, 64, 50, K.blu), S('M64 40 v48 M40 64 h48', K.wht, 10)]; });
  I('minus', 'Minus', 'interface', ['minus', 'remove', 'subtract', 'collapse'], function () { return [C(64, 64, 50, K.org), S('M40 64 h48', K.wht, 10)]; });
  I('edit', 'Edit (Pencil)', 'interface', ['edit', 'pencil', 'write', 'modify', 'update'], function () { return H.pencil('translate(64 64) rotate(45) scale(1.15)'); });
  I('delete', 'Delete', 'interface', ['delete', 'trash', 'bin', 'remove', 'dustbin'], function () {
    return [R(50, 12, 28, 16, 5, '#C93C35'), R(18, 24, 92, 14, 6, K.red), P('M26 44 h76 l-6 64 q-1 8 -9 8 h-46 q-8 0 -9 -8z', K.red),
      R(46, 56, 6, 46, 3, '#C93C35', { flat: 1 }), R(61, 56, 6, 46, 3, '#C93C35', { flat: 1 }), R(76, 56, 6, 46, 3, '#C93C35', { flat: 1 })];
  });
  I('refresh', 'Refresh', 'interface', ['refresh', 'reload', 'sync', 'update', 'repeat'], function () {
    return [S('M98 50 a36 36 0 0 0 -66 -4', K.grn, 10, { m: 1, cap: 'butt' }), P('M20 42 h24 l-12 18z', K.grn),
      S('M30 78 a36 36 0 0 0 66 4', K.grn, 10, { m: 1, cap: 'butt' }), P('M84 86 h24 l-12 -18z', K.grn)];
  });
  I('filter', 'Filter', 'interface', ['filter', 'funnel', 'sort', 'refine'], function () { return [P('M14 20 q0 -6 6 -6 h88 q6 0 6 6 q0 4 -4 8 l-34 36 v40 l-24 12 v-52 l-34 -36 q-4 -4 -4 -8z', K.blu)]; });
  I('bookmark', 'Bookmark', 'interface', ['bookmark', 'save', 'saved', 'favorite', 'tag'], function () { return [P('M32 20 q0 -8 8 -8 h48 q8 0 8 8 v96 l-32 -24 l-32 24z', K.red)]; });
  I('link', 'Link', 'interface', ['link', 'url', 'chain', 'hyperlink', 'connect'], function () {
    var tf = 'rotate(-40 64 64)';
    return [S('M24 50 h30 a14 14 0 0 1 0 28 h-30 a14 14 0 0 1 0 -28z', K.blu, 9, { m: 1, tf: tf }), S('M74 50 h30 a14 14 0 0 1 0 28 h-30 a14 14 0 0 1 0 -28z', K.sky, 9, { m: 1, tf: tf })];
  });
  I('info', 'Information', 'interface', ['info', 'information', 'about', 'details', 'help'], function () { return [C(64, 64, 50, K.blu), C(64, 38, 7, K.wht, { flat: 1 }), R(57, 52, 14, 44, 6, K.wht, { flat: 1 })]; });
  I('warning', 'Warning', 'interface', ['warning', 'alert', 'caution', 'error', 'danger'], function () {
    return [P('M64 12 q6 0 9 6 l44 80 q4 10 -6 14 h-94 q-10 -4 -6 -14 l44 -80 q3 -6 9 -6z', K.yel), R(58, 42, 12, 38, 6, K.drk, { flat: 1 }), C(64, 94, 7, K.drk, { flat: 1 })];
  });
  I('help', 'Help', 'interface', ['help', 'question', 'faq', 'support', 'query'], function () { return [C(64, 64, 50, K.pur), T('?', 64, 86, 60, '#fff')]; });
  I('power', 'Power', 'interface', ['power', 'shutdown', 'on off', 'logout', 'exit'], function () {
    return [C(64, 64, 50, K.red), S('M46 46 a26 26 0 1 0 36 0', K.wht, 9), S('M64 34 v30', K.wht, 9)];
  });
  I('view', 'View (Eye)', 'interface', ['view', 'eye', 'show', 'visible', 'preview'], function () {
    return [P(H.EYE, K.wht), C(64, 64, 22, K.blu), C(64, 64, 10, K.drk), C(71, 57, 4, K.wht, { flat: 1 })];
  });
  I('hide', 'Hide (Eye Off)', 'interface', ['hide', 'eye off', 'hidden', 'invisible', 'password hide'], function () {
    return [P(H.EYE, K.lgr), C(64, 64, 22, K.gry), C(64, 64, 10, K.drk), S('M22 106 L106 22', K.red, 9)];
  });
  I('clock', 'Clock', 'interface', ['clock', 'time', 'hour', 'watch', 'history'], function () {
    return [C(64, 64, 50, K.drk), C(64, 64, 42, K.wht), R(62, 26, 4, 8, 2, K.drk, { flat: 1 }), R(62, 94, 4, 8, 2, K.drk, { flat: 1 }), R(26, 62, 8, 4, 2, K.drk, { flat: 1 }), R(94, 62, 8, 4, 2, K.drk, { flat: 1 }),
      S('M64 64 V38', K.drk, 5), S('M64 64 l18 12', K.drk, 5), C(64, 64, 5, K.red)];
  });
  I('alarm', 'Alarm Clock', 'interface', ['alarm', 'wake up', 'reminder', 'timer'], function () {
    return [P('M16 40 a22 22 0 0 1 30 -26z', K.red), P('M112 40 a22 22 0 0 0 -30 -26z', K.red), S('M36 104 l-10 12 M92 104 l10 12', K.drk, 6),
      C(64, 70, 44, K.red), C(64, 70, 35, K.wht), S('M64 70 V48', K.drk, 5), S('M64 70 l14 10', K.drk, 5), C(64, 70, 4.5, K.drk)];
  });
  I('battery', 'Battery', 'interface', ['battery', 'charge', 'power', 'energy'], function () {
    return [R(110, 52, 10, 24, 4, K.drk), R(8, 38, 102, 52, 12, K.drk), R(16, 46, 62, 36, 6, K.grn)];
  });
  I('wifi', 'Wi-Fi', 'interface', ['wifi', 'wireless', 'internet', 'signal', 'network'], function () {
    return [S('M13 53 a72 72 0 0 1 102 0', K.blu, 10, { m: 1 }), S('M30 70 a48 48 0 0 1 68 0', K.blu, 10, { m: 1 }), S('M47 87 a24 24 0 0 1 34 0', K.blu, 10, { m: 1 }), C(64, 106, 8, K.blu)];
  });
  I('dashboard', 'Dashboard', 'interface', ['dashboard', 'grid', 'apps', 'tiles', 'admin panel'], function () {
    return [R(14, 14, 46, 46, 10, K.blu), R(68, 14, 46, 46, 10, K.org), R(14, 68, 46, 46, 10, K.grn), R(68, 68, 46, 46, 10, K.pur)];
  });
  I('list', 'List', 'interface', ['list', 'items', 'tasks', 'bullet', 'menu'], function () {
    var a = [];
    [32, 64, 96].forEach(function (y, i) { a.push(C(24, y, 9, [K.blu, K.grn, K.org][i]), R(40, y - 7, 74, 14, 7, K.lgr)); });
    return a;
  });
  I('move-arrows', 'Move Arrows', 'interface', ['move', 'drag', 'arrows', 'navigation', 'pan', 'directions'], function () {
    return [S('M64 24 v80 M24 64 h80', K.blu, 9, { m: 1 }), P('M64 6 l17 20 h-34z', K.blu), P('M64 122 l17 -20 h-34z', K.blu),
      P('M6 64 l20 -17 v34z', K.blu), P('M122 64 l-20 -17 v34z', K.blu), C(64, 64, 11, K.sky)];
  });
  I('external-link', 'External Link', 'interface', ['external link', 'open', 'new tab', 'redirect', 'share'], function () {
    return [S('M56 24 h-28 q-10 0 -10 10 v60 q0 10 10 10 h60 q10 0 10 -10 v-28', K.drk, 8), S('M62 66 L100 28', K.blu, 9), P('M78 14 h36 v36z', K.blu)];
  });
  I('logout', 'Logout', 'interface', ['logout', 'sign out', 'exit', 'leave'], function () {
    return [R(14, 14, 58, 100, 8, K.brn), R(22, 22, 42, 84, 4, '#8A5530', { flat: 1 }), C(56, 66, 4, K.yel), S('M64 64 h40', K.red, 9), P('M96 46 l22 18 l-22 18z', K.red)];
  });
  I('toggle-switch', 'Toggle Switch', 'interface', ['toggle', 'switch', 'on', 'enable', 'settings'], function () { return [R(12, 38, 104, 52, 26, K.grn), C(90, 64, 20, K.wht)]; });
  I('sliders', 'Sliders (Preferences)', 'interface', ['sliders', 'preferences', 'adjust', 'controls', 'customize'], function () {
    return [S('M20 34 h88 M20 64 h88 M20 94 h88', K.lgr, 7), C(46, 34, 12, K.blu), C(84, 64, 12, K.org), C(58, 94, 12, K.grn)];
  });
  I('globe', 'Globe', 'interface', ['globe', 'world', 'internet', 'language', 'international', 'web'], function () { return H.globe(64, 64, 50, K.blu, K.lsk); });
  I('compass', 'Compass', 'interface', ['compass', 'explore', 'direction', 'navigation', 'discover'], function () {
    return [C(64, 64, 50, K.drk), C(64, 64, 42, K.wht), P('M64 24 L76 64 H52Z', K.red, { tf: 'rotate(40 64 64)' }), P('M64 104 L76 64 H52Z', K.gry, { tf: 'rotate(40 64 64)' }), C(64, 64, 5, K.drk)];
  });
  I('map', 'Map', 'interface', ['map', 'route', 'directions', 'location', 'travel'], function () {
    return [P('M10 30 l36 -12 v80 l-36 12z', K.grn), P('M46 18 l36 12 v80 l-36 -12z', '#7CD992'), P('M82 30 l36 -12 v80 l-36 12z', K.grn),
      S('M22 92 q20 -10 30 -30 q10 -20 40 -18', K.wht, 3, { dash: '6 5' }), P('M92 52 q-12 -14 -12 -22 a12 12 0 0 1 24 0 q0 8 -12 22z', K.red), C(92, 30, 4, K.wht, { flat: 1 })];
  });

  /* ================= MEDIA CONTROLS ================= */
  I('play', 'Play', 'media', ['play', 'start', 'video', 'resume', 'media'], function () { return [P('M34 20 q0 -10 9 -5 l62 42 q8 7 0 14 l-62 42 q-9 5 -9 -5z', K.grn)]; });
  I('pause', 'Pause', 'media', ['pause', 'hold', 'media', 'break'], function () { return [R(26, 18, 26, 92, 8, K.org), R(76, 18, 26, 92, 8, K.org)]; });
  I('stop', 'Stop', 'media', ['stop', 'end', 'media', 'halt'], function () { return [R(20, 20, 88, 88, 14, K.red)]; });
  I('next', 'Next', 'media', ['next', 'forward', 'skip', 'fast forward'], function () { return [P('M14 30 q0 -6 5 -3 l45 34 q4 3 0 6 l-45 34 q-5 3 -5 -3z', K.blu), P('M62 30 q0 -6 5 -3 l45 34 q4 3 0 6 l-45 34 q-5 3 -5 -3z', K.blu)]; });
  I('previous', 'Previous', 'media', ['previous', 'back', 'rewind', 'skip back'], function () {
    return [P('M14 30 q0 -6 5 -3 l45 34 q4 3 0 6 l-45 34 q-5 3 -5 -3z', K.pur, { tf: 'rotate(180 64 64)' }), P('M62 30 q0 -6 5 -3 l45 34 q4 3 0 6 l-45 34 q-5 3 -5 -3z', K.pur, { tf: 'rotate(180 64 64)' })];
  });
  I('volume', 'Volume', 'media', ['volume', 'speaker', 'sound', 'audio', 'loud'], function () {
    return [P('M18 46 h20 l30 -26 v88 l-30 -26 h-20 q-6 0 -6 -6 v-24 q0 -6 6 -6z', K.blu), S('M82 46 q10 18 0 36', K.sky, 7), S('M96 32 q20 32 0 64', K.sky, 7)];
  });
  I('mute', 'Mute', 'media', ['mute', 'silent', 'no sound', 'volume off'], function () {
    return [P('M18 46 h20 l30 -26 v88 l-30 -26 h-20 q-6 0 -6 -6 v-24 q0 -6 6 -6z', K.gry), S('M84 48 l28 32 M112 48 l-28 32', K.red, 8)];
  });

  /* ================= OPERATING SYSTEMS (generic designs, not official logos) ================= */
  I('windows-os', 'Windows OS', 'os', ['windows', 'windows 10', 'windows 11', 'microsoft', 'pc', 'operating system', 'desktop os'], function () {
    return [R(14, 14, 100, 100, 26, '#0A74DA'), R(30, 30, 68, 50, 7, K.wht), R(30, 30, 68, 12, 0, '#BFE3FF', { flat: 1 }),
      C(86, 36, 2.6, K.red, { flat: 1 }), C(78, 36, 2.6, K.yel, { flat: 1 }), R(38, 50, 24, 22, 3, '#7CC0FF', { flat: 1 }), R(66, 50, 24, 9, 3, '#7CC0FF', { flat: 1 }), R(66, 63, 24, 9, 3, '#7CC0FF', { flat: 1 }),
      T('WINDOWS', 64, 101, 14, '#fff')];
  });
  I('linux-os', 'Linux (Penguin)', 'os', ['linux', 'penguin', 'ubuntu', 'debian', 'server os', 'open source', 'operating system'], function () {
    return [El(48, 113, 13, 6, K.org), El(80, 113, 13, 6, K.org),
      El(32, 80, 8, 22, K.blk, { tf: 'rotate(18 32 80)' }), El(96, 80, 8, 22, K.blk, { tf: 'rotate(-18 96 80)' }),
      El(64, 78, 32, 38, K.blk), El(64, 86, 22, 28, K.wht), C(64, 36, 23, K.blk),
      El(56, 34, 6, 7, K.wht), El(72, 34, 6, 7, K.wht), C(57, 35, 2.8, K.blk, { flat: 1 }), C(71, 35, 2.8, K.blk, { flat: 1 }),
      P('M55 45 q9 -4 18 0 l-9 9z', K.yel)];
  });
  I('android-os', 'Android OS', 'os', ['android', 'mobile os', 'google', 'apk', 'smartphone', 'operating system'], function () {
    return [R(14, 14, 100, 100, 26, '#3DDC84'), R(42, 22, 44, 66, 9, K.wht), R(47, 30, 34, 46, 4, '#1F8A4C', { flat: 1 }),
      R(58, 80, 12, 3, 1.5, K.gry, { flat: 1 }), S('M54 46 l6 6 l-6 6 M66 58 h10', '#3DDC84', 3), T('ANDROID', 64, 104, 14, '#fff')];
  });
  I('macos', 'macOS', 'os', ['mac', 'macos', 'apple computer', 'macbook', 'operating system'], function () {
    return [R(14, 14, 100, 100, 26, '#2A3142'), R(26, 30, 76, 46, 8, '#D5DBE5'), C(36, 39, 3.2, '#FF5F57', { flat: 1 }), C(46, 39, 3.2, '#FEBC2E', { flat: 1 }), C(56, 39, 3.2, '#28C840', { flat: 1 }),
      R(34, 50, 60, 18, 4, '#A9B6CC', { flat: 1 }), T('macOS', 64, 102, 20, '#fff')];
  });
  I('ios', 'iOS (iPhone)', 'os', ['ios', 'iphone', 'mobile os', 'apple phone', 'operating system'], function () {
    var a = [R(14, 14, 100, 100, 26, '#EEF2F7'), R(40, 14, 48, 78, 10, K.drk), R(44, 22, 40, 62, 5, '#7C9BFF')];
    [[48, K.grn], [58, K.yel], [68, K.red], [78, K.sky]].forEach(function (c, i) { a.push(R(c[0] - 4, 28, 8, 8, 2.4, c[1], { flat: 1 }), R(c[0] - 4, 40, 8, 8, 2.4, [K.pur, K.org, K.tea, K.pnk][i], { flat: 1 })); });
    a.push(T('iOS', 64, 108, 15, K.drk));
    return a;
  });
})(typeof module === 'object' && module.exports ? require('./icon-engine.js') : self.IconEngine);
