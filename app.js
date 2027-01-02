/* Schat in Huis, app. Geen bibliotheken, geen server: alles, ook de foto's, blijft op de telefoon. */
{
const P = window.SchatPreview, D = P._, T = window.TEKST, TH = window.THEMAS, esc = D.esc;
const $ = i => document.getElementById(i), app = $('app'), blad = $('blad'), hulp = $('hulp'), cam = $('cam');
const sv = (b, vb = '0 0 24 24', w = 3) => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
const I = {
  kaart: sv('<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>', undefined, 2.4),
  pauze: sv('<path d="M8 5V19M16 5V19"/>', undefined, 4),
  terug: sv('<path d="M15 4l-8 8 8 8"/>'), verder: sv('<path d="M3 3l8 9-8 9"/>', '0 0 14 24'), vink: sv('<path d="M4 13l5 6L20 5"/>', undefined, 4),
  slot: sv('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', undefined, 2.6), kruis: sv('<path d="M4 4l16 16M20 4L4 20"/>', undefined, 5),
  noot: sv('<path d="M9 18V6l10-2v11"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="16.500" cy="15.500" r="2.500" fill="currentColor"/>', undefined, 2.4),
  luid: sv('<path d="M3 9v6h4l6 5V4L7 9zM17 8q3 4 0 8"/>', undefined, 2.6), lamp: sv('<path d="M9 18h6M10 22h4M8 15a7 7 0 1 1 8 0v3H8z"/>', undefined, 2.4),
  camera: sv('<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>', undefined, 2.4),
  boek: sv('<path d="M12 6Q8 3 3 4v14q5-1 9 2 4-3 9-2V4q-5-1-9 2zM12 6v14"/>', undefined, 2.4), puzzel: sv('<path d="M4 8h4a2.500 2.500 0 1 1 5 0h4v3a2.500 2.500 0 1 1 0 5v4H4z"/>', undefined, 2.4),
  tik: sv('<path d="M9 11V4.500a1.500 1.500 0 0 1 3 0V10l5.500 1.200a2 2 0 0 1 1.500 2.300L18 19q-.6 3-3.500 3H12q-2 0-3.200-1.700L5 15a1.600 1.600 0 0 1 2.500-2L9 14.500z"/>', undefined, 2.2),
  wissel: sv('<rect x="1.500" y="5" width="13" height="13" rx="3"/><rect x="29.500" y="5" width="13" height="13" rx="3"/><path d="M18 9h8l-3-3M26 15h-8l3 3"/>', '0 0 44 24', 2.4), groter: sv('<circle cx="10" cy="10" r="7"/><path d="M15.500 15.500L21 21M10 7v6M7 10h6"/>', undefined, 2.6),
  tandwiel: sv('<path d="M10 4.900L10.300 1.900L13.700 1.900L14 4.900L15.600 5.600L17.900 3.700L20.300 6.100L18.400 8.400L19.100 10L22.100 10.300L22.100 13.700L19.100 14L18.400 15.600L20.300 17.900L17.900 20.300L15.600 18.400L14 19.100L13.700 22.100L10.300 22.100L10 19.100L8.400 18.400L6.100 20.300L3.700 17.900L5.600 15.600L4.900 14L1.900 13.700L1.900 10.300L4.900 10L5.600 8.400L3.700 6.100L6.100 3.700L8.400 5.600Z"/><circle cx="12" cy="12" r="3.200"/>', undefined, 2.2),
  bak: sv('<path d="M3.500 6.500H20.500M9 6V3H15V6M5.500 6.500L6.800 21H17.200L18.500 6.500M10 11V16.500M14 11V16.500"/>', undefined, 2.4), potlood: sv('<path d="M4 20l1-5L16 4l4 4L9 19zM13.500 6.500l4 4"/>', undefined, 2.4), haal: sv('<path d="M8 4L3 9l5 5M3.500 9H14a6 6 0 0 1 0 12H8"/>', undefined, 2.8),
  kist: '<svg viewBox="0 0 24 24" stroke="#231815" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 11V8.500q0-4.500 4.500-4.500h10q4.500 0 4.500 4.500V11z" fill="#E8412A"/><path d="M2.500 11h19v9h-19z" fill="#fff"/><path d="M9.800 9h4.400v5.500H9.800z" fill="#FFC629"/></svg>', plus: sv('<path d="M12 4V20M4 12H20"/>', undefined, 4),
  huis: sv('<path d="M3 11l9-8 9 8M6 9v11h12V9"/>', undefined, 2.6), speel: sv('<path d="M7 4l12 8-12 8z"/>', undefined, 2.8), spring: sv('<circle cx="12" cy="4" r="2.400"/><path d="M4 5l8 5 8-5M12 10v5l-5 6M12 15l5 6"/>', undefined, 2.2),
  wissel1: sv('<path d="M4 8H19M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>', undefined, 2.6),
  puntjes: '<svg viewBox="0 0 32 12" aria-hidden="true"><circle cx="5" cy="6" r="4" fill="currentColor"/><circle cx="16" cy="6" r="4" fill="currentColor"/><circle cx="27" cy="6" r="4" fill="currentColor"/></svg>'
};
I.pijl = I.verder.replace('<svg ', '<svg class="pijl" ');
// Lange samengestelde woorden mogen op een vaste plek afbreken, zodat ze groot kunnen blijven.
const lab = s => s.replace(/(speelgoed|schoenen|boeken|was|vaat|brieven|prullen|super|bouw|zee|brand|onder|spook|detec|koel|speur|vogel|tuin|tram|glij)(kist|kast|machine|wasser|bus|bak|helden|plaats|meermin|weer|water|huis|tive|tocht|tafel|poline|baan)/i, '$1&shy;$2');
const ster = (vol = true) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.200l3 6.300 6.900.9-5 4.800 1.200 6.900L12 17.700l-6.100 3.400 1.200-6.900-5-4.800 6.900-.9z" fill="${vol ? '#FFC629' : '#E7DFDA'}" stroke="${vol ? '#231815' : '#CFC4BD'}" stroke-width="1.800" stroke-linejoin="round"/></svg>`;
const EIGEN = '<path d="M14 30H32L40 18H60L68 30H86V82H14Z" fill="#fff"/><circle cx="50" cy="55" r="17" fill="#A9D3F5"/><circle cx="50" cy="55" r="7" fill="#231815"/><path d="M74 40H78"/>';
const thema = id => TH.find(t => t.id === id) || TH[0], pak = (l, i) => l[i % l.length];

/* ---------- plekken: vaste en eigen ---------- */
const eigen = id => id[0] === '+' || !D.place(id), kaal = id => id.replace(/^\+/, ''), naam = id => eigen(id) ? kaal(id) : D.place(id).label;
const de = id => eigen(id) ? '‘' + kaal(id) + '’' : D.the(id);
const woord = id => eigen(id) ? kaal(id).normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase() : D.place(id).w;
// Kopen kan alleen op onze eigen site. Overal anders (de testversie) staat alles open.
const proefwinkel = location.hostname === 'localhost' && /winkel=proef/.test(location.search + (sessionStorage.getItem('winkel') || '')); if (proefwinkel) sessionStorage.setItem('winkel', 'winkel=proef');
const verkoop = () => proefwinkel || /(^|\.)schatinhuis\.nl$/.test(location.hostname);
const heeftApp = () => !verkoop() || !!(st.koop && st.koop.wat.includes('app'));
const opgebruikt = () => !heeftApp() && !!st.gratisOp; // de gratis speurtocht is op zodra de schat gevonden is
// De tuin hoort bij de gekochte app.
const heeftTuin = heeftApp;
const buitenPlek = id => !eigen(id) && D.place(id).room === 'buiten', metTuin = t => t.plekken.some(buitenPlek), alleenTuin = t => metTuin(t) && t.plekken.every(p => eigen(p) || buitenPlek(p));
const PLEKKEN = () => D.PLACES.filter(p => p.room !== 'buiten' || heeftTuin());
const icoon = id => eigen(id) ? D.svg('0 0 100 100', EIGEN, '', 4) : P.placeIcon(id);

/* ---------- opslag: instellingen in localStorage, foto's in IndexedDB ---------- */
const SLEUTEL = 'schatinhuis.app.1';
let st = { tochten: [], maak: null, spel: null, geluid: true, waar: 'begin', stap: 0, id: null };
// Vult aan wat in een oude of beschadigde speurtocht ontbreekt. Is er niets van te maken, dan valt hij weg en bewaart leesOpslag het origineel.
const heel = t => t && typeof t === 'object' && typeof t.id === 'string' && Array.isArray(t.plekken) && t.plekken.length && t.plekken.every(p => typeof p === 'string' && p) ? Object.assign(t, { naam: String(t.naam || 'Zonder naam'), kids: Array.isArray(t.kids) ? t.kids.filter(k => typeof k === 'string' && k) : [], lft: /^(4-5|6-7|8-10)$/.test(t.lft) ? t.lft : '6-7', lfts: Array.isArray(t.lfts) && Array.isArray(t.kids) && t.lfts.length === t.kids.length + 1 && t.lfts.every(x => /^(4-5|6-7|8-10)$/.test(x)) ? t.lfts : null, thema: TH.some(x => x.id === t.thema) ? t.thema : TH[0].id, zaad: +t.zaad || 1 }) : null;
(function leesOpslag() {
  let ruw = null, stuk = false;
  try { ruw = localStorage.getItem(SLEUTEL); const o = JSON.parse(ruw); if (o && Array.isArray(o.tochten)) st = Object.assign(st, o); else stuk = !!ruw; } catch (e) { stuk = !!ruw; }
  for (const k of ['tochten', 'albums']) if (st[k]) { const l = [].concat(st[k]), h = l.map(heel).filter(Boolean); if (h.length < l.length) stuk = true; st[k] = h; }
  if (st.kladden) st.kladden = [].concat(st.kladden).filter(x => x && Array.isArray(x.plekken) && Array.isArray(x.kids) && x.sleutel);
  if (stuk) try { localStorage.setItem(SLEUTEL + '.kapot', ruw); } catch (e) {} // nooit iets stilletjes overschrijven
})();
if (st.spel && (!Array.isArray(st.spel.sterren) || !(st.spel.i >= 0) || (st.tochten.concat(st.albums || []).find(t => t.id === st.spel.id) || { plekken: [0, 0, 0, 0] }).plekken.length <= st.spel.i)) st.spel = null; // spel uit de eerste versie, met briefjes, of van een route die korter is geworden
let bewaard = true, gemeld = false, verouderd = false; // verouderd: een ander tabblad heeft daarna nog bewaard
const nietBewaard = () => { bewaard = false; if (gemeld || $('laden')) return; gemeld = true; toast('Opslaan lukt niet. Misschien is je telefoon vol. Maak ruimte vrij, anders verdwijnt deze speurtocht als je de app sluit.'); };
const bewaar = () => { if (verouderd) return; try { localStorage.setItem(SLEUTEL, JSON.stringify(st)); } catch (e) { nietBewaard(); } };
// Staat de app twee keer open, dan telt het tabblad dat het laatst is gebruikt. Het andere leest dat eerst in, anders gooit het de nieuwe speurtocht weer weg.
addEventListener('storage', e => { if (e.key === SLEUTEL && e.newValue) verouderd = true; });
const inhalen = () => { if (verouderd && !document.hidden) location.reload(); };
for (const x of ['focus', 'pointerdown', 'visibilitychange']) addEventListener(x, inhalen, true);
const foto = new Map(); let db = null;
const KV = 2; // zo maakt de app een kenmerk van een foto; oude kenmerken worden vanzelf opnieuw gemaakt (vulAan)
const alsBlob = u => { const s = atob(u.split(',')[1]), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return new Blob([a], { type: 'image/jpeg' }); };
const inKaart = (k, u, v) => { const o = foto.get(k); if (o) URL.revokeObjectURL(o.url); foto.set(k, { url: URL.createObjectURL(alsBlob(u)), k: v }); };
const winkel = m => db.transaction('f', m).objectStore('f');
const opendb = () => new Promise((ok, nee) => { const r = indexedDB.open('schatinhuis', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onerror = nee; r.onsuccess = () => { db = r.result; ok(); }; });
const vraag = f => new Promise((ok, nee) => { const r = f(winkel('readonly')); r.onsuccess = () => ok(r.result); r.onerror = nee; });
// Haalt foto's op in kleine groepjes. Is er intussen een nieuwe foto gemaakt of iets weggegooid, dan blijft dat zo.
const haalFotos = async l => { for (let i = 0; i < l.length; i += 8) await Promise.all(l.slice(i, i + 8).map(k => vraag(w => w.get(k)).then(x => { const f = foto.get(k); if (!f || !f.wacht) return; if (x && x.u) try { return inKaart(k, x.u, x.v === KV ? x.k : null); } catch (e) {} foto.delete(k); }))); };
let geladen = Promise.resolve();
// Eerst alleen de namen en de foto's van de speurtocht die openstaat. De rest komt erna, zodat een volle schatkamer het openen niet ophoudt.
const openDb = () => new Promise(ok => {
  let laat = false; setTimeout(() => { laat = true; ok(); }, 2500);
  geladen = (async () => {
    try {
      await opendb(); const l = (await vraag(w => w.getAllKeys())).map(String), nu = l.filter(k => [st.id, st.spel && st.spel.id].includes(k.split('/')[0])), rest = l.filter(k => !nu.includes(k));
      l.forEach(k => { if (!foto.has(k)) foto.set(k, { url: '', k: null, wacht: true }); }); await haalFotos(nu); ok(); if (laat && st.waar !== 'kaart') toonScherm();
      await haalFotos(rest); if (rest.length && /tocht|album|kamer|beheer/.test(st.waar)) toonScherm();
    } catch (e) { bewaard = false; ok(); }
  })();
});
// Schrijven met een tweede kans: iOS verbreekt de verbinding met de opslag soms als de app even weg is geweest.
function schrijf(f, nog = 1) {
  const weer = () => { if (nog) opendb().then(() => schrijf(f, 0)).catch(nietBewaard); else nietBewaard(); };
  try { const t = db.transaction('f', 'readwrite'); t.onabort = weer; f(t.objectStore('f')); } catch (e) { weer(); }
}
const zetFoto = (k, u, v) => { inKaart(k, u, v); schrijf(w => w.put({ u, k: v, v: KV }, k)); };
const zetKenmerk = (q, f, k) => { if (!k || foto.get(q) !== f) return; f.k = k; schrijf(w => { const r = w.get(q); r.onsuccess = () => { if (r.result) w.put({ u: r.result.u, k, v: KV }, q); }; }); };
document.addEventListener('visibilitychange', () => { if (document.hidden || !db) return; try { winkel('readonly'); } catch (e) { opendb().catch(() => {}); } });
const kopieFoto = (van, naar) => { if (!db || !foto.has(van)) return; try { const r = winkel('readonly').get(van); r.onsuccess = () => { if (r.result) zetFoto(naar, r.result.u, null); }; } catch (e) {} };
const wisFotos = begin => { for (const k of [...foto.keys()]) if (k.startsWith(begin)) { URL.revokeObjectURL(foto.get(k).url); foto.delete(k); } if (db) try { winkel('readwrite').delete(IDBKeyRange.bound(begin, begin + '\uffff')); } catch (e) {} };
const refK = (t, id) => t.id + '/plek/' + id, kidK = (t, i) => t.id + '/spel/' + i;

const VB = { id: 'voorbeeld', thema: 'piraten', naam: 'Noor', kids: ['Sem', 'Lina'], lft: '6-7', plekken: ['koelkast', 'bank', 'kapstok', 'bed'], zaad: 4 };
const levend = l => (l || []).filter(x => !x.weg); // zonder wat in de prullenbak ligt
const tocht = id => id === 'voorbeeld' ? VB : levend(st.tochten).find(t => t.id === id) || levend(st.albums).find(t => t.id === id);
const leeg = () => ({ id: null, thema: 'piraten', naam: '', kids: [], lft: '6-7', plekken: [], zaad: Math.floor(Math.random() * 1e6) });
const compleet = t => t === VB || t.plekken.every(p => foto.has(refK(t, p)));

/* ---------- beheer: de prullenbak ---------- */
// Weggooien zet alleen een tijdstip (weg) op de speurtocht of het album. Een week lang kan alles terug, ook na verversen. Daarna wist ruimOp de foto's echt.
const HIER = Math.min(screen.width, screen.height) > 600 ? 'dit apparaat' : 'deze telefoon';
const WEEK = 7 * 864e5, aantal = (n, een, meer) => `${n} ${n === 1 ? een : meer}`, opsom = l => l.filter(x => x && x[0] !== '0').join(', ').replace(/, ([^,]*)$/, ' en $1');
const jongste = m => { if (!m.kids.length) m.lfts = null; if (m.lfts) m.lft = ['4-5', '6-7', '8-10'].find(x => m.lfts.includes(x)) || m.lft; };
const klad = () => st.maak && !st.maak.id && st.maak.naam.trim() ? st.maak : null; // half ingevuld
// Een half ingevulde speurtocht gaat opzij als je iets anders gaat maken of wijzigen. Zo raakt hij nooit stil kwijt, ook niet uit de prullenbak.
const opzij = () => st.kladden || [], kladden = () => (klad() ? [klad()] : []).concat(opzij());
const bergKlad = () => { if (klad()) { st.maak.sleutel = 'klad' + Date.now(); st.kladden = [st.maak].concat(opzij()); } st.maak = null; };
const pakKlad = id => { const i = opzij().findIndex(x => id ? x.sleutel === id : !x.weg); if (i < 0) return; if (id) bergKlad(); else if (st.maak) return; st.maak = st.kladden.splice(id ? st.kladden.findIndex(x => x.sleutel === id) : i, 1)[0]; delete st.maak.sleutel; };
const plakjes = b => [aantal(Object.keys(b.stickers || {}).length, 'sticker', 'stickers'), aantal(Object.values(b.kunst || {}).filter(k => heeftVerf(k)).length, 'kleurplaat', 'kleurplaten')], plakboek = b => opsom(plakjes(b));
const vind = id => id === 'klad' ? klad() : /^klad/.test(id) ? opzij().find(x => x.sleutel === id) : id === 'stickerbak' ? st.stickerbak : id === 'stickers' ? plakboek(st) && { id, stickers: st.stickers, kunst: st.kunst } : st.tochten.concat(st.albums || []).find(x => x.id === id);
const inBak = () => st.tochten.concat(st.albums || [], kladden(), st.stickerbak || []).filter(x => x.weg);
const hoogste = (a, b) => { const r = Object.assign({}, a); for (const k in b) r[k] = Math.max(r[k] || 0, b[k]); return r; };
function gooiWeg(x, nu = Date.now()) {
  if (x.id !== 'stickers') { x.weg = nu; return x.id || x.sleutel || 'klad'; }
  const o = st.stickerbak || {}; st.stickerbak = { id: 'stickerbak', weg: nu, stickers: hoogste(o.stickers, st.stickers), kunst: Object.assign({}, o.kunst, st.kunst) }; st.stickers = {}; st.kunst = {}; return 'stickerbak';
}
function haalUitBak(x) { if (x !== st.stickerbak) { delete x.weg; return x.id || x.sleutel || 'klad'; } st.stickers = hoogste(x.stickers, st.stickers); st.kunst = Object.assign({}, x.kunst, st.kunst); st.stickerbak = null; return 'stickers'; }
const telFotos = l => [...foto.keys()].filter(k => l.some(x => k.startsWith(x.id + '/'))).length;
const fotosVan = l => aantal(telFotos(l), 'foto', 'foto’s');
const telling = () => `${aantal(levend(st.tochten).length, 'speurtocht', 'speurtochten')}, ${aantal(levend(st.albums).length, 'album', 'albums')} en ${aantal(foto.size, 'foto', 'foto’s')}`;
function ruimOp(alles) {
  if (!db && bewaard) return; // foto's nog niet bereikbaar: volgende keer
  const l = inBak().filter(x => alles || Date.now() - x.weg > WEEK); if (!l.length) return;
  l.forEach(x => { if (x.id) wisFotos(x.id + '/'); if (st.spel && st.spel.id === x.id) st.spel = null; });
  st.tochten = st.tochten.filter(x => !l.includes(x)); if (st.albums) st.albums = st.albums.filter(x => !l.includes(x)); if (l.includes(st.maak)) st.maak = null; if (st.kladden) st.kladden = st.kladden.filter(x => !l.includes(x)); if (l.includes(st.stickerbak)) st.stickerbak = null; bewaar();
}
// Ook foto's die nergens meer bij horen. Alleen als er geen speurtocht en geen album meer is.
function wisAlleFotos() { foto.forEach(f => URL.revokeObjectURL(f.url)); foto.clear(); laatste = null; try { if (db) winkel('readwrite').clear(); } catch (e) {} }
let slotOpen = false, wegId = null; // het slot van Beheer: open tot je het scherm verlaat
let zicht = null; // van welke tocht een ouder de plekken mag zien
const beeld = (t, id) => { const f = foto.get(refK(t, id)); return f ? f.url : 'data:image/svg+xml,' + encodeURIComponent(icoon(id).replace('viewBox="0 0 100 100"', 'viewBox="-14 -14 128 128" width="640" height="640"').replace(/(<svg[^>]*>)/, `$1<rect x="-14" y="-14" width="128" height="128" fill="${thema(t.thema).zacht}" stroke="none"/>`)).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29'); };
const bg = u => `background-image:url(&quot;${u}&quot;)`;

/* ---------- geluid, stem, scherm aan ---------- */
let ac;
function toon(r, g = 0.13) { if (!st.geluid) return; try { Muziek.toon(wek(), r, g); } catch (e) {} }
// Zachte geluidjes van echte instrumenten uit muziek.js: tok, goed, fout, foto, gevonden, sterren, kaartstuk, kist1 tot kist3.
const effect = (n, x) => { if (!st.geluid) return; try { Muziek.uit(wek()); Muziek.doe(n, x); } catch (e) {} };
const vanzelf = n => { if (ac && ac.state === 'running') effect(n); }; // zonder tik: alleen als het geluid al aan mag
const goed = () => effect('goed'), mis = () => effect('fout'), tok = () => effect('tok');
// Voorlezen: vooraf ingesproken fragmenten uit de map stem/, dus geen computerstem van de telefoon.
const kanPraten = !!(window.AudioContext || window.webkitAudioContext);
try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} // ook hoorbaar als de iPhone op stil staat
// Staat de mannenstem er helemaal in? Zet dan op true.
const MAN_KLAAR = false, NIEUW_KLAAR = true;
// Zinnen die nog ingesproken moeten worden: niet ophalen zolang ze er niet zijn.
// Tuinplekken zonder opname. Haal een plek weg zodra zijn twee raadsels (r- en q-) er in beide stemmen zijn.
const TUIN_STIL = ['glijbaan', 'zandbak', 'tuintafel', 'trampoline', 'vogelhuisje'];
const isEr = id => !TUIN_STIL.includes(id.slice(2)) && (NIEUW_KLAAR || !/^(prinses|race|zeemeermin|brandweer)-/.test(id) && ( id.includes('/') || !/-hoi$|^f-|^e-|^q-|^a-(vang|piep|zaklamp|na|slot|cijfers|hallo|help|foto|kijk|smiley|beurt|gevonden2|top|k(gat|puzzel|tweeling))$/.test(id)));
// Het begin van het verhaal speelt in huis. In de tuin stelt de figuur zich alleen voor.
const beginId = t => t.thema + (NIEUW_KLAAR || alleenTuin(t) && /huis/.test(T.begin[t.thema]) ? '-hoi' : '-begin');
const stemMap = w => (w || (MAN_KLAAR ? st.stem : 'vrouw')) === 'man' ? 'stem-man/' : 'stem/';
const stemmen = new Map(); let praat = 0, bronnen = [];
const wek = () => { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); Muziek.stand(muziekStand()); ac.onstatechange = () => { if (ac.state === 'running') hoor(); }; } if (ac.state !== 'running') Promise.resolve(ac.resume()).catch(() => {}); return ac; };
function stem(id) {
  const u = id.includes('/') ? id : stemMap() + id;
  if (!stemmen.has(u)) stemmen.set(u, fetch(u + '.mp3').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, nee) => ac.decodeAudioData(b, ok, nee))).catch(() => { stemmen.delete(u); return null; }));
  return stemmen.get(u);
}
// Muziek: uit, zacht of gewoon. Oude waarde false = uit, true of niets = gewoon.
const muziekStand = () => st.muziek === false || st.muziek === 'uit' ? 0 : st.muziek === 'zacht' ? 1 : 2;
let pauzeAan = false, filmT = null; // filmT: geeft de plek in de film in seconden, null = gepauzeerd
// De muziekkaart. Muziek opent een moment en stopt dan weer. Bij nadenken, rennen, foto's maken en instellen is het stil.
// k: het moment (elk moment klinkt één keer), stuk, laag (vol, druk of rustig), duur in seconden, uit: zo lang zakt het weg, na: wacht zo lang
let gehoord = false, vorigK = '', proefT = 0, proefK, spelSoort = '', danst = false; // gehoord: het openingsstuk klinkt één keer per bezoek
function moment() {
  const w = st.waar, g = st.spel, t = w === 'geef' ? tocht(st.id) : /spel|einde|kaart|schat$/.test(w) ? g && tocht(g.id) : null;
  if (!game.hidden) {
    if (game.querySelector('.terugblik')) return { k: 'terugblik', stuk: (t || tocht(st.id) || {}).thema || 'huis', duur: 60, uit: 4 };
    return t && !/^(na|cijfers)$/.test(spelSoort) ? { k: 'game' + g.i, stuk: t.thema, sp: .6, laag: 'druk', duur: 75, uit: 3 } : null;
  }
  if (w === 'begin') return gehoord ? null : { k: 'begin', stuk: 'begin', duur: 25, uit: 1 };
  if (w === 'atelier') return { k: 'atelier', stuk: 'atelier', laag: 'rustig', duur: 60, uit: 6 };
  if (!t) return null;
  if (w === 'geef') return { k: 'geef' + t.id, stuk: t.thema, duur: 12, uit: 3 };
  if (w === 'kaart') return { k: 'kaart' + g.i, stuk: t.thema, sp: g.i / Math.max(1, t.plekken.length - 1), duur: 14, uit: 2.5 };
  if (w === 'spel') return danst && g.fase === 'goed' ? { k: 'dans' + g.i, stuk: t.thema, sp: 1, laag: 'druk', duur: 25, uit: 1 } : null;
  if (w === 'schat') return g.tik > 1 ? null : { k: 'schat', stuk: 'spannend', sp: g.tik ? .9 : .2, duur: 90, uit: 3 };
  if (w === 'einde') return { k: 'einde' + g.begin, stuk: t.thema, sp: 1, duur: 20, uit: 5, na: 1 };
  return null;
}
function hoor() {
  const l = $('laden'); if (l && !l.classList.contains('weg')) return;
  const mag = !pauzeAan && muziekStand() && st.geluid && !document.hidden && ac && ac.state === 'running', film = !uitleg.hidden, m = film ? null : proefT ? { k: 'proef' + proefT, stuk: 'begin', duur: 7, uit: 2 } : moment(), k = mag && m ? m.k : '';
  if (film || (vorigK === 'begin' && k !== 'begin')) gehoord = true; vorigK = k;
  if (!mag) return Muziek.stop(.05);
  if (film) return filmT ? Muziek.film(ac, filmT) : Muziek.stop(.03);
  if (m) Muziek.speel(ac, m); else Muziek.stop(.25);
}
// De muziekknop: één tik is zachter, nog een tik is uit, en dan weer gewoon. De voorleesstem blijft altijd.
const STANDEN = ['uit', 'zacht', 'gewoon'];
const nootknop = () => { const n = st.geluid ? muziekStand() : 0; return `<button class="rond nootknop s${n}" data-a="noot" aria-label="Muziek en geluidjes: ${STANDEN[n]}. Tik voor ${['gewoon', 'uit', 'zacht'][n]}.">${I.noot}</button>`; };
function zetMuziek(n) {
  st.muziek = STANDEN[n]; if (n) st.geluid = true; bewaar(); if (ac) { Muziek.uit(wek()); Muziek.stand(n); }
  // Klinkt er nu niets? Dan hoor je even hoe hard hij staat.
  clearTimeout(proefK); proefT = 0; if (n && uitleg.hidden && !pauzeAan && !Muziek.klinkt()) { proefT = Date.now(); proefK = setTimeout(() => { proefT = 0; hoor(); }, 9000); } hoor();
}
// De telefoon geeft pas geluid na een tik. Dit wekt hem bij de eerste tik, en ook na een telefoontje.
for (const x of ['touchend', 'click', 'keydown']) document.addEventListener(x, () => { if (kanPraten && st.geluid && (!ac || ac.state !== 'running')) try { wek(); } catch (e) {} }, true);
let zachtT; const knopPraat = (aan, over = 0) => { clearTimeout(zachtT); if (aan && over > .15) zachtT = setTimeout(() => Muziek.zacht(true), (over - .12) * 1000); else Muziek.zacht(aan); // de muziek duikt pas vlak voor het eerste woord
  document.documentElement.classList.toggle('spreekt', aan); document.querySelectorAll('[data-a^=lees]').forEach(b => b.classList.toggle('praat', aan)); };
