# Ergänzungen schreiben (Dezember 2026)

Ziel: Wer eine Probe zum zweiten Mal macht, soll fast nur neue Aufgaben sehen. Heute kennt das Kind in Deutsch 3/4 knapp 5 von 10 Aufgaben wieder.

**Lies zuerst:** `spec/INHALT.md` (Format, verbindlich) und den Abschnitt „Haltung“ in `spec/AUTOREN.md`. Den vorhandenen Stoff je Kapitel zeigt `node tools/lesen.mjs <klasse-fach> <kapitelteil>` (Karten, Übungen, Probe mit Lösungen). Lies ihn vor dem Schreiben eines Kapitels, sonst wiederholst du etwas.

**Wohin:** nur in `src/content/_mehr-<klasse-fach>.js`:
```js
export default {
  'k3-deutsch-…': { probe: [ {t:'luecke', p:4, f:'…', text:'…', e:'…'}, … ] },
  …
};
```
Alles wird hinten angehängt. Vorhandene Dateien nicht ändern (Spielstände merken sich Aufgabennummern). Hilfsfunktionen dürfen in dieselbe Datei; Importe aus vorhandenen Hilfsdateien `./_*.js` sind erlaubt.

**Regeln für neue Probeaufgaben**
1. Neuer Blickwinkel statt neuer Zahlen: andere Situation, andere Darstellung, Fehler finden, Regel anwenden, begründen, Transfer. Keine Aufgabe, die eine vorhandene nur umformuliert.
2. Das Verlangte steht im Kapitel (Karten oder Übungen). Nichts prüfen, was nie erklärt wurde.
3. Typen mischen: je Kapitel mindestens 4 verschiedene, höchstens 1 `wahl` und 1 `wahrfalsch`. Bevorzugt: `luecke`, `eingabe`, `sortieren`, `ordnen`, `paare`, `markieren`, `beschriften`, `rechnen`, `diktat`, `gen`.
4. `p` = 3 bis 5 je Aufgabe, etwa 1 Punkt je Teilleistung. Jede Aufgabe hat `e` (kurzes Warum).
5. **Eindeutig.** Der schlimmste Fehler ist ein falscher Lösungsschlüssel: Das Kind hat recht und die App sagt „falsch“. Bei `eingabe` und getippten `luecke` alle sinnvollen Varianten angeben; bei `sortieren`/`paare` darf kein Begriff in zwei Gruppen passen; bei `ordnen` darf nur eine Reihenfolge stimmen.
6. Jede Aufgabe nach dem Schreiben selbst lösen. Bei `gen` 20 Beispiele ausgeben und durchsehen.
7. Unsichere Fakten weglassen. Keine Marken, keine geschützten Texte. Kindernamen vielfältig.

**Prüfen:** `node tools/pruefe.mjs <klasse-fach>` → 0 Fehler, keine neuen Hinweise. Kein Build, kein Browser, kein Netz, kein Git. Andere arbeiten parallel in anderen Dateien.

**Bericht (höchstens 10 Zeilen):** Zahl der neuen Aufgaben, Prüfergebnis, fachliche Zweifel.
