---
slug: automation-testing-error-alerts
title: Testen, Fehlerwarnungen und was passiert, wenn etwas kaputtgeht
summary: Wie du eine Automatisierung richtig testest, Warnungen einrichtest, damit Fehler auffallen, mit sich ändernden Apps umgehst und planst, was der Kunde tut, wenn etwas stehen bleibt.
outcome: Deine Übungs-Automatisierung hat eine Fehlerwarnung und einen schriftlichen „Wenn es kaputtgeht“-Plan.
estCostText: Kostenlos
---

::: why
Automatisierungen gehen kaputt: Ein Passwort ändert sich, eine App wird aktualisiert, ein Formular bekommt ein neues Feld. Ein stiller Fehler bedeutet verlorene Interessenten oder Bestellungen, und der Kunde merkt es erst Wochen später. Warnungen und ein klarer Plan machen aus einer Katastrophe eine Reparatur von fünf Minuten, und sie sind ein Grund, warum Kunden dich monatlich bezahlen.
:::

## Teste richtig

| Test           | Was du prüfst                                                           |
| -------------- | ----------------------------------------------------------------------- |
| Normalfall     | Eine typische Eingabe läuft durch alle Schritte richtig durch           |
| Fehlende Daten | Leere Felder machen nichts kaputt und lösen keine seltsamen E-Mails aus |
| Seltsame Daten | Sehr langer Text, Emojis, andere Sprachen, falsches E-Mail-Format       |
| Dubletten      | Derselbe Eintrag zweimal erzeugt nicht zwei Zeilen oder zwei E-Mails    |
| Menge          | Zehn Einträge auf einmal laufen alle durch                              |
| KI-Schritt     | 20 Beispiele getestet und Fehler gezählt (Lektion 4)                    |

## Fehlerwarnungen

- Schalte die **Fehlerbenachrichtigungen** des Tools ein, damit fehlgeschlagene Durchläufe dir und dem Kunden per E-Mail oder Nachricht Bescheid geben.
- Richte in n8n einen **Fehler-Workflow** ein, der eine Warnung mit dem Namen des Workflows und dem Fehler schickt.
- Füge einen **wöchentlichen Herzschlag** (Heartbeat) hinzu: eine kleine Automatisierung, die bestätigt „X Einträge diese Woche verarbeitet“. Wenn sie nicht mehr ankommt, stimmt etwas nicht.

## Wenn sich Apps ändern

Verbundene Apps ändern ihre Felder und Logins. Häufige Ursachen für Fehler:

- Abgelaufene Verbindungen (verbinde das Konto neu)
- Umbenannte Tabellenspalten oder Formularfelder
- Das monatliche Aufgabenlimit des Tarifs ist erreicht
- Das Ausgabenlimit beim KI-Anbieter ist erreicht

## Der „Wenn es kaputtgeht“-Plan

Schreib ihn für jede Kunden-Automatisierung:

1. Wer die Warnung bekommt.
2. Was der Kunde in der Zwischenzeit von Hand macht („täglich das Formular-Postfach prüfen“).
3. Wie man dich erreicht und wie schnell du antwortest (aus deinem Betreuungspaket).
4. Wie man die Automatisierung pausiert.

::: callout mistake
Eine Automatisierung bauen und nie wieder hinsehen. Prüfe den Ausführungsverlauf jeder Kunden-Automatisierung mindestens einmal im Monat oder biete es als Teil eines Betreuungspakets an.
:::

## Mach es, Schritt für Schritt

::: step 1. Teste richtig

1. Teste normale Einträge, leere Felder, falsche Formate und sehr langen Text.
2. Teste den KI-Schritt mit 20 Beispielen.
3. Schreib die Ergebnisse in eine Testtabelle.

**Du erkennst, dass es geklappt hat, wenn** eine Testtabelle mit Ergebnissen existiert.
:::

::: step 2. Füge eine Fehlerwarnung hinzu

1. Schalte die Fehlerbenachrichtigungen des Tools ein, damit fehlgeschlagene Durchläufe dir und dem Kunden eine E-Mail schicken.
2. Richte in n8n einen Fehler-Workflow ein, der den Namen des Workflows und den Fehler schickt.
3. Füge einen wöchentlichen Herzschlag hinzu: „X Einträge diese Woche verarbeitet“.

**Du erkennst, dass es geklappt hat, wenn** eine Fehlerwarnung und ein Herzschlag eingerichtet sind.
:::

::: step 3. Schreib den „Wenn es kaputtgeht“-Plan

1. Wer die Warnung bekommt; was der Kunde in der Zwischenzeit von Hand macht.
2. Wie man dich erreicht und wie schnell du antwortest.
3. Wie man die Automatisierung pausiert.

**Du erkennst, dass es geklappt hat, wenn** der Plan geschrieben ist.
:::

::: step 4. Prüfe nach App-Änderungen

1. Denk daran, dass Apps ihre Felder ändern.
2. Teste jeden Monat.
3. Aktualisiere den Plan.

**Du erkennst, dass es geklappt hat, wenn** ein monatlicher Test in deinem Kalender steht.
:::

## Wenn etwas schiefgeht

- **Es kam keine Warnung, obwohl es fehlgeschlagen ist:** Prüfe die Benachrichtigungseinstellungen.
- **Der Herzschlag ist ausgeblieben:** Sieh im Ausführungsverlauf nach.
- **Der Kunde gerät in Panik:** Folge dem Plan.
- **Eine App hat ein Feld geändert:** Ordne es neu zu und teste erneut.

::: checklist Bereit für den echten Einsatz

- Alle sechs Tests gemacht
- Fehlerbenachrichtigungen an
- Wöchentlicher Herzschlag eingerichtet
- „Wenn es kaputtgeht“-Plan geschrieben
  :::

::: assignment note Mach sie absichtlich kaputt
Benenne eine Spalte in deiner Übungstabelle um. Prüfe, ob die Fehlerwarnung ankommt, und repariere es dann. Notiere, wie lange die Reparatur gedauert hat.
:::
