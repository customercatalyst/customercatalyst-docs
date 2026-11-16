---
title: Boards and cards
description: Create a space, set up its stages, and add, move and work on cards.
sidebar:
  order: 2
---

## Create a space

1. Open **Spaces** and click **Create space**.
2. Enter a **Name** (up to 50 characters).
3. Pick a **Type**: **Empty**, **Support tickets** or **Project**. See [the three types](/spaces/#the-three-types-of-space).
4. Click **Create space**.

The new space opens with the starting stages of its type.

## Set up the stages

Open the space and click **Edit space**. Under **Stages** (*"The columns of the board, left to right."*) each row is one stage:

| Setting | What it does |
|---|---|
| **Name** | The column title. |
| **Category** | **Not started**, **In progress** or **Completed**. A card in a **Completed** stage counts as done: it is hidden by **Hide completed cards**, it completes a linked task, and it counts as done in a project. |
| **Colour** | The colour of the column: **Neutral**, **Brand**, **Warning**, **Success** or **Info**. |
| **WIP limit** | The most cards you want in this stage at once. The column header shows the count as, for example, **5 / 4** and turns red when the stage has more cards than the limit. Adding or moving cards past the limit asks first; see [Over the WIP limit](#over-the-wip-limit). **0** means no limit. |

On **Support tickets** and **Project** spaces each stage also has **Ticket statuses** and **Status on drop**. See [Tickets and tasks on a board](/spaces/tickets-and-tasks/#stages-and-ticket-statuses).

- **Add stage** adds a stage at the end.
- The up and down arrows move a stage left or right on the board.
- The delete icon removes a stage after you confirm: *"Its cards move to the first stage."* A space always keeps at least one stage.

Changes to stages are saved as you make them. **Save changes** saves the space's name.

Changing a stage's category to or from **Completed** marks your own cards in that stage as done or not done.

## Add a card

- Click **Add card** above the board to add a card to the first stage, or the **+** in a column header to add it to that stage.
- Under **Type**, keep **Card**, enter a **Title** (*"What needs doing?"*, up to 200 characters), check the **Stage** and click **Add card**.

The card goes to the bottom of the stage. To put a ticket or a task on the board instead, pick **Ticket** or **Task** under **Type**; see [Tickets and tasks on a board](/spaces/tickets-and-tasks/#add-a-ticket-or-a-task).

On a **Project** space you don't add cards here: you take them from your other spaces with **Plan project**. See [Projects](/spaces/sprints/).

## Move cards

Drag a card by the handle in its top-right corner (the six dots).

- Drop it **on another card** to put it just above that card, in the same stage or another one.
- Drop it **on a column's header** to put it at the top of that stage.
- Drop it **in the empty area at the bottom of a column** to put it at the end of that stage. On a long column, a **Move to the end** strip shows at the bottom while you drag; drop the card there.

While you drag, the spot where the card will land is highlighted. Columns are tall enough for several cards and scroll on their own; the page scrolls too.

Dragging from anywhere else on the card does nothing, so you can still click a card to open it.

You can also move a card without dragging:

- In the **List** view, pick a stage in the card's **Stage** column.
- On the open card, change **Stage**.

Moving a ticket or task card can change the ticket or task too. See [Tickets and tasks on a board](/spaces/tickets-and-tasks/).

## Over the WIP limit

When a move or an add would put a stage over its **WIP limit**, you are asked first: *"This stage is over its WIP limit"*, for example *"In progress has a WIP limit of 4 and will have 5 cards. Add anyway?"*

- **Add anyway** goes ahead.
- **Cancel** changes nothing.

You are asked when you drag or move a card into the stage, and when you add cards to it with **Add card**, the **+** in a column, **Add existing** or **Plan project**.

## Work on a card

Click a card to open it. The top shows the space, the title, the card's stage and its kind.

On the left:

| Field | |
|---|---|
| **Stage** | Moves the card, the same as dragging it. |
| **Assignee** | A teammate, or **Unassigned**. On a shared space also a contact of a customer the card is shared with, or an external contributor on the space. Their initials show on the card. |
| **Priority** | **High**, **Medium** or **Low**. |
| **Due date** | Shown on the card. |
| **Size** | **S**, **M** or **L**, or **Not set**. |
| **Story points** and **Business points** | Whole numbers. Each column header adds them up as **SP** and **BP**. |
| **Description** | Free text. |
| **Labels** | Type a label and click **Add**. Click the **×** on a label to remove it. |
| **Files** | Upload files to the card. Everyone on your team can open them. |
| **Estimated hours** | A number. |
| **Shared with** | The customers and external contributors who see this card, or *Only your team*. See [Share a space](/spaces/sharing/#choose-the-cards-they-see). |

Stage, assignee, priority, size, labels and files are saved straight away. Title, description, due date and points are saved when you click **Save changes**.

A ticket or task card takes its title from the ticket or task, so you can't rename it here. Use **Open ticket** or **Open task** to go to it.

A file can't be removed from a card once it's added.

## Comments

The right side of an open card shows **Comments**, oldest first, with who wrote each one and when.

1. Write in the box at the bottom (*"Write a comment"*).
2. Attach files if you like.
3. Tick **Internal** to mark the comment as internal. It shows an **Internal** label. You can't attach files to an internal comment.
4. Click **Post**.

## Delete a card

Open the card, click **Delete card** and confirm: *"It disappears from the board for everyone in your team."* You need the **Delete** permission.

Deleting a ticket or task card only takes it off this board. The ticket or task itself stays.

## Delete a space

Click **Edit space**, then **Delete space**, and confirm: *"It disappears for everyone in your team."* Only Organization Admins with the **Delete** permission see this. Tickets and tasks on the space are not affected.
