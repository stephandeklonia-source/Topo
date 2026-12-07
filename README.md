# TopoQuiz 🌍

Topografie-pubquiz voor groep 7 & 8, gebaseerd op het topoboekje 2026–2027.

## Zo werkt het
1. Vul je naam in, kies het onderwerp (de eerstvolgende toets staat al klaar) en het aantal vragen per ronde.
2. **Ronde 1 – Meerkeuze:** kies het goede antwoord uit vier.
3. **Ronde 2 – Galgje:** raad de naam letter voor letter (8 fouten = opgehangen).
4. **Ronde 3 – Zelf typen:** typ de naam zelf. Hoofdletters/accenten tellen niet mee, spelling wel.

De tijd loopt mee tijdens de vragen. Op het scorebord staat hoeveel vragen je **in 1x goed** had
en hoe lang je erover deed (meeste goed bovenaan, bij gelijke stand wint de snelste).
Het scorebord hoort bij de eerstvolgende toets: de dag na de toets is het weer leeg. Zonder online scorebord worden scores alleen op het eigen apparaat bewaard.

## Online zetten met GitHub Pages
1. Ga in deze repository naar **Settings → Pages**.
2. Kies bij *Source* **Deploy from a branch**, selecteer de branch en map `/ (root)` en klik **Save**.
3. Na ongeveer een minuut staat de quiz op `https://<gebruikersnaam>.github.io/<repository>/`.

## Installeren als app (Android)
Open de quiz in Chrome of Brave op Android en tik op **📲 Installeer als app** op het beginscherm,
of via het menu **⋮ → App installeren** / **Toevoegen aan startscherm**.
De quiz staat dan met een eigen icoon op het startscherm, opent zonder adresbalk en start ook zonder internet
(de achtergrondkaart en het online scorebord hebben wel internet nodig). Updates komen vanzelf binnen.
Op iPhone/iPad: Safari → deelknop → **Zet op beginscherm**.

## Online scorebord (scores van iedereen)
Zonder instelling bewaart de quiz de scores alleen op het eigen apparaat. Voor één scorebord voor
de hele klas worden de scores opgeslagen in een Google Spreadsheet van de leerkracht.
Leerlingen hebben daarvoor geen account nodig. Eenmalig instellen (ongeveer 5 minuten):

1. Maak een nieuw, leeg Google Spreadsheet, bijvoorbeeld "TopoQuiz scores".
2. Kies in het menu **Extensies → Apps Script**.
3. Verwijder de voorbeeldcode en plak de inhoud van [`google-apps-script/Code.gs`](google-apps-script/Code.gs). Klik op **Opslaan**.
4. Klik rechtsboven op **Implementeren → Nieuwe implementatie**. Kies bij type (tandwieltje) **Web-app** en stel in:
   - *Uitvoeren als*: **Ikzelf**
   - *Wie heeft toegang*: **Iedereen**
5. Klik **Implementeren** en geef toestemming met je Google-account
   (bij "Google heeft deze app niet geverifieerd": **Geavanceerd → Ga naar … (onveilig)**; het is je eigen script).
6. Kopieer de **URL van de web-app** (eindigt op `/exec`).
7. Open [`config.js`](config.js) in deze repository (potloodje om te bewerken), plak de URL tussen de aanhalingstekens
   bij `scoreboardUrl` en klik **Commit changes**.

Na een minuut staat er boven het scorebord "🌐 Online scorebord: scores van iedereen".
Alle scores komen in het tabblad **Scores** van het spreadsheet (ook die van eerdere toetsen); het scorebord in de quiz
laat alleen de scores tot de eerstvolgende toets zien. Een score verwijderen? Verwijder de regel in het spreadsheet.
Is internet even weg, dan wordt de score later alsnog verstuurd.

Let op: iedereen met de link kan een score insturen. Laat leerlingen alleen hun voornaam of een teamnaam gebruiken.
Pas je later `Code.gs` aan, kies dan **Implementeren → Implementaties beheren → bewerken → Nieuwe versie**,
dan blijft de URL hetzelfde.

## Na een wijziging
In `index.html` staat achter `style.css`, `app.js`, `data.js` en `config.js` een versienummer (`?v=...`).
Verhoog dat nummer bij elke wijziging; dan halen browsers meteen de nieuwe bestanden op in plaats van een oude kopie.

## Bestanden
- `index.html`, `style.css`, `app.js` – de quiz
- `manifest.webmanifest`, `sw.js`, `icons/` – maken de quiz installeerbaar als app
- `config.js` – instelling voor het online scorebord
- `google-apps-script/Code.gs` – script voor het Google Spreadsheet (online scorebord)
- `data.js` – alle topo-onderwerpen, antwoorden en coördinaten (hier kun je dingen toevoegen of aanpassen)
- `vendor/` – Leaflet (kaart), topojson-client en landsgrenzen (world-atlas / Natural Earth)

Kaarttegels: © OpenStreetMap-bijdragers © CARTO.
