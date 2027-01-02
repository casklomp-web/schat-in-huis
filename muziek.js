/* De muziek van Schat in Huis. Alles is opgenomen met echte instrumenten; de telefoon maakt zelf alleen het gekras van Ekkie.
   1 STUKKEN   welk stuk bij welk thema hoort
   2 MENGTAFEL muziek, geluidjes en stem, en wat voor wat opzij gaat
   3 SPELER    speelt een stuk bij een moment, met een begin en een einde, en de film precies op het beeld
   4 GELUIDJES tok, goed, fout, foto, gevonden, sterren, kaartstuk, kist */
{
let ac, zaal, klok = 0, nu = null, stand = 2; // de geluidskaart, de mengtafel, de klok, wat er nu speelt, en uit/zacht/gewoon

/* ---------- 1 stukken ---------- */
// Opgenomen met echte instrumenten (harp, strijkers, hoorn, fluit, klokjes). De opnames komen uit VSCO 2 CE en VCSL, allebei vrij van rechten (CC0). Zelf gecomponeerd.
// Getal = na zoveel seconden begint het stuk opnieuw. Infinity: het heeft een echt einde en klinkt één keer. In het bestand klinkt daarna nog de galm uit, die over het nieuwe begin heen valt.
const STUK = { begin: Infinity, zee: 45.6, kasteel: 400 / 7, nacht: 480 / 7, avontuur: 480 / 7, oerwoud: 64, atelier: 1920 / 31, spannend: 240 / 23 };
const BIJ = { piraten: 'zee', onderwater: 'zee', zeemeermin: 'zee', huis: 'kasteel', ridders: 'kasteel', prinses: 'kasteel', eenhoorn: 'kasteel', spook: 'nacht', detective: 'nacht', ruimte: 'nacht', helden: 'avontuur', race: 'avontuur', brandweer: 'avontuur', voetbal: 'avontuur', dino: 'oerwoud', jungle: 'oerwoud', bouw: 'oerwoud' };

/* ---------- 2 mengtafel ---------- */
const HARD = [0, .45, 1];
const knopje = (v, naar) => { const g = ac.createGain(); g.gain.value = v; if (naar) g.connect(naar); return g; };
const naar = (par, v, t) => { const n = ac.currentTime; par.cancelScheduledValues(n); par.setValueAtTime(par.value, n); par.setTargetAtTime(v, n, t); };
// muziek: ruimte (maakt plaats rond de stem) > praat > duik > hard (de stand). Geluidjes: fx > fxStand > fxPraat. Samen door een begrenzer, zodat het nooit kraakt.
function opstel(ctx) {
  if (zaal && ac === ctx) return zaal; ac = ctx; nu = null;
  const eind = ac.createWaveShaper(), c = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = i / 1024 - 1, a = Math.abs(x); c[i] = Math.sign(x) * (a < .7 ? a : .7 + .16 * Math.tanh((a - .7) / .16)); } eind.curve = c; eind.connect(ac.destination);
  const grens = ac.createDynamicsCompressor(); grens.threshold.value = -4; grens.knee.value = 4; grens.ratio.value = 20; grens.attack.value = .002; grens.release.value = .12; grens.connect(knopje(.77, eind));
  const hard = knopje(HARD[stand], grens), duik = knopje(1, hard), praat = knopje(1, duik), ruimte = ac.createBiquadFilter(); ruimte.type = 'peaking'; ruimte.frequency.value = 1900; ruimte.Q.value = .7; ruimte.connect(praat);
  const fxPraat = knopje(1, grens), fxStand = knopje(HARD[stand], fxPraat), fx = knopje(.8, fxStand);
  return zaal = { grens, hard, duik, praat, ruimte, fx, fxStand, fxPraat, stem: knopje(1.1, grens) };
}
// Zachter terwijl er iemand praat, met extra ruimte rond de klinkers en medeklinkers.
const zacht = aan => { if (zaal) { naar(zaal.praat.gain, aan ? nu && nu.stuk === 'film' ? .46 : .27 : 1, aan ? .05 : .25); naar(zaal.ruimte.gain, aan ? -4 : 0, .1); naar(zaal.fxPraat.gain, aan ? .42 : 1, aan ? .04 : .25); } };
const zetStand = n => { stand = n; if (zaal) { naar(zaal.hard.gain, HARD[n], .1); naar(zaal.fxStand.gain, HARD[n], .05); } };
// De muziek duikt even weg onder een geluidje (sidechain). De diepste duik wint, een kleinere breekt hem niet af.
let duikTot = 0, duikV = 1;
const duik = (s, v = .3, aan = .008, los = .1) => { const n = ac.currentTime; if (n < duikTot && v > duikV) return; duikTot = n + s; duikV = v; const p = zaal.duik.gain; p.cancelScheduledValues(n); p.setValueAtTime(p.value, n); p.setTargetAtTime(v, n, aan); p.setTargetAtTime(1, n + s, los); };

