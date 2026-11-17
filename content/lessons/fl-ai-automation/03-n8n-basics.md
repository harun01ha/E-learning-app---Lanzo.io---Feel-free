---
slug: n8n-basics
title: "n8n basics: cloud vs self-hosted, and when each fits"
summary: What makes n8n different, the choice between n8n Cloud and self-hosting, and a first workflow, so you can offer more complex and AI-heavy automations.
outcome: You've built a first n8n workflow and can explain to a client whether cloud or self-hosted suits them.
estMinutes: 40
difficulty: medium
estCostText: Free trial or free self-hosted Community edition; servers cost extra
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "n8n Docs, Hosting (checked 2026-11-07): self-host with Docker Compose and others on many cloud providers; free Community edition without a licence key; Business/Enterprise with keys; n8n Cloud separate. Recommendations are our guidance. Reviewed 2026-11-07.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - label: n8n Docs, Hosting n8n
    url: https://docs.n8n.io/hosting/
    note: Self-hosting options and editions
---

::: why
n8n has become a favourite for AI automation because it handles complex logic and AI steps well, and it can run on the client's own server. Fiverr saw "n8n AI automation" searches grow 125% in six months to April 2026. Knowing it lets you take on bigger projects.
:::

## What makes n8n different

- **Visual workflows** with many built-in connections, plus the option to add code steps when needed.
- **Strong AI features:** AI agent and chat model steps you can connect to the business's tools.
- **Two ways to run it:** n8n Cloud (they host it) or self-hosted (you or the client run it on a server).

## Cloud vs self-hosted

| Question            | n8n Cloud                   | Self-hosted (free Community edition)                  |
| ------------------- | --------------------------- | ----------------------------------------------------- |
| Setup               | Sign up and start           | Need a server and technical setup (Docker etc.)       |
| Updates and backups | Handled by n8n              | Your or the client's job                              |
| Cost                | Monthly plan                | Server cost; software free for the Community edition  |
| Data location       | n8n's servers               | Wherever the server is (useful for strict data rules) |
| Good for            | Most small business clients | Technical clients, strict data needs, high volume     |

Our advice: **use n8n Cloud for client work until you're confident running servers.** A self-hosted server that nobody updates is a security risk.

## Your first n8n workflow

::: image fl-ai-automation-03-a.png
An n8n workflow on the canvas: each box is one step, and the lines show the order they run in.
:::

1. Start a free trial of n8n Cloud.
2. Create a workflow with a **Schedule** trigger (every morning at 8:00).
3. Add a step that reads rows from a test Google Sheet (for example tasks with due dates).
4. Add a **filter** that keeps only rows due today.
5. Add a step that sends you an email or chat message listing them.
6. Run it manually, check each step's output, then activate it.

::: callout tip
n8n shows the data going in and out of each step. Click through them every time you test. Reading data at each step is the most important automation debugging skill.
:::

## Do it, step by step

::: step 1. Choose cloud or self-hosted
Compare costs and effort.

**You know it worked when** chosen.
:::

::: step 2. Create a workflow
Add a trigger and a node.

**You know it worked when** workflow exists.
:::

::: step 3. Run a test
Execute.

**You know it worked when** output shows.
:::

## If something goes wrong

- **Self-hosting is hard:** use cloud.
- **Credentials error:** re-add.
- **Back up workflows.**

::: checklist Before you continue

- I've built and run a first n8n workflow
- I can explain cloud vs self-hosted to a client
- I know self-hosting means someone must handle updates and backups
  :::

::: assignment note Explain it simply
Write three sentences you'd say to a non-technical client explaining why you recommend n8n Cloud (or self-hosted) for their project.
:::
