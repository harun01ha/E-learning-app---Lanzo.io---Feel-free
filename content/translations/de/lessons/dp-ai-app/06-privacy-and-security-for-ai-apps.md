---
slug: privacy-and-security-for-ai-apps
title: "Datenschutz und Sicherheit: Schlüssel, Nutzerdaten und Gesundheitsdaten"
summary: "KI-gebaute Apps haben schon Nutzerdaten offengelegt, weil Zugriffsregeln für die Datenbank fehlten. Prüfe die Sicherheit deiner App, bevor sich echte Menschen anmelden, sammle so wenig Daten wie möglich und geh mit Gesundheitsdaten besonders sorgfältig um."
outcome: "Deine App hat Zugriffsregeln für ihre Daten, keine offenliegenden geheimen Schlüssel, eine Datenschutzerklärung und nur die Daten, die sie braucht."
estCostText: Kostenlos
---

::: why
Deine Käufer:innen vertrauen dir ihre E-Mail-Adressen, Passwörter und persönlichen Angaben an. 2025 wurde eine Sicherheitslücke in Apps erfasst, die mit einem beliebten KI-Builder gebaut wurden: Fehlende Datenbankregeln erlaubten Außenstehenden, Daten zu lesen oder zu ändern. Du bist für die Daten deiner Nutzer:innen verantwortlich, auch wenn eine KI den Code geschrieben hat.
:::

## Die vier Prüfungen, bevor echte Nutzer:innen kommen

**1. Kann eine Person die Daten einer anderen sehen?**
Lege zwei Testkonten an. Logge dich als Person A ein und versuche, die Einträge von Person B zu öffnen (ändere eine ID in der Webadresse, falls es eine gibt). Du solltest blockiert werden. Bitte den Builder: _„Stelle sicher, dass jede Tabelle Zugriffsregeln hat, damit Nutzer:innen nur ihre eigenen Daten lesen und ändern können."_ Wenn dein Builder Supabase nutzt, heißt das Row Level Security für jede Tabelle.

**2. Sind geheime Schlüssel versteckt?**
Bitte den Builder: _„Liste jeden API-Schlüssel auf, den diese App nutzt, und bestätige, dass keiner im Browser sichtbar ist."_ Zahlungs- und KI-Schlüssel müssen auf der Serverseite bleiben.

**3. Ist der Admin-Bereich geschützt?**
Nur dein Konto sollte die Admin-Seiten erreichen. Teste es ausgeloggt und als normale:r Nutzer:in.

**4. Sind KI-Funktionen begrenzt?**
Begrenze, wie viele KI-Anfragen jede Person pro Tag stellen kann, damit nicht eine Person (oder ein Bot) deine Rechnung in die Höhe treibt.

## Sammle weniger

- Frage nur, was die Hauptaufgabe braucht.
- Mach sensible Fragen optional.
- Lass Nutzer:innen ihr Konto und ihre Daten löschen.

## Gesundheitsdaten

Gewicht, Krankheiten, Schwangerschaft und ähnliche Angaben sind nach der DSGVO **besondere Kategorien personenbezogener Daten** mit strengeren Regeln. Wenn deine App-Idee sie braucht:

- überlege eine Version, die sie nicht braucht (zum Beispiel Essenspläne nach Vorlieben, nicht nach Krankheit)
- wenn du sie sammeln musst, hol dir vor dem Start Rat
- stelle die App niemals als medizinischen Rat dar

## Deine Datenschutzerklärung

Veröffentliche vor dem Start eine Datenschutzerklärung, die sagt, was du sammelst, warum, welche Dienste es speichern (Builder, Zahlungsanbieter, KI-Anbieter) und wie Nutzer:innen es löschen können.

::: callout warning
Wenn du nach dem Start ein Sicherheitsproblem findest, behebe es sofort, prüfe, ob Daten offengelegt wurden, und hol dir Rat, ob du Nutzer:innen oder Behörden informieren musst.
:::

