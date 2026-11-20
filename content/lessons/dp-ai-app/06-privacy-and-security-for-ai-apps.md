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
verifyNotes: "CVE-2025-48757 (published 30 May 2025): insufficient row-level security in apps generated with Lovable let attackers read or write tables; Lovable disputes the description. Supabase docs: tables exposed to the browser need Row Level Security. GDPR: health data is a special category (Article 9). General information, not legal advice. Reviewed 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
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

::: step 1. Test data access with two accounts

1. Create user A and user B with made-up emails and add a few records to each.
2. Log in as A, open one of A's records and note the web address; change the ID in the address to one of B's.
3. If you can see B's data, ask the builder: "Make sure every table has access rules so users can only read and change their own data." Then test again.

**You know it worked when** user A can't see or change any of user B's records.
:::

::: step 2. Check keys and the admin area

1. Ask the builder: "List every API key this app uses and confirm none are visible in the browser."
2. Open your published app logged out and try your admin page address; then try it as a normal user.
3. Both tries should be blocked; fix and retest if not.

**You know it worked when** no secret keys are visible and only you can reach admin.
:::

::: step 3. Limit AI use and collect less

1. Set a limit on AI features, for example 5 suggestions per user per day.
2. Go through your data list and remove or make optional anything the main task doesn't need.
3. Add a "delete my account" option in account settings and test it deletes the test user's data.

**You know it worked when** AI use is limited and a test account can be fully deleted.
:::

::: step 4. Publish a privacy notice

1. Write what you collect, why, which services store it (builder, Stripe, AI provider) and how to delete it.
2. Add it as a page in your app and link it from the sign-up screen and footer.
3. If you collect any health data, get advice before launch.

**You know it worked when** a privacy notice is live and linked from sign-up.
:::

## If something goes wrong

- **User A can see user B's data:** don't invite anyone until this is fixed and retested.
- **A key shows in the browser:** remove it, create a new key in that service, and store it through the builder's secrets setting.
- **Unsure what the builder changed:** ask it to explain the access rules in plain language.
- **Problem found after launch:** fix it, check what was exposed and get advice on telling users; this is not legal advice.

::: checklist Before you continue

- Users can't see each other's data (tested)
- No secret keys are visible in the browser
- I collect only what's needed and have a privacy notice
  :::

::: assignment note Security test
Run the four checks with two test accounts and write the result of each. Fix anything that fails before inviting testers.
:::

This lesson is general information, not legal advice.
