---
slug: kdp-ads-improve-pause
title: Improve or pause campaigns
summary: Make a small number of clear changes to bids, targets and negatives based on your numbers, or pause what doesn't work.
outcome: You've made your day-7 and day-14 changes and recorded each one.
estMinutes: 30
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Bidding strategies (dynamic down only, up and down, fixed) and negative targeting from the Amazon Ads author and targeting guides, checked 2026-11-07. Decision table and change sizes are our guidelines. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - label: "Amazon Ads: The author's guide to Sponsored Products"
    url: "https://advertising.amazon.com/library/guides/authors-guide-to-sponsored-products"
    note: Bidding, budgets and checking performance
  - label: "Amazon Ads: A guide to targeting with Sponsored Products"
    url: "https://advertising.amazon.com/en-us/library/guides/targeting-with-sponsored-products/"
    note: Negative keywords and match types
---

::: why
Most money in ads is saved by small, regular fixes, not big changes. A short decision table makes those fixes quick and consistent.
:::

## The decision table (our guideline)

| What you see                                        | What to do                                         |
| --------------------------------------------------- | -------------------------------------------------- |
| Target has orders, ACOS below break-even            | Keep. Raise bid slightly (about 10%) to get more   |
| Target has orders, ACOS above break-even            | Lower bid about 10–20%                             |
| Target spent ~2× royalty, no orders                 | Pause (stop rule 1)                                |
| Search term with clicks, clearly wrong for the book | Add as negative                                    |
| Target with almost no impressions after 7 days      | Raise bid a little or replace with a better target |
| Whole campaign far above break-even after 14 days   | Pause (stop rule 3) and review the book page       |

## Rules for changing things

- **One round of changes at a time**, then wait about a week.
- **Small steps** (10–20% bid changes), not doubling or halving.
- **Write each change down** with the date, so you know what caused what.
- If many clicks don't buy, the fix is often the **book page** (cover, description, price, reviews), not the ad.

::: callout tip
Keep the bidding strategy on **dynamic – down only** for your first test. Up-and-down bidding can raise your bid by up to 100% at the top of search, which can eat a small budget quickly.
:::

::: callout mistake
Pausing a whole campaign because of one bad day, or keeping a campaign because of one good day. Look at the 7-day and 14-day totals.
:::

## Do it, step by step

::: step 1. Make your day-7 changes

1. Open the campaign, **Targeting** tab, set the date range to the last 7 days and sort by spend.
2. Targets with $5+ spend and no sale: click the toggle to **Paused**. Targets above break-even ACOS: lower the bid by 10-20% (for example $0.40 to $0.34).
3. Write each change in your Ads log with date, target, old bid, new bid.

**You know it worked when** every change is in the log with a reason.
:::

::: step 2. Harvest winning search terms

1. Download the **Search term** report for the auto campaign and filter for orders of 1 or more.
2. Add each winning term to your manual campaign as **Exact** at the average CPC, then add it to the auto campaign as **Negative exact**.

**You know it worked when** winning terms live in the manual campaign only.
:::

::: step 3. Repeat on day 14

1. Same review with 14 days of data.
2. Raise bids by 10% on targets with ACOS well under break-even (for example 35% when break-even is 69%).

**You know it worked when** your day-14 changes are logged.
:::

::: step 4. Follow the change rules

1. One change per target per week, never more than 20% at once.
2. Wait 3 days for late sales before judging a change.

**You know it worked when** your log shows small, spaced changes.
:::

## If something goes wrong

- **Everything looks bad:** pause and improve the cover, price or description first.
- **Too many changes at once:** you cannot tell what worked; slow down.
- **A winner stopped selling:** check if its bid became too low.
- **Spend dropped to zero:** bids are too low; raise by $0.05.

::: checklist Changes made

- Decision table applied to every target with data
- Negatives added from the search term report
- Every change logged with a date
  :::

::: assignment note My change log
List each change you made, the date, and why.
:::
