# Belohnungsspiele – Schnittstelle

Eine Datei je Spiel: `src/games/<id>.js`
```js
export default {
  id:'drachenflug', name:'Drachenflug', gross:true, dauer:240, bild:'dragon',
  kurz:'Ein Satz, worum es geht.', anleitung:'So spielst du: …' ,   // wird vorgelesen, sehr kurz
  start(el, api) { /* baut alles in el (leeres div, position:relative, füllt den Bildschirm) */ return { stopp(){}, pause(an){} }; }
}
```
`api`:
- `api.leicht` true = Kind 6 Jahre (langsamer, größer, verzeihend), false = 8–10 Jahre
- `api.figur` `{art:'fuchs'|'katze'|'hase'|'eule'|'panda'|'otter'|'einhorn'|'drache', name:'Flitzi', farbe:'#f58a3c', farbe2:'#fff1dc'}`; `await api.figurBild(px)` → HTMLImageElement/Canvas der Begleitfigur (Vorderansicht, transparent)
- `await api.bild('red-apple')` → HTMLImageElement (Namen aus spec/bilder.txt, 176 px, transparent)
- `api.ton(name)`: 'plopp','stern','muenze','sprung','gut','fanfare','oh','klick','wusch','tick','glitzer' – kurze Klänge. Eigene Klänge gern über `api.audio` (AudioContext oder null) → `api.ausgang` (GainNode).
- `api.rekord` bisherige Bestpunktzahl (Zahl)
- `api.ruhig` true = prefers-reduced-motion (kein Wackeln/Blitzen)
- `api.ende({punkte, sterne:1|2|3, text:'…'})` genau einmal am Spielende. Den Ergebnisbildschirm zeichnet die App.

Regeln
1. Reines Canvas 2D/DOM bzw. `import * as THREE from 'three'` (r180, wird gebündelt). Keine weiteren Pakete, keine externen Dateien, kein fetch.
2. Bedienung: Finger (Tablet/Handy), Maus UND Tastatur. Größe per ResizeObserver, hoch und quer (360×640 bis 1400×900), devicePixelRatio max. 2. `touch-action:none` auf der Spielfläche. 60 fps auf einem älteren iPad: wenige Allokationen je Bild, Delta-Zeit (gedeckelt auf 50 ms).
3. `stopp()` räumt restlos auf (rAF, Listener, Audio, WebGL dispose). `pause(true/false)` hält an.
4. Kein Game Over durch Strafe: Fehler kosten höchstens Tempo oder Zeit; jedes Spiel endet nach `dauer` Sekunden freundlich mit mindestens 1 Stern. Keine Gewalt, keine Werbung, kein Suchtdesign (keine Lootboxen).
5. Alle Texte deutsch, kurz, in der CSS-Schrift `var(--titel)` (Canvas: `'Grandstander'`), Zahlen groß. HUD (Restzeit, Punkte) im Stil: cremefarbene Pille #fff6e6 mit Tinte #2b2140, oben; oben rechts 64 px frei lassen (dort sitzt der Schließen-Knopf der App).
6. Kein localStorage, kein alert, keine Unicode-Emojis im Text (Bilder über api.bild).
7. Startphase: höchstens 3 Sekunden bis zum Spielen, eine kurze sichtbare Bedienhilfe (Geste) in den ersten Sekunden.

Look: warmes Bilderbuch-Alpenland, passend zu Fluent-Emojis: weiche runde Formen, sanfte Verläufe, 4–5 Tiefenebenen mit Luftperspektive, Lichtrichtung oben links.
Farben: Tinte #2b2140, Mohn #ff5a4f, Sonne #ffc233, Aprikose #ffb27a, Wiese #5bb85a, Tanne #1f7a5c, Himmel #9fdcf2, See #1b8f9c, Beere #c2356e, Creme #fff6e6.
Partikel, Easing, Squash & Stretch, Parallaxe, kleine Überraschungen (Details, die man beim dritten Spielen entdeckt).

Testen: `node tools/spiel.mjs <id> [--gross] [--hoch] [--sek 12] [--tasten "ArrowRight:600,Space:100"] [--auto]`
baut das Spiel, startet es im Browser, macht Screenshots nach tmp/spiele/<id>-*.png und meldet Konsolenfehler und Bildrate. Screenshots wirklich ansehen.
