/* ---------- Beeldvorming: vakjes om op te reflecteren ----------
   Antwoorden zijn ids, zodat ze mee kunnen tellen in het advies. Alles is optioneel in oude gegevens.
   ids: interventies die bij dit antwoord passen. Ze krijgen voorrang, maar enkel als ze ook bij een observatie passen. */
const lijst = s => s.split(' ').filter(Boolean);
/* Wat gaat eraan vooraf? [naam, wat je vooraf verandert, interventies] */
const ERNST = /wil(de)? (dood|niet meer leven)|niet meer (willen )?leven|er niet meer (wil |willen )?zijn|zelfmoord|zelfdoding|zichzelf (pijn|iets aan|snijd)|snijdt zich|mishandel|misbruik|thuis geslagen/i;
const VOORAF = {
  moeilijk: ['Een moeilijke of lange taak', 'Knip de taak in stukken en begin met iets wat zeker lukt.', 'k-taakstukjes k-csa k-minderschrijven k-stappenkaart k-voorleessoftware c-kleinestappen c-verlengde c-udl s-coaching'],
  wachten: ['Moeten wachten', 'Maak het wachten korter en toon hoelang het nog duurt.', 'k-wachten k-plek c-plek c-routines s-plek'],
  wissel: ['Een wissel of verandering', 'Kondig de wissel twee keer aan, op dezelfde manier, met iets wat je ziet.', 'k-dagschema k-alsdan k-sociaalverhaal c-routines s-picto s-plek'],
  drukte: ['Lawaai of drukte', 'Zorg vóór het drukke moment voor een rustige plek of een koptelefoon.', 'k-rustplek k-prikkelprofiel k-thermometer c-inrichting s-rustruimte s-speelplaats'],
  neen: ['Iets niet krijgen of mogen', 'Zeg wat er wél kan en wanneer. Toon het op een eerst-dan-bord.', 'k-wachten k-communicatie k-alsdan k-gedragsplan c-communicatie c-klasafspraken s-pbs'],
  vraag: ['Een opdracht of opmerking', 'Geef de opdracht dichtbij, rustig en in één zin. Wacht dan tien tellen.', 'k-stappenkaart k-gedragsplan k-alsdan k-cico c-kleinestappen c-aanmoediging c-klasafspraken s-pbs'],
  anderen: ['Contact met andere kinderen', 'Blijf in de buurt bij de start van het contact en geef een duidelijk spel of een rol.', 'k-maatje k-sociaalverhaal k-pestaanpak c-klaskring c-samenwerken c-omstanders s-speelplaats s-antipest'],
  leeg: ['Niets te doen hebben', 'Leg voor vrije momenten twee vaste keuzes klaar.', 'k-maatje k-uitdaging k-interesse c-verdieping c-werkplan s-speelplaats s-uitdaging'],
  lijf: ['Moe, honger of pijn', 'Kijk eerst na of eten, drinken, toilet of rust helpt. Vraag thuis hoe de nacht was.', 'k-prikkelprofiel k-zelfredzaam c-zelfredzaam c-bewegen s-zorgmomenten'],
  geen: ['Ik zie geen aanleiding', 'Noteer vijf keer kort wat er net voor gebeurt. Een patroon zie je vaak pas op papier.', 'k-gedragsplan k-prikkelprofiel s-overleg'],
};
/* Wat gebeurt er daarna? [naam, welke betekenis daar vaak bij past] */
const ERNA = {
  volw: ['Een volwassene komt erbij', 'zien'], kind: ['Andere kinderen lachen of kijken', 'zien'], weg: ['De taak of vraag valt weg', 'moeilijk weg'],
  krijgt: ['Er komt toch wat gevraagd werd', 'krijgen'], rust: ['Er komt rust of een andere plek', 'druk weg spanning'], straf: ['Een straf of apart zitten', 'weg'], niets: ['Er verandert niets', 'beweeg lijf begrijpt'],
};
/* Wat zou het kind zeggen? { zeg, dus (hypothese), nodig (onderwijsbehoefte), doe, k (kader), ids } */
const BETEKENIS = {
  begrijpt: { zeg: '“Ik begrijp niet wat ik moet doen.”', dus: 'De vraag of de situatie is niet duidelijk genoeg.', nodig: 'een korte opdracht die zichtbaar blijft, met een voorbeeld', doe: 'Toon wat je bedoelt met een voorbeeld of beeld en laat het herhalen, in woorden of door het te doen.', k: 'cbt', ids: 'k-stappenkaart k-dagschema k-taalsteun k-woorden k-sociaalverhaal k-communicatie k-csa k-plek k-leesstrategie k-vraagstuk c-kleinestappen c-routines c-communicatie c-woordmuur c-plek c-csa c-klasafspraken' },
  moeilijk: { zeg: '“Dit is te moeilijk of te veel.”', dus: 'De taak vraagt meer dan nu lukt.', nodig: 'een taak die met een beetje hulp lukt, in kleinere stukken', doe: 'Halveer de taak en doe de eerste stap samen. Kom terug op een moment dat je vooraf zegt.', k: 'cbt', ids: 'k-taakstukjes k-minderschrijven k-csa k-faalangst k-denkkaart k-voorleessoftware k-klankteken k-automatiseren k-schrijfplan c-verlengde c-udl c-kleinestappen c-werkplan' },
  weg: { zeg: '“Ik wil hier weg.”', dus: 'Het gedrag zorgt ervoor dat iets vervelends stopt.', nodig: 'een toegestane manier om even te stoppen en weer aan te sluiten', doe: 'Leer een pauzekaart aan. Na de pauze volgt een klein stukje van dezelfde taak.', k: 'pbs', ids: 'k-rustplek k-gedragsplan k-communicatie k-taakstukjes k-veilig k-vertrouwen k-thermometer c-udl c-bewegen c-klasafspraken' },
  zien: { zeg: '“Zie mij.”', dus: 'Het gedrag levert aandacht op, ook als het een opmerking is.', nodig: 'aandacht op vaste momenten en voor wat goed gaat', doe: 'Geef aandacht vóór het misloopt: elk kwartier één korte, gemeende opmerking over wat lukt.', k: 'pbs', ids: 'k-cico k-vertrouwen k-gedragsplan k-maatje c-aanmoediging c-relatie c-taakspel' },
  krijgen: { zeg: '“Ik wil dat hebben of doen.”', dus: 'Het gedrag is de snelste manier om iets te krijgen.', nodig: 'een betere manier om iets te vragen, die ook echt werkt', doe: 'Leer één vaste manier om te vragen en reageer er meteen op, ook als het antwoord “straks” is.', k: 'pbs', ids: 'k-communicatie k-wachten k-alsdan k-gedragsplan k-interesse c-communicatie c-aanmoediging c-klasafspraken' },
  druk: { zeg: '“Het is te druk voor mij.”', dus: 'Er komen meer prikkels binnen dan het kind kan verwerken.', nodig: 'minder prikkels en een rustplek vóór het te veel wordt', doe: 'Zet een plek vast met de rug naar de muur en plan een rustmoment vóór het drukste moment.', k: 'prikkel', ids: 'k-rustplek k-prikkelprofiel k-thermometer k-dagschema c-inrichting c-routines' },
  beweeg: { zeg: '“Mijn lijf wil bewegen.”', dus: 'Bewegen helpt het kind om wakker of rustig te blijven.', nodig: 'beweging die gepland is en die mag', doe: 'Plan elke twintig minuten een korte beweegtaak met een nut: uitdelen, dragen, ophalen.', k: 'prikkel', ids: 'k-beweegpauze k-prikkelprofiel k-turnen c-bewegen c-turnles' },
  spanning: { zeg: '“Ik ben bang of gespannen.”', dus: 'Spanning neemt het over, ook als het kind de taak kan.', nodig: 'voorspelbaarheid en iemand bij wie het veilig is', doe: 'Zeg vooraf wat er komt en oefen eerst een kleine stap waar niemand op let.', k: 'sel', ids: 'k-thermometer k-dappere k-vertrouwen k-faalangst k-rekenrust k-spreekdurf k-dagschema k-veilig k-aanwezig k-pestaanpak c-relatie c-spreekveilig c-routines' },
  lijf: { zeg: '“Ik heb pijn, honger of ben moe.”', dus: 'Er kan een lichamelijke oorzaak zijn.', nodig: 'dat eerst nagekeken wordt of het lichaam in orde is', doe: 'Bespreek dit eerst met de ouders. Is het nieuw of plots, laat hen dan een arts raadplegen.', k: 'zorg', ids: 'k-prikkelprofiel k-zelfredzaam k-communicatie c-zelfredzaam c-bewegen' },
};
/* Op schoolniveau gaat het over de werking, niet over een kind */
const OORZAAK = {
  afspraak: { zeg: 'Er is geen gedeelde afspraak', dus: 'Iedereen vult het zelf in omdat er niets is afgesproken.', nodig: 'één korte afspraak die iedereen kent', doe: 'Leg één afspraak vast op één blad: wie, wat, wanneer.', k: 'pbs', ids: 's-pbs s-plek s-hulpmiddelen s-leeslijn s-rekenlijn s-schrijflijn s-antipest s-zorgmomenten s-aandacht s-taalbeleid' },
  anders: { zeg: 'Iedereen pakt het anders aan', dus: 'Er is een afspraak, maar kinderen zien in elke klas iets anders.', nodig: 'dezelfde woorden, beelden en stappen in elke klas', doe: 'Laat drie collega’s tonen hoe zij het doen en kies samen één manier.', k: 'pbs', ids: 's-picto s-plek s-rekenlijn s-leeslijn s-schrijflijn s-coaching s-pbs s-hulpmiddelen' },
  ruimte: { zeg: 'De ruimte of het rooster werkt tegen', dus: 'De omgeving lokt het probleem mee uit.', nodig: 'een kleine aanpassing in ruimte, uren of groepen', doe: 'Teken op een plan waar en wanneer het misloopt en verander daar één ding.', k: 'udl', ids: 's-speelplaats s-rustruimte s-zorgmomenten s-bewegen s-plek' },
  kennis: { zeg: 'We weten niet goed hoe', dus: 'Het team wil wel, maar mist voorbeelden.', nodig: 'een voorbeeld in de klas en iemand om mee te oefenen', doe: 'Plan één moment waarop een collega of ondersteuner het voordoet in een echte les.', k: 'leersteun', ids: 's-coaching s-bewegen s-overleg s-taalbeleid s-uitdaging s-welbevinden' },
  volg: { zeg: 'Afspraken worden niet opgevolgd', dus: 'De start was goed, maar niemand kijkt of het blijft lopen.', nodig: 'een verantwoordelijke en een datum om terug te kijken', doe: 'Spreek vandaag af wie na vier weken kijkt of het nog gebeurt.', k: 'hgw', ids: 's-overleg s-aanwezigheid s-antipest s-pbs s-aandacht s-welbevinden' },
};
/* Wanneer lukt het wél? [naam, hoe je dat gebruikt, interventies] */
const LUKT = {
  beeld: ['Met een voorbeeld of beeld', 'Zet ook hier een beeld of voorbeeld naast je woorden.', 'k-stappenkaart k-dagschema k-csa k-taalsteun k-plek c-csa c-routines c-kleinestappen c-plek s-picto s-plek'],
  dichtbij: ['Met iemand dichtbij', 'Begin met iemand dichtbij en vergroot de afstand stap voor stap.', 'k-cico k-vertrouwen k-taakstukjes c-verlengde c-relatie s-coaching'],
  kort: ['Bij een korte taak', 'Hou ook dit kort en stop terwijl het nog goed gaat.', 'k-taakstukjes k-alsdan k-automatiseren c-kleinestappen c-ophalen'],
  beweging: ['Na beweging', 'Plan beweging net vóór het moeilijke moment.', 'k-beweegpauze k-prikkelprofiel c-bewegen s-bewegen'],
  rustig: ['Op een rustige plek', 'Maak die rust ook hier mogelijk, al is het voor een deel van de tijd.', 'k-rustplek k-prikkelprofiel c-inrichting s-rustruimte'],
  maatje: ['Met een vast maatje', 'Laat dat maatje meedoen bij de eerste keren.', 'k-maatje k-sociaalverhaal c-duolezen c-samenwerken c-spreekveilig'],
  vast: ['Op een vast moment of vaste plaats', 'Gebruik hetzelfde uur, dezelfde plaats en dezelfde woorden.', 'k-dagschema k-plek k-zelfredzaam c-routines c-plek s-plek s-picto'],
  keuze: ['Als er iets te kiezen valt', 'Geef twee keuzes die voor jou allebei goed zijn.', 'k-interesse k-taakgericht k-communicatie c-udl c-turnles'],
  nooit: ['Nog nergens gezien', 'Kijk een week heel gericht naar momenten waarop het iets beter gaat, hoe kort ook.', ''],
};
/* Wat is al geprobeerd? [naam, zo pak je het anders aan, interventies] */
const PROBEER = {
  beelden: ['Pictogrammen of stappenplan', 'Gebruik minder beelden, op de plek zelf, en wijs ze telkens aan. Een kaart die enkel hangt, werkt niet.', 'k-stappenkaart k-dagschema c-routines s-picto'],
  timer: ['Timer', 'Oefen eerst met een korte tijd die zeker lukt en laat altijd iets duidelijks volgen op het einde.', 'k-alsdan k-wachten'],
  belonen: ['Belonen of sparen', 'Maak de beloning sneller, kleiner en zelf gekozen. Hou het vol op dezelfde manier.', 'k-cico c-taakspel c-aanmoediging s-pbs'],
  straf: ['Straf of apart zetten', 'Straf toont niet wat wel mag. Leer het gewenste gedrag aan op een rustig moment.', ''],
  praten: ['Praten over wat misliep', 'Praat kort, later en met een tekening of strip erbij. Oefen daarna wat je afspreekt.', 'k-sociaalverhaal k-vertrouwen c-klaskring'],
  uitleg: ['Extra uitleg of oefenen', 'Meer van hetzelfde helpt zelden. Verander de manier: met materiaal, met beeld of met kleinere stappen.', 'c-verlengde k-automatiseren c-ophalen'],
  plaats: ['Een andere plaats', 'Kijk ook naar geluid, looplijnen en wie ernaast zit. Laat het kind mee kiezen.', 'k-rustplek k-plek c-inrichting c-plek'],
  bewegen: ['Beweegmomenten', 'Plan het bewegen vóór de onrust begint en eindig rustig.', 'k-beweegpauze c-bewegen'],
  rust: ['Rusthoek of pauze', 'Oefen het gaan en het terugkomen als alles goed gaat. Spreek af hoelang.', 'k-rustplek k-thermometer s-rustruimte'],
};
/* Wat heb jij nodig? Ondersteuningsbehoefte van wie het moet doen: [naam, tip] */
const NODIG = {
  tijd: ['Tijd om iets te maken', 'Kies één materiaal, niet drie. Kijk eerst of het al bestaat bij de links hieronder.'],
  handen: ['Extra handen', 'Vraag twee weken hulp op één vast moment, met een duidelijke taak. Dat is haalbaarder dan “meer ondersteuning”.'],
  voorbeeld: ['Een voorbeeld in de klas', 'Vraag de leerondersteuner of een collega om het één keer voor te doen terwijl jij kijkt.'],
  ouders: ['Overleg met de ouders', 'Begin met wat goed gaat, vraag wat thuis werkt en spreek één ding af dat op beide plekken gelijk is.'],
  team: ['Collega’s die meedoen', 'Vraag vijf minuten op het teamoverleg en toon het materiaal. Vraag één concrete afspraak.'],
  raad: ['Raad van een specialist', 'Zet je vraag in één zin en neem dit beeld mee naar de zorgcoördinator of het CLB.'],
};
const HOEVAAK = { dag: 'Meerdere keren per dag', dagelijks: 'Elke dag', week: 'Enkele keren per week', soms: 'Af en toe' };
const RESULTAAT = { weet: 'Weet ik nog niet', ja: 'Hielp', beetje: 'Een beetje', nee: 'Hielp niet' };
const LEEGBEELD = { waar: [], vooraf: [], hoevaak: '', erna: [], betekenis: [], lukt: [], sterk: '', geprobeerd: {}, stem: '', nodig: [], doel: '' };
const betekenissen = niveau => niveau === 'school' ? OORZAAK : BETEKENIS;

