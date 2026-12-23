# Sternschlau – Format für Lerninhalte

Sternschlau (früher „Sternenpfad“) ist ein Lernspiel für zwei Kinder der Grundschule in Bayern.
Es deckt alle Fächer der Grundschule von Klasse 1 bis Ende Klasse 4 ab. Jedes Kapitel hat drei Teile:
**Entdecken** (`lernen`: Lernkarten) → **Üben** (`ueben`: 3 Stufen) → **Probe** (`probe`: echte Klassenarbeit, 45 Minuten, mit Note).

Maßstab ist: besser als die Anton-App. Das heißt: fachlich fehlerfrei, eindeutig lösbar, abwechslungsreich,
liebevoll formuliert, nie lieblos nach Schema gefüllt. Ein Kind soll beim Lernen etwas verstehen, nicht nur tippen.

## 1. Datei

Eine Datei je Klasse und Fach: `src/content/k<Klasse>-<fach>.js`, ES-Modul:

```js
export default [
  { id:'k3-hsu-auge', kurz:'Wie wir sehen und was im Auge passiert', bild:'eye',
    ziele:['Ich kann die Teile des Auges benennen.', '…'],   // 2–4, "Ich kann …"
    lernen:[ /* 5–9 Karten */ ],
    ueben:[ /* Aufgaben mit s:1|2|3 */ ],
    probe:[ /* Aufgaben mit p:Punkte */ ],
    lehrplan:'HSU 3/4, Lernbereich 2: …' },
  …
]
```
Kapitel-IDs, Titel, Reihenfolge und Zuordnung zum Zeitblock stehen verbindlich in `src/content/plan.js`. Die IDs exakt übernehmen, Titel nicht wiederholen; die Spalte Stoffumfang (`umfang`) ist der Auftrag. `node -e` oder Lesen von plan.js zeigt sie.
Hilfsfunktionen und Wortlisten dürfen in derselben Datei stehen. Keine weiteren Importe (außer eigene Hilfsdateien `src/content/_*.js`).

## 2. Textauszeichnung (in allen Texten)

- `**fett**` hebt ein Schlüsselwort hervor. `\n` ist ein Zeilenumbruch.
- `:fox:` setzt ein Bild mitten in den Text. Erlaubt sind NUR die Namen aus `spec/bilder.txt` (z. B. `:fox:`, `:red-apple:`). Nie Unicode-Emojis.
- `~Ba-na-ne~` färbt Silben abwechselnd (für Klasse 1/2).
- `__Text__` zeigt Schulausgangsschrift (Schreibschrift).

## 3. Lernkarten (`lernen`)

```js
{t:'text',  titel:'…', text:'2–4 kurze Sätze.', bild:'eye'|['sun','cloud'], merke:'optional ein Merksatz'}
{t:'grafik',titel:'…', grafik:'auge', text:'Tippe auf die Punkte.', zeige:[['Pupille','Durch dieses Loch fällt das Licht.'],…]} // Namen = Teile der Grafik
{t:'vis',   titel:'…', text:'…', vis:{…}}                         // siehe 5
{t:'schritte', titel:'So rechnest du …', schritte:[{text:'…', vis:{…}|bild:'…'},…]}   // wird Schritt für Schritt aufgedeckt
{t:'versuch', titel:'…', material:['…'], schritte:['…'], frage:'Was beobachtest du?', antwort:'…'}  // ungefährlicher Versuch für zuhause
{t:'frage', item:{…eine Aufgabe ohne s/p…}}                       // kurzer Verständnis-Check, 1–2 je Kapitel
{t:'wusste', text:'Verblüffender, WAHRER Fakt.', bild:'…'}
```
Jede Karte wird vorgelesen. Klasse 1: sehr kurze Sätze (max. ca. 8–10 Wörter). Klasse 3/4: Fachbegriffe einführen und erklären.

## 4. Aufgaben

