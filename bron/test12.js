// Controles voor het vangnet bij links en het linkoverzicht. Gebruik: node test12.js <map voor schermafbeeldingen>
require('./test-open');
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), uit = process.argv[2];
let mis = 0; const ok = (c, n, x = '') => { if (!c) mis++; console.log((c ? 'ok   ' : 'FOUT ') + n, c ? '' : x); };
(async () => {
  const srv = http.createServer((q, a) => { const p = q.url.split(/[?#]/)[0], f = p === '/linkcontrole.html' ? 'linkcontrole.html' : 'site' + p.replace(/\/$/, '/index.html'); if (/sw\.js/.test(f) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'content-type': f.endsWith('html') ? 'text/html' : f.endsWith('woff2') ? 'font/woff2' : 'text/javascript' }); a.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, r)); const br = await chromium.launch(), fouten = [], B = `http://localhost:${srv.address().port}/`;
  await Promise.all([[320, 'light'], [412, 'dark'], [1180, 'light']].map(async ([w, kl]) => {
    const c = await br.newContext({ viewport: { width: w, height: 900 }, colorScheme: kl, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => fouten.push(e.message));
    const N = n => `${n} (${w})`, breed = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    await p.goto(B); await p.getByRole('button', { name: 'Naar observaties' }).click();
    await p.getByPlaceholder(/huistaken/).fill('Pesten of gepest worden'); await p.getByText('Pesten of gepest worden', { exact: true }).first().click();
    await p.getByRole('button', { name: 'Naar beeldvorming' }).click(); await p.getByRole('button', { name: /advies/i }).last().click();
    const vak = p.locator('section', { has: p.locator('#link-kop') }), li = vak.locator('li'), n = await li.count(), g = vak.getByRole('link', { name: /^Zoek dit op Google/ }), k = vak.getByRole('link', { name: /^Zoek op KlasCement/ });
    ok(n > 0 && await g.count() === n && await k.count() === n, N('elke link heeft beide zoekknoppen'), n);
    const h = await g.evaluateAll(a => a.map(x => [x.href, x.rel, x.target, x.getBoundingClientRect().height])), kh = await k.evaluateAll(a => a.map(x => x.href)); 
    ok(h.every(([u, r, t, y]) => new URL(u).host === 'www.google.com' && new URL(u).searchParams.get('q').length > 3 && /noreferrer/.test(r) && t === '_blank' && y >= 44), N('Google: juiste zoekterm, nieuw tabblad, groot genoeg'), JSON.stringify(h[0]));
    const zichtbaar = await li.evaluateAll(a => a.map(x => x.textContent.match(/Zoek naar “(.+?)”/)[1])); ok(kh.every((u, i) => new URL(u).searchParams.get('q') === zichtbaar[i]), N('KlasCement zoekt wat er op het scherm staat'));
    ok(await breed(), N('advies past')); await vak.screenshot({ path: `${uit}/vangnet-${w}.png` });
    await p.goto(B + 'linkcontrole.html'); const r = p.locator('li'); ok(await r.count() === 96 && await breed(), N('overzicht toont alle links'));
    await r.nth(0).getByRole('button', { name: 'Werkt', exact: true }).click(); await r.nth(1).getByRole('button', { name: 'Werkt niet' }).click(); await p.reload(); ok((await p.locator('#stand').textContent()).startsWith('1 werken, 1 werken niet, 94'), N('keuzes blijven na herladen'));
    await p.selectOption('#toon', 'weg'); ok(await p.locator('li:visible').count() === 1, N('filter')); await p.getByRole('button', { name: 'Kopieer wat niet werkt' }).click(); ok(/^Algemene klasafspraken: https:/.test(await p.inputValue('#lijst')), N('lijst van kapotte links'));
    await p.selectOption('#toon', ''); await r.nth(1).getByRole('button', { name: 'Werkt niet' }).click(); ok((await p.locator('#stand').textContent()).includes('0 werken niet'), N('keuze weghalen'));
    ok(await p.evaluate(() => [...document.querySelectorAll('a,button,select')].every(e => e.getBoundingClientRect().height >= 44)), N('aanraakvlak')); await p.screenshot({ path: `${uit}/controle-${w}.png` }); await c.close();
  })).catch(e => ok(false, 'ronde', e.message.slice(0, 600)));
  ok(!fouten.length, 'geen scriptfouten', fouten.join(' | ')); await br.close(); srv.close(); console.log(mis ? mis + ' FOUT' : 'alles ok'); process.exit(mis ? 1 : 0);
})();
