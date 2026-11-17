---
slug: fba-restocking-inventory-health
title: "Restocking and inventory health: never run out, never overstock"
summary: Work out when to reorder, how much to send, and how Amazon's capacity limits and inventory score affect you.
outcome: You have a reorder point and a reorder date for your product, inside your capacity limit.
estMinutes: 50
difficulty: medium
estCostText: Free (the reorder itself is your next stock purchase)
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Checked 2026-11-06. FBA capacity is a monthly limit in cubic feet based on IPI, sales forecasts, lead time and warehouse space; Capacity Manager lets sellers bid for more (sell.amazon.com announcement, 2023). Limits were cut sharply for many sellers in May 2025 (AMZ Prep, Sep 2026; third-party). IPI 0 to 1,000 with restrictions below about 400 (AMZ Prep; check Seller Central). Low-inventory-level fee applies below 28 days of supply, new sellers exempt for one year (sell.amazon.com/incentives and Acadia). Reorder formula is standard practice.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Amazon: New FBA capacity management system",
      url: "https://sell.amazon.com/blog/announcements/fba-capacity",
      note: "Monthly limits in cubic feet, Capacity Manager",
    }
  - {
      label: "AMZ Prep: FBA capacity limits in 2026",
      url: "https://amzprep.com/amazon-fba-capacity-cut-seller-guide/",
      note: "Third-party summary of limits and IPI",
    }
  - {
      label: "Amazon: New Seller Incentives",
      url: "https://sell.amazon.com/incentives",
      note: First-year low-inventory fee exemption,
    }
---

::: why
Running out of stock stops sales, loses your ranking and can trigger a fee. Too much stock ties up your money and costs storage. With FBA's long lead times, the reorder decision often has to be made **months** before you run out.
:::

## Your reorder point

**Reorder point (units) = daily sales × total lead time (days) + safety stock**

- **Daily sales:** average of the last 30 days
- **Total lead time:** production + shipping + customs + Amazon check-in. From the "Find a supplier" and "Ship to Amazon" phases, often 60 to 90 days for sea freight
- **Safety stock:** a buffer for delays, our guideline: 2 to 3 weeks of sales

### Example (example numbers)

- Selling 4 units a day
- Lead time 75 days (30 production + 40 shipping and customs + 5 check-in)
- Safety stock 3 weeks = 21 days × 4 = 84 units

Reorder point = 4 × 75 + 84 = **384 units**. When your stock (at Amazon plus on the way) falls to 384, place the next order.

::: callout warning
With a first order of 400 units selling 4 a day, the reorder point arrives within **days** of launch. Plan your second order early, but only if sales are real and the numbers work (lesson 7).
:::

## Capacity limits

Amazon limits how much stock each seller can send and store, as a **monthly limit in cubic feet**, shown in Seller Central's **Capacity Monitor**. It's based on your sales forecast, your inventory performance and warehouse space. Many sellers saw their limits cut in 2025, so check yours **before** you order more stock.

If you need more space, **Capacity Manager** lets you request it for a reservation fee, which can be credited back if you sell the stock.

## Inventory Performance Index (IPI)

**See this screen:** [Amazon: What is the FBA Inventory tool?](https://sell.amazon.com/blog/fba-inventory)
A score from 0 to 1,000 that reflects how well you manage stock: not too much excess, good sell-through, few stranded units (stock not linked to an active listing), and staying in stock. A low score (third-party reports say below about 400) can mean tighter limits.

## The low-inventory-level fee

If your stock drops below **28 days** of supply, Amazon may add a fee per unit shipped. New sellers are exempt for one year after their first FBA stock arrives, but plan as if it applies.

::: callout tip
Keep some stock in a cheaper place if you can, such as your forwarder's warehouse or Amazon Warehousing and Distribution (AWD), and send it to FBA in smaller shipments. It helps you stay in stock without going over your capacity limit.
:::

::: callout mistake
Don't wait until you're almost out to reorder. With sea freight, by the time you notice, it's often too late to avoid a stock-out.
:::

## Do it, step by step

::: step 1. Calculate your reorder point
Type =daily sales*lead time days+buffer. For 10 a day, 45 days and a buffer of 100 it shows 550.

**You know it worked when** the example gives 550 and your own number follows.
:::

::: step 2. Check capacity limits
In Seller Central open Inventory, Capacity Monitor or the Storage limits page and note your limit.

**You know it worked when** the limit is written.
:::

::: step 3. Check your IPI
Open Inventory, Inventory Performance and note the score.

**You know it worked when** the score is written.
:::

::: step 4. Check low-inventory fee
Open the fee page for low inventory and check whether your product is affected.

**You know it worked when** you know yes or no.
:::

::: step 5. Set an alert
Add the reorder date to your calendar.

**You know it worked when** an alert shows.
:::

## If something goes wrong

- **Score low:** reduce slow stock and stock-outs.
- **Limit too low:** send smaller shipments.
- **Fees surprise:** check the fee preview.

::: checklist My stock plan

- I calculated my reorder point
- I know my total lead time for the next order
- I checked my capacity limit in Seller Central
- I know my IPI score
- I wrote my reorder date in my calendar
  :::

::: assignment note My reorder plan
Write your daily sales, lead time, safety stock, reorder point and the date you expect to reach it.
:::
