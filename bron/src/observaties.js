/* ---------- Observaties: 4 groepen, 14 domeinen ----------
   Een tag-id verandert nooit, want bewaarde trajecten verwijzen ernaar. Verhuizen naar een ander domein mag wel.
   Per tag: [naam, herkenning in vrije tekst] */
const GROEPEN = {
  leren: { naam: 'Taal en rekenen', icoon: 'book-open', d: ['ta', 'le', 'sp', 're'] },
  werken: { naam: 'Aandacht en werkhouding', icoon: 'brain', d: ['aa', 'ef', 'wh'] },
  voelen: { naam: 'Gevoel en gedrag', icoon: 'heart-handshake', d: ['em', 'so', 'ge'] },
  lichaam: { naam: 'Lichaam en zelfredzaamheid', icoon: 'hand', d: ['pr', 'fm', 'mo', 'ze'] },
};
const DOMEINEN = {
  ta: { naam: 'Taal, spraak en communicatie', icoon: 'message-circle', tags: {
    ta1: ['Beperkte woordenschat', /woordenschat|kent (het|de|veel) woord/i],
    ta2: ['Mondelinge uitleg niet begrijpen', /begrijpt (de |mijn )?(uitleg|vraag)|taalbegrip|mondelinge uitleg/i],
    ta3: ['Moeilijk verstaanbaar spreken', /verstaanbaar|niet te verstaan|uitspraak|stottert|spraak/i],
    ta4: ['Korte of foute zinnen maken', /zinsbouw|korte zinnen|foute zinnen|grammatica/i],
    ta5: ['Moeilijk op woorden komen', /niet op (het|een) woord|woordvinding|zoekt naar woorden/i],
    ta6: ['Nederlands nog aan het leren', /anderstalig|thuistaal|andere taal|nederlands (nog )?(leren|niet)|geen nederlands|okan/i],
    ta7: ['Niet of nauwelijks spreken in de klas', /spreekt niet|praat niet|zegt niets|mutisme/i],
    ta8: ['Een verhaal onsamenhangend vertellen', /onsamenhangend|van de hak op de tak|navertellen/i],
    ta9: ['Weinig middelen om iets duidelijk te maken', /non-?verbaal|geen (gesproken )?taal|niet duidelijk maken|communiceert niet|kan niet zeggen/i] } },
  le: { naam: 'Lezen', icoon: 'book-open', tags: {
    le1: ['Traag of haperend lezen', /traag lezen|leest (heel |erg |zeer )?traag|woord voor woord|hakkel|haper|vlot lezen/i],
    le2: ['Letters en klanken verwisselen', /verwissel|letters|klank|spiegelt/i],
    le6: ['Raden naar woorden', /raadt|radend|raden naar/i],
    le3: ['Een tekst niet begrijpen', /begrijpend|begrijpt de tekst|tekstbegrip|wat (er|hij|zij|die) gelezen/i],
    le7: ['De hoofdzaak niet uit een tekst halen', /hoofdzaak|samenvat|belangrijkste uit/i],
    le5: ['Lezen of schrijven vermijden', /vermijdt|hardop lezen|voorlezen|leesmotivatie|wil niet lezen|niet graag lez/i] } },
  sp: { naam: 'Spelling en teksten schrijven', icoon: 'pencil-line', tags: {
    le4: ['Veel spelfouten maken', /spelling|spelfout|dictee|schrijffout/i],
    sp1: ['Spellingregels kennen maar niet toepassen', /regel(s)? (niet )?toepas|kent de regel/i],
    sp2: ['Moeilijk een tekst opbouwen', /tekst opbouw|opstel|geen structuur in (de|een) tekst/i],
    sp3: ['Heel weinig op papier krijgen', /schrijft (heel |zeer )?weinig|leeg blad|op papier/i],
    sp4: ['Eigen fouten niet opmerken', /leest niet na|kijkt niet na|ziet (de |eigen )?fouten niet/i] } },
  re: { naam: 'Rekenen', icoon: 'calculator', tags: {
    re4: ['Weinig inzicht in getallen', /getal|tiental|eenheden|plaatswaarde/i],
    re1: ['Tellend blijven rekenen', /vingers|tellend|telt nog/i],
    re2: ['Tafels en splitsingen niet geautomatiseerd', /tafel(s|tjes) (van|niet|leren)|maaltafel|splitsing|automatis/i],
    re5: ['Fouten bij cijferen en lange bewerkingen', /cijferen|bewerking|rekenfout|tussenstap/i],
    re3: ['Vastlopen op vraagstukken', /vraagstuk/i],
    re6: ['Moeite met klok, geld of meten', /kloklezen|de klok|geld|meten|maateenhe/i],
    re7: ['Rekentaal niet begrijpen', /rekentaal|(begrijpt|verwart|woorden als).{0,30}(meer|minder)( dan)?/i],
    re8: ['Gespannen of blokkeren bij rekenen', /rekenangst|bang voor rekenen|blokkeert bij (het )?reken/i] } },
  aa: { naam: 'Aandacht en impulsbeheersing', icoon: 'focus', tags: {
    ef3: ['Snel afgeleid zijn', /afgeleid|concentr|aandacht/i],
    aa1: ['Wegdromen', /droomt|dromerig|afwezige blik|staart/i],
    aa2: ['Taken niet afwerken', /niet af(gewerkt)?\b|werkt niet af|halverwege/i],
    aa3: ['Te snel en slordig werken', /slordig|te snel|raffelt/i],
    ef5: ['Impulsief reageren', /impulsie|roept .{0,25}(antwoord|door)|door de klas roep|flapt|wacht niet|beurt/i],
    aa4: ['Aandacht verslapt bij langere uitleg', /lange uitleg|verslapt|haakt af/i] } },
  ef: { naam: 'Onthouden, plannen en organiseren', icoon: 'brain', tags: {
    ef1: ['Instructies met meerdere stappen vergeten', /vergeet|instructie|opdracht(en)? niet onth|wat (hij|zij|ze|die) moet doen/i],
    ef2: ['Moeilijk op gang komen', /op gang|begint .{0,15}niet|starten|uitstel|treuzel/i],
    ef4: ['Materiaal kwijt of rommelige bank', /rommel|kwijt|boekentas|pennenzak/i],
    ef6: ['Tijd slecht inschatten', /tijd inschat|tijdsbesef|komt tijd tekort/i],
    ef7: ['Vasthouden aan één aanpak', /schakel|flexib|zelfde manier|houdt vast aan/i],
    ef8: ['Niet zelfstandig kunnen werken', /zelfstandig|vraagt (telkens|voortdurend|altijd) (hulp|bevestiging)/i] } },
  wh: { naam: 'Motivatie en uitdaging', icoon: 'mountain', tags: {
    wh1: ['Snel opgeven', /geeft (snel |vlug )?op|opgeven|doorzet/i],
    wh2: ['Weinig interesse of betrokkenheid', /geen interesse|niet betrokken|geen zin|lusteloos|ongemotiveerd/i],
    wh3: ['Huistaken niet in orde', /huiswerk|huistaak|huistaken/i],
    wh4: ['Presteren onder de mogelijkheden', /onderprest|kan meer|onder (zijn|haar|hun) niveau/i],
    wh5: ['Snel klaar en verveeld', /verveel|(snel|eerste?) klaar|hoogbegaafd|cognitief sterk/i] } },
  em: { naam: 'Emoties en welbevinden', icoon: 'smile', tags: {
    so2: ['Snel boos of overstuur zijn', /boos|woede|overstuur|huilt|tranen|ontploft|gespannen|driftbui|uitbarst/i],
    so3: ['Bang zijn om fouten te maken', /faalangst|blokkeert|onzeker|durft niet|perfectionis|bang om fouten/i],
    em1: ['Veel piekeren of angstig zijn', /pieker|angstig|zorgen maak|bang(?! om fouten| voor rekenen)/i],
    em2: ['Somber of teruggetrokken lijken', /somber|verdrietig|triest|teruggetrokken/i],
    em3: ['Vaak buikpijn of hoofdpijn melden', /buikpijn|hoofdpijn|misselijk/i],
    em4: ['Weinig zelfvertrouwen tonen', /zelfvertrouwen|zelfbeeld|ik kan (dat|het) (toch )?niet/i],
    em5: ['Niet naar school willen', /niet naar school|schoolweiger/i] } },
  so: { naam: 'Omgaan met anderen', icoon: 'heart-handshake', tags: {
    so1: ['Conflicten op de speelplaats', /speelplaats|ruzie|conflict/i],
    so4: ['Weinig contact met andere kinderen', /alleen (op|rond)|speelt alleen|geen vriend|contact|uitgesloten|buitengesloten/i],
    so6: ['Bedoelingen van anderen verkeerd begrijpen', /grapje|bedoeling|letterlijk|misversta/i],
    so7: ['Pesten of gepest worden', /pest|uitgelachen|uitlachen|lach\w* .{0,40}\buit\b/i],
    so8: ['Moeilijk samenwerken of delen', /samenwerk|groepswerk|delen met|wil winnen|verlie(s|z)/i],
    so9: ['Zich weinig bewust zijn van grenzen', /te dicht|grenzen van|raakt anderen aan/i] } },
  ge: { naam: 'Gedrag in de klas', icoon: 'shield-check', tags: {
    so5: ['De les storen', /stoort|storend|clown|luisteren niet|luistert niet/i],
    ge1: ['Afspraken niet volgen', /afspraken niet|regels niet|volgt de regels/i],
    ge2: ['In discussie gaan of weigeren', /discussie|weiger|tegenspr|brutaal/i],
    ge3: ['Slaan, schoppen of dreigen', /slaan|slaat|schopt|dreigt|agress|vecht|bijt/i],
    ge4: ['Weglopen uit de klas', /(loopt|lopen) .{0,20}\bweg\b|(loopt|lopen) .{0,40}(klas|lokaal) uit|weglopen|wegloopt/i],
    ge5: ['Materiaal stukmaken', /maakt .{0,15}stuk|stukmaken|gooit/i],
    ge6: ['Niet op de afgesproken plaats blijven', /(niet|moeilijk|nooit)\b.{0,30}\b(plaats|plek|rij|stoel|kring)\b|\b(plaats|plek|stoel|kring|rij)\b.{0,20}\b(niet|blijven)\b|(blijf|blijven)t? niet (zitten|staan)|niet blijven (zitten|staan)|niet stil ?(zitten|staan)/i],
    ge7: ['Niet kunnen wachten of aanschuiven', /wacht|aanschuiven/i] } },
  pr: { naam: 'Prikkelverwerking', icoon: 'ear', tags: {
    pr1: ['Last hebben van lawaai', /lawaai|geluid|alarm|sirene|handen op (de |zijn |haar )?oren|rumoer/i],
    pr2: ['Voortdurend beweging zoeken', /wiebel|beweeg|beweging|friemel|loopt rond|staat recht/i],
    pr3: ['Overprikkeld raken op drukke momenten', /overprikkel|drukte|druk moment|te veel prikkels/i],
    pr6: ['Gevoelig voor aanraking, kleding of geur', /aanrak|kleding|label|geur|kriebel/i],
    pr7: ['Signalen van het lichaam niet opmerken', /voelt (geen|niet)|honger|dorst|merkt niet dat/i],
    pr4: ['Moeite met overgangen en veranderingen', /overgang|verandering|vervanger|uitstap|brandoefening|na (de|elke) speeltijd|moet stoppen|tablet|dagschema|pictogram|onverwacht|wissel|structuur/i],
    pr5: ['Zich terugtrekken of dichtklappen', /klapt dicht|trekt zich terug|onder de (bank|tafel)|zwijgt/i],
    pr8: ['Bewegingen of geluiden blijven herhalen', /fladder|stereotiep|stimm|wiegt|(blijft|blijven) .{0,20}herhalen|herhaalt (steeds|telkens|bewegingen|geluiden)/i],
    pr9: ['Dingen in de mond steken', /in (de|zijn|haar|hun|z'n) mond|eet (zand|papier|steentjes)|likt|kauwt op/i] } },
  fm: { naam: 'Fijne motoriek en handschrift', icoon: 'hand', tags: {
    mo1: ['Traag of onleesbaar schrijven', /onleesbaar|overschrijven|handschrift|schrijft traag|traag schrijven/i],
    mo2: ['Snel vermoeide schrijfhand', /schrijfhand|pengreep|potloodgreep|kramp|hand.{0,12}moe/i],
    mo3: ['Moeite met knippen, sluitingen of meetlat', /knippen|schaar|veters|rits|knopen|meetlat|passer/i],
    fm1: ['Slordige schikking op het blad', /schikking|buiten de lijn|bladschikking/i],
    fm2: ['Te hard of te zacht drukken', /drukt (te )?hard|te hard|te zacht/i] } },
  mo: { naam: 'Grote motoriek en houding', icoon: 'footprints', tags: {
    mo4: ['Onderuitzakken of onrustig zitten', /zakt|onderuit|zithouding|zit onrustig/i],
    mo5: ['Onhandig bewegen in de turnles', /turnles|onhandig|vangen/i],
    mo6: ['Vaak vallen of botsen', /botst|struikel|valt vaak|evenwicht/i],
    mo7: ['Snel moe bij bewegen', /snel moe|uitgeput|conditie/i],
    mo8: ['Bewegingen moeilijk nadoen', /nadoen|nabootsen|coördinatie/i] } },
  ze: { naam: 'Zelfredzaamheid en aanwezigheid', icoon: 'backpack', tags: {
    ze1: ['Vaak afwezig of te laat', /afwezig|te laat|spijbel/i],
    ze2: ['Hulp nodig bij aankleden of toilet', /aankleden|omkleden|toilet|zindelijk/i],
    ze3: ['Moeite met eten in de refter', /refter|\beet niet|brooddoos|\beten\b/i],
    ze4: ['Dagelijkse routines niet zelf uitvoeren', /routine|zelfredzaam|\bjas\b|schoenen/i],
    ze5: ['De weg of het dagverloop kwijt zijn', /de weg|verdwaalt|welke dag/i] } },
};
const TAG = {}; // tag-id -> { naam, domein, re }
for (const [d, dom] of Object.entries(DOMEINEN)) for (const [id, [naam, re]] of Object.entries(dom.tags)) TAG[id] = { naam, domein: d, re };
const groepVan = d => Object.keys(GROEPEN).find(g => GROEPEN[g].d.includes(d));

/* Hoe vaak zie je dit? Lager is beter. */
const VAAK = ['Nooit', 'Zelden', 'Soms', 'Vaak', 'Voortdurend'];
