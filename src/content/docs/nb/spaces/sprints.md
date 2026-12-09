---
title: Prosjekter
description: Planlegg tidsavgrensede prosjekter med kort fra de andre Spaces-ene dine, kjør dem på en prosjekttavle og fullfør dem.
sidebar:
  order: 4
  label: Prosjekt-Spaces
---

En **Prosjekt**-Space organiserer arbeidet i prosjekter: faste tidsperioder med et mål og et sett med kort. Kortene kommer fra de andre Spaces-ene dine. Et kort blir liggende i sin egen Space mens det er med i et prosjekt, og du flytter det på prosjekttavlen for seg.

Et prosjekt er **Planlagt**, **Aktiv** eller **Fullført**. Bare ett prosjekt per Space kan være aktivt om gangen.

## Opprett et prosjekt

1. Opprett en Space av typen **Prosjekt** (se [Opprett en Space](/nb/spaces/boards-and-cards/#opprett-en-space)) og åpne den.
2. Klikk **Opprett ditt første prosjekt**, eller **Nytt prosjekt** når Space-en allerede har prosjekter.
3. Fyll inn:
   - **Navn**: fylles ut som *Prosjekt 1*, *Prosjekt 2* og så videre; endre det hvis du vil.
   - **Mål**: *«Hva skal dette prosjektet oppnå?»*
   - **Varighet**: **1 uke**, **2 uker** (standard), **3 uker**, **4 uker** eller **Egendefinert**.
   - **Startdato**: i dag som standard.
   - **Sluttdato**: regnes ut fra startdatoen og varigheten. Velg den selv med **Egendefinert**. *«Sluttdato kan ikke være før startdato.»*
4. Klikk **Opprett prosjekt**. Det starter som **Planlagt**.

Med **Rediger prosjekt** endrer du navn, mål og datoer senere.

## Prosjektoverskriften

Øverst i en Prosjekt-Space:

- **Velg prosjekt** bytter mellom de aktive og planlagte prosjektene i Space-en, aktive først. Huk av for **Vis fullførte** ved siden av for å vise fullførte prosjekter også. Space-en åpnes på det aktive prosjektet, eller på det nyeste planlagte når ingen er aktive.
- Statusen til prosjektet, målet, og **Kort**, **Story points**, **Forretningspoeng**, **Ferdig** (ferdige kort av alle), **Datoer** og **Varighet**.
- Knappene **Nytt prosjekt**, **Rediger prosjekt**, **Start prosjekt**, **Fullfør prosjekt**, **Del** og **Planlegg prosjekt**.

## Planlegg et prosjekt

1. Klikk **Planlegg prosjekt**.
2. Til venstre er kort fra de andre Spaces-ene dine. Søk, eller snevre inn med **Alle Spaces** og **Alle prioriteter**. Hver rad viser kortets Space, ansvarlig og poeng; et sakskort starter med saks-ID-en (for eksempel *CAT-112*).
3. Huk av for kort for å legge dem til. De vises til høyre under **Prosjektomfang**, med antall kort og summen av story points og forretningspoeng. Klikk fjernikonet på et kort der (eller fjern haken) for å ta det ut.
4. Klikk **Lagre plan**. Hvis en fase ville gått over WIP-grensen, får du spørsmål først; se [Over WIP-grensen](/nb/spaces/boards-and-cards/#over-wip-grensen).

Nye kort starter i den første fasen i prosjektet; kort som allerede er ferdige, starter i den første **Fullført**-fasen. Et kort kan bare være med i ett prosjekt som ikke er fullført om gangen, så kort som allerede er med i et annet åpent prosjekt, vises ikke (*«Kort i et annet åpent prosjekt vises ikke.»*).

Du kan planlegge et prosjekt mens det er planlagt eller aktivt.

## Start et prosjekt

Klikk **Start prosjekt** på et planlagt prosjekt. Det blir **Aktiv**. Hvis et annet prosjekt i denne Space-en allerede er aktivt, er knappen grået ut (*«Bare ett prosjekt kan være aktivt om gangen»*): fullfør det først.

## Jobb på prosjekttavlen

Prosjekttavlen viser kortene i prosjektet i Prosjekt-Space-ens egne faser. Flytt, filtrer, søk og åpne kort akkurat som på en hvilken som helst tavle; se [Tavler og kort](/nb/spaces/boards-and-cards/).

Når du flytter et kort på prosjekttavlen, flyttes det **ikke** i sin egen Space. De to stedene følger hverandre bare når arbeid blir ferdig eller gjenåpnes:

- **Dine egne kort**: slipp et kort i en **Fullført**-fase på en av tavlene, så flyttes det til den første Fullført-fasen på den andre tavlen også. Drar du det ut igjen, flytter den andre tavlen det til den første **Ikke startet**-fasen. Faser midt imellom er uavhengige av hverandre.
- **Sakskort** følger sakens status på hver tavle, etter hver tavles egne faser. Se [Saker og oppgaver på en tavle](/nb/spaces/tickets-and-tasks/#når-en-sak-endres).
- **Oppgavekort** følger oppgaven: fullført eller gjenåpnet, på begge tavlene. Se [Saker og oppgaver på en tavle](/nb/spaces/tickets-and-tasks/#når-en-oppgave-endres).

Det åpne kortet viser **Prosjekt:** med navnet på prosjektet; klikk på det for å gå til prosjekttavlen.

## Fullfør et prosjekt

1. Klikk **Fullfør prosjekt** på det aktive prosjektet.
2. Du ser hvor mange kort som er **Ferdig** og **Uferdige**, og **Story points ferdig**.
3. Under **Uferdige kort flyttes til** velger du et planlagt prosjekt i denne Space-en, eller **Tilbake til backlog**.
4. Klikk **Fullfør prosjekt**.

*«Kort i en Fullført-fase blir værende i dette prosjektet. Tilbake til backlog tar resten ut av alle prosjekter.»* Kort som tas ut av et prosjekt, blir liggende i sine egne Spaces, der de var. Kort som flyttes til et planlagt prosjekt, beholder fasen sin.

Et fullført prosjekt beholder de ferdige kortene sine, så du kan se tilbake på det: huk av for **Vis fullførte** og velg det i **Velg prosjekt**. Det er skrivebeskyttet: du kan ikke planlegge, starte eller redigere det, eller flytte kortene. Når ingen prosjekter er aktive, viser Space-en *«Ingen aktive prosjekter»*: start eller planlegg et prosjekt, eller velg et tidligere prosjekt.

## Del et prosjekt med kunden din

Klikk **Del** i prosjektoverskriften for å dele dette ene prosjektet med kontakter hos kundene dine eller med de eksterne bidragsyterne dine. Resten av Space-en og de andre prosjektene forblir private. Del deretter kortene de skal se fra **Delt med** på hvert kort. Steg for steg: [Del et prosjekt](/nb/spaces/sharing/#del-et-prosjekt).

På et delt prosjekt:

| | Teamet ditt | Personer du har delt prosjektet med |
|---|---|---|
| Se prosjektet | Alle prosjekter og alle kort | Bare dette prosjektet, og bare kortene som er delt med firmaet deres eller med dem |
| Kommentarer | Alle, også interne | Alle unntatt interne; de ser hvem som skrev hver kommentar |
| Flytte kort mellom faser | Ja | Ja, med tilgangen **Kan flytte**, så lenge prosjektet ikke er fullført |
| Kommentere og legge ved filer i kommentarer | Ja | Ja |
| Planlegge, starte, fullføre, gjenåpne, opprette eller redigere prosjekter | Ja | Nei |
| Legge til eller fjerne kort | Ja | Nei |

De jobber i kundeportalen, under **Spaces**. Se [Eksterne brukere](/nb/customer-portal/external-users/#spaces).
