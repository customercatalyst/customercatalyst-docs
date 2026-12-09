---
title: Saker og oppgaver på en tavle
description: Legg kundestøttesaker og oppgaver på en tavle, koble faser til saksstatuser, og hold tavler, saker og oppgaver i takt.
sidebar:
  order: 3
---

Et kort kan stå for en [kundestøttesak](/nb/support/tickets/) eller en [oppgave](/nb/projects/tasks/). Saken eller oppgaven er kilden: kortet viser tittelen, og flytting av kortet og endringer i saken eller oppgaven holder hverandre oppdatert.

En sak eller oppgave kan ligge i flere Spaces, men bare én gang i hver.

## Legg til en sak eller en oppgave

**Én om gangen:**

1. Klikk **Legg til kort** (eller **+** i en kolonne).
2. Under **Type** velger du **Sak** eller **Oppgave**.
3. Søk etter saken eller oppgaven og velg den. Ligger den allerede i denne Space-en, ser du **Finnes allerede i denne Space-en**.
4. Sjekk **Fase** og klikk **Legg til kort**.

**Flere samtidig:**

1. Klikk **Legg til eksisterende**.
2. Bytt mellom **Saker** og **Oppgaver**, søk, og huk av for dem du vil ha. Hver sak viser saks-ID og emne (for eksempel *CAT-112 · Innlogging feiler*). Hver rad viser også kunden og den ansvarlige (sakens eller oppgavens ansvarlige). Det som allerede ligger på tavlen, er merket **På tavlen** og kan ikke hukes av.
3. Vil du snevre inn listen, velger du en kollega i **Ansvarlig** (*Alle ansvarlige* viser alle).
4. Vil du se på en sak eller oppgave før du legger den til, klikker du på raden (ikke avkrysningsboksen). En sak åpnes i en ny fane i nettleseren; en oppgave åpnes over listen.
5. Velg en **Fase** og klikk **Legg til N til tavlen**.

*«Saker havner i fasen som har statusen deres, fullførte oppgaver i den første Fullført-fasen.»* Alt annet havner i fasen du valgte. De nye kortene vises etter et sekund eller to. Hvis fasen ville gått over WIP-grensen, får du spørsmål først; se [Over WIP-grensen](/nb/spaces/boards-and-cards/#over-wip-grensen).

Du kan legge til saker som er opprettet i CustomerCatalyst. Saker synkronisert fra HubSpot og sammenslåtte saker kan ikke legges til, og det kan heller ikke arkiverte oppgaver.

## Kundestøttesaker-Space-en fyller seg selv

På en **Kundestøttesaker**-Space legger du ikke til saker for hånd:

- Når du oppretter Space-en, fylles den med de åpne sakene dine og med saker som er løst eller lukket de siste 30 dagene. Med mange saker kan dette ta noen minutter.
- Hver ny sak får et kort i hver Kundestøttesaker-Space i organisasjonen, uansett om den kom inn på e-post, via Messenger eller skjemaet, eller ble registrert for hånd.
- Saker synkronisert fra HubSpot vises ikke.

Du kan fortsatt legge til oppgaver og egne kort i en Kundestøttesaker-Space.

## Faser og saksstatuser

På Spaces av typen **Kundestøttesaker** og **Prosjekt** har hver fase i **Rediger Space** to innstillinger til:

| Innstilling | Hva den gjør |
|---|---|
| **Saksstatuser** | Statusene denne fasen har. En sak vises i fasen som har den nåværende statusen dens. En fase kan ha flere statuser (startfasen **Ferdig** har **Løst** og **Lukket**), men hver status kan bare ligge i én fase. |
| **Status ved slipp** | En av statusene i fasen. Når du slipper et sakskort i denne fasen, får saken denne statusen. |

Startfasene i en Kundestøttesaker-Space:

| Fase | Saksstatuser | Status ved slipp |
|---|---|---|
| Ny | Ny | Ny |
| Åpen | Åpen | Åpen |
| Venter | Venter | Venter |
| På vent | På vent | På vent |
| Ferdig | Løst, Lukket | Løst |

I en Kundestøttesaker-Space bør hver status ha en fase. Mangler en status fase, viser Rediger Space og tavlen *«Disse saksstatusene har ingen fase, så sakene vises i den første fasen: …»*. Du kan likevel lagre; saker med den statusen ligger i den første fasen til du gir statusen en fase.

I en Prosjekt-Space er saksstatusene valgfrie. I en **Tom** Space har fasene ingen saksstatuser: sakskort blir liggende i fasen der du la dem.

## Flytte et sakskort

Når du slipper et sakskort i en fase med **Status ved slipp**, og fasen ikke allerede har sakens status, får saken den statusen. Det er det samme som å endre statusen på saken: endringen vises på sakens tidslinje under navnet ditt, og alt som vanligvis følger av en statusendring, skjer (for eksempel lukkes en **Løst** sak av seg selv etter antall dager som er satt i [Saksregler](/nb/support/ticket-rules/)).

Slipper du kortet i en fase uten status ved slipp, flyttes bare kortet.

En **Lukket** sak kan bare settes tilbake til **Åpen**. Slipper du den i en annen fase, flyttes kortet, men saken forblir Lukket.

## Når en sak endres

Når statusen til en sak endres hvor som helst (på saken, ved svar fra kunden, ved automatisk lukking eller på en annen tavle), flyttes kortene til fasen som har den nye statusen, i alle Spaces, hver etter sine egne faser. I en Space der ingen fase har statusen, blir kortet liggende der det er.

Et sakskort regnes som ferdig så lenge saken er **Løst** eller **Lukket**.

**Løste og lukkede saker er synlige i 30 dager** etter at de ble løst, og forsvinner så fra tavlen. En sak du legger til for hånd som allerede er løst eller lukket, vises i 30 dager fra du la den til. Hvis saken gjenåpnes, vises kortet igjen.

En sak som er [slått sammen](/nb/support/tickets/#slå-sammen-saker) med en annen, forsvinner fra alle tavler. Saken den ble slått sammen med, beholder sine egne kort.

## Flytte et oppgavekort

Oppgaver er enten åpne eller fullførte, så de følger **Kategori** for fasen:

- Slipp et oppgavekort i en **Fullført**-fase: oppgaven fullføres.
- Dra det ut av en Fullført-fase: oppgaven gjenåpnes.

## Når en oppgave endres

- En oppgave som fullføres hvor som helst (oppgavelisten, en Playbook, en annen tavle), flytter kortene sine til den **første Fullført-fasen** i hver Space. I en Space uten Fullført-fase blir kortet liggende der det er.
- En oppgave som gjenåpnes hvor som helst, flytter kortene sine fra en Fullført-fase til den **første Ikke startet-fasen** (eller den første fasen, hvis det ikke finnes noen).

## Greit å vite

- Tittelen på kortet er sakens emne eller oppgavens navn. Den endres når saken eller oppgaven får nytt navn.
- **Åpne sak** og **Åpne oppgave** på det åpne kortet tar deg til saken eller oppgaven.
- Å slette et kort endrer eller sletter ikke saken eller oppgaven.
