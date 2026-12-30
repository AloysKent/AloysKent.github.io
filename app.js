'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } } };
const calmOS = matchMedia('(prefers-reduced-motion:reduce)').matches, saved = store.get('motion');
const opt = { flash: store.get('flash') ? store.get('flash') === '1' : !calmOS, motion: saved ? saved === '1' : !calmOS };
document.body.classList.toggle('calm', !opt.motion);
/* Netlify's free plan shows a badge in the bottom-right corner, so lift our buttons above it */
document.body.classList.toggle('badge', /\.netlify\.app$/.test(location.hostname));

/* ---------- PATCH, the mascot ---------- */
const hero = () => `<svg class="hero" viewBox="0 0 420 640" role="img" aria-label="Patch, a visor-headed UI spirit">
<path d="M50 590v60h320v-60" fill="#1f1833"/><ellipse cx="210" cy="590" rx="160" ry="28" fill="#0e0b16" stroke="#c6ff2e" stroke-width="4"/>
<g class="float">
 <path d="M172 414l-32 92-22 66h50l18-62 22-88zM242 414l36 88 14 70h50l-26-72-26-90z" fill="#0e0b16"/>
 <path d="M146 476l34 10-8 24-34-8zM270 478l34-8 10 28-34 8z" fill="#7a2bff"/>
 <path d="M106 568h64l4 22H92zM286 568h64l16 22h-78z" fill="#ff2f92"/>
 <path d="M122 226l88-20 90 20-26 124 18 76h-164l18-76z" fill="#0e0b16"/>
 <path d="M144 246l66-14 68 14-14 54H158z" fill="#7a2bff"/><path d="M144 246l66-14v68h-52z" fill="#9355ff"/>
 <path d="M156 322h108l-5 18h-98z" fill="#1f1833"/><path d="M160 325h72l-4 12h-65z" fill="#c6ff2e"/>
 <path d="M140 400l70 18 74-18 10 34-84 18-80-18z" fill="#ff2f92"/>
 <circle cx="210" cy="268" r="22" fill="#c6ff2e"/><path d="M203 256l21 12-21 12z" fill="#0e0b16"/>
 <path d="M126 228l-58 54 2 88h38l6-66 32-30z" fill="#0e0b16"/><path d="M126 228l-40 14-14 44 34-6z" fill="#c6ff2e"/>
 <path d="M64 356h54l8 40-14 34-10-26-6 38-15-2-2-34-15 24-12-6z" fill="#7a2bff" stroke="#0e0b16" stroke-width="5"/>
 <path d="M296 228l52 38 30 62-32 20-32-50-30-26z" fill="#0e0b16"/><path d="M296 228l42 8 20 42-36-2z" fill="#c6ff2e"/>
 <g id="hand"><path d="M334 336l38-20 34 22 14 32-18-8 6 32-15 2-12-26-6 28-15-2-2-28-20 6z" fill="#7a2bff" stroke="#0e0b16" stroke-width="5"/><circle cx="372" cy="346" r="10" fill="#c6ff2e"/></g>
 <path d="M196 196h30v24h-30z" fill="#1f1833"/>
 <path d="M112 84l46-34h108l44 36 8 88-54 38H160l-54-40z" fill="#0e0b16"/>
 <path d="M126 70L98 14l66 36zM298 70l38-60-72 40z" fill="#ff2f92"/>
 <path d="M128 106l32-20h102l30 22-6 58-30 20h-92l-30-20z" fill="#7a2bff"/><path d="M128 106l32-20h40l-34 100h-2l-30-20z" fill="#9355ff"/>
 <g class="lid"><g class="eyes"><path d="M150 118l42 12-4 24-36-6zM270 118l-42 12 4 24 36-6z" fill="#c6ff2e"/><path d="M168 130h10v14h-10zM242 130h10v14h-10z" fill="#0e0b16"/></g></g>
 <path id="mouth" d="M188 170l12 6 10-6 10 6 12-6" fill="none" stroke="#f1ede4" stroke-width="5"/>
</g>
<g class="orbit" font-family="D,Impact" font-weight="900">
 <g transform="translate(2 170) rotate(-9)"><path d="M8 0h88l-8 34H0z" fill="#c6ff2e" stroke="#0e0b16" stroke-width="4"/><text x="15" y="24" font-size="18" fill="#0e0b16">START</text></g>
 <g transform="translate(332 176) rotate(7)"><path d="M0 0h84v34H0z" fill="#0e0b16"/><path d="M12 17h60" stroke="#f1ede4" stroke-width="5"/><path d="M12 17h34" stroke="#ff2f92" stroke-width="5"/><circle cx="46" cy="17" r="9" fill="#c6ff2e"/></g>
 <g transform="translate(44 500)"><circle r="37" fill="#0e0b16"/><g class="spin"><circle r="25" fill="none" stroke="#f1ede4" stroke-width="13" stroke-dasharray="16 3.6"/></g><circle r="9" fill="#ff2f92"/></g>
</g></svg>`;
const MOUTHS = ['M188 170l12 6 10-6 10 6 12-6', 'M188 168q22 18 44 0', 'M192 174h36', 'M188 176l22-9 22 9', 'M188 166q22 24 44 0z'];

