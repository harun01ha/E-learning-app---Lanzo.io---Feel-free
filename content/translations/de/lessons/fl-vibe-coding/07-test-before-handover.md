---
slug: test-before-handover
title: "Teste vor der Übergabe: Handy, Tempo, Links, Datenschutz"
summary: Ein kompletter Test einer Website vor der Übergabe, mit kostenlosen Tools für Ladezeit, Handy-Layout, defekte Links, grundlegende Barrierefreiheit und die Kontrolle, dass nichts Privates sichtbar ist.
outcome: Du hast eine wiederverwendbare Test-Checkliste und deine Übungswebsite besteht sie.
estCostText: Kostenlos
---

::: why
KI-gebaute Websites sehen im Builder oft perfekt aus und gehen auf einem echten Handy oder in einem alten Browser kaputt. Die Kundschaft findet diese Fehler vor ihren eigenen Kund*innen. Testen macht dich zur Profi statt zu jemandem, der nur auf „Generieren“ drückt.
:::

## Die Test-Checkliste

### Aussehen und Funktion

- Jede Seite auf einem kleinen Handy, einem großen Handy, einem Tablet und einem Laptop
- Mindestens zwei Browser (zum Beispiel Chrome und Safari)
- Jeder Button und jeder Link führt an die richtige Stelle
- Das Menü öffnet und schließt sich auf dem Handy
- Formulare werden gesendet und zeigen eine Dankesnachricht

### Ladezeit

- Lass jede Hauptseite durch **PageSpeed Insights** laufen (das kostenlose Tool von Google unter pagespeed.web.dev). Achte vor allem auf das Handy-Ergebnis.
- Behebe die üblichen Probleme: riesige Bilder (komprimiere sie), zu viele Animationen, große Videos, die automatisch starten.

### Grundlegende Barrierefreiheit (gute Praxis für alle)

- Text lesbar: groß genug und mit starkem Kontrast zum Hintergrund
- Jedes Bild hat eine kurze Textbeschreibung (Alt-Text)
- Die Website lässt sich allein mit der Tastatur bedienen (die Tab-Taste springt durch Links und Buttons)
- Buttons sagen, was sie tun („Ersttermin buchen“, nicht „Hier klicken“)

### Datenschutz und Sicherheit

- Keine geheimen Schlüssel im Seitencode sichtbar (Seite öffnen, Rechtsklick, „Seitenquelltext anzeigen“, nach „key“ und „secret“ suchen)
- Formulare senden Daten nur an die Kundschaft
- Keine Testdaten, Testseiten oder deine persönlichen Angaben bleiben sichtbar
- Wenn es eine Datenbank gibt, kann eine fremde Person keine Daten lesen, die sie nicht sehen sollte (nur bei gelben/roten Projekten)

### Inhalt

- Rechtschreibung und Grammatik geprüft
- Alle Fakten (Preise, Zeiten, Adressen) von der Kundschaft freigegeben
- Kein Platzhaltertext wie „Lorem ipsum“

::: callout tip
Lass dir auch von der KI beim Testen helfen: „Verhalte dich wie ein strenger Tester. Liste 20 Dinge auf, die auf dieser Seite kaputtgehen oder Besucher*innen verwirren könnten.“ Prüf dann jedes selbst.
:::

::: callout mistake
Nur auf deinem eigenen Laptop zu testen. Die meisten Besucher*innen von Websites kleiner Unternehmen sind auf dem Handy.
:::

## Schritt für Schritt

::: step 1. Teste auf dem Handy

1. Öffne jede Seite auf einem Handy.
2. Prüf Buttons, Menüs und Formulare.
3. Behebe Layout-Probleme.

**Du erkennst, dass es geklappt hat, wenn** jede Seite auf einem Handy funktioniert.
:::

::: step 2. Teste Ladezeit und Links

1. Lass die Hauptseiten durch PageSpeed Insights (pagespeed.web.dev) laufen und achte vor allem auf das Handy.
2. Klick jeden Link an.
3. Behebe defekte Links und große Bilder.

**Du erkennst, dass es geklappt hat, wenn** die Ladezeit geprüft ist und keine Links defekt sind.
:::

::: step 3. Teste Barrierefreiheit und Datenschutz

1. Prüf Textgröße, Kontrast und Alt-Texte der Bilder.
2. Prüf die Datenschutzhinweise und dass keine Geheimnisse im Code stehen.
3. Prüf die Rechtschreibung der Inhalte.

**Du erkennst, dass es geklappt hat, wenn** die Prüfungen zu Barrierefreiheit und Datenschutz bestanden sind.
:::

::: step 4. Lass die KI beim Testen helfen

1. Frag: „Verhalte dich wie ein strenger Tester. Liste 20 Dinge auf, die kaputtgehen könnten.“
2. Prüf jedes selbst.
3. Speicher die Checkliste.

**Du erkennst, dass es geklappt hat, wenn** die Checkliste gespeichert ist.
:::

## Wenn etwas schiefgeht

- **Niedriger Handy-Wert:** Komprimier die Bilder.
- **Defekter Link:** Reparier oder entfern ihn.
- **Schwacher Kontrast:** Mach den Text dunkler.
- **Der KI-Test findet nichts:** Teste von Hand.

::: checklist Die Übungswebsite besteht

- Funktioniert auf vier Bildschirmgrößen und in zwei Browsern
- Handy-Ladezeit geprüft und große Probleme behoben
- Grundlagen der Barrierefreiheit erledigt
- Keine Geheimnisse oder Testdaten sichtbar
  :::

::: assignment note Speicher deine Checkliste
Kopier diese Checkliste in deine eigene Vorlage. Geh sie bei deiner Übungswebsite durch und notier alles, was du behoben hast. Du wirst sie bei jedem Kundenprojekt durchgehen.
:::
