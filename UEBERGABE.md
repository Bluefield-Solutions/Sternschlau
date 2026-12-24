# Übergabe: eigene Vorlesestimme

Stand 24.12.2026, vormittags. Diese Datei beschreibt, was läuft, was fertig ist und wie es weitergeht. Nach der Übernahme in `main` kann sie gelöscht werden.

## Ziel

Die App liest bisher mit der Stimme des Geräts vor, und die klingt schlecht. Sie bekommt eine eigene, vorab eingesprochene Stimme: Stimme A, „Lehrerin“ (Vorlage `tools/stimme/vorlagen/lehrerin.flac`). Eingesprochen wird auf den Rechnern von GitHub.

## Vorgaben des Auftraggebers

- Nur ein gesammelter Push nach `main`, und zwar erst, wenn Klasse 1 und Klasse 3 komplett fertig und geprüft sind. Vorher bleibt die alte Fassung online.
- Sparsam mit GitHub umgehen. Pushes auf `stimme` nur, wenn ein neuer Einsprech-Lauf nötig ist.
- Reihenfolge: Klasse 1 und Bedientexte, dann Klasse 3, dann Klasse 2, zuletzt Klasse 4. Bis dahin liest dort das Gerät.
- Übernahme in `main` nur nach ausdrücklicher Freigabe. Jeder Push auf `main` stellt die App neu bereit.
- Das Repository ist öffentlich: keine Namen von Kindern, keine Zugangsdaten.

## Stand der Aufnahmen

| Auftrag (Actions, „Stimme“) | Inhalt | Ergebnis |
|---|---|---|
| `klasse1` (51359647124) | Klasse 1 und Bedientexte | fertig |
| `klasse1-2-3` (51398950971) | Klasse 2, Klasse 3, geänderte Sätze | fertig bis auf Teil 8 von 50: Der GitHub-Rechner verlor nach zwei Stunden die Verbindung |
| `klasse1-2-3-rest` | 2.953 Sätze: Teil 8 (2.110), zu Unrecht aussortierte Ziffernfolgen (97, einzelne davon überschneiden sich), bessere Aussprache (802) | vorbereitet, läuft mit dem nächsten Push auf `stimme` |

137.132 von 139.339 Sätzen haben eine Aufnahme. Gemessen am 24.12.: zusammen 98 Stunden Ton, keine kaputte oder abgeschnittene Aufnahme. 120 zufällige Aufnahmen mit dem großen Erkenner gegengehört: 0,5 % Zeichenabweichung. Tonpakete 833 MB, ganze App 859 MB.

Behoben mit dem Restauftrag: „8Z 9E“ wurde als „achtZ neunE“ gesprochen (jetzt „acht Zehner neun Einer“), „22.9.“ als „zweiundzwanzig.neun“, „Ludwig II.“ als „Ii“. Der Prüfer in `sprich.py` verwarf richtig gesprochene Ziffernfolgen, weil der Erkenner sie zusammenschreibt.

Die Läufe warten aufeinander (`concurrency: stimme`). Ein neuer Lauf sieht nach, was schon in der Ablage liegt, und spricht nur, was fehlt oder dessen Aussprache geändert wurde. **Solange einer läuft und einer wartet, `tools/stimme/auftrag.json` nicht noch einmal hochladen:** GitHub hält nur einen wartenden Lauf und verwirft den älteren.

Viele Jobs enden nach Sekunden mit „skipped“. Das ist gewollt: Ein Teil der zugeteilten Rechner ist fünfmal langsamer und gibt sofort auf. Für jeden Teil gibt es fünf Versuche, der erste schnelle Rechner übernimmt ihn.

Jeder Teil wird nur einmal gesprochen (Sperre über ein Artefakt, im Lauf 51398950971 bestätigt: 50 Teile, keiner doppelt). Kehrseite: Bricht ein Rechner mittendrin ab, übernimmt kein anderer. Dann einen Restauftrag mit neuem `name` abgeben.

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
- App mit den echten Aufnahmen: Kapitel der Klassen 1, 2 und 3 stichprobenweise durchlaufen, drei Proben, ohne Netz, Safari-Technik (WebKitGTK). Kein Fehler, Lücken nur aus dem fehlenden Teil 8.
- 120 Probeaufnahmen mit einem zweiten Spracherkenner: 2,2 % Zeichenabweichung, überwiegend Schreibweisen. Ein klarer Fehler: „-lich“ ohne Anfang; heißt inzwischen „Endung lich“.

Nicht geprüft:
- Der neue Schritt in `app.yml` und die Bereitstellung von 859 MB über GitHub Pages. „Alles laden“ mit der vollen Menge.
- Echtes iPad und iPhone, Verhalten des Stummschalters.
- Klang nach Gehör. Beurteilt wurde nur mit Messwerten.

## So geht es weiter

1. Die Läufe abwarten. Danach im Protokoll von „vorbereiten“ und in `-bericht.jsonl` nachsehen, wie viele Sätze offen oder auffällig sind.
2. Fehlen ganze Teile: `auftrag.json` auf dem Zweig `stimme` unverändert lassen bis auf einen neuen `name` (zum Beispiel `rest1`) und einmal hochladen. Es wird nur gesprochen, was fehlt.
3. Aufnahmen holen, packen, bauen (auf einem Rechner mit etwa 5 GB freiem Platz):

   ```bash
   npm ci
   mkdir -p tmp/lager tmp/ton && gh release download stimme-lager -p '*.tar' -D tmp/lager
   for f in $(ls tmp/lager/*.tar | sed -E 's/(.*-)([0-9]+)\.tar$/\2 &/' | sort -n | cut -d' ' -f2); do tar -xf "$f" -C tmp/ton; done
   node tools/stimme/sammle.mjs 1,2,3 16 tmp/liste.json && node tools/stimme/packe.mjs tmp/liste.json tmp/ton
   npm run app
   ```

   `packe.mjs` meldet am Ende „ohne Aufnahme“. Die Zahl soll nahe null liegen.
