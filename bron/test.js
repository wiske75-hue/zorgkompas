// Controles in een echte browser. Gebruik: node test.js <map met react/react-dom/htm pakketten> <map voor schermafbeeldingen>
require('./test-open');
const { chromium } = require('playwright'), fs = require('fs'), [,, lib, uit] = process.argv;
const B = 'https://zk.test/';
let fouten = 0; const ok = (n, c, x = '') => { if (!c) fouten++; console.log((c ? 'ok   ' : 'FOUT ') + n, c ? '' : x); };
(async () => {
  const br = await chromium.launch();
  const door = async p => { await p.getByRole('button', { name: 'Naar beeldvorming' }).click(); await p.getByRole('button', { name: 'Genereer onderbouwde aanpassingen' }).click(); await p.getByRole('button', { name: 'Toch verder naar advies' }).click(); };
  const verder = async p => { await p.getByRole('button', { name: 'Genereer onderbouwde aanpassingen' }).click(); const t = p.getByRole('button', { name: 'Toch verder naar advies' }); if (await t.count()) await t.click(); };
  const nieuw = async (o = {}, init) => {
    const c = await br.newContext({ viewport: { width: 1180, height: 820 }, locale: 'nl-BE', ...o });
    await c.route('**/*', r => { const u = r.request().url();
      if (u.startsWith(B)) return r.fulfill({ contentType: 'text/html', body: fs.readFileSync('index.html') });
      const m = u.match(/npm\/(react|react-dom|htm)@([\d.]+)\/(.+)/);
      if (m) return r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(`${lib}/${m[1]}-${m[2]}/package/${m[3]}`) });
      return r.continue(); });
    if (init) await c.addInitScript(init);
    const p = await c.newPage(); p.setDefaultTimeout(5000); p.fout = []; p.on('pageerror', e => p.fout.push(e.message)); p.on('console', m => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && p.fout.push(m.text()));
    await p.goto(B); await p.waitForSelector('h1'); return p; };
  const knop = (p, n, x = {}) => p.getByRole('button', { name: n, ...x });
  const kiesTag = async (p, naam) => { await p.fill('#tagzoek', naam); await knop(p, naam, { exact: true }).first().click(); await p.fill('#tagzoek', ''); };
  const breedte = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

  const p = await nieuw();
  // kennis: inhoud klopt
  const src = ['observaties.js', 'data.js', 'interventies-t2.js', 'interventies2.js', 'materiaal.js', 'gericht.js', 'gericht2.js', 'types.js', 'tips.js', 'doelgroep.js', 'leerjaar.js', 'kaders.js', 'bronnen.js', 'links.js', 'situaties.js', 'beeldvorming.js', 'logica.js', 'opvolging.js', 'zoeken.js', 'klas.js', 'spraak.js'].map(f => fs.readFileSync('src/' + f, 'utf8')).join('\n');
  const L = new Function(src + ';return{INSCHATTING,VOORBEREIDING,HAALBAARHEID,BUTYPES,OMZETTEN,omzetting,INTERVENTIES,INT,TAG,KADER,NIVEAUS,DOMEINEN,DREMPELS,KADERS,zoekVoorstellen,bepaalAdvies,herken,herkenDrempels}')();
  let mis = [];
  for (const n in L.NIVEAUS) for (const t in L.TAG) { const v = L.zoekVoorstellen(n, [t]); if (v.length < 1 || v.length > 4 || v.some(x => !x.match.includes(t))) mis.push(n + t + v.length); }
  ok('elke observatie geeft enkel voorstellen die erbij passen', !mis.length, mis.join());
  mis = L.INTERVENTIES.filter(i => i.k.some(k => !L.KADER[k]) || i.t.some(t => !L.TAG[t]) || i.d.some(d => !L.DOMEINEN[d]) || !i.go || !i.bo || !i.fijn || !i.bron || i.stappen.length < 3 || !['sterk','redelijk','beperkt'].includes(i.b)).map(i => i.id);
  ok(`${L.INTERVENTIES.length} interventies volledig`, !mis.length && Object.keys(L.INT).length === L.INTERVENTIES.length, mis.join());
  const T = r => ({ interventie: 'k-herhaaldlezen', niveau: 'kind', tags: ['le1'], eerder: [], reflecties: r || [] });
  const F = (u, e, r) => L.bepaalAdvies(T(r), { uitvoering: u, effect: e, drempels: [], tekst: 'geen tijd' });
  const tabel = { 'volledig positief': 'behouden', 'deels positief': 'behouden', 'nauwelijks positief': 'aanpassen', 'volledig neutraal': 'aanpassen', 'deels neutraal': 'aanpassen', 'nauwelijks neutraal': 'aanpassen', 'volledig negatief': 'vervangen', 'deels negatief': 'vervangen', 'nauwelijks negatief': 'aanpassen' };
  for (const [k, v] of Object.entries(tabel)) ok('advies ' + k, F(...k.split(' ')).soort === v);
  ok('tweede keer zonder effect wordt vervangen', F('volledig', 'neutraal', [{ effect: 'neutraal' }]).soort === 'vervangen');
  ok('alternatief is een andere aanpak', !['k-herhaaldlezen', null].includes(F('volledig', 'negatief').alternatief));

  mis = []; for (const [b, t] of Object.entries(L.BUTYPES)) { if (Object.keys(t.tips).length !== Object.keys(L.DOMEINEN).length || Object.values(t.tips).some(x => !x) || t.voorrang.some(i => !L.INT[i])) mis.push(b); for (const n in L.NIVEAUS) for (const g in L.TAG) { const v = L.zoekVoorstellen(n, [g], [], 4, { type: 'buitengewoon', bt: b }); if (!v.length) mis.push(b + n + g); const zonder = L.zoekVoorstellen(n, [g], [], 4); if (zonder[0].match.length && !v[0].match.length) mis.push('volgorde ' + b + g); } }
  ok('8 types volledig, observatie blijft zwaarder wegen dan type', !mis.length && Object.keys(L.BUTYPES).length === 8, mis.join());
  ok('omzettingen verwijzen naar bestaande interventies', L.OMZETTEN.every(([t, ids]) => L.BUTYPES[t] && ids.every(i => L.INT[i])));
  ok('elke interventie heeft beide badges', L.INTERVENTIES.every(i => L.VOORBEREIDING[L.INSCHATTING[i.id]?.[0]] && L.HAALBAARHEID[L.INSCHATTING[i.id][1]]));
  const H = (e, h, r) => L.bepaalAdvies(T(r), { uitvoering: 'volledig', effect: e, haalbaar: h, drempels: [], tekst: '' });
  ok('werkt maar te zwaar: aanpassen', H('positief', 2).soort === 'aanpassen' && /lichter/.test(H('positief', 2).tips[0].titel)); ok('werkt en haalbaar: behouden', H('positief', 3).soort === 'behouden');
  // type kiezen, tot in het MDO-overzicht; en een traject van vorige versie zonder type
  for (const [b, donker] of [[1180, false], [320, true]]) {
    const y = await nieuw({ viewport: { width: b, height: 820 }, colorScheme: donker ? 'dark' : 'light' });
    ok('type verborgen bij gewoon onderwijs', !(await y.locator('#butype').count())); await y.check('#type-buitengewoon'); await y.selectOption('#butype', 't6'); await y.screenshot({ path: `${uit}/t${b}-1.png`, fullPage: true });
    await knop(y, 'Naar observaties').click(); await kiesTag(y, 'Instructies met meerdere stappen vergeten'); await door(y);
    ok('geen tegenstrijdig fotoadvies bij type 6', !(await y.getByText('Werk met foto’s van de eigen klas').count())); ok('advies voor type 6', await y.getByText('Op maat van type 6').isVisible() && await y.getByText('voelbare, vergrote of gesproken').first().isVisible()); await y.screenshot({ path: `${uit}/t${b}-2.png`, fullPage: true }); ok('past op ' + b, await breedte(y) <= 0);
    await knop(y, /Start interventie & plan/).first().click(); await y.fill('#start-naam', 'S.'); await y.fill('#start-doel', 'Doel'); await knop(y, 'Start interventie', { exact: true }).click();
    const s = y.locator('article', { hasText: 'S.' }).filter({ hasText: 'Type 6' }); await s.locator('summary').click(); await s.getByRole('button', { name: 'Overzicht voor MDO' }).click(); ok('type in MDO-overzicht', await y.getByText('Buitengewoon lager onderwijs, type 6').isVisible() && /Voor type 6/.test(await y.locator('#mdo-blad').innerText()));
    await y.evaluate(() => { const k = 'zorgkompas:traject:voorbeeld-routines', o = JSON.parse(localStorage.getItem(k)); delete o.data.bt; localStorage.setItem(k, JSON.stringify(o)); }); await y.goto(B + '#trajecten'); await y.reload(); await y.waitForSelector('article');
    ok('traject van vorige versie blijft leesbaar', await y.locator('article').count() === 3 && !y.fout.length, y.fout.join());
  }

  // flow
  await p.screenshot({ path: uit + '/1-context.png' });
  await p.locator('.keuze-niveau').nth(1).click(); ok('kaart kiest klasniveau', await p.locator('#niveau-klas').isChecked());
  await p.locator('.keuze-niveau').nth(0).click();
  await knop(p, 'Naar observaties').click();
  await knop(p, 'Naar beeldvorming').click();
  ok('zonder observatie komt er uitleg', await p.getByText('Kies minstens één observatie, of').isVisible());
  await p.fill('#observatie', 'M. vergeet de instructie en is snel afgeleid'); ok('tekst geeft suggesties', await p.getByRole('button', { name: 'Snel afgeleid zijn' }).first().isVisible());
  await kiesTag(p, 'Moeilijk op gang komen'); await p.screenshot({ path: uit + '/2-observaties.png', fullPage: true });
  await p.reload(); await p.waitForSelector('#observatie'); ok('invoer blijft na herladen', (await p.inputValue('#observatie')).startsWith('M. vergeet'));
  await door(p); await p.screenshot({ path: uit + '/3-advies.png', fullPage: true });
  ok('3 voorstellen getoond', await p.locator('details[name=voorstel]').count() === 3); await p.locator('details[name=voorstel] > summary').nth(1).click(); ok('één voorstel tegelijk open', await p.locator('details[name=voorstel][open]').count() === 1); await p.locator('details[name=voorstel] > summary').nth(0).click();
  await knop(p, /Start interventie & plan/).first().click(); await p.screenshot({ path: uit + '/4-start.png' });
  await p.keyboard.press('Escape'); ok('Escape sluit venster', !(await p.locator('dialog').count())); ok('focus terug op knop', await p.evaluate(() => /Start interventie/.test(document.activeElement.textContent)));
  await knop(p, /Start interventie & plan/).first().click();
  await p.fill('#start-naam', 'M., derde leerjaar'); await p.fill('#start-doel', 'Begint binnen twee minuten.');
  await knop(p, 'Start interventie', { exact: true }).dblclick().catch(() => {});
  await p.waitForSelector('article'); ok('dubbel tikken maakt één traject', await p.locator('article').count() === 3, await p.locator('article').count());
  await p.reload(); await p.waitForSelector('article'); ok('traject blijft na herladen', await p.locator('article').count() === 3);
  await p.screenshot({ path: uit + '/5-trajecten.png', fullPage: true });
  // reflectie op voorbeeld lezen
  const kaart = p.locator('article', { hasText: 'N., tweede leerjaar' });
  await kaart.getByRole('button', { name: 'Reflecteer & stuur bij' }).click(); await p.screenshot({ path: uit + '/6-reflectie.png', fullPage: true });
  await p.check('#uitvoering-volledig'); await p.check('#effect-1'); await p.check('#haalbaar-2'); await p.fill('#drempels', 'Er was geen tijd.'); await knop(p, 'Toon vervolgadvies').click();
  ok('vervangadvies getoond', await p.getByRole('heading', { name: 'Vervangen door een alternatief' }).isVisible()); await p.screenshot({ path: uit + '/7-vervangen.png', fullPage: true });
  await knop(p, 'Start alternatief').click(); await knop(p, 'Start interventie', { exact: true }).click(); await p.waitForSelector('article');
  ok('oud traject staat bij Vervangen', await knop(p, 'Vervangen (1)').isVisible());
  await knop(p, 'Ongedaan maken').click(); ok('ongedaan maken zet alles terug', await knop(p, 'Vervangen (0)').isVisible() && await p.locator('article').count() === 3);
  const k2 = p.locator('article', { hasText: 'M., derde' }); await k2.getByRole('button', { name: 'Reflecteer & stuur bij' }).click();
  await p.check('#uitvoering-deels'); await p.check('#effect-3'); await p.check('#haalbaar-4'); await knop(p, 'Te weinig tijd').click(); await knop(p, 'Toon vervolgadvies').click(); await p.screenshot({ path: uit + '/8-aanpassen.png', fullPage: true });
  await knop(p, 'Voeg bijsturing toe').click(); await k2.getByText('Stappen en verloop').click(); ok('bijsturing in verloop', await k2.locator('text=Bijgestuurd').count() === 2);
  await k2.getByRole('button', { name: 'Traject verwijderen' }).click(); ok('verwijderd', await p.locator('article').count() === 2);
  await knop(p, 'Ongedaan maken').click(); ok('terug na ongedaan maken', await p.locator('article').count() === 3);
  // MDO
  await p.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await k2.getByRole('button', { name: 'Exporteer MDO-samenvatting' }).click(); await p.getByText('MDO-samenvatting gekopieerd').waitFor();
  const ex = await p.evaluate(() => navigator.clipboard.readText()); fs.writeFileSync(uit + '/export.txt', ex); ok('export heeft de vier onderdelen in volgorde', /M\., derde leerjaar[\s\S]*\nOBSERVATIE\n[\s\S]*\nAANPAK\n[\s\S]*\nLITERATUURKADER\n[\s\S]*\nREFLECTIE-UITKOMST\n[\s\S]*3 op 5[\s\S]*4 op 5/.test(ex));
  await k2.locator('summary').click(); await k2.getByRole('button', { name: 'Overzicht voor MDO' }).click(); await knop(p, 'Kopieer overzicht').click(); await p.getByText('Overzicht gekopieerd').waitFor();
  const klad = await p.evaluate(() => navigator.clipboard.readText()); ok('klembord bevat traject', /M\., derde leerjaar[\s\S]*Bijsturing/.test(klad)); await p.screenshot({ path: uit + '/9-mdo.png' });
  await p.pdf({ path: uit + '/mdo.pdf' }); await knop(p, 'Sluiten').click();
  // back-up en twee vensters
  const [dl] = await Promise.all([p.waitForEvent('download'), knop(p, 'Back-up opslaan').click()]); const bp = uit + '/backup.json'; await dl.saveAs(bp);
  const q = await p.context().newPage(); await q.goto(B + '#trajecten'); await q.waitForSelector('article');
  const w = q.locator('article', { hasText: 'Klas Zon' }); await w.locator('summary').click(); await w.getByRole('button', { name: 'Traject verwijderen' }).click();
  await p.waitForTimeout(300); ok('ander venster neemt wijziging over', await p.locator('article').count() === 2);
  await p.setInputFiles('#backup-bestand', bp); await knop(p, 'Alles vervangen').click(); ok('back-up vervangen zet alles terug', await p.locator('article').count() === 3);
  await p.setInputFiles('#backup-bestand', { name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') }); ok('foute back-up geweigerd', await p.getByText('geen leesbare back-up').waitFor().then(() => true, () => false));
  // volle opslag
  await p.evaluate(() => { Storage.prototype._s = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new DOMException('vol', 'QuotaExceededError'); }; });
  const e1 = p.locator('article').first(); await e1.locator('summary').click(); await e1.getByRole('button', { name: 'Traject verwijderen' }).click(); ok('volle opslag wordt gemeld', await p.getByText('nog niet opgeslagen').first().isVisible());
  await p.evaluate(() => { Storage.prototype.setItem = Storage.prototype._s; }); await knop(p, 'Opnieuw proberen').click(); ok('opnieuw proberen lukt', await p.getByText('Alles is opgeslagen').isVisible());
  // kennisbank
  await p.getByRole('link', { name: 'Kennisbank' }).click(); await p.fill('#zoek', 'gc-verslag'); ok('zoeken vindt leersteun', await p.getByText(/^1 van \d+ kaders$/).isVisible()); await p.fill('#zoek', ''); await p.screenshot({ path: uit + '/10-kennis.png' });
  ok('geen scriptfouten', !p.fout.length, p.fout.join());
  // geen opslag
  const g = await nieuw({}, () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('dicht'); } })); ok('zonder opslag: waarschuwing', await g.getByText('laat niet toe om gegevens te bewaren').isVisible() && !g.fout.length, g.fout.join());
  // zoals in een artifact: afdrukken via een opgeslagen printversie
  const a = await nieuw({}, () => { window.claude = { use: async n => n === 'downloads' ? { save: async x => { window.bewaard = x; return { status: 'saved' }; } } : null }; });
  await a.getByRole('link', { name: 'Trajecten & opvolging' }).click(); await knop(a, 'Overzicht voor MDO').first().click(); await knop(a, 'Printversie opslaan').click(); await a.getByText('Open de printversie').waitFor();
  const pv = await a.evaluate(() => window.bewaard); ok('printversie bevat alle trajecten', /mdo-overzicht.*html/.test(pv.filename) && /tweede leerjaar[\s\S]*Klas Zon/.test(pv.data) && !a.fout.length);
  const pp = await a.context().newPage(); await pp.setContent(pv.data); await pp.screenshot({ path: uit + '/11-printversie.png' });
  // kapot traject
  const c = await nieuw({}, () => { localStorage.setItem('zorgkompas:traject:x', '{kapot'); }); ok('kapot traject blijft staan', await c.evaluate(() => localStorage.getItem('zorgkompas:traject:x')) === '{kapot' && await c.getByText('Er is niets overschreven').isVisible());
  // smal, donker, leeg
  for (const [b, donker] of [[320, false], [412, true], [768, false]]) {
    const s = await nieuw({ viewport: { width: b, height: 800 }, colorScheme: donker ? 'dark' : 'light', hasTouch: true }); const n = `${uit}/s${b}-`; let br2 = [];
    const foto = async x => { br2.push(await breedte(s)); await s.screenshot({ path: n + x + '.png', fullPage: true }); };
    await foto('1'); await knop(s, 'Naar observaties').click(); await kiesTag(s, 'Snel afgeleid zijn'); await foto('2'); await door(s); await foto('3');
    await knop(s, /Start interventie & plan/).first().click(); await s.fill('#start-naam', 'Leerlingmeteenheellangenaamzonderspaties, vierde leerjaar'); await s.fill('#start-doel', 'x'.repeat(120)); await foto('4'); await knop(s, 'Start interventie', { exact: true }).click(); await s.waitForSelector('article'); await foto('5');
    await knop(s, 'Reflecteer & stuur bij').first().click(); await s.check('#effect-4'); await s.check('#haalbaar-2'); await foto('6'); await knop(s, 'Toon vervolgadvies').click(); ok('ontbrekend antwoord wordt genoemd', await s.getByText('Duid nog aan: de uitvoering.').isVisible()); await s.goto(B + '#kennisbank'); await s.waitForSelector('#zoek'); await foto('7');
    ok(`geen zijwaarts schuiven op ${b}`, Math.max(...br2) <= 0, br2.join()); ok(`geen scriptfouten op ${b}`, !s.fout.length, s.fout.join());
  }
  await br.close(); console.log(fouten ? fouten + ' FOUT' : 'alles geslaagd'); process.exit(fouten ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
