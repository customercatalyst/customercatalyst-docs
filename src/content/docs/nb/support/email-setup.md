---
title: Sett opp e-post for kundestøtte
description: Avsenderdomene, kundestøtteadresse, videresending, en test-e-post og tekstene i e-postene om saker.
sidebar:
  order: 3
---

E-post for kundestøtte har to deler: **sending** (svarene sendes fra deres egen adresse) og **mottak** (e-poster til kundestøtteadressen blir saker). Begge settes opp under **Innstillinger › E-postinnstillinger › Kundestøtte** (organisasjonsadministratorer).

Fanen **Kanaler** i Kundestøtteinnstillinger viser hvor langt du har kommet: E-post-kortet viser **Sending** og **Mottak** når hver del er ferdig, og **Sett opp e-post** åpner E-postinnstillinger.

## 1. Verifiser avsenderdomenet

1. I E-postinnstillinger åpner du fanen **Domene**. Under **Avsenderdomene** skriver du inn domenet teamet ditt sender e-post fra, som `yourcompany.com` (uten `http://` eller `www.`), og klikker **Legg til domene**.
2. Du får to DNS-poster. Logg inn der DNS-en for domenet ditt administreres, og legg dem til:
   - en **TXT**-post med DKIM-vert og -verdi,
   - en **CNAME**-post med Return-Path-vert og -verdi.
3. Kom tilbake og klikk **Verifiser DNS-poster**. Statusen endres fra **Venter på DNS** til **Verifisert**.

Greit å vite:

- Noen DNS-leverandører legger domenet ditt til verten automatisk. I så fall skriver du bare inn delen før domenet.
- I Cloudflare setter du CNAME-posten til **DNS only** (grå sky).

:::note
Når avsenderdomenet er verifisert, går helsemetrikken **Kundestøttesaker** over til Automatisk for alle kundene dine. Du kan endre dette når som helst i innstillingene for helsescore, eller for en enkelt kunde.
:::

## 2. Angi kundestøtteadressen

På fanen **Kundestøtte**, under **Innboks for kundestøtte**:

1. Skriv inn **Avsendernavn** som kundene ser, som *Acme Support*.
2. Skriv inn **Kundestøtteadresse**. Den ligger på avsenderdomenet ditt: du skriver delen før `@`. Bruk bare bokstaver, tall, punktum, bindestrek eller understrek.
3. Klikk **Lagre**.

## 3. Videresend kundestøtte-innboksen

E-poster når CustomerCatalyst når innboksen din videresender dem. Under **Videresend kundestøtte-innboksen til** kopierer du adressen og setter opp videresending hos e-postleverandøren din. Skjermen har steg for **Google Workspace / Gmail**, **Microsoft 365 / Outlook** og andre leverandører.

- **Gmail** sender en bekreftelse før den videresender. Den vises på skjermen under *«Gmail sendte en bekreftelse på videresending»* – klikk **Bekreft i Gmail**. Noen Google-kontoer sender en kode i stedet; den vises også der.
- **Microsoft 365** blokkerer videresending til eksterne adresser som standard. Be IT-administratoren din tillate det for denne innboksen i policyen for utgående søppelpost i Microsoft 365 Defender.

Klikk deretter **Verifiser videresending**. CustomerCatalyst sender en test-e-post med en kode til kundestøtteadressen din. Når den kommer tilbake gjennom videresendingen, viser skjermen **Videresending verifisert**. Står det *«Test-e-posten kom ikke fram til oss»*, sjekker du videresendingsinnstillingene i innboksen din og prøver igjen.

## 4. Send en test-e-post

Under **Send en test-e-post** skriver du inn din egen adresse og klikker **Send test-e-post** for å se hvordan en e-post fra kundestøtteadressen kommer fram. Tilgjengelig når avsenderdomenet er verifisert.

## Tekster i e-postene

Under **Innstillinger › Kundestøtteinnstillinger › E-post** bestemmer du hvordan e-postene om saker hilser, bekrefter og avslutter. Du kan redigere dem når avsenderdomenet er verifisert.

Det finnes to typer e-post:

- **Svar** – teamets svar på en sak.
- **Bekreftelse** – e-posten «vi har mottatt henvendelsen din» som en kunde får når de åpner en sak.

| Felt | Hva det gjør |
|---|---|
| **Hilsen** | Den første linjen. Bruk `*FIRST_NAME*` for fornavnet til kontakten, som *Hei \*FIRST_NAME\*,* |
| **Navn når ukjent** | Brukes for `*FIRST_NAME*` når fornavnet til kontakten er ukjent. |
| **Signatur** | Svar: vises under navnet til saksbehandleren. Bekreftelse: vises til slutt. |
| **Melding** | Bare bekreftelse: teksten i bekreftelsen. Tomt felt gir standardteksten. |

Klikk **Lagre** på hver fane.

E-postene om saker viser logoen fra Kundestøtteinnstillinger (**Generelt › Merkevare**). Uten logo brukes logoen fra [Firmainnstillinger](/nb/settings/company/).

## E-postsporing

Fanen **Sporing** i E-postinnstillinger har en egen adresse for å logge e-poster med kundene (ikke saker): legg den til som BCC når du sender, eller videresend en e-post fra en kunde til den.
