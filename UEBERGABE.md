# Übergabe: eigene Vorlesestimme

Stand 23.12.2026, 18:20 Uhr (17:20 UTC). Diese Datei beschreibt, was läuft, was fertig ist und wie es weitergeht. Nach der Übernahme in `main` kann sie gelöscht werden.

## Ziel

Die App liest bisher mit der Stimme des Geräts vor, und die klingt schlecht. Sie bekommt eine eigene, vorab eingesprochene Stimme: Stimme A, „Lehrerin“ (Vorlage `tools/stimme/vorlagen/lehrerin.flac`). Eingesprochen wird auf den Rechnern von GitHub.

## Vorgaben des Auftraggebers

- Nur ein gesammelter Push nach `main`, und zwar erst, wenn Klasse 1 und Klasse 3 komplett fertig und geprüft sind. Vorher bleibt die alte Fassung online.
- Sparsam mit GitHub umgehen. Pushes auf `stimme` nur, wenn ein neuer Einsprech-Lauf nötig ist.
- Reihenfolge: Klasse 1 und Bedientexte, dann Klasse 3, zuletzt Klasse 2 und 4. Bis dahin liest dort das Gerät.
- Übernahme in `main` nur nach ausdrücklicher Freigabe. Jeder Push auf `main` stellt die App neu bereit.
- Das Repository ist öffentlich: keine Namen von Kindern, keine Zugangsdaten.

## Was gerade läuft

Alles läuft auf GitHub ohne weiteres Zutun, eine offene Claude-Sitzung ist dafür nicht nötig.

