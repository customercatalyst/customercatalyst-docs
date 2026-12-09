---
title: Team og tillatelser
description: Inviter brukere og eksterne bidragsytere, se lisensene dine, angi roller, typer og tillatelser, og se hvem som kan åpne hvilke innstillinger.
sidebar:
  order: 2
---

Åpne **Innstillinger › Team**. Bare organisasjonsadministratorer kan åpne siden.

Listen viser hver brukers **Navn**, **E-post**, **Rolle**, **Type**, **Status** (**Aktiv**, **Inaktiv** eller **Invitert**) og når de sist var aktive.

## Lisenser

Tre kort øverst viser hvor mange lisenser av hver type som er i bruk: **Fullbrukere**, **Lesebrukere** og **Eksterne bidragsytere**. Hvert kort viser for eksempel **4 / 5**, en stolpe og hvor mange lisenser som er igjen (*«1 lisens igjen»*). Når alle lisensene av en type er brukt, står det **Alle lisenser er i bruk** i rødt på kortet.

Abonnementet ditt bestemmer antall lisenser. Kontakt CustomerCatalyst for å få flere.

## Inviter en bruker

1. Klikk **Legg til bruker**.
2. Fyll ut **Fornavn**, **Etternavn** og **E-post**.
3. Velg en **Rolle** og en **Brukertype**, og legg til **Tillatelser** (velg én, klikk **Legg til**, gjenta).
4. Klikk **Legg til bruker**. Brukeren får en invitasjon på e-post.

Du kan bare legge til en bruker når abonnementet ditt har en ledig lisens av den typen. Ellers ser du *«Fant ingen ledige lisenser i abonnementet ditt.»* En e-postadresse kan bare tilhøre én bruker.

## Rolle, type og tillatelser

Tre innstillinger avgjør hva en bruker kan gjøre.

| Innstilling | Verdier |
|---|---|
| **Rolle** | **Organisasjonsadmin** eller **Customer Success Manager**. |
| **Brukertype** | **Full bruker** eller **Kun lesetilgang**. Hver type bruker sine egne lisenser. |
| **Tillatelser** | **Vis**, **Rediger** og **Slett**. |

En bruker kan bare endre noe når de er **Full bruker** med riktig tillatelse og rollen deres har lov til det. Brukere med kun lesetilgang kan se, men ikke endre.

## Hva hver rolle kan åpne i Innstillinger

| Innstillingsside | Organisasjonsadmin | Customer Success Manager |
|---|---|---|
| Firmainnstillinger, Team, Kundestøtteinnstillinger, E-postinnstillinger, API-nøkler, Firmametrikker, Helsescore, Dataeksport | Ja | Nei |
| Kundetyper, Produkter, Tagger, Dataimport | Ja | Ja |
| Varsler, Kontoinnstillinger (dine egne) | Ja | Ja |

Firmasidene krever også tillatelsen **Rediger**. En side du ikke kan åpne, vises nedtonet i menyen Innstillinger.

I fanen Kundestøtte kan administratorer og customer success managers med **Rediger** svare på, endre, slå sammen og opprette saker.

## Endre eller fjern en bruker

Klikk på en bruker i listen:

- **Rediger bruker** – endre navn, rolle, type eller tillatelser, og klikk **Lagre endringer**.
- **Tilbakestill passord** – sender brukeren en e-post for å tilbakestille passordet. Hvis e-posten ikke kommer fram, tilbyr dialogen en lenke for tilbakestilling som du kan gi videre.
- **Deaktiver** – fjerner tilgangen. **Gjenopprett tilgang** gir den tilbake (hvis en lisens er ledig).
- **Slett bruker** – fjerner kontoen. Den anonymiseres, og historikken beholdes.

## Eksterne bidragsytere

En **ekstern bidragsyter** er en person utenfor teamet ditt og utenfor kundene dine, for eksempel en utvikler eller et byrå. De jobber sammen med deg i [Spaces](/nb/spaces/sharing/): de ser bare Spaces og kort du deler med dem. De bruker egne lisenser, adskilt fra brukerne dine.

Tabellen **Eksterne bidragsytere** viser hver av dem med **Navn**, **E-post** og datoen de ble **Invitert**.

### Inviter en ekstern bidragsyter

1. Klikk **Inviter bidragsyter**.
2. Fyll ut **Fornavn**, **Etternavn** og **E-post**.
3. Klikk **Inviter**.

De får en e-post for å lage et passord, og vises i listen når invitasjonen er sendt. Del deretter en Space med dem. Se [Del en Space](/nb/spaces/sharing/).

Alle med tillatelsen **Rediger** kan også invitere en ny ekstern bidragsyter rett fra vinduet **Del** i en Space. Da blir bidragsyteren lagt til i den Space-en med en gang. Se [Inviter personer til en Space](/nb/spaces/sharing/#inviter-personer-til-en-space). Det er fortsatt bare organisasjonsadministratorer som kan fjerne en ekstern bidragsyter fra organisasjonen.

Du kan ikke invitere:

- når alle lisenser for eksterne bidragsytere er i bruk. **Inviter bidragsyter** kan ikke klikkes, og siden viser *«Alle lisenser for eksterne bidragsytere er i bruk. Kontakt CustomerCatalyst for å legge til flere.»*
- en som allerede er ekstern bidragsyter: *«Denne e-postadressen er allerede en ekstern bidragsyter.»*
- en e-postadresse i teamet ditt eller i et annet CustomerCatalyst-team: *«E-postadresser i teamet ditt eller i et annet CustomerCatalyst-team kan ikke inviteres.»*
- en kontakt hos en av kundene dine. Del heller Space-en med firmaet deres.

### Hva en ekstern bidragsyter kan se

De logger inn på den vanlige innloggingssiden til CustomerCatalyst og havner i kundeportalen. Der ser de bare **Spaces** og **Innstillinger**:

- bare Spaces du har delt med dem,
- i disse bare kortene du har delt med eller tildelt dem.

De ser aldri kundene dine, playbooks, saker eller noe annet i arbeidsflaten din. Se [Eksterne brukere](/nb/customer-portal/external-users/#spaces).

### Fjern en ekstern bidragsyter

Klikk **×** på raden deres og bekreft med **Fjern**. *«De mister tilgangen til alle Spaces i teamet ditt med en gang, og en lisens blir ledig. Alt de har lagt til, blir værende.»*

Hvis du inviterer samme person igjen senere, bruker de kontoen de allerede har: de får ingen ny e-post med invitasjon og logger inn med det gamle passordet. Del Spaces med dem igjen, siden de ble tatt ut av alle Spaces da du fjernet dem.
