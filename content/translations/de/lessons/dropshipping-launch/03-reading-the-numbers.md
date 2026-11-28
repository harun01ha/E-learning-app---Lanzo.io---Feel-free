---
slug: reading-the-numbers
title: "Die Zahlen lesen"
summary: "Vergleiche deine echten Kosten pro Kauf mit deinem Break-even, finde heraus, wo Leute abspringen, und verstehe, was jedes Muster bedeutet."
outcome: "Du hast die Kosten pro Kauf deines Tests mit deinem Break-even verglichen und den schwächsten Schritt in deinem Funnel gefunden."
estCostText: "Kostenlos"
---

::: why
Nach ein paar Tagen hast du echte Zahlen. Die Frage ist nicht „Sind die Zahlen gut?“, sondern „**Wo** liegt das Problem und lässt es sich beheben?“. Wenn du die Schritte der Reihe nach liest, wird aus einem verwirrenden Bericht eine klare Antwort.
:::

## Bevor du anfängst

- **Deine Test-Tabelle** mit mindestens **drei Tagen** Daten.
- **Dein Break-even und dein Ziel** aus dem Tab Testplan.
- **Ads Manager** (oder das Werbetool deiner Plattform) mit den Test-Spalten.
- **20 Minuten.**

## Schritt 1: die Geldfrage

Aus der Summenzeile deiner Tabelle:

**Echte Kosten pro Kauf = gesamte Werbeausgaben ÷ Shopify-Bestellungen aus dem Test**

Vergleiche sie mit deinem Break-even (BE) und deinem Ziel aus der Lektion „Deine Break-even-Kosten pro Kauf“.

| Ergebnis                              | Bedeutung                                                                               |
| ------------------------------------- | --------------------------------------------------------------------------------------- |
| Auf oder unter deinem **Ziel**        | Der Test funktioniert mit diesem Budget. Starkes Signal                                 |
| Zwischen Ziel und **BE**              | Nah dran. Kleine Verbesserungen könnten ihn profitabel machen                           |
| Über dem BE, aber bis zu 1,5 × BE     | Noch nicht profitabel. Suche unten den schwachen Schritt                                |
| Mehr als 1,5 × BE oder keine Verkäufe | Es funktioniert nicht. Der schwache Schritt zeigt dir, ob du ändern oder stoppen sollst |

## Schritt 2: finde den schwachen Schritt

Lies den Funnel von oben nach unten. Das sind **grobe Richtwerte**, die in dieser Route für kleine Tests mit günstigen Produkten genutzt werden, keine Benchmarks der Plattformen; deine eigenen Ergebnisse werden abweichen.

| Schritt                     | Berechne                                 | Grober Richtwert für diese Route            | Wenn er schwach ist, schau auf …                                                                    |
| --------------------------- | ---------------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Leute halten an und klicken | Link-CTR                                 | Etwa 1 % oder mehr                          | Das Video, besonders die ersten 2 Sekunden (siehe „Hooks und kurze Skripte, die ehrlich verkaufen“) |
| Die Seite lädt              | Aufrufe der Zielseite ÷ Link-Klicks      | Die meisten Klicks werden zu Seitenaufrufen | Ladegeschwindigkeit, schwere Apps, große Bilder                                                     |
| Besucher wollen es          | In den Warenkorb ÷ Aufrufe der Zielseite | Ein paar Prozent oder mehr                  | Preis, Fotos, Text der Produktseite, Lieferzeit                                                     |
| Käufer schließen ab         | Käufe ÷ In den Warenkorb                 | Grob ein Drittel oder mehr                  | Überraschung bei den Versandkosten, Vertrauen, Zahlungsarten, Fehler im Checkout                    |

## Häufige Muster

- **Niedrige CTR, alles andere gut:** dein Video lässt die Leute nicht anhalten. Neue Hooks, gleiches Produkt.
- **Gute CTR, wenige In-den-Warenkorb:** die Leute sind neugierig, aber die Seite überzeugt sie nicht. Vergleiche Preis, Fotos und Lieferzeit mit der Konkurrenz.
- **Viele In-den-Warenkorb, wenige Käufe:** etwas im Checkout schreckt sie ab. Teste den Checkout auf deinem Handy; prüfe die Versandzeile und die Gesamtsumme.
- **Alles schwach:** Vielleicht passen Produkt oder Angebot nicht zu dieser Zielgruppe. Das ist ein gültiges Ergebnis.

