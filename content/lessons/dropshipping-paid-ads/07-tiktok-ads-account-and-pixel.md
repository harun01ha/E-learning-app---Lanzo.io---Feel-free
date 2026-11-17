---
slug: tiktok-ads-account-and-pixel
title: "TikTok: ads account and pixel"
summary: Set up TikTok Ads Manager, connect your store with TikTok's Shopify app, and prove that purchases are tracked.
outcome: Your TikTok ads account is set up, the pixel is connected through Shopify, and Test Events shows view, add to cart and payment events.
estMinutes: 45
difficulty: medium
estCostText: Free (you pay only for ads)
accessTier: premium
reviewDueAt: 2027-01-26
verifyNotes: TikTok pixel set-up and verification checked on TikTok's help pages on 2026-10-26 (Events Manager > Connect data source > Web > Partner integration > Shopify; Test Events; Pixel Helper; Diagnostics). TikTok recommends at least View Content, Add to Cart and Complete Payment events for new e-commerce advertisers. TikTok's Shopify app installs the pixel in one click.
sources:
  - {
      label: "TikTok: Set up and verify pixel",
      url: "https://ads.tiktok.com/help/article/get-started-pixel",
      note: Partner integration with Shopify and how to verify events,
    }
  - {
      label: "TikTok: Tips for new e-commerce web conversion advertisers",
      url: "https://ads.tiktok.com/help/article/best-practices-for-new-e-commerce-web-conversion-advertisers?lang=en",
      note: Recommended events and starting budget,
    }
  - {
      label: TikTok on the Shopify App Store,
      url: "https://apps.shopify.com/tiktok",
      note: "TikTok's official app: one-click pixel, catalog sync, ads",
    }
---

::: why
Like Meta, TikTok can only find buyers if it knows who bought. Its pixel and server connection report what visitors do on your store. If tracking doesn't work, TikTok optimises for the wrong people and your cost per purchase is a guess.
:::

## Before you start

- **Your TikTok brand account** from the organic phase, and your brand email.
- **A payment card** and your store's currency. Nothing is charged until ads run.
- **Your store's policies and a working checkout.** TikTok reviews the landing page.
- **A laptop**, and your phone with the TikTok app for the event test.
- **About 40 minutes.** Account approval usually takes less than a day.

## Set it up

::: step 1. Create a TikTok For Business account [screenshot 7-7-a.png]
Go to TikTok Ads Manager and sign up with your business email. Choose your **selling country**, **currency** (the same as your store) and **time zone**. These are hard to change later.

**You know it worked when** you can log in to TikTok Ads Manager with your brand email.
:::

::: step 2. Business Center and your TikTok account
Create a **Business Center** (TikTok's container for ad accounts, pixels and people) and link your brand's TikTok account from the "Organic TikTok: set up and post for free" lesson. Linking it lets you use your organic posts as ads (see "TikTok: boosting your best organic video").

**You know it worked when** your TikTok account and your ad account appear in the same business center.
:::

::: step 3. Payment and security
Add a payment method. Turn on two-step verification.

**You know it worked when** a payment method and security settings are saved, and no personal card is shared with anyone.
:::

::: step 4. Install TikTok's app in Shopify [screenshot 7-7-b.png]
In Shopify, add the **TikTok** app (TikTok's official app) and connect your TikTok For Business account and ad account. It installs the TikTok pixel in one click. You can also start from TikTok's side: **Events Manager → Connect data source → Web → Partner integration → Shopify**.

**You know it worked when** TikTok's app shows as connected in Shopify, with one pixel.
:::

::: step 5. Turn on the recommended data settings
TikTok recommends turning on **Automatic Advanced Matching** and **first-party cookies** for the pixel, so more purchases can be matched. Mention TikTok in your privacy policy (see "Policy pages").

**You know it worked when** the data settings show as on, and your privacy policy mentions that you share data with TikTok.
:::

## Prove that tracking works

::: step 6. Test events
In **Events Manager**, open your pixel and use **Test Events**. Open your store, view the product, add to cart, check out and complete a test order. You can also install TikTok's **Pixel Helper** extension in Chrome to see events as they fire, and check the **Diagnostics** tab for problems.

**You know it worked when** the events in the table below appear in your pixel's Test events tab, including Purchase.
:::

TikTok recommends these three events at least for new e-commerce advertisers:

| Event            | When it fires       |
| ---------------- | ------------------- |
| View Content     | Product page loads  |
| Add to Cart      | Add to cart clicked |
| Complete Payment | Order completed     |

::: callout warning
Use **one** connection only: the official app. Adding the pixel again by hand or with a second app counts purchases twice.
:::

::: callout mistake
Don't skip the test because "the app did it". Apps fail silently. Five minutes of testing protects your whole test budget.
:::

## If something goes wrong

- **Events show as zero.** Trigger the action yourself on your store from your phone, then allow up to about 10 minutes for the count to update. A brand new event can take up to a couple of hours before it can be used in a campaign.
- **No events at all.** Check that only TikTok's official Shopify app installed the pixel, and turn off ad blockers while you test.
- **The account is waiting for approval.** Most reviews finish within a day. Finish other lessons and come back.
- **The ad account is rejected.** Read the reason, fix the store (policies, contact details, working checkout) and request a review once.

::: checklist Before you finish

- Ads Manager account created with my brand email
- Payment method and security set
- TikTok's Shopify app connected, one pixel only
- Data settings on and my privacy policy mentions it
- All five events, including Purchase, seen in Test events
  :::

::: assignment note Tracking proven
Write: ad account country, currency and time zone, whether your TikTok account is linked, and which of the three events you saw in Test Events. Don't continue until Complete Payment shows up.
:::
