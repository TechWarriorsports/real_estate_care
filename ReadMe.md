RealEstateCare Inspectie Applicatie Prototype

Voor de RealEstateCare case heb ik een prototype gemaakt met Vue 3. Het idee is simpel: inspecteurs kunnen hun werk digitaal doen. Er is een overzicht van openstaande en afgeronde inspecties. Je kunt per inspectie details invullen zoals schade, onderhoud, installaties en aanpassingen. Ook kun je er foto’s bijzetten, maar die foto’s zelf worden niet opgeslagen, alleen de info eromheen.

Gebruikte spullen

Ik heb Vue 3 gebruikt met de Composition API en <script setup>.
Pinia gebruik ik voor state management.
Voor de routes zit Vue Router erin.
Styling gaat via Tailwind, waar ik eigen variabelen in heb gezet voor de RealEstateCare kleuren.
Vite draait de build en dev-server.
De Data komt binnen via Fetch (async/await) en wordt vervolgens in een JSON bijgehouden.

Wat de app kan

Je logt in met een vaste gebruikersnaam en wachtwoord. Daarna komt er een 2FA scherm waar je een testcode invult. Dit is nep, maar de flow voelt echt. Zonder login kom je niet op de beveiligde pagina’s.

Na het inloggen zie je een overzicht: openstaande inspecties en afgeronde. Klik je op een inspectie, dan ga je naar een detailscherm. Dat scherm heeft tabbladen voor schade, onderhoud, installaties, modificaties en foto’s. Bij foto’s wordt alleen metadata opgeslagen in de store, niet de bestanden zelf.

Alle data loopt via Pinia en ik voeg er extra velden aan toe bovenop de placeholder data. De hele app heeft de RealEstateCare huisstijl (logo en kleuren) en werkt ook gewoon op mobiel.

Installatie en gebruik

Repo clonen, map in, npm install draaien.
Daarna npm run dev om te starten. App staat dan meestal op http://localhost:5173.
Om de live versie online te zetten gebruik je NPM run build, dat zet alles in de dist-map.

Inloggen doe je met de testgegevens in de code, bv. user “test” en wachtwoord “1234”. Voor de 2FA staat een vaste code in de store. Deze code is “1111” voor de gemakkelijkheid voor het testen van de omgeving. Het gaat puur om de flow, niet om echte beveiliging.

Waarom zo

Vue 3 met de Composition API is overzichtelijk en goed uit te breiden. Pinia vond ik makkelijker en lichter dan Vuex. Tailwind geeft me controle over de stijl zonder dat ik een zware UI-bibliotheek hoef te gebruiken. De kleuren en het logo staan in variabelen, zodat het consistent blijft.

Veiligheid

Het blijft een prototype, maar ik heb wat basics gedaan. Vue escapt standaard HTML, dat helpt tegen XSS. Routes zijn alleen bereikbaar na login en 2FA. NPM audit kan helpen om libraries op kwetsbaarheden te checken.

Toegankelijkheid

Ik heb gelet op semantische HTML, labels bij formulieren en alt-tekst bij het logo. 
Voor tabs en foutmeldingen gebruik ik ARIA. 
Navigeren met toetsenbord werkt ook, focus is zichtbaar.
De app voldoet aan WCAG 2.1 niveau A.

Usability

Het is bewust simpel gehouden. Je ziet direct welke inspecties open of afgerond zijn. Navigatie is hetzelfde overal. Login foutmeldingen werken en er is een terugknop in de detailpagina.
Verbeteringen zouden laadindicatoren zijn, meer validatie en foutmeldingen per veld.

Wat nog niet werkt

Data gaat verloren bij refresh.
Foto’s worden niet echt geüpload.
Login en 2FA zijn hardcoded.
CRUD ontbreekt waardoor je geen data kan aanpassen of opslaan.
Geen real-time functies zoals websockets.

Gebruikte onderdelen plus editors

Voor dit project heb ik de volgende onderdelen gebruikt:
Visual Studio Code als editor + sublime tekst.
Node.js + npm voor package beheer.
Vite voor de dev-server en productie build.
Vue 3 + Pinia en Vue Router als framework.
Tailwind CSS voor de styling van de applicatie.
