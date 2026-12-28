/* ---------- Mijn klas: speelt het bij één leerling of bij de hele klas? Geen schermen ----------
   Vuistregel uit gelaagde zorg: zie je iets bij minstens een vijfde van de klas, kijk dan eerst naar de klasaanpak. */
const KLASDEEL = 0.2, KLASMIN = 3;
const PERIODES = { 28: 'Laatste 4 weken', 90: 'Laatste 3 maanden', 0: 'Alles' };
const isVoorbeeld = d => [...d.trajecten, ...d.observaties].every(x => x.voorbeeld);
/* x = { dagen: 0 = alles, lj, per: 'tag' of 'domein', grootte: aantal leerlingen of 0 } */
function klasBeeld(dossiers, { dagen = 90, lj = '', per = 'tag', grootte = 0 } = {}) {
  const sinds = dagen ? plusDagen(-dagen) : '', echt = dossiers.filter(d => !isVoorbeeld(d)), bron = echt.length ? echt : dossiers;
  const kinderen = bron.filter(d => d.niveau === 'kind' && (!lj || d.lj === lj)), groepen = {};
  const sleutel = tag => per === 'domein' ? TAG[tag].domein : tag;
  for (const d of kinderen) for (const r of d.terug) {
    const cellen = Object.entries(r.cellen).filter(([k, c]) => k >= sinds && c.vaak !== 1).map(([k]) => k);
    if (!cellen.length || r.naar === 1) continue; // laatst "nooit": het speelt niet meer
    const g = groepen[sleutel(r.tag)] ||= { id: sleutel(r.tag), tags: {}, per: {} };
    (g.tags[r.tag] ||= new Set()).add(d.sleutel);
    const k = g.per[d.sleutel] ||= { d, keer: new Set() }; cellen.forEach(c => k.keer.add(c));
  }
  const klassen = bron.filter(d => d.niveau === 'klas' && (!lj || !d.lj || d.lj === lj));
  const uit = Object.values(groepen).map(g => {
    const leden = Object.values(g.per).map(k => ({ d: k.d, keer: k.keer.size })).sort((a, b) => b.keer - a.keer || a.d.naam.localeCompare(b.d.naam)), n = leden.length;
    const deel = grootte ? Math.min(1, n / grootte) : 0;
    return { id: g.id, domein: per === 'domein' ? g.id : TAG[g.id].domein, naam: per === 'domein' ? DOMEINEN[g.id].naam : TAG[g.id].naam, leden, n, deel,
      soort: n >= KLASMIN && (!grootte || deel >= KLASDEEL) ? 'klas' : n > 1 ? 'enkele' : 'een',
      tags: Object.entries(g.tags).sort((a, b) => b[1].size - a[1].size).map(([t]) => t),
      ookKlas: klassen.filter(d => d.terug.some(r => sleutel(r.tag) === g.id && r.laatst >= sinds && r.naar !== 1)).map(d => d.naam) };
  }).sort((a, b) => b.n - a.n || a.naam.localeCompare(b.naam));
  return { groepen: uit, kinderen: kinderen.length, gezien: new Set(uit.flatMap(g => g.leden.map(l => l.d.sleutel))).size, voorbeeld: !echt.length && dossiers.length > 0,
    leerjaren: Object.keys(LEERJAREN).filter(l => bron.some(d => d.niveau === 'kind' && d.lj === l)) };
}
