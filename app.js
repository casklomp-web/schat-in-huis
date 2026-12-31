/* Schat in Huis, app. Geen bibliotheken, geen server: alles, ook de foto's, blijft op de telefoon. */
{
const P = window.SchatPreview, D = P._, T = window.TEKST, TH = window.THEMAS, esc = D.esc;
const $ = i => document.getElementById(i), app = $('app'), blad = $('blad'), hulp = $('hulp'), cam = $('cam');
const sv = (b, vb = '0 0 24 24', w = 3) => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
const I = {
  pauze: sv('<path d="M8 5V19M16 5V19"/>', undefined, 4),
  terug: sv('<path d="M15 4l-8 8 8 8"/>'), verder: sv('<path d="M3 3l8 9-8 9"/>', '0 0 14 24'), vink: sv('<path d="M4 13l5 6L20 5"/>', undefined, 4),
  slot: sv('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', undefined, 2.6), kruis: sv('<path d="M4 4l16 16M20 4L4 20"/>', undefined, 5),
  luid: sv('<path d="M3 9v6h4l6 5V4L7 9zM17 8q3 4 0 8"/>', undefined, 2.6), lamp: sv('<path d="M9 18h6M10 22h4M8 15a7 7 0 1 1 8 0v3H8z"/>', undefined, 2.4),
  camera: sv('<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>', undefined, 2.4)
};
const ster = (vol = true) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.200l3 6.300 6.900.9-5 4.800 1.200 6.900L12 17.700l-6.100 3.400 1.200-6.900-5-4.800 6.900-.9z" fill="${vol ? '#FFC629' : '#E7DFDA'}" stroke="${vol ? '#231815' : '#CFC4BD'}" stroke-width="1.800" stroke-linejoin="round"/></svg>`;
const EIGEN = '<path d="M14 30H32L40 18H60L68 30H86V82H14Z" fill="#fff"/><circle cx="50" cy="55" r="17" fill="#A9D3F5"/><circle cx="50" cy="55" r="7" fill="#231815"/><path d="M74 40H78"/>';
const thema = id => TH.find(t => t.id === id) || TH[0], pak = (l, i) => l[i % l.length];

/* ---------- plekken: vaste en eigen ---------- */
const eigen = id => id[0] === '+', naam = id => eigen(id) ? id.slice(1) : D.place(id).label;
const de = id => eigen(id) ? '‘' + id.slice(1) + '’' : D.the(id);
const woord = id => eigen(id) ? id.slice(1).normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase() : D.place(id).w;
const icoon = id => eigen(id) ? D.svg('0 0 100 100', EIGEN, '', 4) : P.placeIcon(id);

/* ---------- opslag: instellingen in localStorage, foto's in IndexedDB ---------- */
const SLEUTEL = 'schatinhuis.app.1';
let st = { tochten: [], maak: null, spel: null, geluid: true, waar: 'begin', stap: 0, id: null };
try { const o = JSON.parse(localStorage.getItem(SLEUTEL)); if (o && Array.isArray(o.tochten)) st = Object.assign(st, o); } catch (e) {}
if (st.spel && !Array.isArray(st.spel.sterren)) st.spel = null; // spel uit de eerste versie, met briefjes
let bewaard = true;
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(st)); } catch (e) { bewaard = false; } };
const foto = new Map(); let db = null;
const alsBlob = u => { const s = atob(u.split(',')[1]), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: 'image/jpeg' }); };
const inKaart = (k, u, v) => { const o = foto.get(k); if (o) URL.revokeObjectURL(o.url); foto.set(k, { url: URL.createObjectURL(alsBlob(u)), k: v }); };
const winkel = m => db.transaction('f', m).objectStore('f');
const openDb = () => new Promise(ok => {
  let klaar = false; const einde = () => { if (!klaar) { klaar = true; ok(); } }; setTimeout(einde, 2500);
  try {
    const r = indexedDB.open('schatinhuis', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onerror = () => { bewaard = false; einde(); };
    r.onsuccess = () => { db = r.result; const c = winkel('readonly').openCursor(); c.onerror = einde; c.onsuccess = () => { const x = c.result; if (!x) return einde(); try { inKaart(x.key, x.value.u, x.value.k); } catch (e) {} x.continue(); }; };
  } catch (e) { bewaard = false; einde(); }
});
const zetFoto = (k, u, v) => { inKaart(k, u, v); if (db) try { const w = winkel('readwrite').put({ u, k: v }, k); w.onerror = () => { bewaard = false; }; } catch (e) { bewaard = false; } };
const wisFotos = begin => { for (const k of [...foto.keys()]) if (k.startsWith(begin)) { URL.revokeObjectURL(foto.get(k).url); foto.delete(k); if (db) try { winkel('readwrite').delete(k); } catch (e) {} } };
const refK = (t, id) => t.id + '/plek/' + id, kidK = (t, i) => t.id + '/spel/' + i;

const VB = { id: 'voorbeeld', thema: 'piraten', naam: 'Noor', kids: ['Sem', 'Lina'], lft: '6-7', plekken: ['koelkast', 'bank', 'kapstok', 'bed'], zaad: 4 };
const tocht = id => id === 'voorbeeld' ? VB : st.tochten.find(t => t.id === id);
const leeg = () => ({ id: null, thema: 'piraten', naam: '', kids: [], lft: '6-7', plekken: [], zaad: Math.floor(Math.random() * 1e6) });
const compleet = t => t === VB || t.plekken.every(p => foto.has(refK(t, p)));
const beeld = (t, id) => { const f = foto.get(refK(t, id)); return f ? f.url : 'data:image/svg+xml,' + encodeURIComponent(icoon(id).replace('viewBox="0 0 100 100"', 'viewBox="-14 -14 128 128" width="640" height="640"').replace(/(<svg[^>]*>)/, `$1<rect x="-14" y="-14" width="128" height="128" fill="${thema(t.thema).zacht}" stroke="none"/>`)).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29'); };
const bg = u => `background-image:url(&quot;${u}&quot;)`;

/* ---------- geluid, stem, scherm aan ---------- */
let ac;
function toon(r, g = 0.13) {
  if (!st.geluid) return;
  try {
    wek();
    r.forEach((f, i) => { const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + i * g; o.type = 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(0.22, t + 0.015); v.gain.exponentialRampToValueAtTime(0.0001, t + g * 1.7); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + g * 1.8); });
  } catch (e) {}
}
const goed = () => toon([523, 659, 784]), mis = () => toon([233, 196], 0.16), tikje = () => toon([660], 0.06), klaar = () => toon([523, 659, 784, 1047, 784, 1047], 0.15);
// Voorlezen: vooraf ingesproken fragmenten uit de map stem/, dus geen computerstem van de telefoon.
const kanPraten = !!(window.AudioContext || window.webkitAudioContext);
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} // ook hoorbaar als de iPhone op stil staat
// Staat de mannenstem er helemaal in? Zet dan op true.
const MAN_KLAAR = false, NIEUW_KLAAR = false;
// Zinnen die nog ingesproken moeten worden: niet ophalen zolang ze er niet zijn.
const isEr = id => NIEUW_KLAAR || id.includes('/') || !/-hoi$|^f-|^a-(vang|piep|zaklamp|na|slot|hallo|help|foto|kijk|smiley|beurt|gevonden2|top|k(gat|puzzel|tweeling))$/.test(id);
const stemMap = w => (w || (MAN_KLAAR ? st.stem : 'vrouw')) === 'man' ? 'stem-man/' : 'stem/';
const stemmen = new Map(); let praat = 0, bronnen = [];
const wek = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); return ac; };
function stem(id) {
  const u = id.includes('/') ? id : stemMap() + id;
  if (!stemmen.has(u)) stemmen.set(u, fetch(u + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, nee) => ac.decodeAudioData(b, ok, nee))).catch(() => { stemmen.delete(u); return null; }));
  return stemmen.get(u);
}
const knopPraat = aan => { document.documentElement.classList.toggle('spreekt', aan); document.querySelectorAll('[data-a^=lees]').forEach(b => b.classList.toggle('praat', aan)); };
async function zeg(ids, wacht = 0.05) {
  if (!kanPraten || !st.geluid) return;
  ids = ids.filter(isEr); if (!ids.length) return;
  stil(); leest = ids.join(); const beurt = praat; try { wek(); } catch (e) { return; }
  const l = (await Promise.all(ids.map(stem))).filter(Boolean); if (beurt !== praat || !l.length) return;
  let t = ac.currentTime + wacht; knopPraat(true);
  l.forEach((b, i) => { const s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(t); t += b.duration + 0.35; bronnen.push(s); if (i === l.length - 1) s.onended = () => { if (beurt === praat) { bronnen = []; knopPraat(false); } }; });
}
function stil() { praat++; bronnen.forEach(s => { try { s.onended = null; s.stop(); } catch (e) {} }); bronnen = []; knopPraat(false); }
let leest = '';
const leesOf = ids => { if (bronnen.length && leest === ids.join()) stil(); else { zeg(ids); leest = ids.join(); } };
// Haalt de stem voor deze speurtocht vast op, zodat het spel ook zonder internet voorleest.
const VAST = ['raad', 'tweeling', 'gat', 'puzzel', 'code', 'hussel', 'gevonden', 'gevonden3', 'schat', 'mis', 'ren', 'hint', 'einde', 'help', 'foto', 'kijk', 'smiley', 'beurt', 'gevonden2', 'top', 'kgat', 'kpuzzel', 'ktweeling', 'vang', 'piep', 'zaklamp', 'na', 'slot'].map(x => 'a-' + x);
const klaargezet = new Set();
async function zetKlaar(t) {
  const l = VAST.concat([0, 1, 2, 3, 4, 5, 6, 7].map(i => t.thema + '-v' + i), [0, 1, 2, 3, 4, 5, 6].map(i => t.thema + '-o' + i), t.thema + '-hoi', t.thema + '-begin', t.thema + '-einde', t.plekken.filter(p => !eigen(p)).map(p => 'r-' + p)).filter(isEr).map(x => stemMap() + x).filter(x => !klaargezet.has(x));
  for (let i = 0; i < l.length; i += 6) await Promise.all(l.slice(i, i + 6).map(x => fetch(x + '.mp3').then(r => { if (r.ok) klaargezet.add(x); }).catch(() => {})));
}
let wl;
async function wakker(aan) { try { if (aan && !wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } else if (!aan && wl) { await wl.release(); wl = null; } } catch (e) { wl = null; } }
document.addEventListener('visibilitychange', () => { if (document.hidden) stil(); else if (st.waar === 'spel') wakker(true); });

