/* Snelheid en grote aantallen: node test7.js (gebruikt site/) */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const T = { html: 'text/html', js: 'text/javascript', woff2: 'font/woff2', png: 'image/png', webmanifest: 'application/json' }, gevraagd = [];
const srv = http.createServer((q, r) => { const u = new URL(q.url, 'http://x').pathname, f = path.join('site', u.endsWith('/') ? u + 'index.html' : u); gevraagd.push([u, q.headers['if-none-match']]); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  const et = '"' + fs.statSync(f).size + '"'; if (q.headers['if-none-match'] === et) { r.writeHead(304); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'text/plain', etag: et, 'cache-control': 'max-age=600' }); r.end(fs.readFileSync(f)); }).listen(0);
let mis = 0; const ok = (g, n) => { console.log(g ? 'ok  ' : 'FOUT', n); if (!g) mis++; };
const obs = (id, n, extra = {}) => ({ id, gewijzigd: 5, data: { id, soort: 'observatie', naam: 'Kind ' + n % 40, niveau: 'kind', type: 'gewoon', bt: '', rol: 'leerkracht', datum: '2026-10-01', situatie: '', tags: ['le1'], vaak: { le1: 3 }, notitie: 'x', ...extra } });
const traj = n => ({ id: 't' + n, gewijzigd: 5, data: { id: 't' + n, naam: 'Kind ' + n, niveau: 'kind', type: 'gewoon', bt: '', rol: 'leerkracht', interventie: 'k-herhaaldlezen', tags: ['le1'], herkend: {}, notitie: '', doel: 'Doel', start: '2026-10-01', reflectie: '2027-0' + (1 + n % 9) + '-01', status: 'actief', eerder: [], aanpassingen: [], reflecties: [] } });
const bestand = items => ({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'ZorgKompas', versie: 1, items })) });
const inOpslag = (p, re) => p.evaluate(r => Object.keys(localStorage).filter(k => new RegExp(r).test(k)).length, re);
const levend = (p, re) => p.evaluate(r => Object.entries(localStorage).filter(([k, v]) => new RegExp(r).test(k) && !/"verwijderd":true/.test(v)).length, re);
(async () => {
  const b = await chromium.launch(), U = 'http://localhost:' + srv.address().port + '/';
  try {
    const c = await b.newContext({ viewport: { width: 412, height: 860 } }), p = await c.newPage(), fout = []; for (const x of [p]) { x.on('pageerror', e => fout.push(e.message)); x.on('console', m => m.type() === 'error' && fout.push(m.text())); }
    await p.goto(U); await p.waitForSelector('nav a'); await p.evaluate(() => document.fonts.ready);
    ok(await p.evaluate(() => document.fonts.check('700 20px Andika') && document.fonts.check('16px "Atkinson Hyperlegible"')), 'letters laden als aparte bestanden');
    ok(!/font\/woff2;base64/.test(fs.readFileSync('site/index.html', 'utf8')) && /font\/woff2;base64/.test(fs.readFileSync('ZorgKompas.html', 'utf8')), 'los bestand heeft de letters nog altijd in zich');
    await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(600);
    ok(gevraagd.filter(g => g[0] === '/').slice(1).every(g => g[1]), 'de pagina wordt niet twee keer volledig opgehaald');
    ok(await p.evaluate(async () => { const n = (await caches.keys())[0], k = await (await caches.open(n)).keys(); return k.filter(x => /woff2/.test(x.url)).length === 4; }), 'letters zitten in de offline voorraad');
    /* tweede tabblad kijkt mee */
    const q = await c.newPage(); q.on('pageerror', e => fout.push(e.message)); await q.goto(U + '#trajecten'); await q.waitForSelector('nav a'); await q.evaluate(() => { window.__n = 0; const o = JSON.parse; JSON.parse = function (...a) { window.__n++; return o.apply(this, a); }; });
    await p.click('nav a[href="#trajecten"]'); const voor = await inOpslag(p, 'traject:');
    await p.setInputFiles('input[type=file]', bestand([...Array.from({ length: 600 }, (_, i) => obs('n' + i, i)), ...Array.from({ length: 30 }, (_, i) => traj(i))]));
    await p.click('text="Samenvoegen"'); await p.waitForFunction(() => /teruggezet/.test(document.querySelector('.melding').innerText));
    ok(await inOpslag(p, 'traject:') === voor + 630, 'grote back-up volledig opgeslagen');
    await q.waitForFunction(() => /Interventies \(32\)/.test(document.body.innerText), null, { timeout: 5000 }).catch(() => {}); const n = await q.evaluate(() => window.__n);
    ok(await q.evaluate(() => /Interventies \(32\)/.test(document.body.innerText)), 'ander tabblad ziet de back-up'); ok(n < 5 * 640, `ander tabblad leest niet voor elk item alles opnieuw (${n})`);
    ok(await p.locator('article').count() === 12, 'eerst 12 kaarten'); await p.click('text=/Toon meer/'); ok(await p.locator('article').count() === 32, 'Toon meer toont de rest');
    const kaart = p.locator('article').first(); ok(!/Traject verwijderen/.test(await kaart.evaluate(e => e.textContent)), 'uitleg pas gemaakt als je ze opent');
    await kaart.locator('summary', { hasText: 'Stappen en verloop' }).focus(); await p.keyboard.press('Enter'); ok(await kaart.locator('text="Traject verwijderen"').isVisible(), 'uitleg opent, ook met het toetsenbord');
    await p.evaluate(() => document.querySelector('.melding button').click()); await p.waitForTimeout(400);
    ok(await levend(p, 'traject:(n|t)\\d') === 0, 'back-up ongedaan maken haalt alles in één keer weer weg');
    /* alles van één kind verwijderen en terughalen */
    await p.setInputFiles('input[type=file]', bestand(Array.from({ length: 50 }, (_, i) => obs('k' + i, 0, { naam: 'Proefkind' })))); await p.click('text="Samenvoegen"'); await p.waitForFunction(() => document.body.innerText.includes('Back-up teruggezet')); ok(await levend(p, 'traject:k') === 50, 'tweede back-up opgeslagen');
    ok(await p.evaluate(() => { const m = document.querySelector('main > .mb-6'), b = document.querySelector('.band'); return !!m && b.getBoundingClientRect().top >= m.getBoundingClientRect().bottom; }), 'de melding bovenaan wordt niet afgedekt');
    ok(!fout.length, 'geen scriptfouten ' + fout.join(' | ').slice(0, 300)); await c.close();
    /* met een wachtwoord: ook dan pas "teruggezet" als alles versleuteld bewaard is */
    const c2 = await b.newContext(), w = await c2.newPage(); await w.goto(U + '#trajecten'); await w.click('text="Wachtwoord instellen"'); const v = w.locator('dialog input[type=password]'); for (let i = 0; i < await v.count(); i++) await v.nth(i).fill('een lang proefwachtwoord 7'); const vink = w.locator('dialog form button[type=submit], dialog form button:not([type=button])').last(); await vink.click(); await w.waitForFunction(() => localStorage.getItem('zorgkompas:slot') && !document.querySelector('dialog[open]'), null, { timeout: 15000 });
    await w.setInputFiles('input[type=file]', bestand(Array.from({ length: 300 }, (_, i) => obs('n' + i, i)))); await w.click('text="Samenvoegen"'); await w.waitForFunction(() => /Back-up teruggezet/.test(document.querySelector('.melding').innerText), null, { timeout: 15000 });
    ok(await w.evaluate(() => { const l = Object.entries(localStorage).filter(([k]) => /traject:n/.test(k)); return l.length === 300 && l.every(([, t]) => !/"naam"|Kind |observatie/.test(t)); }), 'met wachtwoord: alles versleuteld bewaard voor het gemeld wordt');
  } catch (e) { ok(false, e.message.slice(0, 500)); }
  await b.close(); srv.close(); console.log(mis ? mis + ' FOUT' : 'alles ok'); process.exit(mis ? 1 : 0);
})();
