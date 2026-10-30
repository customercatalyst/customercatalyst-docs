---
title: Getting started
description: What you need before you switch on Messenger or the support form.
---

You need an admin account in CustomerCatalyst (one that can edit your organization's settings). Then set up three things, in this order.

## 1. A verified sending domain and a support address

Messenger and the support form can only be switched on once CustomerCatalyst can send email for you. Open **Settings › Email settings** and:

1. **Add your sending domain** and add the two DNS records it shows (a TXT record for DKIM and a CNAME record for Return-Path) at your DNS provider.
2. Click **Verify DNS records** until both show as verified.
3. Fill in the **support address** (and the sender name).

Until this is done, the Support settings page says *"Set up your sending domain and support address first."* next to each channel, with a **Set up email** button that takes you there.

Forwarding your support mailbox to CustomerCatalyst is what makes the **Email** channel receive tickets. Messenger and the form don't need it.

## 2. A public API key with your sites

Your website identifies itself with a **public key** (it starts with `pk_`). Open **Settings › API keys**, click **Create key** and:

- give it a name, like *Marketing site*,
- tick the abilities you need: **Messenger**, **Support form** (and **Usage tracking** if you also send usage events),
- add the sites it may work on, like `example.com` and `*.example.com`.

A key only works on the sites in its list. See [API keys and allowed sites](/api-keys/).

## 3. Switch the channels on

Open **Settings › Support settings**. The page has six tabs: **General**, **Channels**, **Messenger**, **Form**, **Email** and **Ticket rules**.

- **General** — your brand colour, logo, corners and font, your help site and your topics. Both widgets use them.
- **Channels** — one card per channel (Email, Messenger, Form) with its status and on/off switch.
- **Messenger** and **Form** — the look, the texts, the key to use and the code for your site.
- **Email** — how ticket emails greet, confirm and sign off.
- **Ticket rules** — ticket prefix, auto-close and when Messenger replies are emailed.

Then follow [Set up Messenger](/messenger/set-up/) or [Add the support form](/support-form/add-to-your-site/).

:::note
After you save, your site can take up to a minute to show the change. The settings are cached for 60 seconds.
:::
