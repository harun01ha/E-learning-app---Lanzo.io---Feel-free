---
slug: the-profit-sheet
title: "Die Gewinntabelle"
summary: "Baue die eine Tabelle, die dir sagt, was dir jeder Verkauf wirklich übrig lässt, vor der Werbung."
outcome: "Deine Gewinntabelle funktioniert mit einem Beispielprodukt."
estCostText: "Kostenlos (Google Sheets oder Excel)"
---

::: why
Die meisten Anfänger-Shops, die scheitern, kannten nie ihren echten Gewinn pro Verkauf. Sie haben den Produktpreis gezählt und Gebühren, Rückerstattungen und Steuern vergessen. Diese Tabelle macht jede Kostenart sichtbar, damit du nur Produkte testest, mit denen man wirklich Geld verdienen kann.
:::

## Bevor du anfängst

- **Ein kostenloses Google-Konto** (für Google Sheets) oder Excel. Mit einem Laptop ist es einfacher, aber die Google-Sheets-App fürs Handy funktioniert auch.
- **15 Minuten.**
- Noch kein Produkt. Du baust die Tabelle mit einem Beispiel und nutzt sie dann für jedes Produkt, das du je in Betracht ziehst.

## Was die Tabelle enthält

Eine Zeile pro Produkt und diese Spalten:

| Spalte                               | Was hineinkommt                                                                           |
| ------------------------------------ | ----------------------------------------------------------------------------------------- |
| A. Produkt                           | Sein Name                                                                                 |
| B. Verkaufspreis                     | Was die Kundschaft zahlt, inklusive Versand, wenn der Versand „kostenlos“ ist             |
| C. Steuer im Preis                   | Nur, wenn deine Preise die Mehrwertsteuer enthalten (EU). Sonst 0                         |
| D. Umsatz                            | B − C. Das Geld, das wirklich dir gehört                                                  |
| E. Produktkosten                     | Was der Lieferant für den Artikel berechnet                                               |
| F. Versandkosten                     | Was der Lieferant für den Versand an deine Kundschaft berechnet                           |
| G. Zölle und Einfuhrgebühren         | Wenn du oder dein Lieferant sie für dein Land zahlt (eine spätere Phase behandelt das)    |
| H. Zahlungsgebühr                    | Der Prozentsatz deines Zahlungsanbieters × B, plus seine feste Gebühr                     |
| I. Apps pro Bestellung               | Monatliche App-Kosten ÷ die Bestellungen, die du pro Monat erwartest                      |
| J. Rückerstattungs-Puffer            | Ein Teil des Preises, den du durch Rückerstattungen und Probleme zu verlieren erwartest   |
| K. Gesamtkosten vor Werbung          | E + F + G + H + I + J                                                                     |
| L. Gewinn vor Werbung                | D − K                                                                                     |
| M. Marge vor Werbung                 | L ÷ D, als Prozentsatz                                                                    |

## Ein durchgerechnetes Beispiel

Die Zahlen unten sind **Beispielwerte**, die zeigen, wie die Tabelle funktioniert. Ersetze sie durch echte Angebote für dein Produkt. Nur die Zahlungsgebühr ist ein echter Satz: der Satz des Basic-Tarifs von Shopify für Online-Kartenzahlungen, wie er am 26. Oktober 2026 auf der US-Preisseite von Shopify stand.

| Posten                                | Beispiel (US-Shop)                                              |
| ------------------------------------- | --------------------------------------------------------------- |
| Verkaufspreis (B)                     | $39.99                                                          |
| Steuer im Preis (C)                   | $0 (die US-Verkaufssteuer kommt obendrauf)                      |
| Umsatz (D)                            | $39.99                                                          |
| Produktkosten (E)                     | $9.00                                                           |
| Versandkosten (F)                     | $6.00                                                           |
| Zölle (G)                             | $0 in diesem Beispiel                                           |
| Zahlungsgebühr (H)                    | 2.9% × 39.99 + $0.30 = $1.46                                    |
| Apps pro Bestellung (I)               | $0.50                                                           |
| Rückerstattungs-Puffer (J)            | 5% × 39.99 = $2.00                                              |
| **Gesamtkosten vor Werbung (K)**      | **$18.96**                                                      |
| **Gewinn vor Werbung (L)**            | **$21.03**                                                      |
| **Marge (M)**                         | **53%**                                                         |

