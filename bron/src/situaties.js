/* ---------- Herkenbare situaties, helemaal uitgewerkt ----------
   niv: niveaus; bt: types waar ze vaak voorkomt (leeg = overal); van: ontwikkelingsleeftijd vanaf wanneer het voorstel meestal past.
   Een id verandert nooit, want bewaarde trajecten verwijzen ernaar. */
const FASEN = ['Klaarzetten', 'Eerste dag', 'Eerste week', 'Na twee weken'];
const SITUATIE = {};
const situatie = (id, naam, icoon, niv, bt, van, tags, waar, re, zin, advies, vragen, kader, theorie, mogelijk, stappen, mat) =>
  SITUATIE[id] = { id, naam, icoon, niv: niv.split(' '), bt: bt.split(' ').filter(Boolean), van, tags: tags.split(' '), waar, re, zin, advies, vragen, kader, theorie, mogelijk, stappen, mat: mat.split(' ') };

situatie('rij', 'In de rij blijven staan', 'footprints', 'klas kind', 't2 t9', 1.5, 'ge6 ge7', 'overgang', /\b(rij|rijen)\b|op (hun|zijn|haar|de) (plaats|plek) (kunnen )?(blijven )?staan/i,
  'De kinderen kunnen niet op hun plaats blijven staan in de rij.',
  'Maak de plaats zichtbaar en het wachten kort. Een stip op de grond zegt meer dan “ga mooi in de rij staan”.',
  ['Weet elk kind waar het moet staan, ook zonder jouw stem?', 'Hoelang duurt het van de eerste in de rij tot het vertrek?', 'Wie staat er telkens naast wie als het misloopt?'],
  'prikkel', 'In een rij komt alles samen: wachten, dicht bij anderen staan en niet weten hoelang nog. Voor kinderen die moeilijk vooruitkijken in de tijd is “even wachten” leeg. Een vaste plek en een zichtbaar einde vullen dat in.',
  ['Stippen of voetafdrukken met de foto van het kind', 'Laat de rij in twee kleine groepjes vertrekken', 'Geef wie moeilijk staat een taak: deur openhouden of een bak dragen', 'Zing één vast lied dat precies zolang duurt als het wachten'],
  ['Kleef voor elk kind een stip met foto, minstens een armlengte uit elkaar.', 'Laat elk kind zijn stip zoeken op een rustig moment. Sta er tien tellen en stop voor het misgaat.', 'Doe hetzelfde bij elk vertrek. Benoem wie op de stip staat en vertrek meteen.', 'Laat de foto’s weg als iedereen de plek kent. Bouw het wachten op tot één minuut.'], 'stippen voeten wachtkaart zwaarwerk');
situatie('kring', 'Blijven zitten in de kring', 'circle-dot', 'klas kind', '', 1.5, 'ge6 aa4 pr2', 'groep', /\bkring/i,
  'In de kring blijven enkele kinderen niet zitten. Ze schuiven, liggen of lopen weg.',
  'Maak de kring korter en geef iets te doen. Verleng pas als het korte stuk lukt.',
  ['Na hoeveel minuten begint het schuiven?', 'Hoeveel van die tijd is een kind zelf bezig, en hoeveel luistert het enkel?', 'Zit het kind goed: voeten op de grond, genoeg ruimte?'],
  'ef', 'Stilzitten en luisteren vragen tegelijk aandacht en rem. Hoe jonger het kind in zijn ontwikkeling, hoe korter dat lukt. Zelf iets doen haalt een deel van die last weg.',
  ['Matjes met foto in een halve cirkel, naar jou gericht', 'Afwisselen: luisteren, bewegen, iets vastnemen', 'Een afgesproken plek achter de kring waar rechtstaan mag', 'Een zandloper die toont hoelang nog'],
  ['Meet één dag hoelang de kring nu goed gaat. Leg matjes met foto klaar.', 'Hou de kring één minuut korter dan wat lukt. Eindig met iets leuks.', 'Laat elk kind minstens één keer iets vastnemen, tonen of doen.', 'Voeg telkens één minuut toe. Zakt het terug, ga dan één stap terug.'], 'zitmat zandloper beurtstok wiebel');
situatie('omkleden', 'Omkleden voor turnen of zwemmen', 'shirt', 'klas kind', '', 2, 'ze2 pr4 mo3', 'turnen', /omkleed|omkleden|kleedkamer|zwem/i,
  'Het omkleden voor de turnles duurt heel lang en eindigt vaak in tranen.',
  'Zet kleren in de volgorde van aantrekken en help enkel bij de laatste stap die niet lukt.',
  ['Welke stap lukt niet: volgorde, sluitingen of doorwerken?', 'Is de kleedkamer te luid, te koud of te vol?', 'Doet thuis iemand anders het in zijn plaats?'],
  'cbt', 'Omkleden is een lange reeks kleine handelingen. Wie telkens moet nadenken over wat volgt, raakt de draad kwijt. Een vaste volgorde die je kan zien, maakt ruimte voor het doen zelf.',
  ['Eén mat of stoel per kind, met een bak voor de schoenen', 'Gemakkelijke kleren op turndagen, afgesproken met thuis', 'Vijf minuten vroeger beginnen met een klein groepje', 'Vooraan of achteraan beginnen: doe alles samen en laat het kind enkel de laatste stap zelf doen'],
  ['Neem foto’s van de kleren in volgorde. Vraag thuis om kleren zonder moeilijke sluitingen.', 'Laat drie kinderen eerst gaan. Leg de kleren klaar en wijs de foto’s aan.', 'Doe telkens een stap minder zelf. Prijs de stap die het kind alleen deed.', 'Haal de foto weg van wat vanzelf gaat. Geef de foto’s mee voor thuis.'], 'fotostappen stappenstrook sluitbord');
situatie('refter', 'Te veel lawaai in de refter', 'utensils', 'kind klas', '', 1, 'pr1 ze3 pr3', 'refter', /refter|eetzaal|middageten|brooddoos/i,
  'In de refter houdt het kind de handen op de oren en eet het bijna niets.',
  'Verander eerst de plek en het moment. Eten lukt pas als het lichaam rustig is.',
  ['Eet het kind wel op een rustige plaats?', 'Gaat het om lawaai, om geur, of om wat er in de brooddoos zit?', 'Wie zit er rond het kind en kan dat vast worden?'],
  'prikkel', 'Lawaai, geuren en beweging komen in de refter tegelijk. Wie gevoelig is voor prikkels, heeft dan geen ruimte meer om te proeven, te kauwen of te merken dat er honger is.',
  ['Een vaste plaats aan de rand, met de rug naar de muur', 'Tien minuten eerder of later eten met een maatje', 'Een koptelefoon tijdens het drukste deel', 'Viltjes onder de stoelen en een stemmeter op tafel'],
  ['Kies een vaste plaats aan de rand en kleef er een foto. Leg een koptelefoon klaar.', 'Ga vijf minuten vóór de groep binnen. Eet samen iets wat het kind kent.', 'Hou plaats en maatje elke dag gelijk. Noteer wat gegeten is.', 'Bekijk of de koptelefoon minder lang op kan. Blijft het eten beperkt, bespreek dat met ouders en CLB.'], 'koptelefoon zitmat stemmeter eetgerei');
