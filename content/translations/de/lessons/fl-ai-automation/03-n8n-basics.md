---
slug: n8n-basics
title: "n8n-Grundlagen: Cloud oder selbst gehostet, und wann was passt"
summary: Was n8n besonders macht, die Wahl zwischen n8n Cloud und Selbst-Hosting und ein erster Workflow, damit du komplexere und KI-lastige Automatisierungen anbieten kannst.
outcome: Du hast einen ersten n8n-Workflow gebaut und kannst einem Kunden erklären, ob Cloud oder Selbst-Hosting besser zu ihm passt.
estCostText: Kostenlose Testphase oder kostenlose selbst gehostete Community-Edition; Server kosten extra
---

::: why
n8n ist zum Liebling der KI-Automatisierung geworden, weil es komplexe Logik und KI-Schritte gut beherrscht und auf dem eigenen Server des Kunden laufen kann. Auf Fiverr sind die Suchanfragen nach „n8n AI automation“ in sechs Monaten bis April 2026 um 125 % gestiegen. Wenn du n8n kannst, kannst du größere Projekte übernehmen.
:::

## Was n8n besonders macht

- **Visuelle Workflows** mit vielen eingebauten Verbindungen und der Möglichkeit, bei Bedarf Code-Schritte hinzuzufügen.
- **Starke KI-Funktionen:** KI-Agent- und Chat-Modell-Schritte, die du mit den Tools des Unternehmens verbinden kannst.
- **Zwei Arten, es zu betreiben:** n8n Cloud (n8n hostet es) oder selbst gehostet (du oder der Kunde betreibt es auf einem Server).

## Cloud oder selbst gehostet

| Frage               | n8n Cloud                  | Selbst gehostet (kostenlose Community-Edition)                    |
| ------------------- | -------------------------- | ----------------------------------------------------------------- |
| Einrichtung         | Anmelden und loslegen      | Server und technische Einrichtung nötig (Docker usw.)             |
| Updates und Backups | Übernimmt n8n              | Aufgabe von dir oder dem Kunden                                   |
| Kosten              | Monatlicher Tarif          | Serverkosten; die Software ist in der Community-Edition kostenlos |
| Wo die Daten liegen | Auf den Servern von n8n    | Dort, wo der Server steht (nützlich bei strengen Datenregeln)     |
| Passt gut für       | Die meisten kleinen Kunden | Technische Kunden, strenge Datenanforderungen, hohes Volumen      |

Unser Rat: **Nutze n8n Cloud für Kundenarbeit, bis du sicher im Umgang mit Servern bist.** Ein selbst gehosteter Server, den niemand aktualisiert, ist ein Sicherheitsrisiko.

## Dein erster n8n-Workflow

::: image fl-ai-automation-03-a.png
Ein n8n-Workflow auf der Arbeitsfläche: Jedes Kästchen ist ein Schritt, und die Linien zeigen die Reihenfolge, in der sie laufen.
:::

1. Starte eine kostenlose Testphase von n8n Cloud.
2. Erstelle einen Workflow mit einem **Schedule**-Auslöser (zeitgesteuert) (jeden Morgen um 8:00 Uhr).
3. Füge einen Schritt hinzu, der Zeilen aus einer Test-Google-Tabelle liest (zum Beispiel Aufgaben mit Fälligkeitsdatum).
4. Füge einen **Filter** hinzu, der nur Zeilen behält, die heute fällig sind.
5. Füge einen Schritt hinzu, der dir eine E-Mail oder Chat-Nachricht mit der Liste schickt.
6. Führe ihn von Hand aus, prüfe die Ausgabe jedes Schritts und aktiviere ihn dann.

::: callout tip
n8n zeigt dir die Daten, die in jeden Schritt hineingehen und wieder herauskommen. Klick bei jedem Test alle durch. Die Daten in jedem Schritt zu lesen ist die wichtigste Fähigkeit beim Fehlersuchen in Automatisierungen.
:::

## Mach es, Schritt für Schritt

::: step 1. Wähle Cloud oder selbst gehostet

1. Vergleiche die Tabelle: n8n Cloud kümmert sich um Updates und Backups; beim Selbst-Hosting bleiben die Daten dort, wo der Server steht, aber es braucht Wartung.
2. Nutze für Kundenarbeit n8n Cloud, bis du sicher im Umgang mit Servern bist.
3. Schreib auf, was zu einem Kunden mit strengen Datenregeln passt und was zu einem kleinen Unternehmen.

**Du erkennst, dass es geklappt hat, wenn** du einem Kunden den Unterschied zwischen Cloud und selbst gehostet erklären kannst.
:::

::: step 2. Erstelle einen Workflow

1. Melde dich für n8n Cloud an (Testphase) und erstelle einen neuen Workflow.
2. Füge einen Auslöser hinzu (zum Beispiel ein Formular oder einen Webhook) und einen Google-Sheets-Node, um eine Zeile hinzuzufügen.
3. Verbinde Konten über die Zugangsdaten (Credentials) von n8n, nicht indem du Passwörter in Nodes einfügst.

**Du erkennst, dass es geklappt hat, wenn** ein Workflow mit einem Auslöser und einer Aktion existiert.
:::

::: step 3. Starte einen Test

1. Klick auf Test workflow (Workflow testen) und sende Testdaten.
2. Prüfe, dass jeder Node grün ist, und sieh dir die Ausgabe an.
3. Behebe jeden roten Node, indem du seinen Fehler liest.

**Du erkennst, dass es geklappt hat, wenn** der Testlauf mit lauter grünen Nodes endet.
:::

::: step 4. Aktiviere und sichere

1. Schalte den Workflow auf Active (aktiv).
2. Gib ihm einen klaren Namen, zum Beispiel „Großhandelsanfragen v1“.
3. Exportiere eine Kopie der Workflow-Datei als Backup.

**Du erkennst, dass es geklappt hat, wenn** der Workflow aktiv und gesichert ist.
:::

## Wenn etwas schiefgeht

- **Fehler bei einem roten Node:** Lies die Fehlermeldung; die meisten sind fehlende Felder oder Berechtigungen.
- **Zugangsdaten schlagen fehl:** Verbinde das Konto unter Credentials (Zugangsdaten) neu.
- **Die Testphase endet:** Sieh dir die Tarifpreise an oder verlege deine Übungen auf eine lokal selbst gehostete Installation.
- **Selbst gehosteter Server nicht aktualisiert:** Das ist ein Sicherheitsrisiko; nutze die Cloud für Kunden.

::: checklist Bevor du weitermachst

- Ich habe einen ersten n8n-Workflow gebaut und ausgeführt
- Ich kann einem Kunden den Unterschied zwischen Cloud und selbst gehostet erklären
- Ich weiß, dass Selbst-Hosting bedeutet, dass sich jemand um Updates und Backups kümmern muss
  :::

::: assignment note Erkläre es einfach
Schreib drei Sätze, die du einem Kunden ohne technisches Wissen sagen würdest, um zu erklären, warum du n8n Cloud (oder Selbst-Hosting) für sein Projekt empfiehlst.
:::
