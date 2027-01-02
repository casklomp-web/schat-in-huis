/* De openingsfilm: één vlucht van ver buiten tot in de kamer en weer terug, 15,6 seconden.
   Alles hangt aan de tijd t. Zo lopen beeld, stem (f-0, f-1, f-2, f-6) en muziek (muziek/kort.mp3) gelijk.
   Het wordt op een canvas getekend: dan blijft elke lijn scherp, ook als we van heel ver naar heel dichtbij gaan. */
{
const K = '#231815', Y = '#FFC629', R = '#E8412A', W0 = '#fff', HOUT = '#C98B55', D = window.SchatPreview._;
const stil = matchMedia('(prefers-reduced-motion: reduce)').matches, EIND = 15.6, TAU = Math.PI * 2;
// Wat er gezegd wordt, en wanneer. rust: het stilstaande beeld voor wie liever geen beweging heeft.
// De eerste zin hoort bij de titel; de andere staan op een kaart, tot de stem klaar is.
const ZIN = [[.55, 'Er valt een schat in jullie huis!', 1.75, 3], [4.8, 'Papa of mama maakt foto’s en verstopt de schat.', 8.1, 8.25], [8.45, 'Dan mogen jullie! Raad jij de plek?', 9.7, 11.1], [12.5, 'Schat gevonden! Speel je mee?', EIND, 1e9]], KNOP = 14.35;

/* ---------- rekenen ---------- */
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, u) => a + (b - a) * u, deel = (t, a, b) => klem((t - a) / (b - a));
const glij = u => u * u * (3 - 2 * u), inuit = u => u < .5 ? 4 * u * u * u : 1 - (2 - 2 * u) ** 3 / 2, uit3 = u => 1 - (1 - u) ** 3, in2 = u => u * u, in3 = u => u * u * u;
const veer = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2 ** (-9 * u) * Math.sin((u * 8 - .75) * TAU / 3), plop = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2;
const boog = (a, b, h, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u) - h * 4 * u * (1 - u)];
const toeval = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const kl = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)), meng = (a, b, u) => { const p = kl(a), q = kl(b); return `rgb(${p.map((x, i) => Math.round(mix(x, q[i], u))).join()})`; };

