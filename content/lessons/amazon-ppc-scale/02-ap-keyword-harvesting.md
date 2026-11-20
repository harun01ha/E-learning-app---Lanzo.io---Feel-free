---
slug: ap-keyword-harvesting
title: Keyword harvesting
summary: "Each week, move winning search terms into exact campaigns and block the ones that waste money."
outcome: "You've done your first harvest: winners moved, wasters blocked, and a weekly rule written."
estMinutes: 40
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-14
verifyNotes: "Thresholds are examples; adjust to your break-even ACoS and conversion rate. Written 2026-11-14. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "Amazon Ads: A guide to targeting with Sponsored Products",
      url: "https://advertising.amazon.com/en-us/library/guides/targeting-with-sponsored-products/",
      note: Official targeting guide,
    }
---

::: why
Your research campaigns find terms shoppers really use. Harvesting means taking the good ones out and giving them their own budget, while cutting the bad ones. It's the single habit that most improves Amazon ads over time.
:::

## Weekly rules (example)

| Situation                                   | Action                      |
| ------------------------------------------- | --------------------------- |
| 2+ orders, ACoS below break-even            | Move to exact (Performance) |
| 15+ clicks, 0 orders                        | Add as negative exact       |
| Irrelevant term (wrong product, free, used) | Negative phrase             |
| Good term, ACoS a bit high                  | Keep, lower bid 10%         |

Change the numbers to your own conversion rate. If 1 in 10 clicks usually buys, 15 clicks with no sale is a clear signal.

## Do it, step by step

::: step 1. Download the search term report

1. In **Campaign Manager** go to **Measurement and reporting**, **Sponsored ads reports**, **Create report**.
2. Choose **Sponsored Products**, report type **Search term**, period **Last 30 days**, then **Run report** and download.
3. Open it in your sheet and filter by your product's campaigns.

**You know it worked when** you have every customer search term with clicks, spend and orders.
:::

::: step 2. Move winners to exact

1. Filter: orders 2 or more and ACoS under your target (for example 30%).
2. Add each as an **exact** keyword in the performance campaign with a bid = the term's average CPC.
3. Add the same term as **negative exact** in the research campaign it came from.

**You know it worked when** winners live in exact and are negated where they came from.
:::

::: step 3. Block wasters

1. Filter: clicks over your limit and zero orders. Example rule: 1 / conversion rate clicks, so at 10% conversion, 10 clicks and no order = waste.
2. Add them as **negative exact** (or **negative phrase** if the whole phrase is irrelevant, for example 'free').

**You know it worked when** wasted terms are blocked.
:::

::: step 4. Write a weekly rule

1. Write your two rules at the top of the PPC tab with numbers.
2. Set a weekly reminder (Monday, 20 minutes) and log how many terms you moved and blocked.

**You know it worked when** your rule is written and your first harvest is logged.
:::

## If something goes wrong

- **Report is empty:** your campaigns are new; use 60 days or wait.
- **Winner stops selling in exact:** its bid is too low for top positions; raise 10%.
- **Negative list very long:** check monthly that you did not block a term that later sells.
- **Irrelevant terms keep appearing:** add a negative phrase for the shared word.

::: callout tip
Check product targets too. ASINs that bring sales become their own product-targeting ads.
:::

::: checklist Harvest

- Report downloaded
- Winners moved
- Wasters blocked
- Log updated
  :::

::: assignment note My first harvest
Write the number of terms moved and blocked, and your own rule thresholds.
:::