situatie('toilet', 'Te laat of niet naar het toilet gaan', 'hand', 'kind', 't2 t4 t9', 1.5, 'ze2 pr7 ta9', 'heledag', /natte broek|broek nat|(niet|te laat|telkens) naar (het )?toilet|plast|zindelijk|pamper|luier/i,
  'Het kind heeft vaak een natte broek en zegt niet dat het naar het toilet moet.',
  'Werk met vaste tijden en één teken voor “toilet”. Wacht niet tot het kind het zelf vraagt.',
  ['Op welke uren gebeurt het? Noteer dat een week.', 'Kan het kind op een of andere manier “toilet” zeggen, tonen of gebaren?', 'Is er een medische reden uitgesloten?'],
  'hgw', 'Naar het toilet gaan vraagt drie dingen: het voelen, het duidelijk maken en de handelingen kennen. Kijk welke van de drie ontbreekt. Straf of schaamte maakt het moeilijker.',
  ['Een vast ritme, bijvoorbeeld na elke speeltijd', 'Een pictogram, voorwerp of gebaar dat overal hetzelfde is', 'Foto’s van de stappen in het toilet, op ooghoogte', 'Een tas met reservekleren die het kind zelf haalt'],
  ['Noteer vijf dagen wanneer het kind gaat of nat is. Overleg met thuis over woord en gebaar.', 'Ga op de uren die uit je lijst komen. Toon telkens het teken.', 'Hou hetzelfde ritme. Prijs het gaan, niet enkel het resultaat.', 'Laat het kind het teken zelf geven. Is er geen verandering of is er pijn, laat ouders dan de huisarts raadplegen.'], 'gebaren stappenstrook verwijzer heenweer');
situatie('aankomst', 'Gespannen uit de bus of aan de poort', 'route', 'kind', '', 1.5, 'so2 pr4 pr3', 'aankomst', /\bbus\b|busrit|aan de poort|komt .{0,20}(boos|gespannen|overstuur) (aan|binnen|toe)|’s morgens|'s morgens/i,
  'Het kind komt elke ochtend gespannen uit de bus en ontploft bij de eerste vraag.',
  'Stel de eerste tien minuten geen vragen. Geef een vaste landingsplek en een vaste activiteit.',
  ['Wat gebeurde er vóór school: slaap, ontbijt, busrit?', 'Hoeveel mensen spreken het kind aan voor het in de klas is?', 'Wat doet het kind vanzelf als het tot rust komt?'],
  'prikkel', 'Spanning stapelt zich op. Een lange busrit of een moeilijke ochtend telt mee, ook als je ze niet zag. Een kind dat al vol zit, reageert op een kleine vraag alsof ze groot is.',
  ['Een vast persoon die wacht aan de bus', 'Rechtstreeks naar de klas, niet over de speelplaats', 'Tien minuten zwaar werk, tekenen of muziek', 'Een heen-en-weerboekje of kort bericht over de ochtend'],
  ['Spreek af wie wacht. Zet een rustige plek klaar met één vaste activiteit.', 'Zeg enkel goeiemorgen en wijs de plek. Wacht tot het kind zelf contact zoekt.', 'Doe elke ochtend hetzelfde. Noteer hoelang het duurt voor het kind klaar is.', 'Voeg na de landing één korte opdracht toe. Overleg met de busbegeleiding wat daar helpt.'], 'rusthoek zwaarwerk heenweer dagschema');
situatie('uitstap', 'Een uitstap voorbereiden', 'signpost', 'klas kind', '', 2, 'pr4 em1 ge4', 'overgang', /uitstap|excursie|schoolreis|op reis|zeeklas|bosklas|boerderij/i,
  'Bij elke uitstap raakt het kind in paniek of loopt het weg van de groep.',
  'Toon de dag vooraf in foto’s en zeg ook wat niet zeker is. Geef één volwassene en één rustplek.',
  ['Welk deel is het moeilijkst: vertrek, bus, wachten of drukte?', 'Weet het kind hoe de dag eindigt?', 'Wat doen jullie als het kind er weg wil?'],
  'hgw', 'Op een uitstap vallen alle vaste punten weg. Wat jij spannend en leuk vindt, kan voor een kind vooral onbekend zijn. Vooraf zien wat komt, geeft een deel van die vaste punten terug.',
  ['Een boekje met foto’s van bus, plek, eten en terugkomst', 'Een kaart “dit weten we nog niet” voor wat kan veranderen', 'Een opvallend hesje en een vaste begeleider per klein groepje', 'Een halve dag meegaan als hele dag nog te veel is'],
  ['Zoek foto’s van de plek en maak een boekje van zes bladen. Spreek een rustplek af.', 'Lees het boekje samen, drie dagen vooraf en elke dag opnieuw.', 'Streep onderweg af wat voorbij is. Toon telkens wat nu komt.', 'Kijk terug met foto’s. Bewaar het boekje als voorbeeld voor de volgende uitstap.'], 'fotos dagschema verhaalstrip koptelefoon');
situatie('naspeeltijd', 'Onrust na de speeltijd', 'refresh-cw', 'klas kind', '', 2, 'pr4 ef2 so2', 'overgang', /na (de|elke) (speeltijd|pauze|middag)/i,
  'Na de speeltijd duurt het meer dan tien minuten voor iedereen aan het werk is.',
  'Leg een vaste brug tussen buiten en werken: binnenkomen, zitten, dezelfde rustige start.',
  ['Wat brengen ze mee naar binnen: ruzie, dorst, zweet, een half spel?', 'Weten ze bij het binnenkomen wat ze moeten doen, zonder uitleg?', 'Begin jij zelf meteen, of ben je nog bezig met iets anders?'],
  'pbs', 'Een routine is pas een routine als niemand er nog over moet nadenken. Dat vraagt dat je ze aanleert en oefent, net als een rekenstap. Daarna spaar je elke dag minuten uit.',
  ['De eerste opdracht staat al op het bord', 'Water drinken en drie minuten voorlezen met gedimd licht', 'Een vast plekje om een ruzie kort op te schrijven of te tekenen', 'Wie rustig zit, krijgt een knikje, geen preek voor de rest'],
  ['Kies drie stappen: jas, water, zitten. Neem er foto’s van.', 'Doe de stappen voor en oefen ze twee keer, ook als het goed gaat.', 'Begin elke keer binnen één minuut met hetzelfde: voorlezen of een korte opdracht.', 'Meet opnieuw hoelang het duurt. Laat een kind de routine leiden.'], 'inrichtfoto stappenstrook voorlees wekker');
