/* הדום · dome.js · v1
   One seat in the exact middle of a ball. A touch: light bursts out of the glass, the wind arrives, and a film goes up round you. */
'use strict';
(() => {
  const C = window.DOME, $ = s => document.querySelector(s), root = document.documentElement, cv = $('#dome'), T0 = window.DOME_TEST || null;
  const D = Math.PI / 180, PI = Math.PI, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, soft = t => (t = clamp(t, 0, 1), t * t * (3 - 2 * t)), out3 = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches;
  /* the picture of the hall was taken from this seat: 64 degrees high, looking 2 degrees up */
  const TY = Math.tan(32 * D), TX = TY * 16 / 9, PP = 2 * D;

  /* ---------- the seat ---------- */
  const S = { w: 1, h: 1, asp: 1, lx: 1, ly: 1, k: 1, rest: 0, yaw: 0, pitch: 0, vy: 0, vp: 0, held: false, last: -9, t: 0, dpr: 1, q: 1 };
  const LENS = { w: 1.10, t: 1.55, kw: 1, kt: .5, dw: 1, dt: .55, lw: 1.04, lt: .95, nw: 2.1, nt: 2.9, uw: 29, ut: 15 };   /* half of the look, up and down, on a lying and on a standing screen; how much of the hall is in it; how low the sides sit; where the film begins; how near the front row is; how far up you can look */
  function seat() {
    const w = innerWidth, h = innerHeight, a = w / h; S.asp = a; const u = soft((a - .5) / .8), y = lerp(LENS.t, LENS.w, u); S.lx = y * a; S.ly = y; S.k = lerp(LENS.kt, LENS.kw, u); S.low = lerp(LENS.dt, LENS.dw, u); S.near = lerp(LENS.nt, LENS.nw, u); S.lo = lerp(LENS.lt, LENS.lw, u);
    const was = S.rest; S.rest = PP - Math.atan(.95 * TY * S.k) + 2 * Math.atan(y / 2); S.hi = S.rest + lerp(LENS.ut, LENS.uw, u) * D; S.bot = S.rest - 24 * D; if (!S.held) S.pitch += S.rest - was;
    size();
  }
  function size() {
    const w = innerWidth, h = innerHeight, top = touch ? 2.1e6 : 2.6e6; let d = Math.min(devicePixelRatio || 1, 2); d = Math.min(d, Math.sqrt(top / (w * h))) * S.q; const W = Math.round(w * d), H = Math.round(h * d);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } S.w = W; S.h = H; S.dpr = d;
  }

  /* ---------- drawing ---------- */
  let gl, P, quad, tx = {}, fb = [], bare, lost = false;
  const film = { a: 16 / 9, on: 0, open: 0, ready: false, v: null, fresh: false };
  const L = { light: 0, wind: .12, spark: 0, beat: 0, lvl: 0, avg: .05, glow: [1, .80, .52] };
  function start() {
    gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!T0 }); if (!gl) return false;
    build(); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; }); cv.addEventListener('webglcontextrestored', () => { lost = false; build(); pictures(); }); return true;
  }
  function build() {
    const Z = window.DomeShaders; P = { dome: GLX.prog(gl, Z.V, Z.F, 'dome'), soft: GLX.prog(gl, Z.V, Z.SOFT, 'soft'), air: GLX.prog(gl, Z.PV, Z.PF, 'air') };
    quad = GLX.mesh(gl, [-1, -1, 0, 0, 0, 3, -1, 0, 0, 0, -1, 3, 0, 0, 0]); bare = gl.createVertexArray();
    tx = { hall: GLX.tex(gl, { px: [0, 0, 0, 0] }), ring: GLX.tex(gl, { px: [0, 0, 0, 255] }), crowd: GLX.tex(gl, { px: [0, 0, 0, 255] }), glass: GLX.tex(gl, { px: [0, 0, 0, 255] }), film: GLX.tex(gl, { px: [0, 0, 0, 255] }) };
    fb = [[128, 128], [64, 64], [480, 480]].map(([w, h], i) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, i ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (i) gl.generateMipmap(gl.TEXTURE_2D); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; }); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  const at = p => window.HallFresh ? HallFresh.at(p) : p;
  const pic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = at(src); });
  async function pictures() {
    const [h, g] = await Promise.all([pic(C.hall), pic(C.glass)]); let b = h; try { b = await createImageBitmap(h, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch (_) { }
    GLX.upload(gl, tx.hall, b, { alpha: true, straight: true }); GLX.upload(gl, tx.glass, g, { live: true }); root.dataset.hall = '1';
    const r = await pic(C.ring); let rb = r; try { rb = await createImageBitmap(r, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch (_) { } GLX.upload(gl, tx.ring, rb, { alpha: true, straight: true });
  }
  function take(src, w, h) { gl.bindTexture(gl.TEXTURE_2D, tx.film); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, src); } catch (_) { return; } film.a = w / h; film.w = w; film.h = h; film.ready = true; soften(); }
  function soften() {
    gl.disable(gl.BLEND); gl.useProgram(P.soft.p); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(P.soft.u.uTx, 0);
    fb.forEach((f, i) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f.f); gl.viewport(0, 0, f.w, f.h); gl.bindTexture(gl.TEXTURE_2D, i === 1 ? fb[0].t : tx.film); const s = [1 / 256, 1.5 / 128, 1 / 1920][i]; gl.uniform2f(P.soft.u.uD, s, s); quad.draw(gl.TRIANGLES); });
    for (const i of [1, 2]) { gl.bindTexture(gl.TEXTURE_2D, fb[i].t); gl.generateMipmap(gl.TEXTURE_2D); } gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  const m3 = new Float32Array(9);
  function draw() {
    if (lost || !P) return; const sy = calm || S.held ? 0 : 1, t = S.t;
    const yaw = S.yaw + sy * (.010 * Math.sin(t * .23) + .005 * Math.sin(t * .51 + 1)), pit = S.pitch + sy * (.006 * Math.sin(t * .31 + 2)), cy = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    m3.set([cy, 0, -s, -s * sp, cp, -cy * sp, s * cp, sp, cy * cp]);
    const kx = TX * S.k, ky = TY * S.k, fa = film.a; let fx = S.lx, fy = fx / fa; const lo = S.ly * S.lo, hi = S.ly * 1.0; if (2 * fy < lo + hi) { fy = (lo + hi) / 2; fx = fy * fa; } const mid = fy - lo;   /* the film stands behind the heads, and its top is over the ceiling */
    gl.viewport(0, 0, S.w, S.h); gl.disable(gl.BLEND); const u = P.dome.u; gl.useProgram(P.dome.p);
    [[tx.hall, u.uHall], [tx.glass, u.uGlass], [tx.film, u.uFilm], [fb[1].t, u.uSoft], [fb[2].t, u.uMid], [tx.ring, u.uRing], [tx.crowd, u.uCrowd]].forEach(([x, l], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(l, i); }); gl.activeTexture(gl.TEXTURE0);
    const de = Math.atan(-.6046 * ky) + PP, dc = [0, Math.sin(de), Math.cos(de)];
    gl.uniformMatrix3fv(u.uV, false, m3); gl.uniform2f(u.uL, S.lx, S.ly); gl.uniform2f(u.uPx, 1 / S.w, 1 / S.h); gl.uniform4f(u.uS, Math.sin(S.rest), Math.cos(S.rest), fx, fy); gl.uniform4f(u.uP, kx, ky, Math.sin(PP), Math.cos(PP)); gl.uniform1f(u.uA0, Math.atan(kx * .985));
    gl.uniform3fv(u.uDisc, dc); gl.uniform3fv(u.uGlow, L.glow); gl.uniform1f(u.uT, t); gl.uniform1f(u.uOpen, film.open); gl.uniform1f(u.uOn, film.on); gl.uniform1f(u.uLight, L.light); gl.uniform1f(u.uWind, L.wind); gl.uniform1f(u.uSpark, L.spark); gl.uniform1f(u.uTop, mid); gl.uniform3f(u.uLow, S.low, .54, .84); gl.uniform1f(u.uNear, S.near); gl.uniform1f(u.uK, S.k); gl.uniform2f(u.uRes, film.w || 2, film.h || 2); gl.uniform1f(u.uCalm, calm ? .25 : 1); gl.uniform1f(u.uJoy, crowd.a); gl.uniform1f(u.uMist, crowd.m);
    gl.uniform2f(u.uSway, (S.yaw * .05 + sy * .010 * Math.sin(t * .37)), 0); quad.draw(gl.TRIANGLES);
    if (L.wind > .02 && !calm) {
      const a = P.air.u, n = touch ? 230 : 420; gl.useProgram(P.air.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.uniformMatrix3fv(a.uW, false, m3); gl.uniform2f(a.uL, S.lx, S.ly); gl.uniform2f(a.uPx, 1 / S.w, 1 / S.h);
      gl.uniform3f(a.uC, 0, dc[1] * 42, dc[2] * 42); gl.uniform3fv(a.uGlow, L.glow); gl.uniform1f(a.uT, t); gl.uniform1f(a.uWind, L.wind); gl.uniform1f(a.uLight, L.light); gl.uniform1f(a.uR, 42 * .213 * kx); gl.uniform1f(a.uN, clamp(.16 + L.wind * 1.1 + L.light * .3, 0, 1)); gl.bindVertexArray(bare); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); gl.bindVertexArray(null); gl.disable(gl.BLEND);
    }
  }

  /* ---------- the crowd: a picture that breathes, and a film for the moment the wind hits ---------- */
  const crowd = { v: null, a: 0, m: 0, f: 0, on: false, t: -1, from: 0 };
  function cheer(from, bare) { crowd.bare = !!bare; if (calm || !C.wind) return; const v = crowd.v; if (!v || v.readyState < 2) return; try { v.currentTime = from || 0; } catch (_) { } const p = v.play(); if (p) p.catch(() => { crowd.on = false; }); crowd.on = true; crowd.t = -1; }
  function people(dt) {
    const v = crowd.v; if (!v) return; let to = 0; if (crowd.on) { if (v.currentTime !== crowd.t && v.readyState >= 2 && !v.seeking) { crowd.t = v.currentTime; gl.bindTexture(gl.TEXTURE_2D, tx.crowd); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, v); crowd.seen = true; } catch (_) { } } const x = v.currentTime; crowd.m = crowd.seen && !crowd.bare ? clamp((1.35 - x) / .25, 0, 1) : 0; crowd.f = crowd.seen && !crowd.bare ? clamp(x / .12, 0, 1) * clamp((4.3 - x) / 2.1, 0, 1) : 0; to = crowd.seen && x > 1.02 && x < v.duration - .34 ? 1 : 0; if (v.ended || (to === 0 && crowd.a < .01 && x > 1.2)) { crowd.on = false; crowd.seen = false; v.pause(); } }
    if (!crowd.on) crowd.f = crowd.m = 0; crowd.a += clamp(to - crowd.a, -dt / .30, dt / .16);
  }

  /* ---------- the films ---------- */
  const F = C.films, side = () => innerWidth >= innerHeight ? 'w' : 't'; let vt = -1, cur = 0, mode = 'dark', tOpen = 0, tShut = 0, muted = false, ac, an, wave, nextT = 0;
  const pool = {};
  function reel(i, s, same) {                               /* same: the player that a finger has already allowed to make sound goes on with the next film */
    const k = F[i].id + '_' + s; if (same && !pool[k]) { delete pool[same.dataset.k]; same.dataset.k = k; same.src = at(F[i][s]); same.load(); return pool[k] = same; } if (pool[k]) return pool[k]; const v = document.createElement('video'); v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = at(F[i][s]); v.muted = muted; v.dataset.k = k;
    v.addEventListener('ended', () => { if (film.v === v) shut(true); }); return pool[k] = v;
  }
  function listen(v) {
    if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { ac = new A({ latencyHint: 'playback' }); an = ac.createAnalyser(); an.fftSize = 512; an.smoothingTimeConstant = .55; an.connect(ac.destination); wave = new Uint8Array(an.frequencyBinCount); } catch (_) { ac = null; return; } }
    if (ac.state !== 'running') ac.resume(); if (!v._s) try { v._s = ac.createMediaElementSource(v); v._s.connect(an); } catch (_) { }
  }
  const stopAll = keep => { for (const k in pool) if (pool[k] !== keep) { pool[k].pause(); } };
  function open(i, on) {                                    /* inside a touch, or on: one film after another */
    cur = (i + F.length) % F.length; const v = reel(cur, side(), on && film.v); vt = -1; stopAll(v); listen(v); film.v = v; film.ready = false; film.on = 1; film.open = 0; try { v.currentTime = 0; } catch (_) { } v.muted = muted; const p = v.play(); if (p) p.catch(() => { v.muted = true; v.play().catch(() => { }); });
    mode = 'open'; tOpen = S.t; crowd.due = true; root.dataset.state = 'film'; mark(); ui(true); live('הסרט ' + F[cur].name + ' מתחיל'); S.last = -9;
  }
  function shut(next) { if (mode === 'dark' || mode === 'shut') return; if (next) { cheer(.95, true); shake([120, 40, 120, 40, 600]); } mode = 'shut'; tShut = S.t; nextT = next && F.length > 1 ? S.t + 3.4 : 0; ui(true); }
  function dark() { mode = 'dark'; film.open = 0; film.on = 0; stopAll(); film.v = null; root.dataset.state = 'dark'; mark(); }
  function turn() {                                         /* the phone was turned: the same moment, in the other cut */
    if (!film.v || mode === 'shut') return; const a = film.v, b = reel(cur, side()); if (a === b) return; const t = a.currentTime, was = a.paused; listen(b); b.muted = muted; const go = () => { b.removeEventListener('seeked', go); if (film.v !== a) return; film.v = b; if (!was) b.play().catch(() => { }); a.pause(); };
    b.addEventListener('seeked', go); const sk = () => { b.currentTime = Math.min(t + .15, (b.duration || 1e4) - .2); }; if (b.readyState >= 1) sk(); else b.addEventListener('loadedmetadata', sk, { once: true });
  }
  function frame() { const v = film.v; if (!v || v.readyState < 2) return; if (v.currentTime !== vt || !film.ready) { vt = v.currentTime; take(v, v.videoWidth, v.videoHeight); } }
  /* the seat: one deep blow when the light bursts, and a short knock on the strongest basses only */
  let bA = .3, bT = -9; const shake = p => { if (muted || calm || !navigator.vibrate) return; try { navigator.vibrate(p); } catch (_) { } };
  function level(dt) {
    let l = 0; if (an && film.v && !film.v.paused) { an.getByteFrequencyData(wave); for (let i = 1; i < 22; i++) l += wave[i]; l /= 21 * 255;
      const b = (wave[1] + wave[2]) / 510, up = b - bA; bA += up * (1 - Math.exp(-dt * (up > 0 ? 5 : 1.6))); if (mode === 'play' && up > .11 && b > .46 && S.t - bT > .40) { bT = S.t; shake(Math.round(70 + clamp((up - .11) * 620, 0, 130))); } } L.lvl += (l - L.lvl) * (1 - Math.exp(-dt * 14)); L.avg += (L.lvl - L.avg) * (1 - Math.exp(-dt * .7)); const hit = clamp((L.lvl - L.avg) * 4.5, 0, 1); L.beat = Math.max(L.beat * Math.exp(-dt * 3.2), hit);
  }
  function show(dt) {
    const e = S.t - tOpen; let li = 0, wi = .12, sp = 0;
    if (mode === 'dark') { sp = .82 + .22 * Math.sin(S.t * 1.5) + .06 * Math.sin(S.t * 5.3); li = .012; }
    else if (mode === 'open' || mode === 'play') {
      if (mode === 'open') { film.open = calm ? out3(e / .8) : clamp(Math.pow(clamp((e - .62) / 3.0, 0, 1), 1.2), 0, 1); if (!film.ready) { tOpen = Math.max(tOpen, S.t - .06); film.open = 0; } else if (crowd.due) { crowd.due = false; cheer(0); setTimeout(() => shake([50, 22, 90, 16, 1300]), 160); } if (film.open >= 1) mode = 'play'; }
      const b0 = .24, boom = e < b0 ? .10 * e / b0 : e < b0 + .30 ? .1 + .9 * soft((e - b0) / .30) : Math.exp(-(e - b0 - .30) * .60); li = 1.75 * boom * (1 - soft((e - 5) / 2.5)) + .10 * L.beat; wi = 1.15 * (e < b0 ? .1 : e < b0 + .4 ? soft((e - b0) / .4) : Math.exp(-(e - b0 - .4) * .42)) + .16 + .42 * L.beat; sp = Math.max(0, 1 - Math.max(0, e - .15) * 5);
    } else if (mode === 'shut') { const s = S.t - tShut; film.open = 1 - soft(s / 1.7); film.on = 1; if (film.v) film.v.volume = clamp(1 - s / 1.6, 0, 1); li = .9 * soft(s / 1.5) * Math.exp(-Math.max(0, s - 1.6) * 1.7); wi = .25; sp = soft((s - 1.5) / 1.2) * .8; if (s > 2.4 && !nextT) dark(); if (nextT && S.t > nextT) { nextT = 0; open(cur + 1, true); } }
    if (film.v && mode !== 'shut' && film.v.volume !== 1) film.v.volume = 1;
    const k = 1 - Math.exp(-dt * 16); L.light += (li - L.light) * k; L.wind += (wi - L.wind) * (1 - Math.exp(-dt * 6)); L.spark += (sp - L.spark) * (1 - Math.exp(-dt * 9));
  }

  /* ---------- the hand ---------- */
  const spring = (x, v, to, w, dt) => { const n = Math.max(1, Math.ceil(dt / .012)), h = dt / n; for (let i = 0; i < n; i++) { v += (-w * w * (x - to) - 2 * w * v) * h; x += v * h; } return [x, v]; };
  let ptr = null, moved = 0, downT = 0;
  function look(dt) {
    if (S.held) return; const home = S.t - S.last > (C.home || 4) && !document.querySelector('.sheet.on');
    if (home) { const y0 = Math.round(S.yaw / (2 * PI)) * 2 * PI;[S.yaw, S.vy] = spring(S.yaw, S.vy, y0, 1.9, dt);[S.pitch, S.vp] = spring(S.pitch, S.vp, S.rest, 1.9, dt); return; }
    const f = Math.exp(-dt * 2.6); S.yaw += S.vy * dt; S.pitch += S.vp * dt; S.vy *= f; S.vp *= f; if (S.pitch > S.hi || S.pitch < S.bot) [S.pitch, S.vp] = spring(S.pitch, S.vp, clamp(S.pitch, S.bot, S.hi), 9, dt);
  }
  const rad = () => 4 * Math.atan(S.ly / 2) / innerHeight;
  cv.addEventListener('pointerdown', e => { if (ptr !== null || e.button > 0) return; ptr = e.pointerId; try { cv.setPointerCapture(ptr); } catch (_) { } S.held = true; S.vy = S.vp = 0; moved = 0; downT = performance.now(); S.px = e.clientX; S.py = e.clientY; S.pt = e.timeStamp; });
  cv.addEventListener('pointermove', e => {
    if (e.pointerId !== ptr) return; const dx = e.clientX - S.px, dy = e.clientY - S.py, r = rad(), dt = Math.max(1, e.timeStamp - S.pt) / 1000; moved += Math.hypot(dx, dy); if (moved < 5) return; S.px = e.clientX; S.py = e.clientY; S.pt = e.timeStamp;
    const over = S.pitch > S.hi ? S.pitch - S.hi : S.pitch < S.bot ? S.bot - S.pitch : 0, g = 1 / (1 + over * 16), c = 1 / Math.max(.42, Math.cos(S.pitch)); S.yaw -= dx * r * c; S.pitch += dy * r * g; const a = 1 - Math.exp(-dt * 26); S.vy += (-dx * r * c / dt - S.vy) * a; S.vp += (dy * r * g / dt - S.vp) * a; S.vy = clamp(S.vy, -3.6, 3.6); S.vp = clamp(S.vp, -2.6, 2.6);
  });
  const lift = e => { if (e.pointerId !== ptr) return; ptr = null; S.held = false; S.last = S.t; if (performance.now() - (S.pt ? downT : 0) > 0 && e.timeStamp - S.pt > 90) S.vy = S.vp = 0; if (moved < 9 && performance.now() - downT < 420 && e.type === 'pointerup') tap(e); };
  cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
  function tap() { full(); if (mode === 'dark') return open(cur); if (root.dataset.ui === '1') ui(false); else ui(true); }

  /* ---------- the few buttons ---------- */
  const bM = $('#bMenu'), bB = $('#bBack'), bF = $('#bFull'), bS = $('#bSnd'), bP = $('#bPlay'), sheet = $('#sheet'), go = $('#go'); let uiT = 0, asked = false;
  const live = t => { $('#live').textContent = t; };
  function ui(on) { root.dataset.ui = on ? '1' : '0'; clearTimeout(uiT); if (on) uiT = setTimeout(() => { if (root.dataset.state === 'film' && !sheet.classList.contains('on') && !document.activeElement?.matches?.('.cn:focus-visible')) ui(false); }, 3200); }
  function mark() { bB.hidden = bP.hidden = root.dataset.state !== 'film'; document.querySelectorAll('.card').forEach((c, i) => c.setAttribute('aria-current', root.dataset.state === 'film' && i === cur ? 'true' : 'false')); play(); }
  function play() { const p = !film.v || film.v.paused; bP.classList.toggle('off', p); bP.setAttribute('aria-label', p ? 'המשך' : 'עצירה'); }
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement, canFs = !!(root.requestFullscreen || root.webkitRequestFullscreen);
  function full(force) { if (!canFs || (asked && !force) || T0) return; asked = true; try { const p = (root.requestFullscreen || root.webkitRequestFullscreen).call(root, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => { }); } catch (_) { } }
  function menu(on) { sheet.classList.toggle('on', on); sheet.inert = !on; bM.setAttribute('aria-expanded', on); if (on) { ui(true); setTimeout(() => sheet.querySelector('.card').focus({ preventScroll: true }), 60); } else { S.last = S.t; ui(true); } }
  const card = (f, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'card'; b.innerHTML = `<img alt="" src="${at(f.p)}" width="320" height="180"><span>${f.name}</span>`; b.onclick = () => { full(); menu(false); open(i); }; return b; }; F.forEach((f, i) => $('#films').append(card(f, i)));
  bM.onclick = () => { full(); menu(!sheet.classList.contains('on')); }; $('#shut').onclick = () => { menu(false); bM.focus({ preventScroll: true }); }; sheet.addEventListener('pointerdown', e => { if (e.target === sheet) menu(false); });
  bB.onclick = () => shut(false); go.onclick = () => { full(); open(cur); }; bP.onclick = () => { const v = film.v; if (!v) return; if (v.paused) { listen(v); v.play().catch(() => { }); } else v.pause(); ui(true); setTimeout(play, 30); };
  bS.onclick = () => { muted = !muted; for (const k in pool) pool[k].muted = muted; bS.classList.toggle('off', muted); bS.setAttribute('aria-label', muted ? 'להפעיל צליל' : 'להשתיק'); ui(true); };
  if (canFs) { bF.hidden = false; bF.onclick = () => { if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else full(true); ui(true); }; const ch = () => bF.classList.toggle('on', !!fsEl()); document.addEventListener('fullscreenchange', ch); document.addEventListener('webkitfullscreenchange', ch); }
  addEventListener('keydown', e => {
    const k = e.key, b = e.target.closest?.('button'); if (k === 'Escape') { if (sheet.classList.contains('on')) menu(false); else if (root.dataset.state === 'film' && !fsEl()) shut(false); return; } if (sheet.classList.contains('on')) return;
    if ((k === ' ' || k === 'Enter') && !b) { e.preventDefault(); if (mode === 'dark') { full(); open(cur); } else bP.click(); } else if (/^Arrow/.test(k)) { e.preventDefault(); const s = 7 * D; if (k === 'ArrowLeft') S.vy -= s * 5; if (k === 'ArrowRight') S.vy += s * 5; if (k === 'ArrowUp') S.vp += s * 4; if (k === 'ArrowDown') S.vp -= s * 4; S.last = S.t; } else if (k === 'm' || k === 'M' || k === 'צ') bS.click(); else if (k === 'f' || k === 'F' || k === 'כ') bF.click();
  });
  addEventListener('mousemove', () => { if (root.dataset.state === 'film' && root.dataset.ui !== '1') ui(true); }, { passive: true });
  let held = null; document.addEventListener('visibilitychange', () => { if (document.hidden) { shake(0); held = film.v && !film.v.paused ? film.v : null; if (held) held.pause(); } else if (held) { held.play().catch(() => { }); held = null; } });
  let sd = side(); addEventListener('resize', () => { seat(); const n = side(); if (n !== sd) { sd = n; turn(); if (mode === 'dark') reel(cur, sd); } });

  /* ---------- the heart ---------- */
  let then = 0, slow = 0, good = 0;
  function beat(now) {
    requestAnimationFrame(beat); if (document.hidden) { then = 0; return; } const dt = then ? Math.min(.05, (now - then) / 1000) : .016, raw = then ? now - then : 16; then = now; S.t += dt;
    level(dt); show(dt); people(dt); look(dt); if (mode !== 'dark') frame(); draw();
    /* a phone that finds it hard gets fewer points, never fewer pictures */
    if (raw > 24 && raw < 200) slow++; else if (raw < 19) good++; if (slow + good > 90) { if (slow > 34 && S.q > .55) { S.q *= .88; size(); } else if (slow < 3 && S.q < 1) { S.q = Math.min(1, S.q * 1.05); size(); } slow = good = 0; }
  }
  if (!start()) { root.dataset.flat = '1'; const v = reel(0, side()); v.controls = true; v.className = 'flat'; document.body.append(v); return; }
  seat(); S.pitch = S.rest; root.dataset.state = 'dark'; mark(); ui(true);
  pictures().then(() => { root.dataset.ready = '1'; });
  if (T0) { window.DOME_API = { S, L, film, crowd, LENS, page: i => { gl.bindTexture(gl.TEXTURE_2D, tx.crowd); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, i); crowd.a = 1; }, draw, seat, take, show, set: (o) => { Object.assign(S, o.S || {}); Object.assign(L, o.L || {}); Object.assign(film, o.film || {}); if (o.mode) { mode = o.mode; } root.dataset.state = o.mode && o.mode !== 'dark' ? 'film' : 'dark'; mark(); }, gl: () => gl }; return; }
  if (C.wind && !calm) { const v = crowd.v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = at(C.wind); v.load(); }
  reel(0, side()); requestAnimationFrame(beat); window.DOME_API = { S, L, film, crowd, cheer, open, shut, get mode() { return mode; }, get ms() { return S.q; } };
})();
