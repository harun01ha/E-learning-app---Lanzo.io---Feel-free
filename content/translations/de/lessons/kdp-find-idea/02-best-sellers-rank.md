---
slug: kdp-best-sellers-rank
title: „Best Sellers Rank: was er dir sagt und was nicht“
summary: Lerne, wie du den Best Sellers Rank (BSR) eines Buchs liest, wie du damit prüfst, ob sich eine Art von Buch verkauft, und wo seine Grenzen liegen.
outcome: Du kannst den BSR nutzen, um zu beurteilen, ob sich ähnliche Bücher verkaufen, ohne ihm zu sehr zu vertrauen.
estCostText: Kostenlos
---

::: why
Der BSR ist die einzige kostenlose Zahl, die Amazon zeigt und die einen Hinweis auf Verkäufe gibt. Richtig gelesen, bewahrt er dich davor, ein Buch zu machen, das niemand kauft. Falsch gelesen, jagst du Zahlen hinterher, die sich jeden Tag ändern.
:::

## Wo du ihn findest

Du hast ihn schon in deinem schnellen Erfolg gefunden: auf der Seite eines Buchs, unter **Product details** (Produktinformationen), der **Best Sellers Rank**. Die erste Zahl ist der Rang unter allen Büchern in diesem Shop, die anderen sind Ränge in kleineren Kategorien, und **niedriger ist besser**.

## Wie Amazon ihn beschreibt

- Der Rang vergleicht die **Kundenaktivität eines Buchs mit anderen Büchern**. Neuere Verkäufe zählen mehr, aber auch der Verlauf zählt.
- Er wird **mindestens einmal am Tag** aktualisiert, und Änderungen können bis zu zwei Tage brauchen, bis sie sichtbar sind.
- **Jedes Format hat seinen eigenen Rang**: E-Book, Taschenbuch und gebundene Ausgabe desselben Buchs unterscheiden sich.
- Amazon sagt, der Rang ist **kein genaues Mittel, um Verkäufe zu verfolgen** oder Bücher aus verschiedenen Kategorien zu vergleichen.

## So nutzt du ihn in der Recherche (unsere Richtwerte)

Schau dir die **ersten 10 bis 20 Ergebnisse** einer Suche an und lass die Werbung weg. Für Amazon.com, in „Books“ (Bücher):

| BSR-Bereich        | Grobe Bedeutung                                                    |
| ------------------ | ------------------------------------------------------------------ |
| Unter 50.000       | Verkauft sich regelmäßig, wahrscheinlich mehrere Exemplare pro Tag |
| 50.000 bis 200.000 | Verkauft in den meisten Wochen einige Exemplare                    |
| Über etwa 500.000  | Verkauft sich selten                                               |

Ein gutes Zeichen: **mehrere Bücher** (nicht nur ein Bestseller) auf der ersten Seite mit einem BSR unter etwa 100.000.

Das sind unsere groben Richtwerte, abgeleitet daraus, wie sich der BSR verhält, keine Zahlen von Amazon.

## BSR-zu-Verkäufe-Rechner

Kostenlose Tools (zum Beispiel der BSR-Rechner von Self-Publishing Titans) machen aus einem Rang eine geschätzte Zahl von Verkäufen pro Tag. Das sind **Schätzungen**. Verschiedene Tools geben verschiedene Zahlen. Nutze sie, um Bücher zu vergleichen, nicht um Einnahmen zu planen.

## Die Grenzen

- Ein Rang ist eine **Momentaufnahme**. Ein Buch auf Platz 5.000 kann nächste Woche auf Platz 300.000 stehen. Prüfe mehrmals oder nutze ein Tool, das den Rangverlauf zeigt.
- Eine große Aktion oder ein Werbeschub kann einen Rang besser aussehen lassen als die normalen Verkäufe.
- Ein guter Rang zeigt, dass Leute dieses **Buch** kaufen, nicht dass sie **deins** kaufen werden (Lektion 6).

## Mach es Schritt für Schritt

