/* ---------- Opslag: schermen wijzigen trajecten enkel via deze functies ----------
   Elk traject en elke losse observatie (data.soort === 'observatie') staat apart:
   zorgkompas:traject:<id> = { id, data, gewijzigd, verwijderd }
   Met een wachtwoord (zorgkompas:slot bestaat) staan trajecten en invoer versleuteld. Schrijven duurt dan even:
   'gelukt' is dan een belofte. Zeg pas dat iets bewaard is als die uitkomt. */
const PRE = 'zorgkompas:', TPRE = PRE + 'traject:', SLOTPLEK = PRE + 'slot', INVOER = PRE + 'invoer';

/* ---------- Invoer nakijken: alles wat uit de opslag of een back-up komt, gaat hier eerst door ---------- */
const heeft = (o, k) => typeof k === 'string' && Object.hasOwn(o, k); // 'constructor' en co zijn geen geldige keuze
const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o);
const isTekst = (t, max = 100000) => typeof t === 'string' && t.length <= max;
const magTekst = (t, max) => t === undefined || isTekst(t, max);
const lijstVan = (l, f, max = 1000) => Array.isArray(l) && l.length <= max && l.every(f);
const magLijst = (l, f) => l === undefined || lijstVan(l, f);
const isDatum = d => { if (typeof d !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(d)) return false; const x = new Date(d + 'T12:00:00Z'); return !isNaN(x) && x.toISOString().slice(0, 10) === d; };
const isTag = t => heeft(TAG, t);
const isHerkend = h => h === undefined || (isObj(h) && Object.entries(h).every(([t, l]) => isTag(t) && lijstVan(l, x => isTekst(x, 1000))));
const isVaak = v => v === undefined || (isObj(v) && Object.entries(v).every(([t, n]) => isTag(t) && Number.isInteger(n) && n >= 0 && n <= 5));
const isWaarde = v => v === null || v === undefined || isTekst(v) || typeof v === 'boolean' || Number.isFinite(v) || lijstVan(v, x => isTekst(x, 1000));
const isWie = d => heeft(NIVEAUS, d.niveau) && heeft(TYPES, d.type) && (!d.bt || heeft(BUTYPES, d.bt)) && heeft(ROLLEN, d.rol) && (!d.ass || heeft(AUTISME, d.ass)) && (!d.lj || (isTekst(d.lj, 2) && heeft(LEERJAREN, d.lj))) &&
  ['lft', 'ontw'].every(v => d[v] === undefined || d[v] === '' || (typeof d[v] === 'number' && jaren(d[v], v) !== null)) && isTekst(d.naam, 1000) && lijstVan(d.tags, isTag) &&
  (d.beeld === undefined || isObj(d.beeld)) && (!d.sit || heeft(SITUATIE, d.sit)) && magTekst(d.sit, 100) && magTekst(d.notitie) && isHerkend(d.herkend) && isVaak(d.vaak);
const isOordeel = r => ['tekst', 'toelichting', 'advies'].every(v => magTekst(r[v])) && ['effectScore', 'haalbaar'].every(v => r[v] === undefined || (Number.isInteger(r[v]) && r[v] >= 0 && r[v] <= 5)) && magLijst(r.drempels, d => heeft(DREMPELS, d));
const isId = id => typeof id === 'string' && /^[\w-]{1,100}$/.test(id) && !(id in {});
const geldigItem = it => isObj(it) && isId(it.id) && Number.isSafeInteger(it.gewijzigd) && it.gewijzigd >= 0 && it.gewijzigd < 1e14 && (it.verwijderd === undefined || typeof it.verwijderd === 'boolean') &&
  ((it.verwijderd && it.data === undefined) || (isObj(it.data) && it.data.id === it.id && isWie(it.data) && (it.data.soort === 'observatie'
    ? isDatum(it.data.datum) && (!it.data.situatie || heeft(SITUATIES, it.data.situatie))
    : it.data.soort === undefined && heeft(INT, it.data.interventie) && isTekst(it.data.doel) && isDatum(it.data.start) && isDatum(it.data.reflectie) && heeft(STATUS, it.data.status) && magLijst(it.data.eerder, i => heeft(INT, i)) &&
      lijstVan(it.data.aanpassingen, a => isObj(a) && isDatum(a.datum) && isTekst(a.tekst)) && lijstVan(it.data.reflecties, r => isObj(r) && isDatum(r.datum) && Object.values(r).every(isWaarde) && isOordeel(r) && heeft(UITVOERING, r.uitvoering) && heeft(EFFECT, r.effect) && heeft(ADVIES, r.advies)))));

