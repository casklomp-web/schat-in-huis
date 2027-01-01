/* De muziek van Schat in Huis. De telefoon maakt alles zelf, er zijn geen geluidsbestanden.
   1 KLANKEN   elk instrument wordt een keer uitgerekend en daarna als kort geluidje afgespeeld; dat kost een telefoon bijna niets
   2 LIEDJES   per thema een wijsje met een A- en een B-deel, akkoorden, bas, begeleiding en slagwerk
   3 SPELER    zet steeds een maat klaar en regelt de lagen: vol, rustig (raadsels) en druk (spelletjes)
   4 EFFECTEN  knop, goed, fout, foto, gevonden, sterren, kaartstuk, kist; altijd in de toonsoort van de muziek */
{
const SR = 32000, TAU = Math.PI * 2, HZ = m => 440 * 2 ** ((m - 69) / 12);
let ac, zaal; // de geluidskaart en de vaste onderdelen (galm, begrenzer)

/* ---------- 1 klanken ---------- */
const leeg = s => new Float32Array(Math.ceil(s * SR));
const ruis = z => () => (z = z * 16807 % 2147483647) / 1073741823.5 - 1; // vaste ruis, dus elke keer hetzelfde geluid
const bult = (x, m, b) => Math.exp(-(((x - m) / b) ** 2)); // klankkleur: harder rond frequentie m
// Iets waar je op slaat. r: per deeltoon [verhouding, sterkte, tijd tot stil]. zak: de toon zakt, zoals bij een trom.
function klop(f, r, duur, tik = 0, zak = 0) {
  const d = leeg(duur), n = ruis(77);
  for (const [k, a, t] of r) {
    const w = TAU * f * k / SR; if (w > 2.4) continue;
    if (zak) { let p = 0; for (let i = 0; i < d.length; i++) { p += w * (1 + zak * Math.exp(-i / 600)); d[i] += a * Math.sin(p) * Math.exp(-6.9 * i / (t * SR)); } continue; }
    const q = Math.exp(-6.9 / (t * SR)), c = 2 * q * Math.cos(w), e = q * q; let y2 = 0, y1 = a * q * Math.sin(w); for (let i = 1; i < d.length; i++) { d[i] += y1; const y = c * y1 - e * y2; y2 = y1; y1 = y; }
  }
  let l = 0; if (tik) for (let i = 0; i < 700; i++) { l += (n() - l) * .45; d[i] += tik * l * Math.exp(-i / 90); }
  return d;
}
// Een getokkelde snaar: een stootje ruis dat rondloopt en steeds zachter en doffer wordt (Karplus-Strong).
function snaar(f, duur, t, hel, dof = .5, romp = 0) {
  const d = leeg(duur), P = SR / f - dof / 2, N = Math.floor(P), x = P - N, g = 10 ** (-3 / (f * t)), n = ruis(1234), b = new Float32Array(N + 2), pl = Math.floor(N * .23); let l = 0, v = 0, m = 0;
  for (let i = 0; i < b.length; i++) { l += (n() - l) * hel; b[i] = l; } const c = b.slice(); for (let i = 0; i < b.length; i++) { b[i] -= .8 * c[(i + pl) % c.length]; m = Math.max(m, Math.abs(b[i])); }
  for (let i = 0; i < d.length; i++) { const r = i <= N ? b[i] / m : (1 - x) * d[i - N] + x * d[i - N - 1]; d[i] = i <= N ? r : g * ((1 - dof / 2) * r + dof / 2 * v); v = r; }
  if (romp) { const w = klop(f, [[1, romp, t * .6], [2, romp * .6, t * .35]], duur); for (let i = 0; i < d.length; i++) d[i] += w[i]; }
  return d;
}
// Iets wat je aanhoudt (blazen, strijken, zingen). Na de aanzet precies een seconde die naadloos rondloopt.
const tonen = (f, kleur, n = 26) => { const h = []; for (let k = 1; k <= n && k * f < 11000; k++) h.push(kleur(k, k * f)); return h; };
const golf = h => { const t = new Float32Array(2049); h.forEach((a, j) => { for (let i = 0; i < 2049; i++) t[i] += a * Math.sin(TAU * (j + 1) * i / 2048 + j * j * .7); }); let s = 0; for (const x of t) s += x * x; s = Math.sqrt(s / 2049); return t.map(x => x / s); };
function lang(f, kleur, { st = [0], vib = [5, 0], adem = 0, aan = .05 } = {}) {
  const F = Math.round(f), A = SR * .2, d = leeg(1.2), G = golf(tonen(F, kleur)), D = golf(tonen(F, (k, x) => kleur(k, x) / k ** 1.3)), n = ruis(5), z = new Float32Array(SR);
  if (adem) { let a = 0, b = 0; for (let r = 0; r < 2; r++) { const m = ruis(5); for (let i = 0; i < SR; i++) { a += (m() - a) * .5; b += (a - b) * .12; z[i] = a - b; } } }
  st.forEach((s, j) => { let p = (n() + 1) / 2; for (let i = 0; i < d.length; i++) {
    const m = Math.min(1, i / (aan * SR)), q = p * 2048, k = q | 0, x = q - k; d[i] += ((G[k] + (G[k + 1] - G[k]) * x) * m + (D[k] + (D[k + 1] - D[k]) * x) * (1 - m)) / st.length ** .6 + (j ? 0 : z[(i + SR - A) % SR] * adem);
    p += (F + s) * (1 + vib[1] * Math.min(1, i / A) * Math.sin(TAU * (vib[0] * i / SR + j * .29))) / SR; p -= Math.floor(p); } });
  return d;
}
// Ruis met een kleur: laag en hoog snijden bij die frequentie, env bepaalt het verloop.
function sis(duur, laag, hoog, env, z = 9) { const d = leeg(duur), n = ruis(z), a = 1 - Math.exp(-TAU * hoog / SR), b = 1 - Math.exp(-TAU * laag / SR); let x = 0, y = 0, u = 0; for (let i = 0; i < d.length; i++) { x += (n() - x) * a; u += (x - u) * a; y += (u - y) * b; d[i] = (u - y) * env(i / SR); } return d; }
const uitsterf = t => s => Math.exp(-6.9 * s / t) * Math.min(1, s * 900);
const samen = (...l) => { const d = new Float32Array(Math.max(...l.map(x => x.length))); l.forEach(x => { for (let i = 0; i < x.length; i++) d[i] += x[i]; }); return d; };
// naam: [sterkte, maker, aanzet, uitklinken]. Met aanzet is het een aangehouden klank. Slagwerk heeft een vaste toon en krijgt geen f mee.
const K = {
  marimba: [1.9, f => klop(f, [[1, 1, .7], [2, .12, .3], [4, .4, .2], [9.8, .12, .06]], .75, .5)],
  xylo: [2.7, f => klop(f, [[1, 1, .38], [3, .5, .16], [6.2, .28, .07]], .45, .7)],
  klok: [.85, f => klop(f, [[1, 1, 1.5], [2.01, .12, .9], [2.76, .3, .5], [5.4, .14, .22]], 1.3, .12)],
  doos: [1.2, f => klop(f, [[1, 1, 1.1], [2, .45, .8], [3.01, .3, .5], [4.2, .16, .25], [6.8, .1, .1]], 1.1, .25)],
  steel: [1.7, f => samen(klop(f, [[1, 1, .8], [2.003, .8, .65], [3.01, .3, .4], [4.02, .28, .25], [5.1, .1, .15]], .9, .15), klop(f * 1.004, [[1, .35, .7], [2, .4, .5]], .9))],
  vibra: [.75, f => { const d = klop(f, [[1, 1, 2.2], [4, .3, .7], [9.9, .06, .1]], 1.6, .15); for (let i = 0; i < d.length; i++) d[i] *= 1 + .3 * Math.sin(TAU * 5.5 * i / SR); return d; }],
  glas: [1.15, f => klop(f, [[1, 1, .5], [2, .7, .35], [3, .35, .3], [5, .2, .2], [7, .12, .12]], .6, .1)],
  uke: [1.4, f => snaar(f, .9, 1.1, .42, .55, .35)], gitaar: [1.3, f => snaar(f, 1, 1.5, .75, .3, .2)], harp: [1, f => snaar(f, 1.4, 2.4, .38, .35, .45)],
  pizz: [1.95, f => snaar(f, .5, .42, .3, .7, .7)], banjo: [1.8, f => snaar(f, .6, .6, .95, .22, .1)],
  bas: [2.5, f => klop(f, [[1, 1, 1], [2, .95, .8], [3, .7, .6], [4, .6, .5], [5, .4, .35], [6, .32, .3], [7, .2, .2], [8, .16, .18], [10, .1, .1]], 1, .4)],
  synthbas: [1.25, f => { const d = lang(f, k => 1 / k ** .8, { st: [0, 1], aan: .001 }), o = leeg(.7); let y = 0, z = 0; for (let i = 0; i < o.length; i++) { const a = .06 + .5 * Math.exp(-i / 3500); y += (d[i] - y) * a; z += (y - z) * a; o[i] = z * Math.exp(-i / 9000) * Math.min(1, i / 60); } return o; }],
  tuba: [.66, f => lang(f, (k, x) => (.5 + bult(x, 330, 200) + .6 * bult(x, 750, 280)) / k ** .5, { aan: .04 }), .02, .05],
  accordeon: [.63, f => lang(f, (k, x) => (k % 2 ? 1 : .7) * (1 + .7 * bult(x, 1700, 800)) / k ** .85, { st: [0, 3, -3], aan: .02 }), .025, .05],
  koper: [.56, f => lang(f, (k, x) => (.3 + bult(x, 1150, 650) + .4 * bult(x, 2500, 800)) / k ** .4, { st: [0, 1], vib: [5, .003], aan: .06 }), .014, .06],
  fluit: [.8, f => lang(f, k => [1, .42, .2, .08, .03][k - 1] || 0, { vib: [5, .0045], adem: .32, aan: .03 }), .035, .07],
  panfluit: [.77, f => lang(f, k => [1, .1, .3, .04, .1][k - 1] || 0, { vib: [5, .003], adem: 1, aan: .02 }), .02, .09],
  fluitje: [.9, f => lang(f, k => [1, .14, .05][k - 1] || 0, { vib: [6, .007], adem: .22, aan: .02 }), .03, .06],
  klarinet: [.67, f => lang(f, (k, x) => (k % 2 ? 1 : .12) * (1 + .5 * bult(x, 1500, 500)) / k ** .8, { vib: [5, .002], adem: .1, aan: .04 }), .025, .05],
  fagot: [.64, f => lang(f, (k, x) => (.25 + bult(x, 480, 220) + .5 * bult(x, 1150, 350)) / k ** .25, { vib: [5, .002], aan: .03 }), .02, .05],
  theremin: [.8, f => lang(f, k => [1, .5, .24, .12, .06, .03][k - 1] || 0, { vib: [6, .014] }), .07, .1],
  koor: [.5, f => lang(f, (k, x) => (.06 + bult(x, 760, 190) + .7 * bult(x, 1180, 220) + .3 * bult(x, 2800, 450)) / k ** .25, { st: [0, 1, -2, 3, -3], vib: [5, .004] }), .12, .22],
  strijk: [.66, f => lang(f, (k, x) => (1 + .8 * bult(x, 1100, 600)) / k ** .95, { st: [0, 2, -2, 3], vib: [5, .003] }), .09, .16],
  synth: [.74, f => lang(f, (k, x) => 1 / k ** 1.05 / (1 + (x / 4200) ** 3), { st: [0, 2, -3], vib: [5, .002], aan: .03 }), .015, .1],
  puls: [.68, f => lang(f, (k, x) => Math.abs(Math.sin(Math.PI * k * .3)) / k ** .9 / (1 + (x / 5000) ** 3), { st: [0, 2], vib: [6, .003], aan: .02 }), .008, .06],
  // slagwerk; de trommen hebben ook tonen boven 300 Hz, anders hoor je ze op een telefoon niet
  kick: [2, () => klop(58, [[1, 1, .3], [2, .5, .2], [3.6, .5, .12], [7, .45, .06]], .32, .8, 1.6)], pauk: [2, () => klop(98, [[1, 1, 1.1], [1.5, .7, .8], [2, .6, .6], [2.9, .5, .4], [4.1, .4, .2], [6, .25, .1]], 1.1, .5, .15)],
  snare: [2.2, () => samen(klop(190, [[1, .7, .14], [1.75, .5, .1]], .22), sis(.24, 900, 8000, uitsterf(.2)))], roffel: [1.9, () => samen(klop(200, [[1, .4, .06], [1.8, .3, .05]], .12), sis(.12, 1100, 7500, uitsterf(.09), 21))],
  hat: [1.1, () => sis(.07, 6000, 13000, uitsterf(.055))], shaker: [.52, () => sis(.1, 3800, 11000, s => Math.sin(Math.min(1, s / .085) * Math.PI) ** 2)], borstel: [.66, () => sis(.2, 1800, 9000, uitsterf(.2), 3)],
  tamb: [.9, () => samen(sis(.16, 5000, 12000, uitsterf(.12)), klop(3400, [[1, .1, .16], [1.27, .1, .14], [1.62, .08, .12]], .16))],
  klap: [1.2, () => sis(.2, 700, 4200, s => (s < .011 ? Math.exp(-s * 300) : s < .023 ? Math.exp(-(s - .011) * 300) : Math.exp(-(s - .023) * 32)), 31)], knip: [1.6, () => klop(1500, [[1, 1, .03], [1.6, .6, .02], [2.3, .4, .02]], .07, .6)],
  hout: [1.2, () => klop(950, [[1, 1, .07], [2.4, .35, .04]], .1, .4)], tik: [1.3, () => klop(1700, [[1, 1, .03], [2.1, .5, .02]], .05, .3)], tak: [1.3, () => klop(1250, [[1, 1, .035], [2.1, .5, .02]], .06, .3)], hoef: [1.6, () => klop(640, [[1, 1, .06], [2.2, .6, .05], [3.7, .2, .03]], .09, .5)],
  conga: [2.3, () => klop(290, [[1, 1, .22], [1.6, .5, .12], [2.6, .3, .07]], .25, .7, .12)], congal: [2.5, () => klop(196, [[1, 1, .3], [1.6, .6, .16], [2.7, .4, .09]], .32, .6, .15)], tom: [2.4, () => klop(120, [[1, 1, .35], [1.7, .7, .2], [3, .5, .12]], .4, .6, .5)],
  aambeeld: [.64, () => klop(1080, [[1, .6, .5], [1.48, .5, .4], [2.31, .5, .3], [3.17, .3, .2], [4.6, .2, .1]], .5, .5)], tri: [.24, () => klop(2700, [[1, .5, 1.1], [1.63, .5, .9], [2.4, .3, .6]], .9)],
  bekken: [.38, () => samen(sis(1.6, 2600, 12000, uitsterf(1.5)), klop(820, [[1, .06, .8], [1.83, .06, .9], [2.71, .06, .9], [4.13, .05, .7]], 1.2))],
  golf: [.45, () => sis(3, 350, 2600, s => Math.sin(Math.min(1, s / 3) * Math.PI) ** 2)], wind: [.7, () => { const d = sis(3, 480, 900, s => Math.sin(Math.min(1, s / 3) * Math.PI) ** 2, 13); return d.map(x => x * 2.5); }],
  krekel: [.14, () => { const d = klop(4300, [[1, 1, 9]], .36); return d.map((x, i) => x * Math.max(0, Math.sin(TAU * 27 * i / SR)) * Math.sin(Math.PI * i / d.length)); }],
  bubbel: [.17, () => { const d = leeg(.4); [[0, 420], [.11, 560], [.2, 760]].forEach(([s, f]) => { let p = 0; for (let i = 0; i < .11 * SR; i++) { const x = i / (.11 * SR); p += TAU * f * (1 + x * 1.1) / SR; d[i + s * SR | 0] += Math.sin(p) * Math.sin(Math.PI * x) ** 1.5; } }); return d; }]
};
const potje = new Map(); // al uitgerekende klanken
const wortel = (i, m) => K[i][1].length ? Math.round(m / 4) * 4 : 0; // een klank per vier halve tonen, daartussen iets sneller of trager afspelen
function klank(i, m) {
  const w = wortel(i, m), s = i + w; let k = potje.get(s); if (k) return k;
  const f = w ? HZ(w) : 0, d = K[i][1](f), houd = K[i][2]; let p = 0; if (houd) { for (let j = SR * .2; j < d.length; j++) p += d[j] * d[j]; p = Math.sqrt(p / SR) * 3; } else for (const x of d) p = Math.max(p, Math.abs(x));
  const e = houd ? 0 : Math.min(400, d.length >> 2); for (let j = 0; j < d.length; j++) d[j] *= (j < 24 ? j / 24 : 1) / p; for (let j = 0; j < e; j++) d[d.length - 1 - j] *= j / e;
  const b = ac.createBuffer(1, d.length, SR); b.getChannelData(0).set(d); k = { b, f: houd ? Math.round(f) : f }; potje.set(s, k); return k;
}

/* ---------- 2 liedjes ---------- */
// Wijsje: elke maat is een groepje, elk teken een achtste. 1-7 = toon van de ladder, 8 en 9 = hoge 1 en 2, ' = octaaf hoger, komma = octaaf lager,
// # en b = verhoogd en verlaagd, - = aanhouden, . = stilte, (12) = twee zestienden. Akkoorden: 1-7, ! = groot, m = klein, 4/5 = halve maat elk.
// t = grondtoon, l = ladder, m = achtsten per maat, z = swing. solo: [eerste, tweede instrument], dub: speelt een octaaf hoger mee.
// Met + ervoor speelt dub altijd mee, met _ ervoor als tweede stem eronder. mv = hoe hard het wijsje is.
// bas en beg: 1 3 5 8 = tonen van het akkoord, x = heel akkoord. slag: naam en patroon, /2 = om de twee maten.
const L = { gr: [0, 2, 4, 5, 7, 9, 11], kl: [0, 2, 3, 5, 7, 8, 10], dor: [0, 2, 3, 5, 7, 9, 10] };
const T = {
  huis: { t: 67, bpm: 104, z: .14, v: 0.8,
    A: '11326-5- 3-1-2--- 11326-5- 8-7-6--- 33549-7- 6-5-3--- 11326-5- 4-2-1--.', a: '1/4 1/5 1/4 6/2 1/5 4/1 1/4 5/1',
    B: '6---5-6- 8---5--- 6---5-6- 3---2-1- 4-4-3-2- 5--65--- 6-6-7-8- 9---7-5-', b: '4 1 4 6 2 1 4/5 5',
    solo: ['fluit', 'marimba'], dub: '+klok', bas: ['bas', '1..15...'], beg: ['uke', 'x.xx.xx.'], tapijt: 'strijk', slag: 'kick 5...4... klap ..4...4. shaker 3243' },
  piraten: { t: 62, l: 'kl', m: 6, bpm: 165, v: 1, mv: 1.1,
    A: "1-23-1 5-5543 4-64-2 5--5-- 1-23-1 5-58-7 6-45-7,# 1--1-.", a: '1 1 4 5! 1 1/7 4/5! 1',
    B: "5-77-6 5-43-- 4-66-5 4-32-- 5-77-6 5-78-- 9-87-4 5--5-5", b: '3 3 4 7 3 1 7 5!',
    solo: ['accordeon', 'fluit'], dub: 'fluit', bas: ['tuba', '1..5..'], beg: ['gitaar', '..x..x'], tapijt: 'strijk', slag: 'kick 8..... tom ...6.. tamb ..5..5 golf/4 3.....' },
  dino: { t: 60, bpm: 98, v: 1, mv: 1.1,
    A: '1-1-5-3- 1-1-4--- 1-1-5-3- 2-5,-2--- 1-1-5-3- 6-6-4--- 5-5-6-7- 8---1-..', a: '1 1/4 1 5 1 4 5 1',
    B: '4-(44)6-4-. 5---3--- 4-(44)6-4-. 5------- 6-(66)8-6-. 5-3-1--- 2-2-4-3- 2---5,---', b: '4 1 4 1 4 1 2 5',
    solo: ['fagot', 'klarinet'], dub: 'marimba', bas: ['tuba', '1...5...'], beg: ['pizz', '..x...x.'], tapijt: 'koor', slag: 'kick 9...7... tom ....6.65 hout ..4...4. wind/4 2.......' },
  ruimte: { t: 64, l: 'kl', bpm: 100, v: 1.05,
    A: '5---8-7- 5-----3- 4---6-5- 3------- 5---8-7- 9-----7- 8-7-6-7- 5-------', a: '1 1 4 6 1 7 6 3',
    B: "3-4-5-8- 7---5--- 4-5-6-8- 7------- 3-4-5-8- 9---7--- 8---7-6- 5---7#---", b: '6 3 4 7 6 7 4 5!',
    solo: ['synth', 'theremin'], dub: 'glas', bas: ['synthbas', '1.11.1.1'], beg: ['glas', '1234321234543212'], tapijt: 'koor', slag: 'kick 6...6... hat ..4...4. klap ....4... shaker 2121' },
  ridders: { t: 62, bpm: 108, v: 0.92,
    A: "1-(11)13-5- 8---5--- 6-(66)65-4- 5------- 1-(11)13-5- 8---9--- 3'-9-7-6- 8-(55)58---", a: '1 1 4 5 1 1/5 1/5 1',
    B: "1---3-5- 6---4--- 5---3--- 2------- 1---3-5- 6---8--- 7-6-5-6- 5---(55)55-", b: '1 4 1 5 6 4 5 5',
    solo: ['koper', 'fluit'], dub: '_koper', bas: ['tuba', '1...5...'], beg: ['harp', 'x.x.x.x.'], tapijt: 'strijk', slag: 'pauk 8...5... roffel 5.336.33 hoef .3.3.3.3' },
  eenhoorn: { t: 69, bpm: 112, v: 1,
    A: '3-585-3- 4-6---4- 2-474-2- 3-5----- 3-585-3- 4-6-9-8- 7-5-6-7- 8-------', a: '1 4 5 1 1 2 5 1',
    B: "8-9-3'--- 9-8-7--- 6-7-8--- 7-6-5--- 4-5-6--- 5-6-8--- 9-7-5-7- 8-7-5---", b: '6 5 4 5/1 2 1 5 1/5',
    solo: ['doos', 'fluit'], dub: 'klok', bas: ['bas', '1...5...'], beg: ['harp', '12343212'], tapijt: 'koor', slag: 'hoef 5.345.34 shaker 3232 tri/2 4.......' },
  onderwater: { t: 65, bpm: 106, v: 1.35, mv: 1.15,
    A: '5.3.5-.6 5.3.1--- 4.2.4-.5 4.2.7,--- 5.3.5-.6 8.6.4--- 5.4.2-.7, 1-------', a: '1 1 2 5 1 4 5 1',
    B: '6.6.8-.6 5.5.3--- 6.6.8-.9 8-5----- 6.6.8-.6 5.3.1--- 2.3.4-.6 5-------', b: '4 1 4 1 4 1 2 5',
    solo: ['steel', 'fluitje'], dub: '_steel', bas: ['bas', '1..35.3.'], beg: ['marimba', '..x..x.x'], tapijt: 'koor', slag: 'kick 6...6... conga ..5..5.4 shaker 3435 bubbel/2 ....5...' },
  jungle: { t: 65, bpm: 116, v: 1, mv: 1.35,
    A: '1.(33)5.6.5 3.(11)2.1.. 1.(33)5.6.8 6.(55)6.5.. 8.(66)8.9.8 6.(55)6.5.3 4.(44)3.2.3 1-..1.1.', a: '1 1 1 4/1 4 4/1 2/5 1',
    B: "5-6-8--- (55)6.5..3. 5-6-9--- (66)8.6..5. 5-6-3'--- 9-7-6--- 4-(45)6-8-- 7-5-....", b: '1 1 5 4 1 5/4 4 5',
    solo: ['marimba', 'panfluit'], dub: 'panfluit', bas: ['bas', '1..1..5.'], beg: ['uke', '.x.x.xx.'], tapijt: 'koor', slag: 'congal 8..5..7. conga ..64.6.5 shaker 4252 hout ...5..5. krekel/2 ......3.' },
  spook: { t: 65, l: 'kl', bpm: 96, z: .2, v: 0.82, mv: 1.15,
    A: '1---5--- 4#-5-3--- 1---6--- 5-4-5--- 1---5--- 4#-5-8--- 7#-5-6-4- 1-------', a: '1 1 6 5! 1 1 5!/4 1',
    B: '1.1.2.3. 2.1.7,#... 1.1.2.3. 5.4#.5... 6.6.5.4. 5.5.4.3. 4.3.2.1. 7,#---5---', b: '1 5! 1 5! 4 1 4 5!',
    solo: ['theremin', 'klarinet'], dub: 'xylo', bas: ['pizz', '1...5...'], beg: ['pizz', '..x...x.'], tapijt: 'koor', slag: 'tik 6...6... tak ..5...5. kick 5...4... wind/2 4....... xylo/4 ......4.' },
  detective: { t: 67, l: 'kl', bpm: 104, z: .32, v: 1.35,
    A: '1.3.5--4 3.1..... 1.3.5--8 7------- 6.6.5.4. 3.3.2.1. 6-4-2-7,#- 1-......', a: '1 1 1 3 4 1 2/5! 1',
    B: '8--75--- 4.5.4.3. 8--75--- 9.8.7.5. 6--54--- 5--43--- 4.3.2.4. 5---7,#---', b: '1 4 1 7 4 1 2 5!',
    solo: ['klarinet', 'vibra'], dub: 'vibra', bas: ['bas', '1.3.5.3.'], beg: ['gitaar', '..x..x..'], tapijt: 'vibra', slag: 'kick 4...4... knip ..6...6. borstel 4.434.43' },
  helden: { t: 64, bpm: 126, v: 1,
    A: '1--5,1-3- 5---3--- 4--6,4-6- 5------- 1--5,1-3- 5---8--- 7--65-7- 8-------', a: '1 1/6 4 5 1 1/6 5 1',
    B: "8---5-8- 9---7b-9- 3'---9-8- 5------- 8---5-8- 9---8-9- 9-8-7-6- 7---9---", b: '6b! 7b! 1 1 6b! 7b! 5 5',
    solo: ['koper', 'strijk'], dub: '_strijk', bas: ['synthbas', '1.11.11.'], beg: ['gitaar', 'x.xx.x.x'], tapijt: 'strijk', slag: 'kick 8..5.8.. snare ..7...7. hat 5353 bekken/8 5.......' },
  bouw: { t: 67, bpm: 112, z: .26, v: 1, mv: 1.4,
    A: '1.1.5,.1. 3.3.2--- 1.1.5,.1. 3.5.4--- 6.6.5.3. 4.4.3.1. 2.3.4.2. 1...1...', a: '1 1/5 1 1/4 4/1 4/1 5 1',
    B: '5-5.6.5. 3-3.5--- 4-4.5.4. 2-2.4--- 5-5.6.5. 8-8.6--- 5.4.3.2. 5---5,---', b: '1 1 2 5 1 4 1/5 5',
    solo: ['klarinet', 'xylo'], dub: '+xylo', bas: ['tuba', '1...5...'], beg: ['banjo', '..x...x.'], tapijt: 'accordeon', slag: 'kick 7...7... klap ..6...6. aambeeld ......5. hout 3.3.3.33' },
  voetbal: { t: 65, bpm: 120, v: 0.85, mv: 1.1,
    A: '1-1-3-5- 6--56--- 1-1-3-5- 2--12--- 1-1-3-5- 6--58--- 7-7-6-7- 8-5-8...', a: '1 4 1 5 1 4 5 1',
    B: '8--75--- 6--54--- 5--43--- 2---5--- 8--75--- 6--58--- 9-8-7-6- 5-5-5...', b: '1 4 1 5 1 4 5 5',
    solo: ['koper', 'accordeon'], dub: '_koper', bas: ['tuba', '1.5.1.5.'], beg: ['accordeon', '.x.x.x.x'], tapijt: 'koor', slag: 'kick 8...8... klap 7.7.777. roffel ....5.55 snare ..6...6. bekken/4 5.......' },
  prinses: { t: 62, m: 6, bpm: 132, v: 1.2,
    A: "3---5- 8---7- 6---8- 5----- 4---6- 5---3- 2-3-4- 3-----", a: '1 6 4 1 2 1 5 1',
    B: "6---7- 8---6- 5---6- 5---3- 4---5- 6b---4- 5-6-7- 9-----", b: '4 4 1 1 2 4m 5 5',
    solo: ['doos', 'strijk'], dub: 'fluit', bas: ['bas', '1.....'], beg: ['harp', '..x.x.'], tapijt: 'strijk', slag: 'tri/2 4..... shaker ..3.3. borstel 3.....' },
  race: { t: 64, l: 'dor', bpm: 138, v: 1.15, mv: 1.35,
    A: '1.13.14. 5.54.3.. 1.13.14. 3.31.7,.. 1.13.14. 5.57.8.. 8.76.54. 1-..1.1.', a: '1 1 1 4/7 1 1 4/7 1',
    B: "5---7--- 9---8-7- 6---8--- 5------- 5---7--- 9---8-7- 8-8-9-9- 3'---9---", b: '3 7 4 1 3 7 4/7 1/7',
    solo: ['puls', 'synth'], dub: 'gitaar', bas: ['synthbas', '11.11.11'], beg: ['gitaar', 'x..x..x.'], tapijt: 'synth', slag: 'kick 8...8... snare ..7...7. hat 5454 shaker 2323 bekken/8 5.......' },
  zeemeermin: { t: 64, m: 6, bpm: 112, v: 1,
    A: '1-23-5 6--5-- 1-23-5 2----- 3-45-8 7--6-- 5-43-2 1-----', a: '1 4/1 1 5 1 3/4 1/5 1',
    B: '8--7-6 5--3-- 6--5-4 3----- 8--7-6 5--8-- 9-87-6 5-----', b: '4 1 2 6 4 1 2/5 5',
    solo: ['koor', 'fluit'], dub: 'klok', bas: ['bas', '1..5..'], beg: ['harp', '123432'], tapijt: 'strijk', slag: 'shaker 3.23.2 tri/4 4..... golf/2 4.....' },
  brandweer: { t: 65, bpm: 126, v: 0.87, mv: 1.25,
    A: '5.3.5.3. 5-6-8--- 5.3.5.3. 4-3-2--- 5.3.5.3. 5-6-8--- 9-8-7-9- 8---....', a: '1 1/4 1 5 1 1/4 5 1',
    B: "8.8.6.6. 8-6-5--- 4.4.6.6. 5---3--- 8.8.6.6. 8-9-3'--- 9-9-8-6- 7-5-7...", b: '4 1 2 1 4 1 2 5',
    solo: ['klarinet', 'koper'], dub: '_koper', bas: ['tuba', '1.5.1.5.'], beg: ['banjo', '.x.x.x.x'], tapijt: 'accordeon', slag: 'kick 7...7... snare 32623263 klok/2 6...6...' },
  atelier: { t: 65, bpm: 96, z: .2, v: 1,
    A: '3.5.6-5- 3.5.2--- 3.5.6-8- 7-6-5--- 6-5-3-5- 4-3-1--- 2.3.4-7,- 1-------', a: '1 5 1/4 5/1 4/1 2/1 5 1',
    B: '4-5-6--- 5-3-1--- 4-5-6-8- 5------- 6-7-8--- 7-6-5--- 4-3-2-4- 5-------', b: '4 1 4 1 6 3 2 5',
    solo: ['fluitje', 'marimba'], dub: 'klok', bas: ['bas', '1...5...'], beg: ['uke', 'x..x.xx.'], tapijt: 'strijk', slag: 'borstel ..4...4. shaker 3232 kick 4.......' },
  // Voor de kist opengaat: hartslag en tromgeroffel, in de toonsoort van het thema dat net klonk.
  spannend: { t: 0, bpm: 112, v: 2, A: '........ ........ ........ ........', a: '5 5 5 5', B: '........ ........ ........ ........', b: '5 5 5 5', solo: ['strijk', 'strijk'], dub: '', bas: ['pizz', '1..1....'], beg: ['strijk', ''], tapijt: 'strijk', slag: 'pauk 8..6.... roffel 5454545454545454' }
};
T.film = { ...T.huis, bpm: 114, z: 0, solo: ['koper', 'fluit'], dub: '+klok', bas: ['tuba', '1...5...'], beg: ['pizz', 'x.xxx.x.'], slag: 'kick 7...6... roffel ..5.3353 tamb 4343 bekken/8 4.......' };

const graad = (x, t, l) => { const k = x[0] - 1; let m = t + l[k % 7] + 12 * (k / 7 | 0); for (const c of x.slice(1)) m += { "'": 12, ',': -12, '#': 1, b: -1 }[c] || 0; return m; };
const akkoord = (x, t, l) => { const k = x[0] - 1, g = graad(x, t, l), op = j => l[(k + j) % 7] + 12 * ((k + j) / 7 | 0) - l[k], vast = /[!m]/.test(x); return [g, g + (x.includes('!') ? 4 : x.includes('m') ? 3 : op(2)), g + (vast ? 7 : op(4))]; };
const inVak = (m, laag) => laag + ((m - laag) % 12 + 12) % 12;
const leesWijs = s => s.split(' ').map(q => { const r = []; let p = 0, h = 1; for (const [x] of q.matchAll(/[1-9][#b',]*|[-.()]/g)) { if (x === '(') h = .5; else if (x === ')') h = 1; else { if (x === '-') { if (r.length) r[r.length - 1].d += h; } else if (x !== '.') r.push({ x, t: p, d: h }); p += h; } } r.lengte = p; return r; });
const leesSlag = s => { const q = s.split(' '), r = []; for (let i = 0; i < q.length; i += 2) { const [n, om = 1] = q[i].split('/'); r.push({ n, om: +om, p: q[i + 1] }); } return r; };
const af = new Map(); // voorgelezen liedjes
function lied(naam) {
  let d = af.get(naam); if (d && naam !== 'spannend') return d; const o = T[naam], m = o.m || 8, t = o.t || grond.t, l = o.t ? L[o.l || 'gr'] : grond.l;
  d = { ...o, m, t, l, A: leesWijs(o.A), B: leesWijs(o.B), a: o.a.split(' '), b: o.b.split(' '), slag: leesSlag(o.slag) }; d.vul = (d.slag.find(x => /roffel|snare|conga|tom|hout/.test(x.n)) || {}).n; d.stoer = /snare|roffel|bekken/.test(o.slag); af.set(naam, d); return d;
}

/* ---------- 3 speler ---------- */
let klok = 0, nu = null, stand = 2, grond = { t: 67, l: L.gr };
const teken = (s, i, m) => s ? s[Math.round(i * s.length / m)] : '.';
// Schrijft een maat uit: rijtjes van [groep, instrument, toon, begin, duur, kracht, vorige toon]. Tijden in achtsten.
// Vorm: A A B A en dan vier maten adempauze. In de tweede ronde wisselen de instrumenten.
function maat(d, nr, laag, sp) {
  const r = [], i = nr % 36, deel = i >> 3, b = i % 8, ronde = nr / 36 | 0, B = deel === 2, w = B ? d.B : d.A, ak = (B ? d.b : d.a)[b % d.a.length].split('/').map(x => akkoord(x, d.t, d.l)), m = d.m, rust = laag === 'rustig', druk = laag === 'druk';
  const bij = t => ak[ak.length > 1 && t >= m / 2 ? 1 : 0], ligging = t => bij(t).map(x => inVak(x, 57)).sort((x, y) => x - y);
  const solo = d.solo[(ronde + B) % 2], tweede = d.solo[(ronde + B + 1) % 2];
  if (!rust && deel < 4) {
    let van = 0; const onder = d.dub[0] === '_', altijd = d.dub[0] === '+', dub = d.dub.replace(/[_+]/, ''), vol = deel === 1 || deel === 3 || druk;
    for (const [j, n] of w[b % w.length].entries()) {
      const z = w[b % w.length][j + 1], h = graad(n.x, d.t, d.l), v = (d.mv || 1) * (.9 + .16 * Math.sin((b + n.t / m) / 8 * Math.PI)) * (n.t % 4 === 0 ? 1 : n.t % 2 === 0 ? .92 : .84), lang = z && z.x === n.x ? n.d * .7 : n.d - (n.d > 1 ? .12 : .06); r.push(['m', solo, h, n.t, lang, v, van]); van = h;
      if (n.d > 2 && /marimba|xylo|steel|banjo/.test(solo)) for (let k = 1; k < n.d * 2 - 1; k++) r.push(['m', solo, h, n.t + k / 2, .5, v * (.38 + .2 * (k % 2))]); // lange tonen roffelen
      if (dub && (vol || altijd) && !onder) r.push(['m', dub, h + 12 > 91 ? h : h + 12, n.t, lang, v * .36]);
      if ((onder && vol) || deel === 3) { const q = bij(n.t).map(x => inVak(x, h - 15)).filter(x => h - x > 2).sort((x, y) => y - x)[0]; if (q) r.push(['m', onder ? dub : solo, q, n.t, lang, v * .42]); }
      if (vol && n.d >= 3 && n.t + n.d >= m - 1) { const q = ligging(n.t), a = n.t + n.d; [q[1], q[2], q[0] + 12].forEach((x, j) => r.push(['h', tweede === 'koor' || tweede === 'theremin' ? 'glas' : tweede, x + 12, a - 1.5 + j / 2, .5, .3])); }
    }
  }
  if (rust && b < 2 && (i >> 3) % 2 === 0) for (const n of w[b]) if (n.d >= 1 && n.t % 2 === 0) r.push(['h', 'vibra', graad(n.x, d.t, d.l), n.t, 3, .5]); // een vleugje van het wijsje, zodat je weet waar je bent
  const [bi, bp] = d.beg, pat = rust ? (m === 8 ? '1.2.4.3.' : '1.23.2') : bp, stil = K[bi][2];
  for (let j = 0; j < pat.length; j++) {
    const x = pat[j], t = j * m / pat.length; if (x === '.') continue; const q = ligging(t); q.push(q[0] + 12, q[1] + 12);
    if (x === 'x') q.slice(0, 3 + (d.m === 8 && !stil)).forEach((h, k) => r.push(['h', bi, h, t + (stil ? 0 : (j % 4 ? 3 - k : k) * .045), stil ? .7 : 1.9, (j % 4 ? .5 : .62)]));
    else r.push(['h', rust && stil ? 'harp' : bi, q[x - 1] + (rust ? 12 : 0), t, 2.4, rust ? (/pizz|gitaar|banjo/.test(bi) ? 1 : .8) : .62]);
  }
  const [sx, sb] = d.bas, si = rust ? 'bas' : sx; for (let j = 0; j < sb.length; j++) {
    const x = sb[j]; if (x === '.' || (rust && j % (m / 2))) continue; const c = bij(j), g = inVak(c[0], 40), q = x === '1' ? g : x === '3' ? g + c[1] - c[0] : x === '8' ? g + 12 : g + 7 > 53 ? g - 5 : g + 7; r.push(['b', si, q, j, rust ? 3 : 1.6, rust ? .55 : j ? .8 : 1]);
  }
  if (d.tapijt && (B || deel === 3 || rust || sp > .5 || !d.beg[1])) ak.forEach((_, k) => ligging(k * m / 2).forEach(h => r.push(['t', d.tapijt, h, k * m / 2, m / ak.length + .1, rust ? .8 : 1])));
  if (!rust) {
    for (const s of d.slag) if (nr % s.om === 0) for (let j = 0; j < s.p.length; j++) if (s.p[j] !== '.') r.push(['s', s.n, 0, j * m / s.p.length, 0, s.p[j] / 9 * (.9 + sp * .15)]);
    if (druk) for (let j = 0; j < m * 2; j++) r.push(['s', 'shaker', 0, j / 2, 0, j % 4 === 2 ? .5 : .26]);
    if (d.vul && (b === 7 || (deel === 4 && b === 3))) for (let j = 0; j < 4; j++) r.push(['s', d.vul, 0, m - 2 + j / 2, 0, .4 + j * .13]);
    if (b === 0 && deel < 4 && deel !== 1 && nr) r.push(['s', d.stoer ? 'bekken' : 'tri', 0, 0, 0, .35]);
  }
  return r;
}
const MIX = { m: [.5, 0, .2], h: [.34, -.28, .22], b: [.5, 0, .02], s: [.72, .14, .08], t: [.09, .3, .4] }; // per groep: sterkte, links/rechts, galm
const knopje = (v, naar) => { const g = ac.createGain(); g.gain.value = v; if (naar) g.connect(naar); return g; };
function opstel(ctx) {
  if (zaal && ac === ctx) return zaal; ac = ctx; nu = null;
  // Eindtrap: een begrenzer en een zachte bovengrens, zodat stem, muziek en effecten samen nooit kraken.
  const eind = ac.createWaveShaper(), c = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = i / 1024 - 1, a = Math.abs(x); c[i] = Math.sign(x) * (a < .7 ? a : .7 + .16 * Math.tanh((a - .7) / .16)); } eind.curve = c; eind.connect(ac.destination);
  const pers = (dr, ver, aan, los, na, naar) => { const p = ac.createDynamicsCompressor(); p.threshold.value = dr; p.knee.value = 4; p.ratio.value = ver; p.attack.value = aan; p.release.value = los; p.connect(knopje(na, naar)); return p; };
  const grens = pers(-4, 20, .002, .12, .77, eind), hard = knopje(HARD[stand], grens), duik = knopje(1, hard), praat = knopje(1, duik), ruimte = ac.createBiquadFilter(), lijm = pers(-22, 3, .012, .2, .5, ruimte), laag = ac.createBiquadFilter();
  ruimte.type = 'peaking'; ruimte.frequency.value = 1900; ruimte.Q.value = .7; ruimte.connect(praat); laag.type = 'highpass'; laag.frequency.value = 50; laag.connect(lijm);
  const galm = ac.createConvolver(), n = Math.ceil(ac.sampleRate * 1.3), ir = ac.createBuffer(2, n, ac.sampleRate); // een zelfgemaakt zaaltje
  for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k), z = ruis(101 + k * 50); let l = 0; for (let i = ac.sampleRate * .012 | 0; i < n; i++) { const s = i / ac.sampleRate; l += (z() - l) * Math.max(.12, .75 - s * .7); d[i] = l * Math.exp(-5.2 * s); } }
  galm.buffer = ir; const galmMuz = knopje(1, galm); galm.connect(laag); const fx = knopje(.8, grens); fx.connect(knopje(.14, galm));
  return zaal = { grens, hard, duik, praat, ruimte, muz: laag, galm: galmMuz, fx, stem: knopje(1.1, grens) };
}
const HARD = [0, .5, 1];
// Speelt een klank. p = het stuk waar hij bij hoort, van = vorige toon (dan glijdt hij ernaartoe).
function noot(naar, i, m, t, d, v, van) {
  const k = klank(i, m), s = ac.createBufferSource(), g = ac.createGain(), aan = K[i][2], r = K[i][3] || .06, f = k.f ? HZ(m) / k.f : 1; s.buffer = k.b; s.playbackRate.value = f; v *= K[i][0]; t = Math.max(t, ac.currentTime);
  if (van && van !== m && i === 'theremin') { s.playbackRate.setValueAtTime(HZ(van) / k.f, t); s.playbackRate.exponentialRampToValueAtTime(f, t + .1); }
  let eind = t + k.b.duration / f;
  if (aan) { s.loop = true; s.loopStart = .2; s.loopEnd = 1.2; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + aan); g.gain.setTargetAtTime(v * .78, t + aan, .25); }
  else g.gain.setValueAtTime(v, t);
  if (d) { const u = Math.max(t + d, t + aan + .01 || 0); if (aan || u < eind) { g.gain.setTargetAtTime(0, aan ? u : t + d, r); eind = Math.min(aan ? 1e9 : eind, (aan ? u : t + d) + r * 6); } }
  s.connect(g).connect(naar); s.onended = () => g.disconnect(); s.start(t); s.stop(eind);
}
const zwaai = (x, z) => { const i = Math.floor(x), f = x - i; return i % 2 ? i + z + f * (1 - z) : i + f * (1 + z); };
function plan() {
  const p = nu; if (!p || !p.b) return; const n = ac.currentTime; if (p.t < n + .01) p.t = n + .05;
  while (p.t < n + .45) {
    const d = p.d, druk = p.laag === 'druk', E = 30 / (d.bpm * (1 + p.sp * .08 + (druk ? .05 : 0)));
    for (const [g, i, m, t, du, v, van] of maat(d, p.nr, p.laag, p.sp)) noot(p.b[g], i, m, p.t + zwaai(t, d.z || 0) * E + (g === 'h' ? Math.random() * .008 : 0), du * E, v * (.94 + Math.random() * .1), van);
    p.t += d.m * E; p.nr++;
  }
}
const LAAG = { vol: 1, druk: 1.06, rustig: 1.15 }, sterkte = p => LAAG[p.laag] * (p.laag === 'rustig' ? 1 : p.d.v);
const naar = (par, v, t) => { const n = ac.currentTime; par.cancelScheduledValues(n); par.setValueAtTime(par.value, n); par.setTargetAtTime(v, n, t); };
// Rekent alvast uit wat een liedje nodig heeft, in kleine hapjes zodat het scherm niet blijft hangen.
const nodig = d => { if (d.nodig) return d.nodig; const s = new Map(); for (let n = 0; n < 72; n++) for (const l of n < 8 ? ['vol', 'rustig'] : ['vol']) for (const [, i, m] of maat(d, n, l, 1)) s.set(i + wortel(i, m), [i, m]); return d.nodig = [...s.values(), ['shaker', 0]]; };
async function voor(ctx, naam, eerst) {
  opstel(ctx); const l = nodig(lied(naam)); let t0 = performance.now(), n = 0;
  if (potje.size > 150) { const s = new Set(l.map(([i, m]) => i + wortel(i, m))); for (const k of potje.keys()) if (!s.has(k)) potje.delete(k); } // oude themas opruimen
  for (const [i, m] of l) { if (potje.has(i + wortel(i, m))) continue; klank(i, m); if (eerst && ++n === 14) eerst(); if (performance.now() - t0 > 12) { await new Promise(ok => setTimeout(ok, 0)); t0 = performance.now(); } }
  if (eerst) eerst();
}
function speel(ctx, thema, sp = 0, laag = 'vol') {
  if (!T[thema]) return; opstel(ctx);
  if (nu && nu.thema === thema) { const p = nu; p.sp = sp; if (p.laag === laag) return; const rust = laag === 'rustig'; if (p.laag === 'rustig') p.nr = 0; p.laag = laag; if (p.b) { naar(p.uit.gain, sterkte(p), .25); naar(p.b.m.gain, rust ? 0 : MIX.m[0], rust ? .2 : .02); naar(p.b.s.gain, rust ? 0 : MIX.s[0], rust ? .2 : .02); } return; }
  const oud = nu, d = lied(thema), p = nu = { thema, sp, laag, nr: 0, d }; if (d.v && T[thema].t) grond = { t: d.t, l: d.l }; if (oud) weg(oud);
  const begin = () => {
    if (nu !== p || p.b) return; p.uit = knopje(sterkte(p), zaal.muz); p.galm = knopje(1, zaal.galm); p.b = {};
    for (const g in MIX) { const [v, lr, ga] = MIX[g], k = p.b[g] = knopje((g === 'm' || g === 's') && p.laag === 'rustig' ? 0 : v); if (lr && ac.createStereoPanner) { const s = ac.createStereoPanner(); s.pan.value = lr; k.connect(s).connect(p.uit); } else k.connect(p.uit); if (ga) k.connect(knopje(ga, p.galm)); }
    p.t = ac.currentTime + (oud ? .22 : .12); plan();
  };
  if (!klok) klok = setInterval(plan, 100); voor(ctx, thema, begin);
}
function weg(p, t = .14) { if (!p.b) return; naar(p.uit.gain, 0, t); naar(p.galm.gain, 0, t); setTimeout(() => { p.uit.disconnect(); p.galm.disconnect(); }, 1500); }
// Langzaam wegzakken als niemand meer tikt, en weer terugkomen.
let slaapT = 0;
function sluimer() { if (!nu || !nu.uit) return stop(); naar(nu.uit.gain, 0, 1.7); naar(nu.galm.gain, 0, 1.7); slaapT = setTimeout(() => stop(.05), 5500); }
function wakker() { clearTimeout(slaapT); if (nu && nu.uit) { naar(nu.uit.gain, sterkte(nu), .3); naar(nu.galm.gain, 1, .3); } }
function stop(t) { clearInterval(klok); klok = 0; if (nu) { const p = nu; nu = null; weg(p, t); } }
// Zachter terwijl er iemand praat, met extra ruimte rond de klinkers en medeklinkers.
const zacht = aan => { if (zaal) { naar(zaal.praat.gain, aan ? .36 : 1, aan ? .06 : .35); naar(zaal.ruimte.gain, aan ? -5 : 0, .1); } };
const zetStand = n => { stand = n; if (zaal) naar(zaal.hard.gain, HARD[n], .1); };

/* ---------- 4 effecten ---------- */
// Het herkenningswijsje van de app: 1 1 3 2 6 5. Ook in de film, op het beginscherm, bij 'gevonden' en bij de schat.
const MOTIEF = [['1', 0, 1], ['1', 1, 1], ['3', 2, 1], ['2', 3, 1], ['6', 4, 2], ['5', 6, 2]];
const blij = () => { const m = grond.t + (grond.l[2] === 3 ? 3 : 0); return 66 + ((m - 66) % 12 + 12) % 12; }; // bij een droevige toonsoort het vrolijke broertje
const fx = (i, m, na, d, v, van) => noot(zaal.fx, i, m, ac.currentTime + .005 + na, d, v, van);
const g1 = (x, o = 0) => graad(x, blij() + o, L.gr);
const duik = (s, v = .3) => { const p = zaal.duik.gain, n = ac.currentTime; p.cancelScheduledValues(n); p.setValueAtTime(p.value, n); p.setTargetAtTime(v, n, .03); p.setTargetAtTime(1, n + s, .3); };
const trap = (i, rij, g, d, v, na = 0) => rij.forEach((x, j) => fx(i, g1(x), na + j * g, d, v));
const slaak = (x, na, d, v) => akkoord(x, blij() - 12, L.gr).forEach((m, k) => { fx('koper', m, na, d, v); fx('harp', m + 12, na + k * .02, 1.2, v); fx('harp', m + 24, na + .06 + k * .02, 1.2, v); });
let toer = 0;
const EF = {
  knop() { const x = ['1', '5', '3', '6'][toer++ % 4]; fx('marimba', g1(x), 0, .25, .4); fx('knip', 0, 0, 0, .2); },
  goed() { trap('marimba', ['1', '3', '5'], .07, .4, .45); trap('klok', ['8', "3'"], .09, .8, .28, .2); fx('tamb', 0, .2, 0, .3); },
  fout() { fx('fagot', g1('4', -12), 0, .13, .5); fx('fagot', g1('2', -12), .17, .3, .5, g1('4', -12)); fx('conga', 0, 0, 0, .3); fx('congal', 0, .17, 0, .4); }, // een grappige 'o-oh', geen straf
  foto() { fx('knip', 0, 0, 0, .7); fx('snare', 0, .012, 0, .28); fx('knip', 0, .085, 0, .5); fx('hat', 0, .09, 0, .4); trap('klok', ['5', '8'], .08, .6, .26, .13); },
  gevonden(e = .125) { duik(12 * e); MOTIEF.forEach(([x, t, d]) => { fx('koper', g1(x), t * e, d * e * .85, .42); fx('klok', g1(x, 12), t * e, d * e, .22); }); slaak('1', 0, .3, .16); slaak('4', 4 * e, .2, .16); trap('klok', ['8', "3'", "5'"], .06, 1.2, .3, 8 * e); slaak('1', 8 * e, .5, .26); fx('tamb', 0, 8 * e, 0, .4); fx('kick', 0, 0, 0, .5); fx('kick', 0, 8 * e, 0, .6); },
  sterren(n = 3) { for (let j = 0; j < n; j++) { const t = j * .2; fx('klok', g1(['5', '8', "3'"][j]), t, 1.2, .4); fx('glas', g1(['8', "3'", "5'"][j]), t + .05, .5, .2); fx('tri', 0, t, 0, .12); } },
  kaartstuk() { fx('borstel', 0, 0, 0, .5); fx('borstel', 0, .1, 0, .3); trap('harp', ['5,', '1', '2', '5'], .07, 1, .5, .1); },
  kist1() { fx('kick', 0, 0, 0, .8); fx('tom', 0, .05, 0, .6); fx('hout', 0, .12, 0, .7); fx('snare', 0, .05, 0, .3); fx('fagot', g1('5', -12), .02, .25, .5); },
  kist2() { fx('kick', 0, 0, 0, .8); fx('tom', 0, .05, 0, .7); for (let j = 0; j < 22; j++) { fx('roffel', 0, .15 + j * .048, 0, .1 + j * .03); if (j % 4 === 0) fx('pauk', 0, .15 + j * .048, .2, .15 + j * .025); } },
  kist3() { EF.klaar(); fx('bekken', 0, 0, 0, .7); fx('pauk', 0, 0, 1, .8); trap('harp', ['1', '2', '3', '5', '6', '8', '9', "3'", "5'", "6'", "8'"], .035, 1.2, .34); },
  klaar(e = .15) { duik(20 * e, .12); EF.gevonden(e); duik(20 * e, .12); trap('koper', ['5', '7'], 2 * e, e * 1.7, .4, 10 * e); trap('klok', ['5', '7'], 2 * e, e * 1.7, .24, 10 * e); slaak('5', 10 * e, .3, .2); slaak('1', 14 * e, .9, .3); fx('koper', g1('8'), 14 * e, .9, .42); trap('klok', ['8', "3'", "5'", "8'"], .07, 1.4, .3, 14 * e); fx('bekken', 0, 14 * e, 0, .5); fx('kick', 0, 14 * e, 0, .8); for (let j = 0; j < 8; j++) fx('roffel', 0, (10 + j / 2) * e, 0, .15 + j * .05); },
  stap() { fx(toer++ % 2 ? 'congal' : 'conga', 0, 0, 0, .8); fx('borstel', 0, 0, 0, .45); }, fladder() { for (let i = 0; i < 5; i++) fx('borstel', 0, i * .09, 0, .5 - i * .06); },
  kraa() { for (let i = 0; i < 2; i++) { const t = ac.currentTime + i * .24, o = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(620, t); o.frequency.exponentialRampToValueAtTime(330, t + .17); l.type = 'bandpass'; l.frequency.value = 1300; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.95, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .19); o.connect(l).connect(g).connect(zaal.fx); o.start(t); o.stop(t + .22); } }
};
// Losse tonen uit de app staan in C groot. Hier worden ze omgezet naar de toonsoort die nu klinkt.
const toon = (rij, g = .13) => rij.forEach((f, i) => { const m = Math.round(69 + 12 * Math.log2(f / 440)) - 72, o = Math.floor(m / 12), x = '112233445667'[m - o * 12]; const h = graad(x, blij() + 12 * o, L.gr); fx('marimba', h, i * g, .5, .36); if (f > 500) fx('klok', h, i * g, .5, .16); });

/* ---------- 5 voor de rest van de app ---------- */
// speel(ctx, thema, spanning 0..1, 'vol' | 'rustig' | 'druk'), stop(), zacht(praat er iemand?), doe('goed'), toon([Hz], pauze), stand(0 uit, 1 zacht, 2 gewoon), uit(ctx) = hier de stem op aansluiten
window.Muziek = { speel, stop, sluimer, wakker, zacht, doe: (n, x) => { if (zaal && EF[n]) EF[n](x); }, toon: (c, r, g) => { opstel(c); toon(r, g); }, stand: zetStand, uit: c => opstel(c).stem, voor, T, nu: () => nu && [nu.thema, nu.laag, nu.nr], _: { K, klank, maat, lied, graad, akkoord, opstel, potje, L, MIX } };
}
