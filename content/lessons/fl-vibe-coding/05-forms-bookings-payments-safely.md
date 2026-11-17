---
slug: forms-bookings-payments-safely
title: Forms, bookings and payments without leaking secrets
summary: How to add contact forms, booking and payments using trusted services instead of custom code, how secret keys work, and the privacy basics for personal data.
outcome: Your practice site has a working form or booking link using a trusted service, with no secrets in the website code.
estMinutes: 40
difficulty: medium
estCostText: Free plans usually enough
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Supabase docs (checked 2026-11-07): enable RLS on every table in an exposed schema; never use a secret key in the browser; secret key bypasses RLS. GDPR points are general information. Reviewed 2026-11-07.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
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
For forms and payments.

**You know it worked when** chosen.
:::

::: step 2. Keep secrets safe
Never in front-end code.

**You know it worked when** confirmed.
:::

::: step 3. Test
With test data.

**You know it worked when** works.
:::

## If something goes wrong

- **Key exposed:** rotate it.
- **Payments:** use the provider test mode.
- **Privacy basics apply.**

::: checklist Features safely added

- Form, booking or payment uses a trusted service
- No secret keys in the website code
- Privacy note near the form
- Form tested, including wrong inputs
  :::

::: assignment note Add one feature
Add a contact form or booking link to your practice site using a trusted service. Write down which service, where any key is stored, and where the messages go.
:::
