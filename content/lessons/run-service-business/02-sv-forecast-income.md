---
slug: sv-forecast-income
title: Forecast next month's income
summary: "Estimate next month's income from your active work, retainers and pipeline, so you can act early if a quiet month is coming."
outcome: "You have a simple income forecast for the next 3 months."
estMinutes: 40
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Weighted pipeline: multiply each proposal by a win chance. Written 2026-11-14.  Steps reworked 2026-11-17; ad platform, social app and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "HubSpot: Free CRM",
      url: "https://www.hubspot.com/products/crm",
      note: Pipeline values,
    }
---

::: why
Freelance income goes up and down. A forecast won't stop that, but it warns you a month early, so you can look for work while you're still busy instead of panicking when it's quiet.
:::

## Three layers

| Layer           | How to count                       |
| --------------- | ---------------------------------- |
| Retainers       | Full amount (they're agreed)       |
| Active projects | Amount still to invoice this month |
| Pipeline        | Proposal value × chance of winning |

Chance of winning, as a simple guide: proposal sent 30%, verbal yes 70%.

Example next month: retainers $1,500 + active $1,200 + pipeline ($3,000 × 30%) $900 = **$3,600**.

## Before you start

- **Your pipeline** with proposal values.
- **Your active projects** and retainers.
- **Your monthly target:** costs plus what you want to pay yourself.

## Do it, step by step

::: step 1. List retainers and active work
In a sheet create columns Client, Layer, Amount, Chance, Expected. Add each retainer (chance 100%) and the amount still to invoice this month on active projects.

**You know it worked when** every agreed amount is listed with 100%.
:::

::: step 2. Add the pipeline
Add each proposal with chance 30% for sent and 70% for a verbal yes. In Expected type `=C2*D2`.

**You know it worked when** a 3,000 proposal at 30% shows 900.
:::

::: step 3. Total the month
Under the table type `=SUM(E2:E50)`. For retainers 1,500, active 1,200 and pipeline 900 it shows 3,600.

**You know it worked when** the example gives 3600 and your own total shows.
:::

::: step 4. Compare with the target
Type your target in a cell and `=E52-E53` for the gap. Colour it red if negative.

**You know it worked when** you know the gap in your currency.
:::

::: step 5. Repeat for three months
Copy the sheet for the next two months with fewer sure items and more pipeline. If there is a gap write the action: more outreach, follow-ups, ask past clients.

**You know it worked when** three months show a number and any gap has an action.
:::

## If something goes wrong

- **Forecast always too high:** lower the chance percentages.
- **Big gap:** add 10 outreach messages this week.
- **One client is most of income:** note the risk and add a new lead target.

::: checklist Forecast

- Three layers counted
- 3 months forecast
- Gap compared with target
  :::

::: assignment note My forecast
Write next 3 months' forecast and the gap to your target.
:::