/* ---------- tekenen ---------- */
let c, B = 0, H = 0, cam = { x: 0, y: 0, s: 1, mx: 0, my: 0 };
const paden = new Map(), pad = d => { let p = paden.get(d); if (!p) paden.set(d, p = new Path2D(d)); return p; };
const P = (d, f, sw = 4, s = K) => { const p = d instanceof Path2D ? d : pad(d); if (f) { c.fillStyle = f; c.fill(p); } if (sw) { c.lineWidth = sw; c.strokeStyle = s; c.stroke(p); } };
const rond = (x, y, r, f, sw = 4, s = K) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (sw) { c.lineWidth = sw; c.strokeStyle = s; c.stroke(); } };
const vak = (x, y, w, h, f, sw = 4, r = 0, s = K) => { c.beginPath(); if (r) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); if (f) { c.fillStyle = f; c.fill(); } if (sw) { c.lineWidth = sw; c.strokeStyle = s; c.stroke(); } };
const lijn = (l, sw, s = K) => { c.beginPath(); l.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0], p[1])); c.lineWidth = sw; c.strokeStyle = s; c.stroke(); };
const op = (x, y, s, f, rot = 0, sy = s) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(s, sy); f(); c.restore(); };
const gloed = (x, y, r, kleur, a = 1) => { if (a <= 0 || r <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${kleur},${a})`); g.addColorStop(.45, `rgba(${kleur},${a * .38})`); g.addColorStop(1, `rgba(${kleur},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const STER = 'M0 -11L3.200 -3.800 11 -2.900 5.200 2.300 6.900 10 0 6 -6.900 10 -5.200 2.300 -11 -2.900 -3.200 -3.800Z', TWINKEL = 'M0 -10Q1.500 -1.500 10 0Q1.500 1.500 0 10Q-1.500 1.500 -10 0Q-1.500 -1.500 0 -10Z';
const ster = (x, y, s, rot = 0, f = Y) => s > .02 && op(x, y, s, () => P(STER, f, 2.6), rot), twinkel = (x, y, s, f = '#fff', rot = 0) => s > .02 && op(x, y, s, () => P(TWINKEL, f, 0), rot);

// Leest een tekening van de app (svg) één keer in, als lijst van vormen. Zo spelen dezelfde figuren en meubels mee.
const lees = s => {
  const g = new DOMParser().parseFromString(s.startsWith('<svg') ? s.replace(/^<svg(?![^>]*xmlns)/, '<svg xmlns="http://www.w3.org/2000/svg"') : `<svg xmlns="http://www.w3.org/2000/svg">${s}</svg>`, 'image/svg+xml').documentElement;
  const loop = (e, v) => {
    const a = n => e.getAttribute(n), w = { f: a('fill') ?? v.f, s: a('stroke') ?? v.s, sw: a('stroke-width') ?? v.sw }, k = { cls: a('class') || '', op: +(a('opacity') || 1) }, n = e.tagName;
    if (n === 'svg' || n === 'g') k.kids = [...e.children].map(x => loop(x, w)).filter(Boolean);
    else { const q = new Path2D(); if (n === 'path') k.p = new Path2D(a('d')); else if (n === 'circle') q.arc(+a('cx'), +a('cy'), +a('r'), 0, TAU); else if (n === 'ellipse') q.ellipse(+a('cx'), +a('cy'), +a('rx'), +a('ry'), 0, 0, TAU); else if (n === 'rect') q.roundRect(+a('x') || 0, +a('y') || 0, +a('width'), +a('height'), +a('rx') || 0); else return null; k.p = k.p || q; k.f = w.f === 'none' ? null : w.f; k.sw = w.s === 'none' ? 0 : +w.sw; k.s = w.s; }
    return k;
  };
  return loop(g, { f: 'none', s: K, sw: 4 });
};
const weg = /\bm[012]\b/, toon = (k, mond = 'm0') => { const m = k.cls.match(weg); if (m && m[0] !== mond) return; if (k.op < 1) { c.save(); c.globalAlpha *= k.op; } if (k.kids) for (const x of k.kids) toon(x, mond); else P(k.p, k.f, k.sw, k.s); if (k.op < 1) c.restore(); };
const voorraad = {}, IC = n => voorraad[n] = voorraad[n] || lees(D.ICON[n]), FIG = n => voorraad['f' + n] = voorraad['f' + n] || lees(window.figuurSvg(n));
const ding = (n, x, y, b, rot = 0, sy = 1) => op(x + b / 2, y + b, b / 100, () => { c.translate(-50, -100); toon(IC(n)); }, rot, b / 100 * sy); // draait en veert om het midden van de onderkant
const figuur = (n, x, y, b, mond = 'm1', rot = 0, sy = 1) => b > .5 && op(x, y, b / 100, () => { c.translate(-50, -96); toon(FIG(n), mond); }, rot, b / 100 * sy);

/* ---------- mensen ---------- */
// Poppetje met de voeten op (0,0). Handen en voeten wijs je aan; ellebogen en knieën rekenen we uit.
const buig = (ax, ay, bx, by, l, kant) => { let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || .01; const m = 2 * l * .999; if (d > m) { dx *= m / d; dy *= m / d; d = m; } const h = Math.sqrt(l * l - d * d / 4); return [[ax + dx / 2 - dy / d * h * kant, ay + dy / 2 + dx / d * h * kant], [ax + dx, ay + dy]]; };
const WIE = {
  mama: { groot: 1, shirt: '#8A5BD0', haar: '#A34A1C', broek: '#2B2358', staart: 1, huid: '#F2C29B' },
  noor: { shirt: R, haar: '#5A3320', broek: '#2F4E8C', staart: 1, huid: '#F2C29B' },
  sem: { shirt: '#2F8F5B', haar: K, broek: '#7A4FB0', huid: '#B97A4F' }
};
function mens(wie, h) {
  const m = WIE[wie], heup = m.groot ? -42 : -29, sch = m.groot ? -70 : -52, kop = m.groot ? -98 : -77, ks = m.groot ? .94 : 1, al = m.groot ? 16 : 14, bl = m.groot ? 21 : 14.5;
  op(h.x, h.y, h.s * (h.om ? -1 : 1), () => {
    const v = h.voet || [[-8, 0], [8, 0]], zak = h.zak || 0, hd = h.hand || [[-25, sch + 20], [25, sch + 20]];
    const been = i => { const [k, e] = buig(i ? 7 : -7, heup + zak, v[i][0], v[i][1] - 5, bl, i ? 1 : h.ren ? 1 : -1); const l = [[i ? 7 : -7, heup + zak], h.ren ? k : [(i ? 7 : -7) * .5 + k[0] * .5, k[1]], e]; lijn(l, 11.5); lijn(l, 5.5, m.broek); lijn([e, [e[0] + (h.ren || i ? 6 : -6), e[1]]], 11.5); };
    const arm = (i, boven) => { const [x, y] = hd[i], sx = i ? 13 : -13, [e, d] = buig(sx, sch + 5 + zak, x, y + zak, al, (i ? 1 : -1) * ((h.elle || [1, 1])[i])); const l = [[sx, sch + 5 + zak], e, d]; lijn(l, 11.5); lijn(l, 5.2, m.huid); const w = (h.houd || [])[i]; if (w) { c.save(); c.translate(d[0], d[1]); w(); c.restore(); } };
    been(0); been(1); if (!h.voor) arm(0); if (h.voor !== 2 && !h.rvoor) arm(1);
    c.save(); c.translate(0, zak); P(`M-15 ${heup + 2}V${sch + 6}Q-15 ${sch - 6} 0 ${sch - 6}T15 ${sch + 6}V${heup + 2}Z`, m.shirt); c.restore();
    op(0, kop + 20 + zak, ks, () => {
      c.translate(0, -20); if (m.staart) op(-20, -4, 1, () => P('M-2 -4Q-20 -6 -16 18Q-8 16 0 4Z', m.haar), (h.zwier || 0)); rond(0, 0, 24, m.huid); P('M-24 0Q-26 -26 0 -26T24 0Q14 -4 8 -14Q-4 -2 -24 0Z', m.haar);
      c.globalAlpha = .55; rond(-13, 11, 4.4, '#F2705E', 0); rond(17, 11, 4.4, '#F2705E', 0); c.globalAlpha = 1;
      const [kx, ky] = h.kijk || [0, 0], g = h.gezicht || 'lach', knip = h.dicht || 0;
      [-7, 10].forEach((x, i) => { if (knip === 3 || knip === i + 1) P(`M${x - 4 + kx} ${5 + ky}Q${x + kx} ${1 + ky} ${x + 4 + kx} ${5 + ky}`, null, 3); else { rond(x + kx, 4 + ky, g === 'oh' ? 3.8 : 3, K, 0); rond(x + kx + .9, 3 + ky, .9, '#fff', 0); } });
      c.save(); c.translate(kx * .6, ky * .6); if (g === 'lach') P('M-6 13Q2 21 10 13', null, 3.2); else if (g === 'oh') P('M-2 16a4.500 5.200 0 1 0 9 0a4.500 5.200 0 1 0 -9 0Z', '#7B1E22', 3); else { P('M-7 11H11Q11 23 2 23T-7 11Z', '#7B1E22', 3); P('M-2 20Q2 15 7 20Q2 24 -2 20Z', '#FF8D8D', 0); } c.restore();
    }, h.knik || 0);
    if (h.voor) arm(0); if (h.voor === 2 || h.rvoor) arm(1);
  }, h.rot || 0, h.s * (h.sy || 1));
}
const MOBIEL = (rot = 0) => () => { c.rotate(rot); vak(-8, -20, 17, 27, K, 0, 4); vak(-5, -16, 11, 18, '#A9D3F5', 0, 1.5); };
const LOEP = (g = 0) => () => { const oog = g > .4; c.scale(1 + g * .45, 1 + g * .45); lijn([[0, 2], [5, -12]], 8); rond(10, -25, 13, '#DDF3FF', 5); if (oog) { rond(10, -25, 7.5, '#fff', 2.5); rond(11, -24, 3.8, K, 0); } c.globalAlpha = .9; P('M2 -28Q4 -35 11 -35', null, 3, '#fff'); c.globalAlpha = 1; };
// Rennen: voeten en handen op de maat. f loopt door.
const ren = f => ({ ren: 1, voet: [0, 1].map(i => { const a = f + i * Math.PI; return [Math.cos(a) * 15 + 1, -Math.max(0, Math.sin(a)) * 13]; }), hand: [[-18 - Math.cos(f) * 9, -42 - Math.max(0, Math.cos(f)) * 8], [18 - Math.cos(f) * 9, -44 - Math.max(0, -Math.cos(f)) * 8]], zak: Math.abs(Math.sin(f)) * -4, rot: .1, zwier: .5 + Math.sin(f * 2) * .25 });
const juich = (t, d = 0) => { const u = ((t + d) * 1.9) % 1, j = 4 * u * (1 - u); return { dy: -j * 13, sy: 1 - (u < .12 || u > .9 ? .09 : -.03), voet: [[-8 - j * 4, -j * 3], [8 + j * 4, -j * 3]], hand: [[-34, -67 - j * 5], [34, -67 - j * 5]], elle: [-1, -1], gezicht: 'blij', zwier: j * .6 }; };
const KIST = (o = 0, licht = 0) => {
  if (licht) gloed(0, -36, 90, '255,214,90', licht);
  P('M-46 -34H46V-2Q46 4 40 4H-40Q-46 4 -46 -2Z', HOUT); P('M-30 -34V4M30 -34V4', null, 3.5);
  if (o > .05) { c.save(); c.globalAlpha = klem(o * 1.5); P('M-44 -35Q-34 -50 -22 -44Q-12 -56 0 -48Q14 -57 24 -45Q36 -50 44 -35Z', Y, 3.5); c.restore(); }
  c.save(); c.translate(-46 * 0, 0); c.translate(0, -34); c.translate(-6 * o, -32 * o); c.rotate(-.3 * o); c.translate(0, 34); P('M-48 -34V-46Q-48 -66 -26 -66H26Q48 -66 48 -46V-34Z', '#B5713A'); P('M-30 -66V-34M30 -66V-34', null, 3.5); if (o > .3) { /* slot blijft aan de bak */ } c.restore();
  P('M-6 -44H6Q10 -44 10 -40V-26Q10 -22 6 -22H-6Q-10 -22 -10 -26V-40Q-10 -44 -6 -44Z', Y); P('M0 -36V-30', null, 4);
};

/* ---------- de camera ---------- */
const STAND = [[0, 195, -128, 800, 1040], [2.4, 195, -62, 640, 850, glij], [4.8, 268, 237, 76, 88, inuit], [6.7, 268, 237, 74, 88, glij], [7.5, 290, 237, 80, 88, glij], [8.25, 292, 237, 76, 88, glij], [8.95, 104, 237, 82, 90, inuit], [9.85, 106, 237, 78, 90, glij], [10.7, 196, 237, 84, 90, glij], [11.5, 274, 237, 82, 90, glij], [11.98, 272, 244, 78, 82, in2], [12.3, 281, 240, 106, 92, uit3], [13.1, 250, 185, 165, 180, inuit], [15.3, 196, 127, 356, 366, inuit], [99, 196, 127, 356, 366, glij]];
const kader = (t, onder) => {
  let i = 1; while (i < STAND.length - 1 && t > STAND[i][0]) i++; const a = STAND[i - 1], b = STAND[i], u = b[5](deel(t, a[0], b[0])), vrij = H - onder, top = H > 560 ? 50 : 0;
  const S = k => Math.min(B / k[3], (vrij - top) / k[4]), sa = S(a), sb = S(b), s = sa * (sb / sa) ** u, r = Math.abs(1 / sa - 1 / sb), w = r < 1e-3 || Math.abs(Math.log(sb / sa)) < .5 ? u : (1 / sa - 1 / s) / (1 / sa - 1 / sb);
  let x = mix(a[1], b[1], w), y = mix(a[2], b[2], w), rot = 0; const kn = (t0, k) => { const v = t - t0; return v > 0 && v < .7 ? Math.exp(-v * 7) * Math.sin(v * 46) * k : 0; };
  y += (kn(2.4, 9) + kn(4.98, 2.2) + kn(12.02, 2.6)); x += kn(12.04, 1.6); rot = Math.sin(t * .9) * .006 * (1 - deel(t, 13, 15)); if (t > 8.3 && t < 9) rot += Math.sin(deel(t, 8.3, 8.95) * Math.PI) * .035;
  return { x, y, s, rot, mx: B / 2, my: top + (vrij - top) / 2 };
};
const wereld = f => { c.save(); c.translate(cam.mx, cam.my); c.rotate(cam.rot); c.scale(cam.s, cam.s); c.translate(-cam.x, -cam.y); f(); c.restore(); };
const ziet = (x, y, w, h) => { const b = B / 2 / cam.s + 8, h2 = H / cam.s; return x < cam.x + b && x + w > cam.x - b && y < cam.y + h2 && y + h > cam.y - h2; };

/* ---------- buiten ---------- */
let S0 = .5; // hoe groot alles staat bij het begin; daarmee schuiven verre dingen minder hard mee
function lucht(t, dag) {
  const g = c.createLinearGradient(0, 0, 0, H * .9); g.addColorStop(0, meng('#14113D', '#4FB2EF', dag)); g.addColorStop(.5, meng('#40318A', '#9AD6F8', dag)); g.addColorStop(.82, meng('#B06BB3', '#E4F6FF', dag)); g.addColorStop(1, meng('#F2A07F', '#F4FBFF', dag)); c.fillStyle = g; c.fillRect(0, 0, B, H);
  if (dag < 1) { const z = (cam.s / S0) ** .12; c.save(); c.globalAlpha = 1 - dag; c.translate(B / 2, H * .36); c.scale(z, z); for (let i = 0; i < 64; i++) { const x = (toeval(i) - .5) * B * 1.25, y = (toeval(i + 99) - .62) * H * .95, s = .6 + toeval(i + 7) * 1.5; c.globalAlpha = (1 - dag) * (.45 + .55 * Math.sin(t * (1.4 + toeval(i) * 2) + i * 2.1) ** 2); if (i % 9 === 0) twinkel(x, y, s * .55, '#fff'); else rond(x, y, s, '#fff', 0); } c.restore(); }
}
function maanzon(t, dag) {
  const m = Math.min(B, H), v = (cam.s / S0) ** .42, q = (cam.y - (-128)) * S0 * .25;
  if (dag < 1) { const x = B / 2 + m * .05 * v, y = cam.my + (40 - -128) * S0 * .62 * v - m * .1 - q * .2, r = m * .235 * v; c.save(); c.globalAlpha = 1 - dag; gloed(x, y, r * 2.5, '255,226,168', .55); rond(x, y, r, '#FFF1C4', 0); c.fillStyle = '#F6DFA0'; [[-.4, -.3, .17], [.35, -.05, .22], [-.12, .42, .13], [.3, .5, .09], [-.55, .2, .08]].forEach(k => { c.beginPath(); c.arc(x + k[0] * r, y + k[1] * r, k[2] * r, 0, TAU); c.fill(); }); c.restore(); }
  if (dag > 0) { const u = uit3(dag), x = B * .13, y = mix(H * .55, H > 560 ? H * .215 : H * .3, u), r = m * .062; c.save(); c.translate(x, y); c.rotate(t * .12); c.globalAlpha = dag * .5; c.fillStyle = '#FFE08A'; for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); c.beginPath(); c.moveTo(-r * .17, -r * 1.35); c.lineTo(r * .17, -r * 1.35); c.lineTo(0, -r * (1.85 + .15 * Math.sin(t * 3 + i))); c.fill(); } c.globalAlpha = dag; rond(0, 0, r, Y, 0); c.restore(); }
  const wolk = (x, y, s, a) => { c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); P('M0 20Q-2 6 12 7Q18 -6 32 1Q46 -4 48 9Q62 8 60 20Z', dag > .5 ? '#fff' : '#7C69BE', 0); c.restore(); }, z = (cam.s / S0) ** .2;
  [[-.42, .2, 1.5], [.3, .1, 1.1], [.16, .3, .8], [-.16, .06, .7]].forEach((k, i) => wolk(B / 2 + (k[0] * B + ((t * 7 * (1 + i * .3)) % B) * .25) * z, H * k[1] + (1 - z) * 60, k[2] * (B > 560 ? 1.5 : 1), mix(.4, .92, dag)));
}
const HEUVEL = [[.45, 176, 34, .0062, 0, '#5A4796', '#C4E7AE'], [.66, 206, 26, .0081, 2, '#3F3A80', '#A6D98A'], [1, 262, 15, .0104, 4.2, '#2C4A6B', '#86CB6E'], [1, 281, 5, .012, 1, '#27576A', '#6DB85C']];
const heuvelY = (k, x) => k[1] - Math.sin(x * k[3] + k[4]) * k[2] - Math.sin(x * k[3] * 2.3 + k[4] * 3) * k[2] * .3;
function heuvels(van, tot, dag) {
  for (let n = van; n < tot; n++) { const k = HEUVEL[n], s = S0 * (cam.s / S0) ** k[0], px = mix(195, cam.x, k[0]), py = mix(150, cam.y, 1); c.beginPath(); c.moveTo(-20, H + 20); for (let i = -2; i <= 42; i++) { const sx = i / 40 * B, wx = (sx - cam.mx) / s + px; c.lineTo(sx, cam.my + (heuvelY(k, wx) - py) * s); } c.lineTo(B + 20, H + 20); c.fillStyle = meng(k[5], k[6], dag); c.fill(); }
}
// Bomen, hek en lantaarns in de tuin: [x, y, grootte]
const BOOM = [[-310, 284, 96], [-215, 288, 120], [-120, 290, 84], [-52, 286, 66], [366, 284, 84], [440, 289, 112], [540, 288, 90], [640, 290, 124], [-430, 290, 118], [760, 290, 100], [-560, 290, 100], [900, 290, 120], [-700, 290, 120]];
const LAMP = [150, 240], BLOEM = Array.from({ length: 150 }, (_, i) => { const x = -620 + toeval(i + 200) * 1640, y = 328 + toeval(i + 400) ** 1.6 * 330; return [x, y, .5 + (y - 320) / 260, i % 5]; }).filter(b => Math.abs(b[0] - 195) > 40 + (b[1] - 300) * .62);
// Struiken langs de gevel en bloemen in het gras, zodat er van dichtbij ook buiten iets te zien is.
function groen(t, dag) {
  for (let i = 0; i < 24; i++) { const x = 60 + i * 11.8; if (x > 166 && x < 224 || !ziet(x - 9, 280, 18, 16)) continue; rond(x, 292 + Math.sin(i * 2.1) * 1.5, 7.5, meng(['#2B5A4F', '#33685A'][i % 2], ['#57AE55', '#6DBE5F'][i % 2], dag), 2.2); }
  for (let i = 0; i < 24; i++) { const x = 60 + i * 11.8; if (x > 166 && x < 224 || !ziet(x - 9, 280, 18, 16)) continue; const k = meng(['#B04A6E', '#B88A3A', '#9AA0D8'][i % 3], ['#FF6F91', '#FFC629', '#FFFFFF'][i % 3], dag); for (const [a, b] of [[-3, -2], [3.4, 1]]) { rond(x + a, 290 + b + Math.sin(i * 2.1) * 1.5, 2.1, k, 1.2); } }
  for (const [x, y, s, n] of BLOEM) if (ziet(x - 8, y - 14, 16, 16)) { const w = Math.sin(t * 1.5 + x) * 1.4; if (n > 2) { for (const a of [-3, 0, 3]) lijn([[x + a * s, y], [x + a * s * 1.7 + w * s, y - 8 * s]], 1.9 * s, meng('#3C7A78', '#4E9E4A', dag)); } else { lijn([[x, y], [x + w * s, y - 10 * s]], 1.7 * s, meng('#3C7A78', '#4E9E4A', dag)); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; rond(x + w * s + Math.cos(a) * 2.5 * s, y - 11 * s + Math.sin(a) * 2.5 * s, 1.9 * s, meng(['#8E86D6', '#C9709F', '#C9B26A'][n], ['#FFFFFF', '#FF8FC4', '#FFD84D'][n], dag), 0); } rond(x + w * s, y - 11 * s, 1.7 * s, meng('#E0B24A', '#F39A1F', dag), 0); } }
}
function tuin(t, dag) {
  wereld(() => {
    // pad naar de deur
    const g = meng('#8C7FB5', '#F3DFB4', dag); P('M181 284H209Q214 318 246 352T300 520Q330 660 330 900H30Q40 660 84 520T146 352T181 284Z', g, 0); for (let i = 0; i < 16; i++) { const y = 296 + i * i * 2.6 + i * 5, b = 6 + i * 1.7, x = 195 + Math.sin(i * 2.3) * (4 + i * 3.4); if (ziet(x - 20, y, 40, 10)) { c.beginPath(); c.ellipse(x, y, b, b * .36, 0, 0, TAU); c.fillStyle = meng('#A99CD0', '#E2C98F', dag); c.fill(); } } groen(t, dag);
    for (const [x, y, b] of BOOM) if (ziet(x - b, y - b, b * 2, b)) { const w = Math.sin(t * 1.1 + x) * .02 + (t > 2.4 ? Math.exp(-(t - 2.4) * 3) * Math.sin((t - 2.4) * 22) * .07 : 0); ding('boom', x - b / 2, y - b, b, w); }
    for (let x = -330; x < 720; x += 15) if ((x < 150 || x > 225) && ziet(x, 300, 10, 22)) vak(x, 303 + Math.sin(x) * 1.2, 7, 19, meng('#B9AEE0', '#FFFFFF', dag), 2.2, 2.5);
    [[-330, 146], [226, 720]].forEach(([a, b]) => lijn([[a, 311], [b, 311]], 2.6, meng('#4B4178', '#8C7B70', dag)));
    ding('fiets', 7, 240, 44);
  });
  if (dag < 1) { c.save(); wereld(() => { c.fillStyle = `rgba(28,22,84,${.42 * (1 - dag)})`; for (const [x, y, b] of BOOM) if (ziet(x - b, y - b, b * 2, b)) op(x, y, b / 100, () => { c.translate(-50, -100); c.fill(pad('M42 94L45 58H55L58 94ZM28 64Q8 62 10 46Q2 32 18 24Q24 6 44 8Q60 -2 73 12Q92 15 90 34Q100 48 84 60Q74 70 60 64Q44 72 28 64Z')); });  }); c.restore();
    wereld(() => { for (const x of LAMP) { lijn([[x, 338], [x, 304]], 3.4); rond(x, 300, 5.4, '#FFE9A3', 2.6); gloed(x, 300, 46, '255,214,110', .6 * (1 - dag)); } for (const x of [95, 195, 295]) gloed(x, 300, 46, '255,208,92', (x === 195 ? .5 : .34) * (1 - dag)); }); }
  else wereld(() => { for (const x of LAMP) { lijn([[x, 338], [x, 304]], 3.4); rond(x, 300, 5.4, '#fff', 2.6); } });
}
const vuurvlieg = (t, a) => { if (a <= 0) return; const z = (cam.s / S0) ** 1.25; for (let i = 0; i < 16; i++) { const x = B / 2 + ((toeval(i + 3) - .5) * B * 1.1 + Math.sin(t * .8 + i * 2) * 16) * z, y = cam.my + ((toeval(i + 31) * .42 + .1) * H + Math.cos(t * .9 + i * 3) * 12) * z; const k = (.35 + .65 * Math.sin(t * 2.4 + i * 1.7) ** 2) * a; gloed(x, y, 13 * z, '255,232,130', .7 * k); c.globalAlpha = k; rond(x, y, 2 * z, '#FFF6C9', 0); c.globalAlpha = 1; } };
// Donkere takken vooraan: daar vliegen we tussendoor.
function takken(t) {
  const z = (cam.s / S0) ** 1.55, a = 1 - deel(t, 2.9, 3.7); if (a <= 0) return; const L = Math.min(B, H * .7), f = '#100D33';
  for (const k of [-1, 1]) { c.save(); c.globalAlpha = a; c.translate(B / 2, H * .62); c.scale(z, z); c.translate(k * B / 2, H * .38 - 0); c.scale(-k * L / 400, L / 400); c.rotate(Math.sin(t * .8 + k) * .02); c.fillStyle = f; c.beginPath(); c.moveTo(-60, 60); c.bezierCurveTo(-20, -60, 20, -120, 30, -190); c.lineTo(-60, -200); c.fill(); [[10, -60, 62, .5], [34, -110, 70, .1], [30, -168, 66, -.35], [66, -36, 64, .8], [96, 2, 70, 1], [4, -214, 54, -.7], [128, 22, 60, 1.2]].forEach(b => { c.save(); c.translate(b[0], b[1]); c.rotate(b[3] + Math.sin(t * 1.3 + b[1]) * .03); c.fill(pad('M-34 10Q-10 -34 46 -26Q66 -24 78 -10Q50 22 12 24Q-18 26 -34 10Z')); c.restore(); }); c.restore(); }
  for (const k of [-1, 1]) { c.save(); c.globalAlpha = a; c.translate(B / 2, H * .3); c.scale(z, z); c.translate(k * B / 2, -H * .3); c.scale(-k * L / 400, L / 400); c.rotate(Math.sin(t * .7 + k * 2) * .02); c.fillStyle = f; [[0, 6, .2], [40, -6, .5], [-6, 46, -.2], [84, -16, .8]].forEach(b => { c.save(); c.translate(b[0], b[1]); c.rotate(b[2] + .5); c.fill(pad('M-34 10Q-10 -34 46 -26Q66 -24 78 -10Q50 22 12 24Q-18 26 -34 10Z')); c.restore(); }); c.restore(); }
}

