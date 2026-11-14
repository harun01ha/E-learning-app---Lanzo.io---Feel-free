---
slug: mk-tracking-attribution
title: Tracking and attribution you can trust
summary: Understand why platforms report different numbers, and judge marketing with one source of truth and blended results.
outcome: You have a weekly sheet comparing platform-reported sales with real sales, and you track blended cost per order.
estMinutes: 35
difficulty: hard
estCostText: Free with a spreadsheet; tracking apps optional
accessTier: premium
reviewDueAt: 2027-02-14
verifyNotes: "Attribution windows and modelling differ by platform and change; privacy changes (iOS tracking prompts, EU consent) reduce what pixels see. Conversions API and Events API send server-side events. Written 2026-11-14."
sources:
  - {
      label: "Shopify Help Center: Facebook data sharing",
      url: "https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing",
      note: Server-side data sharing,
    }
  - {
      label: "TikTok: Set up and verify pixel",
      url: "https://ads.tiktok.com/help/article/get-started-pixel",
      note: Pixel and events,
    }
  - {
      label: "Amazon Ads: Basics of Amazon Attribution",
      url: "https://advertising.amazon.com/library/guides/basics-of-amazon-attribution",
      note: Tracking outside traffic to Amazon,
    }
---

::: why
Add up the sales reported by Meta, TikTok and Google, and you often get more than your shop actually sold. Each platform counts sales it helped with, using its own rules. If you trust each dashboard alone, you will overspend. A simple weekly check against your real sales keeps you honest.
:::

## Why the numbers disagree

- **Attribution windows:** a platform may count a sale up to several days after a click or view.
- **Double counting:** a buyer who saw a TikTok and clicked a Google ad is claimed by both.
- **Missing data:** privacy settings and consent hide some sales from pixels.

## Set up tracking properly

- Pixel **and** server-side events (Meta Conversions API, TikTok Events API, Google enhanced conversions) where your store supports them.
- **UTM tags** on every link you control (bio links, emails, creator links) so your store analytics shows the source.
- **Post-purchase survey:** one question after checkout, "Where did you first hear about us?". Cheap and surprisingly useful.
- **Amazon sellers:** use Amazon Attribution links for outside traffic.

## Your source of truth

Your store or marketplace's **real orders and revenue** are the truth. Platforms are opinions.

## The weekly blended sheet

| Week | Real orders | Real revenue | Total ad spend | Blended cost per order | MER (revenue ÷ ad spend) | Meta says | TikTok says | Google says |
| ---- | ----------- | ------------ | -------------- | ---------------------- | ------------------------ | --------- | ----------- | ----------- |

- **Blended cost per order** = all ad spend ÷ all real orders.
- **MER** (marketing efficiency ratio) = all revenue ÷ all ad spend.
- Compare MER with your break-even MER from your profit sheet. That tells you if marketing as a whole makes money.

::: step Check server-side events are on
:::

::: step Add UTM tags to every link you control
:::

::: step Add a post-purchase survey
:::

::: step Start the weekly blended sheet
:::

::: callout mistake
Turning off an ad platform because its own dashboard looks bad, while your total sales drop the next week. Change one channel at a time and watch blended numbers.
:::

::: checklist Tracking

- Server-side events on
- UTM tags on my links
- Post-purchase survey live
- Weekly blended sheet started
  :::

::: assignment note My blended numbers
Write last week's real orders, total ad spend, blended cost per order and MER.
:::
