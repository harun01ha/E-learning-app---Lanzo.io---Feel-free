---
slug: forms-bookings-payments-safely
title: Forms, bookings and payments without leaking secrets
summary: How to add contact forms, booking and payments using trusted services instead of custom code, how secret keys work, and the privacy basics for personal data.
outcome: Your practice site has a working form or booking link using a trusted service, with no secrets in the website code.
estMinutes: 60
difficulty: medium
estCostText: Free plans usually enough
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Supabase docs (checked 2026-11-07): enable RLS on every table in an exposed schema; never use a secret key in the browser; secret key bypasses RLS. GDPR points are general information. Reviewed 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - label: Supabase Docs, Row Level Security
    url: https://supabase.com/docs/guides/database/postgres/row-level-security
    note: Why every exposed table needs access rules, and why secret keys stay server-side
---

::: why
Forms, bookings and payments are what turn a website into a business tool, and also where most data leaks happen. Using trusted services, and knowing which keys must stay secret, lets you add these features safely as a beginner.
:::

## Use trusted services first

| Feature      | Safe beginner approach                                                                                                        |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Contact form | The website builder's built-in form, or a trusted form service that emails the owner                                          |
| Bookings     | Link or embed the client's existing booking system (calendar booking pages, clinic software)                                  |
| Payments     | Payment links or checkout pages from the payment provider (Stripe, PayPal, Shopify) instead of handling card details yourself |
| Newsletter   | Embed the sign-up form from the client's email marketing tool                                                                 |

These companies handle security and compliance as their main job. Your job is to connect them correctly.

## Secret keys in plain words

Many services give you **keys** (long codes) to connect them.

- **Public keys** are designed to be in website code. They're safe only if the service's access rules are set correctly.
- **Secret keys** give full access. **They must never be in website code that visitors download.** Supabase's documentation, for example, says never to use its secret key in the browser because it bypasses all access rules.

If an AI builder asks you to paste a secret key, check where it puts it. It should go into the tool's secure settings for server-side use (often called "environment variables" or "secrets"), never into a page's code.

::: callout warning
If your project stores data in a database, every table that the website can reach needs access rules. Supabase calls them Row Level Security and says to enable it on every table in an exposed schema. Without rules, strangers may read or change the data. This is why we treat custom databases as amber or red for beginners.
:::

## Privacy basics (general information)

When a form collects names, emails or phone numbers:

- Collect only what's needed.
- Add a short note near the form saying what happens to the data, linking to the client's privacy policy.
- In the EU, the GDPR applies. The client is responsible for its privacy policy; you make sure the form matches it.
- Test that form messages go only to the client's email or tool, not to yours.

## Test it

1. Submit the form with your own details. Did the owner's inbox get it?
2. Try submitting empty, with a wrong email format, and with a very long message.
3. Click the booking and payment links on a phone.
4. Ask the AI: "List every key or password in this project and where it is stored." Check any it finds.

## Do it, step by step

::: step 1. Pick trusted services

1. Use trusted services for forms, bookings and payments, for example a form service, a booking tool and Stripe Payment Links.
2. Avoid building your own login or payment code.
3. List them in your build plan.

**You know it worked when** trusted services are chosen.
:::

::: step 2. Keep secrets safe

1. Public keys can be in website code only if access rules are set correctly.
2. Secret keys must never be in website code visitors download.
3. Store secrets in the tool's secret settings.

**You know it worked when** no secret key is in the website code.
:::

::: step 3. Add privacy basics

1. Add a privacy note on forms.
2. Collect only what you need.
3. Check EU visitors are covered (GDPR).

**You know it worked when** forms have a privacy note.
:::

::: step 4. Test

1. Submit with your details and check the inbox.
2. Try empty, wrong email and long messages.
3. Ask the AI to list every key and where it's stored, and check.

**You know it worked when** all tests pass.
:::

## If something goes wrong

- **Form doesn't send:** check the service settings.
- **Secret key found in code:** remove it and rotate the key.
- **Booking link broken on phone:** test the embed.
- **Payment test fails:** use test mode.

::: checklist Features safely added

- Form, booking or payment uses a trusted service
- No secret keys in the website code
- Privacy note near the form
- Form tested, including wrong inputs
  :::

::: assignment note Add one feature
Add a contact form or booking link to your practice site using a trusted service. Write down which service, where any key is stored, and where the messages go.
:::
