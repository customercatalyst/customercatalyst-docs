---
title: Tavler og kort
description: Opprett en Space, sett opp fasene, og legg til, flytt og jobb med kort.
sidebar:
  order: 2
---

## Opprett en Space

1. Åpne **Spaces** og klikk **Opprett Space**.
2. Skriv inn et **Navn** (opptil 50 tegn).
3. Velg en **Type**: **Tom**, **Kundestøttesaker** eller **Prosjekt**. Se [de tre typene](/nb/spaces/#de-tre-space-typene).
4. Klikk **Opprett Space**.

Den nye Space-en åpnes med startfasene for typen.

## Sett opp fasene

Åpne Space-en og klikk **Rediger Space**. Under **Faser** (*«Kolonnene på tavlen, fra venstre mot høyre.»*) er hver rad én fase:

| Innstilling | Hva den gjør |
|---|---|
| **Navn** | Kolonnetittelen. |
| **Kategori** | **Ikke startet**, **Pågår** eller **Fullført**. Et kort i en **Fullført**-fase regnes som ferdig: det skjules av **Skjul fullførte kort**, det fullfører en tilknyttet oppgave, og det regnes som ferdig i et prosjekt. |
| **Farge** | Fargen på kolonnen: **Nøytral**, **Merkevare**, **Advarsel**, **Suksess** eller **Info**. |
| **WIP-grense** | Det høyeste antallet kort du vil ha i fasen samtidig. Kolonneoverskriften viser antallet som for eksempel **5 / 4** og blir rød når fasen har flere kort enn grensen. Hvis du legger til eller flytter kort forbi grensen, får du spørsmål først; se [Over WIP-grensen](#over-wip-grensen). **0** betyr ingen grense. |

På Spaces av typen **Kundestøttesaker** og **Prosjekt** har hver fase i tillegg **Saksstatuser** og **Status ved slipp**. Se [Saker og oppgaver på en tavle](/nb/spaces/tickets-and-tasks/#faser-og-saksstatuser).

- **Legg til fase** legger til en fase til slutt.
- Pilene opp og ned flytter en fase til venstre eller høyre på tavlen.
- Sletteikonet fjerner en fase etter at du har bekreftet: *«Kortene flyttes til den første fasen.»* En Space har alltid minst én fase.

Endringer i fasene lagres fortløpende. **Lagre endringer** lagrer navnet på Space-en.

Hvis du endrer kategorien til en fase til eller fra **Fullført**, blir dine egne kort i fasen merket som ferdige eller ikke ferdige.

## Legg til et kort

- Klikk **Legg til kort** over tavlen for å legge til et kort i den første fasen, eller **+** i en kolonneoverskrift for å legge det til i den fasen.
- Under **Type** beholder du **Kort**, skriver inn en **Tittel** (*«Hva må gjøres?»*, opptil 200 tegn), sjekker **Fase** og klikker **Legg til kort**.

Kortet havner nederst i fasen. Vil du legge en sak eller en oppgave på tavlen i stedet, velger du **Sak** eller **Oppgave** under **Type**; se [Saker og oppgaver på en tavle](/nb/spaces/tickets-and-tasks/#legg-til-en-sak-eller-en-oppgave).

På en **Prosjekt**-Space legger du ikke til kort her: du henter dem fra de andre Spaces-ene dine med **Planlegg prosjekt**. Se [Prosjekter](/nb/spaces/sprints/).

## Flytt kort

Dra et kort etter håndtaket øverst til høyre (de seks prikkene).

- Slipp det **på et annet kort** for å legge det rett over det kortet, i samme fase eller en annen.
- Slipp det **på en kolonneoverskrift** for å legge det øverst i den fasen.
- Slipp det **i det tomme feltet nederst i en kolonne** for å legge det sist i den fasen. I en lang kolonne vises feltet **Flytt til slutten** nederst mens du drar; slipp kortet der.

Mens du drar, er stedet der kortet havner, uthevet. Kolonnene er høye nok til flere kort og ruller hver for seg; siden ruller også.

Drar du fra et annet sted på kortet, skjer det ingenting, så du kan fortsatt klikke på et kort for å åpne det.

Du kan også flytte et kort uten å dra:

- I **Liste**-visningen velger du en fase i kolonnen **Fase** for kortet.
- På det åpne kortet endrer du **Fase**.

Når du flytter et kort for en sak eller oppgave, kan også saken eller oppgaven endres. Se [Saker og oppgaver på en tavle](/nb/spaces/tickets-and-tasks/).

## Over WIP-grensen

Når en flytting eller et nytt kort ville gitt en fase flere kort enn **WIP-grensen**, får du spørsmål først: *«Denne fasen er over WIP-grensen»*, for eksempel *«Pågår har en WIP-grense på 4 og vil få 5 kort. Legge til likevel?»*

- **Legg til likevel** fortsetter.
- **Avbryt** endrer ingenting.

Du får spørsmålet når du drar eller flytter et kort inn i fasen, og når du legger til kort med **Legg til kort**, **+** i en kolonne, **Legg til eksisterende** eller **Planlegg prosjekt**.

## Jobb med et kort

Klikk på et kort for å åpne det. Øverst ser du Space-en, tittelen, fasen kortet er i, og hva slags kort det er.

Til venstre:

| Felt | |
|---|---|
| **Fase** | Flytter kortet, på samme måte som når du drar det. |
| **Ansvarlig** | En kollega, eller **Ikke tildelt**. På en delt Space også en kontakt hos en kunde kortet er delt med, eller en ekstern bidragsyter i Space-en. Initialene vises på kortet. |
| **Prioritet** | **Høy**, **Middels** eller **Lav**. |
| **Frist** | Vises på kortet. |
| **Størrelse** | **S**, **M** eller **L**, eller **Ikke angitt**. |
| **Story points** og **Forretningspoeng** | Hele tall. Hver kolonneoverskrift summerer dem som **SP** og **BP**. |
| **Beskrivelse** | Fritekst. |
| **Etiketter** | Skriv en etikett og klikk **Legg til**. Klikk **×** på en etikett for å fjerne den. |
| **Filer** | Last opp filer til kortet. Alle i teamet ditt kan åpne dem. |
| **Estimerte timer** | Et tall. |
| **Delt med** | Kundene og de eksterne bidragsyterne som ser kortet, eller *Bare teamet ditt*. Se [Del en Space](/nb/spaces/sharing/#velg-kortene-de-ser). |

Fase, ansvarlig, prioritet, størrelse, etiketter og filer lagres med en gang. Tittel, beskrivelse, frist og poeng lagres når du klikker **Lagre endringer**.

Et kort for en sak eller oppgave henter tittelen fra saken eller oppgaven, så du kan ikke gi det nytt navn her. Bruk **Åpne sak** eller **Åpne oppgave** for å gå til den.

En fil kan ikke fjernes fra et kort etter at den er lagt til.

## Kommentarer

På høyre side av et åpent kort vises **Kommentarer**, eldste først, med hvem som skrev hver kommentar og når.

1. Skriv i feltet nederst (*«Skriv en kommentar»*).
2. Legg ved filer hvis du vil.
3. Huk av for **Intern** for å merke kommentaren som intern. Den får merkelappen **Intern**. Du kan ikke legge ved filer i en intern kommentar.
4. Klikk **Publiser**.

## Slett et kort

Åpne kortet, klikk **Slett kort** og bekreft: *«Det forsvinner fra tavlen for alle i teamet ditt.»* Du trenger **Slett**-tillatelsen.

Sletter du et kort for en sak eller oppgave, fjernes det bare fra denne tavlen. Selve saken eller oppgaven blir værende.

## Slett en Space

Klikk **Rediger Space**, deretter **Slett Space**, og bekreft: *«Den forsvinner for alle i teamet ditt.»* Bare organisasjonsadministratorer med **Slett**-tillatelsen ser dette. Saker og oppgaver i Space-en påvirkes ikke.
