---
slug: ds-shopify-flow-automations
title: Shopify Flow automations
summary: Use Shopify Flow to tag risky orders, alert you about big orders and hide sold-out products, without extra apps.
outcome: You have three Shopify Flow workflows running, each tested once.
estMinutes: 45
difficulty: medium
estCostText: Shopify Flow is included on most Shopify plans [verify]
accessTier: premium
reviewDueAt: 2027-02-14
verifyNotes: "Flow trigger, condition and action names are written from memory and search snippets; the Flow help centre could not be opened and the editor changes. Plan availability changes too. Re-check before public launch. Written 2026-11-17."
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

## Before you start

- **Shopify Flow installed.** In your admin open **Apps**, search "Flow" in the Shopify App Store and install it if you do not see it. If it is not offered on your plan, skip this lesson for now.
- **Your email** for alerts, checked daily.
- **A test order** you can create (use a product with a low price and a discount code that makes it free, or order your own item).

## How Flow works

- **Trigger:** something happens (order created, inventory quantity changes).
- **Condition:** a check (risk level is high, total over $200).
- **Action:** what Flow does (add a tag, send yourself an email, hide a product).

## Do it, step by step

::: step 1. Open Flow and look at the templates
Open the Flow app and click **Create workflow**, or browse **Templates**. Read the names of five templates. Choose to start from a blank workflow so you learn the parts.

**You know it worked when** you see the editor with a **Select a trigger** box.
:::

::: step 2. Build "Hold risky orders"

- Trigger: **Order created**.
- Condition: the order's **risk level** is **Medium** or **High**.
- Action 1: **Add order tags**, with the tag `check-risk`.
- Action 2: **Send internal email** to yourself, with the order number in the subject.

Name the workflow "Hold risky orders", then turn it **On**.

**You know it worked when** the workflow shows as On in your list.
:::

::: step 3. Build "Big order alert"

- Trigger: **Order created**.
- Condition: **Total price** is greater than your normal maximum (for example, three times your average order).
- Action: **Send internal email** to yourself: "Check address and risk before ordering."

Name it "Big order alert" and turn it **On**.

**You know it worked when** the second workflow is On.
:::

::: step 4. Build "Sold out, hide it"

- Trigger: **Product variant inventory quantity changed** (or the closest inventory trigger).
- Condition: the quantity is 0 or less.
- Action: **Add product tags** with `sold-out`, and **Hide the product** if your list offers that action.

Name it and turn it **On**. If your dropshipping app already hides sold-out products, skip the hide action and keep only the tag.

**You know it worked when** the third workflow is On.
:::

::: step 5. Test them
Place one test order and open the workflow's **Run history** (look for a **Runs** link on the workflow). Check that it ran and what it did. For the risky-order flow, lower the condition's threshold briefly (for example, risk level is Low or higher) to confirm it tags, then change it back.

**You know it worked when** a run appears in the history and the order has the tag you set.
:::

::: step 6. Connect it to your order app
In your dropshipping app, find a setting to hold orders with a certain tag, and enter `check-risk`. If it does not have one, add a step to your daily routine: "Orders tagged check-risk are checked by me before I order."

**You know it worked when** a tagged order is not sent to the supplier without you.
:::

::: step 7. Write it in your routine
Add three lines to your daily note: what each workflow does and how to turn it off.

**You know it worked when** you could hand the note to a helper.
:::

## If something goes wrong

- **Too many alerts.** Raise the "big order" amount or change the risk condition to High only.
- **No email arrives.** Check the spam folder and the address in the action.
- **A workflow hid something it should not.** Turn it Off first, then fix the condition.

::: checklist Flow

- Flow is installed
- Three workflows are On
- Each one ran once in a test
- They are written in my daily note
  :::

::: assignment note My automations
List your three automations and one problem they caught in the first two weeks.
:::
