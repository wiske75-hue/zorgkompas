/* ---------- Extra kaders en verdieping ----------
   g = groep in de kennisbank, vb = voorbeeld uit de klas, let = wat je er niet van mag verwachten.
   Eigen woorden, met de oorspronkelijke bron erbij. */
const KADERGROEPEN = { relatie: 'Gedrag en relatie', welzijn: 'Welbevinden en motivatie', autisme: 'Autisme en prikkels', taal: 'Taal, lezen en schrijven', rekenen: 'Rekenen', leren: 'Leren en lesgeven', zorg: 'Zorg en samenwerking' };
KADERS.push(
  { id: 'gezag', g: 'relatie', naam: 'Nieuwe autoriteit', kern: 'Gezag dat steunt op aanwezig blijven, jezelf beheersen en samenwerken, niet op winnen.',
    praktijk: ['Stel uit: “Dit is niet oké. Ik kom er straks op terug.” Spreek het pas uit als iedereen rustig is.', 'Blijf dichtbij en zichtbaar, ook als je grens niet meteen gevolgd wordt.', 'Doe niet mee aan de strijd: geen dreigement, geen lange discussie, geen vernedering.', 'Sta er niet alleen voor. Laat een collega of ouder mee uitdragen wat jullie verwachten.', 'Zet na een botsing zelf een klein gebaar naar het kind, los van het gevolg.'],
    vb: 'Een leerling scheurt een blad en roept “Doe het zelf!”. Je zegt rustig: “Ik zie dat het nu niet gaat. We praten hier om drie uur over.” Om drie uur zit je er ook echt.',
    let: 'Vooral onderzocht bij ouders. Voor de klas is er nog weinig sterk onderzoek. Uitstellen mag niet als iemand in gevaar is.',
    zeg: 'Ik hoef niet te winnen. Ik blijf er wel.', bron: 'Omer e.a. (2013); Schorr-Sapir e.a. (2022)', zoek: 'geweldloos verzet haim omer waakzame zorg escalatie machtsstrijd gezag uitstel' },
  { id: 'herstel', g: 'relatie', naam: 'Herstelgericht werken', kern: 'Na een conflict kijken naar wat er stuk is en hoe het goed komt, met duidelijke grenzen én veel steun.',
    praktijk: ['Vraag wat er gebeurde, wat je toen dacht, wie er last van had en wat er nodig is om het goed te maken.', 'Stel dezelfde vragen aan alle betrokkenen, zonder schuldige vooraf.', 'Laat kinderen zelf een haalbaar herstel kiezen.', 'Kijk na een paar dagen of het echt goed zit.'],
    vb: 'Twee kinderen vochten om de bal. Elk vertelt apart, dan samen. Ze spreken af: morgen kiest één de ploegen, de ander de regels.',
    let: 'Veel scholen melden minder schorsingen, maar sterke studies zijn schaars. Zet een kind dat gepest wordt nooit zomaar samen met de pester.',
    zeg: 'Wie heeft hier last van gehad, en wat maakt het weer goed?', bron: 'Gregory e.a. (2016); Darling-Hammond e.a. (2020)', zoek: 'herstelgesprek herstelcirkel conflict straf sanctie sociale discipline grenzen steun' },
  { id: 'drama', g: 'relatie', naam: 'Dramadriehoek en groeidriehoek', kern: 'Drie rollen houden een ruzie in stand: aanklager, redder en slachtoffer. Elke rol heeft een gezondere tegenhanger.',
    praktijk: ['Aanklager wordt: zeg wat je wil, zonder de ander klein te maken.', 'Redder wordt: vraag eerst of er hulp nodig is, en los niet alles zelf op.', 'Slachtoffer wordt: zeg wat moeilijk is en wat je zelf al kan proberen.', 'Merk op in welke rol jij als volwassene stapt. Dat is vaak die van redder.'],
    vb: 'Een kind komt elke speeltijd klagen. In plaats van meteen in te grijpen vraag je: “Wat heb je al gezegd? Wat wil je nu proberen, en waar heb je mij voor nodig?”',
    let: 'Een praatmodel, geen bewezen methode. Gebruik het nooit om pesten of geweld “ieders rol” te noemen.',
    zeg: 'In welke rol stap ik nu, en helpt dat?', bron: 'Choy (1990)', zoek: 'karpman aanklager redder slachtoffer ruzie winnaarsdriehoek' },
  { id: 'raam', g: 'relatie', naam: 'Raam van verdraagzaamheid en samen tot rust komen', kern: 'Binnen zijn raam kan een kind nadenken en leren. Bij te veel of te weinig spanning lukt dat niet.',
    praktijk: ['Boven het raam: roepen, vluchten, slaan. Verlaag prikkels, praat weinig, geef ruimte.', 'Onder het raam: staren, stilvallen, dichtklappen. Kom dichtbij en geef iets kleins om te doen.', 'Blijf zelf rustig. Een kind leunt eerst op jouw rust, pas later op die van zichzelf.', 'Geef het gevoel een woord: “Je bent geschrokken.” Vraag het waarom pas later.', 'Kijk onder het gedrag, zoals bij een ijsberg: wat had het kind nodig?'],
    vb: 'Na een val roept een kind en duwt het iedereen weg. Je gaat op twee meter zitten, zegt “Ik blijf hier” en wacht. Tien minuten later vertelt het wat er was.',
    let: 'Een denkmodel uit de zorg na trauma. Het zegt niet dat een kind trauma heeft. Gevoelens benoemen kan helpen, maar niet elk kind verdraagt dat op het moment zelf.',
    zeg: 'Eerst rust, dan contact, dan pas praten.', bron: 'Corrigan e.a. (2011); Torre & Lieberman (2018)', zoek: 'window of tolerance co-regulatie spanning ijsberg vechten vluchten bevriezen trauma emotie benoemen' },
  { id: 'presentie', g: 'relatie', naam: 'Aanwezig zijn en open kijken', kern: 'Eerst begrijpen wat er voor het kind op het spel staat, daarna pas iets oplossen.',
    praktijk: ['Schrijf eerst op wat je ziet en hoort, zonder verklaring.', 'Vervang “het wil niet” door “het lukt nog niet”, en zoek waarom.', 'Sluit aan bij plaats, tempo en taal van het kind.', 'Vraag ook ouders en collega’s wat zij zien. Een label vertelt nooit het hele verhaal.'],
    vb: 'Een kind weigert zijn jas uit te doen. In plaats van aan te dringen vraag je na de les wat er is. Er blijkt een gat in zijn trui te zitten.',
    let: 'Een houding, geen methode met gemeten resultaten. Ze vervangt geen duidelijke aanpak.',
    zeg: 'Wat staat er voor dit kind op het spel?', bron: 'Baart (2001)', zoek: 'presentiebenadering andries baart observeren onbevooroordeeld onmacht label' },
  { id: 'moed', g: 'welzijn', naam: 'Cirkel van de moed', kern: 'Kinderen groeien als vier behoeften gevoed worden: erbij horen, iets kunnen, zelf beslissen en iets betekenen.',
    praktijk: ['Erbij horen: elke dag een persoonlijke begroeting en een vaste plek in de groep.', 'Kunnen: laat iets zien dat vorige maand nog niet lukte.', 'Zelf beslissen: geef een echte keuze met gevolgen die het kind aankan.', 'Betekenen: geef een taak waar anderen iets aan hebben.'],
    vb: 'Een kind dat vaak stoort, zorgt elke vrijdag voor de planten in de gang en toont een kleuter hoe dat moet.',
    let: 'Geïnspireerd op opvoeding bij de Lakota, een volk in Noord-Amerika. Het is een kijkwijzer, geen test.',
    zeg: 'Welke van de vier krijgt dit kind vandaag te weinig?', bron: 'Brendtro e.a. (2019)', zoek: 'circle of courage behoeften erbij horen meesterschap onafhankelijkheid vrijgevigheid kwaliteit van leven' },
  { id: 'welbevinden', g: 'welzijn', naam: 'Welbevinden en betrokkenheid', kern: 'Twee snelle graadmeters: voelt het kind zich goed, en gaat het echt op in wat het doet?',
    praktijk: ['Kijk twee minuten naar één kind en geef elk een cijfer van 1 tot 5.', 'Laag welbevinden: werk eerst aan veiligheid en contact.', 'Lage betrokkenheid: verander sfeer, niveau, echtheid, activiteit of inspraak.', 'Actief zijn is denken, niet rondlopen. Inspraak is meer dan kiezen uit drie blaadjes.', 'Verander één ding en kijk een week later opnieuw.'],
    vb: 'Tijdens meten staart een groepje voor zich uit. Je laat hen de echte zandbak opmeten voor nieuw zand. De betrokkenheid gaat van 2 naar 4.',
    let: 'Een cijfer op gevoel. Laat een collega meekijken en trek geen conclusie uit één moment.',
    zeg: 'Niet “is het leuk?”, wel “is het kind er helemaal bij?”', bron: 'Laevers & Declercq (2018)', zoek: 'ervaringsgericht onderwijs ego laevers betrokkenheidsverhogende factoren motivatie leerlinginitiatief' },
  { id: 'attributie', g: 'welzijn', naam: 'Oorzaken van succes en falen', kern: 'Wat een kind als oorzaak ziet, bepaalt of het opnieuw probeert. “Ik ben dom” verlamt, “ik koos een lastige weg” niet.',
    praktijk: ['Luister naar de uitleg van het kind: ligt het aan zichzelf, aan pech, en kan het nog veranderen?', 'Koppel resultaat aan aanpak: “Je maakte een tekening, daardoor zag je het.”', 'Zeg nooit enkel “werk harder” als het kind al hard werkt. Geef een andere manier.', 'Laat vooraf inschatten hoe het zal gaan en vergelijk achteraf.'],
    vb: 'Een kind zegt: “Ik kan geen breuken.” Jij: “De halve en de vierde lukten. Bij de derde telde je de stukken niet. Dat gaan we oefenen.”',
    let: 'Lessen over een groeimindset hebben gemiddeld maar een klein effect. Goede hulp bij de leerstof blijft nodig.',
    zeg: 'Wat heb je gedaan waardoor het lukte?', bron: 'Weiner (1985); Sisk e.a. (2018)', zoek: 'attributie locus of control growth mindset groeimindset faalangst complimenten' },
  { id: 'schooltijd', g: 'welzijn', naam: 'Groeien in de lagere school', kern: 'Tussen zes en twaalf draait veel om iets kunnen, erbij horen en jezelf vergelijken met anderen.',
    praktijk: ['Eerste graad: vrienden zijn wie nu met je speelt. Ruzies zijn hevig en kort.', 'Tweede graad: eerlijkheid en regels wegen zwaar. Vergelijken begint echt.', 'Derde graad: vertrouwen en geheimen tellen. Wie erbuiten valt, zegt dat vaak niet.', 'Zorg dat elk kind elke dag merkt dat het ergens beter in wordt.'],
    vb: 'In het vierde leerjaar stopt een kind met tekenen “want de anderen kunnen het beter”. Je hangt drie tekeningen van het kind zelf naast elkaar: september, januari, nu.',
    let: 'Leeftijden zijn gemiddelden. Kinderen verschillen sterk, zeker bij een tragere ontwikkeling.',
    zeg: 'Vergelijk het kind met zichzelf, niet met de buur.', bron: 'Eccles (1999)', zoek: 'erikson piaget ontwikkeling lagereschoolkind vriendschap zelfbeeld vlijt minderwaardigheid' },
  { id: 'autisme', g: 'autisme', naam: 'Autisme van binnenuit', kern: 'Bij autisme gaat betekenis geven anders. De wereld voelt minder voorspelbaar, en de context spreekt minder vanzelf.',
    praktijk: ['Voorspellen: zeg wat er komt, hoelang het duurt en wat er kan veranderen.', 'Context: noem wat voor jou vanzelf spreekt. “Stil” in de refter is anders dan “stil” bij een toets.', 'Details: gebruik het oog voor details als sterkte en toon ook het geheel.', 'Twee kanten: niet enkel het kind begrijpt jou soms verkeerd, jij het kind ook.', 'Vraag het kind of de ouders welke woorden ze zelf gebruiken.'],
    vb: '“Neem je boek” leidt tot paniek: welk boek? Je zegt: “Neem je blauwe rekenboek, bladzijde 12.” Het kind begint meteen.',
    let: 'Elke verklaring vat maar een stuk, en geen enkele past bij elk kind. Onderzoek gebeurt vaak bij volwassenen. Gebruik dit nooit om zelf een diagnose te stellen.',
    zeg: 'Wat is hier voor mij vanzelfsprekend en voor dit kind niet?', bron: 'Van de Cruys e.a. (2014); Vermeulen (2015); Milton (2012); Crompton e.a. (2020); Happé & Frith (2006)', zoek: 'ass voorspellend brein contextblindheid dubbele empathie theory of mind centrale coherentie neurodiversiteit' },
  { id: 'maskeren', g: 'autisme', naam: 'Camoufleren en hersteltijd', kern: 'Sommige kinderen verbergen de hele dag dat het moeilijk is. Op school lijkt alles goed, thuis barst het los.',
    praktijk: ['Vergelijk school en thuis. Een groot verschil is informatie, geen verwijt.', 'Kunnen is niet hetzelfde als aankunnen: iets lukt soms één keer, maar niet elke dag.', 'Plan herstel na zware momenten, voor het misloopt.', 'Let ook op stille meisjes die altijd dicht bij de groep staan maar niet echt meespelen.', 'Laat zien dat hulp vragen of anders doen mag.'],
    vb: 'Een voorbeeldige leerling huilt elke avond. Na de turnles mag ze nu tien minuten tekenen in de bib. Thuis wordt het rustiger.',
    let: 'Camoufleren is vooral bij volwassenen onderzocht en komt ook zonder autisme voor. Trek geen conclusie over een diagnose.',
    zeg: 'Hoeveel kost het dit kind om zo gewoon te lijken?', bron: 'Hull e.a. (2017); Dean e.a. (2017)', zoek: 'maskeren camouflage meisjes autisme audhd energie moe thuis herstel' },
  { id: 'betekenis', g: 'autisme', naam: 'Vier niveaus van betekenis geven', kern: 'Een picto werkt pas als het kind begrijpt dat een beeld naar iets anders verwijst.',
    praktijk: ['Gewaarwording: het kind beleeft geluid, licht en aanraking. Werk met vaste, herkenbare ervaringen, één voor één.', 'Hier en nu: het kind snapt een voorwerp in de situatie. Zet enkel klaar wat nodig is en laat passen of leggen.', 'Verwijzen: het kind snapt dat een foto, picto of woord voor iets staat. Nu werkt een dagschema.', 'Voorbij het letterlijke: het kind snapt grapjes en “stel dat”.', 'Mik iets onder het hoogste niveau. Onder spanning zakt het.', 'Goed praten betekent niet altijd goed begrijpen.'],
    vb: 'Een kind reageert niet op het picto “zwemmen”. Je geeft zijn zwemzak in de hand. Nu loopt het naar de deur.',
    let: 'Het juiste niveau bepaal je met een logopedist of het zorgteam. Hetzelfde kind kan per moment verschillen.',
    zeg: 'Begrijpt dit kind het beeld, of enkel het echte ding?', bron: 'Noens e.a. (2006)', zoek: 'comfor ondersteunende communicatie sensatie presentatie representatie verwijzer picto type 2 aac smog' },
  { id: 'meertalig', g: 'taal', naam: 'Meertalig opgroeien', kern: 'Een kind dat Nederlands leert, begint niet van nul. Het neemt kennis uit de thuistaal mee.',
    praktijk: ['Laat eerst luisteren. Een stille periode, talen mengen en fouten zoals “loopte” horen erbij.', 'Laat denken, zoeken of overleggen in de thuistaal en vertel daarna in het Nederlands.', 'Vraag ouders om thuis veel te praten in de taal die ze het best spreken.', 'Let op schooltaal: woorden als “vergelijk” of “ongeveer” zijn vaak lastiger dan vakwoorden.', 'Verbeter door het juist te herhalen, niet door te onderbreken.'],
    vb: 'Een kind zegt: “Hij heeft gevalt.” Jij: “O, hij is gevallen! Waar is hij gevallen?”',
    let: 'Kennis van letters en klanken gaat makkelijk mee naar een andere taal, woordenschat veel minder. Loopt het ook in de thuistaal moeilijk, overleg dan met logopedist of CLB.',
    zeg: 'Wat kan dit kind al in een andere taal?', bron: 'Cummins (1979); Melby-Lervåg & Lervåg (2011); Sierens & Van Avermaet (2013)', zoek: 'thuistaal anderstalig nieuwkomer nt2 schooltaal cummins stille periode taalbeleid' },
  { id: 'leesroute', g: 'taal', naam: 'Van letter naar vlot lezen', kern: 'Vlot lezen groeit in stappen: letter voor letter, in groepjes letters, en dan in één blik.',
    praktijk: ['Letters koppelen aan klanken: kort, dagelijks en luidop.', 'Groepjes zien: aai, eeuw, str, en stukken als ver- en -lijk.', 'In één blik: door hetzelfde stuk een paar keer te lezen.', 'Begrijpen vraagt twee dingen: woorden lezen én taal begrijpen. Zoek uit welke van de twee hapert.', 'Beurtlezen in een groepje levert weinig leestijd op. Kies duolezen of voorbereid voorlezen.'],
    vb: 'Een kind raadt “paard” bij “plaats”. Je dekt af: pl – aa – ts. Daarna leest het de hele zin nog eens.',
    let: 'Letterkennis en hardop oefenen met hulp blijven nodig voor zwakke lezers. Enkel “veel lezen” volstaat niet.',
    zeg: 'Hapert het lezen, of het begrijpen?', bron: 'Ehri (2005); Gough & Tunmer (1986); Kuhn & Stahl (2003)', zoek: 'technisch lezen avi niveaulezen decoderen dyslexie directe woordherkenning spellend lezen' },
  { id: 'leesomgeving', g: 'taal', naam: 'Kiezen, lezen, reageren', kern: 'Leesplezier groeit in een kring: zelf kiezen, rustig lezen en erover praten, met een volwassene die helpt.',
    praktijk: ['Kiezen: strips, weetjesboeken en gedichten tellen ook. Zet boeken met de voorkant naar voren.', 'Vijfvingertest: meer dan vijf moeilijke woorden op één bladzijde? Kies een ander boek, of lees het samen.', 'Lezen: minstens een kwartier aan één stuk. Lees zelf mee of ga bij een kind zitten.', 'Reageren: “Wat vond je raar?” werkt beter dan een leesfiche.', 'Lees elke dag voor, ook in de derde graad.'],
    vb: 'Een kind ruilt elke dag van boek. Je zoekt samen drie boeken over honden en leest de eerste bladzijde voor. Het leest verder.',
    let: 'Vrij stillezen helpt vooral wie al wat vlot leest. Zwakke lezers hebben begeleiding nodig bij het kiezen en tijdens het lezen.',
    zeg: 'Welk boek zou bij jou passen, en waarom?', bron: 'Mol & Bus (2011); Reutzel e.a. (2008)', zoek: 'chambers leescirkel stillezen leesplezier leesmotivatie boekenhoek voorlezen vijfvingertest' },
  { id: 'begrijpend', g: 'taal', naam: 'Sleutels voor begrijpend lezen', kern: 'Kinderen begrijpen beter als ze lezen met een echt doel, erover praten en een paar manieren kennen om vast te raken en weer los te komen.',
    praktijk: ['Geef een reden om te lezen: iets maken, iets te weten komen, iets kiezen.', 'Stel drie soorten vragen: wat staat er, wat hangt samen, wat vind je ervan?', 'Doe hardop voor wat je doet als je iets niet snapt.', 'Leer weinig manieren aan, en gebruik ze ook in wereldoriëntatie.', 'Bouw kennis en woorden over het onderwerp op vóór het lezen.'],
    vb: 'De klas leest een recept om vrijdag te bakken. Iemand vraagt wat “zeven” betekent. Nu moeten ze het echt weten.',
    let: 'Een leeskaart met stappen is een hulpmiddel. Wordt de kaart zelf de les, dan verdwijnt het begrijpen.',
    zeg: 'Waarom lezen we dit?', bron: 'Vlaamse Onderwijsraad (2019); Okkinga e.a. (2018)', zoek: 'leesbegrip strategieën leesdoel vragen beschrijvend structurerend evaluerend ovur transfer' },
  { id: 'schrijven', g: 'taal', naam: 'Schrijven voor een echte lezer', kern: 'Schrijven vraagt veel tegelijk: ideeën, zinnen, lezer en spelling. Splits het op en geef de tekst een echt doel.',
    praktijk: ['Vooraf: wie leest dit, en wat moet die weten? Praat of teken eerst.', 'Tijdens: let enkel op inhoud. Spelling komt later.', 'Nadien: laat een klasgenoot de tekst uitvoeren of navertellen. Zo zien ze zelf wat ontbreekt.', 'Geef één tip over de inhoud en pas daarna één over de vorm.', 'Maak de taak korter, niet armer: ook wie moeilijk schrijft, schrijft een echte boodschap.'],
    vb: 'Kinderen schrijven spelregels. Een andere groep speelt het spel precies zoals het er staat. Daarna herschrijven ze.',
    let: 'Een echt doel alleen is niet genoeg. Voordoen en stappen aanleren maken het verschil.',
    zeg: 'Snapt je lezer dit zonder jou erbij?', bron: 'Graham e.a. (2012); Graham, Hebert & Harris (2015)', zoek: 'taakgericht schrijven stellen feedback reviseren schrijfstrategie' },
  { id: 'spelling', g: 'taal', naam: 'Hoorweg, regelweg, onthoudweg', kern: 'Elk woord vraagt zijn eigen weg: schrijven wat je hoort, een regel toepassen of het woord onthouden.',
    praktijk: ['Hoorweg: maan, vis. Zeg de klanken en schrijf ze op.', 'Regelweg: hond door honden, bomen door de open lettergreep. Zeg de regel luidop.', 'Onthoudweg: trein, computer. Kijk, dek af, schrijf, kijk na.', 'Net-als-woord: “banen is net als lanen”.', 'Sorteer fouten per weg. Dan weet je wat je moet oefenen.'],
    vb: 'Een kind schrijft “hont”. Je vraagt niet “klopt dat?” maar “welke weg heb je hier nodig?”',
    let: 'Kinderen moeten de weg leren kiezen. Oefen de soorten eerst apart en daarna door elkaar.',
    zeg: 'Welke weg heeft dit woord nodig?', bron: 'Galuschka e.a. (2020); Graham & Santangelo (2014)', zoek: 'spellingstrategie verenkelen verdubbelen verlengen dictee werkwoorden weetwoorden' },
  { id: 'getalbegrip', g: 'rekenen', naam: 'Bouwstenen van getalbegrip', kern: 'Tellen is meer dan de rij opzeggen. Een kind moet snappen dat een getal zegt hoeveel er zijn.',
    praktijk: ['Eén tik per ding, en het laatste woord zegt hoeveel.', 'Verspreid de blokjes. Weet het kind dat het er nog evenveel zijn?', 'Laat hoeveelheden in één blik zien, zoals op een dobbelsteen of rekenrek.', 'Vergelijk en orden: wat is meer, wat komt ertussen?', 'Ga van doen, naar tekenen, naar cijfers. Laat het kind telkens zeggen wat het doet.'],
    vb: 'Een kind telt juist tot 20, maar geeft een handvol als je “zeven” vraagt. Je oefent dus “geef me er zeven”, niet verder tellen.',
    let: 'Spring niet te snel naar cijfers. Blijf ook niet hangen bij materiaal als het kind het al in zijn hoofd kan.',
    zeg: 'Hoeveel zijn het er, en hoe weet je dat?', bron: 'Gelman & Gallistel (1986); Krajewski & Schneider (2009); Carbonneau e.a. (2013)', zoek: 'tellen telrij resultatief conservatie seriatie getalbeeld splitsen rekenrek csa' },
  { id: 'meten', g: 'rekenen', naam: 'De weg naar meten', kern: 'Eerst vergelijken zonder getallen, dan meten met iets gewoons, en pas daarna met centimeters en liters.',
    praktijk: ['Vergelijk: wat is langer, zwaarder, voller?', 'Meet met stappen of bekers, en ontdek waarom iedereen dezelfde maat nodig heeft.', 'Laat voelen: met een kleine beker heb je er meer nodig. Kleinere maat, groter getal.', 'Maak eigen ijkpunten: een deur is twee meter hoog, een pak melk is een liter.', 'Zet pas om (cl naar l) als het kind de maten zelf gevoeld heeft. Redeneer eerst: “100 cl is 1 l, dus 25 cl is een kwart liter.”', 'Laat verschillende meettoestellen gebruiken: vouwmeter, lintmeter, weegschaal. Welke past hier?'],
    vb: 'Twee kinderen meten de gang met hun voeten: 40 en 52. “Wie heeft gelijk?” Zo komt de meter vanzelf.',
    let: 'Een rijtje als “km, hm, dam, m” of een omzettabel geeft snel een antwoord, maar geen begrip. Gebruik het als hulp, niet als uitleg.',
    zeg: 'Waarmee kunnen we dit eerlijk vergelijken?', bron: 'Barrett e.a. (2012)', zoek: 'metend rekenen geld lengte inhoud maatbegrip referentiematen herleiden' },
  { id: 'breuken', g: 'rekenen', naam: 'Breuken, kommagetallen en procenten', kern: 'Een breuk is een stuk van iets én een getal met een eigen plaats op de getallenlijn.',
    praktijk: ['Vraag altijd: een stuk waarvan? Teken het geheel.', 'Gebruik stroken en een getallenlijn, niet enkel taarten.', 'Leg uit waarom 1/4 kleiner is dan 1/3: meer stukken, dus kleinere stukken.', 'Laat 2,9 en 2,12 op een lijn zetten. Veel kinderen denken dat 2,12 groter is, omdat 12 groter is dan 9.', 'Leg 1/2, 0,5 en 50 % naast elkaar.'],
    vb: '“Is een halve pizza evenveel als een halve taart?” Zo ontdekt het kind dat het geheel meetelt.',
    let: 'Regels als “teller maal teller” kan je leren zonder iets te begrijpen. Vraag dus ook naar een tekening.',
    zeg: 'Waar staat dit getal op de lijn?', bron: 'Siegler e.a. (2013); Fuchs e.a. (2017)', zoek: 'breuk teller noemer kommagetal procent getallenlijn gelijkwaardig derde graad' },
  { id: 'probleem', g: 'rekenen', naam: 'Vraagstukken leren aanpakken', kern: 'Een vraagstuk is pas opgelost als het kind begrijpt wat er gebeurt en nagaat of het antwoord kan.',
    praktijk: ['Begrijpen: vertel na zonder getallen. Wat gebeurt er?', 'Een weg zoeken: tekening, tabel, kleinere getallen, terugrekenen of slim proberen.', 'Uitrekenen.', 'Terugkijken: kan dit in het echt?', 'Zet twee oplossingen naast elkaar en laat kinderen uitleggen waarom ze werken.'],
    vb: '“Er gaan 40 kinderen mee, 18 per bus. Hoeveel bussen?” Antwoord: 2,2. Pas bij het terugkijken ziet de klas het probleem.',
    let: 'Seinwoorden zoals “samen is plus” helpen even en misleiden later. Een vast stappenplan zonder nadenken helpt ook weinig.',
    zeg: 'Vertel eens wat er gebeurt, zonder de getallen.', bron: 'Verschaffel e.a. (1994); Verschaffel e.a. (1999)', zoek: 'heuristiek vraagstuk probleemoplossend denken strategie tekening tabel gegeven gevraagd' },
  { id: 'leerproces', g: 'leren', naam: 'Kijken naar de oplossingsweg', kern: 'Hetzelfde juiste antwoord kan op vingers, met een truc of met inzicht gevonden zijn. De weg vertelt wat de volgende stap is.',
    praktijk: ['Vraag “Hoe deed je dat?”, ook bij een juist antwoord.', 'Zoek het patroon in fouten. Eén vaste denkfout vraagt iets anders dan slordigheid.', 'Geef net genoeg hulp en haal ze stap voor stap weg.', 'Volg de lijn: apart aanleren, met ander werk verbinden, gebruiken, en dan pas versnellen.', 'Controleer een week later. Wat vandaag lukt, is nog niet geleerd.'],
    vb: '52 − 38 = 26. Het kind trok telkens het kleinste cijfer van het grootste af. Meer van dezelfde oefeningen helpen dan niet.',
    let: 'Uitleggen hoe je denkt, is op zich al moeilijk. Laat ook tonen of tekenen.',
    zeg: 'Laat eens zien hoe je dat deed.', bron: 'Soderstrom & Bjork (2015); van de Pol e.a. (2010)', zoek: 'handelingsstructuur leersleutels foutenanalyse automatiseren scaffolding zone van naaste ontwikkeling feedback' },
  { id: 'onderzoek', g: 'leren', naam: 'Van ontdekken naar begrijpen', kern: 'Bij wereldoriëntatie en techniek ontdekken kinderen eerst zelf, en brengen ze daarna samen orde in wat ze zagen.',
    praktijk: ['Begin met iets echts: een voorwerp, een proef, een vraag uit de buurt.', 'Laat voorspellen, uitproberen en noteren. Verander telkens maar één ding.', 'Las een denkmoment in: wat zagen we, en hoe komt dat?', 'Verdeel rollen, zodat elk kind iets kan tonen: bouwen, tekenen, meten of vertellen.', 'Spreek af wat vastligt en wat open is.'],
    vb: 'Welke stof houdt een ijsblok het langst koud? Een kind dat weinig schrijft, meet en vertelt. Een ander tekent de grafiek.',
    let: 'Vrij ontdekken zonder begeleiding werkt minder goed. Kinderen met weinig voorkennis hebben vooraf uitleg en woorden nodig.',
    zeg: 'Wat denk je dat er gaat gebeuren, en waarom?', bron: 'Lazonder & Harmsen (2016); Kirschner e.a. (2006)', zoek: 'steam stem wereldoriëntatie onderzoekend leren ontwerpend techniek proefje' },
  { id: 'ouders', g: 'zorg', naam: 'Ouders als partner', kern: 'Achter weinig contact zit zelden weinig interesse. Vaak speelt onzekerheid, tijd of een slechte ervaring mee.',
    praktijk: ['Bel eerst eens met goed nieuws.', 'Vraag: “Wat werkt thuis?” Ouders kennen hun kind het langst.', 'Meeleven, meedoen, meedenken en meebeslissen zijn vier verschillende dingen. Meeleven is al waardevol.', 'Zeg heel concreet wat je vraagt: vijf minuten voorlezen, in welke taal ook.', 'Hou het kort en zonder vaktaal. Voorzie een tolk als dat nodig is.'],
    vb: 'Ouders komen niet naar het oudercontact. Je belt en hoort dat ze in ploegen werken. Een gesprek om half negen ’s ochtends lukt wel.',
    let: 'Hulp van ouders mag nooit een voorwaarde zijn om op school vooruit te kunnen.',
    zeg: 'U kent uw kind het best. Wat moet ik weten?', bron: 'Hoover-Dempsey e.a. (2005); Smith e.a. (2020)', zoek: 'ouderbetrokkenheid oudercontact gezin communicatie tolk drempel' },
  { id: 'kansarmoede', g: 'zorg', naam: 'Leven met weinig geld', kern: 'Armoede is meestal niet te zien. Ze vraagt ruimte in het hoofd van ouders en kinderen, en dat merk je op school.',
    praktijk: ['Vraag je af of een taak geld, materiaal, een rustige plek of een computer vraagt.', 'Hou materiaal en iets om te eten klaar voor iedereen, zonder dat een kind erom moet vragen.', 'Vermijd vragen als “Wat heb je gekregen?” of “Waar ging je naartoe?”', 'Spreek kosten en facturen discreet en vroeg af, en bied een spreidingsplan aan.', 'Blijf veel verwachten van het kind en geef de steun die daarbij hoort.'],
    vb: 'Een kind “vergeet” telkens zijn zwemgerief. De school legt een reservezak klaar voor wie dat wil. Het kind zwemt mee.',
    let: 'Je kan armoede niet aflezen aan gedrag of kleren. Vermoed niets hardop en overleg met het zorgteam of het CLB.',
    zeg: 'Kan elk kind meedoen, ook zonder geld?', bron: 'Klasse (2022)', zoek: 'armoede kansarm ongelijkheid facturen schoolkosten brooddoos huiswerk' },
  { id: 'basis', g: 'relatie', naam: 'De leerkracht als veilige basis', kern: 'Een kind durft leren en ontdekken als het weet dat er iemand is om naar terug te keren.',
    praktijk: ['Wees voorspelbaar: zelfde begroeting, zelfde reactie, ook na een moeilijke dag.', 'Klampt een kind zich vast, geef dan vaste korte contactmomenten in plaats van af te wachten.', 'Duwt een kind je weg, blijf dan rustig aanbieden zonder te trekken.', 'Kondig afwezigheid aan en zeg wie er wel is.', 'Merk iets op dat niets met prestaties te maken heeft.'],
    vb: 'Een kind vraagt tien keer per uur of het juist is. Je spreekt af: “Na oefening 3 en na oefening 6 kom ik langs.” Je komt ook echt.',
    let: 'Je bent geen ouder of therapeut. Gebruik het woord “hechtingsstoornis” nooit op basis van gedrag in de klas.',
    zeg: 'Weet dit kind dat ik terugkom?', bron: 'Verschueren & Koomen (2012); Roorda e.a. (2011)', zoek: 'hechting bowlby band leerkracht leerling claimen afstoten vertrouwen' },
  { id: 'gesprek', g: 'relatie', naam: 'Luisteren, doorvragen en eerlijk kijken', kern: 'We vullen snel in wat een ander bedoelt. Goed luisteren begint met dat merken.',
    praktijk: ['Vraag open en sluit aan bij wat het kind net zei: “Vertel daar eens meer over.”', 'Laat stiltes toe en vat af en toe samen: “Dus je was boos omdat …?”', 'Geef pas raad als je weet wat er is, en vraag eerst of het kind raad wil.', 'Zeg wat je ziet, wat het met je doet en waarom: “Als er geroepen wordt, stop ik met uitleggen, want ik hoor mezelf niet.”', 'Let op je eigen valkuilen: één voorval dat alles kleurt, een vooroordeel of een oude indruk.'],
    vb: '“Hij doet dat altijd.” Je telt een week lang: het gebeurde drie keer, telkens na de turnles. Nu heb je een begin.',
    let: 'Dat actief luisteren mensen het gevoel geeft begrepen te worden, is vooral bij volwassenen onderzocht. Jonge kinderen praten vaak makkelijker terwijl ze iets doen. Beloof nooit dat je alles geheim houdt.',
    zeg: 'Wat heb ik gezien, en wat heb ik erbij bedacht?', bron: 'Weger e.a. (2014)', zoek: 'actief luisteren lsd open vraag doorvragen ik-boodschap feedback observeren interpreteren halo-effect vooroordeel parafraseren' },
  { id: 'gedachten', g: 'welzijn', naam: 'Gebeurtenis, gedachte, gevoel, gedrag', kern: 'Niet enkel wat er gebeurt bepaalt hoe een kind zich voelt, ook wat het erbij denkt.',
    praktijk: ['Teken vier vakjes: wat gebeurde er, wat dacht ik, wat voelde ik, wat deed ik?', 'Neem de angst ernstig en stel dan een onderzoekende vraag: “Wat zou er nog kunnen gebeuren?”', 'Zoek samen een helpende gedachte die geloofwaardig is, niet enkel vrolijk.', 'Oefen wat spannend is in kleine stappen. Altijd vermijden maakt angst meestal groter.'],
    vb: 'Een vriendin zegt niets terug. “Ze is boos op mij” wordt na wat zoeken “misschien hoorde ze mij niet”. Het kind gaat het vragen.',
    let: 'Cognitieve gedragstherapie helpt veel kinderen met een angststoornis, maar dat is werk voor een therapeut. In de klas gebruik je enkel het idee. Is de zorg echt, zoals bij pesten, dan los je die eerst op.',
    zeg: 'Wat dacht je toen dat gebeurde?', bron: 'James e.a. (2020)', zoek: 'abc-schema cognitieve gedragstherapie piekeren angst helpende gedachte 5g faalangst' },
  { id: 'rouw', g: 'welzijn', naam: 'Rouw en verlies', kern: 'Kinderen rouwen in golven. Ze huilen, en spelen vijf minuten later weer. Allebei is gezond.',
    praktijk: ['Verlies is meer dan overlijden. Ook een scheiding, een verhuis of een ziekte hoort erbij.', 'Zeg eerlijk en kort wat er is. Zeg “dood”, niet “ingeslapen”.', 'Hou de gewone klasdag aan en spreek een plek af waar het kind even heen kan.', 'Vraag het kind en de ouders wat de klas mag weten.', 'Noteer moeilijke dagen: verjaardagen, moederdag, vaderdag en de datum zelf.', 'Laat herinneren: een foto, een doosje, een tekening.'],
    vb: 'Een maand na het overlijden van opa barst een kind uit om een gebroken potlood. Je zegt: “Vandaag is alles veel, hè?” en laat het even bij jou zitten.',
    let: 'De meeste kinderen hebben genoeg aan warmte, eerlijke uitleg en vaste gewoontes. Programma’s voor elk rouwend kind leveren gemiddeld weinig op. Loopt een kind lang vast, haal dan het CLB erbij.',
    zeg: 'Je hoeft het niet op te lossen. Je mag er gewoon zijn.', bron: 'Stroebe & Schut (1999); Currier e.a. (2007)', zoek: 'overlijden dood verdriet rouwtaken keirse scheiding verlies duaal proces' },
  { id: 'gezin', g: 'zorg', naam: 'Loyaliteit, scheiding en broers en zussen', kern: 'Een kind blijft trouw aan zijn ouders, ook als het moeilijk loopt. Laat het nooit kiezen.',
    praktijk: ['Praat over beide ouders met respect, ook als er weinig contact is.', 'Bezorg informatie aan beide ouders volgens de afspraken, zodat het kind geen boodschapper wordt.', 'Voorzie twee knutselwerkjes of twee uitnodigingen als het kind dat wil.', 'Vraag bij een broer of zus met een beperking af en toe: “En hoe is het met jou?”', 'Zie de zorg die een kind thuis opneemt en benoem ze.'],
    vb: 'Een meisje zegt altijd dat alles goed gaat. Haar broer heeft veel zorg nodig. In een gesprekje zegt ze: “Ik wil niet ook nog lastig zijn.”',
    let: 'De meeste kinderen met gescheiden ouders of met een broer of zus met een beperking doen het goed. De verschillen in onderzoek zijn gemiddeld klein. Vul dus niets in.',
    zeg: 'Voor wie probeert dit kind te zorgen?', bron: 'Boszormenyi-Nagy & Krasner (1986); Amato (2001); Rossiter & Sharpe (2001)', zoek: 'brussen brus loyaliteitsconflict nagy contextueel echtscheiding plusouder erkenning' },
  { id: 'adhd', g: 'leren', naam: 'ADHD: weten en doen', kern: 'Vaak weet een kind met ADHD best wat het moet doen. Het lukt niet om het op het juiste moment te doen.',
    praktijk: ['Help op de plaats en het moment zelf: een seintje, een kaart, een timer.', 'Reageer snel en vaak. Een beloning op vrijdag is te ver weg.', 'Hou wachten kort of geef er iets te doen bij.', 'Bouw bewegen in als deel van de les, niet als straf of gunst.', 'Benoem sterktes, zoals energie, ideeën en snel iets opmerken. Kinderen met ADHD horen veel kritiek.'],
    vb: 'In plaats van “Let eens op!” leg je je hand op de bladzijde en zeg je: “Deze drie, dan kom ik kijken.” Na twee minuten sta je er.',
    let: 'Snel afgeleid zijn is nog geen ADHD. Slecht slapen, spanning of te moeilijk werk kan er net zo uitzien. Een diagnose is voor de arts of psycholoog.',
    zeg: 'Welke hulp staat er op het moment zelf?', bron: 'Sonuga-Barke (2003); DuPaul e.a. (2012); Gaastra e.a. (2016)', zoek: 'add aandachtstekort hyperactief impulsief afremmen inhibitie concentratie' },
  { id: 'aankunnen', g: 'zorg', naam: 'Kunnen en aankunnen', kern: 'Wat een kind verstandelijk kan, is niet altijd wat het gevoelsmatig aankan. Wie enkel naar het eerste kijkt, vraagt te veel.',
    praktijk: ['Bekijk drie dingen apart: denken, omgaan met anderen en praktische zelfstandigheid.', 'Vraag je af hoeveel nabijheid het kind nodig heeft om iets te doen wat het eigenlijk kan.', 'Hoor je volwassen zinnen, ga dan na of het kind ze begrijpt of naspreekt.', 'Kies materiaal en thema’s die passen bij de leeftijd, met uitleg op maat van het kind.', 'Vertrek van wat al lukt en leer iets bij waar het kind elke dag iets aan heeft.'],
    vb: 'Een jongen van elf kan alleen naar het toilet, maar wil dat je aan de deur blijft staan. Dat is geen luiheid. Je bouwt af van “aan de deur” naar “op de gang”.',
    let: 'Een IQ zegt weinig over welke hulp nodig is. Schat emotionele ontwikkeling niet zelf in, maar overleg met psycholoog of orthopedagoog.',
    zeg: 'Kan het kind dit, en kan het dit ook aan?', bron: 'Schalock e.a. (2016); Thompson e.a. (2009)', zoek: 'verstandelijke beperking overvragen overschatting emotionele ontwikkeling adaptief type 2 zelfredzaamheid kwaliteit van leven' },
  { id: 'horen', g: 'taal', naam: 'Horen en verstaan in de klas', kern: 'Een kind kan geluid horen en toch niet verstaan wat je zegt. Een drukke klas maakt dat veel moeilijker.',
    praktijk: ['Twijfel je? Vraag ouders om het gehoor te laten nakijken. Een oorontsteking kan het gehoor een tijd verminderen.', 'Praat met je gezicht naar de klas, niet naar het bord.', 'Herhaal wat andere kinderen zeggen en wijs aan wie praat.', 'Vraag niet “Heb je het gehoord?”, wel “Wat ga je nu doen?”', 'Plan luisterpauzes. Ingespannen luisteren maakt moe.', 'Gebarentaal is een volwaardige taal, geen hulpmiddel bij gebrek aan beter.'],
    vb: 'Een kind volgt goed in de kring en slecht in de turnzaal. Het ligt niet aan willen: de zaal galmt.',
    let: 'Een hoorapparaat of implantaat maakt het gehoor niet gewoon. Vraag de leerondersteuner of het kind zelf wat hier werkt.',
    zeg: 'Hoort dit kind mij, en verstaat het mij ook?', bron: 'Marschark & Hauser (2012)', zoek: 'gehoor slechthorend doof type 7 cochleair implantaat hoorapparaat gebarentaal lawaai galm' },
  { id: 'icf', g: 'zorg', naam: 'De omgeving telt mee (ICF)', kern: 'Of iemand kan meedoen, hangt niet enkel af van het lichaam. Ook de plek, de mensen en de hulpmiddelen beslissen mee.',
    praktijk: ['Kijk naar vier dingen: het lichaam, wat het kind doet, waar het aan meedoet en wat de omgeving doet.', 'Vraag eerst wat je in de omgeving kan veranderen, en pas dan wat het kind moet leren.', 'Zoek naar meedoen, niet enkel naar aanwezig zijn.', 'Schrijf ook op wat helpt: een vriend, een helling, een rustige gang.'],
    vb: 'Een kind in een rolstoel is scheidsrechter bij elke balsport. Je verandert de spelregels, zodat het mee kan spelen.',
    let: 'Een kader om samen te kijken en te praten. Het zegt niet welke aanpak werkt.',
    zeg: 'Wat in de omgeving maakt dit moeilijk?', bron: 'World Health Organization (2001)', zoek: 'handicap beperking participatie inclusie who sociaal model fysiek visueel rolstoel type 4' },
  { id: 'klok', g: 'rekenen', naam: 'De klok leren lezen', kern: 'Een wijzerklok en een digitale klok vertellen hetzelfde uur op een heel andere manier. Leer ze eerst apart.',
    praktijk: ['Maak verschil tussen hoelang iets duurt en hoe laat het is.', 'Wijzerklok: kijk eerst naar de kleine wijzer (welk uur?) en dan naar de grote (hoe ver ervoor of erna?).', 'Verdeel de klok eerst in twee helften, dan in vier kwartieren, en pas daarna in minuten.', 'Digitaal: het uur dat je ziet, is al begonnen. 7:50 is dus “tien voor acht”, een echte valkuil.', 'Na de middag: leg 17:00 naast vijf uur en koppel het aan het dagverloop.', 'Laat kinderen elkaar opdrachten geven met een klok die ze zelf kunnen draaien.'],
    vb: 'Een kind leest 17:00 als “zeven uur”. Je legt drie foto’s van de dag naast elkaar: ontbijt, middag en vieruurtje. Dan zet het 17:00 bij de juiste foto.',
    let: 'Een kind kan de klok goed lezen en toch geen gevoel hebben voor hoelang tien minuten duren. Dat oefen je apart.',
    zeg: 'Welk uur is al begonnen, en welk uur komt eraan?', bron: 'Burny e.a. (2012)', zoek: 'kloklezen analoog digitaal wijzers kwartier tijdstip tijdsduur uur minuten' },
  { id: 'vraagstuktaal', g: 'rekenen', naam: 'Wat een vraagstuk moeilijk maakt', kern: 'Twee vraagstukken met dezelfde som kunnen sterk verschillen. De opbouw en de woorden maken het moeilijk, niet enkel de getallen.',
    praktijk: ['Kijk wat onbekend is. “4 knikkers en 3 erbij” is makkelijker dan “hoeveel had hij eerst?”.', 'Vraag bij delen: ken je het aantal groepjes, of hoeveel er in één groepje zitten?', 'Wissel af met te veel, te weinig of net genoeg gegevens. Zo leren kinderen echt lezen.', 'Herschrijf de tekst eenvoudiger en hou de som gelijk. Lukt het nu, dan zat het probleem bij de taal.', 'Ga van naspelen, naar leggen met materiaal, naar een eigen tekening of schema.', 'Laat kinderen het schema zelf maken. Een schema invullen vraagt veel minder denkwerk.'],
    vb: '“Sander verliest 5 koekjes. Nu heeft hij er nog 8. Hoeveel had hij er eerst?” Wie enkel “verliest” leest, trekt af. Wie het naspeelt, telt op.',
    let: 'Soorten vraagstukken leren herkennen helpt, maar enkel als kinderen ook begrijpen waarom een schema past. Een lijstje met trucwoorden is geen begrip.',
    zeg: 'Wat weet je al, en wat ontbreekt er?', bron: 'De Corte e.a. (1985); Peltier & Vannest (2017)', zoek: 'vraagstuk sleutelwoord signaalwoord schematiseren verdelingsdeling verhoudingsdeling soorten problemen mathematiseren dramatiseren' },
  { id: 'feedback', g: 'leren', naam: 'Feedback die vooruit helpt', kern: 'Goede feedback beantwoordt drie vragen: waar ga ik naartoe, hoe doe ik het nu en wat is mijn volgende stap?',
    praktijk: ['Toon vooraf hoe goed werk eruitziet, met een voorbeeld.', 'Zeg iets over de taak: “Bij oefening 3 ontbreekt de eenheid.”', 'Zeg iets over de aanpak: “Een tekening kan je hier verder helpen.”', 'Zeg iets over zelf nakijken: “Hoe kan je weten of dit klopt?”', 'Sorteer fouten: niet begrepen, geen aanpak, iets niet gekend, of een rekenfout. Elk vraagt andere hulp.', 'Geef meteen tijd om er iets mee te doen.'],
    vb: 'Onder een vraagstuk staat geen 4/10, maar: “Je plan klopt. Je hebt één getal verkeerd overgeschreven. Zoek het en reken opnieuw.”',
    let: 'Feedback werkt gemiddeld goed, maar de verschillen zijn groot. Een punt of “goed zo” alleen vertelt een kind niet wat het moet doen.',
    zeg: 'Wat is je volgende kleine stap?', bron: 'Hattie & Timperley (2007); Wisniewski e.a. (2020)', zoek: 'feed up feed forward evalueren foutenanalyse toets punten verbeteren zelfregulatie hattie' },
);

