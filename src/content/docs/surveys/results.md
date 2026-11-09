---
title: Results and responses
description: Read a survey's NPS, response rate and answers, per round and per customer.
sidebar:
  order: 3
---

Click a survey in the list to open it. The header shows its status and a line such as *NPS · Every 3 months · Last sent 05.11.26 · Round 2*. A survey that hasn't been sent shows *"Not sent yet"*.

## Pick a round

The round selector at the top shows **Latest round** by default. Pick **All rounds** to see every round together, or **Round 1**, **Round 2** and so on for one round.

## Responses

The **Responses** tab lists every answer.

- The cards at the top count **All responses**, **Promoters (9-10)**, **Passives (7-8)** and **Detractors (0-6)**. Click a card to show only that band.
- **Search responses** finds answers by contact name, customer name or comment.
- **Filters** narrows by band, **Company** and **CSM** (the customer's CSM when the survey was sent). Click **Apply**, or **Clear** to remove them.
- The sort button orders them **Newest first**, **Oldest first**, **Score high to low** or **Score low to high**.
- Each row shows the **Score**, **Contact**, **Customer**, **Comment**, when they **Responded** and the **CSM**.
- Choose **10**, **20**, **50** or **100 per page** at the bottom.

New answers show up when you open the page. To see answers that came in while it was open, click **Refresh** (the circular arrow). It refreshes at most once a minute; clicking again sooner does nothing.

## Insights

The **Insights** tab sums up the round you picked:

- **NPS score (-100 to 100)**, *"based on N responses"*. With no answers yet it shows **–**.
- **Sent**, **Delivered**, **Opened**, **Responded** and **Response rate** (responded out of sent).
- **NPS by round**: how the score moved from round to round.
- **Answers by band**: promoters, passives and detractors as a ring chart.
- **Audience**: the **Customers** and **Contact roles** it goes to, the **Frequency** and **Next send**, and who was left out: **Skipped · surveyed in the last 30 days** (see [Quarantine](/surveys/email-settings/#quarantine)), **Skipped · duplicate email**, **Skipped · opted out**, plus **Bounced** and **Failed** emails.

Delivered, opened and bounced counts can take a few minutes to catch up.

## On the customer's page

A customer's page has a **Surveys** tab with every answer its contacts gave, to any survey: **Contact**, **Survey round**, **Score**, **Comment** and **Date**. Pick one contact with **All contacts**, change the page size, and click **Refresh** for new answers (at most once a minute). See [The customer page](/customers/customer-detail/#surveys).

The **Contacts** table shows each contact's **Last NPS**, their latest score. See [Contacts](/customers/contacts/).

## NPS in the health score

Survey answers can feed the customer's **NPS** health metric. When the customer's NPS source is **Automatic**, the value is the *"Average of each contact's latest answer in the last 12 months"* and updates after each answer. The customer's NPS then shows *Automatic · last 12 months · N contacts*. A customer switches to Automatic the first time it is included in a survey; if you set it back to **Manual**, survey answers no longer change it. See [Metric sources](/health-scores/metric-sources/).

## Detractor alerts

When a contact answers 0–6, the customer's CSM gets a **Survey detractor** notification. Each person chooses whether it arrives by email, in the bell, or not at all; see [Notifications](/settings/notifications/).

## Find a survey

Type a survey's name in the global search at the top of the app; surveys are listed under **Surveys**. See [Global search](/getting-started/finding-your-way/#global-search).
