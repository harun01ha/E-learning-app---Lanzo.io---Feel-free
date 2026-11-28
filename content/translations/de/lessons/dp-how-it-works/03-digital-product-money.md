---
slug: digital-product-money
title: "Wie das Geld funktioniert: Gebühren, Rückerstattungen und ehrliche Zahlen"
summary: Wohin jeder Dollar eines Verkaufs geht, warum niedrige Preise viele Käufer:innen brauchen und wie Rückerstattungen und Steuern verändern, was dir bleibt.
outcome: Du kannst berechnen, was dir von einem Verkauf bleibt und wie viele Verkäufe pro Monat dein Ziel wirklich braucht.
estCostText: Kostenlos
---

::: why
In Videos heißt es oft: „$27 mal 13 Verkäufe am Tag sind $10.000 im Monat.“ Die Rechnung stimmt; die Wirklichkeit ist anders. Die meisten neuen Produkte machen am Anfang sehr wenige Verkäufe. Wenn du deine echten Zahlen kennst, schützt das dein Geld und deine Motivation.
:::

## Wohin ein Verkauf geht (Beispiel)

Du verkaufst einen Leitfaden für $27 im kostenlosen Payhip-Tarif an eine Käufer:in in den USA.

| Posten                                                   | Betrag (Beispiel)   |
| -------------------------------------------------------- | ------------------- |
| Preis                                                    | $27.00              |
| Payhip-Gebühr (5 % im kostenlosen Tarif)                 | −$1.35              |
| Karten- oder PayPal-Abwicklung (etwa 2,9 % + $0.30)      | −$1.08              |
| **Du behältst**                                          | **etwa $24.57**     |

Bei manchen Käufer:innen kommen Umsatzsteuer oder MwSt. obendrauf. Bei Payhip wird die digitale MwSt. der EU und des Vereinigten Königreichs von Payhip eingezogen und abgeführt, sie ist also nicht dein Geld und taucht nicht in deinem Auszahlungsbetrag auf.

::: image dp-how-it-works-03-d.png
Wohin ein Verkauf über $27 im kostenlosen Payhip-Tarif geht. Beispielzahlen.
:::

## Wann ein bezahlter Tarif Sinn ergibt

Der Plus-Tarif von Payhip kostet $29 im Monat und senkt die Gebühr auf 2 %. Das spart 3 % der Verkäufe, lohnt sich also erst ab etwa **$970 Umsatz pro Monat** ($29 ÷ 0,03). Bis dahin bleib im kostenlosen Tarif.

## Die ehrliche Verkaufsrechnung

Schreibe dein Ziel als Verkäufe pro Monat auf, nicht pro Tag:

- Ziel: $500 extra im Monat
- Du behältst etwa $24.50 pro Verkauf
- Du brauchst etwa **21 Verkäufe im Monat**

Stell jetzt die echte Frage: _Wie viele Leute müssen mein Produkt sehen, damit ich 21 Verkäufe bekomme?_ Wenn 1 bis 3 von 100 Besucher:innen kaufen (eine Beispielspanne, kein Versprechen), brauchst du etwa 700 bis 2.100 Besucher:innen auf deiner Produktseite pro Monat. Darum geht es in dieser Route größtenteils darum, gefunden zu werden.

## Rückerstattungen

Manche Käufer:innen werden eine Rückerstattung verlangen. Plane dafür:

- Lege vor deinem ersten Verkauf eine klare Rückerstattungs-Regel fest (Phase 8 zeigt, wie).
- In der EU können Käufer:innen meist innerhalb von 14 Tagen widerrufen, außer sie haben an der Kasse zugestimmt, den Download sofort zu bekommen und dieses Recht zu verlieren (Phase 2 erklärt das).
- Ein Produkt, das klar ist und tut, was die Seite sagt, bekommt sehr wenige Rückerstattungsanfragen.

## Los geht's, Schritt für Schritt

