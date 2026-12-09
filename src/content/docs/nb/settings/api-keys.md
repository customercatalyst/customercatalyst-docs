---
title: API-nøkler og tillatte nettsteder
description: Offentlige nøkler, hva de kan brukes til, nettstedene de virker på, og hvordan du bytter ut og trekker tilbake nøkler.
sidebar:
  order: 8
---

Nettstedet ditt identifiserer seg overfor CustomerCatalyst med en **offentlig nøkkel**. Du administrerer nøklene under **Innstillinger › API-nøkler** (organisasjonsadministratorer).

## Offentlige nøkler

En offentlig nøkkel starter med `pk_`. Den legges i koden på nettstedet ditt, så alle kan se den. Det er helt i orden: den kan bare sende brukshendelser og åpne widgetene, og bare på nettstedene du tillater. Nøkler utløper aldri av seg selv. De virker til du bytter dem ut eller trekker dem tilbake.

Hver nøkkel viser navnet, hele nøkkelen (du kan kopiere den igjen når som helst), hva den kan brukes til, nettstedene, når den sist ble brukt og statusen: **Aktiv**, eller *Stenger …* etter et bytte.

## Bruksområder

Velg minst ett når du oppretter en nøkkel:

| Bruksområde | Lar nøkkelen |
|---|---|
| **Usage tracking** | Sende brukshendelser fra produktet ditt. |
| **Messenger** | Åpne Messenger-widgeten. |
| **Support form** | Åpne kundestøtteskjemaet. |

Én nøkkel kan ha alle tre. Messenger og skjemaet bruker alltid samme nøkkel, valgt i fanen Messenger eller Skjema i kundestøtteinnstillingene.

## Tillatte nettsteder

Hver nøkkel trenger minst ett nettsted. Nøkkelen virker bare på sider fra disse nettstedene:

- **Et eksakt nettsted**: `example.com`, `shop.example.com`, eller `localhost:3000` for testing. Det må stemme nøyaktig: `example.com` tillater ikke `www.example.com` eller `example.com:8080`.
- **Et jokertegn**: `*.example.com` tillater alle underdomener (`www.example.com`, `help.example.com`), på alle porter, men **ikke** selve `example.com`. Legg til begge hvis du trenger begge.

Du kan godt lime inn en hel adresse: `https://example.com/contact` lagres som `example.com`. Jokertegn på delte vertsadresser (som `*.vercel.app` eller `*.github.io`) avvises, fordi de også ville tillatt andres nettsteder.

**En nøkkel uten nettsteder virker ingen steder.** Hvis en side ikke står på listen, vises verken Messenger eller skjemaet der.

### Sett på nettsteder som ikke står på listen

Når en nøkkel blir brukt på et nettsted som ikke står på listen, vises nettstedet under *«Seen on sites not on the list:»* med knappen **Legg til**. Legg det bare til hvis det er ditt.

Du kan endre navnet og nettstedene til en nøkkel når som helst med **Rediger**. I fanene i kundestøtteinnstillingene tar **Edit websites** og **Add websites** deg til samme sted.

## Bytt ut en nøkkel

**Roll** lager en ny nøkkel med samme navn, bruksområder og nettsteder. Legg den nye nøkkelen inn i koden på nettstedet ditt, og la den gamle stenge. Velg når den gamle nøkkelen stenger:

- **Now** (nå)
- **In 24 hours** (om 24 timer, standard)
- **In 7 days** (om 7 dager)

Fram til da virker begge nøklene. Bytt ut den gamle nøkkelen i koden på nettstedet ditt (`data-key`) før den stenger.

Hvis nøkkelen kan brukes til **Support form**, bytter kundestøtteinnstillingene til den nye nøkkelen av seg selv. En nøkkel som bare har **Messenger**, gjør ikke det: velg den nye nøkkelen i fanen Messenger i kundestøtteinnstillingene og lagre.

## Trekk tilbake en nøkkel

**Trekk tilbake** stopper nøkkelen med en gang. Sporing og widgetene slutter å virke på alle nettsteder som bruker den.
