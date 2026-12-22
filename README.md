# Spurensuche im Schilf

Lern-App zur Literarkritik an Ex 2,1-10 für den Religionsunterricht (E-Jahrgang). Reine statische Web-App ohne Anmeldung, ohne Backend und ohne Verbindung zu fremden Servern: Auch die Schriften liegen im Projekt. Fortschritt und Notizen werden nur im Browser des jeweiligen Geräts gespeichert.

Die App ist für iPads im Querformat und für den Beamer gebaut.

## Ablauf

1. **Lesen:** Text und Bild Vers für Vers erschließen.
2. **Stolpersteine:** jeden Vers beurteilen, danach erscheint die Erklärung.
3. **Vermutung:** aus den Stolpersteinen selbst eine Hypothese zur Schwester entwickeln.
4. **Schichten:** die Schicht ausblenden, Aussagen zuordnen, Notiz schreiben.
5. **Hintergründe:** fünf Karten mit Quellen.
6. **Erläutern:** eigener Text mit Satzanfängen und Prüfliste.
7. **Quiz:** Rückblick auf die ganze Einheit.

Jede Station öffnet sich erst, wenn die vorige bearbeitet ist. **Für die Lehrkraft:** Mit `?lehrkraft` am Ende der Adresse sind alle Stationen sofort offen, zum Beispiel <https://simfischer.github.io/Exegese-Mose/?lehrkraft>.

## Lokal starten

`index.html` im Browser öffnen. Es muss nichts installiert werden.

## Auf GitHub Pages veröffentlichen

GitHub Pages ist eingerichtet: Jede Änderung auf dem Branch `main` geht nach etwa einer Minute automatisch online.

Falls es neu eingerichtet werden muss: im Repository **Settings → Pages** öffnen, bei **Source** den Eintrag **Deploy from a branch** wählen, dann **main** und **/ (root)** einstellen und speichern.

Die App liegt unter: <https://simfischer.github.io/Exegese-Mose/>

## Texte ändern

Alle Texte stehen in [`js/inhalte.js`](js/inhalte.js). Das geht auch direkt auf GitHub: Datei öffnen, Stift-Symbol, ändern, **Commit changes**.

| Was | Wo in `js/inhalte.js` |
|---|---|
| Stellenangabe unter dem Bibeltext | `BIBEL_QUELLE` (ganz oben) |
| Bibeltext, Erklärungen, Stolpersteine, Denkanstöße | `VERSE` |
| Aufgaben der Stationen | `AUFGABEN` |
| Station 3, Fragen und Rückmeldungen | `VERMUTUNG` |
| Station 4, Aussagen und Merksatz | `AUSSAGEN`, `MERKSATZ`, `NOTIZ_SCHICHTEN` |
| Station 5, Karten und Quellen | `KARTEN`, `QUELLEN` |
| Station 6, Satzanfänge und Prüfliste | `ERLAEUTERN` |
| Quizfragen und Einstieg | `QUIZ`, `QUIZ_START` |
| Sätze am Ende | `EINORDNUNG`, `AUSBLICK` |

Texte stehen zwischen geraden Anführungszeichen `"…"`. Im Text selbst bitte nur die deutschen Zeichen „…“ verwenden, sonst startet die App nicht. Kursiv: `<i>…</i>`, fett: `<b>…</b>`.

## Aufbau

- `index.html`: Seitengerüst
- `css/style.css`: Gestaltung, Farben stehen oben als Variablen
- `js/inhalte.js`: alle Texte
- `js/illustration.js`: die Zeichnung als SVG, jede Figur ist eine Gruppe mit eigener ID
- `js/app.js`: Ablauf der Stationen
- `assets/`: Logo, Kreuze, Fisch und Schriften (EB Garamond und Oswald, SIL Open Font License)
