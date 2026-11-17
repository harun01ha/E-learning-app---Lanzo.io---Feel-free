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
      label: "Meta Business Help: Set up and install the Meta pixel",
      url: "https://www.facebook.com/business/help/952192354843755",
      note: "Create the pixel in Events Manager, then check events in Test Events",
    }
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

## Before you start

- **Your brand email**, your Facebook login with **two-step login** on, and a **payment card** for the ad account (nothing is charged until ads run).
- **Your assets:** logo, brand name, store link, and your Instagram professional account.
- **A laptop.** These screens are much easier on a computer.
- **Your store's payments and policies** from the "Build the store" phase: Meta reviews the store, and the privacy policy must say you share data with Meta.
- **About 45 minutes.** Some approvals take longer; you can finish other lessons while you wait.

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

**You know it worked when** your business portfolio lists your Page and your Instagram account.
:::

::: step 2. Create the ad account
In the business portfolio settings, create an ad account. Use your **store currency** and **your time zone**. Add a payment method. Turn on two-step login for your Facebook account.

**You know it worked when** the ad account appears in your business portfolio with your store currency and time zone. Check both before you save.
:::

::: step 3. Install Meta's app in Shopify [screenshot 7-4-b.png]
In Shopify, add the **Facebook & Instagram** sales channel (Meta's official app). Connect your Facebook account, business portfolio, Page, Instagram account and ad account. Let it create or connect a pixel.

**You know it worked when** the app shows your Page, Instagram account, ad account and a pixel (dataset) as connected.
:::

::: step 4. Choose the data-sharing level
In Shopify: **Sales channels → Facebook & Instagram → Settings → Data sharing settings**. Turn on data sharing and pick a level. **Enhanced** or **Maximum** add the Conversions API, which sends purchases from server to server, so browser ad blockers can't block them. Make sure your privacy policy says you share data with Meta (see "Policy pages").

**You know it worked when** data sharing shows as on, with the level you chose.
:::

::: step 5. Verify your domain
In the business portfolio settings, under brand safety, verify your store's domain. Shopify's app can help with this. It proves to Meta that the store is yours.

**You know it worked when** the domain shows as verified in your business portfolio settings.
:::

## Prove that tracking works

::: step 6. Test with a real visit
Open **Events Manager** in Meta and choose your pixel. Use **Test events**: open your store from the link it gives you, view the product, add to cart, start checkout and place a test order (see "Payments, tax settings and a test order"). Each event should appear within a few minutes.

You can also check from the browser: install Meta's **Pixel Helper** extension, open your product page, add to cart, and see which events it reports. It also shows if the pixel loads twice.

**You know it worked when** all five events in the table below appear in Test events.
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

## If something goes wrong

- **No events appear in Test events.** Turn off ad blockers for your store, accept cookies in your browser, and wait a few minutes. Then try again from the link Test events gives you.
- **Purchase doesn't show, but the other events do.** Place a new test order and complete it fully. Test mode in Shopify Payments must be on while you test and **off** when you finish.
- **The pixel loads twice.** Another app or a hand-pasted code is installed. Remove the extra one and keep Meta's official app.
- **Your account is restricted or a request is refused.** Read the reason shown in the tool, fix the store (policies, contact details, working checkout) and request a review once.
- **You can't find a setting.** Meta renames menus often. Search the Business Help Center for the setting's name, or look for the closest label.

::: checklist Before you finish

- Page, Instagram account and business portfolio connected
- Ad account in my store currency and time zone, with a payment method and two-step login
- Meta's Shopify app connected, one pixel only
- Data sharing on, and my privacy policy mentions it
- Domain verified
- All five events (including Purchase) seen in Test events
  :::

::: assignment note Tracking proven
Write: your ad account currency and time zone, the data-sharing level you chose, whether your domain is verified, and which of the five events you saw in Test events. Don't continue until Purchase shows up.
:::
