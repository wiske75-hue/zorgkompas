/* ---------- Leerjaar of graad: enkel in het gewoon onderwijs, altijd optioneel ---------- */
const LEERJAREN = {
  g1: { naam: 'Eerste graad', van: 1, tot: 2 }, 1: { naam: 'Eerste leerjaar', van: 1, tot: 1 }, 2: { naam: 'Tweede leerjaar', van: 2, tot: 2 },
  g2: { naam: 'Tweede graad', van: 3, tot: 4 }, 3: { naam: 'Derde leerjaar', van: 3, tot: 3 }, 4: { naam: 'Vierde leerjaar', van: 4, tot: 4 },
  g3: { naam: 'Derde graad', van: 5, tot: 6 }, 5: { naam: 'Vijfde leerjaar', van: 5, tot: 5 }, 6: { naam: 'Zesde leerjaar', van: 6, tot: 6 },
};
const LJGROEP = [['Eerste graad', ['g1', '1', '2']], ['Tweede graad', ['g2', '3', '4']], ['Derde graad', ['g3', '5', '6']]];
const ljNaam = lj => LEERJAREN[lj].naam.toLowerCase();
/* "het derde leerjaar" of "de tweede graad"; bij een type gewoon de naam van het type */
const maatNaam = x => { const { lj } = doelgroep(x); return lj ? (lj[0] === 'g' ? 'de ' : 'het ') + ljNaam(lj) : typeNaam(x); };

/* In welke leerjaren een aanpak of materiaal meestal past (inschatting). Wat hier niet staat, past overal. */
const bereik = t => Object.fromEntries(t.split(' ').map(r => { const [id, b] = r.split(':'); return [id, b.split('-').map(Number)]; }));
const LJAANPAK = bereik('k-klankteken:1-4 k-herhaaldlezen:2-6 k-leesstrategie:3-6 k-spelling:2-6 k-schrijfplan:3-6 k-vraagstuk:2-6 k-zelfcontrole:3-6 k-denkkaart:2-6 k-minderschrijven:2-6 k-voorleessoftware:2-6 k-alsdan:2-6 k-maatje:1-4 k-handschrift:1-4 k-plek:1-4 c-duolezen:2-6 c-schrijfles:2-6 c-werkplan:2-6 c-ophalen:2-6 c-omstanders:3-6 c-plek:1-4 c-schrijfmoment:1-4 c-zelfredzaam:1-3 c-stillezen:2-6 c-oploswegen:2-6 c-getallenlijn:4-6');
const LJMATERIAAL = bereik('klankkaart:1-3 voelletters:1-2 rekenrek:1-3 tienveld:1-2 blokken:1-4 praatplaat:1-3 klei:1-3 stippen:1-3 voeten:1-3 zitmat:1-3 speelkaart:1-4 potloodgreep:1-4 sluitbord:1-3 regelkaart:2-6 schrijfschema:2-6 tafelkaart:2-6 strookmodel:2-6 ruitjes:2-6 rolkaart:2-6 planner:3-6 toetsenbord:3-6');
const buitenBereik = (lijst, id, x) => { const { lj } = doelgroep(x), b = lijst[id], l = LEERJAREN[lj]; return !!(l && b && (l.tot < b[0] || l.van > b[1])); };
const RANG = ['', 'eerste', 'tweede', 'derde', 'vierde', 'vijfde', 'zesde'];
const ljNoot = (id, x) => buitenBereik(LJAANPAK, id, x) ? `Deze aanpak past meestal beter van het ${RANG[LJAANPAK[id][0]]} tot het ${RANG[LJAANPAK[id][1]]} leerjaar. Kijk goed of ze hier aansluit.` : '';

