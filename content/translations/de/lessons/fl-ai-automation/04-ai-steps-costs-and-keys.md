---
slug: ai-steps-costs-and-keys
title: "KI-Schritte hinzufügen: Modellkosten, API-Schlüssel und wie du sie schützt"
summary: Wie du einer Automatisierung einen KI-Schritt hinzufügst (sortieren, zusammenfassen, formulieren), Anweisungen schreibst, die zuverlässige Ergebnisse liefern, die Kosten schätzt und API-Schlüssel sicher behandelst.
outcome: Deine Übungs-Automatisierung hat einen KI-Schritt mit klaren Anweisungen, einer Kostenschätzung und einem sicher gespeicherten Schlüssel.
estCostText: Ein paar Dollar KI-Nutzung zum Testen
---

::: why
Ein KI-Schritt macht aus einer einfachen Automatisierung etwas, das lesen, sortieren und schreiben kann. Das meinen Unternehmen, wenn sie nach „KI-Automatisierung“ fragen. Er bringt aber auch Kosten pro Durchlauf mit und einen Schlüssel, der, wenn er auffliegt, Fremden erlaubt, das Geld des Kunden auszugeben.
:::

## Aufgaben, die KI-Schritte gut erledigen

| Aufgabe        | Beispiel                                                                         |
| -------------- | -------------------------------------------------------------------------------- |
| Sortieren      | Jede Anfrage als Vertrieb, Support, Kooperation oder Spam kennzeichnen           |
| Herausziehen   | Name, Firma, Budget und Frist aus einer unordentlichen E-Mail holen              |
| Zusammenfassen | Eine lange Kunden-E-Mail oder ein Gesprächsprotokoll in 3 Stichpunkte verwandeln |
| Entwerfen      | Eine erste Antwort schreiben, die ein Mensch prüft und abschickt                 |

## Anweisungen, die zuverlässige Ergebnisse liefern

1. **Gib eine Rolle und ein Ziel vor:** „Du sortierst Anfragen für eine Großhandelsrösterei.“
2. **Nenne die genauen Optionen:** „Antworte nur mit einem Wort: Vertrieb, Support, Kooperation oder Spam.“
3. **Gib Beispiele** für jede Kategorie.
4. **Sag, was bei Unsicherheit zu tun ist:** „Wenn du unsicher bist, antworte Prüfen.“
5. **Verlang ein festes Format** (ein Wort oder eine einfache Liste von Feldern), damit der nächste Schritt es nutzen kann.

Teste vor dem Start mit mindestens 20 echt wirkenden Beispielen und zähle die Fehler.

## Kosten

KI-Anbieter berechnen die Menge des verarbeiteten Textes (gezählt in „Tokens“). Kurze Sortierschritte kosten pro Durchlauf meist sehr wenig; lange Dokumente und die leistungsstärksten Modelle kosten mehr.

So schätzt du:

1. Führe den Schritt 10-mal mit typischen Eingaben aus.
2. Sieh die Kosten auf der Nutzungsseite des KI-Anbieters nach.
3. Multipliziere mit dem erwarteten Monatsvolumen und rechne einen Sicherheitspuffer dazu.
4. Nenne dem Kunden die Schätzung schriftlich und setze im Konto des Anbieters ein **Ausgabenlimit**.

## API-Schlüssel: die Sicherheitsregeln

- Der Kunde sollte sein **eigenes Konto beim KI-Anbieter** und seinen eigenen Schlüssel anlegen, damit er die Nutzung bezahlt und besitzt.
- Speichere Schlüssel nur im Bereich **Zugangsdaten (Credentials)** des Automatisierungs-Tools, nie in einer Notiz, E-Mail oder Chat-Nachricht.
- Lege im Konto des Anbieters **Ausgabenlimits** und Nutzungswarnungen fest.
- Wenn ein Schlüssel womöglich bekannt geworden ist, **lösche ihn und erstelle sofort einen neuen**.

::: callout warning
**Kundendaten und KI.** Bevor du Kundendaten an einen KI-Anbieter schickst, prüfe die Datenschutz-Einstellungen des Anbieters (zum Beispiel, ob Daten zum Training genutzt werden) und hol dir die schriftliche Zustimmung des Kunden. In der EU muss die Datenschutzerklärung des Kunden das abdecken.
:::

## Mach es, Schritt für Schritt

::: step 1. Wähle einen KI-Schritt und schreib die Anweisungen

1. Such dir eine Aufgabe aus der Tabelle aus, zum Beispiel Anfragen sortieren.
2. Schreib die Anweisungen: Rolle und Ziel, genaue Optionen („Antworte nur mit einem Wort: Vertrieb, Support, Kooperation oder Spam“), Beispiele, was bei Unsicherheit zu tun ist („antworte Prüfen“) und ein festes Format.
3. Füge den KI-Schritt deiner Übungs-Automatisierung hinzu.

**Du erkennst, dass es geklappt hat, wenn** dein KI-Schritt Anweisungen mit Optionen und einer Ersatzantwort hat.
:::

::: step 2. Speichere den Schlüssel sicher

1. Erstelle im Dashboard des KI-Anbieters einen API-Schlüssel.
2. Speichere ihn in den Zugangsdaten oder Verbindungen des Automatisierungs-Tools, nie in einer Tabelle, einem Dokument oder einem Chat.
3. Lege in den Abrechnungseinstellungen des Anbieters ein monatliches Ausgabenlimit fest.

**Du erkennst, dass es geklappt hat, wenn** der Schlüssel nur in den Zugangsdaten gespeichert ist und ein Ausgabenlimit gesetzt ist.
:::

::: step 3. Teste mit 20 Beispielen

1. Lass 20 echt wirkende Beispiele durchlaufen.
2. Zähle die Fehler.
3. Verbessere die Anweisungen und teste erneut.

**Du erkennst, dass es geklappt hat, wenn** 20 Beispiele getestet und die Fehler gezählt sind.
:::

::: step 4. Schätze die Kosten

1. Führe den Schritt 10-mal mit typischen Eingaben aus.
2. Sieh die Kosten auf der Nutzungsseite des Anbieters nach.
3. Multipliziere mit den erwarteten monatlichen Durchläufen und nimm es in dein Angebot auf.

**Du erkennst, dass es geklappt hat, wenn** eine monatliche Kostenschätzung aufgeschrieben ist.
:::

## Wenn etwas schiefgeht

- **Die KI gibt lange Antworten:** Verlang nur ein Wort.
- **Oft die falsche Kategorie:** Füge mehr Beispiele hinzu.
- **Schlüssel ist bekannt geworden:** Widerrufe ihn sofort und erstelle einen neuen.
- **Kosten höher als erwartet:** Nimm ein kleineres Modell oder weniger Durchläufe.

::: checklist KI-Schritt hinzugefügt

- Der KI-Schritt hat Rolle, Optionen, Beispiele und eine Regel für Unsicherheit
- Mit 20 Beispielen getestet und Fehler gezählt
- Monatliche Kosten geschätzt
- Schlüssel in den Zugangsdaten gespeichert, mit Ausgabenlimit
  :::

::: assignment note Füge KI-Sortierung hinzu
Füge der Automatisierung aus Lektion 2 einen KI-Schritt hinzu, der jede Formularnachricht in Kategorien sortiert und nur die „Vertrieb“-Nachrichten an deine Benachrichtigung schickt. Schreib auf, wie genau die Ergebnisse bei deinen 20 Tests waren.
:::
