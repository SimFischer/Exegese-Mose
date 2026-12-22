# Spurensuche im Schilf

Lern-App zur Literarkritik an Ex 2,1-10 für den Religionsunterricht (E-Jahrgang). Reine statische Web-App ohne Anmeldung, ohne Backend und ohne Verbindung zu fremden Servern: Auch die Schriften liegen im Projekt. Fortschritt und Notizen werden nur im Browser des jeweiligen Geräts gespeichert.

Die App ist für iPads im Querformat und für den Beamer gebaut.

## Ablauf

1. **Lesen:** Text und Bild Vers für Vers erschließen.
2. **Stolpersteine:** den Text Schritt für Schritt langsam lesen. Jede Frage lässt sich mit dem lösen, was bis dahin dasteht. Eine zweite Runde schaut auf drei hebräische Wörter.
3. **Vermutung:** aus den Stolpersteinen selbst eine Hypothese zur Schwester entwickeln.
4. **Schichten:** die Schicht ausblenden, Aussagen zuordnen, danach zu zweit den Streitfall austragen und Indizien gewichten.
5. **Hintergründe:** fünf Karten mit Hintergrundwissen.
6. **Urteilen:** Sachurteil zur Hypothese und Stellungnahme zur Bedeutung gewachsener Texte.
7. **Zwischenquiz:** Rückblick auf die bisherige Einheit.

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
| Bibeltext und Erklärungen (Station 1) | `VERSE` |
| Station 2, Fragen, Hinweise und Stolpersteine | `LESESCHRITTE`, `LESESTART`, `HEBRAEISCH`, `LESEENDE` |
| Aufgaben der Stationen | `AUFGABEN` |
| Station 3, Fragen und Rückmeldungen | `VERMUTUNG` |
| Station 4, Aussagen, Streitfall und Merksatz | `AUSSAGEN`, `STREITFALL`, `NOTIZ_SCHICHTEN`, `MERKSATZ` |
| Station 5, Karten | `KARTEN` |
| Station 6, Aufgaben, Satzanfänge, Checkliste, Erkenntnis | `URTEILEN` |
| Fachbegriffe zum Antippen | `BEGRIFFE`, im Text als `[[Begriff]]` |
| Quizfragen und Einstieg | `QUIZ`, `QUIZ_START` |
| Satz zum Ergebnis | `EINORDNUNG` |

Texte stehen zwischen geraden Anführungszeichen `"…"`. Im Text selbst bitte nur die deutschen Zeichen „…“ verwenden, sonst startet die App nicht. Kursiv: `<i>…</i>`, fett: `<b>…</b>`.

## Fachliteratur zu den Hintergründen (Station 5)

Nicht im Volltext geprüft sind Schmid, Gerhards (nur über die Rezension), Gertz und Weimar (nur zitiert bei Obiorah / Okafor, S. 84).

- Konrad Schmid: Moses Geburt und ihr literarisches Nachleben. In: Walter Bührer (Hg.): Schriftgelehrte Fortschreibungs- und Auslegungsprozesse (FAT II/108), Tübingen 2019, S. 159-177.
- Meik Gerhards: Die Aussetzungsgeschichte des Mose (WMANT 109), Neukirchen-Vluyn 2006, vorgestellt von Reinhard Achenbach in: Theologische Literaturzeitung 7/2008, Sp. 790-791.
- Peter Weimar: Exodus 1:1-2:10 als Eröffnungskomposition des Exodusbuches. In: Marc Vervenne (Hg.): Studies in the Book of Exodus, Leuven 1996, S. 179-208, hier S. 180-181 (Gegenposition: literarische Einheit).
- M. J. Obiorah / N. C. Okafor: Moses’ mother in Exodus 2:1-10. In: Acta Theologica 40/1 (2020), S. 83-101, hier S. 87.
- Text der Legende nach George A. Barton: Archaeology and the Bible, 3. Auflage, Philadelphia 1920, S. 310 (online: Internet Ancient History Sourcebook, Fordham University).
- Joshua J. Spoelstra: Hebrew tevah. In: Journal for Semitics 23/2i (2014), S. 484-499, hier S. 484-485.
- Jan Christian Gertz: Mose. In: WiBiLex, Das wissenschaftliche Bibellexikon im Internet, 2008.
- Thomas Schneider: Moses’ Name Is Semitic, Not Egyptian. In: TheTorah.com, 2026.

## Aufbau

- `index.html`: Seitengerüst
- `css/style.css`: Gestaltung, Farben stehen oben als Variablen
- `js/inhalte.js`: alle Texte
- `js/illustration.js`: die Zeichnung als SVG, jede Figur ist eine Gruppe mit eigener ID
- `js/app.js`: Ablauf der Stationen
- `assets/`: Logo, Kreuze, Fisch und Schriften (EB Garamond und Oswald, SIL Open Font License)
