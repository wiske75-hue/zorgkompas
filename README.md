# ZorgKompas Lager Onderwijs

Een app voor leerkrachten, zorgcoördinatoren, leerondersteuners en paramedici in het Vlaamse gewoon en buitengewoon lager onderwijs. Je beschrijft wat je ziet, vult reflectievakjes in en krijgt een uitgewerkt voorstel met materiaal en bronnen.

De voorstellen ondersteunen je overleg. Ze vervangen geen diagnostiek of advies van het CLB.

## Privacy

- Wat je invult, blijft in de browser van je eigen toestel. Het komt niet in deze map en niet op een server.
- Stel een wachtwoord in bij Trajecten & opvolging. Dan zijn je notities en back-ups versleuteld (AES-GCM, sleutel uit je wachtwoord met PBKDF2). Zonder wachtwoord staan ze leesbaar op je toestel.
- Kies je "ingelogd blijven", dan onthoudt de browser een sleutel die niet uitgelezen kan worden. Wie je toestel kan openen, kan dan ook je notities lezen. Doe dit enkel op je eigen toestel.
- Een vergeten wachtwoord kan niemand herstellen.
- Vul geen echte leerlingen in zonder akkoord van je school.
- **Zet nooit back-ups, namen of gegevens van leerlingen in deze map. Ze is openbaar.**

## Online zetten

Settings → Pages → Deploy from a branch → `main` en `/ (root)` → Save.

## Op je toestel zetten

- **iPhone of iPad:** open het adres in Safari, tik op Deel en kies Zet op beginscherm.
- **Android:** open het adres in Chrome, open het menu en kies Toevoegen aan startscherm.

## Aanpassen

De broncode staat in `bron/src`. `sh bron/maak.sh` bouwt de website in `bron/site`; kopieer die inhoud daarna naar de hoofdmap. De controles staan in `bron/test*.js` en hebben Playwright nodig.

Lettertypes: Andika en Atkinson Hyperlegible, zie `licenties.txt`.
