# Auftrag für Fachautorinnen und Fachautoren

Lies zuerst: `spec/INHALT.md` (Format, Umfang, Qualitätsregeln – verbindlich), `src/content/plan.js` (deine Kapitel mit Stoffumfang),
`research/<fach>.md` (Stoffbasis Bayern inkl. Fallen), `spec/grafiken.md` (Sachbilder), `spec/bilder.txt` (Bildnamen, per grep suchen).

Vorgehen
1. Kapitel für Kapitel schreiben, große Dateien in Portionen (z. B. erst 4 Kapitel, dann anhängen; Hilfsdateien `src/content/_<name>.js` sind erlaubt, die Hauptdatei führt zusammen).
2. Nach jeder Portion `node tools/pruefe.mjs k<Klasse>-<fach>` laufen lassen und Fehler beheben. `spec/grafiken.json` ist die Referenz für Teile.
3. Am Ende jedes Kapitel einmal als strenge Lehrkraft UND als Kind gegenlesen: Ist jede Aufgabe eindeutig? Sind auch die "falschen" Antworten wirklich falsch? Steht die Lösung nicht schon in Frage, Bild, Tipp oder Bildname? Ist die Reihenfolge leicht → schwer? Sind alle Fakten sicher richtig? Beispiele rechnen, Wortarten/Artikel/Mehrzahl nachprüfen.
4. Bei dynamischen Aufgaben (`gen`) zusätzlich 20 Beispiele ausgeben und durchsehen.

Haltung
- Nicht mechanisch füllen. Jede Aufgabe hat einen eigenen kleinen Reiz: Tierrätsel, Detektivfrage, Alltag, Witz, Fehlersuche ("Der kleine Drache hat sich vertan. Findest du den Fehler?"). Aufgabentypen mischen, auch Bilder, Sachbilder, Ton, `vis`.
- Lernkarten erklären so, dass ein Kind das Thema OHNE Lehrkraft versteht, mit Alltagsbezug, einem Aha-Moment und genau so viel Text wie nötig.
- `probe`-Aufgaben sehen aus wie echte bayerische Proben: klare Arbeitsaufträge ("Nenne …", "Kreuze an", "Verbinde", "Beschrifte", "Erkläre in Sätzen"), steigende Schwierigkeit, auch Transfer. Offene Aufgaben mit `schreiben` nur dort, wo Kinder wirklich Sätze schreiben sollen (HSU Kl. 3/4: höchstens 2 kurze je Kapitel, `min:1–3`, `muster` und `kriterien` präzise; Deutsch-Aufsatzkapitel entsprechend).
- Bei `eingabe` in Sachfächern alle sinnvollen Varianten in `r` aufnehmen (Einzahl/Mehrzahl, mit/ohne Artikel wird automatisch toleriert).
- Unsichere Fakten weglassen. Nichts erfinden. Keine Angaben über die Familie einbauen (die Namen der Kinder, für die ihr das Spiel anpasst, dürfen in Aufgaben NICHT auftauchen; nimm vielfältige Kindernamen).
- Nur deine eigenen Dateien anlegen/ändern. Kein Git. Kein Netz nötig.

Rückmeldung am Ende (max. 12 Zeilen): Dateien, Prüfergebnis, Kapitel, bei denen du fachlich unsicher bist, fehlende Bilder.