/* ---------- views ---------- */
const at = u => u.startsWith('http') ? ` href="${u}" target="_blank" rel="noopener"` : ` href="${u}"`;
const btn = (t, u, alt) => `<a class="btn${alt ? ' alt' : ''}"${at(u)}>${t}</a>`;
const bar = (w, x = '') => `<div class="bar"><a class="esc" href="#home"><b>Esc</b> Menu</a>${x || `<span>${w}</span>`}</div>`;
/* Custom wordmark: every letter is drawn by hand on an 80 x 100 grid, then slanted. */
const GLYPH = {
  A: 'M11 100V36L36 11H69V100M34 66H52', L: 'M11 0V72L28 89H80', O: 'M30 11H69V70L50 89H11V30Z', Y: 'M11 0V28L40 55L69 28V0M40 55V100',
  S: 'M78 11H29L11 28V50H69V72L51 89H2', K: 'M11 0V100M72 0V16L38 50L72 84V100', E: 'M78 11H29L11 28V89H78M36 50H70', N: 'M11 100V14L69 86V0', T: 'M-2 11H124M40 33V100'
};
const word = (w, x, y) => [...w.toUpperCase()].map((c, i) => `<path d="${GLYPH[c] || ''}" transform="translate(${x + i * 93} ${y})"/>`).join('');
const letters = () => word(ME.first, 0, 0) + word(ME.last, 58, 122);
const mark = () => `<svg class="mark" viewBox="-66 -18 600 262" role="img" aria-label="${ME.first} ${ME.last}"><defs><linearGradient id="chrome" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100"><stop offset="0" stop-color="#fff"/><stop offset=".47" stop-color="#d9d0ff"/><stop offset=".48" stop-color="#a58cff"/><stop offset="1" stop-color="#f1ede4"/></linearGradient><clipPath id="cutA"><path d="M-90 26H640V44H-90zM-90 168H640V190H-90z"/></clipPath></defs>
<g transform="skewX(-15)"><g class="ex" transform="translate(7 8)">${letters()}</g><g class="ex">${letters()}</g><g class="ed" transform="translate(5 5)">${letters()}</g><g class="fc">${letters()}</g>
<g class="core"><path d="M226 38V62"/></g>
<path class="blade" d="M-34 122H42V130H-34zM-12 138H42V143H-12zM-50 214H42V222H-50zM440 158H500V166H440zM452 174H486V179H452z"/>
<g class="gl" clip-path="url(#cutA)"><g class="ed">${letters()}</g></g></g></svg>`;
const nm = `<div class="name"><h1>${mark()}</h1><span class="tag">${ME.role}</span></div>`;
const ghost = `<div class="ghost" aria-hidden="true">${ME.last}</div>`;
const item = m => `<a class="item" href="#${m[0]}" data-sel>${m[1]}<small>${m[2]}</small></a>`;
const rows = a => `<ul class="rows">${a.map(d => `<li><b>${d[0]}</b><span>${d[1]}</span></li>`).join('')}</ul>`;
const stats = a => `<div class="stats">${a.map(s => `<div><b>${s[0]}</b>${s[1]}</div>`).join('')}</div>`;
const shots = (a, t) => `<div class="shots">${a.map((s, i) => `<button data-zoom="assets/${s}.jpg" aria-label="Enlarge ${t} screen ${i + 1}"><img src="assets/${s}.jpg" alt="${t} screen ${i + 1}"></button>`).join('')}</div>`;
/* Vimeo players load on your own domain. Claude's preview blocks them, so there the button opens Vimeo. */
const EMBED = !/claude|anthropic/i.test(location.hostname);
const reel = v => `<figure class="reel${v.tall ? ' tall' : ''}"><div class="screen">${v.frames.map((f, i) => `<img class="${i ? '' : 'on'}" src="assets/${f}.jpg" alt="">`).join('')}<a class="play" data-vid="${v.id}" data-file="${v.file || ''}" href="https://vimeo.com/${v.id}" target="_blank" rel="noopener"><b></b>${v.file || EMBED ? 'Play video' : 'Play on Vimeo'}</a></div><figcaption><b>${v.title}</b><span>${v.len}</span></figcaption></figure>`;
const reels = p => `<div class="reels">${p.videos.map(reel).join('')}</div>`;
const V = {
  home: () => `<div class="home">${ghost}<div class="left">${nm}<nav aria-label="Main">${MENU.slice(0, 3).map(item).join('')}</nav></div>${hero()}<nav class="right" aria-label="More">${MENU.slice(3).map(item).join('')}</nav><div class="hint">Arrows select, Enter opens. Press G to build.</div></div>`,
  contact: () => `<div class="home contact">${ghost}${nm}${hero()}<nav class="right" aria-label="Contact">${CONTACT.map((c, i) => `<a class="item" data-sel${at(c[1])}>${i + 1} ${c[0]}<small>${c[2]}</small></a>`).join('')}</nav><div class="say"><em>Patch</em><p id="type" aria-label="${ME.patch}"></p></div><a class="esc hint" href="#home"><b>Esc</b> Menu</a></div>`,
  work: () => `<div class="page">${bar('', `<div class="tabs" role="tablist">${['all', 'unreal', 'unity', 'mobile'].map((t, i) => `<button role="tab" aria-selected="${!i}" data-tab="${t}">${t}</button>`).join('')}</div>`)}<h2 data-scramble>Work</h2><p class="lead">Game interfaces I designed and built. Pick one to see how it came together.</p><div class="grid">${PROJECTS.map(p => `<a class="card" data-sel data-tags="${p.tags}" href="#case-${p.id}"><div class="screen">${[p.cover, ...(p.videos[0].tall ? [] : p.videos[0].frames)].map((f, i) => `<img class="${i ? '' : 'on'}" src="assets/${f}.jpg" alt="">`).join('')}</div><div class="cap"><h3>${p.title}</h3><p>${p.sub}</p></div></a>`).join('')}</div></div>`,
  case: id => {
    const i = Math.max(0, PROJECTS.findIndex(p => p.id === id)), p = PROJECTS[i], n = PROJECTS[(i + 1) % PROJECTS.length];
    return `<div class="page">${bar('Work: ' + p.title)}<h2 data-scramble>${p.title}</h2><p class="lead">${p.lead}</p><div class="btns">${p.links.map((l, k) => btn(l[0], l[1], k)).join('')}</div>${reels(p)}${stats(p.stats)}<h3>What I did</h3>${rows(p.did)}${p.solved ? `<div class="solved"><b>Problem I solved.</b> ${p.solved}</div>` : ''}${p.wheel ? wheel() : ''}<h3>Screens</h3>${shots(p.shots, p.title)}${p.credit ? `<p class="note">${p.credit}</p>` : ''}<div class="btns">${btn('Next: ' + n.title, '#case-' + n.id)}${btn('All work', '#work', 1)}</div></div>`;
  },
  marketplace: () => `<div class="page">${bar('Marketplace')}<h2 data-scramble>Sci-fi UI Pack</h2><p class="lead">Menus, HUD, radial wheel, store, lobby, skill tree, inventory and settings for Unreal Engine 5.2 to 5.9. Works with keyboard, mouse and gamepad.</p><div class="btns">${btn('Get it on Fab', FAB)}${btn('How I built it', '#case-scifi', 1)}</div>${reels(PROJECTS[0])}${wheel()}<p class="note">${PROJECTS[0].credit}</p></div>`,
  about: () => `<div class="page">${bar('About')}<div class="duo"><div><h2 data-scramble>About</h2><p class="lead">${ME.about}</p>${stats([['3+ years', 'In game UI'], ['Unreal + Unity', 'Engines'], ['Abuja', 'Nigeria']])}<h3>What I do</h3>${rows(HATS)}<h3>Toolkit</h3><div class="chips">${TOOLS.map(x => `<span>${x}</span>`).join('')}</div><div class="btns">${btn('Résumé', '#resume')}${btn('Contact', '#contact', 1)}</div></div><div class="side">${hero()}</div></div></div>`,
  resume: () => `<div class="page">${bar('Résumé')}<div class="duo"><div><div class="btns"><button class="btn" id="dl">Download CV</button><button class="btn alt" id="copy">Copy as text</button>${btn('Contact me', '#contact', 1)}</div><div class="paper">${cvHTML()}</div></div><div class="side">${hero()}</div></div></div>`
};
function wheel() {
  const names = ['Rifle', 'SMG', 'Sniper', 'Pistol', 'Rocket', 'Blade', 'Drone', 'Medkit'], pt = (a, r) => `${(200 + r * Math.cos(a)).toFixed(1)} ${(200 + r * Math.sin(a)).toFixed(1)}`;
  return `<h3>Try a radial menu</h3><div class="wheelbox"><svg viewBox="0 0 400 400" role="group" aria-label="Radial weapon menu">${names.map((n, i) => { const a = (i - 2.5) * Math.PI / 4, b = a + Math.PI / 4, m = (a + b) / 2; return `<path class="${i ? '' : 'on'}" tabindex="0" role="button" aria-label="${n}" d="M${pt(a, 192)}A192 192 0 0 1 ${pt(b, 192)}L${pt(b, 84)}A84 84 0 0 0 ${pt(a, 84)}Z" data-w="${n}"/><text x="${200 + 140 * Math.cos(m)}" y="${206 + 140 * Math.sin(m)}">${n}</text>`; }).join('')}</svg><div>Equipped<b class="eq" aria-live="polite">Rifle</b><p class="note">A web demo made for this site. Hover, tap or tab through the slices.</p></div></div>`;
}