/* ---------- het huis ---------- */
const KAMERS = [['bed', 54, 118, 98, 80, '#FFD9DE', '#EDB4BD'], ['bad', 152, 118, 86, 80, '#BFE0F7', '#8CBFE4'], ['speel', 238, 118, 98, 80, '#D5EDB6', '#A9D389'], ['keuken', 54, 198, 98, 86, '#FFEAAE', '#E9BE72'], ['gang', 152, 198, 86, 86, '#FFD9DE', '#D99AA5'], ['zit', 238, 198, 98, 86, '#FFF3DF', '#D9A066']];
const KOMEET = [[-360, -130], [276, 22]]; // van, naar de schoorsteen
const plek = {}; // waar de vriendjes straks zitten
[['piraten', 128, 62, 42], ['eenhoorn', 84, 196, 40], ['onderwater', 174, 196, 29], ['dino', 292, 196, 42], ['ruimte', 84, 282, 42], ['spook', 330, 84, 40]].forEach(v => plek[v[0]] = v);
const bounce = t => t < 2.4 ? 1 : 1 - Math.exp(-(t - 2.4) * 5) * Math.cos((t - 2.4) * 17) * .07;

function kamer(k, t, dag) {
  const [n, x, y, w, h, f, v] = k; if (!ziet(x, y, w, h)) return; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = f; c.fillRect(x, y, w, h);
  const vl = y + h - 9; c.globalAlpha = .5; c.fillStyle = '#fff'; if (n === 'bad') { c.lineWidth = .8; c.strokeStyle = '#fff'; c.beginPath(); for (let i = x + 7; i < x + w; i += 11) { c.moveTo(i, y); c.lineTo(i, vl); } for (let j = y + 6; j < vl; j += 11) { c.moveTo(x, j); c.lineTo(x + w, j); } c.stroke(); } else if (n === 'bed' || n === 'gang') for (let i = 0; i < 10; i++) c.fillRect(x + i * 11 + 3, y, 3.6, h); else if (n !== 'zit') for (let i = 0; i < 48; i++) { c.beginPath(); c.arc(x + 6 + (i % 9) * 12 + (Math.floor(i / 9) % 2) * 6, y + 7 + Math.floor(i / 9) * 13, 1.3, 0, TAU); c.fill(); } else { c.fillStyle = '#FBE0BC'; c.fillRect(x, y + 52, w, h); } c.globalAlpha = 1;
  c.fillStyle = v; c.fillRect(x, vl, w, 9); lijn([[x, vl], [x + w, vl]], 1.8);
  const raam = (a, b, q = 24) => { vak(a, b, q, q * 1.05, meng('#3B2F86', '#A9DCF8', dag), 2.2, 2); if (dag < .5) { rond(a + q * .68, b + q * .32, q * .13, '#FFF1C4', 0); } lijn([[a + q / 2, b], [a + q / 2, b + q * 1.05]], 1.8); lijn([[a, b + q * .52], [a + q, b + q * .52]], 1.8); };
  const lijst = (a, b, q, z) => { vak(a, b, q, q, z, 2.2, 1.5); };
  if (n === 'bed') { raam(x + 8, y + 12, 22); ding('bed', x + 24, y + 11, 68); }
  if (n === 'bad') { ding('douche', x + 3, y + 6, 72); for (let j = 0; j < 4; j++) { const u = (t * 1.6 + j * .25) % 1; lijn([[x + 34 + j * 7, y + 38 + u * 20], [x + 34 + j * 7, y + 42 + u * 20]], 2.4, '#4FA9E8'); } }
  if (n === 'speel') { ding('boekenkast', x + 32, y + 18, 58); vak(x + 8, y + 12, 26, 4, HOUT, 1.8, 1); rond(x + 14, y + 7.500, 4, R, 1.8); vak(x + 21, y + 4, 8, 8, '#5BB8F0', 1.800, 1); rond(x + 18, vl + 1, 7, '#5BB8F0', 2); }
  if (n === 'keuken') { // de koelkast schudt als hij geraden wordt
    const sch = t > 9.35 && t < 9.95 ? Math.sin(t * 52) * .03 : 0; lijn([[x + 72, y], [x + 72, y + 15]], 1.8); P(`M${x + 62} ${y + 24}Q${x + 64} ${y + 14} ${x + 72} ${y + 14}T${x + 82} ${y + 24}Z`, R, 2); gloed(x + 72, y + 26, 34, '255,224,130', .5); raam(x + 46, y + 20, 0.01);
    ding('koelkast', x + 2, y + 15, 68, sch, 1 + (t > 9.8 ? Math.exp(-(t - 9.8) * 7) * Math.sin((t - 9.8) * 26) * .08 : 0)); vak(x + 64, y + 50, 30, 4, HOUT, 2, 1); lijn([[x + 68, y + 54], [x + 68, vl + 2]], 2.6); lijn([[x + 90, y + 54], [x + 90, vl + 2]], 2.6); rond(x + 76, y + 45.500, 4, '#86C06A', 1.8); rond(x + 83, y + 45.500, 4, R, 1.8); }
  if (n === 'gang') { const kiek = deel(t, 10.3, 10.55) * (1 - deel(t, 11.35, 11.6)); vak(x + 3, y + 58, 11, 18, '#5BB8F0', 2, 2); lijn([[x + 7, y + 60], [x + 5, y + 44]], 2.4); if (kiek > 0 && t < 12) figuur('onderwater', x + 49 + veer(kiek) * 15, y + 50, 30, 'm1', .5 * kiek); ding('kapstok', x + 8, y + 6, 70, t > 10.1 && t < 11.3 ? Math.sin(t * 30) * .022 : 0); }
  if (n === 'zit') zitkamer(x, y, w, h, vl, t, dag, raam, lijst);
  c.restore();
}

