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
  - ref: plan-and-ground-rules # a phase defined in content/shared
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

## How deep a lesson goes (standard from 2026-11-17)

The founder's rule: a learner must be able to do the thing with only this
lesson open. Every how-to lesson has:

1. **"Before you open anything"**: what to have ready (accounts, card, phone).
2. **Click-by-click steps**: each `::: step` holds a numbered list of single
   clicks with the exact button name in bold, and ends with
   **You know it worked when** ...
3. **The why behind each choice** in one or two lines (and the sum, if money).
4. **"If something goes wrong"**: the 3 to 5 most common snags and the fix.
5. **A checklist** before the action.
6. **Videos**: one or two `::: resource` YouTube links, only from the
   platform's own channel or a clearly reputable one. Check each link returns
   a title and channel before adding it
   (`https://youtube.com/oembed?url=<video url>&format=json`) and list it
   under `resources` in the route's outline with the channel as `publisher`.

Click paths come from the platform's own help centre, listed under `sources`.
Button names change: where the help centre shows more than one name, give
both. Never invent a menu path.