::: step 1. Baue die Verkaufstabelle
Öffne eine Tabelle und nenne ein Blatt „Ein Verkauf“. Tippe in A1 bis B1: Posten, Betrag. Tippe in A2 „Preis“ und in B2 `27`. In A3 „Plattformgebühr 5 %“ und in B3 `=-0.05*B2`. In A4 „Kartengebühr“ und in B4 `=-(0.029*B2+0.3)`. In A5 „Ich behalte“ und in B5 `=SUM(B2:B4)`. Wenn deine Tabelle ein Komma als Dezimaltrennzeichen nutzt, tippe `;` statt `,` zwischen die Teile einer Formel.

**Du merkst, dass es geklappt hat, wenn** B5 etwa 24,57 zeigt.
:::

::: step 2. Nutze deinen eigenen Preis
Ändere B2 auf einen Preis, den du verlangen könntest. Schreibe auf, was du behältst.

**Du merkst, dass es geklappt hat, wenn** du weißt, was du pro Verkauf in Dollar behältst.
:::

::: step 3. Berechne dein Verkaufsziel
Tippe in A8 „Ziel pro Monat“ mit 500 in B8. Tippe in A9 „Nötige Verkäufe“ und in B9 `=ROUNDUP(B8/B5,0)`. Mach es noch einmal mit einem Ziel von 100.

**Du merkst, dass es geklappt hat, wenn** ein Ziel von 500 bei einem Preis von 27 21 Verkäufe zeigt und 100 5 Verkäufe.
:::

::: step 4. Berechne die Besucher:innen
Tippe in A10 „Besucher:innen bei 1 von 100“ und in B10 `=B9*100`. Tippe in A11 „Besucher:innen bei 3 von 100“ und in B11 `=ROUNDUP(B9/0.03,0)`.

**Du merkst, dass es geklappt hat, wenn** du 2.100 und 700 Besucher:innen für 21 Verkäufe siehst.
:::

::: step 5. Prüfe den Plus-Tarif
Tippe in A13 „Verkäufe pro Monat, ab denen sich Plus lohnt“ und in B13 `=29/0.03`.

**Du merkst, dass es geklappt hat, wenn** B13 etwa 967 zeigt und du sagen kannst, dass du im kostenlosen Tarif bleibst, bis deine Verkäufe das erreichen.
:::

## Wenn etwas schiefgeht

- **Deine Zahlen wirken zu klein.** Sie sind echt. Erhöhe den Preis, füge ein zweites Produkt hinzu oder arbeite daran, wie Leute dich finden.
- **Die Gebühren sind auf deiner Plattform anders.** Ersetze 5 % und 2,9 % + $0.30 durch die Gebühren, die deine Plattform auf ihrer Preisseite zeigt.

::: callout warning
Rechne nie mit Einnahmen, bevor sie angekommen sind. Zahlungsplattformen können bei neuen Verkäufer:innen Geld zurückhalten, und Rückerstattungen und Rückbuchungen werden später abgezogen. Gib Geld aus, das du erhalten hast, nicht Verkäufe, die du erwartest.
:::

::: check Du behältst etwa $24.50 pro Verkauf und willst $500 im Monat. Wie viele Verkäufe im Monat sind das?

- [ ] Etwa 5 :: Das sind etwa $122.
- [x] Etwa 21 :: Richtig. Frag jetzt, wie viele Besucher:innen das braucht.
- [ ] Etwa 100 :: Das wären etwa $2,450.
      :::

::: check Wann rechnet sich der Plus-Tarif von Payhip für $29?

- [ ] Ab dem ersten Verkauf :: Er kostet bei wenigen Verkäufen mehr, als er spart.
- [x] Ab etwa $970 Umsatz im Monat :: Richtig. Bis dahin bleib im kostenlosen Tarif.
      :::

::: checklist Bevor du weitermachst

- Ich kann berechnen, was mir von einem Verkauf bleibt
- Ich kenne mein Monatsziel in Anzahl der Verkäufe
- Ich weiß ungefähr, wie viele Besucher:innen das braucht
  :::

::: assignment note Deine Zahlen
Wähle einen Beispielpreis für dein Produkt. Berechne mit der Tabelle oben, was du pro Verkauf behältst und wie viele Verkäufe pro Monat ein erstes Ziel von $100 und dann $500 erreichen würden.
:::
