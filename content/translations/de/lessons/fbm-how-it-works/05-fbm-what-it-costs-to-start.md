---
slug: fbm-what-it-costs-to-start
title: "Was der Start kostet: ein erstes FBM-Budget und deine Stopp-Regel"
summary: Erstelle ein Startbudget für FBM, von Mustern über Versandmaterial bis zu Start-Anzeigen, plane einen Puffer ein und lege die Stopp-Regel fest, die dein Geld schützt.
outcome: Du hast ein schriftliches FBM-Startbudget, einen Puffer und ein Maximum, das du nicht überschreitest, verglichen mit dem Geld, das du verlieren kannst.
estCostText: Kostenlos (Google Sheets oder Excel)
---

::: why
Die meisten, denen das Geld ausgeht, haben nicht zu viel für Ware ausgegeben. Sie haben die kleinen Kosten drumherum vergessen oder weitergezahlt, obwohl ein Test klar nicht funktionierte. Ein schriftliches Budget mit einer harten Obergrenze verhindert beides.
:::

## Das Beispielbudget

Dasselbe Beispielprodukt wie in der letzten Lektion, mit einer ersten Bestellung von 400 Stück. **Alle Preise für Produkt, Fracht, Dienstleistungen und Material sind Beispiele**; die Preise von Amazon, USPTO und GS1 sind echte Preise von 2026.

| Posten                               | Beispielkosten  | Hinweise                                                                                                     |
| ------------------------------------ | --------------- | ------------------------------------------------------------------------------------------------------------ |
| Muster von 3 Lieferanten             | $150            | Etwa $50 pro Muster mit Expressversand                                                                       |
| Erste Bestellung: 400 Stück × $2.80  | $1,120          | Viele Fabriken nehmen für eine erste Bestellung 300 bis 500 Stück an                                         |
| Fracht und Einfuhrzoll bis zu dir    | $560            | Hängt von Größe, Luft- oder Seefracht und Zöllen ab (Phase „Ware ins Haus holen und den Versand einrichten“) |
| Qualitätskontrolle                   | $300            | Eine Prüfung in der Fabrik, bevor du den Rest zahlst                                                         |
| Barcode (ein GS1-US-GTIN)            | $30             | Einmalig, keine Verlängerung                                                                                 |
| Produktfotos                         | $200            | Oder weniger, wenn du lernst, selbst zu fotografieren                                                        |
| Verpackungs- und Etikettendesign     | $100            | Mit kostenlosen Werkzeugen auch $0                                                                           |
| Markenanmeldung (USPTO, eine Klasse) | $350            | Nötig für Brand Registry                                                                                     |
| Professional-Tarif, 3 Monate         | $120            | $39.99 im Monat                                                                                              |
| Versandmaterial für 100 Bestellungen | $60             | Versandtaschen, Klebeband, Etikettenpapier                                                                   |
| Regale und eine Paketwaage           | $100            | Lass weg, was du schon hast                                                                                  |
| Start-Anzeigen                       | $750            | Etwas mehr als mit FBA, weil es kein Prime-Zeichen gibt                                                      |
| **Zwischensumme**                    | **$3,840**      |                                                                                                              |
| Puffer, 10 %                         | $384            | Für Überraschungen: ein zweites Muster, ein Preisanstieg, ein beschädigtes Paket                             |
| **Summe**                            | **etwa $4,225** |                                                                                                              |

Versandetiketten stehen nicht im Budget, weil jedes aus dem Verkauf bezahlt wird, den es verschickt. Halte trotzdem auf deinem Konto Geld für mindestens einen Monat Etiketten bereit.

## Schritt für Schritt

::: step 1. Kopiere die Tabelle
Öffne deine Tabelle und füge ein Blatt namens „Startbudget“ hinzu. Tippe in A1 bis C1: Posten, Beispielkosten, Meine Kosten. Kopiere die 12 Postennamen aus der Tabelle nach A2 bis A13 und die Beispielkosten nach B2 bis B13 (nur Zahlen, ohne Dollarzeichen).

**So erkennst du, dass es geklappt hat:** 12 Zeilen sind gefüllt, und Spalte B enthält Zahlen.
:::

::: step 2. Füge die Summen mit Formeln hinzu
Tippe in A14 „Zwischensumme“ und in B14 `=SUM(B2:B13)`. Tippe in A15 „Puffer 10 %“ und in B15 `=ROUND(B14*0.1,0)`. Tippe in A16 „Summe“ und in B16 `=B14+B15`. Mach dasselbe in Spalte C für deine eigenen Zahlen.

Wenn deine Tabelle das Komma als Dezimalzeichen nutzt, tippe zwischen den Teilen der Formel `;` statt `,`.

**So erkennst du, dass es geklappt hat:** B14 zeigt 3,840, B15 zeigt 384 und B16 zeigt 4,224 (die Lektion rundet auf etwa $4,225).
:::

::: step 3. Trag deine eigenen Preise ein
Ersetze in den nächsten Lektionen die Beispielpreise in Spalte C durch echte Angebote. Tippe vorerst für jede Zeile eine erste Schätzung und schreib „Schätzung“ oder „Angebot“ in Spalte D, damit du siehst, was noch geschätzt ist. Tippe 0 für alles, was du schon besitzt.

**So erkennst du, dass es geklappt hat:** Jede Zeile in Spalte C hat eine Zahl, und Spalte D sagt „Schätzung“ oder „Angebot“.
:::

