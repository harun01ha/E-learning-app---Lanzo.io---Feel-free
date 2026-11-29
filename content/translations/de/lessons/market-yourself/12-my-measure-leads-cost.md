---
slug: my-measure-leads-cost
title: Miss Leads und Kosten pro Kunde
summary: "Verfolge, woher jeder Lead kommt und was jeder gewonnene Kunde kostet, damit du in die Kanäle investierst, die funktionieren."
outcome: "Du hast einen Lead-Tracker mit Quelle, Kosten und Ergebnis und kennst deine Kosten pro Kunde je Kanal."
estCostText: Kostenlos
---

::: why
Ohne Tracking machst du weiter, was sich nach Arbeit anfühlt, nicht was Kundschaft bringt. Ein einfacher Tracker zeigt zum Beispiel, dass LinkedIn die Hälfte deiner Kund:innen kostenlos bringt, während Anzeigen ein paar zu hohen Kosten bringen.
:::

## Bevor du anfängst

- **Dein Buchungsformular und deine Links.**
- **Eine Tabelle** mit dem Namen „Lead-Tracker“.
- **Die Leads des letzten Monats, falls vorhanden.**

## Der Tracker

| Datum | Lead | Quelle     | Kosten | Gespräch? | Gewonnen? | Wert |
| ----- | ---- | ---------- | ------ | --------- | --------- | ---- |
|       |      | LinkedIn   | 0      |           |           |      |
|       |      | Google ads |        |           |           |      |
|       |      | Empfehlung | 0      |           |           |      |

## Die Zahlen

- **Kosten pro Lead** = Ausgaben des Kanals ÷ Leads.
- **Kosten pro Kunde** = Ausgaben des Kanals ÷ gewonnene Kund:innen.
- **Wert pro Kunde** = durchschnittliches Erstprojekt + wahrscheinliche Folgeaufträge.

Organische Kanäle kosten Zeit, kein Geld. Notiere auch die Stunden.

## So geht's, Schritt für Schritt

::: step 1. Füge die Quellenfrage hinzu

1. Füge in deinem Buchungs- oder Kontaktformular eine Pflichtfrage hinzu: „Wie hast du mich gefunden?“ mit den Optionen: TikTok, Instagram, LinkedIn, Google, Newsletter, Empfehlung, Anzeigen, Sonstiges.
2. Stell dieselbe Frage zu Beginn jedes Gesprächs, wenn das Formular sie verpasst hat.

**Du weißt, dass es geklappt hat, wenn** jeder neue Lead eine Quelle hat.
:::

::: step 2. Nutze markierte Links

1. Erstelle für jeden Kanal einen eigenen Link, zum Beispiel deineseite.com/buchen?utm_source=tiktok.
2. Setze jeden markierten Link nur in die Bio oder den Post seines Kanals.

**Du weißt, dass es geklappt hat, wenn** jeder Kanal seinen eigenen Link nutzt.
:::

::: step 3. Baue den Tracker

1. Lege in Google Sheets die Spalten an: Datum, Name, Quelle, Status (Lead, Gespräch, Kunde, verloren), Wert, Stunden für Marketing, Ausgegebenes Geld.
2. Trage die Leads der letzten 30 Tage aus deinem Posteingang ein.

**Du weißt, dass es geklappt hat, wenn** die Tabelle mindestens den letzten Monat an Leads enthält.
:::

::: step 4. Berechne die Zahlen

1. Kosten pro Lead = ausgegebenes Geld für einen Kanal / Leads aus diesem Kanal. Beispiel: $90 Anzeigen / 6 Leads = $15.
2. Kosten pro Kunde = ausgegebenes Geld / gewonnene Kund:innen. Beispiel: $90 / 1 Kunde = $90; dieser Kunde zahlte $600.
3. Nutze =SUMIF(C:C,"TikTok",G:G)/COUNTIF(C:C,"TikTok") für die Kosten pro Lead je Kanal. Wenn deine Tabelle das Komma als Dezimalzeichen nutzt, tippe `;` statt `,` zwischen die Teile.

**Du weißt, dass es geklappt hat, wenn** du Kosten pro Lead und pro Kunde für jeden Kanal kennst.
:::

::: step 5. Prüfe monatlich

1. Sortiere am 1. jedes Monats nach Kosten pro Kunde. Steck mehr Zeit in den günstigsten Kanal und hör beim schlechtesten auf.
2. Schreib einen Satz mit deiner Entscheidung oben in die Tabelle.

**Du weißt, dass es geklappt hat, wenn** eine monatliche Entscheidungszeile in der Tabelle steht.
:::

## Wenn etwas schiefgeht

- **Die meisten Leads sagen „Sonstiges“:** Füge der Liste die Kanäle hinzu, die Leute tatsächlich nennen.
- **Organische Kanäle wirken kostenlos:** Rechne deine Zeit zu deinem Stundensatz als Kosten ein.
- **Ein großer Kunde verzerrt alles:** Schau auf drei Monate, nicht auf einen.
- **Die Formel zeigt #DIV/0!:** Dieser Kanal hatte null Leads; setz sie in IFERROR.

::: checklist Tracking

- Quellenfrage hinzugefügt
- Markierte Links im Einsatz
- Tracker gestartet
- Monatliche Prüfung festgelegt
  :::

::: assignment note Meine Kanäle
Schreib die Kosten pro Kunde für jeden Kanal im letzten Monat auf.
:::
