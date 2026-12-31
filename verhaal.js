/* Het doorlopende verhaal, de ekster en de schatkaart. Teksten kun je hier aanpassen. */
{
const D = window.SchatPreview._, F = window.Film, K = '#231815', Y = '#FFC629';
// Drie verhaallijnen: elke keer spelen een andere.
const LIJN = [
  { begin: 'O nee! Ekkie de ekster houdt van alles wat glimt. En hup, daar vliegt ze, met jullie schat!',
    spoor: ['Een zwarte veer! Hier is Ekkie geweest.', 'Ekkie lacht je uit. Kraa kraa, jullie vinden mij nooit!', 'Nog een veer. En kruimels van jullie koekjes.', 'De schat is zwaar. Ekkie moet even uitpuffen.', 'Ekkie kijkt achterom. O jee, jullie komen dichterbij!', 'Een spoor van glitters. Er zit een gat in haar zak!'],
    bijna: 'Ssst. Ekkie is moe geworden. Ze moet nu heel dichtbij zijn.', eind: 'Ekkie wilde niet stelen. Ze wilde gewoon meespelen. De volgende keer vragen we haar erbij.' },
  { begin: 'Ekkie de ekster is vandaag jarig, en niemand weet het. Boos pakt ze de schat. Kom hem maar halen!',
    spoor: ['Een slinger aan een veer. Ekkie heeft haast.', 'Ekkie oefent een liedje. Het klinkt als een piepende deur.', 'Er ligt taart op de grond. Er is al van gepikt.', 'Ekkie blaast een ballon op. Pats! Dat hoorde je toch ook?', 'Een feesthoed met een deuk. Je bent op de goede weg.', 'Ekkie telt haar gasten. Nul. Daar moeten we iets aan doen.'],
    bijna: 'Hoor je dat? Ekkie zingt heel zacht voor zichzelf. Loop maar op je tenen.', eind: 'Eindelijk visite! Ekkie geeft de schat terug. Zingen jullie nog even voor haar?' },
  { begin: 'Ekkie de ekster bouwt een nest. Er moet nog iets in dat glimt. Jullie schat, bijvoorbeeld!',
    spoor: ['Een takje, een touwtje en een veer. Ekkie is aan het bouwen.', 'Ekkie probeert een theelepel. Die past niet in het nest.', 'Er mist een sok in huis. Raad eens wie die heeft.', 'Ekkie sjouwt en zucht. Een schat is geen veertje.', 'Piep! Wat was dat? Ekkie zegt dat ze niets hoort.', 'Piep piep! Ekkie wordt een beetje rood.'],
    bijna: 'Piep piep piep! Het nest is vlakbij. Zachtjes nu.', eind: 'In het nest zitten drie kleine eksters. Ekkie geeft de schat terug. Een oude sok is veel zachter.' }
];
const regel = (l, i, n) => { const v = LIJN[l % LIJN.length]; return i === 0 ? v.begin : i === n - 1 ? v.bijna : v.spoor[(i - 1) % v.spoor.length]; };

// Ekkie: poten op (0,0), ongeveer 70 hoog.
const ekster = (c = '', zak = 1) => `<g class="ekster ${c}"><path d="M-14 -26L-62 -6L-56 -20Z" fill="#1F4E7A"/><path d="M-5 -10V0H3M7 -10V0H15" stroke-width="3.500"/><path d="M-24 -30Q-22 -6 4 -8Q28 -10 26 -36L10 -58Q-16 -52 -24 -30Z" fill="${K}"/><path d="M-4 -12Q18 -8 24 -30Q14 -40 4 -32Q-6 -24 -4 -12Z" fill="#fff" stroke="none"/><circle cx="16" cy="-54" r="17" fill="${K}"/><path d="M31 -60L52 -53L30 -46Z" fill="#8A94A6" stroke-width="3"/><circle cx="20" cy="-58" r="6.500" fill="#fff" stroke="none"/><circle cx="22" cy="-57" r="3" fill="${K}" stroke="none"/><path d="M12 -67L26 -65" stroke="#fff" stroke-width="3"/><g class="vleugel"><path d="M-2 -44Q-34 -46 -40 -20Q-14 -14 4 -28Z" fill="#2E6FA8"/><path d="M-32 -26Q-14 -24 -4 -34" stroke-width="2.500"/></g>${zak ? `<g transform="translate(46 -36)"><path d="M0 -14Q-16 -2 -12 12Q0 20 12 12Q16 -2 0 -14Z" fill="#C98B55" stroke-width="3"/><g transform="translate(0 4) scale(.62)">${F.ster(0, 0, 1)}</g></g>` : ''}</g>`;
const veer = (x, y, r = 0, c = '') => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="${c}"><path d="M0 12Q-10 -4 4 -20Q12 -4 0 12ZM0 18L3 -10" fill="#2E6FA8" stroke-width="2.500"/></g></g>`;

// Plekken op de kaart: een slinger van onder naar boven.
let kn = 0;
const punten = n => Array.from({ length: n + 1 }, (_, i) => { const f = i / n; return [195 + 118 * Math.sin(i * 1.9 + .5) * (i === 0 ? .7 : 1), 476 - f * 372]; });
const weg = p => p.slice(1).map((q, i) => { const a = p[i], m = (a[1] + q[1]) / 2; return `C${a[0]} ${m} ${q[0]} ${m} ${q[0]} ${q[1]}`; });
// o: thema, icoon(id), plekken, i (raadsel waar ze naartoe gaan), sterren, loop (animeren)
function kaart(o) {
  const n = o.plekken.length, p = punten(n), w = weg(p), begin = `M${p[0][0]} ${p[0][1]}`, deel = (a, b) => `M${p[a][0]} ${p[a][1]}` + w.slice(a, b).join('');
  const hoek = o.thema.icon.match(/^<svg[^>]*>([\s\S]*)<\/svg>$/)[1], los = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" opacity=".32" stroke-width="4">${hoek}</g>`;
  const leeg = [[52, 60], [330, 64], [60, 250], [338, 290], [46, 420], [340, 440]].filter(q => p.every(z => Math.hypot(z[0] - q[0] , z[1] - q[1]) > 78)).slice(0, 4);
  // De kaart is gescheurd: elk stuk loopt tot halverwege de volgende plek. Stuk j hoort bij plek j+1.
  const grens = j => j >= n ? -20 : (p[j][1] + p[j + 1][1]) / 2, rand = (y, om) => { const q = Array.from({ length: 14 }, (_, k) => [12 + k * 28, y + ((k * 37 + Math.round(y)) % 17) - 8]); return (om ? q.reverse() : q).map(z => z.join(' ')).join('L'); };
  const stuk = (van, tot) => `M-20 ${van <= 0 ? 540 : grens(van)}L${van <= 0 ? '410 540' : rand(grens(van), 0) + 'L410 ' + grens(van)}L410 ${grens(tot)}L${rand(grens(tot), 1)}L-20 ${grens(tot)}Z`, id = 'k' + (kn++), los1 = o.loop && o.i > 0, tot = los1 ? o.i : o.i + 1;
  return `<svg class="schatkaart ${los1 ? 'metstuk' : ''}" viewBox="0 0 390 520" preserveAspectRatio="xMidYMid meet" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="Schatkaart. ${o.i} van ${n} plekken gevonden."><defs><clipPath id="${id}a"><path d="${stuk(0, tot)}"/></clipPath><clipPath id="${id}b"><path d="${stuk(o.i, o.i + 1)}"/></clipPath></defs><path d="M14 22Q60 8 110 18T214 14T316 20T376 16Q384 90 374 150T380 270T372 390T378 504Q300 514 240 504T130 510T14 502Q6 420 18 350T10 210T20 110Z" fill="#000" opacity=".16" stroke="#F8E7BC" stroke-width="3" stroke-dasharray="4 12"/><g clip-path="url(#${id}a)"><g id="${id}"><path d="M14 22Q60 8 110 18T214 14T316 20T376 16Q384 90 374 150T380 270T372 390T378 504Q300 514 240 504T130 510T14 502Q6 420 18 350T10 210T20 110Z" fill="#F8E7BC"/><path d="M30 38Q90 28 150 36T360 34V486Q250 496 180 488T32 488Z" stroke="#D9B778" stroke-width="3"/>
  ${leeg.map((q, i) => los(q[0] - 28, q[1] - 28, .56, [-12, 10, 8, -9][i])).join('')}
  <path d="${begin}${w.join('')}" stroke="#C9A866" stroke-width="7" stroke-dasharray="1 15"/><path d="${deel(0, o.i)}" stroke="#C92F1B" stroke-width="8" stroke-dasharray="14 13"/>
  <path class="loopweg" d="${deel(o.i, o.i + 1)}" stroke="#C92F1B" stroke-width="8" stroke-dasharray="14 13" ${o.loop ? 'opacity="0"' : 'opacity="0"'}/>
  ${p.slice(1).map((q, j) => j < o.i ? `<g transform="translate(${q[0]} ${q[1]})"><circle r="33" fill="#fff"/><g transform="translate(-22 -23) scale(.44)">${o.icoon(o.plekken[j])}</g><g transform="translate(24 -24)">${F.ster(0, 0, 1.15)}</g></g>${veer(q[0] - 38, q[1] + 16, -24)}` : `<g transform="translate(${q[0]} ${q[1]})" class="${j === o.i ? 'doelplek' : ''}">${j === n - 1 ? `<circle r="33" fill="#FFE08A"/><path d="M-13 -13L13 13M13 -13L-13 13" stroke="#C92F1B" stroke-width="10"/>` : `<circle r="${j === o.i ? 33 : 26}" fill="${j === o.i ? Y : '#EBD5A0'}"/><text y="${j === o.i ? 14 : 11}" text-anchor="middle" font-family="Bowlby One, sans-serif" font-size="${j === o.i ? 38 : 30}" fill="${K}" stroke="none">?</text>`}</g>`).join('')}
  </g></g>${los1 ? `<g class="losstuk"><g clip-path="url(#${id}b)"><use href="#${id}"/></g><path d="M${rand(grens(o.i), 0)}${o.i + 1 < n ? 'M' + rand(grens(o.i + 1), 1) : ''}" stroke="#fff" stroke-width="3"/></g>` : tot < n ? `<path d="M${rand(grens(tot), 0)}" stroke="#fff" stroke-width="3" opacity=".8"/>` : ''}
  ${o.i < n ? `<g class="ekkieplek" transform="translate(${p[o.i + 1][0] + (p[o.i + 1][0] > 220 ? -62 : 50)} ${p[o.i + 1][1] - 8}) scale(${p[o.i + 1][0] > 220 ? 1 : -1} 1)">${ekster(o.loop ? 'pest' : '')}</g>` : ''}
  <g class="loper" transform="translate(${p[o.i][0]} ${p[o.i][1]})"><g transform="translate(-33 -58) scale(.64)"><g class="figk">${F.binnen(figuurSvg(o.thema.id))}</g></g></g></svg>`;
}
// Laat het figuur naar de volgende plek lopen.
function loop(el, stap, klaar) {
  const pad = el.querySelector('.loopweg'), l = el.querySelector('.loper'), e = el.querySelector('.ekster'); if (!pad || !l) return;
  const L = pad.getTotalLength(), eind = L - 46, stil = matchMedia('(prefers-reduced-motion: reduce)').matches; if (stil) { const q = pad.getPointAtLength(eind); l.setAttribute('transform', `translate(${q.x} ${q.y})`); return klaar(); }
  let t0 = 0, v = -1; const f = t => { if (!el.isConnected) return; t0 = t0 || t; const s = Math.min(1, (t - t0) / 1900), g = s * s * (3 - 2 * s), q = pad.getPointAtLength(eind * g), h = Math.abs(Math.sin(s * Math.PI * 7)); l.setAttribute('transform', `translate(${q.x} ${q.y - h * 9}) rotate(${(Math.sin(s * Math.PI * 7) * 5).toFixed(1)})`); const n = Math.floor(s * 7); if (n !== v && s < 1) { v = n; stap(n); } if (s < 1) requestAnimationFrame(f); else { if (e) e.classList.add('vliegt'); klaar(); } }; requestAnimationFrame(f);
}
// Het losse stuk op zijn plek leggen: tikken, of vanzelf na een tijdje.
function leg(el, klaar) {
  const l = el.querySelector('.losstuk'); if (!l) return klaar(); let op = false;
  const doe = () => { if (op || !el.isConnected) return; op = true; l.classList.add('past'); setTimeout(klaar, 520); }; el.addEventListener('click', doe); setTimeout(doe, 7000);
}
window.Verhaal = { leg, LIJN, regel, ekster, veer, kaart, loop };
}