/* ---------- foto's vergelijken ---------- */
let werker, beurt = 0; const wacht = new Map();
function kenmerk(rgba) {
  return new Promise(ok => {
    const id = ++beurt, t = setTimeout(() => { wacht.delete(id); ok(null); }, 12000);
    try {
      if (!werker) { werker = new Worker('oog.js'); werker.onmessage = e => { const f = wacht.get(e.data.id); if (f) f(e.data.k || null); }; werker.onerror = () => { wacht.forEach(f => f(null)); werker = null; }; }
      wacht.set(id, k => { clearTimeout(t); wacht.delete(id); ok(k); }); werker.postMessage({ id, rgba });
    } catch (e) { clearTimeout(t); wacht.delete(id); ok(null); }
  });
}
const lijkt = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
// Goed als deze plek het meest lijkt van de hele route, en genoeg. Grenzen getest op foto's van echte kamers.
function klopt(t, i, k) {
  const s = t.plekken.map(p => { const f = foto.get(refK(t, p)); return f && f.k && k ? lijkt(f.k, k) : -1; }); if (s[i] < 0) return false;
  const ander = Math.max(-1, ...s.filter((x, j) => j !== i));
  return s[i] > 0.88 || (s[i] > ander && (s[i] > 0.79 || (s[i] > 0.74 && s[i] - ander > 0.04)));
}

/* ---------- camera ---------- */
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const alsApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let ingebed = true; try { ingebed = window.top !== window.self; } catch (e) {}
let stroom = null, naFoto = null;
function vierkant(bron, w, h) {
  const z = Math.min(w, h), maak = n => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: n === 160 }); x.imageSmoothingQuality = 'high'; x.drawImage(bron, (w - z) / 2, (h - z) / 2, z, z, 0, 0, n, n); return [c, x]; };
  const [g] = maak(800), [k, kx] = maak(400), c = document.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(k, 0, 0, 160, 160);
  return { u: g.toDataURL('image/jpeg', 0.78), rgba: x.getImageData(0, 0, 160, 160).data };
}
function dichtCam() { if (stroom) stroom.getTracks().forEach(t => t.stop()); stroom = null; cam.hidden = true; cam.innerHTML = ''; app.inert = false; }
// Binnen een andere pagina mag de camera niet live; dan opent de camera van de telefoon zelf.
async function maakFoto(titel, cb) {
  naFoto = cb; stil();
  if (ingebed || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) { $('foto').value = ''; $('foto').click(); return; }
  cam.innerHTML = `<h2>${titel}</h2><div class="zoeker"><video playsinline muted autoplay></video></div><div class="bediening"><button class="link" data-a="camdicht">Terug</button><button class="sluiter" data-a="klik" aria-label="Maak de foto" disabled></button><span></span></div>`;
  cam.hidden = false; app.inert = true;
  try {
    const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
    if (cam.hidden) return s.getTracks().forEach(t => t.stop());
    stroom = s; const v = cam.querySelector('video'); v.srcObject = s; await v.play(); cam.querySelector('.sluiter').disabled = false;
  } catch (e) {
    if (cam.hidden) return;
    cam.innerHTML = `<h2>De camera staat uit</h2><p>Geef in de instellingen van je telefoon toegang tot de camera, of gebruik de gewone camera.</p>${knop('camgewoon', I.camera + 'Open de gewone camera')}<button class="link" style="color:#fff" data-a="camdicht">Terug</button>`;
  }
}
$('foto').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f), im = new Image();
  im.onload = () => { const r = vierkant(im, im.naturalWidth, im.naturalHeight); URL.revokeObjectURL(u); dichtCam(); naFoto(r); };
  im.onerror = () => { URL.revokeObjectURL(u); dichtCam(); toast('Deze foto kan niet gelezen worden. Maak een nieuwe.'); }; im.src = u;
});

/* ---------- schermen ---------- */
let richting = '', fout = ''; const gezien = [];
const scherm = (h, wereld, top, mid, voet, c = '') => `<div class="s ${richting} ${richting ? 'nieuw' : ''} ${c}" style="--h:${h}"><div class="beeld">${wereld}<header class="top">${top}</header></div><div class="mid">${mid}</div>${voet ? `<footer class="voet">${voet}</footer>` : ''}</div>`;
const terugknop = a => `<button class="rond" data-a="${a}" aria-label="Terug">${I.terug}</button>`;
const knop = (a, t, c = '') => `<button class="knop ${c}" data-a="${a}">${t}</button>`;
const leesknop = a => kanPraten ? `<button class="lees" data-a="${a}">${I.luid}Lees voor</button>` : '';
// De figuur bovenaan: hoe hij kijkt hangt af van wat er gebeurt.
const figuur = (t, stand = '', groot = 0) => `<button class="figuur ${stand} ${groot ? 'groot' : ''} ${groot === 'groot kind' ? 'kind' : ''}" data-a="hoi" aria-label="${T.figuur[t.thema][0]}">${figuurSvg(t.thema)}</button>`;
const KLEUR = ['#C02A17', '#1F4E9C', '#2C6E2F', '#8A3FA8', '#A34A00', '#0B6480', '#A32C78', '#4A2BB0'];
const wie = (t, i) => { const l = [t.naam].concat(t.kids), j = i % l.length; return { n: l[j], c: KLEUR[j % 8] }; };
const chip = (w, tekst) => `<span class="beurt"><i style="background:${w.c}">${esc([...w.n][0].toUpperCase())}</i><span><b>${esc(w.n)}</b> ${tekst}</span></span>`;
const kleuter = t => t.lft === '4-5';
const SMILEY = ['Niet leuk', 'Gewoon', 'Heel leuk'];
const smiley = i => `<svg viewBox="0 0 60 60" fill="none" stroke="#231815" stroke-width="4" stroke-linecap="round" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="${['#A9D3F5', '#FFE08A', '#FFC629'][i]}"/><path d="M21 23V26M39 23V26" stroke-width="5"/><path d="${['M19 42Q30 32 41 42', 'M20 39H40', 'M17 35Q30 52 43 35'][i]}"/></svg>`;
const rijSter = (n, m = 3) => `<div class="sterren" role="img" aria-label="${n} van ${m} sterren">${Array.from({ length: m }, (_, i) => `<span class="plop">${ster(i < n)}</span>`).join('')}</div>`;
const som = g => g.sterren.reduce((a, b) => a + (b || 0), 0);

const poster = t => { const h = thema(t.thema); return `<button class="poster" data-a="open" data-id="${esc(t.id)}" style="--z:${h.zacht}">${h.wereld(.95)}<span><b>${t === VB ? 'Probeer het voorbeeld' : 'Voor ' + esc(t.naam)}</b><small>${h.label}, ${t.plekken.length} plekken</small></span></button>`; };
const speelTop = (t, g) => `<div class="pad" role="img" aria-label="Raadsel ${g.i + 1} van ${t.plekken.length}">${t.plekken.map((x, j) => `<i class="${j < g.i ? 'ja' : j === g.i ? 'nu' : ''}"></i>`).join('')}</div><div class="punt" aria-label="${som(g)} sterren">${ster()}${som(g)}</div><button class="rond" data-a="pauze" aria-label="Pauze of stoppen">${I.pauze}</button>`;

