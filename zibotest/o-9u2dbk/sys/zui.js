/* The owners' room · the system · what the person sees (from 14.12.2026)
   In the language of Olam's own site: a white studio, one living sphere, large light type, black bands, one orange.
   - The gate: the business's world is a sphere of its own tiles. Every key of the password glazes a tile; on the way in
     the sphere bursts apart and the room opens.
   - The home (owners): the sphere is the month's meter, glazed as far as the goal is met; beside it what the room
     brought this month; under it a black band of what is happening now, and the business's name as a giant wordmark.
   - The header, the account, the users, Ziv's view of every business.
   The engine (zsys.js) calls window.ZUI; this file never touches the cloud by itself. */
(function () {
  'use strict';
  var Z = window.ZROOM = window.ZROOM || {}, SLUG = String(Z.slug || ''), BQ = SLUG + ':';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var still = false; try { still = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var SYS = function () { return window.ZSYS; };
  var me = null, A = null, orb = null, trail = null, view = '', last = null, shown = -1;
  var ROLE = { owner: 'בעלים', seller: 'מכירות', admin: 'מנהל המערכת' };
  var VIEWS = [['home', 'הבית'], ['new', 'הצעה חדשה'], ['today', 'הכסף של היום'], ['board', 'הכסף והיעד'], ['grow', 'מביאים לקוחות'], ['back', 'מי לא חזר'], ['after', 'אחרי שסגרו'], ['all', 'כל ההצעות']];
  var KIND = { nudge: ['אחרי תזכורת', '#1f4fb5'], pro: ['בעלי מקצוע', '#117a5b'], bld: ['שכנים מהבניין', '#f2b21c'], friend: ['חבר מביא חבר', '#2f6fd6'], invite: ['הזמנה לאולם', '#0c5a44'], back: ['חזרו אחרי שירדו', '#153a8a'] };

  var HEAD = { 'new': ['הצעה חדשה.', 'דקה אחת, והיא הופכת לסרט אישי.'], today: ['הכסף של היום.', 'למי להתקשר, באיזה סדר, ומה להגיד.'], board: ['הכסף והיעד.', ''], grow: ['מביאים לקוחות.', ''], back: ['מי לא חזר.', ''], after: ['אחרי שסגרו.', 'מי שכבר קנה הוא הלקוח הכי קל.'], all: ['כל ההצעות.', ''] };
  var headV = '', NAMES = {};
  function views() { return me && me.role === 'seller' ? VIEWS.slice(0, 2) : VIEWS; }
  function navHtml(cls) { return '<nav class="' + cls + '" aria-label="החדרים של המערכת">' + views().map(function (v) { return '<a href="#" data-go="' + v[0] + '">' + v[1] + (cls === 'znav' && v[0] === 'back' ? '<em class="num" id="zhDue" hidden></em>' : '') + '</a>'; }).join('') + '</nav>'; }
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function greet() { var h = new Date().getHours(); return h < 5 ? 'לילה טוב' : h < 12 ? 'בוקר טוב' : h < 17 ? 'צהריים טובים' : h < 21 ? 'ערב טוב' : 'לילה טוב'; }
  function nis(n) { return '<span class="num">' + Math.round(n).toLocaleString('en-US') + ' ₪</span>'; }
  function many(n, one, two, more) { return n === 1 ? one : n === 2 && two ? two : n + ' ' + more; }
  function deals(n) { return many(n, 'עסקה אחת', 'שתי עסקאות', 'עסקאות'); }
  function since(t) { var m = Math.round((Date.now() - t) / 6e4); if (m < 1) return 'עכשיו'; if (m < 60) return m === 1 ? 'לפני דקה' : 'לפני ' + m + ' דקות'; var h = Math.round(m / 60); if (h < 24) return h === 1 ? 'לפני שעה' : h === 2 ? 'לפני שעתיים' : 'לפני ' + h + ' שעות'; var d = Math.round(h / 24); return d === 1 ? 'אתמול' : d === 2 ? 'לפני יומיים' : 'לפני ' + d + ' ימים'; }
  function logoSrc() { var i = document.querySelector('.top .lgo, .top img'); return i ? i.getAttribute('src') : ''; }
  function sysUrl(f) { var e = document.querySelector('script[src*="zui.js"]'); return e ? new URL(f, e.src).href : 'sys/' + f; }
  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function first(name) { return String(name || '').trim().split(/\s+/)[0] || ''; }
  var AR = '<span class="zar" aria-hidden="true">↗</span>';
  (function () { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Lexend+Exa:wght@200;300;400&family=Heebo:wght@200;300;400;500;700;900&display=swap'; document.head.appendChild(l); })();

  /* ---------- the studio and the sphere ---------- */
  var stage = null, orbP = null;
  function studio() {
    if (stage) return; stage = 1;
    document.body.appendChild(el('div', { id: 'zstudio', 'aria-hidden': 'true' }, '<i class="zbox"></i><i class="zlit"></i>'));
    document.body.appendChild(el('canvas', { id: 'zgl', 'aria-hidden': 'true' }));
    document.body.appendChild(el('div', { id: 'zflash', 'aria-hidden': 'true' }));
  }
  function hx(h, s, l) { s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l)); var a = s * Math.min(l, 1 - l), f = function (n) { var k = (n + h / 30) % 12, c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return ('0' + Math.round(c * 255).toString(16)).slice(-2); }; return '#' + f(0) + f(8) + f(4); }
  /* the tiles of the sphere take the colours of the business's logo: the two or three strongest hues in it. A grey logo keeps the house palette. */
  function logoPalette() {
    return new Promise(function (res) {
      if (Z.palette && Z.palette.length >= 7) { res(Z.palette.slice(0, 7)); return; }
      var src = logoSrc(); if (!src) { res(null); return; }
      var im = new Image(); im.onerror = function () { res(null); };
      im.onload = function () {
        try {
          var c = document.createElement('canvas'), w = c.width = 64, hh = c.height = Math.max(1, Math.round(64 * im.naturalHeight / Math.max(1, im.naturalWidth))), x = c.getContext('2d'); x.drawImage(im, 0, 0, w, hh);
          var d = x.getImageData(0, 0, w, hh).data, B = [], n = 0, tot = 0, i;
          for (i = 0; i < 24; i++) B.push({ n: 0, x: 0, y: 0, s: 0, l: 0 });
          for (i = 0; i < d.length; i += 4) {
            if (d[i + 3] < 200) continue; n++;
            var r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, dl = mx - mn; if (dl < 0.12) continue;
            var sat = dl / ((1 - Math.abs(2 * l - 1)) || 1); if (sat < 0.28 || l < 0.14 || l > 0.86) continue;
            var h = (mx === r ? ((g - b) / dl + 6) % 6 : mx === g ? (b - r) / dl + 2 : (r - g) / dl + 4) * 60, k = B[Math.floor(h / 15) % 24];
            k.n++; tot++; k.x += Math.cos(h * Math.PI / 180); k.y += Math.sin(h * Math.PI / 180); k.s += sat; k.l += l;
          }
          if (!n || tot < n * 0.06) { res(null); return; }
          var pick = [];
          B.filter(function (k) { return k.n > tot * 0.07; }).sort(function (a, b) { return b.n - a.n; }).forEach(function (k) {
            var h = (Math.atan2(k.y, k.x) * 180 / Math.PI + 360) % 360;
            if (pick.length < 3 && pick.every(function (q) { var dd = Math.abs(q.h - h); return Math.min(dd, 360 - dd) >= 40; })) pick.push({ h: h, s: Math.min(0.92, k.s / k.n), l: Math.max(0.3, Math.min(0.56, k.l / k.n)) });
          });
          if (!pick.length) { res(null); return; }
          var a = pick[0], q = pick[1], t = pick[2], out = [hx(a.h, a.s, a.l), hx(a.h, a.s, a.l - 0.13), hx(a.h, a.s, a.l + 0.12)];
          if (q) out.push(hx(q.h, q.s, q.l), hx(q.h, q.s, q.l - 0.1), t ? hx(t.h, t.s, t.l) : hx(q.h, q.s, q.l + 0.14));
          else out.push(hx(a.h, a.s * 0.7, a.l + 0.2), hx(a.h, a.s, a.l - 0.22), hx(a.h, a.s * 0.5, a.l + 0.28));
          out.push(hx(a.h, 0.5, 0.94)); res(out);
        } catch (e) { res(null); }
      };
      im.src = src;
    });
  }
  function loadOrb() {
    if (orbP) return orbP;
    if (window.__zNoGL) { document.documentElement.classList.add('zs-nogl'); return (orbP = Promise.resolve(null)); }
    orbP = Promise.all([loadScript(sysUrl('orb.js')), logoPalette()]).then(function (r) {
      var pal = r[1]; if (pal) ['nudge', 'back', 'friend', 'pro', 'invite', 'bld'].forEach(function (k, i) { KIND[k][1] = pal[i]; });
      orb = window.ZORB.createOrb($('#zgl'), pal ? { palette: pal } : {});
      if (pal && last && $('#zhSrc')) draw(false);
      trail = window.ZORB.createTrail(function () { return orb && !orb.state.hidden ? orb.center() : null; });
      document.documentElement.classList.add('zs-gl');
      return orb;
    }).catch(function () { orb = null; document.documentElement.classList.add('zs-nogl'); return null; });
    return orbP;
  }

  /* ---------- small things everyone uses ---------- */
  var toastT = 0;
  function toast(t) {
    var b = $('#zsToast'); if (!b) { b = el('div', { id: 'zsToast', class: 'zs-toast', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(b); }
    b.textContent = t; b.hidden = false; b.classList.remove('in'); void b.offsetWidth; b.classList.add('in'); clearTimeout(toastT); toastT = setTimeout(function () { b.hidden = true; }, 4600);
  }
  var ST = { ok: 'הכול שמור בענן של העסק.', busy: 'שומר בענן…', off: 'אין אינטרנט כרגע. הכול נשמר בטלפון ויעלה לענן כשהחיבור יחזור.', err: 'שינוי אחד לא נשמר בענן. בודקים את החיבור ומנסים שוב.' }, stNow = 'ok';
  function status(st) { stNow = st; var d = $('#zuDot'), l = $('#zsLine'); if (d) { d.className = 'zu-dot ' + st; d.title = ST[st]; } if (l) l.textContent = ST[st]; }

  /* ---------- the gate ---------- */
  var gate = null, typed = 0;
  var G = {
    open: function () {
      if (gate) return; studio(); document.documentElement.classList.add('zs-gated');
      var biz = esc(Z.biz || ''), hint = SYS().hint;
      gate = el('div', { id: 'zgate', class: 'zg', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'zgT' });
      gate.innerHTML =
        '<div class="zg-top"><div class="zg-who"><span class="zlogo"><i class="zmark" aria-hidden="true"></i>חדר הבעלים</span><i class="zvb" aria-hidden="true"></i><span>' + biz + '</span></div>' + (logoSrc() ? '<span class="zchip"><img src="' + esc(logoSrc()) + '" alt="' + biz + '"></span>' : '') + '</div>' +
        '<div class="zg-mid"><div class="zg-form">' +
        '<h1 class="zH" id="zgT"><span class="zln"><span>' + greet() + '.</span></span><span class="zln g"><span>העולם של ' + biz + '</span></span><span class="zln g"><span>מחכה לכם.</span></span></h1>' +
        '<div class="zg-step" data-s="wait"><p class="zg-say" id="zgWait"></p><i class="zg-bar" aria-hidden="true"></i></div>' +
        '<form class="zg-step" data-s="in" id="zgForm" novalidate hidden>' +
        '<label class="zfld">שם משתמש<input id="zgU" name="username" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" required></label>' +
        '<label class="zfld">סיסמה<span class="zpw"><input id="zgP" name="password" type="password" autocomplete="current-password" enterkeyhint="go" required><button type="button" class="zeye" id="zgEye" aria-pressed="false">הצגה</button></span></label>' +
        '<div class="zg-act"><button class="zpill" type="submit" id="zgGo"><span>להיכנס</span> ' + AR + '</button><button type="button" class="zlt" id="zgForgot">שכחתי סיסמה</button></div>' +
        '<p class="zg-err" id="zgErr" role="alert" hidden></p>' + (hint ? '<p class="zg-hint">' + esc(hint) + '</p>' : '') +
        '</form>' +
        '<div class="zg-step" data-s="old" hidden><p class="zg-say" id="zgOldT"></p><div class="zg-act"><button type="button" class="zpill" id="zgOldUp"><span>להעלות אותן לחדר של העסק</span> ' + AR + '</button><button type="button" class="zlt" id="zgOldNo">לא להעלות. לשמור אותן בצד בטלפון הזה</button></div></div>' +
        '<div class="zg-step" data-s="no" hidden><p class="zg-say" id="zgNoT"></p><div class="zg-act"><button type="button" class="zpill" id="zgNoOut"><span>להיכנס עם משתמש אחר</span> ' + AR + '</button><button type="button" class="zlt" id="zgRetry" hidden>לנסות שוב</button></div></div>' +
        '<form class="zg-step" data-s="setup" id="zgSet" novalidate hidden><p class="zg-say">הגדרה ראשונה של המערכת: המשתמש של זיו, שנכנס לכל החדרים של כל העסקים. עושים את זה פעם אחת בלבד.</p>' +
        '<label class="zfld">שם<input id="zgSn" value="זיו" required></label><label class="zfld">שם משתמש<input id="zgSu" value="זיו" autocapitalize="off" spellcheck="false" required></label>' +
        '<label class="zfld">סיסמה (לפחות 10 תווים)<input id="zgSp" type="password" autocomplete="new-password" required></label><label class="zfld">שוב את הסיסמה<input id="zgSp2" type="password" autocomplete="new-password" required></label>' +
        '<div class="zg-act"><button class="zpill" type="submit" id="zgSgo"><span>ליצור את המשתמש של זיו</span> ' + AR + '</button></div><p class="zg-err" id="zgSe" role="alert" hidden></p></form>' +
        '</div><div class="zslotw"><div class="zslot" id="zgSlot"></div><i class="zshadow" aria-hidden="true"></i></div></div>' +
        '<div class="zg-bot"><span class="zrule">כל משתמש רואה רק את מה שמותר לו.</span><span class="zby">מבית <b>עולם</b></span></div>';
      document.body.appendChild(gate);
      var g0 = gate; requestAnimationFrame(function () { g0.classList.add('zgo'); });
      loadOrb().then(function (o) { if (o && gate) { o.hide(false); o.setSlot($('#zgSlot'), true); o.assemble(0); trail && trail.show(true); } });
      $('#zgEye').addEventListener('click', function () { var p = $('#zgP'), on = p.type === 'password'; p.type = on ? 'text' : 'password'; this.setAttribute('aria-pressed', on ? 'true' : 'false'); this.textContent = on ? 'הסתרה' : 'הצגה'; });
      $('#zgP').addEventListener('input', function () { var n = this.value.length; if (orb) { for (var i = typed; i < n; i++) orb.pulse(); for (var j = n; j < typed; j++) orb.unpulse(); } typed = n; gerr(''); });
      $('#zgU').addEventListener('input', function () { gerr(''); });
      $('#zgForgot').addEventListener('click', function () { gerr('מי שמנהל את החדר אצלכם נותן סיסמה חדשה מתוך החדר, בכפתור ״משתמשים״.', true); });
      $('#zgForm').addEventListener('submit', function (e) { e.preventDefault(); signIn(); });
      $('#zgNoOut').addEventListener('click', function () { SYS().signOutOnly(); });
      $('#zgRetry').addEventListener('click', function () { SYS().retry(); });
      $('#zgSet').addEventListener('submit', function (e) { e.preventDefault(); setup(); });
    },
    step: function (s, text, retry) {
      if (!gate) return;
      $$('.zg-step', gate).forEach(function (x) { x.hidden = x.getAttribute('data-s') !== s; });
      gate.setAttribute('data-step', s);
      if (s === 'wait') $('#zgWait').textContent = text || '';
      if (s === 'no') { $('#zgNoT').textContent = text || ''; $('#zgRetry').hidden = !retry; $('#zgNoOut').hidden = !!retry && !SYS().me; }
      if (s === 'in') { busy(false); try { var lu = localStorage.getItem(BQ + 'zs_user'); if (lu && !$('#zgU').value) $('#zgU').value = lu; } catch (e) {} if (!('ontouchstart' in window)) setTimeout(function () { var u = $('#zgU'); if (u) (u.value ? $('#zgP') : u).focus(); }, 400); }
    },
    ask: function (n) {
      return new Promise(function (res) {
        G.step('old'); $('#zgOldT').textContent = 'בטלפון הזה יש ' + (n === 1 ? 'הצעה אחת' : n + ' הצעות') + ' מלפני שהחדר עבר לענן. להעלות אותן לחדר של העסק, כדי שיופיעו בכל טלפון ומחשב?';
        $('#zgOldUp').onclick = function () { res(true); }; $('#zgOldNo').onclick = function () { res(false); };
      });
    },
    /* the way in: the sphere bursts, light fills the screen, and the room is there when it clears */
    close: function (m, boot) {
      return new Promise(function (res) {
        var g = gate; gate = null;
        function reveal() { boot(); document.documentElement.classList.remove('zs-gated'); if (g) g.remove(); res(); }
        var f = $('#zflash');
        if (orb && !still && f && f.animate) {
          var c = orb.center(); f.style.setProperty('--fx', c.x + 'px'); f.style.setProperty('--fy', c.y + 'px');
          g.classList.add('out');
          f.animate([{ opacity: 0 }, { opacity: 0, offset: 0.4 }, { opacity: 1, offset: 0.82 }, { opacity: 1 }], { duration: 1150, fill: 'forwards', easing: 'ease-in' });
          try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
          orb.burst().then(function () { reveal(); f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: 'forwards', easing: 'ease-out' }); });
        } else reveal();
      });
    }
  };
  function gerr(t, soft) { var p = $('#zgErr'); if (!p) return; p.textContent = t || ''; p.hidden = !t; p.classList.toggle('soft', !!soft); }
  function busy(on) { var b = $('#zgGo'); if (!b) return; b.disabled = on; b.firstChild.textContent = on ? 'נכנסים…' : 'להיכנס'; }
  function nope(t, focusEl) {
    gerr(t); var f = $('#zgForm'); f.classList.remove('znudge'); void f.offsetWidth; f.classList.add('znudge');
    if (orb) { orb.shake(); orb.clearGlaze(); } typed = 0;
    if (focusEl) { if (focusEl.id === 'zgP') focusEl.select(); focusEl.focus(); }
  }
  function signIn() {
    var u = $('#zgU').value, p = $('#zgP').value, name = SYS().normName(u);
    if (!name) return nope('כותבים את שם המשתמש שקיבלתם.', $('#zgU'));
    if (!p) return nope('כותבים את הסיסמה.', $('#zgP'));
    gerr(''); busy(true);
    SYS().signIn(u, p).then(function () { try { localStorage.setItem(BQ + 'zs_user', name); } catch (e) {} }, function (e) {
      busy(false); var c = e && e.code;
      if (c === 'no-user') nope('אין בחדר הזה משתמש בשם ״' + name + '״. בודקים את האיות ומנסים שוב.', $('#zgU'));
      else if (c === 'wrong') nope('הסיסמה לא נכונה. מנסים שוב, ובודקים שהמקלדת בשפה הנכונה.', $('#zgP'));
      else if (c === 'many') nope('היו יותר מדי ניסיונות. מחכים כמה דקות ומנסים שוב.');
      else if (c === 'net') nope('אין חיבור לאינטרנט. בכניסה צריך אינטרנט, ואחר כך החדר עובד גם בלעדיו.');
      else nope('הכניסה לא הצליחה. מנסים שוב בעוד רגע.');
    });
  }
  function setup() {
    var name = $('#zgSn').value.trim(), user = $('#zgSu').value.trim(), p1 = $('#zgSp').value, p2 = $('#zgSp2').value, E = $('#zgSe'), go = $('#zgSgo');
    function bad(t) { E.textContent = t; E.hidden = false; }
    if (!name || !user) return bad('כותבים שם ושם משתמש.');
    if (p1.length < 10) return bad('הסיסמה קצרה מדי: לפחות 10 תווים, כי היא פותחת את כל החדרים.');
    if (p1 !== p2) return bad('שתי הסיסמאות לא זהות.');
    E.hidden = true; go.disabled = true;
    SYS().setupAdmin(name, user, p1).then(function () { history.replaceState(null, '', location.pathname + location.search); location.reload(); }, function (e) { go.disabled = false; bad(e.code === 'done' ? 'המערכת כבר הוגדרה. נכנסים עם המשתמש של זיו.' : e.code === 'net' ? 'אין חיבור לאינטרנט.' : 'זה לא הצליח. מנסים שוב בעוד רגע.' + (e.raw ? ' (' + e.raw.replace(/^Firebase(Error)?:?\s*/i, '').replace(/^auth\//, '') + ')' : '')); });
  }

  /* ---------- inside: the header ---------- */
  function header() {
    if ($('#zhd')) return;
    var biz = esc(Z.biz || ''), nav = navHtml('znav');
    var h = el('header', { id: 'zhd', class: 'zhd' });
    h.innerHTML = '<a class="zlogo" href="#" data-go="home"><i class="zmark" aria-hidden="true"></i>חדר הבעלים</a><i class="zvb" aria-hidden="true"></i><span class="zbiz">' + biz + '</span><span class="zsp"></span>' + nav + '<span class="zsp"></span>' +
      '<a class="zhome" href="#" data-go="home">הבית</a>' + '<a class="zpill" href="#" data-go="new"><span>הצעה חדשה</span> ' + AR + '</a>' +
      '<button type="button" class="zu" id="zuBtn" aria-haspopup="dialog" aria-label="החשבון של ' + esc(me.name || '') + '"><span>' + esc((me.name || Z.biz || '?').trim().charAt(0)) + '</span>' + (me.open ? '' : '<i class="zu-dot ok" id="zuDot"></i>') + '</button>';
    document.body.appendChild(h);
    h.addEventListener('click', function (e) { var a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); go(a.getAttribute('data-go')); } });
    $('#zuBtn').addEventListener('click', sheetMe);
    window.addEventListener('hashchange', function () { setTimeout(mark, 30); });
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.bsnav,[href="#behind"],#bsBack,#bsBack2')) { document.documentElement.classList.remove('zs-home'); setTimeout(mark, 60); } }, true);
    addEventListener('scroll', dark, { passive: true });
  }
  function dark() { var hd = $('#zhd'); if (!hd) return; var on = document.documentElement.classList.contains('zs-home') && $$('#zhome .zk').some(function (b) { var r = b.getBoundingClientRect(); return r.top < 44 && r.bottom > 44; }); hd.classList.toggle('dark', on); }
  function current() { if (document.documentElement.classList.contains('zs-home')) return 'home'; if (A && A.inBehind && A.inBehind()) { var t = ''; try { t = localStorage.getItem(BQ + 'vq_tab') || 'board'; } catch (e) {} return t; } return 'new'; }
  function mark() { view = current(); $$('#zhd [data-go], .zmnav [data-go]').forEach(function (a) { if (a.getAttribute('data-go') === view && !a.classList.contains('zpill') && !a.classList.contains('zlogo') && !a.classList.contains('zhome')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); dark(); if (view !== 'home') { headSet(view, view !== headV); headV = view; } else headV = ''; }
  function dock(atHome, jump) {
    if (!orb) return; orb.hide(false); orb.setSlot($(atHome ? '#zhSlot' : '#zpSlot'), !!jump);
    if (atHome || jump) orb.assemble(last ? last.f : 0);
    if (trail) trail.show(!!atHome);
  }
  function go(v) {
    var root = document.documentElement;
    if (ZT.close) ZT.close();
    if (me.role === 'seller' && v !== 'home') v = 'new';
    if (v === 'home' && $('#zhome')) { root.classList.add('zs-home'); window.scrollTo(0, 0); draw(true); dock(true); }
    else {
      root.classList.remove('zs-home');
      if (v === 'new') { if (A && A.inBehind && A.inBehind() && location.hash === '#behind') location.hash = ''; }
      else { if (A && A.setTab) A.setTab(v); if (location.hash !== '#behind') location.hash = '#behind'; else if (A && A.render) A.render(); }
      window.scrollTo(0, 0); dock(false);
    }
    setTimeout(mark, 40);
  }

  /* ---------- inside: the head of each page, the ticket, and small truths ---------- */
  function headLine(v) {
    var c = A ? calc() : null; if (!c) return HEAD[v][1];
    if (v === 'board') return c.goal > 0 ? (c.left > 0 ? 'נסגרו ' + Math.round(c.f * 100) + '% מיעד החודש.' : 'היעד של החודש הושג.') : 'מה נסגר, מה בדרך, וכמה נשאר עד היעד.';
    if (v === 'grow') return c.vis.length ? many(c.vis.length, 'ביקור אחד באולם היום.', 'שני ביקורים באולם היום.', 'ביקורים באולם היום.') : 'ביקורים, שכנים מהבניין ובעלי מקצוע.';
    if (v === 'back') return c.due.length ? many(c.due.length, 'לקוח אחד מחכה לתזכורת היום.', 'שני לקוחות מחכים לתזכורת היום.', 'לקוחות מחכים לתזכורת היום.') : 'אף אחד לא מחכה לתזכורת היום.';
    if (v === 'all') { var n = A.h().length; return n ? many(n, 'הצעה אחת עד היום.', 'שתי הצעות עד היום.', 'הצעות עד היום.') : 'ההצעה הראשונה תופיע כאן.'; }
    return HEAD[v][1];
  }
  function phead() {
    var m = $('#main'); if ($('#zph') || !m) return;
    var p = el('div', { id: 'zph' });
    p.innerHTML = (views().length > 2 ? navHtml('zmnav') : '') + '<h1 class="zH"><span class="zln"><span id="zpA"></span></span><span class="zln g"><span id="zpB"></span></span></h1><div class="zslotw"><div class="zslot" id="zpSlot"></div><i class="zshadow" aria-hidden="true"></i></div>';
    m.parentNode.insertBefore(p, m);
    p.addEventListener('click', function (e) { var a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); go(a.getAttribute('data-go')); } });
  }
  function headSet(v, replay) {
    var p = $('#zph'); if (!p || !HEAD[v]) return;
    $('#zpA').textContent = HEAD[v][0]; $('#zpB').textContent = headLine(v);
    if (replay && !still) { p.classList.remove('zgo'); void p.offsetWidth; }
    requestAnimationFrame(function () { p.classList.add('zgo'); });
    var cur = p.querySelector('.zmnav [aria-current]'), nav = cur && cur.parentNode; if (nav && nav.scrollWidth > nav.clientWidth) nav.scrollLeft += cur.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - cur.offsetWidth) / 2;
  }
  /* on a computer the quote in the making stays in view: whose it is, how much, and the one button */
  function ticket() {
    var f = $('#f'), main = $('#main'); if (!f || !main || $('#zaside')) return;
    var as = el('aside', { id: 'zaside', 'class': 'zaside' });
    as.innerHTML = '<div class="ztk" id="ztk"><p class="ztk-k">ההצעה של</p><p class="ztk-f e" id="ztkF">משפחה חדשה</p><p class="ztk-n num"><span id="ztkN">0</span><i>₪</i></p><ul class="ztk-l" id="ztkL"></ul>' +
      '<button type="button" class="zpill inv" id="ztkGo"><span>צור את הסרט האישי</span> ' + AR + '</button><p class="ztk-e" id="ztkE" role="alert" hidden></p></div>';
    main.appendChild(as);
    var out = $('#out'), hi = $('#hist'), hs = hi && hi.closest('section'); if (out) as.insertBefore(out, as.firstChild); if (hs) as.appendChild(hs);
    var go0 = $('#go'), say = $('#gosay'), tot = $('#tot');
    function val(n) { var e = f.elements[n]; return e ? String(e.value || '').trim() : ''; }
    function li(k, v) { return '<li><span>' + k + '</span><b>' + v + '</b></li>'; }
    function num(t) { return parseFloat(String(t || '').replace(/[^\d.]/g, '')) || 0; }
    function up() {
      var fam = val('fam'), F = $('#ztkF'); F.textContent = fam ? 'משפחת ' + fam : 'משפחה חדשה'; F.classList.toggle('e', !fam);
      var ov = $('#totover'); $('#ztkN').textContent = Math.round(num(ov && ov.value) || num(tot && tot.textContent)).toLocaleString('en-US');
      var rows = $$('#rows .row').length, hsOn = $('#hsOn'), hsP = $('#hsP'), gift = val('gift'), ph = val('phone');
      $('#ztkL').innerHTML = li('טלפון', ph ? '<span class="num">' + esc(ph) + '</span>' : 'עוד אין') + li('שורות בהצעה', rows || 'עוד אין') + li('מתנה', gift ? esc(gift) : 'בלי') + li('לחיצת יד', hsOn && hsOn.checked ? 'עד ' + (hsP ? hsP.value : '') + '%' : 'כבויה');
      var b = $('#ztkGo'); if (go0) { b.disabled = go0.disabled; b.firstChild.textContent = go0.textContent; }
      var E = $('#ztkE'), t = say && !say.hidden ? say.textContent : ''; E.textContent = t; E.hidden = !t;
    }
    var tm = 0, later = function () { clearTimeout(tm); tm = setTimeout(up, 40); };
    f.addEventListener('input', later); f.addEventListener('change', later);
    if ('MutationObserver' in window) { var mo = new MutationObserver(later); [tot, $('#rows'), say, go0].forEach(function (e) { if (e) mo.observe(e, { childList: true, characterData: true, subtree: true, attributes: true }); }); }
    $('#ztkGo').addEventListener('click', function () { if (f.requestSubmit) f.requestSubmit(go0 || undefined); else if (go0) go0.click(); later(); });
    up();
  }
  /* with one memory for the whole business, nothing is "only on this phone" any more */
  function fixCopy() {
    var seller = me.role === 'seller', hi = $('#hist'), sec = hi && hi.closest('section');
    if (sec) { var t = sec.querySelector('h2'), p = sec.querySelector('p.hint'); if (t) t.textContent = seller ? 'ההצעות שלי' : 'נשלחו לאחרונה'; if (p) p.textContent = seller ? 'מה שקרה עם כל הצעה מסמנים הבעלים.' : 'מה שקרה עם כל הצעה מסמנים ב״כל ההצעות״.'; }
    var bk = $('#bkSave'), g = bk && bk.closest('.gl'); if (g) { var gh = g.querySelector('h3'), gp = g.querySelector('p.hint'); if (gh) gh.textContent = 'קובץ גיבוי'; if (gp) gp.textContent = 'הכול נשמר בענן של העסק ומופיע בכל טלפון ומחשב. מי שרוצה, שומר גם קובץ עם כל ההצעות וההגדרות.'; }
    var vd = $('#vdict'); if (vd) { var sm = vd.querySelector('summary'), vp = vd.querySelector('.hint'); if (sm && sm.firstChild && sm.firstChild.nodeType === 3) sm.firstChild.nodeValue = 'המילון של החדר '; if (vp) vp.textContent = vp.textContent.replace(/\s*נשמר רק בטלפון הזה\.?/, ''); }
  }
  /* who made each quote: a small name on every line, for the owners */
  function tag(q) {
    if (q.querySelector('.zby')) return; var d = q.querySelector('[data-id]'), m = q.querySelector('.m'); if (!d || !m) return;
    var st = SYS().state, rec = (st.items.vq_hist || {})[String(d.getAttribute('data-id'))], by = rec && rec.by, n = by && (NAMES[by] || (st.names || {})[by] || (me.sid === by ? me.name : '')); if (!n) return;
    var c = el('span', { 'class': 'chip zby' }); c.textContent = 'מאת ' + first(n); m.appendChild(c);
  }
  function tagAll() { $$('#allq .q, #backIn .q, #afterIn .q, #wbIn .q').forEach(tag); }
  function names() {
    if (me.role === 'seller' || me.open || !SYS().users) return;
    SYS().users.list().then(function (ms) { ms.forEach(function (m) { if (m.sid) NAMES[m.sid] = m.name; }); tagAll(); }, function () {});
    if (!('MutationObserver' in window)) return;
    var tm = 0, mo = new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(tagAll, 30); });
    ['#allq', '#backIn', '#afterIn', '#wbIn'].forEach(function (k) { var e = $(k); if (e) mo.observe(e, { childList: true }); });
  }

  /* ---------- inside: the home ---------- */
  function calc() {
    var h = A.h(), S0 = A.since('m'), won = h.filter(function (x) { return A.st(x) === 'won' && (x.sa || x.ts || 0) >= S0; }), by = {}, brought = 0, wonSum = 0;
    won.forEach(function (x) {
      var a = A.amt(x) || 0, o = A.origin(x), k = o === 'pro' || o === 'bld' || o === 'friend' || o === 'invite' ? o : x.nn > 0 ? 'nudge' : x.wb ? 'back' : '';
      wonSum += a; if (!k) return; brought += a; (by[k] = by[k] || { k: k, n: 0, a: 0 }); by[k].n++; by[k].a += a;
    });
    var goal = 0; try { goal = parseFloat(String(localStorage.getItem(BQ + 'vq_goal') || '').replace(/[^\d.]/g, '')) || 0; } catch (e) {}
    var d0 = new Date(); d0.setHours(0, 0, 0, 0); var eom = new Date(d0.getFullYear(), d0.getMonth() + 1, 0).getDate() - d0.getDate();
    var opened = []; try { var seenF = {}; JSON.parse(localStorage.getItem(BQ + 'opened') || '[]').slice().reverse().forEach(function (x) { if (x && x.fam && !seenF[x.fam] && opened.length < 3) { seenF[x.fam] = 1; opened.push(x); } }); } catch (e) {}
    var vis = []; try { vis = A.vis().filter(function (v) { return v.st === 'set' && v.t >= d0.getTime() && v.t < d0.getTime() + 864e5; }).sort(function (a, b) { return a.t - b.t; }); } catch (e) {}
    var due = h.filter(A.due);
    return { wonSum: wonSum, wonN: won.length, brought: brought, broughtN: Object.keys(by).reduce(function (s, k) { return s + by[k].n; }, 0), src: Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.a - a.a; }),
      goal: goal, f: goal > 0 ? Math.min(1, wonSum / goal) : 0, left: Math.max(0, goal - wonSum), days: eom, opened: opened, due: due, vis: vis,
      openL: h.filter(function (x) { return A.st(x) === 'open'; }).sort(function (a, b) { return (A.amt(b) || 0) - (A.amt(a) || 0); }),
      sent: h.filter(function (x) { return (x.ts || 0) >= S0; }).length, open: h.filter(function (x) { return A.st(x) === 'open'; }).length };
  }
  function rowsOpened(c) { return c.opened.length ? c.opened.map(function (x) { return '<div class="zrow"><span class="zt"><b>משפחת ' + esc(x.fam) + '</b><small>' + since(x.t) + '</small></span><a class="zlk" href="#" data-open="1">לראות ' + AR + '</a></div>'; }).join('') : '<p class="zempty">כשמשפחה פותחת את ההצעה שלה, היא מופיעה כאן.</p>'; }
  function rowsDue(c) { return c.due.length ? c.due.slice(0, 3).map(function (x) { return '<div class="zrow"><span class="zt"><b>משפחת ' + esc(x.fam) + '</b><small>' + nis(A.amt(x)) + (x.ts ? ', קיבלו הצעה ' + A.ago(x.ts) : '') + '</small></span><a class="zlk" href="#" data-go="back">לטפל ' + AR + '</a></div>'; }).join('') + (c.due.length > 3 ? '<p class="zempty">ועוד ' + (c.due.length - 3) + ' מחכים.</p>' : '') : '<p class="zempty">אף אחד לא מחכה לתזכורת היום.</p>'; }
  function rowsVis(c) { return c.vis.length ? c.vis.slice(0, 4).map(function (v) { return '<div class="zrow"><span class="zt"><b>' + esc(A.fam(v)) + '</b><small>ביקור באולם</small></span><span class="zhr num">' + esc(A.hm(v.t)) + '</span></div>'; }).join('') : '<p class="zempty">אין ביקורים שנקבעו להיום.</p>'; }
  function rowsMine(c) { return c.openL.length ? c.openL.slice(0, 4).map(function (x) { return '<div class="zrow"><span class="zt"><b>משפחת ' + esc(x.fam) + '</b><small>' + (x.ts ? 'קיבלו הצעה ' + A.ago(x.ts) : '') + (A.due(x) ? ' · מחכים לתזכורת היום' : '') + '</small></span><span class="zhr num">' + Math.round(A.amt(x) || 0).toLocaleString('en-US') + ' ₪</span></div>'; }).join('') + (c.openL.length > 4 ? '<p class="zempty">ועוד ' + (c.openL.length - 4) + ' פתוחות.</p>' : '') : '<p class="zempty">אין הצעות פתוחות כרגע.</p>'; }
  function openSay(n) { return n === 1 ? 'אחת פתוחה ומחכה לתשובה.' : (n === 2 ? 'שתיים' : n) + ' פתוחות ומחכות לתשובה.'; }
  function sentSay(n, mine) { var m = mine ? 'ממך ' : ''; return n === 1 ? 'יצאה ' + m + 'החודש <b>הצעה אחת</b>' : 'יצאו ' + m + 'החודש <b>' + (n === 2 ? 'שתי הצעות' : n + ' הצעות') + '</b>'; }
  function home() {
    if ($('#zhome')) return;
    var seller = me.role === 'seller', biz = esc(Z.biz || ''), d = new Date(), mon = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'][d.getMonth()] + ' ' + d.getFullYear();
    var H = el('div', { id: 'zhome' });
    H.innerHTML =
      '<section class="zhero"><div class="ztxt">' +
      (views().length > 2 ? navHtml('zmnav') : '') +
      '<span class="ztags zup"><span class="ztag">' + mon + '</span>' + (SYS().demo ? '<span class="ztag zdemo">נתוני דוגמה</span>' : '') + '</span>' +
      '<h1 class="zH"><span class="zln"><span>' + greet() + (first(me.name) ? ', ' + esc(first(me.name)) : '') + '.</span></span><span class="zln g"><span id="zhLabel"></span></span></h1>' +
      '<p class="zbig num zup" style="--dl:.3s"><span id="zhNum">0</span><i>₪</i></p>' +
      '<p class="zsm zup" style="--dl:.42s" id="zhSay"></p><ul class="zsrc zup" style="--dl:.54s" id="zhSrc"></ul></div>' +
      '<div class="zslotw"><div class="zslot" id="zhSlot"></div><i class="zshadow" aria-hidden="true"></i><p class="zmeter zup" style="--dl:.8s" id="zhMeter"></p></div></section>' +
      '<section class="zband zk"><h2 class="zH"><span class="zln"><span>מה קורה עכשיו.</span></span><span class="zln g"><span id="zhNow"></span></span></h2>' +
      '<div class="zcols' + (seller ? ' two' : '') + '"><div class="zcol"><h3>פתחו את ההצעה <em class="num" id="zhN1"></em></h3><div id="zhC1"></div></div><div class="zcol"><h3>' + (seller ? 'ההצעות הפתוחות שלי' : 'מחכים לתזכורת היום') + ' <em class="num" id="zhN2"></em></h3><div id="zhC2"></div></div>' + (seller ? '' : '<div class="zcol"><h3>ביקורים באולם היום <em class="num" id="zhN3"></em></h3><div id="zhC3"></div></div>') + '</div></section>' +
      '<footer class="zft zk"><div class="zft-top"><h2 class="zH">יש לקוח באולם?<br><span class="g">הצעה חדשה, והסרט שלו מוכן בדקה.</span></h2><a class="zpill inv" href="#" data-go="new"><span>הצעה חדשה</span> ' + AR + '</a></div>' +
      '<div class="zgiant" aria-hidden="true">' + biz + '</div><div class="zft-bot"><span>חדר הבעלים של ' + biz + '</span><span>מבית <b>עולם</b></span></div></footer>';
    document.body.appendChild(H);
    H.addEventListener('click', function (e) {
      var a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); go(a.getAttribute('data-go')); return; }
      if (e.target.closest('[data-open]')) { e.preventDefault(); go('new'); setTimeout(function () { var b = $('#ntfBtn'); if (b) { if (b.getAttribute('aria-expanded') !== 'true') b.click(); b.scrollIntoView({ block: 'center' }); } }, 120); }
      if (e.target.closest('[data-goal]')) { e.preventDefault(); go('board'); }
    });
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) x.target.classList.add('zgo'); }); }, { threshold: 0.2 }) : null;
    $$('.zk', H).forEach(function (b) { if (io) io.observe(b); else b.classList.add('zgo'); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { $('.zhero', H).classList.add('zgo'); }); });
  }
  function count(elm, to) {
    if (shown === to) return; var from = shown < 0 ? 0 : shown; shown = to;
    if (still || !elm.animate) { elm.textContent = to.toLocaleString('en-US'); return; }
    var t0 = performance.now(), ms = Math.min(1900, 500 + Math.abs(to - from) / 40);
    (function tick(now) { var k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 4); elm.textContent = Math.round(from + (to - from) * e).toLocaleString('en-US'); if (k < 1 && shown === to) requestAnimationFrame(tick); })(t0);
  }
  function draw(fresh) {
    if (!A || !$('#zhome')) return;
    var seller = me.role === 'seller', c = calc(), was = last;
    if (seller) c.f = c.sent ? Math.min(1, c.wonN / c.sent) : 0;
    last = c;
    var showB = !seller && c.brought > 0;
    $('#zhLabel').textContent = seller ? (c.wonSum ? 'החודש סגרת' : 'החודש עוד מחכה לעסקה הראשונה שלך') : showB ? 'החודש החדר הביא לכם' : c.wonSum ? 'החודש נסגרו דרך החדר' : 'החודש עוד מחכה לעסקה הראשונה';
    if (fresh) shown = -1; count($('#zhNum'), Math.round(showB ? c.brought : c.wonSum));
    $('#zhSay').innerHTML = seller ? (c.sent ? sentSay(c.sent, true) + (c.wonN ? (c.wonN === 1 ? ', ואחת נסגרה' : ', ו־' + c.wonN + ' נסגרו') : '') + '. ' + (c.open ? openSay(c.open) : '') : 'ההצעה הראשונה שלך החודש תופיע כאן.')
      : showB ? '<b>' + deals(c.broughtN) + '</b> שנסגרו בזכות החדר, מתוך ' + nis(c.wonSum) + ' שנסגרו החודש.'
      : c.wonSum ? '<b>' + deals(c.wonN) + '</b> נסגרו החודש. כשעסקה תגיע דרך תזכורת, שכן או בעל מקצוע, היא תיספר כאן.'
      : c.sent ? sentSay(c.sent) + '. ' + (c.open ? openSay(c.open) : '') : 'עוד לא יצאו הצעות החודש.';
    $('#zhSrc').innerHTML = seller ? '' : c.src.map(function (s) { var K = KIND[s.k]; return '<li><i class="zsw" style="background:' + K[1] + '"></i><span class="znm">' + K[0] + '<small>' + deals(s.n) + '</small></span><span class="zam">' + nis(s.a) + '</span></li>'; }).join('');
    $('#zhSrc').hidden = seller || !c.src.length;
    $('#zhMeter').innerHTML = seller ? (c.sent ? '<b class="num">' + Math.round(c.f * 100) + '%</b><span>מההצעות שלך החודש נסגרו</span>' : '<span>הכדור מתמלא בצבע ככל שהצעות נסגרות</span>')
      : c.goal > 0 ? '<b class="num">' + Math.round(c.f * 100) + '%</b><span>מיעד החודש כבר נסגרו</span><small>' + (c.left > 0 ? 'נשארו ' + nis(c.left) + ', ועוד ' + many(c.days, 'יום אחד', 'יומיים', 'ימים') : 'היעד של החודש הושג') + '</small>'
      : '<span>הכדור מתמלא בצבע ככל שמתקרבים ליעד</span><a class="zlt" href="#" data-goal="1">לקבוע יעד לחודש</a>';
    var todo = (c.opened.length ? 1 : 0) + (c.due.length ? 1 : 0) + (c.vis.length ? 1 : 0), dueSay = many(c.due.length, 'לקוח אחד מחכה', 'שני לקוחות מחכים', 'לקוחות מחכים') + ' לתזכורת.';
    $('#zhNow').textContent = seller ? (c.due.length ? dueSay : c.open ? 'ההצעות הפתוחות שלך, מהגדולה לקטנה.' : 'שקט כרגע. זמן טוב להצעה חדשה.')
      : todo ? (c.due.length ? dueSay : c.vis.length ? many(c.vis.length, 'ביקור אחד', 'שני ביקורים', 'ביקורים') + ' באולם היום.' : 'מישהו פתח את ההצעה שלו.') : 'שקט כרגע. זמן טוב להצעה חדשה.';
    var td = !seller && A.td ? A.td() : null; if (td && td.n) $('#zhNow').innerHTML = '<a class="ztd" href="#" data-go="today">היום אפשר לסגור\u00a0' + nis(td.sum) + '\u00a0' + (td.n === 1 ? 'בשיחה אחת' : td.n === 2 ? 'בשתי שיחות' : 'ב־' + td.n + ' שיחות') + '. למי להתקשר קודם?</a>';
    $('#zhC1').innerHTML = rowsOpened(c); $('#zhC2').innerHTML = seller ? rowsMine(c) : rowsDue(c); var c3 = $('#zhC3'), n3 = $('#zhN3'); if (c3) c3.innerHTML = rowsVis(c);
    $('#zhN1').textContent = c.opened.length || ''; $('#zhN2').textContent = (seller ? c.openL.length : c.due.length) || ''; if (n3) n3.textContent = c.vis.length || '';
    var dn = $('#zhDue'); if (dn) { dn.textContent = c.due.length; dn.hidden = !c.due.length; }
    if (orb && was && Math.abs(was.f - c.f) > 0.001) orb.setProgress(c.f, true);
    if (!seller) { var ym = new Date(); SYS().saveStats({ ym: ym.getFullYear() + '-' + (ym.getMonth() + 1), sent: c.sent, open: c.open, won: c.wonN, wonAmt: Math.round(c.wonSum), brought: Math.round(c.brought), goal: c.goal }); }
  }

  /* ---------- sheets: the account, the users, every business ---------- */
  function sheet(id, title, html) {
    var old = $('#' + id); if (old) old.remove();
    var d = el('div', { id: id, class: 'zs-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': title });
    d.innerHTML = '<div class="zs-back" data-x="1"></div><div class="zs-panel"><div class="zs-head"><h2>' + esc(title) + '</h2><button type="button" class="zs-x" data-x="1" aria-label="סגירה">✕</button></div><div class="zs-body">' + html + '</div></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) { if (e.target.getAttribute('data-x')) close(); });
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    var back = document.activeElement;
    function close() { document.removeEventListener('keydown', onKey); d.remove(); if (back && back.focus) back.focus(); }
    setTimeout(function () { var f = d.querySelector('.zs-body button, .zs-body input'); if (f) f.focus(); }, 30);
    return { el: d, close: close };
  }
  function coin(name) { return '<span class="zs-av">' + esc((name || '?').trim().charAt(0)) + '</span>'; }
  function sheetMe() {
    var can = me.role !== 'seller';
    if (me.open) {
      var so = sheet('zsMe', 'החדר', '<p class="zs-small">חדר פתוח: כל טלפון ומחשב שומר את ההצעות שלו.</p>' + ('speechSynthesis' in window ? '<button type="button" class="zs-btn" id="zsVoice">הקול של החדר</button>' : ''));
      var vo = $('#zsVoice'); if (vo) vo.addEventListener('click', function () { so.close(); sheetVoice(); });
      return;
    }
    var s = sheet('zsMe', 'החשבון שלי',
      '<div class="zs-who">' + coin(me.name) + '<div><b>' + esc(me.name || '') + '</b><small>' + esc(ROLE[me.role] || '') + (me.user ? ', ' + esc(me.user) : '') + '</small></div></div>' +
      '<p class="zs-line" id="zsLine"></p>' +
      (can ? '<button type="button" class="zs-btn" id="zsUsers">משתמשים</button>' : '') + (me.role === 'admin' ? '<button type="button" class="zs-btn" id="zsBiz">כל העסקים</button>' : '') +
      ('speechSynthesis' in window ? '<button type="button" class="zs-btn" id="zsVoice">הקול של החדר</button>' : '') + '<button type="button" class="zs-btn" id="zsPw">להחליף סיסמה</button><button type="button" class="zs-btn ghost" id="zsOut">לצאת מהחדר</button>' +
      '<p class="zs-small">יציאה מוחקת את ההצעות מהטלפון הזה בלבד. בענן הכול נשאר.</p>');
    status(stNow);
    if (can) $('#zsUsers').addEventListener('click', function () { s.close(); sheetUsers(); });
    if (me.role === 'admin') $('#zsBiz').addEventListener('click', function () { s.close(); sheetBiz(); });
    $('#zsPw').addEventListener('click', function () { s.close(); sheetPw(); });
    var vb = $('#zsVoice'); if (vb) vb.addEventListener('click', function () { s.close(); sheetVoice(); });
    $('#zsOut').addEventListener('click', function () { var b = this; if (SYS().state.pending && !b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'יש שינויים שעוד לא עלו לענן. לצאת בכל זאת'; return; } b.disabled = true; b.textContent = 'יוצאים…'; SYS().signOut(); });
  }
  /* the room's voice: every Hebrew voice this device has, free. Natural ones (Edge on a computer: Hila, Avri) first */
  /* talking with the business: a small black button on every page opens a panel; the panel closes, and nothing stays on the pages */
  var ZT = {}, MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-6a3.5 3.5 0 0 0-7 0v6A3.5 3.5 0 0 0 12 15Z" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M8.5 21.5h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  function talkPanel() {
    var t = $('#talk'); if (!t || me.role === 'seller' || $('#ztp')) return;
    var bg = el('div', { id: 'ztbg' }), p = el('section', { id: 'ztp', role: 'dialog', 'aria-label': 'לדבר עם העסק', 'aria-modal': 'true' }), b = el('button', { type: 'button', 'class': 'ztb', id: 'ztb', 'aria-label': 'לדבר עם העסק' }, MIC);
    p.innerHTML = '<div class="ztp-h"><b>לדבר עם העסק</b><button type="button" class="ztp-x" aria-label="לסגור">×</button></div>';
    p.appendChild(t); document.body.appendChild(bg); document.body.appendChild(p); document.body.appendChild(b);
    var root = document.documentElement, back = null;
    function open() { back = document.activeElement; root.classList.add('zt-open'); var m = $('#tkMic'); if (m && !m.classList.contains('on')) m.click(); }
    function close() { if (!root.classList.contains('zt-open')) return; root.classList.remove('zt-open'); var m = $('#tkMic'); if (m && m.classList.contains('on')) m.click(); var o = $('#tkOut'); if (o) { o.hidden = true; o.innerHTML = ''; } try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} if (back && back.focus) try { back.focus({ preventScroll: true }); } catch (e) {} }
    b.addEventListener('click', open);
    bg.addEventListener('click', close); p.querySelector('.ztp-x').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('hashchange', close);
    if ('MutationObserver' in window) new MutationObserver(function () { var m = $('#tkMic'); b.classList.toggle('on', !!(m && m.classList.contains('on'))); }).observe($('#tkMic'), { attributes: true, attributeFilter: ['class'] });
    ZT.close = close;
    /* on a phone the button steps aside while reading down the page, so it never sits on a name or a sum; it comes back when scrolling up, at the top and at the bottom */
    var lastY = window.scrollY, tick = 0;
    window.addEventListener('scroll', function () {
      if (tick) return; tick = requestAnimationFrame(function () { tick = 0;
        var y = window.scrollY, d = y - lastY, end = y + window.innerHeight >= document.documentElement.scrollHeight - 60;
        if (y < 80 || end || d < -6) b.classList.remove('away'); else if (d > 6) b.classList.add('away');
        if (Math.abs(d) > 6 || y < 80 || end) lastY = y; });
    }, { passive: true });
  }
  function sheetVoice() {
    var syn = window.speechSynthesis, key = BQ + 'zs_voice';
    var s = sheet('zsVoiceS', 'הקול של החדר', '<p class="zs-small">כל הקולות בעברית שיש במכשיר הזה, בחינם. נוגעים כדי לשמוע, ובוחרים. הבחירה נשמרת במכשיר הזה.</p><div class="zs-list" id="zsVl"></div><p class="zs-small" id="zsVh"></p>');
    var say = 'שלום, אני הקול של החדר. החודש נסגרו מאה שמונים ושישה אלף שקל, ושלושה לקוחות מחכים לתזכורת.';
    function nice(n) { var t = String(n || ''), nat = /natural/i.test(t); t = t.replace(/^(Microsoft|Google|Samsung)\s+/i, '').replace(/\s*[-–]\s*Hebrew.*$/i, '').replace(/\(.*?\)/g, '').replace(/\s+Online/i, '').trim(); return (t || 'קול') + (nat ? ' · טבעי' : ''); }
    function score(v) { var n = v.name || ''; return (/natural|neural|online|premium|enhanced|wavenet/i.test(n) ? 4 : 0) + (/google/i.test(n) ? 2 : 0) + (v.localService ? 0 : 1); }
    function play(v) { try { syn.cancel(); } catch (e) {} setTimeout(function () { try { var u = new SpeechSynthesisUtterance(say); u.lang = 'he-IL'; u.voice = v; u.rate = 0.96; syn.speak(u); } catch (e) {} }, 120); }
    function draw() {
      var vs = (syn.getVoices() || []).filter(function (v) { return /^(he|iw)([-_]|$)/i.test(v.lang || ''); }).sort(function (a, b) { return score(b) - score(a); });
      var cur = ''; try { cur = localStorage.getItem(key) || ''; } catch (e) {}
      if (!cur && vs[0]) cur = vs[0].voiceURI;
      var L = $('#zsVl'); if (!L) return;
      L.innerHTML = vs.length ? vs.map(function (v, i) { var on = v.voiceURI === cur; return '<div class="zs-m zs-v"><span class="zs-vn"><b>' + esc(nice(v.name)) + '</b><small>' + (on ? 'הקול של החדר' : score(v) >= 4 ? 'קול טבעי' : 'קול רגיל') + '</small></span><span class="zs-va"><button type="button" class="zs-mini" data-play="' + i + '">לשמוע</button>' + (on ? '' : '<button type="button" class="zs-mini dark" data-pick="' + i + '">לבחור</button>') + '</span></div>'; }).join('') : '<p class="zs-small">במכשיר הזה אין עדיין קול בעברית.</p>';
      $('#zsVh').textContent = vs.some(function (v) { return score(v) >= 4; }) ? '' : 'רוצים קול טבעי יותר? במחשב, בדפדפן Edge של מיקרוסופט יש בחינם את הקולות הטבעיים הילה ואברי. בטלפון אנדרואיד: הגדרות, ״המרת טקסט לדיבור״, מנוע של Google, ושם לבחור קול עברי אחר.';
      L.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; var v = vs[+(b.getAttribute('data-play') || b.getAttribute('data-pick'))]; if (!v) return;
        if (b.hasAttribute('data-play')) play(v); else { try { localStorage.setItem(key, v.voiceURI); } catch (x) {} play(v); draw(); } };
    }
    draw(); try { syn.addEventListener('voiceschanged', draw); } catch (e) {}
  }
  function sheetPw() {
    var s = sheet('zsPwS', 'להחליף סיסמה', '<form id="zsPwF" class="zs-form"><label>הסיסמה הנוכחית<input type="password" id="zsPo" autocomplete="current-password" required></label><label>סיסמה חדשה (לפחות 6 תווים)<input type="password" id="zsPn" autocomplete="new-password" minlength="6" required></label><button class="zs-btn solid" type="submit">לשמור את הסיסמה החדשה</button><p class="zs-err" id="zsPwE" role="alert" hidden></p></form>');
    $('#zsPwF').addEventListener('submit', function (e) {
      e.preventDefault(); var o = $('#zsPo').value, n = $('#zsPn').value, E = $('#zsPwE');
      if (n.length < 6) { E.textContent = 'הסיסמה החדשה קצרה מדי: לפחות 6 תווים.'; E.hidden = false; return; }
      SYS().changePassword(o, n).then(function () { s.close(); toast('הסיסמה הוחלפה. בפעם הבאה נכנסים עם החדשה.'); }, function (er) { E.textContent = er.code === 'wrong' ? 'הסיסמה הנוכחית לא נכונה.' : er.code === 'weak' ? 'הסיסמה החדשה חלשה מדי.' : 'ההחלפה לא הצליחה. מנסים שוב.'; E.hidden = false; });
    });
  }
  function intl(p) { var d = String(p || '').replace(/\D/g, ''); if (d.indexOf('972') === 0) return d; if (d.charAt(0) === '0') d = d.slice(1); return '972' + d; }
  /* what each person did this month, from the quotes this phone holds */
  function perPerson() {
    var out = {}; if (!A) return out; var S0 = A.since('m'), items = SYS().state.items.vq_hist || {};
    A.h().forEach(function (x) { var rec = items[String(x.id)], s = rec && rec.by; if (!s) return; var o = out[s] = out[s] || { n: 0, w: 0 }; if ((x.ts || 0) >= S0) o.n++; if (A.st(x) === 'won' && (x.sa || x.ts || 0) >= S0) o.w += A.amt(x) || 0; });
    return out;
  }
  function sheetUsers() {
    sheet('zsUsersS', 'משתמשים',
      '<p class="zs-small">כל מי שעובד בחדר נכנס עם שם משתמש וסיסמה משלו. בעלים רואים הכול. אנשי מכירות מכינים הצעות ורואים רק את ההצעות שלהם, בלי הכסף ובלי מאחורי הקלעים.</p>' +
      '<div id="zsList" class="zs-list"><p class="zs-small">טוען…</p></div>' +
      '<details class="zs-add" id="zsAddBox"><summary>משתמש חדש</summary><form id="zsAddF" class="zs-form" novalidate>' +
      '<label>שם (איך יופיע בחדר)<input id="zsAn" maxlength="30" required placeholder="דני כהן"></label><label>שם משתמש לכניסה<input id="zsAu" maxlength="20" autocapitalize="off" spellcheck="false" required placeholder="דני"></label>' +
      '<label>תפקיד<select id="zsAr"><option value="seller">מכירות</option><option value="owner">בעלים</option></select></label><label>סיסמה<input id="zsAp" maxlength="40" autocapitalize="off" spellcheck="false" required></label>' +
      '<label>וואטסאפ (לא חובה, כדי לשלוח לו את הפרטים)<input id="zsAw" inputmode="tel" placeholder="05X-XXXXXXX"></label>' +
      '<button class="zs-btn solid" type="submit" id="zsAgo">ליצור משתמש</button><p class="zs-err" id="zsAe" role="alert" hidden></p></form></details><div id="zsMade" hidden></div>');
    var U = SYS().users, members = [];
    $('#zsAp').value = U.suggest();
    $('#zsAn').addEventListener('input', function () { var u = $('#zsAu'); if (!u.dataset.t) u.value = first(this.value); });
    $('#zsAu').addEventListener('input', function () { this.dataset.t = '1'; });
    function draw() {
      U.list().then(function (ms) {
        members = ms; var L = $('#zsList'), P = perPerson(); if (!L) return;
        L.innerHTML = ms.length ? ms.map(function (m) {
          var self = m.uid === me.uid, p = P[m.sid];
          return '<div class="zs-m' + (m.active ? '' : ' off') + '">' + coin(m.name) + '<div class="zs-mt"><b>' + esc(m.name) + (self ? ' (אני)' : '') + '</b><small>' + esc(ROLE[m.role] || '') + ', ' + esc(m.user || '') + (m.active ? '' : ', אין גישה') + '</small>' +
            (p ? '<small class="zs-mo">החודש: ' + many(p.n, 'הצעה אחת', 'שתי הצעות', 'הצעות') + (p.w ? ', נסגרו ' + nis(p.w) : '') + '</small>' : '') + '</div>' +
            (self ? '' : '<div class="zs-ma"><button type="button" class="zs-mini" data-pw="' + esc(m.uid) + '">סיסמה חדשה</button><button type="button" class="zs-mini" data-on="' + esc(m.uid) + '">' + (m.active ? 'לחסום' : 'להחזיר') + '</button></div>') + '</div>';
        }).join('') : '<p class="zs-small">עוד אין משתמשים בחדר. מוסיפים את הבעלים הראשונים כאן למטה.</p>';
      }, function () { var L = $('#zsList'); if (L) L.innerHTML = '<p class="zs-err">לא הצלחנו להביא את רשימת המשתמשים.</p>'; });
    }
    draw();
    $('#zsList').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var uid = b.getAttribute('data-pw') || b.getAttribute('data-on'), m = members.filter(function (x) { return x.uid === uid; })[0]; if (!m) return;
      if (b.hasAttribute('data-on')) {
        if (m.active && m.role === 'owner' && members.filter(function (x) { return x.role === 'owner' && x.active; }).length < 2 && me.role !== 'admin') { toast('אי אפשר לחסום את הבעלים האחרונים של החדר.'); return; }
        b.disabled = true;
        U.setActive(m, !m.active).then(function () { toast(m.active ? m.name + ' כבר לא יכול להיכנס לחדר.' : m.name + ' יכול להיכנס שוב.'); draw(); }, function () { b.disabled = false; toast('זה לא הצליח. מנסים שוב.'); });
      } else {
        var row = b.closest('.zs-m'), old = row.querySelector('.zs-conf'); if (old) { old.remove(); return; }
        var np = U.suggest(), c = el('div', { class: 'zs-conf' }, '<p>סיסמה חדשה ל' + esc(m.name) + ': <span class="zs-cred">' + esc(np) + '</span></p><button type="button" class="zs-mini go">לתת את הסיסמה הזו</button><button type="button" class="zs-mini">ביטול</button>');
        row.appendChild(c); var bs = c.querySelectorAll('button');
        bs[0].addEventListener('click', function () { c.remove(); U.reissue(m, np).then(function () { made(m.name, m.user, np, m.phone, true); draw(); }, function () { toast('זה לא הצליח. מנסים שוב בעוד רגע.'); }); });
        bs[1].addEventListener('click', function () { c.remove(); });
      }
    });
    $('#zsAddF').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#zsAn').value.trim(), user = SYS().normName($('#zsAu').value), role = $('#zsAr').value, pass = $('#zsAp').value, phone = $('#zsAw').value.trim(), E = $('#zsAe'), gob = $('#zsAgo');
      function bad(t, f) { E.textContent = t; E.hidden = false; if (f) $(f).focus(); }
      if (!name) return bad('כותבים שם.', '#zsAn');
      if (!user) return bad('כותבים שם משתמש.', '#zsAu');
      if (pass.length < 6) return bad('הסיסמה קצרה מדי: לפחות 6 תווים.', '#zsAp');
      E.hidden = true; gob.disabled = true; gob.textContent = 'יוצרים…';
      U.create({ name: name, user: user, role: role, pass: pass, phone: phone }, members).then(function () {
        gob.disabled = false; gob.textContent = 'ליצור משתמש'; $('#zsAddF').reset(); $('#zsAu').dataset.t = ''; $('#zsAp').value = U.suggest(); $('#zsAddBox').open = false; made(name, user, pass, phone, false); draw();
      }, function (er) { gob.disabled = false; gob.textContent = 'ליצור משתמש'; bad(er.code === 'taken' ? 'שם המשתמש ״' + user + '״ כבר תפוס. בוחרים שם אחר, למשל עם האות הראשונה של שם המשפחה.' : 'זה לא הצליח. מנסים שוב בעוד רגע.', '#zsAu'); });
    });
    /* the entry ticket: shown once, sent once */
    function made(name, user, pass, phone, again) {
      var box = $('#zsMade'); if (!box) return;
      var room = location.href.split('#')[0];
      var msg = 'שלום ' + first(name) + ', ' + (again ? 'הנה הסיסמה החדשה שלך' : 'פתחנו לך משתמש') + ' בחדר הבעלים של ' + (Z.biz || '') + '.\n' + room + '\nשם משתמש: ' + user + '\nסיסמה: ' + pass + '\nאחרי הכניסה אפשר להחליף סיסמה בעיגול שלמעלה.';
      box.innerHTML = '<div class="zs-made"><b>' + (again ? 'סיסמה חדשה ל' : 'נוצר משתמש ל') + esc(name) + '</b><p>שם משתמש <span class="zs-cred">' + esc(user) + '</span></p><p>סיסמה <span class="zs-cred">' + esc(pass) + '</span></p>' +
        '<p class="zs-small">הסיסמה מוצגת עכשיו בלבד. שולחים אותה עכשיו, או רושמים אותה.</p><a class="zs-btn wa" target="_blank" rel="noopener" href="https://wa.me/' + (phone ? intl(phone) : '') + '?text=' + encodeURIComponent(msg) + '">לשלוח בוואטסאפ</a><button type="button" class="zs-btn ghost" id="zsCopy">להעתיק את הפרטים</button></div>';
      box.hidden = false;
      $('#zsCopy').addEventListener('click', function () { var b = this; try { navigator.clipboard.writeText(msg).then(function () { b.textContent = 'הועתק'; }); } catch (e) {} });
      box.scrollIntoView({ block: 'nearest' });
    }
  }
  /* Ziv's view: every business that has the system, what its month looks like, and who went quiet */
  function sheetBiz() {
    sheet('zsBizS', 'כל העסקים', '<div id="zsBizL" class="zs-list"><p class="zs-small">טוען…</p></div>');
    SYS().businesses().then(function (bs) {
      var L = $('#zsBizL'); if (!L) return; var ym = new Date(), key = ym.getFullYear() + '-' + (ym.getMonth() + 1), tot = 0;
      bs.sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
      L.innerHTML = (bs.length ? '' : '<p class="zs-small">עוד אין עסקים במערכת.</p>') + bs.map(function (b) {
        var st = b.stats && b.stats.ym === key ? b.stats : null, quiet = b.t ? Math.floor((Date.now() - b.t) / 864e5) : -1; if (st) tot += st.wonAmt || 0;
        return '<div class="zs-m">' + coin(b.name) + '<div class="zs-mt"><b>' + esc(b.name || b.slug) + '</b><small>' + (b.t ? 'היו בחדר ' + since(b.t) + (b.seen ? ', ' + esc(b.seen) : '') : 'עוד לא נכנסו') + '</small>' +
          (st ? '<small class="zs-mo">החודש: ' + many(st.sent || 0, 'הצעה אחת', 'שתי הצעות', 'הצעות') + ', נסגרו ' + nis(st.wonAmt || 0) + (st.brought ? ', החדר הביא ' + nis(st.brought) : '') + '</small>' : '') +
          (quiet >= 7 ? '<small class="zs-warn">שקט כבר ' + quiet + ' ימים. שווה להתקשר.</small>' : '') + '</div>' +
          (b.room && b.slug !== SLUG ? '<div class="zs-ma"><a class="zs-mini" href="' + esc(b.room) + '">להיכנס לחדר</a></div>' : '') + '</div>';
      }).join('') + (bs.length > 1 ? '<p class="zs-small">בכל העסקים יחד נסגרו החודש ' + nis(tot) + '.</p>' : '');
    }, function () { var L = $('#zsBizL'); if (L) L.innerHTML = '<p class="zs-err">לא הצלחנו להביא את רשימת העסקים.</p>'; });
  }

  /* ---------- what the engine calls ---------- */
  window.ZUI = {
    gate: G, toast: toast, status: status,
    boot: function (ctx) {
      me = ctx.me; A = ctx.api; studio(); header(); fixCopy(); phead();
      talkPanel();
      if (A) { ticket(); home(); document.documentElement.classList.add('zs-home'); view = 'home'; draw(true); names(); }
      loadOrb().then(function (o) { if (o) dock(document.documentElement.classList.contains('zs-home'), true); });
      mark();
    },
    /* the room changed: on this phone, or on another one of the business */
    changed: function (remote) {
      if (!A) return;
      var a = document.activeElement, typing = remote && a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.closest && a.closest('#behind');
      if (typing) { a.addEventListener('blur', function once() { a.removeEventListener('blur', once); window.ZUI.changed(true); }); return; }
      try { if (remote) { A.sets && A.sets(); A.render && A.render(); } } catch (e) {}
      draw(false); var b = $('#zpB'); if (b && view !== 'home' && HEAD[view]) b.textContent = headLine(view);
    },
    remote: function (ev) {
      var x = ev.x || {}, fam = x.fam ? 'משפחת ' + x.fam : 'לקוח';
      if (ev.kind === 'new') toast((ev.who ? first(ev.who) + ' הכין הצעה ל' : 'הצעה חדשה ל') + fam + '.');
      else if (ev.kind === 'won') toast('נסגר עם ' + fam + (x.amt || x.total ? ', ' + Math.round(x.amt || x.total).toLocaleString('en-US') + ' ₪' : '') + '.');
    },
    plain: function () {}
  };
})();