// De woonkamer: hier valt de schat, hier wordt hij verstopt en hier wordt hij gevonden.
const BANK = { x: 272, b: 60 }, VLOER = 281;
function zitkamer(x, y, w, h, vl, t, dag, raam, lijst) {
  raam(x + 10, y + 11, 23); lijst(x + 62, y + 9, 24, '#C7A6F2'); figuur('spook', x + 74, y + 31, 17, 'm0'); P(`M${x + 20} ${vl + 5}a30 3.500 0 1 0 60 0a30 3.500 0 1 0 -60 0Z`, '#F08A7B', 1.8);
  const sprong = t > 12 ? Math.exp(-(t - 12) * 5) * Math.sin((t - 12) * 20) * .16 : t > 7.5 ? Math.exp(-(t - 7.5) * 7) * Math.sin((t - 7.5) * 26) * -.1 : 0, schok = t > 11.55 && t < 12 ? Math.sin(t * 60) * .03 : 0;
  lijn([[x + 93, vl + 2], [x + 93, y + 34]], 2.6); P(`M${x + 84} ${y + 36}L${x + 88} ${y + 23}H${x + 98}L${x + 102} ${y + 36}Z`, Y, 2); gloed(x + 93, y + 38, 56, '255,221,130', .5);
  const kz = kistPlek(t); if (kz.achter && t < 12) op(kz.x + (t > 11.72 ? Math.sin(t * 75) * 1.1 : 0), kz.y - (t > 11.72 ? Math.abs(Math.sin(t * 38)) * 2 : 0), kz.s, () => KIST(0), kz.rot + (t > 11.72 ? Math.sin(t * 62) * .07 : 0)); c.save(); c.beginPath(); c.rect(236, 120, 102, 145); c.clip(); mama(t, 1); c.restore();
  if (t > 7.6 && t < 12.1) { const a = (.35 + .3 * Math.sin(t * 5)) * deel(t, 7.6, 8) + deel(t, 11.3, 12) * .5; gloed(294, 246, 30 + 14 * deel(t, 11.3, 12), '255,206,70', a); for (let i = 0; i < 5; i++) { const u = (t * .9 + i * .2) % 1; twinkel(280 + i * 8, 248 - u * 20, Math.sin(u * Math.PI) * .32, '#FFD23F'); } }
  ding('bank', BANK.x, VLOER - BANK.b * .92 + BANK.b * .0 - 4, BANK.b, schok, 1 + sprong);
}
function kistPlek(t) {
  if (t < 4.98) return { x: 264, y: mix(200, VLOER, in2(deel(t, 4.7, 4.98))), s: .29, rot: (1 - deel(t, 4.7, 4.98)) * -.5 };
  if (t < 6.36) { const u = t - 4.98, b = Math.abs(Math.sin(u * 7)) * Math.exp(-u * 4) * 9; return { x: 264, y: VLOER - b, s: .29, rot: Math.exp(-u * 4) * Math.sin(u * 20) * .16 }; }
  if (t < 7.12) { const u = plop(deel(t, 6.38, 6.66)); return { x: mix(264, 253, u), y: mix(VLOER, VLOER - 15, u) - Math.abs(Math.sin((t - 6.66) * 13)) * deel(t, 6.66, 6.7) * 1.6, s: .29, rot: -.08 * u + Math.sin((t - 6.66) * 13) * .05 * deel(t, 6.66, 6.7), hand: 1 }; }
  const u = deel(t, 7.12, 7.52), p = boog([253, VLOER - 15], [292, VLOER - 2], 34, u); return { x: p[0], y: p[1], s: .29, rot: u * 6.28, achter: u > .55, hand: u <= .55 };
}
function mama(t, achter) {
  if (t < 2.9) return; const s = .47, H0 = { x: 250, y: VLOER, s, kijk: [2, 1] };
  if (t < 7.3) { if (achter) return;
    if (t < 5.42) { const u = deel(t, 4.98, 5.42), j = Math.sin(u * Math.PI); return mens('mama', { ...H0, y: VLOER - j * 9, sy: 1 + j * .06, gezicht: t < 4.74 ? 'lach' : 'oh', knik: t < 4.98 ? -.16 * glij(deel(t, 4.5, 4.66)) : 0, hand: t < 4.98 ? [[-22, -44], [22, -44]] : [[-27, -86 + 0 * j], [27, -88]], elle: [-1, -1], kijk: t < 4.98 ? [2, -4 * deel(t, 4.5, 4.62)] : [3, 3], zwier: -j * .7 }); }
    if (t < 6.3) { const u = plop(deel(t, 5.42, 5.62)), k = Math.max(0, 1 - Math.abs(t - 5.76) * 9); return mens('mama', { ...H0, x: 250, hand: [[mix(-24, 8, u), mix(-50, -66, u)], [mix(25, 27, u), mix(-50, -72 - k * 2, u)]], houd: [0, MOBIEL(.12)], rvoor: 1, gezicht: 'blij', dicht: 1, knik: .1, rot: .03 + k * -.03, kijk: [3, 1] }); }
    const u = plop(deel(t, 6.38, 6.66)), g = deel(t, 7.08, 7.25), loer = Math.sin((t - 6.66) * 13) * deel(t, 6.66, 6.7) * (1 - g); return mens('mama', { ...H0, zak: Math.sin(deel(t, 6.26, 6.58) * Math.PI) * 14 - Math.abs(loer) * 3, voet: [[-8, -Math.max(0, loer) * 7], [8, -Math.max(0, -loer) * 7]], hand: [[mix(6, -15 + g * 40, u), mix(-20, -45 - g * 30, u)], [mix(36, 24 + g * 20, u), mix(-16, -45 - g * 30, u)]], elle: [-1, -1], gezicht: g > 0 ? 'blij' : 'lach', rot: g * .18, knik: loer * .1, kijk: g > 0 ? [3, 0] : [loer * 4, 1] }); }
  // achter de bank: eerst een sprong, dan gluren
  const u = deel(t, 7.3, 7.72), p = boog([250, VLOER], [304, VLOER + 14], 24, u), v = u > .55; if (!!achter !== v) return;
  if (u < 1) return mens('mama', { ...H0, x: p[0], y: p[1], rot: u * .5, gezicht: 'blij', hand: [[-28, -84], [30, -92]], elle: [-1, -1], voet: [[-16, -6], [-4, -10]], zwier: .8 });
  const q = plop(deel(t, 7.74, 7.98)) * (1 - deel(t, 8.9, 9.1)) + plop(deel(t, 10.9, 11.2)) * (t > 10 ? 1 : 0), film = t > 9, blij = t > 12, j = blij ? juich(t, .2) : null, knip = t > 8.02 && t < 8.34;
  mens('mama', { ...H0, x: t > 12 ? 322 : 303, om: film, y: VLOER + mix(30, blij ? -24 : film ? -16 : -19, q) + (j ? j.dy * .5 * s : 0), hand: film ? [[blij ? -33 : -22, blij ? -92 : -50], [30, -88 + Math.sin(t * 3) * 1.5]] : [[-22, -50], [7, -84]], elle: [blij ? -1 : 1, film ? 1 : 1], houd: film ? [0, MOBIEL(.05)] : [], rvoor: 1, gezicht: film ? 'blij' : 'lach', dicht: knip ? 2 : 0, knik: film ? .05 : -.1, kijk: film ? [3, 1] : [-3, 1] });
}

