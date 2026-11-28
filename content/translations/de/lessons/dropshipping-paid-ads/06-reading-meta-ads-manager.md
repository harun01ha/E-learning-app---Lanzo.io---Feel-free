---
slug: reading-meta-ads-manager
title: "Meta: den Ads Manager lesen"
summary: "Lerne die wenigen Spalten, die zählen, in der Reihenfolge, in der ein Verkauf passiert, und übe an einem Beispielbericht."
outcome: "Du hast deine Ads-Manager-Spalten eingerichtet und einen Beispielbericht richtig gelesen."
estCostText: "Kostenlos"
---

::: why
Der Ads Manager zeigt Dutzende Zahlen. Anfänger starren auf die falschen (Likes, Reichweite) und treffen schlechte Entscheidungen. Lies die Zahlen in der Reihenfolge, in der ein Verkauf passiert, und du siehst genau, **wo** Leute abspringen: beim Video, auf der Produktseite oder im Checkout.
:::

## Bevor du anfängst

- **Dein Tab Testplan** mit deinem Break-even, deinem Ziel und deinen Stopp-Regeln.
- **Zugang zum Ads Manager.** Wenn deine Anzeigen noch nicht gelaufen sind, kannst du den Spaltensatz „Test“ trotzdem schon bauen und am Beispielbericht üben.
- **15 Minuten.**

## Die Spalten, in der Reihenfolge, in der ein Verkauf passiert

Erstelle einen eigenen Spaltensatz (**Columns → Customise columns**, Spalten → Spalten anpassen) mit diesen und speichere ihn als „Test“:

| Spalte                                                 | Was sie bedeutet                                 | Sagt dir etwas über                   |
| ------------------------------------------------------ | ------------------------------------------------ | ------------------------------------- |
| Amount spent (Ausgegebener Betrag)                     | Ausgegebenes Geld                                | -                                     |
| Impressions (Impressionen)                             | Wie oft deine Anzeigen gezeigt wurden            | -                                     |
| CPM                                                    | Kosten pro 1.000 Impressionen                    | Wie teuer die Zielgruppe ist          |
| Link clicks (Link-Klicks)                              | Klicks zu deinem Shop                            | Das Video                             |
| CTR (link click-through rate) (Klickrate auf den Link) | Link-Klicks ÷ Impressionen                       | **Das Video und der Hook**            |
| CPC (cost per link click) (Kosten pro Link-Klick)      | Ausgaben ÷ Link-Klicks                           | Das Video                             |
| Landing page views (Aufrufe der Zielseite)             | Klicks, bei denen die Seite wirklich geladen hat | Die Ladegeschwindigkeit               |
| Adds to cart (In den Warenkorb)                        | Besucher, die das Produkt hinzugefügt haben      | **Die Produktseite und den Preis**    |
| Checkouts initiated (Begonnene Checkouts)              | Besucher, die den Checkout gestartet haben       | Versandkosten, Vertrauen              |
| Purchases (Käufe)                                      | Abgeschlossene Bestellungen                      | **Den Checkout und das Vertrauen**    |
| Cost per purchase (Kosten pro Kauf)                    | Ausgaben ÷ Käufe                                 | Vergleiche mit deinem BE              |
| Purchase ROAS (ROAS der Käufe)                         | Wert der Käufe ÷ Ausgaben                        | Vergleiche mit deinem Break-even-ROAS |

## Richte deine Ansicht ein

::: step 1. Erstelle den Spaltensatz „Test“

1. Öffne den **Ads Manager** und geh auf die Ebene **Ads** (Anzeigen).
2. Klicke auf **Columns** (Spalten) und wähle **Customise columns** (Spalten anpassen).
3. Hake die zwölf Spalten der Tabelle oben an und nimm bei allen anderen den Haken weg.
4. Klicke auf **Save as preset** (Als Voreinstellung speichern) und nenne sie **Test**.

**Du erkennst, dass es geklappt hat, wenn** du jederzeit „Test“ wählen und genau diese Spalten sehen kannst.
:::

::: step 2. Lege den Zeitraum fest

1. Klicke auf die Datumsauswahl und wähle **Last 3 days** (Letzte 3 Tage) (oder **Last 7 days**, Letzte 7 Tage, sobald der Test eine Woche alt ist).
2. Schau auf **Today** (Heute) nur, um ein Problem zu bemerken, etwa eine Anzeige, die schnell Geld ausgibt, ohne Klicks.

**Du erkennst, dass es geklappt hat, wenn** du mit mindestens drei Tagen Daten entscheidest.
:::

## Übe an einem Beispielbericht

Das sind **erfundene Zahlen** zum Üben, mit Break-even-Kosten pro Kauf (BE) von $21 und einem Ziel von $14.

