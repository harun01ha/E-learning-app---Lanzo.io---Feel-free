---
slug: thinking-in-automations
title: "In Automatisierungen denken: Auslöser, Schritte, Ergebnis"
summary: Wie du einen Geschäftsprozess auf Papier festhältst, erkennst, welche Teile sich zu automatisieren lohnen, und APIs und Webhooks in einfachen Worten verstehst, bevor du ein Tool öffnest.
outcome: Du kannst einen echten Prozess als Auslöser, Schritte und Ergebnis darstellen und markieren, welche Schritte du automatisierst.
estCostText: Kostenlos
---

::: why
Die meisten Automatisierungsprojekte scheitern, bevor überhaupt ein Tool geöffnet wird: Der Prozess wurde nicht verstanden, oder es wurde der falsche Schritt automatisiert. Zuerst aufzuzeichnen geht schnell, und genau dafür zahlen Kundinnen und Kunden auch: jemand, der ihr Geschäft gut genug versteht, um es zu verbessern.
:::

## Zeichne zuerst den Prozess auf

Bitte den Kunden, dir die Aufgabe Schritt für Schritt zu zeigen, während du jeden Schritt aufschreibst. Beispiel (Großhandelsanfragen eines Online-Shops):

1. Eine Anfrage kommt über das Formular auf der Website. (**Auslöser**)
2. Der Inhaber liest sie und entscheidet, ob es ein echter Großhandelskunde ist.
3. Der Inhaber kopiert Name, Firma, Land und Menge in eine Tabelle.
4. Der Inhaber schickt die Großhandelspreisliste per E-Mail.
5. Der Inhaber setzt eine Erinnerung, in 5 Tagen nachzufassen.
6. Ergebnis: Der Kunde hat die Preise; der Inhaber hat einen Eintrag und eine Erinnerung.

## Welche Schritte du automatisierst

Ein Schritt lohnt sich zu automatisieren, wenn er:

- **oft wiederholt** wird (mehrmals pro Woche oder öfter)
- **regelbasiert** ist (jedes Mal dieselbe Aktion) oder **Urteilsvermögen verlangt, das KI mit Kontrolle gut kann** (Nachrichten sortieren)
- **langweilig und fehleranfällig** für einen Menschen ist (Daten abtippen)

Lass bei Schritten, bei denen ein Fehler teuer wird oder die Beziehung zählt (große Angebote, Beschwerden), immer einen Menschen mitentscheiden.

Im Beispiel: Die Schritte 3, 4 und 5 sind einfache regelbasierte Automatisierungen; Schritt 2 kann ein KI-Schritt sein, den der Inhaber freigibt; nichts sollte ein endgültiges Angebot verschicken, ohne dass der Inhaber es prüft.

::: image fl-ai-automation-01-d.png
Das Beispiel der Großhandelsanfrage: Auslöser, Schritte zum Automatisieren, der Schritt, den ein Mensch prüft, und das Ergebnis.
:::

## APIs und Webhooks in einfachen Worten

- **API:** eine Tür, die eine App öffnet, damit andere Apps mit einem Schlüssel Informationen lesen oder senden können. Automatisierungs-Tools nutzen diese Türen für dich.
- **Webhook:** Eine App klopft an die Tür deiner Automatisierung, sobald etwas passiert („neue Bestellung!“), statt dass deine Automatisierung alle paar Minuten nachschaut.
- **Polling (regelmäßiges Abfragen):** Deine Automatisierung fragt alle paar Minuten bei einer App nach, ob es etwas Neues gibt. Das ist einfacher, aber langsamer.

Du musst das nicht programmieren. Du musst nur wissen, dass es das gibt und dass jede Verbindung eine Berechtigung (ein Login oder einen Schlüssel) braucht, die sicher aufbewahrt werden muss.

::: callout tip
Miss vor dem Angebot: Wie oft pro Woche passiert das, und wie lange dauert es jedes Mal? „Das spart dir 3 Stunden pro Woche“ verkauft sich besser als „Ich baue dir eine Automatisierung“.
:::

