/*! Ultimate 3D Icon Library - icons.js
 * Data loading (JSON database), image URLs per style, icon cards, preview modal,
 * detail view, integration-code generator and bulk ZIP dialog. */
(function (U) {
  'use strict';
  var IE = window.IconEngine;
  U.state = U.state || {};

  /* ---------------- helpers ---------------- */
  U.esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); };
  U.styleOptions = function (sel) {
    var g = function (label, keys) { return '<optgroup label="' + label + '">' + keys.map(function (k) { return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + U.esc(IE.STYLES[k].name) + '</option>'; }).join('') + '</optgroup>'; };
    return g('3D icons (' + IE.STYLES_3D.length + ' styles)', IE.STYLES_3D) + g('Normal icons (' + IE.STYLES_NORMAL.length + ' styles)', IE.STYLES_NORMAL);
  };
  U.isNormal = function (k) { return !!(IE.STYLES[k] && IE.STYLES[k].group === 'normal'); };
  U.styleName = function (k) { return IE && IE.STYLES[k] ? IE.STYLES[k].name : (k === 'original' ? 'Original' : 'Clay 3D'); };
  U.pascal = function (id) { return id.replace(/(^|[-_ ]+)([a-z0-9])/gi, function (m, a, b) { return b.toUpperCase(); }).replace(/[^A-Za-z0-9]/g, ''); };
  U.emptyState = function (title, text, iconId) {
    var ic = U.Data.byId[iconId];
    return '<div class="col-12" style="flex:0 0 100%;max-width:100%;width:100%"><div class="empty-state">' + (ic ? '<img src="' + U.Img.url(ic) + '" alt="">' : '') +
      '<h3 class="h5 fw-bold">' + title + '</h3><p class="mb-0">' + text + '</p></div></div>';
  };

  /* ---------------- data ---------------- */
  var Data = U.Data = { db: null, icons: [], cats: [], byId: {}, catById: {} };
  function absorb(db, cats) {
    Data.db = db; Data.icons = db.icons; Data.cats = cats.categories;
    Data.icons.forEach(function (ic, i) { ic._i = i; Data.byId[ic.id] = ic; });
    Data.cats.forEach(function (c) { Data.catById[c.id] = c; });
    // keep category counts honest even if the JSON was edited by hand
    Data.cats.forEach(function (c) { c.count = Data.icons.filter(function (x) { return x.category === c.id; }).length; });
    return Data;
  }
  function loadScript(src) {
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }
  Data.load = function () {
    if (Data.db) return Promise.resolve(Data);
    var base = U.base || '';
    return Promise.all([fetch(base + 'data/icons.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }),
      fetch(base + 'data/categories.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })])
      .then(function (a) { return absorb(a[0], a[1]); })
      .catch(function () {
        // opened from disk (file://) - use the JS copy of the database
        return loadScript(base + 'data/icons.data.js').then(function () { return absorb(window.ICON_DB, window.ICON_CATEGORIES); });
      });
  };
  Data.catName = function (id) { var c = Data.catById[id]; return c ? c.name : id; };
  Data.catShort = function (id) { return Data.catName(id).split(/[,&]/)[0].trim(); };
  Data.related = function (icon, n) {
    var tags = icon.tags || [];
    return Data.icons.filter(function (x) { return x.id !== icon.id; }).map(function (x) {
      var sc = (x.category === icon.category ? 5 : 0);
      (x.tags || []).forEach(function (t) { if (tags.indexOf(t) >= 0) sc += 3; });
      return { x: x, s: sc };
    }).filter(function (o) { return o.s > 0; }).sort(function (a, b) { return b.s - a.s || a.x._i - b.x._i; }).slice(0, n || 12).map(function (o) { return o.x; });
  };
  Data.supportsStyles = function (icon) { return !!(icon.engine && IE && IE.get(icon.id)); };

  /* ---------------- image URLs ---------------- */
  var blobCache = {};
  U.Img = {
    url: function (icon, style) {
      style = style || U.state.style || (IE ? IE.DEFAULT_STYLE : 'clay');
      if (!Data.supportsStyles(icon)) return (icon.files && (icon.files.webp || icon.files.png || icon.files.svg)) || '';
      if (style === IE.DEFAULT_STYLE && icon.files && icon.files.webp) return icon.files.webp;
      if (icon.files && icon.files[style] && icon.files[style].svg) return icon.files[style].svg;
      var key = icon.id + '|' + style;
      if (!blobCache[key]) blobCache[key] = URL.createObjectURL(new Blob([IE.render(icon.id, style)], { type: 'image/svg+xml' }));
      return blobCache[key];
    }
  };

  /* ---------------- cards ---------------- */
  var DL_MENU = [['png', 32], ['png', 64], ['png', 128], ['png', 256], ['png', 512], ['webp', 256], ['svg', 0], ['ico', 0]];
  U.Card = {
    html: function (ic, o) {
      o = o || {};
      var style = o.style || U.state.style, fav = U.Store.isFav(ic.id), st = Data.supportsStyles(ic) ? U.styleName(style) : 'Original';
      var col = o.col || 'col';
      var menu = DL_MENU.filter(function (m) { return m[0] !== 'svg' || U.DL.hasSvg(ic); }).map(function (m) {
        var label = m[0] === 'svg' ? 'SVG (vector)' : m[0] === 'ico' ? 'ICO (16–256, Windows)' : m[0].toUpperCase() + ' ' + m[1] + '×' + m[1];
        return '<li><button class="dropdown-item" data-act="dl" data-fmt="' + m[0] + '" data-size="' + m[1] + '">' + label + '</button></li>';
      }).join('');
      return '<div class="' + col + '"><article class="icon-card" data-id="' + ic.id + '" data-style="' + style + '">' +
        '<button class="icon-fav' + (fav ? ' on' : '') + '" data-act="fav" title="' + (fav ? 'Remove from favorites' : 'Add to favorites') + '" aria-label="Favorite ' + U.esc(ic.name) + '"><i class="bi bi-heart' + (fav ? '-fill' : '') + '"></i></button>' +
        '<button class="icon-thumb ' + (U.state.bg || '') + '" data-act="open" aria-label="Preview ' + U.esc(ic.name) + '"><img loading="lazy" decoding="async" src="' + U.Img.url(ic, style) + '" alt="' + U.esc(ic.name) + (U.isNormal(style) ? ' icon' : ' 3D icon') + '" width="96" height="96"></button>' +
        '<h3 class="icon-name">' + U.esc(ic.name) + '</h3>' +
        '<div class="icon-meta"><span>' + U.esc(Data.catShort(ic.category)) + '</span><span class="dot">' + U.esc(st) + '</span></div>' +
        '<div class="icon-formats">' + (ic.formats || []).join(' · ') + '</div>' +
        '<div class="icon-actions">' +
        '<div class="dropdown"><button class="btn btn-primary btn-sm dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false" title="Download"><i class="bi bi-download"></i></button><ul class="dropdown-menu shadow">' + menu + '</ul></div>' +
        (U.DL.hasSvg(ic) ? '<button class="btn btn-soft btn-sm" data-act="copy-svg" title="Copy SVG code"><i class="bi bi-filetype-svg"></i></button>' : '') +
        '<button class="btn btn-soft btn-sm" data-act="copy-html" title="Copy HTML code"><i class="bi bi-code-slash"></i></button>' +
        '<a class="btn btn-soft btn-sm" href="icon.html?id=' + encodeURIComponent(ic.id) + (Data.supportsStyles(ic) && style !== IE.DEFAULT_STYLE ? '&style=' + style : '') + '" title="View details page"><i class="bi bi-box-arrow-up-right"></i></a>' +
        '</div></article></div>';
    },
    list: function (icons, o) { return icons.map(function (ic) { return U.Card.html(ic, o); }).join(''); }
  };

  /* ---------------- integration code ---------------- */
  U.Code = {
    snippets: function (icon, style, size, folder) {
      folder = (folder || 'Images').replace(/^[\/~\\]+|[\/\\]+$/g, '') || 'Images';
      var f = U.DL.fileName(icon, style, size, 'png'), sv = U.DL.fileName(icon, style, 0, 'svg'), ico = U.DL.fileName(icon, style, 0, 'ico');
      var n = icon.name, s = size, key = U.pascal(icon.id) + 'Icon', ctl = U.pascal(icon.id), res = f.replace(/\.png$/, '').replace(/[^A-Za-z0-9]/g, '_');
      var cls = 'icon-' + U.DL.fileBase(icon, style);
      var wf = '/' + folder + '/' + f, af = '~/' + folder + '/' + f, hf = folder + '/' + f;
      var list = [
        { k: 'html', label: 'HTML', code: '<img src="' + hf + '" alt="' + n + '" width="' + s + '" height="' + s + '">' +
          (U.DL.hasSvg(icon) ? '\n\n<!-- Vector version (sharp at any size) -->\n<img src="' + folder + '/' + sv + '" alt="' + n + '" width="' + s + '" height="' + s + '">' : ''),
          note: 'Save the PNG into the "' + folder + '" folder next to your HTML page.' },
        { k: 'css', label: 'CSS', code: '.' + cls + ' {\n  display: inline-block;\n  width: ' + s + 'px;\n  height: ' + s + 'px;\n  background: url("' + hf + '") no-repeat center / contain;\n  vertical-align: middle;\n}\n\n/* usage */\n<span class="' + cls + '" role="img" aria-label="' + n + '"></span>',
          note: 'Path is relative to your CSS file - adjust "../" if your stylesheet lives in a css folder.' },
        { k: 'bootstrap', label: 'Bootstrap', code: '<!-- Button with icon -->\n<button type="button" class="btn btn-primary d-inline-flex align-items-center gap-2">\n  <img src="' + hf + '" alt="" width="24" height="24"> ' + n + '\n</button>\n\n<!-- Dashboard card -->\n<div class="card text-center shadow-sm border-0 rounded-4" style="width: 12rem;">\n  <div class="card-body">\n    <img src="' + hf + '" alt="' + n + '" width="' + Math.min(s, 96) + '" height="' + Math.min(s, 96) + '" class="mb-2">\n    <h6 class="card-title mb-0">' + n + '</h6>\n  </div>\n</div>',
          note: 'Works with Bootstrap 4 and 5.' },
        { k: 'xaml', label: 'WPF XAML', code: '<Image Source="' + wf + '"\n       Width="' + s + '"\n       Height="' + s + '"\n       Stretch="Uniform"\n       RenderOptions.BitmapScalingMode="HighQuality"\n       ToolTip="' + n + '"/>\n\n<!-- Button with icon -->\n<Button Height="40" Padding="10,0">\n    <StackPanel Orientation="Horizontal">\n        <Image Source="' + wf + '" Width="24" Height="24" Margin="0,0,8,0"/>\n        <TextBlock Text="' + n + '" VerticalAlignment="Center"/>\n    </StackPanel>\n</Button>',
          note: 'Visual Studio 2010 / .NET 4.0: add the PNG to a project folder "' + folder + '" and set Build Action = Resource.' },
        { k: 'resdict', label: 'WPF Resource', code: '<!-- ' + folder + 'Dictionary.xaml -->\n<ResourceDictionary xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"\n                    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">\n    <BitmapImage x:Key="' + key + '" UriSource="' + wf + '"/>\n</ResourceDictionary>\n\n<!-- App.xaml -->\n<Application.Resources>\n    <ResourceDictionary>\n        <ResourceDictionary.MergedDictionaries>\n            <ResourceDictionary Source="' + folder + 'Dictionary.xaml"/>\n        </ResourceDictionary.MergedDictionaries>\n    </ResourceDictionary>\n</Application.Resources>\n\n<!-- usage anywhere -->\n<Image Source="{StaticResource ' + key + '}" Width="' + s + '" Height="' + s + '"/>',
          note: 'Keeps every icon path in one place. Works in VS 2010 (.NET 3.5 / 4.0).' },
        { k: 'packuri', label: 'WPF C# / Pack URI', code: '// using System;\n// using System.Windows.Media.Imaging;\n\n// Same assembly (Build Action = Resource)\nimg' + ctl + '.Source = new BitmapImage(\n    new Uri("pack://application:,,,' + wf + '", UriKind.Absolute));\n\n// Image stored in another assembly (e.g. a shared icons DLL)\n// pack://application:,,,/YourAssemblyName;component' + wf + '\n\n// Window / taskbar icon - download the .ico file:\n// <Window ... Icon="/' + folder + '/' + ico + '">',
          note: 'Pack URI syntax is unchanged since .NET 3.0, so it works in Visual Studio 2010.' },
        { k: 'aspnet', label: 'ASP.NET', code: '<asp:Image ID="img' + ctl + '" runat="server"\n    ImageUrl="' + af + '"\n    AlternateText="' + n + '"\n    Width="' + s + 'px"\n    Height="' + s + 'px" />\n\n<asp:ImageButton ID="btn' + ctl + '" runat="server"\n    ImageUrl="' + af + '"\n    AlternateText="' + n + '"\n    Width="32px" Height="32px"\n    OnClick="btn' + ctl + '_Click" />\n\n// Code-behind (C#)\nimg' + ctl + '.ImageUrl = "' + af + '";',
          note: 'ASP.NET Web Forms (VS 2010). "~/" = root of your web application.' },
        { k: 'winforms', label: 'WinForms C#', code: '// Option 1: Project > Properties > Resources > Add Existing File > ' + f + '\npictureBox1.Image = Properties.Resources.' + res + ';\npictureBox1.SizeMode = PictureBoxSizeMode.Zoom;\n\n// Option 2: load from a folder next to the .exe\n// (set the PNG to "Copy to Output Directory = Copy if newer")\npictureBox1.Image = Image.FromFile(\n    Path.Combine(Application.StartupPath, @"' + folder + '\\' + f + '"));\n\n// Button with icon\nbutton1.Image = Properties.Resources.' + res + ';\nbutton1.ImageAlign = ContentAlignment.MiddleLeft;\nbutton1.TextImageRelation = TextImageRelation.ImageBeforeText;\n\n// Form icon (use the .ico download)\nthis.Icon = new Icon(Path.Combine(Application.StartupPath, @"' + folder + '\\' + ico + '"));',
          note: 'Needs: using System.Drawing; using System.IO; - works in .NET 2.0 to 4.x.' }
      ];
      return list;
    }
  };

  /* ---------------- detail (modal + page) ---------------- */
  var BG = [['checker', 'bg-checker', 'Transparent'], ['white', 'bg-white-p', 'White'], ['dark', 'bg-dark-p', 'Dark navy']];
  U.Detail = {
    render: function (box, icon, o) {
      o = o || {};
      var engine = Data.supportsStyles(icon);
      var st = { style: engine ? (o.style && IE.STYLES[o.style] ? o.style : U.state.style) : null, bg: 'checker', color: '#3B82F6', size: +U.Store.pref('codeSize', 64), fmt: 'png', folder: U.Store.pref('folder', 'Images'), code: U.Store.pref('codeTab', 'html') };
      U.Store.addRecent(icon.id);
      var uid = 'd' + Math.random().toString(36).slice(2, 7);
      var colls = U.Store.collections();
      var sizes = U.DL.PNG_SIZES.map(function (s) { return '<option value="' + s + '"' + (s === st.size ? ' selected' : '') + '>' + s + ' × ' + s + ' px</option>'; }).join('');
      var sbtn = function (k) {
        return '<button type="button" data-style="' + k + '" class="' + (k === st.style ? 'active' : '') + '" title="' + U.esc(IE.STYLES[k].name) + '"><img src="' + U.Img.url(icon, k) + '" alt="">' + U.esc(IE.STYLES[k].name.replace(' 3D', '').replace('Professional ', '').replace(' (Normal)', '')) + '</button>';
      };
      var styleBtns = engine ? IE.STYLES_3D.map(sbtn).join('') : '', normalBtns = engine ? IE.STYLES_NORMAL.map(sbtn).join('') : '';
      var tags = (icon.tags || []).map(function (t) { return '<a class="tag" href="categories.html?q=' + encodeURIComponent(t) + '">#' + U.esc(t) + '</a>'; }).join('');
      box.innerHTML =
        '<div class="row g-4">' +
        '<div class="col-lg-5">' +
          '<div class="detail-preview bg-checker" data-el="pv"><img data-el="img" src="' + U.Img.url(icon, st.style) + '" alt="' + U.esc(icon.name) + '"></div>' +
          '<div class="d-flex justify-content-between align-items-center mt-2 gap-2 flex-wrap">' +
            '<div class="bg-switch" role="group" aria-label="Preview background">' +
              BG.map(function (b, i) { return '<button type="button" class="' + b[1] + (i === 0 ? ' active' : '') + '" data-bg="' + b[0] + '" title="' + b[2] + ' background"></button>'; }).join('') +
              '<input type="color" value="#3B82F6" data-el="color" title="Custom background colour preview" aria-label="Custom background colour">' +
            '</div>' +
            '<div class="d-flex gap-1">' +
              '<button class="btn btn-soft btn-sm" data-el="fav"></button>' +
              '<div class="dropdown"><button class="btn btn-soft btn-sm dropdown-toggle" data-bs-toggle="dropdown"><i class="bi bi-collection"></i> Collection</button><ul class="dropdown-menu dropdown-menu-end shadow" data-el="colls">' +
              colls.map(function (c) { return '<li><button class="dropdown-item" data-coll="' + c.id + '"><i class="bi bi-folder2 me-1"></i>' + U.esc(c.name) + '</button></li>'; }).join('') +
              (colls.length ? '<li><hr class="dropdown-divider"></li>' : '') + '<li><button class="dropdown-item" data-coll="__new"><i class="bi bi-plus-lg me-1"></i>New collection…</button></li></ul></div>' +
            '</div>' +
          '</div>' +
          (engine ? '<div class="mt-3" data-el="styles"><div class="small fw-bold mb-2">3D styles <span class="text-muted-2 fw-normal">(' + IE.STYLES_3D.length + ')</span></div><div class="style-pick">' + styleBtns + '</div>' +
            '<div class="small fw-bold mb-2 mt-3">Normal icon styles <span class="text-muted-2 fw-normal">(flat &amp; line - best for toolbars, menus, small sizes)</span></div><div class="style-pick">' + normalBtns + '</div></div>' :
            '<p class="small text-muted-2 mt-3 mb-0"><i class="bi bi-info-circle"></i> Custom icon - shown in its original design.</p>') +
        '</div>' +
        '<div class="col-lg-7">' +
          '<div class="d-flex gap-2 flex-wrap mb-2"><a class="badge-soft" href="categories.html?cat=' + icon.category + '">' + U.esc(Data.catName(icon.category)) + '</a><span class="badge-soft" data-el="stylebadge"></span>' + (icon.free ? '<span class="badge-soft">Free</span>' : '') + '</div>' +
          (o.page ? '' : '<h2 class="h3 fw-800 mb-1">' + U.esc(icon.name) + '</h2>') +
          '<p class="text-muted-2">' + U.esc(icon.description || '') + '</p>' +
          '<table class="table info-table mb-2"><tbody>' +
            '<tr><th>File name</th><td><code data-el="fname"></code></td></tr>' +
            '<tr><th>Formats</th><td>' + (icon.formats || []).map(function (x) { return x.toUpperCase(); }).join(', ') + '</td></tr>' +
            '<tr><th>PNG sizes</th><td>' + U.DL.PNG_SIZES.join(', ') + ' px</td></tr>' +
            '<tr><th>Background</th><td>' + (icon.transparent ? 'Transparent (PNG, WebP, SVG, ICO)' : 'Solid') + '</td></tr>' +
            '<tr><th>License</th><td>' + U.esc(icon.license || 'MIT') + ' - free for personal &amp; commercial use</td></tr>' +
          '</tbody></table>' +
          '<div class="mb-3">' + tags + '</div>' +
          '<div class="panel mb-3"><h3 class="mb-3"><i class="bi bi-download text-primary"></i> Download</h3>' +
            '<div class="row g-2 align-items-end">' +
              '<div class="col-sm-4"><label class="form-label small fw-semibold" for="' + uid + 'f">Format</label><select class="form-select" id="' + uid + 'f" data-el="fmt">' +
                '<option value="png">PNG (transparent)</option><option value="webp">WebP</option>' + (U.DL.hasSvg(icon) ? '<option value="svg">SVG (vector)</option>' : '') + '<option value="ico">ICO (16–256)</option></select></div>' +
              '<div class="col-sm-4"><label class="form-label small fw-semibold" for="' + uid + 's">Size</label><select class="form-select" id="' + uid + 's" data-el="size">' + sizes + '</select></div>' +
              '<div class="col-sm-4"><button class="btn btn-primary w-100" data-el="dl"><i class="bi bi-download"></i> Download</button></div>' +
            '</div>' +
            '<div class="form-check mt-2 small"><input class="form-check-input" type="checkbox" id="' + uid + 'b" data-el="usebg"><label class="form-check-label" for="' + uid + 'b">Use the preview background colour instead of transparent (PNG / WebP / ICO)</label></div>' +
            '<div class="d-flex flex-wrap gap-2 mt-3">' +
              '<button class="btn btn-soft btn-sm" data-q="png:32">PNG 32</button><button class="btn btn-soft btn-sm" data-q="png:64">PNG 64</button><button class="btn btn-soft btn-sm" data-q="png:256">PNG 256</button><button class="btn btn-soft btn-sm" data-q="png:1024">PNG 1024</button>' +
              (U.DL.hasSvg(icon) ? '<button class="btn btn-soft btn-sm" data-q="svg:0">SVG</button>' : '') + '<button class="btn btn-soft btn-sm" data-q="ico:0">ICO</button>' +
            '</div>' +
          '</div>' +
          '<div class="panel"><div class="d-flex flex-wrap gap-2 align-items-center justify-content-between mb-2"><h3 class="mb-0"><i class="bi bi-code-square text-primary"></i> Integration code</h3>' +
            '<div class="input-group input-group-sm" style="max-width:220px"><span class="input-group-text">Folder</span><input class="form-control" data-el="folder" value="' + U.esc(st.folder) + '" aria-label="Image folder name"></div></div>' +
            '<ul class="nav code-tabs flex-wrap gap-1" data-el="tabs"></ul><div class="code-box"><pre><code data-el="code"></code></pre><button class="btn btn-sm btn-light copy-btn" data-el="copy"><i class="bi bi-clipboard"></i> Copy</button></div><div class="code-note" data-el="note"></div>' +
          '</div>' +
        '</div></div>' +
        (o.related ? '<div class="mt-5"><h2 class="h4 fw-800 mb-3">Related icons</h2><div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-xl-6 g-3 icon-grid">' + U.Card.list(Data.related(icon, 12)) + '</div></div>' : '');

      var q = function (n) { return box.querySelector('[data-el="' + n + '"]'); };
      function refresh() {
        q('img').src = U.Img.url(icon, st.style);
        q('stylebadge').textContent = engine ? (U.isNormal(st.style) ? 'Normal icon · ' : '3D icon · ') + U.styleName(st.style) : 'Original design';
        q('fname').textContent = U.DL.fileName(icon, st.style, st.size, st.fmt === 'svg' || st.fmt === 'ico' ? st.fmt : st.fmt);
        q('size').disabled = st.fmt === 'svg' || st.fmt === 'ico';
        var on = U.Store.isFav(icon.id);
        q('fav').innerHTML = '<i class="bi bi-heart' + (on ? '-fill text-danger' : '') + '"></i> ' + (on ? 'Saved' : 'Favorite');
        if (q('styles')) [].forEach.call(q('styles').querySelectorAll('[data-style]'), function (b) { b.classList.toggle('active', b.getAttribute('data-style') === st.style); });
        code();
        if (o.onStyle) o.onStyle(st.style);
      }
      var snips = [];
      function code() {
        snips = U.Code.snippets(icon, st.style, st.size === 0 ? 64 : st.size, st.folder);
        if (U.DL.hasSvg(icon)) snips.splice(3, 0, { k: 'svg', label: 'SVG', code: null, note: 'Inline SVG - paste directly into HTML. IDs are unique, so several icons can live on one page.' });
        if (!snips.some(function (x) { return x.k === st.code; })) st.code = 'html';
        q('tabs').innerHTML = snips.map(function (x) { return '<li class="nav-item"><button type="button" class="nav-link' + (x.k === st.code ? ' active' : '') + '" data-tab="' + x.k + '">' + x.label + '</button></li>'; }).join('');
        var cur = snips.filter(function (x) { return x.k === st.code; })[0];
        q('note').textContent = cur.note || '';
        if (cur.k === 'svg') U.DL.svg(icon, st.style, { size: st.size, uid: Math.random().toString(36).slice(2, 6) }).then(function (s) { if (st.code === 'svg') q('code').textContent = s || ''; });
        else q('code').textContent = cur.code;
      }
      box.addEventListener('click', function (e) {
        var t;
        if ((t = e.target.closest('[data-style]')) && box.contains(t)) { st.style = t.getAttribute('data-style'); refresh(); return; }
        if ((t = e.target.closest('[data-bg]'))) {
          st.bg = t.getAttribute('data-bg');
          [].forEach.call(box.querySelectorAll('[data-bg]'), function (b) { b.classList.toggle('active', b === t); });
          var pv = q('pv'); pv.className = 'detail-preview ' + BG.filter(function (b) { return b[0] === st.bg; })[0][1]; pv.style.background = ''; return;
        }
        if ((t = e.target.closest('[data-tab]'))) { st.code = t.getAttribute('data-tab'); U.Store.setPref('codeTab', st.code); code(); return; }
        if ((t = e.target.closest('[data-q]'))) { var p = t.getAttribute('data-q').split(':'); U.DL.download(icon, { format: p[0], size: +p[1], style: st.style, bg: bgColor() }); return; }
        if ((t = e.target.closest('[data-coll]'))) {
          var cid = t.getAttribute('data-coll');
          if (cid === '__new') { var nm = prompt('Name of the new collection:', 'My ERP icons'); if (!nm) return; cid = U.Store.createCollection(nm.trim()).id; }
          U.Store.addToCollection(cid, icon.id); U.toast('Added to collection'); return;
        }
        if (e.target.closest('[data-el="fav"]')) { var on = U.Store.toggleFav(icon.id); U.toast(on ? 'Added to favorites' : 'Removed from favorites'); refresh(); return; }
        if (e.target.closest('[data-el="dl"]')) { U.DL.download(icon, { format: st.fmt, size: st.size, style: st.style, bg: bgColor() }); return; }
        if (e.target.closest('[data-el="copy"]')) { U.copy(q('code').textContent, snips.filter(function (x) { return x.k === st.code; })[0].label + ' code copied'); }
      });
      function bgColor() {
        if (!q('usebg').checked) return null;
        return st.bg === 'white' ? '#ffffff' : st.bg === 'dark' ? '#0B1530' : st.bg === 'custom' ? st.color : null;
      }
      q('color').addEventListener('input', function () {
        st.bg = 'custom'; st.color = this.value; q('pv').className = 'detail-preview'; q('pv').style.background = this.value;
        [].forEach.call(box.querySelectorAll('[data-bg]'), function (b) { b.classList.remove('active'); });
      });
      q('fmt').addEventListener('change', function () { st.fmt = this.value; refresh(); });
      q('size').addEventListener('change', function () { st.size = +this.value; U.Store.setPref('codeSize', st.size); refresh(); });
      q('folder').addEventListener('input', function () { st.folder = this.value.trim() || 'Images'; U.Store.setPref('folder', st.folder); code(); });
      refresh();
      return st;
    }
  };

  /* ---------------- preview modal ---------------- */
  var modalEl, modal;
  U.Modal = {
    open: function (id, style) {
      var icon = Data.byId[id]; if (!icon) return;
      if (!modalEl) {
        modalEl = document.createElement('div');
        modalEl.className = 'modal fade'; modalEl.id = 'iconModal'; modalEl.tabIndex = -1; modalEl.setAttribute('aria-labelledby', 'iconModalTitle');
        modalEl.innerHTML = '<div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable"><div class="modal-content">' +
          '<div class="modal-header"><h2 class="modal-title h5 fw-800" id="iconModalTitle"></h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>' +
          '<div class="modal-body p-3 p-md-4"></div>' +
          '<div class="modal-footer justify-content-between"><span class="small text-muted-2"><i class="bi bi-shield-check"></i> Original icon · MIT license · transparent background</span><a class="btn btn-soft" data-el="full" href="#"><i class="bi bi-box-arrow-up-right"></i> Open full page</a></div>' +
          '</div></div>';
        document.body.appendChild(modalEl);
        modal = new bootstrap.Modal(modalEl);
      }
      modalEl.querySelector('.modal-title').textContent = icon.name;
      var full = modalEl.querySelector('[data-el="full"]');
      U.Detail.render(modalEl.querySelector('.modal-body'), icon, {
        style: style, onStyle: function (s) { full.href = 'icon.html?id=' + encodeURIComponent(icon.id) + (s && s !== IE.DEFAULT_STYLE ? '&style=' + s : ''); }
      });
      modal.show();
    }
  };

  /* ---------------- bulk ZIP dialog ---------------- */
  var bulkEl, bulk, bulkIcons = [];
  U.Bulk = {
    open: function (icons, title) {
      if (!icons || !icons.length) { U.toast('No icons to download', true); return; }
      bulkIcons = icons;
      if (!bulkEl) {
        bulkEl = document.createElement('div'); bulkEl.className = 'modal fade'; bulkEl.tabIndex = -1;
        var sizeChecks = U.DL.PNG_SIZES.map(function (s) {
          return '<div class="form-check form-check-inline"><input class="form-check-input" type="checkbox" id="bz' + s + '" value="' + s + '"' + ([32, 64, 256].indexOf(s) >= 0 ? ' checked' : '') + ' data-bsize><label class="form-check-label" for="bz' + s + '">' + s + '</label></div>';
        }).join('');
        bulkEl.innerHTML = '<div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-header"><h2 class="modal-title h5 fw-800"><i class="bi bi-file-zip text-primary"></i> Download ZIP pack</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>' +
          '<div class="modal-body"><p class="mb-3"><b data-el="title"></b> - <span data-el="count"></span> icons</p>' +
          '<label class="form-label small fw-semibold">Style (3D or normal)</label><select class="form-select mb-3" data-el="style">' + U.styleOptions(IE.DEFAULT_STYLE) + '</select>' +
          '<div class="small fw-semibold mb-1">PNG sizes (px)</div><div class="mb-3">' + sizeChecks + '</div>' +
          '<div class="form-check"><input class="form-check-input" type="checkbox" id="bzsvg" checked data-el="svg"><label class="form-check-label" for="bzsvg">Include SVG (vector)</label></div>' +
          '<div class="form-check"><input class="form-check-input" type="checkbox" id="bzico" data-el="ico"><label class="form-check-label" for="bzico">Include ICO (Windows icons, 16–256)</label></div>' +
          '<div class="form-check"><input class="form-check-input" type="checkbox" id="bzwebp" data-el="webp"><label class="form-check-label" for="bzwebp">Include WebP 256</label></div>' +
          '<div class="progress mt-3 d-none" data-el="prog" role="progressbar" aria-label="ZIP progress"><div class="progress-bar progress-bar-striped progress-bar-animated" style="width:0%"></div></div>' +
          '<p class="small text-muted-2 mt-2 mb-0">The ZIP is built inside your browser - nothing is uploaded. Large packs (1024 px, many icons) can take a minute.</p></div>' +
          '<div class="modal-footer"><button class="btn btn-soft" data-bs-dismiss="modal">Cancel</button><button class="btn btn-primary" data-el="go"><i class="bi bi-file-zip"></i> Build &amp; download</button></div></div></div>';
        document.body.appendChild(bulkEl); bulk = new bootstrap.Modal(bulkEl);
        bulkEl.querySelector('[data-el="go"]').addEventListener('click', function () {
          var q = function (n) { return bulkEl.querySelector('[data-el="' + n + '"]'); };
          var sizes = [].map.call(bulkEl.querySelectorAll('[data-bsize]:checked'), function (c) { return +c.value; });
          var o = { style: q('style').value, sizes: sizes, svg: q('svg').checked, ico: q('ico').checked, webp: q('webp').checked };
          if (!sizes.length && !o.svg && !o.ico && !o.webp) { U.toast('Choose at least one format', true); return; }
          var btn = q('go'), prog = q('prog'), bar = prog.firstChild;
          btn.disabled = true; prog.classList.remove('d-none'); bar.style.width = '0%';
          U.DL.zip(bulkIcons, o, function (d, t) { bar.style.width = Math.round(d / t * 100) + '%'; bar.textContent = d + ' / ' + t; })
            .then(function (blob) {
              var name = 'icons-' + (bulkEl.getAttribute('data-name') || 'pack') + '-' + o.style + '.zip';
              U.DL.save(blob, name); U.toast('ZIP ready: ' + name);
              bulkIcons.forEach(function (ic) { U.Store.bumpCount(ic.id); });
              bulk.hide();
            })
            .catch(function (e) { U.toast(e.message || 'ZIP failed', true); })
            .then(function () { btn.disabled = false; prog.classList.add('d-none'); });
        });
      }
      bulkEl.querySelector('[data-el="title"]').textContent = title || 'Selection';
      bulkEl.querySelector('[data-el="count"]').textContent = icons.length;
      bulkEl.querySelector('[data-el="style"]').value = U.state.style;
      bulkEl.setAttribute('data-name', String(title || 'pack').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
      bulk.show();
    }
  };
})(window.UIL = window.UIL || {});
