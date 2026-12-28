// Controles voor observaties, opvolging per kind en bronnen. Gebruik: node test2.js <map met pakketten> <map voor schermafbeeldingen>
require('./test-open');
const { chromium } = require('playwright'), fs = require('fs'), [,, lib, uit, deel] = process.argv; // deel 1 of 2: enkel die helft, om naast elkaar te draaien
const B = 'https://zk.test/'; let fouten = 0; const ok = (n, c, x = '') => { if (!c) fouten++; console.log((c ? 'ok   ' : 'FOUT ') + n, c ? '' : x); };
(async () => {
  const src = ['iconen.js', 'observaties.js', 'data.js', 'interventies-t2.js', 'interventies2.js', 'materiaal.js', 'gericht.js', 'gericht2.js', 'types.js', 'tips.js', 'doelgroep.js', 'leerjaar.js', 'kaders.js', 'bronnen.js', 'links.js', 'situaties.js', 'beeldvorming.js', 'logica.js', 'opvolging.js', 'zoeken.js', 'klas.js', 'spraak.js'].map(f => fs.readFileSync('src/' + f, 'utf8')).join('\n');
  const L = new Function(src + ';return{TAG,DOMEINEN,GROEPEN,INTERVENTIES,KADERS,BRONNEN,SOORTEN,refs,verwijzing,bronLink,maakDossiers,tagsVoorAdvies,herken,NIVEAUS,SITUATIES,GERICHT,INT,MATERIAAL,VANAF,ZICHT,ICONEN,zoekVoorstellen,bepaalAdvies,materiaalVoor,maatwerk,leeftijdTips,typeContext,doelgroep,jaren}')();
  // inhoud
  const oud = 'ef1 ef2 ef3 ef4 ef5 pr1 pr2 pr3 pr4 pr5 le1 le2 le3 le4 le5 re1 re2 re3 re4 re5 so1 so2 so3 so4 so5 mo1 mo2 mo3 mo4 mo5'.split(' ');
  ok('alle oude observaties bestaan nog', oud.every(t => L.TAG[t]));
  ok('elk domein zit in precies één groep', Object.keys(L.DOMEINEN).every(d => Object.values(L.GROEPEN).filter(g => g.d.includes(d)).length === 1));
  let mis = []; for (const n in L.NIVEAUS) for (const t in L.TAG) if (!L.INTERVENTIES.some(i => i.n === n && i.t.includes(t))) mis.push(n + t); ok('elke observatie heeft op elk niveau een eigen interventie', !mis.length, mis.join());
  const namen = Object.values(L.TAG).map(t => t.naam); ok('geen dubbele observaties', new Set(namen).size === namen.length);
  mis = L.INTERVENTIES.flatMap(i => L.refs(i.bron).filter(r => !r.bron).map(r => i.id + ': ' + r.tekst)); ok('elke bron van een interventie staat in de bibliotheek', !mis.length, mis.join('; '));
  ok('bronnen volledig', new Set(L.BRONNEN.map(b => b.id)).size === L.BRONNEN.length && L.BRONNEN.every(b => b.titel && b.aut && b.kern && L.SOORTEN[b.soort] && b.na && b.d.every(d => L.DOMEINEN[d])));
  ok('geen adres met e-mail of http', L.BRONNEN.every(b => !L.bronLink(b) || L.bronLink(b).startsWith('https://')));
  // advies volgt de observatie
  mis = Object.keys(L.TAG).filter(t => { const g = L.GERICHT[t]; return !g?.klas || !g.school || g.herken.length < 3 || new Set(g.herken.map(h => h.zie)).size !== g.herken.length || g.herken.some(h => !h.zie || !h.doe || h.ids.some(i => L.INT[i]?.n !== 'kind')); });
  ok('elke observatie heeft eigen herkenningspunten en eerste stappen', !mis.length && Object.keys(L.GERICHT).length === Object.keys(L.TAG).length, mis.join());
  const doe = Object.values(L.GERICHT).flatMap(g => [...g.herken.map(h => h.doe), g.klas, g.school]); ok('geen twee observaties met dezelfde eerste stap', new Set(doe).size === doe.length);
  mis = []; for (const t in L.TAG) for (const h of L.GERICHT[t].herken) if (h.ids.length) { const v = L.zoekVoorstellen('kind', [t], [], 4, { type: 'buitengewoon', bt: 't9' }, { [t]: [h.zie] }); if (v[0].i.id !== h.ids[0]) mis.push(t + ': ' + h.zie + ' -> ' + v[0].i.id); } ok('wat je herkent bepaalt het eerste voorstel', !mis.length, mis.join('; '));
  mis = []; const ts = Object.keys(L.TAG); for (const n in L.NIVEAUS) for (const a of ts) for (const b of ts) if (a < b) { const v = L.zoekVoorstellen(n, [a, b]); if (![a, b].every(t => v.some(x => x.match.includes(t))) || v.some(x => !x.match.length)) mis.push(n + a + b); } ok('bij twee observaties krijgt elk minstens één passend voorstel', !mis.length, mis.slice(0, 9).join());
  ok('alternatief volgt wat je herkende', L.bepaalAdvies({ interventie: 'k-stappenkaart', niveau: 'kind', tags: ['ef2'], reflecties: [], herkend: { ef2: ['Stelt uit omdat de taak te groot lijkt'] } }, { uitvoering: 'volledig', effect: 'negatief', drempels: [], tekst: '' }).alternatief === 'k-taakstukjes');
  ok('kapotte keuze uit een back-up geeft geen fout', L.zoekVoorstellen('kind', ['ef2'], [], 4, {}, { ef2: 'x', zz: 1 }).length > 0);
  // keuzevakjes klas en school, materiaal, type 2 met autisme en leeftijden
  mis = []; for (const [n, veld, min] of [['klas', 'herkenKlas', 3], ['school', 'herkenSchool', 2]]) for (const t in L.TAG) { const l = L.GERICHT[t][veld]; if (!l || l.length < min || l.some(h => !h.zie || !h.doe || h.ids.some(i => L.INT[i]?.n !== n)) || L.GERICHT[t].herken.some(h => l.some(k => k.zie === h.zie))) mis.push(n + t);
    else for (const h of l) if (L.zoekVoorstellen(n, [t], [], 4, {}, { [t]: [h.zie] })[0].i.id !== h.ids[0]) mis.push(n + t + h.zie); } ok('keuzevakjes op klas- en schoolniveau sturen het eerste voorstel', !mis.length, mis.join('; '));
  mis = Object.keys(L.TAG).filter(t => { const g = L.GERICHT[t]; return !g.t2 || !g.ass || g.mat.length < 3 || g.mat.some(m => !m.naam || !m.hoe || !m.maak || !L.ICONEN[m.icoon]); }); ok('elke observatie heeft materiaal en tips voor type 2 en autisme', !mis.length, mis.join());
  const T2 = { type: 'buitengewoon', bt: 't2', ass: 'met', lft: '9', ontw: '3,5', niveau: 'klas' };
  ok('voorbeeldzin wordt herkend', L.herken('de kinderen kunnen niet op hun plaats staan').join() === 'ge6' && L.herken('ze blijven niet zitten in de kring').includes('ge6'));
  ok('type 2 met autisme: stippen op de grond', /stip/.test(L.maatwerk(['ge6'], T2)[0].tekst) && L.maatwerk(['ge6'], T2)[0].ass && L.materiaalVoor(['ge6'], T2)[0].id === 'stippen' && L.zoekVoorstellen('klas', ['ge6'], [], 4, T2)[0].i.id === 'c-plek');
  ok('zonder autisme geen autismetip, bij gewoon onderwijs niets', !L.maatwerk(['ge6'], { ...T2, ass: 'zonder' })[0].ass && !L.maatwerk(['ge6'], { ...T2, type: 'gewoon' }).length && !L.typeContext({ ...T2, type: 'gewoon' }));
  ok('leeftijden: komma, leeg en onzin', L.jaren('3,5', 'ontw') === 3.5 && L.jaren('', 'lft') === null && L.jaren('99', 'lft') === null && L.jaren('abc', 'ontw') === null && L.leeftijdTips(T2).length === 2 && !L.leeftijdTips({ ...T2, lft: '', ontw: '' }).length);
  mis = []; for (const o of ['0', '1', '3', '5', '7']) for (const t in L.TAG) { const x = { ...T2, ontw: o }, m = L.materiaalVoor([t], x); if (!m.length || (m.some(k => k.van > +o) && L.GERICHT[t].mat.some(k => k.van <= +o))) mis.push(o + t);
    for (const n in L.NIVEAUS) { const v = L.zoekVoorstellen(n, [t], [], 4, x); if (!v.length || (v.some(k => k.hoog) && v.some(k => !k.hoog))) mis.push(o + n + t); } } ok('niets boven de ontwikkelingsleeftijd, tenzij er niets anders is', !mis.length, mis.join());
  ok('geen kijkmateriaal bij type 6', Object.keys(L.TAG).every(t => { const m = L.materiaalVoor([t], { type: 'buitengewoon', bt: 't6' }); return m.length && !m.some(k => L.ZICHT.includes(k.id)); }));
  ok('elk materiaal wordt gebruikt', Object.keys(L.MATERIAAL).every(m => Object.values(L.GERICHT).some(g => g.mat.some(k => k.id === m))));
  // rekenwerk van de opvolging
  const O = (id, datum, vaak, naam = 'A., derde') => ({ id, soort: 'observatie', naam, niveau: 'kind', type: 'gewoon', rol: 'leerkracht', datum, situatie: '', tags: Object.keys(vaak), vaak, notitie: '' });
  const T = (id, start, tags, x = {}) => ({ id, naam: ' a.,  Derde', niveau: 'kind', type: 'gewoon', rol: 'leerkracht', start, tags, notitie: '', doel: 'd', status: 'actief', interventie: 'k-alsdan', reflecties: [], aanpassingen: [], ...x });
  let [d, ...r] = L.maakDossiers([T('t', '2026-02-01', ['ef3'])], [O('1', '2026-01-01', { ef3: 5, ef2: 4 }), O('2', '2026-03-01', { ef3: 2, ef2: 1 })]);
  ok('zelfde naam met andere hoofdletters en spaties hoort samen', !r.length && d.observaties.length === 2 && d.trajecten.length === 1);
  const f = id => d.terug.find(x => x.tag === id);
  ok('telling en verandering kloppen', f('ef3').gezien === 3 && f('ef3').trend === 'minder' && f('ef3').van === 5 && f('ef3').naar === 2, JSON.stringify(f('ef3')));
  ok('"nooit" telt niet als gezien en gaat niet mee in het advies', f('ef2').gezien === 1 && !L.tagsVoorAdvies(d).includes('ef2'));
  [d] = L.maakDossiers([T('t', '2026-01-01', ['ef3']), T('u', '2026-02-01', ['ef3'], { eerder: ['k-alsdan'] })], [O('1', '2026-01-01', { ef3: 5 })]); ok('start of alternatief telt niet dubbel', d.terug[0].gezien === 1);
  ok('zelfde naam op ander niveau blijft apart', L.maakDossiers([T('t', '2026-01-01', ['ef3'], { niveau: 'klas' })], [O('1', '2026-01-01', { ef3: 5 })]).length === 2);

  const br = await chromium.launch();
  const door = async p => { await p.getByRole('button', { name: 'Naar beeldvorming' }).click(); await p.getByRole('button', { name: 'Genereer onderbouwde aanpassingen' }).click(); await p.getByRole('button', { name: 'Toch verder naar advies' }).click(); };
  const verder = async p => { await p.getByRole('button', { name: 'Genereer onderbouwde aanpassingen' }).click(); const t = p.getByRole('button', { name: 'Toch verder naar advies' }); if (await t.count()) await t.click(); };
  const nieuw = async (o = {}, init) => {
    const c = await br.newContext({ viewport: { width: 1180, height: 820 }, locale: 'nl-BE', ...o });
    await c.route('**/*', r => { const u = r.request().url(); if (u.startsWith(B)) return r.fulfill({ contentType: 'text/html', body: fs.readFileSync('index.html') });
      const m = u.match(/npm\/(react|react-dom|htm)@([\d.]+)\/(.+)/); if (m) return r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(`${lib}/${m[1]}-${m[2]}/package/${m[3]}`) }); return r.continue(); });
    if (init) await c.addInitScript(init);
    const p = await c.newPage(); p.setDefaultTimeout(5000); p.fout = []; p.on('pageerror', e => p.fout.push(e.message)); p.on('console', m => m.type() === 'error' && !/ERR_|Failed to load/.test(m.text()) && p.fout.push(m.text()));
    await p.goto(B); await p.waitForSelector('h1'); return p; };
  const knop = (p, n, x = {}) => p.getByRole('button', { name: n, ...x }), breedte = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const kies = async (p, naam) => { await p.fill('#tagzoek', naam); await knop(p, naam, { exact: true }).first().click(); await p.fill('#tagzoek', ''); };
  const rond = async (b, donker) => {
    const p = await nieuw({ viewport: { width: b, height: 820 }, colorScheme: donker ? 'dark' : 'light' }), n = `${uit}/o${b}-`, br2 = [], foto = async x => { br2.push(await breedte(p)); await p.screenshot({ path: n + x + '.png', fullPage: true }); };
    const N = x => `${x} (${b})`;
    await p.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    // wizard: observatie bewaren
    await knop(p, 'Naar observaties').click(); await foto('1-kiezen'); await knop(p, 'Gevoel en gedrag').click(); await knop(p, 'Gedrag in de klas', { exact: true }).click(); await knop(p, 'Weglopen uit de klas').click(); await foto('2-gekozen');
    await p.fill('#observatie', 'Loopt weg na de speeltijd.'); await knop(p, 'Bewaar enkel als observatie').click(); await p.locator('#obs-naam').fill('R., vierde leerjaar'); await p.check('#vaak-ge4-4'); await p.screenshot({ path: n + '3-venster.png' });
    await knop(p, 'Observatie bewaren').dblclick().catch(() => {}); await p.getByRole('heading', { level: 1, name: 'R., vierde leerjaar' }).waitFor();
    ok(N('observatie uit de wizard staat bij het kind, één keer'), await p.getByText('1 observatie', { exact: true }).isVisible() && await p.getByText('Loopt weg na de speeltijd.').count() === 1);
    // tweede observatie, zelfde kind
    await knop(p, 'Observatie toevoegen').click(); ok(N('eerdere observatie wordt voorgesteld'), await p.getByText('Eerder genoteerd').isVisible());
    await p.locator('dialog').getByRole('button', { name: 'Weglopen uit de klas' }).click(); await p.check('#vaak-ge4-2'); await p.selectOption('#obs-situatie', 'speelplaats'); await p.fill('#obs-datum', '2999-01-01'); await knop(p, 'Observatie bewaren').click();
    ok(N('datum in de toekomst wordt geweigerd'), await p.getByText('Kies een datum tot en met vandaag.').isVisible());
    const eerder = await p.evaluate(() => { const d = new Date(); d.setDate(d.getDate() - 20); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, 0)}-${String(d.getDate()).padStart(2, 0)}`; });
    await p.fill('#obs-datum', eerder); await knop(p, 'Observatie bewaren').click(); await p.getByText('2 observaties', { exact: true }).waitFor();
    ok(N('verandering over de tijd is zichtbaar, op datum en niet op invoer'), await p.getByText('vaker, van 2 naar 4 op 5').isVisible()); await foto('4-kind');
    await p.reload(); await p.waitForSelector('h1'); await knop(p, /^Per kind, klas of school/).click(); await foto('5-overzicht'); ok(N('blijft na herladen'), await knop(p, /R\., vierde leerjaar/).isVisible());
    await knop(p, /R\., vierde leerjaar/).click();
    // aanpassen, verwijderen, ongedaan maken
    await knop(p, /^Observatie van .* aanpassen$/).first().click(); await p.fill('#obs-notitie', 'Aangepaste tekst.'); await knop(p, 'Observatie bewaren').click(); await p.getByText('Aangepaste tekst.').waitFor(); ok(N('aanpassen maakt geen dubbel'), await p.getByText('2 observaties', { exact: true }).isVisible());
    await knop(p, /^Observatie van .* verwijderen$/).first().click(); await p.getByText('1 observatie', { exact: true }).waitFor(); await knop(p, 'Ongedaan maken').click(); await p.getByText('2 observaties', { exact: true }).waitFor(); ok(N('verwijderen en ongedaan maken'), true);
    // naam aanpassen en samenvoegen
    await knop(p, 'Naam aanpassen').click(); await p.fill('#nieuwe-naam', 'n., tweede  leerjaar'); ok(N('samenvoegen wordt vooraf gemeld'), await p.getByText('Beide worden samengevoegd').isVisible()); await p.keyboard.press('Escape');
    await knop(p, 'Naam aanpassen').click(); await p.fill('#nieuwe-naam', 'R., vijfde leerjaar'); await knop(p, 'Naam bewaren').click(); await p.getByRole('heading', { level: 1, name: 'R., vijfde leerjaar' }).waitFor(); ok(N('naam aangepast, alles mee'), await p.getByText('2 observaties', { exact: true }).isVisible());
    // aanpak zoeken vanuit het kind
    await knop(p, 'Zoek een aanpak').click(); await verder(p); await p.getByText('Voor R., vijfde leerjaar').waitFor(); ok(N('advies vertrekt van de observaties'), await p.getByText(/Past bij:.*weglopen/).first().isVisible());
    const eerst = await p.locator('details[name=voorstel]').first().innerText(); await p.getByLabel('Loopt weg als het te veel wordt').check(); const nu = await p.locator('details[name=voorstel]').first().innerText();
    ok(N('keuze past het advies aan'), eerst !== nu && /Je herkent: loopt weg als het te veel wordt/.test(nu) && await p.getByText('Spreek één vaste plek en een pasje af').first().isVisible(), nu); await foto('10-gericht');
    await knop(p, /Start interventie & plan/).first().click(); ok(N('naam staat al ingevuld'), await p.inputValue('#start-naam') === 'R., vijfde leerjaar' && await p.getByText('Komt bij wat al bewaard is').isVisible());
    await p.fill('#start-doel', 'Blijft in de klas.'); await knop(p, 'Start interventie', { exact: true }).click(); await p.locator('article', { hasText: 'R., vijfde' }).getByRole('button', { name: 'Alle observaties bekijken' }).click(); await p.getByText('2 observaties en 1 interventie').waitFor(); ok(N('interventie hoort bij hetzelfde kind'), true);
    // voorbeeld en MDO
    await p.locator('article details > summary').first().click();
    ok(N('eerste stap staat in het traject'), (await p.locator('article').first().innerText(), await p.locator('article details').first().evaluate(e => e.textContent)).includes('Spreek één vaste plek en een pasje af'));
    await knop(p, 'Terug naar het overzicht').click(); await knop(p, /N\., tweede leerjaar/).click(); await foto('6-voorbeeld');
    ok(N('datum staat boven zijn kolom'), await p.evaluate(() => { const x = s => [...document.querySelectorAll(s)].map(e => Math.round(e.getBoundingClientRect().x)); const k = x('[role=columnheader]:not(.sr-only)'); return k.length === 4 && x('[role=cell]').every((v, n) => v === k[n % 4]); }));
    await knop(p, 'Exporteer MDO-samenvatting').first().click(); await p.getByText('MDO-samenvatting gekopieerd').waitFor(); const ex = await p.evaluate(() => navigator.clipboard.readText()); fs.writeFileSync(uit + '/export-kind.txt', ex);
    ok(N('MDO-tekst per kind in vaste volgorde, met verloop en volledige bron'), /OBSERVATIE\n- .*van 5 naar 3 op 5[\s\S]*\nAANPAK\n[\s\S]*\nLITERATUURKADER\n[\s\S]*doi\.org[\s\S]*\nREFLECTIE-UITKOMST/.test(ex), ex);
    await knop(p, 'Overzicht voor MDO').last().click(); ok(N('MDO-overzicht per kind'), /Wat komt terug[\s\S]*Observaties/.test(await p.locator('#mdo-blad').innerText())); await p.screenshot({ path: n + '7-mdo.png' }); await knop(p, 'Sluiten').click();
    await knop(p, 'Alles van dit kind verwijderen').click(); await p.getByText('Alles van N., tweede leerjaar verwijderd').waitFor(); ok(N('alles van een kind weg'), !(await knop(p, /N\., tweede leerjaar/).count())); await knop(p, 'Ongedaan maken').click(); await knop(p, /N\., tweede leerjaar/).click(); ok(N('en in één keer terug'), await p.getByText('3 observaties en 1 interventie').isVisible());
    // bronnen
    await p.goto(B + '#wetenschap'); await p.reload(); await p.waitForSelector('h1'); const tot = L.BRONNEN.length; await p.getByText(`${tot} van ${tot} bronnen`).waitFor(); await foto('8-bronnen');
    await p.selectOption('#bronsoort', 'boek'); const nb = L.BRONNEN.filter(x => x.soort === 'boek').length; ok(N('filter op soort klopt'), await p.getByText(`${nb} van ${tot} bronnen`).isVisible());
    await p.selectOption('#bronthema', 're'); await p.fill('#bronzoek', 'zzz'); ok(N('lege zoekopdracht heeft een uitweg'), await p.getByText('Geen bron gevonden').isVisible()); await knop(p, 'Toon alle bronnen').click(); await knop(p, /Toon meer/).click(); ok(N('toon meer'), await p.locator('[id^=bron-]').count() === 36);
    await knop(p, 'Kopieer verwijzing').first().click(); await p.getByText('Verwijzing gekopieerd').waitFor();
    await p.getByRole('link', { name: 'Kennisbank' }).click(); await knop(p, /^Kaders/).click(); await p.locator('#kader-ef summary').click(); await p.locator('#kader-ef').getByRole('button', { name: /^Bekijk de/ }).click(); ok(N('van kader naar bron'), await p.getByText(`1 van ${tot} bronnen`).isVisible() && await p.getByText('Executive functions', { exact: true }).isVisible()); await foto('9-bron');
    ok(N('geen zijwaarts schuiven'), Math.max(...br2) <= 0, br2.join()); ok(N('geen scriptfouten'), !p.fout.length, p.fout.join());
  };
  const los = async () => {
    // merk van een verwijderd item houdt geen gegevens over na herladen
    const p = await nieuw(); await p.goto(B + '#trajecten'); await p.locator('article').first().locator('summary').click(); await p.locator('article').first().getByRole('button', { name: 'Traject verwijderen' }).click(); await p.waitForTimeout(200); await p.reload(); await p.waitForSelector('h1');
    ok('verwijderde gegevens blijven niet achter', await p.evaluate(() => Object.keys(localStorage).filter(k => k.includes('traject:')).map(k => JSON.parse(localStorage[k])).filter(i => i.verwijderd).every(i => !i.data)));
    // trajecten van de vorige versie, zonder losse observaties
    const q = await nieuw({}, () => { if (localStorage.getItem('zorgkompas:gestart')) return; localStorage.setItem('zorgkompas:gestart', '1'); localStorage.setItem('zorgkompas:invoer', JSON.stringify({ stap: 2, domein: 'mo', tags: ['mo1'] }));
      for (const [id, start] of [['a', '2026-09-01'], ['b', '2026-10-01']]) localStorage.setItem('zorgkompas:traject:' + id, JSON.stringify({ id, gewijzigd: 1, data: { id, naam: 'V., zesde', niveau: 'kind', type: 'gewoon', rol: 'zorgco', interventie: 'k-handschrift', tags: ['mo1', 'so2'], notitie: '', doel: 'd', start, reflectie: '2027-01-10', status: 'actief', eerder: [], aanpassingen: [], reflecties: [] } })); });
    ok('concept van vorige versie opent', await knop(q, 'Traag of onleesbaar schrijven', { exact: true }).count() === 0 && !q.fout.length && await q.getByText('1 observatie gekozen').isVisible());
    await q.goto(B + '#trajecten'); await q.reload(); await q.waitForSelector('article'); await knop(q, /^Per kind/).click(); await knop(q, /V\., zesde/).click(); ok('oude trajecten worden vanzelf samen getoond', await q.getByText('2 interventies').isVisible() && await q.getByText('2 keer gezien').count() === 2 && !q.fout.length, q.fout.join());
    // bewaarde gegevens met opmaakcode zijn tekst
    const x = await nieuw(); await knop(x, 'Naar observaties').click(); await x.fill('#observatie', '<img src=x onerror=window.stuk=1>'); await knop(x, 'Bewaar enkel als observatie').click(); await x.fill('#obs-naam', '<b>X</b>'); await knop(x, 'Observatie bewaren').click(); await x.getByRole('heading', { level: 1, name: '<b>X</b>' }).waitFor(); ok('enkel tekst zonder observatie kan, en code blijft tekst', !(await x.evaluate(() => window.stuk)) && await x.getByText('Er zijn nog geen observaties aangeduid').isVisible() && !x.fout.length, x.fout.join());
  };
  // klas en school krijgen een eigen eerste stap; ernstige signalen gaan voor
  const niveaus = async () => { const p = await nieuw({ viewport: { width: 768, height: 1024 } }); await p.locator('.keuze-niveau').nth(1).click(); await knop(p, 'Naar observaties').click(); await kies(p, 'De les storen'); await door(p);
    const vast = p.getByRole('group').getByText(L.GERICHT.so5.klas), h = L.GERICHT.so5.herkenKlas[1]; ok('klas: vaste stap zolang niets aangeduid is', await vast.isVisible() && await p.getByRole('checkbox').count() === L.GERICHT.so5.herkenKlas.length);
    await p.getByLabel(h.zie).check(); ok('klas: keuzevakje toont eigen stap en past het advies aan', await p.getByText(h.doe).first().isVisible() && !(await vast.count()) && (await p.locator('details[name=voorstel]').first().innerText()).includes(L.INT[h.ids[0]].titel)); await p.screenshot({ path: uit + '/o768-klas.png', fullPage: true });
    const q = await nieuw(); await knop(q, 'Naar observaties').click(); await kies(q, 'Somber of teruggetrokken lijken'); await kies(q, 'De les storen'); await door(q); await q.getByLabel(/^Zegt dat het er niet meer wil zijn/).check();
    ok('ernstig signaal krijgt meteen een eigen melding', await q.getByText('Dit gaat voor op een interventie').isVisible() && await q.getByText(/verwittig vandaag nog/).isVisible()); await q.screenshot({ path: uit + '/o1180-ernstig.png', fullPage: true });
    await q.reload(); await q.waitForSelector('h1'); ok('keuze blijft na herladen', await q.getByLabel(/^Zegt dat het er niet meer wil zijn/).isChecked()); ok('past en geen fouten', await breedte(p) <= 0 && !p.fout.length && !q.fout.length); };
  // type 2 met autisme, van begin tot MDO
  const type2 = async (b, donker) => { const p = await nieuw({ viewport: { width: b, height: 900 }, colorScheme: donker ? 'dark' : 'light' }), N = x => `${x} (${b})`, br2 = [], foto = async x => { br2.push(await breedte(p)); await p.screenshot({ path: `${uit}/t2-${b}-${x}.png`, fullPage: true }); };
    await p.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await p.check('#niveau-klas'); await p.check('#type-buitengewoon'); ok(N('velden pas bij type 2'), !(await p.locator('#ontw').count())); await p.selectOption('#butype', 't2'); await p.check('#ass-met'); await p.fill('#ontw', 'veel'); await foto('1');
    await knop(p, 'Naar observaties').click(); ok(N('onmogelijke leeftijd wordt geweigerd'), await p.getByText('Vul een getal in van 0 tot 14').isVisible() && await p.evaluate(() => document.activeElement.id === 'ontw'));
    await p.fill('#ontw', '3,5'); await p.fill('#lft', '9'); await knop(p, 'Naar observaties').click(); await p.fill('#observatie', 'De kinderen kunnen niet op hun plaats staan.'); await foto('2'); await door(p);
    ok(N('advies op maat met stippen, autisme en leeftijd'), await p.getByRole('heading', { name: 'Op maat van type 2 met autisme' }).isVisible() && await p.getByText(/^Kleef voor elk kind een stip/).isVisible() && await p.getByRole('heading', { name: 'Gekleurde stippen op de grond' }).isVisible() && await p.getByText('Voorwerpen en foto’s').isVisible() && await p.getByText(/passen bij 9 jaar/).isVisible());
    await p.getByLabel('Kinderen blijven niet staan in de rij').check(); await foto('3');
    await knop(p, /Start interventie & plan/).first().click(); await p.fill('#start-naam', 'Klas Maan'); await p.fill('#start-doel', 'Iedereen staat één minuut op zijn stip.'); await knop(p, 'Start interventie', { exact: true }).click();
    const kaart = p.locator('article', { hasText: 'Klas Maan' }); await kaart.locator('summary').click(); ok(N('traject toont materiaal en tips'), await kaart.getByText(/Gekleurde stippen op de grond: /).isVisible() && await kaart.getByText('Voor type 2 met autisme').isVisible()); await foto('4');
    await kaart.getByRole('button', { name: 'Exporteer MDO-samenvatting' }).click(); await p.getByText('MDO-samenvatting gekopieerd').waitFor(); const ex = await p.evaluate(() => navigator.clipboard.readText()); fs.writeFileSync(uit + '/export-t2.txt', ex);
    ok(N('MDO-tekst met context en materiaal'), /type 2 met autisme, gemiddelde leeftijd 9 jaar, gemiddelde ontwikkelingsleeftijd 3,5 jaar, klasniveau/.test(ex) && /Materiaal: Gekleurde stippen/.test(ex) && /blijven niet staan in de rij/i.test(ex), ex);
    await p.reload(); await p.waitForSelector('article'); ok(N('blijft na herladen'), await p.locator('article', { hasText: 'Klas Maan' }).count() === 1);
    await p.locator('article', { hasText: 'Klas Maan' }).getByRole('button', { name: 'Alle observaties bekijken' }).click(); await knop(p, 'Zoek een aanpak').click(); await verder(p); ok(N('leeftijd en autisme gaan mee naar een nieuw advies'), await p.getByText(/ontwikkelingsleeftijd 3,5 jaar/).isVisible() && await p.getByRole('heading', { name: 'Op maat van type 2 met autisme' }).isVisible());
    await p.goto(B + '#kennisbank'); await p.reload(); await p.waitForSelector('h1'); await knop(p, /^Materiaal \(/).click(); await p.fill('#matzoek', 'wachten'); ok(N('materiaalkast zoekt'), await p.getByText('Wachtkaart', { exact: true }).isVisible()); await p.fill('#matzoek', 'zzz'); await knop(p, 'Toon alles').click(); await foto('5');
    ok(N('type 2: geen zijwaarts schuiven of fouten'), Math.max(...br2) <= 0 && !p.fout.length, br2.join() + p.fout.join()); };
  // contrast van alle tekst op de adviespagina, tegen de echte achtergrond
  const tekstContrast = async donker => { const p = await nieuw({ colorScheme: donker ? 'dark' : 'light' }); const slecht = [];
    const meet = async () => slecht.push(...await p.evaluate(() => { const c = x => { const m = x.match(/[\d.]+/g).map(Number); return /^color\(/.test(x) ? [m[0] * 255, m[1] * 255, m[2] * 255, m[3] ?? 1] : [m[0], m[1], m[2], m[3] ?? 1]; }, L = ([r, g, b]) => { const [x, y, z] = [r, g, b].map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * x + .7152 * y + .0722 * z; };
      const achter = e => { const l = []; for (let n = e; n; n = n.parentElement) { const b = c(getComputedStyle(n).backgroundColor); if (b[3]) { l.push(b); if (b[3] === 1) break; } } return l.reverse().reduce((o, b) => b.map((v, i) => i < 3 ? v * b[3] + (o?.[i] ?? 0) * (1 - b[3]) : 1), null); };
      return [...document.querySelectorAll('#app *')].filter(e => !e.closest('svg,:disabled') && [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && e.getClientRects().length).map(e => { const a = L(c(getComputedStyle(e).color)), b = L(achter(e)), k = (Math.max(a, b) + .05) / (Math.min(a, b) + .05); return k < 4.5 && `${e.textContent.trim().slice(0, 30)} ${k.toFixed(2)}`; }).filter(Boolean); }));
    for (const n of ['kind', 'klas', 'school']) { await p.check('#niveau-' + n); await meet(); } await p.check('#type-buitengewoon'); await p.selectOption('#butype', 't2'); await p.check('#ass-met'); await meet(); await knop(p, 'Naar observaties').click(); for (const g of ['Aandacht en werkhouding', 'Lichaam en zelfredzaamheid', 'Taal en rekenen', 'Gevoel en gedrag']) await knop(p, g).click(); for (const n of ['Slaan, schoppen of dreigen', 'Raden naar woorden']) await kies(p, n); await meet(); await door(p); await p.getByRole('checkbox').first().check(); await meet(); await p.goto(B + '#trajecten'); await p.waitForTimeout(100); await meet();
    ok('contrast van alle tekst, ' + (donker ? 'donker' : 'licht'), !slecht.length, [...new Set(slecht)].join(' | ')); };
  // contrast van de vijf tinten
  const contrast = async donker => { const p = await nieuw({ colorScheme: donker ? 'dark' : 'light' }); const c = await p.evaluate(() => [1, 2, 3, 4, 5].map(n => { const e = document.createElement('i'); e.className = 'v' + n; document.body.append(e); const s = getComputedStyle(e), l = x => { const [r, g, b] = x.match(/[\d.]+/g).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }, a = l(s.color), b = l(s.backgroundColor); return +((Math.max(a, b) + .05) / (Math.min(a, b) + .05)).toFixed(2); })); ok('contrast van de tinten, ' + (donker ? 'donker' : 'licht'), c.every(x => x >= 4.5), c.join()); };
  const uitslag = await Promise.allSettled([...(deel === '2' ? [] : [() => rond(1180, false), () => rond(320, false), () => rond(412, true), los, niveaus]), ...(deel === '1' ? [] : [() => contrast(false), () => contrast(true), () => type2(1180, false), () => type2(320, false), () => type2(412, true), () => type2(768, false), () => tekstContrast(false), () => tekstContrast(true)])].map(f => f()));
  uitslag.forEach(u => u.status === 'rejected' && (fouten++, console.error('FOUT', u.reason.message.slice(0, 900), u.reason.stack?.match(/test2\.js:\d+:\d+/g)?.join())));
  await br.close(); console.log(fouten ? fouten + ' FOUT' : 'alles geslaagd'); process.exit(fouten ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
