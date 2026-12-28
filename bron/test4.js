// Controles voor de zelfstandige versie. Gebruik: node test4.js <map voor schermafbeeldingen>
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path'), uit = process.argv[2];
let fouten = 0; const ok = (n, c, x = '') => { if (!c) fouten++; console.log((c ? 'ok   ' : 'FOUT ') + n, c ? '' : x); };
(async () => {
  let extra = ''; const soort = { html: 'text/html', js: 'text/javascript', png: 'image/png', webmanifest: 'application/manifest+json' };
  const srv = http.createServer((q, a) => { let f = q.url.split('?')[0].replace('/zorgkompas/', ''); if (!q.url.startsWith('/zorgkompas/') || !fs.existsSync('site/' + (f = f || 'index.html'))) { a.writeHead(404, { 'content-type': 'text/html' }); return a.end('<p>andere app</p>'); }
    a.writeHead(200, { 'content-type': soort[path.extname(f).slice(1)] || 'text/plain' }); let d = fs.readFileSync('site/' + f); if (extra && f === 'sw.js') d = String(d).replace(/'zorgkompas-[^']+'/, "'zorgkompas-nieuw'").replace(/(name="versie" content=")\w+/, '$1nieuw'); if (extra === 'v2' && f === 'index.html') d = String(d).replace('<html ', '<html data-nieuw ').replace(/(name="versie" content=")\w+/, '$1nieuw'); a.end(d); });
  await new Promise(r => srv.listen(0, r)); const B = `http://localhost:${srv.address().port}/zorgkompas/`, br = await chromium.launch();
  const nieuw = async (o = {}) => { const c = await br.newContext({ locale: 'nl-BE', acceptDownloads: true, ...o }), p = await c.newPage(); p.setDefaultTimeout(8000); p.fout = []; p.weg = []; p.on('pageerror', e => p.fout.push(e.message)); p.on('console', m => m.type() === 'error' && p.fout.push(m.text())); c.on('request', r => !/^(http:\/\/localhost|data:|file:|blob:)/.test(r.url()) && p.weg.push(r.url())); return p; };
  const knop = (p, n) => p.getByRole('button', { name: n });
  const invul = async p => { await p.check('#niveau-kind'); await knop(p, 'Naar observaties').click(); await p.fill('#observatie', 'Het kind loopt telkens de klas uit.'); };
  const web = async () => {
    const p = await nieuw({ viewport: { width: 412, height: 900 } }); await p.goto(B + 'x'.repeat(0)); await p.waitForSelector('h1');
    await p.evaluate(() => caches.open('andere-app')); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForFunction(() => navigator.serviceWorker.controller);
    ok('lettertypes zitten erin', await p.evaluate(async () => { const f = await Promise.all(['400 16px Nunito', '800 16px Nunito'].map(x => document.fonts.load(x))); return f.every(x => x.length === 1 && x[0].status === 'loaded'); }));
    ok('icoon en manifest kloppen', await p.evaluate(async () => { const m = JSON.parse(await (await caches.match('manifest.webmanifest')).text()); return m.display === 'standalone' && m.icons.length === 4 && m.id === '/zorgkompas/'; }));
    const cdp = await p.context().newCDPSession(p), inst = await cdp.send('Page.getInstallabilityErrors'); ok('browser vindt de app installeerbaar', !inst.installabilityErrors.filter(e => e.errorId !== 'in-incognito').length, JSON.stringify(inst));
    await invul(p); await p.getByText('ZorgKompas op je toestel zetten').click(); ok('uitleg om te installeren', await p.getByText('Zet op beginscherm').isVisible()); await p.screenshot({ path: uit + '/los-412.png', fullPage: true });
    await p.waitForTimeout(500); await p.context().setOffline(true); await new Promise(r => { srv.close(r); srv.closeAllConnections(); });
    await p.reload(); await p.waitForSelector('h1'); ok('werkt zonder internet en onthoudt invoer', await p.inputValue('#observatie') === 'Het kind loopt telkens de klas uit.');
    ok('geen verzoek naar een andere site, geen fouten', !p.weg.length && !p.fout.length, p.weg.join() + p.fout.join());
    // de volledige kennisbank zonder internet: elke lijst opent, ook na opnieuw laden
    await p.reload(); await p.getByRole('link', { name: /Kennis/ }).click(); let leeg = [];
    for (const naam of ['Aanpakken', 'Kaders', 'Situaties', 'Materiaal']) { await knop(p, new RegExp('^' + naam + ' \\(\\d+\\)$')).click(); if (!await p.locator('main details, main article, main li').count()) leeg.push(naam); }
    await knop(p, /^Aanpakken/).click(); await p.fill('#aanpakzoek', 'agresie'); await p.getByRole('link', { name: 'Bronnen' }).click(); if (!await p.getByText(/^179 van 179 bronnen$/).count()) leeg.push('Bronnen'); await p.getByRole('link', { name: 'Kennis' }).click(); await p.fill('#aanpakzoek', 'agresie'); ok('hele kennisbank en zoeken werken zonder internet', !leeg.length && await p.locator('details[name=aanpak]').count() > 5, leeg.join());
    ok('app zegt dat de kennisbank op het toestel staat', await p.getByText('De volledige kennisbank staat op dit toestel').isVisible()); await p.getByRole('link', { name: /advies/ }).click();
    const poort = +new URL(B).port; await new Promise(r => srv.listen(poort, r)); await p.context().setOffline(false); 
    const melding = p.getByRole('button', { name: 'Er is een nieuwe versie beschikbaar, klik om te vernieuwen' }); ok('geen melding als er niets nieuws is', !await melding.count());
    // sw.js is al nieuw, de pagina nog niet: niets bewaren, oude versie blijft werken
    extra = 'half'; await p.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update())).catch(() => {}); await p.waitForFunction(() => navigator.serviceWorker.getRegistration().then(r => !r.installing && !r.waiting)); await p.waitForTimeout(300);
    ok('halve publicatie wordt niet als nieuwe versie bewaard', !await p.evaluate(() => caches.has('zorgkompas-nieuw')) && !await melding.count());
    extra = 'v2';
    await p.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update())); await p.evaluate(async () => { for (let n = 0; n < 80; n++) { const k = await caches.keys(); if (k.includes('zorgkompas-nieuw') && k.filter(x => x.startsWith('zorgkompas-')).length === 1) return; await new Promise(r => setTimeout(r, 100)); } throw Error('oude versie blijft staan'); });
    await melding.waitFor(); ok('melding bij een nieuwe versie, nog niets herladen', await p.locator('html[data-nieuw]').count() === 0); await p.screenshot({ path: uit + '/nieuwe-versie-412.png' });
    await p.setViewportSize({ width: 320, height: 640 }); ok('melding past op 320 px', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.screenshot({ path: uit + '/nieuwe-versie-320.png' });
    await p.fill('#observatie', 'Het kind loopt telkens de klas uit. Net getypt.'); await Promise.all([p.waitForEvent('load'), melding.click()]); await p.waitForSelector('h1'); ok('laatste letters blijven bewaard na vernieuwen', /Net getypt/.test(await p.inputValue('#observatie')));
    await p.waitForTimeout(500); ok('melding is weg na vernieuwen', !await melding.count()); ok('nieuwe versie staat er, gegevens blijven', await p.locator('html[data-nieuw]').count() === 1 && /klas uit/.test(await p.inputValue('#observatie')));
    ok('opslag van andere apps blijft staan', await p.evaluate(() => caches.has('andere-app')));
  };
  const los = async () => {
    const p = await nieuw({ viewport: { width: 1180, height: 820 }, offline: true }); await p.goto('file://' + path.resolve('ZorgKompas.html')); await p.waitForSelector('h1'); await invul(p);
    await knop(p, 'Naar beeldvorming').click(); await knop(p, 'Genereer onderbouwde aanpassingen').click(); await knop(p, 'Toch verder naar advies').click(); await knop(p, /Start interventie & plan/).first().click(); await p.fill('#start-naam', 'Test T.'); await p.fill('#start-doel', 'Blijft in de klas'); await p.getByRole('button', { name: 'Start interventie', exact: true }).click(); await p.locator('article', { hasText: 'Test T.' }).waitFor(); 
    await p.reload(); await p.waitForSelector('h1'); await p.getByRole('link', { name: /Trajecten/ }).click(); ok('los bestand: traject blijft bewaard', await p.locator('article', { hasText: 'Test T.' }).count() > 0);
    const [d] = await Promise.all([p.waitForEvent('download'), knop(p, 'Back-up opslaan').click()]), f = uit + '/proef-backup.json'; await d.saveAs(f);
    const q = await nieuw(); await q.goto('file://' + path.resolve('ZorgKompas.html') + '#trajecten'); await q.waitForSelector('h1'); await q.setInputFiles('#backup-bestand', f); await knop(q, 'Samenvoegen').click(); ok('back-up verhuist naar een ander toestel', await q.locator('article', { hasText: 'Test T.' }).count() > 0);
    ok('los bestand: geen installatie-uitleg, geen fouten, niets naar buiten', !(await p.getByText('op je toestel zetten').count()) && ![...p.fout, ...q.fout, ...p.weg, ...q.weg].length, [...p.fout, ...q.fout, ...p.weg].join());
  };
  ok('gewone versie toont geen installatie-uitleg', !fs.readFileSync('index.html', 'utf8').includes('window.ZELFSTANDIG = true'));
  ok('geen e-mailadres in de bestanden', ['site/index.html', 'site/sw.js', 'ZorgKompas.html'].every(f => !/[\w.]+@(?!font|media|import|supports|keyframes|page)[\w-]+\.(com|be|net|org)\b/i.test(fs.readFileSync(f, 'utf8'))));
  (await Promise.allSettled([web(), los()])).forEach(x => x.status === 'rejected' && ok('ronde afgewerkt', false, x.reason.message)); await br.close(); srv.closeAllConnections(); srv.close(); process.exit(fouten ? 1 : 0);
})();
