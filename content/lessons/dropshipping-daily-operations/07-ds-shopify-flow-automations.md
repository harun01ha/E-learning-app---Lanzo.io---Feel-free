---
slug: ds-shopify-flow-automations
title: Shopify Flow automations
summary: Use Shopify Flow to tag risky orders, alert you about problems and keep the store tidy without extra apps.
outcome: You have three Shopify Flow automations running, each tested.
estMinutes: 30
difficulty: medium
estCostText: Shopify Flow is included on most Shopify plans [verify]
accessTier: premium
reviewDueAt: 2027-02-14
verifyNotes: Flow availability by plan changes; check Shopify's pricing and the Flow app listing. Written 2026-11-14.
sources:
  - {
      label: "Shopify pricing",
      url: "https://www.shopify.com/pricing",
      note: Plan features,
    }
  - {
      label: "Shopify Help Center: Marketing automations",
      url: "https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations",
      note: Built-in automations,
    }
---

::: why
Shopify Flow is a built-in tool that runs "when this happens, check this, then do that" rules inside your store. It catches problems while you sleep and saves the small tasks that eat your day.
:::

## How Flow works

- **Trigger:** something happens (order created, product stock changes, customer created).
- **Condition:** a check (risk level is high, total over $200, tag contains...).
- **Action:** what Flow does (add a tag, send an email or chat alert, hide a product).

Flow has ready-made templates. Start from those.

## Three useful automations

| Automation            | Trigger           | Condition                       | Action                               |
| --------------------- | ----------------- | ------------------------------- | ------------------------------------ |
| **Hold risky orders** | Order created     | Risk level is medium or high    | Tag "check-risk", send you an alert  |
| **Big order alert**   | Order created     | Total above your normal maximum | Alert you to check address and fraud |
| **Out of stock hide** | Inventory changed | Variant stock is 0              | Hide product or add "sold out" tag   |

More ideas: tag repeat customers, tag orders from a new country, alert you when a product gets many refunds.

::: step Open Flow and browse templates
:::

::: step Build the three automations
:::

::: step Test each one
Use a test order or a test product and check the result.
:::

::: step Add them to your SOP
What each does and how to turn it off.
:::

::: callout tip
Make sure your dropshipping app does not auto-order anything tagged "check-risk". Connect the two rules.
:::

::: checklist Flow

- Three automations running
- Each one tested
- Documented in my SOP
  :::

::: assignment note My automations
List your three automations and one problem they caught in the first two weeks.
:::