/* Alles wat niet (meer) bestaat valt weg, zodat oude of kapotte gegevens nooit een fout geven */
function schoonBeeld(b, niveau) {
  const r = { ...LEEGBEELD }, o = b && typeof b === 'object' ? b : {}, uit = (v, keuzes) => Array.isArray(o[v]) ? [...new Set(o[v])].filter(i => typeof i === 'string' && Object.hasOwn(keuzes, i)) : [];
  Object.assign(r, { waar: uit('waar', SITUATIES), vooraf: uit('vooraf', VOORAF), erna: uit('erna', ERNA), betekenis: uit('betekenis', betekenissen(niveau)), lukt: uit('lukt', LUKT), nodig: uit('nodig', NODIG), hoevaak: Object.hasOwn(HOEVAAK, o.hoevaak) ? o.hoevaak : '' });
  for (const v of ['sterk', 'stem', 'doel']) if (typeof o[v] === 'string') r[v] = o[v];
  if (o.geprobeerd && typeof o.geprobeerd === 'object') r.geprobeerd = Object.fromEntries(Object.entries(o.geprobeerd).filter(([k, v]) => Object.hasOwn(PROBEER, k) && Object.hasOwn(RESULTAAT, v)));
  return r;
}
/* De vakjes, in vaste volgorde. kern: zonder deze blijft het advies algemeen. */
const VAKJES = [['waar', 'waar het gebeurt', 1], ['vooraf', 'wat eraan voorafgaat', 1], ['hoevaak', 'hoe vaak'], ['erna', 'wat er daarna gebeurt'], ['betekenis', 'wat erachter zit', 1], ['lukt', 'wanneer het wél lukt', 1], ['sterk', 'sterktes en interesses'], ['geprobeerd', 'wat al geprobeerd is'], ['stem', 'wat kind en ouders zeggen'], ['nodig', 'wat jij nodig hebt'], ['doel', 'wat je wil bereiken']];
const ingevuld = v => typeof v === 'string' ? !!v.trim() : Array.isArray(v) ? v.length > 0 : Object.keys(v).length > 0;
const beeldStand = b => ({ klaar: VAKJES.filter(([v]) => ingevuld(b[v])).length, mist: VAKJES.filter(([v, , kern]) => kern && !ingevuld(b[v])).map(([, n]) => n) });
const opsomming = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' en ' + l[l.length - 1];
/* Betekenis die past bij wat vooraf en nadien gebeurt: enkel als voorstel om zelf te bevestigen */
function vermoeden(b, niveau) {
  if (niveau === 'school') return [];
  const VA = { moeilijk: 'moeilijk', wachten: 'begrijpt', wissel: 'spanning begrijpt', drukte: 'druk', neen: 'krijgen', vraag: 'begrijpt weg', leeg: 'zien beweeg', lijf: 'lijf', anderen: 'spanning' }, tel = {};
  b.vooraf.forEach(v => lijst(VA[v] || '').forEach(f => tel[f] = (tel[f] || 0) + 1)); b.erna.forEach(e => lijst(ERNA[e][1]).forEach(f => tel[f] = (tel[f] || 0) + 1));
  return Object.keys(tel).filter(f => !b.betekenis.includes(f)).sort((x, y) => tel[y] - tel[x]).slice(0, 2);
}
/* Hoeveel telt het beeld mee voor interventie id? Minder dan wat bij een observatie herkend is, meer dan het type. */
function beeldPunten(id, b) {
  if (!b) return 0;
  const bij = (l, bron, plek, n) => l.filter(k => lijst(plek === undefined ? bron[k].ids : bron[k][plek]).includes(id)).length * n;
  const bet = b.betekenis.filter(k => BETEKENIS[k] || OORZAAK[k]).filter(k => lijst((BETEKENIS[k] || OORZAAK[k]).ids).includes(id)).length * 5;
  const uitslag = Object.entries(b.geprobeerd).reduce((s, [k, r]) => s + (lijst(PROBEER[k][2]).includes(id) ? { ja: 3, beetje: 0, weet: 0, nee: -9 }[r] : 0), 0);
  return bet + bij(b.vooraf, VOORAF, 2, 3) + bij(b.lukt, LUKT, 2, 2) + uitslag;
}
const redenen = (id, b) => [...b.betekenis.filter(k => lijst((BETEKENIS[k] || OORZAAK[k]).ids).includes(id)).map(k => klein((BETEKENIS[k] || OORZAAK[k]).zeg)), ...b.vooraf.filter(k => lijst(VOORAF[k][2]).includes(id)).map(k => klein(VOORAF[k][0]))].slice(0, 3);

