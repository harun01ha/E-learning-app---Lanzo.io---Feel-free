---
slug: kdp-royalties-printing
title: Tantiemen und Druckkosten, mit Rechenbeispielen
summary: Lerne, wie viel du pro verkauftem E-Book und Taschenbuch verdienst, mit den Regeln von 2026 und den Druckkosten, anhand echter Zahlen.
outcome: Du kannst deine Tantiemen für jeden Preis berechnen, bevor du veröffentlichst.
estCostText: Kostenlos
---

::: why
Der Preis entscheidet, was du pro Exemplar verdienst und ob sich Werbung je lohnen kann. Ein paar Cent Druckkosten oder ein Preis, der einen Cent unter einer Grenze liegt, können deine Tantiemen halbieren. Rechne vor der Veröffentlichung nach, nicht danach.
:::

## Tantiemen beim E-Book

Du wählst eine von zwei Optionen:

| Option   | Satz                                                           | Wann du sie nutzen kannst                                              |
| -------- | -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **70 %** | 70 % des Listenpreises (ohne MwSt.) minus geringe Lieferkosten | Preis **$2.99 bis $12.99** auf Amazon.com, in den berechtigten Ländern |
| **35 %** | 35 % des Listenpreises                                         | Jeder erlaubte Preis                                                   |

- **Neu in 2026:** Seit dem **7. Juli 2026** reicht die 70-%-Option bis **$12.99** (seit 2007 waren es $9.99). Andere Amazon-Shops bekamen entsprechende Änderungen.
- Die **Lieferkosten** hängen von der Dateigröße ab. Amazon sagt, sie liegen im Schnitt bei etwa **$0.06** pro Verkauf. Große Dateien mit vielen Bildern kosten mehr.

## Tantiemen beim Taschenbuch

Tantieme beim Taschenbuch = **Satz × Listenpreis − Druckkosten**.

| Shop                                                           | 50-%-Satz                | 60-%-Satz             |
| -------------------------------------------------------------- | ------------------------ | --------------------- |
| Amazon.com                                                     | Preis $9.98 oder weniger | Preis $9.99 oder mehr |
| Amazon-Shops in der EU (.de, .fr, .es, .it, .nl, .ie, .com.be) | €9.98 oder weniger       | €9.99 oder mehr       |
| Amazon.co.uk                                                   | £7.98 oder weniger       | £7.99 oder mehr       |

Exemplare, die über **Expanded Distribution** verkauft werden (Buchhandlungen und Bibliotheken außerhalb von Amazon), bringen 40 % minus Druckkosten.

## Druckkosten (schwarze Tinte, Amazon.com)

| Seiten      | Normale Größe (bis 6.12 × 9 in) | Große Größe              |
| ----------- | ------------------------------- | ------------------------ |
| 24 bis 110  | $2.30 pauschal                  | $2.84 pauschal           |
| 110 bis 828 | $1.00 + $0.012 pro Seite        | $1.00 + $0.017 pro Seite |

EU-Shops: €0.75 + €0.012 pro Seite bei normalen Größen. Farbdruck kostet viel mehr (die Phase „Erstelle ein Beschäftigungs- oder Low-Content-Buch“).

## Rechenbeispiel 1: ein Ratgeber mit 120 Seiten (unser Beispiel)

Taschenbuch 6 × 9 Zoll, schwarze Tinte, 120 Seiten. Druck = $1.00 + 120 × $0.012 = **$2.44**.

| Listenpreis | Satz | Tantieme                  |
| ----------- | ---- | ------------------------- |
| $8.99       | 50 % | $4.50 − $2.44 = **$2.06** |
| $9.99       | 60 % | $5.99 − $2.44 = **$3.55** |
| $12.99      | 60 % | $7.79 − $2.44 = **$5.35** |

E-Book desselben Ratgebers für $4.99, 70-%-Option: etwa $3.49 − $0.06 = **$3.43**.

::: image kdp-how-it-works-04-d.png
Rechenbeispiel 1 als Bild: Ein Dollar mehr bringt dich in den 60-%-Satz und bringt $1.49 pro Exemplar extra.
:::

## Rechenbeispiel 2: ein Malbuch (unser Beispiel)

8.5 × 11 Zoll (große Größe), schwarze Tinte, 100 Seiten. Druck = **$2.84**.

| Listenpreis | Satz | Tantieme                  |
| ----------- | ---- | ------------------------- |
| $7.99       | 50 % | $4.00 − $2.84 = **$1.16** |
| $9.99       | 60 % | $5.99 − $2.84 = **$3.15** |

Wenn du den Preis um $2 anhebst, verdreifacht sich die Tantieme fast. Deshalb liegen viele Beschäftigungsbücher bei $9.99 oder darüber.

## So gehst du Schritt für Schritt vor

