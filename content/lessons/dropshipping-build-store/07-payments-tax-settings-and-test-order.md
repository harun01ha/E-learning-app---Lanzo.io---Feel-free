---
slug: payments-tax-settings-and-test-order
title: Payments, tax settings and a test order
summary: Turn on payments for your country, set up tax the way your accountant tells you, and prove checkout works with a test order.
outcome: Payments are on, tax settings match your situation, and a test order went through from checkout to the supplier.
estMinutes: 45
difficulty: medium
estCostText: Free in test mode; a real test order costs any fees that aren't refunded
accessTier: premium
reviewDueAt: 2027-01-26
verifyNotes: "Shopify Payments country list and test-order options checked in the Shopify Help Center on 2026-10-26. On that date Slovakia was the only EU country not on the Shopify Payments list. Test mode path (Settings, Payments, Shopify Payments, Manage or Edit, test mode) and the Visa test card number 4242424242424242 checked in the Help Center on 2026-11-17. Tax set-up is general; students follow their accountant. No official Shopify video could be verified for this lesson on that date."
sources:
  - {
      label: "Shopify Help Center: Testing Shopify Payments",
      url: "https://help.shopify.com/en/manual/payments/shopify-payments/testing-shopify-payments",
      note: "Turning test mode on and off; test card numbers; simulated orders don't appear in payouts; don't fulfil test orders",
    }
  - {
      label: "Shopify Help Center: Shopify Payments supported countries",
      url: "https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries",
      note: Your business must be located in a supported country,
    }
  - {
      label: "Shopify Help Center: Placing test orders",
      url: "https://help.shopify.com/en/manual/checkout-settings/test-orders",
      note: "Test payment gateway, Shopify Payments test mode, or a real order then refund",
    }
  - {
      label: "Shopify Help Center: US tax reference",
      url: "https://help.shopify.com/en/manual/taxes/us/us-tax-reference",
      note: Collect sales tax where you have nexus and are registered,
    }
  - {
      label: "Shopify Help Center: EU taxes",
      url: "https://help.shopify.com/en/manual/taxes/eu",
      note: "Register for VAT, then set up your tax service",
    }
---

::: why
If checkout doesn't work, nothing else matters. And if tax is set up wrong, you either overcharge customers or owe money you never collected. This lesson makes sure the money side of your store works before anyone sees an ad.
:::

## Before you start

- **A photo ID** (passport or national ID card) and, if you have a company, its registration details.
- **Your bank account details** for payouts. You type these into Shopify yourself. Never share them with anyone who offers to "set up your store".
- **Your accountant's answer on tax** from the "Your country and its rules" phase: where you collect tax, and your tax or VAT number if you have one.
- **Your shipping cost and delivery range** from your profit sheet.
- **Your phone**, for the test order.
- **45 minutes.** Identity checks can take longer; you can go on with the next lesson while you wait.

## 1. Turn on payments

**Shopify Payments** is Shopify's own card payment service. You can use it if **your business is located** in a supported country. On 26 October 2026, Shopify's list included the **United States** and **26 of the 27 EU countries** (Slovakia was not listed), plus the UK, Norway and Switzerland among others.

::: step 1. Set up Shopify Payments [screenshot 5-7-a.png]

1. In the Shopify admin, click **Settings**, then **Payments**.
2. In the **Shopify Payments** box, click **Activate** (it may read **Complete account setup**).
3. Choose your **business type**: individual or sole proprietor if you have no company, or your company type.
4. Fill in your **personal or company details** exactly as they appear on your ID and bank account.
5. Upload your **ID** when asked.
6. Enter the **bank account** for payouts. The account holder's name must match the name you gave.
7. Set the **customer statement name**: what buyers see on their card statement. Use your brand name, so they recognise the charge.
8. Click **Save**.

**You know it worked when** the Payments screen shows Shopify Payments as active, or as "in review" with nothing left for you to fill in.
:::

::: callout warning
Use real details only. If the name, ID and bank account don't match, Shopify holds your payouts until you fix it, and your money waits with it.
:::

If your business is not in a supported country, or your business type isn't accepted, you need a **third-party payment provider** instead. Shopify lists the ones available in your country on the same Payments screen.

::: step 2. Add PayPal if it is offered

1. Still in **Settings → Payments**, look for **PayPal** in the list of other payment methods.
2. Click **Activate** and sign in with a PayPal **business** account, or create one with your business email.
3. Finish PayPal's own checks in your PayPal account.

Many shoppers in the US and EU trust PayPal, especially on a store they don't know. Check its fees on PayPal's page for your country, and add them to your profit sheet.

**You know it worked when** PayPal shows as active next to Shopify Payments.
:::

## 2. Tax settings

What you set depends on your situation from the "Your country and its rules" phase, so follow your accountant's advice. In general:

- **US:** you collect sales tax only in states where you have **nexus** and have registered (see "Selling to the US: sales tax, delivery promises and imports"). Shopify can calculate the rates; it doesn't file or pay the tax for you.
- **EU:** register for VAT where you need to, then set up Shopify to charge VAT. In the EU, prices shown to consumers **include VAT**. If you sell across EU countries, ask your accountant about the One Stop Shop (see "Selling to the EU: VAT, the right to cancel and product safety").

