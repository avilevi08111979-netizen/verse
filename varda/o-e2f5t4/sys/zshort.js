/* Ziv's rule: every message leaves with a short link, and only with a short link.
   Every WhatsApp button on the page is watched. An address in its text that is not short yet is shortened
   (is.gd, then v.gd: free, no account, asked from inside a sealed frame), and the button is rewritten.
   Until the short address is ready, a tap does not send: it says so, and the next tap sends the short one.
   The room's own secret address is never handed to a shortener: short addresses can be guessed, a room's must not. */
(function () {
  if (window.ZShort) return;
  var KEY = 'zshort', MAP = {}, Q = {}, WA = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//, SHORT = /^https:\/\/(is|v)\.gd\/[A-Za-z0-9_]+$/, ROOM = /\/o-[a-z0-9]{6}(\/|$)/;
  try { MAP = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { MAP = {}; }
  function save() { try { var k = Object.keys(MAP); if (k.length > 400) k.slice(0, k.length - 400).forEach(function (x) { delete MAP[x]; }); localStorage.setItem(KEY, JSON.stringify(MAP)); } catch (e) {} }
  function clean(u) { return u.replace(/[.,;:!?)\]}״"']+$/, ''); }
  function longs(t) { var out = []; (String(t).match(/https?:\/\/[^\s<>"]+/g) || []).forEach(function (u) { u = clean(u); if (!SHORT.test(u) && !WA.test(u) && !ROOM.test(u) && out.indexOf(u) < 0) out.push(u); }); return out; }
  function one(svc, url) {
    return new Promise(function (res) {
      if (location.protocol === 'file:' || !document.body) { res(null); return; }
      var done = false, f = document.createElement('iframe'), tok = Math.random().toString(36).slice(2), ok = new RegExp('^https://' + svc.replace('.', '\\.') + '/[A-Za-z0-9_]{4,30}$');
      function fin(v) { if (done) return; done = true; window.removeEventListener('message', on); try { f.remove(); } catch (e) {} res(v); }
      function on(e) { if (e.source !== f.contentWindow) return; var d = e.data || {}; if (d.tok !== tok) return; var u = String(d.u || ''); fin(ok.test(u) ? u : null); }
      window.addEventListener('message', on); setTimeout(function () { fin(null); }, 7000);
      f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('aria-hidden', 'true'); f.setAttribute('tabindex', '-1');
      f.style.cssText = 'position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none';
      f.srcdoc = '<script>function cb(j){parent.postMessage({tok:"' + tok + '",u:j&&j.shorturl},"*")}<\/script><script src="https://' + svc + '/create.php?format=json&amp;callback=cb&amp;url=' + encodeURIComponent(url) + '" onerror="cb(null)"><\/script>';
      document.body.appendChild(f);
    });
  }
  function shorten(url) {
    if (SHORT.test(url) || ROOM.test(url)) return Promise.resolve(url);
    if (MAP[url]) return Promise.resolve(MAP[url]);
    if (Q[url]) return Q[url];
    Q[url] = one('is.gd', url).then(function (u) { return u || one('v.gd', url); })
      .then(function (u) { return u || new Promise(function (r) { setTimeout(r, 1500); }).then(function () { return one('is.gd', url); }); })
      .then(function (u) { delete Q[url]; if (u) { MAP[url] = u; save(); sweepSoon(); } return u; });
    return Q[url];
  }
  function textOf(h) { var m = h.match(/[?&]text=([^&#]*)/); if (!m) return null; try { return decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { return null; } }
  /* one button: the text with every long address swapped for its short one, or marked as waiting */
  function fix(a) {
    var h = a.getAttribute('href') || ''; if (!WA.test(h)) { a.removeAttribute('data-zlong'); return; }
    var t = textOf(h), L = t == null ? [] : longs(t), all = true;
    L.forEach(function (u) { if (MAP[u]) t = t.split(u).join(MAP[u]); else { all = false; shorten(u); } });
    if (!L.length) { a.removeAttribute('data-zlong'); return; }
    if (all) { var nh = h.replace(/([?&]text=)[^&#]*/, '$1' + encodeURIComponent(t)); if (nh !== h) a.setAttribute('href', nh); a.removeAttribute('data-zlong'); }
    else a.setAttribute('data-zlong', '1');
  }
  function sweep() { [].forEach.call(document.querySelectorAll('a[href^="https://wa.me/"],a[href^="https://api.whatsapp.com/"]'), fix); }
  var tm = 0; function sweepSoon() { clearTimeout(tm); tm = setTimeout(sweep, 40); }
  function note(t) {
    var n = document.getElementById('zshortNote');
    if (!n) { n = document.createElement('div'); n.id = 'zshortNote'; n.setAttribute('role', 'status');
      n.style.cssText = 'position:fixed;z-index:2147483000;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);max-width:min(92vw,440px);padding:14px 20px;border-radius:18px;background:#101820;color:#fff;font:400 15.5px/1.45 Heebo,Assistant,Arial,sans-serif;text-align:center;box-shadow:0 18px 40px -16px rgba(16,24,32,.7);direction:rtl';
      document.body.appendChild(n); }
    n.textContent = t; n.hidden = false; clearTimeout(n._t); n._t = setTimeout(function () { n.hidden = true; }, 3600);
  }
  /* a tap on a button whose short link is not ready yet does not send */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href^="https://wa.me/"],a[href^="https://api.whatsapp.com/"]'); if (!a) return;
    fix(a); if (!a.hasAttribute('data-zlong')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var t = textOf(a.getAttribute('href') || '') || '', L = longs(t).filter(function (u) { return !MAP[u]; });
    note('מכינים קישור מקוצר. עוד רגע לוחצים שוב.');
    Promise.all(L.map(shorten)).then(function (r) { if (r.some(function (u) { return !u; })) note('הקישור המקוצר עוד לא מוכן. בודקים את החיבור ולוחצים שוב.'); else note('הקישור המקוצר מוכן. לוחצים שוב לשליחה.'); });
  }, true);
  function start() { sweep(); if ('MutationObserver' in window) new MutationObserver(sweepSoon).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.ZShort = { shorten: shorten, sweep: sweep };
})();
