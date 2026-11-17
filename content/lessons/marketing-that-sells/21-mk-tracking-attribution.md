---
slug: mk-tracking-attribution
title: Tracking and attribution you can trust
summary: Understand why platforms report different numbers, and judge marketing with one source of truth and blended results.
outcome: You have a weekly sheet comparing platform-reported sales with real sales, and you track blended cost per order.
estMinutes: 60
difficulty: hard
estCostText: Free with a spreadsheet; tracking apps optional
accessTier: premium
reviewDueAt: 2027-02-14
verifyNotes: "Attribution windows and modelling differ by platform and change; privacy changes (iOS tracking prompts, EU consent) reduce what pixels see. Conversions API and Events API send server-side events. Written 2026-11-14.  Steps reworked 2026-11-17; ad platform, social app and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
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

## Before you start

- **Your store admin** and your ad accounts open.
- **A sheet** named "Blended weekly".
- **Last week's real orders and ad spend.**

## Do it, step by step

::: step 1. Check server-side events
In Shopify open **Settings**, **Apps and sales channels**, then your Facebook and Instagram channel, and check that data sharing is set to **Maximum** (this uses the Conversions API). For TikTok, open the TikTok channel and check Events API. For Google, check enhanced conversions in Google Ads under **Goals**.

**You know it worked when** each platform's events view shows server events next to browser events.
:::

::: step 2. Add UTM tags
Build links with utm_source, utm_medium and utm_campaign, for example `?utm_source=tiktok&utm_medium=bio&utm_campaign=nov`. Use them in bio links, emails and creator links. Free builders such as Google's Campaign URL Builder do this.

**You know it worked when** a test click shows in your store analytics under the source name.
:::

::: step 3. Add a post-purchase survey
In Shopify, add a survey app or use the built-in checkout survey option. Ask one question: "Where did you first hear about us?" with options TikTok, Instagram, YouTube, Google, Friend, Other.

**You know it worked when** a test order shows the survey after checkout.
:::

::: step 4. Build the weekly blended sheet
Create the columns from the table. In Blended cost per order type `=D2/B2` (ad spend divided by real orders) and in MER `=C2/D2`. For 40 orders, 2400 revenue and 800 spend they show 20 and 3.

**You know it worked when** the example gives blended cost per order 20 and MER 3.
:::

::: step 5. Compare with break-even
Add your break-even MER from the profit sheet in a cell, and a formula `=IF(F2>=G2,"Profitable","Losing")`.

**You know it worked when** the sheet tells you each week whether marketing as a whole makes money.
:::

## If something goes wrong

- **Platforms add up to more than real sales:** normal. Trust the store.
- **Survey answers say "Other" often:** add the options people write in.
- **No server events:** reconnect the channel and check the consent banner settings.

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
