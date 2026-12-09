---
title: Jobb med saker
description: Sakskøen, statuser, svar og interne notater, omtaler, filer, sammenslåing og oppfølginger.
sidebar:
  order: 2
---

Åpne **Kundestøtte** i sidemenyen. En kundes saker vises også på siden til kunden.

## Køen

Øverst teller **Kundestøtteoversikt** sakene dine etter status: **Ny**, **Åpen**, **Venter** og **Løst**.

Under **Sakskø**:

- **Pågående** / **Løst** bytter mellom saker det fortsatt jobbes med, og saker som er løst eller lukket.
- Faner med ferdige visninger, hver med et antall: **Alle saker**, **Mine saker**, **Ikke tildelt**, **Venter på første svar**, **Venter på kunden** (status Venter) og **Ikke koblet** (avsenderen er ikke koblet til en kontakt ennå).
- **Søk i saker** søker i saksnummer, emne, navn og e-post til innsenderen.
- Filterknappen åpner **Filtre**: **Ansvarlig**, **Status**, **Prioritet**, **Kanal** og **Type**. **Bruk** for å bruke dem, **Tøm** for å fjerne dem.
- Sorter etter **Åpnet**, **Siste aktivitet** eller **Prioritet**.

Kolonnen **Venter** viser hvor lenge en sak har ventet på første svar.

## Statuser

| Status | Betydning |
|---|---|
| **Ny** | Mottatt, ikke plukket opp av en saksbehandler ennå. |
| **Åpen** | Tildelt og under arbeid. |
| **Venter** | Venter på svar fra kunden. |
| **På vent** | Satt på pause mens vi venter på noen andre, for eksempel et annet team. |
| **Løst** | Besvart. Et svar fra kunden åpner den igjen. Den lukkes av seg selv etter antall dager som er satt i [Saksregler](/nb/support/ticket-rules/). |
| **Lukket** | Avsluttet. Et nytt svar fra kunden åpner en oppfølgingssak. |

Et svar fra kunden på en sak med status **Løst**, **Venter** eller **På vent** setter den tilbake til **Åpen**.

## På en sak

Saken viser samtalen i midten og, til høyre, **Kundekontekst** (helsescore, livssyklusfase, fornyelsesdato, CSM, åpne saker), **Tildelt**, **Saksdetaljer** (Status, Prioritet, Type, Kanal, Kilde) og **Filer i saken**.

- **Tildel meg**, eller velg en kollega under **Tildelt**.
- **Merk som løst** når du er ferdig.
- **Gjenåpne** setter en lukket sak tilbake til Åpen.

### Svar eller internt notat

Feltet under samtalen har to faner:

- **Offentlig svar** – går til innsenderen på e-post, fra kundestøtteadressen deres. Ved siden av **Send svar** velger du statusen saken skal få; standard er **Venter**.
- **Internt notat** – bare teamet ditt ser det. Innsenderen ser det aldri. Klikk **Legg til notat**.

Svar krever et verifisert avsenderdomene; se [Sett opp e-post for kundestøtte](/nb/support/email-setup/). Hvis et svar ikke kan sendes, vises **Ikke sendt** med knappen **Prøv igjen**.

På en **Messenger**-sak vises svaret først i den besøkendes Messenger, og sendes bare på e-post hvis de ikke ser det i tide. Saken viser *«Sett i Messenger»* eller *«Sendes på e-post … hvis ikke sett»* under svaret. Se [Samtaler og svar](/nb/support/messenger/conversations/).

### Nevn en kollega

I et internt notat skriver du `@` og velger en kollega. Kollegaen får varselet **Nevnt i saksnotat**. Du kan nevne aktive fullverdige brukere i organisasjonen.

### Filer

Legg ved filer i et svar eller notat. Opptil **9 MB totalt per melding**. Tillatt: bilder (PNG, JPG, GIF, WebP), PDF, Word, Excel, PowerPoint, CSV og tekstfiler.

Filer kundene sender på e-post, via Messenger eller skjemaet, legges ved meldingen deres, og alle filer vises under **Filer i saken**.

### Ukjent avsender

Når en e-post kommer fra en adresse som ikke er en kontakt, er saken **Ikke koblet**, og høyre panel viser **Ukjent avsender**. Velg kontakten under **Koble til kontakt** og klikk **Lagre**, eller legg til en ny kontakt fra samme liste. Saker som ikke er koblet, kan fortsatt besvares.

### Saker fra nettstedet

En sak fra Messenger eller skjemaet viser merkelappen **E-post ikke bekreftet** i grått under innsenderen: *«Sendt fra nettstedet ditt. Adressen har ikke svart på e-post ennå.»* Hvem som helst kan skrive inn hvilken som helst e-postadresse på et nettsted, så inntil innsenderen svarer på e-post, gjentar ikke e-postsvarene deres det innsenderen skrev.

## Slå sammen saker

Når den samme henvendelsen kommer inn to ganger, klikker du **Slå sammen med…** og søker blant sakene til denne kunden. Velg saken som skal beholdes, og klikk **Slå sammen**.

Alle meldinger og filer flyttes til den valgte saken, og denne saken lukkes. **Dette kan ikke angres.** Du kan bare slå sammen saker for samme kunde; saker fra HubSpot kan ikke slås sammen.

Den sammenslåtte saken lenker til saken den ble slått sammen med (*Slått sammen med*).

## Oppfølginger

Et svar fra kunden på en **Lukket** sak åpner en **oppfølging**: en ny sak med nytt nummer, status **Ny**, og samme kunde, kontakt, innsender, emne og kanal. De to sakene lenker til hverandre (*Oppfølging av* og *Oppfølging*). Oppfølgingen kopierer ikke ansvarlig, prioritet eller type.

## Automatisk lukking

En **Løst** sak lukkes etter et antall dager (standard 4), med mindre kunden svarer. Antall dager setter du i [Saksregler](/nb/support/ticket-rules/). Saker fra HubSpot lukkes ikke automatisk.

## Registrer en sak for hånd

For en telefonsamtale eller en annen henvendelse som ikke kom inn på e-post, klikker du **Opprett sak** under fanen Kundestøtte.

1. Skriv inn **Emne** og **Beskrivelse**. Beskrivelsen blir den første meldingen fra kunden.
2. Velg **Kunde**, deretter **Kontakt** (eller **Ingen kontakt**). Fyll inn **Innsenders navn** og **Innsenders e-post**.
3. Under **Ruting** setter du **Kanal** (**Telefon**, **E-post** eller **Annet**), **Prioritet**, **Type** og **Ansvarlig**.
4. Klikk **Opprett sak**. Den havner i køen Ny.

E-poster til kundestøtteadressen blir saker av seg selv; dem trenger du ikke registrere.

## På en tavle

Du kan også følge saker på en tavle, der flytting av et kort endrer statusen til saken. Har teamet ditt en **Kundestøttesaker**-Space, får hver ny sak et kort der av seg selv, og kortet følger statusen til saken. Se [Saker og oppgaver på en tavle](/nb/spaces/tickets-and-tasks/#kundestøttesaker-space-en-fyller-seg-selv).

## Hvem kan gjøre hva

Organisasjonsadministratorer og Customer Success Managers med redigeringstilgang kan svare, endre saker, slå sammen og opprette saker. Brukere med bare lesetilgang kan lese saker. Se [Team og tillatelser](/nb/settings/team/).
