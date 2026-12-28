/* ---------- Kant-en-klaar materiaal van anderen ----------
   Enkel adressen die in een zoekopdracht van december 2026 stonden. De omschrijving komt uit de zoekresultaten.
   adres | naam | wat het is | voor wie, als dat vermeld stond | observaties | materiaal uit de kast
   k: = KlasCement, downloadbaar; K: = KlasCement, ander; e: = eduki; anders een volledig adres */
const SITES = { k: ['KlasCement', 'https://www.klascement.net/downloadbaar-lesmateriaal/'], K: ['KlasCement', 'https://www.klascement.net/'], e: ['eduki', 'https://eduki.com/nl/material/'] };
const LINKS = `
k:147947/afspraken-in-de-klas-posters/|Afspraken in de klas: posters|Drie posters met pictogrammen: afspraken in de kring, in de gang en in de klas.||ge6 ge1 ge7 so5|afspraakbeeld pictos
k:98682/algemene-klasafspraken/|Algemene klasafspraken|Afspraken als positieve ik-zinnen, met pictogrammen.||ge1 so5 ge2 ef5|afspraakbeeld
k:118585/klasinstructies-visuele-voorstelling/|Klasinstructies: visuele voorstelling|Beelden bij instructies in de klas.||ta2 ef1 ge6 aa4|pictos stappenstrook
k:15130/dagschema-met-digitale-klok-betapictogram-en-beschrijving/|Dagschema met digitale klok, pictogram en beschrijving|Aanpasbaar Word-document met Sclera-pictogrammen, voor kinderen met autisme die kunnen lezen.|Type basisaanbod, 2 en 9|pr4 ze5 ef6 em1|dagschema klok
k:58019/dagschema-pictos/|Dagschema: picto’s|Sclera-pictogrammen voor vakken, weekdagen en klasactiviteiten.|Eerste en tweede leerjaar, type 2|pr4 ze5 ta9 em5|dagschema pictos
k:74361/dagritmekaarten-met-sclera-pictogrammen/|Dagritmekaarten met Sclera-pictogrammen|Kaarten die tonen wat er doorheen de dag komt.|Type 2|pr4 ze5 ef2 ze4|dagschema pictos
k:105480/individueel-en-klassikaal-dagschema/|Individueel en klassikaal dagschema|Een schema voor op de bank met klokjes en pictogrammen, en grotere kaarten voor op het bord.||pr4 ze5 ef6 aa2|dagschema klok
k:114105/daglijn-met-tekst-en-pictogrammen/|Daglijn met tekst en pictogrammen|Speeltijden hebben een andere kleur, zodat de dag duidelijker wordt.||pr4 ef6 ge7|dagschema
K:video/22224/dagschemas-maken-met-picto-selector/|Dagschema’s maken met Picto Selector|Video over het gratis programma Picto Selector.|Voor leerkrachten|pr4 ta9 ze5|pictos dagschema eerstdan
https://www.pictoselector.eu/nl/about/|Picto Selector|Gratis programma met meer dan 28.000 pictogrammen, ook in het Nederlands. Je maakt er schema’s en kaarten mee.|Voor leerkrachten|ta9 pr4 ge7 ge6|pictos eerstdan wachtkaart keuzebord pauzekaart
https://sclera.be/en/vzw/home|Sclera|Gratis pictogrammen van een Vlaamse vzw.|Voor leerkrachten|ta9 ze4 ze2 pr4|pictos commbord wachtkaart
https://aulaabierta.arasaac.org/en/aac-materials-anticipation|ARASAAC: tonen wat komt|Materiaal met pictogrammen om activiteiten aan te kondigen. Engelstalige pagina, niet voor commercieel gebruik.|Voor leerkrachten|pr4 pr5 em1|eerstdan dagschema
e:2135441/juf-larissa---dagritmekaarten-deel-2-schoolstijl|Dagritmekaarten Schoolstijl, deel 2|Meer dan 170 kaarten met tekst, zonder pictogrammen.|Groep 3 tot 8|pr4 ef6|dagschema
e:2137874/dagritme-kaartjes-beer-en-muis|Dagritmekaartjes beer en muis|Kaartjes om een dagplanning mee te maken.||pr4 ze5|dagschema
k:45908/handen-wassen-stappenplan-met-pictogrammen/|Handen wassen: stappenplan|Elke stap in een Sclera-pictogram.|Kleuters en lager, ook bij een cognitieve zorgnood|ze2 ze4 ze3|stappenstrook fotostappen
k:112599/veters-knopen-fotostappenplan/|Veters knopen: fotostappenplan|Foto’s die tonen hoe je veters knoopt.||mo3 ze4|fotostappen sluitbord
K:iedereenteltmee/lesmateriaal/?q=zelfredzaamheid|Zoekresultaten: zelfredzaamheid|Onder meer een hulpmat voor de jas en kaarten rond dingen zelf doen.||ze4 ze2 ze3 mo3|stappenstrook sluitbord eetgerei
k:109501/emotiedagboek/|Emotiedagboek|Met een gevoelsthermometer aangeven hoe sterk een gevoel was.|Vijfde en zesde leerjaar|so2 em1 em2 em3|gevoelskaart
k:152649/gevoelens-analyseren-stickers-en-werkkaartjes/|Gevoelens analyseren: stickers en werkkaartjes|Nadenken over wat je blij, boos, bang of verdrietig maakt.|Eerste en tweede leerjaar|so2 em1 em2|gevoelskaart
k:169843/individuele-emotiemeter/|Individuele emotiemeter|Het kind toont met een pijl of het blij, rustig, moe, verdrietig, boos of ongerust is.||so2 pr3 pr5 em2 em3 pr7|gevoelskaart
k:91215/gevoelenskaarten-en-posters/|Gevoelenskaarten en -posters|Kaarten en posters over gevoelens.||em2 so6 so2|gevoelskaart
k:87666/gevoelsmeter/|Gevoelsmeter|Tonen hoe je je voelt.||so2 em1 re8|gevoelskaart
e:2142475/emotiewiel-hoofdemoties-en-subemoties-voor-de-klas|Emotiewiel|Hoofdgevoelens en fijnere gevoelens, om er woorden aan te geven.|Kleuter en lager|so2 em2 so6|gevoelskaart
k:122143/eerste-hulp-bij-moeilijke-situaties-map-met-stappenplan-en-oplossingen/|Eerste hulp bij moeilijke situaties|Map: eerst tot rust komen, dan de ruzie bespreken en een oplossing kiezen.||so2 so1 ge3 ge5|gevoelskaart verhaalstrip
k:66379/ruzie-op-de-speelplaats-stappenplankaart/|Ruzie op de speelplaats: stappenplankaart|Vier vragen met pictogrammen: waar begon het, wat gebeurde er, hoe voelde je je, wat deed je?||so1 ge3 so6|verhaalstrip stappenstrook
k:92185/ruzie-oplossen-stappenplan/|Ruzie oplossen: stappenplan|Kinderen proberen eerst zelf, en vragen na twee stappen hulp.||so1 so8 ge2|stappenstrook
k:50508/wat-te-doen-bij-conflicten/|Wat te doen bij conflicten?|Poster in zes stappen naar een oplossing.||so1 so8|afspraakbeeld
k:50934/conflicten-op-de-speelplaats-oplossen-conflictstoelen/|Conflictstoelen|Lespakket met rollenspel over ruzie op de speelplaats.||so1 so6|rolkaart
k:3260/spelletjes-om-op-de-speelplaats-te-spelen/|Spelletjes voor de speelplaats|Vijf spelletjes op kaarten, die daarna als keuzekaarten in de klas kunnen hangen.||so4 so1 wh5 mo5|speelkaart keuzebord
k:150329/spelletjes-op-de-speelplaats-speelfiche/|Speelfiche voor de speelplaats|Bekende en minder bekende spelen met weinig materiaal.||so4 so1 so8|speelkaart
k:158407/spelletjeskaarten-voor-gezelschapsspelen/|Kaarten bij gezelschapsspelen|Helpen om spelmateriaal volledig en netjes te houden.|Tweede tot zesde leerjaar|so8 ge5 ef4|dobbel
K:fysiek-materiaal/131827/kikkerbecool-bordspel-om-sociale-vaardigheden-te-oefenen/|Kikkerbecool|Bordspel over opkomen voor jezelf, plagen en omgaan met elkaar, voor 2 tot 6 kinderen.|Lager onderwijs|so7 so6 so9 so4|dobbel
K:fysiek-materiaal/152633/spelen-tegen-pesten/|Spelen tegen pesten|Spelmateriaal rond pesten.||so7|dobbel
k:116683/executieve-functies-rapport/|Executieve functies: rapport|Leerling en leerkracht vullen in hoe onthouden, plannen en andere vaardigheden lopen.||ef1 ef4 ef6 ef7 aa2|bijhoud
K:artikels/146161/aandacht-voor-executieve-functies-informatie-tips-en-ideetjes/|Aandacht voor executieve functies|Artikel met uitleg, tips en ideeën.|Voor leerkrachten|ef1 ef2 ef7 ef3|planner stappenstrook
K:video/89952/hoe-werk-je-aan-executieve-functies-in-de-klas/|Executieve functies in de klas|Video met uitleg en tips.|Voor leerkrachten|ef1 ef2 ef3 aa1|stappenstrook
K:video/149053/autisme-en-executieve-functies/|Autisme en executieve functies|Video.|Voor leerkrachten|ef7 pr4 pr5|dagschema
k:109170/stappenplan-zelfstandig-werk/|Stappenplan zelfstandig werk|Wat? Hoe? Doe! Kijk na! Naar de beertjes van Meichenbaum.||ef8 ef2 aa3 aa2 wh1|stappenstrook
k:101948/stop-denk-doe-check-hulpfiche/|Stop, denk, doe, check|Hulpfiche die op de beertjes van Meichenbaum lijkt, maar moderner oogt.||aa3 ef5 sp4 ef8|stappenstrook
k:180555/ik-ben-klaar-keuzebord/|Ik ben klaar: keuzebord|Vier borden met telkens twaalf opdrachten.||wh5 wh4 wh2|keuzebord verdiep
k:135213/huiswerk-maken-stappenplan/|Huiswerk maken: stappenplan|Van boekentas uitpakken tot opnieuw inpakken.|Derde en vierde leerjaar, ook bij autisme|wh3 ef4|stappenstrook planner
k:68869/boekentas-maken-bladwijzer/|Boekentas maken: bladwijzer|Geheugensteun voor de boekentas.||ef4 wh3|inrichtfoto planner
k:50071/beloningssysteem-missiekaart/|Missiekaart|Elke leerling krijgt een eigen opdracht en verdient stempels.||wh2 ge1 so5|beloonkaart
k:88668/individuele-beloningskaart/|Individuele beloningskaart|Spaarkaart voor één leerling.||ge1 wh1 ef5|beloonkaart
k:49786/gedragskaart-positief-gedrag-oplijsten/|Gedragskaart: positief gedrag|Oplijsten wat goed gaat.||so5 ge2 em4|beloonkaart trots
k:102151/gedragskaart-speeltijd/|Gedragskaart speeltijd|Gedragskaart voor de speelplaats.||so1 ge3|beloonkaart
e:1655533/klasmanagement---geheime-leerling|Geheime leerling|Eén onbekende leerling verdient iets voor de klas door bijvoorbeeld goed te wachten en samen te werken.||ge7 so5 ge1|beloonkaart
k:132031/faalangstkoffer-info-concrete-tips-en-uitgewerkte-activiteiten/|Faalangstkoffer|Uitleg, tips en activiteiten, zoals een trotsdoos en een talentenboom.||so3 em4 re8 wh1|trots
k:100901/de-kracht-van-het-woordje-nog-werkblaadje-rond-groeimindset/|De kracht van het woordje “nog”|Werkblad voor wie denkt dat het toch niet lukt.|Derde tot vijfde leerjaar|so3 em4 wh1 re8|trots
e:1673501/de-leerkuil-pakket|De leerkuil|Pakket over omgaan met moeilijke opdrachten.||wh1 so3|trots
K:publicatie/186621/ontprikkelen-in-de-klas-tips/|Ontprikkelen in de klas|Artikel met hulpmiddelen bij overprikkeling.|Voor leerkrachten|pr3 pr1 pr5 pr6|rusthoek koptelefoon
K:publicatie/149069/hulpmiddelen-bij-het-signaleren-van-prikkels-en-prikkelbalans/|Prikkels opmerken|Artikel over signalen van te veel of te weinig prikkels.|Voor leerkrachten|pr3 pr7 pr8 pr9 pr2|bijhoud friemel
K:publicatie/198013/ass-en-overprikkeling-in-de-kleuterklas-help-in-3-stappen/|Autisme en overprikkeling: drie stappen|Artikel over vaste rustmomenten, een prikkelarme plek en een duidelijke taak op vrije momenten.|Kleuterklas, ook bruikbaar bij type 2|pr3 pr1 pr5 pr8|rusthoek koptelefoon
K:websites/144811/sensonate-info-en-tips-rond-prikkels-en-prikkelverwerking/|Sensonate|Website met uitleg en tips over prikkelverwerking.|Voor leerkrachten|pr6 pr9 pr8 pr7|friemel kauw
K:publicatie/218519/minder-stress-op-de-speelplaats-voelen-we-tot-in-de-les-artikel-en-video/|Minder stress op de speelplaats|Artikel en video over verveling, drukte en conflicten.|Voor het team|so1 pr3|speelkaart
k:83458/bewegingstussendoortjes/|Bewegingstussendoortjes|Korte beweegmomenten tussen de lessen.||pr2 mo4 aa4 mo7|beweegkaart
k:88700/dip-dobbel-doe-bewegingstussendoortjes/|Dip? Dobbel. Doe!|Spel met tachtig beweegkaarten.||pr2 aa4 mo4|beweegkaart dobbel
k:135903/bewegingstussendoortjes-thema-dieren/|Bewegen als dieren|Kinderen doen dierenbewegingen na.|Rond vijf jaar|pr2 mo8 mo5|beweegkaart
K:iedereenteltmee/thema/taakdozen|Taakdozen|Thema over dozen met één opdracht, herkenbaar aan een pictogram of kleur.|Ook type 2 en autisme|ef8 aa2 ef2|werkbakjes klaarbak
k:98523/fiches-voor-werkdozen/|Fiches voor werkdozen|Per doos een foto, de inhoud, de werkwijze, de doelen en de moeilijkheid.|Cognitief zwakker en autisme|ef8 re4 aa2|werkbakjes
k:3820/teacchprincipe-inleiding/|Werken volgens TEACCH: inleiding|Syllabus over taakschema’s en dagplanning bij autisme.|Voor leerkrachten|ef8 pr4 ef7|werkbakjes dagschema
K:thema/smog/|SMOG|Thema over Spreken Met Ondersteuning van Gebaren.|Voor leerkrachten|ta9 ta3 ta7 ta2|gebaren
K:video/75587/voordelen-van-het-gebruik-van-smog-in-de-klas-spreken-met-ondersteuning-van-gebaren/|SMOG in de klas|Video van leerkrachten die gebaren gebruiken.|Voor leerkrachten|ta9 ta6 ta5|gebaren
k:159941/zichzelf-voorstellen-vertelkaarten-voor-anderstalige-leerlingen/|Vertelkaarten: jezelf voorstellen|Trek een kaart, antwoord eerst zelf en laat dan het kind antwoorden.|Lager, nieuwkomers|ta6 ta7 ta8 ta4|vertelkaart zinskaart
k:152207/vertaalplaten-voor-anderstalige-nieuwkomers/|Vertaalplaten|Platen met beelden en vertalingen in verschillende talen.|Nieuwkomers|ta6 ta1|praatplaat commbord
k:204831/wonen-woordkaarten/|Woordkaarten: wonen|Woordkaarten rond het thema wonen.|Nieuwkomers|ta6 ta1 ta5|woorddoos
k:47146/woordenschat-doewoorden-voor-in-de-klas/|Doewoorden voor in de klas|Woordenschat voor wat je in de klas doet.||ta1 ta2 ta4|woorddoos
K:zoek-lesmateriaal/praatplaat/|Zoekresultaten: praatplaat|Onder meer een praatplaat over de boerderij en één om over het weekend te vertellen.||ta8 ta1 ta4|praatplaat
k:66720/het-klankenboekje-letters-leren/|Het klankenboekje|Bij elke klank een beeld van het gebaar.||le2 ta3|klankkaart
k:32931/b-of-d-hulpkaart/|B of d: hulpkaart|Onthoud b en d met je vuisten.|Eerste en tweede leerjaar|le2|klankkaart
k:180443/technisch-lezen-avi-e4-leesspelletjes/|Leesspelletjes AVI E4|Vier op een rij, blad steen schaar en dobbelsteenlezen.|Tweede leerjaar|le1 le6 le5|leestekst dobbel
k:180437/technisch-lezen-avi-m5-leesspelletjes/|Leesspelletjes AVI M5|Vier op een rij, blad steen schaar en dobbelsteenlezen.|Derde leerjaar|le1 le6 le5|leestekst dobbel
K:app-of-software/213555/duo-cards-zoek-twee-gelijke-woorden/|Duo Cards|Oefening op het scherm: zoek het woord dat op beide kaarten staat.|Eerste en tweede leerjaar|le1 le6|leestekst
K:oefeningen/202431/dyslexie-simulator/|Dyslexie: simulator|Ervaar zelf hoe lezen met dyslexie kan zijn.|Voor het team|le5 le1|voorlees
k:191581/begrijpend-lezen-stappenplan/|Begrijpend lezen: stappenplan|Stappenplan voor bij een leestekst.||le3 le7|stappenstrook leestekst
k:217771/rollenkaartjes-voor-begrijpend-lezen/|Rollenkaartjes begrijpend lezen|Elk groepslid krijgt een rol vóór, tijdens en na het lezen.|Vijfde en zesde leerjaar|le3 le7 so8|rolkaart leestekst
k:92804/spellingcategorieen-schema/|Spellingcategorieën: schema|Hoorwoorden, regelwoorden en onthoudwoorden in drie kolommen.||le4 sp1|regelkaart
k:105246/spelling-placemat-met-spellingsregels/|Placemat met spellingregels|Hulpkaart met onder meer verenkelen en verdubbelen.|Tweede leerjaar|le4 sp1 sp4|regelkaart
k:147645/54-kaartjes-met-stel-of-spreekopdrachten/|54 kaartjes om te schrijven of te vertellen|Opdrachten die helpen om aan een verhaal te beginnen.|Vijfde en zesde leerjaar|sp2 sp3 ta8|vertelkaart schrijfschema
k:189833/splitsen-optellen-aftrekken-en-maaltafels-automatiseren/|Splitsen, optellen, aftrekken en maaltafels|Oefenblad voor elke dag of elke week.|Eerste tot derde leerjaar|re2 re1|tafelkaart
k:131497/maaltafels-tem-10-tafelkaart/|Tafelkaart tot en met 10|Kaart om bij de hand te houden.||re2 re5|tafelkaart
k:191011/maal-en-deeltafels-tot-10-automatiseren-flitskaartjes/|Flitskaartjes maal- en deeltafels|Oefening vooraan, antwoord achteraan.||re2|tafelkaart
e:2142435/tafelplacemat-volgens-het-leitner-systeem-tafels-oefenen-met-flitskaartjes|Tafelplacemat met flitskaartjes|Kaartjes schuiven op in gekleurde vakken: wat moeilijk is, komt vaker terug.||re2|tafelkaart
e:2158558/kleurrijke-splitskaartjes-tot-10|Splitskaartjes tot 10|Kaartjes om splitsingen te oefenen.||re1 re2|tienveld
k:25342/getallenlijn-tot-honderd/|Getallenlijn tot honderd|Getallenlijn om op te hangen of neer te leggen.||re4 re7 re1|getallenlijn
k:169127/honderdveld/|Honderdveld|Veld met de getallen tot honderd.||re4 re7|getallenlijn blokken
k:35598/vraagstukken-stappenplan/|Vraagstukken: stappenplan|Stappenplan om een vraagstuk aan te pakken.||re3 re7|strookmodel stappenstrook
k:108017/oplossen-vraagstuk-stappenplan/|Oplossen vraagstuk: stappenplan|Stappenplan om een vraagstuk op te lossen.||re3 re5|stappenstrook
k:141631/kloklezen-stappenplan/|Kloklezen: stappenplan|Hulp bij de digitale klok en bij de omzetting van wijzers naar cijfers.||re6 ef6|klok
e:2195698/klok-kijken---halve-en-kwart-uren-vanaf-6-jaar|Klok kijken: halve en kwart uren|Werkboek waarin elke pagina dezelfde stappen volgt.|Vanaf zes jaar|re6|klok
K:iedereenteltmee/thema/lesmaterialen-rekenproblemen/|Materiaal bij rekenproblemen|Thema met aangepast materiaal.||re4 re5 re1 re6|blokken rekenrek geld
k:94290/rollen-groepswerk-kaartjes/|Rollen bij groepswerk: kaartjes|Kaartjes met de taken binnen een groepje.||so8|rolkaart
k:40942/cooperatieve-werkvormen/|Coöperatieve werkvormen|Bundel met onder meer denk-tweetal-vertel, placemat en genummerde hoofden.|Voor leerkrachten|so8 ta7 wh2|rolkaart
k:5795/knipoefening-fijne-motoriek-oefenen/|Knipoefening|Vormen en een auto uitknippen, kleven en kleuren.||mo3|schaar
k:131751/waar-rolt-de-bal-teken-of-knip/|Waar rolt de bal?|De weg volgen door te tekenen of te knippen.||mo3 fm2 fm1 mo2|schaar lijnen
K:iedereenteltmee/thema/materialen-fijne-motoriek-schrijfmotoriek/|Materiaal voor fijne motoriek en schrijven|Thema met ondersteunend materiaal.||mo1 mo2 fm1 fm2|potloodgreep klei schuin lijnen
`.trim().split('\n').map(r => {
  const [adres, naam, wat, voor, t, m] = r.split('|'), s = /^[kKe]:/.test(adres) && SITES[adres[0]];
  return { url: s ? s[1] + adres.slice(2) : adres, site: s ? s[0] : naam, naam, wat, voor, t: t.split(' '), m: m.split(' '), kijk: s?.[0] === 'eduki' ? 'Kijk na of dit betalend is' : '' };
});

