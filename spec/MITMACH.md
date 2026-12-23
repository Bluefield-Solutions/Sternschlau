# Auftrag: mehr Selbermachen in den Übungen (Dezember 2026)

Anlass: In den Übungsrunden der Nebenfächer sind heute 50–80 % der Aufgaben Ankreuzfragen (`wahl`, `mehrfach`, `wahrfalsch`). Künftig begrenzt die App eine Runde auf höchstens drei Ankreuzaufgaben von acht. Dafür braucht jede Stufe jedes Kapitels genug andere Aufgaben.

**Lies zuerst:** `spec/INHALT.md` (Format, verbindlich; neu ist die Tabelle „Aufgaben zum Selbermachen“ in Abschnitt 4) und „Haltung“ in `spec/AUTOREN.md`. Den vorhandenen Stoff zeigt `node tools/lesen.mjs <klasse-fach> <kapitelteil>`. Lies ihn vor jedem Kapitel, sonst wiederholst du etwas oder prüfst Ungelerntes.

**Bedarf:** `node tools/mischung.mjs <klasse-fach …>` zeigt je Kapitel und Stufe, wie viele Aufgaben ohne Ankreuzen fehlen. Ziel ist überall 0. Mehr ist erlaubt, wenn die Idee gut ist.

**Wohin:** nur in `src/content/_mehr-<klasse-fach>.js` deiner Fächer, vorhandene Einträge darin nicht umsortieren oder löschen:
```js
export default {
  'k2-musik-…': { ueben: [ { s:1, t:'klatschen', f:'…', werte:'4 4 8 8 4', tipp:'…', e:'…' }, … ] },
  …
};
```
Alles wird hinten angehängt. Andere Dateien nicht ändern. Hilfsfunktionen dürfen in dieselbe Datei.

**Regeln**
1. Das Kind soll etwas TUN: hören, klatschen, nachspielen, malen, schieben, hinstellen, bewegen, sprechen, ordnen, bauen. Nimm die Art, die zum Lerninhalt passt. Eine neue Art ohne Bezug zum Stoff ist schlechter als eine gute Zuordnung mit `ordnen`, `sortieren`, `paare`, `luecke`, `markieren`, `eingabe`.
2. Je Kapitel mindestens drei verschiedene Arten. Höchstens zwei Aufgaben derselben neuen Art je Kapitel, in Musik darf es bei `klatschen` und `nachspielen` mehr sein, wenn sie schwerer werden.
3. Stufe 1 leicht, Stufe 3 mit Nachdenken oder Übertragen. Jede Aufgabe hat `tipp` (hilft, verrät aber nicht) und `e` (kurzes Warum); bei `bewegen` und `zeichnen` reicht `e` mit einem freundlichen Satz, was dabei wichtig war.
4. **Eindeutig.** Der schlimmste Fehler ist ein falscher Lösungsschlüssel: Das Kind hat recht und die App sagt „falsch“. Bei `ausmalen` und `hinstellen` stehen alle nötigen Angaben in `f` (oder `hoer`), nichts wird geraten. Bei `eingabe` und getippten `luecke` alle sinnvollen Varianten angeben. Bei `ordnen` nur eine mögliche Reihenfolge.
5. Klasse 1 liest noch kaum: `f` höchstens etwa 12 Wörter (wird vorgelesen), Bilder statt Wörter, `suchgitter` erst ab Klasse 1 zweites Halbjahr mit Wörtern aus 3–4 Buchstaben, keine getippten Sätze. Bei `ausmalen`/`hinstellen` in Klasse 1 höchstens 3 Angaben.
6. `bewegen`: sicher in der Wohnung, ohne Geräte, ohne Klettern, Springen von Möbeln oder Atem anhalten; leise genug für Nachbarn. `zeichnen`/`bewegen` höchstens je eine Aufgabe je Stufe, sie zählen immer als geschafft.
7. Bezug zum Stoff des Kapitels. Unsichere Fakten weglassen, nichts erfinden. Keine Liedtexte oder Melodien, die geschützt sein könnten: nur eigene kurze Tonfolgen oder gemeinfreie Volkslieder, die im Kapitel schon vorkommen. Kindernamen vielfältig.
8. Jede Aufgabe nach dem Schreiben selbst lösen, einmal als strenge Lehrkraft und einmal als Kind.

**Prüfen:** `node tools/pruefe.mjs <klasse-fach …>` → 0 Fehler, keine neuen Hinweise; `node tools/mischung.mjs <klasse-fach …>` → 0 fehlend. Kein Build, kein Browser, kein Netz, kein Git. Andere arbeiten parallel in anderen Dateien.

**Bericht (höchstens 10 Zeilen):** Zahl der neuen Aufgaben je Datei, Prüfergebnis, fachliche Zweifel, was an einer neuen Aufgabenart gefehlt hat.

**Darstellung im Querformat (ab 900 px Breite):** Bild links, Werkzeug rechts. `usePlatz` in `src/ui/machen.jsx` misst, wie hoch das Bild werden darf, damit nichts gescrollt werden muss. `--raum` ist nur die Schätzung bis zur Messung. Neue Arten mit großem Bild brauchen beides. Lange Texte in `f` und mehr als vier `kriterien` machen das Bild klein.

**Keine Doppelungen:** `node tools/doppelt.mjs` zeigt sehr ähnliche Aufgaben im selben Kapitel. Steht die Antwort der einen Aufgabe im Text der anderen und beide liegen in derselben Stufe oder in der Probe, eine davon umschreiben. Nie löschen oder umsortieren, Spielstände merken sich die Nummern.
