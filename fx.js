'use strict';
/* Cursor ball, lightning, click blasts, screen shake, warp and OVERLOAD.
   Tune the feel here: */
const FEEL = { shake: 26, bolts: 9, reach: 330, warp: 90, overloadMs: 2600 };

const cv = $('#fx'), cx = cv.getContext('2d'), fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const bgEl = $('#bg'), hudEl = $('#hud'), meter = $('#meter'), flashEl = $('#flash');
const wMap = $('#wMap'), wR = $('#wR'), wB = $('#wB');
let W, H, mx = innerWidth / 2, my = innerHeight / 2, bx = mx, by = my, seen = false, speed = 0;
let heat = 0, trauma = 0, warp = 0, warpOK = innerWidth > 860, slow = 0, storm = 0, cool = 0, charge = 0, downAt = 0;
let lastFlash = 0, flashV = 0, dark = 0, prevOn = null, arcs = [], bits = [], rings = [], trail = [], scars = [], tick = 0, fps = 60, shown = 0;
const rnd = (a, b) => a + Math.random() * (b - a);

function size() { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cx.setTransform(d, 0, 0, d, 0, 0); }
addEventListener('resize', size); size();

/* never more than two flashes a second, for photosensitive visitors */
function flash(v) { const n = performance.now(); if (!opt.flash || !opt.motion || n - lastFlash < 500) return; lastFlash = n; flashV = v; dark = 1; }

/* jagged path between two points, with forks */
function jag(x1, y1, x2, y2, rough = .22) {
  let p = [[x1, y1], [x2, y2]], d = Math.hypot(x2 - x1, y2 - y1) * rough;
  while (d > 5 && p.length < 40) { const q = [p[0]]; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, o = rnd(-d, d); q.push([(a[0] + b[0]) / 2 - (b[1] - a[1]) / l * o, (a[1] + b[1]) / 2 + (b[0] - a[0]) / l * o], b); } p = q; d *= .52; }
  return p;
}
function arc(x1, y1, x2, y2, w, life, col, fork = 0) {
  const p = jag(x1, y1, x2, y2); arcs.push({ p, w, l: life, t: life, col });
  for (let i = 0; i < fork; i++) { const s = p[rnd(p.length * .25, p.length * .8) | 0], a = Math.atan2(y2 - y1, x2 - x1) + rnd(-1, 1), r = rnd(40, 130); arcs.push({ p: jag(s[0], s[1], s[0] + Math.cos(a) * r, s[1] + Math.sin(a) * r), w: w * .55, l: life * .8, t: life * .8, col }); }
}
function spark(x, y, n, v) { for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), s = rnd(.2, 1) * v; bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - v * .2, l: rnd(.3, .9), c: ['#c6ff2e', '#ffffff', '#ff2f92'][i % 3] }); } if (bits.length > 320) bits.splice(0, bits.length - 320); }

/* the click: bolts everywhere, shockwave, flash, shake, warp */
function blast(x, y, power = 1) {
  if (!opt.motion) return;
  trauma = Math.min(1, trauma + .8 * power); warp = Math.min(1.4, warp + .75 * power); heat += 11 * power;
  { const paths = [], n = 6 + power * 3 | 0; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd(-.3, .3), r = rnd(40, 120) * power, p = jag(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, .16); paths.push(p); const m = p[p.length >> 1], b = a + rnd(-1.1, 1.1); paths.push(jag(m[0], m[1], m[0] + Math.cos(b) * r * .4, m[1] + Math.sin(b) * r * .4, .16)); } scars.push({ paths, l: 1, r: 16 * power, x, y }); if (scars.length > 7) scars.shift(); }
  rings.push({ x, y, r: 8, l: 1, v: 900 * power }); spark(x, y, 26 * power | 0, 620 * Math.sqrt(power)); zap(power);
  if (opt.flash) {
    const n = Math.round(FEEL.bolts * power), off = rnd(0, 6);
    for (let i = 0; i < n; i++) { const a = off + i / n * 6.283 + rnd(-.25, .25), r = FEEL.reach * rnd(.55, 1.15) * Math.sqrt(power); arc(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, 3.4, rnd(.22, .42), i % 3 ? '#c6ff2e' : '#ff2f92', 2); }
    flash(.55);
  }
  const h = $('.hero');
  if (h) { const r = h.getBoundingClientRect(); if (x > r.x + r.width * .25 && x < r.right - r.width * .25 && y > r.y) { h.classList.remove('hit'); void h.getBoundingClientRect(); h.classList.add('hit'); const m = $('#mouth'); if (m) { const o = m.getAttribute('d'); m.setAttribute('d', 'M194 164h32l-6 20h-20z'); setTimeout(() => m.setAttribute('d', o === 'M194 164h32l-6 20h-20z' ? MOUTHS[0] : o), 420); } } }
}
function overload() {
  storm = FEEL.overloadMs / 1000; cool = 5; heat = 100; document.body.classList.add('storm'); zap(2.4); flash(.6); trauma = 1; warp = 1.4;
}

