---
slug: meta-account-pixel-tracking
title: "Meta: Business-Konto, Pixel und Tracking"
summary: "Richte deine Meta-Business-Tools ein, verbinde deinen Shop mit der offiziellen Shopify-App von Meta und beweise, dass Käufe erfasst werden."
outcome: "Dein Meta-Business-Portfolio, dein Werbekonto und dein Pixel sind eingerichtet, und ein Test zeigt, dass Seitenaufrufe, In-den-Warenkorb und Käufe erfasst werden."
estCostText: "Kostenlos (du zahlst nur für Anzeigen)"
---

::: why
Anzeigen werden nur besser, wenn die Plattform weiß, **wer gekauft hat**. Der Pixel und seine Server-Verbindung sagen Meta, wann ein Besucher in den Warenkorb legt und kauft, damit Meta mehr solche Leute finden kann und deine Berichte die echten Kosten pro Kauf zeigen. Ohne funktionierendes Tracking sind die Zahlen deines Tests nur Vermutungen.
:::

## Bevor du anfängst

- **Deine Marken-E-Mail**, dein Facebook-Login mit eingeschalteter **Anmeldung in zwei Schritten** und eine **Zahlungskarte** für das Werbekonto (es wird nichts abgebucht, bevor Anzeigen laufen).
- **Deine Materialien:** Logo, Markenname, Shop-Link und dein professionelles Instagram-Konto.
- **Ein Laptop.** Diese Bildschirme sind am Computer viel einfacher.
- **Zahlungen und Richtlinien deines Shops** aus der Phase „Baue den Shop“: Meta prüft den Shop, und die Datenschutzerklärung muss sagen, dass du Daten mit Meta teilst.
- **Etwa 45 Minuten.** Manche Freigaben dauern länger; in der Wartezeit kannst du andere Lektionen beenden.

## Die Bausteine

| Baustein                   | Was es ist                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Facebook-Seite**         | Die Seite deiner Marke. Anzeigen laufen in ihrem Namen                                                                          |
| **Instagram-Konto**        | Das professionelle Konto deiner Marke aus der Lektion „Auf Instagram Reels und YouTube Shorts weiterverwenden“, mit der Seite verbunden |
| **Business-Portfolio**     | Metas Container für deine Seite, dein Werbekonto, deinen Pixel und deine Leute (früher Business Manager genannt)                 |
| **Werbekonto**             | Wo Kampagnen liegen und wo deine Karte belastet wird                                                                            |
| **Pixel (Dataset)**        | Erfasst, was Besucher in deinem Shop tun                                                                                        |
| **Conversions API**        | Schickt dieselben Ereignisse von den Servern von Shopify, damit Werbeblocker sie nicht verstecken können                        |

## Richte es ein

::: step 1. Erstelle die Seite und das Business-Portfolio [screenshot 7-4-a.png]
Erstelle eine Facebook-Seite mit deinem Markennamen, Logo und Shop-Link. Erstelle dann in der Meta Business Suite ein Business-Portfolio und füge die Seite und dein Instagram-Konto hinzu.

**Du erkennst, dass es geklappt hat, wenn** dein Business-Portfolio deine Seite und dein Instagram-Konto auflistet.
:::

::: step 2. Erstelle das Werbekonto
Erstelle in den Einstellungen des Business-Portfolios ein Werbekonto. Nimm die **Währung deines Shops** und **deine Zeitzone**. Füge eine Zahlungsmethode hinzu. Schalte die Anmeldung in zwei Schritten für dein Facebook-Konto ein.

**Du erkennst, dass es geklappt hat, wenn** das Werbekonto in deinem Business-Portfolio mit der Währung deines Shops und deiner Zeitzone erscheint. Prüfe beides, bevor du speicherst.
:::

::: step 3. Installiere die Meta-App in Shopify [screenshot 7-4-b.png]
Füge in Shopify den Vertriebskanal **Facebook & Instagram** hinzu (die offizielle App von Meta). Verbinde dein Facebook-Konto, dein Business-Portfolio, deine Seite, dein Instagram-Konto und dein Werbekonto. Lass sie einen Pixel erstellen oder verbinden.

**Du erkennst, dass es geklappt hat, wenn** die App deine Seite, dein Instagram-Konto, dein Werbekonto und einen Pixel (Dataset) als verbunden anzeigt.
:::

::: step 4. Wähle die Stufe der Datenfreigabe
In Shopify: **Sales channels → Facebook & Instagram → Settings → Data sharing settings** (Vertriebskanäle → Facebook & Instagram → Einstellungen → Einstellungen zur Datenfreigabe). Schalte die Datenfreigabe ein und wähle eine Stufe. **Enhanced** (Erweitert) oder **Maximum** (Maximal) fügen die Conversions API hinzu, die Käufe von Server zu Server schickt, sodass Werbeblocker im Browser sie nicht blockieren können. Stelle sicher, dass deine Datenschutzerklärung sagt, dass du Daten mit Meta teilst (siehe „Richtlinien-Seiten“).

