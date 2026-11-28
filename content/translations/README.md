# Lesson translations

English is the master copy. Each translation is a copy of an English file
in the same place under `content/translations/<language>/`:

```
content/lessons/dp-idea/02-your-three-lists.md                  English
content/translations/es/lessons/dp-idea/02-your-three-lists.md  Spanish
content/translations/fr/lessons/dp-idea/02-your-three-lists.md  French
content/translations/de/lessons/dp-idea/02-your-three-lists.md  German
content/translations/es/routes/amazon-fba/outline.yaml          route, phase and module names
content/translations/es/shared/start-here.yaml                  shared phases
content/translations/es/packs/starter-amazon-fba.yaml           reward packs
```

**Import and publish** loads each translation into its language. A lesson
with no translation (or a broken one) shows in English, so nothing breaks
while translations are under way. When an English lesson changes, change its translations in the same pull
request.

`npm test` checks every translation against its English file: the same
blocks in the same order, the same screenshots, links and right answers.

## What to translate

- Front matter: `title`, `summary`, `outcome`, `estCostText` only. Keep
  `slug` exactly as in English. Leave every other key out (minutes, tier,
  sources and dates come from the English file).
- All text in the body: paragraphs, headings, lists, tables, step titles
  (`::: step <title>`), callouts, checklist titles and items, assignment
  titles and instructions, quick checks (question, answers, feedback, hint),
  image captions, and the "why" text under a `::: resource` link.

## What stays exactly as it is

- The `:::` lines and their keywords: `why`, `step`, `image`, `callout tip`,
  `resource`, `checklist`, `assignment note|link|none`, `check`.
- File names, `[screenshot ...]` tags, URLs, `slug`.
- In checklists the marker `(optional)`; in quick checks `- [x]`, `- [ ]`,
  the `::` between an answer and its feedback, and `Hint:` at the start of
  the hint line.
- `[verify]` and other square-bracket review tags.
- Money and numbers: keep `$` prices as they are (the platforms charge in
  dollars). Keep US and EU examples; don't add other countries.
- Brand and product names (Shopify, Amazon Seller Central, Canva, Etsy...).
- Never add or remove blocks, steps, list items or answers. No `::: tool`.

## Buttons and menus on other websites

Learners may use a platform in English or in their own language. Write the
English label in bold, then the translation in brackets the first time it
appears in a lesson, for example **Add product** (Añadir producto). After
that the bold English label alone is fine. If you are sure the platform
uses one name in every language (like **Etsy**), just keep it.

## Voice

Plain, warm and short, like the English: a friend who has done it before.
Simple words a beginner understands (about A2 to B1 level). No income
promises.

- **Spanish (es):** neutral Spanish for Spain and the Americas, `tú`, no
  `vosotros`, no slang from one country.
- **French (fr):** France French, `tu`.
- **German (de):** Germany German, `du`, gender-neutral where easy.

Videos linked with `::: resource` are in English: end their "why" text with
"(video en inglés)", "(vidéo en anglais)" or "(Video auf Englisch)".

## Outlines and packs

Copy the English `outline.yaml` (or shared phase, or pack file) and
translate only the words people read: route `name`, `summary`, `intro`
titles and texts, the track `name`, phase `title`, `outcome` and milestone
`title` and `description`, module `title` and `outcome`; for packs `title`,
`summary` and each item's `title` and `description`. Keep every `slug`,
`ref`, `lessons` list, `accessTier`, `file` and `kind`. Leave out
`resources` and `tools`.

## Spreadsheet formulas

Keep formulas as they are (Google Sheets understands the English names in
every language). If a formula counts or compares a word the learner types,
like `"Yes"`, use the translated word in both the table and the formula.
The first time a lesson shows a formula, add one short sentence: if the
sheet uses a comma for decimals, type `;` instead of `,` between the parts.

German quotes in front matter: inside a double-quoted YAML value, never close
a quote with a plain `"`. Use „…“ (the closing mark is the curly “).

French: "ghostwriter" is "prête-plume" (never "nègre littéraire", which is offensive).
