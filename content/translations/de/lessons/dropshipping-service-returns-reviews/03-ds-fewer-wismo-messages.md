---
slug: ds-fewer-wismo-messages
title: Weniger „Wo ist meine Bestellung?“-Nachrichten
summary: Reduziere die häufigste Kundennachricht, indem du vor dem Kauf die Erwartungen klärst und danach gut kommunizierst.
outcome: Du misst deine WISMO-Nachrichten pro 100 Bestellungen und senkst sie mit fünf konkreten Maßnahmen.
estCostText: Kostenlos
---

::: why
Nachrichten wie „Wo ist meine Bestellung?“ (WISMO, von „where is my order“) kosten Zeit, und hinter jeder steckt ein besorgter Kunde, der eine Rückbuchung auslösen oder eine schlechte Bewertung schreiben kann. Sie entstehen meist durch unklare Erwartungen, nicht durch langsame Lieferung. Erwartungen zu klären ist günstiger als schneller zu versenden.
:::

## Bevor du startest

- **Dein Helpdesk mit dem Tag `where-is-my-order`** (vorherige Lektion).
- **Deine Bestellanzahl** der letzten zwei Wochen aus Shopify (Bestellungen, nach Datum filtern).
- **Deine Tracking-Seite** und dein Lieferzeitraum aus der Phase zum Tagesgeschäft.

## Miss es

**WISMO-Quote = WISMO-Nachrichten ÷ Bestellungen × 100.** Zum Beispiel sind 12 Nachrichten bei 150 Bestellungen 8 pro 100 Bestellungen.

## Fünf Maßnahmen

| Maßnahme                                      | Wo                                                                                   |
| --------------------------------------------- | ------------------------------------------------------------------------------------ |
| 1. Ehrlicher Lieferzeitraum                   | Produktseite, Warenkorb, Kasse, Bestätigungs-E-Mail                                  |
| 2. „Wie geht es weiter“ in der Bestätigung    | Bearbeitungstage, wann das Tracking kommt, wie lange es bis zum ersten Update dauert |
| 3. Tracking-Seite in deinem Look              | Link in jeder Versand-E-Mail                                                         |
| 4. Verspätungsnachricht von dir aus           | Wird verschickt, wenn sich ein Paket nicht mehr bewegt                               |
| 5. FAQ auf der Kontaktseite                   | Über dem Kontaktformular, mit dem Link zur Tracking-Seite                            |

## So geht's, Schritt für Schritt

::: step 1. Miss deine Quote in einer Tabelle
Leg in deinem Tracker ein Blatt „WISMO“ an. Spaltenköpfe: Woche, Bestellungen, WISMO-Nachrichten, Quote. Tipp in D2 `=IF(B2=0,"",C2/B2*100)` ein. Wenn deine Tabelle das Komma als Dezimaltrennzeichen nutzt, tipp zwischen den Teilen der Formel `;` statt `,`. Trag die letzten zwei Wochen ein, mit der Anzahl des Tags aus deinem Helpdesk und den Zahlen aus Shopify.

**Du erkennst, dass es geklappt hat, wenn** D2 eine Zahl zeigt. Bei 150 Bestellungen und 12 Nachrichten muss dort 8 stehen.
:::

::: step 2. Vereinheitliche den Lieferzeitraum überall
Öffne deine Produktseite, den Hinweis im Warenkorb und den Text an der Kasse. Nutz überall denselben Zeitraum, zum Beispiel „7 bis 12 Werktage“. Öffne in Shopify **Settings** (Einstellungen), dann **Notifications** (Benachrichtigungen) und öffne die Bestellbestätigung. Prüf, ob dort derselbe Zeitraum steht.

**Du erkennst, dass es geklappt hat, wenn** du denselben Zeitraum auf vier Bildschirmen siehst.
:::

::: step 3. Füg die Zeile „Wie geht es weiter“ hinzu
Füg in der Bestätigungs-E-Mail hinzu: „Deine Bestellung wird gerade vorbereitet. Du bekommst innerhalb von TAGE Tagen einen Tracking-Link. Es kann 2 bis 3 Tage dauern, bis das Tracking das erste Update zeigt, das ist normal.“ Schick sie dir mit der Vorschau (Preview) selbst zu.

**Du erkennst, dass es geklappt hat, wenn** die Test-E-Mail die Zeile enthält.
:::

::: step 4. Prüf den Tracking-Link und die Verspätungsnachricht
Öffne deine Test-Versand-E-Mail aus der letzten Phase. Stell sicher, dass der Link zur Tracking-Seite funktioniert. Prüf, ob die Nachricht „noch unterwegs“ gespeichert ist, und entscheide, wer sie wann verschickt (zum Beispiel, wenn ein Paket seit 5 Tagen keinen neuen Scan hat).

**Du erkennst, dass es geklappt hat, wenn** der Link funktioniert und die Verspätungsnachricht eine zuständige Person und einen Auslöser hat.
:::

::: step 5. Setz das FAQ über das Formular
Füg auf deiner Kontaktseite drei Fragen hinzu: „Wo ist meine Bestellung?“, „Wie lange dauert die Lieferung?“, „Wie schicke ich etwas zurück?“, jeweils mit einer kurzen Antwort und einem Link.

**Du erkennst, dass es geklappt hat, wenn** die veröffentlichte Seite das FAQ über dem Kontaktformular zeigt.
:::

::: step 6. Miss in zwei Wochen noch einmal
Stell eine Erinnerung ein. Trag die nächsten zwei Wochen in dein WISMO-Blatt ein und vergleich die Quote.

**Du erkennst, dass es geklappt hat, wenn** du zwei Quoten nebeneinander hast und einen Satz dazu, was sich verändert hat.
:::

## Wenn etwas schiefgeht

- **Die Quote ist nicht gesunken.** Prüf, ob Kund:innen deinen Zeitraum wirklich sehen. Öffne deinen Shop auf dem Handy und geh von der Produktseite bis zur Bestätigungs-E-Mail durch.
- **Die Nachrichten drehen sich um ein Tracking, das sich nicht aktualisiert.** Das ist ein Problem beim Lieferanten oder Versanddienst; siehe „Lieferprobleme“.
- **Sehr wenige Bestellungen.** Eine einzige Nachricht kann die Quote stark verändern. Urteile erst nach mindestens 50 Bestellungen.

::: callout mistake
Eine optimistische Lieferzeit anzeigen, um den Verkauf zu gewinnen. Du gewinnst die Bestellung und verlierst den Kunden, und du kannst gegen die Mail Order Rule der FTC (die US-Regel für den Versandhandel) verstoßen, wenn du nicht pünktlich liefern kannst.
:::

::: checklist Weniger WISMO

- WISMO-Quote in meiner Tabelle gemessen
- Derselbe Lieferzeitraum auf allen Seiten und in allen E-Mails
- Zeile „Wie geht es weiter“ hinzugefügt
- FAQ über meinem Kontaktformular
- Nach zwei Wochen noch einmal gemessen
  :::

::: assignment note Meine WISMO-Quote
Schreib deine WISMO-Quote vor und nach den Maßnahmen auf.
:::