const S = {
  begin() {
    const s = st.spel && tocht(st.spel.id);
    const n = Object.keys(st.stickers || {}).length;
    return scherm('54%', Film.huis(gezien), `<div class="merk"><img src="img/icon-180.png" alt="">Schat in Huis</div><button class="menuknop stemknop" data-a="stemkeuze" aria-label="Stem en geluid">${I.luid}Stem</button>`,
      `<div><h1>Maak van je huis een schattenjacht</h1><p class="zeg belofte">Gratis, zonder account. Foto’s blijven bij jou.</p></div>
      ${s ? `<button class="balk" data-a="hervat">Verder met ${esc(s.naam)}, raadsel ${Math.min(st.spel.i + 1, s.plekken.length)}${I.verder}</button>` : ''}
      <div class="posters">${st.tochten.map(poster).join('')}${poster(VB)}</div>
      <button class="balk" data-a="stickers">Stickerboek: ${n} van ${TH.length}<span class="rijtje">${TH.filter(x => (st.stickers || {})[x.id]).slice(0, 4).map(x => `<span>${figuurSvg(x.id, 'blij')}</span>`).join('')}</span>${I.verder}</button>
      <div class="rij"><button class="link" data-a="uitleg">Hoe werkt het?</button><button class="link" data-a="deel" style="margin-left:auto">Deel de app</button></div>
      <a class="link tips" href="tips/">Tips voor een speurtocht in huis</a>
      ${bewaard ? '' : '<p class="fout">Deze browser bewaart niets. Je speurtocht verdwijnt als je de app sluit.</p>'}
      ${isIOS && !alsApp && !ingebed ? '<button class="link" data-a="installeer">Zet de app op je beginscherm</button>' : ''}`, `<div class="rij">${knop('nieuw', 'Zelf maken', 'wit')}${knop('snel', 'Snel beginnen', 'groei')}</div>`);
  },
  snel() {
    const m = st.vlug, h = thema(m.thema);
    return scherm('34%', h.wereld(0), terugknop('naarbegin') + `<button class="menuknop" data-a="anders">Ander thema</button>` + figuur(m, 'zwaai', 1), `<h1>Speuren met ${T.figuur[m.thema][0]}</h1>
      <div><label for="vnaam">Voor wie is het?</label><input type="text" id="vnaam" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Voornaam" value="${esc(m.naam)}"></div>
      <div><span class="label">Hoe oud?</span><div class="drieknop">${[['4-5', '4 en 5'], ['6-7', '6 en 7'], ['8-10', '8 tot 10']].map(a => `<button data-a="vlft" data-id="${a[0]}" aria-pressed="${m.lft === a[0]}">${a[1]}</button>`).join('')}</div></div>
      <div><span class="label routekop">De route<button class="link" data-a="routeanders">Andere plekken</button></span><div class="route">${m.plekken.map((p, i) => `<span>${icoon(p)}<small>${i === 3 ? 'Schat bij ' + de(p) : naam(p)}</small></span>`).join('')}</div></div>`, (fout ? `<p class="fout schud" role="alert">${fout}</p>` : '') + knop('snelklaar', I.camera + 'Foto’s maken'));
  },
  maak() {
    const m = st.maak, n = m.plekken.length, h = thema(m.thema);
    const top = terugknop('maakterug') + `<div class="stap" role="img" aria-label="Stap ${st.stap + 1} van 3">${[0, 1, 2].map(i => `<i class="${i <= st.stap ? 'ja' : ''}"></i>`).join('')}</div>`;
    const f = fout ? `<p class="fout schud" role="alert">${fout}</p>` : '';
    if (st.stap === 0) return scherm('41%', h.wereld(1.15), top, `<div><h1>${h.label}</h1><p class="zeg" style="margin-top:6px">${h.tagline}</p></div><div class="themas">${TH.map(t => `<button class="thema" style="--z:${t.zacht}" data-a="thema" data-id="${t.id}" aria-pressed="${m.thema === t.id}"><i>${t.icon}</i>${t.label}</button>`).join('')}</div>`, knop('maakverder', 'Verder'));
    if (st.stap === 1) return scherm('19%', h.wereld(0), top, `<h1>Wie gaan er zoeken?</h1>
      <div><label for="naam">Voor wie is het?</label><input type="text" id="naam" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Voornaam" value="${esc(m.naam)}"></div>
      <div><label for="kid">Wie zoeken er mee?</label><form class="rij" data-f="kid"><input type="text" id="kid" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="send" placeholder="Voornaam (mag leeg)"><button class="knop wit">Erbij</button></form>
      <div class="chips">${m.kids.map((k, i) => `<button data-a="kidweg" data-i="${i}" aria-label="${esc(k)} weghalen">${esc(k)} ×</button>`).join('')}</div></div>
      <div><span class="label">Hoe oud zijn ze?</span><div class="keus">${[['4-5', '4 en 5 jaar', 'Plaatjes, een kleine puzzel en alles voorgelezen'], ['6-7', '6 en 7 jaar', 'Rijmpjes, fotopuzzels, een kijkgat en geheimschrift'], ['8-10', '8 tot en met 10 jaar', 'Lastige fotopuzzels, geheimschrift en letters husselen']].map(a => `<button data-a="lft" data-id="${a[0]}" aria-pressed="${m.lft === a[0]}"><b>${a[1]}</b><small>${a[2]}</small></button>`).join('')}</div></div>`, f + knop('maakverder', 'Verder'));
    const R = [['keuken', 'Keuken'], ['woonkamer', 'Woonkamer'], ['gang', 'Gang'], ['badkamer', 'Badkamer en was'], ['boven', 'Slaapkamer'], ['buiten', 'Buiten']];
    const tegel = (id, l) => { const i = m.plekken.indexOf(id); return `<button class="tegel" data-a="plek" data-id="${esc(id)}" aria-pressed="${i >= 0}">${icoon(id)}<span>${l}</span>${i >= 0 ? `<span class="tik" aria-label="nummer ${i + 1}">${i === n - 1 && n > 2 ? I.kruis : i + 1}</span>` : ''}</button>`; };
    return scherm('19%', h.wereld(0), top, `<h1>Langs welke plekken gaan ze?</h1><p class="zeg">Tik 3 tot 8 plekken aan, in de volgorde van de route. Bij de laatste ligt de schat.</p>
      <section><h2>Eigen plek</h2><form class="rij" data-f="eigen" style="margin-top:10px"><input type="text" id="eigen" maxlength="16" aria-label="Naam van je eigen plek" autocomplete="off" enterkeyhint="send" placeholder="Bijvoorbeeld piano"><button class="knop wit">Erbij</button></form>${m.plekken.some(eigen) ? `<div class="tegels">${m.plekken.filter(eigen).map(p => tegel(p, esc(naam(p)))).join('')}</div>` : ''}</section>
      ${R.map(r => `<section><h2>${r[1]}</h2><div class="tegels">${P.PLACES.filter(p => p.room === r[0]).map(p => tegel(p.id, p.label.replace(/(speelgoed|schoenen|boeken)(kist|kast)/i, '$1&shy;$2'))).join('')}</div></section>`).join('')}`,
      f + `<div class="rij">${n > 2 ? knop('schud', 'Hussel', 'wit') : ''}${knop('maakklaar', n < 3 ? `Kies er nog ${3 - n}` : `Klaar met ${n} plekken`, 'groei')}</div>`);
  },
  tocht() {
    const t = tocht(st.id), vb = t === VB, h = thema(t.thema), ok = compleet(t), mist = t.plekken.filter(p => !foto.has(refK(t, p))).length;
    return scherm(ok && !vb ? '34%' : '30%', h.wereld(1.1), terugknop('naarbegin'), `<h1>${vb ? 'Voorbeeld: ' : ''}De speurtocht van ${esc(t.naam)}</h1>
      ${vb ? `<p class="zeg">Vier raadsels, om te zien hoe het werkt. Los een raadsel op, loop naar de plek en maak een foto. In dit voorbeeld telt elke foto.</p><div class="plekken">${t.plekken.map(p => `<div class="plek"><div class="vak">${icoon(p)}</div>${naam(p)}</div>`).join('')}</div>` : `<p class="zeg">${ok ? 'Alle foto’s zijn er. Leg de schat bij ' + esc(de(t.plekken[t.plekken.length - 1])) + ' en geef de telefoon aan de kinderen.' : 'Loop de route en maak van elke plek een foto. Ga staan waar de kinderen straks staan, op hun hoogte.'}</p>
      <div class="plekken">${t.plekken.map((p, i) => { const f = foto.get(refK(t, p)); return `<button class="plek" data-a="reffoto" data-i="${i}" aria-label="${f ? 'Nieuwe foto van' : 'Foto maken van'} ${esc(naam(p))}"><div class="vak ${f ? '' : 'leeg'}" ${f ? `style="${bg(f.url)}"` : ''}>${f ? '' : icoon(p)}<span class="tik">${i === t.plekken.length - 1 ? I.kruis : f ? I.vink : i + 1}</span></div>${esc(naam(p))}</button>`; }).join('')}</div>
      <p class="stil" style="font-size:15px">De foto’s blijven op deze telefoon. Tik op een plek voor een nieuwe foto.</p>
      <button class="balk" data-a="nogeens">Hussel de route en de puzzels${I.verder}</button><button class="balk" data-a="games" role="switch" aria-checked="${t.games !== false}">Spelletjes tussendoor<b class="schuif ${t.games !== false ? 'aan' : ''}"></b></button><button class="balk" data-a="nodig">Uitnodiging maken${I.verder}</button>
      ${t.album ? `<button class="balk" data-a="album">${t.smiley != null ? `<span class="mini">${smiley(t.smiley)}</span>` : ''}Album van de vorige keer${I.verder}</button>` : ''}<div class="rij"><button class="link" data-a="wijzig">Wijzigen</button><button class="link" data-a="weg" style="margin-left:auto">Weggooien</button></div>`}`,
      ok ? knop('naargeef', 'Start de speurtocht') : knop('volgendefoto', `${I.camera}Foto van ${esc(de(t.plekken.find(p => !foto.has(refK(t, p)))))}`) + (mist < t.plekken.length ? `<p class="wie stil" style="font-size:15px">Nog ${mist} te gaan</p>` : ''));
  },
  geef() {
    const t = tocht(st.id);
    return scherm('44%', thema(t.thema).wereld(0), terugknop('naartocht') + figuur(t, 'zwaai', 1), `<h1>${esc(t.naam)}, ben je er klaar voor?</h1><p class="zeg">${T.begin[t.thema]}</p>${leesknop('leesbegin')}`, knop('start', 'We gaan zoeken'), 'mdn');
  },
  spel() {
    const g = st.spel, t = tocht(g.id), i = g.i, n = t.plekken.length, id = t.plekken[i], h = thema(t.thema), laatst = i === n - 1, kl = kleuter(t), samen = t.kids.length > 0;
    const stand = { kijkt: 'denkt', mis: 'sip', naast: 'denkt', goed: 'blij' }[g.fase] || (g.op ? 'blij' : ''), kc = 'mdn' + (kl && st.geluid ? ' kl' : '');
    const top = speelTop(t, g) + figuur(t, stand, kl ? 'groot kind' : 0), hg = `calc(var(--t) + ${kl ? 216 : 168}px)`, w = h.wereld(0);
    const kf = foto.get(kidK(t, i)), pol = x => `<div class="polaroid scheef ${richting && x ? '' : 'plop'}"><div ${kf ? `style="${bg(kf.url)}"` : ''}>${x || (kf ? '' : icoon(id))}</div></div>`;
    if (g.fase === 'kijkt') return scherm(hg, w, top, `${pol('<span class="streep"></span>')}<h1>Even goed kijken</h1><p class="zeg">Is dit de goede plek?</p>`, '', kc);
    if (g.fase === 'mis') return scherm(hg, w, top, `${pol()}<h1>${kl ? 'Nog een keer!' : 'Hmm, ik zie het nog niet'}</h1><p class="zeg">${g.mis > 1 ? 'Weten jullie het zeker? Leg de foto’s dan naast elkaar.' : 'Sta je goed? Doe een stap naar achteren en probeer het nog een keer. Of zoek verder.'}</p>`, (g.mis > 1 ? knop('vergelijk', 'Vergelijk de foto’s', 'wit') : '') + `<div class="rij">${knop('raadsel', 'Raadsel', 'wit')}${knop('kiek', I.camera + 'Nieuwe foto', 'groei')}</div>`, kc);
    if (g.fase === 'naast') return scherm(hg, w, top, `<h1>Is dit dezelfde plek?</h1><div class="naast"><figure><div style="${kf ? bg(kf.url) : ''}"></div>Jullie foto</figure><figure><div style="${bg(beeld(t, id))}"></div>De goede plek</figure></div>`, knop('tochgoed', 'Ja, dit is het') + knop('raadsel', 'Nee, we zoeken verder', 'wit'), 'mdn');
    if (g.fase === 'goed') {
      const s = g.sterren[i] || 0, o = pak(T.opdracht[t.thema], i + t.zaad);
      return scherm(hg, w, top, `${pol()}${s ? rijSter(s) : ''}<h1>${laatst ? 'Hier ligt de schat!' : 'Gevonden!'}</h1>${laatst || !samen ? '' : chip(wie(t, i + 2), 'doet het voor')}<p class="${laatst ? 'zeg' : 'zeg wie'}" style="font-size:18px">${laatst ? 'Kijk goed rond. Hij moet hier ergens zijn.' : o}</p>${laatst ? '' : leesknop('leesopdracht')}`, knop('volgende', laatst ? 'Maak de kist open' : kl ? 'Verder' : 'Gedaan, volgende raadsel'), kc);
    }
    const q = puzzel(t, i), beurten = samen ? `<div class="beurten">${g.op ? '' : chip(wie(t, i), kl ? 'speelt' : q.soort === 'rijm' ? 'leest voor' : 'lost op')}${kl && !g.op ? '' : chip(wie(t, i + 1), 'maakt de foto')}</div>` : '';
    const tip = g.hint && !g.op ? `<div class="tip"><b>${g.hint > 1 ? 'Hier moeten jullie zijn: ' + esc(naam(id)).toLowerCase() : 'Het is een van deze drie:'}</b><div class="drie">${(g.hint > 1 ? [id] : drie(t, i)).map(x => `<div style="${g.hint > 1 ? 'grid-column:2' : ''}">${icoon(x)}</div>`).join('')}</div></div>` : '';
    // Kleuters: één ding tegelijk. Eerst het spelletje, daarna pas de foto. De stem vertelt de rest.
    if (kl) return scherm(hg, w, top, `<h1 class="${st.geluid ? 'vh' : ''}">${q.titel}</h1><div class="raadsel">${g.op ? `<div class="klein reus plop" style="${bg(beeld(t, id))}"></div>` : q.html(g)}${tip}</div>${beurten}`,
      g.op ? `<button class="knop reuze" data-a="kiek">${I.camera}Maak een foto</button>` : `<div class="tweeling"><button class="bol" data-a="hint" aria-label="Help mij">${I.lamp}</button>${kanPraten ? `<button class="bol" data-a="lees" aria-label="Zeg het nog een keer">${I.luid}</button>` : ''}</div>`, 'kl');
    return scherm(hg, w, top, `<p class="zeg">${pak(T.verhaal[t.thema], laatst ? 7 : i)}</p><div class="kt"><h1>${q.titel}</h1>${kanPraten ? `<button class="rond" data-a="lees" aria-label="Lees voor">${I.luid}</button>` : ''}</div>
      <div class="raadsel">${q.html(g)}${g.op ? `<p class="wie">Dit is ${esc(de(id))}. Ren erheen en maak een foto.</p>` : ''}${tip}</div>${beurten}`,
      `<div class="rij">${g.op || g.hint > 1 ? '' : knop('hint', I.lamp + 'Hint', 'wit')}${q.soort === 'rijm' || g.op || g.hint > 1 ? knop('kiek', I.camera + 'Maak de foto', 'groei') : '<p class="wie eerst">Los eerst de puzzel op</p>'}</div>`, 'sp');
  },
  einde() { const g = st.spel, t = tocht(g.id), min = Math.max(1, Math.round((g.eind - g.begin) / 60000)); return album(t, g.sterren, `<p class="zeg">${T.einde[t.thema]}</p>${g.nieuw ? `<div class="nieuwsticker"><span class="plop">${figuurSvg(t.thema, 'blij')}</span><span><b>Nieuwe sticker!</b>${T.figuur[t.thema][0]} zit in je stickerboek.</span></div>` : ''}`, `${t.plekken.length} raadsels in ${min} ${min === 1 ? 'minuut' : 'minuten'}`, 'eindklaar', 'De schat is gevonden!'); },
  album() { const t = tocht(st.id); return album(t, t.album, '', '', 'naartocht', 'Het album van ' + esc(t.naam)); }
};
function album(t, s, tekst, onder, a, kop) {
  const n = s.reduce((x, y) => x + (y || 0), 0), m = t.plekken.length * 3, r = n / m;
  return scherm('36%', thema(t.thema).wereld(0), figuur(t, 'blij', 1), `<h1>${kop}</h1>${tekst}${kleuter(t) ? '' : `<div class="totaal">${ster()}${n} van ${m}</div>`}${onder && st.spel && st.spel.bonus ? `<p class="wie">en ${st.spel.bonus} ${st.spel.bonus === 1 ? 'bonusster' : 'bonussterren'} met spelletjes</p>` : ''}<p class="wie">${kleuter(t) || r > .85 ? 'Meesterspeurders' : r > .55 ? 'Topspeurders' : 'Doorzetters'}</p><div class="namen">${[t.naam].concat(t.kids).map(k => `<b>${esc(k)}</b>`).join('')}</div>
    <div class="album">${t.plekken.map((p, i) => { const f = foto.get(kidK(t, i)); return `<div class="polaroid"><div ${f ? `style="${bg(f.url)}"` : ''}>${f ? '' : icoon(p)}</div>${esc(naam(p))}${s[i] ? rijSter(s[i]).replace(/ class="plop"/g, '') : ''}</div>`; }).join('')}</div>${onder ? `<p class="wie">${onder}</p><div class="hoe"><h2>${st.spel && st.spel.smiley != null ? 'Dank je wel!' : 'Hoe vond je het?'}</h2><div>${[0, 1, 2].map(i => `<button data-a="smiley" data-i="${i}" aria-label="${SMILEY[i]}" aria-pressed="${!!st.spel && st.spel.smiley === i}">${smiley(i)}</button>`).join('')}</div></div><button class="balk" data-a="nogeens">Nog een keer, maar anders${I.verder}</button><button class="link" data-a="deel">Stuur de app naar andere ouders</button>` : ''}`, `<div class="rij">${knop('aandenken', 'Deel', 'wit')}${knop(a, 'Klaar', 'groei')}</div>`, 'mdn lang');
}

