// Controles voor de kaders uit de lerarenopleiding. Gebruik: node test11.js <map voor schermafbeeldingen>
require('./test-open');
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), vm = require('vm'), uit = process.argv[2];
let mis = 0; const ok = (c, n, x = '') => { if (!c) mis++; console.log((c ? 'ok   ' : 'FOUT ') + n, c ? '' : x); };
const namen = fs.readFileSync('maak.sh', 'utf8').match(/const js=\[(.*?)\]/)[1].match(/[\w-]+\.js/g).filter(f => !/^(app|toestel|installeren|start|slot|opslag|versie|iconen)/.test(f));
const L = vm.runInNewContext(namen.map(f => fs.readFileSync('src/' + f, 'utf8')).join('\n') + ';({TAG,INT,INTERVENTIES,INSCHATTING,KADERS,KADER,KADERGROEPEN,BRIL,BRIL_BIJ,refs,BRONNEN,VANAF})');
const tags = Object.keys(L.TAG), slecht = f => L.KADERS.filter(f).map(k => k.id).join();
ok(!slecht(k => !k.naam || !k.kern || !k.zeg || !k.let || !k.zoek || !L.KADERGROEPEN[k.g] || k.praktijk.length < 3), 'elk kader is volledig, met thema en eerlijke kanttekening', slecht(k => !k.let || !k.g || k.praktijk.length < 3));
ok(!slecht(k => k.id !== 'types' && !k.vb), 'elk kader heeft een voorbeeld uit de klas', slecht(k => k.id !== 'types' && !k.vb));
ok(new Set(L.KADERS.map(k => k.id)).size === L.KADERS.length && L.KADERS.every(k => L.KADER[k.id] === k), 'geen dubbele kaders');
const zonder = [...L.KADERS, ...L.INTERVENTIES].flatMap(k => L.refs(k.bron).filter(r => /\((19|20)\d\d\)$/.test(r.tekst) && !r.bron).map(r => k.id + ': ' + r.tekst)); ok(!zonder.length, 'elke verwijzing met jaartal staat in de bronnenlijst', zonder.join(' | '));
ok(tags.every(t => L.BRIL[t] && L.KADER[L.BRIL[t].k] && /^[A-Z“].*[.?”]$/.test(L.BRIL[t].zie)) && Object.keys(L.BRIL).every(t => L.TAG[t]), 'elke observatie heeft een inzicht uit een bestaand kader', tags.filter(t => !L.BRIL[t] || !L.KADER[L.BRIL[t].k]).join());
ok(new Set(Object.values(L.BRIL).map(b => b.zie)).size === tags.length, 'geen dubbele inzichten');
const gebruikt = new Set([...Object.keys(L.BRIL_BIJ), ...L.INTERVENTIES.flatMap(i => i.k)]); ok(!slecht(k => k.id !== 'types' && ! gebruikt.has(k.id)), 'elk kader komt terug in het advies', slecht(k => !gebruikt.has(k.id)));
const nieuw = 'k-rustgesprek k-herstel k-hersteltijd k-oplosweg c-herstel c-betrokken c-stillezen c-oploswegen s-gezag c-getallenlijn c-soortvraagstuk'.split(' '); ok(nieuw.every(i => L.INT[i]?.stappen.length === 4 && L.INSCHATTING[i]), 'nieuwe aanpakken zijn volledig');
const alles = fs.readFileSync('src/kaders.js', 'utf8') + fs.readFileSync('src/interventies2.js', 'utf8'); ok(!/stageschool|examen|toledo|doorlichting|\bhogeschool\b|@\w+\.\w/i.test(alles), 'niets persoonlijks uit de notities');
ok(!/—/.test(fs.readFileSync('src/kaders.js', 'utf8')), 'gewone leestekens');

(async () => {
  const srv = http.createServer((q, a) => { const f = 'site' + q.url.split(/[?#]/)[0].replace(/\/$/, '/index.html'); if (/sw\.js/.test(f) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'content-type': f.endsWith('html') ? 'text/html' : f.endsWith('woff2') ? 'font/woff2' : 'text/javascript' }); a.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, r)); const br = await chromium.launch(), fouten = [], B = `http://localhost:${srv.address().port}/`;
  await Promise.all([[320, 'light'], [412, 'dark'], [1180, 'light']].map(async ([w, kl]) => {
    const c = await br.newContext({ viewport: { width: w, height: 900 }, colorScheme: kl, reducedMotion: 'reduce' }), p = await c.newPage(); p.on('pageerror', e => fouten.push(e.message));
    p.setDefaultTimeout(8000);
    const N = n => `${n} (${w})`, breed = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    await p.goto(B + '#kennisbank'); await p.waitForSelector('#kadergroep');
    ok(await p.getByText(`${L.KADERS.length} van ${L.KADERS.length} kaders`).isVisible() && await breed(), N('alle kaders zichtbaar'));
    const re = L.KADERS.filter(k => k.g === 'rekenen').length; await p.selectOption('#kadergroep', 'rekenen'); ok(await p.getByText(`${re} van ${L.KADERS.length} kaders`).isVisible() && await p.locator('details:not(footer details)').count() === re, N('kiezen op thema'));
    await p.fill('#zoek', 'maskeren'); await p.getByRole('button', { name: 'Toon alle kaders' }).click(); ok(await p.locator('details:not(footer details)').count() === L.KADERS.length && await p.inputValue('#zoek') === '', N('leeg scherm geeft een weg terug'));
    await p.fill('#zoek', 'haim omer'); ok(await p.locator('details:not(footer details)').count() === 1, N('zoeken op naam uit de notities')); await p.locator('details:not(footer details) > summary').click();
    ok(await p.getByText('Let op:').isVisible() && await p.getByRole('heading', { name: 'Voorbeeld' }).isVisible() && await p.getByText('Helpt bij:').isVisible() && await breed(), N('kader toont voorbeeld, kanttekening en observaties')); await p.screenshot({ path: `${uit}/kader-${w}.png`, fullPage: true });
    await p.goto(B); await p.reload(); await p.getByRole('button', { name: 'Naar observaties' }).click();
    for (const t of ['em2', 're4']) { await p.getByPlaceholder(/huistaken/).fill(L.TAG[t].naam); await p.getByText(L.TAG[t].naam, { exact: true }).first().click(); }
    await p.getByRole('button', { name: 'Naar beeldvorming' }).click(); await p.getByRole('button', { name: /advies/i }).last().click();
    const vak = p.locator('section', { has: p.locator('#bril-kop') }); ok(await vak.locator('li').count() === 2 && await vak.getByText(L.BRIL.em2.zie).isVisible() && await breed(), N('advies toont per observatie een andere bril')); await p.screenshot({ path: `${uit}/bril-${w}.png`, fullPage: true });
    await vak.getByRole('button').first().click(); const open = p.locator('details[open]:not(footer details)'); await open.first().waitFor(); ok(await open.getByText(L.KADER.rouw.vb).isVisible(), N('doorklikken opent het juiste kader')); await c.close();
  })).catch(e => ok(false, 'ronde', e.message.slice(0, 600)));
  ok(!fouten.length, 'geen scriptfouten', fouten.join(' | ')); await br.close(); srv.close(); console.log(mis ? mis + ' FOUT' : 'alles ok'); process.exit(mis ? 1 : 0);
})();
