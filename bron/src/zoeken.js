/* ---------- Slim zoeken in observaties en aanpakken ----------
   Eerst telt wat er letterlijk staat, dan woorden die hetzelfde bedoelen, en pas als dat niets geeft een tikfout. */
const SYNONIEMEN = `boos,boze,kwaad,kwade,nijdig,woede,woedend,razend,driftbui,driftig,agressie,agressief,frustratie,gefrustreerd,overstuur,ontploft,uitbarsting,slaan,schoppen,dreigen,escalatie
bang,angst,angstig,piekeren,zenuwachtig,faalangst,spanning,gespannen,stress,onzeker,blokkeren
verdriet,verdrietig,somber,triest,ongelukkig,huilen,huilt,teruggetrokken,neerslachtig
druk,onrustig,wiebelen,hyperactief,beweeglijk,friemelen,beweging zoeken,adhd,impulsief
afgeleid,concentratie,aandacht,wegdromen,dromerig,verstrooid,adhd,add
motivatie,ongemotiveerd,interesse,betrokkenheid,lui,geen zin,lusteloos,inzet
pesten,gepest,uitlachen,uitsluiten,buitensluiten,plagen
ruzie,conflict,vechten,herstel,slaan
vrienden,vriendjes,eenzaam,alleen,contact,vriendschap,maatje
lawaai,geluid,prikkels,overprikkeld,overprikkeling,lawaaierig,rumoer
autisme,ass,voorspelbaar,overgangen,veranderingen,prikkels,letterlijk
lezen,leesproblemen,dyslexie,letters,leest
spelling,spelfouten,dictee,schrijffouten,dyslexie
rekenen,wiskunde,dyscalculie,sommen,tafels,getallen,cijferen
handschrift,schrijfmotoriek,pengreep,potloodgreep,onleesbaar,fijne motoriek
motoriek,turnen,gym,turnles,bewegen,onhandig,dyspraxie
anderstalig,meertalig,thuistaal,nederlands,nieuwkomer,okan
spreken,praten,vertellen,spraak,mondeling
woordenschat,woorden,begrippen
vergeten,vergeetachtig,geheugen,onthouden,werkgeheugen
plannen,planning,organiseren,rommelig,chaotisch,ordelijk
uitstellen,treuzelen,starten,beginnen,op gang
opgeven,doorzetten,doorzetting,volhouden
huiswerk,huistaak,huistaken,taak thuis
zelfstandig,zelfredzaam,zelfstandigheid,alleen werken
storen,stoort,roepen,onderbreken,babbelen,lastig gedrag,storend
weigeren,koppig,opstandig,tegenspreken,discussie,brutaal,ongehoorzaam
weglopen,vluchten,ontsnappen
wachten,ongeduldig,aanschuiven,beurt
zelfvertrouwen,zelfbeeld,onzeker,trots
hoogbegaafd,begaafd,uitdaging,verveeld,verveling,snel klaar,verdiepen
toilet,wc,zindelijk,plassen
eten,refter,boterhammen,lunch
afwezig,spijbelen,te laat,schoolweigering,niet naar school
buikpijn,hoofdpijn,misselijk,ziek
moe,vermoeid,uitgeput,energie
kalmeren,rustig,rust,bedaren,ontspannen
samenwerken,groepswerk,delen,overleg
ouders,mama,papa,thuis,gezin
regels,afspraken,luisteren,gehoorzamen
belonen,beloning,compliment,aanmoediging,aanmoedigen
klok,geld,meten
stiften,schrijven,opstel,tekst`.split('\n').map(r => r.split(','));
const VULWOORDEN = new Set('de het een en of is zijn in op aan bij van met voor te er hij zij ze die dat dit wat hoe als ook heel erg zeer veel wordt heeft kind kinderen leerling leerlingen iemand'.split(' '));

