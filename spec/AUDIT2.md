# Großes Audit, Runde 2 – gemeinsame Regeln

Produkt: „Sternenpfad“, privates Lernspiel (Grundschule Bayern, Klasse 1–4). Formate: `spec/INHALT.md`, `spec/AUTOREN.md`, Spiele `spec/SPIELE.md`, Lektorat `spec/LEKTORAT.md`. Version 1 ist fertig und fehlerfrei gemessen; Ziel dieser Runde: vom guten zum besten Stand. Der Auftraggeber (ein Vater) will ausdrücklich ein großes Paket und kein Zwischenergebnis.

## Regeln für alle
- Nur die dir zugewiesenen Dateien ändern. Andere arbeiten gleichzeitig an anderen Teilen. Brauchst du etwas außerhalb, schreib es in den Bericht.
- Kein Git, keine Paketinstallation, keine fremden Prozesse beenden. Testserver läuft schon auf http://localhost:4173 (liefert `dist/web`). `node build.mjs --schnell` nur, wenn dein Auftrag es erlaubt.
- Zwischendateien nur in `tmp/<dein-kürzel>/`. Kein Löschen von Dateien, die du nicht angelegt hast.
- Rechner hat 4 Kerne, mehrere arbeiten parallel: Browserläufe kurz halten (unter 1 Minute), höchstens 2 Seiten gleichzeitig.
- Suchanfragen nur allgemein formulieren (nie Namen, Familie, Projekt).
- Deutsch, neue Rechtschreibung, deutsche Anführungszeichen. Keine Unicode-Emojis.
- Als geprüft nur melden, was du wirklich gelesen, gerechnet oder angesehen hast. Eigene Fehler offen nennen.
- Bericht am Ende: höchstens 45 Zeilen, das Wichtigste zuerst.

## Lehrplan-Abgleich (Rolle: Lehrkraft)
Quelle ist der amtliche Wortlaut in `research/lehrplan-wortlaut/<1|3>-<fach>.txt` (heute von lehrplanplus.bayern.de geladen; 1 = Jahrgangsstufen 1/2, 3 = 3/4). Musik, Kunst, Werken/Gestalten, Englisch 3/4 gibt es seit 2024/25 ein- und zweistündig: beide lesen, Inhalte an der umfangreicheren Fassung ausrichten.

**Teil A – Nachweis.** Schreibe `research/lehrplan/<fach>-12.json` und `<fach>-34.json`:
`[{"nr":"M3/4 1.2","bereich":"Im Zahlenraum bis zur Million rechnen …","k":"Kompetenzerwartung im Wortlaut (Satz für Satz ein Eintrag; auch die Punkte unter „Inhalte zu den Kompetenzen“)","kap":["k3-mathe-…"],"stand":"ganz|teil|nicht digital","notiz":"nur bei teil/nicht digital: was fehlt und warum"}]`
Jeder Satz des amtlichen Textes kommt vor. „ganz“ nur, wenn du die passenden Karten UND Aufgaben im Inhalt wirklich gefunden hast. „nicht digital“ für das, was ein Bildschirm nicht leisten kann (Singen in der Gruppe, Turnen, Werkstück): dann muss mindestens eine Karte `versuch` oder ein Auftrag für zu Hause dazu anregen.
In jedem Kapitel außerdem das Feld `lp:['M3/4 1.2', …]` (genaue Nummern des amtlichen Textes, Schreibweise wie in der JSON-Datei) neben `lehrplan:` setzen und `lehrplan:` berichtigen, wo die Nummer nicht stimmt.

**Teil B – Lücken schließen.** Alles, was „teil“ ist und am Bildschirm geht, ergänzen: neue Karten und Aufgaben in den passenden Kapiteln (kein neues Kapitel anlegen, IDs und plan.js bleiben; wenn ein eigenes Kapitel nötig wäre: im Bericht vorschlagen, mit ID, Titel, Etappe, Umfang). Widerspricht ein Inhalt dem amtlichen Verfahren oder Begriff: ändern. Stoff, der erst in einer späteren Jahrgangsstufe oder gar nicht im Lehrplan steht: als „Zusatz“ kennzeichnen oder ersetzen, nie in der Probe.

**Teil C – Qualitätssprung.** Bestimme mit `node tools/lesen.mjs <datei>` die schwächsten Kapitel deiner Fächer (eintönige Aufgabentypen, trockene Karten, Fragen nach Nebensächlichem, zu viele Auswahlaufgaben, Erklärungen `e`, die nur „Richtig ist X“ sagen, `tipp`, der nichts hilft) und hebe sie auf das Niveau der besten. Maßstab: Ein Kind versteht nach dem Kapitel wirklich, warum etwas so ist; die Aufgaben wechseln zwischen Tun, Ordnen, Schreiben, Hören, Rechnen, Entdecken; Beispiele kommen aus dem Alltag der Kinder. In Proben überwiegt das Tippen. Neue Aufgaben müssen eindeutig lösbar sein und dieselben Regeln einhalten wie bisher.

**Prüfen:** `node tools/pruefe.mjs <datei …>` = 0 Fehler; neue Zufallsaufgaben mit mindestens 8 Varianten ansehen; danach die JSON-Dateien mit `node -e` auf gültige Kapitel-IDs prüfen.
**Bericht:** Zahl der Kompetenzen je Stand (ganz/teil/nicht digital) vorher → nachher; Widersprüche zum amtlichen Text, die du behoben hast (Kapitel, vorher, nachher); verbesserte Kapitel; vorgeschlagene neue Kapitel; offene Zweifel.