/* ---------- routing and selection ---------- */
const stage = $('#stage'); let sel = 0, first = true, typeT, goT;
const visible = () => $$('[data-sel]').filter(e => !e.hidden);
function route() { const h = location.hash.slice(1), c = h.startsWith('case-'); return c ? ['case', h.slice(5)] : [Object.hasOwn(V, h) && h !== 'case' ? h : 'home']; }
function render() {
  const [view, id] = route(); stage.innerHTML = V[view](id); stage.scrollTop = 0; sel = 0; clearInterval(typeT);
  const t = $('#type');
  if (t) { let i = 0; if (!opt.motion) t.textContent = ME.patch; else typeT = setInterval(() => { t.textContent = ME.patch.slice(0, ++i); if (i % 3 === 0 && $('#boot').hidden) sfx('tick'); if (i >= ME.patch.length) clearInterval(typeT); }, 28); }
  $$('[data-scramble]').forEach(scramble);
  $$('[data-sel]').forEach(el => { el.onpointerenter = el.onfocus = () => pick(visible().indexOf(el)); });
  const k = view === 'contact' ? 1 : 0; $$('#bg i').forEach((s, i) => { s.style.transform = `translate(${k * (i - 1) * 5}vw,${k * (1 - i) * 4}vh) rotate(${k * (i - 1) * 5}deg)`; });
  if ($('.item')) pick(0, true);
}
function pick(i, quiet) {
  const els = visible(); if (!els.length) return; const n = (i + els.length) % els.length;
  if (!quiet && !els[n].classList.contains('on')) sfx('hover');
  sel = n; $$('[data-sel].on').forEach(e => e.classList.remove('on')); els[n].classList.add('on');
  const m = $('#mouth'); if (m) m.setAttribute('d', MOUTHS[n % 5]);
}
function move(d) { const on = $('[data-sel].on'); pick(on ? sel + d : 0); const e = visible()[sel]; if (e) e.scrollIntoView({ block: 'nearest' }); }
function enter() { const e = $('[data-sel].on'); if (e) e.click(); }
function scramble(el) {
  if (!opt.motion) return; const s = el.textContent, g = '#%&<>/01X'; let f = 0; el.setAttribute('aria-label', s);
  const t = setInterval(() => { f += .7; if (f > s.length) { el.textContent = s; clearInterval(t); } else el.textContent = [...s].map((c, i) => i < f || c === ' ' ? c : g[Math.random() * g.length | 0]).join(''); }, 30);
}
function replay(el) { el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); }
function go() {
  clearTimeout(goT); if (!opt.motion) { render(); return; }
  goT = setTimeout(() => { sfx('wipe'); replay($('#wipe')); goT = setTimeout(render, 370); }, first ? 0 : 190); /* let the blast land first */
}
addEventListener('hashchange', go);