async function zeg(ids, wacht = 0.05) {
  if (!kanPraten || !st.geluid) return;
  ids = ids.filter(isEr); if (!ids.length) return;
  stil(); leest = ids.join(); laadt = true; const beurt = praat; try { wek(); } catch (e) { laadt = false; return; }
  const l = (await Promise.all(ids.map(stem))).filter(Boolean); if (beurt !== praat) return; laadt = false; if (!l.length) return;
  let t = ac.currentTime + wacht; Muziek.uit(ac); knopPraat(true, wacht);
  l.forEach((b, i) => { const s = ac.createBufferSource(); s.buffer = b; s.connect(Muziek.uit(ac)); s.start(t); t += b.duration + 0.35; bronnen.push(s); if (i === l.length - 1) s.onended = () => { if (beurt === praat) { bronnen = []; knopPraat(false); } }; });
}
function stil() { praat++; laadt = false; bronnen.forEach(s => { try { s.onended = null; s.stop(); } catch (e) {} }); bronnen = []; knopPraat(false); }
let leest = '';
let laadt = false; // de stem wordt nog opgehaald
const leesOf = ids => { const k = ids.filter(isEr).join(); if ((bronnen.length || laadt) && leest === k) return stil(); if (!st.geluid) return toast(`Het geluid staat uit. Aanzetten kan bij ${/spel|kaart|schat$/.test(st.waar) ? 'Pauze' : 'Instellingen'}.`); zeg(ids); };
// Haalt de stem voor deze speurtocht vast op, zodat het spel ook zonder internet voorleest.
const VAST = ['raad', 'tweeling', 'gat', 'puzzel', 'code', 'hussel', 'gevonden', 'gevonden3', 'schat', 'mis', 'ren', 'hint', 'einde', 'help', 'foto', 'kijk', 'smiley', 'beurt', 'gevonden2', 'top', 'kgat', 'kpuzzel', 'ktweeling', 'vang', 'piep', 'zaklamp', 'na', 'slot', 'cijfers'].map(x => 'a-' + x);
const klaargezet = new Set();
async function zetKlaar(t) {
  vulAan(t); if (t !== VB && !t.datum && !t.klaar && compleet(t)) { t.klaar = 1; bewaar(); }
  const l = VAST.concat([0, 1, 2, 3, 4, 5, 6, 7].map(i => t.thema + '-v' + i), [0, 1, 2, 3, 4, 5, 6].map(i => t.thema + '-o' + i), t.thema + '-hoi', t.thema + '-begin', t.thema + '-einde', t.plekken.map((p, i) => eigen(p) ? '' : rijm(t, i).id).filter(Boolean), [0, 1, 2].flatMap(l => ['begin', 'bijna', 'eind', 0, 1, 2, 3, 4, 5].map(k => `e-${l}-${k}`))).filter(isEr).map(x => stemMap() + x).filter(x => !klaargezet.has(x));
  for (let i = 0; i < l.length; i += 6) await Promise.all(l.slice(i, i + 6).map(x => fetch(x + '.mp3').then(r => { if (r.ok) klaargezet.add(x); }).catch(() => {})));
}
let wl;
async function wakker(aan) { try { if (aan && !wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } else if (!aan && wl) { await wl.release(); wl = null; } } catch (e) { wl = null; } }
document.addEventListener('visibilitychange', () => { if (document.hidden) { slotOpen = false; stil(); Muziek.demp(); Muziek.stop(.03); if (ac) setTimeout(() => { if (document.hidden) ac.suspend().catch(() => {}); }, 250); return; } ruimOp(); if (ac) { wek(); hoor(); } if (/spel|kaart/.test(st.waar)) wakker(true); });

// Na een telefoontje of lang wegblijven zegt iOS soms dat het geluid loopt, terwijl de klok stilstaat. Dan even uit en weer aan.
document.addEventListener('visibilitychange', () => {
  clearTimeout(timer); if (vastKnop) { vastKnop.classList.remove('duwt'); vastKnop = null; } // vasthouden telt niet door als de app weg is
  if (document.hidden) return; if (st.waar === 'schat') wakker(true); if (!ac) return;
  setTimeout(() => { const t = ac.currentTime; setTimeout(() => { if (!document.hidden && ac.state === 'running' && ac.currentTime === t) Promise.resolve(ac.suspend()).then(() => wek()).catch(() => {}); }, 300); }, 500);
});

/* ---------- foto's vergelijken ---------- */
let werker, beurt = 0; const wacht = new Map();
// Eerst de hele foto, dan vijf uitsneden: zo herkent hij een plek ook van dichterbij of van opzij.
async function kenmerk(delen) { const l = []; for (const r of delen) { const k = await kenmerk1(r); if (!k) return l.length ? new Float32Array(l.flatMap(x => [...x])) : null; l.push(k); } return new Float32Array(l.flatMap(x => [...x])); }
function kenmerk1(rgba) {
  return new Promise(ok => {
    const id = ++beurt, t = setTimeout(() => { wacht.delete(id); ok(null); }, 12000);
    try {
      if (!werker) { werker = new Worker('oog.js'); werker.onmessage = e => { const f = wacht.get(e.data.id); if (f) f(e.data.k || null); }; werker.onerror = () => { wacht.forEach(f => f(null)); werker = null; }; }
      wacht.set(id, k => { clearTimeout(t); wacht.delete(id); ok(k); }); werker.postMessage({ id, rgba });
    } catch (e) { clearTimeout(t); wacht.delete(id); ok(null); }
  });
}
const punt = (a, i, b, j) => { let s = 0; for (let c = 0; c < 1280; c++) s += a[i * 1280 + c] * b[j * 1280 + c]; return s; };
const lijkt = (a, b) => { let m = -1; for (let i = 0; i < a.length / 1280; i++) m = Math.max(m, punt(a, i, b, 0)); for (let j = 1; j < b.length / 1280; j++) m = Math.max(m, punt(a, 0, b, j)); return m; };
// Goed als deze plek het meest lijkt van de hele route, en genoeg. Grenzen getest op foto's van echte kamers.
function klopt(t, i, k, mis = 0) {
  const [hoog, goed, net, meer] = mis ? [.88, .74, .7, 0] : [.9, .79, .74, .015]; // na een misser kijkt de app milder
  const s = t.plekken.map(p => Math.max(...[refK(t, p), refK(t, p) + '+'].map(q => { const f = foto.get(q); return f && f.k && k ? lijkt(f.k, k) : -1; }))); if (s[i] < 0) return false;
  const ander = Math.max(-1, ...s.filter((x, j) => j !== i));
  return s[i] > hoog || (s[i] > ander && (s[i] > goed || (s[i] > net && s[i] - ander > meer)));
}

/* ---------- camera ---------- */
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const alsApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let ingebed = true; try { ingebed = window.top !== window.self; } catch (e) {}
let stroom = null, naFoto = null;
// Trekt licht en kleur gelijk voordat de app vergelijkt. Zo lijkt een plek bij lamplicht weer op de foto van overdag. Gemeten op kamerfoto's: van 34 naar 70 procent herkend.
function gelijkLicht(x, n) {
  const im = x.getImageData(0, 0, n, n), d = im.data, N = n * n, m = [1, 1, 1], h = new Uint32Array(512); for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) m[c] += d[i + c] / N;
  const g = (m[0] + m[1] + m[2]) / 3, w = m.map(v => Math.min(1.8, Math.max(.6, g / v)) ** .8), F = [.3, .59, .11];
  for (let i = 0; i < d.length; i += 4) h[Math.min(511, d[i] * w[0] * .3 + d[i + 1] * w[1] * .59 + d[i + 2] * w[2] * .11 | 0)]++;
  const deel = p => { let s = 0, i = 0; while (i < 511 && (s += h[i]) < p * N) i++; return i; }, lo = deel(.02) * .5, k = Math.min(5, Math.max(.8, 215 / Math.max(deel(.98) - lo, 30))), L = w.map(v => Float32Array.from({ length: 256 }, (_, i) => Math.min(255, Math.max(0, (i * v - lo) * k))));
  let som = 0; for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) som += L[c][d[i + c]] * F[c];
  const q = Math.min(1.6, Math.max(.55, Math.log(.45) / Math.log(Math.min(.99, Math.max(som / N / 255, .05))))), T = L.map(l => Uint8ClampedArray.from(l, v => 255 * (v / 255) ** q));
  for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) d[i + c] = T[c][d[i + c]]; x.putImageData(im, 0, 0);
}
function vierkant(bron, w, h) {
  const z = Math.min(w, h), maak = n => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: n === 400 }); x.imageSmoothingQuality = 'high'; x.drawImage(bron, (w - z) / 2, (h - z) / 2, z, z, 0, 0, n, n); return [c, x]; };
  const [g] = maak(800), [k, kx] = maak(400), c = document.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high';
  x.drawImage(k, 0, 0, 160, 160); const oordeel = keur(x.getImageData(0, 0, 160, 160).data); gelijkLicht(kx, 400);
  const delen = [[0, 0, 400], [60, 60, 280], [0, 0, 280], [120, 0, 280], [0, 120, 280], [120, 120, 280]].map(q => { x.drawImage(k, q[0], q[1], q[2], q[2], 0, 0, 160, 160); return x.getImageData(0, 0, 160, 160).data; });
  const u = g.toDataURL('image/jpeg', 0.78); for (const q of [g, k, c]) q.width = q.height = 0; // iOS geeft canvassen pas laat vrij
  return { u, rgba: delen, ...oordeel };
}
// Te donker of bewogen? Grenzen gemeten op foto's van echte kamers: gemiddeld licht 80 tot 170, scherpte 320 en hoger.
function keur(d) {
  const g = new Float32Array(25600); let som = 0, l = 0, l2 = 0, n = 0; for (let i = 0; i < 25600; i++) som += g[i] = .3 * d[i * 4] + .59 * d[i * 4 + 1] + .11 * d[i * 4 + 2];
  for (let y = 1; y < 159; y++) for (let x = 1; x < 159; x++) { const i = y * 160 + x, v = 4 * g[i] - g[i - 1] - g[i + 1] - g[i - 160] - g[i + 160]; l += v; l2 += v * v; n++; }
  const licht = som / 25600, donker = licht < 30; return { licht, donker, bewogen: !donker && l2 / n - (l / n) ** 2 < 100 };
}
let camBeurt = 0, camNu = null, camVan = null; // camBeurt: alleen de laatste vraag om de camera telt, zo blijft er nooit een camera stiekem aan
function camUit() { camBeurt++; clearTimeout(camT); if (stroom) stroom.getTracks().forEach(t => { t.onended = null; t.stop(); }); stroom = null; }
let camT = 0;
function dichtCam() { camUit(); nuWissel(); cam.hidden = true; cam.innerHTML = ''; app.inert = false; if (camVan && camVan.isConnected) camVan.focus({ preventScroll: true }); camVan = null; }
const camBlad = (kop, tekst, knoppen) => { cam.innerHTML = `<h2 id="camk">${kop}</h2><p role="status">${tekst}</p><div class="camknop">${knoppen}</div><button class="link" data-a="camdicht">Terug</button>`; cam.querySelector('.knop').focus({ preventScroll: true }); };
const camFout = e => {
  const n = e && e.name, weer = knop('camopnieuw', 'Probeer opnieuw'), los = (c, t = 'Open de gewone camera') => knop('camgewoon', I.camera + t, c);
  if (/NotFound|Overconstrained/.test(n)) return camBlad('Geen camera gevonden', 'Kies een foto die je al hebt, of open de app op een telefoon.', los('', 'Kies een foto') + knop('camopnieuw', 'Probeer opnieuw', 'wit'));
  if (/NotAllowed|Security/.test(n)) return camBlad('De camera staat uit', isIOS ? 'Tik op Probeer opnieuw en kies Sta toe. Komt er geen vraag? Open dan Instellingen, zoek Safari en zet daar Camera op Sta toe.' : 'Tik op Probeer opnieuw en kies Toestaan. Komt er geen vraag? Zet de camera dan aan in de instellingen van je browser.', weer + los('wit'));
  camBlad('De camera doet het even niet', 'Misschien gebruikt een andere app hem. Sluit die app en probeer het opnieuw.', weer + los('wit'));
};
async function startCam() {
  camUit(); const beurt = camBeurt, weg = () => beurt !== camBeurt || cam.hidden;
  cam.innerHTML = `<h2 id="camk">${camNu.titel}</h2><div class="zoeker"><video playsinline muted autoplay></video><p class="camwacht" role="status">De camera gaat open</p></div><div class="bediening"><button class="link" data-a="camdicht">Terug</button><button class="sluiter" data-a="klik" aria-label="Maak de foto" disabled></button><span></span></div>`;
  cam.querySelector('[data-a=camdicht]').focus({ preventScroll: true });
  camT = setTimeout(() => { const p = cam.querySelector('.camwacht'); if (!weg() && p) p.innerHTML = `Dit duurt lang. Staat er een vraag in beeld? Kies dan Sta toe.${knop('camgewoon', I.camera + 'Gewone camera', 'wit')}`; }, 6000);
  try {
    const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false });
    if (weg()) return s.getTracks().forEach(t => t.stop());
    stroom = s; s.getTracks().forEach(t => { t.onended = () => { if (!weg() && !document.hidden) startCam(); }; }); // iOS zet de camera soms zelf uit
    const v = cam.querySelector('video'), b = cam.querySelector('.sluiter'); v.srcObject = s; await v.play(); if (weg()) return;
    clearTimeout(camT); cam.querySelector('.camwacht').remove(); b.disabled = false; b.focus({ preventScroll: true });
  } catch (e) { if (!weg()) { camUit(); camFout(e); } }
}
// Is de app even weg, dan gaat de camera uit. Kom je terug, dan gaat hij weer aan.
document.addEventListener('visibilitychange', () => { if (cam.hidden || !cam.querySelector('.zoeker')) return; if (document.hidden) camUit(); else startCam(); });
// Binnen een andere pagina mag de camera niet live; dan opent de camera van de telefoon zelf.
function maakFoto(titel, cb, streng) {
  naFoto = cb; camNu = { titel, streng }; stil();
  if (ingebed || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) { $('foto').value = ''; $('foto').click(); return; }
  openCam(); startCam();
}
function openCam() { if (cam.hidden) { camVan = document.activeElement; nuWissel(); } cam.setAttribute('role', 'dialog'); cam.setAttribute('aria-modal', 'true'); cam.setAttribute('aria-labelledby', 'camk'); cam.hidden = false; app.inert = true; }
// Een ouder krijgt bij een te donkere foto meteen de kans op een nieuwe: daarmee worden straks alle foto's van de kinderen vergeleken.
function lever(f) {
  if (f.u.length < 1000) { openCam(); camUit(); return camBlad('De foto is niet gelukt', 'Probeer het nog een keer.', knop('camopnieuw', 'Nieuwe foto')); }
  if (camNu && camNu.streng && f.donker) { openCam(); camUit(); camNu.klaar = f; return camBlad('De foto is te donker', (camNu.streng === 'buiten' ? 'Ga met de zon in je rug staan, of wacht tot het lichter is.' : 'Doe een lamp aan of het gordijn open.') + ' Dan herkent de app de plek straks beter.', knop('camopnieuw', 'Nieuwe foto') + knop('camtoch', 'Toch gebruiken', 'wit')); }
  dichtCam(); naFoto(f);
}
$('foto').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f), im = new Image();
  im.onload = () => { const r = vierkant(im, im.naturalWidth, im.naturalHeight); URL.revokeObjectURL(u); lever(r); };
  im.onerror = () => { URL.revokeObjectURL(u); dichtCam(); toast('Deze foto kan niet gelezen worden. Maak een nieuwe.'); }; im.src = u;
});

