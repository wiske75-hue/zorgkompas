/* ---------- Opslag: schermen wijzigen trajecten enkel via deze functies ----------
   Elk traject en elke losse observatie (data.soort === 'observatie') staat apart:
   zorgkompas:traject:<id> = { id, data, gewijzigd, verwijderd } */
const PRE = 'zorgkompas:', TPRE = PRE + 'traject:';

const Opslag = (() => {
  let items = {};            // id -> item, ook verwijderde
  let wacht = new Set();     // ids die nog niet bewaard zijn
  let status = 'ok';         // ok | geen (opslag niet beschikbaar) | fout (schrijven mislukt)
  let onleesbaar = 0;
  const luisteraars = new Set();
  const meld = () => luisteraars.forEach(f => f());

  function lees() {
    onleesbaar = 0;
    try {
      const nieuw = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k.startsWith(TPRE)) continue;
        try {
          const it = JSON.parse(localStorage.getItem(k));
          if (!geldig(it)) throw 0;
          nieuw[it.id] = it;
        } catch { onleesbaar++; }  // laten staan, nooit overschrijven
      }
      for (const id of wacht) if (items[id]) nieuw[id] = items[id];
      items = nieuw;
      return true;
    } catch { status = 'geen'; return false; }
  }
  const isDatum = d => /^\d{4}-\d\d-\d\d$/.test(d);
  const wieOk = d => NIVEAUS[d.niveau] && TYPES[d.type] && (!d.bt || BUTYPES[d.bt]) && ROLLEN[d.rol] && AUTISME[d.ass || ''] && ['lft', 'ontw'].every(v => d[v] === undefined || d[v] === '' || (typeof d[v] === 'number' && jaren(d[v], v) !== null)) && typeof d.naam === 'string' && (d.beeld === undefined || (d.beeld && typeof d.beeld === 'object')) && (d.sit === undefined || typeof d.sit === 'string') && Array.isArray(d.tags) && d.tags.every(t => TAG[t]);
  const geldig = it => it && typeof it.id === 'string' && /^[\w-]+$/.test(it.id) && typeof it.gewijzigd === 'number' &&
    (it.verwijderd || (it.data && wieOk(it.data) && (it.data.soort === 'observatie' ? isDatum(it.data.datum) : INT[it.data.interventie] && typeof it.data.doel === 'string' &&
      isDatum(it.data.start) && isDatum(it.data.reflectie) && Array.isArray(it.data.reflecties) && Array.isArray(it.data.aanpassingen))));

  function schrijf() {
    if (status === 'geen') return false;
    try {
      for (const id of [...wacht]) { localStorage.setItem(TPRE + id, JSON.stringify(items[id])); wacht.delete(id); }
      status = 'ok';
      return true;
    } catch { status = 'fout'; return false; }
  }
  function zet(id, data, verwijderd = false) {
    const vorig = items[id];
    items = { ...items, [id]: { id, data, gewijzigd: Math.max(Date.now(), (vorig?.gewijzigd || 0) + 1), ...(verwijderd ? { verwijderd: true } : {}) } };
    wacht.add(id);
    const gelukt = schrijf();
    meld();
    return { gelukt, terug: () => { vorig && !vorig.verwijderd ? zet(id, vorig.data) : zet(id, vorig?.data ?? data, true); } };
  }
  function start(voorbeelden) {
    if (lees()) {
      try {
        if (!localStorage.getItem(PRE + 'gestart')) {
          if (!Object.keys(items).length && !onleesbaar) voorbeelden().forEach(v => zet(v.id, v));
          localStorage.setItem(PRE + 'gestart', '1');
        }
        // wat vroeger verwijderd is, bewaren we enkel nog als merk, zonder de gegevens
        for (const it of Object.values(items)) if (it.verwijderd && it.data) { const { data, ...merk } = it; items[it.id] = merk; localStorage.setItem(TPRE + it.id, JSON.stringify(merk)); }
      } catch { status = 'fout'; }
    }
    if (status === 'geen') voorbeelden().forEach(v => { items[v.id] = { id: v.id, data: v, gewijzigd: 1 }; });
    addEventListener('storage', e => { if (!e.key || e.key.startsWith(TPRE)) { lees(); meld(); } });
  }
  return {
    start, zet,
    volg: f => (luisteraars.add(f), () => luisteraars.delete(f)),
    foto: () => items,
    lijst: () => Object.values(items).filter(i => !i.verwijderd && i.data.soort !== 'observatie').map(i => i.data),
    observaties: () => Object.values(items).filter(i => !i.verwijderd && i.data.soort === 'observatie').map(i => i.data),
    status: () => status, onleesbaar: () => onleesbaar,
    opnieuw: () => { const ok = schrijf(); meld(); return ok; },
    verwijder: id => zet(id, items[id].data, true),
    backup: () => JSON.stringify({ app: 'ZorgKompas', versie: 1, gemaakt: new Date().toISOString(), items: Object.values(items).map(({ data, ...i }) => i.verwijderd ? i : { ...i, data }) }, null, 1),
    leesBackup(tekst) {
      const b = JSON.parse(tekst);
      if (b?.app !== 'ZorgKompas' || !Array.isArray(b.items) || !b.items.every(geldig)) throw new Error('ongeldig');
      return b.items;
    },
    /* samenvoegen: de laatste wijziging wint. vervangen: wat niet in de back-up zit, verdwijnt. */
    zetTerug(nieuw, vervangen) {
      const voor = items, ids = new Set(nieuw.map(n => n.id));
      const terug = [];
      for (const n of nieuw) {
        const oud = voor[n.id];
        if (!vervangen && oud && oud.gewijzigd >= n.gewijzigd) continue;
        if (!oud && n.verwijderd) continue;
        terug.push(zet(n.id, n.data, !!n.verwijderd));
      }
      if (vervangen) for (const o of Object.values(voor)) if (!o.verwijderd && !ids.has(o.id)) terug.push(zet(o.id, o.data, true));
      return { gelukt: terug.every(t => t.gelukt), terug: () => terug.forEach(t => t.terug()) };
    },
    leesUi: () => { try { return JSON.parse(localStorage.getItem(PRE + 'invoer')) || null; } catch { return null; } },
    zetUi: ui => { try { localStorage.setItem(PRE + 'invoer', JSON.stringify(ui)); } catch {} },
  };
})();

