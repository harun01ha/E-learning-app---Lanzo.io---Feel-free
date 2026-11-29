---
slug: forms-bookings-payments-safely
title: Formulare, Buchungen und Zahlungen, ohne Geheimnisse preiszugeben
summary: Wie du Kontaktformulare, Buchungen und Zahlungen mit vertrauenswürdigen Diensten statt mit eigenem Code einbaust, wie geheime Schlüssel funktionieren und die Datenschutz-Grundlagen für personenbezogene Daten.
outcome: Deine Übungswebsite hat ein funktionierendes Formular oder einen Buchungslink mit einem vertrauenswürdigen Dienst, ohne Geheimnisse im Code der Website.
estCostText: Kostenlose Tarife reichen meist aus
---

::: why
Formulare, Buchungen und Zahlungen machen aus einer Website ein Geschäftswerkzeug, und genau dort passieren auch die meisten Datenlecks. Wenn du vertrauenswürdige Dienste nutzt und weißt, welche Schlüssel geheim bleiben müssen, kannst du diese Funktionen als Anfänger*in sicher einbauen.
:::

## Nutze zuerst vertrauenswürdige Dienste

| Funktion        | Sicherer Ansatz für Anfänger*innen                                                                                                                 |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kontaktformular | Das eingebaute Formular des Website-Builders oder ein vertrauenswürdiger Formulardienst, der eine E-Mail an die Inhaberin oder den Inhaber schickt |
| Buchungen       | Das bestehende Buchungssystem der Kundschaft verlinken oder einbetten (Kalender-Buchungsseiten, Praxissoftware)                                    |
| Zahlungen       | Zahlungslinks oder Bezahlseiten des Zahlungsanbieters (Stripe, PayPal, Shopify), statt selbst mit Kartendaten umzugehen                            |
| Newsletter      | Das Anmeldeformular aus dem E-Mail-Marketing-Tool der Kundschaft einbetten                                                                         |

Für diese Unternehmen sind Sicherheit und Compliance die Hauptaufgabe. Deine Aufgabe ist, sie richtig zu verbinden.

## Geheime Schlüssel in einfachen Worten

Viele Dienste geben dir **Schlüssel** (lange Codes), um sie zu verbinden.

- **Öffentliche Schlüssel** sind dafür gedacht, im Code der Website zu stehen. Sie sind nur sicher, wenn die Zugriffsregeln des Dienstes richtig eingestellt sind.
- **Geheime Schlüssel** geben vollen Zugriff. **Sie dürfen nie im Code einer Website stehen, den Besucher\*innen herunterladen.** Die Dokumentation von Supabase sagt zum Beispiel, dass man den geheimen Schlüssel nie im Browser verwenden soll, weil er alle Zugriffsregeln umgeht.

Wenn ein KI-Builder dich bittet, einen geheimen Schlüssel einzufügen, prüf, wohin er ihn legt. Er gehört in die sicheren Einstellungen des Tools für die Nutzung auf dem Server (oft „Umgebungsvariablen“ oder „Secrets“ genannt), nie in den Code einer Seite.

::: callout warning
Wenn dein Projekt Daten in einer Datenbank speichert, braucht jede Tabelle, auf die die Website zugreifen kann, Zugriffsregeln. Supabase nennt sie Row Level Security und rät, sie für jede Tabelle in einem offenen Schema zu aktivieren. Ohne Regeln können Fremde die Daten lesen oder ändern. Deshalb stufen wir eigene Datenbanken für Anfänger*innen als gelb oder rot ein.
:::

## Datenschutz-Grundlagen (allgemeine Informationen)

Wenn ein Formular Namen, E-Mail-Adressen oder Telefonnummern erfasst:

- Erfass nur, was nötig ist.
- Setz einen kurzen Hinweis neben das Formular, was mit den Daten passiert, mit einem Link zur Datenschutzerklärung der Kundschaft.
- In der EU gilt die DSGVO. Die Kundschaft ist für ihre Datenschutzerklärung verantwortlich; du sorgst dafür, dass das Formular dazu passt.
- Teste, dass Formularnachrichten nur an die E-Mail-Adresse oder das Tool der Kundschaft gehen, nicht an deine.

## Teste es

1. Schick das Formular mit deinen eigenen Daten ab. Ist es im Postfach der Inhaberin oder des Inhabers angekommen?
2. Versuch es leer, mit falschem E-Mail-Format und mit einer sehr langen Nachricht abzuschicken.
3. Klick auf einem Handy auf die Buchungs- und Zahlungslinks.
4. Frag die KI: „Liste jeden Schlüssel und jedes Passwort in diesem Projekt auf und wo es gespeichert ist.“ Prüf alles, was sie findet.

## Schritt für Schritt

::: step 1. Wähle vertrauenswürdige Dienste

1. Nutze vertrauenswürdige Dienste für Formulare, Buchungen und Zahlungen, zum Beispiel einen Formulardienst, ein Buchungstool und Stripe Payment Links.
2. Vermeide es, eigenen Code für Login oder Zahlung zu bauen.
3. Führ sie in deinem Bauplan auf.

**Du erkennst, dass es geklappt hat, wenn** vertrauenswürdige Dienste gewählt sind.
:::

::: step 2. Halte Geheimnisse sicher

1. Öffentliche Schlüssel dürfen nur dann im Code der Website stehen, wenn die Zugriffsregeln richtig eingestellt sind.
2. Geheime Schlüssel dürfen nie im Code der Website stehen, den Besucher*innen herunterladen.
3. Speicher Geheimnisse in den Secret-Einstellungen des Tools.

**Du erkennst, dass es geklappt hat, wenn** kein geheimer Schlüssel im Code der Website steht.
:::

::: step 3. Füg die Datenschutz-Grundlagen hinzu

1. Füg bei Formularen einen Datenschutzhinweis hinzu.
2. Erfass nur, was du brauchst.
3. Prüf, dass Besucher*innen aus der EU abgedeckt sind (DSGVO).

**Du erkennst, dass es geklappt hat, wenn** die Formulare einen Datenschutzhinweis haben.
:::

::: step 4. Teste

1. Schick es mit deinen Daten ab und prüf das Postfach.
2. Versuch es leer, mit falscher E-Mail-Adresse und mit langen Nachrichten.
3. Bitte die KI, jeden Schlüssel und seinen Speicherort aufzulisten, und prüf das nach.

**Du erkennst, dass es geklappt hat, wenn** alle Tests bestanden sind.
:::

## Wenn etwas schiefgeht

- **Das Formular sendet nicht:** Prüf die Einstellungen des Dienstes.
- **Geheimer Schlüssel im Code gefunden:** Entfern ihn und tausch den Schlüssel gegen einen neuen aus.
- **Buchungslink auf dem Handy kaputt:** Teste den eingebetteten Inhalt.
- **Der Zahlungstest schlägt fehl:** Nutze den Testmodus.

::: checklist Funktionen sicher eingebaut

- Formular, Buchung oder Zahlung nutzt einen vertrauenswürdigen Dienst
- Keine geheimen Schlüssel im Code der Website
- Datenschutzhinweis neben dem Formular
- Formular getestet, auch mit falschen Eingaben
  :::

::: assignment note Bau eine Funktion ein
Bau mit einem vertrauenswürdigen Dienst ein Kontaktformular oder einen Buchungslink in deine Übungswebsite ein. Schreib auf, welchen Dienst du genutzt hast, wo ein Schlüssel gespeichert ist und wohin die Nachrichten gehen.
:::