/* Het beeld in zinnen, voor scherm, traject en MDO */
function beeldTekst(b, niveau) {
  const wie = { kind: 'Dit kind heeft nodig', klas: 'Deze klas heeft nodig', school: 'Dit team heeft nodig' }[niveau], B = betekenissen(niveau), uit = {};
  const wanneer = [b.hoevaak && HOEVAAK[b.hoevaak], b.waar.length && opsomming(b.waar.map(w => klein(SITUATIES[w])))].filter(Boolean).join(', ');
  uit.zien = [wanneer && zin(wanneer), b.vooraf.length && 'Vooraf: ' + opsomming(b.vooraf.map(v => klein(VOORAF[v][0]))) + '.', b.erna.length && 'Daarna: ' + opsomming(b.erna.map(v => klein(ERNA[v][0]))) + '.'].filter(Boolean);
  uit.dus = b.betekenis.map(k => B[k].dus);
  uit.nodig = b.betekenis.length ? [`${wie}: ${opsomming(b.betekenis.map(k => B[k].nodig))}.`] : [];
  uit.sterk = [b.lukt.length && 'Het lukt: ' + opsomming(b.lukt.map(k => klein(LUKT[k][0]))) + '.', b.sterk.trim() && 'Sterktes en interesses: ' + punt(b.sterk)].filter(Boolean);
  uit.doe = [...b.vooraf.map(k => ['Vooraf', VOORAF[k][1]]), ...b.betekenis.map(k => ['Op het moment zelf', B[k].doe]), ...b.lukt.map(k => ['Bouw op wat lukt', LUKT[k][1]])];
  uit.anders = Object.entries(b.geprobeerd).map(([k, r]) => [`${PROBEER[k][0]}: ${RESULTAAT[r].toLowerCase()}`, r === 'ja' ? 'Hou dit aan en bouw erop verder.' : PROBEER[k][1]]);
  uit.steun = b.nodig.map(k => [NODIG[k][0], NODIG[k][1]]);
  return uit;
}
/* Regels voor MDO en export: wat ingevuld is, zonder de tips */
const beeldRegels = (b, niveau) => { const t = beeldTekst(b, niveau); return [...t.zien, ...t.dus.map(d => 'Vermoeden: ' + d), ...t.nodig, ...t.sterk, ...t.anders.map(([k]) => 'Geprobeerd: ' + k + '.'), b.stem.trim() && 'Kind en ouders: ' + punt(b.stem), b.nodig.length && 'Ondersteuningsvraag: ' + opsomming(t.steun.map(([k]) => klein(k))) + '.'].filter(Boolean); };