Gemeinsame Felder: `t` Typ · `f` Aufgabenstellung · `s` Stufe 1–3 (nur `ueben`) · `p` Punkte (nur `probe`, ganze Zahl; sonst Standard) ·
`bild` (Name oder Liste, groß über der Aufgabe) · `vis` (siehe 5) · `ton` (siehe 6) · `tipp` (Hilfe, die NICHT die Lösung verrät) ·
`e` Erklärung nach der Antwort (kurz, erklärt das Warum) · `sag` (abweichender Vorlesetext) · `lies:true` (Lesen IST die Aufgabe: Wörter/Antworten werden nicht vorgelesen).

| Typ | Felder | Hinweise |
|---|---|---|
| `wahl` | `a:['richtig','falsch','falsch','falsch']` | ERSTE Antwort ist richtig, wird gemischt. 2–4 Antworten. `fest:true` = Reihenfolge nicht mischen, dann `r:Index`. Antworten dürfen `:bild:` sein. |
| `mehrfach` | `r:['…','…'], x:['falsch','…']` | mindestens 2 richtige; in `f` steht "Kreuze alle … an". |
| `wahrfalsch` | `aussagen:[['Satz',true],['Satz',false],…]` | 3–6 Aussagen. |
| `eingabe` | `r:['Antwort','erlaubte Variante'], num:true?, einheit:'cm'?` | Tippen. `num:true` öffnet den Zahlenblock. ALLE sinnvollen Varianten angeben. Groß-/Kleinschreibung zählt nur im Fach Deutsch (sonst `gross:true` setzen). |
| `luecke` | `text:'Das Licht fällt durch die {Pupille}.', w:['Nase']` | `{…}` ist eine Lücke, Alternativen mit `{a/b}`. Mit `w` (Ablenker, darf `[]` sein) = Wörter antippen; ohne `w` = selbst tippen. |
| `rechnen` | `aufg:[['7 + 5 =',12],['__ + 3 = 9',6]], einheit?` | Päckchen von 2–8 Rechnungen; `__` markiert die Lücke, sonst steht sie am Ende. Zahl oder String (z. B. '3 R 2', '2,50'). |
| `paare` | `paare:[['A','B'],…]` | 3–6 Paare, eindeutig. |
| `ordnen` | `reihe:['zuerst','dann',…]` | richtige Reihenfolge, 3–7 Teile. `quer:true` für Wörter eines Satzes/Buchstaben. |
| `sortieren` | `gruppen:{'Nomen':['Hund','Haus'],'Verb':['laufen']}` | 2–4 Gruppen, zusammen 6–12 Begriffe. |
| `markieren` | `text:'Der [Hund] jagt die [Katze].'` | Wörter in `[ ]` sind richtig, alle anderen antippbar. Mehrwortgruppen `[der kleine Hund]` gelten als eine Einheit; dann ALLE anderen Einheiten auch gruppieren mit `<…>`. |
| `beschriften` | `grafik:'auge', teile:['Pupille','Iris',…]` | 3–8 Teile aus der Grafik zuordnen. `tippen:true` = Begriffe selbst schreiben (Probe Kl. 3/4). |
| `diktat` | `w:'Der Hund bellt.'` | wird vorgelesen, Kind schreibt. Groß/klein und Satzzeichen zählen. |
| `schreiben` | `min:4 (Sätze), hilfen:['Wort',…], kriterien:['Ich habe …',…], muster:'Beispieltext'` | freier Text, nur Kl. 2–4. `p` 6–12. |
| `sprechen` | `satz:'…'` | laut vorlesen/sprechen, nur `ueben`. |
| `spur` | `zeichen:'M'`, `schrift:'druck'|'schreib'` | Buchstabe/Ziffer/kurzes Wort mit dem Finger nachspuren, Kl. 1/2, nur `ueben`. |
| `uhr` | `zeit:'7:30'` | Zeiger stellen (Klasse 1 nur volle/halbe Stunden). |
| `geld` | `cent:345` | Betrag mit Münzen und Scheinen legen. |
| `schriftlich` | `op:'+'|'-'|'*'|':', a, b` (bei + auch `z:[…]` mehrere Summanden) | schriftliches Rechenverfahren mit Kästchen. |
| `strahl` | `von, bis, schritt, ziel` | Zahl am Zahlenstrahl antippen. |
| `gitter` | `modus:'spiegeln'|'nachbauen', breite, hoehe, zellen:[[x,y],…]` | Kästchen färben; beim Spiegeln liegt die Achse senkrecht in der Mitte, `zellen` = linke Vorlage. |


