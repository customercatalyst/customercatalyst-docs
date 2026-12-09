---
title: E-postinnstillinger for undersøkelser
description: Avsendernavn og -adresse for e-post med undersøkelser, hvor svarene havner, og karantenen som hindrer at kontakter får undersøkelser for ofte.
sidebar:
  order: 4
---

Organisasjonsadministratorer setter opp e-post for undersøkelser under **Innstillinger › E-postinnstillinger**, i fanen **Undersøkelser**.

## Først avsenderdomenet ditt

E-post med undersøkelser sendes fra ditt eget domene, det samme verifiserte avsenderdomenet som e-post fra kundestøtte bruker. Fram til det er verifisert, viser fanen Undersøkelser *«Sett opp avsenderdomenet ditt først.»* med knappen **Gå til domene**. Se [Sett opp e-post for kundestøtte](/nb/support/email-setup/).

## Avsender for undersøkelser

*«E-post med undersøkelser sendes fra dette navnet og denne adressen. Svar går til kundestøtteadressen din.»*

| Felt | Hva du skriver inn |
|---|---|
| **Avsendernavn** | Navnet kontaktene ser, for eksempel firmanavnet ditt. Står det tomt, brukes navnet på organisasjonen din. |
| **Avsenderadresse** | Delen før **@**, for eksempel *tilbakemelding*. Domenet etter er det verifiserte avsenderdomenet ditt. *«Bruk bare bokstaver, tall, punktum, bindestrek eller understrek.»* |

Når en kontakt svarer på en e-post med en undersøkelse, går svaret til kundestøtteadressen din, slik at det når teamet ditt som all annen e-post til kundestøtte.

Klikk **Lagre**. Undersøkelser kan ikke sendes før en avsenderadresse er lagret.

## Karantene

Karantenen hindrer at de samme personene får undersøkelser igjen og igjen. I appen står det: *«For å unngå undersøkelsestretthet utelates kontakter som har fått en undersøkelse av denne typen i perioden. De blir aktuelle igjen når perioden er over.»*

1. Under **Karantene** skriver du inn et antall dager: et heltall fra 0 til 365. Standard er **30**.
2. Klikk **Lagre**.

Merknaden under viser hva innstillingen gjør, for eksempel *«Kontakter som fikk undersøkelse de siste 30 dagene hoppes over. 0 slår det av.»*

- Den teller alle NPS-undersøkelser organisasjonen din har sendt, ikke bare denne. En kontakt som fikk en NPS-undersøkelse forrige uke, hoppes over av en annen NPS-undersøkelse denne uken.
- **0** slår den av. Da får alle aktuelle kontakter undersøkelsen, også de som nylig har fått en.
- Kontakter som hoppes over, telles på runden som **Hoppet over · fikk undersøkelse de siste 30 dager**. Se [Innsikt](/nb/surveys/results/#innsikt).
- Test-e-poster teller ikke.

Fanen **Mottakere** på hver undersøkelse viser gjeldende innstilling, med **Endre** for å komme hit.
