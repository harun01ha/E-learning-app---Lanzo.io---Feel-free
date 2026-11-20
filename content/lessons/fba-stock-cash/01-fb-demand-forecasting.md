---
slug: fb-demand-forecasting
title: Demand forecasting
summary: "Forecast how many units you'll sell each month using your own sales history, seasons and planned promotions."
outcome: "You have a 6-month unit forecast for your best product in a simple sheet."
estMinutes: 30
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Method: recent daily sales average adjusted for trend, season and promotions. Amazon's Restock tool gives its own suggestion to compare. Written 2026-11-14. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "Amazon: New FBA capacity management system",
      url: "https://sell.amazon.com/blog/announcements/fba-capacity",
      note: Why forecasts matter for capacity,
    }
  - {
      label: "Amazon: Product Opportunity Explorer",
      url: "https://sell.amazon.com/tools/product-opportunity-explorer",
      note: Seasonal search trends,
    }
---

::: why
Run out of stock and you lose sales and ranking that took months to build. Order too much and your cash sits in a warehouse paying fees. A simple forecast is the base of every stock decision you'll make from now on.
:::

## A forecast you can do in 30 minutes

1. **Base:** your average daily units over the last 30 days, without stock-out days.
2. **Trend:** compare with the 30 days before. Growing, flat or falling?
3. **Season:** check last year's sales, or search trends in Product Opportunity Explorer for your keyword.
4. **Plans:** add expected extra units from deals, coupons or new ads.

| Month | Base per day | Season factor | Plan extra | Forecast units |
| ----- | ------------ | ------------- | ---------- | -------------- |
| Jan   | 10           | 0.8           | 0          | 248            |
| Nov   | 10           | 1.6           | 150        | 630            |

Forecast = base × days × season factor + plan extra.

## Do it, step by step

::: step 1. Export your sales

1. In **Reports**, **Business Reports**, **Detail Page Sales and Traffic by Child Item**, choose the last 90 days, click **Download (.csv)**.
2. Or use **Inventory**, **Restock Inventory** for units sold in the last 30 days.

**You know it worked when** you have 90 days of unit sales.
:::

::: step 2. Remove stock-out days

1. Mark days with zero stock and remove them.
2. Average units per day on in-stock days only. Example: 1,260 units / 84 in-stock days = 15 a day.

**You know it worked when** you have a clean daily average.
:::

::: step 3. Fill the 6-month table

1. Months in rows: base daily average x days x season factor (for example 1.5 for November).
2. Add growth if you plan more ads.

**You know it worked when** your 6-month table has units per month.
:::

::: step 4. Compare with Amazon's Restock suggestion

1. Open **Restock Inventory** and compare its recommended quantity with yours.
2. Write why they differ.

**You know it worked when** you know the difference.
:::

## If something goes wrong

- **Too little data:** use 30 days and re-check monthly.
- **Seasonality unknown:** use Google Trends or category data.
- **Forecast too high:** start low and reorder sooner.
- **Stock-outs hide demand:** use sessions to estimate.

::: callout tip
Update the forecast every month. A forecast you update is worth more than a perfect one you never touch.
:::

::: checklist Forecast

- Sales exported
- Stock-out days removed
- 6-month table done
  :::

::: assignment note My forecast
Write your forecast units for the next 6 months for your best product.
:::
