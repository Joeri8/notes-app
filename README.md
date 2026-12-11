# Notes App

Notes App är en enkel webbapplikation där användaren kan
skapa och ta bort anteckningar. Applikationen har två
vyer, en startsida och en sida med information om appen.

## Tekniker

- React
- Vite
- JavaScript
- Node.js
- Express
- Docker
- GitHub Actions
- Render

Jag valde React och Vite eftersom det är enkelt att
komma igång med och passar bra för en mindre applikation.

## Starta projektet lokalt

Installera projektets beroenden:

```bash
npm install
```

Starta utvecklingsservern:

```bash
npm run dev
```

För att bygga och starta produktionsversionen:

```bash
npm run build
node server.js
```

## Docker

Applikationen använder Node.js 22 Alpine som basimage.
Docker installerar beroenden, bygger applikationen
och startar servern.

Bygg Docker-imagen:

```bash
docker build -t notes-app .
```

Starta containern:

```bash
docker run --rm -p 3000:3000 notes-app
```

Applikationen nås på http://localhost:3000.

## Miljövariabler

Projektet använder följande miljövariabler:

- PORT: Bestämmer vilken port servern använder.
- NODE_ENV: Anger vilken miljö applikationen körs i.

I utvecklingsmiljön används development och i
produktionsmiljön används production.

Exempelvärden finns i .env.example.

Lokala miljöfiler exkluderas med .gitignore och
.dockerignore.

Deploy Hook från Render sparas som en GitHub Actions-secret
med namnet RENDER_DEPLOY_HOOK_URL och finns därför inte
direkt i källkoden.

## Loggning och health check

Servern loggar när den startar och vilken miljö den
körs i.

console.info() används för informationsmeddelanden
och console.error() används vid felaktiga adresser.

Servern har en /health-endpoint som returnerar status ok.

Loggarna kan läsas i Render och användas för att
kontrollera att servern fungerar och för att felsöka problem.

## CI/CD

GitHub Actions startar automatiskt när kod pushas till main.

Pipelinen gör följande:

1. Hämtar källkoden.
2. Installerar Node.js.
3. Installerar projektets beroenden.
4. Bygger applikationen med npm run build.
5. Bygger Docker-imagen.
6. Anropar Render via en Deploy Hook.

Om något av byggstegen misslyckas stoppas pipelinen
och ingen ny driftsättning startas.

## Driftsättning

Applikationen är driftsatt som en Docker-baserad
Web Service på Render.

Auto-Deploy är avstängt eftersom driftsättningen
styrs av GitHub Actions.

Render bygger sin egen Docker-image från projektets
Dockerfile.

Jag kontrollerade att pipelinen fungerade genom att
ändra applikationens rubrik till Notes App v1.1 och
pusha ändringen till main.

Ändringen driftsattes automatiskt och syntes sedan
i den publika applikationen.

## Arkitekturdiagram

```mermaid
flowchart TD
    A[Lokal utveckling] --> B[GitHub main]
    B --> C[GitHub Actions]
    C --> D[Bygg applikation]
    D --> E[Bygg Docker-image]
    E --> F[Deploy Hook]
    F --> G[Render]
    G --> H[Docker-container]
    H --> I[Node.js och Express]
    I --> J[React-applikation]
    I --> K[Health check och loggar]
```

## Kostnadsmedveten drift

### Vilken plan använder jag?

Jag använder Renders Free-plan.

### Varför valde jag den?

Applikationen är liten och behöver inte mycket resurser.
Gratisplanen är därför tillräcklig för detta projekt.

### Vad påverkar kostnaden?

Antalet användare, trafik, CPU, minne och eventuell
databas eller lagring påverkar kostnaden.

### Hur kan resursanvändningen minskas?

Genom att undvika onödiga beroenden och hålla
applikationen så enkel som möjligt.

### Vilka begränsningar finns?

Gratisplanen har begränsade resurser och servern
kan gå ner i viloläge när den inte används.
Det kan göra att första besöket tar längre tid.

Anteckningarna sparas inte permanent eftersom
applikationen inte använder någon databas.

### Vad händer om antalet användare ökar?

Vid fler användare kan det behövas en betald plan
med mer CPU och minne. En databas kan också behövas
för att spara användarnas anteckningar permanent.

## Länk till applikationen

https://notes-app-g1n2.onrender.com
