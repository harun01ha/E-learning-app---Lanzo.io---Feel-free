---
slug: mk-tracking-attribution
title: "Tracking und Attribution, denen du vertrauen kannst"
summary: "Verstehe, warum Plattformen unterschiedliche Zahlen melden, und bewerte dein Marketing mit einer einzigen Wahrheitsquelle und kombinierten Ergebnissen."
outcome: "Du hast eine wöchentliche Tabelle, die von Plattformen gemeldete Verkäufe mit echten Verkäufen vergleicht, und du verfolgst die kombinierten Kosten pro Bestellung."
estCostText: "Kostenlos mit einer Tabelle; Tracking-Apps sind optional"
---

::: why
Zähl die von Meta, TikTok und Google gemeldeten Verkäufe zusammen, und du kommst oft auf mehr, als dein Shop wirklich verkauft hat. Jede Plattform zählt Verkäufe, an denen sie beteiligt war, nach ihren eigenen Regeln. Wenn du jedem Dashboard allein vertraust, gibst du zu viel aus. Ein einfacher wöchentlicher Abgleich mit deinen echten Verkäufen hält dich ehrlich.
:::

## Warum die Zahlen nicht übereinstimmen

- **Attributionsfenster:** Eine Plattform kann einen Verkauf noch bis zu mehreren Tagen nach einem Klick oder Aufruf zählen.
- **Doppelt gezählt:** Ein Käufer, der einen TikTok gesehen und auf eine Google-Anzeige geklickt hat, wird von beiden beansprucht.
- **Fehlende Daten:** Datenschutzeinstellungen und Einwilligung verbergen manche Verkäufe vor Pixeln.

## Richte das Tracking sauber ein

- Pixel **und** serverseitige Ereignisse (Meta Conversions API, TikTok Events API, erweiterte Conversions von Google), wo dein Shop sie unterstützt.
- **UTM-Tags** an jedem Link, den du kontrollierst (Bio-Links, E-Mails, Creator-Links), damit die Analysen deines Shops die Quelle zeigen.
- **Umfrage nach dem Kauf:** eine Frage nach dem Bezahlen: „Wo hast du zum ersten Mal von uns gehört?“. Günstig und überraschend nützlich.
- **Amazon-Verkäufer:** Nutze Amazon-Attribution-Links für Traffic von außen.

## Deine Wahrheitsquelle

Die **echten Bestellungen und der echte Umsatz** deines Shops oder Marktplatzes sind die Wahrheit. Plattformen sind Meinungen.

## Die wöchentliche kombinierte Tabelle

| Woche | Echte Bestellungen | Echter Umsatz | Gesamte Werbeausgaben | Kombinierte Kosten pro Bestellung | MER (Umsatz ÷ Werbeausgaben) | Meta sagt | TikTok sagt | Google sagt |
| ----- | ------------------ | ------------- | --------------------- | --------------------------------- | ---------------------------- | --------- | ----------- | ----------- |

- **Kombinierte Kosten pro Bestellung** = alle Werbeausgaben ÷ alle echten Bestellungen.
- **MER** (Marketing-Effizienz-Verhältnis) = der gesamte Umsatz ÷ alle Werbeausgaben.
- Vergleiche den MER mit deinem Break-even-MER aus der Gewinntabelle. Das sagt dir, ob das Marketing insgesamt Geld verdient.

## Bevor du anfängst

- **Dein Shop-Admin** und deine Werbekonten geöffnet.
- **Eine Tabelle** namens „Kombiniert wöchentlich“.
- **Die echten Bestellungen und Werbeausgaben der letzten Woche.**

## Schritt für Schritt

::: step 1. Prüfe die serverseitigen Ereignisse
Öffne in Shopify **Settings** (Einstellungen), **Apps and sales channels** (Apps und Vertriebskanäle), dann deinen Facebook-und-Instagram-Kanal, und prüfe, ob die Datenfreigabe auf **Maximum** (Maximal) steht (das nutzt die Conversions API). Öffne für TikTok den TikTok-Kanal und prüfe die Events API. Prüfe für Google die erweiterten Conversions in Google Ads unter **Goals** (Ziele).

**Du weißt, dass es geklappt hat, wenn** die Ereignisansicht jeder Plattform serverseitige Ereignisse neben den Browser-Ereignissen zeigt.
:::

::: step 2. Füge UTM-Tags hinzu
Baue Links mit utm_source, utm_medium und utm_campaign, zum Beispiel `?utm_source=tiktok&utm_medium=bio&utm_campaign=nov`. Nutze sie in Bio-Links, E-Mails und Creator-Links. Kostenlose Generatoren wie der Campaign URL Builder von Google erledigen das.

**Du weißt, dass es geklappt hat, wenn** ein Testklick in den Analysen deines Shops unter dem Namen der Quelle auftaucht.
:::

::: step 3. Füge eine Umfrage nach dem Kauf hinzu
Füg in Shopify eine Umfrage-App hinzu oder nutze die integrierte Umfrage-Option im Checkout. Stell eine Frage: „Wo hast du zum ersten Mal von uns gehört?“ mit den Optionen TikTok, Instagram, YouTube, Google, Freund, Sonstiges.

**Du weißt, dass es geklappt hat, wenn** eine Testbestellung nach dem Bezahlen die Umfrage zeigt.
:::

::: step 4. Baue die wöchentliche kombinierte Tabelle
Leg die Spalten aus der Tabelle an. Tipp bei Kombinierte Kosten pro Bestellung `=D2/B2` (Werbeausgaben geteilt durch echte Bestellungen) und beim MER `=C2/D2`. Wenn deine Tabelle ein Komma für Dezimalstellen nutzt, tippe `;` statt `,` zwischen die Teile einer Formel. Bei 40 Bestellungen, 2400 Umsatz und 800 Ausgaben zeigen sie 20 und 3.

**Du weißt, dass es geklappt hat, wenn** das Beispiel kombinierte Kosten pro Bestellung von 20 und einen MER von 3 ergibt.
:::

::: step 5. Vergleiche mit dem Break-even
Füg in einer Zelle deinen Break-even-MER aus der Gewinntabelle ein und eine Formel `=IF(F2>=G2,"Profitabel","Verlust")`.

**Du weißt, dass es geklappt hat, wenn** die Tabelle dir jede Woche sagt, ob das Marketing insgesamt Geld verdient.
:::

## Wenn etwas schiefgeht

- **Die Plattformen zählen zusammen mehr als die echten Verkäufe:** normal. Vertrau dem Shop.
- **In der Umfrage steht oft „Sonstiges“:** Füg die Optionen hinzu, die die Leute eintragen.
- **Keine serverseitigen Ereignisse:** Verbinde den Kanal neu und prüfe die Einstellungen des Einwilligungs-Banners.

::: callout mistake
Eine Werbeplattform abschalten, weil ihr eigenes Dashboard schlecht aussieht, und in der Woche darauf sinken deine Gesamtverkäufe. Ändere einen Kanal nach dem anderen und beobachte die kombinierten Zahlen.
:::

::: checklist Tracking

- Serverseitige Ereignisse an
- UTM-Tags an meinen Links
- Umfrage nach dem Kauf aktiv
- Wöchentliche kombinierte Tabelle begonnen
  :::

::: assignment note Meine kombinierten Zahlen
Schreib die echten Bestellungen der letzten Woche, die gesamten Werbeausgaben, die kombinierten Kosten pro Bestellung und den MER auf.
:::
