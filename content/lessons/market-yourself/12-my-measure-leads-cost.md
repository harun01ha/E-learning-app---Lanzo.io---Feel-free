---
slug: my-measure-leads-cost
title: Measure leads and cost per client
summary: "Track where every lead comes from and what each client costs to win, so you invest in the channels that work."
outcome: "You have a lead tracker with source, cost and outcome, and know your cost per client per channel."
estMinutes: 45
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Simple attribution: ask 'How did you hear about me?' on every booking form, plus UTM links. Written 2026-11-14.  Steps reworked 2026-11-17; ad platform, social app and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Google Analytics Help: Collect campaign data with custom URLs",
      url: "https://support.google.com/analytics/answer/10917952?hl=en",
      note: UTM links,
    }
---

::: why
Without tracking, you'll keep doing what feels busy, not what brings clients. A simple tracker shows that, for example, LinkedIn brings half your clients for free while ads bring a few at a high cost.
:::

## The tracker

| Date | Lead | Source     | Cost | Call? | Won? | Value |
| ---- | ---- | ---------- | ---- | ----- | ---- | ----- |
|      |      | LinkedIn   | 0    |       |      |       |
|      |      | Google ads |      |       |      |       |
|      |      | Referral   | 0    |       |      |       |

## The numbers

- **Cost per lead** = channel spend ÷ leads.
- **Cost per client** = channel spend ÷ clients won.
- **Value per client** = average first project + likely repeat work.

Organic channels cost time, not money. Note the hours too.

## Before you start

- **Your booking form and links.**
- **A sheet** named "Lead tracker".
- **Last month's leads, if any.**

## Do it, step by step

::: step 1. Add the source question
On your booking form add "How did you hear about me?" with options LinkedIn, TikTok, YouTube, Google, Referral, Newsletter, Other.

**You know it worked when** a test booking shows the answer.
:::

::: step 2. Use tagged links
Add `?utm_source=linkedin` or the platform name to links you place on each channel (a free URL builder does it).

**You know it worked when** a test click shows the source in your analytics or booking tool.
:::

::: step 3. Build the tracker
Create columns Date, Lead, Source, Cost, Call, Won, Value. Add a row for every lead.

**You know it worked when** last month's leads are in the sheet.
:::

::: step 4. Calculate the numbers
In a summary tab: cost per lead `=SUMIF(C:C,"Google ads",D:D)/COUNTIF(C:C,"Google ads")`, and cost per client with COUNTIFS on Won. With 300 spend and 3 clients it shows 100.

**You know it worked when** the example gives 100 and your channels each show a number.
:::

::: step 5. Review monthly
Put a monthly event in your calendar. Do more of the cheapest source per client and drop the worst.

**You know it worked when** you wrote one decision after the review.
:::

## If something goes wrong

- **People answer "Other":** add the common answers.
- **Organic seems free:** add hours and an hourly value.
- **Too few leads:** judge over 3 months.

::: checklist Tracking

- Source question added
- Tagged links in use
- Tracker started
- Monthly review set
  :::

::: assignment note My channels
Write cost per client for each channel last month.
:::
