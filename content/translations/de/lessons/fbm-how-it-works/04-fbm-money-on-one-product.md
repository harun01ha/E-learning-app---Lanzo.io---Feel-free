---
slug: fbm-money-on-one-product
title: "Das Geld bei einem Produkt: deine FBM-Gewinntabelle"
summary: Füge deiner Gewinntabelle ein FBM-Blatt hinzu, rechne ein Beispielprodukt durch und vergleiche es mit FBA, um zu sehen, wann sich Selbstversand wirklich lohnt.
outcome: Deine Gewinntabelle zeigt Gewinn, Marge und Rendite eines FBM-Beispielprodukts, neben dem FBA-Ergebnis für dasselbe Produkt.
estCostText: Kostenlos (Google Sheets oder Excel)
---

::: why
FBM ist für manche Produkte richtig und für andere falsch, und das erfährst du nur über die Zahlen. Diese Tabelle ist das Werkzeug, mit dem du in der Phase „Ein FBM-freundliches Produkt finden“ jede Produktidee annimmst oder verwirfst.
:::

## Zwei Begriffe, die du brauchst

- **Einstandskosten (Landed Cost):** was eine Einheit kostet, wenn sie bei dir zu Hause oder im Lager ankommt: Fabrikpreis plus Fracht, Zoll und Qualitätskontrolle, geteilt durch die Stückzahl.
- **Rendite (ROI, Return on Investment):** Gewinn ÷ Einstandskosten. Wie hart jeder Dollar Ware arbeitet.

## Füge ein FBM-Blatt hinzu

Öffne die Gewinntabelle aus der Phase „Das Geld in einfachen Zahlen“ und füge ein Blatt namens „FBM“ hinzu:

| Spalte                       | Was hineinkommt                                                               |
| ---------------------------- | ----------------------------------------------------------------------------- |
| A. Produkt                   | Name und Größe                                                                |
| B. Preis                     | Was der Käufer zahlt, Versand inbegriffen                                     |
| C. Einstandskosten           | Fabrik + Fracht + Zoll + Kontrolle, pro Stück                                 |
| D. Verkaufsprovision         | Kategorie-% × B (mindestens $0.30)                                            |
| E. Versandetikett            | Aus Buy Shipping oder einem Angebot des Paketdienstes, für eine typische Zone |
| F. Verpackung                | Versandtasche oder Karton, Klebeband, Füllmaterial, Etikett                   |
| G. Deine Zeit                | Minuten pro Bestellung × dein Stundensatz ÷ 60                                |
| H. Anzeigen pro Stück        | Dein Anzeigenbudget ÷ erwartete Verkäufe                                      |
| I. Rückstellung für Probleme | Ein Anteil von B für Retouren, Retourenetiketten und Schäden                  |
| J. Gesamtkosten              | C + D + E + F + G + H + I                                                     |
| K. Gewinn                    | B − J                                                                         |
| L. Marge                     | K ÷ B                                                                         |
| M. ROI                       | K ÷ C                                                                         |

## Beispiel 1: ein kleines, leichtes Produkt

**Alle Zahlen zum Produkt sind Beispiele**, ausgedacht, um die Methode zu zeigen. Das Produkt: wiederverwendbare Silikon-Lebensmittelbeutel, $24.99 mit kostenlosem Versand, 12 oz in einem Karton von 10 × 8 × 2 Zoll.

| Posten                                       | Beispiel   |
| -------------------------------------------- | ---------- |
| Preis (B)                                    | $24.99     |
| Einstandskosten (C)                          | $4.20      |
| Verkaufsprovision (D): 15 % × 24.99          | $3.75      |
| Versandetikett (E)                           | $6.50      |
| Verpackung (F)                               | $0.40      |
| Deine Zeit (G): 5 Minuten bei $15 pro Stunde | $1.25      |
| Anzeigen pro Stück (H): höher ohne Prime     | $4.50      |
| Rückstellung für Probleme (I): 4 % × 24.99   | $1.00      |
| **Gesamtkosten (J)**                         | **$21.60** |
| **Gewinn (K)**                               | **$3.39**  |
| **Marge (L)**                                | **14 %**   |
| **ROI (M)**                                  | **81 %**   |

Dasselbe Produkt mit FBA (aus dem Beispiel der FBA-Route) brachte **$7.58, eine Marge von 30 %**. Bei einem kleinen, leichten Produkt, das sich oft verkauft, gewinnt meist FBA: Amazon versendet günstiger als du, und das Prime-Zeichen senkt die Anzeigenkosten.

## Beispiel 2: ein schweres Produkt

FBM fängt an zu gewinnen, wenn Produkte schwer oder sperrig werden, weil Amazons Versandgebühren mit dem Gewicht schnell steigen. In einem Beispiel von SellerSprite aus 2026 hatte ein Produkt mit 35 lb, das für $89.99 verkauft wurde, über $50 FBA-Gebühren pro Stück, gegenüber etwa $34 beim Selbstversand. Dieser Unterschied ist der Gewinn.

Rechne dein eigenes Beispiel: Trag dein Produkt in das FBA- und das FBM-Blatt ein. Nutze Amazons **Revenue Calculator** (Umsatzrechner) für die FBA-Gebühr und einen echten Etikettenpreis für FBM.

## Unsere Richtwerte für ein erstes Produkt

Dieselben wie in der FBA-Route: **mindestens 20 % Marge** nach Anzeigen, **mindestens 100 % ROI** und ein Preis zwischen etwa **$15 und $50**. Das sind Richtwerte dieser Route, keine Amazon-Regeln. Beispiel 1 verfehlt sie mit FBM, und genau dafür ist die Tabelle da.

## Schritt für Schritt

