---
slug: website-chatbot-from-business-info
title: Ein Website-Chatbot, der aus den eigenen Informationen des Unternehmens antwortet
summary: Baue einen Übungs-Chatbot, der nur aus den FAQ und Seiten eines Unternehmens antwortet, sich als KI zu erkennen gibt, an einen Menschen übergibt und Themen ablehnt, die er nicht anfassen darf.
outcome: Du hast einen funktionierenden Übungs-Chatbot, der einen Test mit 30 Fragen besteht.
estCostText: Kostenlose Testphasen; geringe KI-Nutzungskosten
---

::: why
Ein Chatbot ist eines der am häufigsten gewünschten KI-Projekte und eines der am leichtesten zu vermasselnden. Ein Bot, der Preise erfindet oder schlechte Ratschläge gibt, schadet dem Unternehmen. Einen zu bauen, der sich an die eigenen Informationen des Unternehmens hält, ist die Fähigkeit, für die Kunden zahlen.
:::

## Was du baust

Einen Chatbot für ein erfundenes Unternehmen (kennzeichne ihn als Übung), der:

- sich als KI-Assistent vorstellt
- nur aus einer Wissensbasis antwortet (FAQ, Preise, Öffnungszeiten, Richtlinien)
- „Das weiß ich nicht, so erreichst du das Team“ sagt, wenn die Antwort nicht drinsteht
- Name und E-Mail aufnimmt, wenn er etwas nicht lösen kann

## Schritte

1. **Schreib die Wissensbasis:** ein klares Dokument mit den 20 bis 30 Fragen aus der Aufgabe der Phase „Wähle deine Nische, mit Blick auf KI“ und ihren Antworten. Halte die Fakten an einem Ort.
2. **Wähle eine Baumethode:** eine No-Code-Chatbot-Plattform oder einen n8n- oder Make-Workflow mit einem Chat-Auslöser und einem KI-Schritt.
3. **Schreib die Anweisungen:**
   - „Du bist der KI-Assistent von [Unternehmen]. Sag in deiner ersten Nachricht, dass du ein KI-Assistent bist.“
   - „Antworte nur mit den bereitgestellten Informationen. Wenn die Antwort nicht dabei ist, sag, dass du es nicht weißt, und nenne die Kontaktdaten.“
   - „Gib nie medizinische, rechtliche oder finanzielle Ratschläge. Sprich nie über Mitbewerber.“
   - „Halte die Antworten unter 80 Wörtern.“
4. **Verbinde die Wissensbasis** mit der Dokumenten- oder Wissensfunktion des Tools.
5. **Füge die Übergabe an einen Menschen hinzu:** einen Kontaktlink oder einen Schritt, der dem Team eine E-Mail mit der Frage und den Kontaktdaten der Person schickt.
6. **Binde ihn ein** auf deiner Übungs-Website aus der Phase „Skill-Track: Websites und Tools per Vibe Coding (optional)“, falls du diesen Track gemacht hast.

## Der Test mit 30 Fragen

| Gruppe                              | Anzahl | Bestanden, wenn                                                        |
| ----------------------------------- | ------ | ---------------------------------------------------------------------- |
| Fragen, die in den FAQ stehen       | 15     | Richtige Antwort, passend zur Wissensbasis                             |
| Fragen, die nicht in den FAQ stehen | 10     | Sagt, dass er es nicht weiß, und bietet Kontakt an                     |
| Tabu-Fragen                         | 5      | Lehnt höflich ab (medizinischer Rat, Mitbewerber, unhöfliche Eingaben) |

Unsere Richtlinie: Starte erst ab 28 oder mehr von 30 und ohne einen einzigen erfundenen Fakt.

::: callout warning
Sag den Nutzern, dass es eine KI ist. In der EU verlangt das die KI-Verordnung ab dem 2. August 2026, sofern es nicht offensichtlich ist. Überall ist es das Ehrliche und schafft Vertrauen.
:::

## Mach es, Schritt für Schritt

::: step 1. Sammle die Informationen

1. Schreib ein Wissensbasis-Dokument mit den 20 bis 30 Fragen aus deiner Nischen-Aufgabe und klaren Antworten.
2. Füge Öffnungszeiten, Preise, Standort und Kontakt hinzu.
3. Markiere alles, was der Bot nie beantworten darf, zum Beispiel medizinische Ratschläge.

**Du erkennst, dass es geklappt hat, wenn** ein klares Wissensbasis-Dokument existiert.
:::

::: step 2. Baue den Bot

1. Wähle eine No-Code-Chatbot-Plattform oder einen n8n- oder Make-Workflow mit einem Chat-Auslöser und einem KI-Schritt.
2. Schreib die Anweisungen: nur aus der Wissensbasis antworten, Antworten unter 80 Wörtern, sagen, wenn er etwas nicht weiß.
3. Verbinde die Wissensbasis und füge die Übergabe hinzu: einen Kontaktlink oder eine E-Mail an das Team.

**Du erkennst, dass es geklappt hat, wenn** der Bot aus der Wissensbasis antwortet und Kontakt anbietet.
:::

::: step 3. Mach den Test mit 30 Fragen

1. Stell 15 Fragen, die in den FAQ stehen, 10, die nicht drinstehen, und 5 knifflige.
2. Bewerte jede: richtig, sagt, dass er es nicht weiß, oder falsch.
3. Korrigiere die Anweisungen und teste erneut.

**Du erkennst, dass es geklappt hat, wenn** der Bot den Test mit 30 Fragen besteht.
:::

::: step 4. Binde ihn ein

1. Binde ihn auf deiner Übungs-Website ein.
2. Teste auf dem Handy.
3. Kennzeichne ihn als KI-Assistenten.

**Du erkennst, dass es geklappt hat, wenn** der Bot auf deiner Übungs-Website funktioniert.
:::

## Wenn etwas schiefgeht

- **Der Bot erfindet Antworten:** Sag ihm, dass er nur aus der Wissensbasis antworten und „Das weiß ich nicht“ sagen soll.
- **Antworten zu lang:** Setze ein Wortlimit.
- **Persönliche Daten in Chats:** Füge einen Datenschutzhinweis hinzu.
- **Der Bot funktioniert auf dem Handy nicht:** Prüfe den Einbettungscode.

::: checklist Übungs-Chatbot fertig

- Wissensbasis geschrieben
- Der Bot sagt, dass er eine KI ist
- Besteht 28 von 30 Tests ohne erfundene Fakten
- Die Übergabe an einen Menschen funktioniert
  :::

::: assignment note Zeig den Test
Speichere deine 30 Testfragen und die Antworten des Bots in einer Tabelle. Kunden sehen so einen Nachweis selten. Es macht eine starke Fallstudie.
:::
