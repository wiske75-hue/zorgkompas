// Bewaart de app op het toestel, zodat ze zonder internet werkt. Gemaakt door maak-los.js.
const CACHE = 'zorgkompas-YBwETsYLX6', DELEN = ['./', 'manifest.webmanifest', 'icoon-192.png', 'icoon-512.png', 'icoon-180.png', 'letters/andika-latin-400-normal.woff2', 'letters/andika-latin-700-normal.woff2', 'letters/atkinson-hyperlegible-latin-400-normal.woff2', 'letters/atkinson-hyperlegible-latin-700-normal.woff2'];
// no-cache: enkel ophalen wat veranderd is, dus niet alles dubbel bij het eerste bezoek
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(DELEN.map(d => new Request(d, { cache: 'no-cache' })))).then(() => skipWaiting())));
// Andere apps op hetzelfde adres hebben hun eigen opslag: enkel die van ZorgKompas opruimen
addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('zorgkompas-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(registration.scope)) return;
  const sleutel = e.request.mode === 'navigate' ? registration.scope : e.request;
  e.respondWith(caches.open(CACHE).then(async c => { const al = await c.match(sleutel, { ignoreSearch: true }); if (al) return al; const a = await fetch(e.request); if (a.ok) await c.put(sleutel, a.clone()); return a; }));
});