/* ---------- de kinderen zoeken ---------- */
function kinderen(t) {
  if (t < 8.15) return; const s = .415, F = t * 15;
  // [tijd, x] per kind; daartussen rennen ze
  const route = (l) => { let i = 1; while (i < l.length - 1 && t > l[i][0]) i++; const a = l[i - 1], b = l[i], u = deel(t, a[0], b[0]); return [mix(a[1], b[1], b[1] < a[1] ? uit3(u) * .5 + u * .5 : glij(u)), b[1] !== a[1] && u > 0 && u < 1, b[1] < a[1]]; };
  const doe = (wie, d, l, extra) => {
    const [x, r, om] = route(l);
    const land = Math.exp(-Math.max(0, t - (wie === 'sem' ? 9.05 : 9.12)) * 9), squash = 1 - land * .12;
    if (t > 12.02) { const j = juich(t, d * 3); return mens(wie, { x, y: VLOER + j.dy * s * 1.5, s, ...j, houd: [] }); }
    if (r) { const k = ren(F + d * 9), schrik = t > 10.62 && t < 10.98 ? Math.sin(deel(t, 10.62, 10.98) * Math.PI) : 0; return mens(wie, { x, y: VLOER - Math.abs(Math.sin(F + d * 9)) * 2.4 - schrik * 10, s, ...k, om, gezicht: schrik ? 'oh' : 'blij', houd: extra.houd, hand: extra.houd ? [k.hand[0], [24, -58]] : k.hand }); }
    mens(wie, { x, y: VLOER, s, sy: squash, ...extra.sta(), houd: extra.houd });
  };
  const wijs = deel(t, 9.56, 9.72);
  doe('sem', .1, [[8.2, 166], [9.05, 99], [9.95, 99], [11.55, 247], [12, 247], [13, 247]], { sta: () => t > 11 ? { gezicht: 'oh', hand: [[-22, -36], [22, -40]], rot: .08, kijk: [3, -1] } : (wijs > 0 ? { gezicht: 'blij', hand: [[-22, -36], [mix(20, 40, plop(wijs)), mix(-40, -58, plop(wijs))]], kijk: [3, 0] } : { gezicht: 'lach', om: 1, hand: [[-22, -34], [13, -61]], elle: [1, -1], knik: .14 + Math.sin(t * 6) * .04, kijk: [3, -1] }) });
  doe('noor', 0, [[8.2, 194], [9.12, 131], [9.9, 131], [11.5, 264], [12, 264], [13, 268]], { houd: [0, LOEP(t < 12 ? glij(deel(t, 11.34, 11.5)) : 0)], sta: () => t > 11 ? { gezicht: 'lach', hand: [[-22, -34], [24, mix(-58, -30, deel(t, 11.5, 11.7))]], zak: mix(0, 12, deel(t, 11.5, 11.7)), rot: .22, kijk: [3, 0], rvoor: 1 } : { gezicht: 'lach', om: 1, hand: [[-22, -32], [24, -56]], knik: Math.sin(t * 9) * .08, kijk: [3, -1] } });
  if (t > 9.1 && t < 9.97) { const u = plop(deel(t, 9.1, 9.28)) * (1 - deel(t, 9.86, 9.97)), k = deel(t, 9.46, 9.62), q = Math.abs(Math.cos(k * Math.PI)); op(118, 230, .44 * u, () => { P('M-36 -28Q-36 -54 0 -54T36 -28T2 -4Q-4 -3 -8 -4L-20 9L-18 -8Q-36 -14 -36 -28Z', '#fff', 5); c.translate(0, -29); c.scale(q, 1); if (k < .5) { c.translate(0, 27); P('M-9 -32Q-9 -41 1 -41T10 -32Q10 -26 1 -24V-20M1 -12.500V-12', null, 7, R); } else op(0, 21, .47, () => { c.translate(-50, -96); toon(IC('bank')); }); }, Math.sin(t * 8) * .05); }
  if (t > 9.58 && t < 10.3) for (let i = 0; i < 7; i++) { const u = uit3(deel(t, 9.6, 10.25)), a = -2.95 + i * .46; ster(118 + Math.cos(a) * (12 + 20 * u), 216 + Math.sin(a) * (10 + 16 * u), .5 * Math.sin(Math.min(1, u * 1.15) * Math.PI), a + t * 3); }
  // stof onder de voeten
  if (t > 9.95 && t < 11.7) for (let i = 0; i < 6; i++) { const u = (t * 2.2 + i / 6) % 1, x = mix(99, 250, glij(deel(t - u * .3, 9.95, 11.55))) - 6; c.globalAlpha = (1 - u) * .6; rond(x - u * 5, VLOER - u * 6, 1.5 + u * 3.6, '#fff', 0); c.globalAlpha = 1; }
}
function vondst(t) {
  if (t < 12) return; const u = t - 12, o = veer(deel(u, .1, .8)), y = mix(VLOER - 6, VLOER - 37, veer(deel(u, 0, .7)));
  const a = 1 - deel(t, 13.1, 14.2); if (a > 0) { c.save(); c.translate(299, y - 14); c.rotate(u * .5); c.globalAlpha = a * .75 * deel(u, 0, .15); c.beginPath(); for (let i = 0; i < 12; i++) { const h = i / 12 * TAU; c.moveTo(0, 0); c.lineTo(Math.cos(h - .1) * 260, Math.sin(h - .1) * 260); c.lineTo(Math.cos(h + .1) * 260, Math.sin(h + .1) * 260); } c.fillStyle = '#FFDB63'; c.fill(); c.restore(); gloed(299, y - 12, 74, '255,240,170', a); }
  op(299, y, .33, () => KIST(o, .5), Math.sin(u * 9) * .05 * Math.exp(-u * 2));
}
// De vriendjes schieten uit de kist en zoeken elk een plek in het huis.
function vrienden(t, laag) {
  if (t < 12.08) return; Object.values(plek).forEach(([n, x, y, b], i) => { const d = i * .09, u = deel(t, 12.1 + d, 13.9 + d * .8), e = inuit(u) * .4 + uit3(u) * .6, p = boog([299, VLOER - 46], [x, y], 40 + (i % 3) * 16, e), vlieg = u > 0 && u < 1, dans = vlieg ? 0 : Math.sin(t * 5.2 + i * 1.3); if (u <= 0) return; if ((laag === 1) !== (vlieg || i === 0 || i === 5)) return;
    const zw = n === 'spook' ? Math.sin(t * 2.2) * 5 : 0; figuur(n, p[0] + zw * .5, p[1] + zw - Math.max(0, dans) * 4, b * mix(.35, 1, uit3(deel(u, 0, .35))) * (1 + Math.sin(u * Math.PI) * .25), 'm1', vlieg ? Math.sin(u * Math.PI * 2) * .5 : dans * .07, vlieg ? 1 : 1 + dans * .03); });
}
function sterrenregen(t) {
  if (t < 12.02) return; for (let i = 0; i < 17; i++) { const d = .1 + i * .05, u = (t - 12.02 - d) / (1.5 + toeval(i + 5) * .9); if (u <= 0 || u >= 1) continue; const a = -Math.PI / 2 + (toeval(i + 50) - .5) * 2.7, v = 80 + toeval(i + 80) * 120; ster(299 + Math.cos(a) * v * u, 232 + Math.sin(a) * v * u + 90 * u * u, (.3 + toeval(i + 9) * .32) * Math.min(1, u * 5) * (1 - u ** 4), t * 4 + i, ['#FFC629', '#fff', '#FF9E5E', '#5BB8F0', '#FF8FC4'][i % 5]); }
}
let punten = null; const ROUTE = 'M98 274C110 262 112 226 122 192S150 146 194 158S216 214 204 246S240 278 284 270';
function route(t) {
  const u = deel(t, 13.9, 15.2); if (u <= 0) return; if (!punten) { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', ROUTE); const l = p.getTotalLength(), n = Math.floor(l / 10); punten = Array.from({ length: n + 1 }, (_, i) => { const q = p.getPointAtLength(i / n * l); return [q.x, q.y]; }); }
  punten.forEach((p, i) => { const k = plop(klem((u * 1.15 - i / punten.length) * 8)); if (k > 0) rond(p[0], p[1], 4.3 * k, '#fff', 0); }); punten.forEach((p, i) => { const k = plop(klem((u * 1.15 - i / punten.length) * 8)); if (k > 0) rond(p[0], p[1], 2.7 * k, '#C92F1B', 0); });
}
// De voorgevel gaat open als een poppenhuis: twee helften, elk aan een scharnier.
function gevel(t, aan) {
  const o = inuit(deel(t, 3.05, 4.35)), h = o * 2.05; if (o >= 1) return;
  const licht = i => { const a = t < 2.45 + i * .07 ? (i === 1 || i === 4 ? 1 : 0) : 1; return a ? '#FFD65C' : '#544796'; };
  const raam = (x, y, i) => { vak(x - 9, y - 1, 8, 36, '#2F8F7C', 2.4, 1.5); vak(x + 35, y - 1, 8, 36, '#2F8F7C', 2.4, 1.5); vak(x, y, 34, 34, licht(i), 3, 2); lijn([[x + 17, y], [x + 17, y + 34]], 2.4); lijn([[x, y + 17], [x + 34, y + 17]], 2.4); vak(x - 3, y + 35, 40, 6, HOUT, 2.2, 1.5); [0, 1, 2, 3].forEach(k => rond(x + 2 + k * 10, y + 34, 3.6, [R, '#FF9CC8', Y, R][k], 1.6)); };
  for (const k of [0, 1]) { c.save(); const x = k ? 336 : 54; c.translate(x, 0); c.scale(Math.cos(h), 1); c.transform(1, (k ? -1 : 1) * Math.sin(h) * .1, 0, 1, 0, 0); c.translate(-x, 0); c.beginPath(); c.rect(k ? 195 : 52, 116, 143, 171); c.clip();
    if (Math.cos(h) < 0) { vak(54, 118, 282, 166, '#E6C897', 4); } else { vak(54, 118, 282, 166, aan ? '#FFF0D2' : '#C9B7DE', 4); c.globalAlpha = .5; [[62, 128], [126, 150], [222, 130], [320, 182], [128, 204], [232, 210], [64, 190], [318, 262], [66, 268], [240, 196]].forEach(b => { lijn([[b[0], b[1]], [b[0] + 11, b[1]]], 2, '#D9B98A'); lijn([[b[0] + 6, b[1] + 5], [b[0] + 15, b[1] + 5]], 2, '#D9B98A'); }); c.globalAlpha = 1;
      raam(78, 132, 0); raam(178, 132, 1); raam(278, 132, 2); raam(78, 212, 3); raam(278, 212, 4); vak(170, 220, 50, 64, '#8A4B22', 3, 0); vak(174, 224, 21, 60, R, 3, 2); vak(195, 224, 21, 60, R, 3, 2); rond(184, 241, 5, licht(1), 2.2); rond(206, 241, 5, licht(1), 2.2); rond(191, 258, 1.8, Y, 1.4); rond(199, 258, 1.8, Y, 1.4); }
    lijn([[195, 118], [195, 284]], 2.4); c.restore(); }
  if (o < .5) { const a = 1 - o * 2; [[95, 149, 0], [195, 149, 1], [295, 149, 2], [95, 229, 3], [295, 229, 4]].forEach(r => { if (licht(r[2]) === '#FFD65C') gloed(r[0], r[1], 46, '255,208,92', .55 * a); }); }
}
function huis(t, dag) {
  c.save(); c.translate(195, 284); const b = bounce(t); c.scale(2 - b, b); c.translate(-195, -284);
  const bin = t > 3; // rook, schoorsteen, dak
  for (let i = 0; i < 4; i++) { const u = (t * .42 + i / 4) % 1; c.globalAlpha = (1 - u) * .55; rond(276 + Math.sin(u * 5 + i) * 6 + u * 10, 26 - u * 62, 5 + u * 12, dag > .5 ? '#fff' : '#B9A9E6', 0); } c.globalAlpha = 1;
  const k = t > 2.4 ? 1 + Math.exp(-(t - 2.4) * 6) * Math.cos((t - 2.4) * 24) * .22 : 1; op(276, 100, 1, () => { P('M-14 -24V-66H14V0', '#C98B55'); vak(-18, -72, 36, 9, '#B5713A', 4, 2); }, 0, k);
  P('M34 118L188 20Q195 16 202 20L356 118Z', meng('#B5332B', R, Math.max(dag, deel(t, 2.4, 2.7) * .75))); c.save(); c.clip(pad('M34 118L188 20Q195 16 202 20L356 118Z')); c.globalAlpha = .2; for (let j = 0; j < 7; j++) for (let i = 0; i < 22; i++) { const x = 30 + i * 16 + (j % 2) * 8, y = 30 + j * 14; c.beginPath(); c.arc(x, y, 7, 0, Math.PI); c.lineWidth = 2.2; c.strokeStyle = '#7B150B'; c.stroke(); } c.restore(); P('M34 118L188 20Q195 16 202 20L356 118Z', null);
  kat(t); rond(195, 76, 19, t > 2.45 || dag > 0 ? meng('#FFD65C', '#A9D3F5', dag) : '#544796', 4); lijn([[195, 57], [195, 95]], 3); lijn([[176, 76], [214, 76]], 3); if (dag < .6 && t > 2.45) gloed(195, 76, 44, '255,208,92', .5 * (1 - dag));
  if (bin) { c.fillStyle = '#FFF0D2'; c.fillRect(54, 118, 282, 166); for (const r of KAMERS) kamer(r, t, dag);
    vrienden(t, 0); // muren met deuropeningen beneden
    const m = (x, y1, y2) => lijn([[x, y1], [x, y2]], 4); m(152, 118, 222); m(238, 118, 222); lijn([[54, 198], [336, 198]], 4); for (const x of [152, 238]) { vak(x - 3, 222, 6, 4, HOUT, 2); } vak(54, 118, 282, 166, null, 4);
    const kz = kistPlek(t); mama(t, 0); if (t > 4.7 && !kz.achter && t < 12) { c.save(); if (t < 4.98) { c.beginPath(); c.rect(238, 200, 98, 90); c.clip(); } op(kz.x, kz.y, kz.s, () => KIST(0, .35), kz.rot); c.restore(); }
    if (t > 4.66 && t < 5.5) { const u = deel(t, 4.66, 5.45); for (let i = 0; i < 8; i++) { c.globalAlpha = (1 - u) * .85; rond(264 + (i - 3.5) * 5 * (.5 + u), 203 + toeval(i) * 5 + u * 12, 2.4 + u * 3.4, '#fff', 0); } c.globalAlpha = 1; }
    if (t > 4.95 && t < 5.7) { const u = deel(t, 4.96, 5.65); for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI; c.globalAlpha = (1 - u) * .8; rond(264 + Math.cos(a) * (8 + u * 30), VLOER - 1 + Math.sin(a) * u * 12, 2.5 + u * 5, '#fff', 0); } c.globalAlpha = 1; for (let i = 0; i < 6; i++) { const a = -2.8 + i * .5; ster(264 + Math.cos(a) * 36 * uit3(u), 268 + Math.sin(a) * 34 * uit3(u), Math.sin(u * Math.PI) * .6, a + u * 3); } }
    flits(t); vondst(t); sterrenregen(t); kinderen(t); }
  c.restore();
}
function kat(t) { const u = deel(t, 2.35, 3), j = Math.sin(u * Math.PI); op(74, 97, 1, () => { c.translate(-104, -78); const w = Math.sin(t * 2.6) * 5; P(`M132 48Q146 40 ${140 + w} ${24 - j * 8}`, null, 7); P('M98 78Q96 54 114 52T132 62L126 66Z', K); P('M90 60L88 40L98 46H106L116 40L114 60Q102 70 90 60Z', K, 3); const kn = (t % 3.1) < .12; if (!kn) { rond(97, 54, 2.7 + j * 1.6, Y, 0); rond(107, 54, 2.7 + j * 1.6, Y, 0); if (j > .1) { rond(97, 54, 1, K, 0); rond(107, 54, 1, K, 0); } } }, -.12 * j, 1); if (j > .02) c.translate(0, 0); }
const FOTO = [[5.76, 'bank', 1, -.2]];
function flits(t) { for (const [f] of FOTO) { const u = deel(t, f, f + .3); if (u > 0 && u < 1) { gloed(264, 245, 46, '255,255,255', .9 * (1 - u)); twinkel(264, 245, 1.7 * (1 - u), '#fff', u); } } }
// De foto's vliegen naar ons toe, over alles heen.
function fotos(t) { for (const [f, n, k, r] of FOTO) { const u = deel(t, f + .05, f + 1.05); if (u <= 0 || u >= 1) continue; const m = Math.min(B, H * .62), e = uit3(u), x = mix(cam.mx, cam.mx + k * m * .25, e), y = mix(cam.my, cam.my - m * .4, e) - in3(deel(u, .55, 1)) * H * .7, s = mix(.15, 1, plop(deel(u, 0, .5))) * m / 330; op(x, y, s, () => { vak(-46, -52, 92, 108, '#fff', 4, 6); vak(-37, -43, 74, 72, '#FFEDBD', 3, 2); op(0, 26, .62, () => { c.translate(-50, -96); toon(IC(n)); }); }, r * (1 + Math.sin(u * 7) * .2)); } }
function komeet(t) {
  if (t < .75 || t > 2.42) return; const e = in2(deel(t, .8, 2.4)) * .55 + deel(t, .8, 2.4) * .45, p = boog(KOMEET[0], KOMEET[1], 150, e), q = boog(KOMEET[0], KOMEET[1], 150, Math.max(0, e - .16)), s = mix(1.75, .42, e), dx = p[0] - q[0], dy = p[1] - q[1], d = Math.hypot(dx, dy) || 1, n = [-dy / d, dx / d], b = 40 * s;
  const g = c.createLinearGradient(p[0], p[1], q[0] - dx * .8, q[1] - dy * .8); g.addColorStop(0, 'rgba(255,226,120,.95)'); g.addColorStop(.4, 'rgba(255,170,90,.55)'); g.addColorStop(1, 'rgba(255,140,160,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(p[0] + n[0] * b, p[1] + n[1] * b); c.lineTo(q[0] - dx * .8, q[1] - dy * .8); c.lineTo(p[0] - n[0] * b, p[1] - n[1] * b); c.fill();
  gloed(p[0], p[1], 120 * s, '255,222,120', .9); for (let i = 0; i < 16; i++) { const v = Math.max(0, e - .012 - i * .02), w = boog(KOMEET[0], KOMEET[1], 150, v); twinkel(w[0] + (toeval(i) - .5) * 54 * s, w[1] + (toeval(i + 20) - .5) * 54 * s, (1 - i / 16) * 1.7 * s * (.6 + .4 * Math.sin(t * 20 + i)), i % 3 ? '#FFE9A3' : '#fff', i); }
  op(p[0], p[1] + 30 * s, s, () => KIST(0), -.5 + t * 1.4);
}
function inslag(t) { const u = deel(t, 2.4, 3.2); if (u <= 0 || u >= 1) return; for (let i = 0; i < 18; i++) { const a = -Math.PI * (.02 + i / 17 * .96), v = 60 + toeval(i) * 90; ster(276 + Math.cos(a) * v * uit3(u), 24 + Math.sin(a) * v * uit3(u) + u * u * 50, (.7 + toeval(i + 4) * .9) * (1 - u), i + t * 5, i % 3 ? Y : '#fff'); } gloed(276, 24, 130 * (1 - u) + 20, '255,236,160', 1 - u); c.globalAlpha = (1 - u) * .8; rond(276, 24, 130 * uit3(u), null, 7 * (1 - u), '#FFE9A3'); c.globalAlpha = 1; }

/* ---------- de titel ---------- */
function titel(t) {
  const uit = deel(t, 2.5, 3.15); if (uit >= 1) return; const regels = B < 620 ? ['Schat', 'in Huis'] : ['Schat in Huis']; c.save(); c.font = '400 100px "Bowlby One"'; const br = Math.max(...regels.map(r => c.measureText(r).width)), g = Math.min(B * .76 / br * 100, H * .17, 132), z = 1 + in2(uit) * 1.6; c.globalAlpha = 1 - uit; c.translate(B / 2, Math.max(H * .2, B < 620 ? 66 + g * 1.06 : 74 + g * .5)); c.scale(z, z); c.font = `400 ${g}px "Bowlby One"`; c.textBaseline = 'middle'; c.lineJoin = 'round'; let n = 0;
  regels.forEach((r, j) => { let x = -c.measureText(r).width / 2; for (const l of r) { const w = c.measureText(l).width; if (l !== ' ') { const u = deel(t, .25 + n * .055, .85 + n * .055), v = veer(u), zw = Math.sin(t * 2.2 + n * .7) * g * .012; c.save(); c.translate(x + w / 2, (j - (regels.length - 1) / 2) * g * .98 + (1 - v) * -g * 2.2 + zw); c.globalAlpha *= klem(u * 6); c.rotate((1 - v) * .5 + (n % 2 ? .035 : -.035)); c.textAlign = 'center'; c.lineWidth = g * .2; c.strokeStyle = K; c.strokeText(l, 0, g * .055); c.strokeText(l, 0, 0); c.fillStyle = '#F39A1F'; c.fillText(l, 0, g * .05); c.fillStyle = Y; c.fillText(l, 0, 0); c.restore(); } n++; x += w; } });
  const u = glij(deel(t, .7, 1.1)), zin0 = ZIN[0][1]; c.globalAlpha *= u; c.font = `800 ${Math.max(18, Math.min(30, g * .29))}px Figtree, sans-serif`; c.textAlign = 'center'; const oy = (regels.length / 2) * g + g * .28 + (1 - u) * 12; c.lineWidth = 7; c.strokeStyle = 'rgba(32,24,90,.9)'; c.strokeText(zin0, 0, oy); c.fillStyle = '#fff'; c.fillText(zin0, 0, oy); c.restore();
}

// De titel boven het dak. sub: is er daar ook plek voor de regel eronder?
function slottitel(t) {
  if (t < 14.55) return; c.save(); c.font = '400 100px "Bowlby One"'; const r = 'Schat in Huis', dak = cam.my + (16 - cam.y) * cam.s, vrij = H > 560 ? 64 : 4, lucht = dak - vrij, breed = Math.min(B * .8 / c.measureText(r).width * 100, 84), sub = Math.min(breed, lucht * .56) > 30, g = sub ? Math.min(breed, lucht * .56) : Math.min(breed, Math.max(20, lucht * .74)), sz = Math.max(15, Math.min(24, g * .42)); c.font = `400 ${g}px "Bowlby One"`; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.translate(B / 2, mix(vrij, dak, .47) - (sub ? sz * .75 : 0)); let x = -c.measureText(r).width / 2, n = 0;
  for (const l of r) { const w = c.measureText(l).width, u = deel(t, 14.6 + n * .045, 15.2 + n * .045); if (l !== ' ' && u > 0) { const q = veer(u); c.save(); c.translate(x + w / 2, Math.sin(t * 2.2 + n * .7) * g * .03); c.scale(q, q); c.rotate(n % 2 ? .035 : -.035); c.textAlign = 'center'; c.lineWidth = g * .24; c.strokeStyle = K; c.strokeText(l, 0, g * .05); c.strokeText(l, 0, 0); c.fillStyle = '#F39A1F'; c.fillText(l, 0, g * .05); c.fillStyle = Y; c.fillText(l, 0, 0); c.restore(); } n++; x += w; } const u = glij(deel(t, 15.35, 15.75)); if (u > 0 && sub) { c.globalAlpha = u; c.font = `800 ${sz}px Figtree, sans-serif`; c.textAlign = 'center'; c.fillStyle = '#14306B'; c.fillText('De speurtocht in je eigen huis', 0, g * .58 + sz * .9 + (1 - u) * 8); } c.restore();
}

/* ---------- alles samen ---------- */
function teken(t, loop, onder) {
  const keus = t; S0 = Math.min(B / 800, (H - 120 - (H > 560 ? 50 : 0)) / 1040); cam = kader(keus, onder); const dag = glij(deel(t, 12.7, 14.9)), v = t >= EIND ? EIND + loop : t; c.lineJoin = c.lineCap = 'round';
  lucht(v, dag); maanzon(v, dag); heuvels(0, 2, dag); heuvels(2, 3, dag); heuvels(3, 4, dag); tuin(v, dag); wereld(() => { huis(v, dag); gevel(t, t > 2.45); });
  wereld(() => { inslag(t); vrienden(v, 1); route(t); });
  vuurvlieg(t, 1 - deel(t, 3, 3.8)); takken(t); fotos(t); titel(t); slottitel(v); wereld(() => komeet(t));
  const fl = deel(t, 11.98, 12.14); if (fl > 0 && fl < 1) { c.fillStyle = `rgba(255,255,255,${.8 * (1 - fl)})`; c.fillRect(0, 0, B, H); }
  const iris = deel(t, 0, .55); if (iris < 1) { c.save(); c.beginPath(); c.rect(0, 0, B, H); c.arc(B / 2, H * .5, Math.hypot(B, H) * .55 * in2(iris), 0, TAU, true); c.fillStyle = Y; c.fill('evenodd'); c.restore(); }
}

let raf = 0;
// el: het vlak, klaar(): als de ouder verder wil, noten(0, zin): de stem, muziek(f): f geeft de plek in de film in seconden, noot: de muziekknop
window.Film.speel = function ({ el, klaar, noten, muziek = () => {}, noot = () => '' }) {
  let t = 0, loop = 0, vorig = 0, zin = -1, onder = 120, eind = 240, dpr = Math.min(2, devicePixelRatio || 1), traag = 0;
  el.innerHTML = `<canvas class="opening" aria-hidden="true"></canvas><p class="vh" aria-live="polite"></p><header class="filmtop">${noot()}<button class="over" data-f="dicht">Overslaan</button></header><div class="filmkaart weg"><p aria-hidden="true">&nbsp;</p><button class="knop" data-f="dicht">Aan de slag</button><button class="link" data-f="nogeens">Nog een keer kijken</button></div>`;
  const doek = el.querySelector('canvas'), kaart = el.querySelector('.filmkaart'), p = kaart.querySelector('p'), L = ZIN.length - 1; c = doek.getContext('2d', { alpha: false });
  const maat = () => { const b = el.clientWidth, h = el.clientHeight; if (b === B && h === H && doek.width === Math.round(b * dpr)) return; B = b; H = h; doek.width = Math.round(B * dpr); doek.height = Math.round(H * dpr); meet(); };
  // Hoe hoog is de kaart straks, met de knop erbij? Zo staat het huis aan het eind meteen goed.
  const meet = () => { const a = el.className, s = p.textContent; p.textContent = ZIN[L][1]; el.classList.add('laatst', 'slot'); eind = Math.min(H * .5, kaart.offsetHeight + 34); el.className = a; p.textContent = s; };
  const zeg = n => { zin = n; if (n < 0) return; el.querySelector('.vh').textContent = ZIN[n][1]; if (n) { p.textContent = ZIN[n][1]; el.classList.toggle('laatst', n === L); kaart.classList.remove('weg', 'op'); void kaart.offsetWidth; kaart.classList.add('op'); } noten(0, n); };
  const begin = () => { t = loop = 0; zin = -1; el.classList.remove('slot', 'laatst'); kaart.classList.add('weg'); kaart.classList.remove('op'); muziek(() => t >= EIND ? EIND + loop : t); };
  const stop = () => { cancelAnimationFrame(raf); el.onclick = null; el.innerHTML = ''; el.classList.remove('slot', 'laatst'); klaar(); };
  const beeld = n => { raf = requestAnimationFrame(beeld); const d = (n - vorig) / 1000; vorig = n; if (document.hidden) return; const dt = Math.min(.1, d); if (t < EIND) t = Math.min(EIND, t + dt); else loop += dt;
    while (zin < L && t >= ZIN[zin + 1][0]) zeg(zin + 1); if (zin > 0 && t > ZIN[zin][3]) kaart.classList.add('weg'); if (t >= KNOP && !el.classList.contains('slot')) el.classList.add('slot'); maat(); if (B < 2) return;
    // Haalt de telefoon het niet, dan tekenen we iets grover. De film blijft op tijd.
    traag = d > .026 && d < .2 ? traag + 1 : Math.max(0, traag - .3); if (traag > 14 && dpr > 1) { dpr = Math.max(1, dpr - .35); traag = 0; }
    onder = mix(120, eind, glij(deel(t, 13, 15))); c.setTransform(dpr, 0, 0, dpr, 0, 0); stil ? teken(ZIN[Math.max(0, zin)][2], 0, zin === L ? eind : 120) : teken(t, loop, onder); };
  el.onclick = e => { const f = e.target.closest('[data-f]'); if (!f) return; if (f.dataset.f === 'dicht') stop(); else begin(); };
  begin(); cancelAnimationFrame(raf); raf = requestAnimationFrame(n => { vorig = n; beeld(n); }); return stop;
};
// Voor de tests: teken één beeld op tijd t.
window.Film.proef = (doek, b, h, t, onder = 120, d = 2) => { B = b; H = h; doek.width = b * d; doek.height = h * d; c = doek.getContext('2d', { alpha: false }); c.setTransform(d, 0, 0, d, 0, 0); teken(Math.min(EIND, t), Math.max(0, t - EIND), onder); };
}