/* ---- input ---- */
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return; const d = Math.hypot(e.clientX - mx, e.clientY - my);
  if (!seen) { bx = e.clientX; by = e.clientY; } seen = true; speed += d; if (opt.motion && cool <= 0 && $('#boot').hidden) heat += d * ($('.home') ? .013 : .004);
  mx = e.clientX; my = e.clientY;
  const y = $('.eyes'); if (y && opt.motion) y.style.transform = `translate(${(mx / W - .5) * 18}px,${(my / H - .5) * 13}px)`;
});
document.addEventListener('pointerover', e => { if (e.target.tagName === 'IFRAME') { seen = false; downAt = 0; } });
document.documentElement.addEventListener('pointerleave', () => { seen = false; downAt = 0; });
addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.button) return; mx = bx = e.clientX; my = by = e.clientY; seen = true; if (document.body.classList.contains('dev') && e.target.closest('.item')) return; downAt = performance.now(); blast(mx, my, 1); }, true);
addEventListener('pointerup', () => { if (charge > .25) blast(bx, by, 1 + charge * 1.5); downAt = 0; charge = 0; }, true);
addEventListener('pointercancel', () => { downAt = 0; charge = 0; });
document.addEventListener('dragstart', e => e.preventDefault());
document.addEventListener('click', e => {
  if (e.pointerType === 'touch') blast(e.clientX, e.clientY, .9);
  else if (!e.detail && e.target.getBoundingClientRect) { const r = e.target.getBoundingClientRect(); if (r.width) blast(r.x + r.width / 2, Math.min(H, r.y + r.height / 2), 1); }
}, true);

/* ---- target lock: brackets follow the ball and trap whatever it touches ---- */
const lock = { x: mx, y: my, w: 34, h: 34, a: 0, on: null, snap: 0, show: 0 }; let keys = false;
addEventListener('keydown', e => { if (/^(Arrow|Tab)/.test(e.key)) keys = true; }, true);
addEventListener('pointermove', () => { keys = false; });
const verb = e => e.dataset.zoom ? 'Zoom' : e.classList.contains('card') ? 'Open' : e.dataset.w ? 'Equip' : '';
function lockOn(dt, ball) {
  const arena = $('.home') && $('#boot').hidden; let el = null;
  if (keys) el = $('.card.on') || (document.activeElement !== document.body ? document.activeElement.closest('a,button,label,[data-w]') : null);
  else if (ball) { const u = document.elementFromPoint(mx, my); el = u && u.closest('a,button,label,[data-w]'); }
  if (el && (el.classList.contains('item') || !el.isConnected)) el = null; /* menu buttons get lightning instead */
  if (el !== lock.on) { if (el) { lock.snap = 1; sfx('lock'); } lock.on = el; }
  const want = el || (ball && !arena) ? 1 : 0; lock.show += (want - lock.show) * Math.min(1, dt * 16); lock.snap = Math.max(0, lock.snap - dt * 4);
  let tx = bx, ty = by, tw = 38 + charge * 40, th = tw;
  if (el) { const q = el.getBoundingClientRect(), g = 9 + lock.snap * 12 - (downAt ? 6 : 0); const l = Math.max(6, q.left - g), t = Math.max(6, q.top - g), rr = Math.min(W - 6, q.right + g), b = Math.min(H - 6, q.bottom + g); tx = (l + rr) / 2 + (keys ? 0 : (mx - (l + rr) / 2) * .035); ty = (t + b) / 2 + (keys ? 0 : (my - (t + b) / 2) * .035); tw = rr - l; th = b - t; }
  const k = Math.min(1, dt * (el ? 20 : 26)); lock.x += (tx - lock.x) * k; lock.y += (ty - lock.y) * k; lock.w += (tw - lock.w) * k; lock.h += (th - lock.h) * k;
  if (el) lock.a += (Math.round(lock.a / 1.5708) * 1.5708 - lock.a) * Math.min(1, dt * 24); else lock.a += dt * 1.3;
  if (lock.show < .02) return;
  const w = lock.w / 2, h = lock.h / 2, c = Math.max(9, Math.min(26, Math.min(w, h) * .55));
  cx.save(); cx.globalAlpha = lock.show; cx.translate(lock.x, lock.y); if (!el) cx.rotate(lock.a);
  cx.lineJoin = 'miter'; cx.lineCap = 'butt'; cx.beginPath();
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { cx.moveTo(sx * w, sy * (h - c)); cx.lineTo(sx * w, sy * h); cx.lineTo(sx * (w - c), sy * h); }
  cx.strokeStyle = '#0e0b16'; cx.lineWidth = 8; cx.stroke(); cx.strokeStyle = el ? '#ff2f92' : '#c6ff2e'; cx.lineWidth = 4; cx.stroke();
  if (lock.snap > 0) { cx.globalAlpha = lock.snap; cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.strokeRect(-w - 5, -h - 5, w * 2 + 10, h * 2 + 10); }
  cx.restore();
  const v = el && verb(el);
  if (v) { cx.save(); cx.globalAlpha = lock.show * (1 - lock.snap); cx.font = '900 16px D,Impact'; const m = cx.measureText(v.toUpperCase()).width, px = keys ? lock.x : bx + 20, py = Math.min(H - 36, keys ? lock.y : by + 14); cx.fillStyle = '#0e0b16'; cx.fillRect(px + 3, py + 3, m + 22, 28); cx.fillStyle = '#c6ff2e'; cx.fillRect(px, py, m + 22, 28); cx.fillStyle = '#0e0b16'; cx.textBaseline = 'middle'; cx.fillText(v.toUpperCase(), px + 11, py + 15); cx.restore(); }
}

