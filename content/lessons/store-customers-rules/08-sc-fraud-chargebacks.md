---
slug: sc-fraud-chargebacks
title: Fraud, chargebacks and suspicious orders
summary: Spot risky orders before shipping, prevent chargebacks, and respond to disputes with the right evidence.
outcome: You have a fraud check routine, a chargeback rate target and an evidence pack template.
estMinutes: 50
difficulty: medium
estCostText: Each chargeback usually costs a dispute fee (often around $15) plus the sale [verify]
accessTier: premium
reviewDueAt: 2027-05-14
verifyNotes: "Fees vary by payment provider and country. Card networks run monitoring programs when chargebacks pass set levels; levels change. Our guideline is under 0.5% of orders. Written 2026-11-14.  Steps reworked 2026-11-17; ad platform, social app and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - {
      label: "Shopify Help Center: Chargebacks",
      url: "https://help.shopify.com/en/manual/payments/chargebacks",
      note: How chargebacks work,
    }
  - {
      label: "Shopify Help Center: Resolving a chargeback",
      url: "https://help.shopify.com/en/manual/payments/chargebacks/resolve-chargeback",
      note: Evidence to submit,
    }
  - {
      label: "Shopify Help Center: Chargeback monitoring",
      url: "https://help.shopify.com/en/manual/payments/chargebacks/chargeback-monitoring",
      note: Why your rate matters,
    }
---

::: why
A chargeback is when a buyer asks their bank to reverse a payment. You lose the sale, the product, the shipping and a fee. Too many chargebacks and your payment provider can hold your money or close your account. Most chargebacks can be prevented, and many can be won with good evidence.
:::

## Two kinds of chargeback

| Kind                   | What happened                                                                    | Prevention                                                               |
| ---------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Fraud**              | A stolen card was used                                                           | Check risky orders before shipping                                       |
| **Friendly / service** | Real buyer: item not received, not as described, or did not recognise the charge | Clear tracking, honest listings, recognisable billing name, fast replies |

## Signs of a risky order

- Billing and shipping addresses far apart, or shipping to a parcel forwarder
- Several orders with different cards from the same person or address
- Express shipping on an unusually large first order
- Your platform's fraud analysis says medium or high risk

**Rule:** for high-risk orders, cancel and refund before shipping. A refund costs nothing extra; a chargeback does.

## Prevent friendly chargebacks

- Use a billing name customers recognise (your store name).
- Send tracking automatically and reply to messages within 24 hours.
- Refund quickly when you are wrong. A buyer who gets a refund does not go to the bank.

## When a chargeback arrives

## Before you start

- **Your payment provider dashboard** (Stripe, PayPal or Shopify Payments).
- **Your store admin.**
- **A document** for the evidence pack.

## Do it, step by step

::: step 1. Check the billing name
In Shopify open **Settings**, **Payments** and check the statement descriptor. In Stripe it is under **Settings**, **Public details**. It should match your store name.

**You know it worked when** your own test card statement shows a name you recognise.
:::

::: step 2. Turn on fraud analysis
In Shopify open **Orders**, click an order and look at the **Risk analysis** badge. In Stripe turn on Radar rules under **Radar**. Add a rule to review orders with medium and high risk.

**You know it worked when** each new order shows a risk level.
:::

::: step 3. Write the high-risk rule
In your SOP write: "For medium or high risk, hold, email the buyer to confirm, cancel and refund if unclear." Keep the order unfulfilled until checked.

**You know it worked when** the rule is written and used on the next flagged order.
:::

::: step 4. Prepare the evidence pack
Make a document template with sections: order details, tracking with delivery confirmation, product page at time of sale (screenshot), your policy, messages with the buyer, one-paragraph summary.

**You know it worked when** you can fill the pack in 15 minutes.
:::

::: step 5. Track your rate
Each month type `=C2/B2` where B2 is orders and C2 is chargebacks. For 400 orders and 2 chargebacks it shows 0.005, which is 0.5%.

**You know it worked when** the example shows 0.5% and your own real rate is written.
:::

## If something goes wrong

- **A chargeback arrives:** respond before the deadline and send the evidence pack.
- **Customer asks for a refund after a dispute:** ask the bank case to be closed first.
- **Rate above 0.5%:** review risky orders, tracking and billing name this week.

::: callout warning
Never ship a replacement to a buyer who already opened a chargeback until the dispute is closed. You can lose both the product and the dispute.
:::

::: checklist Fraud and chargebacks

- I check risk on every order before shipping
- My billing name is recognisable
- I have an evidence pack template
- I track my monthly chargeback rate
  :::

::: assignment note My chargeback rate
Write last month's orders, chargebacks and rate, and one prevention step you added.
:::
