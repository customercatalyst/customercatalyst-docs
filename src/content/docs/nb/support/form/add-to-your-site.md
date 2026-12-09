---
title: Legg kundestøtteskjemaet på nettstedet ditt
description: Legg skjemaet inn på en side, åpne det fra din egen knapp, eller lenk til siden vi har for deg.
sidebar:
  order: 1
---

Kundestøtteskjemaet åpner en sak med kanalen **Nettskjema** og sender den besøkende en e-post om at meldingen er mottatt. Samtalen fortsetter deretter på e-post. Skjemaet fungerer uansett om Messenger er på eller av.

## Før du starter

- Et verifisert avsenderdomene og en kundestøtteadresse – se [Sett opp e-post for kundestøtte](/nb/support/email-setup/).
- En offentlig nøkkel med funksjonen **Kundestøtteskjema** og nettstedet ditt på listen – se [API-nøkler og tillatte nettsteder](/nb/settings/api-keys/).

## Slå det på

1. Åpne **Innstillinger › Kundestøtteinnstillinger › Skjema**.
2. Under **Legg det på nettstedet ditt** velger du **Offentlig nøkkel**. Står det *«This key has no websites yet, so the form won't show.»*, klikker du **Legg til nettsteder**.
3. Sett opp feltene, utseendet og tekstene, og klikk **Lagre endringer**.
4. Slå skjemaet **på** med bryteren øverst på fanen (eller på fanen **Kanaler**). Det gjelder med en gang.

## Legg det på nettstedet ditt

Delen **Legg det på nettstedet ditt** gir deg tre måter. Velg én; alle tre åpner det samme skjemaet. Kopier alltid koden fra appen: den har nøkkelen din og riktig adresse.

### Inne på en side

Skjemaet vises der du plasserer den tomme boksen:

```html
<div id="cc-support-form"></div>
<script src="https://widget.customercatalyst.io/v1/form.js" data-key="pk_…" data-target="#cc-support-form" async></script>
```

`data-target` peker på boksen. Uten `data-target` (og uten `data-open`) vises skjemaet akkurat der script-taggen er limt inn, så lenge den ligger i sidens body.

I **Bubble** limer du inn koden i et **HTML element** der skjemaet skal vises, og slår av **Display in iframe** for det elementet. I **Webflow** bruker du et **Embed**-element. I begge kan du utelate `data-target` og den tomme boksen: skjemaet vises der elementet er.

### Fra min egen knapp

Skjemaet åpnes som et popupvindu når den besøkende klikker på knappen din:

```html
<script src="https://widget.customercatalyst.io/v1/form.js" data-key="pk_…" data-open="#your-button-id" async></script>
```

Bytt ut `#your-button-id` med id-en til knappen din. Popupvinduet lukkes med ×-knappen eller Esc-tasten.

### Bare lenke

En side vi har for deg, på en adresse som:

```
https://widget.customercatalyst.io/f/your-organization
```

Bruk den i e-poster, i appen din eller på hjelpesiden din. Du får lenken når du har lagret skjemaet én gang; den vises på fanen Skjema og på fanen **Kanaler**. Adressen forblir den samme.

Siden viser logoen din, en tittel (standard *«your organization's name support»*) og en linje under den (standard *«We'll reply by email.»*). Du endrer dem under **Utseende og tekster › Sidetittel** og **Linje under tittelen**. Når skjemaet er av, står det *«This form is closed right now.»* på siden.

## Utseende og tekster

Under **Utseende og tekster** på fanen Skjema. Tomme tekster gir standardteksten.

| Felt | Standard |
|---|---|
| **Tittel** | Contact support |
| **Beskrivelse** | Tell us what happened. We'll reply by email. |
| **Knapp** | Send |

Standardtekstene i skjemaet er på engelsk. Skriv dine egne tekster hvis skjemaet skal vises på norsk.

Farge, logo, hjørner og skrifttype hentes fra fanen **Generelt**. Fanen Skjema viser dem med lenken **Endre under Generelt**; se [Utseende](/nb/support/messenger/appearance/).

**Hjelpesiden din** (fanen Generelt) legger ett av disse til i skjemaet:

- **Vis en lenke** – en linje over skjemaet: *«Looking for an answer? Search …»*.
- **Send dit først** – besøkende ser først *«Most answers are on our help site.»* med en knapp til hjelpesiden din og en **Contact support**-knapp som åpner skjemaet.
- **Ikke vis** – ingenting.

:::note
Når du har lagret, kan det ta opptil ett minutt før skjemaet på nettstedet ditt endres.
:::