| Lauf (Actions, „Stimme“) | Inhalt | Stand |
|---|---|---|
| [51359647124](https://github.com/Bluefield-Solutions/Sternschlau/actions/runs/51359647124) | Klasse 1 und Bedientexte, 33.987 Sätze, 50 Teile | läuft, um 18:11 Uhr 41 von 50 Teilen eingesprochen, Ende geschätzt gegen 22 Uhr |
| der wartende, Auftrag `klasse1-3` | Klasse 3 und geänderte Sätze aus Klasse 1, rund 67.700 Sätze, 50 Teile | wartet, bis der erste fertig ist, danach geschätzt fünf bis sechs Stunden |

Die Läufe warten aufeinander (`concurrency: stimme`). Der zweite sieht nach, was schon in der Ablage liegt, und spricht nur, was fehlt oder dessen Aussprache geändert wurde. **Während beide laufen oder warten, `tools/stimme/auftrag.json` nicht noch einmal hochladen:** GitHub hält nur einen wartenden Lauf und verwirft den älteren.

Viele Jobs enden nach Sekunden mit „skipped“. Das ist gewollt: Ein Teil der zugeteilten Rechner ist fünfmal langsamer und gibt sofort auf. Für jeden Teil gibt es fünf Versuche, der erste schnelle Rechner übernimmt ihn.

Im Lauf 51359647124 griff die Sperre gegen Doppelarbeit nicht: GitHub lässt gleichnamige Artefakte zu, deshalb wurden viele Teile mehrfach gesprochen. Das kostet dort nur Zeit. Seit dem Auftrag `klasse1-3` fragt jeder Rechner vorher ab, ob der Teil vergeben ist, und bei gleichzeitiger Meldung macht nur der erste weiter. Die Abfrage ist gegen die echten Daten des Laufs getestet, im Betrieb auf GitHub noch nicht.

Damit ein Lauf neu ausgelöst wird, muss sich `auftrag.json` ändern, zum Beispiel der `name`.

Ergebnis je Lauf unter Releases, `stimme-lager`: `<name>-<nr>.tar` (alle Aufnahmen), `-liste.json` (Sätze), `-bericht.jsonl` (Auffälligkeiten), `-stichprobe.tgz` (bis zu 240 Aufnahmen).

## Fertig

- Wiedergabe in der App (`src/core/tonstimme.js`): Tonpakete je Kapitel, Vorladen, Betrieb ohne Netz, Ersatz durch die Gerätestimme bei fehlender Aufnahme.
- Elternbereich: „Stimme für unterwegs“ mit „Alles laden“.
- Satzliste (`sammle.mjs`, `zusatz.mjs`), Aussprache (`laut.mjs`), Einsprechen und Gegenhören (`sprich.py`), Auftrag (`auftrag.mjs`), Läufe (`stimme.yml`, `app.yml`).
- Sätze enthalten nie Vornamen oder Tagesdaten, damit jeder Satz fertig eingesprochen werden kann.

## Geprüft und nicht geprüft

Geprüft:
- `npm run pruefe` ohne Fehler.
- Durchläufe im Browser (Klasse 1 und 3, je fünf Tage) ohne Fehler, mit Platzhalterton.
- Stichprobe der Kapitel sowie Baumhaus, Spiele, Training und Proben: kein Satz ohne Aufnahme, mit Platzhalterton.
- 120 Probeaufnahmen mit einem zweiten Spracherkenner: 2,2 % Zeichenabweichung, überwiegend Schreibweisen. Ein klarer Fehler: „-lich“ ohne Anfang; heißt inzwischen „Endung lich“.

Nicht geprüft:
- App mit den vollständigen echten Aufnahmen, der neue Schritt in `app.yml`.
- Echtes iPad und iPhone, Verhalten des Stummschalters.
- Klang nach Gehör. Beurteilt wurde nur mit Messwerten.

## So geht es weiter

1. Beide Läufe abwarten. Danach im Protokoll von „vorbereiten“ und in `-bericht.jsonl` nachsehen, wie viele Sätze offen oder auffällig sind.
2. Fehlen ganze Teile: `auftrag.json` auf dem Zweig `stimme` unverändert lassen bis auf einen neuen `name` (zum Beispiel `rest1`) und einmal hochladen. Es wird nur gesprochen, was fehlt.
3. Aufnahmen holen, packen, bauen (auf einem Rechner mit etwa 5 GB freiem Platz):

   ```bash
   npm ci
   mkdir -p tmp/lager tmp/ton && gh release download stimme-lager -p '*.tar' -D tmp/lager
   for f in $(ls tmp/lager/*.tar | sed -E 's/(.*-)([0-9]+)\.tar$/\2 &/' | sort -n | cut -d' ' -f2); do tar -xf "$f" -C tmp/ton; done
   node tools/stimme/sammle.mjs 1,3 16 tmp/liste.json && node tools/stimme/packe.mjs tmp/liste.json tmp/ton
   npm run app
   ```

   `packe.mjs` meldet am Ende „ohne Aufnahme“. Die Zahl soll nahe null liegen.
4. Prüfen (Abschnitt unten), eine Stichprobe selbst anhören.
5. Freigabe des Auftraggebers einholen, dann [Pull Request 1](https://github.com/Bluefield-Solutions/Sternschlau/pull/1) übernehmen. Danach die Online-Fassung prüfen: https://bluefield-solutions.github.io/Sternschlau/
6. Klasse 2 und 4 einsprechen (`"klassen": "1,2,3,4"`).

## Prüfwerkzeuge

Aus dem Projektordner starten, vorher `node tools/server.mjs 4182 dist/app` im Hintergrund. Playwright mit Chromium muss vorhanden sein.

| Befehl | Zweck |
|---|---|
| `npm run pruefe` | Inhalte aller Klassen |
| `node tools/test/deckung.cjs <klasse> <teil> <teile> [sekunden]`, dann `bash tools/test/stumm.sh` | Kapitel durchlaufen, Sätze ohne Aufnahme melden |
| `node tools/test/probe-deckung.cjs` | dasselbe für eine Probe |
| `node tools/test/fluss.cjs` | einmal durch alle Hauptwege |
| `URLB=http://localhost:4182 node tools/test/woche.cjs kind1 2027-01-11 5 w-` | mehrere Tage spielen (`kind1`, `kind2`) |
| `node tools/test/elternbild.cjs` | Elternbereich, „Alles laden“ |
| `node tools/test/stimmtest.cjs chromium` | Abspielen, Ersatz, Unterbrechen (nur aussagekräftig, wenn die Testsätze im Skript eingesprochen sind) |
| `node tools/test/wkstimme.mjs` | Safari-Technik (braucht WebKitGTK und dieselben Testsätze) |
| `python tools/test/hoerprobe.py <ordner> <liste.json> [anzahl]` | Aufnahmen mit großem Erkenner gegenhören, Tonhöhe messen |
| `bash tools/test/leerpaket.sh 1,3` | App mit Platzhalterton bauen, solange Aufnahmen fehlen |

## Offene Punkte

- **Größe:** Klasse 1 und 3 ergeben gerechnet rund 0,6 GB. Alle vier Klassen lägen bei 1,1 bis 1,2 GB und damit über der Grenze von GitHub Pages (1 GB). Vor Klasse 2 und 4 die Tonrate senken (etwa 16 kbit/s) oder weniger Satzfassungen einsprechen.
- **Buchstaben:** Die Stimme sagt den Namen („Emm“), nicht den Laut („mmm“). Ob das beim Lesenlernen stört, muss ein Test mit Kindern zeigen.
- **Texte ändern:** Jede Änderung an einem Satz macht seine Aufnahme ungültig, dann liest das Gerät. Aufgaben nur hinten anhängen, nie umsortieren, weil Spielstände sich Aufgabennummern merken.