/* Wat telt er extra in deze graad of dit leerjaar? */
const LJTEMPO = [
  ['Kort en samen', 'Geef één opdracht tegelijk en doe ze voor. Wissel vaak tussen luisteren, doen en bewegen.'],
  ['Stap voor stap zelf', 'Doe het samen voor en laat het dan alleen proberen. Een kaart met de stappen vervangt jouw herhaling.'],
  ['Mee laten beslissen', 'Kies samen het doel en de hulp. Spreek af hoe de hulp onopvallend blijft in de klas.'],
];
const LJLET = {
  1: 'Leren lezen, schrijven en stilzitten is nieuw. Vraag aan de kleuterschool wat daar hielp.',
  2: 'Verschillen in lezen en rekenen worden zichtbaar. Wacht niet af als oefenen in de klas te weinig oplevert.',
  3: 'Teksten worden langer en er komt meer zelfstandig werk. Kijk of lezen of rekenen andere vakken begint te hinderen.',
  4: 'Tempo en zelfstandigheid wegen zwaarder. Kijk of moeite met de basis verborgen blijft achter hard werken.',
  5: 'Er komt meer planning en studeren bij. Leer hoe je leert, ook aan wie het tot nu vanzelf deed.',
  6: 'De overstap naar het secundair komt eraan. Leg vast welke hulp werkt en geef dat door, in overleg met het kind en de ouders.',
};
const ljTips = lj => { const l = LEERJAREN[lj]; return [LJTEMPO[(l.tot + 1 >> 1) - 1], ...(LJLET[lj] ? [[l.naam, LJLET[lj]]] : [])]; };