::: step 3. Set tax the way your accountant told you

1. Click **Settings**, then **Taxes and duties**.
2. Click your selling country or region in the list.
3. **US:** add only the states where you are registered, with your tax ID for each. If you are registered in none yet, add none.
   **EU:** click to collect VAT, and enter your VAT number.
4. **EU only:** go back to **Taxes and duties** and switch on the setting that **includes tax in your prices**, so the price a customer sees is the price they pay.
5. Click **Save**.

**You know it worked when** the screen shows tax collection only for the places your accountant named.
:::

::: callout warning
Don't collect tax you aren't registered to collect, and don't ignore tax you must collect. Both cause problems. If you're not sure, ask before your first real sale.
:::

## 3. Shipping rates

::: step 4. Create one simple shipping rate

1. Click **Settings**, then **Shipping and delivery**.
2. Open your shipping profile (**General shipping rates**, or **General profile**).
3. Find the **zone** for your selling country. If it isn't there, click **Add zone** (or **Create zone**), name it, and tick your country. Remove zones for countries you don't sell to.
4. In that zone, click **Add rate**.
5. Choose a flat rate you set yourself. **Name** it with your delivery range: "Tracked shipping (8 to 14 business days)". **Price:** 0 if shipping is built into your price (as in your profit sheet), or your one flat amount.
6. Click **Done**, then **Save**.

**You know it worked when** your selling country has exactly one rate, and its name says how long delivery takes.
:::

## 4. Place a test order

Shopify gives three ways to test (Help Center, 26 October 2026):

| Method                                 | Cost                                     |
| -------------------------------------- | ---------------------------------------- |
| **Shopify Payments test mode**         | Free. No real money moves                |
| **Shopify's test payment gateway**     | Free. Needs a paid plan                  |
| **Real order, then cancel and refund** | Your payment provider may keep some fees |

The steps below use test mode, which is free.

::: step 5. Turn test mode on

1. Go to **Settings → Payments**.
2. In the **Shopify Payments** box, click **Manage** (it may read **Edit**).
3. Scroll to **Test mode** and tick **Enable test mode** (or **Use test mode**).
4. Click **Save**.

**You know it worked when** the Payments screen shows that test mode is on.
:::

::: step 6. Buy your own product

1. On your **phone**, open your store and go to your product, the way a customer would.
2. Tap **Add to cart**, then **Check out**.
3. Type a real email address of yours, and a real delivery address in your selling country.
4. Stop and look at the checkout. **Is the shipping rate name right? Is the total the one you expect? Is tax what your accountant said?**
5. Pay with Shopify's test card: number **4242 4242 4242 4242**, any name, any expiry date in the future, any three-digit security code.
6. Tap **Pay now**.

**You know it worked when** you see the "Thank you" page with an order number.
:::

::: step 7. Follow the order to the end

1. **Your inbox:** the order confirmation email arrived. It shows your brand name, the product, the total and your support email.
2. **Shopify admin → Orders:** the order is in the list, marked as paid.
3. **Your supplier app:** the order appears there, ready to send.
4. **Cancel it in the supplier app.** Don't send it, unless you want to pay for a second sample.
5. Back in Shopify, open the order and choose **More actions → Cancel order**, so it doesn't sit in your reports.

**You know it worked when** you have seen the order in all three places, and cancelled it.
:::

::: callout mistake
Don't fulfil a test order in Shopify. Shopify's help pages warn that you are charged for any shipping labels you buy on it.
:::

::: step 8. Turn test mode off

1. Go back to **Settings → Payments → Shopify Payments → Manage**.
2. Untick test mode.
3. Click **Save**.

While test mode is on, real customers can't pay. This is the step people forget.

**You know it worked when** the Payments screen no longer mentions test mode.
:::

## If something goes wrong

- **The test card is declined.** Test mode is off, or you mistyped the number. Check both.
- **No shipping method at checkout.** The delivery address is in a country with no rate. Check your zone in **Shipping and delivery**.
- **The total is higher than expected.** Tax is added on top of the price. In the EU, switch on "include tax in prices".
- **The confirmation email didn't arrive.** Check spam, then the sender email in **Settings → General**.
- **The order isn't in the supplier app.** Open the product and check that it is still connected to the supplier.
- **Shopify Payments stays "in review".** Check your email for a request from Shopify, and answer it. You can finish the next lesson while you wait.

::: checklist Before you finish

- Shopify Payments is active or in review, with my real details
- PayPal is active, if it is offered in my country
- Tax is set for exactly the places my accountant named
- One shipping rate, named with my delivery range
- A test order went through on my phone
- I saw it in my inbox, in Orders and in the supplier app
- I cancelled the test order in both places
- Test mode is off
  :::

::: assignment note Money works
Write: which payment providers are active, your tax settings (and who advised you), your shipping rate name, and the result of your test order (what worked, what you fixed). Confirm test mode is off.
:::
