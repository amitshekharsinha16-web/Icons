/*! Ultimate 3D Icon Library - icon designs part 2 (communication, security, transport, medical, e-commerce, social)
 * All designs are original vector drawings. (c) Amit Shekhar Sinha / Amrit Tech Soft Pvt Ltd - MIT */
(function (E) {
  'use strict';
  var s = E.shapes, K = E.K, H = E.h, R = s.R, C = s.C, El = s.E, P = s.P, T = s.T, S = s.S, tfAll = s.tfAll;
  var I = E.define;
  var SHIELD = 'M64 10 L108 26 v32 q0 38 -44 60 q-44 -22 -44 -60 v-32z';
  var BUBBLE = 'M24 22 h80 q12 0 12 12 v40 q0 12 -12 12 h-46 l-22 18 v-18 h-12 q-12 0 -12 -12 v-40 q0 -12 12 -12z';
  var EYE = 'M8 64 q56 -60 112 0 q-56 60 -112 0z';
  H.SHIELD = SHIELD; H.EYE = EYE;

  /* ================= COMMUNICATION ================= */
  I('email', 'Email', 'communication', ['mail', 'email', 'envelope', 'inbox', 'letter'], function () {
    return [R(12, 28, 104, 74, 10, K.yel), P('M12 38 L64 74 L116 38 v-2 q0 -8 -8 -8 h-88 q-8 0 -8 8z', '#F2B12C')];
  });
  I('phone-call', 'Phone Call', 'communication', ['phone', 'call', 'telephone', 'contact', 'mobile'], function () {
    return [P('M30 14 h14 q6 0 7 6 l4 20 q1 6 -4 9 l-9 6 q8 20 32 32 l6 -9 q3 -5 9 -4 l20 4 q6 1 6 7 v14 q0 10 -10 10 q-48 0 -80 -32 Q16 58 20 24 q0 -10 10 -10z', K.grn)];
  });
  I('mobile-message', 'Mobile Message', 'communication', ['sms', 'text message', 'mobile chat', 'messenger', 'whatsapp alternative'], function () {
    return [R(18, 18, 54, 98, 10, K.drk), R(23, 28, 44, 78, 5, K.lsk), R(29, 50, 22, 6, 3, K.wht, { flat: 1 }), R(29, 62, 30, 6, 3, K.wht, { flat: 1 }),
      P('M58 18 h46 q10 0 10 10 v26 q0 10 -10 10 h-24 l-14 12 v-12 h-8 q-10 0 -10 -10 v-26 q0 -10 10 -10z', K.grn),
      C(70, 41, 3.5, K.wht, { flat: 1 }), C(81, 41, 3.5, K.wht, { flat: 1 }), C(92, 41, 3.5, K.wht, { flat: 1 })];
  });
  I('message', 'Message', 'communication', ['message', 'comment', 'reply', 'bubble', 'typing'], function () {
    return [P(BUBBLE, K.blu), C(44, 54, 6, K.wht, { flat: 1 }), C(64, 54, 6, K.wht, { flat: 1 }), C(84, 54, 6, K.wht, { flat: 1 })];
  });
  I('chat', 'Chat', 'communication', ['chat', 'conversation', 'talk', 'support', 'discussion'], function () {
    return [P('M52 14 h54 q10 0 10 10 v30 q0 10 -10 10 h-6 v12 l-14 -12 h-34 q-10 0 -10 -10 v-30 q0 -10 10 -10z', K.grn),
      P('M20 44 h54 q10 0 10 10 v30 q0 10 -10 10 h-34 l-14 12 v-12 h-6 q-10 0 -10 -10 v-30 q0 -10 10 -10z', K.blu),
      R(30, 60, 40, 6, 3, K.wht, { flat: 1 }), R(30, 72, 26, 6, 3, K.wht, { flat: 1 })];
  });
  I('notification', 'Notification Bell', 'communication', ['bell', 'notification', 'alert', 'reminder', 'alarm'], function () {
    return [C(64, 98, 10, K.org), P('M64 14 q6 0 6 6 v3 q22 6 22 32 v22 l10 12 v4 h-76 v-4 l10 -12 v-22 q0 -26 22 -32 v-3 q0 -6 6 -6z', K.yel),
      C(96, 28, 15, K.red), T('3', 96, 34, 17, '#fff')];
  });
  I('video-call', 'Video Call', 'communication', ['video', 'camera', 'meeting', 'zoom call', 'conference'], function () {
    return [R(12, 34, 74, 60, 12, K.blu), P('M90 58 l24 -16 q4 -2 4 2 v40 q0 4 -4 2 l-24 -16z', '#2F6FD8'), C(30, 50, 5, K.wht, { flat: 1, op: 0.8 })];
  });
  I('contact-book', 'Contact Book', 'communication', ['contacts', 'address book', 'phone book', 'directory'], function () {
    return [R(96, 24, 12, 14, 3, K.org), R(96, 44, 12, 14, 3, K.yel), R(96, 64, 12, 14, 3, K.pnk),
      R(24, 12, 78, 104, 10, K.tea), C(63, 50, 13, K.wht), P('M39 90 q0 -24 24 -24 q24 0 24 24z', K.wht)];
  });
  I('location', 'Location Pin', 'communication', ['location', 'map pin', 'address', 'place', 'marker', 'gps'], function () {
    return [El(64, 116, 22, 5, K.drk, { flat: 1, op: 0.25 }), P('M64 116 q-40 -44 -40 -70 a40 40 0 0 1 80 0 q0 26 -40 70z', K.red), C(64, 46, 14, K.wht)];
  });
  I('calendar', 'Calendar', 'communication', ['calendar', 'date', 'schedule', 'event', 'planner'], function () {
    var a = [R(14, 22, 100, 92, 12, K.wht), P('M14 34 q0 -12 12 -12 h76 q12 0 12 12 v14 h-100z', K.red), R(36, 12, 8, 20, 4, K.gry), R(84, 12, 8, 20, 4, K.gry)];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) a.push(R(26 + c * 20, 58 + r * 17, 14, 11, 3, (r === 1 && c === 2) ? K.blu : K.lgr));
    return a;
  });
  I('send', 'Send (Paper Plane)', 'communication', ['send', 'paper plane', 'submit', 'telegram style', 'share'], function () {
    return [P('M10 58 L118 12 L56 82z', '#EEF2F7'), P('M56 82 L118 12 L86 110z', '#CBD5E1'), P('M56 82 L62 112 L74 94z', K.gry)];
  });
  I('megaphone', 'Megaphone', 'communication', ['announcement', 'megaphone', 'marketing', 'broadcast', 'promotion'], function () {
    return [R(38, 76, 14, 28, 5, K.drk), R(12, 46, 22, 36, 7, K.gry), P('M30 48 L92 20 v88 L30 80z', K.red), El(92, 64, 9, 44, '#C53A33')];
  });
  I('support-headset', 'Customer Support', 'communication', ['support', 'helpdesk', 'call center', 'customer care', 'headset'], function () {
    return [S('M26 72 v-12 a38 38 0 0 1 76 0 v12', K.drk, 8, { m: 1 }), S('M102 96 q0 18 -24 18 h-6', K.drk, 4), C(66, 114, 6, K.drk),
      R(14, 60, 24, 38, 10, K.blu), R(90, 60, 24, 38, 10, K.blu)];
  });

  /* ================= SECURITY ================= */
  I('security-shield', 'Security Shield', 'security', ['shield', 'security', 'protection', 'safe', 'verified'], function () {
    return [P(SHIELD, K.blu), S('M44 62 l14 14 l26 -28', K.wht, 9)];
  });
  I('password', 'Password', 'security', ['password', 'login', 'pin', 'credentials', 'secret'], function () {
    return [R(8, 38, 112, 52, 14, K.drk), C(30, 64, 6, K.wht), C(48, 64, 6, K.wht), C(66, 64, 6, K.wht), C(84, 64, 6, K.wht), R(98, 50, 4, 28, 2, K.sky)];
  });
  I('lock', 'Lock', 'security', ['lock', 'locked', 'secure', 'private', 'padlock'], function () {
    return [S('M42 56 v-14 a22 22 0 0 1 44 0 v14', K.gry, 11, { m: 1 }), R(24, 52, 80, 64, 13, K.yel), C(64, 78, 8, K.drk, { flat: 1 }), R(60, 80, 8, 18, 3, K.drk, { flat: 1 })];
  });
  I('unlock', 'Unlock', 'security', ['unlock', 'open', 'unlocked', 'access'], function () {
    return [S('M86 54 V40 a22 22 0 0 0 -44 0 v-2', K.gry, 11, { m: 1, tf: 'translate(0 -6)' }), R(24, 52, 80, 64, 13, K.grn), C(64, 78, 8, K.drk, { flat: 1 }), R(60, 80, 8, 18, 3, K.drk, { flat: 1 })];
  });
  I('fingerprint', 'Fingerprint', 'security', ['fingerprint', 'biometric', 'touch id', 'scan', 'identity'], function () {
    return [R(10, 10, 108, 108, 30, K.lsk),
      S('M28 80 q-6 -12 -4 -24 a40 40 0 0 1 80 2 v6', K.blu, 5), S('M40 98 q-8 -16 -6 -34 a30 30 0 0 1 60 0 q0 14 -4 26', K.blu, 5),
      S('M54 108 q-10 -18 -10 -42 a20 20 0 0 1 40 0 q0 22 -8 38', K.blu, 5), S('M64 66 q0 26 -6 42', K.blu, 5)];
  });
  I('face-recognition', 'Face Recognition', 'security', ['face id', 'face recognition', 'biometric', 'scan', 'camera'], function () {
    return [S('M14 40 v-14 q0 -12 12 -12 h14 M88 14 h14 q12 0 12 12 v14 M114 88 v14 q0 12 -12 12 h-14 M40 114 h-14 q-12 0 -12 -12 v-14', K.tea, 7),
      C(64, 62, 28, K.skn), P('M36 58 a28 28 0 0 1 56 0 q-10 -12 -28 -12 q-18 0 -28 12z', K.brn),
      C(54, 64, 3.5, K.drk, { flat: 1 }), C(74, 64, 3.5, K.drk, { flat: 1 }), S('M55 76 q9 8 18 0', K.drk, 3),
      R(18, 88, 92, 4, 2, K.tea, { flat: 1, op: 0.85 })];
  });
  I('antivirus', 'Antivirus', 'security', ['antivirus', 'virus', 'malware', 'protection', 'scan'], function () {
    return [P(SHIELD, K.grn), S('M50 56 l-10 -6 M50 70 h-12 M52 84 l-10 6 M78 56 l10 -6 M78 70 h12 M76 84 l10 6', K.drk, 3.5),
      C(64, 50, 8, K.drk), El(64, 72, 13, 18, K.drk), S('M40 94 L90 40', K.red, 7)];
  });
  I('firewall', 'Firewall', 'security', ['firewall', 'network security', 'wall', 'block', 'protection'], function () {
    var a = [P('M64 10 q30 24 22 50 q-2 -10 -10 -14 q2 14 -10 20 q-10 -4 -10 -18 q-8 8 -6 20 q-14 -10 -10 -28 q4 -18 24 -30z', K.org),
      P('M62 34 q12 12 8 26 q-8 4 -14 0 q-4 -14 6 -26z', K.yel)];
    var rows = [[60, [[10, 34], [46, 36], [84, 34]]], [78, [[10, 16], [28, 34], [64, 34], [100, 18]]], [96, [[10, 34], [46, 36], [84, 34]]]];
    rows.forEach(function (r, ri) { r[1].forEach(function (b, bi) { a.push(R(b[0], r[0], b[1], 16, 3, (ri + bi) % 2 ? K.red : '#D9443C')); }); });
    return a;
  });
  I('authentication', 'Two-Factor Authentication', 'security', ['2fa', 'otp', 'authentication', 'verification', 'login'], function () {
    return [R(28, 10, 52, 102, 11, K.drk), R(33, 20, 42, 82, 5, K.lsk), R(38, 50, 32, 18, 5, K.wht),
      C(46, 59, 2.8, K.drk, { flat: 1 }), C(54, 59, 2.8, K.drk, { flat: 1 }), C(62, 59, 2.8, K.drk, { flat: 1 }),
      C(90, 90, 22, K.grn), S('M80 90 l7 7 l13 -14', K.wht, 5)];
  });
  I('privacy', 'Privacy', 'security', ['privacy', 'hidden', 'confidential', 'gdpr', 'data protection'], function () {
    return [P(SHIELD, K.pur), P('M34 62 q30 -30 60 0 q-30 30 -60 0z', K.wht, { flat: 1 }), C(64, 62, 9, K.pur, { flat: 1 }), S('M40 86 L88 38', K.wht, 5)];
  });
  I('key', 'Key', 'security', ['key', 'access', 'unlock', 'license key', 'password'], function () {
    return [R(50, 58, 64, 13, 4, K.yel), R(90, 69, 9, 15, 2, K.yel), R(104, 69, 9, 11, 2, K.yel),
      P(s.ringPath(36, 64, 24, 9), K.yel, { fr: 'evenodd' })];
  });
  I('cctv', 'CCTV Camera', 'security', ['cctv', 'surveillance', 'security camera', 'monitoring'], function () {
    var tf = 'rotate(14 53 41)';
    return [R(98, 28, 14, 44, 4, K.gry), S('M78 50 H100', K.gry, 7),
      R(16, 18, 76, 8, 4, K.lgr, { tf: tf }), R(18, 26, 70, 30, 10, K.wht, { tf: tf }), R(10, 28, 14, 26, 5, K.drk, { tf: tf }), C(17, 41, 5, K.blu, { tf: tf }),
      C(80, 34, 3, K.red, { flat: 1, tf: tf })];
  });
  I('vault', 'Safe Vault', 'security', ['safe', 'vault', 'locker', 'bank', 'secure storage'], function () {
    return [R(24, 106, 14, 10, 2, K.drk), R(90, 106, 14, 10, 2, K.drk), R(14, 14, 100, 94, 12, K.gry), R(22, 22, 84, 78, 8, K.lgr),
      C(64, 61, 22, K.drk), C(64, 61, 13, K.gry), S('M64 39 v-6 M64 83 v6 M42 61 h-6 M86 61 h6', K.drk, 4), R(94, 48, 6, 26, 3, K.drk)];
  });

  /* ================= TRANSPORT ================= */
  I('car', 'Car', 'transport', ['car', 'vehicle', 'auto', 'taxi', 'drive'], function () {
    return [P('M14 92 q-4 0 -4 -6 v-14 q0 -8 8 -10 l18 -4 l14 -20 q4 -6 12 -6 h28 q8 0 12 6 l14 20 h8 q10 0 10 10 v18 q0 6 -6 6z', K.red),
      P('M42 56 l10 -16 q2 -3 6 -3 h10 v19z', K.lsk), P('M74 37 h12 q4 0 6 3 l10 16 h-28z', K.lsk), R(110, 66, 6, 7, 2, K.yel),
      C(36, 92, 13, K.drk), C(36, 92, 6, K.lgr), C(94, 92, 13, K.drk), C(94, 92, 6, K.lgr)];
  });
  I('bike', 'Motorbike', 'transport', ['bike', 'motorbike', 'motorcycle', 'scooter', 'two wheeler'], function () {
    return [S('M30 86 L56 64 L82 64 L98 86', K.gry, 6), S('M92 40 L100 86', K.gry, 5), S('M86 38 l12 -6', K.drk, 5),
      R(54, 60, 26, 18, 5, K.gry), El(68, 54, 20, 11, K.red), R(38, 46, 26, 9, 4.5, K.drk), C(100, 48, 4.5, K.yel),
      C(30, 86, 20, K.drk), C(30, 86, 9, K.lgr), C(100, 86, 20, K.drk), C(100, 86, 9, K.lgr)];
  });
  I('bus', 'Bus', 'transport', ['bus', 'school bus', 'public transport', 'travel'], function () {
    return [R(22, 100, 18, 16, 4, K.drk), R(88, 100, 18, 16, 4, K.drk), R(14, 16, 100, 90, 14, K.yel), R(22, 24, 84, 36, 6, K.lsk),
      R(14, 64, 100, 7, 0, K.org, { flat: 1 }), C(30, 86, 7, K.wht), C(98, 86, 7, K.wht), R(48, 82, 32, 8, 3, K.drk), R(8, 30, 6, 14, 3, K.drk), R(114, 30, 6, 14, 3, K.drk)];
  });
  I('truck', 'Truck', 'transport', ['truck', 'lorry', 'cargo', 'logistics', 'shipping'], function () {
    return [R(8, 30, 74, 60, 6, K.blu), P('M84 46 h18 q6 0 9 6 l9 14 v24 h-36z', K.red), P('M90 52 h11 l8 13 h-19z', K.lsk),
      C(30, 94, 12, K.drk), C(30, 94, 5, K.lgr), C(98, 94, 12, K.drk), C(98, 94, 5, K.lgr)];
  });
  I('train', 'Train', 'transport', ['train', 'railway', 'metro', 'locomotive'], function () {
    return [S('M42 100 L30 118 M86 100 L98 118', K.drk, 5), R(24, 10, 80, 92, 18, K.blu), R(34, 22, 60, 32, 6, K.lsk),
      R(24, 62, 80, 6, 0, K.wht, { flat: 1, op: 0.8 }), C(42, 80, 7, K.yel), C(86, 80, 7, K.yel), R(54, 76, 20, 8, 3, K.drk)];
  });
  I('airplane', 'Airplane', 'transport', ['airplane', 'flight', 'plane', 'travel', 'airport'], function () {
    return [P('M64 44 L120 72 v10 L64 64 L8 82 v-10z', '#E8862A'), P('M64 94 L88 108 v7 L64 106 L40 115 v-7z', '#E8862A'), El(64, 64, 10, 56, K.org)];
  });
  I('delivery', 'Delivery Parcel', 'transport', ['delivery', 'parcel', 'package', 'courier', 'box', 'shipping'], function () {
    return [S('M6 62 h16 M10 76 h14 M6 90 h16', K.gry, 4), P('M90 46 l16 -18 v60 l-16 18z', '#C28A52'), P('M30 46 l16 -18 h60 l-16 18z', '#E8B97E'),
      R(30, 46, 60, 60, 3, '#D9A066'), P('M52 46 l16 -18 h14 l-16 18z', '#F3D6A6', { flat: 1 }), R(52, 46, 14, 26, 0, '#F3D6A6', { flat: 1 })];
  });
  I('fuel', 'Fuel Pump', 'transport', ['fuel', 'petrol', 'diesel', 'gas station', 'pump'], function () {
    return [S('M80 40 h10 q8 0 8 8 v40 q0 8 6 8', K.drk, 5), R(98, 70, 10, 24, 3, K.gry),
      R(24, 18, 56, 92, 10, K.red), R(34, 28, 36, 26, 4, K.wht), R(18, 104, 68, 12, 4, K.drk),
      P('M52 66 q10 12 10 18 a10 10 0 0 1 -20 0 q0 -6 10 -18z', K.yel)];
  });
  I('gps-navigation', 'GPS Navigation', 'transport', ['gps', 'navigation', 'direction', 'route', 'navigator'], function () {
    return [C(64, 64, 52, '#DCE8FF'), P('M64 22 L94 100 L64 84 L34 100z', K.blu)];
  });
  I('ship', 'Ship', 'transport', ['ship', 'boat', 'cruise', 'sea', 'port'], function () {
    return [R(70, 26, 14, 28, 3, K.org), R(34, 50, 58, 24, 4, K.wht), R(42, 58, 8, 8, 2, K.lsk, { flat: 1 }), R(56, 58, 8, 8, 2, K.lsk, { flat: 1 }), R(70, 58, 8, 8, 2, K.lsk, { flat: 1 }),
      P('M10 72 h108 l-16 30 q-2 4 -6 4 h-64 q-4 0 -6 -4z', K.nav), S('M8 114 q10 -6 20 0 q10 6 20 0 q10 -6 20 0 q10 6 20 0 q10 -6 20 0 q10 6 12 2', K.sky, 4)];
  });
  I('traffic-light', 'Traffic Light', 'transport', ['traffic', 'signal', 'transportation', 'road', 'stop light'], function () {
    return [R(42, 8, 44, 110, 14, K.drk), C(64, 31, 12, K.red), C(64, 63, 12, K.yel), C(64, 95, 12, K.grn)];
  });

  /* ================= MEDICAL ================= */
  I('hospital', 'Hospital', 'medical', ['hospital', 'clinic', 'healthcare', 'medical center'], function () {
    var a = [R(18, 36, 92, 78, 6, K.wht), R(42, 10, 44, 34, 8, K.red), R(59, 16, 10, 22, 2, K.wht, { flat: 1 }), R(53, 22, 22, 10, 2, K.wht, { flat: 1 })];
    [28, 92].forEach(function (x) { [52, 72].forEach(function (y) { a.push(R(x - 4, y, 16, 12, 2, K.lsk, { flat: 1 })); }); });
    a.push(R(48, 52, 32, 12, 2, K.lsk, { flat: 1 }), R(50, 84, 28, 30, 3, K.sky), R(10, 112, 108, 6, 3, K.gry));
    return a;
  });
  I('doctor', 'Doctor', 'medical', ['doctor', 'physician', 'medical staff', 'surgeon'], function () {
    return H.person(K.wht, { hair: K.drk }).concat([P('M54 79 L64 92 L74 79z', K.sky), S('M50 80 q-4 26 14 28 q18 -2 14 -28', K.drk, 3), C(64, 108, 4, K.gry),
      R(84, 92, 14, 14, 3, K.red), R(89, 95, 4, 8, 1, K.wht, { flat: 1 }), R(87, 97, 8, 4, 1, K.wht, { flat: 1 })]);
  });
  I('nurse', 'Nurse', 'medical', ['nurse', 'caregiver', 'medical staff', 'healthcare worker'], function () {
    return H.person(K.pnk, { hair: K.brn }).concat([P('M42 30 q22 -16 44 0 v-10 q-22 -12 -44 0z', K.wht), R(61, 18, 6, 10, 1, K.red, { flat: 1 }), R(59, 20, 10, 6, 1, K.red, { flat: 1 })]);
  });
  I('patient', 'Patient Bed', 'medical', ['patient', 'bed', 'ward', 'admit', 'hospital bed'], function () {
    return [S('M14 84 v24 M114 84 v24 M14 50 v34', K.drk, 5), R(10, 72, 108, 14, 4, K.gry), R(16, 60, 96, 16, 6, K.wht), R(18, 48, 28, 14, 7, K.lsk),
      C(34, 44, 11, K.skn), R(46, 54, 66, 22, 8, K.blu)];
  });
  I('medicine', 'Medicine Capsule', 'medical', ['medicine', 'capsule', 'pill', 'tablet', 'drug', 'pharmacy'], function () {
    var tf = 'rotate(-45 58 58)';
    return [P('M58 40 h-22 a18 18 0 0 0 0 36 h22z', K.red, { tf: tf }), P('M58 40 h22 a18 18 0 0 1 0 36 h-22z', K.wht, { tf: tf }),
      C(98, 98, 16, K.blu), R(86, 96, 24, 4, 2, '#2F6FD8', { flat: 1 })];
  });
  I('medical-report', 'Medical Report', 'medical', ['report', 'health record', 'diagnosis', 'ecg', 'lab report'], function () {
    return [R(22, 16, 84, 100, 10, K.blu), R(30, 28, 68, 80, 4, K.wht), R(44, 10, 40, 16, 6, K.gry),
      S('M36 64 h12 l6 -16 l8 30 l6 -14 h22', K.red, 4), R(38, 86, 52, 5, 2.5, K.lgr, { flat: 1 }), R(38, 96, 36, 5, 2.5, K.lgr, { flat: 1 }), R(38, 36, 30, 6, 3, K.lgr, { flat: 1 })];
  });
  I('laboratory', 'Laboratory Flask', 'medical', ['lab', 'laboratory', 'flask', 'chemistry', 'test', 'pathology'], function () {
    return [P('M52 14 h24 v6 h-4 v24 l28 48 q6 12 -8 14 h-56 q-14 -2 -8 -14 l28 -48 v-24 h-4z', '#E6EEF8'),
      P('M38 76 h52 l10 16 q6 12 -8 14 h-56 q-14 -2 -8 -14z', K.grn), C(56, 90, 4, K.wht, { flat: 1, op: 0.8 }), C(70, 84, 3, K.wht, { flat: 1, op: 0.8 }), C(64, 98, 2.5, K.wht, { flat: 1, op: 0.8 })];
  });
  I('microscope', 'Microscope', 'medical', ['microscope', 'research', 'lab', 'science', 'pathology'], function () {
    var tf = 'rotate(-28 50 42)';
    return [R(20, 104, 84, 12, 6, K.drk), S('M80 104 v-14 q0 -40 -30 -56', K.gry, 10, { m: 1 }), R(28, 78, 50, 8, 3, K.drk),
      R(42, 18, 16, 46, 5, K.lgr, { tf: tf }), R(45, 62, 10, 10, 2, K.drk, { tf: tf }), R(40, 8, 20, 12, 3, K.drk, { tf: tf }), C(80, 66, 6, K.blu)];
  });
  I('stethoscope', 'Stethoscope', 'medical', ['stethoscope', 'doctor', 'checkup', 'diagnosis'], function () {
    return [S('M38 18 v30 q0 26 26 26 q26 0 26 -26 v-30', K.gry, 6, { m: 1 }), C(38, 16, 6, K.drk), C(90, 16, 6, K.drk),
      S('M64 74 v18 q0 16 16 16 h4', K.gry, 6, { m: 1 }), C(96, 104, 14, K.lgr), C(96, 104, 7, K.gry)];
  });
  I('ambulance', 'Ambulance', 'medical', ['ambulance', 'emergency', '108', 'rescue', 'medical van'], function () {
    return [R(30, 22, 16, 10, 3, K.red), R(8, 32, 76, 64, 8, K.wht), P('M84 46 h18 q6 0 10 6 l10 14 v30 h-38z', K.wht), P('M90 52 h11 l8 13 h-19z', K.lsk),
      R(8, 74, 112, 8, 0, K.red, { flat: 1 }), R(36, 48, 20, 8, 2, K.red), R(42, 42, 8, 20, 2, K.red),
      C(30, 98, 12, K.drk), C(30, 98, 5, K.lgr), C(98, 98, 12, K.drk), C(98, 98, 5, K.lgr)];
  });
  I('syringe', 'Syringe', 'medical', ['injection', 'syringe', 'vaccine', 'needle'], function () {
    return tfAll([R(50, 8, 28, 6, 3, K.gry), R(60, 12, 8, 14, 2, K.gry), R(46, 24, 36, 6, 3, K.lgr), R(52, 28, 24, 58, 4, '#E6EEF8'),
      R(55, 52, 18, 31, 2, K.sky), R(62, 86, 4, 26, 2, K.gry)], 'rotate(45 64 64)');
  });
  I('heartbeat', 'Heartbeat', 'medical', ['heart', 'pulse', 'cardiology', 'health', 'ecg'], function () {
    return [P(H.HEART, K.red), S('M22 62 h22 l8 -14 l10 28 l8 -20 l6 6 h32', K.wht, 5)];
  });
  I('first-aid', 'First Aid Kit', 'medical', ['first aid', 'emergency kit', 'medical kit', 'safety'], function () {
    return [S('M48 36 v-10 q0 -6 6 -6 h20 q6 0 6 6 v10', K.drk, 7), R(14, 34, 100, 78, 12, K.red), R(55, 50, 18, 46, 4, K.wht), R(41, 64, 46, 18, 4, K.wht)];
  });

  /* ================= E-COMMERCE / PAYMENT / BANKING ================= */
  I('shopping-cart', 'Shopping Cart', 'ecommerce', ['cart', 'shopping', 'basket', 'ecommerce', 'checkout'], function () {
    return [S('M10 22 h14 l16 66 h62', K.drk, 6), P('M28 34 h86 l-10 40 q-2 6 -8 6 h-58z', K.org),
      S('M50 40 l3 36 M70 40 v36 M90 40 l-3 36', '#E07E1A', 3, { op: 0.8 }), C(46, 104, 8, K.drk), C(94, 104, 8, K.drk)];
  });
  I('shopping-bag', 'Shopping Bag', 'ecommerce', ['bag', 'shopping', 'store', 'purchase', 'sale'], function () {
    return [S('M46 50 v-16 a18 18 0 0 1 36 0 v16', K.drk, 5), R(20, 40, 88, 76, 12, K.pnk), C(46, 52, 4, K.drk, { flat: 1 }), C(82, 52, 4, K.drk, { flat: 1 })];
  });
  I('store', 'Store', 'ecommerce', ['shop', 'store', 'market', 'retail', 'dukaan'], function () {
    var a = [R(20, 48, 88, 66, 4, K.crm), R(30, 62, 32, 28, 3, K.lsk), R(70, 66, 26, 48, 3, K.blu), R(14, 24, 100, 24, 6, K.red)];
    [28, 56, 84].forEach(function (x) { a.push(R(x, 24, 14, 24, 0, K.wht, { flat: 1 })); });
    for (var i = 0; i < 7; i++) a.push(C(21 + i * 14, 48, 7, i % 2 ? K.wht : K.red));
    a.push(R(12, 112, 104, 6, 3, K.gry));
    return a;
  });
  I('gift', 'Gift Box', 'ecommerce', ['gift', 'present', 'offer', 'reward', 'surprise'], function () {
    return [El(50, 30, 16, 10, K.yel, { tf: 'rotate(-25 50 30)' }), El(78, 30, 16, 10, K.yel, { tf: 'rotate(25 78 30)' }),
      R(18, 54, 92, 58, 8, K.pur), R(12, 38, 104, 20, 6, '#B07BF0'), R(56, 38, 16, 74, 0, K.yel)];
  });
  I('wallet', 'Wallet', 'ecommerce', ['wallet', 'purse', 'money', 'payment', 'balance'], function () {
    return [R(22, 18, 60, 26, 4, K.blu), R(10, 30, 108, 80, 14, K.brn), P('M84 54 h34 v32 h-34 q-10 0 -10 -10 v-12 q0 -10 10 -10z', '#8A5530'), C(94, 70, 5, K.yel)];
  });
  I('credit-card', 'Credit Card', 'ecommerce', ['card', 'debit card', 'credit card', 'atm', 'payment'], function () {
    return [R(8, 26, 112, 76, 12, K.blu), R(8, 42, 112, 14, 0, K.drk, { flat: 1 }), R(22, 64, 22, 16, 4, K.yel), R(54, 70, 50, 5, 2.5, K.wht, { flat: 1, op: 0.8 }), R(22, 88, 30, 5, 2.5, K.wht, { flat: 1, op: 0.6 })];
  });
  I('money', 'Money (Cash)', 'ecommerce', ['cash', 'money', 'rupee', 'currency', 'notes'], function () {
    return [R(18, 22, 100, 58, 8, '#2F9E4B', { tf: 'rotate(-8 68 51)' }), R(10, 40, 108, 62, 8, K.grn), R(18, 48, 92, 46, 5, '#5BCB72', { flat: 1, op: 0.6 }),
      C(64, 71, 16, '#7ED895', { flat: 1 }), T('₹', 64, 79, 22, '#1E7B34')];
  });
  I('coin', 'Coin', 'ecommerce', ['coin', 'rupee', 'money', 'points', 'currency'], function () {
    return [C(64, 64, 48, K.yel), C(64, 64, 38, K.gld), T('₹', 64, 80, 46, '#9A6412')];
  });
  I('bank', 'Bank', 'ecommerce', ['bank', 'finance', 'banking', 'building'], function () {
    var a = [P('M10 46 L64 14 L118 46z', K.blu), C(64, 34, 7, K.yel), R(14, 46, 100, 8, 2, '#2F6FD8')];
    for (var i = 0; i < 4; i++) a.push(R(22 + i * 24, 58, 12, 40, 2, K.lgr));
    a.push(R(12, 98, 104, 8, 2, '#2F6FD8'), R(8, 106, 112, 10, 3, K.blu));
    return a;
  });
  I('payment-success', 'Payment Success', 'ecommerce', ['payment', 'paid', 'success', 'transaction', 'upi'], function () {
    return [R(8, 26, 96, 64, 10, K.blu, { tf: 'rotate(-8 56 58)' }), R(8, 40, 96, 12, 0, K.drk, { flat: 1, tf: 'rotate(-8 56 58)' }),
      R(18, 62, 18, 12, 3, K.yel, { tf: 'rotate(-8 56 58)' }), C(92, 88, 24, K.grn), S('M80 88 l8 8 l14 -15', K.wht, 6)];
  });
  I('discount-tag', 'Discount Tag', 'ecommerce', ['discount', 'sale', 'offer', 'price tag', 'coupon'], function () {
    return [P('M14 22 q0 -8 8 -8 h38 l52 52 q6 6 0 12 l-36 36 q-6 6 -12 0 l-52 -52z', K.red), C(34, 34, 7, K.wht), T('%', 72, 86, 30, '#fff', { tf: 'rotate(45 72 76)' })];
  });
  I('piggy-bank', 'Piggy Bank', 'ecommerce', ['savings', 'piggy bank', 'deposit', 'save money'], function () {
    return [S('M20 68 q-8 -2 -6 -10', K.pnk, 3), R(34, 90, 12, 20, 4, '#E0608F'), R(74, 90, 12, 20, 4, '#E0608F'),
      El(62, 72, 44, 34, K.pnk), P('M76 44 l6 -18 l12 16z', '#E0608F'), El(104, 72, 10, 13, '#F59ABB'),
      C(102, 68, 2, K.drk, { flat: 1 }), C(102, 76, 2, K.drk, { flat: 1 }), C(84, 60, 3.5, K.drk, { flat: 1 }), R(46, 40, 24, 5, 2.5, '#C44D7A', { flat: 1 }),
      C(58, 20, 12, K.yel), T('₹', 58, 25, 14, '#9A6412')];
  });
  I('qr-code', 'QR Code', 'ecommerce', ['qr', 'scan', 'upi', 'barcode', 'code'], function () {
    var a = [R(14, 14, 100, 100, 14, K.wht)];
    [[24, 24], [80, 24], [24, 80]].forEach(function (p) {
      a.push(R(p[0], p[1], 24, 24, 4, K.drk), R(p[0] + 5, p[1] + 5, 14, 14, 2, K.wht, { flat: 1 }), R(p[0] + 8, p[1] + 8, 8, 8, 1.5, K.drk, { flat: 1 }));
    });
    for (var x = 0; x < 10; x++) for (var y = 0; y < 10; y++) {
      if ((x < 3 && y < 3) || (x > 6 && y < 3) || (x < 3 && y > 6)) continue;
      if ((x * 7 + y * 13 + x * y) % 5 < 2) a.push(R(24 + x * 8 + 1, 24 + y * 8 + 1, 6.5, 6.5, 1.5, K.drk, { flat: 1 }));
    }
    return a;
  });

  /* ================= SOCIAL & EMOJI ================= */
  var THUMB = [P('M20 58 h18 v54 h-18 q-6 0 -6 -6 v-42 q0 -6 6 -6z', '#2F6FD8'),
    P('M44 58 l18 -36 q4 -8 12 -4 q8 4 6 14 l-4 20 h26 q12 0 10 12 l-8 40 q-2 8 -10 8 h-50z', K.blu)];
  I('like', 'Like', 'social', ['like', 'thumbs up', 'approve', 'good', 'upvote'], function () { return THUMB.map(function (p) { return Object.assign({}, p); }); });
  I('dislike', 'Dislike', 'social', ['dislike', 'thumbs down', 'reject', 'bad', 'downvote'], function () {
    return [P('M20 58 h18 v54 h-18 q-6 0 -6 -6 v-42 q0 -6 6 -6z', '#C93C35', { tf: 'rotate(180 64 64)' }),
      P('M44 58 l18 -36 q4 -8 12 -4 q8 4 6 14 l-4 20 h26 q12 0 10 12 l-8 40 q-2 8 -10 8 h-50z', K.red, { tf: 'rotate(180 64 64)' })];
  });
  I('heart', 'Heart', 'social', ['heart', 'love', 'favorite', 'like', 'wishlist'], function () { return [P(H.HEART, K.red, { tf: 'translate(0 4)' })]; });
  I('star', 'Star', 'social', ['star', 'rating', 'favorite', 'review', 'bookmark'], function () { return [P(s.starPath(64, 66, 54, 24), K.yel)]; });
  I('share', 'Share', 'social', ['share', 'network', 'connect', 'social'], function () {
    return [S('M94 28 L32 64 L94 100', K.sky, 8), C(94, 28, 16, K.blu), C(32, 64, 16, K.blu), C(94, 100, 16, K.blu)];
  });
  I('comment', 'Comment', 'social', ['comment', 'feedback', 'review', 'reply'], function () {
    return [P('M18 20 h92 q8 0 8 8 v54 q0 8 -8 8 h-50 l-24 20 v-20 h-18 q-8 0 -8 -8 v-54 q0 -8 8 -8z', K.org),
      R(32, 40, 64, 7, 3.5, K.wht, { flat: 1 }), R(32, 58, 44, 7, 3.5, K.wht, { flat: 1 })];
  });
  I('hashtag', 'Hashtag', 'social', ['hashtag', 'tag', 'trending', 'topic'], function () { return [R(14, 14, 100, 100, 26, K.pnk), T('#', 64, 90, 72, '#fff')]; });
  I('community', 'Community', 'social', ['community', 'group', 'people', 'team', 'users', 'followers'], function () {
    return H.person(K.ind, { hair: K.drk, tf: 'translate(-12 12) scale(.66)' })
      .concat(H.person(K.ind, { hair: K.brn, tf: 'translate(55 12) scale(.66)' }))
      .concat(H.person(K.blu, { hair: K.blk, tf: 'translate(16 20) scale(.75)' }));
  });
  I('emoji-smile', 'Smile Emoji', 'social', ['smile', 'happy', 'emoji', 'face', 'smiley'], function () {
    return [C(64, 64, 50, K.yel), El(48, 50, 5.5, 8, K.drk, { flat: 1 }), El(80, 50, 5.5, 8, K.drk, { flat: 1 }), P('M38 70 q26 32 52 0z', K.drk, { flat: 1 }), P('M52 86 q12 8 24 0 q-12 -6 -24 0z', K.red, { flat: 1 })];
  });
  I('emoji-love', 'Love Emoji', 'social', ['love', 'heart eyes', 'emoji', 'crush'], function () {
    return [C(64, 64, 50, K.yel), P(H.HEART, K.red, { tf: 'translate(30 36) scale(.22)' }), P(H.HEART, K.red, { tf: 'translate(64 36) scale(.22)' }), S('M44 80 q20 18 40 0', K.drk, 5)];
  });
  I('emoji-cool', 'Cool Emoji', 'social', ['cool', 'sunglasses', 'emoji', 'swag'], function () {
    return [C(64, 64, 50, K.yel), R(28, 44, 32, 20, 9, K.drk), R(68, 44, 32, 20, 9, K.drk), S('M58 50 h12 M20 48 h10 M98 48 h10', K.drk, 4), S('M46 84 q18 12 36 0', K.drk, 5)];
  });
  I('emoji-sad', 'Sad Emoji', 'social', ['sad', 'unhappy', 'emoji', 'cry', 'upset'], function () {
    return [C(64, 64, 50, K.yel), El(48, 52, 5.5, 8, K.drk, { flat: 1 }), El(80, 52, 5.5, 8, K.drk, { flat: 1 }), S('M46 90 q18 -16 36 0', K.drk, 5),
      P('M84 64 q6 8 6 12 a6 6 0 0 1 -12 0 q0 -4 6 -12z', K.sky)];
  });
  I('emoji-wink', 'Wink Emoji', 'social', ['wink', 'emoji', 'fun', 'playful'], function () {
    return [C(64, 64, 50, K.yel), S('M40 54 q8 -8 16 0', K.drk, 4.5), El(80, 52, 5.5, 8, K.drk, { flat: 1 }), S('M42 78 q22 20 44 0', K.drk, 5)];
  });
})(typeof module === 'object' && module.exports ? require('./icon-engine.js') : self.IconEngine);