/* ---------- de openingsfilm ---------- */
const uitleg = $('uitleg'), game = $('game');
const zacht = (r, i) => { if (st.geluid && ac && ac.state === 'running') { if (NIEUW_KLAAR) zeg(['f-' + i], .1); else toon(r, .14); } }; // pas muziek als er al getikt is, eerder mag niet van de telefoon
function toonUitleg() { uitleg.hidden = false; app.inert = true; Film.speel({ el: uitleg, noten: zacht, overslaan: st.film !== 'aan', klaar: weg => { st.film = weg ? 'uit' : 'aan'; stil(); uitleg.hidden = true; app.inert = false; bewaar(); app.focus({ preventScroll: true }); } }); }

/* ---------- spelletjes tussendoor ---------- */
const SPEL = ['vang', 'piep', 'zaklamp', 'na'];
const vrienden = t => { const l = TH.map(x => x.id), i = l.indexOf(t.thema); return [3, 5, 8].map(j => l[(i + j) % l.length]); };
function speelSpel(soort, klaar) {
  const g = st.spel, t = nu(), w = t.kids.length ? wie(t, g.i + 1 + (g.bonus || 0)) : null; stil(); app.inert = true;
  Spelletje.start({ el: game, soort, lft: t.lft, thema: thema(t.thema), figId: t.thema, vriendjes: vrienden(t), namen: Object.fromEntries(TH.map(x => [x.id, T.figuur[x.id][0]])), spullen: P.PLACES.map(p => p.id), wie: w ? `<b>${esc(w.n)}</b> speelt.` : '', toon, klaar: goed => { app.inert = false; if (goed && soort !== 'slot') g.bonus = (g.bonus || 0) + 1; bewaar(); klaar(); } });
  zeg(['a-' + soort], .3);
}

/* ---------- raadsels ---------- */
const rng = (t, i, k) => D.makeRng(t.zaad + '|' + i + '|' + k + '|' + t.plekken[i]);
const vast = t => ({ places: t.plekken.filter(p => !eigen(p)) });
const drie = (t, i) => { const r = rng(t, i, 'drie'), id = t.plekken[i]; return r.shuffle([id].concat(D.decoys(vast(t), id, 2, r))); };
const SOORT = { '4-5': ['gat', 'puzzel', 'tweeling'], '6-7': ['rijm', 'puzzel', 'gat', 'code'], '8-10': ['rijm', 'puzzel', 'code', 'hussel'] };
function puzzel(t, i) {
  const id = t.plekken[i], w = woord(id), l = w.length, kan = SOORT[t.lft].filter(s => (s !== 'hussel' || l > 4) && (!eigen(id) || s === 'gat' || s === 'puzzel' || (s === 'hussel' && l < 14)));
  const soort = kan.includes(pak(SOORT[t.lft], i + t.zaad)) ? pak(SOORT[t.lft], i + t.zaad) : pak(kan, i + t.zaad), r = rng(t, i, soort), u = beeld(t, id);
  const los = `<div class="klein plop" style="${bg(u)}"></div>`;
  if (soort === 'rijm') return { soort, titel: 'Raad de plek', zeg: 'Raad de plek. ' + T.raadsels[id].join(' '), html: () => `<div class="rijm">${T.raadsels[id].map(x => `<p>${x}</p>`).join('')}</div>` };
  if (soort === 'tweeling') {
    const d = D.decoys(vast(t), id, kleuter(t) ? 2 : 6, r), c = r.shuffle(d.concat(d, [id]));
    return { soort, titel: 'Wie is er alleen?', zeg: 'Alle plaatjes zijn er twee keer. Maar één plaatje is alleen. Welk plaatje? Tik erop.', html: g => `<div class="twee ${kleuter(t) ? 'ruim' : ''}">${c.map(x => `<button class="${g.op ? (x === id ? 'goed plop' : 'weg') : ''}" data-a="alleen" data-id="${x}" aria-label="${naam(x)}">${icoon(x)}</button>`).join('')}</div>` };
  }
  if (soort === 'gat') { const x = r.int(38, 62), y = r.int(38, 62); return { soort, titel: 'Wat zie je door het gat?', zeg: 'Je ziet een klein stukje van iets in huis. Wat is het? Maak het gat groter als je het niet weet.', html: g => `<div class="gat" ${g.op ? '' : 'data-a="groter" role="button"'} aria-label="Een stukje van de foto" style="${bg(u)};background-size:${g.op ? 100 : [480, 290, 185][g.gat || 0]}%;background-position:${x}% ${y}%"></div>${g.op || kleuter(t) ? '' : '<button class="link" data-a="groter">Maak het gat groter</button>'}` }; }
  if (soort === 'puzzel') {
    const n = { '4-5': 2, '6-7': 3, '8-10': 4 }[t.lft], N = n * n; let p0 = r.shuffle(Array.from({ length: N }, (_, j) => j)); if (p0.every((x, j) => x === j)) p0.reverse();
    return { soort, titel: 'Maak de foto heel', zeg: 'De foto ligt in stukjes. Tik op twee stukjes om ze om te wisselen.', p0, html: g => { const p = g.op ? p0.map((x, j) => j) : g.vol || p0; return `<div class="stukjes ${g.op ? 'af plop' : ''}" style="--n:${n}">${p.map((x, j) => `<button data-a="stukje" data-i="${j}" class="${!g.op && g.kies === j ? 'kies' : ''}" aria-label="Stukje ${j + 1}" style="${bg(u)};background-size:${n * 100}%;background-position:${x % n / (n - 1) * 100}% ${Math.floor(x / n) / (n - 1) * 100}%"></button>`).join('')}</div>${g.op ? '' : '<p class="stil">Tik op twee stukjes om te wisselen</p>'}`; } };
  }
  const rijtje = `style="--n:${l > 10 ? Math.ceil(l / 2) : l}"`;
  if (soort === 'code') {
    const uq = [...new Set(w)], ex = r.shuffle([...'ABDEGHIKLMNOPRSTUVZ'].filter(x => !uq.includes(x))).slice(0, Math.max(1, 12 - uq.length)), L = uq.concat(ex).sort(), g0 = r.shuffle(D.GLYPH.map((x, j) => j)), gl = {};
    L.forEach((x, j) => { gl[x] = D.svg('0 0 40 40', D.GLYPH[g0[j]], '', 3.5); });
    return { soort, titel: 'Geheimschrift', w, zeg: 'Geheimschrift. Elk teken is een letter. Zoek hetzelfde teken bij de knoppen en tik de letter aan.', html: g => { const k = g.op ? l : g.let || 0; return `<div class="code" ${rijtje}>${[...w].map((x, j) => `<span class="${j === k ? 'nu' : ''}">${gl[x]}<b>${j < k ? x : ''}</b></span>`).join('')}</div>${g.op ? los : `<div class="sleutel">${L.map(x => `<button data-a="letter" data-id="${x}">${gl[x]}${x}</button>`).join('')}</div>`}`; } };
  }
  const h = r.shuffle([...w].map((x, j) => j)); if (h.map(j => w[j]).join('') === w) h.reverse();
  return { soort, titel: 'De letters zijn gehusseld', w, zeg: 'De letters zijn door elkaar gevallen. Tik ze aan in de goede volgorde. Het is een plek in of om het huis.', html: g => { const k = g.op ? l : g.let || 0, op = g.gebruikt || []; return `<div class="code" ${rijtje}>${[...w].map((x, j) => `<span class="${j === k ? 'nu' : ''}"><b>${j < k ? x : ''}</b></span>`).join('')}</div>${g.op ? los : `<div class="hus">${h.map(j => `<button data-a="letter" data-id="${w[j]}" data-j="${j}" ${op.includes(j) ? 'disabled' : ''}>${w[j]}</button>`).join('')}</div>`}`; } };
}

