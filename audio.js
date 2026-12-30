'use strict';
/* Every sound is generated here in code. No samples, nothing to license. */
let ac, sfxBus, musBus, noiseBuf, step = 0, nextT = 0;
const snd = { sfx: true, music: true };
function audio() {
  if (ac) { ac.resume(); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C(); sfxBus = ac.createGain(); musBus = ac.createGain();
  const lim = ac.createDynamicsCompressor(); lim.connect(ac.destination);
  sfxBus.gain.value = .5; musBus.gain.value = .22; sfxBus.connect(lim); musBus.connect(lim);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  nextT = ac.currentTime + .1; setInterval(sequence, 60);
}
function tone(f, t, len, type, vol, bus, f2) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
  o.connect(g).connect(bus); o.start(t); o.stop(t + len + .02);
}
function noise(t, len, freq, vol, bus, f2) {
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf;
  f.type = 'bandpass'; f.frequency.setValueAtTime(freq, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
  s.connect(f).connect(g).connect(bus); s.start(t, Math.random() * .3); s.stop(t + len);
}
function sfx(n) {
  if (!ac || !snd.sfx) return; const t = ac.currentTime;
  if (n === 'hover') { tone(680, t, .07, 'square', .12, sfxBus, 1020); noise(t, .06, 5000, .25, sfxBus); }
  if (n === 'select') [440, 660, 990].forEach((f, i) => tone(f, t + i * .045, .12, 'square', .18, sfxBus));
  if (n === 'back') tone(520, t, .14, 'square', .16, sfxBus, 180);
  if (n === 'wipe') { noise(t, .55, 300, .7, sfxBus, 6000); tone(90, t, .4, 'sine', .5, sfxBus, 40); }
  if (n === 'lock') { tone(1900, t, .035, 'square', .1, sfxBus, 1300); tone(950, t + .045, .05, 'square', .12, sfxBus); noise(t, .04, 4200, .3, sfxBus); }
  if (n === 'tick') tone(1500, t, .025, 'square', .06, sfxBus);
  if (n === 'ready') [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * .08, .35, 'triangle', .25, sfxBus));
}
function zap(p) {
  if (!ac || !snd.sfx) return; const t = ac.currentTime, v = Math.min(1, .55 * p);
  noise(t, .09, 6500, v, sfxBus, 2200); noise(t + .03, .3 + .15 * p, 2600, v * .8, sfxBus, 240); tone(150, t, .28 + .12 * p, 'sine', v, sfxBus, 34);
  for (let i = 0; i < 5; i++) noise(t + .06 + Math.random() * .3, .025, 3000 + Math.random() * 5000, v * .5, sfxBus);
  [311, 523, 877, 1391].forEach((f, i) => tone(f * (1 + Math.random() * .02), t, .16 + .1 * p - i * .03, 'square', .07 * v, sfxBus)); /* metal clank */
  tone(1400, t, .11, 'sawtooth', .12 * p, sfxBus, 90);
}
function hum(c) { if (!ac || !snd.sfx) return; tone(70 + c * 260, ac.currentTime, .07, 'sawtooth', .07 + c * .08, sfxBus); }
/* Original loop: 108 bpm, four chords (Am, F, C, G), pad and lead vary over 8 bars */
const CH = [[55, 'm'], [43.65, 'M'], [65.41, 'M'], [49, 'M']], LEAD = [0, , , 7, , , 12, , 14, , 12, , 7, , , ,];
function sequence() {
  if (nextT < ac.currentTime - .5) nextT = ac.currentTime + .05;
  while (nextT < ac.currentTime + .2) {
    const s = step % 16, b8 = Math.floor(step / 16) % 8, [r, q] = CH[b8 % 4], th = q === 'm' ? 3 : 4, arp = [0, 7, 12, 12 + th, 19, 12 + th, 12, 7];
    if (snd.music) {
      if (s % 4 === 0) tone(130, nextT, .18, 'sine', .9, musBus, 40);
      if (s % 8 === 4) noise(nextT, .14, 1800, .6, musBus);
      if (s % 2 === 1) noise(nextT, .035, 8000, .3, musBus);
      if (s % 2 === 0) tone(r * (s % 4 === 2 ? 2 : 1), nextT, .2, 'sawtooth', .22, musBus);
      tone(r * 4 * 2 ** (arp[step % 8] / 12), nextT, .12, 'triangle', .16, musBus);
      if (s === 0) [0, th, 7].forEach(n => tone(r * 4 * 2 ** (n / 12), nextT, 2.1, 'triangle', .1, musBus));
      if (b8 > 3 && LEAD[s] !== undefined) tone(440 * 2 ** ([0, 3, 7, 10, 12, 14].includes(LEAD[s]) ? LEAD[s] / 12 : 0), nextT, .26, 'square', .07, musBus);
    }
    step++; nextT += 60 / 108 / 4;
  }
}
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
