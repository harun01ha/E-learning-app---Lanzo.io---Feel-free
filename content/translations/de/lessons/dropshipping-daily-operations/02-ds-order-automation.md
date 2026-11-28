---
slug: ds-order-automation
title: "Bestellungen automatisieren mit DSers oder AutoDS"
summary: "Schicke Bestellungen mit einem Klick oder automatisch an Lieferanten, synchronisiere das Tracking zurück zu Shopify und lege Sicherheitsregeln für Risiko, Bestand und Preis fest."
outcome: "Eine Testbestellung ist von Shopify zum Lieferanten gegangen und ihr Tracking ist zurückgekommen, mit eingeschalteten Sicherheitsregeln."
estCostText: "Es gibt kostenlose Tarife; Bezahltarife ab etwa $20 im Monat [verify]"
---

::: why
Jede Bestellung von Hand aufzugeben funktioniert bei 5 Bestellungen pro Woche, nicht bei 50. Abgetippte Adressen führen zu falschen Lieferungen, und vergessene Trackingnummern erzeugen „Wo ist meine Bestellung?“-Nachrichten. Dropshipping-Apps geben Bestellungen auf und synchronisieren das Tracking für dich, aber sie brauchen Sicherheitsregeln, damit sie nie nicht verfügbare Artikel verkaufen oder mit Verlust versenden.
:::

## Bevor du startest

- **Ein Produkt, das schon mit einem Lieferanten verknüpft ist.** Das hast du beim Aufbau deines Shops gemacht.
- **Dein Shopify-Admin** und ein Konto bei deiner Lieferantenplattform (zum Beispiel AliExpress für DSers).
- **Eine Zahlungsmethode** für den Lieferanten. Nimm eine Karte mit einem Limit, bei dem du dich wohlfühlst, nicht deine Hauptkarte.
- **Etwa 45 Minuten** und eine echte Bestellung zum Testen (du kannst dein eigenes Produkt bestellen).

## Was du automatisieren kannst

| Aufgabe                                | Wonach du in den App-Einstellungen suchst                                               |
| -------------------------------------- | --------------------------------------------------------------------------------------- |
| Bestellungen beim Lieferanten aufgeben | Zuerst Sammelbestellung („place all“); automatische Bestellung erst später              |
| Tracking zurück zu Shopify             | Automatische Tracking-Synchronisierung, mit Benachrichtigung des Kunden                 |
| Bestandsänderungen                     | Eine Warnung oder automatisch „ausverkauft“, wenn der Bestand beim Lieferanten null ist |
| Preisänderungen                        | Eine Warnung oder eine automatische Aktualisierung mit einer Mindestmargen-Regel        |
| Varianten-Zuordnung                    | Jede Shopify-Variante mit der genau passenden Lieferantenvariante verknüpft             |

## Mach es Schritt für Schritt

::: step 1. Wähle eine App und installiere sie
Öffne den Shopify App Store in deinem Admin (**Apps**, dann **Shopify App Store**), suche die App, die am besten zu deinem Lieferanten passt (DSers für AliExpress; AutoDS oder Spocket für andere Netzwerke), und installiere sie. Folge der Anmeldung, um dein Lieferantenkonto zu verbinden.

**Du erkennst, dass es geklappt hat, wenn** sich die App in deinem Shopify-Admin öffnet und deine Produkte zeigt.
:::

::: step 2. Ordne jede Variante zu
Öffne ein Produkt in der App. Prüfe bei jeder Variante (Größe, Farbe), dass sie auf dieselbe Lieferantenvariante zeigt und dass die **Versandart** zu dem passt, was dein Shop verspricht. Wenn auf deiner Seite 7 bis 12 Tage steht, lass nicht die billigste, langsamste Versandart ausgewählt.

**Du erkennst, dass es geklappt hat, wenn** jede Variante eine Lieferantenvariante mit der richtigen Farbe und Größe zeigt und eine Versandart, die du gewählt hast.
:::

::: step 3. Schick eine Testbestellung
Gib eine echte Bestellung für dein eigenes Produkt mit deiner eigenen Adresse auf. Öffne in der App die Bestellliste und schicke diese Bestellung mit einem Klick an den Lieferanten (Sammelbestellung oder „place order“). Schalte die automatische Bestellung noch nicht ein.

**Du erkennst, dass es geklappt hat, wenn** die Lieferantenplattform die Bestellung mit deiner Adresse und der richtigen Variante zeigt.
:::

::: step 4. Prüfe, ob das Tracking zurückkommt
Warte, bis der Lieferant versendet. Dann öffne die Bestellung in Shopify und suche im Bereich Fulfillment (Auftragsabwicklung) nach einer Trackingnummer. Prüfe, ob die Versand-E-Mail bei dir angekommen ist.

**Du erkennst, dass es geklappt hat, wenn** die Trackingnummer in der Shopify-Bestellung erscheint, ohne dass du sie getippt hast.
:::

::: step 5. Lege die Sicherheitsregeln fest
Schalte in den App-Einstellungen in dieser Reihenfolge ein:

1. **Bestandswarnungen.** Warnung oder Produkt ausblenden, wenn der Bestand beim Lieferanten null ist.
2. **Preiswarnungen.** Du wirst benachrichtigt, wenn sich der Einkaufspreis ändert; schreibe deine Mindestmarge aus deinem Gewinn-Sheet daneben.
3. **Prüfung vor der Bestellung.** Jede als riskant markierte Bestellung (siehe die Lektion zu Shopify Flow) oder mit unvollständiger Adresse wird für dich angehalten.

**Du erkennst, dass es geklappt hat, wenn** du jede Sicherheitseinstellung benennen kannst und weißt, wo sie in der App liegt.
:::

::: step 6. Entscheide über die automatische Bestellung
Bleib bei der Ein-Klick-Sammelbestellung für die ersten 20 Bestellungen. Wechsle erst zur automatischen Bestellung, wenn du gesehen hast, dass 20 Bestellungen mit der richtigen Variante und Adresse beim Lieferanten angekommen sind.

**Du erkennst, dass es geklappt hat, wenn** du das Datum oder die Anzahl Bestellungen aufgeschrieben hast, bei der du umstellst.
:::

## Wenn etwas schiefgeht

- **Es wurde die falsche Variante bestellt.** Die Zuordnung stimmt nicht. Korrigiere sie, kontaktiere den Lieferanten sofort und sag es dem Kunden.
- **Das Tracking kommt nie zurück.** Prüfe zuerst die Bearbeitungszeit des Lieferanten. Dann prüfe, ob die Einstellung für die Tracking-Synchronisierung an ist. Als letzten Schritt kopiere die Nummer von Hand.
- **Die App verlangt ein Upgrade.** Starte mit dem kostenlosen Tarif; zahle erst, wenn dein Bestellvolumen es braucht, und vergleiche den Preis mit der gesparten Zeit.

::: callout mistake
Automatisch bestellen mit der billigsten Versandart, obwohl deine Produktseite schnellere Lieferung verspricht. Passe die Versandart an das an, was du versprochen hast.
:::

::: checklist Bestellautomatisierung

- Eine Testbestellung ist beim Lieferanten angekommen
- Das Tracking ist in Shopify zurückgekommen
- Varianten- und Versandzuordnung geprüft
- Bestands- und Preisregeln sind an
- Riskante Bestellungen werden zur Prüfung angehalten
  :::

::: assignment note Meine Automatisierung
Schreibe auf, welche App du gewählt hast, welche Regeln du eingeschaltet hast und wie viele Minuten pro Woche du sparen willst.
:::
