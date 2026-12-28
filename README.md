# Cyber-Aware

Cyber-Aware è un progetto web con frontend React, Vite e TypeScript. Il sito pubblico è pubblicato su GitHub Pages:

https://mattia-meola.github.io/Cyber-Aware/

## Struttura

- `client/`: applicazione frontend.
- `server/`: server Express e route API.
- `shared/schema.ts`: schema Drizzle condiviso.
- `docs/`: documentazione del progetto.

## Sviluppo locale

Requisiti: Node.js 20 e npm.

```bash
npm ci
npm run dev
```

Per generare la build:

```bash
npx vite build
```

Per compilare anche il bundle server:

```bash
npm run build
```

Il workflow GitHub Actions `.github/workflows/pages.yml` pubblica esclusivamente il frontend statico. GitHub Pages non esegue il server Express e non ospita le API.

## Stato delle funzionalità backend

**Il backend non è pronto per l'uso in produzione.** Attualmente:

- lo storage applicativo usa `MemStorage`, quindi i dati sono volatili e si perdono al riavvio;
- le route di registrazione e login rispondono HTTP 503;
- le route amministrative rispondono HTTP 503;
- l'invio dei contatti risponde HTTP 503;
- il campo password nello schema Drizzle non è ancora definito come hash e non deve essere usato per autenticare utenti.

Queste route restano intenzionalmente disabilitate. Non riattivarle prima di avere completato persistenza PostgreSQL, hashing robusto delle password, sessioni sicure, autorizzazione per ruolo, protezione anti-abuso e test dedicati.

La presenza di dipendenze PostgreSQL/Drizzle o di uno schema DB non equivale a una connessione database attiva: il layer storage attualmente esporta un'istanza `MemStorage`.

## Prima di un rilascio backend

1. Configurare un database PostgreSQL gestito e il relativo `DATABASE_URL` come secret dell'ambiente server.
2. Implementare migrazioni versionate e sostituire `MemStorage` con un repository persistente.
3. Migrare le credenziali a hash con salt usando un algoritmo password-hashing dedicato.
4. Implementare sessioni server-side persistenti con cookie HttpOnly, Secure e SameSite.
5. Applicare middleware di autenticazione e autorizzazione a tutte le route riservate.
6. Aggiungere rate limiting, validazione, logging privo di dati personali e test automatici.
7. Distribuire il server su un hosting backend separato da GitHub Pages e verificare CORS, HTTPS e gestione dei secret.

Fino al completamento di questi passaggi, il sito GitHub Pages va considerato una versione frontend statica dimostrativa.
