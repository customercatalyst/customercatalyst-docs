---
title: Legg Messenger på nettstedet ditt
description: Hvor du limer inn Messenger-koden, uansett hvilken nettstedbygger du bruker.
sidebar:
  order: 4
---

Kopier koden fra **Innstillinger › Kundestøtteinnstillinger › Messenger › Legg det på nettstedet ditt › Kopier kode**. Den ser slik ut:

```html
<script src="https://widget.customercatalyst.io/v1/messenger.js" data-key="pk_…" async></script>
```

`data-key` er den offentlige nøkkelen din. Kopier alltid koden fra appen: den har nøkkelen din og riktig adresse.

## Hvor du limer den inn

Lim inn koden **før den avsluttende `</body>`-taggen på hver side** der Messenger skal vises. De fleste nettsteder har ett sted som legges til på alle sider – en bunntekst, et oppsett eller en innstilling for «egendefinert kode». Bruk det.

Lim den inn én gang per side. Havner den to ganger på samme side, lastes Messenger likevel bare én gang.

### Bubble

Legg til et **HTML element** på siden (eller i et gjenbrukbart element som ligger på alle sider, som topp- eller bunnteksten) og lim inn koden i det. Slå av **Display in iframe** for det elementet. Inne i en iframe når ikke Messenger selve siden.

### Webflow

Lim inn koden i nettstedets egendefinerte kode (før `</body>`), eller i et **Embed**-element på siden.

### WordPress

Lim inn koden i bunnteksten til temaet ditt, eller bruk en plugin som legger til kode før `</body>` på alle sider.

### Google Tag Manager

Opprett en **Custom HTML**-tag med koden og utløs den på alle sider.

## Sjekk at det fungerer

Åpne nettstedet ditt og se etter chatknappen i hjørnet. Hvis den ikke er der, se [Messenger eller skjemaet vises ikke](/nb/troubleshooting/#messenger-eller-skjemaet-vises-ikke).

Hvis du valgte **Bare min egen knapp**, finnes det ingen chatknapp; [legg til din egen knapp](/nb/support/messenger/open-from-your-button/).