situatie('stoppen', 'Stoppen met de tablet of iets leuks', 'laptop', 'kind klas', '', 2, 'so2 pr4 ge2', 'overgang', /tablet|ipad|computer|stoppen met|afgeven|spelen stop|opruimen/i,
  'Als de tablet weg moet, begint het kind te roepen en te slaan.',
  'Toon het einde vóór het er is en leg klaar wat daarna komt. Neem de tablet niet onverwacht af.',
  ['Hoe weet het kind nu dat het bijna gedaan is?', 'Is wat erna komt duidelijk, en is het de moeite?', 'Is er een natuurlijk einde, zoals het einde van een filmpje?'],
  'ef', 'Stoppen met iets leuks vraagt dat je schakelt en je rem gebruikt, net op het moment dat je daar geen zin in hebt. Een waarschuwing in woorden is snel weg. Een timer en een volgende stap blijven zichtbaar.',
  ['Een kleurentimer naast de tablet', 'Afspreken in stuks: nog één filmpje, niet nog vijf minuten', 'Het kind legt de tablet zelf in een doos met foto', 'Na het stoppen eerst iets neutraals, niet meteen het moeilijkste'],
  ['Zet timer, klaarbak en eerst-dan-bord klaar. Kies iets haalbaars voor “dan”.', 'Oefen met een korte beurt van drie minuten en iets leuks erna.', 'Toon telkens hetzelfde signaal, twee minuten en één minuut vooraf.', 'Maak de beurt langer. Lukt stoppen drie keer op vier, laat dan het eerste signaal weg.'], 'wekker eerstdan klaarbak');
situatie('vervanger', 'Een vervanger in de klas', 'user', 'kind klas', '', 3, 'pr4 em1 so2', 'heledag', /vervang|juf (is )?ziek|meester (is )?ziek|andere (juf|meester|leerkracht)|interim/i,
  'Als er een vervanger is, loopt de dag helemaal mis.',
  'Maak een map met één blad per kind dat het nodig heeft. De dag blijft dan dezelfde, ook als de persoon anders is.',
  ['Welke drie gewoontes maken voor dit kind het verschil?', 'Wie kent het kind en kan die ochtend kort langskomen?', 'Hoe hoort het kind dat er iemand anders is?'],
  'zorg', 'Voor sommige kinderen is de vertrouwde leerkracht het schema. Valt die weg, dan valt ook de voorspelbaarheid weg. Hoe meer van je aanpak in beeld en op papier staat, hoe minder ze aan één persoon hangt.',
  ['Een foto van de vervanger op het dagschema', 'Een blad “zo help je mij”, samen met het kind gemaakt', 'Een vaste collega die om negen uur binnenspringt', 'Dezelfde ochtendstart, wie er ook staat'],
  ['Schrijf op één blad: dit helpt, dit niet, dit doe je als het misloopt.', 'Overloop het blad met een collega en test of het zonder uitleg duidelijk is.', 'Laat een collega één les geven met het blad terwijl jij in de buurt bent.', 'Vul aan wat ontbrak. Leg het blad op een vaste plek en spreek af wie het bijhoudt.'], 'dagschema fotos afspraakbeeld');
situatie('groepswerk', 'Groepswerk dat ontspoort', 'users', 'klas kind', '', 4.5, 'so8 so5', 'groep', /groepswerk|samenwerk|groepje/i,
  'Bij groepswerk doet één kind alles en maken de anderen ruzie.',
  'Begin met twee, geef elk een rol en maak de opdracht zo dat je elkaar echt nodig hebt.',
  ['Weet elk kind wat zijn deel is?', 'Kan de taak ook door één kind gemaakt worden?', 'Is samenwerken zelf ooit aangeleerd, los van de leerstof?'],
  'sel', 'Samenwerken is een vaardigheid, geen gevolg van tafels die tegen elkaar staan. Het werkt beter als de groep één doel heeft en elk kind apart verantwoordelijk is voor een stuk.',
  ['Duo’s in plaats van groepen van vier', 'Rolkaarten met een zin die je kan gebruiken', 'Eén blad en één potlood per duo', 'Vijf minuten nabespreken: wat deed je maatje goed?'],
  ['Kies een taak die de kinderen al kunnen. Maak twee rolkaarten.', 'Doe met een kind voor hoe je overlegt. Werk tien minuten in duo’s.', 'Herhaal drie keer met hetzelfde duo en wissel de rollen.', 'Maak groepen van drie, enkel als de duo’s vlot werken.'], 'rolkaart zinskaart wekker');
situatie('toets', 'Blokkeren bij een toets', 'triangle-alert', 'kind', '', 5.5, 'so3 re8 em3', 'zelfstandig', /toets|examen|blokkeer|black-?out/i,
  'Bij een toets blokkeert het kind, ook als het de leerstof thuis kent.',
  'Haal eerst tijdsdruk en onverwachte vragen weg. Oefen dan de start van de toets, niet enkel de leerstof.',
  ['Kent het kind de leerstof echt als je het mondeling vraagt?', 'Wat zegt het kind tegen zichzelf net voor de toets?', 'Wat gebeurt er thuis en in de klas na een zwak punt?'],
  'ra', 'Spanning neemt plaats in die je nodig hebt om na te denken. Het kind presteert dan onder wat het kan. Een aanpassing in tijd, plaats of vorm is een redelijke aanpassing: de leerstof blijft dezelfde.',
  ['Beginnen met een vraag die zeker lukt', 'Een voorbeeldtoets in dezelfde vorm', 'Meer tijd of minder vragen over hetzelfde doel', 'Mondeling laten aanvullen wat niet op papier kwam'],
  ['Maak een oefentoets van vijf vragen, de eerste heel haalbaar.', 'Maak de eerste vraag samen. Vraag daarna hoe gespannen het voelde, van 1 tot 5.', 'Oefen drie keer dezelfde start: ademen, naam, eerste vraag.', 'Geef een echte korte toets met dezelfde start. Vergelijk het cijfer van spanning.'], 'gevoelskaart trots wisbord');
situatie('weglopen', 'Weglopen uit de klas', 'route', 'kind', '', 1.5, 'ge4 pr3 ge2', 'heledag', /weglop|wegloop|(loopt|lopen) .{0,40}(klas|lokaal) uit|loopt .{0,20}\bweg\b|lopen .{0,20}\bweg\b|vlucht/i,
  'Het kind loopt meerdere keren per week de klas uit.',
  'Zorg eerst voor veiligheid, zoek dan waarvoor het kind wegloopt. Geef een toegestane manier om weg te kunnen.',
  ['Waar loopt het kind naartoe, of waarvan weg?', 'Wat was de laatste vraag of verandering voor het vertrok?', 'Wie gaat mee en wie blijft bij de groep?'],
  'pbs', 'Weglopen werkt: het haalt het kind meteen uit een situatie die te veel is. Enkel verbieden neemt de reden niet weg. Een kaart en een vaste plek geven hetzelfde resultaat op een veilige manier.',
  ['Een pauzekaart die altijd mag, zonder uitleg', 'Eén vaste plek met een volwassene in zicht', 'Een plaats dicht bij de deur, zodat weggaan rustig kan', 'Een afspraak over wie zoekt en wie belt, op papier'],
  ['Spreek vandaag af wie volgt en wie opvangt. Kies de vaste plek. Doe geen deuren op slot.', 'Oefen de pauzekaart op een rustig moment: geven, gaan, terugkomen.', 'Bied de kaart aan bij de eerste tekenen van spanning. Noteer telkens wat eraan voorafging.', 'Zoek het patroon in je notities en maak dat ene moment gemakkelijker.'], 'pauzekaart rusthoek bijhoud');
