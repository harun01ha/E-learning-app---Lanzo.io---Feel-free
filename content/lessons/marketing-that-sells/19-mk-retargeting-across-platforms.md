---
slug: mk-retargeting-across-platforms
title: Retargeting across platforms
summary: Reach people who already visited, watched or added to cart, with the right message for each stage, within privacy rules.
outcome: You have three retargeting audiences with a message for each, plus frequency limits.
estMinutes: 55
difficulty: medium
estCostText: Usually 10 to 20% of your ad budget (our guideline)
accessTier: premium
reviewDueAt: 2027-02-14
verifyNotes: "Audience sizes needed and options vary by platform; automated campaigns often include retargeting by default. Written 2026-11-14.  Steps reworked 2026-11-17; ad platform, social app and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "EU ePrivacy Directive 2002/58/EC",
      url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32002L0058",
      note: Cookie consent,
    }
  - {
      label: "Shopify Help Center: Customer privacy settings",
      url: "https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings",
      note: Consent banner,
    }
---

::: why
Most people do not buy on their first visit. Retargeting shows a second message to people who already showed interest, often at a lower cost per purchase. Done badly, it follows people everywhere with the same ad. Done well, it answers the question that stopped them buying.
:::

## Three warm audiences

| Audience                       | Their doubt                            | Message                                            |
| ------------------------------ | -------------------------------------- | -------------------------------------------------- |
| **Watched 50%+ of a video**    | "Is it real? Is it for me?"            | Another creator video, a demo, reviews             |
| **Visited product page**       | "Is it worth the price?"               | Benefits, comparison, guarantee, delivery time     |
| **Added to cart, did not buy** | "Can I trust this shop? Hidden costs?" | Reviews, clear shipping and returns, easy checkout |

Exclude people who already bought, or show them a different product.

## Frequency and time window

- Our guideline: visitors from the last **7 to 14 days** for cheaper products, up to 30 days for expensive ones.
- Watch frequency (how often one person sees your ad). If it goes above 3 to 4 a week and results fall, refresh the creative or shrink the window.

## Automated campaigns

Meta's and Google's automated campaigns often include warm audiences already. Check before adding a separate retargeting campaign, so you do not pay twice for the same people.

## Privacy

Retargeting relies on cookies and pixels. EU visitors must give consent first; your store's consent banner handles this. Smaller audiences in the EU are normal.

## Before you start

- **Pixel and Conversions API** working on your main platform.
- **Your store** with a cookie consent banner active for EU visitors.
- **Three creative ideas**, one per audience.

## Do it, step by step

::: step 1. Build the three audiences
In Meta Ads Manager open **Audiences**, then **Create audience**, **Custom audience**, **Website**. Create: visited product page in 14 days, added to cart in 14 days, and a video audience of people who watched 50% or more in 30 days. Name them clearly. For TikTok use **Assets**, then **Audiences**, **Create audience**, **Custom audience**.

**You know it worked when** the Audiences page lists three audiences with sizes (they may say "populating" at first).
:::

::: step 2. Exclude buyers
Create a fourth audience of purchasers in the last 30 days. You will exclude it in every ad set.

**You know it worked when** the purchaser audience exists and shows a size.
:::

::: step 3. Make one ad per doubt
For video watchers use another creator video. For product page visitors use benefits and delivery. For cart abandoners use reviews and a clear returns line.

**You know it worked when** you have three different creatives, each answering a different doubt.
:::

::: step 4. Launch the ad sets
Create a retargeting campaign. In each ad set choose the audience, add the purchaser audience under Exclude, and set a small budget.

**You know it worked when** each ad set shows the exclusion and the right audience.
:::

::: step 5. Check frequency weekly
In Ads Manager add the **Frequency** column. If it rises above 3 to 4 a week and cost per purchase rises, refresh the creative or shrink the window.

**You know it worked when** frequency is in your weekly report and you wrote a decision next to it.
:::

## If something goes wrong

- **Audience too small to run:** widen the window to 30 days or combine audiences.
- **Same people also in your main campaign:** exclude warm audiences from the main campaign, or check whether the automated campaign already covers them.
- **EU audience smaller than expected:** that is normal because of cookie consent.

::: callout tip
Your abandoned cart email (Part 1) usually beats a retargeting ad for cart abandoners. Use both, but fix the email first.
:::

::: checklist Retargeting

- Three warm audiences built
- One message per audience
- Buyers excluded
- Frequency checked weekly
  :::

::: assignment note My retargeting
Write your three audiences, the message for each and their cost per purchase after two weeks.
:::
