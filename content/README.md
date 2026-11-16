# Course content

Lesson drafts written as files. In the admin, the **Import lessons** card on the
dashboard (or `npm run content:import` locally) loads them into the CMS.
**Import drafts** saves them as drafts and never changes published lessons.
**Import and publish** (`npm run content:import -- --publish`) also publishes
every route, phase, module and lesson that a route outline uses, so the app
shows them; lesson files no route uses stay drafts. Nothing is ever deleted,
and running it again updates the same documents.

```
content/
  shared/<name>.yaml           phases shared by many routes (Start here, track foundations)
  routes/<route>/outline.yaml  route, roadmap, phases, modules, lesson order, resources, tools
  lessons/<any folders>/<file>.md   one lesson per file
```

## Outline (`outline.yaml`)

```yaml
route:
  slug: shopify-dropshipping
  name: Shopify dropshipping
  track: { slug: e-commerce, name: E-commerce }
roadmap:
  title: Shopify dropshipping
phases:
  - ref: start-here # a phase defined in content/shared
  - slug: dropshipping-build-store
    title: Build your store
    accessTier: premium
    milestone: { title: My store can take a real order }
    modules:
      - slug: store-setup
        title: Store setup
        lessons: [create-shopify-account] # lesson slugs, in order
resources:
  - { title: Video title, url: "https://...", kind: video, publisher: Channel }
tools:
  - {
      name: Shopify,
      url: "https://www.shopify.com",
      costText: "From ... [verify]",
    }
```

## Lesson (`.md`)

```markdown
---
slug: create-shopify-account
title: Create your Shopify account
summary: One sentence.
outcome: What the learner has at the end.
estMinutes: 20
difficulty: easy # easy | medium | hard
estCostText: Free trial, then a paid plan [verify]
accessTier: premium # free | premium
reviewDueAt: 2027-04-01
verifyNotes: Trial length and plan prices.
sources:
  - { label: Source name, url: "https://...", note: What we took from it }
---

::: why
Why this lesson matters (one short paragraph).
:::

Plain Markdown becomes a text block.

::: step Go to shopify.com [screenshot 5-1-a.png]
Step text. `[screenshot]` flags that a screenshot is still needed. Add a file
name (`[screenshot 5-1-a.png]`) and Import drafts attaches the Media file with
that exact name to the step. Don't attach images by hand in the admin: the next
import replaces the lesson draft and they would be lost.
:::

::: image 5-1-b.png
Optional caption. A picture outside a step (for example after a heading, or a
diagram). Import drafts places the Media file with that exact name; if it isn't
in Media yet, the picture is skipped and the import report says so.
:::

::: callout warning
tip, warning or mistake.
:::

::: resource https://... (must be listed under resources in an outline)
Why it's worth watching.
:::

::: tool Shopify (must be listed under tools in an outline)
Optional note.
:::

::: checklist Optional title

- Item
- Another item (optional)
  :::

::: assignment link Title of the task
Instructions. Proof: none, note or link.
:::
```
