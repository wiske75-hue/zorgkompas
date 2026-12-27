/* ---------- Doelgroep: type 2, autisme en leeftijden ----------
   ass, lft (leeftijd) en ontw (ontwikkelingsleeftijd) zijn altijd optioneel en tellen enkel bij type 2. */
const AUTISME = { met: 'Met autisme', zonder: 'Zonder autisme', '': 'Nog niet bepaald' };
const GRENZEN = { lft: [2, 21], ontw: [0, 14] };
/* "7,5" of 7.5 -> 7.5; leeg of onmogelijk -> null */
const jaren = (s, veld) => { const t = String(s ?? '').trim().replace(',', '.'); return /^\d+(\.\d+)?$/.test(t) && +t >= GRENZEN[veld][0] && +t <= GRENZEN[veld][1] ? +t : null; };
const jaarTekst = n => String(n).replace('.', ',') + ' jaar';
const doelgroep = x => {
  const t2 = x?.type !== 'gewoon' && x?.bt === 't2';
  return { t2, bt: x?.type !== 'gewoon' && BUTYPES[x?.bt] ? x.bt : '', ass: (t2 && x.ass === 'met') || (x?.type !== 'gewoon' && x?.bt === 't9'), lft: t2 ? jaren(x.lft, 'lft') : null, ontw: t2 ? jaren(x.ontw, 'ontw') : null,
    lj: x?.type === 'gewoon' && Object.hasOwn(LEERJAREN, x.lj || '') ? String(x.lj) : '' };
};
/* wat we bewaren: enkel als het telt */
const doelgroepVelden = x => { const g = doelgroep(x); return { ass: g.t2 && AUTISME[x.ass] ? x.ass : '', lft: g.lft ?? '', ontw: g.ontw ?? '', lj: g.lj }; };
const typeNaam = x => { const g = doelgroep(x); return g.bt ? BUTYPES[g.bt].naam.toLowerCase() + (g.t2 && x.ass ? ' ' + AUTISME[x.ass].toLowerCase() : '') : g.lj ? ljNaam(g.lj) : ''; };
const typeContext = x => { const g = doelgroep(x), gem = x.niveau === 'kind' ? '' : 'gemiddelde '; return [typeNaam(x), g.lft !== null && gem + 'leeftijd ' + jaarTekst(g.lft), g.ontw !== null && gem + 'ontwikkelingsleeftijd ' + jaarTekst(g.ontw)].filter(Boolean).join(', '); };

/* Hoe toon je iets, en hoelang? Inschatting: kijk altijd wat het kind zelf begrijpt. */
const BANDEN = [
  [2, 'Echte voorwerpen', 'Toon het met het voorwerp zelf en doe het samen. Hou een activiteit op één tot drie minuten.'],
  [4, 'Voorwerpen en foto’s', 'Toon het met een voorwerp of een foto van de eigen klas. Hou een activiteit op drie tot vijf minuten.'],
  [6, 'Foto’s en pictogrammen', 'Toon het met een foto of pictogram, met het woord eronder. Reken op vijf tot tien minuten per activiteit.'],
  [99, 'Pictogrammen en korte woorden', 'Toon het met pictogrammen en korte woorden. Reken op tien tot vijftien minuten per activiteit.'],
];
const bandVan = ontw => ontw === null ? null : BANDEN.find(b => ontw < b[0]);

/* Vanaf welke ontwikkelingsleeftijd een aanpak meestal zinvol is. Wat hier niet staat, kan altijd. */
const VANAF = Object.fromEntries(`k-stappenkaart 3,k-alsdan 5,k-zelfcontrole 6,k-thermometer 4,k-herhaaldlezen 6,k-klankteken 5,k-voorleessoftware 3,k-csa 3.5,k-automatiseren 6.5,k-vraagstuk 6.5,k-cico 4.5,k-faalangst 5,k-maatje 2.5,k-handschrift 5,k-taakgericht 3,k-minderschrijven 5,k-woorden 2,k-spreekdurf 3,k-leesstrategie 6.5,k-spelling 6.5,k-schrijfplan 6.5,k-rekenwereld 4,k-rekenrust 5.5,k-taakstukjes 4,k-denkkaart 5.5,k-uitdaging 6,k-interesse 3,k-dappere 4,k-vertrouwen 4,k-sociaalverhaal 4,k-bladhulp 4,k-turnen 2,c-kleinestappen 3,c-duolezen 6,c-ophalen 5,c-csa 3.5,c-taakspel 5.5,c-klaskring 4,c-schrijfmoment 4,c-verlengde 4.5,c-woordmuur 4,c-spreekveilig 4.5,c-schrijfles 6.5,c-rekenhoek 4,c-werkplan 5.5,c-verdieping 5.5,c-samenwerken 4.5,c-omstanders 5,c-klasafspraken 3,c-turnles 2.5,k-rustgesprek 4,k-herstel 4.5,k-oplosweg 5.5,c-herstel 5,c-stillezen 5.5,c-oploswegen 6.5,c-getallenlijn 8,c-soortvraagstuk 6`.split(',').map(r => { const [id, n] = r.split(' '); return [id, +n]; }));
const teHoog = (id, x) => { const { ontw } = doelgroep(x); return ontw !== null && (VANAF[id] || 0) > ontw; };

