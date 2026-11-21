---
slug: ds-order-automation
title: Order automation with DSers or AutoDS
summary: Send orders to suppliers in one click or automatically, sync tracking back to Shopify, and set safety rules for risk, stock and price.
outcome: One test order has gone from Shopify to the supplier and its tracking came back, with safety rules switched on.
estMinutes: 45
difficulty: medium
estCostText: Free plans exist; paid plans from about $20 a month [verify]
accessTier: premium
reviewDueAt: 2027-02-14
verifyNotes: "App screens, setting names and prices change often and the app help centres could not be opened. Setting names below are described by what they do, not by exact label. Re-check in the app before public launch. Written 2026-11-17."
sources:
  - {
      label: "DSers on the Shopify App Store",
      url: "https://apps.shopify.com/dsers",
      note: Order and tracking sync,
    }
  - {
      label: "AutoDS on the Shopify App Store",
      url: "https://apps.shopify.com/autods",
      note: Automation features,
    }
  - {
      label: "Spocket on the Shopify App Store",
      url: "https://apps.shopify.com/spocket",
      note: Alternative for US and EU suppliers,
    }
---

::: why
Placing every order by hand works for 5 orders a week, not 50. Copying addresses causes wrong deliveries, and forgotten tracking numbers create "where is my order" messages. Dropshipping apps place orders and sync tracking for you, but they need safety rules so they never sell out-of-stock items or ship at a loss.
:::

## Before you start

- **A product already linked to a supplier.** You did this when you built your store.
- **Your Shopify admin** and an account with your supplier platform (for example AliExpress for DSers).
- **A payment method** for the supplier. Use a card with a limit you are comfortable with, not your main card.
- **About 45 minutes**, and one real order to test with (you can order your own product).

::: tool DSers
Connects AliExpress to Shopify and places orders for you.
:::

## What to automate

| Task                       | What to look for in the app's settings                              |
| -------------------------- | ------------------------------------------------------------------- |
| Place orders with supplier | Bulk ordering ("place all") first; automatic ordering only later    |
| Tracking back to Shopify   | Automatic tracking sync, with the customer notified                 |
| Stock changes              | An alert or an automatic "out of stock" when supplier stock is zero |
| Price changes              | An alert, or an automatic update with a minimum margin rule         |
| Variant mapping            | Each Shopify variant linked to the exact supplier variant           |

## Do it, step by step

::: step 1. Pick one app and install it
Open the Shopify App Store from your admin (**Apps**, then **Shopify App Store**), search for the app your supplier works best with (DSers for AliExpress; AutoDS or Spocket for other networks), and install it. Follow its sign-in to connect your supplier account.

**You know it worked when** the app opens inside your Shopify admin and shows your products.
:::

::: tool AutoDS
Imports products and places supplier orders for your store.
:::

::: step 2. Map every variant
Open a product in the app. For each variant (size, colour) check that it points at the same supplier variant, and that the **shipping method** matches what your store promises. If your page says 7 to 12 days, do not leave the cheapest, slowest method selected.

**You know it worked when** each variant shows a supplier variant with the right colour and size, and a shipping method you chose.
:::

::: step 3. Send one test order
Place a real order for your own product with your own address. In the app, open the orders list and send that order to the supplier in one click (bulk or "place order"). Do not switch on automatic ordering yet.

**You know it worked when** the supplier platform shows the order with your address and the right variant.
:::

::: step 4. Check the tracking comes back
Wait for the supplier to ship. When it does, open the order in Shopify and look at the fulfillment section for a tracking number. Check the shipping email reached you.

**You know it worked when** the tracking number appears on the Shopify order without you typing it.
:::

::: step 5. Set the safety rules
In the app's settings, switch on, in this order:

1. **Stock alerts.** Alert or hide the product when supplier stock is zero.
2. **Price alerts.** Alert you when the supplier cost changes; write your minimum margin from your profit sheet next to it.
3. **Review before ordering.** Any order tagged risky (see the Shopify Flow lesson) or with an incomplete address is held for you.

**You know it worked when** you can name each safety setting and where it lives in the app.
:::

::: step 6. Decide about automatic ordering
Keep one-click bulk ordering for the first 20 orders. Move to automatic ordering only when you have seen 20 orders reach the supplier with the right variant and address.

**You know it worked when** you wrote the date or order count at which you will switch.
:::

## If something goes wrong

- **The wrong variant was ordered.** The mapping is wrong. Fix it, contact the supplier at once, and say so to the customer.
- **Tracking never comes back.** Check the supplier's processing time first. Then check the tracking sync setting is on. As a last step, copy the number by hand.
- **The app asks for an upgrade.** Start on the free plan; pay only when your order volume needs it, and compare the price with the time saved.

::: callout mistake
Auto-ordering with the cheapest shipping method when your product page promises faster delivery. Match the shipping method to what you promised.
:::

::: checklist Order automation

- One test order reached the supplier
- Tracking came back to Shopify
- Variant and shipping mapping checked
- Stock and price rules are on
- Risky orders are held for review
  :::

::: assignment note My automation
Write the app you chose, the rules you turned on and the minutes per week you expect to save.
:::