Dieses Produkt lässt dir etwa $21 pro Verkauf **bevor** du dafür zahlst, Kundschaft zu finden. Die nächste Lektion zeigt, wie viel davon du für Werbung ausgeben kannst.

## Baue sie, Klick für Klick

::: step 1. Lege die Tabelle an

1. Gehe zu [sheets.google.com](https://sheets.google.com) und klicke auf **Blank spreadsheet** (Leere Tabelle), oder öffne eine neue Excel-Arbeitsmappe.
2. Klicke oben links auf den Titel und nenne sie **Gewinntabelle**.
3. Tippe in Zeile 1 die 13 Spaltennamen aus der Tabelle oben, von A1 bis M1: Produkt, Verkaufspreis, Steuer im Preis, Umsatz, Produktkosten, Versandkosten, Zölle, Zahlungsgebühr, Apps pro Bestellung, Rückerstattungs-Puffer, Gesamtkosten vor Werbung, Gewinn vor Werbung, Marge vor Werbung.
4. Markiere Zeile 1 und mache sie **fett**. Nutze dann **View → Freeze → 1 row** (Ansicht → Fixieren → 1 Zeile), damit die Namen sichtbar bleiben.

**Du erkennst, dass es geklappt hat, wenn** Zeile 1 13 Namen hat und beim Scrollen an ihrem Platz bleibt.
:::

::: step 2. Tippe die Zahlen des Beispiels ein
Tippe in Zeile 2 nur die Zellen, die du von Hand ausfüllst:

| Zelle | Eingabe  |
| ----- | -------- |
| A2    | Beispiel |
| B2    | 39.99    |
| C2    | 0        |
| E2    | 9        |
| F2    | 6        |
| G2    | 0        |
| I2    | 0.5      |

Lass D, H, J, K, L und M leer. Die Tabelle berechnet sie.

**Du erkennst, dass es geklappt hat, wenn** Zeile 2 sieben gefüllte und sechs leere Zellen hat.
:::

::: step 3. Füge die sechs Formeln hinzu
Klicke auf jede Zelle, tippe die Formel genau so ein und drücke die Eingabetaste.

| Zelle | Formel           | Was sie macht                                           |
| ----- | ---------------- | ------------------------------------------------------- |
| D2    | `=B2-C2`         | Umsatz: der Preis minus die Steuer darin                |
| H2    | `=B2*0.029+0.30` | Zahlungsgebühr: 2.9% des Preises plus $0.30             |
| J2    | `=B2*0.05`       | Rückerstattungs-Puffer: 5% des Preises                  |
| K2    | `=SUM(E2:J2)`    | Gesamtkosten vor Werbung                                |
| L2    | `=D2-K2`         | Gewinn vor Werbung                                      |
| M2    | `=L2/D2`         | Marge vor Werbung                                       |

Wenn deine Tabelle ein Komma für Dezimalstellen nutzt, tippe `;` statt `,` zwischen die Teile einer Formel.

Klicke dann auf **M2** und wähle **Format → Number → Percent** (Format → Zahl → Prozent).

Die 2.9% und $0.30 in H2 sind der Satz aus dem Beispiel. Ersetze sie durch den Satz **deines** Zahlungsanbieters für dein Land, sobald du ihn kennst.

**Du erkennst, dass es geklappt hat, wenn** L2 **21.03** zeigt und M2 **53%**. Wenn ja, ist deine Tabelle richtig. Wenn nicht, schau unten bei „Wenn etwas schiefgeht“.
:::

::: step 4. Mache sie wiederverwendbar

1. Klicke auf die Zeilennummer **2**, um die ganze Zeile zu markieren, und kopiere sie.
2. Klicke auf Zeile **3** und füge ein. Die Formeln kommen mit.
3. Ersetze in Zeile 3 den Namen und die Zahlen in B, C, E, F, G und I durch ein Produkt, das dich interessiert. Schätzungen reichen für heute.
4. Lies L3 und M3.

Ab jetzt ist jedes neue Produkt eine kopierte Zeile.

**Du erkennst, dass es geklappt hat, wenn** Zeile 3 einen anderen Gewinn zeigt und er sich ändert, wenn du den Verkaufspreis änderst.
:::

::: callout warning
In der EU müssen die Preise, die Verbrauchern angezeigt werden, Steuern und Versandkosten enthalten. Wenn du also für €39.99 verkaufst und die Mehrwertsteuer enthalten ist, gehört ein Teil dieses Geldes dem Staat. Trage ihn in Spalte C ein. (Der Mehrwertsteuersatz hängt vom Land ab; die Lektionen „Die Regeln deines Landes“ erklären das.)
:::

::: callout tip
Der Verkauf an Kundschaft im Ausland kostet meistens mehr Kartengebühren. Auf der US-Preisseite von Shopify erhöhen internationale Karten den Satz um 1%. Nutze den Satz **deines** Anbieters und deines Landes.
:::

::: callout mistake
Lass den Rückerstattungs-Puffer nicht bei null. Manche Pakete gehen verloren, manche Kundinnen und Kunden überlegen es sich anders, und manche Produkte gehen kaputt. Wenn du nicht damit planst, frisst jedes Problem direkt einen Gewinn, den du zu haben glaubtest.
:::

## Wenn etwas schiefgeht

- **L2 ist nicht 21.03.** Prüfe B2 (39.99) und dann jede Formel anhand der Tabelle. Der häufigste Fehler ist eine Zahl, die in eine Formelzelle getippt wurde.
- **Eine Zelle zeigt die Formel als Text.** Sie muss mit `=` beginnen, ohne Leerzeichen davor.
- **Dein Computer nutzt Kommas für Dezimalstellen.** Tippe 39,99 und 0,029 und nutze `;` zwischen den Teilen der Formel, wenn deine Tabelle es verlangt.
- **M2 zeigt 0.53 und nicht 53%.** Formatiere die Zelle als Prozent.

::: check Was vergessen die meisten gescheiterten Anfänger-Shops?

- [ ] Den Produktpreis :: Das ist meistens die eine Kostenart, die sie zählen.
- [x] Gebühren, Rückerstattungen und Steuern :: Richtig. Die Tabelle macht jede Kostenart sichtbar, bevor du testest.
      :::

::: check Was ist der „Gewinn vor Werbung“?

- [x] Umsatz minus alle Kosten außer der Werbung :: Richtig. Produkt, Versand, Zölle, Zahlungsgebühr, Apps und Rückerstattungen.
- [ ] Der Verkaufspreis minus die Produktkosten :: Da fehlen Versand, Gebühren und Rückerstattungen.
- [ ] Was nach der Werbung übrig bleibt :: Das ist dein Endgewinn, nicht der Gewinn vor Werbung.
      :::

::: checklist Meine Gewinntabelle

- Die Tabelle hat alle 13 Spalten
- Ich habe eine Zeile mit dem Beispiel oben gefüllt und dasselbe Ergebnis bekommen
- Ich habe eine zweite Zeile mit einem Produkt hinzugefügt, das mir gefällt, mit meinen besten Schätzungen
  :::

::: assignment note Baue und teste deine Tabelle
Baue die Tabelle, kopiere das durchgerechnete Beispiel hinein und prüfe, ob du $21.03 Gewinn vor Werbung bekommst. Füge dann eine Zeile mit einem beliebigen Produkt hinzu, das dich interessiert, und schreibe seine Marge hier auf. Schätzungen reichen für jetzt.
:::
