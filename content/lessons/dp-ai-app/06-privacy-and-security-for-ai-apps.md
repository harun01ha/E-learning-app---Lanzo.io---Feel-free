---
slug: privacy-and-security-for-ai-apps
title: "Privacy and security: keys, user data and health data"
summary: AI-built apps have exposed users' data when database access rules were missing. Check your app's security before real people sign up, collect as little data as possible, and take extra care with health data.
outcome: Your app has access rules on its data, no exposed secret keys, a privacy notice and only the data it needs.
estMinutes: 35
difficulty: hard
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "CVE-2025-48757 (published 30 May 2025): insufficient row-level security in apps generated with Lovable let attackers read or write tables; Lovable disputes the description. Supabase docs: tables exposed to the browser need Row Level Security. GDPR: health data is a special category (Article 9). General information, not legal advice. Reviewed 2026-11-07.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - label: "CVE-2025-48757 record (Intruder CVE monitor)"
    url: https://cvemon.intruder.io/cves/CVE-2025-48757
    note: Database security flaw in AI-generated apps (May 2025)
  - label: Supabase Docs, Row Level Security
    url: https://supabase.com/docs/guides/database/postgres/row-level-security
    note: Why every exposed table needs access rules
  - label: European Commission, data protection rules for business
    url: https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations_en
    note: GDPR basics
---

::: why
Your buyers trust you with their emails, passwords and personal details. In 2025, a security flaw was recorded in apps built with a popular AI builder: missing database rules let outsiders read or change data. You're responsible for your users' data, even if an AI wrote the code.
:::

## The four checks before real users

**1. Can one user see another user's data?**
Create two test accounts. Log in as user A and try to open user B's records (change an ID in the web address, if there is one). You should be blocked. Ask the builder: _"Make sure every table has access rules so users can only read and change their own data."_ If your builder uses Supabase, this means Row Level Security on every table.

**2. Are secret keys hidden?**
Ask the builder: _"List every API key this app uses and confirm none are visible in the browser."_ Payment and AI keys must stay on the server side.

**3. Is the admin area protected?**
Only your account should reach admin pages. Test while logged out and as a normal user.

**4. Are AI features limited?**
Limit how many AI requests each user can make per day, so one user (or a bot) can't run up your bill.

## Collect less

- Ask only what the main task needs.
- Make sensitive questions optional.
- Let users delete their account and data.

## Health data

Weight, medical conditions, pregnancy and similar details are **special category data** under the GDPR, with stricter rules. If your app idea needs them:

- consider a version that doesn't (for example, meal plans by preference, not by medical condition)
- if you must collect them, get advice before launch
- never present the app as medical advice

## Your privacy notice

Before launch, publish a privacy notice that says what you collect, why, which services store it (builder, payment provider, AI provider) and how users can delete it.

::: callout warning
If you find a security problem after launch, fix it straight away, check whether data was exposed, and get advice on whether you must tell users or authorities.
:::

## Do it, step by step

::: step 1. Run the four checks
Go through the list.

**You know it worked when** four ticks.
:::

::: step 2. Reduce data
Remove fields you do not need.

**You know it worked when** fewer fields.
:::

::: step 3. Write a privacy notice
Short and honest.

**You know it worked when** it is on your site.
:::

## If something goes wrong

- **Key in the page code:** move it to a server setting and replace the key.
- **Health data:** get professional advice.
- **Not legal advice.**

::: checklist Before you continue

- Users can't see each other's data (tested)
- No secret keys are visible in the browser
- I collect only what's needed and have a privacy notice
  :::

::: assignment note Security test
Run the four checks with two test accounts and write the result of each. Fix anything that fails before inviting testers.
:::

This lesson is general information, not legal advice.
