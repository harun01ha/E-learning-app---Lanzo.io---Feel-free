---
slug: how-money-moves
title: "Wie Geld fließt und wann du bezahlt wirst"
summary: "Verfolge eine Bestellung von der Karte der Kundschaft bis zu deiner Bank und sieh, warum du Geld brauchst, bevor du etwas verdienst."
outcome: "Du kannst den Geldfluss einer Bestellung zeichnen und kennst deine Liquiditätslücke."
estCostText: Kostenlos
---

::: why
Neue Verkäuferinnen und Verkäufer sind oft überrascht, dass ihnen das Geld ausgeht, während Verkäufe hereinkommen. Das passiert, weil du Werbung und Lieferanten bezahlst, bevor dein Zahlungsanbieter dich auszahlt. Wenn du den Ablauf jetzt siehst, bleibt dir dieser Schock erspart.
:::

## Eine Bestellung, Schritt für Schritt

::: step 1. Du bezahlst die Werbung
Werbeplattformen buchen von deiner Karte ab, während du ausgibst, meistens alle paar Tage oder wenn du ein Abrechnungslimit erreichst. Dieses Geld geht raus, **bevor** jemand kauft.
:::

::: step 2. Die Kundschaft bezahlt
Die Kundschaft zahlt in deinem Shop den vollen Preis. Das Geld geht an deinen **Zahlungsanbieter** (zum Beispiel Shopify Payments oder PayPal), nicht direkt auf dein Bankkonto.
:::

::: step 3. Der Zahlungsanbieter behält seine Gebühr
Ein Prozentsatz plus ein kleiner Festbetrag pro Bestellung. Der Verkauf in ein anderes Land kostet oft extra.
:::

::: step 4. Du bezahlst den Lieferanten
Du bezahlst Produkt und Versand sofort mit deiner eigenen Karte oder deinem Guthaben, damit die Bestellung rausgehen kann.
:::

::: step 5. Der Zahlungsanbieter zahlt dich aus
Nach ein paar Werktagen schickt der Zahlungsanbieter das Geld auf dein Bankkonto. Bei neuen Konten kann es länger dauern, oder Geld wird als Sicherheitsrücklage zurückgehalten.
:::

::: step 6. Ein Teil des Geldes geht wieder raus
Rückerstattungen, Rücksendungen und **Chargebacks** (wenn ein Kunde seine Bank bittet, eine Zahlung rückgängig zu machen) werden von deinem Guthaben abgezogen, manchmal erst Wochen später.
:::

::: image ecommerce-foundations-02-d.png
Geld, das rausgeht (orange), passiert vor der Auszahlung (grün). Der gestrichelte Kasten ist deine Liquiditätslücke.
:::

## Deine Liquiditätslücke

Eine Zeit lang geht Geld raus (Werbung, Lieferant), bevor Geld hereinkommt (Auszahlungen). Dieser Unterschied ist deine **Liquiditätslücke**. Wenn die Verkäufe schnell wachsen, wächst auch die Lücke. Deshalb muss dein Budget die Ausgaben für mehrere Tage im Voraus abdecken, nicht nur für eine Bestellung.

::: callout warning
Ein Chargeback kostet dich den Verkauf **und** meistens eine Gebühr des Zahlungsanbieters. Zu viele davon können dazu führen, dass dein Zahlungskonto geschlossen wird. Klare Produktseiten, ehrliche Lieferzeiten und schnelle Antworten sind der beste Schutz, und spätere Lektionen behandeln sie.
:::

::: callout tip
Nutze vom ersten Tag an eine eigene Bankkarte für das Geschäft. Das macht deine Zahlen, deine Steuern und deinen Stress viel leichter handhabbar.
:::

::: check Warum kann einem Shop das Geld ausgehen, während Verkäufe hereinkommen?