**Aufgaben zum Selbermachen** (seit Dezember 2026). Sie ersetzen Ankreuzfragen, wo das Kind etwas tun kann.

| Typ | Felder | Hinweise |
|---|---|---|
| `klatschen` | `werte:'4 8 8 r4 4'`, `tempo?`, `instr?` (trommel klanghoelzer …) **oder** `silben:'Ba-na-ne'` | Rhythmus auf die Trommel tippen; gewertet werden Zahl und Abstände (Tempo frei, großzügig). `verdeckt:true` = ohne Balken, nur nach Gehör. Mit `silben`: für jede Silbe einmal tippen; Bild in `f`, das Wort nicht in Silben schreiben. Nur `ueben`. |
| `nachspielen` | `noten:"c' e' g'"`, `tasten?:"c' d' e' f' g'"`, `instr?`, `tempo?` | Melodie auf bunten Klangstäben nachspielen, 2–8 Töne. Kl. 1/2: 3–4 Töne, 3–5 Tasten. `still:true` + `vis:{v:'noten',noten:…,stumm:true}` = nach Noten spielen, ohne Vorspielen. `ohneNamen:true` blendet Tonnamen aus. |
| `mischen` | `ziel:'orange'` | Zwei bis drei Farben in die Schale geben. Möglich: orange grün violett rosa hellblau grau braun(rot+gelb+blau) dunkelblau hellgrün dunkelgrün. `geheim:true` = die gesuchte Farbe erscheint erst nach dem Prüfen, für Rätselfragen. |
| `ausmalen` | `szene:'schneemann', auftrag:{Hut:'schwarz', …}` **oder** `felder:[['Hund','Nomen'],…], legende:{Nomen:'blau',Verb:'rot'}` (ohne legende steht die Farbe direkt im Feld) | Bild nach Angaben ausmalen oder Felder nach Regel färben (4, 6, 9 oder 12 Felder). `farben?` = Palette, sonst Lösungsfarben + Ablenker. Farben: rot orange gelb grün hellgrün dunkelgrün blau hellblau dunkelblau türkis violett rosa braun schwarz grau weiß. |
| `hinstellen` | `ort:'zimmer'|'wiese'|'regal', stell:[['cat','unter dem Tisch'],…]` | 2–5 Bilder an den richtigen Platz ziehen; die Angaben stehen in `f` (oder in `hoer`/`hoerEn`). |
| `einstellen` | `geraet:'thermometer'|'messbecher'|'lineal', ziel, von?, bis?, schritt?` | Schieberegler. Der Zahlenwert wird nicht angezeigt, das Kind liest die Skala ab. thermometer −20…40 °C, messbecher 0…1000 ml in 50er-Schritten, lineal 0…12 cm in halben cm. |
| `wiegen` | `was:'Äpfel', gramm:370, gewichte?, summe?` | Gewichte (5 10 20 50 100 200 500 1000 2000 g) auflegen, bis die Waage im Gleichgewicht ist. `summe:true` zeigt das aufgelegte Gewicht (leichter). Zeigt selbst, ob es stimmt, darum nur `ueben`. |
| `bewegen` | `dauer:20` (Sekunden) **oder** `mal:5`, `schritte?:['…']` | Mitmachen vor dem Gerät, mit Uhr oder Zähler. Sicher, leise genug für die Wohnung, ohne Geräte. Nur `ueben`. |
| `zeichnen` | `farben?`, `spiegel?:2|4|6|8`, `karo?:true` (Karopapier), `min?` (Striche), `kriterien?` | Malblatt mit dem Finger, auf Wunsch als Spiegel- oder Musterbild. Zählt immer als geschafft. Nur `ueben`. |
| `suchgitter` | `woerter:['HUND',…]`, `hinweise?:['bellt',…]`, `verdeckt?`, `schraeg?` | Wörter im Buchstabengitter finden, 3–6 Wörter mit 3–9 Buchstaben, ohne ß. Mit `hinweise` steht statt des Wortes ein Rätsel daneben. Nur `ueben`. |

