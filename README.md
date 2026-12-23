# Sternschlau

Lernspiel für die bayerische Grundschule, Klasse 1 bis 4, mit zwei Profilen. Läuft als App vom Home-Bildschirm auf iPad und iPhone, nach dem ersten Laden auch ohne Internet.

<img src="assets/marke/icons/icon-512.png" width="160" alt="App-Symbol: lachender Stern mit runder Brille und buntem Schweif">

## Auf iPad und iPhone bringen

1. Öffne die Adresse der App in **Safari**.
2. Tippe auf Teilen und dann auf „Zum Home-Bildschirm“. Gibt es den Schalter „Als Web-App öffnen“, lass ihn an.
3. Öffne die App über ihr Symbol und tippe auf „Jetzt einrichten“. Das dauert zwei Minuten.

Richte sie erst **nach** dem Hinzufügen ein. Die App auf dem Home-Bildschirm hat einen eigenen Speicher, was vorher in Safari eingetragen wurde, kommt nicht mit.

**Wo liegt der Spielstand?** Nur auf diesem Gerät, in der App. Es gibt kein Konto und keinen Server. Wer die App vom Home-Bildschirm löscht, löscht auch den Stand. Speichere deshalb einmal im Monat eine Sicherung: Für Eltern → Einstellungen → Sicherung speichern.

**Zweites Gerät oder Umzug?** Die Sicherung speichern, per AirDrop hinüberschicken und dort einspielen. Auch Sicherungen aus der früheren Fassung „Sternenpfad“ passen. Zwei Geräte gleichen sich nicht von selbst ab.

**Neue Fassung:** Die App lädt sie im Hintergrund und wechselt beim nächsten Öffnen, nie mitten in einer Aufgabe. Der Spielstand bleibt.

## Für Eltern

**Was in der Schule gerade dran ist:** Für Eltern → „Schule“. Dort stellst du ein, wie weit die Klasse ist, welche Fibel und welches Mathebuch sie hat, in welcher Reihenfolge die Buchstaben kommen und ob dein Kind katholische oder evangelische Religion oder Ethik hat. Der Weg im Spiel, der „Sternenpfad“, richtet sich danach.

**Zwei Minuten am Abend:** Für Eltern → „Diese Woche“.

**Auf Papier:** Zu jedem Thema gibt es ein Übungsblatt und eine Probe auf A4, auf Wunsch mit Lösungsblatt. Der Weg dorthin: Kapitel öffnen → „Auf Papier üben“, oder Für Eltern → „Arbeitsblätter und Proben auf Papier“. Am Computer im Browser druckt die App direkt. Hören, Klatschen und Nachspielen gehen auf Papier nicht, diese Aufgaben fehlen dort.

**Vor dem ersten Abend:** Zuerst „Jetzt einrichten“ (etwa zwei Minuten). Dann passt der Tagesplan: ein neues Kapitel und zwei bekannte zum Auffrischen. Ohne Einrichten bekommt jedes Kind am ersten Tag drei neue Kapitel, das ist zu viel.

**Selbst ausprobieren:** Für Eltern → Einstellungen → „Probelauf starten“, oder am Ende der Einrichtung. Alle Kapitel sind offen, Spielchips sind da, der Stand der Kinder bleibt unberührt. Nur gesetzte Fahnen bleiben für den Testbericht erhalten. Die Lasche am linken Rand beendet den Probelauf. Auch Neuladen beendet ihn.

**Gerätecheck und Testbericht:** Für Eltern → Einstellungen. Prüft Ton, Stimme und Speichern. Der Bericht fasst Gerät, Zeiten, Fahnen, Spieltempo und technische Fehler ohne Namen zusammen und lässt sich in den Chat mit Claude kopieren.

**Lange Kapitel:** Ab zwölf Karten fragt die App in der Mitte, ob das Kind weitermachen oder eine Pause machen will. Danach geht es an derselben Stelle weiter.

**Hier hakt es:** Das Fähnchen oben neben der Aufgabe merkt sich, was falsch, unverständlich oder zu schwer war. Alle Meldungen stehen unter Für Eltern → „Diese Woche“ und lassen sich als Text kopieren, zum Beispiel in den Chat mit Claude. Von selbst wird nichts verschickt.

