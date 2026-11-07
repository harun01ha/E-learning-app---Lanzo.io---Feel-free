---
slug: kdp-profit-sheet
title: Profit sheet per book
summary: Build a simple sheet that shows, for each book, what it cost, what it earned and whether it has paid for itself.
outcome: You have a profit sheet with real numbers for your first book.
estMinutes: 40
difficulty: medium
estCostText: Free (Google Sheets or Excel)
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Uses royalty figures from Prior Months' Royalties (final) per KDP Reports help (GVTTXHKHVPAPBEDQ). Sheet layout and the example numbers are illustrations, not typical results."
sources:
  - label: "Amazon KDP: KDP Reports"
    url: "https://kdp.amazon.com/en_US/help/topic/GVTTXHKHVPAPBEDQ"
    note: Where final monthly royalties come from
---

::: why
Royalties alone don't tell you if a book is working. A book that earned $300 but cost $400 in covers, proofs and ads is still behind. One sheet per book shows the real picture and helps you decide where to spend time next.
:::

## Two tabs

**Tab 1: Costs (one row per cost)**

| Date       | Book            | Item                  | Amount |
| ---------- | --------------- | --------------------- | ------ |
| 2026-11-02 | The Calm Budget | Cover designer        | $80    |
| 2026-11-10 | The Calm Budget | Proof copy + shipping | $9     |
| 2026-11-20 | The Calm Budget | Amazon Ads test       | $70    |

**Tab 2: Monthly results (one row per book per month)**

| Month   | Book            | Units (ebook / paperback) | KENP pages | Royalties (final) | Ad spend | Other costs | Profit |
| ------- | --------------- | ------------------------- | ---------- | ----------------- | -------- | ----------- | ------ |
| 2026-11 | The Calm Budget | 12 / 5                    | 3,400      | $55               | $70      | $89         | −$104  |

_Example numbers only. They are not typical or expected results._

Formula for profit: **Royalties − ad spend − other costs**.

## Add a running total

Add a column **"Total so far"** that adds up profit month by month. When it goes above zero, the book has **paid back** what you spent on it.

## Tips (our guideline)

- Use **final** royalties from Prior Months' Royalties, not the dashboard estimate.
- Include your **own time** in a note (hours spent). It's not a cash cost, but it helps you compare books.
- Keep one row per book even for $0 months. A flat line is useful information.

::: callout mistake
Mixing personal and book money. Use a separate bank account or at least a separate card for book costs. It makes the sheet and your taxes much easier.
:::

::: checklist Profit sheet working

- Costs tab with every cost so far
- Monthly results tab with final royalties
- Running total column
- Updated after the 15th each month
  :::

::: assignment note My profit sheet
Write your book's total costs, total royalties and running total so far.
:::
