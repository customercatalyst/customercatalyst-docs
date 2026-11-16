---
title: Team and permissions
description: Invite users and external contributors, see your seats, set roles, types and permissions, and see who can open which settings.
sidebar:
  order: 2
---

Open **Settings › Team**. Only organization admins can open it.

The list shows each user's **Name**, **Email**, **Role**, **Type**, **Status** (**Active**, **Inactive** or **Invited**) and when they were last active.

## Seats

Three cards at the top show how many seats of each kind are in use: **Full users**, **View-only users** and **External contributors**. Each shows, for example, **4 / 5**, a bar, and how many seats are left (*"1 seat left"*). When every seat of a kind is taken, the card says **All seats in use** in red.

Your subscription sets the number of seats. Contact CustomerCatalyst to add seats.

## Invite a user

1. Click **Add User**.
2. Fill in **First name**, **Last name** and **Email**.
3. Pick a **Role** and a **User type**, and add their **Permissions** (pick one, click **Add**, repeat).
4. Click **Add user**. They get an email invitation.

You can only add a user while your subscription has a free seat of that type. Otherwise you see *"No available seats found in your subscription."* An email address can belong to one user only.

## Role, type and permissions

Three settings decide what a user can do.

| Setting | Values |
|---|---|
| **Role** | **Organization Admin** or **Customer Success Manager**. |
| **User type** | **Full User** or **View-only**. Each type uses its own seats. |
| **Permissions** | **View**, **Edit** and **Delete**. |

A user can change something only when they are a **Full User** with the needed permission, and their role is allowed to do it. View-only users can look but not change.

## What each role can open in Settings

| Settings page | Organization Admin | Customer Success Manager |
|---|---|---|
| Company settings, Team, Support settings, Email settings, API keys, Company metrics, Health score, Data export | Yes | No |
| Customer types, Products, Tags, Data import | Yes | Yes |
| Notifications, Account settings (your own) | Yes | Yes |

The company pages also need the **Edit** permission. A page you can't open is shown greyed out in the Settings menu.

In the Support tab, admins and customer success managers with **Edit** can reply, change, merge and create tickets.

## Change or remove a user

Click a user in the list:

- **Edit user** — change their name, role, type or permissions, then **Save changes**.
- **Reset password** — sends them a password reset email. If the email doesn't arrive, the dialog offers a reset link you can pass on.
- **Deactivate** — takes away their access. **Restore Access** gives it back (if a seat is free).
- **Delete user** — removes the account. It is anonymised and its history is kept.

## External contributors

An **external contributor** is someone outside your team and your customers, such as a developer or an agency. They work with you in [Spaces](/spaces/sharing/): they only see the spaces and cards you share with them. They use their own seats, separate from your users.

The **External contributors** table lists each one with **Name**, **Email** and the date they were **Invited**.

### Invite an external contributor

1. Click **Invite contributor**.
2. Fill in **First name**, **Last name** and **Email**.
3. Click **Invite**.

They get an email to set a password, and appear in the list once the invitation is sent. Then share a space with them; see [Share a space](/spaces/sharing/).

Anyone with **Edit** permission can also invite a new external contributor straight from a space's **Share** window, which adds them to that space at once. See [Invite people to a space](/spaces/sharing/#invite-people-to-a-space). Removing an external contributor from your organization stays with organization admins.

You can't invite:

- when all external contributor seats are in use. **Invite contributor** can't be clicked and the page says *"All external contributor seats are in use. Contact CustomerCatalyst to add seats."*
- someone who already is an external contributor: *"This email is already an external contributor."*
- an email of your team or of another CustomerCatalyst team: *"Emails of your team or of another CustomerCatalyst team cannot be invited."*
- a contact of one of your customers. Share the space with their company instead.

### What an external contributor can see

They sign in on the normal CustomerCatalyst sign-in page and land in the customer portal. There they see only **Spaces** and **Settings**:

- only the spaces you shared with them,
- on those spaces, only the cards you shared with them or assigned to them.

They never see your customers, playbooks, tickets or anything else in your workspace. See [External users](/customer-portal/external-users/#spaces).

### Remove an external contributor

Click the **×** on their row and confirm with **Remove**. *"They lose access to every space of your team right away and free a seat. Everything they added stays."*

If you invite the same person again later, they use the account they already have: they don't get a new invitation email and sign in with their old password. Share the spaces with them again; removing them took them out of every space.

