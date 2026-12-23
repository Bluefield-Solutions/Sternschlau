# Belohnungsspiele, Version 2

Gilt zusätzlich zu spec/SPIELE.md (Regeln 1–7 dort bleiben). Ziel: Kinder wollen dasselbe Spiel zum fünften und zwanzigsten Mal spielen, weil es jedes Mal etwas Neues gibt. Kein Suchtdesign: kein Zufallsgewinn, kein Druck, kein Verlieren, klares Ende.

## Was die Kinder gesagt haben (Durchspiel Klasse 1)
- „Wunderschön und lustig, beim fünften Mal aber dasselbe.“ Gleiche Bühne, gleicher Anfang, gleiches Tempo.
- In Sternenregen reichte zielloses Wischen für 3 Sterne.
- „276 Punkte“ sagen einem Kind, das bis 10 rechnet, nichts. Am Ende ist alles weg.
- Behalten: das Aussehen, kein Verlieren, die eigene Figur (samt gekaufter Kleidung) spielt mit.

## Was die Rolle Klasse 3 gemessen hat (Durchspiel mit Bots)
| Spiel | nichts tun | schlecht | gut |
|---|---|---|---|
| Waldlauf | 3 Sterne | 3 | 3 |
| Sternenregen | 2 | 3 | 3 |
| Drachenflug | 1 | 3 (Zufall 2) | 3 |
| Rodelspaß | 2 | Zufall 2, schlampig 3 | 3 |
| Wolkenhopser | 1 | 3 | 3 |
| Tiermemo | – | 3 | 3 |
„Können zählt nicht, für den dritten Stern gibt es nichts zu üben, jede Runde ist gleich.“ Also: Nichtstun = 1 Stern, ziellos = 1, schlampig = 2, gut = 3, sehr gut = 3 + Meisterstern. Serien, Risiko und saubere Technik müssen sich sichtbar und hörbar lohnen; Verstecke, Gäste, Wege wechseln von Runde zu Runde (aus `api.nr` abgeleitet, nicht ausgelost wie ein Gewinnspiel).

## Neues in der Schnittstelle
`api.stufe` 1–10: wächst, wenn das Kind mindestens 2 Sterne geholt hat. Das Kind darf jede erreichte Stufe wählen.
`api.nr`: wievieltes Mal (1 = erstes Mal). `api.nr % 5 === 0` → eine echte Überraschung im Spiel (bei jedem fünften Mal eine andere, mindestens 3 verschiedene).
`api.sag(text)`: kurze Ansage, wird nur vorgelesen, wenn für dieses Kind Vorlesen an ist. Für alles, was ein Nichtleser wissen muss (Ziel zu Beginn, neuer Gast, „Jetzt du!“). Höchstens alle 4 Sekunden, höchstens 8 Wörter.
`api.ende({punkte, sterne, text, sag})`: `text` erzählt ein Ergebnis, das ein Kind versteht („Du hast den Großen Wagen gebaut!“), `sag` = gesprochene Fassung. Nach `ende` läuft das Spiel im Hintergrund ruhig weiter (Figur freut sich, Teilchen), bis `stopp()` kommt: Das Ergebnis liegt als Karte darüber, das Spielbild bleibt sichtbar.
`api.merk` / `api.ende({…, merk})`: kleine Daten von Runde zu Runde (höchstens 6.000 Zeichen JSON), z. B. Geist der eigenen Bestfahrt oder welche Verstecke zuletzt dran waren.
`api.ende({…, meister: true})`: Meisterstern, ein vierter, schwer erreichbarer Erfolg je Stufe (z. B. fehlerfrei, alle Serien, alle Verstecke). Nur wer wirklich gut spielt, bekommt ihn; die Bedingung steht im Ergebnistext, wenn sie knapp verfehlt wurde.
In `buehne()` (_klein.js) gibt es dazu: `S.stufe, S.etappe` (0 = Stufe 1–3, 1 = 4–6, 2 = 7–9, 3 = 10), `S.nr, S.ueberraschung, S.sag(text)`.

### Ton (neu, echte Instrumente)
`api.ton(name, {reihe, hoehe, laut, pan})`: fertige Klänge: klick, tick, plopp, gut (mit reihe:n klettert die Melodie), oh, stern, muenze, sprung, wusch, glitzer, stempel, gong, trommel, schellen, klatschen, blatt, stufe, trost, jubel, fanfare, auf.
`api.toene.note(instrument, halbton, {in, dauer, laut, pan, hall})`: halbton 60 = c1, wird automatisch in die Tonart der laufenden Musik verschoben (fest:true schaltet das ab). Instrumente: klavier harfe marimba glocken vibraphon zupf cellozupf streicher celli querfloete klarinette horn bass.
`api.toene.schlag(name, {in, laut, rate, pan})`: grosse-trommel trommel trommel-leise wirbel pauke pauke-hoch triangel schellen schellen2 schellen-lang tamburin rassel klatschen klanghoelzer holzblock fingerbecken becken beckenwelle windspiel-auf windspiel-ab glockenbaum gong ratsche flexaton zugpfeife glasharfe meer glocken-lauf; aus „tasten“: klick auf zu tropfen glas ja schalter blaettern frage hoch runter nein bong.
`api.toene.rausch(dauer, {f, bis, typ, q, l, a, in})`: gefiltertes Rauschen (Wind, Schnee, Wasser). `api.toene.bereit()`.
`const m = api.musikstueck('drachen', {ein: .6}); m.staerke(0…1)` (Instrumente kommen dazu), `m.tempo(1.05)`, `m.pause(bool)`, `m.stopp(s)`, `m.beat()`. Stücke stehen in src/core/stuecke.js: drachen rodel meer torte blasen sterne memo lauf hopser zauber, dazu pfad nacht winter fruehling sommer herbst. Du darfst dein Stück dort verbessern oder ein zweites für spätere Bühnen ergänzen (nur dein Eintrag; Format siehe Kopf von orchester.js; danach `node tmp/takt.mjs` und `node tools/klang/messen.mjs <name>`: etwa −20,5 LUFS, Spitze unter −6 dBFS).
In kleinen Spielen (_klein.js): Haken `stueck: 'blasen'` statt `musik:`; `S.klang.leiter(n, {art, laut})` = Stufe n einer Fünftonleiter in der Tonart der Musik (für Ketten und Sammeln), `S.klang.akkord()`, `S.klang.ton(midi, {art})`, `S.klang.note(…)`, `S.klang.schlag(…)`, `S.klang.staerke(x)`. Alte fest notierte Tonfolgen auf leiter() umstellen, damit nichts schief zur Musik klingt. Eigene Oszillatoren nur, wenn es keine Aufnahme gibt.
Geräusche gehören zur Handlung: Blase platzt anders als Stern gefangen, Schnee knirscht, Federn wuscheln. Nie mehr als 6 Klänge je Sekunde, nichts Schrilles.