/* Verdieping bij de eerste kaders */
const VERDIEPING = {
  zorg: { g: 'zorg', vb: 'Een kind leest traag. Eerst krijgt de hele klas elke dag leestijd, dan oefent het kind mee in een klein groepje, en pas als dat te weinig helpt, komt het CLB erbij.', let: 'De fasen zijn geen trappen die je moet aflopen. Goede basiszorg blijft doorlopen, ook in fase 2 en 3.', erbij: ['Schrijf bij elke stap op wat je probeerde, hoelang en wat het gaf. Dat helpt het volgende gesprek.'] },
  types: { g: 'zorg', let: 'Binnen één type verschillen kinderen sterk. Vertrek dus altijd van wat dit kind nodig heeft.' },
  hgw: { g: 'zorg', vb: 'Niet “kan zich niet concentreren”, wel “heeft taken nodig van vijf minuten, een plek vooraan en een seintje als het afdwaalt”.', let: 'De cyclus kost tijd. Kies één of twee doelen per kind in plaats van alles tegelijk.',
    erbij: ['Vul aan: “Dit kind heeft uitleg nodig die …, opdrachten die …, feedback die …, klasgenoten die …, een leerkracht die …, ouders die …”.', 'Zeg het eens als het kind: “Help mij om …”, “Laat mij zelf …”, “Leer mij …”.', 'Maak het doel klein en zichtbaar: wat zie je het kind doen, hoe vaak, en tegen wanneer?'] },
  udl: { g: 'leren', vb: 'Iedereen mag kiezen: een tekst schrijven, een poster maken of het vertellen. Het kind met dyslexie hoeft geen uitzondering te vragen.', let: 'Keuze werkt enkel als elke weg naar hetzelfde doel leidt.' },
  ef: { g: 'leren', vb: 'Een kind weet perfect wat in de boekentas moet, maar vergeet het om vier uur. Een kaart aan de tas helpt meer dan nog eens uitleggen.', let: 'Losse spelletjes om het geheugen te trainen, helpen nauwelijks voor lezen of rekenen.' },
  cbt: { g: 'leren', vb: 'Je zegt drie dingen na elkaar terwijl kinderen nog overschrijven. Laat eerst schrijven en praat daarna.', let: 'Wie het al kan, heeft last van te veel uitleg. Bouw voorbeelden op tijd af.' },
  edi: { g: 'leren', vb: 'Na twee voorbeelden steekt iedereen zijn wisbordje op. Zes kinderen hebben het fout, dus doe je er nog één samen.', let: 'Directe instructie is geen lange monoloog. Zonder controle van begrip werkt ze niet.' },
  ra: { g: 'zorg', vb: 'Een kind maakt dezelfde toets met voorleessoftware en een kwartier extra tijd. De vragen blijven gelijk.', let: 'Een aanpassing die niemand gebruikt, helpt niet. Vraag het kind zelf of ze werkt.', erbij: ['Onthoud het rijtje: stimuleren, compenseren, remediëren, differentiëren, relativeren en dispenseren. Kies er één uit, niet alles.'] },
  leersteun: { g: 'zorg', vb: 'De leerondersteuner geeft samen met jou de rekenles in plaats van het kind mee te nemen. Jij gebruikt de tip de volgende dag opnieuw.', let: 'Leersteun vervangt de basiszorg van de school niet.' },
  pbs: { g: 'relatie', vb: 'Wie luidop roept, krijgt altijd antwoord. Je antwoordt voortaan enkel bij een hand, en je ziet de hand na twee seconden.', let: 'Belonen zonder te begrijpen waarom het gedrag er is, werkt meestal maar even.', erbij: ['Kijk naar ongeveer vier opmerkingen over wat goed gaat voor één over wat fout gaat. Een vuistregel, geen wet.'] },
  prikkel: { g: 'autisme', vb: 'Het haar kammen is een ramp, tot het kind zelf de borstel vasthoudt en tot tien telt.', let: 'Een kind kan voor geluid heel gevoelig zijn en voor pijn of kou net weinig. Bekijk elk zintuig apart.',
    erbij: ['Te veel: neem de prikkel weg, maak hem voorspelbaar of geef het kind zelf controle.', 'Te weinig: bied prikkels aan. Zoekt het kind ze zelf op zonder dat het stoort, dan hoef je niets te doen.'] },
  zdt: { g: 'welzijn', erbij: ['Wees duidelijk én geef ruimte. Een grens werkt beter als je de reden uitlegt en het kind mee mag denken.'], vb: '“Je maakt deze zes sommen. Kies zelf met welke je begint en of je aan je bank of op de mat werkt.”', let: 'Te veel keuze maakt onzeker. Autonomie is niet hetzelfde als alles vrijlaten.' },
  sel: { g: 'relatie', vb: 'Bij het onthaal wijst elk kind op een schaal van 1 tot 5 hoe het zich voelt. Wie op 5 staat, krijgt eerst even tijd.', let: 'Een lesje per week zonder oefening op de speelplaats verandert weinig.',
    erbij: ['Werk aan drie kringen: ik (mijn gevoel kennen), jij (de ander begrijpen) en wij (samen afspraken maken).', 'Maak het verschil tussen een gevoel en gedrag: boos zijn mag, slaan niet.'] },
};
for (const k of KADERS) { const v = VERDIEPING[k.id]; if (v) Object.assign(k, { g: v.g, vb: v.vb, let: v.let, praktijk: [...k.praktijk, ...(v.erbij || [])] }); KADER[k.id] = k; }

