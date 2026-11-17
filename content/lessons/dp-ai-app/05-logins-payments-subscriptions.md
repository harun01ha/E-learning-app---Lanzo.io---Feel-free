---
slug: logins-payments-subscriptions
title: "Logins, payments and subscriptions"
summary: Connect payments safely, usually through Stripe, test them in test mode, and decide how subscriptions start, renew and end. With your own Stripe account, sales tax and VAT become your job.
outcome: Your app takes test payments and gives or removes access correctly.
estMinutes: 40
difficulty: hard
estCostText: "Builder plan with payments (about $20 to $50 a month) plus Stripe fees per payment"
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Base44 Stripe docs (checked 2026-11-07): Builder plan or higher, test mode first, checkout only works in the published app, subscriptions supported, don't sell digital content inside App Store or Google Play apps (in-app purchase rules). Tax: unlike Payhip, payments through your own Stripe account leave VAT and sales tax to you; Stripe offers paid tax tools. General information, not tax advice.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - label: Base44 docs, Stripe integration
    url: https://docs.base44.com/Integrations/Stripe-integration
    note: Setup, test mode, subscriptions, app store limits
---

::: why
Payments are where mistakes cost real money: people charged twice, people who paid but can't get in, or people who cancelled and are still charged. Testing every case before going live protects your buyers and your reputation.
:::

## How it usually works

1. Your builder connects to **Stripe**, a payment company. You create a Stripe account in your name.
2. You create your **products and prices** (for example $9 a month, or $79 a year) in Stripe.
3. The builder adds a checkout. When someone pays, the app marks them as subscribed.
4. When they cancel or a payment fails, the app removes access at the right time.

Each builder does this differently. Base44, for example, needs its Builder plan or higher, starts you in test mode and only runs checkout in the published app.

## Test every case (in test mode)

| Case              | What should happen                                            |
| ----------------- | ------------------------------------------------------------- |
| New user pays     | Gets access straight away, gets a receipt                     |
| User cancels      | Keeps access until the end of the paid period, then loses it  |
| Payment fails     | Gets a message; access ends after the grace period you choose |
| Refund            | Access removed, money returned                                |
| User changes plan | Price and access update correctly                             |

## Tax: an important difference

With Payhip, tax on digital products is handled for you. **With your own Stripe account, you are the seller**, so EU VAT, UK VAT and US sales tax rules apply to you directly. Options:

- check what tax tools your payment provider offers (Stripe has paid tax features)
- get advice from a tax adviser before going live
- keep prices simple and records clean

## App stores

If you later publish to the Apple App Store or Google Play, their in-app purchase rules apply to digital content. Base44's docs say not to sell digital content in store apps yet. Start as a web app people open in a browser.

::: callout warning
Never paste secret payment keys into chat messages, public pages or the app's front end. Let the builder's integration store them, and only use restricted keys where the docs say so.
:::

## Do it, step by step

::: step 1. Choose login and payment services
Use trusted services.

**You know it worked when** both are chosen.
:::

::: step 2. Set test mode
Switch the payment provider to test mode.

**You know it worked when** test mode shows on.
:::

::: step 3. Test each case
Sign up, pay, cancel and refund with test cards.

**You know it worked when** each case works.
:::

## If something goes wrong

- **Payment fails:** check the keys.
- **Tax unclear:** ask an accountant.
- **Not tax advice.**

::: checklist Before you continue

- Payments work in test mode for all five cases
- I know tax is my job with my own Stripe account
- I'll launch as a web app, not in app stores
  :::

::: assignment note Test log
Run all five test cases and write what happened in each. Fix any case that didn't behave correctly.
:::

This lesson is general information, not tax or legal advice.