Plätze: **zimmer** auf dem Tisch · unter dem Tisch · auf dem Stuhl · auf dem Bett · unter dem Bett · im Regal · am Fenster — **wiese** im Teich · auf dem Baum · unter dem Baum · vor dem Haus · auf dem Dach · am Himmel — **regal** oben links · oben in der Mitte · oben rechts · in der Mitte links · genau in der Mitte · in der Mitte rechts · unten links · unten in der Mitte · unten rechts.
Malbilder: **schneemann** Hut Schal Nase Besen Himmel · **haus** Dach Wand Tür Fenster Schornstein Wiese Himmel · **kind** Mütze Pullover Hose Schuhe Schal Handschuhe · **landschaft** Himmel Sonne Berge Wiese See Boot Wald · **zug** Lok, erster/zweiter/dritter Wagen, Räder, Rauch · **schmetterling** links oben, rechts oben, links unten, rechts unten, Körper · **gesicht** Haare Nase Mund Ohren Augen · **kreise** innerer Kreis, mittlerer Ring, äußerer Ring · **streifen** oben Mitte unten (Fahne) · **ampel** oben Mitte unten · **obst** Apfel Birne Banane Pflaume Orange · **tier** (Katze) Kopf Bauch Ohren Schwanz Beine.
In Englisch `en:true` setzen: Hinweise zu Plätzen und Farben erscheinen dann englisch.

**Dynamische Aufgaben** (vor allem Mathematik, Rechtschreibung, Grammatik): statt eines festen Objekts
`{s:2, gen:r=>({t:'eingabe', f:`…`, …})}` bzw. `{p:4, gen:r=>({…})}`. `r` ist ein Zufallshelfer:
`r.int(a,b)`, `r.pick(liste)`, `r.shuffle(liste)` (Kopie), `r.sample(liste,n)`, `r.chance(p)`. Nur `r` verwenden, nie Math.random.
Ein `gen` darf jede Aufgabe beliebig oft neu erzeugen; er muss immer gültige, zur Klassenstufe passende Aufgaben liefern.

## 5. Mathematische und andere Bilder (`vis`)