/* ---------- schermen ---------- */
const ZOEKERS = [['Papa', { shirt: '#2F8F5B', haar: '#5A3320' }], ['Mama', { shirt: '#8A5BD0', haar: '#A34A1C', staart: 1 }], ['Oma', { shirt: '#C2417C', haar: '#E4DFDB', staart: 1 }], ['Opa', { shirt: '#1F4E9C', haar: '#D5D0CC' }], ['', null]];
let richting = '', fout = ''; const gezien = [];
const scherm = (h, wereld, top, mid, voet, c = '') => `<div class="s ${richting} ${richting ? 'nieuw' : ''} ${c}" style="--h:${h}"><div class="beeld">${wereld}<header class="top">${top}</header></div><div class="mid">${mid}</div>${voet ? `<footer class="voet">${voet}</footer>` : ''}</div>`;
const terugknop = a => `<button class="rond" data-a="${a}" aria-label="Terug">${I.terug}</button>`;
const knop = (a, t, c = '') => `<button class="knop ${c}" data-a="${a}">${t}</button>`;
const houd = (a, t, lang = '') => `<button class="knop wit vast ${lang && 'lang'}" data-a="${a}" data-vast="${a}"><span>${t}<small>Houd ${lang}vast</small></span></button>`;
const leesknop = (a, c = '') => kanPraten ? `<button class="lees ${c}" data-a="${a}">${I.luid}Lees voor</button>` : '';
// De figuur bovenaan: hoe hij kijkt hangt af van wat er gebeurt.
const figuur = (t, stand = '', groot = 0) => `<button class="figuur ${stand} ${groot ? 'groot' : ''} ${groot === 'groot kind' ? 'kind' : ''}" data-a="hoi" aria-label="${T.figuur[t.thema][0]}">${figuurSvg(t.thema)}</button>`;
const KLEUR = ['#C02A17', '#1F4E9C', '#2C6E2F', '#8A3FA8', '#A34A00', '#0B6480', '#A32C78', '#4A2BB0'];
// Elke plek heeft drie rollen: 0 raadsel, 1 foto, 2 voordoen. Vanaf vijf kinderen schuift de beurt drie op, zodat ook het zevende kind iets doet.
const beurtVan = (t, i, rol) => { const n = t.kids.length + 1; return ((n > 4 ? i * 3 + (n % 3 ? 0 : Math.floor(i * 3 / n)) : i) + rol) % n; };
const wie = (t, i, rol = 0) => { const j = beurtVan(t, i, rol); return { n: [t.naam].concat(t.kids)[j], c: KLEUR[j % 8] }; };
const chip = (w, tekst, pic) => `<span class="beurt"><i style="background:${w.c}">${esc([...w.n][0].toUpperCase())}</i><span><b>${esc(w.n)}</b> ${pic ? `<span class="vh">${tekst}</span>` : tekst}</span>${pic || ''}</span>`;
// Zijn de kinderen niet even oud, dan staat er per kind een leeftijd in lfts (op volgorde van de namen). Wie het raadsel doet, bepaalt het niveau. lft is altijd de jongste.
const niv = (t, i) => { const l = t.lfts, n = t.kids.length + 1; return i == null || !l || l.length !== n || n < 2 ? t.lft : l[beurtVan(t, i, 0)]; };
const kleuter = (t, i) => niv(t, i) === '4-5';
const SMILEY = ['Niet leuk', 'Gewoon', 'Heel leuk'];
const smiley = i => `<svg viewBox="0 0 60 60" fill="none" stroke="#231815" stroke-width="4" stroke-linecap="round" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="${['#A9D3F5', '#FFE08A', '#FFC629'][i]}"/><path d="M21 23V26M39 23V26" stroke-width="5"/><path d="${['M19 42Q30 32 41 42', 'M20 39H40', 'M17 35Q30 52 43 35'][i]}"/></svg>`;
const rijSter = (n, m = 3) => `<div class="sterren" role="img" aria-label="${n} van ${m} sterren">${Array.from({ length: m }, (_, i) => `<span class="plop">${ster(i < n)}</span>`).join('')}</div>`;
const datum = d => new Date(d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
const titel = r => r > .85 ? 'Meesterspeurders' : r > .55 ? 'Scherpe speurneuzen' : 'Dappere schatzoekers';
const som = g => g.sterren.reduce((a, b) => a + (b || 0), g.bonus || 0); // met de bonussterren uit de spelletjes

// Loopt deze speurtocht al? Dan is verder spelen de grote knop.
// Kan een lopend spel door na Wijzigen? Ja, als de leeftijd en alles wat al gespeeld is hetzelfde blijven.
const spelPast = (o, n) => { const g = st.spel; return o.lft === n.lft && String(o.lfts || '') === String(n.lfts || '') && (o.plekken.join() === n.plekken.join() || n.plekken.length > g.i + 1 && o.plekken.length > g.i + 1 && o.plekken.slice(0, g.i + 1).join() === n.plekken.slice(0, g.i + 1).join()); };
const bezigMet = t => { const g = st.spel; return !!g && !g.eind && g.id !== 'voorbeeld' && (!t || g.id === t.id) && !!tocht(g.id) && (g.i > 0 || g.sterren.length > 0); };
const startknop = t => bezigMet(t) ? knop('hervat', I.speel + 'Verder spelen') + knop('naargeef', 'Opnieuw beginnen', 'wit') : knop('naargeef', 'Start de speurtocht');
const speelTop = (t, g) => `<button class="pad" data-a="kaartkijk" aria-label="Bekijk de schatkaart. Raadsel ${g.i + 1} van ${t.plekken.length}">${I.kaart}${t.plekken.map((x, j) => `<i class="${j < g.i ? 'ja' : j === g.i ? 'nu' : ''}"></i>`).join('')}</button><div class="punt" aria-label="${som(g)} sterren">${ster()}${som(g)}</div><button class="rond" data-a="pauze" aria-label="Pauze of stoppen">${I.pauze}</button>`;

const schuif = (a, t, aan) => `<button class="balk" data-a="${a}" role="switch" aria-checked="${aan}">${t}<b class="schuif ${aan ? 'aan' : ''}"></b></button>`;
// Stem, geluidjes en muziek in één keer uit, en daaronder de muziek apart. Staat in de pauze en bij Instellingen.
const muziekBalk = () => `${schuif('geenstem', `<span class="mini luid">${I.luid}</span>Al het geluid`, st.geluid)}<div role="group" aria-labelledby="muz" ${st.geluid ? '' : 'class="dof" inert'}><span class="label" id="muz">Muziek en geluidjes</span><div class="drieknop">${['Uit', 'Zacht', 'Gewoon'].map((x, i) => `<button data-a="muziekstand" data-id="${x.toLowerCase()}" aria-pressed="${!!st.geluid && muziekStand() === i}">${x}</button>`).join('')}</div><p class="stil onder">Speelt ook als je telefoon op stil staat.</p></div>`;
const grootBalk = () => `<button class="balk" data-a="groot" role="switch" aria-checked="${!!st.groot}">Grote letters<b class="schuif ${st.groot ? 'aan' : ''}"></b></button>`;

const stemkaart = (w, n) => { const kan = w === 'vrouw' || MAN_KLAAR, aan = st.geluid && (MAN_KLAAR ? st.stem || 'vrouw' : 'vrouw') === w; return `<div class="stemkaart ${aan ? 'aan' : ''}"><button class="rond" data-a="proefstem" data-w="${w}" aria-label="Luister naar de ${n.toLowerCase()}">${I.luid}</button><span><b>${n}</b><small>${kan ? 'Leest alles voor' : 'Je kunt al luisteren. Kiezen kan zodra alles is ingesproken.'}</small></span>${kan ? `<button class="kies" data-a="kiesstem" data-w="${w}" aria-pressed="${aan}">${aan ? I.vink : 'Kies'}</button>` : ''}</div>`; };

/* ---------- drie vaste plekken onderin: spelen, kinderhoek en ouders ---------- */
const TABS = [['begin', 'Spelen', '<path d="M3 11V9.500Q3 5 7.500 5h9Q21 5 21 9.500V11Z" fill="#E8412A"/><path d="M3 11h18v8.500H3z" fill="#fff"/><path d="M10 9.200h4v5h-4z" fill="#FFC629"/>'],
  ['hoek', 'Kinderhoek', '<path d="M12 2.600l2.900 6 6.500.9-4.700 4.600 1.100 6.500L12 17.500l-5.800 3.100 1.100-6.500L2.600 9.500l6.500-.9z" fill="#FFC629"/>'],
  ['ouders', 'Ouders', '<path d="M2.500 21v-1.500q0-5.500 6-5.500t6 5.500V21z" fill="#5BB8F0"/><circle cx="8.500" cy="7.500" r="4.200" fill="#F2C29B"/><path d="M14.500 21v-.5q0-4 3.700-4t3.700 4v.5z" fill="#E8412A"/><circle cx="18.200" cy="12.800" r="2.900" fill="#F2C29B"/>']];
const tabs = nu => `<nav class="tabs" aria-label="Menu">${TABS.map(([id, n, i]) => `<button data-a="tab" data-id="${id}" ${id === nu ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" stroke="#231815" stroke-width="1.700" stroke-linejoin="round" aria-hidden="true">${i}</svg>${n}</button>`).join('')}</nav>`;
const huisje = () => Film.huis([], 0).replace('xMidYMax slice', 'xMidYMax meet');
const blok = (id, plaatje, kop, tekst, x = '') => `<button class="oblok" data-a="${id}" ${x}><span>${plaatje}</span><span><b>${kop}</b><small>${tekst}</small></span>${I.verder}</button>`;
// Ligt de schat er al? 0 = nog verstoppen. Speurtochten uit een oudere versie hebben dit nog niet: dan telt of hij al gespeeld is.
const schatLigt = t => t.ligt === undefined ? !t.album : !!t.ligt;
const groep = t => !t.kids.length ? t.naam : t.kids.length === 1 ? `${t.naam} en ${t.kids[0]}` : `${t.naam} en ${t.kids.length} anderen`;
const namenVan = m => [m.naam.trim()].concat(m.kids).filter(Boolean);
const LFT = { '4-5': '4 en 5 jaar', '6-7': '6 en 7 jaar', '8-10': '8 tot en met 10 jaar' };
// Een speurtocht maken: per scherm één vraag. Wat je kiest, brengt je meteen naar de volgende.
const stappen = m => ['wie', 'oud'].concat(heeftTuin() ? 'waar' : [], heeftTuin() && m.buiten ? 'tuin' : [], m.vastThema ? [] : 'thema', 'route');
const vulRoute = m => { if (m.plekken.length < 3) m.plekken = snelleRoute(m.niet, m.buiten, m.kids.length > 3 ? 5 : 4); };
function volgendeStap() { const m = st.maak; if (m.id) st.stap = 'overzicht'; else { const l = stappen(m); st.stap = l[l.indexOf(st.stap) + 1] || 'route'; if (st.stap === 'route') vulRoute(m); } ga('maak'); }

const S = {
  // Eén vraag: spelen of maken? De rest zit onder Kinderhoek en Ouders.
  begin() {
    const s = st.spel && tocht(st.spel.id), l = levend(st.tochten).filter(t => t !== s), half = klad() && !klad().weg && !klad().om ? klad() : null, kwijt = !l.length && !s && st.tochten.length, leeg0 = !l.length && !s && !half;
    const kaart = t => `<button class="tkaart" data-a="open" data-id="${esc(t.id)}" style="--z:${thema(t.thema).zacht}"><i>${thema(t.thema).icon}</i><span><b>${esc(groep(t))}</b><small>${!compleet(t) ? 'De foto’s zijn nog niet klaar' : schatLigt(t) ? thema(t.thema).label + ', klaar om te spelen' : t.album ? 'Al gespeeld. Nog een keer?' : 'Verstop de schat nog'}</small></span><u class="${compleet(t) && schatLigt(t) ? 'speel' : ''}">${!compleet(t) ? I.camera : schatLigt(t) ? I.speel : I.kist}</u></button>`;
    return scherm(leeg0 ? '52%' : '32%', huisje(), nootknop().replace('class="rond', 'style="margin-left:auto" class="rond'), leeg0
      ? `<h1>Een speurtocht door je eigen huis</h1><p class="zeg">Jij maakt vier foto’s en verstopt iets leuks. De kinderen zoeken het met raadsels en opdrachten.</p>`
      : `<h1>${s && !st.spel.eind ? 'Verder spelen?' : l.length + !!s > 1 ? 'Welke speurtocht?' : 'Klaar om te spelen?'}</h1><div class="tlijst">${s ? `<button class="tkaart loopt" data-a="hervat"><i>${figuurSvg(s.thema, 'blij')}</i><span><b>Verder met ${esc(groep(s))}</b><small>${st.spel.eind ? 'De schat is gevonden' : `Raadsel ${Math.min(st.spel.i + 1, s.plekken.length)} van ${s.plekken.length}`}</small></span><u class="speel">${I.speel}</u></button>` : ''}${half ? `<button class="tkaart" data-a="nieuw" style="--z:var(--vlak)"><i>${thema(half.thema).icon}</i><span><b>${esc(half.naam)}</b><small>Nog niet af. Ga verder.</small></span><u>${I.potlood}</u></button>` : ''}${l.map(kaart).join('')}</div>`,
      `${bewaard ? '' : '<p class="fout">Deze browser bewaart niets. Je speurtocht verdwijnt als je de app sluit.</p>'}${knop(half ? 'nieuwleeg' : 'nieuw', leeg0 ? 'Maak een speurtocht' + I.pijl : I.plus + 'Nieuwe speurtocht', s && !st.spel.eind ? 'wit' : '')}${leeg0 ? kwijt ? `<button class="link" data-a="beheer">Haal een weggegooide speurtocht terug</button>` : '<button class="link" data-a="open" data-id="voorbeeld">Probeer eerst een voorbeeld</button>' : ''}${tabs('begin')}`, 'start1' + (leeg0 ? ' leeg0' : ''));
  },
  // Het huis van de kinderen: elke kamer opent iets.
  hoek() {
    const H = Film.Thuis, heb = TH.map(x => x.id).filter(x => (st.stickers || {})[x]), al = levend(st.albums), model = st.model || 'onderwater', kunst = (st.kunst || {})[model];
    const kamer = (a, muur, vloer, naam, uitleg, beeldje, tel = 0) => `<button class="kamer" data-a="${a}" style="--m:${muur};--v:${vloer}" aria-label="${naam}: ${uitleg}">${beeldje}<b>${naam}</b>${tel ? `<i class="tel">${tel}</i>` : ''}</button>`;
    return `<div class="s thuis hoek ${richting}">${H.lucht()}<div class="woning">${H.gras()}
      <div class="huisje"><div class="nok">${H.dak()}<button class="raam" data-a="raam" aria-label="Zolderraam. Wie zit erachter?">${H.raampje(gezien.length)}</button></div>
      <div class="kamers vier">${kamer('stickers', '#FFD9DE', '#E9A0AB', 'Stickers', `stickerboek, ${heb.length} van ${TH.length}`, H.kamers.stickers(heb), heb.length)}${kamer('atelier', '#CDE9A9', '#8AC26F', 'Kleuren', 'kleuren en verkleden', H.kamers.kleuren(kunst && tekenModel(model, kunst)))}${kamer('schatkamer', '#D9C4F5', '#9B7FD0', 'Schatkamer', al.length ? `${al.length} ${al.length === 1 ? 'album' : 'albums'}` : 'nog leeg', H.kamers.schatkamer(al.slice(0, 3).map(x => x.thema)), al.length)}${kamer('omdraaien', '#FFD2A8', '#E08F4F', 'Draai het om', 'jij verstopt, papa of mama zoekt', H.kamers.verstop())}</div></div>
      <div class="tuin">${H.fiets()}${H.tuin(heb)}${H.boom()}</div></div>
      <header class="top">${nootknop().replace('class="rond', 'style="margin-left:auto" class="rond')}</header>
      <div class="paneel"><h1 class="vh">Kinderhoek</h1>${tabs('hoek')}</div></div>`;
  },
  maak() {
    const m = st.maak, om = m.om, s = st.stap, l = stappen(m), j = l.indexOf(s === 'plekken' ? 'route' : s), n = m.plekken.length, wie = esc(m.naam.trim()), h = thema(m.thema);
    const top = terugknop('maakterug') + (m.id ? '' : `<div class="stap" role="img" aria-label="Stap ${j + 1} van ${l.length}">${l.map((x, i) => `<i class="${i <= j ? 'ja' : ''}"></i>`).join('')}</div>`), gids = top + `<span class="figuur breedfig smalfig" aria-hidden="true">${figuurSvg('detective', 'blij')}</span>`, lucht = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="-60" y="-300" width="520" height="700" fill="#5BB8F0"/>${[[40, 150, 1], [300, 130, .8]].map(q => `<path transform="translate(${q[0]} ${q[1]}) scale(${q[2]})" d="M0 20Q-2 6 12 7Q18 -6 32 1Q46 -4 48 9Q62 8 60 20Z" fill="#fff"/>`).join('')}<path d="M-60 244Q70 224 200 238T460 230V300H-60Z" fill="#6DB85C"/></svg>`;
    const f = fout ? `<p class="fout schud" role="alert">${fout}</p>` : '', verder = f + knop('maakverder', m.id ? 'Klaar' : 'Verder'), vraag = (kop, mid, voet = '') => scherm('23%', lucht, gids, `<h1>${kop}</h1>${mid}`, voet || f, 'vraagv');
    if (s === 'overzicht') return scherm('23%', h.wereld(0), top + `<span class="figuur breedfig smalfig" aria-hidden="true">${figuurSvg(m.thema, 'blij')}</span>`, `<h1>Wat wil je wijzigen?</h1><div class="oblokken">${[['wie', figuurSvg('detective', 'blij'), 'Wie er zoekt', esc(D.list(namenVan(m)))], ['oud', P.placeIcon('speelgoedkist'), om ? 'Hoe moeilijk' : 'De leeftijd', m.lfts ? 'Ieder kind een eigen leeftijd' : LFT[m.lft]], ['thema', h.icon, 'Het avontuur', h.label], ['plekken', icoon(m.plekken[0]), 'De plekken', m.plekken.map(p => lab(esc(naam(p)))).join(', ')]].map(r => blok('naarstap', r[1], r[2], r[3], `data-id="${r[0]}"`)).join('')}</div>`,
      (vind(m.id) && n > 2 && schatNu(vind(m.id)) !== schatNu(m) ? `<p class="letop">${I.kist}<span>De schat verhuist naar ${esc(de(schatNu(m)))}.</span></p>` : '') + knop('maakklaar', 'Opslaan'), 'vraagv');
    if (s === 'wie') return om ? vraag('Wie moet er zoeken?', `<p class="zeg">Jij verstopt de schat. Kies wie hem gaat zoeken.</p><div class="zoekers">${ZOEKERS.map(z => `<button data-a="zoeker" data-id="${z[0]}" aria-pressed="${z[0] ? !m.anders && m.naam === z[0] : !!m.anders}"><svg viewBox="-34 -106 68 74" fill="none" stroke="#231815" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${z[1] ? Film.pop(z[1]) : '<path d="M-10 -84Q-8 -98 4 -97Q16 -94 11 -82Q8 -76 0 -72V-64M0 -52V-51" stroke-width="9"/>'}</svg>${z[0] || 'Iemand anders'}</button>`).join('')}</div>${m.anders ? `<div><label for="naam">Hoe heet die?</label><input type="text" id="naam" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="next" placeholder="Naam" value="${esc(m.naam)}"></div>` : ''}`, m.anders ? verder : '')
      : vraag('Wie gaat er zoeken?', `<div><label for="naam" class="vh">Naam van het kind</label><input type="text" id="naam" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="next" placeholder="Voornaam" value="${esc(m.naam)}"></div>
      ${m.kids.length || m.nog ? `<div><label for="kid">Wie zoeken er mee?</label><form class="rij" data-f="kid"><input type="text" id="kid" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="send" placeholder="Nog een naam"><button class="knop wit">Erbij</button></form><div class="chips">${m.kids.map((k, i) => `<button data-a="kidweg" data-i="${i}" aria-label="${esc(k)} weghalen">${esc(k)} ×</button>`).join('')}</div></div>` : `<button class="knop wit klein1" data-a="nogkind">${I.plus}Nog een kind</button>`}`, verder);
    if (s === 'oud') {
      const gekozen = m.id || m.oudOk, kies = om ? [['4-5', 'Makkelijk', 'Plaatjes en een kleine puzzel'], ['6-7', 'Gewoon', 'Rijmpjes, puzzels en geheimschrift'], ['8-10', 'Moeilijk', 'Lastige puzzels en een kluiscode']] : [['4-5', '4 en 5 jaar', 'Plaatjes, en de stem leest voor'], ['6-7', '6 en 7 jaar', 'Rijmpjes, puzzels en geheimschrift'], ['8-10', '8 tot en met 10 jaar', 'Lastige puzzels en een kluiscode']];
      return vraag(om ? 'Hoe moeilijk mag het zijn?' : m.kids.length ? 'Hoe oud zijn ze?' : `Hoe oud is ${wie}?`, m.lfts ? namenVan(m).map((k, i) => `<div class="perkind" role="group" aria-label="${esc(k)}"><b>${esc(k)}</b><div class="drieknop">${[['4-5', '4 en 5'], ['6-7', '6 en 7'], ['8-10', '8 t/m 10']].map(a => `<button data-a="lftk" data-i="${i}" data-id="${a[0]}" aria-pressed="${m.lfts[i] === a[0]}">${a[1]}</button>`).join('')}</div></div>`).join('') + '<button class="link" data-a="nietgelijk">Toch allemaal even oud</button>'
        : `<div class="keus groot1">${kies.map(a => `<button data-a="lft" data-id="${a[0]}" aria-pressed="${!!gekozen && m.lft === a[0]}"><b>${a[1]}</b><small>${a[2]}</small></button>`).join('')}</div>${m.kids.length ? '<button class="link" data-a="nietgelijk">Ze zijn niet even oud</button>' : ''}`, m.lfts ? verder : '');
    }
    if (s === 'waar') return vraag('Waar spelen jullie?', `<div class="waar2">${[['', 'bank', 'Binnen', 'Koelkast, bank, bed'], ['1', 'boom', 'In de tuin', 'Boom, schuur, zandbak']].map(a => `<button data-a="speelplek" data-id="${a[0]}"><i>${P.placeIcon(a[1])}</i><b>${a[2]}</b><small>${a[3]}</small></button>`).join('')}</div>`);
    if (s === 'tuin') { const k = m.tuinL || [], q = k.length; return vraag('Wat staat er in jullie tuin?', `<p class="zeg">Tik alles aan wat je hebt. Kies niets bij een vijver, de barbecue of de straat.</p><div class="tegels">${D.PLACES.filter(p => p.room === 'buiten').map(p => `<button class="tegel" data-a="tuinplek" data-id="${p.id}" aria-pressed="${k.includes(p.id)}">${icoon(p.id)}<span>${lab(p.label)}</span>${k.includes(p.id) ? `<span class="tik">${I.vink}</span>` : ''}</button>`).join('')}</div>`, knop('maakverder', q < 3 ? `Kies er nog ${3 - q}` : 'Verder')); }
    if (s === 'thema') return vraag('Kies een avontuur', `<div class="themas">${TH.map(t => `<button class="thema" style="--z:${t.zacht}" data-a="thema" data-id="${t.id}" aria-pressed="${!!m.id && m.thema === t.id}"><i>${t.icon}</i>${lab(t.label)}</button>`).join('')}</div>`);
    if (s === 'route') return scherm('27%', h.wereld(0), top + figuur(m, 'zwaai', 1), `<h1>Dit wordt de route</h1><p class="zeg">Heb je een plek niet? Tik erop en kies een andere.</p><ol class="routel">${m.plekken.map((p, i) => `<li><button class="${i === n - 1 ? 'eind' : ''}" data-a="ruil" data-i="${i}" aria-label="${esc(naam(p))}${i === n - 1 ? ', hier leg je de schat' : ''}. Andere plek kiezen"><i>${i === n - 1 ? I.kist : i + 1}</i>${icoon(p)}<span><b>${lab(esc(naam(p)))}</b>${i === n - 1 ? '<small>Hier leg je de schat</small>' : ''}</span>${I.wissel1}</button></li>`).join('')}</ol><div class="rij">${knop('routeanders', 'Andere plekken', 'wit groei')}${knop('zelfkiezen', 'Zelf kiezen', 'wit groei')}</div>`, f + knop('routeklaar', I.camera + 'Foto’s maken'), 'vraagv');
    const R = [['keuken', 'Keuken'], ['woonkamer', 'Woonkamer'], ['gang', 'Gang'], ['badkamer', 'Badkamer en was'], ['boven', 'Slaapkamer']]; if (heeftTuin()) R[m.buiten ? 'unshift' : 'push'](['buiten', 'In de tuin']);
    const tegel = (id, l) => { const i = m.plekken.indexOf(id); return `<button class="tegel" data-a="plek" data-id="${esc(id)}" aria-pressed="${i >= 0}">${icoon(id)}<span>${l}</span>${i >= 0 ? i === n - 1 && n > 2 ? `<span class="tik schatje" aria-label="hier ligt de schat">${I.kist}</span>` : `<span class="tik" aria-label="nummer ${i + 1}">${i + 1}</span>` : ''}</button>`; };
    return vraag('Kies de plekken', `<p class="zeg">Tik er 3 tot 8 aan, op volgorde. Bij de laatste ligt de schat.</p>
      ${R.map(r => `<section><h2>${r[1]}</h2><div class="tegels">${PLEKKEN().filter(p => p.room === r[0]).map(p => tegel(p.id, lab(p.label))).join('')}</div></section>`).join('')}
      <section><h2>Staat hij er niet bij?</h2><form class="rij" data-f="eigen" style="margin-top:10px"><input type="text" id="eigen" maxlength="16" aria-label="Naam van je eigen plek" autocomplete="off" enterkeyhint="send" placeholder="Bijvoorbeeld piano"><button class="knop wit">Erbij</button></form>${m.plekken.some(eigen) ? `<div class="tegels">${m.plekken.filter(eigen).map(p => tegel(p, esc(naam(p)))).join('')}</div>` : ''}</section>`,
      f + knop('plekkenklaar', n < 3 ? `Kies er nog ${3 - n}` : `Klaar met ${n} plekken`));
  },
  tocht() {
    const t = tocht(st.id), h = thema(t.thema), ok = compleet(t);
    // Een kind dat zijn eigen tocht opent, mag de geheime plekken niet meteen zien.
    const half = !ok, nog = t.plekken.filter(p => !foto.has(refK(t, p))).length;
    if (half && zicht !== t.id) return scherm('44%', h.wereld(0), terugknop('naarbegin') + figuur(t, 'zwaai', 1), `<h1>De speur&shy;tocht van ${esc(groep(t))}</h1><p class="zeg">${t.klaar && nog === t.plekken.length ? `De foto’s staan niet meer op ${HIER}. Dat kan gebeuren als het geheugen vol raakt. Maak ze opnieuw, de route is er nog.` : `Nog niet klaar. ${nog === 1 ? 'Er mist nog 1 foto.' : `Er missen nog ${nog} foto’s.`} Vraag een ouder om verder te gaan.`}</p>`, houd('kijken', nog === t.plekken.length ? 'Foto’s maken' : 'Foto’s afmaken', 'lang '), 'mdn');
    if (ok && opgebruikt() && !bezigMet(t)) return scherm('44%', h.wereld(0), terugknop('naarbegin') + figuur(t, 'zwaai', 1), `<h1>De speur&shy;tocht van ${esc(groep(t))}</h1><p class="zeg">${t.album ? 'De schat is gevonden. Nog een keer zoeken? Vraag het aan papa of mama.' : 'Vraag papa of mama om verder te gaan.'}</p>`, t.album ? knop('album', 'Bekijk het album') + knop('naarkoop', 'Voor ouders', 'wit') : knop('naarkoop', 'Voor ouders'), 'mdn');
    if (ok && zicht !== t.id && !bezigMet(t) && !schatLigt(t)) return scherm('44%', h.wereld(0), terugknop('naarbegin') + figuur(t, 'zwaai', 1), `<h1>${t.album ? 'Nog een keer zoeken?' : 'De schat ligt nog niet klaar'}</h1><p class="zeg">${t.album ? 'De schat is al gevonden. Vraag een ouder om hem opnieuw te verstoppen.' : 'Vraag een ouder om de schat te verstoppen.'}</p>`, houd('kijken', 'De schat verstoppen', 'lang '), 'mdn');
    if (ok && zicht !== t.id) return scherm(bezigMet(t) ? '32%' : '44%', h.wereld(0), terugknop('naarbegin') + figuur(t, 'zwaai', 1), `<h1>De speur&shy;tocht van ${esc(groep(t))}</h1><p class="zeg">${t.opnieuw ? 'De route is nieuw. Vraag een ouder om de schat opnieuw te verstoppen.' : 'Alles staat klaar. De plekken zijn nog geheim!'}</p><button class="balk vast lang" data-a="kijken" data-vast="kijken">${I.slot}<span>Voor ouders: houd vast<small>Foto’s, schatplek en opties</small></span></button>`, startknop(t), 'mdn');
    const n = t.plekken.length, schat = schatNu(t), strip = `<div class="strip">${t.plekken.map((p, i) => { const f = foto.get(refK(t, p)); return f ? `<button data-a="reffoto" data-i="${i}" style="${bg(f.url)}" aria-label="Foto ${i + 1}, ${esc(naam(p))}. Opnieuw maken"><span>${I.vink}</span></button>` : `<i class="${p === t.plekken.find(q => !foto.has(refK(t, q))) ? 'nu' : ''}">${i + 1}</i>`; }).join('')}</div>`;
    if (!ok) { // één foto per keer
      const i = t.plekken.findIndex(p => !foto.has(refK(t, p))), p = t.plekken[i];
      return scherm('23%', h.wereld(1.1), terugknop(nog === n && !t.klaar ? 'terugroute' : 'naarbegin'), `<h1>Foto ${n - nog + 1} van ${n}</h1>${t.klaar && nog === n ? `<p class="stil">De foto’s staan niet meer op ${HIER}. Dat kan gebeuren als het geheugen vol raakt. De route is er nog.</p>` : nog === n && isIOS && !alsApp && !ingebed ? `<button class="balk" data-a="installeer"><span>Zet de app eerst op je beginscherm<small>Dan blijven je foto’s goed bewaard.</small></span>${I.verder}</button>` : ''}
      <div class="fotoplek"><div class="vak leeg">${icoon(p)}</div><p><b>Loop naar ${esc(de(p))}</b>${nog === n ? 'Maak de foto op de hoogte van de kinderen.' : i === n - 1 ? 'Hier ligt straks de schat.' : 'Zet hem goed in beeld.'}</p></div>${strip}`,
        knop('volgendefoto', I.camera + 'Maak de foto') + '<button class="link" data-a="geenplek">Deze plek hebben we niet</button>', 'mdn');
    }
    const kist = foto.get(refK(t, schat));
    return scherm('23%', h.wereld(1.1), terugknop('naarbegin'), `<h1>Leg nu de schat neer</h1>${t.verhuisd ? `<p class="letop" role="status">${I.kist}<span><b>De schat is verhuisd naar ${esc(de(schat))}.</b></span></p>` : ''}
      <div class="fotoplek"><div class="vak" style="${kist ? bg(kist.url) : ''}"><span class="tik schatje">${I.kist}</span></div><p><b>Verstop hem bij ${esc(de(schat))}</b>${buitenPlek(schat) ? 'Doe hem in een dicht zakje.' : 'Zo dat je hem niet meteen ziet.'} Geef dan de telefoon aan ${t.om ? esc(t.naam) : t.kids.length ? 'de kinderen' : esc(t.naam)}.</p></div><button class="link" data-a="schatidee">Wat kun je verstoppen?</button>`,
      (bezigMet(t) ? startknop(t) : knop('naargeef', 'De schat ligt klaar')) + '<button class="link" data-a="opties">Meer opties</button>', 'mdn');
  },
  // Alle plekken van een speurtocht, voor een nieuwe foto of een andere plek. Alleen voor ouders.
  plekken() {
    const t = tocht(st.id);
    return scherm('18%', thema(t.thema).wereld(0), terugknop('naartocht'), `<h1>Foto’s en plekken</h1><p class="zeg">Tik op een plek voor een nieuwe foto of een andere plek. Bij het kistje ligt de schat.</p><div class="plekken">${t.plekken.map((p, i) => { const f = foto.get(refK(t, p)); return `<button class="plek" data-a="reffoto" data-i="${i}" aria-label="${esc(naam(p))}${i === t.plekken.length - 1 ? ', hier ligt de schat' : ''}. ${f ? 'Nieuwe foto of andere plek' : 'Foto maken of andere plek'}"><div class="vak ${f ? '' : 'leeg'}" ${f ? `style="${bg(f.url)}"` : ''}>${f ? '' : icoon(p)}${i === t.plekken.length - 1 ? `<span class="tik schatje">${I.kist}</span>` : `<span class="tik">${f ? I.vink : i + 1}</span>`}</div>${lab(esc(naam(p)))}</button>`; }).join('')}</div>`, knop('naartocht', 'Klaar'));
  },
  geef() {
    const t = tocht(st.id);
    return scherm('44%', thema(t.thema).wereld(0), terugknop('naartocht') + figuur(t, 'zwaai', 1), `<h1>${t.kids.length ? 'Zijn jullie er klaar voor?' : esc(t.naam) + ', ben je er klaar voor?'}</h1>${kleuter(t) && st.geluid && kanPraten && isEr(beginId(t)) ? '' : `<p class="leeskaart gewoon">${isEr(t.thema + '-begin') && /begin$/.test(beginId(t)) ? T.begin[t.thema] : T.figuur[t.thema][1]}</p>`}${isEr(beginId(t)) ? leesknop('leesbegin', kleuter(t) ? 'reus' : '') : ''}${t === VB ? '<p class="stil">In dit voorbeeld is elke foto goed.</p>' : ''}`, knop('start', 'We gaan zoeken'), 'mdn');
  },
  spel() {
    const g = st.spel, t = tocht(g.id), i = g.i, n = t.plekken.length, id = t.plekken[i], h = thema(t.thema), laatst = i === n - 1, kl = kleuter(t, i), samen = t.kids.length > 0;
    const stand = { kijkt: 'denkt', mis: 'denkt', naast: 'denkt', goed: 'blij' }[g.fase] || (g.op ? 'blij' : ''), kc = 'mdn' + (kl && st.geluid ? ' kl' : '');
    const top = speelTop(t, g) + figuur(t, stand, kl ? 'groot kind' : 0), hg = `calc(var(--t) + ${kl ? 216 : 168}px)`, w = h.wereld(0);
    const kf = foto.get(kidK(t, i)), pol = x => `<div class="polaroid scheef ${richting && x ? '' : 'plop'}"><div ${kf ? `style="${bg(kf.url)}"` : ''}>${x || (kf ? '' : icoon(id))}</div></div>`;
    if (g.fase === 'kijkt') return scherm(hg, w, top, `${pol('<span class="streep"></span>')}<h1>Even goed kijken</h1>`, '', kc);
    if (g.fase === 'mis') return scherm(hg, w, top, `${pol()}<h1>${kl ? 'Nog een keer!' : 'Hmm, ik zie het nog niet'}</h1>${g.raad ? `<p class="raad">${g.raad === 'donker' ? I.lamp + (buitenPlek(id) ? 'Het is hier donker. Ga zo staan dat er licht op valt.' : 'Het is hier donker. Doe een lamp aan.') : I.camera + 'De foto is bewogen. Houd de telefoon stil.'}</p>` : `<p class="zeg">${g.mis > 1 ? 'Misschien is het licht nu anders.' : 'Doe een stap naar achter. Maak dan een nieuwe foto.'}</p>`}`, g.mis > 1 ? knop('vergelijk', 'Leg de foto’s naast elkaar') + `<div class="rij">${knop('raadsel', 'Raadsel', 'wit')}${knop('kiek', I.camera + 'Nieuwe foto', 'groei wit')}</div>` : `<div class="rij">${knop('raadsel', 'Raadsel', 'wit')}${knop('kiek', I.camera + 'Nieuwe foto', 'groei')}</div>`, kc);
    if (g.fase === 'naast' && kl) return scherm(hg, w, top, `<h1>Is dit de plek?</h1><div class="naast"><figure><div style="${kf ? bg(kf.url) : ''}"></div>Jouw foto</figure><figure><div style="${bg(beeld(t, id))}"></div>De goede plek</figure></div>`, knop('tochgoed', I.vink + 'Ja!', 'reuze') + knop('kiek', I.camera + 'Nieuwe foto', 'wit'), kc);
    if (g.fase === 'naast') return scherm(hg, w, top, `<h1>Is dit dezelfde plek?</h1><div class="naast"><figure><div style="${kf ? bg(kf.url) : ''}"></div>Jullie foto</figure><figure><div style="${bg(beeld(t, id))}"></div>De goede plek</figure></div>`, knop('tochgoed', 'Ja, dit is het') + knop('raadsel', 'Nee, zoek verder', 'wit'), 'mdn');
    if (g.fase === 'goed') {
      const s = g.sterren[i] || 0, o = T.opdracht[t.thema][taakIx(t, i)];
      if (kl && !laatst) return scherm('calc(var(--t) + 142px)', w, speelTop(t, g), `<div class="dansvak"><div class="danser d${taakIx(t, i) % 3}">${figuurSvg(t.thema)}</div><b class="aftel" hidden></b></div><h1>${g.gedaan ? 'Goed gedaan!' : 'Gevonden!'}</h1>${samen ? chip(wie(t, i, 2), 'doet het voor') : ''}<div class="zeg leeskaart taak">${I.spring}<span>${o}</span></div>`, g.gedaan ? knop('volgende', 'Verder', 'reuze') : `<div class="rij">${isEr(taakNr(t, i)) ? `<button class="bol" data-a="leesopdracht" aria-label="Zeg het nog een keer">${I.luid}</button>` : ''}<button class="knop reuze groei" data-a="doemee">Doe mee!</button></div>`, 'mdn kd');
      return scherm(hg, w, top, `${pol()}${s ? rijSter(s) : ''}<h1>${laatst ? 'Hier is het!' : 'Gevonden!'}</h1>${laatst ? '' : cijferHtml(t, i)}${laatst || !samen ? '' : chip(wie(t, i, 2), 'doet het voor')}${laatst ? '<p class="zeg">Ekkie is vlakbij. Maar de kist zit op slot!</p>' : `<div class="leeskaart taak">${kanPraten && isEr(taakNr(t, i)) ? `<button class="rond" data-a="leesopdracht" aria-label="Lees voor">${I.luid}</button>` : I.spring}<span>${o}</span></div>`}`, knop('volgende', (laatst ? 'Kraak het slot' : kl ? 'Verder' : 'Gedaan!') + (laatst ? '' : I.pijl)), kc);
    }
    const q = puzzel(t, i), beurten = samen ? `<div class="beurten">${g.op ? '' : chip(wie(t, i), kl ? 'speelt' : q.soort === 'rijm' ? 'leest voor' : 'lost op', kl ? I.tik : q.soort === 'rijm' ? I.boek : I.puzzel)}${kl && !g.op ? '' : chip(wie(t, i, 1), 'maakt de foto', I.camera)}</div>` : '';
    const tip = g.hint && !g.op ? `<div class="tip"><b>${g.hint > 1 ? 'Het is ' + esc(de(id)) + '!' : 'Het is een van deze drie:'}</b><div class="drie">${(g.hint > 1 ? [`<div style="grid-column:2">${icoon(id)}</div>`] : drie(t, i).map(x => `<button data-a="tipkies" data-id="${x}" aria-label="${naam(x)}">${icoon(x)}</button>`)).join('')}</div></div>` : '';
    // Kleuters: één ding tegelijk. Eerst het spelletje, daarna pas de foto. De stem vertelt de rest.
    if (kl) return scherm(hg, w, top, `<h1 class="${st.geluid ? 'vh' : ''}">${q.titel}</h1><div class="raadsel">${g.op ? `<div class="klein reus plop" style="${bg(beeld(t, id))}"></div>` : q.html(g)}${tip}</div>${beurten}`,
      g.op ? `<button class="knop reuze" data-a="kiek">${I.camera}Maak een foto</button>` : `<div class="tweeling"><button class="bol" data-a="hint" aria-label="Help mij">${I.lamp}</button>${kanPraten ? `<button class="bol" data-a="lees" aria-label="Zeg het nog een keer">${I.luid}</button>` : ''}</div>`, 'kl');
    return scherm(hg, w, top + (g.op ? '' : `<button class="puntjes" data-a="zegje" aria-label="Wat zegt ${T.figuur[t.thema][0]}?">${I.puntjes}</button>`), `${g.op ? '' : `<p class="zegt">${T.verhaal[t.thema][zinNr(t, i)]}</p>`}<div class="kt"><h1>${g.op ? 'Ren naar ' + (q.w && !eigen(id) && D.place(id).wa ? D.place(id).wa + ' ' + q.w.toLowerCase() : lab(esc(de(id)))) + '!' : q.titel}</h1>${kanPraten ? `<button class="rond" data-a="lees" aria-label="Lees voor">${I.luid}</button>` : ''}</div>
      <div class="raadsel">${q.html(g)}${tip}</div>${beurten}`,
      `<div class="rij">${g.op || g.hint > 1 ? '' : knop('hint', I.lamp + 'Hint', 'wit')}${q.soort === 'rijm' || g.op || g.hint > 1 ? knop('kiek', I.camera + 'Maak de foto', 'groei') : `<button class="knop eerst" data-a="eerst" aria-label="Los eerst de puzzel op">${I.slot}${I.camera}</button>`}</div>`, 'sp' + (niv(t, i) === '6-7' ? ' lft67' : '') + (g.zeg ? ' toonzeg' : ''));
  },
  kaart() {
    const g = st.spel, t = tocht(g.id), n = t.plekken.length;
    return `<div class="s kaartscherm ${richting} ${richting ? 'nieuw' : ''}"><div class="kaartvak">${tekenKaart(t, g, !g.gezien || g.gezien <= g.i)}</div><header class="top"><div class="punt" aria-label="${som(g)} sterren">${ster()}${som(g)}</div>${nootknop().replace('class="rond', 'style="margin-left:auto" class="rond')}<button class="rond" data-a="pauze" aria-label="Pauze of stoppen">${I.pauze}</button></header><div class="verhaal">${kleuter(t) ? `<div class="samen">${I.boek}Samen lezen</div>` : ''}<p>${Verhaal.regel(g.lijn || 0, g.i, n)}</p>${g.i && (!g.gezien || g.gezien <= g.i) ? `<p class="klein2 legtip">${I.tik}Tik op het losse stuk</p>` : ''}</div><footer class="voet">${knop('vanafkaart', g.i === 0 ? 'Achter haar aan!' : g.i === n - 1 ? 'Naar de laatste plek' : 'Zoek verder')}</footer></div>`;
  },
  schat() {
    const g = st.spel, t = tocht(g.id), n = g.tik || 0, open = n > 2, wieL = [t.naam].concat(t.kids), i = t.plekken.length - 1;
    return `<div class="s schatscherm ${open ? 'open' : ''}"><div class="schatvak"><svg viewBox="0 0 390 520" preserveAspectRatio="xMidYMid meet" fill="none" stroke="#231815" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><g class="straal" fill="#FFD968" stroke="none">${Array.from({ length: 10 }, (_, k) => `<path transform="rotate(${k * 36} 195 330)" d="M195 330L130 -900H260Z"/>`).join('')}</g><rect x="-900" y="410" width="2200" height="1400" fill="${open ? '#E5A500' : '#2B1E4A'}" stroke="none"/>${open ? `${Film.fig(t.thema, 24, 206, 104, 'huppel')}<g transform="translate(318 300) scale(-1.25 1.25)">${Verhaal.ekster('pest', 0)}</g>${Array.from({ length: 12 }, (_, k) => `<g transform="translate(195 320) rotate(${-66 + k * 12})">${Film.ster(0, 0, 1.7, 'spuit', .1 + (k * 5 % 12) * .13)}</g>`).join('')}` : ''}<g transform="translate(195 420) scale(1.9)">${Film.kist(open ? 'open' : 't' + n)}</g></svg>${open ? '' : `<button class="kisttik" data-a="tikkist" aria-label="Tik op de kist, nog ${3 - n} keer"></button>`}</div>
      <div class="verhaal" role="status"><p>${open ? `${esc(D.list(wieL))}, ${wieL.length > 1 ? 'jullie hebben' : 'je hebt'} hem!` : ['Tik 3 keer op de kist', 'Hij beweegt! Nog 2 keer', 'Nog 1 keer!'][n]}</p>${open ? `<p class="klein2 schatbij"><i style="${bg(beeld(t, t.plekken[i]))}"></i><span>Zoek nu de echte schat. Kijk bij ${esc(de(t.plekken[i]))}!</span></p>` : ''}</div>${open ? `<footer class="voet">${knop('schatgevonden', 'Gevonden!')}</footer>` : ''}</div>`;
  },
  einde() {
    const g = st.spel, t = tocht(g.id), K = Film.Thuis.kamers, h = thema(t.thema), zelf = g.sterren.reduce((a, b) => a + (b || 0), 0);
    if (!g.straks) return scherm('36%', h.wereld(0), figuur(t, 'blij', 1) + `<div class="eindekkie"><svg viewBox="-68 -78 124 86" fill="none" stroke="#231815" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${Verhaal.ekster('', 0)}</svg></div>`, `<h1>De schat is gevonden!</h1><p class="leeskaart gewoon">${Verhaal.LIJN[(g.lijn || 0) % 3].eind}</p>${g.nieuw ? `<div class="nieuwsticker n${g.niveau || 1}"><span class="plop">${figuurSvg(t.thema, 'blij')}</span><span><b>${['', 'Nieuwe sticker!', 'Zilveren sticker!', 'Gouden sticker!'][g.niveau || 1]}</b>${g.niveau > 2 ? T.figuur[t.thema][0] + ' is helemaal af.' : 'Nog ' + (3 - (g.niveau || 1)) + ' keer, dan is hij goud.'}</span></div>` : ''}<div class="totaal titel">${titel(kleuter(t) ? 1 : zelf / (t.plekken.length * 3))}</div><div class="aantal" role="img" aria-label="${som(g)} sterren verdiend">${ster()}${som(g)}</div>`, knop('straks', 'Verder'), 'mdn');
    const kaart = (a, muur, vloer, tekst, beeldje) => `<button class="kamer" data-a="${a}" style="--m:${muur};--v:${vloer}">${beeldje}<b>${tekst}</b></button>`, film = kaart('terugblik', '#FFE8A6', '#E2A566', 'Jullie film', K.film()), kleur = kaart('atelier', '#CDE9A9', '#8AC26F', 'Kleuren', K.kleuren(null));
    return scherm('20%', h.wereld(0), figuur(t, 'blij'), `<h1>${t === VB ? 'Nu in jullie eigen huis' : 'Wat gaan jullie nu doen?'}</h1>${t === VB ? '<p class="zeg">Dit was het voorbeeld. Met foto’s van je eigen huis is het pas echt leuk.</p>' : `<div class="straks">${!heeftApp() ? '' : t.om ? kaart('nuzoek', '#FFD2A8', '#E08F4F', 'Nu zoek jij', K.verstop()) : kaart('nogkeer', '#A9D3F5', '#6FA8D8', 'Nog een keer', K.proef()) + kaart('omdraaien', '#FFD2A8', '#E08F4F', 'Draai het om', K.verstop())}${film}${kleur}</div>`}
      <div class="hoe"><h2>${g.smiley != null ? 'Dank je wel!' : 'Hoe vond je het?'}</h2><div>${[0, 1, 2].map(i => `<button data-a="smiley" data-i="${i}" aria-label="${SMILEY[i]}" aria-pressed="${g.smiley === i}">${smiley(i)}</button>`).join('')}</div></div>`, t === VB && !opgebruikt() ? knop('eigen1', 'Maak een speurtocht') + '<button class="link" data-a="eindklaar">Klaar</button>' : knop('eindklaar', 'Klaar') + (t === VB ? '' : '<button class="link" data-a="aandenken">Deel jullie avontuur</button>'), 'mdn');
  },
  album() { const t = tocht(st.id); return album(t, t.album, t.datum ? `<p class="zeg">${datum(t.datum)}</p>` : '', t.datum ? 'naarkamer' : 'naartocht', 'Het album van ' + esc(t.naam)); },
  ouders() {
    const K = Film.Thuis.kamers;
    return scherm('20%', thema('dino').wereld(0), `<div class="ophoog">${figuurSvg('dino', 'blij')}</div>`, `<h1>Voor ouders</h1><div class="oblokken">${verkoop() ? blok(heeftApp() ? 'naarcode' : 'naarkoop', I.kist, heeftApp() ? 'Jullie code' : 'De hele app', heeftApp() ? 'Voor jullie andere telefoons' : 'Meer speurtochten, en ook in de tuin') : ''}${blok('uitleg', K.film(), 'Zo werkt het', 'Een filmpje van een halve minuut')}${blok('open', K.proef(), 'Speel een voorbeeld', 'Even proberen. Elke foto is goed.', 'data-id="voorbeeld"')}${blok('tips', figuurSvg('ruimte', 'blij'), 'Ideeën en tips', 'Voor de schat, een feestje en de tuin')}${blok('beheer', thema('piraten').icon, 'Jullie speurtochten', 'Wijzigen, weggooien of terughalen')}${blok('instellingen', I.tandwiel, 'Instellingen', 'Geluid, stem en grote letters')}${blok('deel', figuurSvg('voetbal', 'blij'), 'Deel de app', 'Stuur hem naar andere ouders')}</div>`, tabs('ouders'), 'oud1');
  },
  // Kopen: dit scherm ligt achter de leeftijdsvraag. Nergens anders staat een prijs of een koopknop.
  koop() {
    const op = heeftApp(), kist = `<svg viewBox="-74 -96 148 104" fill="none" stroke="#231815" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${Film.kist(op ? 'open' : '')}</svg>`, top = terugknop('naarouders') + `<div class="ophoog">${figuurSvg('piraten', 'blij')}</div>`;
    return op ? scherm('24%', thema('piraten').wereld(0), top, `<h1>De hele app is van jullie</h1><p class="zeg">Maak zoveel speurtochten als je wilt, in huis en in de tuin.</p>${st.koop ? `<div class="jullie"><p>Jullie code</p><b>${esc(st.koop.code)}</b></div><p class="zeg">Vul hem ook in op jullie andere telefoons en tablets.</p>` : ''}`, knop('nieuw', 'Maak een speurtocht') + (st.koop ? knop('kopieercode', 'Kopieer de code', 'wit') : ''), 'koops')
      : scherm('24%', thema('piraten').wereld(0), top, `<h1>${st.gratisOp ? 'Nog een speurtocht maken?' : 'De hele app'}</h1><ul class="krijg"><li>Zoveel speurtochten als je wilt</li><li>Ook buiten, met plekken in de tuin</li><li>Alle ${TH.length} thema’s, spelletjes en stemmen</li><li>Op alle telefoons van je gezin</li></ul><p class="eens"><b>€ 14,99</b><span>Eén keer betalen.<br>Geen abonnement.</span></p>${st.gratisOp ? '' : '<p class="stil">Je eerste speurtocht is gratis. Die kun je eerst maken.</p>'}${st.wacht ? '<p class="stil" role="status">Net betaald? De app gaat vanzelf open zodra je bank het meldt.</p>' : ''}`, knop('naarwinkel', 'Koop de app') + knop('vulcode', 'Ik heb een code', 'wit'), 'koops');
  },
  tips() {
    return scherm('20%', thema('ruimte').wereld(0), terugknop('naarouders') + `<div class="ophoog">${figuurSvg('ruimte', 'blij')}</div>`, `<h1>Ideeën en tips</h1><div class="oblokken">${blok('hulpspel', figuurSvg('detective', 'blij'), 'Zit een kind vast?', 'Zo zie je het antwoord')}${blok('schatidee', Film.Thuis.kamers.schatkamer([]), 'Wat leg je in de schat?', 'Van taart tot tegoedbon')}${blok('feestje', figuurSvg('voetbal', 'blij'), 'Kinderfeestje', 'Met een groep, zonder ruzie')}${heeftTuin() ? blok('tuintips', icoon('boom'), 'Spelen in de tuin', 'Voor zon, regen en veilig spelen') : ''}${blok('leeftijden', figuurSvg('eenhoorn', 'blij'), 'Welke leeftijd?', 'Wat past bij 4 tot en met 10 jaar')}${blok('verkleedtips', figuurSvg('piraten', 'blij'), 'Verkleden', 'Snelle kostuums met spullen uit huis')}${blok('printen', figuurSvg('spook', 'blij'), 'Om te printen', 'Maskers, kleurplaten en bonnen. Hoeft niet!')}</div><a class="balk" href="tips/">Meer tips op de website${I.verder}</a>`);
  },
  atelier() {
    const id = st.model || 'onderwater', k = (st.kunst || {})[id] || {}, op = k.op || [];
    return `<div class="s atelier ${richting} ${richting ? 'nieuw' : ''}" style="--z:${thema(id).zacht}"><header class="top">${terugknop('atelierterug')}<h1>${T.figuur[id][0]}</h1><button class="rond kiesrond" data-a="anderfiguur" aria-label="Ander figuur kiezen">${figuurSvg(TH[(TH.findIndex(x => x.id === id) + 1) % TH.length].id, 'blij')}</button></header><div class="doek2">${tekenModel(id, k, true)}</div>
      <div class="verfbak"><div class="verf" role="group" aria-label="Kleuren">${VERF.map(c => `<button data-a="verf" data-c="${c}" style="--k:${c}" aria-label="Kleur ${VERFNAAM[VERF.indexOf(c)]}" aria-pressed="${(st.verf || VERF[0]) === c}"></button>`).join('')}</div>
      <div class="kleding" role="group" aria-label="Verkleden">${Object.keys(KLEREN).map(x => `<button data-a="kleed" data-id="${x}" aria-pressed="${op.includes(x)}" aria-label="${x}"><svg viewBox="${KLEREN[x][0]}" fill="none" stroke="#231815" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${KLEREN[x][1]}</svg></button>`).join('')}</div>
      <div class="rij">${gewist && gewist.id === id && !heeftVerf(k) ? knop('haalterug', 'Haal terug', 'wit') : knop('schoon', 'Opnieuw', 'wit')}${knop('bewaarkunst', 'Klaar, laat zien', 'groei')}</div></div></div>`;
  },
  kamer() {
    const l = levend(st.albums);
    return scherm('26%', `<svg viewBox="0 0 390 200" preserveAspectRatio="xMidYMax slice" fill="none" stroke="#231815" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="-300" y="-300" width="1000" height="520" fill="#5A3A86" stroke="none"/><path d="M-300 160H700V400H-300Z" fill="#C98B55"/>${Film.zet(195, 176, 1.15, Film.kist('open'))}${[[90, 60], [300, 70], [60, 120], [330, 130]].map(q => Film.ster(q[0], q[1], 1.1)).join('')}</svg>`, terugknop('naarhoek'), `<h1>De schatkamer</h1>${l.length ? '' : '<p class="zeg">Hier komen jullie albums. Vind eerst een schat.</p>'}<div class="kasten">${l.map(a => { const i = a.plekken.findIndex((p, j) => foto.has(kidK(a, j))), f = i >= 0 && foto.get(kidK(a, i)); return `<button data-a="albumopen" data-id="${a.id}" style="--z:${thema(a.thema).zacht}"><span class="kaft" ${f ? `style="${bg(f.url)}"` : ''}>${f ? '' : thema(a.thema).icon}<i>${figuurSvg(a.thema, 'blij')}</i></span><b>${esc(a.naam)}</b><small>${datum(a.datum)}</small></button>`; }).join('')}</div>`, l.length ? '' : knop('nieuw', 'Maak een speurtocht'));
  },
  // Alles over de app zelf staat hier, en nergens anders.
  instellingen() {
    return scherm('18%', berging('#BFE3F7'), terugknop('insterug'), `<h1>Instellingen</h1>
      <button class="balk" data-a="waarfotos"><span>Waar blijven mijn foto’s?<small>Alleen op ${HIER}</small></span>${I.verder}</button>
      <section><h2>Stem en muziek</h2>${muziekBalk()}${st.geluid ? '<span class="label">Wie leest voor?</span>' + stemkaart('vrouw', 'Vrouwenstem') + stemkaart('man', 'Mannenstem') : ''}</section>
      <section><h2>Scherm</h2>${grootBalk()}${schuif('filmbij', 'Film bij het openen', st.film !== 'uit')}${alsApp || ingebed ? '' : `<button class="balk" data-a="installeer">Zet de app op je beginscherm${I.verder}</button>`}</section>
      <section><h2>Over de app</h2><a class="balk" href="tips/privacy.html"><span>Privacy<small>Wat de app wel en niet bewaart</small></span>${I.verder}</a>${VERSIE ? `<p class="stil versie">Schat in Huis, versie ${VERSIE}</p>` : ''}</section>`, knop('insterug', 'Klaar'), 'plat');
  },
  // Alle speurtochten en albums. Hier staan bewust geen plekken: een kind mag dit scherm openen.
  beheer() {
    const kl = kladden(), al = st.albums || [], bak = inBak(), plak = vind('stickers'), n = st.tochten.length + al.length + kl.length, iets = n || plak || st.stickerbak || foto.size, tot = x => new Date(x.weg + WEEK).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' });
    const kn = (a, id, pic, tekst, wie) => `<button data-a="${a}" data-id="${esc(id)}" aria-label="${tekst}: ${wie}">${pic}${tekst}</button>`;
    const rij = (x, id, pic, naam, uitleg, wie, eerst = '') => `<li class="${x.weg ? 'inbak' : ''}" data-rij="${esc(id)}"><span class="bpic" style="--z:${x.thema ? thema(x.thema).zacht : '#FFEDBD'}">${pic}</span><p><b>${naam}</b><small>${x.weg ? `In de prullenbak tot ${tot(x)}` : uitleg}</small></p><div>${x.weg ? kn('haalweer', id, I.haal, 'Haal terug', wie) : eerst + kn('weg', id, I.bak, 'Weg', wie)}</div></li>`;
    const gemaakt = t => +t.id.slice(1) > 1e12 ? new Date(+t.id.slice(1)).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' }) : `${t.plekken.length} plekken`;
    const kaft = a => { const i = a.plekken.findIndex((p, j) => foto.has(kidK(a, j))); return i < 0 ? thema(a.thema).icon : `<i style="${bg(foto.get(kidK(a, i)).url)}"></i>`; };
    return scherm('18%', berging('#FFE8A6'), terugknop('beheerterug'), `<h1>Jullie speurtochten</h1><p class="zeg">${iets ? `Op ${HIER}: ${telling()}.` : `Er staat nog niets op ${HIER}.`}</p>
      ${n ? `<section><h2>Om te spelen</h2>${st.tochten.length || kl.length ? `<ul class="beheer">${kl.map(k => rij(k, k.sleutel || 'klad', thema(k.thema).icon, esc(k.naam || 'Zonder naam'), 'Nog niet af', 'half ingevulde speurtocht', kn('nieuw', k.sleutel || 'klad', I.potlood, 'Verder', 'half ingevulde speurtocht'))).join('')}${st.tochten.map(t => rij(t, t.id, thema(t.thema).icon, esc(t.naam), `${thema(t.thema).label}<br>${st.spel && st.spel.id === t.id ? 'Wordt nu gespeeld' : compleet(t) ? gemaakt(t) : 'Foto’s nog niet klaar'}`, 'speurtocht van ' + esc(t.naam), kn('wijzig', t.id, I.potlood, 'Wijzig', 'speurtocht van ' + esc(t.naam)))).join('')}</ul>` : '<p class="stil">Nog geen speurtochten.</p>'}</section>
      <section id="albums"><h2>Albums</h2>${al.length ? `<ul class="beheer">${al.map(a => rij(a, a.id, kaft(a), esc(a.naam), `${thema(a.thema).label}<br>${datum(a.datum)}`, `album van ${esc(a.naam)}, ${datum(a.datum)}`)).join('')}</ul>` : '<p class="stil">Nog geen albums. Die komen hier als de schat gevonden is.</p>'}${levend(al).length > 19 ? '<p class="stil">De app bewaart 24 albums. Komt er een bij, dan gaat de oudste weg.</p>' : ''}</section>` : ''}
      ${plak || st.stickerbak ? `<section><h2>Stickers en kleuren</h2><ul class="beheer">${[plak, st.stickerbak].filter(Boolean).map(x => rij(x, x.id, figuurSvg('onderwater', 'blij'), 'Stickers en kleurplaten', plakboek(x), 'stickers en kleurplaten')).join('')}</ul></section>` : ''}
      ${bak.length ? `<section id="bak"><h2>Prullenbak</h2><p class="stil">${bak.length} weggegooid${telFotos(bak) ? `, samen ${fotosVan(bak)}` : ''}. Na een week wist de app ${bak.length > 1 ? 'ze' : 'het'} echt.</p><div class="rij">${bak.length > 1 ? knop('haalalles', 'Haal alles terug', 'wit groei') : ''}${knop('bakleeg', 'Nu leegmaken', 'wit groei')}</div></section>` : ''}
      ${iets && inBak().length < n + !!plak + !!st.stickerbak || (foto.size && !bak.length) ? `<button class="balk" data-a="allesweg">Alles weggooien${I.verder}</button>` : ''}`, iets ? knop('beheerterug', 'Klaar') : knop('nieuw', 'Maak een speurtocht'), 'plat');
  }
};
// De berging: achtergrond van Instellingen en Beheer.
const berging = muur => `<svg viewBox="0 0 390 130" preserveAspectRatio="xMidYMax slice" fill="none" stroke="#231815" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="-700" y="-1200" width="1800" height="1320" fill="${muur}" stroke="none"/><path d="M-400 104H800V300H-400Z" fill="#C98B55"/><path d="M96 62H152V104H96ZM96 74H152M118 62V74H130V62" fill="#E2A566"/><path d="M104 32H144V62H104ZM104 42H144" fill="#A9D3F5"/><g transform="translate(192 46) scale(2.4)" stroke-width="1.800"><g fill="#fff">${I.tandwiel.replace(/<\/?svg[^>]*>/g, '')}</g></g>${Film.zet(300, 106, .95, Film.kist())}</svg>`;
function album(t, s, tekst, a, kop) {
  const zelf = s.reduce((x, y) => x + (y || 0), 0), n = zelf + (t.bonus || 0);
  return scherm('36%', thema(t.thema).wereld(0), figuur(t, 'blij', 1), `<h1>${kop}</h1>${tekst}<div class="totaal titel">${titel(kleuter(t) ? 1 : zelf / (t.plekken.length * 3))}</div><div class="aantal" role="img" aria-label="${n} sterren verdiend">${ster()}${n}</div><div class="namen">${[t.naam].concat(t.kids).map(k => `<b>${esc(k)}</b>`).join('')}</div>
    <div class="album">${t.plekken.map((p, i) => { const f = foto.get(kidK(t, i)); return `<div class="polaroid"><div ${f ? `style="${bg(f.url)}"` : ''}>${f ? '' : icoon(p)}</div>${lab(esc(naam(p)))}${s[i] ? rijSter(s[i]).replace(/ class="plop"/g, '') : ''}</div>`; }).join('')}</div>${t.datum ? '<button class="balk" data-a="terugblik">Bekijk jullie film' + I.verder + '</button><button class="link" data-a="weg">Album weggooien</button>' : ''}`, `<div class="rij">${knop('aandenken', 'Deel', 'wit') + knop(a, 'Klaar', 'groei')}</div>`, 'mdn lang');
}

/* ---------- de openingsfilm ---------- */
const uitleg = $('uitleg'), game = $('game');
const zacht = (r, i) => { if (st.geluid && ac && ac.state === 'running') { if (NIEUW_KLAAR) zeg(['f-' + i], .1); } }; // pas muziek als er al getikt is, eerder mag niet van de telefoon
// De kamers veren één keer op, zodat je ziet dat het knoppen zijn.
const welkom = () => { nieuwBericht(); const th = app.querySelector('.thuis'); if (th) { th.classList.remove('welkom'); void th.offsetWidth; th.classList.add('welkom'); } };
function toonUitleg() { uitleg.hidden = false; app.inert = true; Film.speel({ el: uitleg, noten: zacht, muziek: f => { filmT = f; hoor(); }, noot: nootknop, overslaan: st.film !== 'aan', klaar: weg => { nuWissel(); st.film = weg ? 'uit' : 'aan'; stil(); uitleg.hidden = true; app.inert = false; bewaar(); app.focus({ preventScroll: true }); hoor(); welkom(); } }); }

/* ---------- atelier: kleuren en verkleden ---------- */
const VERF = ['#E8412A', '#F08A24', '#FFC629', '#86C06A', '#2C6E2F', '#5BB8F0', '#1F4E9C', '#B57BE0', '#FF8FC4', '#8A4B22', '#231815', '#FFFFFF'], VERFNAAM = ['rood', 'oranje', 'geel', 'lichtgroen', 'groen', 'lichtblauw', 'blauw', 'paars', 'roze', 'bruin', 'zwart', 'wit'];
const K3 = '#231815';
// Kleding: [uitsnede voor de knop, tekening]. Ligt over het figuur van 100 bij 100.
const KLEREN = {
  feesthoed: ['18 -40 64 50', '<path d="M28 6L50 -34L72 6Q50 14 28 6Z" fill="#5BB8F0"/><path d="M36 -8L62 -14M31 2L68 -3" stroke="#fff"/><circle cx="50" cy="-34" r="6" fill="#FFC629"/>'],
  kroon: ['16 -30 68 42', '<path d="M24 8L20 -20L37 -6L50 -26L63 -6L80 -20L76 8Q50 14 24 8Z" fill="#FFC629"/><circle cx="50" cy="-1" r="4" fill="#E8412A" stroke-width="3"/>'],
  toverhoed: ['4 -48 92 64', '<path d="M8 8Q50 24 92 8L70 2L54 -42L30 2Z" fill="#4A2BB0"/><path d="M46 -16l3 6 6 1-4.500 4 1 6-5.500-3-5.500 3 1-6-4.500-4 6-1z" fill="#FFC629" stroke-width="2"/>'],
  bril: null, snor: null,
  strik: ['26 80 48 28', '<path d="M50 94L30 84V104ZM50 94L70 84V104Z" fill="#E8412A"/><circle cx="50" cy="94" r="5" fill="#E8412A"/>'],
  cape: ['-8 50 116 64', '<path d="M18 70Q-6 92 -4 112Q20 104 50 108T104 112Q106 92 82 70Q66 92 50 92T18 70Z" fill="#C2182F"/>'],
  ballon: ['84 -28 40 100', '<path d="M104 14V66" stroke-width="3"/><path d="M104 -26Q122 -26 122 -6Q120 12 104 16Q88 12 86 -6Q86 -26 104 -26Z" fill="#FF8FC4"/>']
};
KLEREN.bril = ['14 20 72 34', '<circle cx="34" cy="37" r="14" fill="#5BB8F0" fill-opacity=".45"/><circle cx="66" cy="37" r="14" fill="#5BB8F0" fill-opacity=".45"/><path d="M48 37H52"/>']; KLEREN.snor = ['24 58 52 22', '<path d="M50 66Q40 58 32 68Q28 72 24 68Q28 80 40 76Q48 74 50 68Q52 74 60 76Q72 80 76 68Q72 72 68 68Q60 58 50 66Z" fill="#231815"/>'];
const kleedStuk = (x, id) => { const { oog, mond } = figuurMaat(id); if (x === 'bril') { const [l, r, h, q] = oog, w = q + 6; return `<circle cx="${l}" cy="${h}" r="${w}" fill="#5BB8F0" fill-opacity=".35"/><circle cx="${r}" cy="${h}" r="${w}" fill="#5BB8F0" fill-opacity=".35"/><path d="M${l + w} ${h}H${r - w}"/>`; } if (x === 'snor') return `<g transform="translate(${mond[0] - 50} ${mond[1] - 77})">${KLEREN.snor[1]}</g>`; return KLEREN[x][1]; };
// Alle vlakken van het figuur worden wit en krijgen de gekozen kleur; ogen en mond blijven zoals ze zijn.
function tekenModel(id, k, tikbaar) {
  const m = figuurSvg(id, 'blij').match(/^<svg[^>]*>([\s\S]*)<\/svg>$/)[1], n = m.indexOf('<g class="oog"'); let i = 0;
  const lijf = m.slice(0, n).replace(/fill="(#[0-9A-Fa-f]{3,6})"/g, (z, c) => { const j = i++; return c.toLowerCase() === K3 ? z : `fill="${(k.v || {})[j] || '#fff'}" ${tikbaar ? `data-a="vlak" data-i="${j}"` : ''}`; }), op = k.op || [];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${/hoed|kroon/.test(op.join()) ? '-14 -50 140 166' : op.includes('ballon') ? '-14 -32 140 148' : '-10 -12 122 126'}" fill="none" stroke="${K3}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="${T.figuur[id][0]}, om te kleuren">${op.includes('cape') ? KLEREN.cape[1] : ''}${lijf}${m.slice(n)}${op.filter(x => x !== 'cape').map(x => `<g pointer-events="none">${kleedStuk(x, id)}</g>`).join('')}</svg>`;
}
// 'Opnieuw' gooit niets echt weg: tot de volgende kleur kun je het terughalen.
let gewist = null; const heeftVerf = k => !!k && (Object.keys(k.v || {}).length > 0 || (k.op || []).length > 0);
async function maakKunst() {
  const id = st.model || 'onderwater', c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d'), laad = u => new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = u; });
  const [a, b] = await Promise.all([laad('data:image/svg+xml,' + encodeURIComponent(thema(id).wereld(0).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" '))), laad('data:image/svg+xml,' + encodeURIComponent(tekenModel(id, (st.kunst || {})[id] || {}).replace('<svg ', '<svg width="910" height="1079" '))), document.fonts.load('60px "Bowlby One"')]);
  x.fillStyle = '#fff'; x.fillRect(0, 0, 1080, 1350); if (a) x.drawImage(a, 40, 40, 1000, 1270); if (b) x.drawImage(b, 85, 90, 910, 1079); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(240, 1190, 600, 110, 40); x.fill(); x.fillStyle = K3; x.textAlign = 'center'; x.font = '50px "Bowlby One"'; x.fillText(T.figuur[id][0], 540, 1264);
  return new Promise(ok => c.toBlob(q => ok(new File([q], 'kunstwerk.png', { type: 'image/png' })), 'image/png'));
}

/* ---------- voor ouders ---------- */
const SCHAT = {
  Lekkers: ['Chocolademunten in een zakje', 'Een taart of cupcakes met een vlaggetje', 'Mandarijnen met een getekend gezicht', 'Een bak popcorn voor een film samen', 'Zelfgebakken koekjes in de vorm van een ster'],
  Cadeautje: ['Stickers of een klein tekenblok', 'Bellenblaas of stoepkrijt', 'Een boek om vanavond voor te lezen', 'Een puzzel of een setje speelkaarten', 'Zaadjes en een potje om ze in te planten'],
  Samen: ['Bon: een kwartier later naar bed', 'Bon: jij kiest het avondeten', 'Bon: samen een hut bouwen', 'Bon: naar het zwembad of het bos', 'Bon: filmavond met deken en popcorn'],
  Feestje: ['De feesttaart zelf is de schat', 'Voor ieder kind een zakje met naam erop', 'Een grote doos met ingepakte kleine dingen', 'Medailles van karton aan een lint', 'Kleurplaten en stiften voor na het spel']
};
/* ---------- schatkaart ---------- */
const tekenKaart = (t, g, loop) => Verhaal.kaart({ thema: thema(t.thema), icoon: id => eigen(id) ? EIGEN : D.ICON[id], plekken: t.plekken, i: g.i, loop });
function kaartLoop() {
  const g = st.spel, el = app.querySelector('.schatkaart'); if (!el) return; vanzelf('kraa');
  const kn = app.querySelector('.voet .knop'), los = el.classList.contains('metstuk'); if (los) kn.style.visibility = 'hidden';
  setTimeout(() => { if (el.isConnected) Verhaal.leg(el, () => { if (los) { vanzelf('kaartstuk'); kn.style.visibility = ''; el.classList.remove('metstuk'); } Verhaal.loop(el, () => vanzelf('stap'), () => { g.gezien = g.i + 1; vanzelf('fladder'); bewaar(); }); }); }, los ? 60 : 900);
  zeg([`e-${(g.lijn || 0) % 3}-${g.i === 0 ? 'begin' : g.i === nu().plekken.length - 1 ? 'bijna' : (g.i - 1) % 6}`], .5);
}

/* ---------- spelletjes tussendoor ---------- */
// Bij 8 tot 10 verdient elke plek een cijfer. Samen openen ze de kist.
const codeVan = t => { const r = D.makeRng(t.zaad + '|code|' + lijnNu()); return t.plekken.slice(0, -1).map(() => r.int(1, 9)); };
const cijferHtml = (t, i) => t.lft !== '8-10' || t.games === false || i >= t.plekken.length - 1 ? '' : `<div class="codeblok"><span>Cijfer ${i + 1} van de kluis</span><b>${codeVan(t)[i]}</b><small>Goed onthouden!</small></div>`;
const SPEL = ['vang', 'piep', 'zaklamp', 'na'];
const vrienden = t => { const l = TH.map(x => x.id), i = l.indexOf(t.thema); return [3, 5, 8].map(j => l[(i + j) % l.length]); };
function speelSpel(soort, klaar) {
  spelSoort = soort;
  const g = st.spel, t = nu(), w = t.kids.length ? wie(t, g.i, 1 + (g.bonus || 0)) : null; stil(); app.inert = true;
  Spelletje.start({ el: game, soort, code: soort === 'cijfers' ? codeVan(t) : null, pauze: () => { app.inert = false; g.game = null; hoor(); A.pauze(); }, lft: t.lft, thema: thema(t.thema), figId: t.thema, vriendjes: vrienden(t), namen: Object.fromEntries(TH.map(x => [x.id, T.figuur[x.id][0]])), spullen: P.PLACES.map(p => p.id), wie: w ? chip(w, 'speelt', ' ') : '', toon, klaar: goed => { app.inert = false; if (goed && !/slot|cijfers/.test(soort)) g.bonus = (g.bonus || 0) + 1; bewaar(); klaar(); } });
  hoor(); zeg(['a-' + soort], .3);
}

/* ---------- raadsels ---------- */
// Twee rijmpjes per plek. Het tweede doet mee zodra het is ingesproken, of als grote mensen zoeken.
function rijm(t, i) { const id = t.plekken[i], b = (NIEUW_KLAAR || t.om) && (t.zaad + i) % 2; return { tekst: (b ? T.raadsels2 : T.raadsels)[id], id: (b ? 'q-' : 'r-') + id }; }
const rng = (t, i, k) => D.makeRng(t.zaad + '|' + i + '|' + k + '|' + t.plekken[i]);
const vast = t => ({ places: t.plekken.filter(p => !eigen(p)) });
const drie = (t, i) => { const r = rng(t, i, 'drie'), id = t.plekken[i]; return r.shuffle([id].concat(D.decoys(vast(t), id, 2, r))); };
const SOORT = { '4-5': ['gat', 'puzzel', 'tweeling'], '6-7': ['rijm', 'puzzel', 'gat', 'code'], '8-10': ['rijm', 'puzzel', 'code', 'hussel'] };
function puzzel(t, i) {
  const id = t.plekken[i], w = woord(id), l = w.length, kan = SOORT[niv(t, i)].filter(s => (s !== 'hussel' || l > 4) && (!eigen(id) || s === 'gat' || s === 'puzzel' || (s === 'hussel' && l < 14)) && !(s === 'rijm' && niv(t, i) === '6-7' && TUIN_STIL.includes(id))); // een rijmpje zonder stem is nog te lastig voor 6 en 7
  const soort = kan.includes(pak(SOORT[niv(t, i)], i + t.zaad)) ? pak(SOORT[niv(t, i)], i + t.zaad) : pak(kan, i + t.zaad), r = rng(t, i, soort), u = beeld(t, id);
  const los = `<div class="klein plop" style="${bg(u)}"></div>`;
  if (soort === 'rijm') return { soort, titel: 'Raad de plek', html: () => `<div class="leeskaart">${rijm(t, i).tekst.map(x => `<p>${x}</p>`).join('')}</div>` };
  if (soort === 'tweeling') {
    const d = D.decoys(vast(t), id, kleuter(t, i) ? 2 : 6, r), c = r.shuffle(d.concat(d, [id]));
    return { soort, titel: 'Wie is er alleen?', zeg: 'Alle plaatjes zijn er twee keer. Maar één plaatje is alleen. Welk plaatje? Tik erop.', html: g => `<div class="twee ${kleuter(t, i) ? 'ruim' : ''}">${c.map(x => `<button class="${g.op ? (x === id ? 'goed plop' : 'weg') : ''}" data-a="alleen" data-id="${x}" aria-label="${naam(x)}">${icoon(x)}</button>`).join('')}</div>` };
  }
  if (soort === 'gat') { const x = r.int(38, 62), y = r.int(38, 62); return { soort, titel: 'Wat is dit?', zeg: 'Je ziet een klein stukje van iets in huis. Wat is het? Maak het gat groter als je het niet weet.', html: g => `<div class="gat" ${g.op ? '' : 'data-a="groter" role="button"'} aria-label="Een stukje van de foto" style="${bg(u)};background-size:${g.op ? 100 : [480, 290, 185][g.gat || 0]}%;background-position:${x}% ${y}%"></div>${g.op || kleuter(t, i) ? '' : `<button class="groter" data-a="groter" aria-label="Maak het gat groter">${I.groter}Groter</button>`}` }; }
  if (soort === 'puzzel') {
    const n = { '4-5': 2, '6-7': 3, '8-10': 4 }[niv(t, i)], N = n * n; let p0 = r.shuffle(Array.from({ length: N }, (_, j) => j)); if (p0.every((x, j) => x === j)) p0.reverse();
    return { soort, titel: 'Maak de foto heel', zeg: 'De foto ligt in stukjes. Tik op twee stukjes om ze om te wisselen.', p0, html: g => { const p = g.op ? p0.map((x, j) => j) : g.vol || p0; return `<div class="stukjes ${g.op ? 'af plop' : ''}" style="--n:${n}">${p.map((x, j) => `<button data-a="stukje" data-i="${j}" class="${!g.op && g.kies === j ? 'kies' : ''}" aria-label="Stukje ${j + 1}" style="${bg(u)};background-size:${n * 100}%;background-position:${x % n / (n - 1) * 100}% ${Math.floor(x / n) / (n - 1) * 100}%"></button>`).join('')}</div>${g.op ? '' : `<p class="uitlegje">${I.wissel}<span>Tik op twee stukjes</span></p>`}`; } };
  }
  const rijtje = `style="--n:${l > 10 ? Math.ceil(l / 2) : l}"`;
  // Beginnende lezers kennen eerst de kleine letters: 6 en 7 krijgt geen hoofdletters.
  const lt = x => niv(t, i) === '6-7' ? x.toLowerCase() : x;
  if (soort === 'code') {
    const uq = [...new Set(w)], ex = r.shuffle([...'ABDEGHIKLMNOPRSTUVZ'].filter(x => !uq.includes(x))).slice(0, Math.max(1, 12 - uq.length)), L = uq.concat(ex).sort(), g0 = r.shuffle(D.GLYPH.map((x, j) => j)), gl = {};
    L.forEach((x, j) => { gl[x] = D.svg('0 0 40 40', D.GLYPH[g0[j]], '', 3.5); }); const weg = niv(t, i) === '8-10' ? r.shuffle(uq).slice(0, Math.floor(uq.length / 2)) : [], vlek = '<svg viewBox="0 0 40 40"><path d="M8 20Q4 8 18 8Q30 2 34 16Q40 30 24 32Q8 36 8 20Z" fill="#3A2B66"/></svg>'; // inktvlekken: die letters moet je zelf bedenken
    return { soort, titel: 'Geheim&shy;schrift', w, zeg: 'Geheimschrift. Elk teken is een letter. Zoek hetzelfde teken bij de knoppen en tik de letter aan.', html: g => { const k = g.op ? l : g.let || 0; return `<div class="code" ${rijtje}>${[...w].map((x, j) => `<span class="${j === k ? 'nu' : ''}">${gl[x]}<b>${j < k ? lt(x) : ''}</b></span>`).join('')}</div>${g.op ? los : `<div class="sleutel">${L.map(x => `<button data-a="letter" data-id="${x}" ${weg.includes(x) ? `aria-label="${x}, het teken is onleesbaar"` : ''}>${weg.includes(x) ? vlek : gl[x]}${lt(x)}</button>`).join('')}</div>${g.let ? '' : '<p class="uitlegje teken"><span>Zoek bij elk teken de letter</span></p>'}${weg.length ? `<p class="uitlegje vlek">${vlek}<span>Een vlek? Raad de letter.</span></p>` : ''}`}`; } };
  }
  const h = r.shuffle([...w].map((x, j) => j)); if (h.map(j => w[j]).join('') === w) h.reverse();
  return { soort, titel: 'Zet de letters goed', w, zeg: 'De letters zijn door elkaar gevallen. Tik ze aan in de goede volgorde. Het is een plek in of om het huis.', html: g => { const k = g.op ? l : g.let || 0, op = g.gebruikt || []; return `<div class="code" ${rijtje}>${[...w].map((x, j) => `<span class="${j === k ? 'nu' : ''}"><b>${j < k ? x : ''}</b></span>`).join('')}</div>${g.op ? los : `<div class="hus">${h.map(j => `<button data-a="letter" data-id="${w[j]}" data-j="${j}" ${op.includes(j) ? 'disabled' : ''}>${w[j]}</button>`).join('')}</div>`}`; } };
}

/* ---------- tekenen op het scherm ---------- */
// Hulp uit zichzelf: gebeurt er een tijd niets, dan biedt de figuur een hint aan.
let rust = 0, geholpen = '';
for (const x of ['pointerdown', 'keydown']) document.addEventListener(x, () => { rust = 0; }, true);
setInterval(() => {
  const g = st.spel; if (st.waar !== 'spel' || !g || g.fase !== 'raadsel' || document.hidden || !blad.hidden || !cam.hidden || !uitleg.hidden || !game.hidden || $('laden') || bronnen.length) return;
  const t = nu(), kl = kleuter(t, g.i), k = g.id + g.i + (g.op ? 'op' : ''); rust++;
  const stap = g.op ? (rust === 45 ? 'foto' : '') : kl ? (rust === 15 ? 'help' : rust === 40 && g.hint < 1 ? 'doe' : '') : rust === 40 && g.hint < 2 ? 'help' : '';
  if (!stap || geholpen === k + stap) return; geholpen = k + stap;
  if (stap === 'doe') return A.hint();
  const f = app.querySelector('.figuur'), l = app.querySelector('[data-a=hint]'), o = app.querySelector('.wolk'); if (o) o.remove();
  if (f) { f.classList.add('zwaai'); f.insertAdjacentHTML('afterend', `<p class="wolk plop" role="status">${stap === 'foto' ? 'Ben je er al?' : 'Zal ik helpen?'}</p>`); }
  if (l && stap === 'help') l.classList.add('wenk'); zeg(['a-' + stap]);
}, 1000);
function toonScherm(r = '') {
  if (!S[st.waar]) st.waar = tocht(st.id) ? 'tocht' : 'begin';
  if (st.opzij && st.waar === 'begin') { if (tocht(st.opzij.id)) { wisFotos('voorbeeld/'); st.spel = st.opzij; } st.opzij = null; } // het voorbeeld is klaar: de eigen speurtocht loopt gewoon verder
  if ((st.waar === 'maak' && !st.maak) || (st.waar === 'plekken' && zicht !== st.id) || (/spel|einde|kaart|schat$/.test(st.waar) && !(st.spel && tocht(st.spel.id))) || (/tocht|geef|album/.test(st.waar) && !tocht(st.id))) st.waar = st.waar === 'plekken' && tocht(st.id) ? 'tocht' : 'begin';
  if (st.waar === 'maak' && ![...stappen(st.maak), 'plekken', 'overzicht'].includes(st.stap)) st.stap = st.maak.id ? 'overzicht' : 'wie';
  const oud = app.querySelector('.mid'), y = oud ? oud.scrollTop : 0, had = r ? '' : sleutelVan(document.activeElement);
  if (document.documentElement.classList.contains('groot') !== !!st.groot) nuWissel();
  if (st.waar !== 'begin') houvast();
  document.documentElement.classList.toggle('groot', !!st.groot); document.documentElement.classList.toggle('geluiduit', !st.geluid);
  richting = r; app.innerHTML = S[st.waar](); const m = app.querySelector('.mid'); if (m && !r) m.scrollTop = y; if (m && m.scrollHeight > m.clientHeight + 2) m.style.justifyContent = 'flex-start';
  rust = 0; const t = st.waar === 'maak' ? /route|overzicht/.test(st.stap) ? st.maak : null : /begin|hoek|ouders|tips|kamer|atelier|beheer|instellingen/.test(st.waar) ? null : /spel|einde|kaart|schat$/.test(st.waar) ? tocht(st.spel.id) : tocht(st.id);
  const c = t ? thema(t.thema) : { l1: '#5BB8F0', acc: '#C02A17', zacht: '#FFEDBD' }, z = document.documentElement.style;
  z.setProperty('--l1', c.l1); z.setProperty('--acc', c.acc); z.setProperty('--zacht', c.zacht); document.querySelector('meta[name=theme-color]').content = c.l1;
  if (r) { nuWissel(); app.focus({ preventScroll: true }); } else { if (m) m.scrollTop = y; if (had) naarKnop(had); } // nog een keer scrollen: de uitlijning hierboven verschuift de inhoud
  nieuwBericht(); opSlot(); bewaar();
}
// Gedraaid of een ander formaat: kijk opnieuw of alles past, zonder het scherm opnieuw te tekenen.
addEventListener('resize', () => { const m = app.querySelector('.mid'); if (!m) return; m.style.justifyContent = ''; if (m.scrollHeight > m.clientHeight + 2) m.style.justifyContent = 'flex-start'; });
// Na opnieuw tekenen blijft de focus op dezelfde knop, voor toetsenbord en VoiceOver. Is die uitgeschakeld, dan op de eerste van dezelfde soort.
const sleutelVan = e => e && app.contains(e) && e.dataset.a ? ['a', 'id', 'i', 'j', 'c', 'w'].map(k => e.dataset[k] == null ? '' : `[data-${k}="${CSS.escape(e.dataset[k])}"]`).join('') : '';
const naarKnop = q => { const b = app.querySelector(q + ':not([disabled])') || app.querySelector(q.match(/^\[[^\]]*\]/)[0] + ':not([disabled])') || app; b.focus({ preventScroll: true }); };
const ga = (w, r = 'in') => { clearTimeout(proefK); proefT = 0; fout = ''; stil(); if (!/beheer|maak/.test(w)) slotOpen = false; if (/begin|beheer/.test(w)) zicht = null; if ($('toast')) $('toast').remove(); st.waar = w; toonScherm(r); hoor(); if (w === 'kaart') kaartLoop(); };
// De terugknop van de telefoon gaat een scherm terug in plaats van de app uit.
const TERUG = { ouders: 'naarbegin', koop: 'naarouders', instellingen: 'insterug', beheer: 'beheerterug', atelier: 'atelierterug', tocht: 'tochtterug', plekken: 'naartocht', hoek: 'naarbegin', tips: 'naarouders', kamer: 'naarhoek', geef: 'naartocht', maak: 'maakterug', spel: 'pauze', kaart: 'pauze', schat: 'pauze', einde: 'eindklaar' };
const houvast = () => { try { if (!(history.state && history.state.app)) history.pushState({ app: 1 }, ''); } catch (e) {} };
addEventListener('popstate', () => {
  if (!blad.hidden) sluit(); else if (!cam.hidden) dichtCam(); else if (!uitleg.hidden) uitleg.querySelector('[data-f=dicht]').click(); else if (!game.hidden) game.querySelector('[data-s=pauze],[data-s=dicht]').click(); else if (st.waar === 'begin') return; else A[st.waar === 'album' ? tocht(st.id).datum ? 'naarkamer' : 'naartocht' : TERUG[st.waar]]();
  if (st.waar !== 'begin' || !blad.hidden) houvast();
});
let missT; const schud = el => { mis(); hulp.textContent = ''; setTimeout(() => { hulp.textContent = 'Niet goed. Probeer het nog een keer.'; }, 60); if (!el) return; if (el.tagName === 'BUTTON') { app.querySelectorAll('.nietgoed').forEach(x => x.classList.remove('nietgoed')); el.classList.add('nietgoed'); clearTimeout(missT); missT = setTimeout(() => el.classList.remove('nietgoed'), 1100); } el.classList.remove('schud'); void el.offsetWidth; el.classList.add('schud'); };
const nieuweBeurt = () => Object.assign(st.spel, { fase: 'raadsel', zeg: false, gedaan: false, hint: 0, mis: 0, op: false, let: 0, gat: 0, gebruikt: [], vol: null, kies: null });
const nu = () => tocht(st.spel.id);
const lijnNu = () => (st.spel && st.spel.lijn) || 0, zinNr = (t, i) => i === t.plekken.length - 1 ? 7 : (i + lijnNu() * 3) % 7, taakIx = (t, i) => (i + t.zaad + lijnNu() * 2) % 7;
const verhaalNr = (t, i) => t.thema + '-v' + zinNr(t, i), taakNr = (t, i) => t.thema + '-o' + taakIx(t, i);
// De nieuwe zinnen (hulp, beurten, kennismaken) zijn ingesproken zodra dit op true staat.
const leesIds = () => { const t = nu(), i = st.spel.i, q = puzzel(t, i); return [verhaalNr(t, i)].concat(q.soort === 'rijm' ? ['a-raad', rijm(t, i).id] : ['a-' + (kleuter(t, i) && NIEUW_KLAAR ? 'k' : '') + q.soort]); };
const autoLees = () => { if (kleuter(nu(), st.spel.i)) zeg(leesIds(), 0.3); };
const opgelost = () => { st.spel.op = true; goed(); toonScherm(); if (kleuter(nu(), st.spel.i)) zeg(['a-ren'], 0.45); hulp.textContent = 'Opgelost'; };
function gevonden(s) {
  const g = st.spel, t = nu(), l = g.i === t.plekken.length - 1; g.sterren[g.i] = s; g.fase = 'goed'; ga('spel'); effect('gevonden'); if (l) confetti('spel');
  zeg(l ? ['a-schat'] : [pak(NIEUW_KLAAR ? ['a-gevonden', 'a-gevonden3', 'a-gevonden2', 'a-top'] : ['a-gevonden', 'a-gevonden3'], g.i)].concat(kleuter(t, g.i) ? taakNr(t, g.i) : []), l ? 2.4 : 1.4);
}
let laatste = null; // de laatste foto van het kind: keurt een ouder hem goed, dan leert de app ervan
function kidFoto() {
  const g = st.spel, t = nu(), i = g.i;
  maakFoto(t.kids.length ? 'Zet de plek goed in beeld' : 'Zet de plek in beeld', async f => {
    if (st.spel !== g || g.i !== i) return;
    zetFoto(kidK(t, i), f.u, null); g.fase = 'kijkt'; ga('spel');
    if (t !== VB) await vulAan(t, [t.plekken[i]]); const [k] = await Promise.all([t === VB ? null : kenmerk(f.rgba), new Promise(o => setTimeout(o, 1300))]); if (k) laatste = { u: f.u, k };
    if (st.spel !== g || g.i !== i || g.fase !== 'kijkt' || st.waar !== 'spel') return;
    if (t === VB || klopt(t, i, k, g.mis)) return gevonden(kleuter(t, i) ? 3 : Math.max(1, 3 - g.hint));
    const rf = foto.get(refK(t, t.plekken[i])); if (!k || !rf || !rf.k) { g.fase = 'naast'; return ga('spel'); } // niets om mee te vergelijken: de kinderen kijken zelf
    g.raad = f.licht < 60 ? 'donker' : f.bewogen ? 'bewogen' : ''; g.mis++; if (kleuter(t, i)) { g.fase = 'naast'; ga('spel'); return zeg(['a-mis'], 0.4); } // een kleuter legt de foto's meteen naast elkaar
    g.fase = 'mis'; ga('spel'); mis(); zeg(['a-mis'], 0.4);
  });
}
let wisselI = 0; // welke plek van de route een ouder aanpast
function refFoto(i) {
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}
  const t = tocht(st.id), p = t.plekken[i], wasAf = compleet(t); zicht = t.id;
const q = refK(t, p), hier = () => /^(tocht|plekken)$/.test(st.waar) && st.id === t.id;
  maakFoto('Foto van ' + esc(de(p)), async f => {
    zetFoto(q, f.u, null); const e = foto.get(q); bezigK.add(e); if (hier()) { toonScherm(st.waar === 'tocht' ? 'in' : ''); if (!wasAf && compleet(t)) goed(); }
    const k = await kenmerk(f.rgba); bezigK.delete(e); zetKenmerk(q, e, k); if (!k) toast('Vergelijken lukt hier niet. De kinderen leggen de foto’s dan zelf naast elkaar.'); 
  }, buitenPlek(p) ? 'buiten' : true);
}
// Ging de app dicht voordat een plekfoto was bekeken, dan kan de app er niets mee vergelijken. Dat halen we hier alsnog in.
const bezigK = new Set();
async function vulAan(t, l = t ? t.plekken : []) {
  if (!t || t === VB) return; await geladen;
  for (const p of l) {
    const q = refK(t, p), f = foto.get(q); if (!f || f.k || !f.url || bezigK.has(f)) continue; bezigK.add(f);
    const im = await new Promise(ok => { const m = new Image(); m.onload = () => ok(m); m.onerror = () => ok(null); m.src = f.url; }); if (im) zetKenmerk(q, f, await kenmerk(vierkant(im, im.naturalWidth, im.naturalHeight).rgba)); bezigK.delete(f);
  }
}
const volgendeRef = () => { const t = tocht(st.id), j = t.plekken.findIndex(p => !foto.has(refK(t, p))); if (j >= 0) refFoto(j); };

/* ---------- delen: gaat altijd via het deelmenu van de telefoon ---------- */
const ADRES = verkoop() ? 'https://schatinhuis.nl/' : 'https://casklomp-web.github.io/schat-in-huis/';
const nodigTekst = t => `Kom je ook? We zoeken een schat bij ${t.naam} thuis.${t.wanneer && t.wanneer.trim() ? ` ${t.wanneer.trim().replace(/[.!]$/, '')}.` : ''} Laat je weten of je komt? Zelf ook zo’n speurtocht maken? De eerste is gratis: ${ADRES}`;
async function delen(d) {
  try { if (navigator.share) { await navigator.share(d); return; } } catch (e) { if (/AbortError|InvalidStateError/.test(e.name)) return; }
  try { await navigator.clipboard.writeText((d.text ? d.text + ' ' : '') + ADRES); toast('Gekopieerd. Plak het in een bericht.'); } catch (e) { toast(ADRES); }
}
// Delen is voor grote mensen: eerst het geboortejaar, en dat wordt nergens bewaard. Te jong blijft te jong tot de app opnieuw opent.
let magTot = 0, teJong = false, naPoort = null, soortKaart = 'sociaal', poortVoor = 'deel';
const POORT = { deel: ['Delen is voor grote mensen', 'Delen kan vanaf 16 jaar. Laat papa of mama het later even doen. Je foto’s en sterren blijven gewoon in de app.'], koop: ['Dit is voor grote mensen', 'Dit stukje is voor papa of mama. Je foto’s en sterren blijven gewoon in de app.'] };
function poort(f, voor = 'deel') {
  if (f) { naPoort = f; poortVoor = voor; } if (!teJong && magTot > Date.now()) { const g = naPoort; naPoort = null; return g(); }
  openBlad(teJong ? `<h2 id="bk">Vraag een groot mens</h2><p>${POORT[poortVoor][1]}</p>${knop('dicht', 'Oké')}` : `<h2 id="bk">${POORT[poortVoor][0]}</h2><div><label for="jaar">In welk jaar ben je geboren?</label><input type="text" id="jaar" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="0000"></div><p class="stil">We bewaren dit niet.</p>${knop('leeftijd', 'Verder')}${knop('dicht', 'Terug', 'wit')}`);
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
  if (st1) [380, 480, 580].forEach(k => x.drawImage(st1, k, 1396, 120, 120)); past(titel(t.lft === '4-5' ? 1 : n / (t.plekken.length * 3)), '#px "Bowlby One"', 56, 1558);
  past('Ook spelen? De eerste is gratis', '700 #px Figtree', 38, 1624); past(ADRES.replace('https://', '').replace(/\/$/, ''), '600 #px Figtree', 32, 1674);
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
  x.fillStyle = '#6A5C57'; past('Gemaakt met de app Schat in Huis', '600 #px Figtree', 32, 1244); past(ADRES.replace('https://', ''), '600 #px Figtree', 30, 1290);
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
  past('De speurtocht van ' + t.naam, '#px "Bowlby One"', 66, 466); past(datum(t.datum || Date.now()) + (t.kids.length ? ', met ' + D.list(t.kids) : ''), '600 #px Figtree', 34, 522);
  for (let i = 0; i < n; i++) {
    const rj = Math.floor(i / k), inRij = Math.min(k, n - rj * k), kol = i % k, px = 540 - (inRij * (z + 40) - 40) / 2 + kol * (z + 40), py = top + rj * (z + 92), f = foto.get(kidK(t, i)), im = await laad(f ? f.url : beeld(t, t.plekken[i]));
    x.save(); x.translate(px + z / 2, py + z / 2 + 20); x.rotate((i % 2 ? 1 : -1) * .022); x.shadowColor = 'rgba(35,24,21,.3)'; x.shadowBlur = 24; x.shadowOffsetY = 6; x.fillStyle = '#fff'; x.fillRect(-z / 2, -z / 2 - 8, z, z + 56); x.shadowColor = 'transparent';
    if (im) x.drawImage(im, -z / 2 + 14, -z / 2 + 6, z - 28, z - 28); x.fillStyle = '#231815'; past(naam(t.plekken[i]) + (s[i] ? ' ' + '★'.repeat(s[i]) : ''), '700 #px Figtree', 28, z / 2 + 28, z - 30, 0); x.restore();
  }
  const som2 = s.reduce((a, b) => a + (b || 0), 0); x.fillStyle = '#231815'; past(titel(t.lft === '4-5' ? 1 : som2 / (n * 3)), '#px "Bowlby One"', 46, c.height - 62); x.fillStyle = '#6A5C57'; past('Schat in Huis, ' + ADRES.replace('https://', '').replace(/\/$/, ''), '600 #px Figtree', 26, c.height - 20);
  return new Promise(ok => c.toBlob(b => ok(new File([b], 'speurtocht-aandenken.jpg', { type: 'image/jpeg' })), 'image/jpeg', .9));
}
async function toonAandenken(t) { const im = $('kaartje'); try { const sk = soortKaart, nw = await (sk === 'sociaal' ? maakSociaal(t) : maakAandenken(t)); if (sk !== soortKaart) return; kaart = nw; if ($('kaartje') === im) { im.src = URL.createObjectURL(kaart); im.hidden = false; } } catch (e) { kaart = null; toast('Het aandenken kon niet gemaakt worden.'); } }

let vorige, vorigeS = '';
function openBlad(h) { if ($('toast')) $('toast').remove(); if (blad.hidden) { vorige = document.activeElement; vorigeS = sleutelVan(vorige); } if (blad.hidden || !h.startsWith((blad.querySelector('h2') || {}).outerHTML)) nuWissel(); blad.innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="bk">${h}</div>`; blad.hidden = false; app.inert = true; blad.querySelector("button").focus({ preventScroll: true }); }
function sluit() { naPoort = null; nuWissel(); if (pauzeAan) { pauzeAan = false; hoor(); } blad.hidden = true; app.inert = false; if (vorige && vorige.isConnected) vorige.focus({ preventScroll: true }); else if (vorigeS) naarKnop(vorigeS); }
function ouderBlad() {
  const g = st.spel, t = nu(), id = t.plekken[g.i]; stil();
  openBlad(`<h2 id="bk">Voor ouders</h2><div class="duo"><div class="klein" style="${bg(beeld(t, id))}"></div><p>Het antwoord is <b>${esc(de(id))}</b>.</p></div>${knop('dicht', 'Verder spelen')}${g.fase === 'goed' ? '' : knop('keurgoed', 'Goedkeuren zonder foto', 'wit')}${knop('instellingen', 'Instellingen', 'wit')}`);
}

const onzeTuin = () => { const l = [].concat(st.tuin || []).filter(x => D.place(x) && buitenPlek(x)); return l.length > 2 ? l : ['boom', 'bloempot', 'schuur', 'tuintafel']; }; // wat er volgens de ouder in de tuin staat
const snelleRoute = (niet = [], buiten = false, aantal = 4) => {
  const l = D.makeRng(Math.random()).shuffle(buiten ? onzeTuin() : ['koelkast', 'kapstok', 'bank', 'bed', 'douche', 'wasmachine', 'wc', 'eettafel']), k = l.filter(x => !niet.includes(x)).concat(l.filter(x => niet.includes(x))).slice(0, aantal), n = k.length - 1;
  if (k[n] === 'vogelhuisje') [k[0], k[n]] = [k[n], k[0]]; return k; // een vogelhuisje hangt te hoog voor de schat
}; // niet: plekken van de vorige keer, die komen achteraan

/* ---------- beheer en instellingen ---------- */
const VERSIE = ((document.querySelector('script[src^="app.js"]') || {}).src || '').split('v=')[1] || '';
let gat = null; // bij Wijzigen: waar net een plek uit de rij is gehaald, daar komt de volgende
let maakVan = 'begin'; // waar Terug heen gaat na Zelf maken of Wijzigen
const wegblijft = (weg, blijft) => `<ul class="wegblijft"><li>${I.bak}<span><b>Weg:</b> ${weg}</span></li><li>${I.vink}<span><b>Blijft:</b> ${blijft}</span></li></ul>`;
// Tekent hetzelfde scherm opnieuw en houdt de knop vast waar je was.
function opnieuw() { const e = document.activeElement, d = e && app.contains(e) ? e.dataset : {}; toonScherm(); if (d.a) { const b = [...app.querySelectorAll(`[data-a="${d.a}"]`)].find(x => x.dataset.id === d.id && x.dataset.w === d.w); if (b) b.focus({ preventScroll: true }); } }
const schatNu = t => t.plekken[t.plekken.length - 1];
const naarRij = (id, a) => { const r = [...app.querySelectorAll('[data-rij]')].find(x => x.dataset.rij === id); if (!r) return; r.scrollIntoView({ block: 'nearest' }); const b = r.querySelector(`[data-a=${a}]`); if (b) b.focus({ preventScroll: true }); };

/* ---------- wat elke knop doet ---------- */
const A = {
  // Kopen gaat op de site. Komt de ouder terug, dan vraagt de app met zijn eigen sleutel (t) of er betaald is.
  naarkoop() { poort(() => { if (!blad.hidden) sluit(); ga('koop'); }, 'koop'); }, naarcode() { ga('koop'); },
  naarwinkel() { if (!st.wacht) st.wacht = { t: lukraak() }; st.wacht.op = Date.now(); bewaar(); location.href = '../kopen.html?t=' + st.wacht.t; },
  vulcode() { openBlad(`<h2 id="bk">Vul je code in</h2><form data-f="koopcode"><label for="koopcode">Hij staat in de mail die je na het kopen kreeg.</label><input type="text" id="koopcode" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-EFGH"></form><p class="fout" id="codefout" role="alert" hidden></p>${knop('checkcode', 'Open de app')}${knop('dicht', 'Terug', 'wit')}<a class="link" href="../code-kwijt.html">Code kwijt?</a>`); $('koopcode').focus(); },
  async checkcode() { const i = $('koopcode'), k = blad.querySelector('[data-a=checkcode]'); if (!i || k.disabled) return; if (i.value.replace(/[^a-z0-9]/gi, '').length !== 8) return schud(i); k.disabled = true; const r = await vraagKoop({ code: i.value }); if (!$('koopcode')) return; k.disabled = false; if (r.code) return opengezet(r); const f = $('codefout'); f.hidden = false; f.textContent = CODEFOUT[r.fout] || CODEFOUT.storing; },
  kopieercode() { navigator.clipboard.writeText(st.koop.code).then(() => toast('Gekopieerd'), () => toast(st.koop.code)); },
  deel() { poort(() => openBlad(`<h2 id="bk">Deel de app</h2><p>Stuur hem naar andere ouders, of zet hem op je eigen pagina.</p>${knop('deelnu', 'Kies een app')}${knop('dicht', 'Terug', 'wit')}`)); },
  deelnu() { delen({ title: 'Schat in Huis', text: 'Leuk voor een regenmiddag of kinderfeestje: een speurtocht door je eigen huis. Je maakt vier foto’s en verstopt een schat. De eerste speurtocht is gratis, daarna kost de app € 14,99, één keer:', url: ADRES }); },
  nodig() { const t = tocht(st.id); kaart = null; openBlad(`<h2 id="bk">Uitnodiging</h2><img id="kaartje" class="kaartje" alt="Uitnodiging voor de speurtocht van ${esc(t.naam)}" hidden><div><label for="wanneer">Wanneer is het?</label><input type="text" id="wanneer" maxlength="40" autocomplete="off" enterkeyhint="done" placeholder="Zaterdag 9 januari, 14.00 uur" value="${esc(t.wanneer || '')}"></div>${knop('stuurpoort', 'Deel de uitnodiging')}${knop('kopieer', 'Kopieer de tekst met de link', 'wit')}${knop('dicht', 'Terug', 'wit')}`); toonKaart(); },
  stuurpoort() { poort(() => { A.nodig(); const b = blad.querySelector('[data-a=stuurpoort]'); b.dataset.a = 'stuurkaart'; b.textContent = 'Kies een app'; }); },
  kopieer() { poort(() => { const t = tocht(st.id); A.nodig(); navigator.clipboard.writeText(nodigTekst(t)).then(() => toast('Gekopieerd. Plak het in een bericht.'), () => toast(ADRES)); }); },
  async stuurkaart() { await toonKaart(); const t = tocht(st.id), d = kaart && { files: [kaart], title: 'Speurtocht bij ' + t.naam, text: nodigTekst(t) }; if (d && navigator.canShare && navigator.canShare(d)) return delen(d); if (kaart) { const a = document.createElement('a'); a.href = URL.createObjectURL(kaart); a.download = kaart.name; a.click(); toast('De uitnodiging is bewaard als afbeelding.'); } },
  uitleg() { try { wek(); } catch (e) {} toonUitleg(); },
  hoi(d, el) { const t = st.waar === 'maak' ? st.maak : /spel|einde|kaart|schat$/.test(st.waar) ? nu() : tocht(st.id); el.classList.remove('spring'); void el.offsetWidth; el.classList.add('spring'); tok(); if (st.waar === 'spel' && st.spel.fase === 'raadsel' && !st.spel.op && !kleuter(t, st.spel.i)) return A.zegje(); if (NIEUW_KLAAR) zeg([t.thema + '-hoi']); },
  // De drie plekken onderin.
  tab(d) { if (d.id !== st.waar) ga(d.id); }, naarhoek() { ga('hoek', 'terug'); }, naarouders() { ga('ouders', 'terug'); }, tips() { ga('tips'); },
  hulpspel() { openBlad(`<h2 id="bk">Zit een kind vast?</h2><p>Eerst helpt de knop Hint. Lukt het nog niet, tik dan op pauze en houd “Voor ouders” even vast. Daar staat het antwoord.</p><p>Je kunt daar ook een foto goedkeuren.</p>${knop('dicht', 'Begrepen')}`); },
  // Een nieuwe speurtocht begint altijd bij de eerste vraag.
  begin1(m, stap = 'wie') { if (!blad.hidden) sluit(); gat = null; st.maak = Object.assign(leeg(), m); st.stap = stap; maakVan = /^(beheer|einde|hoek)$/.test(st.waar) ? st.waar : 'begin'; if (stap === 'route') vulRoute(st.maak); ga('maak'); },
  nieuw(d) { if (d && /^klad\d/.test(d.id)) pakKlad(d.id); const k = klad(); if (!k || k.weg || k.om) { if (k && k.om) st.maak = null; bergKlad(); return A.begin1({}); } if (!blad.hidden) sluit(); gat = null; st.stap = 'wie'; maakVan = st.waar === 'beheer' ? 'beheer' : 'begin'; ga('maak'); },
  nieuwleeg() { bergKlad(); A.begin1({}); },
  omdraaien() { if (klad() && klad().om) st.maak = null; bergKlad(); A.begin1({ om: true, lft: '8-10' }); },
  nogkeer() { openBlad(`<h2 id="bk">Nog een keer zoeken</h2><p>Vraag een ouder om te helpen. Die verstopt de schat opnieuw.</p><button class="balk" data-a="nogeens"><span>Zelfde plekken<small>Andere volgorde, geen nieuwe foto’s</small></span>${I.verder}</button><button class="balk vast lang" data-a="nieuweplekken" data-vast="nieuweplekken">${I.slot}<span>Nieuwe plekken<small>Voor ouders: houd vast</small></span></button>${knop('dicht', 'Terug', 'wit')}`); },
  nieuweplekken() { const t = nu(), l = TH.filter(x => x.id !== t.thema && isEr(x.id + '-v0')); bergKlad(); A.begin1({ thema: pak(l, Math.floor(Math.random() * 99)).id, buiten: heeftTuin() && (!!t.buiten || alleenTuin(t)), niet: t.plekken, naam: t.naam, kids: t.kids.slice(), lft: t.lft, lfts: t.lfts && t.lfts.slice(), oudOk: 1, auto: 1 }, 'route'); },
  nuzoek() { const g = levend(st.tochten).find(x => !x.om); bergKlad(); A.begin1(g ? { naam: g.naam, kids: g.kids.slice(), lft: g.lft, lfts: g.lfts && g.lfts.slice(), oudOk: 1, auto: 1 } : {}); },
  eigen1() { const g = st.spel; st.spel = null; if (g && g.id === 'voorbeeld') wisFotos('voorbeeld/'); st.waar = 'begin'; A.nieuw(); },
  nogkind() { st.maak.nog = true; toonScherm(); $('kid').focus(); },
  zoeker(d) { const m = st.maak; m.anders = !d.id; m.naam = d.id; fout = ''; if (d.id) return volgendeStap(); toonScherm(); $('naam').focus(); },
  // Binnen of in de tuin. Wat er in de tuin staat, onthoudt de app voor de volgende keer.
  speelplek(d) { const m = st.maak; if (!!m.buiten !== !!d.id) m.plekken = []; m.buiten = !!d.id; if (m.buiten) m.tuinL = m.tuinL || (st.tuin || []).slice(); volgendeStap(); },
  tuinplek(d) { const m = st.maak, l = m.tuinL = m.tuinL || [], i = l.indexOf(d.id); if (i < 0) l.push(d.id); else l.splice(i, 1); m.plekken = []; toonScherm(); },
  tuintips() { openBlad(`<h2 id="bk">Tips voor buiten</h2><ul class="ideeen"><li><b>Doe de schat in een dicht zakje.</b> Dan blijft hij droog en komen er geen mieren bij.</li><li><b>Chocola smelt in de zon.</b> Kies iets anders, of een plek in de schaduw.</li><li><b>Ga met de zon in je rug staan</b> als je een foto maakt. Dan herkent de app de plek het best.</li><li><b>Maak de foto’s vlak voor het spelen.</b> Dan staat alles nog op zijn plek.</li><li><b>Maak foto’s vanaf de grond.</b> Dus niet vanaf de trampoline of de glijbaan.</li><li><b>Doe het hek dicht en blijf erbij.</b> Kies geen plek bij een vijver, een zwembadje, de barbecue of de straat.</li><li><b>Speel als het licht is.</b> In het donker ziet de camera te weinig.</li></ul>${knop('dicht', 'Klaar')}`); },
  routeanders() { const m = st.maak; m.plekken = snelleRoute(m.plekken, m.buiten, m.kids.length > 3 ? 5 : 4); toonScherm(); }, zelfkiezen() { st.stap = 'plekken'; ga('maak'); },
  ruil(d) { const m = st.maak; wisselI = +d.i; openBlad(`<h2 id="bk">Wat komt er in plaats van ${esc(de(m.plekken[wisselI]))}?</h2><div class="tegels">${PLEKKEN().filter(p => !m.plekken.includes(p.id)).sort((a, b) => m.buiten ? (b.room === 'buiten') - (a.room === 'buiten') : 0).map(p => `<button class="tegel" data-a="ruilnaar" data-id="${p.id}">${icoon(p.id)}<span>${lab(p.label)}</span></button>`).join('')}</div><form class="rij" data-f="wissel"><input type="text" id="wissel" maxlength="16" aria-label="Naam van je eigen plek" autocomplete="off" enterkeyhint="send" placeholder="Eigen plek, zoals piano"><button class="knop wit">Kies</button></form>${knop('dicht', 'Terug', 'wit')}`); },
  ruilnaar(d) { const m = st.maak; if (m.plekken.some(p => p.toLowerCase() === d.id.toLowerCase())) return toast('Die plek zit al in de route.'); m.plekken[wisselI] = d.id; sluit(); toonScherm(); },
  plekkenklaar() { voegToe('eigen'); const m = st.maak; if (m.plekken.length < 3) { fout = `Kies er nog ${3 - m.plekken.length}, dan is de route lang genoeg.`; return toonScherm(); } st.stap = m.id ? 'overzicht' : 'route'; ga('maak', 'terug'); },
  routeklaar() {
    const m = st.maak; if (!m.naam.trim()) { st.stap = 'wie'; return ga('maak', 'terug'); } m.naam = m.naam.trim(); if (m.om) st.omgedraaid = 1; if (st.spel && st.spel.eind) st.spel = null;
    for (const k of ['anders', 'nog', 'niet', 'tuinL', 'oudOk', 'vastThema', 'sleutel', 'auto']) delete m[k]; m.ligt = 0; m.id = 't' + Date.now(); st.tochten.unshift(m); st.id = zicht = m.id; st.maak = null; pakKlad(); ga('tocht'); zetKlaar(m);
  },
  // Nog geen foto gemaakt? Dan gaat Terug naar de route, met alles wat je hebt gekozen.
  terugroute() { const t = tocht(st.id); bergKlad(); st.tochten = st.tochten.filter(x => x !== t); delete t.id; delete t.ligt; t.oudOk = 1; st.maak = t; st.stap = 'route'; maakVan = 'begin'; ga('maak', 'terug'); },
  // Een plek die er niet is, ruil je meteen.
  tochtterug() { app.querySelector('.top .rond').click(); },
  geenplek() { const t = tocht(st.id); wisselI = t.plekken.findIndex(p => !foto.has(refK(t, p))); A.andereplek(); },
  opties() {
    const t = tocht(st.id); openBlad(`<h2 id="bk">Meer opties</h2><button class="balk" data-a="naarplekken"><span>Foto’s en plekken<small>Nieuwe foto of een andere plek</small></span>${I.verder}</button><button class="balk" data-a="games" role="switch" aria-checked="${t.games !== false}">Spelletjes tussendoor<b class="schuif ${t.games !== false ? 'aan' : ''}"></b></button>${metTuin(t) ? `<button class="balk" data-a="tuintips">Tips voor buiten${I.verder}</button>` : ''}<button class="balk" data-a="nodig">Uitnodiging maken${I.verder}</button><button class="balk" data-a="nogeens"><span>Andere volgorde<small>En nieuwe puzzels. De schat kan verhuizen.</small></span>${I.verder}</button>${t.album ? `<button class="balk" data-a="album">Album van de vorige keer${I.verder}</button>` : ''}<div class="rij">${knop('wijzig', I.potlood + 'Wijzigen', 'wit groei')}${knop('weg', I.bak + 'Weggooien', 'wit groei')}</div>${knop('dicht', 'Terug')}`);
  },
  naarplekken() { sluit(); ga('plekken'); },
  straks() { st.spel.straks = 1; ga('einde'); zeg(['a-smiley'], .6); },
  instellingen() { const van = st.waar; if (!blad.hidden) sluit(); if (van !== 'beheer') st.instVan = van; ga('instellingen'); },
  waarfotos() { openBlad(`<h2 id="bk">Waar blijven mijn foto’s?</h2><p>Alleen op ${HIER}, in deze app. Ze worden nergens heen gestuurd, ook niet naar de maker van de app.</p><p>Ze staan dus ook niet in je fotoalbum, en ze verhuizen niet mee naar een andere telefoon. Een album bewaren? Open het in de Schatkamer en tik op Deel.</p><p>Gooi je een speurtocht of album weg, dan kun je die nog een week terughalen. Daarna zijn de foto’s echt weg. Haal je de app van je telefoon, dan zijn ze meteen weg.</p>${knop('dicht', 'Begrepen')}`); },
  insterug() { if (st.spel && st.spel.fase === 'kijkt') st.spel.fase = 'raadsel'; ga(st.instVan || 'begin', 'terug'); },
  filmbij() { st.film = st.film === 'uit' ? 'aan' : 'uit'; opnieuw(); },
  beheer() { const van = st.beheerVan = st.waar; ruimOp(); ga('beheer'); if (van === 'kamer' && $('albums')) $('albums').scrollIntoView(); },
  beheerterug() { ga(st.beheerVan || 'begin', 'terug'); },
  proefstem(d) { const was = st.geluid; st.geluid = true; leesOf([stemMap(d.w) + 'voorbeeld']); st.geluid = was; },
  kiesstem(d) { st.stem = d.w; st.geluid = true; stil(); hoor(); opnieuw(); zeg([stemMap(d.w) + 'voorbeeld']); const t = st.spel ? nu() : tocht(st.id); if (t) zetKlaar(t); },
  noot(d, el) { zetMuziek(((st.geluid ? muziekStand() : 0) + 2) % 3); document.querySelectorAll('.nootknop').forEach(k => { const v = document.createElement('div'); v.innerHTML = nootknop(); const n = v.firstChild, zelf = k === el; n.style.cssText = k.style.cssText; k.replaceWith(n); if (zelf) n.focus({ preventScroll: true }); }); { const n = st.geluid ? muziekStand() : 0; toast('Muziek en geluidjes: ' + STANDEN[n] + (n ? '' : '. De stem leest nog wel voor.')); } },
  muziekstand(d) { zetMuziek(STANDEN.indexOf(d.id)); if (!blad.hidden) { A.pauze(); blad.querySelector('[data-a=muziekstand][aria-pressed=true]').focus({ preventScroll: true }); } else opnieuw(); },
  groot(d, el) { const y = el ? el.getBoundingClientRect().top : 0; st.groot = !st.groot; opnieuw(); const m = app.querySelector('.mid'), n = app.querySelector('[data-a=groot]'); if (el && m && n) m.scrollTop += n.getBoundingClientRect().top - y; },
  geenstem() { st.geluid = !st.geluid; zelfde = { t: Date.now(), x: raakt.x, y: raakt.y }; if (!st.geluid) stil(); hoor(); if (blad.hidden) return opnieuw(); toonScherm(); A.pauze(); blad.querySelector('[data-a=geenstem]').focus({ preventScroll: true }); },
  smiley(d) { st.spel.smiley = +d.i; const t = nu(); if (t !== VB) t.smiley = +d.i; toonScherm(); },
  terugblik() {
    const t = st.waar === 'einde' ? nu() : tocht(st.id), h = thema(t.thema), l = t.plekken.map((p, i) => ({ f: foto.get(kidK(t, i)), n: naam(p) })); let i = -1, klok;
    const beeldje = k => k < 0 ? `<div class="tb-tekst">${figuurSvg(t.thema, 'blij')}<h1>Het avontuur van ${esc(D.list([t.naam].concat(t.kids)))}</h1></div>` : k < l.length ? `<div class="tb-foto z${k % 3}" ${l[k].f ? `style="${bg(l[k].f.url)}"` : ''}>${l[k].f ? '' : icoon(t.plekken[k])}</div><p class="tb-naam">${esc(l[k].n)}</p>` : `<div class="tb-tekst">${figuurSvg(t.thema, 'blij')}<h1>Schat gevonden!</h1><p>${titel(kleuter(t) ? 1 : (t.album || st.spel.sterren).reduce((a, b) => a + (b || 0), 0) / (l.length * 3))}</p></div>`;
    game.innerHTML = `<div class="terugblik" style="--z:${h.acc}"><div class="tb-vak"></div><button class="over" data-s="dicht">Sluiten</button></div>`; game.hidden = false; app.inert = true; hoor(); const v = game.querySelector('.tb-vak');
    const dicht = () => { clearTimeout(klok); nuWissel(); game.onclick = null; game.hidden = true; game.innerHTML = ''; app.inert = false; hoor(); }, toonB = () => { if (i > l.length) return dicht(); v.innerHTML = beeldje(i); if (i === l.length) effect('sterren'); i++; klok = setTimeout(toonB, i > l.length ? 3800 : 2600); };
    game.onclick = e => { if (e.target.closest('[data-s=dicht]')) dicht(); }; toonB();
  },
  ouders() { ga('ouders'); },
  schatidee(d) { const nuK = d && d.id || 'Lekkers', t = tocht(st.id); openBlad(`<h2 id="bk">Wat leg je in de schat?</h2><div class="keuze4">${Object.keys(SCHAT).map(k => `<button data-a="schatidee" data-id="${k}" aria-pressed="${k === nuK}">${k === 'Samen' ? 'Samen doen' : k}</button>`).join('')}</div><ul class="ideeen">${SCHAT[nuK].map(x => `<li>${x}</li>`).join('')}</ul><p class="stil">${/Lekkers|Feestje/.test(nuK) ? 'Vraag bij andere kinderen eerst naar allergieën. Geef kleine kinderen geen hele noten, druiven of harde snoepjes.' : nuK === 'Samen' ? 'De bonnen kun je ook printen, of gewoon zelf schrijven.' : 'Speel je met kinderen onder de 3 erbij? Kies dan niets met kleine onderdelen.'}</p>${nuK === 'Samen' ? '<a class="knop wit" href="print.html?w=bon" target="_blank" rel="noopener">Print de bonnen</a>' : '<a class="knop wit" href="print.html?w=kist" target="_blank" rel="noopener">Print een schatkist</a>'}${knop('dicht', 'Klaar')}`); },
  verkleedtips() { openBlad(`<h2 id="bk">Verkleden</h2><p>Alles met spullen die je al hebt. Verkleed je vooraf, dan zit iedereen er meteen in.</p><div class="kostuums">${TH.map(x => `<div><span>${figuurSvg(x.id, 'blij')}</span><p><b>${x.label}</b>${T.kostuum[x.id]}</p></div>`).join('')}</div><a class="knop wit" href="print.html?w=masker" target="_blank" rel="noopener">Print een masker</a>${knop('dicht', 'Klaar')}`); },
  printen() { const p = (w, a, b) => `<a class="balk" href="print.html?w=${w}${st.id && tocht(st.id) ? '&t=' + tocht(st.id).thema : ''}" target="_blank" rel="noopener"><span>${a}<small>${b}</small></span>${I.verder}</a>`; openBlad(`<h2 id="bk">Om te printen</h2><p>De app werkt helemaal zonder printer. Dit is een extraatje.</p>${p('kist', 'Schatkist om te vouwen', 'Kleuren, knippen, plakken. Past om een klein cadeautje.')}${p('masker', 'Masker', 'Van je favoriete figuur, met gaten voor de ogen.')}${p('kleur', 'Kleurplaat', 'Voor als de schat gevonden is.')}${p('bon', 'Tegoedbonnen', 'Een schat die je samen doet.')}${knop('dicht', 'Klaar', 'wit')}`); },
  feestje() { openBlad(`<h2 id="bk">Kinderfeestje</h2><ul class="ideeen"><li><b>Eén telefoon is genoeg.</b> Vul alle namen in. De app zegt steeds wie aan de beurt is: raadsel, foto of voordoen. De rest rent mee.</li><li><b>Kies vijf plekken.</b> Met zeven kinderen is iedereen dan twee keer aan de beurt.</li><li><b>Jij geeft de telefoon door.</b> Zo blijft het eerlijk.</li><li><b>De schat:</b> voor ieder kind evenveel.</li><li><b>Na afloop:</b> kleurplaten. Dan is het rustig als de ouders komen.</li></ul>${knop('nieuw', 'Maak een speurtocht')}${knop('dicht', 'Terug', 'wit')}`); },
  leeftijden() { openBlad(`<h2 id="bk">Wat past bij welke leeftijd?</h2><div class="kostuums"><div><p><b>4 en 5 jaar</b>Plaatjes, een kleine puzzel, grote knoppen. De stem vertelt wat ze moeten doen. Blijf in de buurt.</p></div><div><p><b>6 en 7 jaar</b>Rijmpjes, fotopuzzels en geheimschrift. De meeste kinderen redden het samen.</p></div><div><p><b>8 tot en met 10 jaar</b>Geheimschrift met inktvlekken, gehusselde letters en een kluiscode die ze onderweg verdienen.</p></div><div><p><b>Verschillende leeftijden?</b>Tik bij de leeftijd op Ze zijn niet even oud. Dan krijgt ieder kind raadsels die passen.</p></div></div>${knop('dicht', 'Klaar')}`); },
  atelier() { if (st.waar === 'einde') { st.model = nu().thema; st.atelierVan = 'einde'; } else st.atelierVan = 'hoek'; ga('atelier'); }, atelierterug() { ga(st.atelierVan === 'einde' && st.spel ? 'einde' : 'hoek', 'terug'); },
  anderfiguur() { openBlad(`<h2 id="bk">Wie wil je kleuren?</h2><div class="stickers kiesfig">${TH.map(x => `<button data-a="model" data-id="${x.id}"><span>${figuurSvg(x.id, 'blij')}</span>${T.figuur[x.id][0]}</button>`).join('')}</div>${knop('dicht', 'Terug', 'wit')}`); },
  model(d) { sluit(); st.model = d.id; ga('atelier'); },
  verf(d) { st.verf = d.c; tok(); toonScherm(); },
  vlak(d) { gewist = null; const id = st.model || 'onderwater'; st.kunst = st.kunst || {}; const k = st.kunst[id] = st.kunst[id] || {}; k.v = k.v || {}; k.v[d.i] = st.verf || VERF[0]; toon([[523, 587, 659, 784, 880][(parseInt(d.i, 10) || 0) % 5]]); toonScherm(); },
  kleed(d) { gewist = null; const id = st.model || 'onderwater'; st.kunst = st.kunst || {}; const k = st.kunst[id] = st.kunst[id] || {}, l = k.op = k.op || [], i = l.indexOf(d.id); if (i >= 0) l.splice(i, 1); else { if (/hoed|kroon/.test(d.id)) k.op = l.filter(x => !/hoed|kroon/.test(x)); k.op.push(d.id); } toon([784]); toonScherm(); },
  schoon() { const id = st.model || 'onderwater', k = (st.kunst || {})[id]; if (!heeftVerf(k)) return; gewist = { id, k }; delete st.kunst[id]; toonScherm(); },
  haalterug() { if (gewist) { st.kunst = st.kunst || {}; st.kunst[gewist.id] = gewist.k; gewist = null; } toonScherm(); },
  async bewaarkunst() { kaart = await maakKunst(); goed(); const u = URL.createObjectURL(kaart); openBlad(`<h2 id="bk">Wat een kunstwerk!</h2><img class="kaartje breed" alt="Je gekleurde figuur" src="${u}">${knop('stuuraandenken', 'Bewaren of delen')}${knop('dicht', 'Verder kleuren', 'wit')}`); },
  schatkamer() { ga('kamer'); }, naarkamer() { ga('kamer', 'terug'); }, albumopen(d) { st.id = d.id; ga('album'); },
  aandenken() {
    const t = st.waar === 'einde' ? nu() : tocht(st.id), fam = soortKaart === 'familie'; kaart = null;
    openBlad(`<h2 id="bk">Laat het zien</h2><div class="keuze2"><button data-a="sociaal" aria-pressed="${!fam}">Voor iedereen</button><button data-a="familie" aria-pressed="${fam}">Voor de familie</button></div><img id="kaartje" class="kaartje ${fam ? 'breed' : 'hoogk'}" alt="${fam ? 'Collage met de foto’s van de speurtocht' : 'Plaat zonder foto’s en namen'}" hidden><p class="stil">${fam ? 'Met foto’s uit jullie huis en namen. Stuur hem alleen naar mensen die je kent.' : 'Zonder foto’s en namen. Geschikt voor Instagram, Facebook of WhatsApp.'}</p>${knop('stuuraandenken', 'Bewaren of delen')}${knop('dicht', 'Terug', 'wit')}`); toonAandenken(t);
  },
  stuuraandenken() { if (!teJong && magTot > Date.now()) return A.nudelen(); poort(() => openBlad(`<h2 id="bk">Klaar om te delen</h2><p>Kies hierna zelf waar hij heen gaat, bijvoorbeeld WhatsApp, Instagram of je fotoalbum.</p>${knop('nudelen', 'Kies een app')}${knop('dicht', 'Terug', 'wit')}`)); },
  async nudelen() { if (!kaart) return; const d = { files: [kaart] }; if (navigator.canShare && navigator.canShare(d)) return delen(d); const a = document.createElement('a'); a.href = URL.createObjectURL(kaart); a.download = kaart.name; a.click(); toast('Het aandenken is bewaard als afbeelding.'); },
  open(d) { st.id = d.id; zicht = null; ga(d.id === 'voorbeeld' ? 'geef' : 'tocht'); zetKlaar(tocht(d.id)); }, kijken() { zicht = st.id; delete tocht(st.id).opnieuw; toonScherm('in'); }, naarbegin() { ga('begin', 'terug'); }, naartocht() { ga(st.id === 'voorbeeld' ? 'begin' : 'tocht', 'terug'); }, album() { if (!blad.hidden) sluit(); ga('album'); },
  hervat() { if (!blad.hidden) sluit(); if (st.spel.fase === 'kijkt') st.spel.fase = 'raadsel'; ga(st.spel.eind ? 'einde' : 'spel'); wakker(true); },
  installeer() { openBlad(`<h2 id="bk">Op je beginscherm</h2><ol><li>Tik in Safari op de deelknop: het vierkantje met de pijl omhoog. Zie je hem niet, tik dan eerst op de drie puntjes.</li><li>Kies <b>Zet op beginscherm</b>. Staat het er niet, scrol dan omlaag of tik op meer.</li><li>Laat <b>Open als webapp</b> aan staan als je dat ziet, en tik op <b>Voeg toe</b>.</li></ol>${knop('dicht', 'Begrepen')}`); },
  thema(d) { st.maak.thema = d.id; hoor(); volgendeStap(); },
  lft(d) { const m = st.maak; m.lft = d.id; m.lfts = null; m.oudOk = 1; volgendeStap(); }, kidweg(d) { const m = st.maak; m.kids.splice(+d.i, 1); m.nog = true; if (m.lfts) { m.lfts.splice(+d.i + 1, 1); jongste(m); } toonScherm(); },
  nietgelijk() { const m = st.maak; m.lfts = m.lfts ? null : [m.naam].concat(m.kids).map(() => m.lft); toonScherm(); },
  lftk(d) { const m = st.maak; m.lfts[+d.i] = d.id; jongste(m); toonScherm(); },
  plek(d) { const l = st.maak.plekken, i = l.indexOf(d.id); fout = ''; if (i >= 0) { l.splice(i, 1); gat = st.maak.id ? { i, id: d.id } : null; } else if (l.length < 8) { if (gat && gat.id !== d.id) l.splice(gat.i, 0, d.id); else l.push(d.id); gat = null; } else fout = 'Acht plekken is het maximum. Tik er eerst een uit.'; toonScherm(); },
  schud() { const m = st.maak, o = m.plekken.join(); for (let k = 0; k < 9 && m.plekken.join() === o; k++) m.plekken = D.makeRng(Math.random()).shuffle(m.plekken); toonScherm(); },
  naarstap(d) { st.stap = d.id; ga('maak'); },
  maakterug() {
    const m = st.maak, l = stappen(m), i = l.indexOf(st.stap); fout = '';
    if (st.stap === 'plekken') { if (m.plekken.length < 3) m.plekken = m.id ? vind(m.id).plekken.slice() : []; vulRoute(m); st.stap = m.id ? 'overzicht' : 'route'; return ga('maak', 'terug'); }
    if (m.id && st.stap !== 'overzicht') { st.stap = 'overzicht'; return ga('maak', 'terug'); }
    if (m.id) { st.id = m.id; st.maak = null; pakKlad(); return ga(maakVan === 'beheer' ? maakVan : 'tocht', 'terug'); }
    if (i > 0) { st.stap = l[i - 1]; return ga('maak', 'terug'); } if (m.auto) { st.maak = null; pakKlad(); } /* alleen overgenomen namen: niets om te bewaren */ ga(maakVan === 'einde' && !(st.spel && st.spel.eind) ? 'begin' : maakVan, 'terug');
  },
  maakverder() {
    const m = st.maak; if (st.stap === 'wie') { if ($('kid')) voegToe('kid'); if (!m.naam.trim() && m.kids.length) m.naam = m.kids.shift(); if (!m.naam.trim()) { fout = m.om ? 'Vul in wie er gaat zoeken.' : 'Vul eerst een naam in.'; toonScherm(); $('naam').focus(); return; } if (m.lfts && m.lfts.length !== m.kids.length + 1) m.lfts = null; }
    if (st.stap === 'tuin') { if ((m.tuinL || []).length < 3) return schud(app.querySelector('.voet .knop')); st.tuin = m.tuinL.slice(); } volgendeStap();
  },
  maakklaar() {
    const m = st.maak; m.naam = m.naam.trim(); const g = st.spel, o = tocht(m.id); if (!bezigMet(o) || spelPast(o, m)) return A.echtklaar();
    openBlad(`<h2 id="bk">Het spel stopt dan</h2><p>${esc(o.naam)} is bij raadsel ${g.i + 1} van ${o.plekken.length}. Dat past niet meer bij wat je hebt veranderd. De sterren van dit spel zijn dan weg.</p>${knop('nietklaar', 'Niets veranderen')}${houd('echtklaar', 'Toch opslaan', 'lang ')}`);
  },
  nietklaar() { sluit(); st.id = st.maak.id; st.maak = null; pakKlad(); ga(maakVan === 'beheer' ? maakVan : 'tocht', 'terug'); },
  echtklaar(vers) {
    if (!blad.hidden) sluit(); const m = st.maak; if (!m) return; for (const k of ['anders', 'nog', 'niet', 'tuinL', 'oudOk']) delete m[k]; if (vers !== true) { const i = st.tochten.findIndex(t => t.id === m.id), o = st.tochten[i]; if (schatNu(o) !== schatNu(m)) { m.verhuisd = true; m.ligt = 0; } st.tochten[i] = m; if (st.spel && st.spel.id === m.id && !spelPast(o, m)) { st.spel = null; wisFotos(m.id + '/spel/'); } if (o.plekken.join() !== m.plekken.join()) delete m.album; }
    st.id = zicht = m.id; st.maak = null; pakKlad(); goed(); ga('tocht');
  },
  // Wijzig en Weg, vanaf Beheer, de speurtocht of het album. Is het slot nog dicht, dan eerst even vasthouden.
  wijzig(d) {
    wegId = (d && d.id) || st.id; if (slotOpen || zicht === wegId || (st.waar === 'tocht' && !compleet(vind(wegId)))) return A.echtwijzig();
    openBlad(`<h2 id="bk">Speurtocht van ${esc(vind(wegId).naam)} wijzigen?</h2><p>Kijkt er een kind mee? De geheime plekken komen zo in beeld.</p>${knop('dicht', 'Terug')}${houd('echtwijzig', 'Wijzigen', 'lang ')}`);
  },
  echtwijzig() { if (!blad.hidden) sluit(); maakVan = st.waar; if (st.waar === 'beheer') slotOpen = true; st.id = zicht = wegId; bergKlad(); st.maak = JSON.parse(JSON.stringify(tocht(st.id))); st.stap = 'overzicht'; gat = null; ga('maak'); },
  weg(d) {
    wegId = (d && d.id) || st.id; const x = vind(wegId); if (!x || x.weg) return; if (slotOpen || zicht === wegId) return A.echtweg();
    const uit = wegId === 'stickers' ? ['Stickers en kleurplaten', plakboek(x), 'jullie speurtochten en albums'] : x.datum ? ['Album van ' + esc(x.naam), `het album met ${fotosVan([x])}`, 'jullie speurtochten en stickers'] : /^klad/.test(wegId) ? ['Deze speurtocht', 'wat je hebt ingevuld', 'al het andere'] : ['Speurtocht van ' + esc(x.naam), `de route${telFotos([x]) ? ' en ' + fotosVan([x]) : ''}`, 'jullie albums en stickers'];
    openBlad(`<h2 id="bk">${uit[0]} weggooien?</h2>${wegblijft(uit[1], uit[2])}${st.spel && st.spel.id === wegId ? '<p>Jullie zijn hem nu aan het spelen. Dat spel stopt dan ook.</p>' : ''}<p class="stil">Spijt? Je kunt het een week lang terughalen.</p>${knop('dicht', 'Bewaren')}${houd('echtweg', 'Weggooien')}`);
  },
  echtweg() {
    if (!blad.hidden) sluit(); const x = vind(wegId); if (!x) return; const rijId = gooiWeg(x); slotOpen = true; slik = Date.now() + 400; // een dubbele tik mag hem niet meteen terughalen
    if (st.waar === 'beheer') opnieuw(); else { st.beheerVan = x.datum ? 'kamer' : 'begin'; ga('beheer'); }
    naarRij(rijId, 'haalweer'); hulp.textContent = 'Weggegooid. Je kunt het een week lang terughalen.';
  },
  haalweer(d) { const x = vind(d.id); if (!x) return; const rijId = haalUitBak(x); slik = Date.now() + 400; opnieuw(); naarRij(rijId, 'weg'); hulp.textContent = 'Teruggehaald.'; },
  haalalles() { inBak().forEach(haalUitBak); opnieuw(); app.querySelector('.mid').scrollTop = 0; toast('Alles staat er weer.'); },
  allesweg() {
    const l = opsom([aantal(levend(st.tochten).length, 'speurtocht', 'speurtochten'), aantal(levend(st.albums).length, 'album', 'albums'), aantal(levend(kladden()).length, 'half ingevulde speurtocht', 'half ingevulde speurtochten')].concat(plakjes(st))), los = !l; // los: alleen nog foto's van het voorbeeld
    openBlad(`<h2 id="bk">Alles weggooien?</h2>${wegblijft(l || fotosVan([{ id: 'voorbeeld' }]) + ' van het voorbeeld', 'je instellingen')}<p class="stil">${los ? 'Dit kun je niet terugdraaien.' : 'Spijt? Je kunt alles een week lang terughalen.'}</p>${knop('dicht', 'Bewaren')}${slotOpen && !los ? knop('echtalles', 'Alles weggooien', 'wit') : houd('echtalles', 'Alles weggooien')}`);
  },
  echtalles() {
    sluit(); const nu = Date.now(); levend(st.tochten).concat(levend(st.albums), levend(kladden()), vind('stickers') || []).forEach(x => gooiWeg(x, nu)); slotOpen = true;
    if (!inBak().length) wisAlleFotos(); opnieuw(); const b = $('bak'); if (b) { b.scrollIntoView({ block: 'end' }); b.querySelector('button').focus({ preventScroll: true }); } hulp.textContent = 'Alles is weggegooid. Je kunt het een week lang terughalen.';
  },
  // Dit is de enige stap die niet terug kan. Daarom altijd vasthouden, ook als het slot al open is.
  bakleeg() { openBlad(`<h2 id="bk">Prullenbak leegmaken?</h2>${wegblijft(`${inBak().length} weggegooid${telFotos(inBak()) ? ' en ' + fotosVan(inBak()) : ''}`, 'al het andere')}<p class="stil">Dit kun je niet terugdraaien.</p>${knop('dicht', 'Terug')}${houd('echtleeg', 'Leegmaken', 'lang ')}`); },
  echtleeg() { sluit(); ruimOp(true); if (!st.tochten.length && !(st.albums || []).length) wisAlleFotos(); opnieuw(); app.querySelector('.mid').scrollTop = 0; hulp.textContent = 'De prullenbak is leeg.'; },
  // Eén plek aanpassen: een nieuwe foto, of een andere plek op dezelfde plaats in de rij. Zo blijft de schat waar hij ligt.
  reffoto(d) {
    const t = tocht(st.id), p = t.plekken[wisselI = +d.i], f = foto.get(refK(t, p)), eind = wisselI === t.plekken.length - 1; zicht = t.id;
    openBlad(`<h2 id="bk">${esc(naam(p))}</h2>${eind ? `<p class="letop">${I.kist}<span>Hier ligt de schat.</span></p>` : ''}${f ? `<div class="klein plekfoto" style="${bg(f.url)}"></div>` : ''}${knop('plekfoto', I.camera + (f ? 'Nieuwe foto' : 'Foto maken'))}${knop('andereplek', I.wissel1 + 'Andere plek', 'wit')}${knop('dicht', 'Terug', 'wit')}`);
  },
  plekfoto() { sluit(); refFoto(wisselI); },
  andereplek() {
    const t = tocht(st.id), g = st.spel, eind = wisselI === t.plekken.length - 1, vrij = PLEKKEN().filter(p => !t.plekken.includes(p.id)).sort((a, b) => buitenPlek(t.plekken[wisselI]) ? (b.room === 'buiten') - (a.room === 'buiten') : 0);
    openBlad(`<h2 id="bk">${eind ? 'Waar leg je de schat dan?' : `Wat komt er in plaats van ${esc(de(t.plekken[wisselI]))}?`}</h2>${eind ? `<p class="letop">${I.kist}<span>De schat verhuist mee naar de nieuwe plek.</span></p>` : ''}${g && g.id === t.id && wisselI <= g.i ? '<p>Jullie zijn hem nu aan het spelen. Dat spel stopt dan.</p>' : ''}
      <div class="tegels">${vrij.map(p => `<button class="tegel" data-a="wisselnaar" data-id="${p.id}">${icoon(p.id)}<span>${lab(p.label)}</span></button>`).join('')}</div>
      <form class="rij" data-f="wissel"><input type="text" id="wissel" maxlength="16" aria-label="Naam van je eigen plek" autocomplete="off" enterkeyhint="send" placeholder="Eigen plek, zoals piano"><button class="knop wit">Kies</button></form>${knop('dicht', 'Terug', 'wit')}`);
  },
  wisselnaar(d) {
    const t = tocht(st.id), g = st.spel, i = wisselI; if (t.plekken.some(p => p.toLowerCase() === d.id.toLowerCase())) return toast('Die plek zit al in de route.');
    t.plekken[i] = d.id; if (i === t.plekken.length - 1) { t.verhuisd = true; t.ligt = 0; }
    if (g && g.id === t.id && i <= g.i) st.spel = null; if (!st.spel || st.spel.id !== t.id) { wisFotos(t.id + '/spel/'); delete t.album; }
    sluit(); toonScherm(); if (!foto.has(refK(t, d.id))) refFoto(i);
  }, volgendefoto() { volgendeRef(); },
  // Bij 4 en 5 jaar leest de stem het begin vanzelf voor: zij lezen nog niet.
  naargeef() { const t = tocht(st.id); if (zicht === t.id) t.ligt = 1; zicht = null; ga('geef'); zetKlaar(t); if (kleuter(t)) { zeg([beginId(t)], .5); } },
  leesbegin() { leesOf([beginId(tocht(st.id))]); },
  start() {
    if (st.id === 'voorbeeld') { if (st.spel && st.spel.id !== 'voorbeeld' && tocht(st.spel.id)) st.opzij = st.spel; return A.echtstart(); } // het voorbeeld zet een lopende speurtocht opzij
    if (!bezigMet()) return A.echtstart(); const g = st.spel, t = tocht(g.id), zelf = g.id === st.id;
    openBlad(`<h2 id="bk">${zelf ? 'Opnieuw beginnen?' : 'Er loopt nog een speurtocht'}</h2><p>${esc(t.naam)} is bij raadsel ${g.i + 1} van ${t.plekken.length}. Begin je ${zelf ? 'opnieuw' : 'een andere'}, dan zijn die sterren weg.</p>${knop('hervat', I.speel + 'Verder met ' + esc(t.naam))}${houd('echtstart', zelf ? 'Opnieuw beginnen' : 'Toch beginnen', 'lang ')}`);
  },
  echtstart() { if (!blad.hidden) sluit(); zicht = null; const t = tocht(st.id); wisFotos(t.id + '/spel/'); delete t.album; delete t.verhuisd; st.keer = (st.keer || 0) + 1; st.spel = { id: t.id, i: 0, sterren: [], begin: Date.now(), lijn: (st.keer - 1) % 3 }; nieuweBeurt(); ga('kaart'); wakker(true); },
  // Wat de figuur erbij vertelt: een tik op de figuur of op de puntjes opent en sluit de tekstballon.
  zegje() { const g = st.spel; g.zeg = !g.zeg; toonScherm(); const f = app.querySelector('.figuur'); if (f) f.classList.add('spring'); if (g.zeg) zeg([verhaalNr(nu(), g.i)]); else stil(); },
  eerst(d, el) { schud(el); toast('Los eerst de puzzel op'); },
  lees() { leesOf(st.spel.op ? ['a-ren'] : leesIds()); }, leesopdracht() { leesOf([taakNr(nu(), st.spel.i)]); },
  hint(d) {
    const g = st.spel, t = nu(); g.hint = eigen(t.plekken[g.i]) ? 2 : g.hint + 1; nuWissel(); if (kleuter(t, g.i) && g.hint > 1) return opgelost();
    toonScherm(); const el = app.querySelector('.tip'); if (el) el.scrollIntoView({ block: 'nearest' });
    if (st.geluid) zeg([g.hint > 1 ? 'a-kijk' : 'a-hint'], 0.2);
  },
  tipkies(d, el) { if (st.spel.op) return; if (d.id === nu().plekken[st.spel.i]) opgelost(); else schud(el); },
  groter() { if (st.spel.gat < 2) { st.spel.gat++; tok(); toonScherm(); } else opgelost(); },
  alleen(d, el) { if (st.spel.op) return; if (d.id === nu().plekken[st.spel.i]) opgelost(); else schud(el); },
  stukje(d) { const g = st.spel, j = +d.i; if (g.op) return; if (g.kies == null) g.kies = j; else { if (g.kies !== j) { const v = (g.vol || puzzel(nu(), g.i).p0).slice(); [v[j], v[g.kies]] = [v[g.kies], v[j]]; g.vol = v; } g.kies = null; if (g.vol && g.vol.every((x, k) => x === k)) return opgelost(); } tok(); toonScherm(); },
  letter(d, el) { const g = st.spel, q = puzzel(nu(), g.i), k = g.let || 0; if (d.id !== q.w[k]) return schud(el); g.let = k + 1; if (d.j) g.gebruikt = (g.gebruikt || []).concat(+d.j); if (g.let === q.w.length) opgelost(); else { tok(); toonScherm(); } },
  kiek() { kidFoto(); }, raadsel() { st.spel.fase = 'raadsel'; ga('spel', 'terug'); }, vergelijk() { st.spel.fase = 'naast'; ga('spel'); }, tochgoed() { const t = nu(); const kl = kleuter(t, st.spel.i); if (laatste && t !== VB && !kl) zetFoto(refK(t, t.plekken[st.spel.i]) + '+', laatste.u, laatste.k); gevonden(kl ? 3 : Math.max(1, 3 - st.spel.hint)); },
  doemee() {
    const g = st.spel, i = g.i, v = app.querySelector('.dansvak'), a = v.querySelector('.aftel'); app.querySelector('.voet').style.visibility = 'hidden'; v.classList.add('bezig'); a.hidden = false; danst = true; hoor(); let n = 10;
    const tel = () => { if (st.spel !== g || g.i !== i || !v.isConnected) { danst = false; return hoor(); } if (n === 0) { g.gedaan = true; danst = false; hoor(); goed(); return toonScherm(); } a.textContent = n--; if (!blad.hidden) n++; setTimeout(tel, 850); }; tel();
  },
  tikkist() { const g = st.spel; g.tik = (g.tik || 0) + 1; effect('kist' + Math.min(3, g.tik)); if (g.tik < 3) hoor(); if (navigator.vibrate) navigator.vibrate(g.tik > 2 ? [60, 40, 120] : 40); toonScherm(); if (g.tik > 2) { confetti('schat'); setTimeout(hoor, 3100); } },
  schatgevonden() { st.spel.schat = 1; if (!heeftApp() && st.spel.id !== 'voorbeeld') st.gratisOp = 1; A.volgende(); },
  volgende() {
    const g = st.spel, t = nu(), l = g.i === t.plekken.length - 1;
    if (t.games !== false && g.game !== g.i && (l || g.i % 2 === 0)) { g.game = g.i; if (!l) st.beurt = (st.beurt || 0) + 1; return speelSpel(l ? t.lft === '8-10' ? 'cijfers' : 'slot' : SPEL[(st.beurt - 1) % SPEL.length], A.volgende); }
    if (l && !g.schat) { g.tik = 0; ga('schat'); wakker(true); return; }
    if (l) {
      const niveau = (st.stickers || {})[t.thema] || 0; g.niveau = Math.min(3, niveau + 1); g.nieuw = niveau < 3; st.stickers = Object.assign({}, st.stickers, { [t.thema]: g.niveau }); g.eind = Date.now(); if (t !== VB) {
        t.ligt = 0; t.album = g.sterren.map(x => x || 0); t.bonus = g.bonus || 0; const a = Object.assign(JSON.parse(JSON.stringify(t)), { id: 'a' + g.eind, datum: g.eind, lijn: g.lijn || 0 }); t.plekken.forEach((p, i) => kopieFoto(kidK(t, i), kidK(a, i)));
        st.albums = [a].concat(st.albums || []); for (let o; levend(st.albums).length > 24;) { o = levend(st.albums).pop(); wisFotos(o.id + '/'); st.albums = st.albums.filter(x => x !== o); }
      } ga('einde'); wakker(false); confetti(); zeg(['a-einde', `e-${(g.lijn || 0) % 3}-eind`], 2.4); } else { g.i++; nieuweBeurt(); ga('kaart'); }
  },
  klik() { const v = cam.querySelector('video'); if (!v || !v.videoWidth) return; effect('foto'); lever(vierkant(v, v.videoWidth, v.videoHeight)); }, camopnieuw() { maakFoto(camNu.titel, naFoto, camNu.streng); }, camtoch() { const f = camNu.klaar; dichtCam(); naFoto(f); },
  camdicht() { dichtCam(); }, camgewoon() { $('foto').value = ''; $('foto').click(); },
  kaartkijk() { stil(); openBlad(`<h2 id="bk">De schatkaart</h2>${tekenKaart(nu(), st.spel, false)}${knop('dicht', 'Verder spelen')}`); },
  vanafkaart() { nieuweBeurt(); ga('spel'); autoLees(); },
  pauze() { stil(); pauzeAan = true; Muziek.demp(); hoor(); openBlad(`<h2 id="bk">Even pauze</h2>${knop('dicht', I.speel + 'Verder spelen')}${knop('stop', I.huis + 'Later verder', 'wit')}${knop('afbreken', I.kruis + 'Stoppen', 'wit')}${muziekBalk()}<button class="balk vast lang" id="ouder" data-a="ouder" data-vast="ouder">${I.slot}<span>Voor ouders<small>Houd vast voor het antwoord</small></span></button>`); },
  afbreken() { openBlad(`<h2 id="bk">Echt stoppen?</h2><p>Je sterren van nu gaan weg. De speurtocht en de foto’s van de plekken blijven.</p>${knop('dicht', I.speel + 'Nee, verder spelen')}${houd('echtaf', 'Ja, stoppen', 'lang ')}`); },
  echtaf() { const t = nu(); sluit(); stil(); wakker(false); wisFotos(t.id + '/spel/'); st.spel = null; st.id = t.id; ga(t === VB ? 'begin' : 'tocht', 'terug'); toast('Gestopt. Je kunt altijd opnieuw beginnen.'); },
  hup(d, el) { el.classList.remove('hup'); el.getBoundingClientRect(); el.classList.add('hup'); toon([659]); },
  raam(d, el) {
    const n = Film.Thuis.aantal, i = gezien.length % n; if (gezien.length === n) gezien.length = 0; gezien.push(i); toon([[523, 587, 659, 784, 440, 880][i]]);
    el.innerHTML = Film.Thuis.raampje(gezien.length); el.querySelector('.gluur').classList.add('nu');
    if (gezien.length === n) { effect('sterren'); confetti('hoek'); toast('Gevonden! Alle zes vriendjes zitten in huis.'); } else toast(`Vriendje gevonden! Nog ${n - gezien.length} te gaan.`);
    const r = el.getBoundingClientRect(); Object.assign($('toast').style, { top: r.bottom + 8 + 'px', right: Math.max(20, innerWidth - r.left - r.right + 20) + 'px' }); // onder het raam, anders zie je het vriendje niet
  },
  games() { const t = tocht(st.id); t.games = t.games === false; toonScherm(); if (!blad.hidden) { A.opties(); blad.querySelector('[data-a=games]').focus({ preventScroll: true }); } },
  stickers() { const h = st.stickers || {}; openBlad(`<h2 id="bk">Stickerboek</h2><p>Vind de schat en verdien de sticker. Drie keer is goud.</p><div class="stickers">${TH.map(x => `<div class="${h[x.id] ? 'n' + h[x.id] : 'niet'}"><span>${figuurSvg(x.id, 'blij')}</span>${h[x.id] ? T.figuur[x.id][0] : lab(x.label)}</div>`).join('')}</div>${knop('dicht', 'Klaar')}`); },
  echtnogeens() { sluit(); A.nogeens({ ja: 1 }); },
  nogeens(d) {
    if (!d.ja && st.waar === 'tocht' && bezigMet(tocht(st.id))) return openBlad(`<h2 id="bk">Opnieuw husselen?</h2><p>Deze speurtocht loopt al. Hussel je nu, dan zijn de sterren van dit spel weg.</p>${knop('dicht', 'Terug')}${houd('echtnogeens', 'Husselen')}`);
    if (!blad.hidden) sluit(); const t = st.waar === 'einde' ? nu() : tocht(st.id); if (st.waar === 'einde' || (st.spel && st.spel.id === t.id)) st.spel = null;
    if (t !== VB) { const r = D.makeRng(Math.random()), o = t.plekken.join(), was = schatNu(t); for (let k = 0; k < 9 && t.plekken.join() === o; k++) t.plekken = r.shuffle(t.plekken); if (schatNu(t) !== was) { t.verhuisd = true; t.ligt = 0; } t.zaad = Math.floor(Math.random() * 1e6); wisFotos(t.id + '/spel/'); delete t.album; }
    st.id = t.id; if (st.waar !== 'tocht' && t !== VB) t.opnieuw = true; zicht = st.waar === 'tocht' ? t.id : null; ga(t === VB ? 'geef' : 'tocht', 'terug'); if (t !== VB) toast('De route en de puzzels zijn nieuw.');
  },
  leeftijd() { const j = $('jaar'), v = +j.value, n = new Date().getFullYear(); if (!/^\d{4}$/.test(j.value) || v < n - 110 || v > n) return schud(j); if (n - v < 17) { teJong = true; return poort(); } magTot = Date.now() + 3e5; const f = naPoort; naPoort = null; if (f) f(); },
  familie() { soortKaart = 'familie'; A.aandenken(); }, sociaal() { soortKaart = 'sociaal'; A.aandenken(); },
  ouder() { ouderBlad(); }, dicht() { sluit(); }, keurgoed() { sluit(); gevonden(2); }, geluid() { st.geluid = !st.geluid; if (!st.geluid) stil(); hoor(); bewaar(); ouderBlad(); },
  stop() { sluit(); wakker(false); ga('begin', 'terug'); }, eindklaar() { const id = st.spel.id; st.spel = null; if (id === 'voorbeeld') wisFotos('voorbeeld/'); ga('begin', 'terug'); if (!st.licht && Object.keys(st.stickers || {}).length) { st.licht = 1; bewaar(); toast('Je sticker zit nu in de Kinderhoek.'); } }
};
function voegToe(f) {
  const e = $(f), n = e && e.value.replace(/\s+/g, ' ').trim(), m = st.maak; if (e) e.value = ''; if (!n) return false;
  if (f === 'kid') { if (m.kids.length < 11) { m.kids.push(n); if (m.lfts) m.lfts.push(m.lft); } } else if (m.plekken.length > 7) fout = 'Acht plekken is het maximum. Tik er eerst een uit.'; else if (!m.plekken.some(p => p.toLowerCase() === '+' + n.toLowerCase())) { m.plekken.splice(gat ? gat.i : m.plekken.length, 0, '+' + n); gat = null; }
  return true;
}
let slik = 0, raakt = { x: 0, y: 0 }, zelfde = null; // zelfde: na een schakelaar die het blad laat verspringen telt een tweede tik op dezelfde plek niet
// Kinderen tikken vaak twee keer. De tweede tik valt dan op het volgende scherm: 'Gevonden!' sloeg zo het hele slotscherm over. Daarom telt een tik met de vinger pas 0,4 seconde na een wissel.
let wissel = 0, vinger = false;
const nuWissel = () => { wissel = Date.now(); requestAnimationFrame(() => requestAnimationFrame(() => { wissel = Date.now(); })); }; // gerekend vanaf het moment dat het nieuwe scherm echt te zien is
document.addEventListener('pointerdown', e => { vinger = e.pointerType === 'touch'; raakt = { x: e.clientX, y: e.clientY }; clearTimeout(timer); }, true); // ook: een tweede vinger begint het vasthouden opnieuw
document.addEventListener('click', e => { if (vinger && e.detail && Date.now() - wissel < 400 && !$('laden')) { e.stopPropagation(); e.preventDefault(); } }, true);
document.addEventListener('click', e => { const nog = zelfde && e.detail && Date.now() - zelfde.t < 400 && Math.hypot(raakt.x - zelfde.x, raakt.y - zelfde.y) < 30; zelfde = null; if (nog || Date.now() < slik) { slik = 0; e.stopPropagation(); e.preventDefault(); } }, true);
document.addEventListener('click', e => {
  if (e.target === blad) return sluit();
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  if (b.dataset.vast) { if (e.detail === 0) A[b.dataset.vast](b.dataset, b); else if (!lang) toast('Voor ouders: houd deze knop even vast'); return; }
  A[b.dataset.a](b.dataset, b); // gewone knoppen zijn stil: alleen wat je wint, maakt of raakt geeft geluid
});
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target.dataset.f; if (f === 'koopcode') return A.checkcode(); if (f === 'wissel') { const n = $('wissel').value.replace(/\s+/g, ' ').trim(); if (n) A[st.waar === 'maak' ? 'ruilnaar' : 'wisselnaar']({ id: '+' + n }); return; } if (f && voegToe(f)) { toonScherm(); $(f).focus(); } });
let kt;
document.addEventListener('input', e => { if (e.target.id === 'naam') { st.maak.naam = e.target.value; bewaar(); } if (e.target.id === 'wanneer') { tocht(st.id).wanneer = e.target.value; bewaar(); clearTimeout(kt); kt = setTimeout(toonKaart, 500); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'naam') { e.target.blur(); A.maakverder(); } if (e.key === 'Escape') { if (!blad.hidden) sluit(); else if (!cam.hidden) dichtCam(); else if (!uitleg.hidden) uitleg.querySelector('[data-f=dicht]').click(); } });
// Het slotje: even vasthouden, zodat kinderen er niet zomaar in komen.
let timer, lang = false;
let vastKnop = null;
document.addEventListener('pointerdown', e => { const b = e.target.closest('[data-vast]'); if (!b) return; lang = false; vastKnop = b; b.classList.add('duwt'); timer = setTimeout(() => { lang = true; tok(); A[b.dataset.vast](b.dataset, b); }, b.classList.contains('lang') ? 1500 : 800); });
for (const x of ['pointerup', 'pointercancel']) document.addEventListener(x, () => { clearTimeout(timer); if (vastKnop) { vastKnop.classList.remove('duwt'); vastKnop = null; } if (lang) { lang = false; slik = Date.now() + 450; } });
document.addEventListener('contextmenu', e => { if (e.target.closest('button')) e.preventDefault(); });
/* ---------- kopen ---------- */
// Na de gratis speurtocht gaat alles wat een nieuwe ronde begint via de leeftijdsvraag naar het koopscherm. Wat al loopt, mag altijd af.
for (const k of ['begin1', 'nieuw', 'nieuwleeg', 'omdraaien', 'nogkeer', 'nieuweplekken', 'nuzoek', 'nogeens', 'echtnogeens', 'start', 'echtstart', 'eigen1']) { const f = A[k]; A[k] = (d, b) => opgebruikt() && !(/start$/.test(k) && st.id === 'voorbeeld') ? A.naarkoop() : f(d, b); }
const lukraak = () => [...crypto.getRandomValues(new Uint8Array(24))].map(x => (x % 36).toString(36)).join('');
const CODEFOUT = { onbekend: 'Deze code kennen we niet. Kijk of je hem goed hebt overgetypt.', ingetrokken: 'Deze aankoop is ongedaan gemaakt. De code werkt niet meer.', vol: 'Deze code is al op veel toestellen gebruikt. Mail ons, dan helpen we je.', storing: 'Het lukt nu niet. Heb je internet? Probeer het zo nog een keer.' };
// Alleen de code en een willekeurig nummer voor dit toestel gaan mee. Nooit een naam, foto of speurtocht.
async function vraagKoop(d) { if (!st.toestel) { st.toestel = lukraak(); bewaar(); } try { const r = await fetch('../betaal/code.php', { method: 'POST', body: new URLSearchParams(Object.assign({ toestel: st.toestel }, d)) }); return await r.json(); } catch (e) { return { fout: 'storing' }; } }
function opengezet(r) { const rustig = /^(begin|ouders|tips|koop|instellingen)$/.test(st.waar); st.koop = { code: r.code, wat: r.wat, op: Date.now() }; st.wacht = null; bewaar(); if (rustig) { if (!blad.hidden) sluit(); ga('koop'); } } // midden in een spel verandert er niets in beeld
let koopBezig = false;
async function kijkKoop() {
  if (!verkoop() || document.hidden || koopBezig) return; koopBezig = true;
  try {
    if (st.wacht && !st.koop && Date.now() - st.wacht.op < 6048e5) { const r = await vraagKoop({ t: st.wacht.t }); if (r.code) opengezet(r); }
    else if (st.koop && Date.now() - st.koop.op > 2592e6) { const r = await vraagKoop({ code: st.koop.code }); if (r.code) st.koop.op = Date.now(); else if (r.fout === 'ingetrokken') { st.koop = null; st.gratisOp = 1; } bewaar(); }
  } finally { koopBezig = false; }
}
async function startKoop() {
  if (!verkoop()) return; const c = /^#code=([\w-]{8,12})$/.exec(location.hash); if (c) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} if (!st.koop) { const r = await vraagKoop({ code: c[1] }); if (r.code) opengezet(r); } }
  kijkKoop(); setInterval(() => { if (st.waar === 'koop' && st.wacht && Date.now() - st.wacht.op < 9e5) kijkKoop(); }, 5000);
}
for (const x of ['visibilitychange', 'focus', 'online', 'pageshow']) addEventListener(x, () => { if (app.childElementCount) kijkKoop(); }, true);

let tt; function toast(t) { const o = $('toast'); if (o) o.remove(); const p = document.createElement('p'); p.id = 'toast'; p.className = 'fout'; p.setAttribute('role', 'status'); p.style.cssText = 'position:fixed;left:20px;right:20px;top:calc(var(--t) + 66px);z-index:6;max-width:480px;margin:auto'; p.textContent = t; document.body.append(p); clearTimeout(tt); tt = setTimeout(() => p.remove(), 2000 + 500 * t.split(' ').length); } // een half tel per woord

function confetti(bij = 'einde') {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = $('feest'), x = c.getContext('2d'), s = Math.min(2, devicePixelRatio || 1), W = c.width = innerWidth * s, H = c.height = innerHeight * s, K = ['#E8412A', '#fff', '#5BB8F0', '#C7A6F2', '#86C06A', '#FFC629'];
  const l = Array.from({ length: 110 }, (_, i) => ({ x: Math.random() * W, y: -Math.random() * H * .8, v: (2.5 + Math.random() * 3) * s, d: (Math.random() - .5) * 2 * s, r: Math.random() * 6, k: K[i % 6], g: (6 + Math.random() * 7) * s }));
  // Niet over de tekst: op het witte vel dooft de confetti uit.
  const v = app.querySelector('.mid,.verhaal'), rand = v ? v.offsetTop * s : H, uit = 70 * s, naast = v && v.offsetLeft > innerWidth * .3 ? v.offsetLeft * s : 0; // op een breed scherm ligt het vel ernaast
  const t0 = performance.now(); (function f(t) { x.clearRect(0, 0, W, H); if (t - t0 > 6000 || st.waar !== bij) return; l.forEach(p => { p.y += p.v; p.x += p.d; p.r += .08; const z = Math.max(rand - p.y, naast - p.x) / uit; if (z <= 0) return; x.save(); x.globalAlpha = Math.min(1, z); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.k; x.fillRect(-p.g / 2, -p.g / 3, p.g, p.g / 1.6); x.restore(); }); requestAnimationFrame(f); })(t0);
}

// Het laadscherm staat ongeveer twee seconden, gerekend vanaf het openen van de app.
function startKlaar() {
  document.querySelector('meta[name=theme-color]').content = '#FFC629';
  const film = st.film !== 'uit' && !wens && st.waar === 'begin'; const kist = film || (!wens && st.waar === 'begin' && st.geluid && muziekStand() > 0 && kanPraten); let door = false;
  const verder = () => {
    if (door) return; door = true;
    const l = $('laden'); l.classList.add('weg'); setTimeout(() => l.remove(), 320); app.inert = false;
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.documentElement).getPropertyValue('--l1').trim();
    if (film) toonUitleg(); else { hoor(); welkom(); }
  };
  // Een telefoon geeft pas geluid na een tik. Voor de film vragen we die tik met de schatkist.
  setTimeout(() => {
    if (!kist) return verder(); const l = $('laden'); l.classList.add('tikken'); l.insertAdjacentHTML('beforeend', '<button class="tikkist">Tik op de kist!</button>'); const b = l.querySelector('.tikkist'); b.focus({ preventScroll: true });
    l.addEventListener('click', () => { if (l.classList.contains('open')) return; try { wek(); } catch (e) {} l.classList.add('open'); effect('kist1'); setTimeout(verder, film ? 650 : 450); });
  }, Math.max(0, (kist ? 700 : 1900) - performance.now()));
}
/* ---------- nieuwe versie ---------- */
// Een nieuwe versie haalt de telefoon op de achtergrond in zijn geheel op (sw.js). Tijdens het laadscherm stapt de app er vanzelf op over. Ben je al bezig, dan staat er alleen op het beginscherm een klein bericht.
const MIJN = +((document.querySelector('script[src*="app.js"]') || { src: '' }).src.split('v=')[1]) || 0;
let nieuweSw = null, ververst = false, keekT = Date.now(), nieuwT;
function vernieuw() { ververst = true; if (nieuweSw) nieuweSw.postMessage('nu'); setTimeout(() => location.reload(), 4000); }
function nieuwBericht() {
  const p = $('nieuwer'); if (!nieuweSw || st.waar !== 'begin' || $('laden') && !$('laden').classList.contains('weg') || !uitleg.hidden) { if (p) p.remove(); return; } if (p) return;
  const d = document.createElement('div'); d.id = 'nieuwer'; d.setAttribute('role', 'status'); d.innerHTML = '<span>Nieuwe versie klaar</span><button>Vernieuwen</button>'; d.querySelector('button').addEventListener('click', vernieuw); document.body.append(d); clearTimeout(nieuwT); nieuwT = setTimeout(() => d.remove(), 12000);
}
async function kijkNieuw(reg) {
  if (!reg.waiting) return; const l = Math.max(0, ...(await caches.keys()).map(k => +(k.match(/^schat-(\d+)$/) || [])[1] || 0)); if (!reg.waiting) return;
  if (l <= MIJN) return reg.waiting.postMessage('nu'); // deze pagina is al nieuw
  nieuweSw = reg.waiting; const q = $('laden'); let eerder = '1'; try { eerder = sessionStorage.getItem('schat.nieuw' + l); sessionStorage.setItem('schat.nieuw' + l, 1); } catch (e) {}
  if (!eerder && q && !/open|weg/.test(q.className)) vernieuw(); else nieuwBericht();
}
if ('serviceWorker' in navigator && !ingebed) {
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (ververst) location.reload(); });
  navigator.serviceWorker.ready.then(reg => {
    const volg = n => { if (n) n.addEventListener('statechange', () => { if (n.state === 'installed') kijkNieuw(reg); }); };
    reg.addEventListener('updatefound', () => volg(reg.installing)); volg(reg.installing); kijkNieuw(reg); reg.update().catch(() => {});
    // De iPhone houdt de app soms dagen open op de achtergrond: kijk dan bij terugkomen, hooguit eens per half uur.
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - keekT > 18e5) { keekT = Date.now(); reg.update().catch(() => {}); } });
  }).catch(() => {});
}
setTimeout(() => geladen.then(() => vulAan(st.spel && tocht(st.spel.id))), 0);