- [ ] Die Kundschaft zahlt spät :: Die Kundschaft zahlt, wenn sie bestellt.
- [x] Werbung und Lieferanten werden bezahlt, bevor der Zahlungsanbieter dich auszahlt :: Richtig. Dieser Abstand ist deine Liquiditätslücke, und sie wächst, wenn die Verkäufe wachsen.
      :::

::: check Was kostet dich ein Chargeback?

- [ ] Nichts, die Bank zahlt :: Das Geld wird von deinem Guthaben abgezogen.
- [x] Den Verkauf und meistens auch eine Gebühr :: Richtig. Zu viele können dazu führen, dass dein Zahlungskonto geschlossen wird.
      :::

## Mach es, Schritt für Schritt

::: step 1. Baue den Ablauf in einer Tabelle nach
Öffne Google Sheets oder Excel und tippe diese Überschriften in Zeile 1: Schritt, Tag, Geld raus, Geld rein, Kontostand. Das verfolgt, was auf deinem eigenen Bankkonto bei einer Bestellung über $40 passiert. Fülle drei Zeilen: „Werbung“ an Tag 0 mit $12 raus; „Lieferant“ an Tag 1 mit $18 raus; „Auszahlung“ an Tag 4 mit Geld rein von `=40-(40*0.029+0.3)`, das sind $38.54 (der Zahlungsanbieter behält seine Gebühr von $1.46 und zahlt dir den Rest aus). Wenn deine Tabelle ein Komma für Dezimalstellen nutzt, tippe `;` statt `,` zwischen die Teile einer Formel.

**Du erkennst, dass es geklappt hat, wenn** du drei Zeilen mit je einem Tag und einem Betrag hast.
:::

::: step 2. Füge die Formeln für den Kontostand hinzu
Tippe in E2 `=D2-C2`. Tippe in E3 `=E2+D3-C3` und kopiere diese Formel nach unten bis Zeile 4. (Lass die leeren Zellen in den Spalten Geld raus und Geld rein auf 0.)

**Du erkennst, dass es geklappt hat, wenn** die Spalte Kontostand -12, dann -30, dann 8.54 zeigt.
:::

::: step 3. Finde deine Liquiditätslücke
Schau dir die niedrigste Zahl in der Spalte Kontostand an: $30 unter null an Tag 1. Das ist das Meiste an Geld, das du bei dieser Bestellung gleichzeitig draußen hast, bevor die Auszahlung kommt. Schreibe es unter die Tabelle: „Meine Liquiditätslücke für eine Bestellung beträgt $___“.

**Du erkennst, dass es geklappt hat, wenn** du eine Zahl aufgeschrieben hast. Bei 10 Bestellungen an denselben Tagen multiplizierst du sie mit 10: Eine Lücke von $300 zeigt, was Wachstum bewirkt.
:::

::: step 4. Finde deinen eigenen Auszahlungsplan heraus
Wenn du schon einen Zahlungsanbieter hast (Shopify Payments, PayPal), öffne seine Auszahlungseinstellungen und schau nach, wie viele Tage es dauert. Wenn nicht, schreibe „zu prüfen, wenn ich es öffne“. Ersetze Tag 4 später durch deine echte Zahl.

**Du erkennst, dass es geklappt hat, wenn** deine Tabelle einen echten Auszahlungstag oder eine Notiz zum Prüfen hat.
:::

## Wenn etwas schiefgeht

- **Der Kontostand wird nie negativ.** Vielleicht hast du die Werbung oder den Lieferanten weggelassen. Füge sie an Tag 0 und Tag 1 hinzu.
- **Eine Formel zeigt einen Fehler.** Prüfe, ob jede Formel mit `=` beginnt und ob die Zellen D und C Zahlen enthalten, keinen Text.

::: assignment note Zeichne den Ablauf
Zeichne auf Papier oder in einer Notiz die sechs Schritte von oben für eine ausgedachte Bestellung über $40. Markiere, welche Schritte Geld herausnehmen und welche Geld hereinbringen, und ungefähr an welchem Tag jeder passiert. Schreibe einen Satz dazu, wo deine Liquiditätslücke liegt.
:::
