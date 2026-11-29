---
slug: fba-money-on-one-product
title: "Das Geld bei einem Produkt: Landed Cost, Amazon-Gebühren, Werbung und dein Gewinn"
summary: "Füg deiner Gewinntabelle ein FBA-Blatt hinzu und rechne ein Beispielprodukt Zeile für Zeile durch."
outcome: "Deine Gewinntabelle zeigt Gewinn, Marge und Rendite eines FBA-Beispielprodukts nach allen Gebühren."
estCostText: "Kostenlos (Google Sheets oder Excel)"
---

::: why
Ein Produkt, das für 25 $ verkauft wird und in der Herstellung 4 $ kostet, sieht nach einem tollen Geschäft aus. Nach Amazons Gebühren, Versand und Werbung können 5 $ übrig bleiben, oder weniger. Diese Tabelle ist das Werkzeug, mit dem du in der Phase „Ein Produkt finden“ jede Produktidee annimmst oder verwirfst, deshalb lohnt es sich, sie einmal richtig zu machen.
:::

## Zwei Begriffe, die du brauchst

- **Landed Cost (Einstandskosten):** was eine Einheit dich kostet, bis sie bei Amazon ankommt. Das ist der Fabrikpreis plus Fracht, Einfuhrzoll und eine eventuelle Inspektion, geteilt durch die Stückzahl.
- **Return on Investment (ROI, Kapitalrendite):** Gewinn ÷ Landed Cost. Er zeigt, wie hart jeder Dollar Ware arbeitet.

## Füg deiner Gewinntabelle ein FBA-Blatt hinzu

Öffne die Gewinntabelle aus der Phase „Das Geld in einfachen Zahlen“ und füg ein Blatt namens „FBA“ hinzu. Eine Zeile pro Produkt, mit diesen Spalten:

| Spalte                 | Was hineinkommt                                                           |
| ---------------------- | ------------------------------------------------------------------------- |
| A. Produkt             | Name und Größe                                                            |
| B. Preis               | Was der Käufer zahlt                                                      |
| C. Landed Cost         | Fabrikpreis + Fracht + Zoll + Inspektion, pro Einheit                     |
| D. Verkaufsgebühr      | Kategorie-% × B (mindestens 0.30 $)                                       |
| E. Versandgebühr       | Aus dem Revenue Calculator                                                |
| F. Eingangsverteilung  | Pro Einheit, je nach deiner Versandwahl                                   |
| G. Lagerung            | Kubikfuß pro Einheit × Monatssatz × Monate, die sie voraussichtlich liegt |
| H. Werbung pro Einheit | Dein Werbebudget ÷ Einheiten, die du voraussichtlich verkaufst            |
| I. Puffer für Probleme | Ein kleiner Anteil von B für Retouren und beschädigte Einheiten           |
| J. Gesamtkosten        | C + D + E + F + G + H + I                                                 |
| K. Gewinn              | B − J                                                                     |
| L. Marge               | K ÷ B                                                                     |
| M. ROI                 | K ÷ C                                                                     |

## Ein durchgerechnetes Beispiel

**Jede Zahl zum Produkt ist ein Beispiel**, ausgedacht, um die Methode zu zeigen. Die Amazon-Gebührensätze sind die von 2026 aus der Gebührenlektion.

Das Produkt: ein Set wiederverwendbarer Silikonbeutel für Lebensmittel. Preis 24.99 $. Es wiegt in seinem Karton 12 oz, und der Karton misst 10 × 8 × 2 Zoll.

**Zuerst die Größenstufe.** Die kürzeste Seite (2 Zoll) ist länger als 0.75 Zoll, also ist es **großes Standardmaß**, nicht kleines Standardmaß. Das große Standardmaß nutzt das Volumengewicht: 10 × 8 × 2 ÷ 139 = 1.15 lb, etwa 18.4 oz. Das ist mehr als die echten 12 oz, also berechnet Amazon so, als wöge es 18.4 oz.

| Posten                                                  | Beispiel    |
| ------------------------------------------------------- | ----------- |
| Preis (B)                                               | 24.99 $     |
| Landed Cost (C): 2.80 $ Fabrik + 1.40 $ Fracht und Zoll | 4.20 $      |
| Verkaufsgebühr (D): 15 % × 24.99                        | 3.75 $      |
| Versandgebühr (E): großes Standardmaß, 16 bis 20 oz     | 5.22 $      |
| Eingangsverteilung (F): ein Standort                    | 0.35 $      |
| Lagerung (G): 0.093 Kubikfuß × 0.78 $ × 2 Monate        | 0.14 $      |
| Werbung pro Einheit (H)                                 | 3.00 $      |
| Puffer für Probleme (I): 3 % × 24.99                    | 0.75 $      |
| **Gesamtkosten (J)**                                    | **17.41 $** |
| **Gewinn (K)**                                          | **7.58 $**  |
| **Marge (L)**                                           | **30 %**    |
| **ROI (M)**                                             | **180 %**   |

Etwa 7.50 $ pro Einheit nach Werbung. Ohne Werbung wären es 10.58 $, aber fast kein neues Produkt verkauft sich zu Beginn auf Amazon ohne etwas Werbung.

::: callout tip
Sieh dir an, was das Volumengewicht bewirkt hat: Wäre der Karton 1 Zoll flacher (10 × 8 × 1), fiele das Volumengewicht auf etwa 9 oz. Amazon würde dann nach den echten 12 oz berechnen: 4.35 $ statt 5.22 $, das spart 0.87 $ pro Einheit. **Kleinere Verpackung ist eine der einfachsten Möglichkeiten, den FBA-Gewinn zu steigern.**
:::

