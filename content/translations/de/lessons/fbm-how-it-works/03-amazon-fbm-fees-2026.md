---
slug: amazon-fbm-fees-2026
title: "Alle Amazon-FBM-Gebühren 2026 und die Kosten, die die FBA-Gebühren ersetzen"
summary: Wisse genau, was Amazon einem FBM-Händler berechnet, und welche Versand-, Verpackungs- und Retourenkosten du statt der Lagergebühren von Amazon selbst zahlst.
outcome: Du hast eine Liste aller Amazon-Gebühren und aller eigenen Kosten für eine FBM-Bestellung.
estCostText: Kostenlos
---

::: why
FBM hat weniger Amazon-Gebühren als FBA, und deshalb wirkt es billig. Aber du übernimmst die Kosten, die vorher Amazons Lager getragen haben. Wenn du nur Amazons Seite zählst, belügt dich deine Gewinntabelle.
:::

## Was Amazon dir berechnet

| Gebühr                                  | Wie viel                                                                                                                            | Wann                       |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| **Professional-Tarif**                  | $39.99 im Monat                                                                                                                     | Jeden Monat                |
| _oder_ Individual-Tarif                 | $0.99 pro verkauftem Artikel, keine Monatsgebühr                                                                                    | Bei jedem Verkauf          |
| **Verkaufsprovision**                   | Ein Anteil an der **Gesamtsumme**, die der Käufer zahlt, Artikel **plus Versand**. 15 % in den meisten Kategorien, mindestens $0.30 | Bei jedem Verkauf          |
| **Bearbeitungsgebühr für Erstattungen** | Amazon behält 20 % der Verkaufsprovision, bis zu $5                                                                                 | Bei jeder Erstattung       |
| Werbung                                 | Was du ausgeben willst                                                                                                              | Optional, aber meist nötig |

Für Einsteiger, die mehr als etwa 40 Artikel im Monat verkaufen, ist der Professional-Tarif günstiger, und du brauchst ihn für Anzeigen und die meisten Berichte.

## Schritt für Schritt

::: step 1. Öffne ein Gebühren-Blatt
Füge in deiner Gewinntabelle ein Tabellenblatt namens „FBM-Gebühren“ hinzu. Schreib in A1 und B1: Posten, Betrag. Schreib in Spalte A ab Zeile 2 nach unten: Preis, Verkaufsprovision, Versandetikett, Verpackung, Rückstellung für Retouren, Deine Zeit, Summe eigene Kosten und Amazon-Kosten.

**So erkennst du, dass es geklappt hat:** Das Blatt zeigt sieben Bezeichnungen in Spalte A.
:::

::: step 2. Fülle eine Beispielbestellung aus
Nimm deine Produktidee oder das Beispiel eines Artikels für $24.99. Schreib den Preis in B2. Tippe in B3 `=MAX(0.3,0.15*B2)` für die Verkaufsprovision (nimm den Prozentsatz deiner Kategorie, wenn er nicht 15 % beträgt). Tippe dann Schätzwerte in B4 (Etikett, zum Beispiel 6.5), B5 (Verpackung, zum Beispiel 0.4) und B7 (deine Zeit: Minuten mal Stundensatz geteilt durch 60, zum Beispiel `=5*15/60`). Tippe in B6 `=0.04*B2` als Rückstellung für Retouren.

Wenn deine Tabelle das Komma als Dezimalzeichen nutzt, tippe zwischen den Teilen der Formel `;` statt `,`.

**So erkennst du, dass es geklappt hat:** B3 zeigt bei einem Preis von 24.99 den Wert 3.7485 (gerundet 3.75).
:::

::: step 3. Addiere und vergleiche
Tippe in B8 `=SUM(B3:B7)`. Tippe in B9 `=B2-B8` und beschrifte A9 mit „Bleibt vor Anzeigen und Ware“. Schau dir die Zahl an.

**So erkennst du, dass es geklappt hat:** B8 zeigt im Beispiel etwa 12.90 und B9 etwa 12.09.
:::

::: step 4. Wähle deinen Tarif
Tippe in A11 „Artikel pro Monat, die ich erwarte“. Tippe in B11 eine Zahl. Tippe in B12 `=IF(B11*0.99>39.99,"Professional","Individual")`. Die Gewinnschwelle liegt bei etwa 40 Artikeln, denn 40 mal $0.99 sind $39.60.

**So erkennst du, dass es geklappt hat:** Die Zelle zeigt bei 50 „Professional“ und bei 20 „Individual“.
:::