**Du erkennst, dass es geklappt hat, wenn** die Datenfreigabe als eingeschaltet angezeigt wird, mit der Stufe, die du gewählt hast.
:::

::: step 5. Bestätige deine Domain
Bestätige in den Einstellungen des Business-Portfolios unter Markensicherheit die Domain deines Shops. Die App von Shopify kann dabei helfen. So beweist du Meta, dass der Shop dir gehört.

**Du erkennst, dass es geklappt hat, wenn** die Domain in den Einstellungen deines Business-Portfolios als bestätigt angezeigt wird.
:::

## Beweise, dass das Tracking funktioniert

::: step 6. Teste mit einem echten Besuch
Öffne in Meta den **Events Manager** (Events-Manager) und wähle deinen Pixel. Nutze **Test events** (Testereignisse): Öffne deinen Shop über den Link, den es dir gibt, sieh dir das Produkt an, lege es in den Warenkorb, starte den Checkout und gib eine Testbestellung auf (siehe „Zahlungen, Steuereinstellungen und eine Testbestellung“). Jedes Ereignis sollte innerhalb weniger Minuten erscheinen.

Du kannst es auch im Browser prüfen: Installiere die Erweiterung **Pixel Helper** von Meta, öffne deine Produktseite, lege in den Warenkorb und sieh, welche Ereignisse sie meldet. Sie zeigt auch, ob der Pixel doppelt lädt.

**Du erkennst, dass es geklappt hat, wenn** alle fünf Ereignisse der Tabelle unten in Test events erscheinen.
:::

| Ereignis         | Wann es auslöst               | Musst du es sehen?             |
| ---------------- | ----------------------------- | ------------------------------ |
| PageView         | Irgendeine Seite lädt         | Ja                             |
| ViewContent      | Die Produktseite lädt         | Ja                             |
| AddToCart        | In den Warenkorb geklickt     | Ja                             |
| InitiateCheckout | Der Checkout öffnet sich      | Ja                             |
| Purchase         | Die Bestellung ist abgeschlossen | **Ja, das wichtigste**      |

::: callout warning
Installiere nicht „zur Sicherheit“ einen zweiten Meta-Pixel von Hand oder mit einer anderen App. Zwei Pixel, die denselben Kauf zählen, machen deine Zahlen falsch. Nutze nur die offizielle App von Meta.
:::

::: callout mistake
In der EU und in Großbritannien sorgt das Cookie-Banner (siehe „Datenschutz, Cookies und die Start-Checkliste“) dafür, dass manche Besucher nicht erfasst werden, bis sie zustimmen. Akzeptiere während deines Tests die Cookies, wenn du Ereignisse prüfst, sonst denkst du, das Tracking sei kaputt.
:::

## Wenn etwas schiefgeht

- **In Test events erscheint kein Ereignis.** Schalte Werbeblocker für deinen Shop aus, akzeptiere die Cookies in deinem Browser und warte ein paar Minuten. Versuche es dann noch einmal über den Link, den Test events dir gibt.
- **Purchase erscheint nicht, die anderen Ereignisse aber schon.** Gib eine neue Testbestellung auf und schließe sie ganz ab. Der Testmodus von Shopify Payments muss beim Testen eingeschaltet und danach **ausgeschaltet** sein.
- **Der Pixel lädt doppelt.** Eine andere App oder ein von Hand eingefügter Code ist installiert. Entferne den überzähligen und behalte die offizielle App von Meta.
- **Dein Konto ist eingeschränkt oder eine Anfrage wird abgelehnt.** Lies den Grund, der im Tool steht, behebe den Shop (Richtlinien, Kontaktdaten, funktionierender Checkout) und beantrage einmal eine Prüfung.
- **Du findest eine Einstellung nicht.** Meta benennt Menüs oft um. Suche im Business-Hilfecenter nach dem Namen der Einstellung oder such nach der ähnlichsten Bezeichnung.

::: checklist Bevor du fertig bist

- Seite, Instagram-Konto und Business-Portfolio verbunden
- Werbekonto in der Währung und Zeitzone meines Shops, mit Zahlungsmethode und Anmeldung in zwei Schritten
- Metas Shopify-App verbunden, nur ein Pixel
- Datenfreigabe eingeschaltet, und meine Datenschutzerklärung erwähnt sie
- Domain bestätigt
- Alle fünf Ereignisse (auch Purchase) in Test events gesehen
  :::

::: assignment note Tracking bewiesen
Schreibe auf: Währung und Zeitzone deines Werbekontos, die gewählte Stufe der Datenfreigabe, ob deine Domain bestätigt ist, und welche der fünf Ereignisse du in Test events gesehen hast. Mach nicht weiter, bevor Purchase erscheint.
:::