situatie('brandoefening', 'Brandoefening of luid alarm', 'ear', 'klas kind', '', 2, 'pr1 pr4 em1', 'overgang', /brandoefening|alarm|evacuatie|sirene/i,
  'Bij een brandoefening raakt het kind helemaal overstuur van het alarm.',
  'Oefen de weg zonder geluid en voeg het geluid later en zacht toe. Een kind mag weten dat het een oefening is.',
  ['Weet de directie dat dit kind vooraf iets moet horen?', 'Is er een vaste volwassene voor dit kind bij een echte evacuatie?', 'Waar staat de koptelefoon, en kan je die onderweg nemen?'],
  'prikkel', 'Een alarm is gemaakt om te doen schrikken. Voor een kind dat gevoelig is voor geluid, kan het pijn doen. Door de handelingen los van het geluid aan te leren, blijft er iets vertrouwd over op het moment zelf.',
  ['Een kort verhaal in beelden: geluid, rij, buiten, terug', 'Het geluid eerst stil afspelen in de klas', 'Een koptelefoon aan de haak bij de deur', 'De eerste keer buiten wachten terwijl het alarm gaat'],
  ['Vraag de datum van de oefening. Hang een koptelefoon bij de deur.', 'Wandel de vluchtweg zonder geluid, als een spel.', 'Herhaal de weg twee keer. Speel het geluid heel zacht af, met de koptelefoon in de hand.', 'Doe mee met de echte oefening. Bespreek meteen daarna wat goed ging.'], 'koptelefoon verhaalstrip fotostappen');
situatie('beginnen', 'Niet beginnen aan een taak', 'play', 'kind', '', 3, 'ef2 ef8 ef1', 'zelfstandig', /begint .{0,15}niet|begint niet|niet beginnen|op gang|treuzel|telkens hulp/i,
  'Bij zelfstandig werk begint het kind niet, tot ik ernaast kom staan.',
  'Maak de eerste stap zo klein dat ze binnen een minuut lukt, en kom daarna vast terug.',
  ['Kan het kind zeggen wat de opdracht is?', 'Is het niet kunnen, niet weten hoe, of niet durven?', 'Wat gebeurt er als niemand komt?'],
  'ef', 'Beginnen is een aparte vaardigheid. Je moet de opdracht vasthouden, een eerste stap kiezen en iets anders loslaten. Wie daar hulp bij krijgt, werkt vaak vlot verder.',
  ['Samen de eerste oefening, dan “ik kom terug na de derde”', 'Drie stappen op een strook, met materiaal als eerste', 'Een timer van vijf minuten voor de eerste oefeningen', 'Een teken op de bank: ik werk, ik heb hulp nodig'],
  ['Maak een strook met drie stappen. Duid de eerste drie oefeningen aan.', 'Lees de strook samen. Maak oefening één samen en ga dan weg.', 'Kom telkens terug na de derde oefening. Zeg wat gelukt is.', 'Laat het kind zelf de eerste stap aanduiden. Kom pas na de vijfde oefening.'], 'stappenstrook wekker klaarbak');
situatie('roepen', 'Antwoorden door de klas roepen', 'megaphone', 'kind klas', '', 3, 'ef5 so5 ge7', 'instructie', /roept|roepen|door de klas|vinger op/i,
  'Tijdens de uitleg roept het kind telkens het antwoord voor de anderen kunnen nadenken.',
  'Geef iedereen tegelijk iets te doen, dan hoeft niemand te roepen. Benoem het wachten dat wel lukt.',
  ['Hoe vaak krijgt het kind een beurt zonder te roepen?', 'Reageer je op het roepen of op de vinger?', 'Roept het kind omdat het bang is het te vergeten?'],
  'ef', 'Een antwoord inhouden vraagt rem en geheugen tegelijk. Als roepen af en toe een beurt oplevert, blijft het bestaan. Een vaste manier waarop iedereen antwoordt, haalt dat weg.',
  ['Wisbordjes: iedereen schrijft, dan pas tonen', 'Een beurtvoorwerp of naamkaartjes', 'Drie beurtblokjes per les om zelf in te zetten', 'Vijf tellen denktijd die je hardop aftelt'],
  ['Leg wisbordjes klaar. Spreek één teken af voor “denken” en één voor “tonen”.', 'Oefen het teken met drie heel gemakkelijke vragen.', 'Gebruik het bij elke instructie. Negeer het roepen, knik bij het wachten.', 'Tel nog eens hoe vaak er geroepen wordt. Bespreek de vooruitgang met het kind.'], 'wisbord beurtstok beloonkaart');
situatie('voetbal', 'Elke dag ruzie bij het voetbal', 'volleyball', 'klas kind', '', 4, 'so1 so8 so2', 'speelplaats', /voetbal|vals spel|buitenspel|doelpunt|ruzie .{0,20}(regels|ploeg)/i,
  'Op de speelplaats is er elke dag ruzie bij het voetbal over regels en ploegen.',
  'Los niet elke ruzie op, maar maak vijf vaste regels vóór het spel begint.',
  ['Gaat de ruzie over de regels, de ploegen of over winnen?', 'Zijn het telkens dezelfde kinderen?', 'Is er iets anders te doen voor wie niet wil voetballen?'],
  'pbs', 'Kinderen moeten op de speelplaats veel zelf regelen: regels, ploegen, verlies. Een deel van hen kan dat nog niet onder spanning. Duidelijke spelregels en toezicht dichtbij voorkomen meer dan een gesprek achteraf.',
  ['Een blad met vijf spelregels aan het doel', 'Ploegen voor een hele week vastleggen', 'Een kind als scheidsrechter, elke dag iemand anders', 'Een voetbalvrije dag met een ander spel'],
  ['Kies met de klas vijf regels en maak twee ploegen voor de week.', 'Oefen in de turnles: een fout, een doelpunt, verliezen.', 'Sta de eerste vijf minuten bij het doel. Prijs wie een regel volgt.', 'Bespreek op vrijdag kort wat goed ging. Pas één regel aan als het nodig is.'], 'afspraakbeeld speelkaart rolkaart');
situatie('alleen', 'Alleen op de speelplaats', 'user', 'kind', '', 2.5, 'so4 so6 em2', 'speelplaats', /alleen (op|rond)|speelt alleen|geen vriend|staat alleen|aan de kant/i,
  'Het kind loopt elke speeltijd alleen rond en kijkt naar de anderen.',
  'Vraag eerst of het kind wil meespelen. Leer dan één spel met één maatje, niet “ga eens meespelen”.',
  ['Is alleen zijn een keuze om te rusten, of lukt aansluiten niet?', 'Kent het kind de spelen die nu gespeeld worden?', 'Met wie gaat het in de klas wel goed?'],
  'sel', 'Aansluiten bij een spel dat al bezig is, is moeilijk: je moet de regels raden en het juiste moment kiezen. Een spel dat je kent, met iemand die je kent, haalt die twee drempels weg.',
  ['Een kort begeleid spel in de eerste tien minuten', 'Een spelbak die het kind mag beheren', 'Speelkaarten met drie spelen om uit te kiezen', 'Een rustbank voor wie echt alleen wil zijn'],
  ['Kijk drie speeltijden mee en noteer met wie en waar. Vraag het kind wat het zelf wil.', 'Leer in de klas één spel aan het kind en één maatje.', 'Start dat spel samen buiten en stap na vijf minuten weg.', 'Voeg een derde kind toe. Vraag opnieuw hoe het voor het kind is.'], 'speelkaart bal dobbel');
