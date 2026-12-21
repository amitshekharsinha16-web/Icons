/*! Ultimate 3D Icon Library - favorites.js
 * LocalStorage store: favorites, recently viewed, download history, custom collections, preferences.
 * Also contains the favorites.html page controller. */
(function (U) {
  'use strict';
  var P = 'uil.';
  function read(k, d) { try { var v = localStorage.getItem(P + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } }
  function emit(name) { try { document.dispatchEvent(new CustomEvent('uil:' + name)); } catch (e) { /* old browser */ } }
  function uid() { return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  var Store = {
    /* favorites */
    favorites: function () { return read('favorites', []); },
    isFav: function (id) { return Store.favorites().indexOf(id) >= 0; },
    toggleFav: function (id) {
      var f = Store.favorites(), i = f.indexOf(id), on;
      if (i >= 0) { f.splice(i, 1); on = false; } else { f.unshift(id); on = true; }
      write('favorites', f); emit('favs'); return on;
    },
    setFavorites: function (list) { write('favorites', list); emit('favs'); },

    /* recently viewed */
    recent: function () { return read('recent', []); },
    addRecent: function (id) {
      var r = Store.recent().filter(function (x) { return x !== id; });
      r.unshift(id); write('recent', r.slice(0, 48));
    },

    /* downloads */
    downloads: function () { return read('downloads', []); },
    dlCounts: function () { return read('dlcount', {}); },
    bumpCount: function (id) { var c = Store.dlCounts(); c[id] = (c[id] || 0) + 1; write('dlcount', c); },
    logDownload: function (rec) {
      var d = Store.downloads(); rec.time = Date.now(); d.unshift(rec); write('downloads', d.slice(0, 200));
      var c = Store.dlCounts(); c[rec.id] = (c[rec.id] || 0) + 1; write('dlcount', c); emit('downloads');
    },

    /* collections */
    collections: function () { return read('collections', []); },
    saveCollections: function (list) { write('collections', list); emit('collections'); },
    createCollection: function (name) {
      var l = Store.collections(), c = { id: uid(), name: String(name || 'My Collection').slice(0, 60), icons: [], created: Date.now() };
      l.push(c); Store.saveCollections(l); return c;
    },
    addToCollection: function (cid, id) {
      var l = Store.collections(), c = l.filter(function (x) { return x.id === cid; })[0];
      if (!c) return false; if (c.icons.indexOf(id) < 0) c.icons.push(id); Store.saveCollections(l); return true;
    },
    removeFromCollection: function (cid, id) {
      var l = Store.collections(); l.forEach(function (c) { if (c.id === cid) c.icons = c.icons.filter(function (x) { return x !== id; }); }); Store.saveCollections(l);
    },
    renameCollection: function (cid, name) {
      var l = Store.collections(); l.forEach(function (c) { if (c.id === cid) c.name = String(name).slice(0, 60); }); Store.saveCollections(l);
    },
    deleteCollection: function (cid) { Store.saveCollections(Store.collections().filter(function (c) { return c.id !== cid; })); },

    /* preferences */
    prefs: function () { return read('prefs', {}); },
    pref: function (k, d) { var p = Store.prefs(); return p[k] != null ? p[k] : d; },
    setPref: function (k, v) { var p = Store.prefs(); p[k] = v; write('prefs', p); },

    clear: function (key) { try { localStorage.removeItem(P + key); } catch (e) { /* ignore */ } emit(key === 'favorites' ? 'favs' : key); },
    exportAll: function () {
      return { app: 'Ultimate 3D Icon Library', exported: new Date().toISOString(), favorites: Store.favorites(), collections: Store.collections(), recent: Store.recent(), downloads: Store.downloads(), prefs: Store.prefs() };
    },
    importAll: function (o) {
      if (!o || typeof o !== 'object') throw new Error('Invalid file');
      if (Array.isArray(o.favorites)) write('favorites', o.favorites);
      if (Array.isArray(o.collections)) write('collections', o.collections);
      if (Array.isArray(o.recent)) write('recent', o.recent);
      if (Array.isArray(o.downloads)) write('downloads', o.downloads);
      if (o.prefs && typeof o.prefs === 'object') write('prefs', o.prefs);
      emit('favs'); emit('collections');
    }
  };
  U.Store = Store;

  /* ================= favorites.html controller ================= */
  U.pages = U.pages || {};
  U.pages.favorites = function () {
    var D = U.Data, el = function (id) { return document.getElementById(id); };
    function known(ids) { return ids.map(function (id) { return D.byId[id]; }).filter(Boolean); }

    function renderFavs() {
      var list = known(Store.favorites());
      el('favCount').textContent = list.length;
      el('favActions').classList.toggle('d-none', !list.length);
      el('favGrid').innerHTML = list.length ? list.map(function (ic) { return U.Card.html(ic); }).join('') :
        U.emptyState('No favorite icons yet', 'Tap the <i class="bi bi-heart"></i> on any icon to save it here. Favorites are stored in this browser.', 'heart');
    }
    function renderRecent() {
      var list = known(Store.recent());
      el('recentCount').textContent = list.length;
      el('recentGrid').innerHTML = list.length ? list.map(function (ic) { return U.Card.html(ic); }).join('') :
        U.emptyState('Nothing viewed yet', 'Icons you open in the preview or detail page appear here.', 'view');
    }
    function renderHistory() {
      var h = Store.downloads();
      el('histCount').textContent = h.length;
      if (!h.length) { el('histList').innerHTML = U.emptyState('No downloads yet', 'Every icon you download is logged here (this browser only).', 'download'); return; }
      el('histList').innerHTML = '<div class="table-responsive"><table class="table align-middle info-table mb-0"><thead><tr><th>Icon</th><th>Format</th><th>Size</th><th>Style</th><th>When</th><th></th></tr></thead><tbody>' +
        h.map(function (r) {
          var ic = D.byId[r.id]; if (!ic) return '';
          return '<tr class="hist-row"><td><div class="d-flex align-items-center gap-2"><img src="' + U.Img.url(ic, r.style) + '" alt=""><span class="fw-semibold">' + U.esc(ic.name) + '</span></div></td>' +
            '<td>' + U.esc((r.format || '').toUpperCase()) + '</td><td>' + (r.format === 'svg' ? 'Vector' : r.format === 'ico' ? '16–256' : (r.size || '') + ' px') + '</td><td>' + U.esc(U.styleName(r.style)) + '</td>' +
            '<td class="text-nowrap">' + new Date(r.time).toLocaleString() + '</td>' +
            '<td class="text-end"><button class="btn btn-soft btn-sm" data-redl=\'' + U.esc(JSON.stringify({ id: r.id, format: r.format, size: r.size, style: r.style })) + '\'><i class="bi bi-arrow-repeat"></i> Again</button></td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    function renderCollections() {
      var cs = Store.collections();
      el('collCount').textContent = cs.length;
      if (!cs.length) { el('collList').innerHTML = U.emptyState('No collections yet', 'Create a collection (e.g. "School ERP icons") and add icons from any preview window.', 'folder'); return; }
      el('collList').innerHTML = cs.map(function (c) {
        var icons = known(c.icons);
        return '<div class="coll-card" data-cid="' + c.id + '"><div class="d-flex flex-wrap gap-2 align-items-center mb-3">' +
          '<h3 class="h6 fw-bold mb-0 me-auto"><i class="bi bi-folder2-open text-primary me-1"></i>' + U.esc(c.name) + ' <span class="text-muted-2 fw-normal">(' + icons.length + ')</span></h3>' +
          '<button class="btn btn-soft btn-sm" data-cact="zip"' + (icons.length ? '' : ' disabled') + '><i class="bi bi-file-zip"></i> Download ZIP</button>' +
          '<button class="btn btn-soft btn-sm" data-cact="rename"><i class="bi bi-pencil"></i> Rename</button>' +
          '<button class="btn btn-soft btn-sm text-danger" data-cact="delete"><i class="bi bi-trash"></i></button></div>' +
          (icons.length ? '<div class="coll-icons">' + icons.map(function (ic) {
            return '<div class="ci" data-open="' + ic.id + '" title="' + U.esc(ic.name) + '"><img src="' + U.Img.url(ic) + '" alt="' + U.esc(ic.name) + '"><button class="x" data-cremove="' + ic.id + '" aria-label="Remove"><i class="bi bi-x-lg"></i></button></div>';
          }).join('') + '</div>' : '<p class="text-muted-2 small mb-0">Empty. Open any icon and use <b>Add to collection</b>.</p>') + '</div>';
      }).join('');
    }
    function all() { renderFavs(); renderRecent(); renderHistory(); renderCollections(); }
    all();
    document.addEventListener('uil:favs', renderFavs);
    document.addEventListener('uil:downloads', renderHistory);
    document.addEventListener('uil:collections', renderCollections);

    el('newColl').addEventListener('submit', function (e) {
      e.preventDefault(); var inp = el('newCollName'), v = inp.value.trim(); if (!v) return;
      Store.createCollection(v); inp.value = ''; U.toast('Collection "' + v + '" created');
    });
    el('collList').addEventListener('click', function (e) {
      var card = e.target.closest('[data-cid]'); if (!card) return; var cid = card.getAttribute('data-cid');
      var c = Store.collections().filter(function (x) { return x.id === cid; })[0]; if (!c) return;
      var rm = e.target.closest('[data-cremove]');
      if (rm) { e.stopPropagation(); Store.removeFromCollection(cid, rm.getAttribute('data-cremove')); return; }
      var op = e.target.closest('[data-open]'); if (op) { U.Modal.open(op.getAttribute('data-open')); return; }
      var b = e.target.closest('[data-cact]'); if (!b) return;
      var act = b.getAttribute('data-cact');
      if (act === 'zip') U.Bulk.open(known(c.icons), c.name);
      if (act === 'rename') { var n = prompt('New name for this collection:', c.name); if (n && n.trim()) Store.renameCollection(cid, n.trim()); }
      if (act === 'delete' && confirm('Delete collection "' + c.name + '"? (icons are not deleted)')) Store.deleteCollection(cid);
    });
    el('histList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-redl]'); if (!b) return;
      var r = JSON.parse(b.getAttribute('data-redl')); var ic = D.byId[r.id]; if (ic) U.DL.download(ic, r);
    });
    el('favZip').addEventListener('click', function () { U.Bulk.open(known(Store.favorites()), 'Favorites'); });
    el('favClear').addEventListener('click', function () { if (confirm('Remove all favorites?')) Store.clear('favorites'); });
    el('recentClear').addEventListener('click', function () { Store.clear('recent'); renderRecent(); });
    el('histClear').addEventListener('click', function () { if (confirm('Clear download history?')) { Store.clear('downloads'); Store.clear('dlcount'); renderHistory(); } });
    el('exportData').addEventListener('click', function () {
      U.DL.save(new Blob([JSON.stringify(Store.exportAll(), null, 2)], { type: 'application/json' }), 'icon-library-backup.json');
    });
    el('importData').addEventListener('change', function (e) {
      var f = e.target.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () { try { Store.importAll(JSON.parse(rd.result)); all(); U.toast('Backup imported'); } catch (err) { U.toast('Could not import: ' + err.message, true); } };
      rd.readAsText(f); e.target.value = '';
    });
    var hash = location.hash.replace('#', '');
    if (hash) { var t = document.querySelector('[data-bs-target="#tab-' + hash + '"]'); if (t && window.bootstrap) bootstrap.Tab.getOrCreateInstance(t).show(); }
  };
})(window.UIL = window.UIL || {});