/* Voorbeelden bij het eerste gebruik */
const voorbeeldTrajecten = () => [
  { id: 'voorbeeld-lezen', voorbeeld: true, naam: 'N., tweede leerjaar', niveau: 'kind', type: 'gewoon', rol: 'leerkracht',
    interventie: 'k-herhaaldlezen', tags: ['le1', 'le5'], herkend: { le1: ['Leest juist, maar heel traag'], le5: ['Is bang om fouten te maken voor anderen'] }, notitie: 'Leest woord voor woord en verliest de draad van de zin. Vraagt vaak om naar het toilet te mogen als we hardop lezen.',
    doel: 'N. leest tegen het volgende rapport een tekst van 100 woorden vlotter en met minder haperingen.',
    start: plusDagen(-28), reflectie: vandaag(), status: 'actief', eerder: [], aanpassingen: [], reflecties: [] },
  ...[[-42, 'instructie', { le1: 5, le5: 4 }, 'Las de eerste alinea, daarna gestopt. Kon niet vertellen waarover het ging.'],
    [-14, 'zelfstandig', { le1: 4, le5: 4, em4: 3 }, 'Zegt “ik kan dat toch niet” voor N. begint.'],
    [-4, 'instructie', { le1: 3, le5: 2, em4: 3 }, 'Wil zelf een zin voorlezen in het duo. Leest rustiger.']].map(([d, situatie, vaak, notitie], n) => (
    { id: 'voorbeeld-obs-' + (n + 1), soort: 'observatie', voorbeeld: true, naam: 'N., tweede leerjaar', niveau: 'kind', type: 'gewoon', bt: '', rol: 'leerkracht', datum: plusDagen(d), situatie, tags: Object.keys(vaak), vaak, notitie })),
  { id: 'voorbeeld-routines', voorbeeld: true, naam: 'Klas Zon (9 leerlingen)', niveau: 'klas', type: 'buitengewoon', bt: 'ba', rol: 'zorgco',
    interventie: 'c-routines', tags: ['pr4', 'ef2', 'ef4'], notitie: 'Na elke speeltijd duurt het meer dan tien minuten voor iedereen aan het werk is.',
    doel: 'Na de speeltijd is iedereen binnen vijf minuten gestart.',
    start: plusDagen(-35), reflectie: plusDagen(9), status: 'actief', eerder: [],
    aanpassingen: [{ datum: plusDagen(-12), tekst: 'Hou één routine over en oefen die opnieuw vanaf het begin.' }],
    reflecties: [{ datum: plusDagen(-12), uitvoering: 'deels', effect: 'neutraal', effectScore: 3, haalbaar: 3, toelichting: 'Binnenkomen loopt rustiger, wisselen van les nog niet.',
      drempels: ['vergeten'], tekst: 'Op dagen met een vervanger viel de routine weg.', advies: 'aanpassen' }] },
];