situatie('hardoplezen', 'Niet willen voorlezen', 'book-open', 'kind', '', 6, 'le5 le1 so3', 'instructie', /hardop lezen|voorlezen|leesbeurt/i,
  'Het kind vraagt naar het toilet te gaan telkens als we hardop lezen.',
  'Stop met onverwachte leesbeurten voor de klas. Laat het kind oefenen met een tekst die het vooraf kent.',
  ['Leest het kind vlotter als niemand anders luistert?', 'Is de tekst op niveau of te moeilijk?', 'Hoeveel minuten leest het kind echt op een dag?'],
  'zdt', 'Wie lezen vermijdt, leest minder en raakt verder achterop. Je doorbreekt dat door succes en keuze te geven, en door veel te lezen op een plek waar fouten geen publiek hebben.',
  ['Een stukje dat het kind de dag vooraf krijgt', 'Koor- of duolezen, zodat geen stem alleen klinkt', 'Dezelfde korte tekst drie keer, met een tijd die je zelf bijhoudt', 'Voorleessoftware als het doel de inhoud is'],
  ['Zeg het kind dat je geen onverwachte beurten meer geeft. Kies samen een korte tekst.', 'Lees de tekst voor, dan samen, dan het kind alleen.', 'Herhaal drie keer per week, tien minuten, met dezelfde persoon.', 'Vraag of het kind een voorbereid stukje wil lezen voor een duo of kleine groep.'], 'leestekst leesliniaal voorlees');
situatie('dictee', 'Veel fouten in dictees', 'spell-check', 'kind klas', '', 6.5, 'le4 sp1 sp4', 'zelfstandig', /dictee|spelfout|spelling/i,
  'In dictees staan veel fouten, terwijl het kind de regel kan opzeggen.',
  'Kies één soort fout en oefen die kort en vaak. Nakijken leer je apart aan.',
  ['Welke soort fout komt het vaakst voor?', 'Lukt het woord los wel, en in een zin niet?', 'Heeft het kind tijd om na te lezen, en weet het waarop te letten?'],
  'cbt', 'Tijdens een dictee moet je luisteren, onthouden, schrijven en de regel kiezen. Een regel die nog niet vanzelf gaat, valt dan als eerste weg. Losse, korte oefening maakt de regel automatisch.',
  ['Vijf woorden per dag van dezelfde soort', 'Hardop denken: welke soort woord is dit?', 'Nakijken met één vraag tegelijk', 'Een regelkaart die ook tijdens het dictee mag'],
  ['Bekijk twee dictees en tel de soorten fouten. Kies de meest voorkomende.', 'Leg de regel uit met één voorbeeld en één tegenvoorbeeld. Oefen vijf woorden.', 'Elke dag vijf woorden: kijken, bedekken, schrijven, nakijken.', 'Neem tien woorden af. Zijn er acht juist, ga dan naar de volgende soort.'], 'regelkaart wisbord');
situatie('nieuwkomer', 'Een kind dat pas Nederlands leert', 'message-circle', 'kind klas', '', 2, 'ta6 ta7 ta1', 'heledag', /nieuwkomer|geen nederlands|anderstalig|andere taal|pas in belgi/i,
  'Er is een nieuw kind dat nog geen Nederlands spreekt en de hele dag zwijgt.',
  'Zwijgen in het begin is normaal. Zorg dat het kind kan meedoen zonder te moeten spreken en leer elke dag vijf bruikbare woorden.',
  ['Welke woorden heeft dit kind morgen nodig om zich te redden?', 'Welke taal spreekt het thuis, en wie kan er tolken?', 'Hoe toont het kind dat het iets begrijpt, zonder woorden?'],
  'udl', 'Kinderen begrijpen een nieuwe taal lang voor ze ze durven spreken. Ze leren het meest van woorden die ze meteen gebruiken, met beeld en herhaling. De thuistaal helpt daarbij en is geen hinder.',
  ['Een aanwijskaart met toilet, water, pijn, help en ja en nee', 'Een maatje dat alles voordoet', 'Vijf woorden per dag, vijf keer gebruikt', 'Antwoorden mag met wijzen, tekenen of in de thuistaal'],
  ['Maak een aanwijskaart met zes beelden. Kies een maatje.', 'Toon de school met foto’s. Leer: hallo, toilet, water, help, stop.', 'Voeg elke dag vijf woorden uit de les toe. Herhaal die van gisteren eerst.', 'Bekijk welke woorden het kind zelf gebruikt. Bouw er korte zinnen mee.'], 'commbord woorddoos fotos praatplaat');
situatie('geentaal', 'Slaan omdat iets niet gezegd kan worden', 'message-square-text', 'kind', 't2 t9 t7', 1, 'ta9 ge3 so2', 'heledag', /(spreekt|praat) (nog )?niet.{0,40}(slaat|bijt|duwt|schopt)|(slaat|bijt|duwt|trekt).{0,60}(niet|geen).{0,25}(zeggen|taal|woord|spre|duidelijk)|non-?verbaal/i,
  'Het kind spreekt niet en slaat of bijt als het iets wil of niet wil.',
  'Leer één teken aan dat hetzelfde oplevert als het slaan, bijvoorbeeld “stop” of “meer”. Reageer er elke keer meteen op.',
  ['Wat wil het kind net voor het slaat: iets krijgen, stoppen of aandacht?', 'Hoe toont het kind nu “ja”, “nee” en “help”?', 'Gebruikt iedereen op school en thuis hetzelfde teken?'],
  'pbs', 'Gedrag is ook taal. Als slaan sneller werkt dan een gebaar, kiest een kind voor slaan. Een nieuw teken wint pas als het gemakkelijker is en elke keer iets oplevert.',
  ['Een kaart of gebaar voor “stop”, altijd binnen handbereik', 'Een spreekknop met “help”', 'Twee keuzes tonen bij elke activiteit', 'Een logopedist betrekken om het systeem uit te bouwen'],
  ['Noteer drie dagen wat er net voor het slaan gebeurt. Kies één boodschap. Zorg dat andere kinderen veilig staan.', 'Oefen het teken twintig keer op leuke momenten. Geef telkens meteen wat het betekent.', 'Help het kind het teken te maken vóór het slaat. Iedereen reageert op dezelfde manier.', 'Voeg een tweede boodschap toe. Slaat het kind nog even vaak, roep dan een overleg samen.'], 'gebaren commbord spreekknop keuzebord');
