/* The owners' room · the system · the engine (from 14.12.2026)
   Sign-in with a username and a password, users and permissions, and one shared memory in the cloud: every phone and
   computer of the business sees the same quotes, visits and settings, live. What the person sees is in zui.js.
   - The room's own script keeps saving to the phone's memory under "<slug>:". This file mirrors those keys to the cloud
     and back, so the room never needed to change the way it saves.
   - The room's script waits (type="text/zibo-room") until the person signed in and the business's memory arrived.
   - Without a cloud in ZROOM (the template page inside Claude), the room runs at once, on the phone alone.
   - Real permissions live in the cloud's rules (firestore.rules): a salesperson's phone never even receives the quotes
     of others. This file only hides what the rules would refuse anyway. */
(function () {
  'use strict';
  var Z = window.ZROOM = window.ZROOM || {}, SLUG = String(Z.slug || ''), BQ = SLUG + ':';
  var CLOUD = Z.cloud && typeof Z.cloud === 'object' ? Z.cloud : null;
  var MAILDOM = 'zibo-room.app';
  /* keys that belong to this phone only */
  var LOCAL_ONLY = /^(vq_tab|vq_per|vq_bk|opened|opened_seen|owner|bq_no_.*|zs_.*)$/;
  /* lists of records with an id: each record is its own document, so two phones adding at the same time never lose one */
  var COLL = {
    vq_hist: { path: 'q', cap: 300, sort: function (a, b) { return (b.x.ts || 0) - (a.x.ts || 0) || a.c - b.c; }, keepEnd: false },
    vq_vis: { path: 'vis', cap: 400, sort: function (a, b) { return a.c - b.c; }, keepEnd: true },
    vq_pros: { path: 'pros', cap: 500, sort: function (a, b) { return a.c - b.c; }, keepEnd: true }
  };
  var BYPATH = { q: 'vq_hist', vis: 'vq_vis', pros: 'vq_pros' };
  var OWNER_ONLY = ['vq_goal', 'vq_hours', 'o1_n', 'o1_p', 'o2_n', 'o2_p', 'bd_t', 'of_t', 'of_u', 'rf_f', 'rf_m', 'wb_t'];
  var TAGS = ['', 'ב', 'ג', 'ד', 'ה', 'ו', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'];
  var BASE = 'biz/' + SLUG + '/';
  var UI = function () { return window.ZUI || {}; };

  var cloud = null, me = null, S = {
    kv: {}, items: { vq_hist: {}, vq_vis: {}, vq_pros: {} }, base: { vq_hist: {}, vq_vis: {}, vq_pros: {} },
    live: false, booted: false, applying: false, timers: {}, unsub: [], pending: 0, failed: 0, out: {},
    online: navigator.onLine !== false, lastErr: '', names: {}
  };

  /* ---------- small helpers ---------- */
  function lsRaw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsGet(k) { return lsRaw(BQ + k); }
  var _set = Storage.prototype.setItem, _rem = Storage.prototype.removeItem;
  function lsPut(k, v) { S.applying = true; try { if (v == null) _rem.call(localStorage, BQ + k); else _set.call(localStorage, BQ + k, v); } catch (e) {} S.applying = false; }
  function parseArr(s) { try { var a = JSON.parse(s || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function normName(u) { return String(u || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(); }
  function ukey(u) { var b = new TextEncoder().encode(normName(u)), h = ''; for (var i = 0; i < b.length; i++) h += ('0' + b[i].toString(16)).slice(-2); return h; }
  function rnd(n, abc) { abc = abc || 'abcdefghjkmnpqrstuvwxyz23456789'; var a = new Uint8Array(n), s = ''; crypto.getRandomValues(a); for (var i = 0; i < n; i++) s += abc.charAt(a[i] % abc.length); return s; }
  function docId(id) { return encodeURIComponent(String(id)).replace(/\./g, '%2E'); }
  function idOf(d) { try { return decodeURIComponent(d); } catch (e) { return d; } }
  function err(code, raw) { var e = new Error(code); e.code = code; if (raw) e.raw = String(raw).slice(0, 80); return e; }
  function codeOf(e) { return String((e && (e.code || e.message)) || e || ''); }
  function netErr(c) { return /network|unavailable|offline|Failed to fetch|fetch/i.test(c); }
  function sid() { return me && me.sid || ''; }
  function syncedKeys() { var out = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(BQ) === 0 && !LOCAL_ONLY.test(k.slice(BQ.length))) out.push(k.slice(BQ.length)); } } catch (e) {} return out; }
  function wipeSynced() { syncedKeys().forEach(function (k) { lsPut(k, null); }); }
  function touchOf(x) { return Math.max(x.ts || 0, x.sa || 0, x.nl || 0, x.rv || 0, x.rf || 0, x.ofa || 0, x.wb || 0, x.cba || 0); }

  /* ---------- the cloud: Firebase on the site, a stand-in for tests, a demo for a preview ---------- */
  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(err('script')); }; document.head.appendChild(s); }); }
  function sysUrl(f) { var el = document.querySelector('script[src*="zsys.js"]'); return el ? new URL(f, el.src).href : 'sys/' + f; }
  function makeCloud() {
    if (CLOUD.kind === 'test') return Promise.resolve(testCloud(CLOUD));
    if (CLOUD.kind === 'demo') return loadScript(sysUrl('demo.js')).then(function () { return window.ZDEMO.make(CLOUD, SLUG, ukey); });
    return loadScript(sysUrl('fb.js')).then(function () { return window.ZFB.make(CLOUD); });
  }
  function testCloud(cfg) {
    var url = cfg.url || '/__cloud', KEY = 'zs_test_session', cur = null, cbs = [], lis = [], since = -1, polling = false;
    try { cur = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    function call(o) { o.token = cur && cur.token; return fetch(url, { method: 'POST', body: JSON.stringify(o) }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw err(j.code || 'error'); return j; }); }); }
    function tell() { cbs.forEach(function (f) { try { f(cur ? { uid: cur.uid, email: cur.email } : null); } catch (e) {} }); }
    function parent(p) { return p.slice(0, p.lastIndexOf('/')); }
    function poll() {
      if (polling) return; polling = true;
      (function loop() {
        if (!lis.length) { polling = false; return; }
        call({ op: 'poll', since: since }).then(function (j) {
          since = Math.max(since, j.seq);
          j.changes.forEach(function (c) { lis.forEach(function (L) { if (parent(c.path) !== L.path) return; var id = c.path.slice(L.path.length + 1), d = c.data, match = d && (!L.field || d[L.field] === L.value);
            if (match) L.cb([{ id: id, data: d, removed: false }], { pending: false, cache: false }); else L.cb([{ id: id, data: d || {}, removed: true }], { pending: false, cache: false }); }); });
          setTimeout(loop, 30);
        }).catch(function () { setTimeout(loop, 1500); });
      })();
    }
    return {
      kind: 'test', ready: Promise.resolve(),
      onAuth: function (cb) { cbs.push(cb); setTimeout(function () { cb(cur ? { uid: cur.uid, email: cur.email } : null); }, 0); return function () {}; },
      signIn: function (email, pass) { return call({ op: 'signin', email: email, pass: pass }).then(function (j) { cur = j; try { localStorage.setItem(KEY, JSON.stringify(j)); } catch (e) {} tell(); return { uid: j.uid, email: j.email }; }); },
      signOut: function () { cur = null; lis = []; try { localStorage.removeItem(KEY); } catch (e) {} tell(); return Promise.resolve(); },
      changePassword: function (o, n) { return call({ op: 'changePassword', old: o, nw: n }); },
      createUser: function (email, pass) { return call({ op: 'createUser', email: email, pass: pass }).then(function (j) { return j.uid; }); },
      get: function (path) { return call({ op: 'get', path: path }).then(function (j) { return j.data; }); },
      list: function (path, field, value) { return call({ op: 'list', path: path, field: field, value: value }).then(function (j) { return j.docs; }); },
      set: function (path, data, merge) { return call({ op: 'set', path: path, data: data, merge: !!merge }); },
      del: function (path) { return call({ op: 'del', path: path }); },
      batch: function (ops) { return call({ op: 'batch', ops: ops }); },
      listen: function (path, field, value, cb, onErr) {
        var L = { path: path, field: field, value: value, cb: cb };
        call({ op: 'list', path: path, field: field, value: value }).then(function (j) { if (since < 0 || j.seq < since) since = j.seq; lis.push(L); cb(j.docs.map(function (d) { return { id: d.id, data: d.data, removed: false }; }), { pending: false, cache: false }); poll(); }).catch(function (e) { if (onErr) onErr(e); });
        return function () { lis = lis.filter(function (x) { return x !== L; }); };
      },
      inSync: function () { return function () {}; }
    };
  }

  /* ---------- writing to the cloud. What was sent and not yet confirmed is remembered on the phone (zs_out), so a change
     made with no internet is sent again at the next start instead of being lost ---------- */
  function outSave() { try { _set.call(localStorage, BQ + 'zs_out', JSON.stringify(Object.keys(S.out))); } catch (e) {} }
  function write(kind, path, data) {
    S.pending++; S.out[path] = 1; outSave(); status();
    var p;
    try { p = kind === 'del' ? cloud.del(path) : cloud.set(path, data, false); } catch (e) { p = Promise.reject(e); }
    return Promise.resolve(p).then(function () { S.pending = Math.max(0, S.pending - 1); delete S.out[path]; outSave(); status(); }, function (e) {
      S.pending = Math.max(0, S.pending - 1); S.failed++; S.lastErr = codeOf(e);
      if (/permission/i.test(S.lastErr)) { delete S.out[path]; outSave(); toast('אין לכם הרשאה לשנות את זה. השינוי נשמר רק בטלפון הזה.'); }
      status();
    });
  }
  function pushKey(k) {
    if (COLL[k]) return pushColl(k);
    var v = lsGet(k);
    if (v === (k in S.kv ? S.kv[k] : null)) return;
    if (me.role === 'seller' && OWNER_ONLY.indexOf(k) >= 0) return;
    if (v == null) { delete S.kv[k]; write('del', BASE + 'kv/' + docId(k)); }
    else { S.kv[k] = v; write('set', BASE + 'kv/' + docId(k), { v: v, t: '__now', by: sid() }); }
  }
  /* a list saved by the room: only what the room really changed goes up. A record the room still holds as it was before a
     change from another phone arrived is stale, not a change; and a record that arrived from another phone after the room
     loaded is not a deletion when the room saves without it. The phone's memory is then put back as the cloud has it. */
  function pushColl(k) {
    var cfg = COLL[k], arr = parseArr(lsGet(k)), known = S.items[k], base = S.base[k], seen = {}, fix = false, now = Date.now();
    arr.forEach(function (x, i) {
      if (!x || typeof x !== 'object' || !x.id) return;
      var id = String(x.id), j = JSON.stringify(x), o = known[id]; seen[id] = 1;
      if (o && o.j === j) { base[id] = j; return; }
      if (o && base[id] === j) { fix = true; return; }
      var rec = { j: j, by: o ? o.by : sid(), c: o ? o.c : now + i };
      known[id] = rec; base[id] = j;
      write('set', BASE + cfg.path + '/' + docId(id), { v: j, t: '__now', by: rec.by, c: rec.c });
    });
    Object.keys(known).forEach(function (id) {
      if (seen[id]) return;
      if (!(id in base)) { fix = true; return; }
      if (arr.length >= cfg.cap) return;
      delete known[id]; delete base[id];
      write('del', BASE + cfg.path + '/' + docId(id));
    });
    if (fix) lsPut(k, build(k));
    changed(false);
  }
  function build(k) {
    var cfg = COLL[k], a = [];
    Object.keys(S.items[k]).forEach(function (id) { var o = S.items[k][id]; try { var x = JSON.parse(o.j); if (x && typeof x === 'object') a.push({ x: x, c: +o.c || 0 }); } catch (e) {} });
    a.sort(cfg.sort);
    a = a.map(function (r) { return r.x; });
    if (a.length > cfg.cap) a = cfg.keepEnd ? a.slice(-cfg.cap) : a.slice(0, cfg.cap);
    return JSON.stringify(a);
  }
  function touched(k) {
    if (LOCAL_ONLY.test(k)) return;
    clearTimeout(S.timers[k]);
    S.timers[k] = setTimeout(function () { delete S.timers[k]; pushKey(k); if (!COLL[k]) changed(false); }, COLL[k] ? 300 : 450);
    status(true);
  }
  function flush() { Object.keys(S.timers).forEach(function (k) { clearTimeout(S.timers[k]); delete S.timers[k]; pushKey(k); }); }
  Storage.prototype.setItem = function (k, v) {
    _set.call(this, k, v);
    try { if (S.live && !S.applying && this === window.localStorage && typeof k === 'string' && k.indexOf(BQ) === 0) touched(k.slice(BQ.length)); } catch (e) {}
  };
  Storage.prototype.removeItem = function (k) {
    _rem.call(this, k);
    try { if (S.live && !S.applying && this === window.localStorage && typeof k === 'string' && k.indexOf(BQ) === 0) touched(k.slice(BQ.length)); } catch (e) {}
  };
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); });
  window.addEventListener('online', function () { S.online = true; status(); });
  window.addEventListener('offline', function () { S.online = false; status(); });
  window.addEventListener('storage', function (e) { if (S.booted && e.key && e.key.indexOf(BQ) === 0 && !LOCAL_ONLY.test(e.key.slice(BQ.length))) changed(true); });   /* another tab of this computer */

  /* ---------- reading from the cloud ---------- */
  function onKV(ch) {
    var any = false;
    ch.forEach(function (c) {
      var k = idOf(c.id);
      if (LOCAL_ONLY.test(k)) return;
      if (c.removed) { delete S.kv[k]; if (S.live && lsGet(k) != null) { lsPut(k, null); any = true; } return; }
      var v = c.data && typeof c.data.v === 'string' ? c.data.v : null; if (v == null) return;
      S.kv[k] = v;
      if (S.live && lsGet(k) !== v && !S.timers[k]) { lsPut(k, v); any = true; }
    });
    if (any) changed(true);
  }
  function onItems(k) {
    return function (ch) {
      var any = false;
      ch.forEach(function (c) {
        var id = idOf(c.id);
        if (c.removed) { if (S.items[k][id]) { delete S.items[k][id]; any = true; } return; }
        var d = c.data || {}; if (typeof d.v !== 'string') return;
        var o = S.items[k][id];
        if (o && o.j === d.v) { o.by = d.by || o.by; return; }
        if (S.booted && k === 'vq_hist' && d.by !== sid()) news(o, d);
        S.items[k][id] = { j: d.v, by: d.by || '', c: +d.c || (o && o.c) || 0 }; any = true;
      });
      if (any && S.live && !S.timers[k]) { var s = build(k); if (s !== lsGet(k)) { lsPut(k, s); if (k === 'vq_hist') dayNo(); changed(true); } }
    };
  }
  /* something another person did, worth a word: a new quote, a deal that closed */
  function news(old, d) {
    try {
      var x = JSON.parse(d.v), was = old ? JSON.parse(old.j) : null, who = S.names[d.by] || '';
      if (!was) UI().remote && UI().remote({ kind: 'new', x: x, who: who });
      else if (x.st === 'won' && was.st !== 'won') UI().remote && UI().remote({ kind: 'won', x: x, who: who });
    } catch (e) {}
  }
  function listenAll() {
    return new Promise(function (resolve, reject) {
      var names = ['kv', 'q', 'vis', 'pros'], got = {}, done = false, offline = !S.online;
      var timer = setTimeout(function () { finish(); }, offline ? 600 : 6000);
      function finish() { if (done) return; done = true; clearTimeout(timer); resolve(); }
      function mark(n, meta) { if (!meta.cache || offline) got[n] = 1; if (names.every(function (x) { return got[x] === 1; })) finish(); }
      function fail(e) { if (!done) { done = true; clearTimeout(timer); reject(e); } }
      S.unsub.push(cloud.listen(BASE + 'kv', null, null, function (ch, meta) { onKV(ch); mark('kv', meta); }, fail));
      var seller = me.role === 'seller';
      S.unsub.push(cloud.listen(BASE + 'q', seller ? 'by' : null, seller ? me.sid : null, function (ch, meta) { onItems('vq_hist')(ch); mark('q', meta); }, fail));
      S.unsub.push(cloud.listen(BASE + 'vis', null, null, function (ch, meta) { onItems('vq_vis')(ch); mark('vis', meta); }, fail));
      S.unsub.push(cloud.listen(BASE + 'pros', null, null, function (ch, meta) { onItems('vq_pros')(ch); mark('pros', meta); }, fail));
    });
  }

  /* ---------- what this phone still holds: changes that never reached the cloud, and memory from before the system ---------- */
  function resend() {
    var pend = []; try { pend = JSON.parse(lsRaw(BQ + 'zs_out') || '[]'); } catch (e) {} if (!Array.isArray(pend) || lsRaw(BQ + 'zs_uid') !== me.uid) return;
    pend.forEach(function (path) {
      var m = String(path).slice(BASE.length).split('/'), kind = m[0], id = idOf(m.slice(1).join('/'));
      if (kind === 'kv') { var v = lsGet(id); if (v != null && S.kv[id] !== v) { S.kv[id] = v; write('set', BASE + 'kv/' + docId(id), { v: v, t: '__now', by: sid() }); } }
      else if (BYPATH[kind]) { var k = BYPATH[kind], x = parseArr(lsGet(k)).filter(function (y) { return y && String(y.id) === id; })[0]; if (!x) return;
        var j = JSON.stringify(x), o = S.items[k][id]; if (o && o.j === j) return; var rec = { j: j, by: o ? o.by : sid(), c: o ? o.c : Date.now() }; S.items[k][id] = rec;
        write('set', BASE + COLL[k].path + '/' + docId(id), { v: j, t: '__now', by: rec.by, c: rec.c }); }
    });
  }
  function legacyCount() { return parseArr(lsGet('vq_hist')).filter(function (x) { return x && x.id; }).length; }
  function mergeLegacy() {
    var now = Date.now();
    syncedKeys().forEach(function (k) {
      if (COLL[k]) {
        var known = S.items[k], hist = k === 'vq_hist';
        parseArr(lsGet(k)).forEach(function (x, i) {
          if (!x || typeof x !== 'object' || !x.id) return;
          var id = String(x.id), j = JSON.stringify(x), o = known[id];
          if (o) { if (!hist) return; var cx = null; try { cx = JSON.parse(o.j); } catch (e) {} if (cx && touchOf(cx) >= touchOf(x)) return; }
          var rec = { j: j, by: o ? o.by : sid(), c: o ? o.c : now + i };
          known[id] = rec;
          write('set', BASE + COLL[k].path + '/' + docId(id), { v: j, t: '__now', by: rec.by, c: rec.c });
        });
      } else if (!(k in S.kv)) {
        var v = lsGet(k); if (v == null) return;
        S.kv[k] = v; write('set', BASE + 'kv/' + docId(k), { v: v, t: '__now', by: sid() });
      }
    });
  }
  function keepAside() { var o = {}; syncedKeys().forEach(function (k) { o[k] = lsGet(k); }); try { _set.call(localStorage, BQ + 'zs_old', JSON.stringify({ at: Date.now(), keys: o })); } catch (e) {} }
  function compose() {
    wipeSynced();
    Object.keys(S.kv).forEach(function (k) { if (!LOCAL_ONLY.test(k)) lsPut(k, S.kv[k]); });
    Object.keys(COLL).forEach(function (k) {
      var s = build(k); if (s !== '[]' || lsGet(k) != null) lsPut(k, s);
      S.base[k] = {}; Object.keys(S.items[k]).forEach(function (id) { S.base[k][id] = S.items[k][id].j; });
    });
    try { _set.call(localStorage, BQ + 'zs_uid', me.uid); } catch (e) {}
    dayNo();
  }
  /* the day's quote number follows the cloud, so the same person on two phones never gives one number twice */
  function dayNo() {
    try {
      var d = new Date(), pre = (d.getMonth() + 1 < 10 ? '0' : '') + (d.getMonth() + 1) + (d.getDate() < 10 ? '0' : '') + d.getDate() + '-', tag = Z.tag || '', top = 0;
      parseArr(lsGet('vq_hist')).forEach(function (x) { var m = String(x && x.no || '').match(/^(\d{4}-)(\d+)(\D*)$/); if (m && m[1] === pre && m[3] === tag) top = Math.max(top, +m[2]); });
      var k = BQ + 'bq_no_' + d.getFullYear() + (d.getMonth() + 1) + d.getDate(); if (top > (+lsRaw(k) || 0)) _set.call(localStorage, k, String(top));
    } catch (e) {}
  }

  /* ---------- the room starts ---------- */
  function runRoom() {
    var s = document.getElementById('zroom'); if (!s || s.getAttribute('data-ran')) return; s.setAttribute('data-ran', '1');
    var n = document.createElement('script'); n.textContent = s.textContent; document.body.appendChild(n);
  }
  function boot() {
    Z.tag = me.role === 'admin' ? 'Z' : (TAGS[(me.n || 1) - 1] || '');
    resend(); compose();
    document.documentElement.classList.add('zs-on', 'zs-' + me.role);
    S.live = true;
    if (me.role === 'seller' && /^#behind/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    runRoom();
    S.booted = true;
    if (me.role !== 'seller') cloud.list(BASE + 'members').then(function (ds) { ds.forEach(function (d) { if (d.data && d.data.sid) S.names[d.data.sid] = d.data.name || ''; }); }).catch(function () {});
    if (me.role === 'seller') window.addEventListener('hashchange', function () { if (/^#behind/.test(location.hash)) { history.replaceState(null, '', location.pathname + location.search); var m = document.getElementById('main'), b = document.getElementById('behind'); if (b) b.hidden = true; if (m) m.hidden = false; } }, true);
    var f = document.getElementById('f'); if (f) f.addEventListener('input', function () { S.edited = true; });
    if (UI().boot) UI().boot({ me: me, api: Z.api || null });
    seen(); status();
  }
  function seen() {
    if (me.role !== 'admin' && me.role !== 'owner') return;
    var data = { t: '__now', seen: me.name || '' };
    if (me.role === 'admin') { data.name = Z.biz || SLUG; data.slug = SLUG; data.room = location.href.split('#')[0]; }
    cloud.set('biz/' + SLUG, data, true).catch(function () {});
  }
  var statT = 0;
  function saveStats(st) { if (!me || me.role === 'seller' || !S.live) return; clearTimeout(statT); statT = setTimeout(function () { cloud.set('biz/' + SLUG, { stats: st, t: '__now', seen: me.name || '' }, true).catch(function () {}); }, 4000); }
  /* the room draws itself again when something changed: at once for this phone's own change, gently for another's */
  var chT = 0, chRemote = false;
  function changed(remote) { if (!S.booted) return; chRemote = chRemote || remote; clearTimeout(chT); chT = setTimeout(function () { var r = chRemote; chRemote = false; if (UI().changed) UI().changed(r); }, remote ? 350 : 80); }

  function status(soon) {
    var st = !S.online ? 'off' : (S.pending > 0 || soon || Object.keys(S.timers).length) ? 'busy' : S.failed && S.lastErr ? 'err' : 'ok';
    if (st === 'ok') S.failed = 0;
    if (UI().status) UI().status(st);
  }
  function toast(t) { if (UI().toast) UI().toast(t); }

  /* ---------- who is at the gate ---------- */
  function signIn(u, p) {
    var k = ukey(u);
    return cloud.get(BASE + 'login/' + k).then(function (m) {
      if (m && m.email) return m.email;
      return cloud.get('zlogin/' + k).then(function (a) { return a && a.email; });
    }).then(function (email) {
      if (!email) throw err('no-user');
      return cloud.signIn(email, p);
    }).catch(function (e) {
      var c = codeOf(e);
      throw err(c === 'no-user' ? 'no-user' : /invalid-credential|wrong-password|invalid-login/.test(c) ? 'wrong' : /too-many/.test(c) ? 'many' : netErr(c) ? 'net' : 'other');
    });
  }
  /* once, on the very first day: Ziv's own user, the one that enters every business's room (#zibo-setup) */
  function setupAdmin(name, user, pass) {
    user = normName(user);
    var email = 'ziv-' + rnd(10) + '@admin.' + MAILDOM;
    return cloud.get('zlogin/' + ukey(user)).then(function (x) { if (x) throw err('taken'); return cloud.createUser(email, pass); })
      .then(function () { return cloud.signIn(email, pass); })
      .then(function (u) { return cloud.batch([{ path: 'admins/' + u.uid, data: { name: name, user: user, t: '__now' } }, { path: 'zibo/config', data: { admin: u.uid, t: '__now' } }]); })
      .then(function () { return cloud.set('zlogin/' + ukey(user), { email: email, t: '__now' }, false); })
      .catch(function (e) { Promise.resolve(cloud.signOut()).catch(function () {}); var c = codeOf(e); throw err(/permission/i.test(c) || c === 'taken' ? 'done' : netErr(c) ? 'net' : 'other', c); });
  }
  function resolve(user) {
    return Promise.all([cloud.get('admins/' + user.uid), cloud.get(BASE + 'members/' + user.uid)]).then(function (r) {
      var a = r[0], m = r[1];
      if (a) return { uid: user.uid, role: 'admin', name: a.name || 'זיו', sid: 'ziv', n: 0, user: a.user || '' };
      if (m && m.active === true) return { uid: user.uid, role: m.role === 'owner' ? 'owner' : 'seller', name: m.name || '', sid: m.sid || user.uid, n: +m.n || 1, user: m.user || '', phone: m.phone || '' };
      return null;
    });
  }
  function afterAuth(user) {
    var G = UI().gate || {};
    if (S.live) { if (!user || (me && user.uid !== me.uid)) wipeAndReload(); return; }
    if (!user) { me = null; G.step && G.step('in'); return; }
    G.step && G.step('wait', 'פותחים את החדר…');
    resolve(user).then(function (m) {
      if (!m) { G.step('no', 'למשתמש הזה אין גישה לחדר של ' + (Z.biz || 'העסק') + '. מי שמנהל את החדר אצלכם יכול לתת גישה.'); return; }
      me = m; API.me = m;
      G.step('wait', 'מביאים את ההצעות של העסק…');
      return listenAll().then(function () {
        var n = legacyCount();
        if (!lsRaw(BQ + 'zs_uid') && n && (me.role === 'owner' || me.role === 'admin')) return G.ask(n).then(function (yes) { if (yes) mergeLegacy(); else keepAside(); });
      }).then(function () { return G.close ? G.close(me, boot) : boot(); });
    }).catch(function (e) {
      var c = codeOf(e);
      G.step('no', /permission/i.test(c) ? 'למשתמש הזה אין גישה לחדר של ' + (Z.biz || 'העסק') + '.' : 'לא הצלחנו להביא את החדר. בודקים את החיבור לאינטרנט ומנסים שוב.', !/permission/i.test(c));
    });
  }
  function wipeAndReload() { S.live = false; flush(); wipeSynced(); try { _rem.call(localStorage, BQ + 'zs_uid'); _rem.call(localStorage, BQ + 'zs_out'); } catch (e) {} location.replace(location.pathname + location.search); }
  function signOut() {
    flush();
    return new Promise(function (res) { setTimeout(res, S.pending ? 1200 : 60); }).then(function () {
      S.live = false; wipeSynced(); try { _rem.call(localStorage, BQ + 'zs_uid'); _rem.call(localStorage, BQ + 'zs_out'); } catch (e) {}
      S.unsub.forEach(function (f) { try { f(); } catch (e) {} });
      return cloud.signOut();
    }).then(function () { location.replace(location.pathname + location.search); });
  }

  /* ---------- the people of the room ---------- */
  var users = {
    list: function () { return cloud.list(BASE + 'members').then(function (ds) { return ds.map(function (d) { var o = d.data; o.uid = d.id; return o; }).filter(function (m) { return !m.replacedBy; }).sort(function (a, b) { return (a.role === 'owner' ? 0 : 1) - (b.role === 'owner' ? 0 : 1) || (a.n || 0) - (b.n || 0); }); }); },
    create: function (o, all) {
      var user = normName(o.user), k = ukey(user), email = SLUG + '-' + rnd(10) + '@' + MAILDOM;
      return Promise.all([cloud.get(BASE + 'login/' + k), cloud.get('zlogin/' + k).catch(function () { return null; })]).then(function (r) { if (r[0] || r[1]) throw err('taken'); return cloud.createUser(email, o.pass); })
        .then(function (uid) { var n = (all || []).reduce(function (a, m) { return Math.max(a, +m.n || 0); }, 0) + 1, s = 's' + rnd(8); S.names[s] = o.name;
          return cloud.set(BASE + 'members/' + uid, { name: o.name, user: user, role: o.role === 'owner' ? 'owner' : 'seller', sid: s, n: n, active: true, phone: o.phone || '', t: '__now', by: sid() }, false).then(function () { return cloud.set(BASE + 'login/' + k, { email: email, t: '__now' }, false); }); })
        .then(function () { return user; });
    },
    /* a forgotten password: a new sign-in behind the same person. The person's sid stays, so the quotes stay theirs */
    reissue: function (m, pass) {
      var email = SLUG + '-' + rnd(10) + '@' + MAILDOM;
      return cloud.createUser(email, pass).then(function (uid) {
        var nm = Object.assign({}, m); delete nm.uid; nm.t = '__now'; nm.active = m.active !== false;
        return cloud.set(BASE + 'members/' + uid, nm, false).then(function () { return cloud.set(BASE + 'login/' + ukey(m.user), { email: email, t: '__now' }, false); }).then(function () { return cloud.set(BASE + 'members/' + m.uid, { active: false, replacedBy: uid, t: '__now' }, true); });
      });
    },
    setActive: function (m, on) { return cloud.set(BASE + 'members/' + m.uid, { active: !!on, t: '__now' }, true); },
    suggest: function () { return rnd(4, 'bcdfghkmnprstvz').split('').map(function (c, i) { return i % 2 ? 'aeiou'.charAt(c.charCodeAt(0) % 5) : c; }).join('') + rnd(4, '23456789'); }
  };
  function businesses() { return cloud.list('biz').then(function (ds) { return ds.map(function (d) { var o = d.data || {}; o.slug = o.slug || d.id; return o; }); }); }

  var API = window.ZSYS = { state: S, me: null, slug: SLUG, biz: Z.biz || '', demo: !!(CLOUD && CLOUD.kind === 'demo'), hint: CLOUD && CLOUD.hint || '', signIn: signIn, setupAdmin: setupAdmin, signOut: signOut, users: users, businesses: businesses, saveStats: saveStats, normName: normName,
    changePassword: function (o, n) { return Promise.resolve(cloud.changePassword(o, n)).catch(function (e) { var c = codeOf(e); throw err(/invalid-credential|wrong-password/.test(c) ? 'wrong' : /weak/.test(c) ? 'weak' : 'other'); }); },
    retry: function () { location.reload(); }, signOutOnly: function () { return cloud.signOut(); }, get cloud() { return cloud; } };

  /* ---------- start ---------- */
  /* "open": the new room and its look, with no sign-in and no cloud: a plain link, each phone keeps its own memory, as before (Ziv, 14.12.2026) */
  var OPEN = !!(CLOUD && CLOUD.kind === 'open');
  function openBoot() {
    me = API.me = { uid: '', role: 'owner', name: '', sid: '', n: 1, user: '', open: true };
    Z.tag = '';
    document.documentElement.classList.add('zs-on', 'zs-owner', 'zs-open');
    runRoom();
    S.booted = true;
    if (UI().boot) UI().boot({ me: me, api: Z.api || null });
  }
  function start() {
    if (OPEN && SLUG) { openBoot(); return; }
    if (!CLOUD || !SLUG) { runRoom(); if (UI().plain) UI().plain(); return; }
    var G = UI().gate || {};
    G.open && G.open(); G.step && G.step('wait', 'פותחים את החדר…');
    makeCloud().then(function (c) {
      cloud = c;
      return Promise.resolve(c.ready).then(function () {
        if (location.hash === '#zibo-setup') { G.step('setup'); return; }
        c.onAuth(afterAuth);
      });
    }).catch(function () { G.step && G.step('no', 'לא הצלחנו לפתוח את החדר. בודקים את החיבור לאינטרנט ומנסים שוב.', true); });
  }
  if (CLOUD && SLUG && !OPEN) document.documentElement.classList.add('zs-gated');
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