/* Afstand tussen twee woorden: elke letter te veel, te weinig, fout of omgewisseld telt voor één. Stopt boven max. */
function letterverschil(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let vv = [], v = Array.from({ length: b.length + 1 }, (_, n) => n);
  for (let i = 1; i <= a.length; i++) {
    const r = [i]; let laagst = i;
    for (let j = 1; j <= b.length; j++) {
      r[j] = Math.min(v[j] + 1, r[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) r[j] = Math.min(r[j], vv[j - 2] + 1);
      laagst = Math.min(laagst, r[j]);
    }
    if (laagst > max) return max + 1;
    vv = v; v = r;
  }
  return v[b.length];
}
const woordenUit = t => plat(t).split(/[^a-z0-9]+/).filter(Boolean);
/* Past een zoekwoord bij een woord uit de lijst? "agress" en "boze" horen ook bij hun groep. */
const zelfdeStam = (w, s) => w === s || (w.length >= 4 && s.startsWith(w)) || (s.length >= 5 && w.startsWith(s));
const verwant = w => [...new Set(SYNONIEMEN.filter(g => g.some(s => zelfdeStam(w, s))).flat())].filter(s => !zelfdeStam(w, s) && !s.includes(w));

/* items = lijst, naamVan = waar een treffer het zwaarst telt, restVan = overige tekst.
   Geeft { lijst, ook, verbeterd, deels }: ook = verwante woorden die iets opleverden, verbeterd = [[getikt, gezocht]]. */
function maakZoeker(items, naamVan, restVan, extra = () => false) {
  let index, woordenlijst;
  const maak = () => {
    index = items.map(x => { const los = t => ' ' + woordenUit(t).join(' ') + ' ', naam = los(naamVan(x)), rest = los(restVan(x)); return { x, naam, rest, w: new Set(woordenUit(naam + ' ' + rest)) }; });
    woordenlijst = [...new Set([...SYNONIEMEN.flat().filter(s => !s.includes(' ')), ...index.flatMap(i => [...i.w])])].filter(w => w.length > 3);
  };
  /* Korte woorden enkel aan het begin van een woord, anders vindt "eten" ook "weten". Korte woorden uit de lijst
     hierboven enkel als heel woord, anders vindt "moe" ook "moeilijk". */
  const kort = new Set(SYNONIEMEN.flat().filter(s => s.length <= 4));
  const staatIn = (i, veld, w, verwant) => kort.has(w) ? i[veld].includes(' ' + w + ' ') : i[veld].includes(w.length < 5 || verwant ? ' ' + w : w);
  const punten = (i, w, ook) => staatIn(i, 'naam', w) ? 10 : staatIn(i, 'rest', w) ? 5 : ook.some(s => staatIn(i, 'naam', s, true)) ? 3 : ook.some(s => staatIn(i, 'rest', s, true)) ? 1 : 0;
  const bekend = w => index.some(i => punten(i, w, [])) || verwant(w).length > 0 || SYNONIEMEN.some(g => g.includes(w));
  const verbeter = w => {
    if (w.length < 5 || /\d/.test(w)) return w; // bij korte woorden lijkt te veel op elkaar
    const max = w.length < 8 ? 1 : 2; let best = w, afstand = max + 1;
    for (const k of woordenlijst) { const d = Math.min(letterverschil(w, k, max), k[0] === w[0] && k.length > w.length ? letterverschil(w, k.slice(0, w.length), max) + 0.5 : 99); if (d < afstand || (d === afstand && d <= max && k[0] === w[0] && best[0] !== w[0])) { best = k; afstand = d; } }
    return best;
  };
  return vraag => {
    if (!index) maak();
    const alle = woordenUit(vraag), echt = alle.filter(w => !VULWOORDEN.has(w)), woorden = [...new Set(echt.length ? echt : alle)];
    if (!woorden.length) return { lijst: items, ook: [], verbeterd: [], deels: false };
    const verbeterd = [], zoek = woorden.map(w => { const g = !bekend(w) ? verbeter(w) : w; if (g !== w) verbeterd.push([w, g]); return { w: g, ook: verwant(g) }; });
    const scores = index.map((i, n) => { const p = zoek.map(z => punten(i, z.w, z.ook)), e = extra(i.x, vraag) ? 4 : 0; return { i, n, p, raak: p.filter(Boolean).length, som: p.reduce((a, b) => a + b, 0) + e, e }; });
    const top = Math.max(...scores.map(s => s.raak)), goed = scores.filter(s => (top && s.raak === top) || s.e), deels = top > 0 && top < zoek.length;
    goed.sort((a, b) => b.som - a.som || a.n - b.n);
    const ook = [...new Set(zoek.flatMap(z => z.ook))].filter(s => goed.some(g => staatIn(g.i, 'naam', s, true) || staatIn(g.i, 'rest', s, true)));
    return { lijst: goed.map(s => s.i.x), ook, verbeterd, deels };
  };
}
const zoekObservaties = maakZoeker(Object.keys(TAG), t => TAG[t].naam, t => DOMEINEN[TAG[t].domein].naam, (t, vraag) => TAG[t].re.test(vraag));
/* Bij welke observaties past een aanpak? Niet elke aanpak heeft een eigen lijst: dan telt welke observaties ernaar verwijzen. */
const PASTBIJ = Object.fromEntries(INTERVENTIES.map(i => [i.id, i.t.length ? i.t : Object.keys(TAG).filter(t => past(i, t, {}) > 0)]));
const zoekAanpakken = maakZoeker(INTERVENTIES, i => i.titel + ' ' + i.kort, i => [...PASTBIJ[i.id].map(t => TAG[t].naam), ...i.stappen, ...i.k.map(k => KADER[k].naam)].join(' '));

/* Voorbereidingstijd: "hoogstens" telt alles mee wat sneller klaar is */
const TIJDFILTER = { direct: 'Minder dan 5 minuten', kwartier: 'Hoogstens 15 minuten', uur: 'Hoogstens 1 uur', team: 'Samen met het team' };
const pastInTijd = (id, tijd) => { const v = INSCHATTING[id][0]; return !tijd || (tijd === 'team' || v === 'team' ? v === tijd : ['direct', 'kwartier', 'uur'].indexOf(v) <= ['direct', 'kwartier', 'uur'].indexOf(tijd)); };

/* Welke drie tonen we eerst? Enkel uit wat bij de observatie past. Hoe goed het past telt evenveel als bewijs en
   voorbereidingstijd samen, want een goed bewezen aanpak voor iets anders helpt niet. Elke observatie krijgt zo mogelijk een plaats. */
const PUNTBEWIJS = { sterk: 1, redelijk: 0.5, beperkt: 0 }, PUNTTIJD = { direct: 1, kwartier: 0.7, uur: 0.3, team: 0 };
function rangschik(lijst, tags, aantal = 3) {
  const top = Math.max(...lijst.map(v => v.punten), 0.1), waarde = v => 2 * v.punten / top + PUNTBEWIJS[v.i.b] + PUNTTIJD[INSCHATTING[v.i.id][0]];
  const rij = [...lijst].sort((a, b) => (a.hoog - b.hoog) || waarde(b) - waarde(a) || a.volgorde - b.volgorde), eerst = new Set();
  for (const t of tags) if (eerst.size < aantal && ![...eerst].some(v => v.per[t])) { const v = rij.find(v => v.per[t]); if (v) eerst.add(v); }
  for (const v of rij) if (eerst.size < aantal) eerst.add(v);
  return [...rij.filter(v => eerst.has(v)), ...rij.filter(v => !eerst.has(v))];
}
