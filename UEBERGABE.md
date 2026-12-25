# Übergabe: eigene Vorlesestimme

Stand 25.12.2026. Diese Datei beschreibt, was läuft, was fertig ist und wie es weitergeht.

## Ziel

Die Stimme des Geräts klingt schlecht. Die App hat deshalb eine eigene, vorab eingesprochene Stimme: Stimme A, „Lehrerin“ (Vorlage `tools/stimme/vorlagen/lehrerin.flac`). Eingesprochen wird auf den Rechnern von GitHub. Klasse 1 bis 4 sind eingesprochen.

## Vorgaben des Auftraggebers

- Pushes nach `main` bündeln: erst fertigstellen und prüfen, dann einmal hochladen.
- Sparsam mit GitHub umgehen. Pushes auf `stimme` nur, wenn ein neuer Einsprech-Lauf nötig ist.
- Übernahme in `main` nur nach ausdrücklicher Freigabe. Jeder Push auf `main` stellt die App neu bereit.
- Das Repository ist öffentlich: keine Namen von Kindern, keine Zugangsdaten.

## Stand der Aufnahmen

| Auftrag (Actions, „Stimme“) | Inhalt | Ergebnis |
|---|---|---|
| `klasse1` (51359647124) | Klasse 1 und Bedientexte | fertig |
| `klasse1-2-3` (51398950971) | Klasse 2, Klasse 3, geänderte Sätze | fertig bis auf Teil 8 von 50: Der GitHub-Rechner verlor nach zwei Stunden die Verbindung |
| `klasse1-2-3-rest` (51555239417) | 2.953 fehlende oder in der Aussprache verbesserte Sätze | fertig |
| `klasse4` (51588010849) | Klasse 4 und Sätze mit verbesserter Aussprache, zusammen 58.413 | fertig, alle 28 Teile |
| `kindertest` | rund 1.840 neue Sätze: Knobelaufgaben Klasse 1, Spielzeit, „So geht’s“ | beauftragt am 25.12.2026 |

Stand Klasse 1 bis 4: 186.816 von 186.853 Sätzen haben eine Aufnahme, die übrigen 37 liest das Gerät. Zusammen 138 Stunden Ton, keine Datei kaputt, keine auffällig kurz. Tonpakete 899 MB, ganze App 926 MB (Grenze von GitHub Pages: 1 GB, das sind 1.074 MB).

Behoben mit dem Restauftrag: „8Z 9E“ wurde als „achtZ neunE“ gesprochen (jetzt „acht Zehner neun Einer“), „22.9.“ als „zweiundzwanzig.neun“, „Ludwig II.“ als „Ii“. Der Prüfer in `sprich.py` verwarf richtig gesprochene Ziffernfolgen, weil der Erkenner sie zusammenschreibt.

Die Läufe warten aufeinander (`concurrency: stimme`). Ein neuer Lauf sieht nach, was schon in der Ablage liegt, und spricht nur, was fehlt oder dessen Aussprache geändert wurde. **Solange einer läuft und einer wartet, `tools/stimme/auftrag.json` nicht noch einmal hochladen:** GitHub hält nur einen wartenden Lauf und verwirft den älteren.

Viele Jobs enden nach Sekunden mit „skipped“. Das ist gewollt: Ein Teil der zugeteilten Rechner ist fünfmal langsamer und gibt sofort auf. Für jeden Teil gibt es fünf Versuche, der erste schnelle Rechner übernimmt ihn.

Jeder Teil wird nur einmal gesprochen (Sperre über ein Artefakt, im Lauf 51398950971 bestätigt: 50 Teile, keiner doppelt). Kehrseite: Bricht ein Rechner mittendrin ab, übernimmt kein anderer. Dann einen Restauftrag mit neuem `name` abgeben.

Damit ein Lauf neu ausgelöst wird, muss sich `auftrag.json` ändern, zum Beispiel der `name`.

Ergebnis je Lauf unter Releases, `stimme-lager`: `<name>-<nr>.tar` (alle Aufnahmen), `-liste.json` (Sätze), `-bericht.jsonl` (Auffälligkeiten), `-stichprobe.tgz` (bis zu 240 Aufnahmen).