/* ---------- input ---------- */
const light = $('#light'); let lastFocus;
function zoom(b) { lastFocus = b; $('img', light).src = b.dataset.zoom; $('img', light).alt = $('img', b).alt; light.hidden = false; $('#lx').focus(); sfx('select'); }
function unzoom() { light.hidden = true; sfx('back'); if (lastFocus) lastFocus.focus(); }
light.onclick = unzoom;
document.addEventListener('click', async e => {
  const t = e.target, a = t.closest('a'), z = t.closest('[data-zoom]'), tab = t.closest('[data-tab]');
  if (a) sfx(a.classList.contains('esc') ? 'back' : 'select');
  const pv = t.closest('[data-vid]');
  if (pv && (pv.dataset.file || EMBED)) { e.preventDefault(); const el = document.createElement(pv.dataset.file ? 'video' : 'iframe'); if (pv.dataset.file) { el.src = pv.dataset.file; el.controls = true; } else { el.src = `https://player.vimeo.com/video/${pv.dataset.vid}?autoplay=1&title=0&byline=0&portrait=0`; el.allow = 'autoplay; fullscreen; picture-in-picture'; el.title = 'Video player'; } pv.parentNode.replaceChildren(el); if (el.play) el.play(); if (snd.music) toggle('music', '#bMusic'); }
  if (z) zoom(z);
  if (tab) { $$('[data-tab]').forEach(b => b.setAttribute('aria-selected', b === tab)); $$('.card').forEach(c => { c.classList.remove('on'); c.hidden = tab.dataset.tab !== 'all' && !c.dataset.tags.split(',').includes(tab.dataset.tab); }); sel = 0; sfx('select'); }
  if (t.id === 'dl') saveCV(t);
  if (t.id === 'copy') { try { await navigator.clipboard.writeText($('#paper').innerText); t.textContent = 'Copied'; } catch (x) { getSelection().selectAllChildren($('#paper')); t.textContent = 'Selected, press Ctrl+C'; } }
  wheelPick(t);
});
/* Download CV: Claude's preview has its own save prompt, a normal website uses a plain download */
const claudeSave = window.claude && window.claude.use ? window.claude.use('downloads') : null;
async function saveCV(b) {
  const file = new Blob([Uint8Array.from(atob(CV_PDF), c => c.charCodeAt(0))], { type: 'application/pdf' }), name = 'Aloys_Kent_CV.pdf';
  try {
    if (claudeSave) { const d = await claudeSave; if (!d) throw 0; await d.save({ filename: name, data: file }); }
    else { const l = document.createElement('a'); l.href = URL.createObjectURL(file); l.download = name; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 9000); }
    b.textContent = 'Downloaded'; sfx('ready');
  } catch (e) { b.textContent = 'Not saved, try again'; }
  setTimeout(() => { b.textContent = 'Download CV'; }, 2600);
}
function wheelPick(t) { const w = t.closest && t.closest('[data-w]'); if (!w || w.classList.contains('on')) return; const b = w.closest('.wheelbox'); $$('path', b).forEach(p => p.classList.toggle('on', p === w)); $('.eq', b).textContent = w.dataset.w; sfx('hover'); }
document.addEventListener('pointerover', e => wheelPick(e.target)); document.addEventListener('focusin', e => wheelPick(e.target));
function back() { if (!light.hidden) { unzoom(); return; } const v = route()[0]; if (v !== 'home') { sfx('back'); location.hash = v === 'case' ? 'work' : 'home'; } }
addEventListener('keydown', e => {
  if (!$('#boot').hidden || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key;
  if (k === 'Escape') back(); else if (!light.hidden) return;
  else if (k.toLowerCase() === 'm') toggle('sfx', '#bSfx');
  else if (k.toLowerCase() === 't') theme(); else if (k.toLowerCase() === 'g') dev();
  else if ($('[data-sel]') && /^Arrow/.test(k)) { e.preventDefault(); move(k === 'ArrowDown' || k === 'ArrowRight' ? 1 : -1); }
  else if (k === 'Enter' && !document.activeElement.closest('a,button')) enter();
  else if (/^[1-5]$/.test(k) && $('.home')) visible()[+k - 1].click();
});
let prev = [];
function pad() {
  const g = navigator.getGamepads ? [...navigator.getGamepads()].find(Boolean) : null; if (!g) return;
  const now = g.buttons.map(b => b.pressed), ax = g.axes[0] || 0, ay = g.axes[1] || 0, hit = i => now[i] && !prev[i];
  now[12] ||= ay < -.6; now[13] ||= ay > .6; now[14] ||= ax < -.6; now[15] ||= ax > .6;
  if (!$('#boot').hidden) { if (hit(0) && $('#cont')) $('#cont').click(); }
  else { if (hit(12) || hit(14)) move(-1); if (hit(13) || hit(15)) move(1); if (hit(0)) enter(); if (hit(1)) back(); }
  prev = now;
}
function toggle(k, b) { audio(); snd[k] = !snd[k]; $(b).setAttribute('aria-pressed', snd[k]); }
$('#bSfx').onclick = () => toggle('sfx', '#bSfx'); $('#bMusic').onclick = () => toggle('music', '#bMusic'); $('#bSet').onclick = () => gate();

/* ---------- theme, dev view, reels ---------- */
function setTheme(t) { document.body.classList.toggle('light', t === 'light'); $('#bTheme').firstChild.data = t === 'light' ? 'Dark' : 'Light'; store.set('look', t); }
function theme() { setTheme(document.body.classList.contains('light') ? 'dark' : 'light'); sfx('select'); }
$('#bTheme').onclick = theme; setTheme(store.get('look') || 'dark');
function dev() { const d = document.body.classList.toggle('dev'); $('#bDev').setAttribute('aria-pressed', d); sfx(d ? 'ready' : 'back'); if (!d) $$('.item').forEach(e => { e.style.translate = ''; }); }
$('#bDev').onclick = dev;
let grab = null, dragged = false;
addEventListener('pointerdown', e => { const el = document.body.classList.contains('dev') && e.target.closest('.item'); dragged = false; if (el) { const [x, y] = (el.style.translate || '0px 0px').split(' ').map(parseFloat); grab = { el, x: e.clientX - x, y: e.clientY - (y || 0), sx: e.clientX, sy: e.clientY }; } });
addEventListener('pointermove', e => { if (!grab) return; if (Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) > 5) dragged = true; if (dragged) grab.el.style.translate = `${Math.round((e.clientX - grab.x) / 8) * 8}px ${Math.round((e.clientY - grab.y) / 8) * 8}px`; });
addEventListener('pointerup', () => { if (grab && dragged) sfx('back'); grab = null; });
document.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
setInterval(() => { if (!opt.motion || document.hidden) return; $$('.reel .screen, .card.on .screen').forEach(s => { const im = $$('img', s); if (im.length < 2) return; const i = im.findIndex(x => x.classList.contains('on')); im[i].classList.remove('on'); im[(i + 1) % im.length].classList.add('on'); }); }, 1300);