::: image fba-how-it-works-05-d.png
Das durchgerechnete Beispiel als Bild: wohin jeder Teil des Preises von 24.99 $ geht. Beispielzahlen.
:::

## So gehst du vor, Schritt für Schritt

::: step 1. Lege das Blatt und die Überschriften an
Füg deiner Gewinntabelle ein Blatt „FBA“ hinzu. Tipp in Zeile 1 die 13 Überschriften A bis M aus der Tabelle oben ein.

**Du erkennst, dass es geklappt hat, wenn** A1 bis M1 die Überschriften in der richtigen Reihenfolge enthalten.
:::

::: step 2. Tipp das Beispiel in Zeile 2 ein
Tipp A2 „Silikon-Lebensmittelbeutel“, B2 24.99, C2 `=2.8+1.4`, E2 5.22, F2 0.35, G2 0.14, H2 3.

**Du erkennst, dass es geklappt hat, wenn** Zeile 2 diese Werte zeigt.
:::

::: step 3. Füg die Formeln hinzu
Tipp D2 `=ROUND(0.15*B2,2)`, I2 `=ROUND(0.03*B2,2)`, J2 `=C2+D2+E2+F2+G2+H2+I2`, K2 `=B2-J2`, L2 `=K2/B2`, M2 `=K2/C2` ein. Formatiere L2 und M2 als Prozent. Wenn deine Tabelle ein Komma für Dezimalzahlen nutzt, tipp zwischen den Teilen der Formel `;` statt `,`, zum Beispiel `=ROUND(0.15*B2;2)`.

**Du erkennst, dass es geklappt hat, wenn** J2 17.41 ist, K2 7.58, L2 etwa 30 % und M2 180 %.
:::

::: step 4. Teste die Kartongröße
Kopier Zeile 2 in Zeile 3. Ändere E3 auf 4.35 (die Gebühr, wenn der Karton 1 Zoll flacher ist). Sieh dir den neuen Gewinn an.

**Du erkennst, dass es geklappt hat, wenn** K3 etwa 0.87 $ höher ist als K2.
:::

::: step 5. Trag ein echtes Produkt ein
Kopier Zeile 2 in Zeile 4. Nimm ein Produkt aus dem Schnellerfolg, hol seine Gebühren aus dem Revenue Calculator, schätz die Landed Cost auf etwa ein Viertel des Preises und ersetz die Zahlen. Prüf es anhand der Richtwerte: Marge 20 % oder mehr, ROI 100 % oder mehr, Preis 15 $ bis 50 $.

**Du erkennst, dass es geklappt hat, wenn** du siehst, ob dein Produkt die drei Richtwerte erfüllt.
:::

## Wenn etwas schiefgeht

- **Deine Summen weichen um ein paar Cent ab.** Das ist Rundung. Prüf, ob du die Formeln wie gezeigt verwendet hast.
- **Die Marge liegt unter 20 %.** Senk die Landed Cost, erhöh den Preis oder wähl einen kleineren Karton, bevor du die Idee fallen lässt.

## Vergiss den Monatsplan nicht

Der Professional-Plan kostet 39.99 $ im Monat, egal was du verkaufst. Bei 100 Verkäufen im Monat sind das 0.40 $ pro Einheit; bei 20 Verkäufen 2.00 $ pro Einheit. Füg dafür unter deiner Tabelle eine Zeile hinzu.

## Unsere Richtwerte für ein erstes Produkt

- **Mindestens 20 % Marge** nach Werbung.
- **Mindestens 100 % ROI**: Jeder 1 $ Ware bringt mindestens 1 $ Gewinn zurück.
- **Ein Preis zwischen etwa 15 $ und 50 $.** Unter 15 $ fressen die Gebühren den Großteil des Preises. Über 50 $ kostet die Ware mehr im Einkauf und Retouren tun mehr weh.

Das sind Richtwerte dieses Kurses, keine Amazon-Regeln. Ein Produkt kann auch außerhalb funktionieren, aber es ist riskanter für einen ersten Versuch.

::: callout mistake
Lass Werbung und den Puffer für Probleme nicht weg, damit die Zahlen besser aussehen. Deine Tabelle soll dich schützen, nicht dir gefallen.
:::

::: check Was sind „Landed Cost“?

- [ ] Nur der Fabrikpreis :: Das lässt Fracht, Zoll und Inspektion aus.
- [x] Was dich eine Einheit kostet, bis sie bei Amazon ankommt :: Richtig. Fabrikpreis plus Fracht, Zoll und Inspektion, pro Einheit.
      :::

::: check Wie berechnest du den ROI?

- [ ] Preis ÷ Landed Cost :: Der Preis ist kein Gewinn.
- [x] Gewinn ÷ Landed Cost :: Richtig. Er zeigt, wie hart jeder Dollar Ware arbeitet.
      :::

::: checklist Meine FBA-Gewinntabelle

- Mein FBA-Blatt hat alle 13 Spalten
- Ich habe das Beispiel nachgebaut und 7.58 $ Gewinn und 30 % Marge erhalten
- Ich weiß, warum das Beispiel großes Standardmaß ist und nicht kleines
- Ich habe eine Zeile für die monatliche Plangebühr hinzugefügt
- Ich habe einen kleineren Karton ausprobiert und gesehen, wie sich die Gebühr ändert
  :::

::: assignment note Mein Beispiel in Zahlen
Ändere zwei Zahlen im Beispiel (zum Beispiel den Preis und die Kartongröße) und schreib den neuen Gewinn, die Marge und den ROI auf. Welche Änderung hat den größten Unterschied gemacht?
:::