```js
{v:'feld', n:7, von:10|20, m:3}          // Zehner-/Zwanzigerfeld, m = zweite Farbe dazu
{v:'wuerfelbild', n:5}                    // Würfelaugen, auch n:[3,4]
{v:'uhr', z:'7:30', digital:false}
{v:'geld', teile:[200,50,20]}             // in Cent; Scheine ab 500
{v:'strahl', von:0, bis:20, schritt:1, beschr:5, marke:[13], text:['?']}
{v:'stellen', t:1, h:3, z:4, e:2}         // Tausenderwürfel, Hunderterplatte, Zehnerstange, Einer
{v:'stellentafel', spalten:['H','Z','E'], zeilen:[[3,4,2]]}
{v:'hunderter', marke:[34], von:1}        // Hundertertafel
{v:'tabelle', kopf:['Tag','Grad'], zeilen:[['Mo',12],…]}
{v:'saeulen', titel:'…', y:'Kinder', max:10, daten:[['Hund',7],…]}
{v:'strichliste', daten:[['Hund',7],…]}
{v:'form', typ:'rechteck'|'quadrat'|'dreieck'|'kreis'|'raute'|'parallelogramm'|'trapez'|'fuenfeck'|'sechseck', a:'5 cm', b:'3 cm'}
{v:'formen', liste:['kreis','dreieck',…]}
{v:'koerper', typ:'wuerfel'|'quader'|'kugel'|'zylinder'|'kegel'|'pyramide'|'prisma'}
{v:'wuerfelbau', plan:[[2,1],[1,0]]}      // Bauplan: Höhen, Zeile 1 = hinten
{v:'netz', felder:[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]]}
{v:'gitter', breite:8, hoehe:5, zellen:[[1,1],…], achse:4, linien:[[x1,y1,x2,y2],…]}
{v:'gitter', breite:8, hoehe:5, zellen:[], punkte:[[1,4,'Bahnhof'],[5,2,'Schule']]}   // punkte (z. B. Lageplan): roter Punkt auf der Gitterkreuzung [x,y] (y zählt von oben nach unten), der Text ist freiwillig und steht rechts darüber; nicht auf den Außenrand setzen, sonst wird er abgeschnitten
{v:'winkel', rechts:true}                 // Winkel mit Geodreieck-Haken oder spitz/stumpf {grad:60}
{v:'lineal', cm:7.5}
{v:'waage', links:'3 Äpfel', rechts:'450 g', neigung:0}
{v:'thermometer', c:12}
{v:'messbecher', ml:750, max:1000}
{v:'bilder', liste:['dog','cat'], reihen:2}   // auch {n:7, bild:'red-apple'} für Mengen
{v:'fleck'}                                                   // Versuch „blinder Fleck“: Kreuz links, Punkt rechts
{v:'braille', t:'bad', schluessel:true}                       // Brailleschrift; schluessel zeigt die Buchstaben darunter
{v:'balken', teile:[['250 m','bekannt'],['?','gesucht']], ganz:'1 km'}   // Rechenbalken zu Sachaufgaben
{v:'zahlenmauer', reihen:[[3,5,2],['?',7],['?']]}      // unterste Reihe zuerst
{v:'rechendreieck', innen:[4,5,'?'], aussen:[9,'?',11]}
{v:'gluecksrad', felder:['rot','rot','blau','gelb']}
{v:'urne', kugeln:{rot:3,blau:1}}
{v:'noten', noten:"c' d' e' f' | g'2 g'2", takt:'4/4', namen:false}    // Notenzeile mit Violinschlüssel
{v:'rhythmus', werte:'4 4 8 8 4'}         // 1=Ganze 2=Halbe 4=Viertel 8=Achtel, r4=Viertelpause
{v:'grafik', id:'auge', zeig:'Pupille'}   // Sachbild, optional Pfeil auf ein Teil
{v:'schrift', text:'Mama', art:'druck'|'schreib'}
{v:'zitat', text:'Lesetext …', titel:'…'} // Lesetext in schöner Karte (für Leseverständnis); mit lies:true nicht vorlesen
```

## 6. Ton (`ton`) und Hörtext (`hoer`)

`{noten:"c'4 d'4 e'2", instr:'floete', tempo:100, laut:.8}` · Tonnamen: `c' d' e' f' g' a' h' c''` (deutsches h!), `r4` Pause, `x4` Schlag ohne Tonhöhe.
- `instr`: klavier floete geige trompete glockenspiel xylophon marimba harfe orgel querfloete klarinette horn cello kontrabass streicher gitarre · Schlagwerk: trommel triangel pauke schellen rassel klanghoelzer tamburin becken holzblock gong trommelgross
- `laut`: 0.05 bis 1.2 oder `[von, bis]` für lauter und leiser werden · `tempo`: 40 bis 232
- Mehrere Stimmen zugleich: `{stimmen:[{noten,instr,laut},{…}], tempo}`
- Mehrere Klänge zum Vergleichen: Liste `[{…},{…}]`, erscheint als „Klang 1“, „Klang 2“ …
- `{geraeusch:'regen'|'donner'|'wind'|'vogel'|'biene'|'klingel'|'trommel'|'triangel'|'wasser'|'uhr'}`

