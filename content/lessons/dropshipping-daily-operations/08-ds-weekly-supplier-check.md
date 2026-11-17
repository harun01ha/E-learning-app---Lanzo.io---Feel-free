---
slug: ds-weekly-supplier-check
title: The weekly supplier check
summary: Score your supplier every week on speed, quality, communication and cost, so you see problems before customers do.
outcome: You have a supplier scorecard sheet with working formulas, filled in once, and clear rules for when to raise a problem or switch.
estMinutes: 30
difficulty: easy
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Scorecard and thresholds are our guideline. Sheet formulas were checked by hand with sample numbers. Written 2026-11-17."
sources: []
---

::: why
Supplier quality drifts. Processing gets slower in peak season, packaging gets cheaper, replies take longer. Customers feel it first, then reviews show it. A weekly scorecard shows the drift early, while you can still fix it.
:::

## Before you start

- **A Google Sheets or Excel file**, the same one as your tracker.
- **Last week's orders**: order date, ship date and delivery date. Your dropshipping app or a Shopify order export (Orders, then Export) has them.
- **Your support inbox**, for complaints about quality or damage.
- **20 minutes**, once a week.

## Do it, step by step

::: step 1. Make the scorecard tab
Add a tab called **Supplier score**. In row 1 type these headers, one per cell from A to H: Week, Orders, Avg processing days, Avg delivery days, Complaints, Defect %, Reply hours, Score.

**You know it worked when** the eight headers are in cells A1 to H1.
:::

::: step 2. Add the formulas
In row 2 type your week start date in A2 and the orders count in B2. Then:

- F2, defect rate: `=IF(B2=0,"",E2/B2)` and format F2 as a percentage.
- H2, score: `=IF(B2=0,"",IF(AND(C2<=5,F2<=0.03,G2<=24),5,IF(AND(C2<=7,F2<=0.05,G2<=48),4,IF(AND(C2<=10,F2<=0.08),3,IF(F2<=0.12,2,1)))))`

Thresholds are a starting guideline. Adjust them to the numbers your own store has.

**You know it worked when** typing B2 = 80, C2 = 4, E2 = 2, G2 = 12 gives F2 = 2.5% and H2 = 5.
:::

::: step 3. Fill in last week
Count the week's orders from Shopify. For processing days, subtract order date from ship date for each order, then average. For delivery days, do the same with delivery date. Count complaints about quality or damage in your inbox. For reply hours, note how long your last supplier message took to get an answer.

**You know it worked when** row 2 has a number in every cell and a score in H2.
:::

::: step 4. Act on the score
Use this table:

| Score  | Action                                                   |
| ------ | -------------------------------------------------------- |
| 4 to 5 | Keep going. Ask for a better price once volume is steady |
| 3      | Send a written note with the numbers and ask for a fix   |
| 1 to 2 | Move a share of orders to your backup supplier           |

Write the action next to the score in column I.

**You know it worked when** every week with a score has an action next to it.
:::

::: step 5. Send the note if the score is 3 or lower
Use plain, specific words: "Last week 6 of 80 parcels took more than 12 days. Can you check why? We need it under 10 days." Send it on the platform messages, not on chat apps, so you have proof for claims.

**You know it worked when** the message is sent and the date is in your sheet.
:::

::: step 6. Put it in the weekly review
In your calendar event "Weekly store review", add the line "Fill Supplier score". Do the scorecard first, then the rest.

**You know it worked when** the event description lists the scorecard.
:::

## If something goes wrong

- **No order has a delivery date yet.** Leave delivery days empty this week, and use the processing days only.
- **The supplier does not reply.** Count the hours since your message anyway. Silence is a result.
- **Your score is always 5.** Raise the thresholds. A score that never changes tells you nothing.

::: callout tip
Praise when it's good. Suppliers who feel valued give better service in peak season.
:::

::: checklist Supplier check

- Supplier score tab made
- Formulas tested with sample numbers
- Last week filled in
- Action rules written
- Added to my weekly review
  :::

::: assignment note My supplier score
Write your supplier's score this week and the one thing you asked them to improve.
:::
