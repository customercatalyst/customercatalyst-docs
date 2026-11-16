---
title: Projects
description: Plan time-boxed projects with cards from your other spaces, run them on a project board, and complete them.
sidebar:
  order: 4
  label: Project spaces
---

A **Project** space runs your work in projects: fixed stretches of time with a goal and a set of cards. The cards come from your other spaces. A card stays on its own space while it's in a project, and you move it on the project board separately.

A project is **Planned**, **Active** or **Completed**. One project per space can be active at a time.

## Create a project

1. Create a space of type **Project** (see [Create a space](/spaces/boards-and-cards/#create-a-space)) and open it.
2. Click **Create your first project**, or **New project** once the space has projects.
3. Fill in:
   - **Name**: filled in as *Project 1*, *Project 2* and so on; change it if you like.
   - **Goal**: *"What should this project achieve?"*
   - **Duration**: **1 wk**, **2 wk** (the default), **3 wk**, **4 wk** or **Custom**.
   - **Start date**: today by default.
   - **End date**: worked out from the start date and the duration. Pick it yourself with **Custom**. *"End date can't be before the start date."*
4. Click **Create project**. It starts as **Planned**.

**Edit project** changes the name, goal and dates later.

## The project header

At the top of a Project space:

- **Select project** switches between the space's active and planned projects, active first. Tick **Show completed** next to it to list completed projects too. The space opens on the active project, or on the newest planned one when none is active.
- The project's status, its goal, and **Cards**, **Story points**, **Business points**, **Done** (done cards out of all), **Dates** and **Duration**.
- The buttons **New project**, **Edit project**, **Start project**, **Complete project**, **Share** and **Plan project**.

## Plan a project

1. Click **Plan project**.
2. On the left are cards from your other spaces. Search, or narrow them with **All spaces** and **All priorities**. Each row shows the card's space, assignee and points; a ticket card starts with its ticket ID (for example *CAT-112*).
3. Tick cards to add them. They appear on the right under **Project scope**, with the number of cards and their story and business points. Click the remove icon on a card there (or untick it) to take it out.
4. Click **Save plan**. If a stage would go over its WIP limit, you are asked first; see [Over the WIP limit](/spaces/boards-and-cards/#over-the-wip-limit).

New cards start in the project's first stage; cards already done start in its first **Completed** stage. A card can be in only one project at a time that isn't completed, so cards already in another open project are not listed (*"Cards in another open project are not shown."*).

You can plan a project while it's planned or active.

## Start a project

Click **Start project** on a planned project. It becomes **Active**. If another project of this space is already active, the button is greyed out (*"One project can be active at a time"*): complete that one first.

## Work on the project board

The project board shows the project's cards in the Project space's own stages. Move cards, filter, search and open cards just as on any board; see [Boards and cards](/spaces/boards-and-cards/).

Moving a card on the project board does **not** move it on its own space. The two places only follow each other when work is done or reopened:

- **Your own cards**: drop a card on a **Completed** stage on either board, and it moves to the first Completed stage on the other board too. Drag it back out, and the other board moves it to its first **Not started** stage. Stages in between stay independent.
- **Ticket cards** follow the ticket's status on each board, by each board's own stages. See [Tickets and tasks on a board](/spaces/tickets-and-tasks/#when-a-ticket-changes).
- **Task cards** follow the task: completed or reopened, on both boards. See [Tickets and tasks on a board](/spaces/tickets-and-tasks/#when-a-task-changes).

The open card shows **Project:** with the project's name; click it to go to the project board.

## Complete a project

1. Click **Complete project** on the active project.
2. You see how many cards are **Done** and **Unfinished**, and the **Story points done**.
3. Under **Unfinished cards go to**, pick a planned project of this space, or **Return to backlog**.
4. Click **Complete project**.

*"Cards in a Completed stage stay in this project. Return to backlog takes the rest out of every project."* Cards taken out of a project stay on their own spaces, where they were. Cards moved to a planned project keep their stage.

A completed project keeps its done cards, so you can look back at it: tick **Show completed** and pick it in **Select project**. It is read-only: you can't plan, start or edit it, or move its cards. When no project is active, the space shows *"No active project"*: start or plan a project, or pick a past one.

## Share a project with your customer

Click **Share** in the project header to share this one project with your customers' contacts or your external contributors. The rest of the space and its other projects stay private. Then share the cards they should see from each card's **Shared with**. Step by step: [Share a project](/spaces/sharing/#share-a-project).

On a shared project:

| | Your team | People you shared the project with |
|---|---|---|
| See the project | Every project and every card | Only this project, and only the cards shared with their company or with them |
| Comments | All, including internal ones | All except internal ones; they see who wrote each one |
| Move cards between stages | Yes | Yes, with **Can move** access, while the project isn't completed |
| Comment and attach files to comments | Yes | Yes |
| Plan, start, complete, reopen, create or edit projects | Yes | No |
| Add or remove cards | Yes | No |

They work in the customer portal, under **Spaces**. See [External users](/customer-portal/external-users/#spaces).
