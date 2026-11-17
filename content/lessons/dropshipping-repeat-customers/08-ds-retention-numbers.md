---
slug: ds-retention-numbers
title: Retention numbers to track
summary: Add five retention numbers to your dashboard, so you see if customers come back and if your emails make money.
outcome: Your dashboard shows repeat rate, returning customer revenue, email revenue share, unsubscribe rate and 90-day value.
estMinutes: 45
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Written 2026-11-17. Click paths in Shopify and email tools are from memory and search snippets because help centres could not be opened; re-check before public launch. Targets and formulas are our guideline; the example numbers are invented."
sources: []
---

::: why
Most dropshipping stores only measure new sales from ads. That hides whether the business is building something lasting. A few retention numbers show if your store is turning buyers into fans, and they become more important as ad costs rise.
:::

## Before you start

- **Your dashboard sheet** or tracker. Add a tab named "Retention".
- **Shopify admin** with the customers and analytics areas.
- **Your email tool reports**.
- **Your 90-day customer value** from the lifetime value lesson.
- **About 45 minutes**, then 15 minutes a month.

## The five numbers

| Number                           | How to calculate                                 | Where                    |
| -------------------------------- | ------------------------------------------------ | ------------------------ |
| **Repeat rate (90 days)**        | Customers with 2+ orders ÷ all customers         | Shopify customer reports |
| **Returning customer revenue %** | Revenue from returning customers ÷ total revenue | Shopify analytics        |
| **Email revenue %**              | Revenue from email flows and campaigns ÷ total   | Email tool reports       |
| **Unsubscribe rate**             | Unsubscribes ÷ emails delivered                  | Email tool               |
| **90-day customer value**        | From the lifetime value lesson                   | Your sheet               |

## Do it, step by step

::: step 1. Make the Retention tab
In row 1 type: Month, Customers, Repeat customers, Total revenue, Returning revenue, Email revenue, Emails delivered, Unsubscribes, 90-day value. Add formulas in row 2: repeat rate `=IF(B2=0,"",C2/B2)`, returning % `=IF(D2=0,"",E2/D2)`, email % `=IF(D2=0,"",F2/D2)`, unsubscribe rate `=IF(G2=0,"",H2/G2)`. Format them as percentages.

**You know it worked when** typing B2=200, C2=24, D2=9000, E2=2000, F2=1100, G2=5000, H2=15 gives 12%, 22.2%, 12.2% and 0.3%.
:::

::: step 2. Fill in last month
Customers and repeat customers: Shopify, **Customers**, with the date filter. Revenue by new and returning: Shopify analytics, reports about new vs returning customers (the name varies). Email revenue and unsubscribes: your email tool's reports.

**You know it worked when** every column has a number and the four percentages show.
:::

::: step 3. Read them together
Write one sentence for each pattern: email revenue rising and unsubscribes low means your emails help; unsubscribes high means too many emails or the wrong segments; returning revenue flat while new sales grow means you depend on ads.

**You know it worked when** you wrote one sentence about this month.
:::

::: step 4. Choose one number to improve
Pick the one number that links to a task: low repeat rate means post-purchase and win-back flows; high unsubscribes means fewer sends or better segments. Write the target for next month in a note under the table.

**You know it worked when** one number and one target are written.
:::

::: step 5. Add it to your monthly review
Add "Fill the Retention tab" to your monthly review event, 15 minutes.

**You know it worked when** the event description includes it.
:::

## If something goes wrong

- **The analytics report is not on your plan.** Count by hand from the order export.
- **Your numbers swing wildly.** You may have too few orders. Judge over 3 months.
- **Email revenue is zero.** Check the tool is connected to Shopify and flows are on.

::: checklist Retention

- Retention tab with working formulas
- Last month filled in
- One number chosen with a target
- Added to my monthly review
  :::

::: assignment note My retention numbers
Write this month's five numbers and the one you will improve.
:::
