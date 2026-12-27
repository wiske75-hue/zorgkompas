/* ---------- Beslisregels: geen schermen, geen opslag ---------- */
const klein = x => /^[A-Z][A-Z]/.test(x) ? x : x[0].toLowerCase() + x.slice(1);
const zin = x => x[0].toUpperCase() + x.slice(1) + (/[.?!]$/.test(x) ? '' : '.');
const punt = x => x.trim().replace(/([^.!?…])$/, '$1.');

const herken = tekst => Object.keys(TAG).filter(t => TAG[t].re.test(tekst || ''));
const herkenDrempels = tekst => Object.keys(DREMPELS).filter(d => DREMPELS[d].re.test(tekst || ''));

/* Wat de gebruiker bij een observatie herkent: herkend = { observatie: [zinnen uit GERICHT] }.
   Elk niveau heeft eigen zinnen, dus wat bij een ander niveau aangeduid is, telt niet mee. */
const punten = (niveau, tag) => GERICHT[tag][{ kind: 'herken', klas: 'herkenKlas', school: 'herkenSchool' }[niveau]];
const tekens = (tag, herkend, niveau) => { const k = herkend?.[tag]; return Array.isArray(k) ? punten(niveau, tag).filter(h => k.includes(h.zie)) : []; };
/* Eerste stap per observatie: volgens wat je herkent. Bij klas en school is er een vaste stap zolang je niets aanduidt. */
const eersteStappen = (niveau, tags, herkend) => tags.flatMap(tag => { const t = tekens(tag, herkend, niveau);
  return t.length ? t.map(h => ({ tag, ...h })) : niveau === 'kind' ? [] : [{ tag, doe: GERICHT[tag][niveau] }]; });

/* Hoe goed past interventie i bij één observatie? 0 = past niet. Wat je herkent weegt het zwaarst. */
function past(i, tag, herkend) {
  const kind = i.n === 'kind', plaats = i.t.indexOf(tag), los = plaats < 0 ? 0 : kind ? Math.max(1, 4 - plaats / 2) : 10 - Math.min(plaats, 8) / 2;
  const best = (lijst, top) => Math.max(0, ...lijst.map((h, n) => h.ids.includes(i.id) ? top - n / 2 - h.ids.indexOf(i.id) : 0));
  return Math.max(los, best(punten(i.n, tag), kind ? 10 : 7), best(tekens(tag, herkend, i.n), 30));
}
/* Hooguit 4 voorstellen, en enkel wat bij een gekozen observatie past: nooit opvulling.
   Eerst krijgt elke observatie haar beste voorstel, daarna wordt aangevuld op punten. Het type telt licht mee.
   x.beeld = wat bij de beeldvorming ingevuld is: weegt minder dan wat je herkent, meer dan het type.
   Past een aanpak minder bij het leerjaar, dan zakt ze, maar ze valt niet weg.
   x = { type, bt, ass, ontw, lj, beeld }: wat te moeilijk is voor de ontwikkelingsleeftijd valt weg, tenzij er niets anders is. */
function zoekVoorstellen(niveau, tags, uitgesloten = [], aantal = 4, x = {}, herkend = {}) {
  const beeld = x.beeld && schoonBeeld(x.beeld, niveau);
  let alle = INTERVENTIES.filter(i => i.n === niveau && !uitgesloten.includes(i.id)).map((i, volgorde) => {
    const per = Object.fromEntries(tags.map(t => [t, past(i, t, herkend)]).filter(([, p]) => p > 0).map(([t, p]) => [t, Math.max(0.1, (p + beeldPunten(i.id, beeld)) * (buitenBereik(LJAANPAK, i.id, x) ? 0.6 : 1))])), match = tags.filter(t => per[t]);
    return { i, volgorde, per, match, hoog: teHoog(i.id, x), tekens: match.flatMap(t => tekens(t, herkend, niveau).filter(h => h.ids.includes(i.id))),
      punten: match.reduce((s, t) => s + per[t], 0) + (match.length && heeftVoorrang(i.id, x) ? 0.4 : 0) };
  }).filter(v => v.match.length).sort((a, b) => b.punten - a.punten || a.volgorde - b.volgorde);
  const nodig = tags.map(t => !alle.some(v => v.per[t] && !v.hoog) && alle.filter(v => v.per[t]).sort((a, b) => (VANAF[a.i.id] || 0) - (VANAF[b.i.id] || 0) || b.per[t] - a.per[t])[0]);
  alle = alle.filter(v => !v.hoog || nodig.includes(v));
  const kies = new Set();
  tags.forEach(t => { const m = alle.filter(v => v.per[t]).sort((a, b) => b.per[t] - a.per[t])[0]; if (m && kies.size < aantal && ![...kies].some(k => k.per[t] === m.per[t])) kies.add(m); });
  alle.forEach(v => { if (kies.size < aantal) kies.add(v); });
  return alle.filter(v => kies.has(v));
}

