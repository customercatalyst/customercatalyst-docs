---
title: Åpne Messenger fra din egen knapp
description: Hvilken som helst lenke eller knapp på siden din kan åpne Messenger.
sidebar:
  order: 5
---

Legg til `data-ccm-open="new"` på en knapp eller lenke på en side som har Messenger-koden:

```html
<button type="button" data-ccm-open="new">Message us</button>
```

| Verdi | Åpner |
|---|---|
| `data-ccm-open="new"` | Skjermen for ny melding, klar til å skrive. |
| `data-ccm-open="home"` | Startsiden i Messenger. |

Dette fungerer også for knapper som legges til på siden senere. I Bubble, Webflow eller andre byggere legger du det til som et egendefinert attributt på elementet (navn `data-ccm-open`, verdi `new`).

## Bare din egen knapp

Vil du skjule den runde knappen i hjørnet og bare åpne Messenger fra dine egne knapper, velger du **Chatknapp › Bare min egen knapp** på fanen Messenger og lagrer.

## Fra JavaScript

```js
CustomerCatalystMessenger.open();      // home screen
CustomerCatalystMessenger.open('new'); // new-message screen
CustomerCatalystMessenger.close();
```

Se [JavaScript-API-et](/nb/developers/javascript-api/).
