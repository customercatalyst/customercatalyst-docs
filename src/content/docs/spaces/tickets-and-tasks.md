---
title: Tickets and tasks on a board
description: Put support tickets and tasks on a board, map stages to ticket statuses, and keep boards, tickets and tasks in step.
sidebar:
  order: 3
---

A card can stand for a [support ticket](/support/tickets/) or a [task](/projects/tasks/). The ticket or task stays the source: the card shows its title, and moving the card and changing the ticket or task keep each other up to date.

A ticket or task can be on several spaces, but only once on each.

## Add a ticket or a task

**One at a time:**

1. Click **Add card** (or the **+** in a column).
2. Under **Type**, pick **Ticket** or **Task**.
3. Search for the ticket or task and pick it. If it's already on this space you see **Already on this space**.
4. Check the **Stage** and click **Add card**.

**Several at once:**

1. Click **Add existing**.
2. Switch between **Tickets** and **Tasks**, search, and tick the ones you want. Each ticket shows its ticket ID and subject (for example *CAT-112 · Login fails*). Each row also shows its customer and its owner (the ticket's assignee or the task's assignee). Items already on the board are marked **On board** and can't be ticked.
3. To narrow the list, pick a teammate in **Assignee** (*All assignees* shows everyone).
4. To look at a ticket or task before you add it, click its row (not the checkbox). A ticket opens in a new browser tab; a task opens on top of the list.
5. Pick a **Stage** and click **Add N to board**.

*"Tickets go to the stage that holds their status, completed tasks to the first Completed stage."* Anything else goes to the stage you picked. New cards appear after a second or two. If the stage would go over its WIP limit, you are asked first; see [Over the WIP limit](/spaces/boards-and-cards/#over-the-wip-limit).

You can add tickets created in CustomerCatalyst. Tickets synced from HubSpot and merged tickets can't be added, nor can archived tasks.

## The Support tickets space fills itself

On a **Support tickets** space you don't add tickets by hand:

- When you create the space, it fills with your open tickets and with tickets solved or closed in the last 30 days. With many tickets this can take a few minutes.
- Every new ticket gets a card on every Support tickets space of your organization, whether it came in by email, Messenger, the form or was logged by hand.
- Tickets synced from HubSpot are not shown.

You can still add tasks and your own cards to a Support tickets space.

## Stages and ticket statuses

On **Support tickets** and **Project** spaces, each stage in **Edit space** has two more settings:

| Setting | What it does |
|---|---|
| **Ticket statuses** | The statuses this stage holds. A ticket shows in the stage that holds its current status. A stage can hold several statuses (the starting **Done** stage holds **Solved** and **Closed**), but each status can be in only one stage. |
| **Status on drop** | One of the stage's statuses. Dropping a ticket card on this stage gives the ticket this status. |

The starting stages of a Support tickets space:

| Stage | Ticket statuses | Status on drop |
|---|---|---|
| New | New | New |
| Open | Open | Open |
| Pending | Pending | Pending |
| Hold | Hold | Hold |
| Done | Solved, Closed | Solved |

On a Support tickets space every status should have a stage. If one doesn't, Edit space and the board show *"These ticket statuses have no stage, so their tickets show in the first stage: …"*. You can still save; tickets with that status sit in the first stage until you give the status a stage.

On a Project space the ticket statuses are optional. On an **Empty** space stages have no ticket statuses: ticket cards stay in the stage where you put them.

## Moving a ticket card

When you drop a ticket card on a stage with a **Status on drop**, and the stage doesn't already hold the ticket's status, the ticket gets that status. It's the same as changing the status on the ticket: the change shows on the ticket's timeline under your name, and everything that normally follows a status change happens (for example, a **Solved** ticket closes on its own after the days set in [Ticket rules](/support/ticket-rules/)).

Dropping on a stage without a status on drop only moves the card.

A **Closed** ticket can only go back to **Open**. If you drop it on another stage, the card moves but the ticket stays Closed.

## When a ticket changes

When a ticket's status changes anywhere (on the ticket, by a customer reply, by auto-close, or on another board), its cards move to the stage that holds the new status, on every space, each by its own stages. On a space where no stage holds the status, the card stays where it is.

A ticket card counts as done while the ticket is **Solved** or **Closed**.

**Solved and closed tickets stay visible for 30 days** after they were resolved, then leave the board. A ticket you add by hand that is already solved or closed shows for 30 days from when you add it. If the ticket is reopened, its card shows again.

A ticket that is [merged](/support/tickets/#merge-tickets) into another one leaves every board. The ticket it went into keeps its own cards.

## Moving a task card

Tasks are either open or completed, so they follow the stage **Category**:

- Drop a task card on a **Completed** stage: the task is completed.
- Drag it out of a Completed stage: the task is reopened.

## When a task changes

- A task completed anywhere (the task list, a playbook, another board) moves its cards to the **first Completed stage** of each space. A space without a Completed stage leaves the card where it is.
- A task reopened anywhere moves its cards from a Completed stage to the **first Not started stage** (or the first stage, if there is none).

## Things to know

- The card's title is the ticket's subject or the task's name. It changes when the ticket or task is renamed.
- **Open ticket** and **Open task** on the open card take you to the ticket or task.
- Deleting a card doesn't change or delete the ticket or task.