/* ---------- tekenen op het scherm ---------- */
// Hulp uit zichzelf: gebeurt er een tijd niets, dan biedt de figuur een hint aan.
let rust = 0, geholpen = '';
for (const x of ['pointerdown', 'keydown']) document.addEventListener(x, () => { rust = 0; }, true);
setInterval(() => {
  const g = st.spel; if (st.waar !== 'spel' || !g || g.fase !== 'raadsel' || document.hidden || !blad.hidden || !cam.hidden || !uitleg.hidden || !game.hidden || $('laden') || bronnen.length) return;
  const t = nu(), kl = kleuter(t), k = g.id + g.i + (g.op ? 'op' : ''); rust++;
  const stap = g.op ? (rust === 45 ? 'foto' : '') : kl ? (rust === 15 ? 'help' : rust === 40 && g.hint < 1 ? 'doe' : '') : rust === 40 && g.hint < 2 ? 'help' : '';
  if (!stap || geholpen === k + stap) return; geholpen = k + stap;
  if (stap === 'doe') return A.hint();
  const f = app.querySelector('.figuur'), l = app.querySelector('[data-a=hint]'), o = app.querySelector('.wolk'); if (o) o.remove();
  if (f) { f.classList.add('zwaai'); f.insertAdjacentHTML('afterend', `<p class="wolk plop" role="status">${stap === 'foto' ? 'Ben je er al?' : 'Zal ik helpen?'}</p>`); }
  if (l && stap === 'help') l.classList.add('wenk'); zeg(['a-' + stap]);
}, 1000);
function toonScherm(r = '') {
  if (!S[st.waar]) st.waar = tocht(st.id) ? 'tocht' : 'begin';
  if ((st.waar === 'maak' && !st.maak) || (st.waar === 'snel' && !st.vlug) || (/spel|einde/.test(st.waar) && !(st.spel && tocht(st.spel.id))) || (/tocht|geef|album/.test(st.waar) && !tocht(st.id))) st.waar = 'begin';
  const oud = app.querySelector('.mid'), y = oud ? oud.scrollTop : 0;
  richting = r; app.innerHTML = S[st.waar](); const m = app.querySelector('.mid'); if (!r) m.scrollTop = y; if (m.scrollHeight > m.clientHeight + 2) m.style.justifyContent = 'flex-start';
  rust = 0; const t = st.waar === 'maak' ? st.maak : st.waar === 'snel' ? st.vlug : st.waar === 'begin' ? null : /spel|einde/.test(st.waar) ? tocht(st.spel.id) : tocht(st.id);
  const c = t ? thema(t.thema) : { l1: '#5BB8F0', acc: '#C02A17', zacht: '#FFEDBD' }, z = document.documentElement.style;
  z.setProperty('--l1', c.l1); z.setProperty('--acc', c.acc); z.setProperty('--zacht', c.zacht); document.querySelector('meta[name=theme-color]').content = c.l1;
  if (r) app.focus({ preventScroll: true });
  bewaar();
}
const ga = (w, r = 'in') => { fout = ''; stil(); st.waar = w; toonScherm(r); };
const schud = el => { mis(); if (!el) return; el.classList.remove('schud'); void el.offsetWidth; el.classList.add('schud'); };
const nieuweBeurt = () => Object.assign(st.spel, { fase: 'raadsel', hint: 0, mis: 0, op: false, let: 0, gat: 0, gebruikt: [], vol: null, kies: null });
const nu = () => tocht(st.spel.id);
const verhaalNr = (t, i) => t.thema + '-v' + (i === t.plekken.length - 1 ? 7 : i % 8), taakNr = (t, i) => t.thema + '-o' + (i + t.zaad) % 7;
// De nieuwe zinnen (hulp, beurten, kennismaken) zijn ingesproken zodra dit op true staat.
const leesIds = () => { const t = nu(), i = st.spel.i, q = puzzel(t, i); return [verhaalNr(t, i)].concat(q.soort === 'rijm' ? ['a-raad', 'r-' + t.plekken[i]] : ['a-' + (kleuter(t) && NIEUW_KLAAR ? 'k' : '') + q.soort]); };
const autoLees = () => { if (nu().lft === '4-5') zeg(leesIds(), 0.3); };
const opgelost = () => { st.spel.op = true; goed(); toonScherm(); if (nu().lft === '4-5') zeg(['a-ren'], 0.45); hulp.textContent = 'Opgelost'; };
function gevonden(s) {
  const g = st.spel, t = nu(), l = g.i === t.plekken.length - 1; g.sterren[g.i] = s; g.fase = 'goed'; ga('spel'); if (l) { klaar(); confetti('spel'); } else goed();
  zeg(l ? ['a-schat'] : [pak(NIEUW_KLAAR ? ['a-gevonden', 'a-gevonden3', 'a-gevonden2', 'a-top'] : ['a-gevonden', 'a-gevonden3'], g.i)].concat(t.lft === '4-5' ? taakNr(t, g.i) : []), l ? 0.95 : 0.45);
}
function kidFoto() {
  const g = st.spel, t = nu(), i = g.i;
  maakFoto(t.kids.length ? 'Zet de plek goed in beeld' : 'Zet de plek in beeld', async f => {
    if (st.spel !== g || g.i !== i) return;
    zetFoto(kidK(t, i), f.u, null); g.fase = 'kijkt'; ga('spel'); tikje();
    const [k] = await Promise.all([t === VB ? null : kenmerk(f.rgba), new Promise(o => setTimeout(o, 1300))]);
    if (st.spel !== g || g.i !== i || g.fase !== 'kijkt' || st.waar !== 'spel') return;
    if (t === VB || klopt(t, i, k)) return gevonden(kleuter(t) ? 3 : Math.max(1, 3 - g.hint));
    g.mis++; g.fase = 'mis'; ga('spel'); mis(); zeg(['a-mis'], 0.4);
  });
}
function refFoto(i) {
  const t = tocht(st.id), p = t.plekken[i];
  maakFoto('Foto van ' + esc(de(p)), async f => { tikje(); zetFoto(refK(t, p), f.u, null); if (st.waar === 'tocht') toonScherm(); if (!ingebed && !compleet(t)) setTimeout(volgendeRef, 350); const k = await kenmerk(f.rgba); const nu1 = foto.get(refK(t, p)); if (nu1) zetFoto(refK(t, p), f.u, k); if (!k) toast('Vergelijken lukt hier niet. De kinderen leggen de foto’s dan zelf naast elkaar.'); if (st.waar === 'tocht' && blad.hidden) toonScherm(); });
}
const volgendeRef = () => { const t = tocht(st.id), j = t.plekken.findIndex(p => !foto.has(refK(t, p))); if (j >= 0) refFoto(j); };

