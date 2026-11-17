---
slug: fm-forecasting
title: Forecasting
summary: "Forecast monthly sales for each product from your own order history, so you buy the right amount of stock for your shelves."
outcome: "You have a 6-month unit forecast for your top products."
estMinutes: 30
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Method: recent daily sales without stock-out days, adjusted for trend, season and promotions. Written 2026-11-14.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Amazon: Product Opportunity Explorer",
      url: "https://sell.amazon.com/tools/product-opportunity-explorer",
      note: Seasonal search trends,
    }
  - {
      label: "Aura: Amazon FBM guide (Jul 2026)",
      url: "https://goaura.com/blog/amazon-fbm",
      note: FBM stock basics,
    }
---

::: why
In FBM, every unit you over-buy takes space in your home or warehouse and ties up cash. Every unit you under-buy is a lost sale and a hit to your ranking. A simple forecast keeps both under control.
:::

## A 30-minute forecast

1. **Base:** average daily units over the last 30 days, without days you were out of stock.
2. **Trend:** compare with the 30 days before.
3. **Season:** last year's sales, or search trends for your main keyword.
4. **Plans:** extra units from deals, coupons and ads.

**Monthly forecast = base × days × season factor + extra from plans**

| Month | Base/day | Season | Extra | Forecast |
| ----- | -------- | ------ | ----- | -------- |
| March | 6        | 1.0    | 0     | 186      |
| Nov   | 6        | 1.8    | 80    | 404      |

## Do it, step by step

::: step 1. Pull sales
Copy the last 3 months of units sold per product.

**You know it worked when** a table exists.
:::

::: step 2. Find the average
Type =AVERAGE of the monthly units.

**You know it worked when** one average shows.
:::

::: step 3. Adjust for season
Add or reduce for events and trends.

**You know it worked when** the forecast number is written.
:::

::: step 4. Save it
Save the forecast and the date.

**You know it worked when** a review date is in your calendar.
:::

## If something goes wrong

- **Little history:** use a rough guess and review often.
- **Sales spike:** do not extrapolate.
- **Update monthly.**

::: checklist Forecast

- Orders exported
- 6-month table done
- Monthly update set
  :::

::: assignment note My forecast
Write the 6-month forecast for your top product.
:::
