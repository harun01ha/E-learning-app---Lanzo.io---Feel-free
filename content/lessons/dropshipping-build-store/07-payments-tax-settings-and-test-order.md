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
verifyNotes: Shopify Payments country list and test-order options checked in the Shopify Help Center on 2026-10-26. On that date Slovakia was the only EU country not on the Shopify Payments list. Tax set-up is general; students follow their accountant.
sources:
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

## 1. Turn on payments

**Shopify Payments** is Shopify's own card payment service. You can use it if **your business is located** in a supported country. On 26 October 2026, Shopify's list included the **United States** and **26 of the 27 EU countries** (Slovakia was not listed), plus the UK, Norway and Switzerland among others.

::: step Set up Shopify Payments [screenshot 5-7-a.png]
In **Settings → Payments**, activate Shopify Payments. You'll give your business type, personal or company details, ID for verification, and the bank account for payouts. Use real details; payouts are held if verification fails.
:::

If your business is not in a supported country, or your business type isn't accepted, you need a **third-party payment provider** instead. Shopify lists the ones available in your country in the same Payments settings.

::: callout tip
Add **PayPal** as well if it's offered in your country. Many shoppers in the US and EU trust it, especially on a store they don't know. Check its fees on PayPal's page for your country.
:::

## 2. Tax settings

Go to **Settings → Taxes and duties**. What you set depends on your situation from the "Your country and its rules" phase, so follow your accountant's advice. In general:

- **US:** you collect sales tax only in states where you have **nexus** and have registered (see "Selling to the US: sales tax, delivery promises and imports"). Shopify can calculate the rates; it doesn't file or pay the tax for you.
- **EU:** register for VAT where you need to, then set up Shopify to charge VAT. In the EU, prices shown to consumers **include VAT**, so turn on "include tax in prices" for EU markets. If you sell across EU countries, ask your accountant about the One Stop Shop (see "Selling to the EU: VAT, the right to cancel and product safety").

::: callout warning
Don't collect tax you aren't registered to collect, and don't ignore tax you must collect. Both cause problems. If you're not sure, ask before your first real sale.
:::

## 3. Shipping rates

In **Settings → Shipping and delivery**, create a rate for your selling country. For one product, a simple choice is **free shipping** with the shipping cost built into the price (as in your profit sheet), or one flat rate. Name it with your delivery range: "Tracked shipping (8 to 14 business days)".

## 4. Place a test order

Shopify gives three ways to test (Help Center, 26 October 2026):

| Method                                 | Cost                                     |
| -------------------------------------- | ---------------------------------------- |
| **Shopify Payments test mode**         | Free. No real money moves                |
| **Shopify's test payment gateway**     | Free. Needs a paid plan                  |
| **Real order, then cancel and refund** | Your payment provider may keep some fees |

::: step Test the whole flow
Place an order as a customer would, on your phone. Check: the checkout shows your delivery range and the right total, the confirmation email arrives and looks right, the order appears in **Orders**, taxes are right, and the order shows up in your supplier app ready to send.
:::

::: step Turn test mode off
While test mode is on, real customers can't buy. Turn it off when you're done, then check payments are active.
:::

::: callout mistake
Don't actually send the test order to your supplier unless you want to pay for a second sample. Cancel it in the supplier app.
:::

::: assignment note Money works
Write: which payment providers are active, your tax settings (and who advised you), your shipping rate name, and the result of your test order (what worked, what you fixed). Confirm test mode is off.
:::