**Dauer der Proben:** Voreingestellt sind für das erste Kind 15 Minuten ohne Note, für das zweite 45 Minuten mit Note, in Nebenfächern höchstens 20 Minuten. Englisch hat in der Voreinstellung keine Note. Ändern: Für Eltern → Einstellungen.

**Wenn ein Spiel ruckelt:** Das Gerät merkt sich, welche Grafikstufe flüssig lief, und beginnt beim nächsten Mal damit. Fest einstellen lässt sich das unter Für Eltern → Einstellungen. Nach manchen Runden fragt das Spiel „Wie war das Spiel?“ und wird danach leichter oder kniffliger.

**Umfang:** 295 Kapitel für die Klassen 1 bis 4, zehn Spiele mit je zehn Stufen, Blitztraining, Baumhaus.

**Tägliches Blitztraining:** eine kurze Lernkartei für Lesen, Rechnen und Merkwörter. Jede gewusste Karte kommt in wachsendem Abstand wieder. Es läuft keine sichtbare Uhr; wer schnell antwortet, sieht kurz „Blitz!“. Für gewusste Karten gehen am Himmel Lichter an. Die erste Runde am Tag bringt 10 Sterne, jede weitere 3, ein fertiges Sternbild einen Spielchip.

**Noch offen:** Auf einem echten iPad oder iPhone ist noch nichts geprüft, nur in nachgestellten Bildschirmgrößen. Das betrifft vor allem Drucken aus der App, Lautstärke, Tempo der Spiele und die Spracheingabe.

## Bauen und starten

`npm ci`, danach:

| Befehl | Ergebnis |
|---|---|
| `npm run app` | `dist/app/`: die App für den Home-Bildschirm, bereit für jeden Webserver mit https |
| `npm run server` | zeigt `dist/app` unter http://localhost:4174, `?datum=2026-12-22` in der Adresse setzt ein anderes Datum |
| `npm run pruefe` | prüft alle Inhalte |
| `npm run pruefe:app` | prüft die App im Browser, auch ohne Netz (braucht Playwright und den laufenden Server) |
| `npm run build` | zusätzlich `dist/web/` (Fassung im Claude-Konto) und `dist/sternschlau.html` (Einzeldatei für den Computer) |

**Bereitstellen:** `.github/workflows/app.yml` prüft und baut bei jedem Push auf `main`. Eine Adresse für iPad und iPhone gibt es über GitHub Pages, sobald das Repository öffentlich ist: Settings → General → „Change visibility“ → Public, dann Settings → Pages → Source = „GitHub Actions“, dann Actions → „App“ → „Run workflow“. Solange es privat ist, lässt der Lauf das Bereitstellen aus. Privat geht es nur mit einem bezahlten GitHub-Tarif, dann die beiden `if`-Zeilen in der Ablaufdatei entfernen.

**Namen:** Im Quelltext stehen keine echten Kindernamen, die Profile heißen „Kind 1“ und „Kind 2“. Eingetragen werden sie in der App. Eine private `familie.json` neben `build.mjs` belegt `dist/web` und die Einzeldatei vor, sie ist von Git ausgeschlossen. `dist/app` nutzt sie nie, der Bau bricht ab, falls doch ein Name daraus auftaucht.

**Umbenennen:** Der Name steht nur in `src/core/marke.js`. Danach die Startbilder neu erzeugen (siehe unten). Die internen Schlüssel im Speicher heißen weiter `sternenpfad-…`, sonst gingen Spielstände verloren.