/* ---------- delen: gaat altijd via het deelmenu van de telefoon ---------- */
const ADRES = 'https://casklomp-web.github.io/schat-in-huis/';
async function delen(d) {
  try { if (navigator.share) { await navigator.share(d); return; } } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText((d.text ? d.text + ' ' : '') + ADRES); toast('Gekopieerd. Plak het in een bericht.'); } catch (e) { toast(ADRES); }
}
// Delen is voor grote mensen: eerst het geboortejaar, en dat wordt nergens bewaard. Te jong blijft te jong tot de app opnieuw opent.
let magTot = 0, teJong = false, naPoort = null, soortKaart = 'sociaal';
function poort(f) {
  if (f) naPoort = f; if (!teJong && magTot > Date.now()) { const g = naPoort; naPoort = null; return g(); }
  openBlad(teJong ? `<h2 id="bk">Vraag een groot mens</h2><p>Delen kan vanaf 16 jaar. Laat papa of mama het later even doen. Je foto’s en sterren blijven gewoon in de app.</p>${knop('dicht', 'Oké')}` : `<h2 id="bk">Delen is voor grote mensen</h2><div><label for="jaar">In welk jaar ben je geboren?</label><input type="text" id="jaar" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="0000"></div><p class="stil" style="font-size:15px">We bewaren dit niet.</p>${knop('leeftijd', 'Verder')}${knop('dicht', 'Terug', 'wit')}`);
}
// Plaat voor sociale media, staand formaat: zonder namen en zonder foto's uit huis.
async function maakSociaal(t) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d'), h = thema(t.thema), s = st.waar === 'einde' ? st.spel.sterren : t.album || [], n = s.reduce((a, b) => a + (b || 0), 0);
  const laad = u => new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = u; }), svg = (m, w, hh) => 'data:image/svg+xml,' + encodeURIComponent(m.replace('<svg ', `<svg ${/xmlns/.test(m) ? '' : 'xmlns="http://www.w3.org/2000/svg" '}width="${w}" height="${hh}" `));
  const kist = `<svg viewBox="-70 -120 140 130" fill="none" stroke="#231815" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${Film.kist().replace('class="deksel"', 'transform="translate(0 -30) rotate(-14 0 -40)"')}</svg>`;
  const [lucht, fig, ki, st1] = await Promise.all([laad(svg(h.wereld(0), 1080, 1200)), laad(svg(figuurSvg(t.thema, 'blij'), 620, 644)), laad(svg(kist, 420, 390)), laad(svg(ster(), 120, 120)), document.fonts.load('60px "Bowlby One"'), document.fonts.load('600 40px Figtree')]);
  x.fillStyle = h.zacht; x.fillRect(0, 0, 1080, 1920); if (lucht) x.drawImage(lucht, 0, 0, 1080, 1200); if (fig) x.drawImage(fig, 230, 230, 620, 644); if (ki) x.drawImage(ki, 330, 800, 420, 390);
  x.fillStyle = '#fff'; x.beginPath(); x.roundRect(60, 1160, 960, 560, 70); x.fill(); x.fillStyle = '#231815'; x.textAlign = 'center';
  const past = (q, f, m, y) => { let g = m; do { x.font = f.replace('#', g); g -= 2; } while (x.measureText(q).width > 860 && g > 20); x.fillText(q, 540, y); };
  past('Schat gevonden!', '#px "Bowlby One"', 96, 1290); past('Speurtocht door ons eigen huis', '600 #px Figtree', 50, 1370);
  if (n && t.lft !== '4-5') { if (st1) x.drawImage(st1, 250, 1412, 120, 120); x.font = '104px "Bowlby One"'; x.fillText(n + ' van ' + t.plekken.length * 3, 610, 1512); } else if (st1) [360, 480, 600].forEach(k => x.drawImage(st1, k, 1412, 120, 120));
  past('Ook spelen? Gratis, zonder account', '700 #px Figtree', 42, 1610); past(ADRES.replace('https://', '').replace(/\/$/, ''), '600 #px Figtree', 34, 1666);
  return new Promise(ok => c.toBlob(b => ok(new File([b], 'schat-gevonden.jpg', { type: 'image/jpeg' })), 'image/jpeg', .9));
}
let kaart = null;
async function maakKaart(t, wanneer) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d'), h = thema(t.thema);
  const u = URL.createObjectURL(new Blob([h.wereld(1.15).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="850" ')], { type: 'image/svg+xml' })), im = new Image();
  await Promise.all([new Promise((ok, nee) => { im.onload = ok; im.onerror = nee; im.src = u; }), document.fonts.load('60px "Bowlby One"'), document.fonts.load('600 40px Figtree')]);
  x.drawImage(im, 0, 0, 1080, 850); URL.revokeObjectURL(u); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(0, 790, 1080, 700, 70); x.fill();
  x.fillStyle = '#231815'; x.textAlign = 'center';
  const past = (s, f, m, y) => { let z = m; do { x.font = f.replace('#', z); z -= 2; } while (x.measureText(s).width > 940 && z > 26); x.fillText(s, 540, y); };
  past('Speurtocht bij ' + t.naam, '#px "Bowlby One"', 84, 930); past('Kom je mee de schat zoeken?', '600 #px Figtree', 48, 1012);
  if (wanneer) { x.fillStyle = h.acc; x.beginPath(); x.roundRect(90, 1062, 900, 116, 36); x.fill(); x.fillStyle = '#fff'; past(wanneer, '800 #px Figtree', 46, 1136); }
  x.fillStyle = '#6A5C57'; past('Gemaakt met de gratis app Schat in Huis', '600 #px Figtree', 32, 1244); past(ADRES.replace('https://', ''), '600 #px Figtree', 30, 1290);
  return new Promise(ok => c.toBlob(b => ok(new File([b], 'uitnodiging-speurtocht.png', { type: 'image/png' })), 'image/png'));
}
async function toonKaart() { const t = tocht(st.id), w = $('wanneer'), im = $('kaartje'); try { kaart = await maakKaart(t, w ? w.value.trim() : ''); if ($('kaartje') === im) { if (im.src) URL.revokeObjectURL(im.src); im.src = URL.createObjectURL(kaart); im.hidden = false; } } catch (e) { kaart = null; } }

async function maakAandenken(t) {
  const c = document.createElement('canvas'), n = t.plekken.length, k = n > 4 ? 3 : 2, z = k === 3 ? 290 : 420, rijen = Math.ceil(n / k), top = 560; c.width = 1080; c.height = top + rijen * (z + 92) + 150;
  const x = c.getContext('2d'), h = thema(t.thema), s = st.waar === 'einde' ? st.spel.sterren : t.album || [], laad = u => new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = u; });
  const svg = (m, w, hh) => 'data:image/svg+xml,' + encodeURIComponent(m.replace('<svg ', `<svg ${/xmlns/.test(m) ? '' : 'xmlns="http://www.w3.org/2000/svg" '}width="${w}" height="${hh}" `));
  const [lucht, fig] = await Promise.all([laad(svg(h.wereld(0), 1080, 480)), laad(svg(figuurSvg(t.thema, 'blij'), 330, 343)), document.fonts.load('60px "Bowlby One"'), document.fonts.load('600 40px Figtree')]);
  x.fillStyle = h.zacht; x.fillRect(0, 0, 1080, c.height); if (lucht) x.drawImage(lucht, 0, 0, 1080, 480); if (fig) x.drawImage(fig, 375, 52, 330, 343);
  x.fillStyle = h.zacht; x.beginPath(); x.roundRect(0, 380, 1080, c.height, 60); x.fill(); x.fillStyle = '#231815'; x.textAlign = 'center';
  const past = (q, f, m, y, b = 960, mx = 540) => { let g = m; do { x.font = f.replace('#', g); g -= 2; } while (x.measureText(q).width > b && g > 20); x.fillText(q, mx, y); };
  past('De speurtocht van ' + t.naam, '#px "Bowlby One"', 66, 466); past(new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }) + (t.kids.length ? ', met ' + D.list(t.kids) : ''), '600 #px Figtree', 34, 522);
  for (let i = 0; i < n; i++) {
    const rj = Math.floor(i / k), inRij = Math.min(k, n - rj * k), kol = i % k, px = 540 - (inRij * (z + 40) - 40) / 2 + kol * (z + 40), py = top + rj * (z + 92), f = foto.get(kidK(t, i)), im = await laad(f ? f.url : beeld(t, t.plekken[i]));
    x.save(); x.translate(px + z / 2, py + z / 2 + 20); x.rotate((i % 2 ? 1 : -1) * .022); x.shadowColor = 'rgba(35,24,21,.3)'; x.shadowBlur = 24; x.shadowOffsetY = 6; x.fillStyle = '#fff'; x.fillRect(-z / 2, -z / 2 - 8, z, z + 56); x.shadowColor = 'transparent';
    if (im) x.drawImage(im, -z / 2 + 14, -z / 2 + 6, z - 28, z - 28); x.fillStyle = '#231815'; past(naam(t.plekken[i]) + (s[i] ? ' ' + '★'.repeat(s[i]) : ''), '700 #px Figtree', 28, z / 2 + 28, z - 30, 0); x.restore();
  }
  const som2 = s.reduce((a, b) => a + (b || 0), 0); x.fillStyle = '#231815'; past(som2 + ' van ' + n * 3 + ' sterren', '#px "Bowlby One"', 46, c.height - 62); x.fillStyle = '#6A5C57'; past('Schat in Huis, ' + ADRES.replace('https://', '').replace(/\/$/, ''), '600 #px Figtree', 26, c.height - 20);
  return new Promise(ok => c.toBlob(b => ok(new File([b], 'speurtocht-aandenken.jpg', { type: 'image/jpeg' })), 'image/jpeg', .9));
}
async function toonAandenken(t) { const im = $('kaartje'); try { const sk = soortKaart, nw = await (sk === 'sociaal' ? maakSociaal(t) : maakAandenken(t)); if (sk !== soortKaart) return; kaart = nw; if ($('kaartje') === im) { im.src = URL.createObjectURL(kaart); im.hidden = false; } } catch (e) { kaart = null; toast('Het aandenken kon niet gemaakt worden.'); } }

