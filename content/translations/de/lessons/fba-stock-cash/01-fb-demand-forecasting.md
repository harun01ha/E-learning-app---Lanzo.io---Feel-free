---
slug: fb-demand-forecasting
title: Nachfrageprognose
summary: "Schätze mit deinem eigenen Verkaufsverlauf, den Jahreszeiten und geplanten Aktionen, wie viele Stücke du jeden Monat verkaufst."
outcome: "Du hast in einer einfachen Tabelle eine Prognose für 6 Monate in Stück für dein bestes Produkt."
estCostText: Kostenlos
---

::: why
Wenn dir die Ware ausgeht, verlierst du Verkäufe und ein Ranking, für das du Monate gebraucht hast. Wenn du zu viel bestellst, liegt dein Geld im Lager und zahlt Gebühren. Eine einfache Prognose ist die Grundlage für jede Bestandsentscheidung, die du ab jetzt triffst.
:::

## Eine Prognose, die du in 30 Minuten machst

1. **Basis:** deine durchschnittlichen Stücke pro Tag in den letzten 30 Tagen, ohne die Tage, an denen nichts auf Lager war.
2. **Trend:** vergleiche mit den 30 Tagen davor. Wächst es, bleibt es gleich oder fällt es?
3. **Saison:** sieh dir die Verkäufe vom letzten Jahr an oder die Suchtrends für dein Keyword im Product Opportunity Explorer.
4. **Pläne:** addiere die zusätzlichen Stücke, die du von Aktionen, Gutscheinen oder neuer Werbung erwartest.

| Monat | Basis pro Tag | Saisonfaktor | Zusatz durch Plan | Prognose in Stück |
| ----- | ------------- | ------------ | ----------------- | ----------------- |
| Jan   | 10            | 0.8          | 0                 | 248               |
| Nov   | 10            | 1.6          | 150               | 630               |

Prognose = Basis × Tage × Saisonfaktor + Zusatz durch Plan.

## Mach es, Schritt für Schritt

::: step 1. Exportiere deine Verkäufe

1. Wähle in **Reports** (Berichte), **Business Reports** (Geschäftsberichte), **Detail Page Sales and Traffic by Child Item** (Verkäufe und Traffic der Detailseite nach Kind-Artikel) die letzten 90 Tage und klicke auf **Download (.csv)** (Herunterladen).
2. Oder nutze **Inventory** (Bestand), **Restock Inventory** (Bestand auffüllen) für die Stücke der letzten 30 Tage.

**Du erkennst, dass es geklappt hat, wenn** du 90 Tage verkaufte Stücke hast.
:::

::: step 2. Nimm die Tage ohne Bestand heraus

1. Markiere Tage mit Bestand null und nimm sie heraus.
2. Bilde den Durchschnitt der Stücke pro Tag nur aus den Tagen mit Bestand. Beispiel: 1,260 Stück / 84 Tage mit Bestand = 15 pro Tag.

**Du erkennst, dass es geklappt hat, wenn** du einen sauberen Tagesdurchschnitt hast.
:::

::: step 3. Fülle die 6-Monats-Tabelle

1. Monate in Zeilen: täglicher Basisdurchschnitt x Tage x Saisonfaktor (zum Beispiel 1.5 für November).
2. Addiere Wachstum, wenn du mehr Werbung planst.

**Du erkennst, dass es geklappt hat, wenn** deine 6-Monats-Tabelle Stück pro Monat enthält.
:::

::: step 4. Vergleiche mit dem Nachbestell-Vorschlag von Amazon

1. Öffne **Restock Inventory** und vergleiche die empfohlene Menge mit deiner.
2. Schreib auf, warum sie sich unterscheiden.

**Du erkennst, dass es geklappt hat, wenn** du den Unterschied kennst.
:::

## Wenn etwas schiefgeht

- **Zu wenig Daten:** Nimm 30 Tage und prüfe jeden Monat neu.
- **Saisonverlauf unbekannt:** Nutze Google Trends oder Daten der Kategorie.
- **Prognose zu hoch:** Fang niedrig an und bestelle früher nach.
- **Tage ohne Bestand verdecken die Nachfrage:** Schätze sie über die Sitzungen.

::: callout tip
Aktualisiere die Prognose jeden Monat. Eine Prognose, die du aktualisierst, ist mehr wert als eine perfekte, die du nie anfasst.
:::

::: checklist Prognose

- Verkäufe exportiert
- Tage ohne Bestand herausgenommen
- 6-Monats-Tabelle fertig
  :::

::: assignment note Meine Prognose
Schreib deine Prognose in Stück für die nächsten 6 Monate für dein bestes Produkt.
:::