## Mach es, Schritt für Schritt

::: step 1. Teste den Datenzugriff mit zwei Konten

1. Lege Person A und Person B mit ausgedachten E-Mail-Adressen an und füge jeder ein paar Einträge hinzu.
2. Logge dich als A ein, öffne einen Eintrag von A und notiere dir die Webadresse; ändere die ID in der Adresse auf einen Eintrag von B.
3. Wenn du die Daten von B sehen kannst, bitte den Builder: „Stelle sicher, dass jede Tabelle Zugriffsregeln hat, damit Nutzer:innen nur ihre eigenen Daten lesen und ändern können." Teste dann erneut.

**Du erkennst, dass es geklappt hat, wenn** Person A keinen Eintrag von Person B sehen oder ändern kann.
:::

::: step 2. Prüfe Schlüssel und Admin-Bereich

1. Bitte den Builder: „Liste jeden API-Schlüssel auf, den diese App nutzt, und bestätige, dass keiner im Browser sichtbar ist."
2. Öffne deine veröffentlichte App ausgeloggt und versuche die Adresse deiner Admin-Seite; versuche es dann als normale:r Nutzer:in.
3. Beide Versuche sollten blockiert werden; wenn nicht, behebe es und teste erneut.

**Du erkennst, dass es geklappt hat, wenn** keine geheimen Schlüssel sichtbar sind und nur du den Admin-Bereich erreichst.
:::

::: step 3. Begrenze die KI-Nutzung und sammle weniger

1. Setze ein Limit für KI-Funktionen, zum Beispiel 5 Vorschläge pro Nutzer:in und Tag.
2. Gehe deine Datenliste durch und entferne alles, was die Hauptaufgabe nicht braucht, oder mach es optional.
3. Füge in den Kontoeinstellungen die Option „Mein Konto löschen" hinzu und teste, ob sie die Daten der Testperson löscht.

**Du erkennst, dass es geklappt hat, wenn** die KI-Nutzung begrenzt ist und ein Testkonto vollständig gelöscht werden kann.
:::

::: step 4. Veröffentliche eine Datenschutzerklärung

1. Schreibe auf, was du sammelst, warum, welche Dienste es speichern (Builder, Stripe, KI-Anbieter) und wie man es löscht.
2. Füge sie als Seite in deiner App hinzu und verlinke sie vom Registrierungsbildschirm und von der Fußzeile.
3. Wenn du Gesundheitsdaten sammelst, hol dir vor dem Start Rat.

**Du erkennst, dass es geklappt hat, wenn** eine Datenschutzerklärung online und von der Registrierung aus verlinkt ist.
:::

## Wenn etwas schiefgeht

- **Person A kann die Daten von Person B sehen:** Lade niemanden ein, bis das behoben und erneut getestet ist.
- **Ein Schlüssel ist im Browser sichtbar:** Entferne ihn, erstelle einen neuen Schlüssel in diesem Dienst und speichere ihn über die Secrets-Einstellung des Builders.
- **Du weißt nicht, was der Builder geändert hat:** Bitte ihn, die Zugriffsregeln in einfachen Worten zu erklären.
- **Problem nach dem Start entdeckt:** Behebe es, prüfe, was offengelegt wurde, und hol dir Rat, wie du Nutzer:innen informierst; das ist keine Rechtsberatung.

::: checklist Bevor du weitermachst

- Nutzer:innen können die Daten der anderen nicht sehen (getestet)
- Im Browser sind keine geheimen Schlüssel sichtbar
- Ich sammle nur, was nötig ist, und habe eine Datenschutzerklärung
  :::

::: assignment note Sicherheitstest
Führe die vier Prüfungen mit zwei Testkonten durch und schreibe das Ergebnis jeder Prüfung auf. Behebe alles, was durchfällt, bevor du Tester:innen einlädst.
:::

Diese Lektion enthält allgemeine Informationen, keine Rechtsberatung.