/* ---- draw ---- */
function stroke(p, w, col, a, n = p.length) {
  cx.beginPath(); cx.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n; i++) cx.lineTo(p[i][0], p[i][1]);
  cx.lineJoin = 'bevel'; cx.globalAlpha = a * .22; cx.strokeStyle = col; cx.lineWidth = w * 5; cx.stroke();
  cx.globalAlpha = a * .8; cx.strokeStyle = '#0e0b16'; cx.lineWidth = w * 1.9; cx.stroke();
  cx.globalAlpha = a; cx.strokeStyle = col; cx.lineWidth = w; cx.stroke();
  cx.strokeStyle = '#fff'; cx.lineWidth = w * .42; cx.stroke(); cx.globalAlpha = 1;
}
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame); pad();
  const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; tick += dt;
  const beat = tick > .045; if (beat) tick = 0;
  const open0 = $('#boot').hidden; fps += (1 / Math.max(raw, .001) - fps) * .05;
  const live = opt.motion, ball = live && fine && seen;
  document.body.classList.toggle('orb', live && fine);
  cx.clearRect(0, 0, W, H);
  const v = speed / Math.max(dt, .001); speed = 0;
  bx += (mx - bx) * Math.min(1, dt * 30); by += (my - by) * Math.min(1, dt * 30);
  if (dark > 0 && live) { dark = Math.max(0, dark - dt * 4.5); cx.fillStyle = `rgba(14,11,22,${dark * .72})`; cx.fillRect(0, 0, W, H); }

  /* cracks stay behind for a while, then heal */
  scars = scars.filter(s => (s.l -= dt * ($('.home') ? .2 : .6)) > 0);
  scars.forEach(s => { const a = Math.min(1, s.l * 2); cx.lineJoin = 'bevel'; [['#0e0b16', 4.5, 0], ['#ffffff', 1, 1.6]].forEach(([c, w, o]) => { cx.strokeStyle = c; cx.lineWidth = w; cx.globalAlpha = a * (o ? .55 : .85); cx.beginPath(); s.paths.forEach(p => p.forEach((q, i) => i ? cx.lineTo(q[0] + o, q[1] + o) : cx.moveTo(q[0] + o, q[1] + o))); cx.stroke(); }); const g = cx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3); g.addColorStop(0, 'rgba(14,11,22,.75)'); g.addColorStop(1, 'rgba(14,11,22,0)'); cx.globalAlpha = a; cx.fillStyle = g; cx.fillRect(s.x - s.r * 3, s.y - s.r * 3, s.r * 6, s.r * 6); cx.globalAlpha = 1; });
  /* embers off the workshop floor */
  if (live && open0 && beat && $('.home') && Math.random() < .5) bits.push({ x: rnd(0, W), y: H + 4, vx: rnd(-30, 30), vy: rnd(-900, -620), l: rnd(.8, 1.4), c: Math.random() < .5 ? '#ff2f92' : '#c6ff2e' });

  /* PATCH's arm lightning, and a kick each time the selection changes */
  const hand = $('#hand'), on = $('.item.on'), open = $('#boot').hidden;
  if (live && open && hand && on && W > 860) {
    const a = hand.getBoundingClientRect(), hx = a.x + a.width / 2, hy = a.y + a.height / 2;
    if (on !== prevOn && prevOn) { const b = on.getBoundingClientRect(); spark(b.x + b.width / 2, b.y + b.height / 2, 14, 380); trauma = Math.min(1, trauma + .16); }
    if (beat && opt.flash) (storm > 0 ? $$('.item') : [on]).forEach(t => { const b = t.getBoundingClientRect(); arc(hx, hy, b.x > hx ? b.x + 6 : b.right - 6, b.y + b.height / 2, 3, .07, '#c6ff2e', Math.random() < .35 ? 1 : 0); });
    prevOn = on;
  }

  if (ball) {
    if (downAt && now - downAt > 220) { charge = Math.min(1, charge + dt * .9); trauma = Math.max(trauma, charge * .42); if (beat) { const a = rnd(0, 6.283), r = rnd(80, 190); arc(bx + Math.cos(a) * r, by + Math.sin(a) * r, bx, by, 1.6, .08, '#ff2f92'); hum(charge); } }
    trail.unshift([bx, by]); trail.length = Math.min(trail.length, 16);
    const pts = trail.filter((p, i) => i % 3 === 0);
    if (beat && opt.flash) {
      for (let i = 1; i < pts.length; i++) if (Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) > 7) arc(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], 2.6 - i * .35, .12, i % 2 ? '#c6ff2e' : '#ff2f92');
      const n = 1 + (heat / 34 | 0) + (charge * 4 | 0); for (let i = 0; i < n; i++) { const a = rnd(0, 6.283), r = rnd(16, 34) + heat * .35 + charge * 40; arc(bx, by, bx + Math.cos(a) * r, by + Math.sin(a) * r, lock.on ? .9 : 1.5, .07, i % 2 ? '#ff2f92' : '#c6ff2e'); }
      if (v > 1100 && Math.random() < .3) { const t = $$('a,button', $('#stage')).map(e => e.getBoundingClientRect()).map(r => [r.x + r.width / 2, r.y + r.height / 2]).map(p => [p, Math.hypot(p[0] - bx, p[1] - by)]).filter(q => q[1] < 300 && q[1] > 30).sort((a, b) => a[1] - b[1])[0]; if (t) { arc(bx, by, t[0][0], t[0][1], 2, .14, '#c6ff2e', 1); spark(t[0][0], t[0][1], 5, 200); } }
    }
    if (v > 500 && beat) spark(bx, by, 2, 160);
  }

  if (storm > 0) {
    storm -= dt; trauma = Math.max(trauma, .45); heat = 100 * Math.max(0, storm / (FEEL.overloadMs / 1000));
    if (beat && opt.flash) for (let i = 0; i < 2; i++) { const s = Math.random() < .5; arc(s ? rnd(0, W) : (Math.random() < .5 ? 0 : W), s ? 0 : rnd(0, H), seen ? bx : W / 2, seen ? by : H / 2, 2.8, .16, i ? '#ff2f92' : '#c6ff2e', 2); }
    if (storm <= 0) { document.body.classList.remove('storm'); heat = 0; rings.push({ x: bx, y: by, r: 8, l: 1, v: 2000 }); }
  } else { cool = Math.max(0, cool - dt); heat = Math.max(0, heat - dt * 15); if (heat >= 100 && live && cool <= 0 && open) overload(); heat = Math.min(99, heat); }

  arcs = arcs.filter(a => (a.l -= dt) > 0); if (arcs.length > 150) arcs.splice(0, arcs.length - 150);
  arcs.forEach(a => { const k = a.l / a.t; stroke(a.p, a.w, a.col, Math.min(1, k * 1.8), a.t > .2 ? Math.max(2, Math.min(a.p.length, (1 - k) * 5 * a.p.length | 0)) : a.p.length); });
  rings = rings.filter(r => (r.l -= dt * 2.2) > 0);
  rings.forEach(r => { r.r += r.v * dt * (.4 + r.l); cx.globalAlpha = r.l; cx.lineWidth = 14 * r.l; cx.strokeStyle = '#7a2bff'; cx.beginPath(); cx.arc(r.x, r.y, r.r, 0, 6.283); cx.stroke(); cx.lineWidth = 4 * r.l; cx.strokeStyle = '#c6ff2e'; cx.stroke(); cx.globalAlpha = 1; });
  bits = bits.filter(b => (b.l -= dt * 1.3) > 0);
  bits.forEach(b => { b.vy += 900 * dt; b.vx *= 1 - dt * 1.5; const ox = b.x, oy = b.y; b.x += b.vx * dt; b.y += b.vy * dt; cx.globalAlpha = Math.min(1, b.l * 2); cx.strokeStyle = b.c; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(ox - b.vx * .012, oy - b.vy * .012); cx.lineTo(b.x, b.y); cx.stroke(); cx.globalAlpha = 1; });

  if (live) lockOn(dt, ball);
  if (ball) {
    const r = (lock.on ? 3.5 : 8) + charge * 15 + Math.sin(now / 70) * 1.2, g = cx.createRadialGradient(bx, by, 0, bx, by, r * 4.2);
    g.addColorStop(0, 'rgba(198,255,46,.85)'); g.addColorStop(.35, 'rgba(122,43,255,.45)'); g.addColorStop(1, 'rgba(122,43,255,0)');
    cx.fillStyle = g; cx.beginPath(); cx.arc(bx, by, r * 4.2, 0, 6.283); cx.fill();
    cx.fillStyle = '#fff'; cx.strokeStyle = heat > 70 || charge > .6 ? '#ff2f92' : '#7a2bff'; cx.lineWidth = lock.on ? 2 : 3; cx.beginPath(); cx.arc(bx, by, r, 0, 6.283); cx.fill(); cx.stroke();
  }

  /* shake + parallax */
  trauma = Math.max(0, trauma - dt * 1.35); const s = live ? trauma * trauma * FEEL.shake : 0, px = live && fine ? (bx / W - .5) : 0, py = live && fine ? (by / H - .5) : 0;
  stage.style.transform = s > .15 ? `translate(${rnd(-s, s)}px,${rnd(-s, s)}px) rotate(${rnd(-s, s) * .045}deg) scale(${1 + s * .0012})` : '';
  hudEl.style.transform = s > .15 ? `translate(${rnd(-s, s) * .5}px,${rnd(-s, s) * .5}px)` : '';
  bgEl.style.transform = live ? `translate(${-px * 34 + rnd(-s, s) * 1.6}px,${-py * 24 + rnd(-s, s) * 1.6}px) scale(1.05)` : '';
  const hero = $('.home .hero'); if (hero) hero.style.translate = live ? `${px * 16}px ${py * 8}px` : '';

  /* glass warp with colour split; switches itself off on slow machines */
  warp = Math.max(0, warp - dt * 3.4);
  if (live && warpOK && warp > .03) {
    if (raw > .06 && ++slow > 5) warpOK = false;
    wMap.setAttribute('scale', warp * FEEL.warp); wR.setAttribute('dx', warp * 14); wB.setAttribute('dx', -warp * 14); stage.style.filter = 'url(#warp)';
  } else if (stage.style.filter) stage.style.filter = '';

  if (document.body.classList.contains('dev') && now - shown > 200) { shown = now; const o = $('[data-sel].on'); $('#dev').textContent = `FPS       ${Math.round(fps)}\nBOLTS     ${arcs.length}\nSPARKS    ${bits.length}\nCURSOR    ${mx | 0}, ${my | 0}\nVIEWPORT  ${W} x ${H}\nSELECTED  ${o ? (o.firstChild.data || $('h3', o)?.textContent || '').trim() : 'none'}\nDrag a menu button to move it`; }

  flashV = Math.max(0, flashV - dt * 3.2); flashEl.style.opacity = flashV;

  /* overdrive meter rides beside the ball */
  $('i', meter).style.width = Math.min(100, heat) + '%'; $('span', meter).textContent = storm > 0 ? 'OVERLOAD' : 'OVERDRIVE';
  meter.style.opacity = live && (ball || storm > 0) && heat > 6 ? 1 : 0;
  const left = bx > W - 210 || (lock.on && verb(lock.on)); meter.style.transform = `translate(${left ? bx - 200 : bx + 26}px,${Math.min(H - 40, by + 20)}px)`;
}
requestAnimationFrame(frame);