## Änderungen nach dem ersten Kindertest (25.12.2026)

- **Niveau:** Je Kind einstellbar (`niveauJe`, `stufenVon` in `src/core/weg.js`). In der 1. Klasse entfällt die leichte Stufe von selbst. Dann hat eine Runde acht Aufgaben: „mittel“ endet mit zwei kniffligen, „knifflig“ enthält bis zu drei Knobelaufgaben (`rundeFuer` in `src/core/runde.js`).
- **Knobelaufgaben:** `src/content/_knobel-k1.js`, 126 Übungen und 21 Probenaufgaben für Deutsch, Mathe und HSU der 1. Klasse. Markiert mit `kn: 1`.
- **Spielzeit:** `spielRest` in `src/core/lohn.js`. Zwei Minuten lernen bringen eine Minute Spielzeit (`tausch`), am Tag höchstens 20 Minuten (`spielzeit`), beides je Kind einstellbar. Die Grenze beendet auch ein laufendes Spiel, Chip oder Ticket gibt es dann zurück. Das Baumhaus zählt mit (`Haustuer` in `src/ui/spielzeit.jsx`).
- **Tagesaufgaben:** vier statt drei (`ziele`, je Kind 3 bis 6), Karte mit Fortschritt und ausgeschriebener Belohnung.
- **„So geht’s“:** `src/ui/hilfe.jsx`, fünf vorgelesene Seiten. Öffnet sich je Kind einmal von selbst, danach über das Fragezeichen.

## Größe der App

GitHub Pages erlaubt 1 GB. Damit alle vier Klassen passen:

- Zahlenaufgaben haben 12 statt 16 eingesprochene Fassungen (`FASSUNGEN` in `src/core/zufall.js`, `runden` in `auftrag.json`).
- Neue Aufnahmen liegen mit 32 kbit/s in `stimme-lager`. Für die App rechnet der Job `verkleinern` alles außer Klasse 1 und Bedientexten auf 13,5 kbit/s (`tools/stimme/kompakt.mjs`) und legt es in `stimme-app` ab. Von dort baut `app.yml` die App.
- Gemessen an 24 Aufnahmen (DNSMOS, Gesamtnote): 20 kbit/s 3,14, 13,5 kbit/s 3,07. Nicht nach Gehör beurteilt.

## Fertig

- Wiedergabe in der App (`src/core/tonstimme.js`): Tonpakete je Kapitel, Vorladen, Betrieb ohne Netz, Ersatz durch die Gerätestimme bei fehlender Aufnahme.
- Elternbereich: „Stimme für unterwegs“ mit „Alles laden“.
- Satzliste (`sammle.mjs`, `zusatz.mjs`), Aussprache (`laut.mjs`), Einsprechen und Gegenhören (`sprich.py`), Auftrag (`auftrag.mjs`), Läufe (`stimme.yml`, `app.yml`).
- Sätze enthalten nie Vornamen oder Tagesdaten, damit jeder Satz fertig eingesprochen werden kann.

## Geprüft und nicht geprüft

Geprüft:
- `npm run pruefe` ohne Fehler.
- Durchläufe im Browser (Klasse 1 und 3, je fünf Tage) ohne Fehler, mit Platzhalterton.
- App mit den echten Aufnahmen (24.12., endgültiger Stand): 64 Kapitel aus allen vier Klassen im Browser durchgespielt, davor alle 82 Kapitel der Klasse 4. Lücken nur bei den bekannten 37 Sätzen.
- Alle Rückmeldungen aller Aufgaben (Tipp, Lösung, Erklärung, Fehlerhinweis; 185.407 Sätze) gegen die Aufnahmen abgeglichen. Dabei behoben: Einige Rückmeldungen und die Schritte der „Probier es aus“-Karten las das Gerät, weil die App sie anders zusammensetzte als eingesprochen.
- Proben, Betrieb ohne Netz, Safari-Technik (WebKitGTK) und der Wechsel von der vorigen Fassung: kein Fehler, Spielstände bleiben erhalten.
- 78 neue Aufnahmen mit dem großen Erkenner gegengehört: 26 zufällige 0,3 % Abweichung, 26 englische 3,8 %. 26 vom kleinen Erkenner gemeldete 18 %, überwiegend andere Schreibweisen (Ziffern, einzelne Buchstaben); im Einzelfall sind undeutliche Wörter dabei.
- 120 Probeaufnahmen mit einem zweiten Spracherkenner: 2,2 % Zeichenabweichung, überwiegend Schreibweisen. Ein klarer Fehler: „-lich“ ohne Anfang; heißt inzwischen „Endung lich“.

