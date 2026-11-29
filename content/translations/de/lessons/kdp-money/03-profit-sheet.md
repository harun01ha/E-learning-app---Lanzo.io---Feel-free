---
slug: kdp-profit-sheet
title: Gewinnblatt pro Buch
summary: Baue ein einfaches Blatt, das für jedes Buch zeigt, was es gekostet hat, was es eingebracht hat und ob es sich schon bezahlt gemacht hat.
outcome: Du hast ein Gewinnblatt mit echten Zahlen für dein erstes Buch.
estCostText: Kostenlos (Google Sheets oder Excel)
---

::: why
Tantiemen allein sagen nicht, ob ein Buch funktioniert. Ein Buch, das $300 eingebracht, aber $400 für Cover, Probedrucke und Anzeigen gekostet hat, liegt noch im Minus. Ein Blatt pro Buch zeigt das echte Bild und hilft dir zu entscheiden, wo du als Nächstes Zeit investierst.
:::

## Zwei Tabs

**Tab 1: Kosten (eine Zeile pro Kostenpunkt)**

| Datum      | Buch            | Posten                  | Betrag |
| ---------- | --------------- | ----------------------- | ------ |
| 2026-11-02 | The Calm Budget | Cover-Designer*in       | $80    |
| 2026-11-10 | The Calm Budget | Probeexemplar + Versand | $9     |
| 2026-11-20 | The Calm Budget | Amazon-Ads-Test         | $70    |

**Tab 2: Monatsergebnisse (eine Zeile pro Buch und Monat)**

| Monat   | Buch            | Einheiten (E-Book / Taschenbuch) | KENP-Seiten | Tantiemen (endgültig) | Anzeigenausgaben | Sonstige Kosten | Gewinn |
| ------- | --------------- | -------------------------------- | ----------- | --------------------- | ---------------- | --------------- | ------ |
| 2026-11 | The Calm Budget | 12 / 5                           | 3.400       | $55                   | $70              | $89             | −$104  |

_Nur Beispielzahlen. Sie sind keine typischen oder zu erwartenden Ergebnisse._

Formel für den Gewinn: **Tantiemen − Anzeigenausgaben − sonstige Kosten**.

## Füge eine laufende Summe hinzu

Füge eine Spalte **„Summe bisher“** hinzu, die den Gewinn Monat für Monat addiert. Liegt sie über null, hat das Buch das **wieder eingespielt**, was du dafür ausgegeben hast.

## Tipps (unsere Faustregel)

- Nimm die **endgültigen** Tantiemen aus Prior Months' Royalties (Tantiemen früherer Monate), nicht die Schätzung im Dashboard.
- Schreib **deine eigene Zeit** in eine Notiz (aufgewendete Stunden). Es sind keine Barkosten, aber sie helfen dir beim Vergleich der Bücher.
- Behalte pro Buch eine Zeile, auch für Monate mit $0. Eine flache Linie ist eine nützliche Information.

::: callout mistake
Privates Geld und Buchgeld vermischen. Nutze ein eigenes Bankkonto oder zumindest eine eigene Karte für die Buchkosten. Das macht das Blatt und deine Steuern viel einfacher.
:::

## So geht's, Schritt für Schritt

::: step 1. Lege zwei Tabs an

1. Tab 1 „Kosten“: Datum, Buch, Posten (Cover, Lektorat, Anzeigen, Tools), Betrag.
2. Tab 2 „Tantiemen“: Monat, Buch, E-Book, Taschenbuch, KENP, Summe.

**Du erkennst den Erfolg daran, dass** beide Tabs existieren.
:::

::: step 2. Füge eine laufende Summe hinzu

1. Gewinn bis heute = Summe der Tantiemen - Summe der Kosten, pro Buch.
2. Beispiel aus der Lektion: Kosten $300, dann Tantiemen von $70-89 im Monat = Gewinnschwelle etwa im Monat 4.

**Du erkennst den Erfolg daran, dass** sich die laufende Summe aktualisiert.
:::

::: step 3. Trag echte Zahlen ein

1. Trag jeden Kostenpunkt anhand der Belege und die Tantiemen jedes Monats aus dem Payments-Bericht ein.
2. Vergleiche die Summe mit deiner Bank.

**Du erkennst den Erfolg daran, dass** echte Zahlen eingetragen sind.
:::

::: step 4. Prüfe jeden Monat

1. Aktualisiere am 1. mit dem Download der Royalties.
2. Schreib einen Satz zu jedem Buch.

**Du erkennst den Erfolg daran, dass** deine monatliche Überprüfung in deinem Kalender steht.
:::

## Wenn etwas schiefgeht

- **Kosten vergessen:** Such in deinem Bankkonto nach Buch-Tools.
- **Schätzungen und endgültige Zahlen:** Aktualisiere, wenn ausgezahlt wurde.
- **Anzeigenkosten:** Lade sie aus der Amazon-Ads-Abrechnung herunter.
- **Viele Bücher:** eine Zeile pro Buch und Monat.

::: checklist Gewinnblatt läuft

- Kosten-Tab mit allen bisherigen Kosten
- Monatsergebnis-Tab mit endgültigen Tantiemen
- Spalte mit laufender Summe
- Nach dem 15. jedes Monats aktualisiert
  :::

::: assignment note Mein Gewinnblatt
Schreib die Gesamtkosten deines Buchs, die gesamten Tantiemen und die laufende Summe bisher auf.
:::