/* ---------- boot ---------- */
function gate() {
  const b = $('#boot'); b.hidden = false;
  b.innerHTML = `<div class="box" role="dialog" aria-label="Flashing lights and motion">${first ? `<div style="width:min(300px,80%);margin:-4px 0 18px">${mark()}</div>` : ''}<h2>Flashing lights and motion</h2><p>This site has sound, flashes and animation. Set it how you like it.</p><label>Reduce flashing<input type="checkbox" id="rf"${opt.flash ? '' : ' checked'}></label><label>Reduce motion<input type="checkbox" id="rm"${opt.motion ? '' : ' checked'}></label><button class="btn" id="cont">${first ? 'Press start' : 'Save'}</button></div>`;
  $('#cont').onclick = () => {
    opt.flash = !$('#rf').checked; opt.motion = !$('#rm').checked; store.set('flash', opt.flash ? '1' : '0'); store.set('motion', opt.motion ? '1' : '0');
    document.body.classList.toggle('calm', !opt.motion); audio(); sfx('select');
    if (!first) { b.hidden = true; return; } first = false; load(b);
  };
  $('#cont').focus();
}
function load(b) {
  b.innerHTML = `<div class="box"><p>Booting portfolio</p><div class="pct"><span id="n">0</span><b>%</b></div><div class="segs">${'<i></i>'.repeat(20)}</div><div class="log" id="log"></div><p class="note">Tip: press G to open the hood and drag the menu around.</p></div>`;
  const lines = ['Compiling shaders: OK', 'Welding widgets: OK', 'Waking Patch: OK']; let n = 0;
  const t = setInterval(() => {
    n = Math.min(100, n + 3 + Math.random() * 5 | 0); $('#n').textContent = n; $$('.segs i').forEach((s, i) => s.classList.toggle('on', i < n / 5));
    $('#log').innerHTML = lines.slice(0, Math.floor(n / 33)).join('<br>'); sfx('tick');
    if (n >= 100) { clearInterval(t); sfx('ready'); setTimeout(() => { if (opt.motion) { go(); setTimeout(() => { b.hidden = true; blast(innerWidth / 2, innerHeight * .5, 1.6); }, 580); } else { b.hidden = true; render(); } }, 400); }
  }, 70);
}
render(); gate();
