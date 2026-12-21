/*! Ultimate 3D Icon Library - download.js
 * Client-side export: SVG, PNG (16-1024), WebP, ICO (multi-size) and ZIP packs. No server needed. */
(function (U) {
  'use strict';
  var IE = window.IconEngine;
  var ICO_SIZES = [16, 24, 32, 48, 64, 128, 256];

  function isEngine(icon) { return icon.engine && IE && IE.get(icon.id); }
  function styleOf(icon, style) { return isEngine(icon) ? (style || U.state.style) : null; }

  var DL = {
    ICO_SIZES: ICO_SIZES,
    PNG_SIZES: [16, 24, 32, 48, 64, 128, 256, 512, 1024],

    fileBase: function (icon, style) {
      var st = styleOf(icon, style);
      return icon.id + (st && st !== IE.DEFAULT_STYLE ? '-' + st : '');
    },
    fileName: function (icon, style, size, ext) {
      var b = DL.fileBase(icon, style);
      if (ext === 'svg' || ext === 'ico') return b + '.' + ext;
      return b + '-' + size + '.' + ext;
    },
    hasSvg: function (icon) { return !!(isEngine(icon) || (icon.files && icon.files.svg)); },

    /** SVG markup (Promise<string|null>) */
    svg: function (icon, style, opts) {
      if (isEngine(icon)) return Promise.resolve(IE.render(icon.id, styleOf(icon, style), opts || {}));
      if (icon.files && icon.files.svg) return fetch(icon.files.svg).then(function (r) { return r.text(); });
      return Promise.resolve(null);
    },

    /** load an <img> for the icon at good quality */
    image: function (icon, style) {
      return DL.svg(icon, style, { size: 1024 }).then(function (svg) {
        return new Promise(function (res, rej) {
          var img = new Image(), url;
          img.onload = function () { res(img); if (url) setTimeout(function () { URL.revokeObjectURL(url); }, 1000); };
          img.onerror = function () { rej(new Error('Image could not be loaded')); };
          if (svg) { url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); img.src = url; }
          else img.src = icon.files.png || icon.files.webp;
        });
      });
    },

    /** draw icon into a square canvas; bg = null (transparent) or CSS colour */
    canvas: function (icon, style, size, bg) {
      return DL.image(icon, style).then(function (img) {
        var c = document.createElement('canvas'); c.width = c.height = size;
        var x = c.getContext('2d');
        if (bg) { x.fillStyle = bg; x.fillRect(0, 0, size, size); }
        x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
        // draw in steps for small sizes to keep it sharp
        var src = img, w = img.naturalWidth || 1024;
        while (w / 2 > size * 1.5) {
          var t = document.createElement('canvas'); w = Math.round(w / 2); t.width = t.height = w;
          var tx = t.getContext('2d'); tx.imageSmoothingQuality = 'high'; tx.drawImage(src, 0, 0, w, w); src = t;
        }
        x.drawImage(src, 0, 0, size, size);
        return c;
      });
    },

    canvasBlob: function (c, type, q) {
      return new Promise(function (res, rej) {
        c.toBlob(function (b) { b ? res(b) : rej(new Error('Export failed')); }, type, q);
      });
    },

    /** ICO with BMP frames (16-128, best compatibility with .NET 4 / WinForms) + PNG frame for 256 */
    ico: function (icon, style, bg) {
      return Promise.all(ICO_SIZES.map(function (s) { return DL.canvas(icon, style, s, bg); })).then(function (cs) {
        return Promise.all(cs.map(function (c) {
          if (c.width >= 256) return DL.canvasBlob(c, 'image/png').then(function (b) { return b.arrayBuffer(); });
          return Promise.resolve(bmpFrame(c));
        })).then(function (frames) {
          var n = frames.length, head = new DataView(new ArrayBuffer(6 + 16 * n));
          head.setUint16(0, 0, true); head.setUint16(2, 1, true); head.setUint16(4, n, true);
          var off = 6 + 16 * n;
          frames.forEach(function (f, i) {
            var s = ICO_SIZES[i], b = 6 + i * 16;
            head.setUint8(b, s >= 256 ? 0 : s); head.setUint8(b + 1, s >= 256 ? 0 : s); head.setUint8(b + 2, 0); head.setUint8(b + 3, 0);
            head.setUint16(b + 4, 1, true); head.setUint16(b + 6, 32, true); head.setUint32(b + 8, f.byteLength, true); head.setUint32(b + 12, off, true);
            off += f.byteLength;
          });
          return new Blob([head.buffer].concat(frames), { type: 'image/x-icon' });
        });
      });
    },

    /** Promise<Blob> for any format */
    blob: function (icon, o) {
      var fmt = o.format || 'png', size = +o.size || 256, style = o.style, bg = o.bg || null;
      if (fmt === 'svg') {
        return DL.svg(icon, style).then(function (svg) {
          if (!svg) throw new Error('SVG is not available for this icon');
          return new Blob([svg], { type: 'image/svg+xml' });
        });
      }
      if (fmt === 'ico') return DL.ico(icon, style, bg);
      return DL.canvas(icon, style, size, bg).then(function (c) {
        return DL.canvasBlob(c, fmt === 'webp' ? 'image/webp' : 'image/png', 0.92).then(function (b) {
          if (fmt === 'webp' && b.type !== 'image/webp') throw new Error('This browser cannot create WebP files - please use PNG or open the site in Chrome / Edge / Firefox');
          return b;
        });
      });
    },

    /** download one file */
    download: function (icon, o) {
      o = o || {};
      var fmt = o.format || 'png', size = +o.size || 256, style = styleOf(icon, o.style);
      return DL.blob(icon, { format: fmt, size: size, style: style, bg: o.bg }).then(function (b) {
        var name = DL.fileName(icon, style, size, fmt);
        DL.save(b, name);
        U.Store.logDownload({ id: icon.id, format: fmt, size: size, style: style || 'original' });
        U.toast('Downloaded ' + name);
      }).catch(function (e) { U.toast(e.message || 'Download failed', true); });
    },

    save: function (blob, name) {
      if (window.navigator && window.navigator.msSaveOrOpenBlob) { window.navigator.msSaveOrOpenBlob(blob, name); return; }
      var a = document.createElement('a'), url = URL.createObjectURL(blob);
      a.href = url; a.download = name; a.rel = 'noopener'; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
    },

    /** build a ZIP for many icons. opts: {style, sizes:[], svg, webp, ico, bg}, progress(done,total) */
    zip: function (icons, opts, progress) {
      if (!window.JSZip) return Promise.reject(new Error('ZIP library not loaded'));
      var zip = new window.JSZip(), done = 0, total = icons.length, st = opts.style;
      var readme = ['Ultimate 3D Icon Library - icon pack', 'Style: ' + U.styleName(st), 'Icons: ' + total, '',
        'Folders:', '  png/<size>/   transparent PNG files (use these in WPF, WinForms, ASP.NET, HTML)',
        '  svg/          scalable vector files (websites)', '  webp/         WebP 256px (websites)', '  ico/          multi-size Windows icons (window / form / exe icon)', '',
        'WPF: add the PNG to your project folder "Images", set Build Action = Resource, then:',
        '  <Image Source="/Images/<name>-64.png" Width="64" Height="64"/>',
        'ASP.NET: <asp:Image runat="server" ImageUrl="~/Images/<name>-64.png" />',
        'HTML:    <img src="Images/<name>-64.png" width="64" height="64" alt="">', '',
        'License: MIT - free for personal and commercial projects. See LICENSE in the website repository.'];
      zip.file('README.txt', readme.join('\r\n'));
      var chain = Promise.resolve();
      icons.forEach(function (icon) {
        chain = chain.then(function () {
          var jobs = [];
          (opts.sizes || []).forEach(function (s) {
            jobs.push(DL.blob(icon, { format: 'png', size: s, style: st, bg: opts.bg }).then(function (b) { zip.file('png/' + s + '/' + DL.fileName(icon, st, s, 'png'), b); }));
          });
          if (opts.svg && DL.hasSvg(icon)) jobs.push(DL.blob(icon, { format: 'svg', style: st }).then(function (b) { zip.file('svg/' + DL.fileName(icon, st, 0, 'svg'), b); }));
          if (opts.webp) jobs.push(DL.blob(icon, { format: 'webp', size: 256, style: st, bg: opts.bg }).then(function (b) { zip.file('webp/' + DL.fileName(icon, st, 256, 'webp'), b); }).catch(function () { /* webp unsupported */ }));
          if (opts.ico) jobs.push(DL.blob(icon, { format: 'ico', style: st, bg: opts.bg }).then(function (b) { zip.file('ico/' + DL.fileName(icon, st, 0, 'ico'), b); }));
          return Promise.all(jobs).then(function () { done++; if (progress) progress(done, total); });
        });
      });
      return chain.then(function () { return zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } }); });
    }
  };

  function bmpFrame(c) {
    var w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data;
    var maskRow = Math.ceil(w / 32) * 4, xor = w * h * 4, and = maskRow * h;
    var buf = new ArrayBuffer(40 + xor + and), dv = new DataView(buf), bytes = new Uint8Array(buf);
    dv.setUint32(0, 40, true); dv.setInt32(4, w, true); dv.setInt32(8, h * 2, true); dv.setUint16(12, 1, true); dv.setUint16(14, 32, true);
    dv.setUint32(16, 0, true); dv.setUint32(20, xor + and, true);
    var o = 40;
    for (var y = h - 1; y >= 0; y--) for (var x = 0; x < w; x++) {
      var i = (y * w + x) * 4; bytes[o++] = d[i + 2]; bytes[o++] = d[i + 1]; bytes[o++] = d[i]; bytes[o++] = d[i + 3];
    }
    // AND mask: 1 = transparent pixel (helps very old viewers); alpha channel is used by modern Windows
    for (var yy = h - 1, row = 0; yy >= 0; yy--, row++) for (var xx = 0; xx < w; xx++) {
      if (d[(yy * w + xx) * 4 + 3] === 0) bytes[40 + xor + row * maskRow + (xx >> 3)] |= (0x80 >> (xx & 7));
    }
    return buf;
  }

  U.DL = DL;
})(window.UIL = window.UIL || {});