::: callout warning
Kleine Zahlen schwanken stark. Bei 2 Käufen verändert ein Kauf mehr oder weniger deine Kosten pro Kauf enorm. Triff Entscheidungen auf Basis des **ganzen Tests** und sieh frühe Zahlen als Hinweise.
:::

::: callout tip
In Shopify gibt es unter **Analytics → Reports** (Analysen → Berichte) einen Bericht zu Sitzungen und Conversion, der denselben Funnel aus Sicht deines Shops zeigt (Sitzungen, in den Warenkorb gelegt, Checkout erreicht, gekauft). Vergleiche ihn mit deinem Werbetool.
:::

## Mach es in deiner Tabelle

::: step 1. Füge einen Tab „Auswertung“ hinzu

1. Füge deiner Gewinntabelle einen Tab mit dem Namen **Auswertung** hinzu.
2. Tippe in Spalte A: Gesamtausgaben, Shopify-Bestellungen, Echte Kosten pro Kauf, Break-even, Ziel, Link-CTR, Rate der Seitenaufrufe, Rate In-den-Warenkorb, Abgeschlossene Checkouts.
3. Tippe in B1 und B2 `='Test-Tabelle'!B2` und `='Test-Tabelle'!F2`. Tippe in B3 `=IF(B2=0,"keine Verkäufe",B1/B2)`. Wenn deine Tabelle ein Komma für Dezimalstellen nutzt, tippe zwischen den Teilen `;` statt `,`. Kopiere in B4 und B5 dein BE und dein Ziel.

**Du erkennst, dass es geklappt hat, wenn** B3 dieselben Kosten pro Kauf zeigt wie die Summenzeile deiner Tabelle.
:::

::: step 2. Fülle den Funnel aus
Kopiere aus deinem Werbetool, für die letzten drei Tage oder den ganzen Test: Impressionen, Link-Klicks, Aufrufe der Zielseite, In den Warenkorb, Checkouts und Käufe. Berechne dann: CTR = Klicks ÷ Impressionen, Rate der Seitenaufrufe = Aufrufe der Zielseite ÷ Klicks, Rate In-den-Warenkorb = Warenkorb ÷ Seitenaufrufe, abgeschlossene Checkouts = Käufe ÷ Warenkorb.

**Du erkennst, dass es geklappt hat, wenn** die vier Raten in B6 bis B9 stehen und du jede mit der Referenztabelle oben vergleichen kannst.
:::

::: step 3. Benenne den schwachen Schritt
Finde die niedrigste Rate im Vergleich zum Richtwert. Schreibe einen Satz: „Mein schwächster Schritt ist … weil … bei … liegt und etwa bei … liegen sollte.“ Wähle dann das passende Muster aus der Liste oben.

**Du erkennst, dass es geklappt hat, wenn** du in einem Satz sagen kannst, was du reparieren musst und wo.
:::

## Wenn etwas schiefgeht

- **Du hast weniger als 100 Klicks.** Die Raten sind nur Rauschen. Lass den Test bis zu deinen Stopp-Regeln laufen, bevor du entscheidest.
- **Käufe im Werbetool und in Shopify unterscheiden sich stark.** Nimm die Shopify-Bestellungen für das Geld und die Zahlen des Werbetools nur, um Anzeigen zu vergleichen. Prüfe, dass das Tracking noch feuert.
- **Jeder Schritt wirkt schwach.** Das ist ein gültiges Ergebnis. Geh zur Lektion über die Entscheidung.

::: assignment note Deine Zahlen gelesen
Schreibe nach mindestens 3 Tagen auf: Gesamtausgaben, Shopify-Bestellungen, echte Kosten pro Kauf, dein BE und dein Ziel, in welcher Zeile der Geldtabelle du bist, und den schwächsten Schritt deines Funnels mit der Zahl, die ihn zeigt.
:::