/* Algemeen zoekwoord per observatie. Je eigen tekst gaat nooit mee in het adres. */
const ZOEKTERM = Object.fromEntries(`ta1 woordenschat;ta2 luisteren;ta3 articulatie;ta4 zinnen maken;ta5 woordenschat;ta6 anderstalige nieuwkomers;ta7 spreekdurf;ta8 vertelkaart;ta9 pictogrammen;le1 technisch lezen;le2 letterverwisseling;le6 technisch lezen;le3 begrijpend lezen;le7 hoofdgedachte;le5 leesplezier;le4 spelling;sp1 spellingsregels;sp2 verhaal schrijven;sp3 schrijfopdracht;sp4 nakijken;re4 getallenkennis;re1 splitsen;re2 maaltafels;re5 cijferen;re3 vraagstukken;re6 kloklezen;re7 rekentaal;re8 faalangst;ef3 concentratie;aa1 concentratie;aa2 zelfstandig werk;aa3 stappenplan;ef5 klasafspraken;aa4 bewegingstussendoortjes;ef1 werkgeheugen;ef2 taakinitiatie;ef4 boekentas;ef6 tijdsbesef;ef7 executieve functies;ef8 zelfstandig werk;wh1 doorzetten;wh2 motivatie;wh3 huiswerk;wh4 cognitief sterk;wh5 cognitief sterk;so2 boos;so3 faalangst;em1 angst;em2 gevoelens;em3 gevoelsthermometer;em4 zelfvertrouwen;em5 gevoelens;so1 conflict oplossen;so4 samen spelen;so6 sociale vaardigheden;so7 pesten;so8 samenwerken;so9 grenzen;so5 klasafspraken;ge1 klasafspraken;ge2 conflict oplossen;ge3 agressie;ge4 klasafspraken;ge5 klasafspraken;ge6 klasafspraken;ge7 wachten;pr1 stemvolume;pr2 bewegingstussendoortjes;pr3 overprikkeling;pr6 zintuigen;pr7 lichaam;pr4 dagschema;pr5 gevoelsmeter;pr8 overprikkeling;pr9 zintuigen;mo1 schrijfmotoriek;mo2 schrijfmotoriek;mo3 knipoefening;fm1 schrijfoefening;fm2 schrijfmotoriek;mo4 bewegingstussendoortjes;mo5 bewegingsopvoeding;mo6 evenwicht;mo7 bewegingstussendoortjes;mo8 bewegingsopvoeding;ze1 welbevinden;ze2 toiletbezoek;ze3 tafelmanieren;ze4 zelfredzaamheid;ze5 dagschema`.split(';').map(r => [r.slice(0, 3), r.slice(4)]));
const zoekLink = (tag, x) => `https://www.klascement.net/${x?.type === 'buitengewoon' ? 'iedereenteltmee/' : ''}lesmateriaal/?q=${encodeURIComponent(ZOEKTERM[tag])}`;

