---
slug: my-measure-leads-cost
title: Measure leads and cost per client
summary: "Track where every lead comes from and what each client costs to win, so you invest in the channels that work."
outcome: "You have a lead tracker with source, cost and outcome, and know your cost per client per channel."
estMinutes: 35
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Simple attribution: ask 'How did you hear about me?' on every booking form, plus UTM links. Written 2026-11-14. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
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

## Before you start

- **Your booking form and links.**
- **A sheet** named "Lead tracker".
- **Last month's leads, if any.**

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

## Do it, step by step

::: step 1. Add the source question

1. In your booking form or contact form add a required question: 'How did you find me?' with choices: TikTok, Instagram, LinkedIn, Google, Newsletter, Referral, Ads, Other.
2. Ask the same question at the start of every call if the form missed it.

**You know it worked when** every new lead has a source.
:::

::: step 2. Use tagged links

1. Make a different link per channel, for example yoursite.com/book?utm_source=tiktok.
2. Put each tagged link only in its channel's bio or post.

**You know it worked when** each channel uses its own link.
:::

::: step 3. Build the tracker

1. In Google Sheets create columns: Date, Name, Source, Status (lead, call, client, lost), Value, Hours spent on marketing, Money spent.
2. Add the past 30 days of leads from your inbox.

**You know it worked when** the sheet has at least the last month of leads.
:::

::: step 4. Calculate the numbers

1. Cost per lead = money spent on a channel / leads from that channel. Example: $90 ads / 6 leads = $15.
2. Cost per client = money spent / clients won. Example: $90 / 1 client = $90; that client paid $600.
3. Use =SUMIF(C:C,"TikTok",G:G)/COUNTIF(C:C,"TikTok") for cost per lead per channel.

**You know it worked when** you know cost per lead and per client for each channel.
:::

::: step 5. Review monthly

1. On the 1st of each month, sort by cost per client. Spend more time on the cheapest channel and stop the worst one.
2. Write one sentence of decision at the top of the sheet.

**You know it worked when** a monthly decision line exists in the sheet.
:::

## If something goes wrong

- **Most leads say 'Other':** add the channels people actually name to the list.
- **Organic channels look free:** add your time at your hourly rate as cost.
- **One big client skews everything:** look at three months, not one.
- **Formula shows #DIV/0!:** that channel had zero leads; wrap it in IFERROR.

::: checklist Tracking

- Source question added
- Tagged links in use
- Tracker started
- Monthly review set
  :::

::: assignment note My channels
Write cost per client for each channel last month.
:::
