---
slug: ds-customer-lifetime-value
title: Customer Lifetime Value
summary: Berechne, wie viel ein Kunde über die Zeit wert ist, und nutze das, um zu entscheiden, wie viel du ausgeben kannst, um einen zu gewinnen.
outcome: Du kennst den 90-Tage-Wert deiner Kunden und deine Wiederkaufsrate und nutzt sie bei deinen Entscheidungen zu Anzeigen.
estCostText: Kostenlos
---

::: why
Wenn Kunden nur einmal kaufen, musst du schon mit der ersten Bestellung Gewinn machen. Wenn viele wiederkommen, kannst du dir leisten, etwas mehr auszugeben, um sie zu gewinnen. Der Customer Lifetime Value (LTV) sagt dir, in welcher Lage du bist, anhand deiner eigenen Daten und nicht anhand von Vermutungen.
:::

## Bevor du startest

- **Mindestens 3 Monate Bestellungen.** Wenn du die noch nicht hast, lies die Lektion, probier das Beispiel aus und komm später zurück.
- **Den Shopify-Admin**, wo du Bestellungen und Kunden exportieren kannst.
- **Google Sheets oder Excel.**
- **Deine Kosten pro Produkt**, damit du den Rohgewinn schätzen kannst.

## Zwei Zahlen, die zählen

- **Wiederkaufsrate:** der Anteil der Kunden, die in einem Zeitraum (zum Beispiel 90 Tage) mehr als einmal gekauft haben.
- **90-Tage-Kundenwert:** der gesamte Rohgewinn einer Kundengruppe in den 90 Tagen nach ihrer ersten Bestellung, geteilt durch die Zahl der Kunden.

Nimm den Rohgewinn (nach Produkt- und Versandkosten), nicht den Umsatz.

## Ein durchgerechnetes Beispiel (erfundene Zahlen)

100 Kunden haben im Juli zum ersten Mal gekauft. In den nächsten 90 Tagen haben 12 davon noch einmal gekauft. Zusammen machten sie 100 Erstbestellungen und 14 Folgebestellungen. Der durchschnittliche Rohgewinn pro Bestellung beträgt $15.

- Rohgewinn: 114 Bestellungen × $15 = $1,710
- 90-Tage-Wert: $1,710 ÷ 100 = $17.10 pro Kunde
- Wiederkaufsrate: 12 ÷ 100 = 12 %

Der Gewinn der ersten Bestellung beträgt $15, die zusätzlichen $2.10 sind also das, was wiederkehrende Käufer beisteuern.

## Schritt für Schritt

::: step 1. Exportiere die Bestellungen
Öffne in Shopify **Orders** (Bestellungen), filtere nach Datum auf den gewünschten Monat (mindestens 90 Tage her) und lade mit **Export** (Exportieren) eine CSV-Datei herunter. Öffne sie in deiner Tabelle. Behalte die Spalten: E-Mail des Kunden, Bestelldatum, Summe, Versand.

**Du erkennst, dass es geklappt hat, wenn** deine Tabelle eine Zeile pro Bestellung mit der E-Mail des Kunden hat.
:::

::: step 2. Zähle Kunden und wiederkehrende Käufer
Erstell eine Spalte mit eindeutigen E-Mail-Adressen. Ein einfacher Weg: Kopiere die E-Mail-Spalte in ein neues Tabellenblatt und nutze **Data** (Daten), **Remove duplicates** (Duplikate entfernen). Die Zahl der übrigen Zeilen ist deine Kundenzahl. Zähl dann, wie viele E-Mail-Adressen mehr als einmal vorkommen, mit `=COUNTIF(A:A,A2)` neben jeder E-Mail, und zähle die Zeilen mit einem Ergebnis von 2 oder mehr. Wenn deine Tabelle ein Komma für Dezimalzahlen nutzt, tippe `;` statt `,` zwischen die Teile der Formel.

**Du erkennst, dass es geklappt hat, wenn** du die Zahl der Kunden und die der wiederkehrenden Käufer hast.
:::

::: step 3. Addiere den Rohgewinn
Schätze den Rohgewinn pro Bestellung als Summe minus Produktkosten minus Versand. Wenn du keine Kosten pro Bestellung hast, nimm deine durchschnittliche Marge aus der Gewinntabelle mal die Bestellsumme. Addiere ihn für die 90 Tage nach der ersten Bestellung jedes Kunden.

**Du erkennst, dass es geklappt hat, wenn** du eine Rohgewinn-Summe für die Gruppe hast.
:::

::: step 4. Berechne die beiden Zahlen
Tipp in deine Tabelle: Wiederkaufsrate `=repeaters/customers` und 90-Tage-Wert `=gross_profit/customers` (nimm die Namen deiner Zellen). Vergleiche den 90-Tage-Wert mit dem Gewinn der ersten Bestellung.

**Du erkennst, dass es geklappt hat, wenn** deine Zahlen die Form des Beispiels haben: ein Prozentsatz und ein Dollarbetrag.
:::

::: step 5. Schreibe deine Regel
Schreib: „Meine maximalen Kosten pro Erstbestellung sind $X.“ Geh vom Gewinn der Erstbestellung aus. Wenn du einen Teil des Wiederkaufswerts mitzählen willst, rechne höchstens die Hälfte des zusätzlichen Gewinns aus Wiederkäufen dazu, und nur wenn es dein Liquiditätsplan erlaubt.

**Du erkennst, dass es geklappt hat, wenn** du eine Zahl dort stehen hast, wo deine Anzeigen-Prüfungen sie sehen.
:::

## Wenn etwas schiefgeht

- **Nicht genug Daten.** Nimm einen längeren Zeitraum oder warte. Rate keine Wiederkaufsrate.
- **Geschenkprodukte haben eine sehr niedrige Wiederkaufsrate.** Das ist normal. Konzentrier dich auf den Gewinn der Erstbestellung und den AOV.
- **E-Mail-Adressen unterscheiden sich bei derselben Person.** Führe sie nach Name und Adresse zusammen, wenn du kannst; sonst nimm den Fehler in Kauf.

::: callout warning
Ausgaben auf Basis des künftigen Werts brauchen heute Geld. Erhöh die Werbeausgaben nie allein wegen des LTV, wenn dein 13-Wochen-Liquiditätsplan es nicht trägt.
:::

::: checklist LTV

- Ich habe die Bestellungen einer 90-Tage-Gruppe exportiert
- Ich habe die Wiederkaufsrate berechnet
- Ich habe den 90-Tage-Wert berechnet
- Ich habe meine maximalen Kosten pro Erstbestellung aufgeschrieben
  :::

::: assignment note Mein Kundenwert
Schreib deine Wiederkaufsrate, den 90-Tage-Wert und die maximalen Kosten pro Erstbestellung auf.
:::