/* observatie | eerste graad | tweede graad | derde graad */
const LJTIPS = Object.fromEntries(`
ta1|Leer nieuwe woorden met een voorwerp, een prent of een beweging, en gebruik ze dezelfde dag in een spel.|Maak per thema een woordenweb en laat elk woord in een eigen zin gebruiken.|Leer woorddelen zoals “ver-” en “-heid” en schooltaalwoorden uit de toetsen.
ta2|Zeg één zin, doe het voor en laat het meteen nadoen.|Zet drie kernwoorden op het bord en laat de opdracht in eigen woorden navertellen.|Geef de uitleg ook op papier en laat aanduiden wat nog niet duidelijk is.
ta3|Herhaal het woord zelf juist, zonder het te laten nazeggen. Rijm en klankspel horen bij de dag.|Spreek een rustig teken af voor “zeg het nog eens” en oefen moeilijke woorden vooraf.|Laat een spreekbeurt vooraf opnemen of in een klein groepje brengen.
ta4|Geef de zin aangevuld terug: “Ja, de hond is weggelopen.”|Geef een begin van een zin en verbindwoorden zoals “omdat” en “daarna”.|Oefen langere zinnen met “hoewel” en “waardoor”, eerst mondeling en dan op papier.
ta5|Geef de eerste klank of laat het aanwijzen op een prent.|Vraag waar het bij hoort, waar het voor dient en hoe het eruitziet.|Laat een eigen begrippenlijst maken en geef die mee bij een spreekopdracht.
ta6|Speel en zing veel, met vaste zinnetjes die elke dag terugkomen.|Laat eerst in de thuistaal denken of overleggen en geef daarna zinnen in het Nederlands mee.|Geef vakteksten vooraf mee met een woordenlijst en laat vertaling als hulp toe.
ta7|Begin met wijzen of knikken in een spelletje met één vertrouwd kind.|Laat antwoorden op een wisbordje of via een opname van thuis.|Spreek samen af hoe een beurt mag verlopen: schriftelijk, per twee of vooraf ingesproken.
ta8|Leg drie prenten op volgorde en vertel bij elke prent één zin.|Gebruik vijf vakjes: wie, waar, wat gebeurt er, hoe loopt het af, wat vond je ervan.|Laat eerst een tijdlijn met kernwoorden maken en dan pas vertellen.
ta9|Hang prenten op van wat vaak nodig is: toilet, drinken, hulp, pijn.|Maak samen een kaartje met eigen zinnen en woorden voor in de les en op de speelplaats.|Kies samen een manier die bij de leeftijd past, bijvoorbeeld typen of een tablet.
le1|Oefen elke dag kort met bekende letters en woorden die al bijna lukken.|Lees dezelfde korte tekst drie of vier keer hardop, met iemand die meeleest.|Kies teksten over eigen interesses en geef voorleessoftware bij lange vakteksten.
le2|Oefen één klankpaar tegelijk met een vast gebaar of beeld.|Laat moeilijke lettergroepen in woorden zoeken, kleuren en daarna lezen.|Ga na welke klanken nog fout lopen en oefen die kort, met woorden die niet kinderachtig zijn.
le6|Dek de prent af en laat elke letter met de vinger volgen.|Laat het woord in stukken verdelen en vraag of het in de zin past.|Laat bij lange woorden eerst het bekende stuk zoeken en dan pas het geheel lezen.
le3|Lees voor en praat bij elke bladzijde over wat er gebeurt.|Stop na elke alinea met één vraag: wat weet je nu?|Laat eerst titels en tussenkoppen bekijken en voorspellen waarover de tekst gaat.
le7|Vraag na het voorlezen: over wie ging het en wat gebeurde er?|Laat per alinea één kernwoord in de kantlijn schrijven.|Laat van de kernwoorden een schema maken en dat gebruiken om te studeren.
le5|Lees om beurten een zin en stop zolang het nog leuk is.|Laat strips, weetjes en luisterboeken meetellen als lezen.|Vraag wat het zo lastig maakt en laat zelf een boek en een rustige leesplek kiezen.
le4|Laat elk woord eerst in klanken hakken en daarna pas opschrijven.|Oefen tien woorden per week volgens kijken, bedekken, schrijven, nakijken.|Zoek de drie fouten die het vaakst terugkomen en oefen enkel die.
sp1|Gebruik één regel tegelijk, met een beeld op de bank.|Leg de regelkaart ernaast en laat bij elk moeilijk woord de regel zeggen.|Oefen werkwoorden met een vast stappenplan in eigen teksten, niet enkel in losse zinnen.
sp2|Laat eerst tekenen en vertellen, en schrijf dan samen één of twee zinnen.|Geef een schema met begin, midden en slot en per vak een voorbeeldzin.|Laat eerst een plan met alinea’s maken en bespreek dat voor het schrijven begint.
sp3|Schrijf zelf op wat verteld wordt en laat één woord of zin overschrijven.|Vraag drie goede zinnen in plaats van een hele bladzijde.|Laat typen of inspreken als het om de inhoud gaat.
sp4|Laat één ding nakijken, zoals de hoofdletter en het punt.|Geef een nakijkkaart met drie vragen en kijk telkens één vraag per keer na.|Laat een dag later nakijken, of laat de computer de tekst voorlezen.
re4|Laat hoeveelheden leggen, vergelijken en in tien en losse verdelen.|Laat getallen tot 1000 of meer op een getallenlijn plaatsen en eerst schatten.|Verbind breuken, kommagetallen en procenten met één tekening.
re1|Leer splitsen met vingerbeelden en een rekenrek in plaats van één voor één tellen.|Oefen de brug over tien opnieuw met materiaal, los van het cijferen.|Zoek welke splitsingen nog ontbreken en oefen die discreet, enkele minuten per dag.
re2|Oefen splitsingen tot tien tot ze vlot gaan, met kaartjes en dobbelstenen.|Oefen vijf tafelsommen per keer en gebruik “dubbel” en “één keer minder” als hulp.|Laat een tafelkaart toe bij breuken en cijferen, en herhaal de tafels apart.
re5|Laat bij elke som eerst tonen met materiaal wat er gebeurt.|Gebruik ruitjespapier en een kaart met de stappen, en laat eerst schatten.|Laat zoeken in welke stap het misloopt en laat narekenen met een rekenmachine.
re3|Speel het verhaaltje na met voorwerpen of teken het.|Laat aanduiden wat gevraagd wordt en maak er een tekening met stroken bij.|Verdeel het vraagstuk in deelvragen en laat controleren of het antwoord kan kloppen.
re6|Gebruik het echte dagverloop: hele uren, betalen met munten, meten met stappen.|Laat een klok, geld en een lintmeter echt gebruiken, elke dag één kleine opdracht.|Werk met echte situaties: een busuur, een recept, een plattegrond op schaal.
re7|Doe woorden zoals “meer”, “minder” en “samen” voor met blokjes.|Maak een muur met rekenwoorden, telkens met een teken en een tekening.|Laat bij elke rekenterm een eigen voorbeeld noteren in een rekenschrift.
re8|Reken in spelletjes, zonder tijd en zonder punten.|Haal de tijdsdruk weg en begin met twee sommen die zeker lukken.|Bespreek samen wat spanning geeft en spreek af hoe een toets rustiger kan.
ef1|Geef één stap, met een prent, en pas daarna de volgende.|Leg een stappenkaart op de bank en laat elke stap afvinken.|Laat de stappen zelf noteren en kijk even mee of ze volledig zijn.
ef2|Begin de eerste oefening samen.|Spreek een vast startsignaal af en vraag na twee minuten wat al klaar is.|Laat zelf de eerste kleine stap kiezen en opschrijven met een beginuur.
ef4|Geef elk ding een plek met een foto en ruim samen op aan het einde van de dag.|Plan elke week vijf minuten bankopruim met een kaart met drie punten.|Laat zelf een systeem kiezen met kleuren per vak en kijk op vrijdag samen de boekentas na.
ef6|Maak tijd zichtbaar met een zandloper of kleurenwekker.|Laat vooraf raden hoelang iets duurt en kijk dat daarna na.|Laat een grotere taak over de week verdelen in een agenda.
ef7|Toon twee manieren naast elkaar en laat één kiezen.|Vraag na een oplossing: kan het ook anders? Beloon het proberen.|Laat vooraf twee plannen maken, zodat er een tweede klaarligt als het eerste vastloopt.
ef8|Geef een taak die zeker lukt en kom terug op een moment dat je vooraf toont.|Gebruik een kaart: kijk nog eens, vraag het je buur, vraag het de leerkracht.|Laat zelf de volgorde van de taken plannen en bespreek op het einde hoe dat ging.
ef3|Zet het kind dicht bij jou en leg enkel klaar wat nodig is.|Spreek een teken af om terug te keren naar de taak en verdeel het werk in stukken.|Laat zelf uitzoeken welke plek en welke hulp het best werken.
aa1|Noem de naam en raak de bank aan voor je iets uitlegt.|Vraag kort: waar ben je nu in de taak?|Laat tijdens de uitleg kernwoorden noteren, zodat de handen mee luisteren.
aa2|Maak de taak korter en laat een klaar-bakje vullen.|Verdeel het blad in drie stukken en kijk na elk stuk even mee.|Spreek af wat eerst af moet zijn en laat afvinken in de planning.
aa3|Vraag om één oefening mooi te maken in plaats van een volle bladzijde.|Laat pas indienen na een korte nakijkkaart.|Laat eerst zelf een inschatting geven: hoeveel denk je juist te hebben?
ef5|Oefen “stop, kijk, doe” als een spel.|Spreek af om eerst een vinger op te steken of het idee op een briefje te zetten.|Zoek samen in welke situaties het gebeurt en maak een als-dan-plan.
aa4|Hou je uitleg heel kort en laat tussendoor iets doen of bewegen.|Stel om de paar minuten een vraag die iedereen op een wisbordje beantwoordt.|Geef vooraf drie luistervragen of een schema om aan te vullen.
wh1|Laat zien wat al gelukt is en doe de volgende stap samen.|Geef keuze tussen twee oefeningen en benoem wat goed werd aangepakt.|Bespreek een fout als informatie: wat probeer je de volgende keer?
wh2|Vertrek van een voorwerp, een verhaal of een spel.|Laat kiezen uit twee thema’s of manieren om iets te tonen.|Laat een eigen vraag of project binnen de leerstof uitwerken.
wh3|Hou de taak heel kort en geef ze altijd op dezelfde dag mee.|Laat het begin van de taak in de klas maken en noteer samen in de agenda.|Leer over meerdere dagen plannen en zorg voor een plek op school om te werken.
wh4|Kijk of de taak te moeilijk, te makkelijk of te lang is, en vraag het aan de ouders.|Vergelijk wat mondeling lukt met wat op papier komt.|Praat onder vier ogen over wat remt, zonder te vergelijken met anderen.
wh5|Leg een open opdracht klaar, zoals bouwen, ontwerpen of een eigen boekje maken.|Schrap wat al gekend is en geef in de plaats één moeilijkere opdracht.|Geef een langere opdracht met eigen onderzoek en bespreek die elke week.
so2|Benoem het gevoel en ga samen naar een vaste rustige plek.|Gebruik een thermometer en spreek af wat helpt bij oranje.|Laat zelf de eerste signalen beschrijven en een plan kiezen dat niet opvalt.
so3|Maak zelf eens een foutje en toon hoe je het herstelt.|Laat eerst in potlood of op een wisbordje proberen.|Bespreek welke gedachte in de weg zit en geef feedback op de aanpak, niet op het cijfer.
em1|Geef een zorgenpopje of zorgendoosje en een vast moment om erover te praten.|Laat zorgen opschrijven of tekenen en kies er één om samen aan te pakken.|Deel een zorg op in “daar kan ik iets aan doen” en “dat kan ik loslaten”.
em2|Zoek elke dag een kort moment samen, bij een spel of een tekening.|Nodig uit voor een klein klusje met een ander kind en vraag rustig hoe het gaat.|Bied een vast gesprek aan met een zelfgekozen volwassene en laat weten waar het nog terechtkan.
em3|Laat op een lichaamstekening aanwijzen waar en wanneer het pijn doet.|Hou samen bij op welke dag en bij welke les het gebeurt.|Vraag of spanning, slaap of vriendschappen meespelen en betrek de ouders.
em4|Benoem elke dag één ding dat het kind zelf deed.|Laat een map met geslaagd werk bijhouden en er elke week iets aan toevoegen.|Geef een echte verantwoordelijkheid, zoals helpen bij jongere kinderen.
em5|Spreek met de ouder een kort, vast afscheid af en geef meteen een taakje.|Laat een vertrouwd gezicht wachten en overloop samen de dag.|Maak samen met het kind een plan met kleine stappen en vraag wat school zwaar maakt.
so1|Toon spelregels in het echt en laat een volwassene het spel mee starten.|Oefen een kort stappenplan: stop, zeg wat je wil, zoek een oplossing.|Laat beide kanten hun verhaal doen en samen een afspraak opschrijven.
so4|Geef een speelmaatje en een spel dat je met twee speelt.|Zoek een kind met dezelfde interesse en geef samen een taakje.|Maak een clubje rond een interesse en vraag discreet welk contact gewenst is.
so6|Speel het voorval na met popjes en benoem wat elk voelde.|Teken het voorval als een strip met denkwolkjes.|Bespreek grapjes, ironie en berichten op een scherm aan de hand van voorbeelden.
so7|Benoem duidelijk wat niet mag en blijf in de buurt op de speelplaats.|Werk met een steungroepje en leer de klas wat je doet als je het ziet.|Vraag ook naar wat online gebeurt en spreek af bij wie het veilig te melden is.
so8|Werk per twee met één doel en elk een eigen stuk materiaal.|Geef elk een rol en laat na afloop zeggen wat goed ging.|Laat het groepje zelf taken verdelen en beoordeel ook de samenwerking.
so9|Oefen “vraag eerst” bij knuffelen en iets lenen.|Leer met cirkels wat bij familie, vrienden en onbekenden past.|Bespreek privacy, lichaam en foto’s delen, rustig en zonder iemand te noemen.
so5|Toon met een prent wat je wél verwacht en benoem het meteen als het lukt.|Spreek een stil teken af en geef een nuttige taak op moeilijke momenten.|Bespreek het na de les onder vier ogen en zoek samen een andere manier.
ge1|Oefen elke afspraak zoals een les: voordoen, nadoen, herhalen.|Beperk het tot drie afspraken en overloop ze voor een moeilijk moment.|Laat de klas mee afspraken maken en bespreek waarom ze er zijn.
ge2|Geef twee keuzes die allebei goed zijn.|Zeg het één keer rustig, geef tijd en loop even weg.|Vermijd discussie voor de groep en kom er later alleen op terug.
ge3|Hou iedereen veilig, zeg kort “stop, ik help je” en blijf dichtbij.|Leer een vaste zin en een plek voor het oploopt, en oefen dat op een rustig moment.|Maak samen een veiligheidsplan met vroege signalen, en bespreek nadien hoe het hersteld wordt.
ge4|Geef een prent om pauze te vragen en ga de eerste keren mee.|Spreek één plek en een duur af, met een kaart op de bank.|Laat zelf een veilige plek kiezen en afspreken wie verwittigd wordt.
ge5|Leg stevig materiaal klaar en herstel samen wat kapot is.|Spreek een teken af voor frustratie en laat het herstel mee uitvoeren.|Zoek wat eraan voorafging en spreek een herstel af dat in verhouding is.
ge6|Geef een plek die je kan zien of voelen, zoals een stip of een matje.|Geef twee vaste plaatsen waartussen mag gewisseld worden.|Spreek af wanneer rondlopen mag en geef er een reden voor, zoals materiaal halen.
ge7|Geef iets in de handen en toon met een prent wie aan de beurt is.|Maak de wachttijd zichtbaar en geef een taak tijdens het aanschuiven.|Laat het wachten zelf invullen en kies samen een plaats in de rij.
pr1|Waarschuw voor lawaai en maak een rustig hoekje met een kussen.|Leg een koptelefoon klaar die iedereen mag gebruiken.|Laat zelf kiezen tussen een koptelefoon en een rustige werkplek, zonder dat het opvalt.
pr2|Bouw elk halfuur een korte beweging in, zoals springen of dragen.|Geef nuttige beweegtaken en laat soms staand werken.|Spreek beweegmomenten af die het kind zelf neemt, zoals een boodschap doen.
pr3|Laat eerst of als laatste de gang in gaan, aan de hand van een vertrouwd iemand.|Overloop vooraf het drukke moment en spreek een rustplek af.|Maak samen een plan voor de refter, uitstappen en feestjes, met een uitweg.
pr6|Vraag aan de ouders welke stoffen en geuren lastig zijn en dwing niets.|Laat handschoenen of ander gereedschap toe bij verf en klei.|Bespreek discreet wat hinder geeft in de turnles en de kleedkamer.
pr7|Plan vaste momenten voor toilet, drinken en jas.|Gebruik een kaart met de vragen: honger, dorst, warm, toilet?|Laat een eigen herinnering kiezen, zoals een kaartje in de pennenzak.
pr4|Zing of speel telkens hetzelfde signaal en toon met een prent wat volgt.|Hang het dagschema op en zeg een verandering vooraf, met de reden.|Zet veranderingen in de agenda en bereid de overstap naar een nieuwe klas of school tijdig voor.
pr5|Blijf rustig in de buurt en vraag niets tot het lichaam ontspant.|Spreek een teken af voor “ik heb even tijd nodig”.|Laat achteraf opschrijven wat er gebeurde en wat de volgende keer helpt.
pr8|Laat het toe als het niemand pijn doet en kijk wanneer het vaker gebeurt.|Bied een stille beweging aan, zoals een friemel, zonder te verbieden.|Vraag wat het oplevert en leg het aan de klas uit als het kind dat zelf wil.
pr9|Geef veilig kauwmateriaal en haal kleine voorwerpen weg.|Bied een kauwdop op het potlood of een stevig tussendoortje aan.|Kies iets onopvallends, zoals een kauwarmband of een drinkbus met rietje.
mo1|Oefen de beweging van één letter groot en daarna klein.|Kies drie letters die het meest hinderen en oefen die enkele minuten per dag.|Laat typen bij langere teksten en hou schrijven voor korte notities.
mo2|Wissel schrijven af met kleuren, kneden en vertellen.|Laat minder overschrijven en geef invulbladen.|Geef notities op papier mee en laat typen of inspreken toe.
mo3|Oefen met stevig papier, een veerschaar en grote knopen.|Geef een geodriehoek of lat met greepje en doe het één keer samen voor.|Geef goed gereedschap voor passer en geodriehoek en beoordeel het inzicht, niet de lijn.
fm1|Duid met een groen stipje aan waar het begint.|Gebruik ruitjespapier en laat een regel open tussen oefeningen.|Geef een vast bladmodel met kantlijn en titel, ook op de computer.
fm2|Laat tekenen met krijt, stiften en verf om het verschil te voelen.|Leg een schrift of zachte mat onder het blad en probeer een ander potlood.|Laat verschillende pennen testen en zelf kiezen.
mo4|Zorg dat de voeten de grond raken en laat soms op de buik of staand werken.|Kijk stoel en tafel na en wissel van houding bij elke nieuwe taak.|Kijk na een groeispurt opnieuw of het meubilair past en laat zelf een houding kiezen.
mo5|Oefen één beweging in een spel en zonder publiek.|Geef oefeningen in drie moeilijkheden en laat kiezen.|Laat een eigen doel kiezen en geef ook rollen zoals scheidsrechter of coach.
mo6|Hou looppaden vrij en oefen met kruipen, klimmen en mikken.|Duid looproutes aan en geef meer tijd bij wissels.|Bespreek welke plaatsen lastig zijn en pas de indeling samen aan.
mo7|Bouw rustmomenten in en laat kort en vaak bewegen.|Wissel inspanning af met een zittende taak en spreek een teken voor pauze af.|Laat zelf de inspanning verdelen, ook op uitstap en sportdag.
mo8|Doe het naast het kind voor, niet ertegenover, en beweeg samen.|Verdeel de beweging in twee of drie stukken met een woord bij elk stuk.|Laat een filmpje vertraagd bekijken en daarna één onderdeel oefenen.
ze1|Praat snel en vriendelijk met de ouders: op tijd komen hangt nu vooral van hen af.|Zorg voor een vaste, fijne start van de dag en bel bij de eerste gemiste dag.|Spreek met het kind zelf over de ochtend en zoek samen wat in de weg zit.
ze2|Oefen elke dag dezelfde volgorde met prenten en geef extra tijd.|Laat enkel de moeilijkste stap nog helpen en geef gemakkelijke sluitingen.|Regel het discreet, op een vast moment en met een vaste volwassene.
ze3|Laat een vaste plaats kiezen en geef kleine porties.|Laat iets vroeger beginnen, op een rustige plek met een vertrouwd kind.|Bespreek wat stoort, zoals geur, lawaai of gezelschap, en zoek samen een oplossing.
ze4|Hang de stappen met foto’s op ooghoogte en doe ze samen.|Laat een afvinkkaart gebruiken en help enkel nog bij wat niet lukt.|Laat zelf een lijstje maken en kijk op het einde van de week samen terug.
ze5|Geef een vast maatje en hang herkenbare beelden aan de deuren.|Oefen de vaste routes en overloop ’s morgens het dagschema.|Laat met agenda en plattegrond werken en oefen al voor de nieuwe school.
`.trim().split('\n').map(r => { const [id, ...t] = r.split('|'); return [id, t]; }));
const ljTip = (tag, lj) => LJTIPS[tag][(LEERJAREN[lj].tot + 1 >> 1) - 1];