situatie('schrijven', 'Schrijven dat veel te lang duurt', 'pencil-line', 'kind', '', 5, 'mo1 mo2 sp3', 'zelfstandig', /overschrijv|schrijven duurt|schrijft (heel |zeer |te )?traag|agenda (over)?schrij/i,
  'Het kind is nog aan het overschrijven als de anderen al klaar zijn met de oefeningen.',
  'Splits de taak: soms oefen je schrijven, soms telt enkel de inhoud. Vraag dat niet tegelijk.',
  ['Wat is het doel van deze les: schrijven of iets anders?', 'Lukt het wel met meer tijd, of blijft het onleesbaar?', 'Hoe zitten houding, potloodgreep en bladligging?'],
  'ra', 'Als letters vormen veel aandacht vraagt, blijft er weinig over voor de inhoud. Minder laten schrijven is dan geen voordeel, maar een manier om te zien wat het kind kan.',
  ['Invulbladen in plaats van overschrijven', 'Een foto van het bord', 'Typen of inspreken bij langere teksten', 'Vijf minuten schrijfoefening op twee moeilijke letters'],
  ['Kies twee lessen waarin overschrijven wegvalt. Maak daar een invulblad.', 'Leg uit waarom. Oefen vijf minuten twee probleemletters.', 'Hou schrijfoefening en andere vakken gescheiden.', 'Vergelijk tempo en inhoud met voordien. Blijft het erg traag of pijnlijk, vraag dan raad aan de ergo- of kinesitherapeut.'], 'potloodgreep schuin toetsenbord lijnen');
situatie('vraagstuk', 'Vastlopen op een vraagstuk', 'calculator', 'kind klas', '', 6.5, 're3 re7 le3', 'zelfstandig', /vraagstuk/i,
  'Bij vraagstukken neemt het kind de getallen en doet er zomaar iets mee.',
  'Laat het verhaal eerst zonder getallen vertellen en tekenen. De bewerking komt als laatste.',
  ['Kan het kind het verhaal navertellen?', 'Struikelt het over woorden als “meer dan” of “verschil”?', 'Lukt dezelfde som zonder tekst?'],
  'edi', 'Een vraagstuk is eerst een leestaak en dan pas een rekentaak. Met voorbeelden die stap voor stap zijn uitgewerkt, leren kinderen de opbouw zien. Daarna laat je telkens één stap weg.',
  ['Een verhaal zonder getallen: wat gebeurt er?', 'Een strook tekenen voor wat je weet en wat je zoekt', 'Uitgewerkt en half uitgewerkt voorbeeld naast elkaar', 'Zelf een vraagstuk laten maken bij een som'],
  ['Kies vier vraagstukken met dezelfde opbouw. Werk het eerste volledig uit.', 'Vertel het verhaal zonder getallen en teken samen een strook.', 'Maak elke dag één vraagstuk: vertellen, tekenen, rekenen, antwoorden.', 'Meng twee soorten vraagstukken. Laat het kind zeggen waarom het die bewerking kiest.'], 'strookmodel stappenstrook getallenlijn');
situatie('huistaak', 'Huistaken en boekentas niet in orde', 'backpack', 'kind', '', 6, 'wh3 ef4 ef6', 'thuis', /huistaak|huistaken|huiswerk|boekentas|agenda vergeten/i,
  'De huistaak is bijna nooit gemaakt en de boekentas is een warboel.',
  'Regel het laatste kwartier van de schooldag. Wat juist in de boekentas zit, heeft een kans om gemaakt te worden.',
  ['Weet het kind bij vertrek wat het moet doen?', 'Is er thuis een plek, tijd en iemand die kan helpen?', 'Wat levert deze huistaak echt op?'],
  'ef', 'Een huistaak vraagt een hele keten: noteren, meenemen, eraan denken, maken en terugbrengen. Zoek de schakel die breekt. Straf op het einde van de keten verandert de schakel vooraan niet.',
  ['Een foto van de boekentas zoals ze moet zijn', 'Tien minuten starten in de klas', 'Minder oefeningen over hetzelfde doel', 'Een plek op school voor wie het thuis niet kan'],
  ['Ga na welke schakel breekt. Neem een foto van een juiste boekentas.', 'Pak samen in met de foto. Maak de eerste oefening nog in de klas.', 'Doe elke dag een korte controle voor het vertrek.', 'Laat een maatje controleren. Bespreek met de ouders wat haalbaar is.'], 'planner inrichtfoto kleurmap');
situatie('snelklaar', 'Altijd eerst klaar en verveeld', 'mountain', 'kind klas', '', 6, 'wh5 wh4 so5', 'zelfstandig', /(snel|eerste?) klaar|verveel/i,
  'Het kind is altijd als eerste klaar en begint dan de anderen te storen.',
  'Geef ander werk, niet meer werk. Schrap eerst wat het kind al kan.',
  ['Wat kan het kind al vóór de les begint?', 'Is het werk juist, of vooral snel?', 'Wanneer moet dit kind echt nadenken?'],
  'udl', 'Wie nooit moeite moet doen, leert ook niet doorzetten. Een korte toets vooraf toont wat je mag schrappen. In de tijd die vrijkomt, past een taak die wel denkwerk vraagt.',
  ['Een vooraftoets van vijf vragen', 'Een doorlopend onderzoek met een vaste plaats en tijd', 'Open opdrachten: vind er drie oplossingen voor', 'Een kwartier per week overleg over dat werk'],
  ['Neem het volgende hoofdstuk en maak een korte vooraftoets.', 'Schrap wat al juist is. Kies samen een verdiepende opdracht.', 'Plan elke dag een vast moment voor die opdracht. Geef er ook feedback op.', 'Laat het resultaat tonen. Vraag wat moeilijk was en maak de volgende iets moeilijker.'], 'verdiep keuzebord planner');
situatie('verliezen', 'Niet kunnen verliezen', 'dices', 'kind', '', 4, 'so8 so2', 'groep', /verliez|verliest|wil winnen|spelbord/i,
  'Als het kind verliest bij een spel, gooit het alles van tafel.',
  'Oefen verliezen in kleine beetjes: korte spelen, veel rondes en een zin voor als het tegenzit.',
  ['Hoe reageert het kind als er maar heel even iets misgaat?', 'Welke spelen gaan wel goed?', 'Kan het kind zien dat jij ook verliest?'],
  'sel', 'Verliezen brengt een groot gevoel op een moment dat er anderen kijken. Je leert ermee omgaan door het vaak mee te maken in een dosis die je aankan, niet door het gesprek achteraf.',
  ['Samen tegen het spel spelen in plaats van tegen elkaar', 'Spelen van twee minuten met veel rondes', 'Een zin op een kaart: “Jammer. Nog eens?”', 'Hardop voordoen hoe jij verliest'],
  ['Kies een spel van geluk dat twee minuten duurt. Spreek de zin af.', 'Speel vijf rondes. Verlies zelf eerst en zeg de zin.', 'Speel elke dag kort. Prijs het rustig blijven, niet het winnen.', 'Laat een ander kind meespelen. Pas daarna komt een langer spel.'], 'dobbel gevoelskaart zinskaart');