| Anzeige         | Ausgegeben | Link-CTR | CPC   | In den Warenkorb | Käufe | Kosten pro Kauf |
| --------------- | ---------- | -------- | ----- | ---------------- | ----- | --------------- |
| A: Problem-Hook | $42        | 0.4%     | $2.80 | 1                | 0     | -               |
| B: Zeig-es-Hook | $45        | 1.6%     | $0.70 | 9                | 3     | $15.00          |
| C: Fragen-Hook  | $38        | 1.4%     | $0.85 | 6                | 0     | -               |

So liest du es:

- **Anzeige A:** sehr niedrige CTR und teure Klicks. Das Video lässt die Leute nicht anhalten. Sie hat 2 × BE ohne Kauf ausgegeben: **schalte sie aus** (siehe „Budget und Stopp-Regeln, bevor du Geld ausgibst“).
- **Anzeige B:** gute CTR, günstige Klicks und Kosten pro Kauf von $15, unter dem BE und nah am Ziel. **Lass sie laufen** und fass sie nicht an.
- **Anzeige C:** gute Klicks und In-den-Warenkorb, aber nach $38 noch kein Kauf. Nah an 2 × BE ($42). Im Checkout passiert etwas (Versandkosten? Vertrauen?). Prüfe den Checkout auf deinem Handy. Wenn sie $42 ohne Kauf erreicht, schalte sie aus.

::: callout tip
Geh mit dem **Zeitraum** sorgfältig um. Schau auf „Heute“, um Probleme zu bemerken, aber entscheide mit „Letzte 3 Tage“ oder „Letzte 7 Tage“. Ein einziger Tag sind zu wenige Daten.
:::

::: callout warning
Die Zahlen von Meta und die von Shopify stimmen nicht genau überein. Meta kann einen Kauf Tage nach dem Sehen der Anzeige zählen, und manche Besucher werden nicht erfasst (Cookies, Datenschutzeinstellungen). Deine **echten** Verkäufe stehen in Shopify. Nutze Meta, um Anzeigen untereinander zu vergleichen; nutze Shopify für das Geld.
:::

::: callout mistake
Beurteile eine Anzeige nicht nach Likes, Kommentaren oder Reichweite. Ein lustiges Video kann tausende Likes und null Verkäufe bekommen.
:::

## Lies deinen eigenen Bericht

::: step 3. Wende deine Stopp-Regeln einmal am Tag an

1. Öffne den Ads Manager jeden Tag zur gleichen Zeit, mit den **Test**-Spalten.
2. Schreibe für jede Anzeige den ausgegebenen Betrag, die Link-CTR, die Kosten pro Kauf und die Käufe in deinen Tab Testplan.
3. Vergleiche mit deinen Stopp-Regeln **in Dollar**. Schalte eine Anzeige nur aus, wenn eine Regel es sagt.
4. Wenn eine Anzeige gute Klicks und In-den-Warenkorb hat, aber keine Käufe, prüfe deinen Checkout auf dem Handy.

**Du erkennst, dass es geklappt hat, wenn** jede Entscheidung, die du heute getroffen hast, zu einer deiner aufgeschriebenen Regeln passt.
:::

## Wenn etwas schiefgeht

- **Eine Spalte fehlt.** Manche Spalten erscheinen erst, wenn der Pixel dieses Ereignis erfasst hat. Prüfe zuerst Test events.
- **Meta zeigt mehr Käufe als Shopify.** Meta kann einen Kauf Tage nach dem Sehen der Anzeige zählen. Vertraue Shopify beim Geld und Meta beim Vergleichen von Anzeigen.
- **Du willst nach einem schlechten Tag etwas ändern.** Lass es. Warte auf deine Stopp-Regel.
- **Alles sieht schlecht aus.** Auch das ist ein Ergebnis. Folge deinen Stopp-Regeln und nutze die Phase „Starte und lies die Zahlen“, um zu entscheiden, was du als Nächstes versuchst.

::: checklist Bevor du fertig bist

- Ein gespeicherter Spaltensatz namens Test mit den zwölf Spalten
- Ich entscheide mit mindestens drei Tagen Daten
- Jede Anzeige wird mit meinen aufgeschriebenen Stopp-Regeln verglichen
- Ich weiß, welche Spalte auf die Produktseite zeigt
  :::

::: assignment note Lies den Bericht
Erstelle den Spaltensatz „Test“ im Ads Manager. Schreibe dann für den Beispielbericht oben in eigenen Worten, was du mit jeder Anzeige tun würdest und warum. Schreibe, welche Spalte dir sagen würde, ob deine Produktseite ein Problem hat.
:::
