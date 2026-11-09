---
title: Email settings for surveys
description: The sender name and address of survey emails, where replies go, and the quarantine that stops contacts being surveyed too often.
sidebar:
  order: 4
---

Organization admins set up survey emails in **Settings › Email settings**, on the **Surveys** tab.

## Your sending domain first

Survey emails go out from your own domain, the same verified sending domain your support emails use. Until it is verified, the Surveys tab shows *"Set up your sending domain first."* with a **Go to Domain** button. See [Set up support email](/support/email-setup/).

## Survey sender

*"Survey emails are sent from this name and address. Replies go to your support address."*

| Field | What to enter |
|---|---|
| **Sender name** | The name contacts see, for example your company name. Left empty, your organization's name is used. |
| **Sender address** | The part before the **@**, for example *feedback*. The domain after it is your verified sending domain. *"Use letters, numbers, dots, dashes or underscores only."* |

When a contact replies to a survey email, the reply goes to your support address, so it reaches your team like any other support email.

Click **Save**. Surveys can't be sent until a sender address is saved.

## Quarantine

The quarantine stops the same people being surveyed again and again. In the app: *"To prevent survey fatigue, contacts who received a survey of this type within this period are left out of this round. They become eligible again once the period ends."*

1. Under **Quarantine**, enter a number of days: a whole number from 0 to 365. The default is **30**.
2. Click **Save**.

The note below shows what it does, for example *"Contacts who got a survey in the last 30 days are skipped. 0 turns it off."*

- It counts every NPS survey your organization sent, not only this one. A contact who got one NPS survey last week is skipped by another NPS survey this week.
- **0** turns it off: *"While it is off, every eligible contact receives this survey, even if they were surveyed recently."*
- Skipped contacts are counted on the round as **Skipped · surveyed in the last 30 days**. See [Insights](/surveys/results/#insights).
- Test emails don't count.

The **Recipients** tab of each survey shows the current setting, with **Change** to come here.
