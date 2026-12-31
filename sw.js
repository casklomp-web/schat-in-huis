// Bewaart de app op de telefoon, zodat hij ook zonder internet werkt.
// Verhoog het nummer bij elke nieuwe versie, ook achter ?v= in index.html.
const V = 'schat-10';
const STEM = 'schat-stem-1'; // ingesproken teksten; verhoog dit als er opnieuw is opgenomen
const F = ['index.html', 'app.css', 'app.js', 'teksten.js', 'tekeningen.js', 'themas.js', 'figuren.js', 'film.js', 'spelletjes.js', 'verhaal.js', 'muziek.js', 'print.html', 'print.js', 'oog.js', 'oog-data.js', 'manifest.json', 'img/logo.svg', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png', 'fonts/bowlby-one.woff2', 'fonts/figtree.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('schat-') && x !== V && x !== STEM).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// Eerst internet (dus altijd de nieuwste versie), anders de bewaarde kopie.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/tips/')) return;
  if (/\/stem(-man)?\//.test(u.pathname)) return e.respondWith(caches.open(STEM).then(c => c.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
  const bewaard = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()));
  const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(V).then(c => c.put(e.request, k)); } return r; });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(Promise.race([net, new Promise((_, nee) => setTimeout(nee, 2500))]).catch(() => bewaard().then(r => r.type === 'error' ? net : r)));
});
