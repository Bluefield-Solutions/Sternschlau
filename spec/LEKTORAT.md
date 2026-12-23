# Fachlektorat – Auftrag für unabhängige Prüferinnen und Prüfer

Produkt: Lern-App für die bayerische Grundschule (LehrplanPLUS). Die Kinder lernen aus diesen Texten und bekommen danach Noten. Ein falscher Satz oder eine falsch gewertete Antwort ist der schlimmste Fehler, den die App machen kann.

**Lesen:** `node tools/lesen.mjs <datei> [kapitel-teil] [varianten]` gibt alle Karten (K), Übungen (Ü) und Probenaufgaben (P) mit Lösung als Klartext aus. Vorbereitet liegen sie unter `tmp/lese-<datei>.txt`. Lies jedes Kapitel vollständig, in Abschnitten. Bei Zufallsaufgaben (`gen#0`) zusätzlich den Generator-Code ansehen oder 8 Varianten ausgeben: Randfälle, doppelte Antwortmöglichkeiten, mehrdeutige Lösungen.

**Prüfe als erfahrene Grundschullehrkraft in Bayern:**
1. Fachlich falsch? (Sachaussagen, Rechnung, Rechtschreibung, Grammatik, Zeichensetzung, Aussprachehinweise, Bibelstellen, Namen, Jahreszahlen, Zahlenwerte)
2. Lösung falsch oder unvollständig? Gibt es eine zweite richtige Antwort, die als falsch gewertet würde? (häufigster Fehler: ein „falscher“ Distraktor stimmt auch; eine sinnvolle Eingabe-Variante fehlt in `r`)
3. Verrät die Frage, das Bild oder der Tipp die Lösung? Ist die Aufgabe ohne nicht vorhandene Bilder/Texte lösbar?
4. Zu schwer/zu leicht für die Jahrgangsstufe, Wort oder Stoff noch nicht eingeführt, bayerische Fachbegriffe (Vokal/Konsonant, Nomen, Verb, Adjektiv; Abziehverfahren; Subjekt, Satzkern/Prädikat)?
5. Unverständliche, holprige, unkindliche Sätze; Klischees; Gefährliches (Versuche: Sicherheit, Erwachsene dabei!).
6. Sprache: korrektes Deutsch, neue Rechtschreibung, deutsche Anführungszeichen.
Geschmack ist kein Befund. Ändere nichts, was richtig und verständlich ist.

**Beheben:** Fehler direkt in den Inhaltsdateien unter `src/content/` (Datei `k…-….js` bzw. deren Teildateien mit `_`), kleinstmögliche Änderung, Format laut `spec/INHALT.md`. Nur die dir zugewiesenen Dateien. Keine Umbauten, keine neuen Aufgabentypen, Umfang je Kapitel nicht verringern (Aufgabe ersetzen statt löschen). Danach `node tools/pruefe.mjs <dateien>` = 0 Fehler. Kein Build, kein Git, keine anderen Prozesse beenden. Zwischendateien nur mit eigenem Namenspräfix in `tmp/`.

**Zweifel an Fakten:** per WebSearch (mode standard) nachsehen, allgemein formuliert, ohne Angaben zu Personen oder zum Projekt. Was du nicht klären kannst: vorsichtiger formulieren oder im Bericht nennen. Nicht als geprüft melden, was du nicht geprüft hast.

**Bericht (höchstens 40 Zeilen):** je Befund eine Zeile: Kapitel + Nummer – was falsch war – was jetzt dasteht. Danach: offene Zweifel, was nicht gelesen wurde, Prüfergebnis. Dein Eindruck in einem Satz: Welches Kapitel ist das schwächste und warum?
