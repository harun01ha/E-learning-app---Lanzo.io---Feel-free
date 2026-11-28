---
slug: ds-shopify-flow-automations
title: "Shopify-Flow-Automatisierungen"
summary: "Nutze Shopify Flow, um riskante Bestellungen zu markieren, dich bei großen Bestellungen zu warnen und ausverkaufte Produkte auszublenden, ohne zusätzliche Apps."
outcome: "Du hast drei Shopify-Flow-Workflows am Laufen, jeden einmal getestet."
estCostText: "Shopify Flow ist in den meisten Shopify-Tarifen enthalten [verify]"
---

::: why
Shopify Flow ist ein eingebautes Tool, das in deinem Shop Regeln nach dem Muster „wenn das passiert, prüfe das, dann tu jenes“ ausführt. Es fängt Probleme ab, während du schläfst, und übernimmt die kleinen Aufgaben, die deinen Tag auffressen.
:::

## Bevor du startest

- **Shopify Flow installiert.** Öffne in deinem Admin **Apps**, suche im Shopify App Store nach „Flow“ und installiere es, falls du es nicht siehst. Wenn es in deinem Tarif nicht angeboten wird, überspring diese Lektion vorerst.
- **Deine E-Mail** für Warnungen, die du täglich checkst.
- **Eine Testbestellung**, die du anlegen kannst (nimm ein Produkt mit niedrigem Preis und einen Rabattcode, der es gratis macht, oder bestelle deinen eigenen Artikel).

## So funktioniert Flow

- **Auslöser (Trigger):** etwas passiert (Bestellung erstellt, Lagermenge ändert sich).
- **Bedingung:** eine Prüfung (Risikostufe ist hoch, Summe über $200).
- **Aktion:** was Flow tut (ein Tag hinzufügen, dir eine E-Mail schicken, ein Produkt ausblenden).

## Mach es Schritt für Schritt

::: step 1. Öffne Flow und sieh dir die Vorlagen an
Öffne die Flow-App und klicke auf **Create workflow** (Workflow erstellen) oder stöbere in **Templates** (Vorlagen). Lies die Namen von fünf Vorlagen. Starte mit einem leeren Workflow, damit du die Bestandteile lernst.

**Du erkennst, dass es geklappt hat, wenn** du den Editor mit einem Feld **Select a trigger** (Auslöser auswählen) siehst.
:::

::: step 2. Baue „Riskante Bestellungen anhalten“

- Auslöser: **Order created** (Bestellung erstellt).
- Bedingung: die **risk level** (Risikostufe) der Bestellung ist **Medium** (Mittel) oder **High** (Hoch).
- Aktion 1: **Add order tags** (Bestell-Tags hinzufügen), mit dem Tag `check-risk`.
- Aktion 2: **Send internal email** (Interne E-Mail senden) an dich selbst, mit der Bestellnummer im Betreff.

Nenne den Workflow „Riskante Bestellungen anhalten“ und schalte ihn auf **On**.

**Du erkennst, dass es geklappt hat, wenn** der Workflow in deiner Liste als On angezeigt wird.
:::

::: step 3. Baue „Warnung bei großer Bestellung“

- Auslöser: **Order created**.
- Bedingung: **Total price** (Gesamtpreis) ist größer als dein üblicher Höchstwert (zum Beispiel das Dreifache deiner durchschnittlichen Bestellung).
- Aktion: **Send internal email** an dich selbst: „Prüfe Adresse und Risiko, bevor du bestellst.“

Nenne ihn „Warnung bei großer Bestellung“ und schalte ihn auf **On**.

**Du erkennst, dass es geklappt hat, wenn** der zweite Workflow auf On steht.
:::

::: step 4. Baue „Ausverkauft, ausblenden“

- Auslöser: **Product variant inventory quantity changed** (oder der ähnlichste Bestands-Auslöser).
- Bedingung: die Menge ist 0 oder weniger.
- Aktion: **Add product tags** mit `sold-out` und **Hide the product**, falls deine Liste diese Aktion anbietet.

Gib ihm einen Namen und schalte ihn auf **On**. Wenn deine Dropshipping-App ausverkaufte Produkte schon ausblendet, lass die Ausblenden-Aktion weg und behalte nur das Tag.

**Du erkennst, dass es geklappt hat, wenn** der dritte Workflow auf On steht.
:::

::: step 5. Teste sie
Gib eine Testbestellung auf und öffne den **Run history** (Ausführungsverlauf) des Workflows (such nach einem Link **Runs** am Workflow). Prüfe, ob er gelaufen ist und was er getan hat. Senke beim Workflow für riskante Bestellungen kurz den Schwellenwert der Bedingung (zum Beispiel Risikostufe Low oder höher), um zu bestätigen, dass er markiert, und stelle ihn dann zurück.

**Du erkennst, dass es geklappt hat, wenn** im Verlauf eine Ausführung erscheint und die Bestellung das Tag hat, das du gesetzt hast.
:::

::: step 6. Verbinde es mit deiner Bestell-App
Such in deiner Dropshipping-App nach einer Einstellung, um Bestellungen mit einem bestimmten Tag anzuhalten, und gib `check-risk` ein. Wenn sie keine hat, füge deiner täglichen Routine einen Schritt hinzu: „Bestellungen mit dem Tag check-risk prüfe ich selbst, bevor ich bestelle.“

**Du erkennst, dass es geklappt hat, wenn** eine markierte Bestellung nicht ohne dich an den Lieferanten geht.
:::

::: step 7. Schreibe es in deine Routine
Füge deiner Tagesnotiz drei Zeilen hinzu: was jeder Workflow tut und wie man ihn ausschaltet.

**Du erkennst, dass es geklappt hat, wenn** du die Notiz einer Hilfe übergeben könntest.
:::

## Wenn etwas schiefgeht

- **Zu viele Warnungen.** Erhöhe den Betrag für „große Bestellung“ oder ändere die Risikobedingung auf nur High.
- **Keine E-Mail kommt an.** Prüfe den Spam-Ordner und die Adresse in der Aktion.
- **Ein Workflow hat etwas ausgeblendet, was er nicht sollte.** Schalte ihn zuerst auf Off und korrigiere dann die Bedingung.

::: checklist Flow

- Flow ist installiert
- Drei Workflows stehen auf On
- Jeder ist einmal im Test gelaufen
- Sie sind in meiner Tagesnotiz aufgeschrieben
  :::

::: assignment note Meine Automatisierungen
Liste deine drei Automatisierungen auf und ein Problem, das sie in den ersten zwei Wochen entdeckt haben.
:::