::: step 5. Teste den Versandtrick
Ändere B2 auf 20 und füge eine Versandzeile mit 5 als „zahlt der Käufer“ hinzu: Die Verkaufsprovision auf 25 ist dieselbe wie bei einem Artikel für $25. Tippe `=MAX(0.3,0.15*25)` in eine freie Zelle und vergleiche sie mit der Provision für einen Artikel für $20 mit kostenlosem Versand.

**So erkennst du, dass es geklappt hat:** Du kannst in einem Satz sagen, warum Versandkosten die Verkaufsprovision nicht senken.
:::

## Wenn etwas schiefgeht

- **Deine Summe wirkt zu niedrig.** Vielleicht hast du die Rückstellung für Retouren oder deine Zeit weggelassen. Beides sind echte Kosten.
- **Du findest den Prozentsatz deiner Kategorie nicht.** Nimm vorerst 15 % als sichere Schätzung und such ihn vor dem Einstellen auf der Gebührenseite in Seller Central heraus.
- **Eine Formel zeigt einen Fehler.** Prüfe, dass Zahlen ohne Dollarzeichen in der Zelle stehen und dass Formeln mit `=` beginnen.

::: callout tip
Weil die Verkaufsprovision den Versand einschließt, kostet $5 Versand auf einen Artikel für $20 dieselbe Provision wie ein Artikel für $25 mit kostenlosem Versand. Nimm, was Käufer lieber mögen: meist kostenlosen Versand.
:::

## Was Amazon dir nicht berechnet

Keine FBA-Versandgebühr, keine monatliche Lagergebühr, keine Gebühr für die Einlagerung, keinen Aufschlag für Altbestand und keinen Treibstoffzuschlag von 3,5 % (der gilt für Amazons Versandgebühren, nicht für deine).

## Was du stattdessen zahlst

| Kosten                                | Was das ist                                                                                                      |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Versandetiketten**                  | Pro Bestellung, nach Gewicht, Größe und Entfernung (Zone)                                                        |
| **Verpackung**                        | Versandtasche oder Karton, Klebeband, Füllmaterial, Etikettenpapier                                              |
| **Retourenetiketten**                 | In den meisten Kategorien musst du vorfrankierte Retourenetiketten anbieten und zahlst sie oft selbst            |
| **Deine Zeit**                        | Zusammenstellen, Verpacken, Nachrichten, Retouren. Gib ihr einen Preis, auch wenn du dir noch kein Gehalt zahlst |
| **Lagerung**                          | Zu Hause kostenlos, oder eine Monatsgebühr, wenn du später einen 3PL nutzt                                       |
| **Verlorene oder beschädigte Pakete** | Manche sind durch Paketdienste oder Amazons Anträge gedeckt, manche nicht                                        |

Paketdienste rechnen bei größeren Kartons auch nach **Volumengewicht** ab, so wie Amazon bei FBA. Ein großer, leichter Karton kann im Versand mehr kosten, als sein echtes Gewicht vermuten lässt.

::: callout mistake
Setz deine eigene Zeit nicht mit null an. Wenn FBM nur Gewinn macht, weil du umsonst arbeitest, übersteht es den Tag nicht, an dem du Hilfe brauchst.
:::

::: check Worauf basiert die Verkaufsprovision bei FBM?

- [ ] Nur auf dem Artikelpreis :: Sie schließt den Versand ein.
- [x] Auf der Gesamtsumme, die der Käufer zahlt: Artikel plus Versand :: Richtig. $5 Versand auf einen Artikel für $20 kosten also dieselbe Provision wie $25 mit kostenlosem Versand.
      :::

::: check Welche Kosten zahlst du bei FBM statt der Lagergebühren von Amazon?

- [ ] Die FBA-Versandgebühr :: Sie wird bei FBM-Bestellungen nicht berechnet.
- [x] Versandetiketten, Verpackung und Retourenetiketten :: Richtig. Zähl sie mit, sonst belügt dich deine Gewinntabelle.
      :::

::: checklist Meine FBM-Gebühren

- Ich kenne die beiden Tarife und weiß, welchen ich brauche
- Ich weiß, dass die Verkaufsprovision den Versand einschließt
- Ich kenne die Bearbeitungsgebühr für Erstattungen
- Ich habe meine eigenen Kosten aufgelistet: Etiketten, Verpackung, Retouren, Zeit
- Ich weiß, dass Paketdienste nach Volumengewicht abrechnen können
  :::

::: assignment note Meine Gebührenliste
Liste alle Amazon-Gebühren und alle eigenen Kosten für eine Bestellung deiner Produktidee auf, mit einer groben Schätzung für jeden eigenen Posten.
:::