/* ---------- twee vingers ---------- */
// Vergroten maakt een speelscherm onbruikbaar: alle knoppen vallen dan buiten beeld. Op de schermen voor ouders blijft het gewoon werken.
// iOS negeert user-scalable=no. Daar doen touch-action (in app.css, bij .speelt) en gesturestart het werk.
const kijkraam = document.querySelector('meta[name=viewport]'), RAAM = kijkraam.content, zoom = () => window.visualViewport ? visualViewport.scale : 1;
function opSlot() {
  const sp = /^(geef|kaart|spel|schat|einde|atelier)$/.test(st.waar), c = sp ? RAAM + ',maximum-scale=1' : RAAM; if (kijkraam.content !== c) kijkraam.content = c; // zet ook een vergroot scherm weer terug
  document.documentElement.classList.toggle('speelt', sp && zoom() < 1.02); // nog vergroot? dan mag je eerst terug
}
if (window.visualViewport) visualViewport.addEventListener('resize', opSlot);
for (const x of ['gesturestart', 'gesturechange']) document.addEventListener(x, e => { if (document.documentElement.classList.contains('speelt')) e.preventDefault(); }, { passive: false });

// Vanaf de tips-pagina's: ?thema=ridders opent meteen een nieuwe speurtocht in dat thema.
const vraagt = new URLSearchParams(location.search), wens = vraagt.get('thema');
if (wens && TH.some(t => t.id === wens) && !opgebruikt()) { bergKlad(); st.maak = Object.assign(leeg(), { thema: wens, vastThema: 1 }); st.stap = 'wie'; st.waar = 'maak'; try { history.replaceState(null, '', location.pathname); } catch (e) {} }
// Vanaf de website: ?speel=voorbeeld opent meteen het voorbeeld. Is er een speurtocht bezig, dan gaat die voor.
if (vraagt.get('speel') === 'voorbeeld') { if (!/^(spel|kaart|schat|einde|maak)$/.test(st.waar)) { st.id = 'voorbeeld'; st.waar = 'geef'; } try { history.replaceState(null, '', location.pathname); } catch (e) {} }
// Ging de app dicht tijdens Wijzigen? Dan terug naar de speurtocht, op slot: de geheime plekken staan anders zo in beeld.
if (st.maak && st.maak.id) { if (st.waar === 'maak') { st.id = st.maak.id; st.waar = tocht(st.id) ? 'tocht' : 'begin'; } st.maak = null; pakKlad(); }
openDb().then(() => { ruimOp(); if (/beheer|instellingen|hoek|ouders|tips|koop/.test(st.waar)) st.waar = 'begin'; if (st.spel && st.spel.fase === 'kijkt') st.spel.fase = 'raadsel'; toonScherm(); if (/spel|kaart/.test(st.waar)) wakker(true); if (st.waar === 'kaart') kaartLoop(); startKlaar(); startKoop(); });
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !ingebed) navigator.serviceWorker.register('sw.js').catch(() => {});
setTimeout(() => { if (muziekStand() && navigator.serviceWorker && navigator.serviceWorker.controller) Muziek.bewaar().catch(() => {}); }, 12000); // de muziek ook zonder internet
}