::: step 1. Baue die Tantiemen-Tabelle
Öffne eine Tabelle und nenne einen Tab „Tantiemen“. Schreibe in Zeile 1: Buch, Seiten, Preis, Druckkosten, Satz, Tantieme. Schreibe in Zeile 2: `Ratgeber`, 120, 8.99.

**Du weißt, dass es geklappt hat, wenn** Zeile 2 den Namen, die Seiten und den Preis enthält.
:::

::: step 2. Füge die Formeln hinzu
Für ein Taschenbuch in normaler Größe schreibst du Folgendes in Zeile 2. Wenn deine Tabelle ein Komma als Dezimaltrenner nutzt, schreibe `;` statt `,` zwischen die Teile der Formel.

- D2 (Druck): `=IF(B2<=110,2.3,1+0.012*B2)`
- E2 (Satz): `=IF(C2>=9.99,0.6,0.5)`
- F2 (Tantieme): `=ROUND(E2*C2-D2,2)`

**Du weißt, dass es geklappt hat, wenn** D2 2.44 zeigt, E2 0.5 und F2 2.06.
:::

::: step 3. Teste die Preisgrenze
Kopiere Zeile 2 in die Zeilen 3 und 4 und ändere die Preise auf 9.99 und 12.99.

**Du weißt, dass es geklappt hat, wenn** F3 3.55 zeigt und F4 5.35 und du siehst, dass ein Dollar mehr etwa $1.49 pro Exemplar gebracht hat.
:::

::: step 4. Füge die E-Book-Zeile hinzu
Schreibe in eine neue Zeile `Ratgeber E-Book` und einen Preis von 4.99. Schreibe in F5 `=ROUND(0.7*C5-0.06,2)`.

**Du weißt, dass es geklappt hat, wenn** F5 3.43 zeigt.
:::

::: step 5. Kalkuliere deine eigene Idee
Wähle deine beste Idee aus Lektion 1. Trage ihre Seitenzahl und drei Preise ein (zum Beispiel 8.99, 9.99, 12.99). Für eine große Größe wie 8.5 x 11 änderst du D in `=IF(B2<=110,2.84,1+0.017*B2)`. Öffne dann die Seite des KDP-Tantiemen-Rechners (suche nach „KDP royalty calculator“) und prüfe eine deiner Zeilen damit.

**Du weißt, dass es geklappt hat, wenn** deine Tabelle und der Rechner bis auf wenige Cent übereinstimmen und du sagen kannst, welchen Preis du wählen würdest.
:::

## Wenn etwas schiefgeht

- **Dein Ergebnis weicht ein paar Cent vom Rechner ab.** Preise ändern sich, oder der Rechner rundet anders. Vertraue dem Rechner und aktualisiere dann deine Tabelle.
- **Deine Tantieme ist negativ.** Der Preis ist für die Seitenzahl zu niedrig. Erhöhe den Preis oder streiche Seiten.
- **Farbige Seiten.** Farbdruck kostet viel mehr. Nutze diese Zahlen nicht für Farbbücher.

::: callout tip
Prüfe deine Zahlen vor der Veröffentlichung immer mit dem **Tantiemen-Rechner** von KDP. Preise und Kosten ändern sich, und der Rechner zeigt alle Shops.
:::

::: callout mistake
Ein Taschenbuch für $9.98 oder $8.99 anzusetzen, „damit es günstig wirkt“. Auf Amazon.com fällst du in den 50-%-Satz und verdienst womöglich weniger als die Hälfte von dem, was $9.99 dir bringen würde.
:::

::: check Ein Taschenbuch kostet auf Amazon.com $9.98. Welcher Tantiemensatz gilt?

- [x] 50 % :: Richtig. Ab $9.99 sind es 60 %. Ein Cent kann viel ausmachen.
- [ ] 60 % :: Die 60 % beginnen bei $9.99.
      :::

::: check Wie berechnet man die Tantieme bei einem Taschenbuch?

- [ ] Satz × Listenpreis :: Die Druckkosten werden auch abgezogen.
- [x] Satz × Listenpreis − Druckkosten :: Richtig. Rechne das, bevor du deinen Preis festlegst.
      :::

::: checklist Tantiemen-Rechnung

- Ich kenne den 70-%-Preisbereich beim E-Book ($2.99 bis $12.99)
- Ich kenne die 50-%/60-%-Grenze beim Taschenbuch
- Ich kann die Druckkosten für meine Seitenzahl berechnen
- Ich prüfe vor der Veröffentlichung den KDP-Rechner
  :::

::: assignment note Kalkuliere drei Bücher
Nutze den Rechner für ein Malbuch mit 100 Seiten und einen Ratgeber mit 150 Seiten, jeweils mit drei Preisen. Schreibe die Tantieme pro Exemplar für E-Book und Taschenbuch auf.
:::
