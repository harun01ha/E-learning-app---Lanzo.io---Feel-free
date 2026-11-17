---
slug: fb-reorder-points-lead-times
title: Reorder points and lead times
summary: "Calculate the exact stock level at which you must reorder, so new stock arrives before you run out."
outcome: "Each product has a written reorder point and a total lead time."
estMinutes: 50
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Reorder point = daily sales × total lead time + safety stock. Lead time includes production, freight, customs and Amazon check-in. Written 2026-11-14.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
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

::: step Write your real lead times
From your last order's dates.

**You know it worked when** each step has days.
:::

::: step Calculate the reorder point
For each product.

**You know it worked when** =daily sales x lead time days plus buffer gives a number.
:::

::: step Add an alert
A note in your weekly routine, or an alert in your inventory tool.

**You know it worked when** a calendar or sheet alert exists.
:::

::: callout mistake
Counting only stock at Amazon. Include stock in transit and at your warehouse, or you'll order twice.
:::

## If something goes wrong

- **Lead times change:** update.
- **Sales spike:** raise the point.
- **Stock-outs hurt rank.**

::: checklist Reorder points

- Real lead time per product
- Reorder point per product
- Alert set
  :::

::: assignment note My reorder points
For each product: daily sales, lead time, safety stock, reorder point.
:::