/* Bijsturing op basis van uitvoering, effect en de vorige reflectie */
function bepaalAdvies(traject, f) {
  const vorige = traject.reflecties[traject.reflecties.length - 1];
  const tweedeKeer = !!vorige && vorige.effect !== 'positief' && f.effect !== 'positief';
  const inter = INT[traject.interventie];
  const zwaar = f.haalbaar > 0 && f.haalbaar <= 2; // te weinig haalbaar voor het team
  let soort, reden;
  if (f.effect === 'positief' && f.uitvoering !== 'nauwelijks' && zwaar) {
    soort = 'aanpassen';
    reden = 'De aanpak helpt, maar is zo niet vol te houden voor het team. Maak ze lichter voor je ze borgt.';
  } else if (f.effect === 'positief' && f.uitvoering !== 'nauwelijks') {
    soort = 'behouden';
    reden = f.uitvoering === 'volledig'
      ? 'De aanpak is uitgevoerd zoals gepland en je ziet een positief effect.'
      : 'Je ziet een positief effect met een aangepaste versie. Leg vast wat je precies veranderde, want dat is de aanpak die werkt.';
  } else if (f.effect === 'positief') {
    soort = 'aanpassen';
    reden = 'Er is vooruitgang, maar de aanpak is nauwelijks uitgevoerd. Je kan dus nog niet weten of ze daaraan te danken is. Maak de uitvoering eerst haalbaar.';
  } else if (tweedeKeer) {
    soort = 'vervangen';
    reden = 'Dit is de tweede reflectie na elkaar zonder positief effect. Verder verfijnen levert wellicht weinig op.';
  } else if (f.effect === 'negatief' && f.uitvoering !== 'nauwelijks') {
    soort = 'vervangen';
    reden = 'De aanpak is geprobeerd en je ziet een negatief effect. Stop ermee en kies een andere weg naar hetzelfde doel.';
  } else {
    soort = 'aanpassen';
    reden = f.uitvoering === 'volledig'
      ? 'De aanpak is goed uitgevoerd, maar het effect blijft uit. Verfijn ze één keer gericht voor je ze vervangt.'
      : 'De aanpak kreeg nog geen eerlijke kans. Neem eerst de drempel weg en probeer opnieuw.';
  }
  const uitTekst = !f.drempels.length;
  const drempels = (uitTekst ? herkenDrempels(f.tekst) : f.drempels).slice(0, 2);
  const tips = [];
  let alternatief = null;
  if (soort === 'aanpassen') {
    if (zwaar) tips.push({ titel: 'Maak het lichter voor het team', tekst: 'Schrap het onderdeel dat het meeste tijd kost en verdeel de rest: wie bereidt voor, wie voert uit, wie volgt op?' });
    drempels.forEach(d => tips.push({ titel: DREMPELS[d].naam, tekst: DREMPELS[d].tip }));
    tips.push({ titel: 'Bij deze aanpak', tekst: inter.fijn });
  }
  const om = opMaat(inter.id, traject);
  if (soort === 'aanpassen' && om) tips.push({ titel: 'Voor ' + typeNaam(traject), tekst: om });
  if (soort === 'behouden') {
    tips.push({ titel: 'Leg vast', tekst: 'Noteer in twee zinnen wat, wanneer en door wie. Zo kan een vervanger of de volgende leerkracht ermee verder.' });
    tips.push({ titel: 'Bouw de hulp rustig af', tekst: 'Laat één onderdeel weg en kijk twee weken of het effect blijft. Zo niet, dan zet je het terug.' });
  }
  if (soort === 'vervangen') {
    // was de vorige aanpak te zwaar, dan gaat bij een passende observatie de haalbaarste voor
    const lijst = zoekVoorstellen(traject.niveau, traject.tags, [traject.interventie, ...(traject.eerder || [])], 4, traject, traject.herkend);
    const rang = x => ['hoog', 'middel', 'laag'].indexOf(INSCHATTING[x.i.id][1]);
    const keuze = zwaar ? [...lijst].sort((a, b) => rang(a) - rang(b))[0] : lijst[0];
    alternatief = keuze ? keuze.i.id : null;
    if (!alternatief) tips.push({ titel: 'Bespreek dit op een MDO', tekst: 'Voor deze observatie zijn de passende voorstellen op dit niveau al geprobeerd. Neem het overzicht mee en bekijk samen, eventueel met het CLB, wat er nog nodig is.' });
  }
  return { soort, reden, tips, alternatief, uitTekst: uitTekst && drempels.length > 0 && soort === 'aanpassen' };
}

/* ---------- Datums (altijd lokale tijd) ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const vandaag = () => iso(new Date());
const plusDagen = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
const maakDatum = opties => { const f = new Intl.DateTimeFormat('nl-BE', opties); return s => f.format(new Date(s + 'T00:00')); }; // één keer maken: dat is het trage deel
const datum = maakDatum({ day: 'numeric', month: 'long', year: 'numeric' });
const dagenTot = s => Math.round((new Date(s + 'T00:00') - new Date(vandaag() + 'T00:00')) / 864e5);
