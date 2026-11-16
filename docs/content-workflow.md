# Content workflow

1. Founder collects guides, courses, transcripts and screenshots per route, with
   one note per file: topic, source, free or paid, rough date.
2. Claude writes a source summary: coverage, agreements, contradictions,
   outdated parts, gaps.
3. Claude drafts the route outline (phases, modules, lessons, milestones); the
   founder approves it.
4. Claude writes lessons in batches of about five using the lesson template,
   with sources and **[verify]** flags on unchecked facts.
5. Founder checks flagged facts and tries the steps; Claude fixes.
6. Lessons are written as files in `content/` (format in `content/README.md`),
   merged through a pull request, then loaded into the CMS from the **Import
   lessons** card on the admin dashboard: **Import drafts** to preview, or
   **Import and publish** to put every route, phase and lesson the outlines
   use live in the app at once.
7. Each lesson has a review date; user reports of outdated steps go to the
   admin freshness queue.

## Legal rules

- Paid courses and private guides are research only: original wording and
  structure, never quoted at length or republished.
- Free public sources are cited and linked; videos only through official embeds.
- Every image records its source and rights.
- No income claims.
- A lawyer reviews this process before launch.