/* Vragen om samen te bespreken als er geen uitgewerkte situatie past */
const VRAGEN = Object.fromEntries(`
ta|Hoe toont het kind nu wat het bedoelt?|Begrijpt het je zonder gebaar of beeld?|In welke taal en met wie spreekt het vlot?
le|Leest het kind elke dag, en hoelang echt?|Lukt het vlotter met een bekende tekst?|Gaat het mis bij de letters, het tempo of het begrijpen?
sp|Welke fout komt het vaakst terug?|Kan het kind het mondeling wel?|Is het doel van deze taak spelling of inhoud?
re|Met welk materiaal lukt dezelfde som wel?|Kan het kind uitleggen wat het doet?|Welke stap van daarvoor zit nog niet vast?
aa|Na hoeveel minuten zakt de aandacht weg?|Bij welke taak blijft ze wel?|Wat ziet en hoort het kind vanaf zijn plaats?
ef|Weet het kind wat de eerste stap is?|Welke stap doet nu altijd een volwassene?|Wat kan je zichtbaar maken in plaats van herhalen?
wh|Wat denkt het kind over wat het zelf kan?|Is de taak te moeilijk, te gemakkelijk of zonder nut?|Wanneer zag je het laatst echt opgaan in iets?
em|Welke tekenen zie je net vóór het misgaat?|Bij wie zoekt het kind steun?|Is er thuis of op school iets veranderd?
so|Met wie gaat het wel goed?|Ontbreekt de vaardigheid, of de kans om te oefenen?|Wat vertellen andere kinderen erover?
ge|Wat levert het gedrag op?|Welk gedrag wil je in de plaats zien?|Reageert iedereen op dezelfde manier?
pr|Welke prikkel is het: geluid, licht, aanraking of beweging?|Zoekt het kind prikkels op, of vermijdt het ze?|Op welk uur van de dag is het het ergst?
fm|Heeft het kind pijn of een moe gevoel in de hand?|Zitten stoel, tafel en blad goed?|Telt hier het schrijven of de inhoud?
mo|Lukt de beweging traag en met voorbeeld wel?|Doet het kind graag mee, of vermijdt het bewegen?|Is er iets veranderd in kracht of evenwicht?
ze|Welke stap lukt al alleen?|Doen thuis en school het op dezelfde manier?|Is er genoeg tijd en plaats om te oefenen?
`.trim().split('\n').map(r => { const [d, ...v] = r.split('|'); return [d, v]; }));
const vragenBij = tags => { const ds = [...new Set(tags.map(t => TAG[t].domein))], uit = []; for (let n = 0; n < 3; n++) for (const d of ds) if (uit.length < 3) uit.push(VRAGEN[d][n]); return uit; };