situatie('mond', 'Alles in de mond steken', 'smile', 'kind', 't2 t9', 1, 'pr9 pr7', 'heledag', /in (de|zijn|haar|hun) mond|kauwt|likt|eet (zand|papier|steentjes|gras)/i,
  'Het kind steekt zand, papier en kleine dingen in de mond.',
  'Maak het eerst veilig en geef dan iets wat wel mag. Enkel “niet doen” houdt het zelden tegen.',
  ['Gaat het om kauwen, proeven of slikken?', 'Op welke momenten gebeurt het het meest?', 'Zijn ouders en arts op de hoogte als er echt gegeten wordt?'],
  'prikkel', 'Sommige kinderen zoeken met hun mond wat ze ergens anders niet genoeg voelen, of verkennen nog zoals jongere kinderen. Een veilig alternatief dat even sterk aanvoelt, heeft meer kans dan een verbod.',
  ['Kauwmateriaal aan een koord dat vlot loskomt', 'Knapperig eten op vaste momenten', 'Een zandbak met toezicht, geen kleine onderdelen in de buurt', 'Handen bezig houden met iets stevigs'],
  ['Haal kleine en giftige dingen weg. Bespreek met ouders welk kauwmateriaal veilig is.', 'Bied het kauwmateriaal aan vóór de moeilijke momenten.', 'Wissel rustig om: neem het ene weg, geef meteen het andere. Zeg weinig.', 'Kijk of het minder gebeurt. Slikt het kind dingen in die geen eten zijn, laat ouders dan een arts raadplegen.'], 'kauw friemel zwaarwerk');
situatie('fladderen', 'Fladderen, wiegen of geluiden herhalen', 'activity', 'kind', 't2 t9', 1, 'pr8 pr3', 'heledag', /fladder|wiegt|stimm|geluiden (te )?maken|herhaalt/i,
  'Het kind fladdert en maakt de hele dag dezelfde geluiden. Andere kinderen worden er onrustig van.',
  'Vraag je eerst af of het iemand stoort of pijn doet. Meestal helpt het het kind om rustig te blijven.',
  ['Wordt het meer bij drukte, bij blijdschap of bij verveling?', 'Doet het kind zichzelf pijn?', 'Voor wie is het een probleem?'],
  'prikkel', 'Herhalen kan spanning afvoeren of prettig aanvoelen. Neem je het weg, dan verdwijnt een manier om zichzelf rustig te houden. Kijk dus naar wat eraan voorafgaat, en niet enkel naar het fladderen.',
  ['Een plek en een moment waar het gewoon mag', 'Beweging of zwaar werk vóór de rustige les', 'Klasgenoten kort uitleggen wat het kind helpt', 'Een ander geluid of een koptelefoon voor wie er last van heeft'],
  ['Noteer drie dagen wanneer het meer en minder is.', 'Plan beweging net voor het moment waarop het toeneemt.', 'Maak het drukste moment rustiger. Laat het fladderen verder gerust.', 'Vergelijk je notities. Doet het kind zichzelf pijn, dan bespreek je dat meteen met ouders en CLB.'], 'zwaarwerk rusthoek koptelefoon');
situatie('jas', 'Jas, schoenen en boekentas', 'shirt', 'kind klas', 't2 t9', 2, 'ze4 mo3 ef1', 'aankomst', /\bjas\b|schoenen|veters|\brits\b/i,
  'Het aandoen van jas en schoenen duurt elke dag een kwartier.',
  'Leer één stap tegelijk en begin bij de laatste. Het kind maakt het dan altijd zelf af.',
  ['Welke stap lukt al alleen?', 'Doet een volwassene het nu uit tijdsnood?', 'Is er plaats en tijd genoeg aan de kapstok?'],
  'edi', 'Bij aanleren van achter naar voren doe jij de eerste stappen en het kind de laatste. Elke oefening eindigt zo met iets wat lukt. Daarna neemt het kind telkens een stap meer over.',
  ['Foto’s in volgorde aan de kapstok', 'De jas op de grond leggen en over het hoofd aantrekken', 'Een grote ring of lintje aan de rits', 'Drie kinderen tegelijk aan de kapstok, niet allemaal'],
  ['Neem vier foto’s van de stappen. Hang een lintje aan de rits.', 'Doe alles zelf tot de laatste stap. Die doet het kind.', 'Oefen elke dag op hetzelfde moment, ook als er tijd over is.', 'Laat het kind de laatste twee stappen doen. Toon thuis hoe je het doet.'], 'fotostappen sluitbord stappenstrook');
situatie('schoolweigeren', 'Niet binnen willen aan de schoolpoort', 'heart-handshake', 'kind', '', 3, 'em5 em1 em3', 'aankomst', /niet naar school|schoolweiger|afscheid|wil niet binnen/i,
  'Het kind klampt zich elke ochtend vast aan de ouder en wil niet naar school.',
  'Hou elke dag een stukje school vol, hoe klein ook, en spreek met de ouders één kort en vast afscheid af.',
  ['Waar is het kind bang voor: weggaan van thuis, of iets op school?', 'Zijn er dagen of vakken waarop het wel gaat?', 'Is er kans dat het gepest wordt?'],
  'sel', 'Thuisblijven geeft meteen opluchting en maakt de volgende ochtend moeilijker. Snel en rustig terug opbouwen, met iemand die het kind vertrouwt, werkt beter dan wachten tot de angst weg is.',
  ['Een vaste volwassene die het kind opwacht', 'Binnen langs een andere deur, vóór de drukte', 'Een afscheid in drie stappen, telkens hetzelfde', 'Beginnen met een halve dag en die elke week verlengen'],
  ['Bel de ouders en het CLB. Kies de vaste volwassene en het afscheid.', 'Wacht het kind op en begin met iets waar het goed in is.', 'Doe elke ochtend hetzelfde. Noteer hoelang het duurt voor het rustig is.', 'Verleng de aanwezigheid met één stap. Lukt het niet, overleg dan opnieuw en wacht geen maand.'], 'gevoelskaart dagschema trots');
situatie('pesten', 'Een kind wordt uitgelachen of gepest', 'shield-check', 'klas kind', '', 3, 'so7 so4 em2', 'speelplaats', /pest|uitgelachen|uitlachen|lach\w* .{0,40}\buit\b/i,
  'Enkele kinderen lachen telkens hetzelfde kind uit.',
  'Neem het ernstig en doe vandaag iets. Zorg eerst dat het kind veilig is, spreek dan apart met wie erbij was.',
  ['Wie doet mee, wie kijkt toe en wie zou kunnen helpen?', 'Waar en wanneer is er geen volwassene in de buurt?', 'Wat wil het gepeste kind zelf dat er gebeurt?'],
  'sel', 'Pesten is iets van de hele groep. Wie toekijkt, heeft veel invloed: als omstanders niet meelachen, valt een deel van de beloning weg. Een gesprek tussen pester en gepeste alleen legt de last bij het kind dat al lijdt.',
  ['Een klein groepje kinderen dat mee verantwoordelijk wordt', 'Extra toezicht op de plek waar het gebeurt', 'Een vaste volwassene die elke dag kort vraagt hoe het was', 'Klaslessen over wat je kan doen als je het ziet'],
  ['Praat vandaag met het kind. Noteer wat, waar en wie. Verwittig de zorgcoördinator en de ouders.', 'Spreek de betrokken kinderen apart. Stel een steungroepje samen.', 'Vraag elke dag kort hoe het ging. Hou toezicht op de moeilijke plek.', 'Kom samen met het groepje en het kind. Stopt het niet, volg dan het antipestbeleid van de school.'], 'verhaalstrip gevoelskaart rolkaart');
