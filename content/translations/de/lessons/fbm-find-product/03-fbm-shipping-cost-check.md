---
slug: fbm-shipping-cost-check
title: "Der Versandkosten-Check: Gewicht, Größe und Zonen, bevor du dich entscheidest"
summary: Schätze mit echten Rechnern der Versanddienstleister, dem Volumengewicht und einer weit entfernten Zone, was der Versand jeder Idee kostet, und vergleiche es mit der FBA-Gebühr.
outcome: Jede deiner besten Ideen hat in deiner Tabelle eine geschätzte Packgröße, ein berechnetes Gewicht, einen Etikettenpreis und eine FBA-Gebühr.
estCostText: Kostenlos
---

::: why
Der Versand ist nach dem Produkt selbst meist dein größter Kostenpunkt, und ihn bestimmt der Karton, nicht das Produkt. Zwei Ideen mit gleichem Preis können sehr verschiedene Gewinne haben, sobald du weißt, was der Versand quer durchs Land jeweils kostet.
:::

## Drei Dinge bestimmen den Preis

1. **Berechnetes Gewicht:** das höhere aus dem echten Gewicht und dem **Volumengewicht** des gepackten Kartons.
2. **Zone:** wie weit das Paket reist. Im Festland der USA reichen die Zonen von 1 (in der Nähe) bis 8 (quer durchs Land).
3. **Service:** Bodenversand ist am günstigsten; schnellere Services kosten mehr.

## Volumengewicht 2026

Versanddienstleister berechnen große, leichte Kartons so, als wären sie schwerer:

**Volumengewicht (lb) = Länge × Breite × Höhe (Zoll) ÷ Teiler**

| Versanddienstleister | Teiler                                       | Wann er gilt                             |
| -------------------- | -------------------------------------------- | ---------------------------------------- |
| USPS                 | **139** seit dem 12. Juli 2026 (vorher 166)  | Pakete über 1 Kubikfuß (1.728 Kubikzoll) |
| UPS                  | 139 für Tagestarife, 166 für Endkundentarife | Alle Pakete                              |

USPS rundet außerdem jede Seite jetzt **auf** den nächsten ganzen Zoll **auf**, eine Seite mit 14,1 Zoll zählt also als 15.

**Beispiel** (ausgedacht, um die Methode zu zeigen): Ein Kochgeschirr-Set wiegt gepackt 11 lb, in einem Karton von 16 × 12 × 10 Zoll. Volumen: 1.920 Kubikzoll, mehr als 1 Kubikfuß. Volumengewicht: 1.920 ÷ 139 = 13,8, also werden **14 lb** berechnet, nicht 11. Ein Karton von 15 × 12 × 9 (1.620 Kubikzoll) läge unter 1 Kubikfuß, deshalb würde USPS die echten 11 lb berechnen.

## Dein Check, für jede Idee

1. **Schätze Packgröße und Gewicht.** Nutze das Angebot eines ähnlichen Produkts (Amazon zeigt Artikelgewicht und -größe) und rechne etwa 1 Zoll pro Seite und etwas Gewicht für die Verpackung dazu.
2. **Berechne das berechnete Gewicht** mit der Formel oben.
3. **Hole einen Etikettenpreis** aus dem Online-Rechner des Versanddienstleisters (USPS, UPS) für deine Postleitzahl in eine weit entfernte Zone, zum Beispiel von der Ostküste nach Kalifornien.
4. **Hole die FBA-Gebühr** für dieselbe Größe und dasselbe Gewicht aus Amazons **Revenue Calculator** (Umsatzrechner).
5. **Trage beides in deine Gewinntabelle ein** (Tabs FBM und FBA).

| Idee | Packgröße | Echtes Gewicht | Berechnetes Gewicht | Etikett, weite Zone | FBA-Gebühr |
| ---- | --------- | -------------- | ------------------- | ------------------- | ---------- |
|      |           |                |                     |                     |            |

## Mach es, Schritt für Schritt

::: step 1. Baue den Versand-Tab
Füge in deiner Tabelle einen Tab namens „Versand“ hinzu. Schreibe in Zeile 1: Idee, Länge, Breite, Höhe, Echtes Gewicht (lb), Volumen, Berechnetes Gewicht, Etikett weite Zone, FBA-Gebühr, Differenz. Schreibe das erste Beispiel in Zeile 2: `Kochgeschirr-Set`, 16, 12, 10, 11.

**Du erkennst, dass es geklappt hat, wenn** Zeile 2 den Namen und die vier Zahlen enthält.
:::

