/* ---------- Didactisch materiaal ----------
   id | naam | icoon | vanaf welke ontwikkelingsleeftijd het meestal zinvol is (inschatting) | wat het is | zelf maken of goedkoop oplossen */
const MATERIAAL = Object.fromEntries(`
stippen|Gekleurde stippen op de grond|circle-dot|1.5|Elk kind heeft een vaste stip om op te staan of te zitten.|Knip cirkels uit antisliponderlegger of gebruik afneembare vloerstickers.
voeten|Voetafdrukken|footprints|1.5|Tonen waar de voeten staan en in welke richting je kijkt.|Trek de schoenen van het kind over, lamineer en kleef vast.
zitmat|Eigen zitmatje of kussen|armchair|1|Een voelbare plaats in de kring, met foto of kleur.|Gebruik tapijtstalen of badmatjes, elk in een andere kleur.
tape|Gekleurde tape op vloer of tafel|scan-line|2|Toont een grens: tot hier, hier wachten, hier staat je bank.|Schilderstape kleeft goed en laat geen sporen na.
verwijzer|Voorwerp als verwijzer|package-open|1|Eén echt voorwerp staat telkens voor één activiteit, zoals een beker voor eten.|Kies iets dat in de activiteit zelf gebruikt wordt en leg het in een vaste mand.
fotos|Foto’s van de eigen klas|image|2|Echte plekken, mensen en spullen die het kind kent.|Neem ze met een effen achtergrond en één ding per foto.
pictos|Pictogrammen|shapes|3|Eenvoudige tekeningen voor activiteiten, stappen en afspraken.|Sclera en ARASAAC bieden gratis pictogrammen aan. Gebruik overal dezelfde reeks.
dagschema|Dagschema met losse kaarten|calendar-days|2|Toont wat komt en wat gedaan is.|Klittenband op een strook karton, met een doosje “klaar” eronder.
eerstdan|Eerst-dan-bord|arrow-right-left|2|Twee vakken: eerst dit, dan dat.|Een half blad, twee stukken klittenband en foto’s of pictogrammen.
stappenstrook|Stappenstrook|list-checks|3|Drie tot vijf stappen op een rij, om af te vinken of om te draaien.|Lamineer een strook en werk met wisstift of wasknijper.
wekker|Kleurentimer|timer|2.5|Je ziet de tijd kleiner worden.|Een zandloper of gratis aftelklok op het bord werkt ook.
zandloper|Zandloper|hourglass|2|Korte tijd die je kan zien en vastnemen.|Kies één, drie en vijf minuten, elk met een eigen kleur.
klaarbak|Begin- en klaarbak|package-check|1.5|Links ligt wat te doen is, rechts komt wat klaar is.|Twee schoendozen in een verschillende kleur.
werkbakjes|Werkbakjes met één taak|boxes|1.5|Alles voor één taak zit in één bak, zonder extra uitleg.|Sorteren, steken, in elkaar passen: met deksels, doppen en doosjes.
wachtkaart|Wachtkaart|hand|2.5|Een kaart om vast te houden zolang het wachten duurt.|Eén duidelijke kleur of een hand, telkens dezelfde.
beurtstok|Beurtvoorwerp|megaphone|2|Wie het vasthoudt, is aan de beurt.|Een knuffel, een houten lepel of een speelgoedmicrofoon.
pauzekaart|Pauzekaart|ticket|3|Het kind toont dat het even weg moet, zonder woorden.|Eén kaart met een foto van de rustige plek.
keuzebord|Keuzebord|layout-grid|1.5|Twee tot zes voorwerpen, foto’s of pictogrammen om uit te kiezen.|Begin met twee echte voorwerpen op een dienblad.
commbord|Communicatiebord of -boek|message-square-text|2|Aanwijzen wat je wil zeggen: eten, stop, help, meer.|Eén blad per plek, zoals de refter of de turnzaal. Vraag de logopedist om mee te kiezen.
spreekknop|Spreekknop|mic|1.5|Een knop die een ingesproken boodschap zegt.|Er bestaan eenvoudige opneemknoppen, en spreekapps op een tablet.
gebaren|Gebaren bij kernwoorden|hand-metal|1|Hetzelfde gebaar bij hetzelfde woord, overal op school.|Kies tien gebaren voor de hele klas en hang de foto’s op.
gevoelskaart|Gevoelskaarten of thermometer|thermometer|3.5|Tonen hoe je je voelt zonder te moeten uitleggen.|Foto’s van het gezicht van het kind zelf, van rustig tot boos.
rusthoek|Rusthoek|sofa|1|Een afgeschermde plek om te bekomen.|Een kast als tussenwand, een kussen en een zachte lamp.
koptelefoon|Geluiddempende koptelefoon|headphones|2|Dempt lawaai tijdens drukke momenten.|Leg er enkele klaar voor de hele klas, dan valt niemand op.
friemel|Friemelmateriaal|puzzle|2|Iets kleins en stils voor de handen.|Een knijpbal, een stuk klittenband onder de tafel of een touw met knopen.
kauw|Kauwmateriaal|smile|1|Veilig alternatief voor kauwen op mouwen of potloden.|Koop dit altijd kant-en-klaar en kindveilig, en overleg met ergotherapeut of logopedist.
zwaarwerk|Zwaar werk|dumbbell|1.5|Duwen, trekken en dragen als beweegopdracht.|Een bak met boeken wegbrengen of een muur “wegduwen”.
wiebel|Wiebelkussen of elastiek aan de stoel|move|3|Laat bewegen toe zonder op te staan.|Span een stuk fietsband tussen de voorste stoelpoten.
beweegkaart|Beweegkaarten|activity|2.5|Eén kaart, één beweging, samen gedaan.|Foto’s van de kinderen zelf in actie.
statafel|Statafel|align-vertical-justify-end|3|Rechtstaand werken als zitten te lang duurt.|Zet een tafel op blokken of gebruik een lage kast.
schermpje|Tafelscherm|panel-top|3|Neemt drukte uit het gezichtsveld weg.|Vouw een stevig karton in drie. Bied het aan, leg het nooit op.
kleurmap|Kleur per vak|folders|4|Elk vak een eigen kleur voor map, schrift en schap.|Gekleurde tape op de rug van schriften volstaat.
inrichtfoto|Foto van hoe het moet|camera|2.5|Toont een nette bank, een volle boekentas of een gedekte tafel.|Kleef de foto op de plek zelf.
wisbord|Wisbordje|square-pen|4|Fouten verdwijnen met één veeg.|Een wit blad in een plastic hoes werkt even goed.
woorddoos|Woorddoos met beelden|archive|2.5|Kernwoorden met beeld of echt voorwerp.|Vul per thema een doos met echte voorwerpen.
praatplaat|Praatplaat|gallery-horizontal|2.5|Een grote prent om samen over te vertellen.|Een foto van een uitstap met de klas.
vertelkaart|Vertelkaarten: wie, waar, wat|book-image|4|Beelden die de volgorde van een verhaal tonen.|Vier foto’s van iets dat de klas samen deed.
zinskaart|Zinnen om af te maken|text-cursor-input|5|Een halve zin die op weg helpt.|Schrijf ze op stroken en laat ze op de bank liggen.
klankkaart|Klank- en letterkaarten|a-large-small|4.5|Letter, beeld en gebaar op één kaart.|Gebruik de kaarten van de leesmethode, ook in de volgende jaren.
voelletters|Voelbare letters en cijfers|fingerprint|4|Letters om met de vinger te volgen.|Plak ze uit schuurpapier of span touw in de vorm.
leesliniaal|Leesliniaal of kaartje met venster|scan-text|5.5|Toont enkel de regel die je leest.|Knip een venster uit gekleurd karton.
leestekst|Korte tekst op niveau|file-text|5.5|Kort, met grote letters en veel wit.|Kies een onderwerp dat past bij de echte leeftijd.
voorlees|Voorleessoftware of luisterboek|book-audio|3|De tekst wordt hardop gelezen.|Vraag bij Luisterpunt wat er gratis kan.
regelkaart|Regelkaart spelling|spell-check|6|Eén regel, één voorbeeld, één beeld.|Laat het kind het voorbeeld zelf kiezen.
schrijfschema|Schrijfschema|layout-list|6|Vakken voor begin, midden en einde.|Drie gekleurde blaadjes die je kan verschuiven.
toetsenbord|Laptop of tablet om op te typen|laptop|5|De inhoud telt, niet het handschrift.|Oefen eerst het aanmelden en opslaan.
rekenrek|Rekenrek|align-justify|4|Twee keer tien kralen, in groepjes van vijf.|Rijg twee keer tien kralen aan een touw op karton.
blokken|Staafjes en blokjes|cuboid|4|Eenheden, tientallen en honderdtallen om vast te nemen.|Bundel tien rietjes met een elastiekje.
getallenlijn|Getallenlijn|move-horizontal|5|Toont waar een getal ligt.|Kleef ze op de grond, dan kan je erop stappen.
tienveld|Tienveld of eierdoos|egg|3.5|Hoeveelheden tot tien in één blik.|Een eierdoos van tien met pingpongballen.
tafelkaart|Tafelkaart|table|6.5|Neemt het rekenwerk weg als het doel iets anders is.|Laat het kind schrappen wat het al kent.
strookmodel|Rekenstroken|rows-3|6|Een verhaal tekenen als lange en korte stroken.|Knip stroken uit gekleurd papier.
ruitjes|Ruitjes- of kolommenpapier|grid-3x3|6|Houdt cijfers en letters op hun plaats.|Druk grote ruitjes af.
geld|Echte munten en winkeltje|coins|4|Betalen met echt geld en echte verpakkingen.|Bewaar lege dozen en kleef er ronde prijzen op.
klok|Oefenklok|clock|5.5|Een klok waarvan je de wijzers zelf draait.|Hang foto’s van het dagverloop rond een echte klok.
meetgerei|Meetlat, maatbeker en weegschaal|ruler|5|Echt meten, wegen en gieten.|Kook samen, met een recept in beelden.
dobbel|Spel met dobbelsteen|dices|4|Oefenen in spelvorm, met beurten.|Kies een spel zonder verliezer om te beginnen.
potloodgreep|Aangepast potlood of greepje|pencil|3.5|Dikker, driehoekig of met een zachte greep.|Schuif een stuk isolatiebuis over het potlood.
schuin|Schuin schrijfvlak|triangle-right|4|Brengt het blad naar het kind toe.|Een brede ringmap, plat gelegd.
lijnen|Gekleurde of voelbare lijnen|notebook-text|4.5|Tonen waar je begint en stopt met schrijven.|Trek de lijn over met gekleurde lijm en laat ze drogen.
klei|Klei, wasknijpers en kralen|hand-grab|2|Maakt handen sterker en preciezer.|Zoutdeeg is goedkoop. Let op als een kind dingen in de mond steekt.
schaar|Aangepaste schaar|scissors|3|Verende of linkshandige schaar.|Oefen eerst met knippen in rietjes en stroken klei.
sluitbord|Oefenbord met rits en knopen|shirt|2.5|Sluitingen oefenen zonder haast.|Naai of kleef een oude jas op een plank.
parcours|Beweegparcours|route|2|Vaste volgorde van hoepel, bank en mat.|Leg pijlen of voetafdrukken van post naar post.
bal|Zachte grote bal|volleyball|2|Traag, licht en zonder pijn.|Een strandbal die niet helemaal is opgeblazen.
fotostappen|Foto’s van de beweging|images|3|Houding na houding, in volgorde.|Neem de foto’s van het kind of een klasgenoot.
eetgerei|Aangepast eetgerei|utensils|1.5|Antislipmatje, dikke lepel, makkelijke brooddoos.|Rubberen onderlegger en een elastiek rond de steel.
wegwijzer|Foto’s en kleuren op de deuren|signpost|2.5|Toont welk lokaal wat is.|Dezelfde foto op de deur en op het dagschema.
speelkaart|Speelkaarten voor de speelplaats|toy-brick|3|Tonen wat je kan spelen en met hoeveel.|Foto’s van echte spelletjes aan een ring.
verhaalstrip|Sociaal verhaal of strip|book-open|4|Legt een situatie uit in beelden en korte zinnen.|Teken poppetjes met een praatwolk en een denkwolk.
rolkaart|Rolkaarten|id-card|5|Elk kind heeft een zichtbare taak in de groep.|Foto van de taak aan een koord.
beloonkaart|Spaarkaart|star|3|Toont hoeveel nog, en waarvoor.|Drie tot vijf vakjes. Neem nooit iets af dat verdiend is.
trots|Trotsboek|book-heart|3|Foto’s van wat lukte.|Plak elke week één foto met één zin.
afspraakbeeld|Afspraken in beeld|shield-check|2.5|Toont wat je wél doet.|Foto’s van de eigen klas die het voordoet.
stemmeter|Stemmeter|volume-2|3.5|Toont hoe luid het mag: stil, fluisteren, praten.|Drie gekleurde cirkels en een wasknijper.
heenweer|Heen-en-weerboekje|book-user|1|Verbindt thuis en school, met foto’s.|Eén foto en één zin per dag volstaan.
bijhoud|Observatieblad|clipboard-list|0|Noteert wat eraan voorafging, wat je zag en wat erna kwam.|In deze app: bewaar elke keer een observatie.
verdiep|Verdiepende opdrachten|mountain|6|Puzzels, onderzoek en open vragen.|Een doos met tien opdrachten die niet snel af zijn.
planner|Weekplanner of agenda|calendar-check|6|Wat moet wanneer klaar zijn?|Eén week op één blad, in vaste kleuren.
`.trim().split('\n').map(r => { const [id, naam, icoon, van, wat, maak] = r.split('|'); return [id, { id, naam, icoon, van: +van, wat, maak }]; }));
