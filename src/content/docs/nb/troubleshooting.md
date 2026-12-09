---
title: Feilsøking
description: En meny mangler, widgetene vises ikke, e-post kommer ikke frem, svar vises ikke i Messenger, HubSpot-saker.
---

## Jeg ser ikke en meny eller en knapp

Hva du kan se og endre, avhenger av rollen, brukertypen og tillatelsene dine.

- **En side i Innstillinger er grået ut.** Rollen din har ikke tilgang til den. Firmainnstillinger, Team, Innstillinger for kundestøtte, E-postinnstillinger, API-nøkler, Firmamålinger, Helsescore og Dataeksport er for organisasjonsadministratorer.
- **Knapper mangler på saker eller i innstillinger** (som **Opprett sak**, **Send svar**, **Legg til tagg**). Du må være **Fullbruker** med tillatelsen **Rediger**. Lesebrukere kan se, men ikke endre.

Be en organisasjonsadministrator sjekke brukeren din under **Innstillinger › Team**. Se [Team og tillatelser](/nb/settings/team/).

## Messenger eller skjemaet vises ikke

Når noe er feil, viser widgeten ingenting i stedet for en feilmelding på siden din. Gå gjennom denne listen:

1. **Kanalen er slått på.** Innstillinger › Innstillinger for kundestøtte › Kanaler: Messenger- eller Skjema-kortet er slått på.
2. **Avsenderdomenet ditt er verifisert, og kundestøtteadressen er satt.** Uten dem kan ikke kanalen slås på. Innstillinger › E-postinnstillinger.
3. **Riktig nøkkel er valgt.** På fanen Messenger eller Skjema, under nøkkelvelgeren, er en nøkkel valgt, og den har funksjonen Messenger eller Kundestøtteskjema. `data-key` i koden på siden din er denne nøkkelen (eller nøkkelen den ble byttet ut med – se [Bytt en nøkkel](/nb/settings/api-keys/#bytt-ut-en-nøkkel)).
4. **Nettstedet ditt står på nøkkelens liste, nøyaktig.** Innstillinger › API-nøkler. `example.com` dekker ikke `www.example.com`; legg til `*.example.com` for underdomener. Sjekk adressen i adressefeltet for `www.` og for en port. Hvis nøkkelen viser *«Sett på nettsteder som ikke står på listen»*, er nettstedet ditt sannsynligvis der – klikk **Legg til**.
5. **Koden ligger ikke i en iframe.** I Bubble slår du av **Display in iframe** på HTML-elementet som inneholder koden. I Webflow bruker du et **Embed**-element eller nettstedets egendefinerte kode.
6. **Nettstedets Content Security Policy tillater widgeten.** En streng policy blokkerer den uten varsel. Se [Content Security Policy](/nb/developers/content-security-policy/).
7. **Vent et minutt.** Etter at du har lagret innstillinger eller endret nettstedene til en nøkkel, kan det ta opptil ett minutt før nettstedet ditt er oppdatert. Last inn siden på nytt etter det.
8. **Se i nettleserkonsollen.** Åpne utviklerverktøyene i nettleseren (fanene Console og Network) og last inn siden på nytt. Et blokkert skript, en avvist forespørsel til `widget.customercatalyst.io` eller en melding om Content Security Policy forteller deg hvilket steg som mangler.

For Messenger med **Bare min egen knapp**: det finnes ingen hjørneknapp, og det er med vilje. Sjekk at knappen din har `data-ccm-open="new"` og ligger på en side som har Messenger-koden.

For skjemaet fra din egen knapp: sjekk at `data-open` samsvarer med knappens id, med `#`.

## E-post til kundestøtteadressen blir ikke til saker

- **Videresendingen er verifisert.** Innstillinger › E-postinnstillinger › Innboks for kundestøtte viser **Videresending verifisert**. Hvis ikke, klikker du **Verifiser videresending**; se [Sett opp e-post for kundestøtte](/nb/support/email-setup/#3-videresend-kundestøtte-innboksen).
- **Gmail ba om en bekreftelse.** Den vises på skjermen for E-postinnstillinger; klikk **Bekreft i Gmail**.
- **Microsoft 365 blokkerer videresending** til eksterne adresser som standard. IT-administratoren din kan tillate det i policyen for utgående søppelpost i Microsoft 365 Defender.
- **Noen e-poster hoppes over med vilje:** automatiske svar (som fraværsmeldinger), returmeldinger og e-post fra din egen kundestøtteadresse.
- **Bruker du også HubSpot?** Hvis kundestøtteadressen din sender til både HubSpot og CustomerCatalyst, blir hver e-post til to saker. Bruk bare én av dem.

## En kunde eller besøkende fikk ikke en e-post

- **Sjekk adressen.** Besøkende skriver inn e-postadressen selv; en skrivefeil betyr at e-posten ikke kommer frem.
- **Søppelpost.** Be den besøkende se der.
- **Avsenderdomene.** Innstillinger › E-postinnstillinger: begge DNS-postene må fortsatt være verifisert. Uten et verifisert domene kan ikke svar sendes.
- **Daglige grenser for bekreftelser.** E-posten «vi har mottatt henvendelsen din» sendes ikke etter 3 meldinger fra samme adresse på én dag, eller 200 for organisasjonen din på én dag. Saken opprettes likevel, og Messenger lover da ikke den besøkende en kopi.
- **Svar i Messenger.** Svaret ditt på en Messenger-sak sendes bare på e-post hvis den besøkende ikke har sett det i Messenger innen forsinkelsen under [Regler for saker](/nb/support/ticket-rules/#svar-i-messenger) (standard 5 minutter). Under svaret viser saken *«Sett i Messenger»* (ingen e-post nødvendig) eller *«Sendes på e-post …»*.

## Svar vises ikke i Messenger

- **Samme nettleser.** Messenger viser bare samtaler som er startet i nettleseren den besøkende bruker. På en annen enhet eller nettleser – eller etter at nettleserdata er slettet eller den besøkende har klikket **Ikke deg?** – er listen tom. Den besøkende får likevel svarene dine på e-post.
- **Svar på e-post vises uten tekst.** En melding den besøkende har sendt på e-post, vises som *«Svarte på e-post»* uten selve teksten. Dette er med vilje; se [Hva besøkende ser](/nb/support/messenger/privacy/).
- **Interne notater vises aldri.** Bare svar vises.
- **En lukket sak fikk en oppfølging.** Når den besøkende skriver på en lukket sak, opprettes en oppfølgingssak, og Messenger viser den.
- **En sammenslått sak.** Når en Messenger-sak slås sammen med en annen sak, forsvinner den fra den besøkendes Messenger. Svar på saken den ble slått sammen med.
- **Gi det noen sekunder.** En åpen samtale ser etter nye svar hvert 10. sekund, listen hvert 30. sekund.

## HubSpot-saker

- **Ingen svarboks på en sak.** Saker som synkroniseres fra HubSpot, er skrivebeskyttet her. Svar på dem i HubSpot; du kan fortsatt legge til interne notater.
- **Endringer fra HubSpot vises ikke ennå.** De kommer inn ved neste synkronisering.

Se [HubSpot](/nb/integrations/hubspot/).

## Står du fortsatt fast?

Send oss en e-post på [support@customercatalyst.io](mailto:support@customercatalyst.io).
