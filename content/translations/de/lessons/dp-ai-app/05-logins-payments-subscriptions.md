---
slug: logins-payments-subscriptions
title: "Logins, Zahlungen und Abos"
summary: "Binde Zahlungen sicher an, meist über Stripe, teste sie im Testmodus und entscheide, wie Abos starten, sich verlängern und enden. Mit deinem eigenen Stripe-Konto werden Umsatzsteuer und Sales Tax zu deiner Aufgabe."
outcome: "Deine App nimmt Testzahlungen an und gibt Zugang oder entzieht ihn korrekt."
estCostText: "Builder-Tarif mit Zahlungen (etwa 20 bis 50 $ im Monat) plus Stripe-Gebühren pro Zahlung"
---

::: why
Bei Zahlungen kosten Fehler echtes Geld: Menschen, die doppelt belastet werden, die bezahlt haben, aber nicht hineinkommen, oder die gekündigt haben und trotzdem weiter zahlen. Wenn du jeden Fall vor dem Livegang testest, schützt du deine Käufer:innen und deinen Ruf.
:::

## So läuft es normalerweise

1. Dein Builder verbindet sich mit **Stripe**, einem Zahlungsanbieter. Du legst ein Stripe-Konto in deinem Namen an.
2. Du legst deine **Produkte und Preise** (zum Beispiel 9 $ im Monat oder 79 $ im Jahr) in Stripe an.
3. Der Builder fügt einen Bezahlvorgang hinzu. Wenn jemand zahlt, markiert die App die Person als Abonnent:in.
4. Wenn jemand kündigt oder eine Zahlung fehlschlägt, entzieht die App den Zugang zum richtigen Zeitpunkt.

Jeder Builder macht das anders. Base44 zum Beispiel braucht den Tarif Builder oder höher, startet dich im Testmodus und führt den Bezahlvorgang nur in der veröffentlichten App aus.

## Teste jeden Fall (im Testmodus)

| Fall                          | Was passieren sollte                                                                |
| ----------------------------- | ----------------------------------------------------------------------------------- |
| Neue:r Nutzer:in zahlt        | Bekommt sofort Zugang und eine Quittung                                             |
| Nutzer:in kündigt             | Behält den Zugang bis zum Ende des bezahlten Zeitraums und verliert ihn dann        |
| Zahlung schlägt fehl          | Bekommt eine Nachricht; der Zugang endet nach der Kulanzfrist, die du wählst        |
| Rückerstattung                | Zugang wird entzogen, Geld wird zurückgezahlt                                       |
| Nutzer:in wechselt den Tarif  | Preis und Zugang werden korrekt aktualisiert                                        |

## Steuern: ein wichtiger Unterschied

Bei Payhip wird die Steuer auf digitale Produkte für dich erledigt. **Mit deinem eigenen Stripe-Konto bist du der Verkäufer**, also gelten die Regeln zu EU-Umsatzsteuer, britischer Umsatzsteuer und US-Sales-Tax direkt für dich. Möglichkeiten:

- prüfe, welche Steuer-Tools dein Zahlungsanbieter anbietet (Stripe hat kostenpflichtige Steuerfunktionen)
- lass dich vor dem Livegang von einer Steuerberatung beraten
- halte Preise einfach und Unterlagen sauber

## App-Stores

Wenn du später im Apple App Store oder bei Google Play veröffentlichst, gelten deren Regeln für In-App-Käufe für digitale Inhalte. Die Base44-Dokumentation rät, vorerst keine digitalen Inhalte in Store-Apps zu verkaufen. Starte mit einer Web-App, die man im Browser öffnet.

::: callout warning
Füge geheime Zahlungsschlüssel niemals in Chat-Nachrichten, öffentliche Seiten oder den sichtbaren Teil der App ein. Lass die Integration des Builders sie speichern und nutze eingeschränkte Schlüssel nur dort, wo die Dokumentation es sagt.
:::

## Mach es, Schritt für Schritt

::: step 1. Richte Stripe und deine Preise ein