**Symbol ändern:** `tools/icon/stern.py` rendert die Figur in 3D (Python mit `bpy`, `scipy`, `pillow`), `tools/icon/symbole.py` schneidet alle Größen, `node tools/icon/startbilder.cjs assets/marke/figur.png Sternschlau assets/marke/start` und `tools/icon/klein.py` erzeugen die Startbilder. Ergebnisse liegen in `assets/marke/` und werden beim Bau nur kopiert.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `src/content/plan.js` | Zeitstrahl: Etappen je Schuljahr, Kapitel, Fächer, Ferien |
| `src/content/k1-*.js` bis `k4-*.js` | Lernkarten, Übungen und Probeaufgaben |
| `src/core/` | Bewertung, Noten, Belohnungen, Speicher, Sprache, Ton. Mitmach-Aufgaben: `machen.js`, Auswahl der Runde: `runde.js`, Papier: `papier.js`, Schulbücher: `buecher.js`, Grafikstufe: `geraet.js` |
| `src/ui/` | Oberfläche. Elternbereich: `eltern.jsx`, Assistent und Elternschranke: `einrichten.jsx`, Stile dazu: `eltern.css` |
| `src/vis/`, `src/grafik/` | Rechenbilder, Sachbilder, Karten |
| `src/games/` | Zehn Belohnungsspiele (große für Tickets, kleine für Spielchips); Dateien mit `_` sind Helfer |
| `spec/` | Format der Inhalte und Regeln für Autoren |
| `assets/marke/` | App-Symbol, Startbilder, Figur |
| `src/app/` | Dienst für den Betrieb ohne Netz |
| `research/` | Abgleich mit dem LehrplanPLUS je Kapitel, Schulrecht, Ferien, Lizenzen |

## Inhalte ändern oder ergänzen

Format: `spec/INHALT.md`. Danach immer prüfen: `node tools/pruefe.mjs k3-hsu`. Lesbare Ausgabe aller Karten und Aufgaben mit Lösung: `node tools/lesen.mjs k3-hsu`.

| Werkzeug | Was es prüft |
|---|---|
| `node tools/pruefe.mjs alle` | Format, Lösungen, Bilder, Töne, Sprachregeln |
| `node tools/stufen.mjs` | Hat jede Übungsstufe mindestens zwölf Aufgaben? |
| `node tools/mischung.mjs alle` | Hat jede Stufe genug Aufgaben ohne Ankreuzen? |
| `node tools/papier.mjs` | Lässt sich jede Aufgabe drucken? Zählt auch alle Aufgaben |
| `node tools/doppelt.mjs` | Zeigt sehr ähnliche Aufgaben im selben Kapitel zum Durchsehen |
| `node tools/ratbar.mjs` | Verrät sich die richtige Antwort durch ihre Länge? |
| `node tools/lehrplan.mjs` | Führt die Nachweise in `research/lehrplan/` mit dem Wortlaut des LehrplanPLUS zusammen (der Volltext liegt nicht im Repository). Ergebnis: `research/lehrplan-abgleich.md` und die Lehrplansätze im Elternbereich |
| `node tools/sticker.mjs` | Vergibt je Kapitel ein eigenes Stickerbild. Nach jedem neuen Kapitel ausführen |

## Vorlesestimme

Die Sätze sind vorab mit einem Sprachmodell (Qwen3-TTS, Apache 2.0) eingesprochen und liegen als Tonpakete je Kapitel neben der App. Fehlt eine Aufnahme, liest die Stimme des Geräts.

1. `tools/stimme/sammle.mjs` sammelt alle Sätze, die die App vorlesen kann. Zusammengesetzte Texte der Oberfläche stehen in `zusatz.mjs`, die Aussprache (Zahlen, Buchstaben, Zeichen) regelt `laut.mjs`.
2. `tools/stimme/auftrag.json` auf dem Zweig `stimme` ändern und hochladen: GitHub spricht alle noch fehlenden Sätze ein (`.github/workflows/stimme.yml`), hört jede Aufnahme gegen und legt sie unter Releases in `stimme-lager` ab.
3. Beim Bauen der App (`app.yml`) entstehen daraus die Tonpakete.

Aktueller Stand und nächste Schritte: `UEBERGABE.md`.

Geänderte oder neue Texte liest bis zum nächsten Einsprechen das Gerät vor.

## Lizenzen

Alle Quellen: `research/lizenzen.md`. Die Lizenztexte der enthaltenen Fremdbestandteile legt der Bau als `lizenzen.txt` neben die App. Karten: Natural Earth (gemeinfrei); Regierungsbezirke: © GeoBasis-DE / BKG (2021), Datenlizenz Deutschland – Namensnennung – Version 2.0 (www.govdata.de/dl-de/by-2-0), Grenzen vereinfacht. Diese Angabe muss bei jeder Weitergabe dabeibleiben.
