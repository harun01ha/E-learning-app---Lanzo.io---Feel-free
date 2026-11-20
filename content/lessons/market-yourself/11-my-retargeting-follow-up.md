---
slug: my-retargeting-follow-up
title: Retargeting and follow-up
summary: "Remind people who visited your page or started a conversation, with retargeting ads and a simple follow-up sequence."
outcome: "You have a retargeting audience and a 3-step follow-up for leads who don't book."
estMinutes: 45
difficulty: medium
estCostText: Small budget, e.g. $5 a day
accessTier: premium
reviewDueAt: 2027-02-14
verifyNotes: "Retargeting needs a pixel and, in the EU, cookie consent before tracking. Written 2026-11-14. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - {
      label: "EU ePrivacy Directive 2002/58/EC",
      url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32002L0058",
      note: Cookie consent,
    }
  - {
      label: "Meta: Advertising Standards",
      url: "https://transparency.meta.com/policies/ad-standards/",
      note: Ad rules,
    }
---

::: why
Most people don't book on the first visit. They're busy, comparing, or need to ask a boss. A gentle reminder through ads and a short follow-up brings many of them back.
:::

## Before you start

- **Your landing page** and a Meta Pixel installed on it.
- **A cookie banner** if you serve EU visitors.
- **Your email tool.**

## Two kinds of follow-up

| Who                                    | How                                       |
| -------------------------------------- | ----------------------------------------- |
| Visited your page, didn't book         | Retargeting ads: case study, client quote |
| Left details or had a call, didn't buy | 3 emails over 2 weeks                     |

## The 3-step email follow-up

1. **Day 2:** "Here's a short case study similar to your project."
2. **Day 6:** "Any questions I can answer?"
3. **Day 14:** "I have space starting [date]. Shall I hold it for you?"

## Do it, step by step

::: step 1. Install the pixel with consent

1. In Meta **Events Manager** click **Connect data sources**, **Web**, name the pixel and copy the code or use the partner integration for your site builder.
2. Make sure your cookie banner blocks the pixel until the visitor accepts (required in the EU).
3. Test with **Test events**: visit your site, accept cookies, and check that PageView appears.

**You know it worked when** Events Manager shows PageView from your test visit.
:::

::: step 2. Create the visitor audience

1. In **Ads Manager**, **Audiences**, click **Create audience**, **Custom audience**, **Website**.
2. Choose 'All website visitors', 30 days, name it 'Site visitors 30d'.
3. The audience needs about 100 people to run; wait if it is smaller.

**You know it worked when** the audience exists and shows a size estimate.
:::

::: step 3. Run one proof ad

1. Create a campaign with objective **Traffic** or **Leads**, audience 'Site visitors 30d', budget $3 per day for 7 days.
2. Ad: a client result (before and after, short testimonial with permission) and one call to action: 'Book a free 15-minute call'.

**You know it worked when** the ad is active and spending a small daily amount.
:::

::: step 4. Write the 3 follow-up emails

1. Day 2: thank you and one useful tip about their problem.
2. Day 6: a short case study with a number. Example: 'Cafe Luna got 22% more online orders after the new menu page.'
3. Day 14: a simple question: 'Do you still want help with this? Reply yes and I will send two times for a call.'
4. Save them as templates in your email tool or Gmail (**Settings**, **Advanced**, **Templates**).

**You know it worked when** three templates are saved and each is under 120 words.
:::

::: step 5. Put the follow-up in your routine

1. In your lead tracker add columns 'Email 1 sent', 'Email 2 sent', 'Email 3 sent' with dates.
2. Each morning, filter leads whose next email is due today and send it.

**You know it worked when** every open lead has a next follow-up date.
:::

## If something goes wrong

- **Pixel shows no events:** the cookie banner is blocking it forever or the code is on the wrong page. Retest after accepting cookies.
- **Audience too small:** keep the ad off; send more traffic first with organic posts.
- **Follow-ups feel pushy:** each email must give something useful; stop after email 3.
- **Ad rejected:** remove claims about the reader's personal traits (for example 'Are you broke?').

::: checklist Follow-up

- Pixel and consent set
- Visitor audience created
- Proof ad running
- Email templates saved
  :::

::: assignment note My follow-up
Paste your 3 emails.
:::
