---
slug: fbm-score-and-choose
title: "Bewerte deine Ideen und wähle ein Produkt (und warum wir nicht mit Wiederverkauf anfangen)"
summary: Schicke deine Shortlist durch eine Bewertungstabelle und beide Gewinn-Tabs, verstehe, warum der Wiederverkauf anderer Marken ein schlechter erster Schritt ist, und wähle das Produkt mit der besten Wertung.
outcome: Du hast ein Produkt gewählt, das am besten bewertet wurde, mit FBM die Gewinnrichtlinien erfüllt und alle Checks bestanden hat.
estCostText: Kostenlos
---

::: why
Nach all der Recherche ist es verlockend, die Idee zu wählen, die dir am besten gefällt. Eine einfache Wertung hält die Entscheidung ehrlich, und die Gewinntabelle hat das letzte Wort.
:::

## Warum nicht andere Marken weiterverkaufen?

Manche Verkäufer kaufen Markenprodukte in großen Mengen (Wholesale) oder in Geschäften (Arbitrage) und verkaufen sie bei Amazon weiter. Das wirkt leichter, weil Produkt und Angebot schon existieren. Für ein erstes Business fangen wir nicht damit an:

- **Markengenehmigung:** Viele Marken sind genehmigungspflichtig, und du brauchst Rechnungen von zugelassenen Lieferanten, um sie zu verkaufen.
- **Echtheitsbeschwerden:** Eine Marke kann dich melden, und mit schwachen Unterlagen ist dein Konto in Gefahr.
- **Preiskämpfe:** Du teilst ein Angebot mit allen anderen Wiederverkäufern, und das günstigste gewinnt oft.
- **Nichts zum Aufbauen:** Dir gehören weder die Marke noch das Angebot noch die Bewertungen.

Deine eigene Marke braucht länger zum Start, aber alles, was du aufbaust, gehört dir. Das lehrt diese Route.

## Die Bewertungstabelle

Bewerte jede Idee, die alle Checks bestanden hat, von 1 (schwach) bis 5 (stark):

| Faktor                            | Gewicht | So sieht eine 5 aus                                            |
| --------------------------------- | :-----: | -------------------------------------------------------------- |
| FBM-Gewinn (Marge)                |    3    | 30 % oder mehr nach Werbung                                    |
| Versanddifferenz gegenüber FBA    |    2    | FBM kostet deutlich weniger als die FBA-Gebühr                 |
| Nachfrage                         |    2    | Stetige Verkäufe bei mehreren Produkten der ersten Seite       |
| Platz zum Mithalten               |    2    | Mehrere Top-Produkte mit wenigen Bewertungen                   |
| FBM in der Nische akzeptiert      |    1    | Mehrere vom Verkäufer versendete Angebote auf der ersten Seite |
| Ein Problem, das du lösen kannst  |    1    | Eine klare, wiederholte Beschwerde                             |
| Leicht zu packen und zu versenden |    1    | Ein Karton, robust, keine besondere Handhabung                 |

**Gesamt = Wertung × Gewicht, aufaddiert.** Diese Gewichte sind Richtlinien dieser Route.

## Wähle

1. Sortiere deine Ideen nach Gesamtwertung.
2. Prüfe die beste Idee gegen die Gewinnrichtlinien: **20 % Marge nach Werbung** und **100 % ROI** mit FBM.
3. Wenn sie besteht, ist das dein Produkt. Wenn nicht, probiere die nächste.
4. Wenn keine besteht, geh zurück zum Ideensammeln. Das ist normal und billiger, als ein schwaches Produkt zu wählen.

## Mach es, Schritt für Schritt

::: step 1. Baue den Wertungs-Tab
Füge einen Tab namens „Wertung“ hinzu. Schreibe in A1 bis B1: Faktor, Gewicht. Schreibe in A2 bis A8 die sieben Faktoren und in B2 bis B8 die Gewichte: 3, 2, 2, 2, 1, 1, 1. Schreibe in C1, D1 und E1 die Namen deiner drei besten Ideen.

**Du erkennst, dass es geklappt hat, wenn** die sieben Faktoren, ihre Gewichte und drei Ideennamen dastehen.
:::

::: step 2. Bewerte jede Idee von 1 bis 5
Schreibe für jede Idee und jeden Faktor in C2:E8 eine Wertung von 1 bis 5 und nutze dabei die Spalte „So sieht eine 5 aus“. Nutze deine Zahlen aus früheren Lektionen für Gewinn, Versanddifferenz, Nachfrage und Konkurrenz.

