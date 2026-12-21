/*! Ultimate 3D Icon Library - app.js
 * App shell: theme (light/dark), toasts, clipboard, global card actions,
 * and the home / icon-detail / about page controllers.
 * Developed by Amit Shekhar Sinha - Amrit Tech Soft Pvt Ltd */
(function (U) {
  'use strict';
  var IE = window.IconEngine;
  U.base = '';
  U.state = U.state || {};
  U.state.style = (function () { var s = U.Store.pref('style', IE.DEFAULT_STYLE); return IE.STYLES[s] ? s : IE.DEFAULT_STYLE; })();
  U.state.bg = U.Store.pref('thumbBg', '');

  /* ---------- theme ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-bs-theme', t);
    var b = document.getElementById('themeToggle');
    if (b) { b.innerHTML = t === 'dark' ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>'; b.title = t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'; }
  }
  U.toggleTheme = function () {
    var t = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    U.Store.setPref('theme', t); applyTheme(t);
  };

  /* ---------- style ---------- */
  U.setStyle = function (k) {
    if (!IE.STYLES[k]) return;
    U.state.style = k; U.Store.setPref('style', k);
    try { document.dispatchEvent(new CustomEvent('uil:style')); } catch (e) { /* ignore */ }
  };

  /* ---------- toast ---------- */
  var tc;
  U.toast = function (msg, err) {
    if (!tc) { tc = document.createElement('div'); tc.className = 'toast-container position-fixed bottom-0 start-50 translate-middle-x p-3'; tc.setAttribute('aria-live', 'polite'); document.body.appendChild(tc); }
    var t = document.createElement('div');
    t.className = 'toast uil-toast align-items-center' + (err ? ' err' : ''); t.setAttribute('role', err ? 'alert' : 'status');
    t.innerHTML = '<div class="d-flex"><div class="toast-body"><i class="bi ' + (err ? 'bi-exclamation-triangle-fill' : 'bi-check-circle-fill') + ' me-2"></i>' + U.esc(msg) + '</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>';
    tc.appendChild(t);
    var bt = new bootstrap.Toast(t, { delay: err ? 4500 : 2200 }); bt.show();
    t.addEventListener('hidden.bs.toast', function () { t.remove(); });
  };

  /* ---------- clipboard ---------- */
  U.copy = function (text, msg) {
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove(); U.toast(ok ? (msg || 'Copied to clipboard') : 'Copy failed - select the code and press Ctrl+C', !ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { U.toast(msg || 'Copied to clipboard'); }, fallback);
    else fallback();
  };

  /* ---------- global card actions (event delegation) ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var card = b.closest('[data-id]'); if (!card) return;
    var icon = U.Data.byId[card.getAttribute('data-id')]; if (!icon) return;
    var act = b.getAttribute('data-act'), cst = card.getAttribute('data-style') || U.state.style;
    if (act === 'open') { U.Modal.open(icon.id, cst); }
    else if (act === 'fav') {
      var on = U.Store.toggleFav(icon.id);
      [].forEach.call(document.querySelectorAll('.icon-card[data-id="' + icon.id + '"] .icon-fav'), function (f) {
        f.classList.toggle('on', on); f.innerHTML = '<i class="bi bi-heart' + (on ? '-fill' : '') + '"></i>'; f.title = on ? 'Remove from favorites' : 'Add to favorites';
      });
      U.toast(on ? icon.name + ' added to favorites' : icon.name + ' removed from favorites');
    }
    else if (act === 'dl') { U.DL.download(icon, { format: b.getAttribute('data-fmt'), size: +b.getAttribute('data-size') || 256, style: cst }); }
    else if (act === 'copy-svg') { U.DL.svg(icon, cst, { size: 64, uid: Math.random().toString(36).slice(2, 6) }).then(function (s) { if (s) U.copy(s, 'SVG code copied'); }); }
    else if (act === 'copy-html') {
      var c = U.Code.snippets(icon, cst, 64, U.Store.pref('folder', 'Images'))[0].code.split('\n')[0];
      U.copy(c, 'HTML code copied');
    }
  });

  /* keep an open download menu above the cards next to / below it */
  document.addEventListener('show.bs.dropdown', function (e) {
    var card = e.target.closest('.icon-card'); if (!card) return;
    card.classList.add('dd-open'); if (card.parentElement) card.parentElement.classList.add('dd-open');
  });
  document.addEventListener('hidden.bs.dropdown', function (e) {
    var card = e.target.closest('.icon-card'); if (!card) return;
    card.classList.remove('dd-open'); if (card.parentElement) card.parentElement.classList.remove('dd-open');
  });

  function favBadge() {
    var n = U.Store.favorites().length;
    [].forEach.call(document.querySelectorAll('[data-fav-count]'), function (b) { b.textContent = n; b.classList.toggle('d-none', !n); });
  }
  document.addEventListener('uil:favs', favBadge);

  /* ================= page: home ================= */
  U.pages = U.pages || {};
  U.pages.home = function () {
    var D = U.Data, $ = function (id) { return document.getElementById(id); };
    var art = ['database', 'security-shield', 'laptop', 'invoice', 'school', 'cloud-computing', 'shopping-cart', 'hospital', 'csharp'];
    $('heroArt').innerHTML = art.map(function (id) { var ic = D.byId[id]; return ic ? '<div class="tile"><img src="' + U.Img.url(ic) + '" alt="' + U.esc(ic.name) + ' icon"></div>' : ''; }).join('');
    $('statIcons').textContent = D.icons.length;
    $('statCats').textContent = D.cats.filter(function (c) { return c.count; }).length;
    $('statStyles').textContent = IE.STYLES_3D.length + ' + ' + IE.STYLES_NORMAL.length;
    $('statVariants').textContent = (D.icons.filter(function (i) { return D.supportsStyles(i); }).length * IE.STYLE_KEYS.length).toLocaleString();

    $('popularCats').innerHTML = D.cats.filter(function (c) { return c.count; }).map(function (c) {
      var cover = D.icons.filter(function (x) { return x.category === c.id; }).sort(function (a, b) { return b.popularity - a.popularity; })[0];
      return '<div class="col-6 col-md-4 col-lg-3"><a class="cat-card" href="categories.html?cat=' + c.id + '"><img src="' + U.Img.url(cover) + '" alt="" loading="lazy"><div><div class="t">' + U.esc(c.name) + '</div><div class="c">' + c.count + ' icons</div></div></a></div>';
    }).join('');

    var cols = 'col';
    $('trendingGrid').innerHTML = U.Card.list(U.Search.run({ sort: 'popular' }).filter(function (i) { return i.featured; }).slice(0, 12), { col: cols });
    $('recentGrid').innerHTML = U.Card.list(U.Search.run({ sort: 'recent' }).slice(0, 12), { col: cols });

    $('packsGrid').innerHTML = U.PACKS.map(function (p) {
      var icons = p.icons.map(function (id) { return D.byId[id]; }).filter(Boolean);
      return '<div class="col-md-6 col-xl-4"><div class="pack-card"><div class="pack-icons">' + icons.slice(0, 12).map(function (ic) { return '<img src="' + U.Img.url(ic) + '" alt="' + U.esc(ic.name) + '" title="' + U.esc(ic.name) + '" loading="lazy">'; }).join('') + '</div>' +
        '<h3>' + U.esc(p.name) + ' <span class="badge-soft ms-1">' + icons.length + ' icons</span></h3><p>' + U.esc(p.desc) + '</p>' +
        '<div class="d-flex gap-2"><a class="btn btn-soft btn-sm" href="categories.html?pack=' + p.id + '"><i class="bi bi-grid"></i> View pack</a><button class="btn btn-primary btn-sm" data-zip-pack="' + p.id + '"><i class="bi bi-file-zip"></i> Download ZIP</button></div></div></div>';
    }).join('');
    $('packsGrid').addEventListener('click', function (e) {
      var b = e.target.closest('[data-zip-pack]'); if (!b) return;
      var p = U.packById(b.getAttribute('data-zip-pack'));
      U.Bulk.open(p.icons.map(function (id) { return D.byId[id]; }).filter(Boolean), p.name);
    });

    function drawDownloaded() {
      var counts = U.Store.dlCounts(), ids = Object.keys(counts).filter(function (id) { return D.byId[id]; }).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 12);
      $('downloadedGrid').innerHTML = ids.length ? U.Card.list(ids.map(function (id) { return D.byId[id]; }), { col: cols }) :
        U.emptyState('Your most-downloaded icons will appear here', 'This list is personal: it counts downloads made in this browser (a static site has no server to count everyone\'s downloads).', 'download');
    }
    drawDownloaded(); document.addEventListener('uil:downloads', drawDownloaded);

    var normIds = ['home', 'search', 'user', 'settings', 'email', 'calendar', 'folder', 'pdf', 'lock', 'shopping-cart', 'invoice', 'database'];
    $('normalGrid').innerHTML = U.Card.list(normIds.slice(0, 6).map(function (id) { return D.byId[id]; }).filter(Boolean), { col: cols, style: 'flat' }) +
      U.Card.list(normIds.slice(6).map(function (id) { return D.byId[id]; }).filter(Boolean), { col: cols, style: 'line' });
    var osIcons = D.icons.filter(function (i) { return i.category === 'os'; }).slice(0, 6);
    $('osGrid').innerHTML = U.Card.list(osIcons, { col: cols }) + U.Card.list(osIcons.slice(0, 3), { col: cols, style: 'flat' }) + U.Card.list(osIcons.slice(0, 3), { col: cols, style: 'line' });
    var sample = ['computer', 'security-shield', 'shopping-cart', 'graduation', 'rocket'].filter(function (id) { return D.byId[id]; });
    $('stylesGrid').innerHTML = IE.STYLE_KEYS.map(function (k, i) {
      var ic = D.byId[sample[i % sample.length]] || D.icons[0];
      return '<div class="col-6 col-sm-4 col-lg-2"><a class="style-tile" href="categories.html?style=' + k + '"><img src="' + U.Img.url(ic, k) + '" alt="' + U.esc(IE.STYLES[k].name) + ' example" loading="lazy"><div class="t">' + U.esc(IE.STYLES[k].name) + '</div><div class="small text-muted-2">' + U.esc(IE.STYLES[k].desc) + '</div></a></div>';
    }).join('');

    var ex = D.byId.computer;
    if (ex && $('intWpf')) {
      var sn = U.Code.snippets(ex, IE.DEFAULT_STYLE, 64, 'Images');
      $('intWpf').textContent = sn.filter(function (x) { return x.k === 'xaml'; })[0].code.split('\n\n')[0];
      $('intAsp').textContent = sn.filter(function (x) { return x.k === 'aspnet'; })[0].code.split('\n\n')[0];
      $('intHtml').textContent = sn[0].code.split('\n\n')[0];
      $('intWin').textContent = sn.filter(function (x) { return x.k === 'winforms'; })[0].code.split('\n\n')[0];
    }
  };

  /* ================= page: icon detail ================= */
  U.pages.detail = function () {
    var D = U.Data, qs = new URLSearchParams(location.search), id = qs.get('id'), icon = D.byId[id], root = document.getElementById('detailRoot');
    if (!icon) {
      document.getElementById('detailTitle').textContent = 'Icon not found';
      root.innerHTML = '<div class="row">' + U.emptyState('We could not find that icon', 'It may have been renamed. <a href="categories.html">Browse all icons</a>.', 'search') + '</div>';
      return;
    }
    document.title = icon.name + ' 3D Icon – Free SVG, PNG, ICO | Ultimate 3D Icon Library';
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', icon.description);
    document.getElementById('detailTitle').textContent = icon.name;
    document.getElementById('crumbName').textContent = icon.name;
    var cc = document.getElementById('crumbCat'); cc.textContent = D.catName(icon.category); cc.href = 'categories.html?cat=' + icon.category;
    U.Detail.render(root, icon, {
      page: true, related: true, style: qs.get('style'),
      onStyle: function (s) {
        var p = new URLSearchParams(location.search); if (s && s !== IE.DEFAULT_STYLE) p.set('style', s); else p.delete('style');
        try { history.replaceState(null, '', location.pathname + '?' + p.toString()); } catch (e) { /* ignore */ }
      }
    });
  };

  /* ================= page: about ================= */
  U.pages.about = function () {
    var D = U.Data, el = document.getElementById('aboutStats');
    if (el) el.innerHTML = [[D.icons.length, 'unique icons'], [D.cats.filter(function (c) { return c.count; }).length, 'categories'], [IE.STYLES_3D.length + ' + ' + IE.STYLES_NORMAL.length, '3D styles + normal (flat, line) styles'], [4, 'formats: SVG · PNG · WebP · ICO']].map(function (s) {
      return '<div class="col-6 col-md-3"><div class="panel text-center h-100"><div class="display-6 fw-800 text-primary">' + s[0] + '</div><div class="text-muted-2 small">' + s[1] + '</div></div></div>';
    }).join('');
    var t = document.getElementById('catTable');
    if (t) t.innerHTML = D.cats.map(function (c) { return '<tr><td><a href="categories.html?cat=' + c.id + '">' + U.esc(c.name) + '</a></td><td><code>' + c.folder + '/</code></td><td class="text-end">' + c.count + '</td></tr>'; }).join('');
  };

  /* ================= boot ================= */
  function boot() {
    applyTheme(document.documentElement.getAttribute('data-bs-theme') || 'dark');
    var tt = document.getElementById('themeToggle'); if (tt) tt.addEventListener('click', U.toggleTheme);
    var page = document.body.getAttribute('data-page');
    [].forEach.call(document.querySelectorAll('.uil-nav .nav-link'), function (a) { if (a.getAttribute('data-nav') === page) { a.classList.add('active'); a.setAttribute('aria-current', 'page'); } });
    var bt = document.querySelector('.back-top');
    if (bt) { window.addEventListener('scroll', function () { bt.classList.toggle('show', window.scrollY > 600); }, { passive: true }); bt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); }); }
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
    favBadge();
    U.Data.load().then(function () {
      var fc = document.querySelector('[data-footer-count]'); if (fc) fc.textContent = U.Data.icons.length;
      if (U.pages[page]) U.pages[page]();
      [].forEach.call(document.querySelectorAll('[data-loading]'), function (x) { x.remove(); });
    }).catch(function (e) {
      console.error(e);
      var m = document.querySelector('main'); if (m) m.insertAdjacentHTML('afterbegin', '<div class="container py-4"><div class="alert alert-danger">Could not load the icon database (data/icons.json). If you opened the file directly, make sure the <code>data</code> folder is next to this page.</div></div>');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.UIL = window.UIL || {});
