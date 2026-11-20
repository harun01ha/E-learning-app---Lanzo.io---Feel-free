---
slug: fb-reorder-points-lead-times
title: Reorder points and lead times
summary: "Calculate the exact stock level at which you must reorder, so new stock arrives before you run out."
outcome: "Each product has a written reorder point and a total lead time."
estMinutes: 35
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Reorder point = daily sales × total lead time + safety stock. Lead time includes production, freight, customs and Amazon check-in. Written 2026-11-14. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "AMZ Prep: FBA capacity limits in 2026",
      url: "https://amzprep.com/amazon-fba-capacity-cut-seller-guide/",
      note: Check-in delays and limits,
    }
  - {
      label: "ICC: Incoterms rules",
      url: "https://iccwbo.org/business-solutions/incoterms-rules/",
      note: Who handles each freight step,
    }
---

::: why
Most stock-outs are not bad luck. They happen because the seller counted only production time and forgot freight, customs and Amazon check-in. The reorder point turns this into one number you can watch.
:::

## Total lead time

| Step                 | Typical range (sea freight) |
| -------------------- | --------------------------- |
| Production           | 15 to 40 days               |
| Freight to US or EU  | 25 to 45 days               |
| Customs and delivery | 3 to 10 days                |
| Amazon check-in      | 5 to 20 days                |
| **Total**            | **50 to 115 days**          |

Use your own real numbers from your last order.

## The formula

**Reorder point = daily sales × total lead time + safety stock**

Safety stock covers delays and sales spikes. A simple start: 2 to 4 weeks of sales.

Example: 10 units a day × 80 days + 280 units safety = **1,080 units**. When stock (at Amazon + on the way) falls to 1,080, place the order.

## Do it, step by step

::: step 1. Write your real lead times

1. Production + inspection + shipping + customs + Amazon check-in, from your last order.
2. Example from the lesson: 40 + 3 + 45 + 7 + 20 = 115 days.

**You know it worked when** your total lead time is written.
:::

::: step 2. Calculate the reorder point

1. Daily sales x lead time + safety stock (for example 4 weeks).
2. Example: 15 a day x 115 = 1,725 + 420 = 2,145 units.

**You know it worked when** each product has a reorder point.
:::

::: step 3. Add an alert

1. In your sheet add conditional formatting: stock below reorder point = red.
2. Or a calendar reminder for the reorder date.

**You know it worked when** you get an alert.
:::

::: step 4. Review monthly

1. Update daily sales and lead time each month.
2. Recalculate.

**You know it worked when** the monthly reminder is set.
:::

## If something goes wrong

- **Lead time longer than planned:** add safety weeks.
- **Stock still runs out:** raise safety stock.
- **Too much stock:** lower safety stock.
- **Capacity limits:** see the next lesson.

::: callout mistake
Counting only stock at Amazon. Include stock in transit and at your warehouse, or you'll order twice.
:::

::: checklist Reorder points

- Real lead time per product
- Reorder point per product
- Alert set
  :::

::: assignment note My reorder points
For each product: daily sales, lead time, safety stock, reorder point.
:::