::: step 2. Füge die Formeln hinzu
Schreibe in F2 `=ROUNDUP(B2,0)*ROUNDUP(C2,0)*ROUNDUP(D2,0)`. Schreibe in G2 `=IF(F2>1728,MAX(E2,ROUNDUP(F2/139,0)),E2)`. Schreibe in J2 `=I2-H2` (FBA-Gebühr minus dein Etikett: Eine positive Zahl heißt, dass der Versand mit FBM günstiger ist). Wenn deine Tabelle ein Komma als Dezimaltrennzeichen nutzt, tippe `;` statt `,` zwischen den Teilen einer Formel.

**Du erkennst, dass es geklappt hat, wenn** F2 beim Kochgeschirr-Beispiel 1.920 anzeigt und G2 14.
:::

::: step 3. Teste die Grenze
Füge eine zweite Zeile mit 15, 12, 9 und 11 lb hinzu. Prüfe das Ergebnis.

**Du erkennst, dass es geklappt hat, wenn** F3 1.620 anzeigt und G3 11, weil der Karton unter 1 Kubikfuß liegt, also unter 1.728 Kubikzoll.
:::

::: step 4. Hole einen echten Etikettenpreis
Wähle deine beste Idee. Schätze die Packgröße (Produkt plus 1 Zoll pro Seite) und das Gewicht. Öffne die Website von USPS oder UPS und nutze den Online-Preisrechner: Gib eine Postleitzahl in deiner Nähe als Start und eine Postleitzahl quer durchs Land als Ziel ein, dann Größe und Gewicht. Schreibe den günstigsten Bodenversandpreis in H.

**Du erkennst, dass es geklappt hat, wenn** H einen Preis für eine weit entfernte Zone enthält, nicht für deine eigene Stadt.
:::

::: step 5. Hole die FBA-Gebühr und vervollständige die Tabelle
Öffne Amazons Revenue Calculator (du hast ihn im schnellen Erfolgserlebnis benutzt), suche ein ähnliches Produkt und schreibe seine Amazon-Fulfillment-Gebühr in I. Wiederhole Schritt 4 und 5 für deine besten 5 Ideen.

**Du erkennst, dass es geklappt hat, wenn** fünf Zeilen einen Etikettenpreis, eine FBA-Gebühr und eine Differenz haben und du die Idee mit der größten Differenz nennen kannst.
:::

## Wenn etwas schiefgeht

- **Der Rechner des Versanddienstleisters nimmt deine Größe nicht.** Runde jede Seite auf einen ganzen Zoll auf und versuche es noch einmal.
- **Ein Etikett kostet bei jeder Idee mehr als die FBA-Gebühr.** Dann passt FBM nicht zu diesen Produkten. Probiere schwerere oder sperrigere Ideen oder wechsle zu FBA.
- **Du kennst das gepackte Gewicht nicht.** Wiege zu Hause einen ähnlichen Artikel und rechne 5 bis 10 Prozent für den Karton dazu.

::: callout tip
Etiketten, die du über Amazons Buy Shipping oder eine Versand-App kaufst, sind meist günstiger als der Endkundenpreis auf der Website des Versanddienstleisters. Für diesen Check reichen Endkundenpreise: Wenn die Idee dort funktioniert, funktioniert sie später besser.
:::

::: callout mistake
Rechne den Versand nicht in die Nachbarzone. Deine Käufer sitzen im ganzen Land, also plane mit einer weit entfernten Zone und sieh nahe Bestellungen als Bonus.
:::

::: check Ein Produkt mit 11 lb wird in einem großen Karton mit 14 lb Volumengewicht versendet. Was wird berechnet?

- [ ] 11 lb :: Versanddienstleister berechnen das höhere der beiden.
- [x] 14 lb :: Richtig. Ein etwas kleinerer Karton kann bei jeder Bestellung Geld sparen.
      :::

::: check Was bestimmt den Etikettenpreis?

- [ ] Nur das Gewicht des Produkts :: Karton und Entfernung zählen auch.
- [x] Berechnetes Gewicht, Zone (Entfernung) und Service :: Richtig. Den Versand bestimmt der Karton, nicht nur das Produkt.
      :::

::: checklist Mein Versand-Check

- Ich habe für jede meiner besten Ideen Packgröße und Gewicht geschätzt
- Ich habe das berechnete Gewicht mit dem richtigen Teiler ausgerechnet
- Ich habe für jede einen Etikettenpreis für eine weite Zone geholt
- Ich habe für jede die FBA-Gebühr aus dem Revenue Calculator geholt
- Beides steht in meiner Gewinntabelle
  :::

::: assignment note Meine Versandtabelle
Füge deine Tabelle mit deinen besten 5 Ideen ein und schreibe, welche die größte Differenz zugunsten von FBM hat.
:::
