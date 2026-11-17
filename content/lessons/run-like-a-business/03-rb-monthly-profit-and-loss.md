---
slug: rb-monthly-profit-and-loss
title: Your monthly profit and loss
summary: Turn your bookkeeping into one short monthly report that shows if the business really makes money.
outcome: You have a profit and loss report for last month and know your real profit margin.
estMinutes: 45
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Guideline thresholds are ours, not industry rules. Written 2026-11-14.  Steps reworked 2026-11-17; ad platform, social app and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources: []
---

::: why
Platform dashboards show sales. Sales are not profit. A profit and loss report (often called a P&L) takes every cost into account, so you see what is left for you. It is the one number that tells you whether to keep going, change or stop.
:::

## The shape of a P&L

| Line                | What goes in it                             | Example |
| ------------------- | ------------------------------------------- | ------- |
| **Sales**           | Everything customers paid, before fees      | $4,000  |
| minus Refunds       | Money returned to customers                 | −$160   |
| **Net sales**       |                                             | $3,840  |
| minus Cost of goods | Product, printing, shipping to the customer | −$1,500 |
| **Gross profit**    |                                             | $2,340  |
| minus Platform fees | Marketplace, payment and app fees           | −$310   |
| minus Marketing     | Ads, creators, samples                      | −$1,100 |
| minus Running costs | Software, contractors, phone, other         | −$180   |
| **Net profit**      | What the business earned                    | $750    |

The numbers are an example only. Your route's profit sheet from Part 1 fits straight into the top half.

## Three numbers to read every month

- **Gross margin** = gross profit ÷ net sales. Shows if your product or service price is healthy.
- **Marketing share** = marketing ÷ net sales. Shows how much of each sale goes to getting it.
- **Net margin** = net profit ÷ net sales. The real result.

Our guideline for a small online business: if net margin is under 10% for three months in a row, something needs to change before you spend more time or money.

## Before you start

- **Your bookkeeping sheet** with last month fully recorded.
- **Platform fee and refund totals** for last month.
- **A new tab** named "P&L".

## Do it, step by step

::: step 1. Build the report lines
In the P&L tab type the lines from the table in column A: Sales, Refunds, Net sales, Cost of goods, Gross profit, Platform fees, Marketing, Running costs, Net profit.

**You know it worked when** nine labelled lines are in column A.
:::

::: step 2. Pull each total
In column B use `=SUMIFS` on your bookkeeping tab. For sales: `=SUMIFS(Bookkeeping!D:D,Bookkeeping!C:C,"Sales")`. For ads: `=SUMIFS(Bookkeeping!E:E,Bookkeeping!C:C,"Ads")`. Do the same for each category. Filter by month if your sheet holds many months.

**You know it worked when** each line shows a number that matches a quick manual check of one category.
:::

::: step 3. Add the calculated lines
Net sales: `=B2-B3`. Gross profit: `=B4-B5`. Net profit: `=B6-B7-B8-B9`. With the example numbers (4000, 160, 1500, 310, 1100, 180) net profit shows 750.

**You know it worked when** your sheet gives 750 for the example numbers before you type your own.
:::

::: step 4. Read the three margins
Add: gross margin `=B6/B4`, marketing share `=B8/B4`, net margin `=B10/B4`. Format as percent. In the example net margin is about 19.5%.

**You know it worked when** you can say your three percentages out loud.
:::

::: step 5. Compare and decide
Add last month beside this month. Find the line that moved most. Write "Next month I will..." with one decision.

**You know it worked when** the sentence is written under the report.
:::

## If something goes wrong

- **Net profit looks too good:** you probably left out samples, test orders, refunds or software. Add them.
- **Net margin below 10% for three months:** stop adding spend and look at price, product cost, ad cost and returns.
- **Numbers do not match platforms:** check refunds and platform fees are recorded as costs.

::: callout mistake
Leaving out your own product samples, test orders or free gifts. They are real costs. If you skip them, the P&L lies to you.
:::

::: checklist My P&L

- I made last month's P&L
- I know my gross, marketing and net margin
- I compared it with the month before
- I wrote one decision for next month
  :::

::: assignment note My last month
Write last month's net sales, net profit, net margin and your one decision.
:::
