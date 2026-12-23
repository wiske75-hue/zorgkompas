/* ---------- Types in het buitengewoon lager onderwijs ----------
   tips: aandachtspunt per domein, getoond bij het advies.
   voorrang: interventies die bij gelijke stand hoger komen (kind, klas, school). */
const BUTYPES = {
  ba: { naam: 'Type basisaanbod', wie: 'Leerlingen voor wie het gemeenschappelijk curriculum met redelijke aanpassingen niet haalbaar is in een gewone school.',
    voorrang: ['k-csa', 'k-klankteken', 'k-stappenkaart', 'c-kleinestappen', 'c-verlengde', 's-leeslijn', 's-rekenlijn'],
    tips: { ef: 'Leer één strategie tegelijk aan en gebruik ze in alle vakken op dezelfde manier.', pr: 'Kijk of onrust samenhangt met te moeilijke taken voor je de prikkels aanpakt.', le: 'Werk op het echte leesniveau, met teksten die passen bij de leeftijd.', re: 'Neem langer tijd voor materiaal en schema, en oefen met geld, tijd en meten.', so: 'Bouw eerst succeservaringen op. Veel leerlingen hebben al vaak ervaren dat het niet lukt.', mo: 'Combineer schrijfoefening met typen, zodat de leerstof niet stilvalt.' } },
  t2: { naam: 'Type 2', wie: 'Leerlingen met een verstandelijke beperking.',
    voorrang: ['k-dagschema', 'k-csa', 'k-taakgericht', 'c-routines', 'c-csa', 's-picto'],
    tips: { ef: 'Werk met één opdracht per keer en toon ze met een voorwerp of foto.', pr: 'Leer een vast gebaar of een kaart aan om “stop” of “pauze” te vragen.', le: 'Kies functionele woorden en pictogrammen uit het dagelijks leven, en ondersteun met gebaren.', re: 'Oefen getallen in echte situaties, zoals tafeldekken, winkelen of de bus nemen.', so: 'Oefen sociale vaardigheden op de plek zelf en herhaal ze vaak, met dezelfde woorden of gebaren.', mo: 'Oefen vaardigheden die de zelfredzaamheid vergroten, zoals jas, brooddoos en toilet.' } },
  t3: { naam: 'Type 3', wie: 'Leerlingen met een emotionele of gedragsstoornis.',
    voorrang: ['k-cico', 'k-thermometer', 'k-alsdan', 'c-aanmoediging', 'c-taakspel', 's-pbs', 's-rustruimte'],
    tips: { ef: 'Geef korte taken met een duidelijk einde en spreek vooraf af wat het kind doet als het vastloopt.', pr: 'Leg vroege signalen van spanning vast en reageer daar allemaal op dezelfde manier op.', le: 'Vermijd onverwacht hardop lezen voor de groep. Gezichtsverlies kan een conflict uitlokken.', re: 'Laat kiezen welke oefening eerst komt en geef snel, rustig feedback.', so: 'Herstel na een conflict eerst de relatie. Bespreek het gedrag pas als iedereen rustig is.', mo: 'Kies beweging met een rustige opbouw. Wedstrijdjes kunnen de spanning verhogen.' } },
  t4: { naam: 'Type 4', wie: 'Leerlingen met een motorische beperking.',
    voorrang: ['k-minderschrijven', 'k-taakgericht', 'c-udl', 's-hulpmiddelen'],
    tips: { ef: 'Reken extra tijd voor verplaatsen en klaarzetten, zodat de denktijd overblijft.', pr: 'Hou rekening met vermoeidheid en pijn. Plan rust vóór die nodig is.', le: 'Zorg dat bladzijden omslaan, aanduiden en antwoorden ook met aangepaste bediening kan.', re: 'Kies groot, stabiel of digitaal materiaal in plaats van kleine blokjes.', so: 'Kijk of het kind fysiek overal bij kan, ook op de speelplaats en bij groepswerk.', mo: 'Stem houding, hulpmiddelen en doelen af met kinesist en ergotherapeut. Compenseer wat niet haalbaar is.' } },
  t5: { naam: 'Type 5', wie: 'Leerlingen die opgenomen zijn in een ziekenhuis, een preventorium of een residentiële setting.',
    voorrang: ['k-stappenkaart', 'k-dagschema', 'k-faalangst', 'c-kleinestappen', 's-overleg'],
    tips: { ef: 'Werk met korte, afgeronde taken die kunnen stoppen als de zorg voorgaat.', pr: 'Vraag elke dag naar energie en pijn, en pas het aantal taken daaraan aan.', le: 'Gebruik waar het kan de teksten en methode van de thuisschool.', re: 'Vraag de thuisschool welke leerstof prioriteit heeft en laat de rest los.', so: 'Hou contact met de eigen klas en bereid de terugkeer samen voor.', mo: 'Vraag het zorgteam wat fysiek mag en voorzie een versie die in bed kan.' } },
  t6: { naam: 'Type 6', wie: 'Leerlingen met een visuele beperking.',
    voorrang: ['k-voorleessoftware', 'k-minderschrijven', 'c-udl', 's-hulpmiddelen'],
    tips: { ef: 'Geef elk voorwerp een vaste plek en verwoord de stappen hardop.', pr: 'Beperk achtergrondgeluid, want deze leerlingen steunen sterk op hun gehoor. Let ook op licht en weerspiegeling.', le: 'Voorzie braille, vergroting of spraak, volgens het advies van de begeleider voor visuele ondersteuning.', re: 'Werk met voelbaar materiaal en voelbare lijnen, en verwoord wat op het bord komt.', so: 'Noem namen als je iemand aanspreekt en verwoord wat er in de groep gebeurt.', mo: 'Verken de ruimte vooraf en leer bewegingen aan met woorden of begeleide aanraking, na toestemming.' } },
  t7: { naam: 'Type 7', wie: 'Leerlingen met een auditieve beperking of een spraak- of taalstoornis.',
    voorrang: ['k-stappenkaart', 'k-dagschema', 'c-inrichting', 'c-kleinestappen', 's-picto', 's-rustruimte'],
    tips: { ef: 'Ondersteun elke mondelinge instructie met beeld en laat ze in eigen woorden of gebaren herhalen.', pr: 'Beperk galm en achtergrondlawaai. Luisteren kost extra energie, dus voorzie luisterpauzes.', le: 'Bespreek woorden en zinsbouw vooraf, en stem klankoefeningen af met de logopedist.', re: 'Leer rekentaal apart aan, met beeld en gebaar. De taal is vaak de drempel, niet het rekenen.', so: 'Zorg dat iedereen om beurten spreekt en zichtbaar is. Ga na of een ruzie door een misverstand ontstond.', mo: 'Toon de beweging eerst en geef daarna uitleg, niet tegelijk.' } },
  t9: { naam: 'Type 9', wie: 'Leerlingen met een autismespectrumstoornis, zonder verstandelijke beperking.',
    voorrang: ['k-dagschema', 'k-rustplek', 'k-thermometer', 'c-routines', 'c-inrichting', 's-picto', 's-rustruimte'],
    tips: { ef: 'Maak duidelijk wat, hoeveel, hoelang en wat daarna komt.', pr: 'Breng per kind in kaart welke prikkels storen en welke rust geven. Dat verschilt sterk.', le: 'Maak impliciete informatie expliciet: wat bedoelt de schrijver, en waaraan zie je dat?', re: 'Laat overbodige context in vraagstukken weg en gebruik een vaste schikking.', so: 'Leg sociale verwachtingen concreet uit. Het doel is begrijpen en zich veilig voelen, niet autisme verbergen.', mo: 'Kondig aanraking, omkleden en wissels in de turnles vooraf aan.' } },
};