const Opslag = (() => {
  let items = {};            // id -> item, ook verwijderde
  let wacht = new Set();     // ids die nog niet bewaard zijn
  let status = 'ok';         // ok | geen (opslag niet beschikbaar) | fout (schrijven mislukt)
  let onleesbaar = 0;
  let groep = null;          // bezig met samen(): schrijven en melden gebeurt op het einde
  const luisteraars = new Set();
  const meld = () => luisteraars.forEach(f => f());
  const zetStatus = nieuw => { if (status !== nieuw) { status = nieuw; items = { ...items }; meld(); } }; // nieuw object: het scherm tekent opnieuw
  let sleutel = null, kop = null;   // enkel gevuld als het slot open is
  let rij = Promise.resolve();      // versleuteld schrijven gebeurt één voor één
  let herstart = () => {}, luistert = false, blijf = false, leesStraks = 0;

  const heeftSlot = () => { try { return localStorage.getItem(SLOTPLEK) !== null; } catch { return false; } };
  const plekken = () => { const uit = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(TPRE) || k === INVOER) uit.push(k); } return uit; };
  function verwerk(teksten) {
    const nieuw = {}; onleesbaar = 0;
    for (const t of teksten) try { const it = JSON.parse(t); if (!geldig(it)) throw 0; nieuw[it.id] = it; } catch { onleesbaar++; } // laten staan, nooit overschrijven
    for (const [id, it] of Object.entries(items)) if (wacht.has(id) || (nieuw[id] && it.gewijzigd > nieuw[id].gewijzigd)) nieuw[id] = it;
    items = nieuw;
  }
  function lees() {
    try { verwerk(plekken().filter(k => k !== INVOER).map(k => localStorage.getItem(k))); return true; }
    catch { status = 'geen'; return false; }
  }
  async function leesDicht() {
    const d = sleutel, t = await Promise.all(plekken().filter(k => k !== INVOER).map(async k => { const r = localStorage.getItem(k); try { return Slot.isDicht(r) ? await Slot.open(d, k, r) : r; } catch { return ''; } }));
    if (sleutel === d) verwerk(t);
  }
  /* Zet alle teksten om. Eerst alles berekenen, dan in één keer schrijven; lukt dat niet, dan komt alles terug zoals het was. */
  async function zetOm(maak, voor, na) {
    for (let poging = 0; poging < 5; poging++) {
      const oud = plekken().map(k => [k, localStorage.getItem(k)]), nieuw = await Promise.all(oud.map(async ([k, t]) => [k, await maak(k, t)]));
      if (plekken().length !== oud.length || oud.some(([k, t]) => localStorage.getItem(k) !== t)) continue; // intussen gewijzigd: opnieuw
      const slot = localStorage.getItem(SLOTPLEK);
      try { voor(); nieuw.forEach(([k, t]) => localStorage.setItem(k, t)); na(); return; }
      catch (e) { nieuw.forEach(([k]) => localStorage.removeItem(k)); if (slot === null) localStorage.removeItem(SLOTPLEK); else localStorage.setItem(SLOTPLEK, slot); oud.forEach(([k, t]) => localStorage.setItem(k, t)); throw e; }
    }
    throw new Error('bezet');
  }
  const maakDicht = d => async (k, t) => { if (Slot.isDicht(t)) return t; const uit = await Slot.dicht(d, k, t); if (await Slot.open(d, k, uit) !== t) throw new Error('controle'); return uit; };
  const vergeet = () => { blijf = false; sleutel = null; kop = null; items = {}; wacht = new Set(); onleesbaar = 0; status = 'ok'; };
  const geldig = geldigItem;

  function schrijf() {
    if (status === 'geen') return false;
    if (sleutel) return rij = rij.then(schrijfDicht);
    try {
      if (heeftSlot()) { herstart(); return false; } // in een ander tabblad vergrendeld: nooit leesbaar wegschrijven
      for (const id of [...wacht]) { localStorage.setItem(TPRE + id, JSON.stringify(items[id])); wacht.delete(id); }
      zetStatus('ok');
      return true;
    } catch { zetStatus('fout'); return false; }
  }
  async function schrijfDicht() {
    const d = sleutel; if (!d) return false;
    try {
      for (const id of [...wacht]) {
        const it = items[id], t = await Slot.dicht(d, TPRE + id, JSON.stringify(it));
        if (sleutel !== d || localStorage.getItem(SLOTPLEK) !== kop) throw 0;
        if (items[id] !== it) continue; // er is al een nieuwere versie, die volgt
        localStorage.setItem(TPRE + id, t); wacht.delete(id);
      }
      zetStatus('ok'); return true;
    } catch { if (sleutel === d) zetStatus('fout'); return false; }
  }
  function zet(id, data, verwijderd = false) {
    const vorig = items[id], g = groep, nieuw = { id, data, gewijzigd: Math.max(Date.now(), (vorig?.gewijzigd || 0) + 1), ...(verwijderd ? { verwijderd: true } : {}) };
    if (g) items[id] = nieuw; else items = { ...items, [id]: nieuw };
    wacht.add(id);
    const gelukt = g ? null : schrijf();
    if (!g) meld();
    return { get gelukt() { return g ? g.gelukt : gelukt; }, terug: () => { vorig && !vorig.verwijderd ? zet(id, vorig.data) : zet(id, vorig?.data ?? data, true); } };
  }
  /* Veel wijzigingen na elkaar: één keer schrijven en één keer het scherm bijwerken */
  function samen(f) {
    if (groep) return f();
    const g = groep = {}; items = { ...items };
    try { return f(); } finally { groep = null; g.gelukt = schrijf(); meld(); }
  }
  function begin(voorbeelden) {
    try {
      if (!localStorage.getItem(PRE + 'gestart')) {
        if (!Object.keys(items).length && !onleesbaar) voorbeelden().forEach(v => zet(v.id, v));
        localStorage.setItem(PRE + 'gestart', '1');
      }
      // wat vroeger verwijderd is, bewaren we enkel nog als merk, zonder de gegevens
      for (const it of Object.values(items)) if (it.verwijderd && it.data) { const { data, ...merk } = it; items[it.id] = merk; wacht.add(it.id); }
      if (wacht.size) return schrijf();
    } catch { status = 'fout'; }
  }
  function luister() {
    if (luistert) return; luistert = true;
    addEventListener('storage', async e => {
      if (e.key === SLOTPLEK || !e.key) { if (heeftSlot() || sleutel) { vergeet(); herstart(); } else { lees(); meld(); } return; }
      if (!e.key.startsWith(TPRE)) return;
      // een ander tabblad kan er honderden na elkaar schrijven: één keer lezen volstaat
      clearTimeout(leesStraks); leesStraks = setTimeout(async () => { if (sleutel) await leesDicht(); else if (heeftSlot()) return; else lees(); meld(); }, 40);
    });
    addEventListener('beforeunload', e => { if (sleutel && wacht.size) e.preventDefault(); });
  }
  function start(voorbeelden) {
    vergeet();
    if (lees()) begin(voorbeelden);
    if (status === 'geen') voorbeelden().forEach(v => { items[v.id] = { id: v.id, data: v, gewijzigd: 1 }; });
    luister();
  }
  /* blijf: de sleutel op dit toestel onthouden, zodat het wachtwoord niet telkens nodig is */
  async function zetBlijf(aan) {
    let gelukt = true;
    if (aan && sleutel) gelukt = await Slot.onthoud(sleutel, kop); else await Slot.vergeetToestel();
    blijf = aan && gelukt; try { if (blijf) localStorage.setItem(PRE + 'blijf', '1'); else localStorage.removeItem(PRE + 'blijf'); } catch {}
    items = { ...items }; meld(); return gelukt;
  }
  async function ontgrendel(ww, voorbeelden, aan) {
    const k = localStorage.getItem(SLOTPLEK); let uit; try { uit = JSON.parse(k); } catch {}
    await openMet(await Slot.ontsluit(uit || {}, ww), k, voorbeelden); return zetBlijf(!!aan);
  }
  async function openVanzelf(voorbeelden) {
    const k = localStorage.getItem(SLOTPLEK), d = await Slot.herinner(k); if (!d) return false;
    await openMet(d, k, voorbeelden); blijf = true; return true;
  }
  async function openMet(d, k, voorbeelden) {
    vergeet(); sleutel = d; kop = k;
    try { await zetOm(maakDicht(d), () => {}, () => {}); } catch {} // enkel als een vorige omzetting onderbroken was
    await leesDicht(); await begin(voorbeelden); luister();
  }
  async function beveilig(ww) {
    await schrijf(); if (wacht.size || status !== 'ok') throw new Error('eerst bewaren');
    const d = await Slot.nieuweSleutel(), k = JSON.stringify(await Slot.maakKop(ww, d));
    await Slot.ontsluit(JSON.parse(k), ww); // past het wachtwoord echt, voor we iets omzetten?
    await zetOm(maakDicht(d), () => localStorage.setItem(SLOTPLEK, k), () => { sleutel = d; kop = k; });
    items = { ...items }; meld();
  }
  async function wijzig(oud, ww) { const d = await Slot.ontsluit(JSON.parse(kop), oud), k = JSON.stringify(await Slot.maakKop(ww, d)); await Slot.ontsluit(JSON.parse(k), ww); if (blijf) await Slot.onthoud(d, k); localStorage.setItem(SLOTPLEK, k); kop = k; }
  async function haalWeg(ww) {
    const d = await Slot.ontsluit(JSON.parse(kop), ww); await schrijf(); if (wacht.size) throw new Error('eerst bewaren');
    await zetOm(async (k, t) => { try { return Slot.isDicht(t) ? await Slot.open(d, k, t) : t; } catch { return t; } }, () => {}, () => { localStorage.removeItem(SLOTPLEK); sleutel = null; kop = null; });
    await zetBlijf(false);
    items = { ...items }; meld();
  }
  /* geeft false als er nog iets niet bewaard is: dan blijft de app open */
  async function vergrendel() { if (!sleutel) return true; await schrijf(); await rij; if (wacht.size) return false; await Slot.vergeetToestel(); vergeet(); return true; }
  function wisAlles() {
    const oud = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PRE)) oud.push([k, localStorage.getItem(k)]); }
    oud.forEach(([k]) => localStorage.removeItem(k)); vergeet(); Slot.vergeetToestel();
    return () => { Object.keys(localStorage).filter(k => k.startsWith(PRE)).forEach(k => localStorage.removeItem(k)); oud.forEach(([k, t]) => localStorage.setItem(k, t)); vergeet(); };
  }
  let laatsteUi = null, uiWacht = false;
  async function schrijfUi() { uiWacht = false; const d = sleutel; if (!d) return; try { const t = await Slot.dicht(d, INVOER, JSON.stringify(laatsteUi)); if (sleutel === d && localStorage.getItem(SLOTPLEK) === kop) localStorage.setItem(INVOER, t); } catch {} }
  return {
    start, zet, samen, heeftSlot, ontgrendel, openVanzelf, zetBlijf, beveilig, wijzig, haalWeg, vergrendel, wisAlles,
    bijHerstart: f => { herstart = f; }, beveiligd: () => !!sleutel, blijft: () => blijf, wilBlijven: () => { try { return localStorage.getItem(PRE + 'blijf') === '1'; } catch { return false; } },
    volg: f => (luisteraars.add(f), () => luisteraars.delete(f)),
    foto: () => items,
    lijst: () => Object.values(items).filter(i => !i.verwijderd && i.data.soort !== 'observatie').map(i => i.data),
    observaties: () => Object.values(items).filter(i => !i.verwijderd && i.data.soort === 'observatie').map(i => i.data),
    status: () => status, onleesbaar: () => onleesbaar,
    opnieuw: () => schrijf(),
    verwijder: id => zet(id, items[id].data, true),
    async backup() {
      const b = { app: 'ZorgKompas', versie: 1, gemaakt: new Date().toISOString(), items: Object.values(items).map(({ data, ...i }) => i.verwijderd ? i : { ...i, data }) };
      return JSON.stringify(sleutel ? { app: b.app, versie: 2, gemaakt: b.gemaakt, slot: JSON.parse(kop), inhoud: await Slot.dicht(sleutel, 'backup', JSON.stringify(b)) } : b, null, 1);
    },
    /* fout met code 'vraag' (er is een wachtwoord nodig) of 'wachtwoord' (het past niet) */
    async leesBackup(tekst, ww) {
      if (tekst.length > 20e6) throw new Error('te groot');
      let b = JSON.parse(tekst);
      if (b?.app === 'ZorgKompas' && b.versie === 2) {
        const met = async d => JSON.parse(await Slot.open(d, 'backup', b.inhoud)); let uit = null;
        if (typeof b.inhoud !== 'string' || !Slot.isDicht(b.inhoud)) throw new Error('ongeldig');
        if (sleutel) try { uit = await met(sleutel); } catch {}
        if (!uit) { if (!ww) throw Object.assign(new Error('vraag'), { code: 'vraag' }); uit = await met(await Slot.ontsluit(b.slot, ww)); }
        b = uit;
      }
      if (b?.app !== 'ZorgKompas' || !lijstVan(b.items, geldig, 20000)) throw new Error('ongeldig');
      return b.items;
    },
    /* samenvoegen: de laatste wijziging wint. vervangen: wat niet in de back-up zit, verdwijnt. */
    zetTerug(nieuw, vervangen) {
      const voor = items, ids = new Set(nieuw.map(n => n.id));
      const terug = [];
      samen(() => { for (const n of nieuw) {
        const oud = voor[n.id];
        if (!vervangen && oud && oud.gewijzigd >= n.gewijzigd) continue;
        if (!oud && n.verwijderd) continue;
        terug.push(zet(n.id, n.data, !!n.verwijderd));
      }
      if (vervangen) for (const o of Object.values(voor)) if (!o.verwijderd && !ids.has(o.id)) terug.push(zet(o.id, o.data, true)); });
      return { gelukt: Promise.all(terug.map(t => t.gelukt)).then(l => l.every(Boolean)), terug: () => samen(() => terug.forEach(t => t.terug())) };
    },
    async leesUi() { try { const t = localStorage.getItem(INVOER); return JSON.parse(sleutel && Slot.isDicht(t) ? await Slot.open(sleutel, INVOER, t) : t) || null; } catch { return null; } },
    zetUi(ui) {
      if (sleutel) { laatsteUi = ui; if (!uiWacht) { uiWacht = true; rij = rij.then(schrijfUi); } return; }
      try { if (!heeftSlot()) localStorage.setItem(INVOER, JSON.stringify(ui)); } catch {}
    },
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