## Pflicht für jedes Spiel
1. **Ziel statt nur Punkte.** Jede Stufe hat ein sichtbares, erzähltes Ziel (Bild oben, wird angesagt) und ist in der Spielzeit gut schaffbar. Sterne: 1 = mitgemacht, 2 = Ziel geschafft, 3 = Ziel mit Extra. Zielloses Tippen/Wischen darf höchstens 1 Stern bringen; ein Kind, das versteht, worum es geht, schafft 2 beim ersten oder zweiten Mal.
2. **Zehn Stufen, vier Bühnen** (Stufe 1–3, 4–6, 7–9, 10 = Fest-/Traumbühne): eigene Kulisse, eigenes Licht, eigene Details, nicht nur umgefärbt. Jede Stufe bringt genau eine neue Idee, die in den ersten Sekunden gezeigt wird. `leicht` (6 Jahre) und nicht `leicht` (8–10) unterscheiden sich weiter in Tempo, Menge und Größe.
3. **Spannungsbogen** in 75–110 Sekunden: ruhiger Anfang, Mitte mit einem besonderen Moment, schönes Finale. Die Musik wächst mit (`staerke`).
4. **Überraschungen**: bei `nr % 5 === 0` große Überraschung; dazu in jeder Runde 1–2 kleine Dinge zum Entdecken (antippbare Kulisse mit Geräusch und Witz).
5. **Spielgefühl**: sofortige Antwort auf jede Berührung (Bild UND Ton), Stauchen/Strecken, Nachfedern, kurze Zeitlupe bei Höhepunkten, Figur reagiert mit (froh, staunt, winkt). Fehler sind lustig.
6. **Optik**: eine Stufe über dem heutigen Stand. Licht, Tiefe, Bewegung in der Kulisse, saubere Kanten, nichts verdeckt die Anzeige, Texte überlappen keine Blasen/Figuren. Wirklich ansehen und verbessern, bis es wie ein gekauftes Kinderspiel aussieht.
7. **Metadaten** im Export ergänzen: `buehnen: ['Badezimmer','…','…','…']` (vier kurze Namen), `ziel: 'Ein Satz mit höchstens 8 Wörtern'`, `funde: [[bild, name, satz], …]` genau acht Fundstücke, passend zum Spiel, `bild` = Name aus spec/bilder.txt (vorhandene Datei in assets/bilder), `satz` = ein kurzer, sachlich richtiger Satz für Kinder („Eine Muschel ist das Haus eines Weichtiers.“). Nach jeder Runde bekommt das Kind das nächste davon für sein Baumhaus-Regal; das macht die App.
8. Tempo: 60 Bilder/s auf älteren iPads: Kulissen vorrechnen, wenige Allokationen, höchstens ca. 2,7 Megapixel. `stopp()` restlos, `pause()` hält auch Musik an.
9. Tastatur, Maus und Finger; quer und hoch; 360×640 bis 1400×900.

## Prüfen
`node tools/spiel.mjs <id> [--gross] [--hoch] [--sek 12] [--stufe 4] [--nr 5] [--figur einhorn|fuchs|katze|hase|eule|panda|otter|drache] [--tasten "…"] [--auto] [--dauer 20]` → Bilder in tmp/spiele/. Lauf vorher einmal `node build.mjs --schnell` NICHT selbst ausführen (das mache ich; die Klangpakete liegen schon in dist/web/ton).
Schreibe dir zusätzlich ein Testskript, das das Spiel wie ein verständiges Kind spielt (gezielt, nicht zu perfekt) und wie ein ziellos tippendes, und miss Punkte/Sterne für Stufe 1, 4, 7, 10, jeweils leicht und nicht leicht. Rechner: 4 Kerne, mehrere arbeiten gleichzeitig: höchstens 2 Browserseiten zugleich, einzelne Läufe unter 1 Minute, Prüfskripte in tmp/<dein Kürzel>/.
Alle vier Bühnen quer (1180×820) und hoch (390×780) ansehen, dazu Anfang, Mitte, Finale, Überraschung.
Nicht anfassen: alles außerhalb deiner Spieldateien. Gemeinsame Helfer (_klein.js, _2d.js, _*3d.js) nur ergänzen, nie Vorhandenes ändern, was andere Spiele benutzen; Änderungen dort im Bericht nennen.
Bericht (höchstens 40 Zeilen): Stufen und Bühnen, gemessene Sterne verständig/ziellos, Überraschungen, was du gesehen und verbessert hast, was offen ist.