**Du erkennst, dass es geklappt hat, wenn** jede Zelle von C2 bis E8 eine Zahl zwischen 1 und 5 enthält.
:::

::: step 3. Addiere die Summen
Schreibe in A9 „Gesamt“. Schreibe in C9 `=SUMPRODUCT($B$2:$B$8,C2:C8)` und kopiere es nach rechts in D9 und E9. Wenn deine Tabelle ein Komma als Dezimaltrennzeichen nutzt, tippe `;` statt `,` zwischen den Teilen einer Formel. Mehr als 60 kann ein Produkt nicht erreichen.

**Du erkennst, dass es geklappt hat, wenn** eine Testidee mit den Wertungen 4, 3, 4, 3, 3, 2, 5 eine Summe von 42 ergibt.
:::

::: step 4. Teste den Gewinner gegen die Gewinnregeln
Öffne deinen FBM-Tab mit dem Gewinner. Schreibe in eine Zelle `=IF(AND(L2>=0.2,M2>=1),"Bestanden","Durchgefallen")` und nutze dabei deine Zellen für Marge und ROI.

**Du erkennst, dass es geklappt hat, wenn** die Zelle für die beste Idee Bestanden oder Durchgefallen anzeigt.
:::

::: step 5. Wähle und schreibe es auf
Wenn die beste Idee besteht, schreibe „Gewähltes Produkt“ mit Gesamtwertung, Marge, ROI und Versanddifferenz. Wenn sie durchfällt, probiere die nächste Idee oder geh zurück zum Ideensammeln.

**Du erkennst, dass es geklappt hat, wenn** ein einziges gewähltes Produkt mit seinen vier Zahlen notiert ist oder eine Notiz, dass du zurückgehst, um mehr Ideen zu finden.
:::

## Wenn etwas schiefgeht

- **Zwei Ideen liegen gleichauf.** Nimm die mit der höheren Margen-Wertung.
- **Du willst ständig Wertungen ändern.** Schreibe auf, warum du deinen Favoriten magst, lass dann die Wertungen in Ruhe und vertraue der Tabelle.
- **Keine Idee besteht.** Das ist normal. Geh zurück zur Ideen-Lektion. Das ist billiger, als mit einem schwachen Produkt zu starten.

::: callout tip
Wenn deine beste Idee mit FBA mehr einbringt als mit FBM, ist das nützlich zu wissen. Du kannst sie trotzdem verkaufen, mit unserer Amazon-FBA-Route oder später als Hybrid (die Phase „Prime, FBA und dein zweites Produkt“).
:::

::: callout mistake
Ändere die Wertungen nicht, bis dein Favorit gewinnt. Wenn du merkst, dass du es willst, schreibe auf, warum du ihn magst, und vertraue dann der Tabelle.
:::

::: check Warum fängt diese Route nicht mit dem Wiederverkauf anderer Marken an?

- [ ] Es ist illegal :: Mit den richtigen Unterlagen ist es legal.
- [x] Markengenehmigung, Echtheitsbeschwerden, Preiskämpfe und nichts Eigenes zum Aufbauen :: Richtig. Deine eigene Marke braucht länger, aber sie gehört dir.
      :::

::: check Keine deiner Ideen schafft 20 % Marge nach Werbung und 100 % ROI. Was jetzt?

- [ ] Trotzdem die beste nehmen :: Ein schwaches Produkt kostet mehr als weitere Recherche.
- [x] Zurück zum Ideensammeln :: Richtig. Das ist normal und billiger, als ein schwaches Produkt zu wählen.
      :::

::: checklist Meine Entscheidung

- Ich weiß, warum diese Route nicht mit dem Wiederverkauf anfängt
- Ich habe jede Idee bewertet, die die Checks bestanden hat
- Meine beste Idee erreicht mit FBM 20 % Marge und 100 % ROI
- Ich habe mein gewähltes Produkt und seine wichtigsten Zahlen aufgeschrieben
  :::

::: assignment note Mein Produkt
Schreibe dein gewähltes Produkt auf, seine Gesamtwertung, seine FBM-Marge und seinen ROI, seine Versanddifferenz gegenüber FBA und die Beschwerde, die du lösen wirst.
:::
