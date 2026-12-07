---
slug: ai-chatbots-and-voice-agents
title: AI chatbots and voice agents for small businesses
summary: What chatbots and voice agents do for businesses, the no-code and coded ways to build them, and the legal and quality rules (telling people it's AI, phone call rules, private data).
outcome: You know what a chatbot or voice agent project involves and the rules you must follow before offering one.
estMinutes: 45
difficulty: medium
estCostText: Free trials; running costs depend on usage
accessTier: free
reviewDueAt: 2027-02-06
verifyNotes: "EU AI Act Article 50(1): people must be informed they are interacting with an AI system unless obvious; applies from 2 Aug 2026 (artificialintelligenceact.eu, checked 2026-11-07). FCC Declaratory Ruling (Feb 2024): AI-generated voices in calls count as 'artificial' under the TCPA. Growth: Upwork chatbot development +71% (2025), Fiverr AI voice agents +49% (searches). General information, not legal advice. Reviewed 2026-11-07.  Steps added 2026-11-17; Upwork, Fiverr and LinkedIn screens are from memory and search snippets because help pages could not be opened. Re-check before public launch."
sources:
  - label: EU AI Act Article 50 (transparency duties)
    url: https://artificialintelligenceact.eu/article/50/
    note: Telling people they are talking to an AI system
  - label: "FCC: AI-generated voices in robocalls are covered by the TCPA"
    url: https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal
    note: US rules on AI voices in phone calls
  - label: "Upwork In-Demand Skills 2026 (press release via GlobeNewswire, 4 Feb 2026)"
    url: https://aimagazine.com/globenewswire/3232122
    note: AI chatbot development growth
---

::: why
Businesses get the same questions every day: opening hours, prices, delivery times, bookings. A good chatbot or voice agent answers them at any hour. A bad one gives wrong answers, annoys customers or breaks the law. Clients pay for the good kind.
:::

## What they do

| Type            | Where it lives                 | Typical jobs                                                                           |
| --------------- | ------------------------------ | -------------------------------------------------------------------------------------- |
| Website chatbot | A chat bubble on the website   | Answer questions from the business's own information, collect leads, book appointments |
| Messaging bot   | WhatsApp, Instagram, Messenger | Answer common questions, take simple orders, hand over to a person                     |
| Voice agent     | Phone line                     | Answer calls, take messages, book appointments, route callers                          |

The key idea: the bot answers **from the business's own information** (website pages, FAQs, price lists), not from the AI's general knowledge. That's called giving the AI a **knowledge base**.

::: diagram compare Three kinds of bot
A: Where it lives
B: Typical jobs

- Website chatbot :: A chat bubble on the site | Answers from the business's info, books appointments
- Messaging bot :: WhatsApp, Instagram, Messenger | Common questions, simple orders
- Voice agent :: A phone line | Answers calls, takes messages, books
  :::

## Ways to build them

- **No-code chatbot platforms:** upload documents, set rules, paste a code snippet into the website. Fastest start.
- **Automation tools with AI steps** (Make, n8n): more control, and connect the bot to calendars, CRMs and spreadsheets.
- **Voice agent platforms:** connect a phone number to an AI voice that follows your script and rules.
- **Custom code:** for bigger clients; needs developer skills.

Tools change fast, so compare current options when you start a project, and always check where the tool stores conversations.

## The rules

## Do it, step by step

::: step 1. Pick a local business type
Choose a type of business (dentist, gym, restaurant) and open the website of one real example. Read its FAQ, opening hours and price pages.

**You know it worked when** you opened one real business website and found at least ten facts a customer might ask about.
:::

::: step 2. Write the 20 questions
Write 20 questions customers probably ask, with the answer from the website next to each. If an answer isn't on the website, mark it "ask the client".

**You know it worked when** 20 questions are written, and you know which ones the site can't answer.
:::

::: step 3. Choose what the bot must not do
Write five things the bot must decline (for example medical advice, prices not on the site) and the sentence it should say instead.

**You know it worked when** five declines are written with a polite sentence.
:::

::: step 4. Test a free chatbot builder
Search for a no-code chatbot platform with a free plan. Upload the text of your 20 answers and ask it your 20 questions. Count wrong answers.

**You know it worked when** you have a count of wrong answers out of 20, and you can say what to fix.
:::

::: step 5. Add the AI notice
Write the first message the bot sends, including that it is an AI assistant and how to reach a person.

**You know it worked when** the first message names AI and a way to reach a human.
:::

## If something goes wrong

- **The bot makes up answers.** Add a rule: "If the answer isn't in the documents, say you don't know and offer a person."
- **You can't find a free platform.** Use a trial and cancel before it bills, or write the brief only.
- **You feel pulled to make outbound calling bots.** Don't. We only build inbound ones.

::: callout warning
General information, not legal advice. Check the rules for your client's country.
:::

1. **Tell people it's AI.** Under the EU AI Act (Article 50), people must be told they are talking to an AI system unless it's obvious. This applies from 2 August 2026. Outside the EU it is still the honest thing to do. A simple line works: "Hi, I'm the clinic's AI assistant."
2. **Phone calls in the US:** in February 2024 the FCC ruled that AI-generated voices count as "artificial" voices under the Telephone Consumer Protection Act. Outbound calls with AI voices need the consent that law requires. Our rule: **only build inbound voice agents** (answering calls), never outbound calling to lists.
3. **Private data:** bots collect names, phone numbers and sometimes health or money details. Follow GDPR in the EU: tell users what's collected, keep only what's needed, and choose tools that let the client delete data.
4. **Hand over to a human.** Always give a clear way to reach a person, and never let a bot give medical, legal or financial advice.

## Quality checks before launch

- Ask it 30 real customer questions. Count wrong answers.
- Ask it things it shouldn't answer (competitor prices, medical advice). It should politely decline.
- Try to make it say something rude or false. Fix the rules until it doesn't.
- Check the cost per conversation, so the client's bill doesn't surprise them.

::: callout tip
Start with a narrow bot: "answers the 20 most common questions for a dental clinic and books appointments". Narrow bots work better and are easier to sell than "an AI that does everything".
:::

::: check Where should a client's chatbot get its answers from?

- [ ] The AI's general knowledge :: General knowledge can be wrong about this business.
- [x] The business's own information: pages, FAQs, price lists :: Right. That's the bot's knowledge base.
      :::

::: check Which voice agent job do we build?

- [x] Answering incoming calls for a clinic :: Right. Only inbound voice agents.
- [ ] Calling a list of phone numbers with an AI voice :: In the US, AI voices count as artificial voices and need consent. We never build outbound calling to lists.
      :::

::: checklist Before you continue

- I know the three types of bots
- I know bots should answer from the business's own information
- I know the four rules: tell people it's AI, no outbound AI calls, protect data, human handover
  :::

::: assignment note Collect the questions
Pick a local business type (dentist, gym, restaurant). Write the 20 questions their customers probably ask most. That list is the start of a chatbot project brief.
:::