/* Waar een aanpak voor een type moet worden omgezet, staat dat bij het voorstel zelf */
const OMZETTEN = [
  ['t6', ['k-stappenkaart', 'k-alsdan', 'k-zelfcontrole', 'k-dagschema', 'k-thermometer', 'k-automatiseren', 'k-csa', 'k-vraagstuk', 'c-kleinestappen', 'c-routines', 'c-csa', 'c-ophalen', 's-picto'], 'Vervang beelden, kaarten en wisbordjes door een voelbare, vergrote of gesproken versie.'],
  ['t6', ['k-handschrift', 'c-schrijfmoment'], 'Bekijk eerst of handschrift een zinvol doel is, of dat braille of typen voorgaat.'],
  ['t6', ['k-herhaaldlezen', 'c-duolezen'], 'Lees in braille of vergroting, en meet vooruitgang per leesvorm.'],
  ['t6', ['s-speelplaats', 'c-bewegen', 'k-beweegpauze'], 'Voorzie voelbare grenzen, vaste looproutes en een verwoorde uitleg.'],
  ['t7', ['k-herhaaldlezen', 'k-klankteken', 'c-duolezen', 's-leeslijn'], 'Klankgericht werken is niet voor elk kind haalbaar. Stem het doel af met de logopedist en ondersteun met gebaren.'],
  ['t7', ['k-voorleessoftware'], 'Voorleesgeluid helpt niet bij elk gehoorverlies. Combineer met beeld, gebaren of vereenvoudigde tekst.'],
  ['t7', ['k-rustplek'], 'Spreek oorkappen altijd af met de audioloog als het kind een hoorapparaat of implantaat draagt.'],
  ['t7', ['k-alsdan', 'c-klaskring', 'c-taakspel', 'k-maatje'], 'Gebruik een zichtbaar signaal en ondersteun de afspraken met beeld of gebaren.'],
  ['t4', ['k-beweegpauze', 'c-bewegen', 'k-taakgericht', 's-speelplaats'], 'Kies samen met de kinesist bewegingen en materiaal die voor dit kind haalbaar en veilig zijn.'],
  ['t4', ['k-handschrift', 'c-schrijfmoment'], 'Oefen schrijven enkel als het haalbaar is. Anders gaat aangepaste bediening of typen voor.'],
  ['t4', ['k-csa', 'c-csa', 'c-ophalen', 'k-automatiseren'], 'Vervang klein materiaal en kaartjes door een grote of digitale versie.'],
  ['t2', ['k-zelfcontrole', 'k-alsdan', 'k-vraagstuk', 'k-voorleessoftware', 'c-ophalen', 'c-duolezen', 'c-udl'], 'Begin met één keuze of handeling, met foto’s, en doe ze langere tijd samen.'],
  ['t3', ['c-taakspel'], 'Vermijd dat één leerling de groep doet verliezen. Speel tegen een klasdoel in plaats van tegen elkaar.'],
  ['t5', ['k-cico', 'k-maatje', 'c-duolezen', 'k-beweegpauze', 'c-bewegen'], 'Stem af met het zorgteam en voorzie een versie voor aan bed of op afstand.'],
  ['t9', ['c-udl', 'c-duolezen', 'c-klaskring', 'k-maatje'], 'Voorspel wat er gebeurt en beperk de keuze. Samenwerken is een doel op zich, geef daar aparte steun bij.'],
];
const omzetting = (id, bt) => OMZETTEN.find(([t, ids]) => t === bt && ids.includes(id))?.[2];

KADERS.splice(1, 0, { id: 'types', naam: 'Types in het buitengewoon lager onderwijs', kern: 'Het buitengewoon lager onderwijs telt acht types. Elk type is afgestemd op een groep leerlingen met gelijkaardige onderwijsbehoeften.',
  praktijk: Object.values(BUTYPES).map(t => `${t.naam}: ${t.wie[0].toLowerCase()}${t.wie.slice(1)}`),
  zeg: 'Het type zegt welke expertise nodig is, niet wie het kind is.', bron: 'vlaanderen.be, Buitengewoon lager onderwijs (omschrijvingen verkort)', zoek: 'buo bubao autisme ass verstandelijke beperking gedragsstoornis motorisch ziekenhuisschool blind slechtziend doof slechthorend taalstoornis stos type 1 type 8' });
