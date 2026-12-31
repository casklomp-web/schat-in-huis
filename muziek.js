/* Muziek die de telefoon zelf speelt, dus geen geluidsbestanden. Elk thema heeft een eigen wijsje, tempo en achtergrond. */
{
const HZ = m => 440 * Math.pow(2, (m - 69) / 12);
// grondtoon, tempo, klank, toonladder (stappen), akkoorden (in de ladder), achtergrond, melodie: 32 achtsten, '.' is stilte
const GR = [0, 2, 4, 5, 7, 9, 11], KL = [0, 2, 3, 5, 7, 8, 10];
const T = {
  film: [52, 118, 'triangle', GR, [0, 5, 3, 4], 'belletjes', '1.35.56.5.3.1.2.' + '4.68.86.5.7.8...'],
  piraten: [50, 126, 'triangle', KL, [0, 6, 0, 4], 'golven', '4.4465431.1123.1' + '4.4465438.876543'], dino: [48, 104, 'square', GR, [0, 3, 0, 4], 'wind', '1.1.3.5.6.5.3...' + '4.4.3.1.2.5.1...'],
  ruimte: [52, 92, 'sine', KL, [0, 5, 2, 6], 'ruimte', '1.5.8.5.6...5...' + '3.7.8.7.5...2...'], ridders: [50, 112, 'square', GR, [0, 4, 3, 0], '', '1.113.355.8.5.3.' + '4.446.665.4.2.1.'],
  eenhoorn: [55, 108, 'sine', GR, [0, 5, 3, 4], 'belletjes', '5.8.7.5.6.8.5...' + '4.6.5.3.2.4.5...'], onderwater: [53, 88, 'sine', GR, [0, 3, 5, 4], 'golven', '3...5...6.5.3...' + '1...3...2.3.5...'],
  jungle: [45, 120, 'triangle', GR, [0, 0, 3, 4], 'krekels', '1.31.35.6.53.1..' + '4.64.68.7.65.3..'], spook: [45, 96, 'triangle', KL, [0, 5, 3, 4], 'wind', '1...3.2.1...7.6.' + '5...6.5.4.2.1...'],
  detective: [48, 100, 'triangle', KL, [0, 0, 3, 4], '', '1.2.3.5...4.3...' + '4.5.6.8...7.5...'], helden: [52, 128, 'square', GR, [0, 5, 3, 4], '', '1.1.5...5.6.5...' + '4.4.6...5.6.7.8.'],
  bouw: [48, 116, 'square', GR, [0, 3, 4, 0], '', '1.1.5.5.6.6.5...' + '4.4.3.3.2.2.1...'], voetbal: [53, 124, 'square', GR, [0, 3, 4, 0], '', '5.5.555.5.5.8...' + '6.6.666.5.4.3...'],
  prinses: [53, 100, 'sine', GR, [0, 4, 5, 3], 'belletjes', '5.3.5.8.7.6.5...' + '6.4.6.8.5.4.3...'], race: [50, 138, 'square', GR, [0, 0, 3, 4], '', '1.1.1.3.5.5.3...' + '4.4.4.6.7.5.2...'],
  zeemeermin: [57, 86, 'sine', GR, [0, 2, 3, 4], 'golven', '1...3.5...7.8...' + '6...5.3...4.2...'], brandweer: [48, 126, 'square', GR, [0, 3, 0, 4], '', '5.1.5.1.6.5.3...' + '4.1.4.1.5.4.2...']
};
let ac, uit, klok = 0, stap = 0, volgend = 0, nu = null, spanning = 0, ruis;
const noot = (f, t, d, vorm, v) => { const o = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter(); o.type = vorm; o.frequency.value = f; l.type = 'lowpass'; l.frequency.value = vorm === 'square' ? 1100 : 2600; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(l).connect(g).connect(uit); o.start(t); o.stop(t + d + .05); };
const witte = () => { if (!ruis) { ruis = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = ruis.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return ruis; };
const tik = (t, v, hz, d = .05) => { const s = ac.createBufferSource(), g = ac.createGain(), l = ac.createBiquadFilter(); s.buffer = witte(); l.type = 'bandpass'; l.frequency.value = hz; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(l).connect(g).connect(uit); s.start(t, Math.random()); s.stop(t + d + .02); };
let sfeer = [];
function achtergrond(s) {
  if (!s || s === 'belletjes' || s === 'krekels') return; const b = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(), o = ac.createOscillator(), og = ac.createGain();
  b.buffer = witte(); b.loop = true; l.type = 'lowpass'; l.frequency.value = { golven: 620, wind: 380, ruimte: 190 }[s]; g.gain.value = .16; o.frequency.value = { golven: .16, wind: .1, ruimte: .06 }[s]; og.gain.value = .12; o.connect(og).connect(g.gain); b.connect(l).connect(g).connect(uit); b.start(0); o.start(0); sfeer = [b, o];
}
function plan() {
  const [r, bpm, vorm, L, akk, s, mel] = T[nu], d = 30 / (bpm * (1 + spanning * .16)), lad = k => r + L[(k % 7 + 7) % 7] + 12 * Math.floor(k / 7);
  while (volgend < ac.currentTime + .25) {
    const k = stap % 64, a = akk[Math.floor(k / 8) % 4], t = volgend, c = mel[k % 32];
    if (k % 4 === 0) noot(HZ(lad(a)), t, d * 3.4, 'triangle', .2); if (k % 4 === 2) { noot(HZ(lad(a + 2)), t, d * 1.5, 'triangle', .05); noot(HZ(lad(a + 4)), t, d * 1.5, 'triangle', .05); }
    if (c !== '.' && k < 48 + (spanning > .5 ? 16 : 8)) noot(HZ(lad(+c - 1) + 12), t, d * 1.9, vorm, vorm === 'square' ? .055 : .11);
    if (k % 4 === 0) tik(t, .1, 140, .09); if (k % 4 === 2 || (spanning > .5 && k % 2)) tik(t, .035, 5200);
    if (s === 'belletjes' && k % 8 === 6) noot(HZ(lad(a + 7) + 24), t, 1.1, 'sine', .035); if (s === 'krekels' && k % 16 > 12) tik(t, .03, 4300, .09);
    stap++; volgend += d;
  }
}
function speel(ctx, thema, sp = 0) {
  if (!T[thema]) return; spanning = sp; if (nu === thema && klok) return; stop(); ac = ctx; nu = thema; stap = 0; volgend = ac.currentTime + .1;
  uit = ac.createGain(); uit.gain.setValueAtTime(.0001, ac.currentTime); uit.gain.exponentialRampToValueAtTime(HARD * (thema === 'film' ? 1.35 : 1), ac.currentTime + .5); uit.connect(ac.destination); achtergrond(T[thema][5]); plan(); klok = setInterval(plan, 90);
}
const HARD = .95;
function stop() { if (!klok) return; clearInterval(klok); klok = 0; nu = null; const u = uit, s = sfeer; sfeer = []; try { u.gain.cancelScheduledValues(ac.currentTime); u.gain.setTargetAtTime(.0001, ac.currentTime, .12); } catch (e) {} setTimeout(() => { s.forEach(x => { try { x.stop(); } catch (e) {} }); u.disconnect(); }, 700); }
// Zachter terwijl er iemand praat.
const zacht = aan => { if (klok) { uit.gain.cancelScheduledValues(ac.currentTime); uit.gain.setTargetAtTime(HARD * (aan ? .2 : 1) * (nu === 'film' ? 1.35 : 1), ac.currentTime, .15); } };
const geluid = { stap: () => tik(ac.currentTime, .22, 300, .07), fladder: () => { for (let i = 0; i < 5; i++) tik(ac.currentTime + i * .09, .3, 900, .08); }, kraa: () => { for (let i = 0; i < 2; i++) { const t = ac.currentTime + i * .24, o = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(620, t); o.frequency.exponentialRampToValueAtTime(330, t + .17); l.type = 'bandpass'; l.frequency.value = 1300; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.35, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .19); o.connect(l).connect(g).connect(uit); o.start(t); o.stop(t + .22); } } };
window.Muziek = { speel, stop, zacht, doe: n => { if (klok) geluid[n](); }, T };
}