4. Prüfen (Abschnitt unten), eine Stichprobe selbst anhören.
5. Freigabe des Auftraggebers einholen, dann [Pull Request 1](https://github.com/Bluefield-Solutions/Sternschlau/pull/1) übernehmen. Danach die Online-Fassung prüfen: https://bluefield-solutions.github.io/Sternschlau/
6. Klasse 4 erst korrekturlesen (Karten, Übungen, restliche Proben), dann einsprechen (`"klassen": "1,2,3,4"`).

## Qualitätsprüfung vom 23.12.2026

- **Inhalte:** Alle Karten, Übungen und Proben der Klassen 1 bis 3 einmal vollständig gelesen (Baukastenaufgaben mit je einem Beispiel), dazu eine Stichprobe aus Klasse 4. Rund 120 Stellen berichtigt. Klasse 4 ist sonst noch nicht gelesen.
- **Bewertung:** Schreibweisen von Zahlen, Uhrzeiten, Einheiten und „Rest“ werden erkannt, falsche Groß- und Kleinschreibung gibt den halben Punkt mit Hinweis, eine falsche Ziffer beim schriftlichen Rechnen kostet nicht alles.
- **Proben:** 1.180 leer abgegebene Proben ergeben 0 Punkte, keine doppelten Aufgaben, Raten bringt im Mittel 16 bis 24 %.
- **Elternbereich:** Der Wochenbericht nennt Übungsproben und empfiehlt nach einer schwachen Probe, die Fehler gemeinsam anzusehen.
- **Bedienung:** Baumhaus (Möbel lagen durch einen doppelten Klassennamen falsch) und Bildschirmtastatur (zu schmale Leertaste) repariert. Beides ist in der Fassung auf `main` noch fehlerhaft.

## Prüfwerkzeuge

Aus dem Projektordner starten, vorher `node tools/server.mjs 4182 dist/app` im Hintergrund. Playwright mit Chromium muss vorhanden sein.

| Befehl | Zweck |
|---|---|
| `npm run pruefe` | Inhalte aller Klassen |
| `node tools/test/loesbar.mjs` | Baukästen: gleiche sichtbare Aufgabe mit verschiedenen Lösungen |
| `node tools/test/probelauf.cjs 375 667 a kind2 k3-hsu-auge halb` | ganze Probe bis zur Auswertung (`gut`, `halb`, `leer`) |
| `node tools/test/elternlauf.cjs 820 1180 t` | Elternbereich mit Ergebnissen |
| `node tools/test/hauslauf.cjs 375 667 h` | Baumhaus durchklicken |
| `node tools/test/bedienung.cjs`, `tastatur.cjs`, `arten.cjs`, `rollen.cjs` (jeweils Breite, Höhe) | Überlauf, Knopfgrößen, Tastatur, alle Aufgabenarten, nötiges Rollen |
| `node tools/test/deckung.cjs <klasse> <teil> <teile> [sekunden]`, dann `bash tools/test/stumm.sh` | Kapitel durchlaufen, Sätze ohne Aufnahme melden |
| `node tools/test/probe-deckung.cjs` | dasselbe für eine Probe |
| `node tools/test/fluss.cjs` | einmal durch alle Hauptwege |
| `URLB=http://localhost:4182 node tools/test/woche.cjs kind1 2027-01-11 5 w-` | mehrere Tage spielen (`kind1`, `kind2`) |
| `node tools/test/elternbild.cjs` | Elternbereich, „Alles laden“ |
| `node tools/test/offline.cjs` | Betrieb ohne Netz: geladenes Kapitel mit eigener Stimme, anderes mit Gerätestimme |
| `node tools/test/wechsel.cjs <alte dist/app> <neue dist/app>` | Wechsel auf eine neue Fassung: Spielstand bleibt, neue Fassung kommt an |
| `node tools/test/stimmtest.cjs chromium` | Abspielen, Ersatz, Unterbrechen (nur aussagekräftig, wenn die Testsätze im Skript eingesprochen sind) |
| `node tools/test/wkstimme.mjs` | Safari-Technik (braucht WebKitGTK und dieselben Testsätze) |
| `python tools/test/hoerprobe.py <ordner> <liste.json> [anzahl]` | Aufnahmen mit großem Erkenner gegenhören, Tonhöhe messen |
| `bash tools/test/leerpaket.sh 1,3` | App mit Platzhalterton bauen, solange Aufnahmen fehlen |

## Offene Punkte

- **Größe:** Klasse 1 und 3 ergeben gerechnet rund 0,6 GB. Mit Klasse 2 sind es rund 0,8 GB. Alle vier Klassen lägen bei 1,1 bis 1,2 GB und damit über der Grenze von GitHub Pages (1 GB). Vor Klasse 4 die Tonrate senken (etwa 16 kbit/s) oder weniger Satzfassungen einsprechen.
- **Buchstaben:** Die Stimme sagt den Namen („Emm“), nicht den Laut („mmm“). Ob das beim Lesenlernen stört, muss ein Test mit Kindern zeigen.
- **Texte ändern:** Jede Änderung an einem Satz macht seine Aufnahme ungültig, dann liest das Gerät. Aufgaben nur hinten anhängen, nie umsortieren, weil Spielstände sich Aufgabennummern merken.
