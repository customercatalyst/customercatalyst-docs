---
title: Maler for playbooks
description: Bygg fasene og oppgavene en playbook følger, og koble én playbook til den neste.
sidebar:
  order: 3
---

En playbook-mal er oppskriften; en [playbook](/nb/projects/playbooks/) er den oppskriften brukt på én kunde. Malene hører til hele organisasjonen.

Du finner dem under **Prosjekter › Maler**, i **Alle tilgjengelige playbooks**. Hver mal viser hvor mange kunder den brukes for (eller *Ikke brukt for en kunde*).

## Opprett en mal

1. Klikk **Ny playbook**.
2. Skriv inn **Navn** og **Beskrivelse**. Beskrivelsen vises på alle playbooks som lages fra denne malen.
3. Under **Legg til fase** skriver du et **Fasenavn** og klikker **Legg til fase**. Gjenta for hver fase.
4. For hver fase angir du **Estimert** … **dager i fasen**. Dette bestemmer fasens frist når den starter.
5. Legg til oppgaver i hver fase (se nedenfor).
6. Velg eventuelt en oppfølging under **Når denne playbooken er ferdig, start automatisk denne playbooken:**. **Tøm** fjerner den.
7. Klikk **Opprett playbook**.

Dra faser og oppgaver for å endre rekkefølgen.

## Legg til en oppgave i en fase

Klikk **Legg til oppgave** i en fase og fyll ut:

| Felt | Hva det gjør |
|---|---|
| **Oppgave**, **Beskrivelse** | Kopieres til oppgaven. Begge er obligatoriske. |
| **Starter** … **dager etter fasestart** | *«Tomt eller 0: oppgaven starter når den opprettes (når fasen begynner).»* |
| **Frist** … **dager etter start** | *«Tomt: fristen er fasens frist.»* |
| **Synlig for kunden** | *«Kunder på en delt playbook ser denne oppgaven, også før fasen starter.»* Se [Del en playbook](/nb/customer-portal/share-a-playbook/). |

Oppgavene opprettes når fasen deres begynner, tildeles playbookens ansvarlige og får prioriteten **Middels**.

## Rediger eller slett en mal

Bruk menyen på en mal: **Rediger** åpner byggeren (lagre med **Lagre endringer**), **Slett** fjerner den etter at du har bekreftet.

- Fjerner du en fase, slettes også oppgavene i den.
- Lukker du byggeren med endringer som ikke er lagret, kan du velge **Fortsett å redigere** eller **Fortsett** (da mister du endringene).
- Playbooks som allerede er i gang, bygger hver nye fase fra malen når fasen starter, så endringer i malen når også faser som ikke har startet ennå.

:::note
Du trenger tillatelsen Rediger for å opprette og redigere maler, og tillatelsen Slett for å slette dem. Se [Teaminnstillinger](/nb/settings/team/).
:::