/* ---------- 3 speler ---------- */
// Haalt een stuk op en houdt er hooguit drie vast, want uitgepakt kost een stuk veel geheugen.
const pot = new Map();
function haal(n) {
  if (pot.has(n)) { const p = pot.get(n); pot.delete(n); pot.set(n, p); return p; }
  const p = fetch(`muziek/${n}.mp3`).then(r => { if (!r.ok) throw Error(n); return r.arrayBuffer(); }).then(b => new Promise((ok, nee) => { const q = ac.decodeAudioData(b, ok, nee); if (q && q.catch) q.catch(() => {}); }));
  p.catch(() => pot.delete(n)); pot.set(n, p);
  const groot = [...pot.keys()].filter(x => STUK[x] > 20 && x !== 'begin' || x === 'kort'); if (groot.length > 2) pot.delete(groot[0]); // de oudste eruit
  return p;
}
const LAAG = { vol: 1.25, druk: 1.1, rustig: .62 }, sterkte = p => LAAG[p.laag] * (1 + .1 * p.sp), helder = p => p.laag === 'rustig' ? 5200 : 16000;
const plekIn = { avontuur: 17.1, kasteel: 240 / 7 }; // waar een stuk begint: meteen bij een vrolijk deel. Daarna onthoudt hij waar het stuk gebleven was
function start(p, t, van) { const s = ac.createBufferSource(); s.buffer = p.b; s.connect(p.toon); s.start(t, van); s.onended = () => s.disconnect(); p.bron = p.bron.filter(x => x.tot > ac.currentTime); p.bron.push({ s, tot: t + p.b.duration - van }); if (STUK[p.stuk]) p.volgend = t + STUK[p.stuk] - van; }
// Loopt elke halve seconde: zet het stuk op tijd opnieuw klaar, en laat het wegzakken als het moment voorbij is.
function plan() {
  const p = nu; if (!p || !p.b || p.klaar || p.stuk === 'film') return;
  if (p.tot && ac.currentTime > p.tot) { p.klaar = true; onthoud(p); naar(p.uit.gain, 0, p.m.uit / 3); setTimeout(() => stilte(p), p.m.uit * 2200); return; }
  if (p.volgend - ac.currentTime < 2.5) start(p, Math.max(p.volgend, ac.currentTime + .02), 0);
}
const onthoud = p => { if (isFinite(STUK[p.stuk])) plekIn[p.stuk] = Math.max(0, STUK[p.stuk] - (p.volgend - ac.currentTime)) % STUK[p.stuk]; };
const stilte = p => { p.bron.forEach(x => { try { x.s.stop(); } catch (e) {} }); p.bron = []; if (p.uit) p.uit.disconnect(); };
const uitgang = p => { p.uit = knopje(0, zaal.ruimte); p.toon = ac.createBiquadFilter(); p.toon.type = 'lowpass'; p.toon.Q.value = .5; p.toon.frequency.value = p.stuk === 'film' ? 18000 : helder(p); p.toon.connect(p.uit); };
// m: { k: moment, stuk of thema, sp: 0 tot 1, laag, duur, uit, na }. Hetzelfde moment klinkt maar één keer.
function speel(ctx, m) {
  const stuk = BIJ[m.stuk] || m.stuk; if (!STUK[stuk]) return; opstel(ctx); haalKort(); const sp = m.sp || 0, laag = m.laag || 'vol';
  if (nu && nu.k === m.k) { const p = nu; if (p.klaar || (p.laag === laag && p.sp === sp)) return; p.sp = sp; p.laag = laag; if (p.b) { naar(p.uit.gain, sterkte(p), .4); naar(p.toon.frequency, helder(p), .4); } return; }
  const oud = nu;
  if (oud && oud.stuk === stuk && oud.b && !oud.klaar && !m.na) { Object.assign(oud, { k: m.k, m, sp, laag, tot: m.duur ? ac.currentTime + m.duur : 0 }); naar(oud.uit.gain, sterkte(oud), .4); naar(oud.toon.frequency, helder(oud), .4); return; } // zelfde stuk, nieuw moment: gewoon doorspelen
  const p = nu = { k: m.k, m, stuk, sp, laag, bron: [] }, t0 = ac.currentTime + (m.na || 0); if (oud) weg(oud, .35);
  if (!klok) klok = setInterval(plan, 250);
  haal(stuk).then(b => {
    if (nu !== p) return; p.b = b; uitgang(p); const t = Math.max(t0, ac.currentTime + .03), van = /^(spannend|begin)$/.test(stuk) ? 0 : plekIn[stuk] || 0;
    start(p, t, van); p.uit.gain.setValueAtTime(0, t); p.uit.gain.setTargetAtTime(sterkte(p), t, van || oud ? .35 : .12); p.tot = m.duur ? t + m.duur : 0;
  }).catch(() => { if (nu === p) nu = null; }); // geen internet en nog niet bewaard: dan is het even stil
}
// De filmmuziek is één opname die precies op het beeld past. plek() geeft de tijd van het beeld; loopt het uit elkaar, dan springt de muziek mee.
function film(ctx, plek) {
  opstel(ctx); haalKort();
  const zet = p => { const t = ac.currentTime + .02, van = plek(); if (van == null || van >= p.b.duration - .1) return; const oud = p.bron.splice(0); oud.forEach(x => { try { x.s.stop(t + .25); } catch (e) {} }); if (p.uit) { const u = p.uit; naar(u.gain, 0, .03); setTimeout(() => u.disconnect(), 400); } uitgang(p); start(p, t, van); p.uit.gain.setValueAtTime(0, t); p.uit.gain.linearRampToValueAtTime(1.3, t + (van < .2 ? .01 : .08)); p.nul = t - van; };
  if (nu && nu.stuk === 'film') { const p = nu; if (p.b && plek() != null && Math.abs(ac.currentTime - p.nul - plek()) > .12) zet(p); return; }
  const oud = nu, p = nu = { k: 'film', m: {}, stuk: 'film', sp: 0, laag: 'vol', bron: [] }; if (oud) weg(oud, .15);
  haal('kort').then(b => { if (nu !== p) return; p.b = b; zet(p); }).catch(() => { if (nu === p) nu = null; });
}
function weg(p, t = .14) { if (!p.b) return; if (!p.klaar) { onthoud(p); naar(p.uit.gain, 0, t); } setTimeout(() => stilte(p), Math.max(300, t * 7000)); }
function stop(t) { clearInterval(klok); klok = 0; if (nu) { const p = nu; nu = null; weg(p, t); } }
const klinkt = () => !!(nu && nu.b && !nu.klaar && ac.state === 'running');
// Haalt alles rustig op de achtergrond binnen, zodat de muziek ook zonder internet werkt.
async function bewaar() { if (!('caches' in window) || (navigator.connection || {}).saveData || (await (await caches.open('schat-muziek-3')).keys()).length > 11) return; for (const n of [...Object.keys(STUK), 'kort', 'gevonden', 'feest', 'geluidjes']) { try { await fetch(`muziek/${n}.mp3`); } catch (e) { return; } await new Promise(ok => setTimeout(ok, 400)); } }