/* Uitgewerkt voorstel in vier fasen: van een herkende situatie, of opgebouwd uit wat ingevuld is */
function uitwerking({ niveau, tags, x, herkend, tekst, beeld, eerste }) {
  const s = vindSituaties(niveau, tags, tekst, x, beeld.waar)[0];
  if (s) return { s, stappen: s.stappen };
  const m = materiaalVoor(tags, x)[0], st = eersteStappen(niveau, tags, herkend)[0], i = INT[eerste], B = betekenissen(niveau), b0 = beeld.betekenis[0];
  const doen = st?.doe || (b0 && B[b0].doe) || i.stappen[0];
  return { stappen: [`Kies één moment waarop het vaak misloopt${beeld.waar.length ? ` (${klein(SITUATIES[beeld.waar[0]])})` : ''}. ${m ? `Zet klaar: ${klein(m.naam)}. ${m.maak}` : ''}`.trim(), doen,
    beeld.vooraf.length && VOORAF[beeld.vooraf[0]][1] !== doen ? `${VOORAF[beeld.vooraf[0]][1]} Doe elke dag hetzelfde en noteer kort of het lukte.` : `${i.stappen.find(t => t !== doen)} Doe elke dag hetzelfde en noteer kort of het lukte.`,
    beeld.doel.trim() ? `Vergelijk met je doel: ${punt(beeld.doel)} Lukt het vaker, laat dan één stuk hulp weg.` : 'Vergelijk met de eerste dag. Lukt het vaker, laat dan één stuk hulp weg. Zo niet, verander één ding.'] };
}
