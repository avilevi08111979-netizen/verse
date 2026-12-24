/* עולם המראות · hall12 · fresh.js · v1
   A phone remembers pages and films. Two promises: every picture, film and sound is asked for by the mark of its own content, so an old film can never be
   dressed on a new hall; and a page that is not the newest one replaces itself before anybody goes in. */
'use strict';
window.HallFresh = (() => {
  const V = window.HALL_V || {}, root = document.documentElement, mine = root.dataset.v || '';
  /* the address of a picture, a film or a sound, with its mark */
  const at = p => { if (typeof p !== 'string') return p; const q = p.replace(/\?v=.*$/, ''); return V[q] ? q + '?v=' + V[q] : p; };
  const done = new Set(), walk = o => { if (!o || typeof o !== 'object' || done.has(o)) return; done.add(o); for (const k of Object.keys(o)) { const x = o[k]; if (typeof x === 'string') { const y = at(x); if (y !== x) o[k] = y; } else walk(x); } };
  walk(window.HALL); walk(window.HALL_BIZ);
  /* is this the newest page? asked at the entrance, and again when someone comes back to a tab that was left alone for ten minutes */
  const LONG = 6e5; let asked = 0, away = 0;
  async function ask(back) {
    if (!mine || !/^http/.test(location.protocol)) return; asked = Date.now();
    try {
      const r = await fetch('v.txt?' + asked.toString(36), { cache: 'no-store', credentials: 'omit' }), v = r.ok ? (await r.text()).trim() : '';
      if (!/^[0-9a-f]{8}$/.test(v) || v === mine) return;
      if (!back && root.dataset.state !== 'entry') return;                                          /* whoever is inside already is left in peace */
      if ([...document.querySelectorAll('.letter input,.letter textarea')].some(x => x.value)) return;   /* and so is a letter that is being written */
      const k = (sessionStorage.getItem('hall12.v') || '').split(' '); if (k[0] === v && Date.now() - k[1] < 6e4) return;       /* never round in a circle */
      sessionStorage.setItem('hall12.v', v + ' ' + Date.now()); const u = new URL(location.href); u.searchParams.set('v', v); location.replace(u.href);
    } catch (_) { }
  }
  try { const u = new URL(location.href); if (u.searchParams.has('v')) { u.searchParams.delete('v'); history.replaceState(history.state, '', u.href); } } catch (_) { }
  ask();
  document.addEventListener('visibilitychange', () => { if (document.hidden) away = Date.now(); else if (away && Date.now() - away > LONG) ask(true); });
  addEventListener('pageshow', e => { if (e.persisted && Date.now() - asked > LONG) ask(true); });
  return { at, ask, mine };
})();
