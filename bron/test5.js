// Controles voor het wachtwoord. Gebruik: node test5.js <map voor schermafbeeldingen>
require('./test-open');
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), uit = process.argv[2];
let fouten = 0; const ok = (n, c, x = '') => { if (!c) fouten++; console.log((c ? 'ok   ' : 'FOUT ') + n, c ? '' : x); };
const W = 'paarse fiets op zolder', W2 = 'groene stoel in de tuin', GEHEIM = 'Zebrakind';
(async () => {
  const srv = http.createServer((q, a) => { if (q.url.includes('sw.js')) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'content-type': 'text/html' }); a.end(fs.readFileSync('site/index.html')); });
  await new Promise(r => srv.listen(0, r)); const B = `http://localhost:${srv.address().port}/`, br = await chromium.launch();
  const nieuw = async (o = {}, c) => { c ||= await br.newContext({ locale: 'nl-BE', acceptDownloads: true, viewport: { width: 1180, height: 820 }, ...o }); const p = await c.newPage(); p.setDefaultTimeout(8000); p.fout = []; p.on('pageerror', e => p.fout.push(e.message)); p.on('console', m => m.type() === 'error' && !/404|manifest/i.test(m.text()) && p.fout.push(m.text())); return p; };
  const naar = async p => { await p.goto(B + '#trajecten'); await p.waitForSelector('h1'); }, knop = (p, n) => p.getByRole('button', { name: n, exact: true });
  const schijf = p => p.evaluate(() => JSON.stringify(Object.entries(localStorage)));
  const traject = (id, naam) => ({ id, gewijzigd: 5, data: { id, naam, niveau: 'kind', type: 'gewoon', rol: 'zorgco', interventie: 'k-herhaaldlezen', tags: ['le1'], notitie: 'Notitie ' + GEHEIM, doel: 'Doel', start: '2026-12-01', reflectie: '2026-12-30', status: 'actief', eerder: [], aanpassingen: [], reflecties: [] } });
  const zaai = (p, extra = {}) => p.evaluate(([t, x]) => { localStorage.clear(); localStorage.setItem('zorgkompas:gestart', '1'); localStorage.setItem('zorgkompas:traject:a', JSON.stringify(t)); localStorage.setItem('zorgkompas:invoer', JSON.stringify({ stap: 2, tekst: 'Zebrakind loopt weg' })); for (const k in x) localStorage.setItem(k, x[k]); }, [traject('a', GEHEIM + ' A.'), extra]);
  const klaar = async (p, x) => { await naar(p); await zaai(p, x); await p.reload(); await p.waitForSelector('h1'); };
  const stelIn = async (p, w = W) => { await knop(p, 'Wachtwoord instellen').first().click(); await p.fill('#ww-nieuw', w); await p.fill('#ww-nog', w); await p.locator('dialog form button.bg-hoofd').click(); };
  const open = async (p, w = W) => { await p.fill('#ww-nu', w); await knop(p, 'Ontgrendelen').click(); };
  const weg = async p => { const a = p.locator('article', { hasText: GEHEIM + ' A.' }); await a.locator('summary').first().click(); await a.getByRole('button', { name: 'Traject verwijderen' }).first().click(); };
  const breed = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

  const gewoon = async () => {
    const p = await nieuw(); await klaar(p, { 'zorgkompas:traject:stuk': '{kapot ' + GEHEIM });
    ok('melding dat notities niet beveiligd zijn', await p.getByText('nog niet beveiligd').isVisible());
    await knop(p, 'Wachtwoord instellen').first().click(); ok('invoer krijgt de focus', await p.evaluate(() => document.activeElement.id) === 'ww-nieuw', await p.evaluate(() => document.activeElement.outerHTML.slice(0, 90)));
    await p.fill('#ww-nieuw', 'kort'); await p.keyboard.press('Enter'); ok('te kort wordt geweigerd', await p.getByText('Kies minstens 10 tekens').isVisible());
    await p.fill('#ww-nieuw', 'wachtwoord123'); await p.keyboard.press('Enter'); ok('te gemakkelijk wordt geweigerd', await p.getByText('te gemakkelijk').isVisible());
    await p.fill('#ww-nieuw', W); await p.fill('#ww-nog', W + 'x'); await p.keyboard.press('Enter'); ok('twee verschillende worden geweigerd', await p.getByText('niet gelijk').isVisible() && (await schijf(p)).includes(GEHEIM)); await p.screenshot({ path: uit + '/w-venster.png' });
    await p.keyboard.press('Escape'); ok('Escape sluit', !(await p.locator('dialog').count()));
    await stelIn(p); await p.getByText('Wachtwoord ingesteld.').waitFor(); let d = await schijf(p);
    ok('niets leesbaar op het toestel, ook geen kapot traject of invoer', !d.includes(GEHEIM) && !d.includes(W) && (d.match(/"zk1\./g) || []).length === 3, d.slice(0, 600)); ok('melding weg', !(await p.getByText('nog niet beveiligd').count()));
    // nieuwe wijziging gaat ook versleuteld
    await p.getByRole('link', { name: /Observatie/ }).click(); await p.fill('#observatie', GEHEIM + ' is snel afgeleid'); await knop(p, 'Naar beeldvorming').click(); await p.fill('#stem', GEHEIM + ' zegt nee'); await knop(p, 'Genereer onderbouwde aanpassingen').click(); if (await knop(p, 'Toch verder naar advies').count()) await knop(p, 'Toch verder naar advies').click();
    await p.getByRole('button', { name: /Start interventie & plan/ }).first().click(); await p.fill('#start-naam', GEHEIM + ' B.'); await p.fill('#start-doel', 'Rustig'); await knop(p, 'Start interventie').click(); await p.getByText(/ gestart$/).waitFor(); d = await schijf(p); ok('nieuw traject staat versleuteld op schijf', !d.includes(GEHEIM) && (d.match(/"zk1\./g) || []).length === 4);
    await knop(p, 'Ongedaan maken').click(); await p.waitForTimeout(150); ok('ongedaan maken werkt met wachtwoord', !(await p.locator('article', { hasText: GEHEIM + ' B.' }).count()));
    await knop(p, 'Vergrendel').click(); await p.getByText('ZorgKompas is vergrendeld').waitFor(); ok('vergrendeld: niets op het scherm of in het geheugen van de pagina', !(await p.content()).includes(GEHEIM)); await p.screenshot({ path: uit + '/w-slot.png' });
    await open(p, 'helemaal verkeerd'); await p.getByText('Dit wachtwoord klopt niet.').waitFor(); ok('fout wachtwoord opent niet', !(await p.locator('article').count()));
    await open(p); await p.locator('article', { hasText: GEHEIM + ' A.' }).waitFor(); await p.reload(); await p.getByText('is vergrendeld').waitFor(); await open(p); await p.locator('article', { hasText: GEHEIM + ' A.' }).waitFor(); ok('na herladen opnieuw wachtwoord nodig, gegevens terug', await p.getByText('Er is niets overschreven').isVisible());
    await p.getByRole('link', { name: /Observatie/ }).click(); ok('concept komt terug', await p.getByRole('heading', { name: 'Jouw beeld' }).isVisible()); await p.getByRole('link', { name: /Trajecten/ }).click();
    // back-up
    const [dl] = await Promise.all([p.waitForEvent('download'), knop(p, 'Back-up opslaan').click()]); const f = uit + '/w-backup.json'; await dl.saveAs(f); const t = fs.readFileSync(f, 'utf8'); ok('back-up is versleuteld', !t.includes(GEHEIM) && JSON.parse(t).versie === 2);
    const q = await nieuw(); await naar(q); await q.setInputFiles('#backup-bestand', f); await q.fill('#ww-nu', 'niet het goede'); await knop(q, 'Openen').click(); await q.getByText('Dit wachtwoord klopt niet.').waitFor(); await q.fill('#ww-nu', W); await knop(q, 'Openen').click(); ok('waarschuwt dat terugzetten hier leesbaar is', await q.getByText('Op dit toestel is nog geen wachtwoord').isVisible().catch(() => 0) || (await q.getByText('Op dit toestel is nog geen wachtwoord').waitFor().then(() => true))); await knop(q, 'Samenvoegen').click(); await q.locator('article', { hasText: GEHEIM + ' A.' }).waitFor(); ok('back-up opent op een ander toestel', true);
    // wijzigen en weghalen
    await knop(p, 'Wachtwoord wijzigen').first().click(); await p.fill('#ww-nu', W); await p.fill('#ww-nieuw', W2); await p.fill('#ww-nog', W2); await p.keyboard.press('Enter'); await p.getByText('Wachtwoord gewijzigd').waitFor(); await knop(p, 'Vergrendel').click(); await open(p, W); await p.getByText('klopt niet').waitFor(); await open(p, W2); await p.locator('article', { hasText: GEHEIM + ' A.' }).waitFor(); ok('wijzigen: oud werkt niet meer, nieuw wel', true);
    await p.setInputFiles('#backup-bestand', f); await knop(p, 'Samenvoegen').waitFor(); ok('oude back-up opent vanzelf in dezelfde app', true); await p.keyboard.press('Escape');
    await knop(p, 'Wachtwoord weghalen').first().click(); await p.fill('#ww-nu', W2); await p.keyboard.press('Enter'); await p.getByText('Wachtwoord weggehaald').waitFor(); d = await schijf(p); ok('weghalen: alles staat er nog, leesbaar', d.includes(GEHEIM + ' A.') && d.includes('{kapot') && !d.includes('zk1.') && !d.includes('zorgkompas:slot')); ok('geen scriptfouten', !p.fout.length && !q.fout.length, [...p.fout, ...q.fout].join());
  };
  const rampen = async () => {
    const p = await nieuw(); await klaar(p); const voor = await schijf(p);
    await p.evaluate(() => { const o = Storage.prototype.setItem; let n = 0; window.herstel = () => { Storage.prototype.setItem = o; }; Storage.prototype.setItem = function (k, v) { if (String(v).startsWith('zk1.') && ++n === 2) throw new Error('vol'); return o.call(this, k, v); }; });
    await stelIn(p); await p.getByText('Dit lukte niet. Er is niets gewijzigd.').waitFor(); await p.evaluate(() => herstel()); const s = x => JSON.stringify(JSON.parse(x).sort()); ok('opslag vol tijdens omzetten: alles blijft zoals het was', s(await schijf(p)) === s(voor), await schijf(p)); await p.keyboard.press('Escape');
    await stelIn(p); await p.getByText('Wachtwoord ingesteld.').waitFor();
    // onderbroken omzetting: een leesbaar stuk naast het slot
    await p.evaluate(t => localStorage.setItem('zorgkompas:traject:c', JSON.stringify(t)), traject('c', GEHEIM + ' C.')); await p.reload(); await open(p); await p.locator('article', { hasText: GEHEIM + ' C.' }).waitFor(); ok('onderbroken omzetting wordt afgemaakt', !(await schijf(p)).includes(GEHEIM));
    // geknoei: tekst van a op de plaats van c
    await p.evaluate(() => localStorage.setItem('zorgkompas:traject:c', localStorage.getItem('zorgkompas:traject:a'))); await p.reload(); await open(p); await p.locator('article', { hasText: GEHEIM + ' A.' }).waitFor(); ok('verwisselde gegevens worden niet aanvaard en blijven staan', await p.getByText('1 traject kan niet gelezen worden').isVisible());
    // schrijven mislukt met wachtwoord
    await p.evaluate(() => { const o = Storage.prototype.setItem; window.herstel = () => { Storage.prototype.setItem = o; }; Storage.prototype.setItem = () => { throw new Error('vol'); }; }); p.once('dialog', d => d.accept()); await weg(p); await p.getByText('Nog niet opgeslagen. We').waitFor(); ok('mislukt bewaren wordt eerlijk gemeld', await p.getByText('Je laatste wijziging is nog niet opgeslagen').isVisible());
    await knop(p, 'Vergrendel').click(); await p.getByText('Nog niet alles is opgeslagen').waitFor(); ok('niet vergrendelen zolang iets niet bewaard is', !(await p.getByText('is vergrendeld').count())); await p.evaluate(() => herstel()); await p.getByText('Je laatste wijziging is nog niet opgeslagen').waitFor({ state: 'detached' }); ok('daarna vanzelf bewaard en melding weg', true);
    // kapotte kop
    await p.evaluate(() => { window.kop = localStorage.getItem('zorgkompas:slot'); localStorage.setItem('zorgkompas:slot', '{stuk'); }); const d = await schijf(p); await p.reload(); await open(p); await p.getByText('De beveiliging is beschadigd').waitFor(); ok('kapot slot: niets overschreven', await schijf(p) === d); ok('geen scriptfouten (rampen)', !p.fout.length, p.fout.join());
  };
  const tabs = async () => {
    const p = await nieuw(); await klaar(p); const q = await nieuw({}, p.context()); await naar(q); await q.locator('article', { hasText: GEHEIM }).waitFor();
    await stelIn(p); await p.getByText('Wachtwoord ingesteld.').waitFor(); await q.getByText('is vergrendeld').waitFor(); ok('ander tabblad vergrendelt mee', !(await q.content()).includes(GEHEIM) && !(await schijf(p)).includes(GEHEIM));
    await open(q); const a = q.locator('article', { hasText: GEHEIM + ' A.' }); await a.waitFor(); await weg(q); await q.getByText(/verwijderd$/).waitFor(); await p.locator('article', { hasText: GEHEIM + ' A.' }).waitFor({ state: 'detached' }); ok('wijziging komt versleuteld door in het andere tabblad', true); await knop(q, 'Ongedaan maken').click(); await p.locator('article', { hasText: GEHEIM + ' A.' }).waitFor();
    // vergeten
    await knop(p, 'Vergrendel').click(); await p.getByText('Wachtwoord vergeten?').click(); ok('wissen vraagt eerst een bevestiging', !(await knop(p, 'Wis alles en begin opnieuw').count())); await p.getByLabel(/Ik begrijp dat/).check(); await knop(p, 'Wis alles en begin opnieuw').click(); await p.getByText('Alles gewist').waitFor(); await knop(p, 'Ongedaan maken').click(); await p.getByText('is vergrendeld').waitFor(); await open(p); await p.locator('article', { hasText: GEHEIM + ' A.' }).waitFor(); ok('wissen kan ongedaan gemaakt worden', !p.fout.length && !q.fout.length, [...p.fout, ...q.fout].join());
  };
  const tijd = async () => {
    const p = await nieuw(); await p.clock.install(); await klaar(p); await stelIn(p); await p.getByText('Wachtwoord ingesteld.').waitFor(); await p.clock.fastForward('14:00'); await p.mouse.wheel(0, 50); await p.waitForTimeout(100); ok('blijft open bij gebruik', !(await p.getByText('is vergrendeld').count())); await p.clock.fastForward('15:30'); await p.getByText('is vergrendeld').waitFor(); ok('vergrendelt na een kwartier', !(await p.content()).includes(GEHEIM));
  };
  const klein = async (b, donker) => {
    const p = await nieuw({ viewport: { width: b, height: 800 }, colorScheme: donker ? 'dark' : 'light' }), mis = []; const kijk = async n => { const w = await breed(p); if (w > 0) mis.push(n + w); for (const k of await p.locator('button:visible,summary:visible').all()) { const r = await k.boundingBox(); if (r && r.height < 43.5) mis.push(n + ' klein ' + await k.innerText()); } await p.screenshot({ path: `${uit}/w${b}-${n}.png`, fullPage: true }); };
    await klaar(p); await kijk('melding'); await stelIn(p, 'kort'); await kijk('fout'); await p.keyboard.press('Escape'); await stelIn(p); await p.getByText('Wachtwoord ingesteld.').waitFor(); await kijk('open'); await knop(p, 'Vergrendel').click(); await p.getByText('Wachtwoord vergeten?').click(); await p.getByLabel(/Ik begrijp dat/).check(); await kijk('slot'); ok(`schermen passen (${b})`, !mis.length, mis.join());
  };
  const los = async () => { const p = await nieuw(); await p.goto('file://' + require('path').resolve('ZorgKompas.html') + '#trajecten'); await p.waitForSelector('h1'); await stelIn(p); await p.getByText('Wachtwoord ingesteld.').waitFor(); await p.reload(); await open(p); await p.locator('article').first().waitFor(); ok('werkt ook in het losse bestand', !p.fout.length, p.fout.join()); };
  (await Promise.allSettled([gewoon(), rampen(), tabs(), tijd(), klein(320, false), klein(412, true), los()])).forEach((x, n) => x.status === 'rejected' && ok('ronde afgewerkt ' + n, false, x.reason.stack.slice(0, 900))); await br.close(); srv.closeAllConnections(); srv.close(); process.exit(fouten ? 1 : 0);
})();