::: step 1. Baue die Kopfzeile
Füge in deiner Gewinntabelle ein Blatt namens „FBM“ hinzu. Schreib in Zeile 1, Zellen A1 bis M1, die 13 Spaltennamen aus der Tabelle (Produkt, Preis, Einstandskosten, Verkaufsprovision, Versandetikett, Verpackung, Deine Zeit, Anzeigen pro Stück, Rückstellung für Probleme, Gesamtkosten, Gewinn, Marge, ROI).

**So erkennst du, dass es geklappt hat:** Alle 13 Namen stehen in A1 bis M1, einer pro Zelle.
:::

::: step 2. Tippe Beispiel 1 in Zeile 2
Tippe die Eingaben: A2 `Silikonbeutel`, B2 `24.99`, C2 `4.20`, E2 `6.50`, F2 `0.40`, H2 `4.50`. Tippe dann die Formeln:

- D2: `=MAX(0.3,0.15*B2)`
- G2: `=5*15/60`
- I2: `=0.04*B2`
- J2: `=C2+D2+E2+F2+G2+H2+I2`
- K2: `=B2-J2`
- L2: `=K2/B2` (als Prozent formatieren)
- M2: `=K2/C2` (als Prozent formatieren)

Wenn deine Tabelle das Komma als Dezimalzeichen nutzt, tippe zwischen den Teilen der Formel `;` statt `,`.

**So erkennst du, dass es geklappt hat:** J2 zeigt etwa 21.60, K2 etwa 3.39, L2 14 % und M2 81 %.
:::

::: step 3. Füge den FBA-Vergleich hinzu
Füge eine Zeile 3 mit demselben Produkt unter FBA hinzu: Tippe den Gewinn aus dem Beispiel der FBA-Route ($7.58) in K3 und 30 % in L3 und beschrifte A3 mit „Gleiches Produkt, FBA“. Schau dir die beiden Margen nebeneinander an.

**So erkennst du, dass es geklappt hat:** Du kannst sagen, was für dieses Produkt besser ist und um wie viele Prozentpunkte.
:::

::: step 4. Rechne dein eigenes schweres Produkt
Trag in Zeile 5 eine Idee für ein schwereres Produkt ein (etwa 10 lb). Hol dir die FBA-Gebühr aus Amazons Umsatzrechner (die Lektion zum schnellen Erfolg zeigt, wo) und ein echtes Etikettenangebot für FBM (der Online-Preisrechner eines Paketdienstes reicht). Fülle für die FBM-Zeile dieselben Spalten aus und schreib den FBA-Gewinn in eine zweite Zeile.

**So erkennst du, dass es geklappt hat:** Beide Zeilen haben einen Gewinn, und du weißt, welcher höher ist.
:::

::: step 5. Prüfe die Richtwerte
Tippe in N1 „Erfüllt?“ und in N2 `=IF(AND(L2>=0.2,M2>=1,B2>=15,B2<=50),"Ja","Nein")`. Kopiere sie nach unten in deine anderen Zeilen.

**So erkennst du, dass es geklappt hat:** Beispiel 1 zeigt „Nein“, und du kannst sagen, welche der drei Grenzen es verfehlt (Marge und ROI).
:::

## Wenn etwas schiefgeht

- **Deine Marge zeigt 0.136 statt 14 %.** Wähle die Zelle aus und nutze die Schaltfläche für das Prozentformat.
- **Der ROI ist riesig oder ein Fehler.** Prüfe, dass die Einstandskosten in C stehen und nicht null sind.
- **Dein schweres Produkt macht in beiden Blättern Verlust.** Das ist nützlich: Verwirf es und probiere ein anderes.

::: callout tip
Wiege und miss das **verpackte** Paket, samt Versandtasche. Eine kleinere Tasche, die das Volumengewicht vermeidet, kann mehr sparen als jeder Rabatt, den du aushandelst.
:::

::: callout mistake
Nimm nicht den billigsten Etikettenpreis, den du finden kannst, für die nächste Zone. Nimm eine typische, weiter entfernte Zone, denn Käufer sind im ganzen Land verteilt.
:::

::: check Warum hat die FBM-Tabelle eine Spalte „Deine Zeit“?

- [ ] Sie ist nur optionale Deko :: Deine Zeit ist ein echter Kostenfaktor.
- [x] Jede Bestellung zu verpacken kostet Zeit, und Zeit hat einen Wert :: Richtig. Minuten pro Bestellung × dein Stundensatz.
      :::

::: check Warum sind die Anzeigen pro Stück bei FBM oft höher?

- [x] Ohne das Prime-Zeichen kann es mehr Werbung brauchen, um den Verkauf zu gewinnen :: Richtig. Deshalb nutzt das Beispiel höhere Anzeigenkosten.
- [ ] Amazon berechnet FBM-Händlern mehr pro Klick :: Der Klickpreis ist bei FBM nicht anders.
      :::

::: checklist Meine FBM-Gewinntabelle

- Mein FBM-Blatt hat alle 13 Spalten
- Ich habe Beispiel 1 nachgebaut und $3.39 Gewinn und 14 % Marge erhalten
- Ich habe es mit dem FBA-Ergebnis für dasselbe Produkt verglichen
- Ich weiß, warum schwere Produkte oft besser zu FBM passen
- Ich habe meiner eigenen Zeit einen Wert gegeben
  :::

::: assignment note Mein Beispiel in Zahlen
Wähle eine Idee für ein schwereres Produkt (zum Beispiel etwa 10 lb). Trag sie in beide Blätter ein: die FBA-Gebühr aus Amazons Umsatzrechner und einen echten Etikettenpreis für FBM. Schreib beide Gewinne auf. Welcher gewinnt, und um wie viel?
:::
