/**
 * Ultimate 3D Icon Library - build script
 * ------------------------------------------------------------
 * Regenerates (from the icon engine):
 *   assets/icons/<category>/<id>.svg | .png (256px) | .webp (256px)
 *   data/icons.json, data/categories.json, data/icons.data.js
 *   assets/images/favicon.png, favicon.ico
 *
 * Custom icons that you add by hand to data/custom-icons.json are merged in.
 *
 * Usage (needs Node.js 18+):
 *   cd tools
 *   npm install
 *   node build.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const JS = path.join(ROOT, 'assets', 'js');
const E = require(path.join(JS, 'icon-engine.js'));
['icons-set-1.js', 'icons-set-2.js', 'icons-set-3.js'].forEach(f => require(path.join(JS, f)));

const ADDED = '2026-12-21';
const FEATURED = ['computer', 'database', 'security-shield', 'email', 'pdf', 'excel', 'folder', 'user', 'settings', 'home', 'search',
  'shopping-cart', 'school', 'student', 'invoice', 'gst', 'csharp', 'html', 'cloud-computing', 'lock', 'calendar', 'notification',
  'windows-os', 'linux-os', 'android-os', 'hospital', 'car', 'payment-success', 'trophy', 'camera', 'dashboard', 'server', 'laptop', 'employee', 'download', 'upload'];
const PNG_SIZES = [16, 24, 32, 48, 64, 128, 256, 512, 1024];

function ensure(d) { fs.mkdirSync(d, { recursive: true }); }
function png(svg, size) {
  return new Resvg(svg, { fitTo: { mode: 'width', value: size }, font: { loadSystemFonts: true, defaultFontFamily: 'Inter' } }).render().asPng();
}
function icoFromPngs(pngs) {
  // ICO container with PNG-compressed frames
  const n = pngs.length, header = Buffer.alloc(6 + 16 * n);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(n, 4);
  let offset = header.length;
  pngs.forEach((p, i) => {
    const b = 6 + i * 16;
    header.writeUInt8(p.size >= 256 ? 0 : p.size, b); header.writeUInt8(p.size >= 256 ? 0 : p.size, b + 1);
    header.writeUInt8(0, b + 2); header.writeUInt8(0, b + 3); header.writeUInt16LE(1, b + 4); header.writeUInt16LE(32, b + 6);
    header.writeUInt32LE(p.buf.length, b + 8); header.writeUInt32LE(offset, b + 12); offset += p.buf.length;
  });
  return Buffer.concat([header].concat(pngs.map(p => p.buf)));
}

(async () => {
  const catName = {};
  E.CATEGORIES.forEach(c => { catName[c.id] = c.name; });
  const icons = [];
  let i = 0;
  for (const ic of E.ICONS) {
    const dir = path.join(ROOT, 'assets', 'icons', ic.category);
    ensure(dir);
    const svg = E.render(ic, E.DEFAULT_STYLE);
    fs.writeFileSync(path.join(dir, ic.id + '.svg'), svg);
    const p256 = png(svg, 256);
    fs.writeFileSync(path.join(dir, ic.id + '.png'), p256);
    await sharp(p256).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(dir, ic.id + '.webp'));
    const rel = 'assets/icons/' + ic.category + '/' + ic.id;
    // normal (non-3D) versions: flat + line
    const normal = {};
    for (const ns of E.STYLES_NORMAL) {
      const ndir = path.join(dir, ns); ensure(ndir);
      const nsvg = E.render(ic, ns);
      fs.writeFileSync(path.join(ndir, ic.id + '-' + ns + '.svg'), nsvg);
      fs.writeFileSync(path.join(ndir, ic.id + '-' + ns + '.png'), png(nsvg, 256));
      normal[ns] = { svg: 'assets/icons/' + ic.category + '/' + ns + '/' + ic.id + '-' + ns + '.svg', png: 'assets/icons/' + ic.category + '/' + ns + '/' + ic.id + '-' + ns + '.png' };
    }
    const fi = FEATURED.indexOf(ic.id);
    icons.push({
      id: ic.id, name: ic.name, category: ic.category, categoryName: catName[ic.category],
      tags: ic.tags,
      description: ic.name + ' icon from the ' + catName[ic.category] + ' collection. Original 3D-style vector icon with a transparent background, ready for websites, WPF / WinForms desktop software and ASP.NET projects.',
      added: ADDED, featured: fi >= 0, popularity: fi >= 0 ? 1000 - fi : 500 - (i % 400),
      type: '3d', types: ['3d', 'normal'], engine: true, transparent: true, free: true, license: 'MIT',
      formats: ['svg', 'png', 'webp', 'ico'], sizes: PNG_SIZES, styles: E.STYLE_KEYS.length,
      files: Object.assign({ svg: rel + '.svg', png: rel + '.png', webp: rel + '.webp' }, normal)
    });
    i++;
    if (i % 50 === 0) console.log('  rendered', i);
  }

  // merge hand-added custom icons
  const customPath = path.join(ROOT, 'data', 'custom-icons.json');
  if (fs.existsSync(customPath)) {
    const custom = JSON.parse(fs.readFileSync(customPath, 'utf8'));
    (custom.icons || []).forEach(c => {
      if (icons.some(x => x.id === c.id)) { console.warn('  skip duplicate custom id', c.id); return; }
      icons.push(Object.assign({ added: ADDED, featured: false, popularity: 400, type: '3d', engine: false, transparent: true, free: true, license: 'See author', styles: 1, sizes: PNG_SIZES, tags: [] }, c,
        { categoryName: catName[c.category] || c.category }));
    });
  }

  const cats = E.CATEGORIES.map(c => ({ id: c.id, name: c.name, bootstrapIcon: c.icon, folder: 'assets/icons/' + c.id, count: icons.filter(x => x.category === c.id).length }));
  const styles = E.STYLE_KEYS.map(k => ({ id: k, name: E.STYLES[k].name, group: E.STYLES[k].group, description: E.STYLES[k].desc }));
  const db = { name: 'Ultimate 3D Icon Library', version: E.version, generated: new Date().toISOString().slice(0, 10), total: icons.length, defaultStyle: E.DEFAULT_STYLE, styles, icons };

  ensure(path.join(ROOT, 'data'));
  fs.writeFileSync(path.join(ROOT, 'data', 'icons.json'), JSON.stringify(db, null, 1));
  fs.writeFileSync(path.join(ROOT, 'data', 'categories.json'), JSON.stringify({ total: cats.length, categories: cats }, null, 1));
  fs.writeFileSync(path.join(ROOT, 'data', 'icons.data.js'),
    '/* Auto-generated by tools/build.js - fallback copy of icons.json + categories.json for opening the site without a web server (file://). */\n' +
    'window.ICON_DB=' + JSON.stringify(db) + ';\nwindow.ICON_CATEGORIES=' + JSON.stringify({ categories: cats }) + ';\n');

  // favicon / logo
  const logo = fs.readFileSync(path.join(ROOT, 'assets', 'images', 'logo.svg'), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'assets', 'images', 'favicon.png'), png(logo, 64));
  fs.writeFileSync(path.join(ROOT, 'assets', 'images', 'apple-touch-icon.png'), png(logo, 180));
  fs.writeFileSync(path.join(ROOT, 'favicon.ico'), icoFromPngs([16, 32, 48, 256].map(s => ({ size: s, buf: png(logo, s) }))));

  console.log('Done:', icons.length, 'icons,', cats.length, 'categories');
})();
