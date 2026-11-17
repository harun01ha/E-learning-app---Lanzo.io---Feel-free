---
slug: fm-reorder-rules
title: Reorder rules
summary: "Set a reorder point and order size for each product, so restocking becomes a rule, not a panic."
outcome: "Each product has a written reorder point and order quantity."
estMinutes: 30
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Reorder point = daily sales × lead time + safety stock. FBM lead time ends when stock is on your shelf, not at Amazon. Written 2026-11-14.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "ICC: Incoterms rules",
      url: "https://iccwbo.org/business-solutions/incoterms-rules/",
      note: Freight responsibilities,
    }
---

::: why
FBM sellers have one advantage over FBA: no Amazon check-in delay. Your stock is ready as soon as it reaches your door. Use that with clear rules and you'll rarely run out.
:::

## Two numbers per product

**Reorder point = daily sales × lead time (days) + safety stock**

**Order quantity = forecast for the next order cycle**, limited by your space and cash.

Example: 6 a day × 50 days lead time + 90 safety = **reorder at 390 units**.

| Product      | Daily sales | Lead time | Safety | Reorder point | Order qty |
| ------------ | ----------- | --------- | ------ | ------------- | --------- |
| Bamboo board | 6           | 50        | 90     | 390           | 600       |

## Do it, step by step

::: step 1. Find lead time
Write days from order to delivery.

**You know it worked when** a number exists.
:::

::: step 2. Calculate reorder point
Daily sales times lead time plus buffer.

**You know it worked when** a number shows.
:::

::: step 3. Calculate order quantity
Choose units to cover the next period.

**You know it worked when** a number shows.
:::

::: step 4. Add to the sheet
Add a check that shows when stock falls below the reorder point.

**You know it worked when** a flag works on a test number.
:::

## If something goes wrong

- **Lead time changes:** update it.
- **Cash short:** order less.
- **Do not guess.**

::: callout tip
Check space before you order. A big order is only cheaper if you have room to store it.
:::

::: checklist Reorder rules

- Table filled
- Alerts set
- Space checked
  :::

::: assignment note My reorder rules
Copy the table with your products.
:::
