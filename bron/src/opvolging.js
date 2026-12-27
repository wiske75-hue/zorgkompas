/* ---------- Opvolging: trajecten en losse observaties samen per kind, klas of school ----------
   Er wordt niets extra bewaard: wie dezelfde naam en hetzelfde niveau heeft, hoort samen. */
const plat = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
/* Zoeken: elk woord moet voorkomen. De doorzoekbare tekst wordt één keer per item gemaakt en onthouden. */
const zoekwoorden = s => plat(s).split(' ').filter(Boolean);
const zoekIn = tekstVan => { const klaar = new Map(); return (x, woorden) => { if (!woorden.length) return true; let t = klaar.get(x); if (t === undefined) klaar.set(x, t = plat(tekstVan(x))); return woorden.every(w => t.includes(w)); }; };
const sleutelVan = x => x.niveau + '|' + plat(x.naam);
const SITUATIES = { instructie: 'Tijdens de uitleg', zelfstandig: 'Zelfstandig werk', groep: 'Groepswerk of kring', overgang: 'Overgang tussen lessen', speelplaats: 'Speelplaats', refter: 'Refter of opvang', turnen: 'Turnles of zwemmen', aankomst: 'Begin of einde van de dag', therapie: 'Therapie of zorgmoment', thuis: 'Thuis, volgens de ouders', heledag: 'De hele dag door' };

function maakDossiers(trajecten, observaties) {
  const per = {};
  for (const x of [...trajecten, ...observaties]) {
    const s = sleutelVan(x);
    (per[s] ||= { sleutel: s, niveau: x.niveau, trajecten: [], observaties: [] })[x.soort === 'observatie' ? 'observaties' : 'trajecten'].push(x);
  }
  return Object.values(per).map(d => {
    // de start van een traject telt mee als moment, behalve bij een alternatief of als die observatie al bewaard is
    const starts = d.trajecten.filter(t => !(t.eerder || []).length && !d.observaties.some(o => o.datum === t.start && t.tags.every(g => o.tags.includes(g))));
    const momenten = [...d.observaties.map(o => ({ datum: o.datum, tags: o.tags, vaak: o.vaak || {} })), ...starts.map(t => ({ datum: t.start, tags: t.tags, vaak: {} }))];
    const datums = [...new Set(momenten.map(m => m.datum))].sort();
    const rijen = {};
    for (const m of momenten) for (const g of m.tags) {
      const cel = ((rijen[g] ||= {})[m.datum] ||= { vaak: 0 });
      cel.vaak = Math.max(cel.vaak, m.vaak[g] || 0); // twee keer op één dag: de hoogste telt
    }
    const terug = Object.entries(rijen).map(([tag, cellen]) => {
      const gezien = Object.values(cellen).filter(c => c.vaak !== 1).length; // 1 = nooit, dus niet gezien
      const reeks = Object.keys(cellen).sort().map(k => cellen[k].vaak).filter(Boolean);
      const van = reeks[0], naar = reeks[reeks.length - 1];
      return { tag, cellen, gezien, laatst: Object.keys(cellen).sort().pop(), van, naar, trend: reeks.length < 2 ? '' : naar < van ? 'minder' : naar > van ? 'meer' : 'gelijk' };
    }).sort((a, b) => b.gezien - a.gezien || b.laatst.localeCompare(a.laatst));
    const alles = [...d.observaties.map(o => [o.datum, o]), ...d.trajecten.map(t => [t.reflecties.reduce((m, r) => r.datum > m ? r.datum : m, t.start), t])].sort((a, b) => b[0].localeCompare(a[0]));
    const nieuwste = alles[0][1];
    // autisme, leeftijden en leerjaar: de laatste keer dat ze ingevuld waren
    const recent = Object.fromEntries(['ass', 'lft', 'ontw', 'lj'].map(v => [v, alles.map(a => a[1][v]).find(w => w !== undefined && w !== '') ?? '']));
    recent.beeld = alles.map(a => a[1].beeld).find(Boolean) || null; recent.sit = alles.map(a => a[1].sit).find(Boolean) || '';
    return { ...d, naam: nieuwste.naam, type: nieuwste.type, bt: nieuwste.bt || '', ...recent, rol: nieuwste.rol, laatst: alles[0][0], datums, terug };
  }).sort((a, b) => b.laatst.localeCompare(a.laatst) || a.naam.localeCompare(b.naam));
}
const TREND = { minder: ['trending-down', 'Minder vaak'], meer: ['trending-up', 'Vaker'], gelijk: ['minus', 'Even vaak'] };
const trendTekst = r => r.trend === 'gelijk' ? `even vaak, ${r.naar} op 5` : r.trend ? `${TREND[r.trend][1].toLowerCase()}, van ${r.van} naar ${r.naar} op 5` : r.naar ? `${VAAK[r.naar - 1].toLowerCase()}, ${r.naar} op 5` : '';
const keren = n => n === 0 ? 'niet meer gezien' : n === 1 ? '1 keer gezien' : `${n} keer gezien`;

/* Observaties voor een nieuw advies: wat het laatst gezien is, zonder wat nu op "nooit" staat */
function tagsVoorAdvies(d) {
  const nu = d.terug.filter(r => r.naar !== 1 && r.gezien);
  const laatste = nu.filter(r => r.laatst === d.datums[d.datums.length - 1]);
  return (laatste.length ? laatste : nu).slice(0, 5).map(r => r.tag);
}

/* ---------- Bronnen ---------- */
/* "Diamond (2013)" of "Wood e.a. (2018)" -> bron uit de bibliotheek */
function vindBron(ref) {
  if (/^What Works/.test(ref)) return BRONNEN.find(b => /^What Works/.test(b.aut));
  const jaar = ref.match(/\((?:\d+ \w+ )?(\d{4})\)/)?.[1];
  if (!jaar) return;
  if (/^Decreet/.test(ref)) return BRONNEN.find(b => b.soort === 'decreet' && b.jaar === jaar);
  const eerste = ref.match(/^(.+?)(?:,| &| e\.a\.| \()/)[1];
  return BRONNEN.find(b => b.jaar === jaar && b.aut.startsWith(eerste));
}
const refs = tekst => tekst.split('; ').map(tekst => ({ tekst, bron: vindBron(tekst) }));
const BRON_BIJ = {}; // bron-id -> interventies die erop steunen
for (const i of INTERVENTIES) for (const r of refs(i.bron)) if (r.bron) (BRON_BIJ[r.bron.id] ||= []).push(i.id);
const bronLink = b => b.doi ? 'https://doi.org/' + b.doi : b.url || '';
const verwijzing = b => `${b.aut}${b.jaar ? ` (${b.jaar})` : ''}. ${b.titel}${/[.?!]$/.test(b.titel) ? '' : '.'} ${b.tijd}${b.vol ? `, ${b.vol}${b.nr ? `(${b.nr})` : ''}` : ''}${b.pag ? `, ${b.pag}` : ''}.${bronLink(b) ? ' ' + bronLink(b) : ''}`;
const SOORTEN = { meta: 'Meta-analyse', overzicht: 'Overzichtsartikel', studie: 'Losse studie', richtlijn: 'Richtlijn', rapport: 'Rapport of gids', boek: 'Boek', tijdschrift: 'Tijdschrift', website: 'Website', decreet: 'Decreet' };