/* "Eerste tot derde leerjaar" -> [1, 3]; past het leerjaar, dan gaat de link voor (1), anders komt ze achteraan (-5) */
const linkJaren = voor => { const m = /(?:(\w+) (?:en|tot) )?(\w+) leerjaar/i.exec(voor); if (!m) return /^Kleuterklas|Rond vijf jaar/.test(voor) ? [0, 1] : null; const n = w => RANG.indexOf(w.toLowerCase()); return [n(m[1] || m[2]), n(m[2])]; };
const linkPast = (voor, lj) => { const b = lj && linkJaren(voor), l = LEERJAREN[lj]; return !b ? 0 : l.tot < b[0] || l.van > b[1] ? -5 : 1; };

/* Om beurten per observatie, zonder dubbels. Te hoog gegrepen valt weg, bij type 6 ook kijkmateriaal. */
function linksVoor(tags, x, aantal = 4) {
  const g = doelgroep(x), kan = l => /leerkrachten|team/.test(l.voor) || (l.m.every(m => g.ontw === null || MATERIAAL[m].van <= g.ontw) && (g.bt !== 't6' || l.m.some(m => !ZICHT.includes(m))));
  // het type dat erbij vermeld staat, gaat voor
  const rang = l => (g.bt && new RegExp(`[Tt]ype .*\\b${g.bt.slice(1)}\\b`).test(l.voor) ? 2 : 0) + (g.ass && /autisme/.test(l.voor + l.wat) ? 1 : 0) + linkPast(l.voor, g.lj);
  const per = tags.map(t => LINKS.filter(l => l.t.includes(t) && kan(l)).map((l, n) => [l, l.t.indexOf(t) - rang(l) * 2 + n / 100]).sort((a, b) => a[1] - b[1]).map(([l]) => ({ ...l, tag: t })));
  const uit = [];
  for (let n = 0; n < aantal; n++) for (const l of per) if (l[n] && uit.length < aantal && !uit.some(u => u.url === l[n].url)) uit.push(l[n]);
  return uit;
}
/* Vangnet als een pagina verdwenen is. De zoekterm is de oorspronkelijke titel uit het adres, want onze naam is soms herschreven. */
const zoekTitel = l => { const u = new URL(l.url), stuk = u.pathname.split('/').filter(Boolean).pop() || ''; return u.searchParams.get('q') || (l.site === l.naam || /arasaac/.test(u.host) ? l.naam : decodeURIComponent(stuk).replace(/-+/g, ' ').trim()); };
const zoekGoogle = l => `https://www.google.com/search?q=${encodeURIComponent(zoekTitel(l) + (l.site === l.naam ? '' : ' ' + l.site))}`;
const zoekKlasCement = l => `https://www.klascement.net/lesmateriaal/?q=${encodeURIComponent(zoekTitel(l))}`;
const linkRegel = l => `${l.naam} (${l.site}): ${l.url}`;
