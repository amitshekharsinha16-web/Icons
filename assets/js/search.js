/*! Ultimate 3D Icon Library - search.js
 * Instant search (name, category, technology, tags, format, style), filters, sorting,
 * curated packs and the categories.html gallery controller (no page reloads). */
(function (U) {
  'use strict';
  var IE = window.IconEngine;

  /* curated collections shown on the home page and usable as ?pack= */
  U.PACKS = [
    { id: 'erp', name: 'ERP & Billing Kit', desc: 'Accounts, GST, billing, payroll and HR icons for ERP / CRM software.', icons: ['invoice', 'gst', 'billing', 'payroll', 'accounting', 'database', 'employee', 'hr', 'documents', 'excel', 'pdf', 'dashboard', 'finance', 'pie-chart', 'growth-chart', 'id-card', 'bank', 'wallet'] },
    { id: 'school', name: 'School ERP Kit', desc: 'Admission, attendance, exams and classroom icons for school & college software.', icons: ['school', 'student', 'teacher', 'attendance', 'admission', 'examination', 'certificate', 'books', 'classroom', 'library', 'graduation', 'backpack', 'principal', 'college', 'university', 'notebook', 'abc-blocks', 'science-atom'] },
    { id: 'webdev', name: 'Web Developer Kit', desc: 'HTML, CSS, JS, C#, ASP.NET, SQL and hosting badges for portfolios and docs.', icons: ['html', 'css', 'javascript', 'bootstrap', 'asp-net', 'csharp', 'dotnet', 'php', 'python', 'sql-server', 'api', 'website', 'git-repository', 'coding-terminal', 'bug', 'web-hosting', 'responsive-design', 'programming'] },
    { id: 'medical', name: 'Hospital & Pathology Kit', desc: 'Doctor, patient, lab, report and pharmacy icons for healthcare software.', icons: ['hospital', 'doctor', 'nurse', 'patient', 'medicine', 'medical-report', 'laboratory', 'microscope', 'stethoscope', 'ambulance', 'syringe', 'first-aid', 'heartbeat'] },
    { id: 'ui', name: 'UI Essentials', desc: 'Toolbar and menu icons every desktop or web app needs.', icons: ['home', 'search', 'user', 'settings', 'menu', 'close', 'check', 'add', 'minus', 'edit', 'delete', 'refresh', 'filter', 'save-disk', 'printer', 'info', 'warning', 'help'] },
    { id: 'os', name: 'Operating Systems Kit', desc: 'Windows, Linux, Android, macOS and iOS badges for download pages and system-requirement tables.', icons: ['windows-os', 'linux-os', 'android-os', 'macos', 'ios', 'computer', 'laptop', 'smartphone', 'server', 'coding-terminal'] },
    { id: 'shop', name: 'Shop & Payment Kit', desc: 'Cart, payment, wallet and offer icons for e-commerce and POS.', icons: ['shopping-cart', 'shopping-bag', 'store', 'credit-card', 'payment-success', 'money', 'coin', 'qr-code', 'discount-tag', 'gift', 'piggy-bank', 'delivery', 'wallet', 'bank'] }
  ];
  U.packById = function (id) { return U.PACKS.filter(function (p) { return p.id === id; })[0]; };

  var FILTERS = [
    ['all', 'All Icons'], ['3d', '3D Icons'], ['flat', 'Normal: Flat'], ['line', 'Normal: Line'], ['svg', 'SVG'], ['png', 'PNG'], ['webp', 'WebP'], ['ico', 'ICO'], ['transparent', 'Transparent'], ['free', 'Free']
  ];
  var SORTS = [['relevance', 'Best match'], ['popular', 'Popular'], ['downloads', 'Most Downloaded (you)'], ['latest', 'Latest'], ['recent', 'Recently Added'], ['az', 'Alphabetical A–Z'], ['za', 'Alphabetical Z–A']];
  U.FILTERS = FILTERS; U.SORTS = SORTS;

  function norm(s) { return String(s || '').toLowerCase(); }

  var Search = U.Search = {
    index: function (ic) {
      if (ic._hay) return ic._hay;
      var styleWords = IE ? IE.STYLE_KEYS.map(function (k) { return IE.STYLES[k].name; }).join(' ') : '';
      ic._hay = {
        name: norm(ic.name), id: norm(ic.id.replace(/-/g, ' ')),
        tags: (ic.tags || []).map(norm),
        cat: norm(ic.category + ' ' + (ic.categoryName || '')),
        rest: norm((ic.formats || []).join(' ') + ' ' + (ic.type || '') + ' ' + (ic.transparent ? 'transparent' : '') + ' ' + (ic.free ? 'free' : '') + ' ' + (ic.engine ? styleWords + ' 3d icon normal flat line outline simple' : ''))
      };
      return ic._hay;
    },
    score: function (ic, tokens) {
      var h = Search.index(ic), total = 0;
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i], s = 0;
        if (h.name === t || h.id === t) s = 100;
        else if (h.name.indexOf(t) === 0) s = 70;
        else if (h.name.indexOf(t) >= 0 || h.id.indexOf(t) >= 0) s = 45;
        if (h.tags.indexOf(t) >= 0) s = Math.max(s, 40);
        else if (h.tags.some(function (x) { return x.indexOf(t) >= 0; })) s = Math.max(s, 24);
        if (h.cat.indexOf(t) >= 0) s = Math.max(s, 18);
        if (!s && h.rest.indexOf(t) >= 0) s = 6;
        if (!s) return 0; // every word must match something
        total += s;
      }
      return total;
    },
    run: function (o) {
      var list = U.Data.icons, tokens = norm(o.q).split(/[\s,]+/).filter(Boolean), scores = {};
      if (o.pack) { var p = U.packById(o.pack); if (p) list = p.icons.map(function (id) { return U.Data.byId[id]; }).filter(Boolean); }
      if (o.cat) list = list.filter(function (ic) { return ic.category === o.cat; });
      var f = o.filter;
      if (f && f !== 'all') list = list.filter(function (ic) {
        if (f === '3d') return ic.type === '3d';
        if (f === 'flat' || f === 'line') return U.Data.supportsStyles(ic) || ic.type === 'normal';
        if (f === 'transparent') return !!ic.transparent;
        if (f === 'free') return !!ic.free;
        return (ic.formats || []).indexOf(f) >= 0;
      });
      if (tokens.length) {
        list = list.filter(function (ic) { var s = Search.score(ic, tokens); scores[ic.id] = s; return s > 0; });
      }
      var counts = U.Store.dlCounts(), sort = o.sort || (tokens.length ? 'relevance' : 'popular');
      var by = {
        relevance: function (a, b) { return (scores[b.id] || 0) - (scores[a.id] || 0) || b.popularity - a.popularity; },
        popular: function (a, b) { return b.popularity - a.popularity || a._i - b._i; },
        downloads: function (a, b) { return (counts[b.id] || 0) - (counts[a.id] || 0) || b.popularity - a.popularity; },
        latest: function (a, b) { return String(b.added).localeCompare(String(a.added)) || a.name.localeCompare(b.name); },
        recent: function (a, b) { return String(b.added).localeCompare(String(a.added)) || b._i - a._i; },
        az: function (a, b) { return a.name.localeCompare(b.name); },
        za: function (a, b) { return b.name.localeCompare(a.name); }
      };
      return list.slice().sort(by[sort] || by.popular);
    }
  };

  /* ================= categories.html controller ================= */
  U.pages = U.pages || {};
  U.pages.gallery = function () {
    var D = U.Data, $ = function (id) { return document.getElementById(id); };
    var PAGE = 48, shown = 0, results = [];
    var qs = new URLSearchParams(location.search);
    var st = { q: qs.get('q') || '', cat: qs.get('cat') || '', filter: qs.get('filter') || 'all', sort: qs.get('sort') || '', pack: qs.get('pack') || '' };
    if (qs.get('style') && IE.STYLES[qs.get('style')]) U.setStyle(qs.get('style'));
    if (st.cat && !D.catById[st.cat]) st.cat = '';
    if (st.filter === 'flat' || st.filter === 'line') U.setStyle(st.filter);

    /* sidebar */
    function catHtml() {
      var all = '<button class="cat-link' + (!st.cat && !st.pack ? ' active' : '') + '" data-cat=""><img src="' + U.Img.url(D.byId.dashboard) + '" alt=""> All Icons <span class="n">' + D.icons.length + '</span></button>';
      return all + D.cats.map(function (c) {
        var cover = D.icons.filter(function (x) { return x.category === c.id; })[0];
        return '<button class="cat-link' + (st.cat === c.id ? ' active' : '') + '" data-cat="' + c.id + '">' + (cover ? '<img src="' + U.Img.url(cover) + '" alt="" loading="lazy">' : '') + U.esc(c.name) + ' <span class="n">' + c.count + '</span></button>';
      }).join('') + '<h6 class="mt-3">Curated packs</h6>' + U.PACKS.map(function (p) {
        return '<button class="cat-link' + (st.pack === p.id ? ' active' : '') + '" data-pack="' + p.id + '"><i class="bi bi-stars text-primary"></i> ' + U.esc(p.name) + ' <span class="n">' + p.icons.length + '</span></button>';
      }).join('');
    }
    function drawSidebar() { $('catList').innerHTML = catHtml(); $('catListMobile').innerHTML = catHtml(); }

    /* toolbar */
    $('q').value = st.q;
    $('styleSel').innerHTML = U.styleOptions(U.state.style);
    $('styleSel').value = U.state.style;
    $('sortSel').innerHTML = SORTS.map(function (s) { return '<option value="' + s[0] + '">' + s[1] + '</option>'; }).join('');
    $('chips').innerHTML = FILTERS.map(function (f) { return '<button type="button" class="chip" data-filter="' + f[0] + '">' + f[1] + '</button>'; }).join('');

    function syncUi() {
      [].forEach.call($('chips').children, function (b) { b.classList.toggle('active', b.getAttribute('data-filter') === st.filter); });
      $('sortSel').value = st.sort || (st.q ? 'relevance' : 'popular');
      $('styleSel').value = U.state.style;
      var nm = U.isNormal(U.state.style);
      var title = nm ? 'All Normal Icons (' + U.styleName(U.state.style).replace(' (Normal)', '') + ')' : 'All 3D Icons', sub = 'Every icon is an original design with a transparent background - available as 3D and as normal flat / line icons.';
      if (st.cat) { title = D.catName(st.cat) + (nm ? ' – Normal Icons' : ''); sub = 'Icons in the ' + D.catName(st.cat) + ' category.'; }
      if (st.pack) { var p = U.packById(st.pack); if (p) { title = p.name; sub = p.desc; } }
      $('pageTitle').textContent = title; $('pageSub').textContent = sub;
      document.title = title + ' – Ultimate 3D Icon Library';
    }
    function syncUrl() {
      var p = new URLSearchParams();
      if (st.q) p.set('q', st.q); if (st.cat) p.set('cat', st.cat); if (st.pack) p.set('pack', st.pack);
      if (st.filter && st.filter !== 'all') p.set('filter', st.filter); if (st.sort) p.set('sort', st.sort);
      if (U.state.style !== IE.DEFAULT_STYLE) p.set('style', U.state.style);
      var s = p.toString();
      try { history.replaceState(null, '', location.pathname + (s ? '?' + s : '')); } catch (e) { /* file:// in some browsers */ }
    }
    function run() {
      results = Search.run(st); shown = 0; $('grid').innerHTML = '';
      if (!results.length) {
        $('grid').innerHTML = U.emptyState('No icons found', 'Try another word (e.g. <i>invoice, student, lock, chart</i>) or clear the filters.', 'search');
      }
      more(); syncUi(); syncUrl();
    }
    function more() {
      var next = results.slice(shown, shown + PAGE);
      $('grid').insertAdjacentHTML('beforeend', U.Card.list(next));
      shown += next.length;
      $('resultInfo').innerHTML = results.length ? 'Showing <b>' + shown + '</b> of <b>' + results.length + '</b> icons' + (results.length !== D.icons.length ? ' <span class="text-muted-2">(library total: ' + D.icons.length + ')</span>' : '') : '0 icons';
      $('loadMore').classList.toggle('d-none', shown >= results.length);
      $('zipBtn').disabled = !results.length;
    }

    var timer;
    $('q').addEventListener('input', function () { clearTimeout(timer); var v = this.value; timer = setTimeout(function () { st.q = v.trim(); if (st.sort === 'relevance' && !st.q) st.sort = ''; run(); }, 140); });
    $('searchForm').addEventListener('submit', function (e) { e.preventDefault(); st.q = $('q').value.trim(); run(); });
    $('clearBtn').addEventListener('click', function () { st = { q: '', cat: '', filter: 'all', sort: '', pack: '' }; $('q').value = ''; U.setStyle(IE.DEFAULT_STYLE); drawSidebar(); run(); });
    $('sortSel').addEventListener('change', function () { st.sort = this.value; run(); });
    $('styleSel').addEventListener('change', function () { U.setStyle(this.value); if (U.isNormal(this.value)) st.filter = this.value; else if (st.filter === 'flat' || st.filter === 'line') st.filter = 'all'; run(); });
    $('chips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]'); if (!b) return;
      st.filter = b.getAttribute('data-filter');
      if (st.filter === 'flat' || st.filter === 'line') U.setStyle(st.filter);
      else if (st.filter === '3d' && U.isNormal(U.state.style)) U.setStyle(IE.DEFAULT_STYLE);
      run();
    });
    function pick(e) {
      var b = e.target.closest('[data-cat],[data-pack]'); if (!b) return;
      if (b.hasAttribute('data-pack')) { st.pack = b.getAttribute('data-pack'); st.cat = ''; } else { st.cat = b.getAttribute('data-cat'); st.pack = ''; }
      drawSidebar(); run();
      var oc = document.getElementById('catOffcanvas'); if (oc && window.bootstrap) { var inst = bootstrap.Offcanvas.getInstance(oc); if (inst) inst.hide(); }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    $('catList').addEventListener('click', pick); $('catListMobile').addEventListener('click', pick);
    $('loadMore').addEventListener('click', more);
    $('zipBtn').addEventListener('click', function () { U.Bulk.open(results, $('pageTitle').textContent); });
    $('sizeRange').addEventListener('input', function () { $('grid').style.setProperty('--size', this.value + 'px'); U.Store.setPref('thumb', +this.value); });
    $('sizeRange').value = U.Store.pref('thumb', 96); $('grid').style.setProperty('--size', $('sizeRange').value + 'px');
    $('bgBtns').addEventListener('click', function (e) {
      var b = e.target.closest('[data-thumbbg]'); if (!b) return;
      U.state.bg = b.getAttribute('data-thumbbg'); U.Store.setPref('thumbBg', U.state.bg);
      [].forEach.call(this.children, function (x) { x.classList.toggle('active', x === b); });
      [].forEach.call(document.querySelectorAll('#grid .icon-thumb'), function (t) { t.className = 'icon-thumb ' + U.state.bg; });
    });
    [].forEach.call($('bgBtns').children, function (x) { x.classList.toggle('active', x.getAttribute('data-thumbbg') === (U.state.bg || '')); });
    document.addEventListener('uil:style', function () { $('styleSel').value = U.state.style; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { if (en[0].isIntersecting && shown < results.length && shown > 0) more(); }, { rootMargin: '600px' }).observe($('sentinel'));
    }
    drawSidebar(); run();
  };
})(window.UIL = window.UIL || {});