/* Aanpassing van een interventie. Bij type 2 met autisme telt ook wat voor type 9 geldt. */
const opMaat = (id, x) => { const g = doelgroep(x); return [omzetting(id, g.bt), g.t2 && g.ass && omzetting(id, 't9')].filter(Boolean).join(' '); };
const heeftVoorrang = (id, x) => { const g = doelgroep(x); return !!(BUTYPES[g.bt]?.voorrang.includes(id) || (g.ass && (BUTYPES.t9.voorrang.includes(id) || /-(plek|wachten|communicatie)$/.test(id)))); };

/* Tips per observatie: type 2 en autisme heel concreet, de andere types per domein */
function maatwerk(tags, x) {
  const g = doelgroep(x);
  if (g.lj) return tags.map(t => ({ kop: TAG[t].naam, icoon: DOMEINEN[TAG[t].domein].icoon, tekst: ljTip(t, g.lj), ass: '' }));
  if (!g.bt) return [];
  if (g.t2 || g.ass) return tags.map(t => ({ kop: TAG[t].naam, icoon: DOMEINEN[TAG[t].domein].icoon, tekst: g.t2 ? GERICHT[t].t2 : GERICHT[t].ass, ass: g.t2 && g.ass ? GERICHT[t].ass : '' }));
  return [...new Set(tags.map(t => TAG[t].domein))].slice(0, 3).map(d => ({ kop: DOMEINEN[d].naam, icoon: DOMEINEN[d].icoon, tekst: BUTYPES[g.bt].tips[d], ass: '' }));
}
function leeftijdTips(x) {
  const g = doelgroep(x), b = bandVan(g.ontw), uit = g.lj ? ljTips(g.lj) : [];
  if (b) uit.push([b[1], b[2]]);
  if (g.lft !== null && g.ontw !== null && g.lft - g.ontw >= 3) uit.push(['Passend bij de leeftijd', `Maak de taak eenvoudiger, niet kinderachtiger. Kies beelden en thema’s die passen bij ${jaarTekst(g.lft)}.`]);
  return uit;
}

/* Materiaal per observatie, om beurten, zonder dubbels. Te hoog gegrepen of niet bruikbaar valt weg. */
const ZICHT = 'stippen voeten tape fotos pictos dagschema eerstdan stappenstrook wekker wachtkaart pauzekaart keuzebord commbord gevoelskaart beweegkaart kleurmap inrichtfoto wisbord praatplaat vertelkaart zinskaart klankkaart leesliniaal leestekst regelkaart schrijfschema getallenlijn tafelkaart strookmodel ruitjes lijnen fotostappen wegwijzer speelkaart verhaalstrip rolkaart beloonkaart trots afspraakbeeld stemmeter schermpje planner'.split(' ');
const VERVANG = {
  jong: [['verwijzer', 'toon met het echte voorwerp wat je bedoelt'], ['zitmat', 'geef een vaste, voelbare plaats'], ['gebaren', 'gebruik één gebaar bij het kernwoord']],
  t6: [['verwijzer', 'laat voelen wat er komt, telkens met hetzelfde voorwerp'], ['zitmat', 'een voelbare, vaste plaats'], ['spreekknop', 'spreek de stappen of een boodschap in']],
};
function materiaalVoor(tags, x, aantal = 6) {
  const g = doelgroep(x), kan = m => !(g.ontw !== null && m.van > g.ontw) && !(g.bt === 't6' && ZICHT.includes(m.id)) && !(g.bt === 't7' && m.id === 'voorlees');
  const per = tags.map(tag => {
    const past = GERICHT[tag].mat.filter(kan), laat = m => buitenBereik(LJMATERIAAL, m.id, x), l = [...past.filter(m => !laat(m)), ...past.filter(laat)]; // wat minder bij het leerjaar past, komt achteraan
    const vul = l.length ? [] : VERVANG[g.bt === 't6' ? 't6' : 'jong'].map(([id, hoe]) => ({ ...MATERIAAL[id], hoe }));
    return [...l, ...vul].map(m => ({ ...m, tag }));
  });
  const uit = [];
  for (let n = 0; n < 5; n++) for (const l of per) if (l[n] && uit.length < aantal && !uit.some(u => u.id === l[n].id)) uit.push(l[n]);
  return uit;
}
const materiaalRegel = m => `${m.naam}: ${m.hoe}`;
