---
slug: test-before-handover
title: "Test before you hand over: mobile, speed, links, privacy"
summary: A full pre-handover test of a website, using free tools to check speed, mobile layout, broken links, basic accessibility and that nothing private is exposed.
outcome: You have a reusable test checklist and your practice site passes it.
estMinutes: 30
difficulty: medium
estCostText: Free
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "Test list is our guidance. PageSpeed Insights is Google's free speed test. Reviewed 2026-11-07.  Steps and checks added 2026-11-17; platform, printer and tool screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources: []
---

::: why
AI-built sites often look perfect in the builder and break on a real phone or an old browser. Clients find these bugs in front of their own customers. Testing is what makes you a professional rather than someone who presses "generate".
:::

## The test checklist

### Looks and works

- Every page on a small phone, a large phone, a tablet and a laptop
- At least two browsers (for example Chrome and Safari)
- Every button and link clicks through to the right place
- Menu opens and closes on mobile
- Forms send, and show a thank-you message

### Speed

- Run each main page through **PageSpeed Insights** (Google's free tool at pagespeed.web.dev). Pay most attention to the mobile result.
- Fix the usual problems: huge images (compress them), too many animations, big videos autoplaying.

### Basic accessibility (good practice for everyone)

- Text readable: large enough and with strong contrast against the background
- Every image has a short text description (alt text)
- The site can be used with the keyboard alone (Tab key moves through links and buttons)
- Buttons say what they do ("Book a first visit", not "Click here")

### Privacy and security

- No secret keys visible in the page code (open the page, right-click, "View source", search for "key" and "secret")
- Forms only send data to the client
- No test data, test pages or your personal details left visible
- If there's a database, a stranger can't read data they shouldn't (amber/red projects only)

### Content

- Spelling and grammar checked
- All facts (prices, hours, addresses) approved by the client
- No placeholder text like "Lorem ipsum"

::: callout tip
Ask the AI to help test too: "Act as a strict tester. List 20 things that could break or confuse a visitor on this page." Then check each one yourself.
:::

::: callout mistake
Only testing on your own laptop. Most small business website visitors are on phones.
:::

## Do it, step by step

::: step 1. Test on mobile
Phone.

**You know it worked when** fine.
:::

::: step 2. Test speed and links
Tools.

**You know it worked when** pass.
:::

::: step 3. Test privacy
Cookie and policy.

**You know it worked when** done.
:::

## If something goes wrong

- **Slow:** compress images.
- **Broken links:** fix.
- **Retest after edits.**

::: checklist Practice site passes

- Works on four screen sizes and two browsers
- Mobile speed checked and big issues fixed
- Accessibility basics done
- No secrets or test data visible
  :::

::: assignment note Save your checklist
Copy this checklist into your own template. Run it on your practice site and note anything you fixed. You'll run it on every client project.
:::
