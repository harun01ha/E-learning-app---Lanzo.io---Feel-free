---
slug: ds-weekly-supplier-check
title: "Der wöchentliche Lieferanten-Check"
summary: "Bewerte deinen Lieferanten jede Woche nach Tempo, Qualität, Kommunikation und Kosten, damit du Probleme siehst, bevor deine Kunden sie sehen."
outcome: "Du hast ein Lieferanten-Bewertungs-Sheet mit funktionierenden Formeln, einmal ausgefüllt, und klare Regeln, wann du ein Problem ansprichst oder wechselst."
estCostText: Kostenlos
---

::: why
Die Qualität eines Lieferanten driftet. Die Bearbeitung wird in der Hochsaison langsamer, die Verpackung billiger, Antworten dauern länger. Deine Kunden spüren es zuerst, dann zeigen es die Bewertungen. Eine wöchentliche Bewertung zeigt die Drift früh, solange du sie noch beheben kannst.
:::

## Bevor du startest

- **Eine Google-Sheets- oder Excel-Datei**, dieselbe wie dein Tracker.
- **Die Bestellungen der letzten Woche**: Bestelldatum, Versanddatum und Lieferdatum. Deine Dropshipping-App oder ein Shopify-Bestellexport (Orders, dann Export) hat sie.
- **Dein Support-Postfach**, für Beschwerden über Qualität oder Schäden.
- **20 Minuten**, einmal pro Woche.

## Mach es Schritt für Schritt

::: step 1. Erstelle den Bewertungs-Tab
Füge einen Tab mit dem Namen **Lieferantenbewertung** hinzu. Tippe in Zeile 1 diese Überschriften, eine pro Zelle von A bis H: Woche, Bestellungen, Ø Bearbeitungstage, Ø Liefertage, Beschwerden, Fehlerquote %, Antwortstunden, Bewertung.

**Du erkennst, dass es geklappt hat, wenn** die acht Überschriften in den Zellen A1 bis H1 stehen.
:::

::: step 2. Füge die Formeln hinzu
Tippe in Zeile 2 das Startdatum der Woche in A2 und die Anzahl der Bestellungen in B2. Dann:

- F2, Fehlerquote: `=IF(B2=0,"",E2/B2)` und formatiere F2 als Prozent.
- H2, Bewertung: `=IF(B2=0,"",IF(AND(C2<=5,F2<=0.03,G2<=24),5,IF(AND(C2<=7,F2<=0.05,G2<=48),4,IF(AND(C2<=10,F2<=0.08),3,IF(F2<=0.12,2,1)))))`

Wenn dein Sheet das Komma für Dezimalzahlen nutzt, tippe `;` statt `,` zwischen den Teilen der Formel.

Die Schwellenwerte sind ein Startrichtwert. Passe sie an die Zahlen deines eigenen Shops an.

**Du erkennst, dass es geklappt hat, wenn** die Eingabe B2 = 80, C2 = 4, E2 = 2, G2 = 12 ergibt F2 = 2.5 % und H2 = 5.
:::

::: step 3. Fülle die letzte Woche aus
Zähle die Bestellungen der Woche in Shopify. Ziehe für die Bearbeitungstage bei jeder Bestellung das Bestelldatum vom Versanddatum ab und bilde dann den Durchschnitt. Mach bei den Liefertagen dasselbe mit dem Lieferdatum. Zähle die Beschwerden über Qualität oder Schäden in deinem Postfach. Notiere bei den Antwortstunden, wie lange deine letzte Nachricht an den Lieferanten bis zur Antwort gebraucht hat.

**Du erkennst, dass es geklappt hat, wenn** Zeile 2 in jeder Zelle eine Zahl und in H2 eine Bewertung hat.
:::

::: step 4. Handle nach der Bewertung
Nutze diese Tabelle:

| Bewertung | Aufgabe                                                                    |
| --------- | -------------------------------------------------------------------------- |
| 4 bis 5   | Weiter so. Bitte um einen besseren Preis, sobald das Volumen stabil ist    |
| 3         | Schick eine schriftliche Notiz mit den Zahlen und bitte um Abhilfe         |
| 1 bis 2   | Verlagere einen Teil der Bestellungen auf deinen Ersatzlieferanten         |

Schreibe die Aufgabe neben die Bewertung in Spalte I.

**Du erkennst, dass es geklappt hat, wenn** jede Woche mit einer Bewertung eine Aufgabe daneben hat.
:::

::: step 5. Schick die Notiz, wenn die Bewertung 3 oder weniger ist
Nutze einfache, konkrete Worte: „Letzte Woche haben 6 von 80 Paketen mehr als 12 Tage gebraucht. Können Sie prüfen, warum? Wir brauchen unter 10 Tagen.“ Schick sie über die Plattform-Nachrichten, nicht über Chat-Apps, damit du Belege für Reklamationen hast.

**Du erkennst, dass es geklappt hat, wenn** die Nachricht gesendet ist und das Datum in deinem Sheet steht.
:::

::: step 6. Nimm es ins wöchentliche Review auf
Füge in deinem Kalendertermin „Wöchentliches Shop-Review“ die Zeile „Lieferantenbewertung ausfüllen“ hinzu. Mach zuerst die Bewertung, dann den Rest.

**Du erkennst, dass es geklappt hat, wenn** die Terminbeschreibung die Bewertung aufführt.
:::

## Wenn etwas schiefgeht

- **Noch keine Bestellung hat ein Lieferdatum.** Lass die Liefertage diese Woche leer und nutze nur die Bearbeitungstage.
- **Der Lieferant antwortet nicht.** Zähl trotzdem die Stunden seit deiner Nachricht. Schweigen ist ein Ergebnis.
- **Deine Bewertung ist immer 5.** Erhöhe die Schwellenwerte. Eine Bewertung, die sich nie ändert, sagt dir nichts.

::: callout tip
Lob, wenn es gut läuft. Lieferanten, die sich wertgeschätzt fühlen, bieten in der Hochsaison besseren Service.
:::

::: checklist Lieferanten-Check

- Tab Lieferantenbewertung angelegt
- Formeln mit Beispielzahlen getestet
- Letzte Woche ausgefüllt
- Aktionsregeln geschrieben
- In mein wöchentliches Review aufgenommen
  :::

::: assignment note Meine Lieferantenbewertung
Schreibe die Bewertung deines Lieferanten diese Woche auf und das eine, was du ihn zu verbessern gebeten hast.
:::