::: step 4. Schreib deine Grenze auf und vergleiche
Tippe in A18 „Geld, das ich verlieren kann“ und trag deine Zahl in B18 ein. Tippe in A19 „Reicht es?“ und in B19 `=IF(C16<=B18,"Ja","Nein")`.

**So erkennst du, dass es geklappt hat:** B19 zeigt Ja oder Nein. Wenn dort Nein steht, ändere das Produkt, die Stückzahl oder deinen Plan, bevor du Geld ausgibst.
:::

::: step 5. Schreib die Stopp-Regel auf
Schreib unter die Tabelle zwei Zeilen: „Maximum: “ und die Zahl aus C16, sowie „Kontrollpunkt: wenn meine Start-Anzeigen aufgebraucht sind“. Speichere die Tabelle.

**So erkennst du, dass es geklappt hat:** Beide Zeilen stehen im Blatt, und du könntest sie einem Freund zeigen.
:::

## Wenn etwas schiefgeht

- **Die Summe liegt weit über dem, was du dir leisten kannst.** Reduziere die Stückzahl auf das Minimum der Fabrik, wähle ein günstigeres Produkt oder spare länger. Schließ die Lücke nicht mit Kredit.
- **Du kannst eine Zeile noch nicht beziffern.** Lass die Beispielzahl stehen und markiere sie mit „Schätzung“. Eine Schätzung in der Tabelle ist besser als eine leere Zelle.
- **SUM zeigt 0.** Vielleicht sind deine Zahlen als Text gespeichert. Tippe sie ohne Symbole neu ein.

::: callout tip
Gegenüber FBA sparst du Amazons Kosten für Einlagerung, Vorbereitung und Lagerung, aber du zahlst Versandmaterial und wahrscheinlich mehr Anzeigen. Bei einem kleinen, leichten Produkt liegen die Startbudgets am Ende nah beieinander. Der echte Unterschied steckt im Gewinn pro Stück, den du in der letzten Lektion berechnet hast.
:::

## Guthaben

Amazons New Seller Incentives (Anreize für neue Händler) bieten Guthaben mit Fristen, zum Beispiel Anzeigenguthaben und ein Vine-Guthaben, sobald du in Brand Registry bist. Manche sind an FBA gebunden, prüfe also, welche für ein vom Händler versendetes Angebot gelten, bevor du mit ihnen rechnest. Sieh sie als Bonus, nie als Teil des Budgets.

## Erstelle dein eigenes Budget

1. Kopiere die Tabelle in ein Blatt namens „Startbudget“.
2. Ersetze jeden Beispielpreis durch deinen eigenen, sobald du in den Phasen von „Einen Lieferanten finden“ bis „Ware ins Haus holen und den Versand einrichten“ Angebote bekommst.
3. Behalte den Puffer von 10 %. Immer.
4. Schreib unter die Summe das Geld, das du verlieren kannst: einen Betrag, der deine Miete, deine Rechnungen und deine Ersparnisse nicht berühren würde, wenn er weg wäre.

::: callout warning
Wenn deine Summe **höher** ist als das Geld, das du verlieren kannst, fang noch nicht an. Bestelle weniger Stück (nicht unter dem, was die Fabrik annimmt), wähle ein günstigeres Produkt oder spare länger. Schließ die Lücke nicht mit Kredit.
:::

## Deine Stopp-Regel

Bevor du irgendetwas ausgibst, schreib zwei Zahlen auf:

- **Dein Maximum.** Das Meiste, was du für dieses erste Produkt ausgibst, einschließlich Korrekturen und Nachbestellungen. Unser Richtwert: dein Gesamtbudget plus Puffer, nicht mehr.
- **Dein Kontrollpunkt.** Wenn deine Start-Anzeigen aufgebraucht sind (Phase „Dein Produkt starten“), entscheidest du: behalten, ändern oder aufhören. Vorher keine weitere Ware und keine weiteren Anzeigen.

::: callout mistake
Bestelle nicht 2,000 Stück, nur um einen niedrigeren Stückpreis zu bekommen. Bei FBM liegen sie alle bei dir zu Hause. Bestelle klein, beweise, dass es sich verkauft, und bestelle dann mehr.
:::

::: check Welche Kosten bringt ein FBM-Budget mit, die FBA nicht hat?

- [ ] Eine Marke und einen Barcode :: Beide Routen brauchen die.
- [x] Versandmaterial, Regale und eine Waage :: Richtig. Und etwas mehr für Start-Anzeigen ohne Prime.
      :::

::: check Dein Test funktioniert klar nicht. Was bewirkt die harte Obergrenze des Budgets?

- [ ] Nichts, du machst weiter, bis es klappt :: So geht Leuten das Geld aus.
- [x] Sie sagt dir, wann du aufhören musst, Geld auszugeben :: Richtig. Ein schriftliches Budget mit harter Obergrenze schützt dich.
      :::

::: checklist Mein Startbudget

- Mein Blatt „Startbudget“ hat jede Zeile, auch den Puffer von 10 %
- Ich habe das Geld, das ich verlieren kann, unter die Summe geschrieben
- Meine Summe liegt unter diesem Geld, oder ich habe entschieden, noch nicht anzufangen
- Ich habe mein Maximum und meinen Kontrollpunkt aufgeschrieben
  :::

::: assignment note Mein Budget und meine Stopp-Regel
Schreib deine Budget-Summe, das Geld, das du verlieren kannst, dein Maximum und deinen Kontrollpunkt auf. Schreib dann deine Entscheidung: los geht's, oder noch nicht.
:::
