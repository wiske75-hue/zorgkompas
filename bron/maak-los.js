// Maakt van index.html de zelfstandige versies: site/ (website en app) en ZorgKompas.html (één los bestand).
// Alles zit erin: geen verzoeken naar andere sites. De CSP dwingt dat af.
const fs = require('fs'), { execFileSync } = require('child_process'), { createHash } = require('crypto'), hash = (s, a = 'sha256') => createHash(a).update(s).digest('base64');
const r = f => fs.readFileSync(f, 'utf8'), b64 = f => fs.readFileSync(f).toString('base64');
// website: letters als aparte bestanden, zodat de app niet op 80 kB letters wacht. Los bestand: alles erin.
const LETTERS = [['Nunito', '200 1000', 'nunito-latin-wght.woff2']];
const letters = site => LETTERS.map(([n, w, f]) => `@font-face{font-family:'${n}';font-weight:${w};font-display:swap;src:url(${site ? 'letters/' + f : 'data:font/woff2;base64,' + b64('los/' + f)}) format('woff2')}`).join('\n');
const pers = (tekst, soort) => execFileSync('npx', ['--yes', 'esbuild@0.25.10', '--minify', '--charset=utf8', '--target=es2022,safari15.4', '--legal-comments=inline', '--loader=' + soort], { input: tekst, encoding: 'utf8', maxBuffer: 1e8 }).trim();
const libs = { 'react@': 'react.production.min.js', 'react-dom@': 'react-dom.production.min.js', 'htm@': 'htm.umd.js' };
fs.mkdirSync('site', { recursive: true }); for (const n of [180, 192, 512]) fs.copyFileSync(`los/icoon-${n}.png`, `site/icoon-${n}.png`);
fs.mkdirSync('site/letters', { recursive: true }); for (const [, , f] of LETTERS) fs.copyFileSync('los/' + f, 'site/letters/' + f);
const maak = site => {
  let h = r('index.html').replace(/<meta name="claude:search"[^>]*>\n/, '').replace(/<link rel="(preconnect|stylesheet)"[^>]*>\n/g, '')
    .replace('<style>', () => '<style>\n' + letters(site) + '\n')
    .replace(/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/([a-z-]+@)[^"]*"><\/script>/g, (_, n) => `<script>${r('los/' + libs[n])}</script>`)
    .replace('<script>', () => '<script>window.ZELFSTANDIG = true;</script>\n<script>').replace('Kijk je internetverbinding na en herlaad de pagina.', 'Herlaad de pagina of gebruik een recente browser.');
  h = h.replace(/<style>([\s\S]*?)<\/style>/, (_, c) => `<style>${pers(c, 'css')}</style>`).replace(/<script>\n(\{[\s\S]*?\})\n<\/script>/, (_, c) => `<script>${pers(c, 'js')}</script>`);
  const scripts = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${hash(m[1])}'`);
  const csp = `default-src 'none'; script-src ${scripts.join(' ')}; style-src 'unsafe-inline'; font-src ${site ? "'self'" : 'data:'}; img-src 'self' data:; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'`;
  const kop = `<meta http-equiv="Content-Security-Policy" content="${csp}">\n<meta name="referrer" content="no-referrer">\n<meta name="robots" content="noindex">\n<meta name="theme-color" content="#FFFAF5" media="(prefers-color-scheme: light)">\n<meta name="theme-color" content="#1D151A" media="(prefers-color-scheme: dark)">\n`
    + (site ? LETTERS.map(l => `<link rel="preload" href="letters/${l[2]}" as="font" type="font/woff2" crossorigin>\n`).join('') + '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icoon-192.png">\n<link rel="apple-touch-icon" href="icoon-180.png">\n<meta name="apple-mobile-web-app-title" content="ZorgKompas">\n' : `<link rel="icon" href="data:image/png;base64,${b64('site/icoon-192.png')}">\n`);
  h = h.replace('<meta charset="utf-8">\n', m => m + kop);
  if (/<(script|link)[^>]+(src|href)="https?:/.test(h)) throw Error('verwijst nog naar een andere site');
  return h;
};
// het versienummer staat in de pagina én in sw.js: zo bewaart sw.js nooit per ongeluk een oude pagina
let h = maak(true); const VERSIE = createHash('sha1').update(h).digest('hex').slice(0, 10), MERK = `<meta name="versie" content="${VERSIE}">`; h = h.replace('<meta charset="utf-8">\n', m => m + MERK + '\n'); fs.writeFileSync('site/index.html', h); fs.writeFileSync('ZorgKompas.html', maak(false));
fs.writeFileSync('site/manifest.webmanifest', JSON.stringify({ name: 'ZorgKompas Lager Onderwijs', short_name: 'ZorgKompas', lang: 'nl-BE', dir: 'ltr', description: 'Van observatie naar onderbouwde aanpak in het lager onderwijs. Werkt ook zonder internet.', categories: ['education'], id: '/zorgkompas/', // volledig pad: './' zou https://…github.io/ worden, dezelfde naam als de andere apps
  start_url: './', scope: './', display: 'standalone', background_color: '#FFFAF5', theme_color: '#FFFAF5',
  icons: [192, 512].flatMap(n => ['any', 'maskable'].map(purpose => ({ src: `icoon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose }))) }, null, 1));
fs.writeFileSync('site/sw.js', `// Bewaart de app op het toestel, zodat ze zonder internet werkt. Gemaakt door maak-los.js.
const CACHE = 'zorgkompas-${VERSIE}', DELEN = ['./', 'manifest.webmanifest', 'icoon-192.png', 'icoon-512.png', 'icoon-180.png'${LETTERS.map(l => `, 'letters/${l[2]}'`).join('')}];
// Alles of niets: lukt één deel niet, dan blijft de vorige versie werken en proberen we het later opnieuw.
// no-cache: enkel ophalen wat veranderd is, dus niet alles dubbel bij het eerste bezoek
addEventListener('install', e => e.waitUntil((async () => {
  try {
    const delen = await Promise.all(DELEN.map(async d => { const a = await fetch(new Request(d, { cache: 'no-cache' })); if (!a.ok) throw Error(d + ' ' + a.status); return [d, a]; }));
    // vlak na een publicatie kan de server nog even de oude pagina geven: die nooit als nieuwe versie bewaren
    if (!(await delen[0][1].clone().text()).includes('${MERK}')) throw Error('pagina is nog niet bijgewerkt');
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
`);
fs.writeFileSync('site/.nojekyll', '');
fs.writeFileSync('site/licenties.txt', ['nunito'].map(f => r(`los/licentie-${f}.txt`)).join('\n\n---\n\n'));