## Mach es, Schritt für Schritt

::: step 1. Zeichne einen echten Prozess auf

1. Such dir einen Prozess aus, den ein Unternehmen oft durchläuft, zum Beispiel eine Großhandelsanfrage aus einem Website-Formular.
2. Schreib alle Schritte der Reihe nach auf, wie im Beispiel der Lektion: Anfrage kommt an (Auslöser), der Inhaber liest sie, kopiert Daten in eine Tabelle, schickt die Preisliste per E-Mail und setzt eine Erinnerung zum Nachfassen.
3. Schreib das Ergebnis ans Ende: „Der Kunde hat die Preise; der Inhaber hat einen Eintrag und eine Erinnerung.“

**Du erkennst, dass es geklappt hat, wenn** der Prozess als nummerierte Schritte vom Auslöser bis zum Ergebnis aufgeschrieben ist.
:::

::: step 2. Markiere die Schritte zum Automatisieren

1. Markiere Schritte, die oft wiederholt werden, regelbasiert oder langweilig und fehleranfällig sind, zum Beispiel Daten abtippen.
2. Markiere Schritte mit Urteilsvermögen, die KI mit Kontrolle übernehmen kann, etwa Nachrichten sortieren, mit „KI + menschliche Freigabe“.
3. Markiere Schritte, die menschlich bleiben müssen, etwa ein endgültiges Angebot zu verschicken.

**Du erkennst, dass es geklappt hat, wenn** jeder Schritt als automatisieren, KI mit Freigabe oder Mensch markiert ist.
:::

::: step 3. Schreib Auslöser und Ergebnis auf

1. Schreib den Auslöser in einer Zeile auf, zum Beispiel „neue Formularantwort“.
2. Schreib in einer Zeile das Ergebnis auf, das der Inhaber möchte.
3. Schätze die gesparte Zeit pro Woche, zum Beispiel 15 Anfragen x 10 Minuten = 2,5 Stunden.

**Du erkennst, dass es geklappt hat, wenn** Auslöser, Ergebnis und gesparte Zeit aufgeschrieben sind.
:::

::: step 4. Zeichne es einfach auf

1. Zeichne Kästchen und Pfeile auf Papier oder in einem kostenlosen Tool wie Excalidraw.
2. Schreib in jedes Kästchen die App, die dort genutzt wird (Formular, Tabelle, E-Mail).
3. Heb die Zeichnung für den Aufbau in der nächsten Lektion auf.

**Du erkennst, dass es geklappt hat, wenn** eine einfache Zeichnung der Automatisierung existiert.
:::

## Wenn etwas schiefgeht

- **Der Prozess hat zu viele Schritte:** Automatisiere zuerst die 2 oder 3, die sich am häufigsten wiederholen.
- **Der Inhaber kann die Schritte nicht beschreiben:** Sieh ihm einmal beim Arbeiten zu und schreib alles auf.
- **Alles braucht Urteilsvermögen:** Fang mit dem Abtippen von Daten an, das ist der sicherste Gewinn.
- **Du bist nicht sicher, ob es sich lohnt:** Wenn es seltener als einmal pro Woche passiert, vielleicht nicht.

::: checklist Bevor du weitermachst

- Ich kann einen Prozess in nummerierte Schritte zerlegen
- Ich weiß, welche Schritte sich zu automatisieren lohnen
- Ich weiß, was eine API, ein Webhook und Polling sind
  :::

::: assignment note Zeichne einen Prozess auf
Such dir eine wiederkehrende Aufgabe aus deinem Leben oder aus einem Unternehmen, das du kennst (Rechnungen, Anmeldungen, Bestellungen). Zeichne alle Schritte auf, markiere Auslöser und Ergebnis und kreise die Schritte ein, die du automatisieren würdest. Schätze den wöchentlichen Zeitaufwand.
:::
