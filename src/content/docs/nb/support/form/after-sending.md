---
title: Etter innsending
description: Vis en takketekst eller send besøkende til en egen side.
sidebar:
  order: 3
---

Under **Innstillinger › Kundestøtteinnstillinger › Skjema › Utseende og tekster › Etter innsending** velger du ett av alternativene.

## Vis en takketekst

Skjemaet erstattes av en bekreftelse med saksnummeret og et sammendrag av det den besøkende sendte, pluss knappen **Send another request** (og en lenke til hjelpesiden din, hvis du har satt opp en).

Skriv din egen **Takketekst**, eller la feltet stå tomt for å bruke standardteksten:

> Thanks, \*REQUESTER_NAME\*. Your request is \*TICKET_NUMBER\*. We'll reply by email.

Du kan bruke disse plassholderne:

| Plassholder | Blir til |
|---|---|
| `*REQUESTER_NAME*` | Navnet til den besøkende |
| `*TICKET_NUMBER*` | Nummeret til den nye saken, som SUP-59 |
| `*REQUESTER_EMAIL*` | E-postadressen til den besøkende |

## Gå til en side

Skriv inn **Side som åpnes etter innsending**, en full adresse som starter med `https://` eller `http://`, som `https://example.com/thanks`. Etter innsending åpner nettleseren til den besøkende siden.

## E-posten den besøkende får

Den besøkende får også en e-post om at henvendelsen er mottatt. Du endrer ordlyden på fanen **E-post** i Kundestøtteinnstillinger (**Bekreftelse**).

For å hindre misbruk sendes ikke bekreftelsen etter 3 meldinger fra samme adresse på en dag, eller 200 for organisasjonen din på en dag. Saken opprettes likevel.

## Messenger

Messenger har sin egen **Etter innsending**-tekst på fanen Messenger; se [Tekster](/nb/support/messenger/texts/). Den sender ikke den besøkende videre til en annen side.
