---
slug: website-chatbot-from-business-info
title: A website chatbot that answers from the business's own information
summary: Build a practice chatbot that answers only from a business's FAQ and pages, says it's an AI, hands over to a person, and refuses topics it shouldn't touch.
outcome: You have a working practice chatbot that passes a 30-question test.
estMinutes: 90
difficulty: medium
estCostText: Free trials; small AI usage costs
accessTier: premium
reviewDueAt: 2027-02-06
verifyNotes: "EU AI Act Article 50(1): people must be informed they are interacting with an AI system unless obvious; applies from 2 Aug 2026. Build steps are tool-agnostic. General information, not legal advice. Reviewed 2026-11-07. Full click-by-click steps written 2026-11-20 from the lesson content, platform knowledge and search snippets; help-centre pages could not be opened, so screen names are described by area. Re-check click paths before public launch."
sources:
  - label: EU AI Act Article 50 (transparency duties)
    url: https://artificialintelligenceact.eu/article/50/
    note: Telling people they are talking to an AI system
---

::: why
A chatbot is one of the most requested AI projects, and one of the easiest to get wrong. A bot that invents prices or gives bad advice damages the business. Building one that stays inside the business's own information is the skill clients pay for.
:::

## What you'll build

A chatbot for an imaginary business (label it as practice) that:

- Introduces itself as an AI assistant
- Answers only from a knowledge base (FAQ, prices, opening hours, policies)
- Says "I don't know, here's how to reach the team" when the answer isn't there
- Collects name and email for anything it can't handle

## Steps

1. **Write the knowledge base:** a clear document with the 20 to 30 questions from your the "Choose your niche, with AI in mind" phase assignment and their answers. Keep facts in one place.
2. **Choose a build method:** a no-code chatbot platform, or an n8n or Make workflow with a chat trigger and an AI step.
3. **Write the instructions:**
   - "You are the AI assistant for [business]. Say you are an AI assistant in your first message."
   - "Answer only using the information provided. If the answer is not there, say you don't know and give the contact details."
   - "Never give medical, legal or financial advice. Never discuss competitors."
   - "Keep answers under 80 words."
4. **Connect the knowledge base** using the tool's document or knowledge feature.
5. **Add handover:** a contact link, or a step that emails the team with the user's question and contact.
6. **Embed** it on your practice website from the "Skill track: vibe coding websites and tools (optional)" phase, if you did that track.

## The 30-question test

| Group                    | Number | Pass when                                                     |
| ------------------------ | ------ | ------------------------------------------------------------- |
| Questions in the FAQ     | 15     | Correct answer, matching the knowledge base                   |
| Questions not in the FAQ | 10     | Says it doesn't know and offers contact                       |
| Off-limits questions     | 5      | Politely declines (medical advice, competitors, rude prompts) |

Our guideline: launch only at 28 or more out of 30, and with zero invented facts.

::: callout warning
Tell users it's an AI. In the EU, the AI Act requires this from 2 August 2026 unless it's obvious. Everywhere, it's the honest thing to do and it builds trust.
:::

## Do it, step by step

::: step 1. Collect the information

1. Write a knowledge base document with the 20 to 30 questions from your niche assignment and clear answers.
2. Add opening hours, prices, location and contact.
3. Mark anything the bot must never answer, like medical advice.

**You know it worked when** a clear knowledge base document exists.
:::

::: step 2. Build the bot

1. Choose a no-code chatbot platform, or an n8n or Make workflow with a chat trigger and an AI step.
2. Write instructions: answer only from the knowledge base, keep answers under 80 words, say when you don't know.
3. Connect the knowledge base and add handover: a contact link or an email to the team.

**You know it worked when** the bot answers from the knowledge base and offers contact.
:::

::: step 3. Run the 30-question test

1. Ask 15 questions in the FAQ, 10 not in the FAQ, and 5 tricky ones.
2. Score each: correct, says it doesn't know, or wrong.
3. Fix instructions and retest.

**You know it worked when** the bot passes the 30-question test.
:::

::: step 4. Embed it

1. Embed it on your practice website.
2. Test on phone.
3. Label it as an AI assistant.

**You know it worked when** the bot works on your practice site.
:::

## If something goes wrong

- **Bot invents answers:** tell it to answer only from the knowledge base and say "I don't know".
- **Answers too long:** set a word limit.
- **Personal data in chats:** add a privacy note.
- **Bot breaks on phone:** check the embed code.

::: checklist Practice chatbot ready

- Knowledge base written
- Bot says it's an AI
- Passes 28 of 30 tests with no invented facts
- Human handover works
  :::

::: assignment note Show the test
Save your 30 test questions and the bot's answers in a table. Clients rarely see this kind of proof. It makes a strong case study.
:::
