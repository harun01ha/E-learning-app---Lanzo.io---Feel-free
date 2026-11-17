---
slug: reading-the-numbers
title: Reading the numbers
summary: Compare your real cost per purchase with your break-even, find where people drop off, and know what each pattern means.
outcome: You have compared your test's cost per purchase with your break-even and found the weakest step in your funnel.
estMinutes: 25
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-04-26
sources:
  - { label: Original lesson, note: Written for this course }
---

::: why
After a few days you have real numbers. The question isn't "are the numbers good?" but "**where** is the problem, and is it fixable?". Reading the steps in order turns a confusing report into one clear answer.
:::

## Before you start

- **Your Test tracker** with at least **three days** of data.
- **Your break-even and target** from the Test plan tab.
- **Ads Manager** (or your platform's ad tool) with the Test columns.
- **20 minutes.**

## Step 1: the money question

From your tracker's total row:

**Real cost per purchase = total ad spend ÷ Shopify orders from the test**

Compare it with your break-even (BE) and target from the "Your break-even cost per purchase" lesson.

| Result                          | Meaning                                                        |
| ------------------------------- | -------------------------------------------------------------- |
| At or below your **target**     | The test works at this budget. Strong signal                   |
| Between target and **BE**       | Close. Small improvements could make it profitable             |
| Above BE, but within 1.5 × BE   | Not profitable yet. Look for the weak step below               |
| More than 1.5 × BE, or no sales | Not working. The weak step tells you whether to change or stop |

## Step 2: find the weak step

Read the funnel from top to bottom. These are **rough reference ranges** used in this course for small tests of low-cost products, not platform benchmarks; your own results will vary.

| Step                  | Calculate                         | Rough reference for this course | If it's weak, look at…                                                                       |
| --------------------- | --------------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------- |
| People stop and click | Link CTR                          | About 1% or more                | The video, especially the first 2 seconds (see "Hooks and short scripts that sell honestly") |
| Page loads            | Landing page views ÷ link clicks  | Most clicks become page views   | Page speed, heavy apps, big images                                                           |
| Visitors want it      | Adds to cart ÷ landing page views | A few percent or more           | Price, photos, product page copy, delivery time                                              |
| Buyers finish         | Purchases ÷ adds to cart          | Roughly a third or more         | Shipping cost surprise, trust, payment options, checkout errors                              |

## Common patterns

- **Low CTR, everything else fine:** your video doesn't stop people. New hooks, same product.
- **Good CTR, few adds to cart:** people are curious but the page doesn't convince them. Check price, photos and delivery time against competitors.
- **Many adds to cart, few purchases:** something at checkout puts them off. Test the checkout on your phone; check the shipping line and total.
- **Everything weak:** the product or the offer may not be right for this audience. That's a valid result.

::: callout warning
Small numbers are noisy. With 2 purchases, one more or one less changes your cost per purchase a lot. Base decisions on the **whole test**, and treat early numbers as hints.
:::

::: callout tip
Shopify's **Analytics → Reports** has a sessions and conversion report that shows the same funnel from your store's side (sessions, added to cart, reached checkout, purchased). Compare it with your ad tool.
:::

## Do it in your sheet

::: step 1. Add a "Read" tab

1. Add a tab named **Read** to your profit sheet.
2. In column A type: Total spend, Shopify orders, Real cost per purchase, Break-even, Target, Link CTR, Page view rate, Add-to-cart rate, Checkout completion.
3. In B1 and B2 type `='Test tracker'!B2` and `='Test tracker'!F2`. In B3 type `=IF(B2=0,"no sales",B1/B2)`. In B4 and B5 copy your BE and target.

**You know it worked when** B3 shows the same cost per purchase as your tracker's total row.
:::

::: step 2. Fill in the funnel
From your ad tool, for the last three days or the whole test, copy: impressions, link clicks, landing page views, adds to cart, checkouts and purchases. Then calculate: CTR = clicks ÷ impressions, page view rate = landing page views ÷ clicks, add-to-cart rate = adds ÷ page views, checkout completion = purchases ÷ adds.

**You know it worked when** the four rates are in B6 to B9, and you can compare each with the reference table above.
:::

::: step 3. Name the weak step
Find the lowest rate compared with the reference. Write one sentence: "My weakest step is … because … is … and it should be about …". Then pick the matching pattern in the list above.

**You know it worked when** you can say in one sentence what to fix, and where.
:::

## If something goes wrong

- **You have fewer than 100 clicks.** The rates are noise. Keep running to your stop rules before you decide.
- **Ad tool and Shopify purchases differ a lot.** Use Shopify orders for the money and the ad tool's counts only to compare ads. Check that tracking still fires.
- **Every step looks weak.** That is a valid result. Go to the decision lesson.

::: assignment note Your numbers read
After at least 3 days, write: total spend, Shopify orders, real cost per purchase, your BE and target, which row of the money table you're in, and the weakest step of your funnel with the number that shows it.
:::
