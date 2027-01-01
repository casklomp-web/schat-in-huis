/* Vijf kleine spelletjes tussen de raadsels door. Gewoon JavaScript en SVG: samen kleiner dan één foto. Je kunt niet verliezen. */
{
const D = window.SchatPreview._, F = window.Film, K = '#231815', TAU = Math.PI * 2;
const NIV = { '4-5': 0, '6-7': 1, '8-10': 2 };
const UIT = {
  vang: { titel: 'Vang de sterren', uitleg: ['Schuif met je vinger', 'Schuif heen en weer. Geen sokken!', 'Schuif heen en weer. Een sok kost een ster!'] },
  piep: { titel: 'Kiekeboe!', uitleg: ['Tik hem aan', 'Zie je hem? Tik!', 'Tik alleen hem. Snel!'] },
  na: { titel: 'Doe het na', uitleg: ['Kijk goed. Tik ze na.', 'Wie zingt er? Tik ze na.', 'Onthoud de hele rij. Tik ze na.'] },
  zaklamp: { titel: 'Het licht is uit!', uitleg: ['Zoek de sterren. Tik erop.', 'Zoek de sterren. Tik erop.', 'Zoek de sterren. Ze sluipen weg!'] },
  cijfers: { titel: 'De kluiscode', uitleg: Array(3).fill('Tik je cijfers in. Begin bij de eerste.') },
  slot: { titel: 'Kraak het slot', uitleg: ['Tik bij groen', 'Pijl op groen? Tik!', 'Pijl op groen? Tik! Het gaat steeds sneller.'] }
};
const sterSvg = `<svg viewBox="-13 -13 26 26">${F.ster(0, 0, 1)}</svg>`;
const sok = `<svg viewBox="0 0 40 40" fill="none" stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M10 4H25V20L35 28Q38 36 29 36H20Q10 34 10 24Z" fill="#8FC7A4"/><path d="M10 10H25M10 15H25" /><path d="M31 6Q35 10 31 14M36 4Q40 9 36 15" stroke="#7A8B4A" stroke-width="2.500"/></svg>`;
// Pictogram bij de uitleg, voor wie nog niet leest.
const vinger = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M9 11V4.500a1.500 1.500 0 0 1 3 0V10l5.500 1.200a2 2 0 0 1 1.500 2.300L18 19q-.6 3-3.500 3H12q-2 0-3.200-1.700L5 15a1.600 1.600 0 0 1 2.500-2L9 14.500z" fill="#fff" stroke-width="1.800"/></g>`;
const teken = m => `<svg class="pic" viewBox="0 0 60 60" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${m}</svg>`;
const PIC = {
  vang: () => teken('<path d="M4 18H18M4 18l6-6M4 18l6 6M56 18H42M56 18l-6-6M56 18l-6 6"/>' + vinger(10, 8, 1.9)),
  piep: (c, n, ander) => `<span class="pic">${figuurSvg(c.figId)}</span>` + (n > 1 ? `<span class="pic nee">${figuurSvg(ander)}<svg viewBox="0 0 24 24" fill="none" stroke="#C02A17" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M3 3l18 18M21 3L3 21"/></svg></span>` : ''),
  zaklamp: () => teken(`<g transform="translate(26 22)">${F.ster(0, 0, 1.7)}</g>` + vinger(18, 18, 1.8)),
  na: () => teken('<path d="M4 20Q28 -4 52 20Q28 44 4 20Z" fill="#fff"/><circle cx="28" cy="20" r="8" fill="#231815"/>' + vinger(26, 24, 1.5)),
  cijfers: () => '',
  slot: () => teken('<path d="M8 40A24 24 0 0 1 46 16" stroke="#DDD3CC" stroke-width="10"/><path d="M22 14A24 24 0 0 1 46 16" stroke="#3FA34D" stroke-width="10" stroke-linecap="butt"/><path d="M28 40L34 16" stroke="#E8412A" stroke-width="5"/>' + vinger(26, 24, 1.5))
};
let bezig = null;

// ctx: el, soort, lft, thema (met wereld), figId, vriendjes, wie, toon, lees, klaar(gelukt)
function start(c) {
  const n = NIV[c.lft] || 0, u = UIT[c.soort], op = []; let punten = 0, doel = 5, af = false, raf = 0;
  c.el.innerHTML = `<div class="spelvlak"><div class="achter">${c.thema.wereld(0)}</div><header><button class="rond" data-s="pauze" aria-label="Pauze"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M8 5V19M16 5V19"/></svg></button><button class="over" data-s="over">Overslaan</button><div class="stand" role="status"></div></header><div class="spelkop"><h1 tabindex="-1">${u.titel}</h1>${c.wie || ''}<div class="doe">${PIC[c.soort](c, n, c.vriendjes.find(v => v !== c.figId))}<p>${u.uitleg[n]}</p></div></div><div class="veld ${c.soort}"></div></div>`;
  c.el.hidden = false; const veld = c.el.querySelector('.veld'), stand = c.el.querySelector('.stand'); c.el.querySelector('h1').focus({ preventScroll: true });
  const toonStand = () => { stand.setAttribute('aria-label', `${punten} van ${doel}`); stand.innerHTML = `<i style="transform:scaleX(${punten / doel})"></i><b>${punten} van ${doel}</b>`; };
  const na = (f, ms) => { const t = setTimeout(f, ms); op.push(() => clearTimeout(t)); return t; };
  const luister = (o, e, f, x) => { o.addEventListener(e, f, x); op.push(() => o.removeEventListener(e, f, x)); };
  const weg = () => { cancelAnimationFrame(raf); op.forEach(f => f()); c.el.hidden = true; c.el.innerHTML = ''; bezig = null; };
  const einde = goed => { if (af && goed !== 'nu') return; af = true; cancelAnimationFrame(raf); weg(); c.klaar(goed === 'nu'); };
  const gewonnen = () => { if (af) return; af = true; cancelAnimationFrame(raf); c.toon([523, 659, 784, 1047]); veld.insertAdjacentHTML('beforeend', `<div class="gewonnen" role="status"><div class="bonus">${sterSvg}</div><b>${/slot|cijfers/.test(c.soort) ? 'Klik! Open' : 'Bonusster!'}</b></div>`); na(() => einde('nu'), /slot|cijfers/.test(c.soort) ? 1300 : 1700); };
  const punt = (d = 1) => { punten = Math.max(0, punten + d); toonStand(); if (punten >= doel) gewonnen(); };
  luister(c.el, 'click', e => { if (e.target.closest('[data-s=over]')) einde(false); else if (e.target.closest('[data-s=pauze]')) { af = true; weg(); c.pauze(); } });
  const lus = f => { let v = performance.now(); const t = nu => { if (af) return; raf = requestAnimationFrame(t); const d = Math.min(.05, (nu - v) / 1000); v = nu; if (!document.hidden) f(d, nu / 1000); }; raf = requestAnimationFrame(t); };
  const S = { vang, piep, na: naDoen, zaklamp, slot, cijfers }[c.soort]; S(); toonStand(); bezig = weg;

  function vang() {
    doel = [6, 10, 14][n]; const B = () => veld.clientWidth, H = () => veld.clientHeight, dingen = []; let x = .5, mik = .5, wacht = .3, zijn = 0;
    veld.innerHTML = `<div class="vanger2"><div>${figuurSvg(c.figId)}</div><svg viewBox="0 0 100 34" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M6 6H94L82 30H18Z" fill="#C98B55"/><path d="M12 17H88" stroke-width="3.500"/></svg></div>`; const wie = veld.firstChild;
    const beweeg = e => { const r = veld.getBoundingClientRect(); mik = Math.max(.08, Math.min(.92, (e.clientX - r.left) / r.width)); }; luister(c.el, 'pointermove', beweeg); luister(c.el, 'pointerdown', beweeg);
    luister(document, 'keydown', e => { if (e.key === 'ArrowLeft') mik = Math.max(.08, mik - .14); if (e.key === 'ArrowRight') mik = Math.min(.92, mik + .14); });
    lus(d => {
      x += (mik - x) * Math.min(1, d * 14); wie.style.transform = `translateX(${x * B() - 52}px) rotate(${(mik - x) * 40}deg)`;
      if ((wacht -= d) < 0) { wacht = [1.15, .8, .55][n] * (.8 + Math.random() * .4); const slecht = n && ++zijn % (n > 1 ? 3 : 5) === 0, el = document.createElement('div'); el.className = 'valt'; el.innerHTML = slecht ? sok : sterSvg; veld.append(el); dingen.push({ el, slecht, x: .1 + Math.random() * .8, y: -60, v: H() * [.3, .42, .58][n], r: Math.random() * 360 }); }
      for (let i = dingen.length; i--;) { const o = dingen[i]; o.y += o.v * d; o.r += 90 * d; o.el.style.transform = `translate(${o.x * B() - 26}px,${o.y}px) rotate(${o.r}deg)`; const raak = o.y > H() - 146 && o.y < H() - 70 && Math.abs(o.x - x) * B() < [66, 56, 48][n]; if (raak || o.y > H()) { o.el.remove(); dingen.splice(i, 1); if (raak) { wie.classList.remove('hap', 'bah'); void wie.offsetWidth; if (o.slecht) { wie.classList.add('bah'); c.toon([196, 165]); if (n > 1) punt(-1); } else { wie.classList.add('hap'); c.toon([660 + punten * 30]); punt(); if (af) return; } } } }
    });
  }
  function piep() {
    doel = [5, 8, 12][n]; const ander = c.vriendjes.find(v => v !== c.figId), N = n ? 6 : 4, dozen = ['#E8412A', '#5BB8F0', '#FFC629', '#86C06A', '#C7A6F2', '#FFB3D1']; let vorig = -1;
    veld.innerHTML = Array.from({ length: N }, (_, i) => `<button class="doos" data-i="${i}" aria-label="Doos ${i + 1}"><span></span><svg viewBox="0 0 120 70" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"><path d="M10 14H110V60Q110 66 104 66H16Q10 66 10 60Z" fill="${dozen[i]}"/><path d="M4 4H116V20H4Z" fill="${dozen[i]}"/><path d="M52 4V66M68 4V66" stroke-width="4"/></svg></button>`).join('');
    if (N === 4) veld.classList.add('vier'); const l = [...veld.children];
    const op1 = () => { if (af) return; let i; do i = Math.floor(Math.random() * N); while (i === vorig); vorig = i; const d = l[i], fout = n > 1 && Math.random() < .28; d.dataset.wie = fout ? 'ander' : 'goed'; d.firstChild.innerHTML = figuurSvg(fout ? ander : c.figId); d.classList.add('op'); na(() => { d.classList.remove('op'); d.dataset.wie = ''; na(op1, [450, 320, 200][n]); }, [2600, 1500, 1000][n]); };
    luister(veld, 'pointerdown', e => { const d = e.target.closest('.doos'); if (!d || !d.dataset.wie || af) return; const w = d.dataset.wie; d.dataset.wie = ''; d.classList.add(w === 'goed' ? 'raak' : 'mis'); na(() => d.classList.remove('raak', 'mis', 'op'), 380); if (w === 'goed') { c.toon([784, 988], .07); punt(); } else { c.toon([220, 175]); punt(-1); } });
    na(op1, 600);
  }
  function naDoen() {
    const wie = [c.figId].concat(c.vriendjes.filter(v => v !== c.figId)).slice(0, n ? 4 : 3), noot = [523, 659, 784, 1047], kleur = ['#FFC629', '#5BB8F0', '#86C06A', '#FFB3D1']; doel = [3, 4, 6][n]; let rij = [], k = 0, mag = false;
    veld.innerHTML = wie.map((w, i) => `<button class="zinger" style="--k:${kleur[i]}" data-i="${i}" aria-label="${c.namen[w]}">${figuurSvg(w)}</button>`).join('') + '<p class="beurtnu" role="status"></p>'; const l = [...veld.querySelectorAll('button')], zeg = veld.querySelector('p');
    const licht = (i, ms = 420) => { l[i].classList.add('zingt'); c.toon([noot[i]], .16); na(() => l[i].classList.remove('zingt'), ms); };
    const speelVoor = () => { mag = false; k = 0; zeg.textContent = 'Kijk goed'; rij.forEach((i, j) => na(() => licht(i), 600 + j * [900, 750, 600][n])); na(() => { mag = true; zeg.textContent = 'Nu jij!'; }, 700 + rij.length * [900, 750, 600][n]); };
    const erbij = () => { let i; do i = Math.floor(Math.random() * wie.length); while (rij.length > 1 && i === rij[rij.length - 1] && i === rij[rij.length - 2]); rij.push(i); speelVoor(); };
    luister(veld, 'click', e => { const b = e.target.closest('.zinger'); if (!b || !mag || af) return; const i = +b.dataset.i; if (i !== rij[k]) { mag = false; zeg.textContent = 'Bijna! Nog een keer'; c.toon([233, 196], .16); b.classList.add('nee'); na(() => b.classList.remove('nee'), 400); return na(speelVoor, 1100); } licht(i, 260); if (++k === rij.length) { mag = false; punt(); if (!af) na(erbij, 700); } });
    if (n > 1) rij.push(Math.floor(Math.random() * wie.length)); na(erbij, 500);
  }
  function zaklamp() {
    doel = [3, 5, 7][n]; let B, H, straal; const meet = () => { B = veld.clientWidth; H = veld.clientHeight; straal = Math.min(B, H) * [.3, .24, .18][n]; }; meet(); const l = [], k = Object.keys(D.ICON).filter(x => c.spullen.includes(x));
    veld.innerHTML = `<div class="donker"></div>`; const don = veld.firstChild, plek = []; for (let i = 0; i < 12; i++) plek.push([(i % 3 + .5) / 3 + (Math.random() - .5) * .12, (Math.floor(i / 3) + .5) / 4 + (Math.random() - .5) * .08]); plek.sort(() => Math.random() - .5);
    plek.forEach((q, i) => { const st = i < doel, b = document.createElement(st ? 'button' : 'span'); b.className = 'verstopt'; if (st) b.setAttribute('aria-label', 'Ster'); b.innerHTML = st ? sterSvg : D.svg('0 0 100 100', D.ICON[k[i % k.length]], '', 4); b.style.left = q[0] * 100 + '%'; b.style.top = q[1] * 100 + '%'; veld.insertBefore(b, don); if (st) l.push({ b, x: q[0], y: q[1], f: Math.random() * 6 }); });
    let x = B / 2, y = H / 2; const schijn = () => { don.style.background = `radial-gradient(circle ${straal}px at ${x}px ${y}px,rgba(255,240,170,.12) 0 82%,rgba(16,12,40,.96) 100%)`; }; schijn(); luister(window, 'resize', () => { const a = x / B, b = y / H; meet(); x = a * B; y = b * H; schijn(); });
    const mik = e => { const r = veld.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top; schijn(); }; luister(c.el, 'pointermove', mik); luister(c.el, 'pointerdown', mik);
    const pak = o => { if (af || o.op) return; o.op = 1; o.b.classList.add('gepakt'); c.toon([784, 988], .07); punt(); };
    luister(veld, 'pointerdown', e => { const r = veld.getBoundingClientRect(), a = e.clientX - r.left, b = e.clientY - r.top, o = l.filter(q => !q.op).map(q => ({ q, d: Math.hypot(q.x * B - a, q.y * H - b) })).sort((p, q) => p.d - q.d)[0]; if (o && o.d < 44) pak(o.q); });
    luister(veld, 'click', e => { if (e.detail) return; const o = l.find(q => q.b === e.target.closest('button')); if (o) pak(o); });
    if (n > 1) lus((d, t) => l.forEach(o => { if (o.op) return; o.x = Math.max(.08, Math.min(.92, o.x + Math.cos(t + o.f) * d * .07)); o.y = Math.max(.08, Math.min(.92, o.y + Math.sin(t * 1.3 + o.f) * d * .07)); o.b.style.left = o.x * 100 + '%'; o.b.style.top = o.y * 100 + '%'; }));
  }
  function cijfers() {
    const code = c.code; doel = code.length; let fout = 0;
    veld.innerHTML = `<div class="kluis"><div class="vakjes">${code.map(() => '<b></b>').join('')}</div><div class="toetsen">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<button data-c="${i}">${i}</button>`).join('')}</div><p role="status"></p></div>`; const v = [...veld.querySelectorAll('.vakjes b')], p = veld.querySelector('p');
    luister(veld, 'click', e => { const b = e.target.closest('[data-c]'); if (!b || af) return; if (+b.dataset.c === code[punten]) { v[punten].textContent = b.dataset.c; c.toon([523 + punten * 90]); punt(); } else { fout++; c.toon([220, 175]); b.classList.remove('nee'); void b.offsetWidth; b.classList.add('nee'); p.textContent = fout > 2 ? `Hint: het volgende cijfer is ${code[punten]}` : fout > 1 ? `Hint: het is ${code[punten] > 5 ? 'hoger dan 5' : 'lager dan 6'}` : 'Mis! Denk terug aan de plek.'; } if (fout > 2 && +b.dataset.c === code[punten - 1]) p.textContent = ''; });
  }
  function slot() {
    doel = 3; let hoek = 0, zone = 1, breed = [1.9, 1.25, .85][n], snel = [1.5, 2.3, 3][n], richt = 1;
    const boog = () => { const a = zone - breed / 2, b = zone + breed / 2, q = z => `${(100 + 74 * Math.sin(z)).toFixed(1)} ${(100 - 74 * Math.cos(z)).toFixed(1)}`; veld.querySelector('.zone').setAttribute('d', `M${q(a)}A74 74 0 0 1 ${q(b)}`); };
    veld.innerHTML = `<button class="slotknop" aria-label="Tik als het pijltje in het groen staat"><svg viewBox="0 0 200 200" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="100" cy="100" r="92" fill="#C98B55"/><circle cx="100" cy="100" r="74" stroke="#fff" stroke-width="22"/><path class="zone" stroke="#3FA34D" stroke-width="22" stroke-linecap="butt"/><circle cx="100" cy="100" r="62"/><circle cx="100" cy="100" r="86"/><g class="wijzer"><path d="M100 100V34" stroke-width="9"/><path d="M100 14L112 40H88Z" fill="#E8412A" stroke-width="4"/></g><circle cx="100" cy="100" r="34" fill="#FFC629"/><path d="M100 88a9 9 0 0 1 5 16l3 12h-16l3-12a9 9 0 0 1 5-16z" fill="${K}" stroke="none"/></svg></button><div class="grotekist"><svg viewBox="-60 -110 120 120" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${F.kist()}</svg></div>`;
    const w = veld.querySelector('.wijzer'), knop = veld.querySelector('.slotknop'); boog();
    lus(d => { hoek = (hoek + richt * snel * d + TAU) % TAU; w.setAttribute('transform', `rotate(${hoek * 360 / TAU} 100 100)`); });
    const tik = e => { if (af || e.target.closest('.over,.rond')) return; e.preventDefault(); const v = Math.abs(((hoek - zone + Math.PI * 3) % TAU) - Math.PI); knop.classList.remove('raak', 'mis'); void knop.offsetWidth; if (v <= breed / 2 + .12) { knop.classList.add('raak'); c.toon([392 + punten * 130, 523 + punten * 130], .08); zone = (zone + 1.8 + Math.random() * 2) % TAU; richt *= n ? -1 : 1; snel *= 1.15; boog(); punt(); if (af) veld.querySelector('.kistje').classList.add('open'); } else { knop.classList.add('mis'); c.toon([220]); } };
    luister(c.el, 'pointerdown', tik); luister(knop, 'click', e => { if (e.detail === 0) tik(e); });
  }
}
window.Spelletje = { start, stop: () => { if (bezig) bezig(); }, UIT };
}
