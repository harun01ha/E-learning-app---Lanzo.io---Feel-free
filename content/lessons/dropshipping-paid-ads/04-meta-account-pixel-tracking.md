---
slug: meta-account-pixel-tracking
title: "Meta: business account, pixel and tracking"
summary: Set up your Meta business tools, connect your store with Meta's official Shopify app, and prove that purchases are tracked.
outcome: Your Meta business portfolio, ad account and pixel are set up, and a test shows that page views, add to cart and purchases are tracked.
estMinutes: 60
difficulty: medium
estCostText: Free (you pay only for ads)
accessTier: premium
reviewDueAt: 2027-01-26
verifyNotes: Shopify's Meta data-sharing levels checked in the Shopify Help Center on 2026-10-26 (Standard = pixel; Enhanced adds Conversions API and customer data matching; Maximum adds Meta's latest ad tech). Meta's own help pages block automated reading; menu names in Meta change often.
sources:
  - {
      label: "Shopify Help Center: Facebook data sharing",
      url: "https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing",
      note: Data sharing levels and where to set them,
    }
  - {
      label: Facebook & Instagram on the Shopify App Store,
      url: "https://apps.shopify.com/facebook",
      note: "Meta's official app: pixel, catalog sync, ads",
    }
---

::: why
Ads only get better if the platform knows **who bought**. The pixel and its server connection tell Meta when a visitor adds to cart and buys, so it can find more people like them, and so your reports show real cost per purchase. Without working tracking, your test numbers are guesses.
:::

## The pieces

| Piece                  | What it is                                                                                                             |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Facebook Page**      | Your brand's page. Ads run in its name                                                                                 |
| **Instagram account**  | Your brand's professional account from the "Reuse on Instagram Reels and YouTube Shorts" lesson, connected to the Page |
| **Business portfolio** | Meta's container for your Page, ad account, pixel and people (formerly called Business Manager)                        |
| **Ad account**         | Where campaigns live and where your card is charged                                                                    |
| **Pixel (dataset)**    | Tracks what visitors do on your store                                                                                  |
| **Conversions API**    | Sends the same events from Shopify's servers, so ad blockers can't hide them                                           |

## Set it up

::: step 1. Create the Page and business portfolio [screenshot 7-4-a.png]
Create a Facebook Page with your brand name, logo and store link. Then create a business portfolio in Meta Business Suite and add the Page and your Instagram account.
:::

::: step 2. Create the ad account
In the business portfolio settings, create an ad account. Use your **store currency** and **your time zone**. Add a payment method. Turn on two-step login for your Facebook account.
:::

::: step 3. Install Meta's app in Shopify [screenshot 7-4-b.png]
In Shopify, add the **Facebook & Instagram** sales channel (Meta's official app). Connect your Facebook account, business portfolio, Page, Instagram account and ad account. Let it create or connect a pixel.
:::

::: step 4. Choose the data-sharing level
In Shopify: **Sales channels → Facebook & Instagram → Settings → Data sharing settings**. Turn on data sharing and pick a level. **Enhanced** or **Maximum** add the Conversions API, which sends purchases from server to server, so browser ad blockers can't block them. Make sure your privacy policy says you share data with Meta (see "Policy pages").
:::

::: step 5. Verify your domain
In the business portfolio settings, under brand safety, verify your store's domain. Shopify's app can help with this. It proves to Meta that the store is yours.
:::

## Prove that tracking works

::: step Test with a real visit
Open **Events Manager** in Meta and choose your pixel. Use **Test events**: open your store from the link it gives you, view the product, add to cart, start checkout and place a test order (see "Payments, tax settings and a test order"). Each event should appear within a few minutes.
:::

| Event            | When it fires       | Must you see it?            |
| ---------------- | ------------------- | --------------------------- |
| PageView         | Any page loads      | Yes                         |
| ViewContent      | Product page loads  | Yes                         |
| AddToCart        | Add to cart clicked | Yes                         |
| InitiateCheckout | Checkout opens      | Yes                         |
| Purchase         | Order completed     | **Yes, the most important** |

::: callout warning
Don't install a second Meta pixel by hand or with another app "to be safe". Two pixels counting the same purchase make your numbers wrong. Use only Meta's official app.
:::

::: callout mistake
In the EU and UK, the cookie banner (see "Privacy, cookies and the launch checklist") means some visitors won't be tracked until they agree. During your test, accept cookies when you check events, or you'll think tracking is broken.
:::

::: assignment note Tracking proven
Write: your ad account currency and time zone, the data-sharing level you chose, whether your domain is verified, and which of the five events you saw in Test events. Don't continue until Purchase shows up.
:::