Nicht geprüft:
- „Alles laden“ mit der vollen Menge auf einem echten Gerät.
- Echtes iPad und iPhone, Verhalten des Stummschalters.
- Klang nach Gehör. Beurteilt wurde nur mit Messwerten.

## So geht es weiter

1. Für neue oder geänderte Sätze einen Auftrag abgeben (`auftrag.json` mit neuem `name` auf `stimme`). Danach in `-bericht.jsonl` nachsehen, wie viele Sätze auffällig sind.
2. Fehlen ganze Teile: `auftrag.json` auf dem Zweig `stimme` unverändert lassen bis auf einen neuen `name` (zum Beispiel `rest1`) und einmal hochladen. Es wird nur gesprochen, was fehlt.
3. Aufnahmen holen, packen, bauen (auf einem Rechner mit etwa 5 GB freiem Platz):

   ```bash
   npm ci
   mkdir -p tmp/lager tmp/ton && gh release download stimme-app -p 'teil-*.tar' -D tmp/lager
   for f in tmp/lager/teil-*.tar; do tar -xf "$f" -C tmp/ton; done
   node tools/stimme/sammle.mjs 1,2,3,4 12 tmp/liste.json && node tools/stimme/packe.mjs tmp/liste.json tmp/ton
   npm run app
   ```

   `packe.mjs` meldet am Ende „ohne Aufnahme“. Die Zahl soll nahe null liegen.
4. Prüfen (Abschnitt unten), eine Stichprobe selbst anhören.
5. In `main` übernehmen, sobald freigegeben. Danach die Online-Fassung prüfen: https://bluefield-solutions.github.io/Sternschlau/

## Qualitätsprüfung vom 23.12.2026

- **Inhalte:** Alle Karten, Übungen und Proben der Klassen 1 bis 3 einmal vollständig gelesen (Baukastenaufgaben mit je einem Beispiel), dazu eine Stichprobe aus Klasse 4. Rund 120 Stellen berichtigt. Klasse 4 am 24.12. ebenso vollständig gelesen und berichtigt, vor allem Tipps, die die Lösung verraten.
- **Bewertung:** Schreibweisen von Zahlen, Uhrzeiten, Einheiten und „Rest“ werden erkannt, falsche Groß- und Kleinschreibung gibt den halben Punkt mit Hinweis, eine falsche Ziffer beim schriftlichen Rechnen kostet nicht alles.
- **Proben:** 1.180 leer abgegebene Proben ergeben 0 Punkte, keine doppelten Aufgaben, Raten bringt im Mittel 16 bis 24 %.
- **Elternbereich:** Der Wochenbericht nennt Übungsproben und empfiehlt nach einer schwachen Probe, die Fehler gemeinsam anzusehen.
- **Bedienung:** Baumhaus (Möbel lagen durch einen doppelten Klassennamen falsch) und Bildschirmtastatur (zu schmale Leertaste) repariert.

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
| `node tools/test/rueckmeldung.mjs tmp/ton` | alle Rückmeldungen gegen die Aufnahmen prüfen, ohne Browser |
| `node tools/test/live.cjs` | Online-Fassung prüfen |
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

- **Buchstaben:** Die Stimme sagt den Namen („Emm“), nicht den Laut („mmm“). Ob das beim Lesenlernen stört, muss ein Test mit Kindern zeigen.
- **Texte ändern:** Jede Änderung an einem Satz macht seine Aufnahme ungültig, dann liest das Gerät. Aufgaben nur hinten anhängen, nie umsortieren, weil Spielstände sich Aufgabennummern merken.
