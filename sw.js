// Bewaart de app op het toestel, zodat ze zonder internet werkt. Gemaakt door maak-los.js.
const CACHE = 'zorgkompas-6962c4e6bd', DELEN = ['./', 'manifest.webmanifest', 'icoon-192.png', 'icoon-512.png', 'icoon-180.png', 'letters/nunito-latin-wght.woff2'];
// Alles of niets: lukt één deel niet, dan blijft de vorige versie werken en proberen we het later opnieuw.
// no-cache: enkel ophalen wat veranderd is, dus niet alles dubbel bij het eerste bezoek
addEventListener('install', e => e.waitUntil((async () => {
  try {
    const delen = await Promise.all(DELEN.map(async d => { const a = await fetch(new Request(d, { cache: 'no-cache' })); if (!a.ok) throw Error(d + ' ' + a.status); return [d, a]; }));
    // vlak na een publicatie kan de server nog even de oude pagina geven: die nooit als nieuwe versie bewaren
    if (!(await delen[0][1].clone().text()).includes('<meta name="versie" content="6962c4e6bd">')) throw Error('pagina is nog niet bijgewerkt');
    const c = await caches.open(CACHE); await Promise.all(delen.map(([d, a]) => c.put(d, a)));
  } catch (f) { await caches.delete(CACHE); throw f; }
  await skipWaiting();
})()));
// Andere apps op hetzelfde adres hebben hun eigen opslag: enkel die van ZorgKompas opruimen
addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('zorgkompas-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'versie') e.ports[0]?.postMessage(CACHE); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url), pad = u.href.slice(registration.scope.length).split(/[?#]/)[0]; if (e.request.method !== 'GET' || !u.href.startsWith(registration.scope)) return;
  const app = pad === '' || pad === 'index.html'; if (!app && !DELEN.includes(pad)) return; // de rest gaat gewoon naar de server
  const sleutel = app ? registration.scope : e.request;
  e.respondWith(caches.open(CACHE).then(async c => (await c.match(sleutel, { ignoreSearch: true })) || fetch(e.request)));
});