let vorige;
function openBlad(h) { vorige = document.activeElement; blad.innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="bk">${h}</div>`; blad.hidden = false; app.inert = true; blad.querySelector("button").focus({ preventScroll: true }); }
function sluit() { naPoort = null; blad.hidden = true; app.inert = false; if (vorige && vorige.isConnected) vorige.focus({ preventScroll: true }); }
function ouderBlad() {
  const g = st.spel, t = nu(), id = t.plekken[g.i]; stil();
  openBlad(`<h2 id="bk">Voor ouders</h2><div class="duo"><div class="klein" style="${bg(beeld(t, id))}"></div><p>Het antwoord is <b>${esc(de(id))}</b>.</p></div>${knop('dicht', 'Verder spelen')}${g.fase === 'goed' ? '' : knop('keurgoed', 'Goedkeuren zonder foto', 'wit')}${knop('stemkeuze', 'Stem en geluid', 'wit')}`);
}

const snelleRoute = () => D.makeRng(Math.random()).shuffle(['koelkast', 'kapstok', 'bank', 'bed', 'douche', 'wasmachine', 'wc', 'eettafel']).slice(0, 4);

/* ---------- wat elke knop doet ---------- */
const A = {
  deel() { poort(() => openBlad(`<h2 id="bk">Deel de app</h2><p>Stuur hem naar andere ouders, of zet hem op je eigen pagina.</p>${knop('deelnu', 'Kies een app')}${knop('dicht', 'Terug', 'wit')}`)); },
  deelnu() { delen({ title: 'Schat in Huis', text: 'Hiermee maak je een speurtocht door je eigen huis, leuk voor een kinderfeestje. Gratis en zonder printer:', url: ADRES }); },
  nodig() { const t = tocht(st.id); kaart = null; openBlad(`<h2 id="bk">Uitnodiging</h2><img id="kaartje" class="kaartje" alt="Uitnodiging voor de speurtocht van ${esc(t.naam)}" hidden><div><label for="wanneer">Wanneer is het?</label><input type="text" id="wanneer" maxlength="40" autocomplete="off" enterkeyhint="done" placeholder="Zaterdag 9 januari, 14.00 uur" value="${esc(t.wanneer || '')}"></div>${knop('stuurpoort', 'Deel de uitnodiging')}${knop('dicht', 'Terug', 'wit')}`); toonKaart(); },
  stuurpoort() { poort(() => { A.nodig(); const b = blad.querySelector('[data-a=stuurpoort]'); b.dataset.a = 'stuurkaart'; b.textContent = 'Kies een app'; }); },
  async stuurkaart() { await toonKaart(); const t = tocht(st.id), d = kaart && { files: [kaart], title: 'Speurtocht bij ' + t.naam }; if (d && navigator.canShare && navigator.canShare(d)) return delen(d); if (kaart) { const a = document.createElement('a'); a.href = URL.createObjectURL(kaart); a.download = kaart.name; a.click(); toast('De uitnodiging is bewaard als afbeelding.'); } },
  uitleg() { try { wek(); } catch (e) {} toonUitleg(); },
  hoi(d, el) { const t = st.waar === 'snel' ? st.vlug : /spel|einde/.test(st.waar) ? nu() : tocht(st.id); el.classList.remove('spring'); void el.offsetWidth; el.classList.add('spring'); tikje(); if (NIEUW_KLAAR) zeg([t.thema + '-hoi']); },
  snel() { st.vlug = Object.assign(leeg(), { thema: TH[Math.floor(Math.random() * TH.length)].id, plekken: snelleRoute(), naam: (st.vlug && st.vlug.naam) || '', lft: (st.vlug && st.vlug.lft) || '6-7' }); ga('snel'); },
  anders() { const i = TH.findIndex(t => t.id === st.vlug.thema); st.vlug.thema = TH[(i + 1) % TH.length].id; tikje(); toonScherm(); },
  routeanders() { st.vlug.plekken = snelleRoute(); tikje(); toonScherm(); },
  vlft(d) { st.vlug.lft = d.id; tikje(); toonScherm(); },
  snelklaar() {
    const m = st.vlug; m.naam = m.naam.trim(); if (!m.naam) { fout = 'Vul eerst een naam in.'; toonScherm(); $('vnaam').focus(); return; }
    m.id = 't' + Date.now(); st.tochten.unshift(m); st.id = m.id; st.vlug = null; ga('tocht'); zetKlaar(m); volgendeRef();
  },
  stemkeuze() {
    const kaart = (w, n) => { const kan = w === 'vrouw' || MAN_KLAAR, aan = st.geluid && (MAN_KLAAR ? st.stem || 'vrouw' : 'vrouw') === w; return `<div class="stemkaart ${aan ? 'aan' : ''}"><button class="rond" data-a="proefstem" data-w="${w}" aria-label="Luister naar de ${n.toLowerCase()}">${I.luid}</button><span><b>${n}</b><small>${kan ? 'Leest alles voor' : 'Je kunt al luisteren. Kiezen kan zodra alles is ingesproken.'}</small></span>${kan ? `<button class="kies" data-a="kiesstem" data-w="${w}" aria-pressed="${aan}">${aan ? I.vink : 'Kies'}</button>` : ''}</div>`; };
    openBlad(`<h2 id="bk">Wie leest er voor?</h2>${kaart('vrouw', 'Vrouwenstem')}${kaart('man', 'Mannenstem')}${knop('geenstem', st.geluid ? 'Zet stem en geluid uit' : 'Zet stem en geluid aan', 'wit')}${knop('dicht', 'Klaar')}`);
  },
  proefstem(d) { const was = st.geluid; st.geluid = true; leesOf([stemMap(d.w) + 'voorbeeld']); st.geluid = was; },
  kiesstem(d) { st.stem = d.w; st.geluid = true; stil(); bewaar(); if (st.waar === 'begin') toonScherm(); A.stemkeuze(); zeg([stemMap(d.w) + 'voorbeeld']); if (/tocht|geef|spel/.test(st.waar)) zetKlaar(st.waar === 'spel' ? nu() : tocht(st.id)); },
  geenstem() { st.geluid = !st.geluid; if (!st.geluid) stil(); toonScherm(); A.stemkeuze(); },
  smiley(d) { st.spel.smiley = +d.i; const t = nu(); if (t !== VB) t.smiley = +d.i; tikje(); toonScherm(); },
  aandenken() {
    const t = st.waar === 'einde' ? nu() : tocht(st.id), fam = soortKaart === 'familie'; kaart = null;
    openBlad(`<h2 id="bk">Laat het zien</h2><div class="keuze2"><button data-a="sociaal" aria-pressed="${!fam}">Voor iedereen</button><button data-a="familie" aria-pressed="${fam}">Voor de familie</button></div><img id="kaartje" class="kaartje ${fam ? 'breed' : 'hoogk'}" alt="${fam ? 'Collage met de foto’s van de speurtocht' : 'Plaat zonder foto’s en namen'}" hidden><p class="stil" style="font-size:15px">${fam ? 'Met foto’s uit jullie huis en namen. Stuur hem alleen naar mensen die je kent.' : 'Zonder foto’s en namen. Geschikt voor Instagram, Facebook of WhatsApp.'}</p>${knop('stuuraandenken', 'Bewaren of delen')}${knop('dicht', 'Terug', 'wit')}`); toonAandenken(t);
  },
  stuuraandenken() { poort(() => openBlad(`<h2 id="bk">Klaar om te delen</h2><p>Kies hierna zelf waar hij heen gaat, bijvoorbeeld WhatsApp, Instagram of je fotoalbum.</p>${knop('nudelen', 'Kies een app')}${knop('aandenken', 'Terug', 'wit')}`)); },
  async nudelen() { if (!kaart) return; const d = { files: [kaart] }; if (navigator.canShare && navigator.canShare(d)) return delen(d); const a = document.createElement('a'); a.href = URL.createObjectURL(kaart); a.download = kaart.name; a.click(); toast('Het aandenken is bewaard als afbeelding.'); },
  nieuw() { st.maak = st.maak && !st.maak.id && (st.maak.naam || st.maak.plekken.length) ? st.maak : leeg(); st.stap = 0; ga('maak'); },
  open(d) { st.id = d.id; ga('tocht'); zetKlaar(tocht(d.id)); }, naarbegin() { ga('begin', 'terug'); }, naartocht() { ga('tocht', 'terug'); }, album() { ga('album'); },
  hervat() { if (st.spel.fase === 'kijkt') st.spel.fase = 'raadsel'; ga(st.spel.eind ? 'einde' : 'spel'); wakker(true); },
  installeer() { openBlad(`<h2 id="bk">Op je beginscherm</h2><ol><li>Tik in Safari op de deelknop: het vierkantje met de pijl omhoog. Zie je hem niet, tik dan eerst op de drie puntjes.</li><li>Kies <b>Zet op beginscherm</b>. Staat het er niet, scrol dan omlaag of tik op meer.</li><li>Laat <b>Open als webapp</b> aan staan als je dat ziet, en tik op <b>Voeg toe</b>.</li></ol>${knop('dicht', 'Begrepen')}`); },
  thema(d) { if (st.maak.thema === d.id) return; st.maak.thema = d.id; tikje(); toonScherm(); app.querySelector('.s').classList.add('nieuw'); },
  lft(d) { st.maak.lft = d.id; tikje(); toonScherm(); }, kidweg(d) { st.maak.kids.splice(+d.i, 1); toonScherm(); },
  plek(d) { const l = st.maak.plekken, i = l.indexOf(d.id); fout = ''; if (i >= 0) l.splice(i, 1); else if (l.length < 8) l.push(d.id); else fout = 'Acht plekken is het maximum. Tik er eerst een uit.'; tikje(); toonScherm(); },
  schud() { const m = st.maak, o = m.plekken.join(); for (let k = 0; k < 9 && m.plekken.join() === o; k++) m.plekken = D.makeRng(Math.random()).shuffle(m.plekken); tikje(); toonScherm(); },
  maakterug() { if (st.stap) { st.stap--; ga('maak', 'terug'); } else if (st.maak.id) { st.id = st.maak.id; st.maak = null; ga('tocht', 'terug'); } else ga('begin', 'terug'); },
  maakverder() {
    if (st.stap === 1) { voegToe('kid'); if (!st.maak.naam.trim()) { fout = 'Vul eerst in voor wie de speurtocht is.'; toonScherm(); $('naam').focus(); return; } }
    st.stap++; ga('maak');
  },
  maakklaar() {
    voegToe('eigen'); const m = st.maak; if (m.plekken.length < 3) { fout = `Kies er nog ${3 - m.plekken.length}, dan is de route lang genoeg.`; toonScherm(); return; }
    m.naam = m.naam.trim(); if (m.id) { const i = st.tochten.findIndex(t => t.id === m.id); st.tochten[i] = m; if (st.spel && st.spel.id === m.id) st.spel = null; delete m.album; } else { m.id = 't' + Date.now(); st.tochten.unshift(m); }
    st.id = m.id; st.maak = null; goed(); ga('tocht');
  },
  wijzig() { st.maak = JSON.parse(JSON.stringify(tocht(st.id))); st.stap = 0; ga('maak'); },
  weg() { openBlad(`<h2 id="bk">Speurtocht weggooien?</h2><p>De speurtocht van ${esc(tocht(st.id).naam)} en alle foto’s zijn dan echt weg.</p>${knop('echtweg', 'Weggooien')}${knop('dicht', 'Bewaren', 'wit')}`); },
  echtweg() { sluit(); if (st.spel && st.spel.id === st.id) st.spel = null; wisFotos(st.id + '/'); st.tochten = st.tochten.filter(t => t.id !== st.id); ga('begin', 'terug'); },
  reffoto(d) { refFoto(+d.i); }, volgendefoto() { volgendeRef(); },
  naargeef() { ga('geef'); zetKlaar(tocht(st.id)); }, leesbegin() { leesOf([tocht(st.id).thema + '-begin']); },
  start() { const t = tocht(st.id); wisFotos(t.id + '/spel/'); delete t.album; st.spel = { id: t.id, i: 0, sterren: [], begin: Date.now() }; nieuweBeurt(); ga('spel'); wakker(true); autoLees(); },
  lees() { leesOf(leesIds()); }, leesopdracht() { leesOf([taakNr(nu(), st.spel.i)]); },
  hint(d) {
    const g = st.spel, t = nu(); g.hint = eigen(t.plekken[g.i]) ? 2 : g.hint + 1; if (kleuter(t) && g.hint > 1) return opgelost();
    tikje(); toonScherm(); const el = app.querySelector('.tip'); if (el) el.scrollIntoView({ block: 'nearest' });
    if (st.geluid) zeg([g.hint > 1 ? 'a-kijk' : 'a-hint'], 0.2);
  },
  groter() { if (st.spel.gat < 2) { st.spel.gat++; tikje(); toonScherm(); } else opgelost(); },
  alleen(d, el) { if (st.spel.op) return; if (d.id === nu().plekken[st.spel.i]) opgelost(); else schud(el); },
  stukje(d) { const g = st.spel, j = +d.i; if (g.op) return; if (g.kies == null) g.kies = j; else { if (g.kies !== j) { const v = (g.vol || puzzel(nu(), g.i).p0).slice(); [v[j], v[g.kies]] = [v[g.kies], v[j]]; g.vol = v; } g.kies = null; if (g.vol && g.vol.every((x, k) => x === k)) return opgelost(); } tikje(); toonScherm(); },
  letter(d, el) { const g = st.spel, q = puzzel(nu(), g.i), k = g.let || 0; if (d.id !== q.w[k]) return schud(el); g.let = k + 1; if (d.j) g.gebruikt = (g.gebruikt || []).concat(+d.j); if (g.let === q.w.length) opgelost(); else { tikje(); toonScherm(); } },
  kiek() { kidFoto(); }, raadsel() { st.spel.fase = 'raadsel'; ga('spel', 'terug'); }, vergelijk() { st.spel.fase = 'naast'; ga('spel'); }, tochgoed() { gevonden(1); },
  volgende() {
    const g = st.spel, t = nu(), l = g.i === t.plekken.length - 1;
    if (t.games !== false && g.game !== g.i && (l || g.i % 2 === 0)) { g.game = g.i; if (!l) st.beurt = (st.beurt || 0) + 1; return speelSpel(l ? 'slot' : SPEL[(st.beurt - 1) % SPEL.length], A.volgende); }
    if (l) {
      g.nieuw = !(st.stickers || {})[t.thema]; st.stickers = Object.assign({}, st.stickers, { [t.thema]: 1 }); g.eind = Date.now(); if (t !== VB) t.album = g.sterren.map(x => x || 0); ga('einde'); wakker(false); klaar(); confetti(); zeg(['a-einde', t.thema + '-einde', 'a-smiley'], 1.0); } else { g.i++; nieuweBeurt(); ga('spel'); autoLees(); }
  },
  klik() { const v = cam.querySelector('video'); if (!v || !v.videoWidth) return; toon([1200, 900], 0.05); const f = vierkant(v, v.videoWidth, v.videoHeight); dichtCam(); naFoto(f); },
  camdicht() { dichtCam(); }, camgewoon() { $('foto').value = ''; $('foto').click(); },
  pauze() { stil(); openBlad(`<h2 id="bk">Even pauze</h2>${knop('dicht', 'Verder spelen')}${knop('stop', 'Later verdergaan', 'wit')}${knop('afbreken', 'Speurtocht afbreken', 'wit')}<button class="balk" id="ouder" data-a="ouder">${I.slot}<span>Voor ouders: antwoord en stem<small>Houd deze knop even vast</small></span></button>`); },
  afbreken() { openBlad(`<h2 id="bk">Echt stoppen?</h2><p>De sterren van deze keer gaan weg. De speurtocht zelf en de foto’s van de plekken blijven bewaard.</p>${knop('echtaf', 'Ja, stop ermee')}${knop('dicht', 'Nee, verder spelen', 'wit')}`); },
  echtaf() { const t = nu(); sluit(); stil(); wakker(false); wisFotos(t.id + '/spel/'); st.spel = null; st.id = t.id; ga('tocht', 'terug'); toast('Gestopt. Je kunt altijd opnieuw beginnen.'); },
  kamer(d) {
    const i = +d.i, f = app.querySelector(`.gluur[data-k="${i}"]`); toon([[523, 659], [587, 784], [659, 523], [784, 988], [440, 554], [880, 698]][i], .09); if (!f) return;
    const nieuw = !gezien.includes(i); f.classList.add('gezien'); f.classList.remove('nu'); f.getBoundingClientRect(); f.classList.add('nu'); setTimeout(() => f.classList.remove('nu'), 600);
    if (nieuw) { gezien.push(i); if (gezien.length === 6) { klaar(); confetti('begin'); toast('Gevonden! Alle zes vriendjes zitten in huis.'); } else toast(`Vriendje gevonden! Nog ${6 - gezien.length} te gaan.`); }
  },
  games() { const t = tocht(st.id); t.games = t.games === false; tikje(); toonScherm(); },
  stickers() { const h = st.stickers || {}; openBlad(`<h2 id="bk">Stickerboek</h2><p>Vind de schat in een thema en verdien de sticker.</p><div class="stickers">${TH.map(x => `<div class="${h[x.id] ? '' : 'niet'}">${figuurSvg(x.id, 'blij')}${h[x.id] ? T.figuur[x.id][0] : x.label}</div>`).join('')}</div>${knop('dicht', 'Klaar')}`); },
  nogeens() {
    const t = st.waar === 'einde' ? nu() : tocht(st.id); if (st.waar === 'einde' || (st.spel && st.spel.id === t.id)) st.spel = null;
    if (t !== VB) { const r = D.makeRng(Math.random()), o = t.plekken.join(); for (let k = 0; k < 9 && t.plekken.join() === o; k++) t.plekken = r.shuffle(t.plekken); t.zaad = Math.floor(Math.random() * 1e6); wisFotos(t.id + '/spel/'); delete t.album; }
    st.id = t.id; ga('tocht', 'terug'); if (t !== VB) toast('De route en de puzzels zijn nieuw.');
  },
  leeftijd() { const j = $('jaar'), v = +j.value, n = new Date().getFullYear(); if (!/^\d{4}$/.test(j.value) || v < n - 110 || v > n) return schud(j); if (n - v < 17) { teJong = true; return poort(); } magTot = Date.now() + 3e5; const f = naPoort; naPoort = null; if (f) f(); },
  familie() { soortKaart = 'familie'; A.aandenken(); }, sociaal() { soortKaart = 'sociaal'; A.aandenken(); },
  ouder() {}, dicht() { sluit(); }, keurgoed() { sluit(); gevonden(0); }, geluid() { st.geluid = !st.geluid; if (!st.geluid) stil(); bewaar(); ouderBlad(); },
  stop() { sluit(); wakker(false); ga('begin', 'terug'); }, eindklaar() { const id = st.spel.id; st.spel = null; if (id === 'voorbeeld') wisFotos('voorbeeld/'); ga('begin', 'terug'); }
};
function voegToe(f) {
  const e = $(f), n = e && e.value.replace(/\s+/g, ' ').trim(), m = st.maak; if (e) e.value = ''; if (!n) return false;
  if (f === 'kid') { if (m.kids.length < 11) m.kids.push(n); } else if (m.plekken.length > 7) fout = 'Acht plekken is het maximum. Tik er eerst een uit.'; else if (!m.plekken.some(p => p.toLowerCase() === '+' + n.toLowerCase())) m.plekken.push('+' + n);
  return true;
}
document.addEventListener('click', e => {
  if (e.target === blad) return sluit();
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  if (b.dataset.a === 'ouder') { if (e.detail === 0) ouderBlad(); else if (!lang) toast('Voor ouders: houd deze knop even vast'); return; }
  A[b.dataset.a](b.dataset, b);
});
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target.dataset.f; if (f && voegToe(f)) { toonScherm(); $(f).focus(); } });
let kt;
document.addEventListener('input', e => { if (e.target.id === 'naam') { st.maak.naam = e.target.value; bewaar(); } if (e.target.id === 'vnaam') { st.vlug.naam = e.target.value; bewaar(); } if (e.target.id === 'wanneer') { tocht(st.id).wanneer = e.target.value; bewaar(); clearTimeout(kt); kt = setTimeout(toonKaart, 500); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && /^v?naam$/.test(e.target.id)) e.target.blur(); if (e.key === 'Escape') { if (!blad.hidden) sluit(); else if (!cam.hidden) dichtCam(); else if (!uitleg.hidden) uitleg.querySelector('[data-f=dicht]').click(); } });
// Het slotje: even vasthouden, zodat kinderen er niet zomaar in komen.
let timer, lang = false;
document.addEventListener('pointerdown', e => { if (!e.target.closest('#ouder')) return; lang = false; timer = setTimeout(() => { lang = true; ouderBlad(); }, 800); });
for (const x of ['pointerup', 'pointercancel']) document.addEventListener(x, () => clearTimeout(timer));
document.addEventListener('contextmenu', e => { if (e.target.closest('button')) e.preventDefault(); });
let tt; function toast(t) { const o = $('toast'); if (o) o.remove(); const p = document.createElement('p'); p.id = 'toast'; p.className = 'fout'; p.setAttribute('role', 'status'); p.style.cssText = 'position:fixed;left:20px;right:20px;top:calc(var(--t) + 66px);z-index:6;max-width:480px;margin:auto'; p.textContent = t; document.body.append(p); clearTimeout(tt); tt = setTimeout(() => p.remove(), 2600); }

function confetti(bij = 'einde') {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = $('feest'), x = c.getContext('2d'), s = Math.min(2, devicePixelRatio || 1), W = c.width = innerWidth * s, H = c.height = innerHeight * s, K = ['#E8412A', '#fff', '#5BB8F0', '#C7A6F2', '#86C06A', '#FFC629'];
  const l = Array.from({ length: 110 }, (_, i) => ({ x: Math.random() * W, y: -Math.random() * H * .8, v: (2.5 + Math.random() * 3) * s, d: (Math.random() - .5) * 2 * s, r: Math.random() * 6, k: K[i % 6], g: (6 + Math.random() * 7) * s }));
  const t0 = performance.now(); (function f(t) { x.clearRect(0, 0, W, H); if (t - t0 > 6000 || st.waar !== bij) return; l.forEach(p => { p.y += p.v; p.x += p.d; p.r += .08; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.k; x.fillRect(-p.g / 2, -p.g / 3, p.g, p.g / 1.6); x.restore(); }); requestAnimationFrame(f); })(t0);
}

// Het laadscherm staat ongeveer twee seconden, gerekend vanaf het openen van de app.
function startKlaar() {
  document.querySelector('meta[name=theme-color]').content = '#FFC629';
  setTimeout(() => {
    const l = $('laden'); l.classList.add('weg'); setTimeout(() => l.remove(), 320); app.inert = false;
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.documentElement).getPropertyValue('--l1').trim();
    if (st.film !== 'uit' && !wens && st.waar === 'begin') toonUitleg();
  }, Math.max(0, 2000 - performance.now()));
}
// Vanaf de tips-pagina's: ?thema=ridders opent meteen een nieuwe speurtocht in dat thema.
const wens = new URLSearchParams(location.search).get('thema');
if (wens && TH.some(t => t.id === wens)) { st.maak = Object.assign(leeg(), { thema: wens }); st.stap = 0; st.waar = 'maak'; try { history.replaceState(null, '', location.pathname); } catch (e) {} }
openDb().then(() => { if (st.spel && st.spel.fase === 'kijkt') st.spel.fase = 'raadsel'; toonScherm(); if (st.waar === 'spel') wakker(true); startKlaar(); });
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !ingebed) navigator.serviceWorker.register('sw.js').catch(() => {});
}
