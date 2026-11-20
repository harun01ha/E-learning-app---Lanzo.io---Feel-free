---
slug: dx-card-testing-fraud
title: Card-testing fraud
summary: "Spot and stop criminals using your checkout to test stolen cards, which can bring fees and account problems."
outcome: "You know the signs of card testing and have protections turned on."
estMinutes: 25
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-14
verifyNotes: "Low-priced or free products are common targets. Payment processors offer CAPTCHA, rate limits and fraud rules. Written 2026-11-14. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "Stripe: Card testing",
      url: "https://docs.stripe.com/disputes/prevention/card-testing",
      note: Signs and prevention,
    }
---

::: why
Cheap digital products are a favourite target for card testers: bots make many small purchases to check which stolen cards work. You get chargebacks, fees and sometimes a frozen payment account.
:::

## Signs

- Many orders in minutes, often for your cheapest product.
- Strange or random emails and names.
- Many failed payments.
- Orders from countries you don't usually see.

## Protections

| Protection          | Where                        |
| ------------------- | ---------------------------- |
| CAPTCHA at checkout | Platform or payment settings |
| Fraud rules         | Block many attempts per card |
| Minimum price       | Avoid $0.50 products         |
| Watch daily orders  | Weekly routine               |

## If it happens

Refund the fraudulent orders before they become chargebacks, and contact your payment provider.

## Do it, step by step

::: step 1. Know the signs

1. Open your orders list and look at the last 30 days.
2. Look for groups of orders within minutes, random emails like "xk92jd@...", many failed payments, or unusual countries.
3. Note what a normal day looks like, for example 3 to 10 orders.

**You know it worked when** you know your normal daily order pattern.
:::

::: step 2. Turn on protections

1. In your payment provider (for example Stripe Radar or PayPal settings), check fraud rules are on, such as blocking many attempts from one card.
2. Turn on CAPTCHA or bot protection at checkout if your platform offers it.
3. Remove or raise very cheap products, for example under $1, that attract testers.

**You know it worked when** fraud rules are on and no product costs under $1.
:::

::: step 3. Set a weekly check

1. Add a 10-minute weekly reminder to scan new orders.
2. Check for clusters, failed payments and strange emails.
3. Write "OK" or what you found in a simple log.

**You know it worked when** a weekly fraud check is in your calendar.
:::

::: step 4. Act fast if it happens

1. Refund suspicious orders straight away, before they turn into chargebacks.
2. Contact your payment provider's support and tell them what happened.
3. Temporarily hide the targeted product until protections are in place.

**You know it worked when** you know the 3 steps to take if card testing starts.
:::

## If something goes wrong

- **Dozens of $1 orders overnight:** refund them, hide the product and contact your provider.
- **Payment account frozen:** reply to the provider quickly with your refund log and protections.
- **Real customer blocked by a rule:** loosen the rule slightly and help them buy.
- **Unsure if an order is fraud:** compare it with your normal pattern; when in doubt, refund.

::: checklist Fraud

- Protections on
- Orders checked
  :::

::: assignment note My protections
Write which protections you turned on.
:::