/* ---------- 4 geluidjes ---------- */
let toer = 0;
// Alle kleine geluidjes zijn opnames van echte instrumenten en staan achter elkaar in één bestand: [begin, duur] in seconden.
const GEL = {tok: [0.1, 0.25], klop1: [0.5, 1.0], klop2: [1.65, 1.6], poot: [3.4, 0.25], goed: [3.8, 1.5], fout: [5.45, 1.1], foto: [6.7, 0.35], kaart: [7.2, 1.4], n62: [8.75, 1.3], n69: [10.2, 1.3], n76: [11.65, 1.3], n83: [13.1, 1.2], bel: [14.45, 1.4]};
const klaarB = {}, haalKort = () => ['geluidjes', 'gevonden', 'feest'].forEach(n => { if (!(n in klaarB)) { klaarB[n] = null; haal(n).then(b => { klaarB[n] = b; }, () => { delete klaarB[n]; }); } });
function hap(n, { na = 0, v = 1, snel = 1 } = {}) { const b = klaarB.geluidjes; if (!b) { haalKort(); const t = performance.now(); haal('geluidjes').then(() => { if (performance.now() - t < 450) hap(n, { na, v, snel }); }, () => {}); return; } const [van, d] = GEL[n], s = ac.createBufferSource(), g = knopje(v, zaal.fx); s.buffer = b; s.playbackRate.value = snel; s.connect(g); s.onended = () => g.disconnect(); s.start(ac.currentTime + .004 + na, van - .004, d); }
let loopt = null;
function demp() { if (!loopt) return; const { s, g } = loopt; loopt = null; try { naar(g.gain, 0, .03); s.stop(ac.currentTime + .2); } catch (e) {} } // stopt zo'n stuk bij pauze of als de app weggaat
// Een groter stuk: harpglijder, strijkers, klokjes. van: waar in de opname hij begint, stem: na zoveel seconden zachter omdat er dan iemand gaat praten
const band = (n, van = 0, stem = 0) => { const b = klaarB[n]; if (!b) { haalKort(); return hap('goed'); } demp(); const g = knopje(0, zaal.fx), t = ac.currentTime + .01, s = ac.createBufferSource(); s.buffer = b; s.connect(g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(n === 'feest' ? 2.5 : 1.6, t + .03); loopt = { s, g }; if (stem) g.gain.setTargetAtTime(.6, t + stem, .25); s.onended = () => g.disconnect(); s.start(t, van); };
const EF = {
  tok() { hap('tok'); },
  goed() { hap('goed'); duik(.5, .5, .008, .13); },
  fout() { hap('fout'); duik(.4, .7, .006, .08); },
  foto() { hap('foto'); duik(.2, .7, .006, .08); },
  gevonden() { band('gevonden', 0, 1.3); duik(3.2, .25, .013, .3); },
  sterren() { [['n69', 0], ['n76', .11], ['n76', .22, 1.189], ['bel', .34]].forEach(([n, na, snel]) => hap(n, { na, snel, v: .8 })); duik(.9, .5, .008, .13); },
  kaartstuk() { hap('kaart'); },
  kist1() { hap('klop1'); duik(.5, .5, .008, .13); },
  kist2() { hap('klop2'); },
  kist3() { band('feest', 2.75); duik(4.5, .1); },
  stap() { hap('poot', { snel: toer++ % 2 ? .94 : 1.06 }); }, fladder() { for (let i = 0; i < 4; i++) hap('poot', { na: i * .09, snel: 1.5, v: .5 - i * .09 }); },
  kraa() { for (let i = 0; i < 2; i++) { const t = ac.currentTime + i * .24, o = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(620, t); o.frequency.exponentialRampToValueAtTime(330, t + .17); l.type = 'bandpass'; l.frequency.value = 1300; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.17, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .19); o.connect(l).connect(g).connect(zaal.fx); o.start(t); o.stop(t + .22); } }
};
// Losse tonen uit de app en de spelletjes: een zachte kalimba met harp. Elke toon schuift naar D, zodat hij bij de muziek past.
const toon = (rij, g = .13) => rij.forEach((f, i) => { const m = Math.round(69 + 12 * Math.log2(f / 440)) - 72, o = Math.floor(m / 12), h = 74 + 12 * o + [0, 2, 2, 4, 4, 5, 7, 7, 9, 9, 9, 11][m - o * 12], b = [62, 69, 76, 83].reduce((x, y) => Math.abs(y - h) < Math.abs(x - h) ? y : x); hap('n' + b, { na: i * g, snel: 2 ** ((h - b) / 12), v: i ? .7 : .8 }); duik(.35, .5, .008, .13); });

/* ---------- 5 voor de rest van de app ---------- */
// speel(ctx, moment), film(ctx, plek), stop(), zacht(praat er iemand?), doe('goed'), toon([Hz], pauze), stand(0 uit, 1 zacht, 2 gewoon), uit(ctx) = hier de stem op aansluiten
window.Muziek = { bewaar, speel, film, stop, demp, klinkt, zacht, doe: n => { if (zaal && EF[n]) EF[n](); }, toon: (c, r, g) => { opstel(c); toon(r, g); }, stand: zetStand, uit: c => { opstel(c); haalKort(); return zaal.stem; }, nu: () => nu && [nu.stuk, nu.k, nu.klaar ? 'klaar' : 'speelt'], _: { pot, STUK, BIJ, GEL, klaarB, staat: () => nu, zaal: () => zaal } };
}