`hoer: 'Text …'` an einer Aufgabe: großer „Hör gut zu“-Knopf, auch in der Probe. Der Text ist nicht zu sehen; gibt es keine Stimme, lässt er sich zum Vorlesen aufklappen. `f` bleibt die sichtbare Frage. `hoerEn: 'The cat is …'` ist dasselbe auf Englisch (kurz: 1–4 Sätze).

## 7. Sachbilder (`grafik`)

Die verfügbaren Sachbilder mit ihren Teilen stehen in `spec/grafiken.md`. Teile exakt so schreiben.

## 8. Umfang je Kapitel

| | Lernkarten | `ueben` | `probe` |
|---|---|---|---|
| Deutsch, Mathe, HSU | 6–9 | mind. 24 (je Stufe mind. 7), gen zählt als 4 | mind. 14 Aufgaben; Kl. 1/2 zusammen ≥ 45 P, Kl. 3/4 ≥ 60 P, gen zählt als 2 |
| Englisch, Musik, Kunst, WG, Religion/Ethik, Sport | 5–7 | mind. 15 (je Stufe mind. 4) | mind. 10 Aufgaben, zusammen ≥ 30 P |

Aus `probe` stellt die App je Durchgang eine andere Klassenarbeit zusammen (Ziel 24–40 Punkte). Die Aufgaben sind anspruchsvoller als `ueben`,
nicht dieselben, und decken Wissen, Anwenden und Transfer ab. Mindestens 5 verschiedene Aufgabentypen in `ueben` und 5 in `probe`.
In der Probe zählen Teilpunkte automatisch (z. B. Paare, Lücken). `p` etwa 1 Punkt je Teilleistung (3–6 bei Paaren/Lücken).

## 9. Qualitätsregeln

1. **Eindeutig:** genau eine richtige Lösung. Falsche Antworten sind wirklich falsch, aber plausibel (typische Fehler). Keine Fangfragen, keine Doppeldeutigkeit
   (z. B. `:mouse:` könnte "Ratte" sein; bei Anlauten nur eindeutige Bilder; "Bonbon" vs. "Süßigkeit").
2. **Fachlich richtig** nach LehrplanPLUS Bayern und mit den dort üblichen Begriffen (Vokal/Konsonant, Nomen, Verb, Adjektiv, Aufforderungssatz, Satzkern = Prädikat, Satzergänzung, Abziehverfahren, Probe statt Klassenarbeit, Malzeichen ·, Geteiltzeichen :). Grundlage: `research/*.md`.
3. **Altersgerecht:** Kl. 1 im Winter kann noch kaum lesen → Bilder, Hören, einzelne Buchstaben, kurze Silbenwörter. Aufgabentexte in Kl. 1 kurz, sie werden vorgelesen.
4. **Neue deutsche Rechtschreibung**, ß/ss korrekt, echte Umlaute, Anführungszeichen „…“ in Texten. In JS-Strings einfache Quotes, Apostroph vermeiden.
5. **Vielfalt:** verschiedene Kinder, Familien, Berufe; keine Klischees. Alltag in Bayern (Isar, Allgäu, Brotzeit, Maibaum, Christkind) wo es passt.
6. `e` und `tipp` bei mindestens zwei Dritteln der Aufgaben. Ton: freundlich, konkret, nie belehrend, nie "falsch!".
7. Keine Marken, keine kopierten Verlagstexte, keine urheberrechtlich geschützten Liedtexte oder Gedichte (gemeinfrei ist ok, Autor vor 1955 gestorben).
8. Prüfen mit `node tools/pruefe.mjs k3-hsu` bis 0 Fehler.
