// Bewaart de app op de telefoon, zodat hij ook zonder internet werkt.
// Verhoog het nummer bij elke nieuwe versie, ook achter ?v= in index.html. Die twee moeten gelijk zijn, anders weigert de nieuwe versie zich te installeren.
const V = 'schat-25';
const STEM = 'schat-stem-2'; // ingesproken teksten; verhoog dit als er opnieuw is opgenomen, anders blijft de oude opname op de telefoon staan
const MUZ = 'schat-muziek-3'; // de opgenomen muziek; verhoog dit als een stuk opnieuw is gemaakt
const F = ['index.html', 'app.css', 'app.js', 'teksten.js', 'tekeningen.js', 'themas.js', 'figuren.js', 'film.js', 'opening.js', 'spelletjes.js', 'verhaal.js', 'muziek.js', 'print.html', 'print.js', 'oog.js', 'oog-data.js', 'manifest.json', 'img/logo.svg', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png', 'fonts/bowlby-one.woff2', 'fonts/figtree.woff2'];
const N = V.slice(6), pak = (c, u) => c.match(u, { ignoreSearch: true });
// Alles of niets: pas als alle bestanden van deze versie binnen zijn, telt hij mee. Zo kan niemand een half nieuwe, half oude app krijgen.
self.addEventListener('install', e => e.waitUntil((async () => {
  // oog-data.js is groot en verandert bijna nooit: daarvan vragen we alleen of hij nog klopt.
  const l = await Promise.all(F.map(async u => { const r = await fetch(u === 'oog-data.js' ? new Request(u, { cache: 'no-cache' }) : new Request(u + '?v=' + N, { cache: 'reload' })); if (!r.ok) throw Error(u); return r; }));
  if (!(await l[0].clone().text()).includes('app.js?v=' + N)) throw Error('index.html is van een andere versie dan sw.js');
  const c = await caches.open(V); await Promise.all(l.map((r, i) => c.put(F[i], r)));
})()));
// Een nieuwe versie wacht tot de app dicht is geweest, of tot app.js zegt dat het kan (bericht 'nu'). Nooit midden in een spel.
self.addEventListener('message', e => { if (e.data === 'nu') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('schat-') && x !== V && x !== STEM && x !== MUZ).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// Eerst de bewaarde versie: die is compleet en meteen klaar, ook bij slechte wifi. De telefoon kijkt zelf of er een nieuwe sw.js is.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), v = u.searchParams.get('v');
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/tips/')) return;
  const la = /\/stem(-man)?\//.test(u.pathname) ? STEM : /\/muziek\//.test(u.pathname) ? MUZ : ''; // eerst van de telefoon, anders ophalen en bewaren
  if (la) return e.respondWith(caches.open(la).then(c => c.match(e.request).then(r => r || fetch(e.request, { cache: 'no-cache' }).then(n => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
  if (v && v !== N && /\.(js|css)$/.test(u.pathname)) return; // een pagina van een andere versie krijgt nooit bestanden van deze
  e.respondWith(caches.open(V).then(c => pak(c, e.request.mode === 'navigate' && u.pathname.endsWith('/') ? 'index.html' : e.request)).then(r => r || fetch(e.request)));
});