situatie('s-speelplaats', 'Een drukke speelplaats met veel conflicten', 'toy-brick', 'school', '', 2, 'so1 pr3 so4', 'speelplaats', /speelplaats/i,
  'Op de speelplaats zijn er elke dag veel conflicten en ongelukjes, vooral bij het voetbal.',
  'Verdeel de ruimte in zones en leg per zone vast wat er kan. Begin met één speeltijd.',
  ['Op welke plek en op welk uur gebeurt het meest?', 'Waar staat het toezicht, en wat doet het?', 'Wat kunnen kinderen doen die niet voetballen?'],
  'pbs', 'Gedrag op de speelplaats volgt voor een groot deel uit ruimte, aanbod en toezicht. Als je die drie verandert, los je meer op dan met een strenger reglement.',
  ['Drie zones: sport, spel en rust', 'Speelkoffers met een vaste verantwoordelijke klas', 'Toezicht dat rondloopt en meespeelt', 'Een beurtrol voor het voetbalveld'],
  ['Noteer twee weken waar en wanneer het misloopt. Teken drie zones op een plan.', 'Stel de zones voor in elke klas en wandel ze samen af.', 'Probeer het uit in één speeltijd. Bespreek vrijdag tien minuten met het toezicht.', 'Vergelijk het aantal conflicten met vooraf. Breid uit of verschuif een zone.'], 'speelkaart tape afspraakbeeld');
situatie('s-gang', 'Rumoer en gedrang in de gangen', 'move-horizontal', 'school', '', 1.5, 'ge6 pr1 ge1', 'overgang', /\bgang(en)?\b|\btrap(pen)?\b|in de rij/i,
  'In de gangen is er bij elk belsignaal lawaai en gedrang.',
  'Maak één afspraak over lopen in de gang, toon ze op de vloer en leer ze in elke klas op dezelfde manier aan.',
  ['Hoeveel klassen zijn er tegelijk in de gang?', 'Doet elke leerkracht hetzelfde bij de deur?', 'Welke kinderen hebben hier het meeste last van?'],
  'pbs', 'Een afspraak werkt als alle volwassenen ze op dezelfde manier aanleren en opvolgen. Hoe meer varianten, hoe meer kinderen moeten raden wat nu geldt.',
  ['Een lijn of voetafdrukken aan de rechterkant', 'Vertrekuren die vijf minuten verschillen', 'Stippen aan elke klasdeur', 'Zachte muziek in plaats van een bel'],
  ['Kies samen één afspraak en één teken op de vloer. Verdeel de vertrekuren.', 'Elke klas oefent op dezelfde dag de weg naar buiten.', 'Iedereen staat aan de deur en benoemt wat goed gaat.', 'Vraag aan drie klassen wat beter is. Pas de uren of de lijn aan.'], 'stippen voeten tape');
situatie('s-pictos', 'In elke klas andere pictogrammen', 'shapes', 'school', '', 2, 'pr4 ta9 ze5', 'heledag', /picto|andere (afspraken|beelden)|elke klas/i,
  'In elke klas hangen andere pictogrammen en dagschema’s, zodat kinderen elk jaar opnieuw moeten beginnen.',
  'Kies één set voor de tien meest gebruikte activiteiten en hang ze overal op dezelfde manier.',
  ['Welke tien beelden gebruikt bijna iedereen?', 'Kennen ook refter, opvang en bus ze?', 'Wie beheert de map met beelden?'],
  'hgw', 'Een pictogram is een woord. Als dezelfde activiteit in elke klas een ander woord heeft, moet een kind telkens opnieuw leren. Dat kost net de kinderen het meest die er het meeste steun aan hebben.',
  ['Eén gedeelde map met kant-en-klare kaarten', 'Dezelfde kleur voor dezelfde dag', 'Een set aan een sleutelhanger voor toezicht', 'Een dagschema dat mee doorschuift naar het volgende jaar'],
  ['Verzamel wat er nu hangt. Kies tien activiteiten en één stijl.', 'Hang de tien beelden op in twee klassen, de refter en de turnzaal.', 'Vraag het toezicht om dezelfde beelden te gebruiken.', 'Pas aan wat niet duidelijk was. Spreek een startdatum af voor de hele school.'], 'pictos dagschema wegwijzer');
situatie('s-refter', 'Een refter die te luid is', 'volume-2', 'school', '', 1, 'pr1 ze3 pr3', 'refter', /refter|eetzaal/i,
  'De refter is zo luid dat veel kinderen niet rustig eten.',
  'Maak groepen kleiner en geluid zachter. Pas daarna werk je aan afspraken.',
  ['Hoeveel kinderen eten er tegelijk, en hoelang?', 'Waar komt het lawaai vandaan: stemmen, stoelen of borden?', 'Waar kan een kind eten dat dit niet aankan?'],
  'prikkel', 'In een zaal met harde wanden stapelt geluid zich op: iedereen praat luider om zich verstaanbaar te maken. Minder kinderen tegelijk en zachtere oppervlakken doorbreken dat.',
  ['Twee beurten in plaats van één', 'Viltjes onder de stoelen en iets zachts aan de muur', 'Een rustige tafel in een aparte ruimte', 'Eén vast stilteteken voor iedereen'],
  ['Meet het geluid op drie middagen met een gratis app. Tel de kinderen per beurt.', 'Probeer twee beurten uit en open een rustige tafel.', 'Hou de plaatsen vast. Gebruik overal hetzelfde stilteteken.', 'Meet opnieuw. Bespreek met toezicht en keuken wat haalbaar blijft.'], 'stemmeter koptelefoon zitmat');

const SITUATIES_LIJST = Object.values(SITUATIE);
/* Best passende situatie bij wat je invulde, of niets. Een verkeerde uitwerking is erger dan geen. */
function vindSituaties(niveau, tags, tekst, x = {}, waar = [], enkelTekst = false) {
  const g = doelgroep(x);
  return SITUATIES_LIJST.filter(s => s.niv.includes(niveau) && !(g.ontw !== null && s.van > g.ontw) && !(g.bt === 't6' && s.mat.every(m => ZICHT.includes(m)))).map(s => {
    const woord = s.re.test(tekst || ''), samen = s.tags.filter(t => tags.includes(t)).length, kern = tags.includes(s.tags[0]);
    const punten = (x.sit === s.id ? 100 : 0) + (woord ? 10 : 0) + (kern ? 4 : 0) + samen + (waar.includes(s.waar) ? 3 : 0) + (s.bt.includes(g.bt) ? 2 : 0);
    return { s, punten, past: (enkelTekst && woord) || samen > 0 && (x.sit === s.id || woord || (kern && samen > 1 && waar.includes(s.waar))) };
  }).filter(v => v.past).sort((a, b) => b.punten - a.punten).map(v => v.s);
}