1. Lege auf stripe.com ein Stripe-Konto in deinem Namen oder dem Namen deines Unternehmens an und lass es im Testmodus (der Schalter für den Testmodus ist im Dashboard).
2. Gehe in Stripe zu **Product catalogue** (Produktkatalog), klicke auf **Add product** (Produkt hinzufügen) und lege deinen Tarif an, zum Beispiel „Monatlich, 9 $, wiederkehrend" und „Jährlich, 79 $, wiederkehrend".
3. Folge in deinem Builder seinen Schritten zur Stripe-Integration, damit er sich mit deinem Konto verbindet; füge niemals geheime Schlüssel in den Chat ein.

**Du erkennst, dass es geklappt hat, wenn** deine Preise im Stripe-Testmodus erscheinen und der Builder meldet, dass Stripe verbunden ist.
:::

::: step 2. Veröffentliche und teste eine neue Zahlung

1. Veröffentliche die App (viele Builder führen den Bezahlvorgang nur in der veröffentlichten Version aus).
2. Registriere dich mit einem neuen Testkonto und zahle mit der Stripe-Testkarte 4242 4242 4242 4242, einem beliebigen Datum in der Zukunft und einem beliebigen 3-stelligen Code.
3. Prüfe, ob du sofort Zugang bekommst und die Zahlung in Stripe unter **Payments** (Zahlungen) erscheint.

**Du erkennst, dass es geklappt hat, wenn** die Testzahlung in Stripe erscheint und die Testperson Zugang hat.
:::

::: step 3. Teste Kündigung, fehlgeschlagene Zahlung, Rückerstattung und Tarifwechsel

1. Kündige das Test-Abo auf der Kontoseite der App und prüfe, ob der Zugang bis zum Ende des Zeitraums bleibt.
2. Nutze die Stripe-Testkarte für eine abgelehnte Zahlung (sie steht in der Test-Dokumentation von Stripe) und prüfe, ob die Person eine Nachricht bekommt.
3. Erstatte eine Testzahlung in Stripe zurück und wechsle eine Testperson von monatlich auf jährlich; prüfe jedes Mal, ob Zugang und Preis aktualisiert werden.

**Du erkennst, dass es geklappt hat, wenn** sich alle fünf Fälle aus der Tabelle richtig verhalten haben und in deinem Testprotokoll stehen.
:::

::: step 4. Plane Steuern und die Grenzen der App-Stores

1. Schreibe eine Notiz: „Mit meinem eigenen Stripe-Konto bin ich bei Umsatzsteuer und Sales Tax der Verkäufer."
2. Sieh dir die Steuer-Tools von Stripe an oder buche ein kurzes Gespräch mit einer Steuerberatung, bevor du in den Live-Modus wechselst.
3. Entscheide, vorerst als Web-App zu starten, nicht in App-Stores.

**Du erkennst, dass es geklappt hat, wenn** du vor dem Livegang einen Steuerplan aufgeschrieben hast.
:::

## Wenn etwas schiefgeht

- **Der Bezahlvorgang öffnet sich nicht:** Prüfe, ob du die veröffentlichte App testest, nicht die Vorschau.
- **Die Person hat bezahlt, aber keinen Zugang:** Bitte den Builder zu prüfen, wie er Nutzer:innen nach der Zahlung als Abonnent:innen markiert, und teste erneut.
- **Eine Person, die gekündigt hat, hat nach Ende des Zeitraums noch Zugang:** Behebe das vor dem Livegang; es ist ein häufiger Fehler.
- **Du bist bei Steuern unsicher:** Wechsle erst in den Live-Modus, wenn du eine Beratung gefragt hast; das ist keine Steuerberatung.

::: checklist Bevor du weitermachst

- Zahlungen funktionieren im Testmodus in allen fünf Fällen
- Ich weiß, dass Steuern mit meinem eigenen Stripe-Konto meine Aufgabe sind
- Ich starte als Web-App, nicht in App-Stores
  :::

::: assignment note Testprotokoll
Spiele alle fünf Testfälle durch und schreibe auf, was in jedem passiert ist. Behebe jeden Fall, der sich nicht richtig verhalten hat.
:::

Diese Lektion enthält allgemeine Informationen, keine Steuer- oder Rechtsberatung.
