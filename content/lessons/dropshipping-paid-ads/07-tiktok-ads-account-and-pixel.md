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

## Set it up

::: step 1. Create a TikTok For Business account [screenshot 7-7-a.png]
Go to TikTok Ads Manager and sign up with your business email. Choose your **selling country**, **currency** (the same as your store) and **time zone**. These are hard to change later.
:::

::: step 2. Business Center and your TikTok account
Create a **Business Center** (TikTok's container for ad accounts, pixels and people) and link your brand's TikTok account from the "Organic TikTok: set up and post for free" lesson. Linking it lets you use your organic posts as ads (see "TikTok: boosting your best organic video").
:::

::: step 3. Payment and security
Add a payment method. Turn on two-step verification.
:::

::: step 4. Install TikTok's app in Shopify [screenshot 7-7-b.png]
In Shopify, add the **TikTok** app (TikTok's official app) and connect your TikTok For Business account and ad account. It installs the TikTok pixel in one click. You can also start from TikTok's side: **Events Manager → Connect data source → Web → Partner integration → Shopify**.
:::

::: step 5. Turn on the recommended data settings
TikTok recommends turning on **Automatic Advanced Matching** and **first-party cookies** for the pixel, so more purchases can be matched. Mention TikTok in your privacy policy (see "Policy pages").
:::

## Prove that tracking works

::: step Test events
In **Events Manager**, open your pixel and use **Test Events**. Open your store, view the product, add to cart, check out and complete a test order. You can also install TikTok's **Pixel Helper** extension in Chrome to see events as they fire, and check the **Diagnostics** tab for problems.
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

::: assignment note Tracking proven
Write: ad account country, currency and time zone, whether your TikTok account is linked, and which of the three events you saw in Test Events. Don't continue until Complete Payment shows up.
:::
