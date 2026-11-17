---
slug: vibe-coding-as-a-service
title: "Vibe coding: building websites and tools with AI for clients"
summary: What vibe coding is, the two kinds of tools (AI app builders and AI code editors), what clients pay for, and the security and maintenance limits you must respect.
outcome: You know what you could sell with vibe coding, which tools fit which job, and where the risks are.
estMinutes: 25
difficulty: medium
estCostText: Free plans to about $25 a month per tool
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "Tools named as examples; features and prices change monthly, so check each site. CVE-2025-48757 (published 30 May 2025): insufficient row-level security in sites generated with Lovable let attackers read or write database tables; Lovable disputes the description and says customers are responsible for their app's data. Fiverr search data June 2026. Reviewed 2026-11-07."
sources:
  - label: "CVE-2025-48757 record (Intruder CVE monitor)"
    url: https://cvemon.intruder.io/cves/CVE-2025-48757
    note: Database security flaw in AI-generated apps (May 2025)
  - label: "Fiverr Business Trends Index 2026 (press release, June 2026)"
    url: https://finviz.com/news/360535/businesses-race-to-hire-claude-code-specialists-as-demand-surges-938
    note: Vibe coding and Claude Code search growth
---

::: why
Vibe coding lets people without years of coding build real websites and tools by describing them to AI. That opens a new freelance service. It also creates new problems: apps that look finished but leak data or break. Knowing both sides makes you the freelancer clients trust.
:::

## What "vibe coding" means

**Vibe coding** means building software by describing what you want in plain language and letting AI write the code, then testing and correcting it in conversation. The term became popular in 2025.

## The two kinds of tools

| Kind                       | What it is                                                             | Examples (check current plans)      | Good for                                                |
| -------------------------- | ---------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------- |
| AI app builders            | A website where you chat, see the result live and publish in one place | Lovable, Bolt, Replit, v0 by Vercel | Landing pages, simple sites, prototypes, small tools    |
| AI code editors and agents | A code editor or terminal tool where AI writes and changes code files  | Cursor, Claude Code, GitHub Copilot | Bigger projects, custom work, fixing apps, more control |

Beginners usually start with app builders. As projects grow, many move to code editors, which need more technical understanding.

## What clients pay for

- **Websites for small businesses:** fast, modern, mobile-friendly, with contact or booking forms.
- **Landing pages** for a product launch or ad campaign.
- **Prototypes (MVPs):** a clickable first version of a startup idea to show investors or test with users.
- **Internal tools:** a simple dashboard, a quote calculator, a stock tracker.
- **Rescue work:** fixing an app someone vibe-coded that now breaks. This needs real coding knowledge.

Fiverr reported in June 2026 that searches for "vibe coding" rose 61% and for "Claude Code" specialists 938% over six months. A consultant quoted there made the key point: anyone can spin up a prototype now, but making it reliable takes expertise.

## The limits you must respect

::: callout warning
**Security is real.** In 2025, a security flaw (CVE-2025-48757) showed that many sites built with one AI builder had databases that strangers could read or change, because access rules were missing. The tool maker said each customer is responsible for their app's data. If you build it for a client, that responsibility is in practice yours.
:::

Our rules for beginners:

1. **Start with sites that store little or no personal data** (information sites, landing pages with a form that sends an email).
2. **Don't build logins, payments or databases of customer data** until you understand how access rules and secrets work (the "Skill track: vibe coding websites and tools (optional)" phase covers the basics).
3. **Never put secret keys in the website code** that visitors' browsers download.
4. **Test on a phone, test every form, and test what a stranger can see.**
5. **Say what you can't do.** For complex apps, partner with or refer to an experienced developer.

## Maintenance

Websites need updates, backups, domain renewals and fixes. Agree in writing who looks after the site after delivery. A monthly care plan is a good repeat service (the "Run it like a real business" phase).

::: callout tip
The "Skill track: vibe coding websites and tools (optional)" phase is an optional step-by-step track: you build a practice small-business website with an AI builder and hand it over properly. Do it if this niche scores high for you.
:::

::: check You built a client's app with an AI builder. Who is responsible for its data being safe?

- [ ] The AI tool maker :: In the 2025 case, the tool maker said each customer is responsible for their app's data.
- [x] In practice, you, the person who built it :: Right. That's why security checks are part of the job.
- [ ] Nobody, it's a prototype :: Real users' data is real, even in a first version.
      :::

::: check Which is "vibe coding"?

- [x] Describing what you want in plain language and letting AI write the code, then testing it :: Right. The term became popular in 2025.
- [ ] Copying a website template without changes :: That's using a template, not vibe coding.
      :::

::: checklist Before you continue

- I can explain vibe coding in one sentence
- I know the difference between app builders and code editors
- I know the security rules for beginners
- I know maintenance must be agreed in writing
  :::

::: assignment note Try one builder for 30 minutes
Open the free plan of one AI app builder. Ask it to build a one-page website for an imaginary bakery with opening hours and a contact form. Note what worked, what looked wrong, and what you'd need to check before a real client saw it.
:::