/* ---------- Met een andere bril ----------
   observatie kader > wat dit kader je laat zien of nagaan. Eigen inschatting. */
const BRIL = Object.fromEntries(`
ta1 meertalig > Ga na of het woord ontbreekt, of enkel het Nederlandse woord. Dat zijn twee verschillende vragen.
ta2 horen > Ga na of ze je goed horen en verstaan, zeker bij lawaai. Laat het gehoor nakijken als je twijfelt, en toon wat je zegt.
ta3 schooltijd > Kinderen vergelijken zich vanaf een jaar of acht sterk. Let op of schaamte het spreken nog moeilijker maakt.
ta4 meertalig > Fouten zoals “loopte” tonen dat een regel begrepen is. Herhaal de zin juist en praat verder.
ta5 cbt > Een woord zoeken onder tijdsdruk vult het hele werkgeheugen. Geef vijf tellen stilte voor je helpt.
ta6 meertalig > Een stille periode is normaal. Kijk wat er al begrepen wordt, ook zonder antwoord.
ta7 raam > Zwijgen kan een teken van te veel spanning zijn. Zet geen druk op praten en geef iets te doen.
ta8 begrijpend > Vertellen steunt op verbanden zien. Vraag “en toen?” en “waardoor?” in plaats van “wat nog?”.
ta9 betekenis > Zoek eerst op welk niveau beelden begrepen worden: het echte ding, een foto of een picto.
le1 leesroute > Luister waar het hapert: bij losse letters, bij groepjes letters of bij hele woorden. Elke stap vraagt andere oefening.
le2 leesroute > Oefen twee letters die verward worden eerst apart en ver uit elkaar, en pas later door elkaar.
le6 leesroute > Raden is vaak een slimme omweg als ontcijferen te traag gaat. Oefen de middelste letters van het woord.
le3 leesroute > Lees de tekst eens voor. Begrijpen ze hem dan wel, dan zit het probleem bij het lezen van de woorden.
le7 begrijpend > Zonder leesdoel lijkt alles even belangrijk. Zeg vooraf waarvoor ze de tekst nodig hebben.
le5 leesomgeving > Vermijden zegt vaak iets over eerdere mislukkingen. Laat kiezen, lees samen het begin en praat over het verhaal.
le4 spelling > Sorteer de fouten: hoorweg, regelweg of onthoudweg. Oefen enkel de weg die ontbreekt.
sp1 spelling > De regel kennen is niet hetzelfde als merken wanneer je hem nodig hebt. Oefen het herkennen apart.
sp2 schrijven > Praat of teken eerst. Wie nog ideeën zoekt, kan niet tegelijk op bouw en spelling letten.
sp3 schrijven > Ga na wat blokkeert: geen idee, geen woorden, schrik voor fouten of een vermoeide hand.
sp4 schrijven > Eigen fouten zie je moeilijk. Laat een klasgenoot de tekst voorlezen of uitvoeren.
re4 getalbegrip > Vraag “geef me er zeven” en verspreid ze daarna. Zo zie je of het getal echt iets betekent. Bij oudere kinderen kijk je ook naar breuken op de getallenlijn.
re1 leerproces > Een juist antwoord verbergt soms tellen op de vingers. Vraag hoe ze het vonden.
re2 leerproces > Versnellen heeft pas zin als het inzicht er is. Laat eerst tonen wat 4 × 6 is.
re5 leerproces > Zoek één vaste denkfout, zoals altijd het kleinste cijfer aftrekken. Meer oefeningen lossen die niet op.
re3 probleem > Laat het verhaal navertellen zonder getallen. Lukt dat niet, dan is rekenen nog niet aan de beurt.
re6 meten > Zoek welke stap ontbreekt: vergelijken, een maat voelen of de maat omzetten.
re7 vraagstuktaal > Schrijf hetzelfde vraagstuk eens eenvoudiger. Lukt het dan wel, dan zit de moeilijkheid bij de woorden en niet bij het rekenen.
re8 attributie > Luister naar de uitleg achteraf. “Ik kan dat niet” vraagt een ander antwoord dan “ik was te snel”.
ef3 adhd > Kijk of de aandacht overal wegloopt, of enkel bij bepaalde taken. Geef hulp op het moment zelf, niet achteraf.
aa1 maskeren > Wegdromen kan ook herstel zijn na een drukke voormiddag. Noteer op welk uur het gebeurt.
aa2 ef > Weten wat je moet doen en het afwerken zijn twee dingen. Zoek het punt waarop het stokt.
aa3 feedback > Wie enkel een punt krijgt, kijkt niet terug. Toon vooraf hoe goed werk eruitziet en laat één ding zelf verbeteren.
ef5 adhd > Weten wat mag en op tijd kunnen stoppen zijn twee dingen. Zet een seintje klaar vlak vóór het moeilijke moment.
aa4 cbt > Tel hoeveel nieuwe dingen er in vijf minuten uitleg zitten. Laat na elk stuk even iets doen.
ef1 cbt > Drie stappen onthouden terwijl je al bezig bent, is veel. Laat de stappen zichtbaar staan.
ef2 ef > Uitstel is vaak onduidelijkheid. Vraag “Wat is het eerste dat je hand gaat doen?”
ef4 ef > Opruimen is plannen. Oefen het op een vast moment met een foto van hoe het moet zijn.
ef6 klok > Een uur kunnen lezen is nog niet voelen hoelang iets duurt. Laat eerst schatten en vergelijk dan met de klok.
ef7 autisme > Vasthouden aan één manier geeft houvast. Zeg eerst wat gelijk blijft, en dan pas wat verandert.
ef8 leerproces > Hulp die altijd blijft, houdt klein. Spreek af welke hulp als eerste weg mag.
wh1 attributie > Opgeven volgt vaak uit “het ligt aan mij en het verandert niet”. Koppel elk succes aan wat ze deden.
wh2 welbevinden > Geef de betrokkenheid een cijfer van 1 tot 5 en verander daarna maar één ding: niveau, echtheid of inspraak.
wh3 kansarmoede > Ga discreet na of thuis materiaal, plaats en tijd zijn. Een huistaak vraagt soms meer dan willen.
wh4 aankunnen > Kijk ook naar wat ze gevoelsmatig aankunnen. Iemand kan iets begrijpen en het toch niet alleen durven.
wh5 onderzoek > Snel klaar vraagt een andere vraag, geen extra blad. Geef een open probleem met een echt resultaat.
so2 raam > Als de spanning te hoog is, komt uitleg niet aan. Eerst rust, dan contact, dan praten.
so3 attributie > Wie fouten ziet als bewijs van “niet slim”, neemt geen risico. Toon hoe jij zelf een fout gebruikt.
em1 gedachten > Vraag wat ze denken dat er zal gebeuren. Oefen het spannende in kleine stappen in plaats van het altijd te vermijden.
em2 rouw > Vraag voorzichtig of er iets veranderd is: een overlijden, een scheiding, een verhuis. Verdriet komt bij kinderen in golven.
em3 gezin > Noteer op welke dagen de klachten komen. Spanning thuis of de overgang tussen twee huizen kan meespelen. Laat klachten die blijven ook door een arts bekijken.
em4 moed > Zelfvertrouwen groeit uit iets kunnen en iets betekenen. Zoek een taak waar anderen op rekenen.
em5 maskeren > Een schooldag kan te veel kosten, ook als er in de klas niets te zien is. Vraag welk deel van de dag het zwaarst weegt.
so1 herstel > Straf stopt een ruzie, maar herstelt ze niet. Vraag wie er last van had en wat het goedmaakt.
so4 basis > Durven aansluiten begint bij iemand om naar terug te keren. Spreek een vast moment af waarop jij even langskomt.
so6 autisme > Misverstanden komen van twee kanten. Leg uit wat jij vanzelfsprekend vindt en vraag hoe zij het zagen.
so7 schooltijd > In de derde graad gebeurt uitsluiten vaak stil. Zorg eerst voor veiligheid en zet een slachtoffer niet zomaar samen met de pester.
so8 drama > Let op vaste rollen: wie klaagt aan, wie redt, wie voelt zich slachtoffer? Vraag wat elk zelf kan proberen.
so9 sel > Grenzen voelen en zeggen zijn aparte vaardigheden. Oefen “stop” in een spel, niet midden in een conflict.
so5 gesprek > Tel een week lang wanneer het gebeurt en wat ervoor kwam. “Altijd” blijkt vaak “na de turnles”.
ge1 gezag > Herhaal de grens rustig en kom er later op terug. Uitstel is geen toegeven.
ge2 gezag > In een machtsstrijd verliest iedereen. Zeg één keer wat je verwacht, geef tijd en ga niet mee in de discussie.
ge3 raam > Zorg eerst dat iedereen veilig is. Praten over wat er gebeurde, lukt pas als de spanning gezakt is.
ge4 raam > Weglopen is vaak vluchten voor te veel spanning. Zoek waarvan ze weglopen, niet enkel waarheen.
ge5 herstel > Laat meehelpen om te herstellen wat stuk is. Dat leert meer dan een straf die er los van staat.
ge6 betekenis > Kijk of de plaats duidelijk is op hun niveau: een foto van een stoel, of de stoel zelf.
ge7 betekenis > “Straks” is een moeilijk woord. Toon het wachten met iets dat opraakt.
pr1 prikkel > Lawaai dat je zelf maakt, stoort minder dan lawaai dat je overvalt. Geef controle of kondig het aan.
pr2 prikkel > Beweging zoeken is soms een manier om wakker te blijven. Stoort het niet, laat het dan toe.
pr3 maskeren > Reken in energie: na een druk moment hoort herstel, ook als het moment zelf goed ging.
pr6 prikkel > Laat het kind zelf aanraken, aantrekken of kiezen. Zelf doen voelt anders dan aangeraakt worden.
pr7 prikkel > Honger, volle blaas of vermoeidheid voelen komt niet vanzelf. Koppel vaste momenten aan die signalen.
pr4 autisme > Niet elke verandering is erg, wel elke verrassing. Zeg vooraf wat er anders is en wat gelijk blijft.
pr5 maskeren > Terugtrekken kan herstel zijn. Laat het toe en spreek af hoe en wanneer ze terug aansluiten.
pr8 prikkel > Herhalen kalmeert of geeft plezier. Stop het enkel als het pijn doet of het leren echt belemmert.
pr9 prikkel > Bijten en sabbelen kan rust geven. Bied iets veiligs aan in plaats van enkel te verbieden.
mo1 schrijven > Ga na of het schrift de ideeën in de weg zit. Laat eens mondeling vertellen en vergelijk.
mo2 ra > Minder schrijven kan zonder minder leren. Bepaal wat ze echt moeten tonen.
mo3 leerproces > Toon elke stap apart en laat eerst de laatste stap zelf doen. Zo eindigt elke poging met succes.
fm1 cbt > Een vol blad vraagt al veel voor er iets geleerd is. Maak de plaats waar ze moeten beginnen zichtbaar.
fm2 prikkel > Te hard drukken kan betekenen dat ze hun kracht minder voelen. Laat verschil ervaren op zacht en hard papier.
mo4 welbevinden > Onrustig zitten kan aan de stoel liggen, aan de lengte van de les of aan de taak. Verander één van de drie.
mo5 icf > Bekijk eerst wat je aan het spel, het materiaal of de ruimte kan veranderen, zodat iedereen echt meespeelt.
mo6 presentie > Noteer waar en wanneer het gebeurt, zonder verklaring. Veel vallen laat je ook door een arts of kinesist bekijken.
mo7 maskeren > Kunnen is niet hetzelfde als aankunnen. Verdeel inspanning en rust over de dag, ook op goede dagen.
mo8 leerproces > Doe voor naast het kind, niet ertegenover, en in stukjes. Kijk welk stukje al lukt.
ze1 ouders > Bel zonder verwijt en vraag wat de ochtend moeilijk maakt. Vaak is er een praktische drempel.
ze2 aankunnen > Iets kunnen is nog niet: het alleen aandurven. Bouw nabijheid stap voor stap af en neem enkel over wat nog niet lukt.
ze3 prikkel > Eten is geur, geluid, textuur en gezelschap tegelijk. Verander eerst de plek, niet het eten.
ze4 betekenis > Een stappenplan met picto’s helpt enkel wie picto’s begrijpt. Anders gebruik je de voorwerpen zelf.
ze5 betekenis > Een hele dag in beelden kan te veel zijn. Toon enkel nu en straks, met het echte voorwerp als het nodig is.
`.trim().split('\n').map(r => { const [t, k] = r.split(' '); return [t, { k, zie: r.slice(r.indexOf(' > ') + 3) }]; }));
const BRIL_BIJ = {}; // kader-id -> observaties
for (const [t, b] of Object.entries(BRIL)) (BRIL_BIJ[b.k] ||= []).push(t);
