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
verifyNotes: "Base44 Stripe docs (checked 2026-11-07): Builder plan or higher, test mode first, checkout only works in the published app, subscriptions supported, don't sell digital content inside App Store or Google Play apps (in-app purchase rules). Tax: unlike Payhip, payments through your own Stripe account leave VAT and sales tax to you; Stripe offers paid tax tools. General information, not tax advice. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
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

::: step 1. Set up Stripe and your prices

1. Create a Stripe account at stripe.com in your own name or business name, and keep it in test mode (the test mode toggle is in the dashboard).
2. In Stripe, go to Product catalogue, click Add product and create your plan, for example "Monthly, $9, recurring" and "Yearly, $79, recurring".
3. In your builder, follow its Stripe integration steps so it connects to your account; never paste secret keys into chat.

**You know it worked when** your prices show in Stripe test mode and the builder says Stripe is connected.
:::

::: step 2. Publish and test a new payment

1. Publish the app (many builders only run checkout in the published version).
2. Sign up with a new test account and pay using Stripe's test card 4242 4242 4242 4242, any future date and any 3-digit code.
3. Check you get access straight away and the payment shows in Stripe under Payments.

**You know it worked when** the test payment shows in Stripe and the test user has access.
:::

::: step 3. Test cancel, failed payment, refund and plan change

1. Cancel the test subscription from the app's account page and check access lasts until the end of the period.
2. Use Stripe's test card for a declined payment (listed in Stripe's testing docs) and check the user gets a message.
3. Refund a test payment in Stripe and change a test user from monthly to yearly; check access and price update each time.

**You know it worked when** all five cases in the table behaved correctly and are written in your test log.
:::

::: step 4. Plan tax and app store limits

1. Write a note: "With my own Stripe account, I'm the seller for VAT and sales tax."
2. Look at Stripe's tax tools or book a short call with a tax adviser before switching to live mode.
3. Decide to launch as a web app, not in app stores, for now.

**You know it worked when** you have a tax plan written before going live.
:::

## If something goes wrong

- **Checkout doesn't open:** check you're testing the published app, not the preview.
- **User paid but has no access:** ask the builder to check how it marks users as subscribed after payment, then retest.
- **Cancelled user still has access after the period ends:** fix this before going live; it's a common bug.
- **Unsure about tax:** don't switch to live mode until you've asked an adviser; this is not tax advice.

::: checklist Before you continue

- Payments work in test mode for all five cases
- I know tax is my job with my own Stripe account
- I'll launch as a web app, not in app stores
  :::

::: assignment note Test log
Run all five test cases and write what happened in each. Fix any case that didn't behave correctly.
:::

This lesson is general information, not tax or legal advice.