::: step 1. Finde einen Rang
Öffne amazon.com, such in **Books** (Bücher) nach einer deiner Themenideen und öffne das erste Ergebnis, das nicht gesponsert ist. Scroll zu **Product details** (Produktinformationen) und such den Best Sellers Rank.

**Du weißt, dass es geklappt hat, wenn** du eine Zeile wie „#16,025 in Books“ siehst.
:::

::: step 2. Sammle zehn Ränge
Mach dasselbe für die ersten 10 nicht gesponserten Ergebnisse. Trag in deinem Recherche-Sheet die zehn Ränge in Spalte C eines neuen Tabs „BSR“ ein, einen pro Zeile, mit dem Buchtitel in Spalte A.

**Du weißt, dass es geklappt hat, wenn** Spalte C zehn Zahlen enthält (tippe sie ohne Punkte oder Kommas).
:::

::: step 3. Zähle die starken
Tippe in eine Zelle `=COUNTIF(C2:C11,"<100000")` und in eine andere `=MEDIAN(C2:C11)`. Wenn deine Tabelle das Komma für Dezimalstellen nutzt, tippe `;` statt `,` zwischen die Teile der Formel.

**Du weißt, dass es geklappt hat, wenn** die erste Zelle zeigt, wie viele Bücher unter 100.000 liegen, und du sagen kannst, ob es 3 oder mehr sind (ein gutes Zeichen).
:::

::: step 4. Prüfe an einem zweiten Tag
Öffne am nächsten Tag dieselben zehn Bücher noch einmal und notiere die neuen Ränge in Spalte D. Vergleiche.

**Du weißt, dass es geklappt hat, wenn** du siehst, wie stark sich die Ränge bewegt haben, und weißt, dass eine einzelne Messung nicht reicht.
:::

::: step 5. Probiere einen kostenlosen Rechner aus
Such nach „BSR calculator“ und öffne einen kostenlosen. Gib einen Rang von 30.000 ein und lies die Schätzung ab. Schreib die Zahl und den Namen des Tools auf und notiere, dass andere Tools andere Zahlen geben.

**Du weißt, dass es geklappt hat, wenn** du eine Schätzung mit dem Hinweis hast, dass sie nur eine Vermutung ist.
:::

## Wenn etwas schiefgeht

- **Alle Ränge liegen über 500.000.** Das Thema verkauft sich vielleicht kaum. Probiere ein verwandtes, beliebteres Thema.
- **Ein Buch hat einen sehr niedrigen Rang und der Rest hohe.** Das ist ein starkes Buch, kein starkes Thema. Schau auf den Median und die Anzahl.

::: callout mistake
Ein Buch zu machen, weil ein Konkurrent einen tollen Rang hat. Wenn die anderen 19 Ergebnisse über Platz 500.000 liegen, wählen Käufer:innen diese eine Marke, nicht das Thema.
:::

::: check Ein Buch auf der ersten Seite hat einen tollen BSR, die anderen 19 liegen über Platz 500.000. Gute Idee?

- [ ] Ja, ein Buch zeigt, dass sich das Thema verkauft :: Käufer:innen wählen dieses eine Buch, nicht das Thema.
- [x] Nein: such mehrere Bücher auf der ersten Seite unter etwa Platz 100.000 :: Richtig. Ein Rang ist nur ein Buch.
      :::

::: check Was ist der BSR laut Amazon nicht?

- [x] Ein genaues Mittel, um Verkäufe zu verfolgen :: Richtig. Nutze ihn zum Vergleichen und prüfe mehrmals.
- [ ] Täglich aktualisiert :: Er wird tatsächlich mindestens einmal am Tag aktualisiert.
      :::

::: checklist BSR lesen

- Ich kann den BSR auf einer Buchseite finden
- Ich weiß, dass niedriger besser ist und jedes Format seinen eigenen Rang hat
- Ich schaue auf die erste Seite, nicht nur auf ein Buch
- Ich behandle Rechner als Schätzungen
  :::

::: assignment note Rang-Check
Such auf Amazon nach einer deiner Themenideen. Schreib den BSR der ersten 10 Ergebnisse ohne Werbung auf und zähle, wie viele unter 100.000 liegen.
:::
