// Verbindlicher Zeitstrahl: Klasse k, Fach, Etappe b (1–10, siehe art/landschaft.js), Kapitel-ID, Titel, Stoffumfang.
// z = Zweig im Fach Religion/Ethik: k katholisch, e evangelisch, t Ethik. eltern = erst nach Freigabe durch Eltern. zusatz = nicht Pflichtstoff.
const roh = `
1 deutsch 1 silben | Reime und Silben | Reimpaare hören, Silben klatschen und zählen, Anfangslaute hören, noch ohne Lesen
1 deutsch 1 buchstaben-1 | M, A, O, I, L | Groß- und Kleinbuchstaben erkennen, nachspuren, Laut im Wort hören (am Anfang, in der Mitte, am Ende), erste Silben Ma Mo Mi La Lo Li, Wörter wie Mama, Oma, Mimi, Lama
1 deutsch 2 buchstaben-2 | E, S, T, N | dazu Silben und Wörter nur aus M A O I L E S T N
1 deutsch 3 buchstaben-3 | U, R, W, F | Silben und kurze Wörter nur aus bekannten Buchstaben, erste Zweiwortsätze
1 deutsch 4 buchstaben-4 | H, D, Ei, Au | Wörter und kurze Sätze nur aus M A O I L E S T N U R W F H D Ei Au, Winter- und Weihnachtswörter
1 deutsch 4 woerter-lesen | Wörter lesen | Bild-Wort-Zuordnung, Silbenrätsel, Wörter bauen, nur aus bisher bekannten Buchstaben
1 deutsch 5 buchstaben-5 | K, P, B, G | klangähnliche Laute unterscheiden (B/P, D/T, G/K), Wörter und Sätze
1 deutsch 6 buchstaben-6 | Sch, Ch, ie, Z | Buchstabenverbindungen, langes i, Wörter und Sätze
1 deutsch 7 buchstaben-7 | Ä, Ö, Ü, Eu, J, V | Umlaute, Zwielaute, Wörter und Sätze
1 deutsch 8 buchstaben-8 | St, Sp, Pf, Qu, C, X, Y, ß | alle Buchstaben komplett, Alphabet-Lied-Reihenfolge anbahnen
1 deutsch 8 saetze | Sätze lesen und schreiben | Satzanfang groß, Punkt am Satzende, Wortabstand, Sätze ordnen
1 deutsch 9 nomen-1 | Nomen und ihre Artikel | Menschen, Tiere, Pflanzen, Dinge; der/die/das, Großschreibung
1 deutsch 9 lesen-1 | Kleine Geschichten lesen | kurze eigene Lesetexte (4–8 Sätze) mit Fragen
1 deutsch 10 abc-1 | Vokale, Konsonanten und das ABC | Vokal/Konsonant, ABC-Reihenfolge, Wörter ordnen, erste eigene Sätze zum Bild
1 mathe 1 zahlen-6 | Zahlen bis 6 | zählen, Mengen erfassen, Ziffern nachspuren, vor/nach
1 mathe 2 zahlen-10 | Zahlen bis 10 | zählen, ordnen, vergleichen mit > < =, Nachbarzahlen, Zehnerfeld
1 mathe 2 lage | Links, rechts, oben, unten | Lagewörter, Wege, Ordnungszahlen (erster, zweiter)
1 mathe 3 zerlegen | Zahlen zerlegen | Zerlegungen bis 10, Schüttelbox, Partnerzahlen der 10
1 mathe 3 plus-10 | Plus bis 10 | Plusgeschichten, Tauschaufgaben, Platzhalter
1 mathe 4 minus-10 | Minus bis 10 | Minusgeschichten, Umkehraufgaben, plus und minus gemischt
1 mathe 4 formen | Formen und Muster | Kreis, Dreieck, Viereck, Quadrat, Rechteck; Muster fortsetzen
1 mathe 5 zahlen-20 | Zahlen bis 20 | Zehner und Einer, ordnen, Nachbarzahlen, gerade/ungerade, verdoppeln/halbieren
1 mathe 5 geld-1 | Euro und Cent | Münzen und Scheine bis 20 € kennen, legen, zusammenzählen
1 mathe 6 plusminus-20 | Rechnen bis 20 ohne Übergang | kleine Hilfsaufgabe (13+4 wie 3+4), plus und minus im zweiten Zehner
1 mathe 7 plus-uebergang | Plus über die 10 | schrittweise 8+5 = 8+2+3, Verdopplungsaufgaben nutzen
1 mathe 8 minus-uebergang | Minus über die 10 | schrittweise 13−5 = 13−3−2, Umkehraufgaben
1 mathe 9 uhr-1 | Die Uhr: volle Stunden | volle Stunden lesen und stellen, Tagesablauf, halbe Stunden als Zusatz in Stufe 3
1 mathe 9 koerper-1 | Würfel, Kugel und Co. | Würfel, Quader, Kugel, Zylinder in der Umwelt; rollen/kippen; Würfelbauten zählen
1 mathe 10 daten-1 | Zählen und Strichlisten | Strichlisten, einfache Schaubilder, möglich/unmöglich/sicher
1 mathe 10 sach-1 | Rechengeschichten | Rechengeschichten bis 20, Frage–Rechnung–Antwort
1 hsu 1 schulkind | Ich bin ein Schulkind | Klassenregeln, Schulsachen, Menschen in der Schule, Streit lösen
1 hsu 1 schulweg | Sicher zur Schule | Ampel, Zebrastreifen, helle Kleidung und Reflektoren, Bus und Auto
1 hsu 2 herbst | Herbst: Blätter, Früchte, Tiere | Veränderungen im Herbst, Apfel (Grafik), Kastanie und Eichel, Igel, Eichhörnchen
1 hsu 3 familie | Meine Familie | verschiedene Familienformen, Aufgaben in der Familie, Verwandte
1 hsu 4 jahreskreis | Das Jahr und seine Feste | Jahreszeiten, Monate, Wochentage, Sankt Martin, Nikolaus, Advent, Weihnachten, Fasching, Ostern
1 hsu 5 sinne | Meine fünf Sinne | Sehen, Hören, Riechen, Schmecken, Tasten; Sinnesorgane; Menschen mit Behinderung
1 hsu 5 koerper | Mein Körper | Körperteile, Körperpflege, Händewaschen, Schlaf, Bewegung
1 hsu 6 gefuehle | Gefühle zeigen und verstehen | Freude, Wut, Angst, Traurigkeit; was hilft; Nein sagen
1 hsu 6 zaehne | Gesunde Zähne | Milchzähne/bleibende Zähne, Schneide-, Eck-, Backenzahn, KAI-Regel, zahngesundes Essen
1 hsu 7 fruehling | Frühling und Frühblüher | Schneeglöckchen, Krokus, Tulpe, Narzisse; Zwiebel; Pflanzenteile (Grafik tulpe)
1 hsu 8 wiese | Lebensraum Wiese | Pflanzen und Tiere der Wiese, einfache Nahrungskette
1 hsu 9 schmetterling | Vom Ei zum Schmetterling | Entwicklung, Insektenmerkmale einfach, Biene, Tiere schützen
1 hsu 10 medien-1 | Medien, Wünsche, Bedürfnisse | Medien unterscheiden, Medienzeit, brauchen oder wünschen, Einkaufen
1 musik 2 klang-1 | Laut und leise, hoch und tief | hoch/tief, laut/leise, kurz/lang, schnell/langsam hören; Klang mit Balken und Punkten
1 musik 5 orff-1 | Klingende Instrumente | Triangel, Trommel, Klanghölzer, Xylophon, Glockenspiel; Holz/Metall/Fell
1 musik 8 peter-wolf | Peter und der Wolf | Figuren und ihre Instrumente, Komponist, Handlung in eigenen Worten
1 kunst 2 farben-1 | Farben mischen | Grundfarben, Mischfarben, hell/dunkel
1 kunst 6 bilder-1 | Berühmte Tierbilder | Franz Marc, Paul Klee; Bilder beschreiben, Hoch-/Querformat, Farbwirkung
1 wg 4 papier-1 | Papier, Schere, Kleber | reißen, falten, schneiden, kleben; Werkzeug sicher benutzen; Reihenfolge beim Basteln
1 wg 7 weben-1 | Wolle, Faden und Weben | Schaf–Wolle, Kettfaden/Schussfaden, flechten, Schleife binden
1 sport 3 sport-1 | Fit und fair | Regeln in der Turnhalle, Sportkleidung, Schmuck ablegen, Bewegungsarten, Fairness
1 sport 10 baden-1 | Baderegeln | Baderegeln in einfacher Sprache, Hilfe holen, Schwimmbad
1 religion 1 ich-du | Ich bin einmalig | z=ket | Stärken, Freunde, Gemeinschaft, Regeln, danken
1 religion 2 gott-1 | Gott geht mit | z=ke | Abraham und Sara, Vertrauen, Josef, Jesus als Freund
1 religion 3 martin | Sankt Martin und Nikolaus | z=ke | Legenden, Teilen, Bräuche
1 religion 3 regeln-1 | Teilen und helfen | z=t | Hilfsbereitschaft, Rücksicht, Entschuldigen
1 religion 4 weihnachten-1 | Advent und Weihnachten | z=ke | Adventskranz, Weihnachtsgeschichte nach Lukas
1 religion 4 rituale-1 | Feste und Rituale | z=t | Geburtstag, Weihnachten, Zuckerfest, Pessach, Maibaum einfach erklärt
1 religion 5 wuensche-1 | Gefühle und Wünsche | z=ket | Gefühle erkennen, Wünsche, Verzicht, Rücksicht
1 religion 6 beten-1 | Beten und still werden | z=ke | Danken, bitten, Vaterunser, Psalmen, Segen
1 religion 7 ostern-1 | Ostern | z=ke | Palmsonntag bis Ostersonntag kindgerecht, Bräuche
1 religion 9 natur-1 | Unsere Welt ist ein Schatz | z=ket | Staunen, Schöpfung/Natur, Tiere und Pflanzen schützen
2 deutsch 1 abc-2 | ABC, Vokale und Konsonanten | Alphabet, nach dem ABC ordnen, Wörterliste nachschlagen, Silben mit Vokal
2 deutsch 1 nomen-2 | Nomen: Einzahl und Mehrzahl | Artikel, Einzahl/Mehrzahl, Großschreibung
2 deutsch 2 umlaute-2 | Aus a wird ä, aus au wird äu | Ableiten: Apfel–Äpfel, Haus–Häuser, verwandte Wörter
2 deutsch 3 verben-2 | Verben: Was jemand tut | Grundform, Personalform, Wortstamm und Endung, Kleinschreibung
2 deutsch 4 ie-2 | Wörter mit ie | langes i, Grundwortschatz mit ie, ihr/ihm nur als Merkwörter
2 deutsch 4 wunschbrief | Wünsche und Briefe schreiben | Wunschzettel, Karte, Einladung: Anrede, Gruß, vollständige Sätze
2 deutsch 5 satzarten-2 | Punkt, Fragezeichen, Ausrufezeichen | Aussagesatz, Fragesatz, Ausruf, Satzanfang groß
2 deutsch 5 miteinander-reden | Ohren auf! Zuhören und erzählen | genau zuhören, Gesprächsregeln, erzählen (wer, wo, was, wie ging es aus), nachfragen, freundlich Rückmeldung geben
2 deutsch 5 schreibschrift | Schreibschrift lesen und spuren | Schulausgangsschrift: Buchstaben zuordnen, nachspuren, Wörter lesen
2 deutsch 6 adjektive-2 | Adjektive: Wie etwas ist | Adjektive finden, Gegensätze, vor dem Nomen, Kleinschreibung
2 deutsch 6 doppelt-2 | Doppelte Konsonanten | kurzer/langer Vokal, offene/geschlossene Silbe, Grundwortschatz
2 deutsch 7 verlaengern-2 | Hund oder Hunt? Verlängern hilft | Auslaut b/p, d/t, g/k
2 deutsch 8 wortfamilien-2 | Wortfamilien und Wortbausteine | Wortstamm, Vorsilben ver-, vor-, un-, Endungen
2 deutsch 8 tz-ck-2 | Wörter mit tz und ck | Grundwortschatz, Trennung, Merkwörter mit V, X, Y
2 deutsch 9 zusammengesetzt-2 | Aus zwei wird eins: zusammengesetzte Nomen | Bestimmungs-/Grundwort, Artikel richtet sich nach letztem Teil
2 deutsch 9 geschichten-2 | Eine Geschichte schreiben | Anfang, Mitte, Schluss; abwechslungsreiche Satzanfänge; überarbeiten
2 deutsch 10 lesen-2 | Texte verstehen | Erzähltext, Sachtext, Gedicht; Fragen, Informationen finden
2 mathe 1 wdh-20 | Fit bis 20 | Wiederholung Einspluseins, Einsminuseins mit Übergang, Tausch-/Umkehraufgaben
2 mathe 2 zahlen-100 | Zahlen bis 100 | Zehner/Einer, Hundertertafel, Zahlenstrahl, vergleichen, Nachbarzehner
2 mathe 3 plusminus-100 | Rechnen bis 100: Zehner und Einer | ZE±Z, ZE±E ohne und mit Übergang
2 mathe 4 plusminus-100b | Rechnen bis 100: zwei Schritte | ZE±ZE, Rechenwege, Zahlenmauern
2 mathe 4 laengen-2 | Meter und Zentimeter | messen, schätzen, vergleichen, einfache Aufgaben (kein Komma)
2 mathe 5 flaechen-2 | Flächen auslegen, Rand messen | Flächen mit Plättchen auslegen und zerlegen, halbe Kästchen, Umfang mit Faden oder Zahnstochern, gleicher Umfang – andere Fläche
2 mathe 5 mal-2 | Malnehmen verstehen | wiederholte Addition, Punktefelder, mal 1, 2, 5, 10, 0
2 mathe 6 kernaufgaben-2 | Kernaufgaben und Quadrataufgaben | Nachbaraufgaben ableiten, 3·3 bis 10·10
2 mathe 7 teilen-2 | Teilen | aufteilen, verteilen, Umkehraufgabe, erste Aufgaben mit Rest
2 mathe 7 symmetrie-2 | Spiegeln und Falten | Symmetrieachse, Spiegelbilder, Muster fortsetzen
2 mathe 8 uhr-2 | Stunden und Minuten | Uhrzeiten lesen/stellen, Viertelstunden, Zeitspannen
2 mathe 9 geld-2 | Einkaufen mit Euro und Cent | bezahlen, Rückgeld, Beträge legen (ohne Kommarechnung)
2 mathe 9 koerper-2 | Körper und Bauwerke | Würfel, Quader, Kugel, Zylinder, Kegel, Pyramide; Ecken, Kanten, Flächen; Baupläne
2 mathe 10 daten-2 | Daten, Zufall, Kombinieren | Tabellen, Schaubilder, sicher/möglich/unmöglich, Kombinationen
2 mathe 10 sach-2 | Sachaufgaben | Skizze, Tabelle, Frage–Rechnung–Antwort, Überflüssiges erkennen
2 hsu 1 miteinander-2 | Gut miteinander leben | Regeln, Streit lösen, Kompromiss, Ich-Botschaft
2 hsu 2 obst-gemuese | Obst und Gemüse | heimisches Obst/Gemüse, Reifezeiten, welcher Pflanzenteil, Kartoffel
2 hsu 3 hecke | Lebensraum Hecke | Tiere und Pflanzen, Nahrungskette, Nutzen der Hecke
2 hsu 3 winterschlaf | Tiere im Winter | Winterschlaf, Winterruhe, Winterstarre, winteraktiv, Zugvögel; Igel (Grafik)
2 hsu 4 kalender-2 | Kalender, Monate, Zeit | Monate mit Tagen, Jahreszeiten, Datum, Zeitbegriffe
2 hsu 5 ernaehrung | Gesund essen und trinken | Ernährungspyramide, Pausenbrot, Zucker, Zahngesundheit
2 hsu 6 wetter | Wetter beobachten | Thermometer, Niederschlag, Wind, Wetterzeichen, Wetterbericht
2 hsu 6 brandschutz-2 | Vorsicht, Feuer! | Brandgefahren, Verhalten im Brandfall, Notruf 112, Feueralarm in der Schule
2 hsu 7 luft | Luft ist nicht nichts | Luft braucht Platz, bremst, bewegt; saubere Luft; Versuche
2 hsu 7 muell | Materialien und Müll | Eigenschaften, Müll trennen, vermeiden, Recycling
2 hsu 8 haustiere | Haustiere und Nutztiere | Bedürfnisse, Pflege, Nutztiere und Produkte, Katze (Grafik)
2 hsu 9 berufe | Berufe und Werkzeuge | Berufsfelder, Werkzeuge (Grafik werkzeug), sicher arbeiten
2 hsu 9 bauen-2 | Türme und Mauern | Standfestigkeit, Verbund, Grundfläche, bedeutende Bauwerke
2 hsu 10 mein-ort | Mein Ort: Pläne und Wege | Grundriss, Lagebegriffe, Ortsplan (Grafik), Verkehrszeichen für Fußgänger
2 hsu 10 frueher-heute | Früher und heute | Zeitleiste des eigenen Lebens, Schule früher, wahr oder erfunden (Sage)
2 musik 2 rhythmus-2 | Lange und kurze Töne | Rhythmusbausteine mit Balken, Puls, Bodypercussion, Echo
2 musik 6 karneval | Karneval der Tiere | Saint-Saëns, Tiere und Instrumente, Musik beschreibt
2 musik 9 lieder-2 | Strophe und Refrain | Volkslieder (gemeinfrei), Strophe/Refrain, hoch/tief, ein Blas- und ein Saiteninstrument
2 kunst 1 farbkreis-2 | Der Farbkreis | Grund- und Mischfarben, aufhellen/abdunkeln, Farbwirkung
2 kunst 5 kuenstler-2 | Klee, Miró, Kandinsky | Werke beschreiben, Formen, Linien, Fantasiefiguren (ohne geschützte Abbildungen)
2 wg 4 windlicht-2 | Ein Werkstück planen | Arbeitsschritte, Werkzeug, Material, Transparentpapier, Falten
2 wg 7 naehen-2 | Vorstich und Steppstich | Nadel, Faden, Stiche, Stoffarten, Kordel drehen
2 sport 5 puls-2 | Mein Herz in Bewegung | Puls, Atmung, Aufwärmen, Ausdauer, Entspannung, Trinken
2 sport 10 schwimmen-2 | Sicher im Wasser | Baderegeln, Seepferdchen, Selbst- und Fremdhilfe
2 religion 2 schoepfung-2 | Erntedank und Schöpfung | z=ke | Danken, Schöpfungserzählung, bewahren
2 religion 2 helfen-2 | Füreinander da sein | z=ket | Einsamkeit, Krankheit, Spenden, Freundschaft
2 religion 3 bibel-2 | Die Bibel erzählt | z=ke | Leben zur Zeit der Bibel, Noach, Regenbogen, Jesus als Jude
2 religion 4 advent-2 | Die Weihnachtsgeschichte | z=ke | Lukas und Matthäus (Hirten, Sterndeuter), Bräuche
2 religion 4 lichterfeste | Lichterfeste der Welt | z=t | Advent, Chanukka, Diwali, Luciafest
2 religion 6 josef | Josef und seine Brüder | z=ke | Erzählung, Neid, Versöhnung
2 religion 6 gefuehle-2 | Fair streiten | z=ket | Streitursachen, Kompromiss, Regeln, Gefühle
2 religion 7 kirche-2 | In der Kirche | z=ke | Kirchenraum, Taufe, Heilige, evangelisch und katholisch
2 religion 8 jesus-2 | Geschichten von Jesus | z=ke | Zachäus, Kindersegnung, Heilung, Gleichnis vom verlorenen Schaf
2 religion 8 glaube-2 | Woran Menschen glauben | z=t | Vorstellungen von Gott, Symbole, Feste im Leben, Trost
2 religion 9 religionen-2 | Kirche, Moschee, Synagoge | z=ket | Gotteshäuser, Feste, Symbole auf einfachem Niveau
3 deutsch 1 wortarten-3 | Nomen, Verben, Adjektive | wiederholen und sicher bestimmen, Artikelprobe, Großschreibung
3 deutsch 1 nachschlagen-3 | Im Wörterbuch nachschlagen | ABC bis zum 2.–4. Buchstaben, Grundform suchen
3 deutsch 2 doppelt-3 | Doppelte Konsonanten, ck und tz | kurzer Vokal, Verlängern, Ableiten, Grundwortschatz 3/4
3 deutsch 3 personalform-3 | Verben: Grundform und Personalform | Wortstamm, Endungen, Gegenwart, Stammvokalwechsel (ich laufe, du läufst)
3 deutsch 3 erzaehlen-3 | Spannend erzählen | Bilder- und Reizwortgeschichte: Einleitung, Hauptteil mit Höhepunkt, Schluss
3 deutsch 4 vergangenheit-3 | 1. Vergangenheit | Gegenwart ↔ 1. Vergangenheit, regelmäßig/unregelmäßig, Erzählzeit
3 deutsch 4 redezeichen-3 | Wörtliche Rede | Redebegleitsatz vorn/hinten, Doppelpunkt, Anführungszeichen, Wortfeld sagen
3 deutsch 5 steigern-3 | Adjektive steigern und vergleichen | Grundform, 1. und 2. Vergleichsstufe, so … wie / als
3 deutsch 5 dehnung-3 | Lange Vokale: ie, h, aa, ee, oo | Dehnungs-h, silbentrennendes h, doppelte Vokale, ie
3 deutsch 6 pronomen-3 | Pronomen | Personalpronomen, Wiederholungen vermeiden, Bezug erkennen
3 deutsch 6 beschreiben-3 | Tiere und Personen beschreiben | Steckbrief, treffende Adjektive, Reihenfolge
3 deutsch 7 satzglieder-3 | Satzglieder: Subjekt und Satzkern | Umstellprobe, Subjekt (Wer oder was?), Prädikat/Satzkern auch zweiteilig
3 deutsch 7 miteinander-reden | Gut gesagt! Zuhören und vortragen | Hörtexte mit Schlüsselinformationen, Meinung mit Grund, Vortrag mit Stichwortzettel, Körpersprache, Rückmeldung nach Kriterien, Gesprächston je nach Gegenüber
3 deutsch 8 wortbausteine-3 | Wortfamilien und Wortbausteine | Vorsilben, Nachsilben -ung -heit -keit -ig -lich, Stammvokalwechsel
3 deutsch 8 zukunft-3 | Zeitformen: Zukunft | werden + Grundform, drei Zeitstufen unterscheiden
3 deutsch 9 s-laute-3 | s, ss oder ß? | langer Vokal/Zwielaut + ß, kurzer Vokal + ss, stimmhaftes s, Verlängern
3 deutsch 9 sachtexte-3 | Sachtexte lesen und verstehen | Schlüsselwörter, Überschriften, Tabelle, Fragen, eigene Kurztexte
3 deutsch 10 ergaenzungen-3 | Satzergänzungen, Ort und Zeit | Satzergänzung 3./4. Fall als Frage (Wem? Wen oder was?), Orts- und Zeitangabe
3 deutsch 10 maerchen-3 | Märchen, Fabeln, Gedichte | Merkmale, gemeinfreie Texte (Grimm, Äsop, Goethe, Morgenstern), Reimformen
3 mathe 1 wdh-100 | Fit bis 100 | plus/minus bis 100, Rechenwege, Zahlenmauern, Kernaufgaben
3 mathe 2 einmaleins-3 | Das ganze Einmaleins | alle Reihen, ableiten, Tempo, Umkehraufgaben, Platzhalter
3 mathe 3 teilen-3 | Teilen mit und ohne Rest | Rest, Probe, Teiler und Vielfache, Sachaufgaben
3 mathe 4 zahlen-1000 | Zahlen bis 1000 | H, Z, E, Zahlenstrahl, ordnen, Nachbarzahlen, bündeln, runden
3 mathe 4 symmetrie-3 | Symmetrie und Muster | achsensymmetrisch, Spiegelachsen, Parkettierung, vergrößern/verkleinern im Gitter
3 mathe 5 halbschriftlich-3 | Plus und minus bis 1000 | halbschriftlich, Rechenstrich, Überschlag, Rechenvorteile
3 mathe 6 laengen-3 | Längen: mm, cm, m, km | umwandeln, messen, Kommaschreibweise m/cm, Sachaufgaben
3 mathe 6 geld-3 | Geld mit Komma | €/ct, Kommaschreibweise, addieren, Rückgeld, Überschlag
3 mathe 7 plus-schriftlich-3 | Schriftlich addieren | Übertrag, mehrere Summanden, Überschlag, Fehler finden
3 mathe 7 sach-3 | Sachaufgaben knacken | wichtige Angaben, Skizze/Tabelle, mehrere Schritte, Antwortsatz
3 mathe 8 malgeteilt-3 | Mal und geteilt mit großen Zahlen | ·10, ·100, 4·30, 6·14 halbschriftlich, 84:4
3 mathe 9 minus-schriftlich-3 | Schriftlich subtrahieren | Abziehverfahren mit Entbündeln, auch über die Null, Probe
3 mathe 9 gewichte-3 | Gewichte: g und kg | schätzen, wiegen, umrechnen, Stützpunkte, Sachaufgaben
3 mathe 10 zeit-3 | Zeitspannen und Fahrpläne | h, min, s, Anfang–Dauer–Ende, Viertelstunde, Fahrplan
3 mathe 10 koerper-3 | Körper, Netze, rechter Winkel | Kanten, Ecken, Flächen, Würfelnetze, rechter Winkel, Würfelbauten
3 mathe 10 daten-3 | Diagramme und Zufall | Säulen-/Balkendiagramm, Tabelle, Gewinnchancen, Kombinatorik Baumdiagramm
3 hsu 1 klassensprecher | Demokratie in der Klasse | Klassensprecherwahl, Mehrheit, Regeln, Rechte und Pflichten
3 hsu 1 baeume | Bäume im Wald | Laub- und Nadelbäume, Blätter und Früchte (Grafik blaetter), Teile des Baumes, Laubabwurf
3 hsu 2 waldstockwerke | Die Stockwerke des Waldes | fünf Schichten, Pflanzen und Tiere, Bedeutung des Waldes
3 hsu 3 waldtiere | Waldtiere und Nahrungsnetz | Reh, Fuchs, Specht, Eichhörnchen, Nahrungskette/-netz, Verhalten im Wald, Naturschutz, Pilz
3 hsu 4 auge | Das Auge | Schutzeinrichtungen außen, Aufbau innen, Sehvorgang, Pupillenreaktion, Kurz-/Weitsichtigkeit und Brille einfach, Schutz, Blindheit und Brailleschrift. SCHWERPUNKT: besonders umfangreich und sorgfältig (mind. 9 Karten, 40 Üben, 24 Probe)
3 hsu 5 ohr | Das Ohr | zusatz | Aufbau, Hörvorgang, Schall, Lärmschutz, Richtungshören
3 hsu 5 feuer | Feuer und Verbrennung | Verbrennungsdreieck, Kerze, Löschen, Brandschutz, Feuerwehr, Notruf
3 hsu 6 strom | Der elektrische Strom | Stromkreis, Schaltzeichen (Beschreibung), Leiter/Nichtleiter, Gefahren, Wirkungen
3 hsu 7 werbung | Medien und Werbung | Medienarten, Werbetricks, wahr/bearbeitet, sicher im Internet, bewusst einkaufen
3 hsu 8 karte-3 | Himmelsrichtungen und Karten | Windrose, Kompass, Kartenzeichen, Legende, Planquadrate, Sonnenstand
3 hsu 8 fahrrad-3 | Sicher auf dem Fahrrad | verkehrssicheres Fahrrad (Grafik), Helm, Verkehrszeichen, rechts vor links
3 hsu 9 erste-hilfe | Erste Hilfe | Notruf 5 W, Wunden, Kühlen, stabile Seitenlage, Verhalten
3 hsu 9 marienkaefer | Tiere entwickeln sich | Marienkäfer (Ei–Larve–Puppe–Käfer), Frosch, Wolf und Hund, artgerechte Haltung
3 hsu 10 bruecken-3 | Brücken bauen | Balken-, Bogen-, Fachwerk-, Hängebrücke, Stabilität, Versuche mit Papier
3 hsu 10 geschichte-3 | Spuren der Vergangenheit | Zeitleiste, Jahrzehnt/Jahrhundert, Quellen, Museum, Alltagsgegenstand im Wandel
3 englisch 1 hello | Hello! | greetings, name, How are you?, goodbye, please, thank you
3 englisch 2 colours-numbers | Colours and numbers | Farben, Zahlen 1–20, How many?
3 englisch 3 school | At school | school things, classroom phrases, Have you got …?
3 englisch 4 christmas | Merry Christmas | winter/Christmas words, customs in the UK, wishes
3 englisch 5 family | My family | family members, This is my …, He is/She is
3 englisch 6 body | My body and feelings | body parts, happy/sad/tired, touch your …
3 englisch 7 food | Food and drinks | I like / I don’t like, breakfast, Can I have …?
3 englisch 8 animals | Pets and farm animals | animals, can/can’t, big/small
3 englisch 9 weather | Weather and clothes | It’s raining, clothes, seasons, days of the week
3 englisch 10 hobbies | Hobbies and holidays | I can …, I like playing …, summer words
3 musik 2 noten-3 | Notenwerte und Takt | ganze, halbe, Viertel-, Achtelnote, Pausen, 3/4 und 4/4, Rhythmus hören
3 musik 5 orchester-3 | Instrumente und ihre Familien | Streich-, Blas-, Schlag-, Tasteninstrumente, Orchester, Klang hören
3 musik 8 komponisten-3 | Haydn, Mozart, Beethoven | Leben, Werke, Nationalhymne, Europahymne, gemeinfreie Melodien als ton
3 kunst 1 kontraste-3 | Farben, die sich vertragen und streiten | Farbkreis, warm/kalt, hell/dunkel, komplementär
3 kunst 5 raum-3 | Nah und fern im Bild | Vorder-, Mittel-, Hintergrund, Größe, Überschneidung, Fotografie-Begriffe
3 kunst 8 meister-3 | Große Künstler | Dürer, Leonardo, van Gogh, Monet; Techniken Ölmalerei, Zeichnung, Skulptur
3 wg 3 holz-3 | Arbeiten mit Holz | messen, anreißen, sägen, feilen, schleifen; Holzarten; Sicherheit
3 wg 7 wolle-3 | Vom Schaf zum Pullover | Rohstoff, spinnen, weben, häkeln/stricken, Naturfasern
3 sport 6 fit-3 | Fit und gesund | Puls messen, Ausdauer, PECH-Regel, Notruf, Fairplay
3 sport 10 schwimmen-3 | Schwimmen wie ein Fisch | Baderegeln, Schwimmabzeichen, Rettungskette, Schwimmarten
3 religion 1 goldene-regel | Die Goldene Regel | z=ket | Rücksicht, Gerechtigkeit, Vorurteile, Wiedergutmachung
3 religion 2 mose | Mose und die Zehn Gebote | z=ke | Auszug aus Ägypten, Gebote heute
3 religion 2 verantwortung-3 | Verantwortung übernehmen | z=t | Folgen des Handelns, Ausdauer, Mut
3 religion 3 gott-3 | Wer ist Gott? | z=ke | Gottesbilder, Abraham, Jakob, Mose, Elija, dreieiniger Gott
3 religion 4 advent-3 | Propheten, Advent, Weihnachten | z=ke | Hoffnung, Weihnachtsevangelien vergleichen, Bräuche
3 religion 4 engagement-3 | Menschen, die helfen | z=t | Mutter Teresa, Engagement im Ort
3 religion 5 judentum | Das Judentum | z=ket | Synagoge, Tora, Sabbat, Feste, Jesus war Jude
3 religion 6 versoehnung-3 | Schuld und Vergebung | z=ke | Gewissen, barmherziger Vater, Beichte, Buß- und Bettag
3 religion 6 gefuehle-3 | Mit Gefühlen umgehen | z=t | Gefühle benennen, Körper, Stopp-Plan, Grenzen, Erfolg
3 religion 7 ostern-3 | Passion und Ostern | z=ke | Karwoche, Osterfest, Osterkerze, Emmaus
3 religion 8 kommunion | Erstkommunion und Eucharistie | z=k | Abendmahl, Messe, Kirchenraum (Grafik kirche)
3 religion 8 bibel-3 | Die Bibel, ein Buch voller Bücher | z=ke | Altes/Neues Testament, Entstehung, Gleichnisse, Martin Luther übersetzt
3 religion 8 streit-3 | Streit gerecht lösen | z=t | Neid, Missverständnis, Abstimmen, Kompromiss
3 religion 9 gleichnisse-3 | Das Reich Gottes | z=ke | Senfkorn, Schatz, Festmahl, Samariter, Doppelgebot
4 deutsch 1 wortarten-4 | Alle Wortarten im Griff | Nomen, Verb, Adjektiv, Artikel, Pronomen, Bindewort, sonstige Wörter; Nominalisierung als Zusatz
4 deutsch 1 strategien-4 | Richtig schreiben mit Strategie | Verlängern, Ableiten, Zerlegen, Merkwörter, Fehlertext verbessern
4 deutsch 2 zeitformen-4 | Alle Zeitformen | Gegenwart, 1. und 2. Vergangenheit, Zukunft; haben/sein
4 deutsch 2 erzaehlen-4 | Erlebnisse und Fantasie erzählen | Höhepunkt ausbauen, Gefühle, wörtliche Rede, Überarbeiten
4 deutsch 3 satzglieder-4 | Satzglieder sicher bestimmen | Subjekt, Prädikat, Satzergänzungen, Orts- und Zeitangabe
4 deutsch 3 lesen-4 | Texte genau verstehen | zwischen den Zeilen lesen, Sachtext mit Tabelle/Diagramm
4 deutsch 4 faelle-4 | Die vier Fälle | Wer?, Wessen?, Wem?, Wen oder was?; Artikel verändern sich
4 deutsch 4 bericht-4 | Berichten | W-Fragen, sachlich, 1. Vergangenheit, Reihenfolge
4 deutsch 5 rede-4 | Wörtliche Rede mit allen Zeichen | Begleitsatz vorn und hinten; eingeschobener Begleitsatz als Zusatz
4 deutsch 5 wortfelder-4 | Wortfelder und treffende Wörter | gehen, sagen, sehen; Redewendungen
4 deutsch 6 begruenden-4 | Meinung sagen und begründen | Standpunkt, Gründe, Beispiele, Brief an die Schulleitung
4 deutsch 6 dass-4 | Sätze mit dass, weil und wenn | Komma, Verb am Satzende; das oder dass (Ersatzprobe) als Zusatz
4 deutsch 7 konjunktionen-4 | Sätze verbinden | und, oder, aber, weil, denn, obwohl; Komma
4 deutsch 7 anleitung-4 | Anleitungen und Vorgänge beschreiben | Rezept, Spielanleitung, Reihenfolge, Fachwörter
4 deutsch 8 merkwoerter-4 | Merkwörter und Fremdwörter | V/v, ks-Laut, y, Fremdwörter, Trennung; th, -tion, -ieren als Zusatz
4 deutsch 8 wdh-uebertritt | Deutsch-Training: alles gemischt | Wortarten, Satzglieder, Zeiten, Fälle, Rechtschreibung gemischt
4 deutsch 9 gedichte-4 | Gedichte und Balladen | Reimschemata, Strophe, Vers, sprachliche Bilder, gemeinfreie Gedichte
4 deutsch 9 buch-4 | Bücher und Medien vorstellen | Buchvorstellung, Plakat, Zuhören, Theater, Dialekt und Standardsprache
4 deutsch 10 fit-5 | Fit für die 5. Klasse | Rückblick Kl. 1–4 mit Leseabenteuer
4 mathe 1 wdh-1000 | Fit bis 1000 | schriftlich plus/minus, Einmaleins, halbschriftlich
4 mathe 1 million | Zahlen bis 1 Million | Stellenwerte, lesen/schreiben, ordnen, Zahlenstrahl, Nachbarn
4 mathe 2 runden-4 | Runden, Überschlag, Diagramme | Rundungsregel, sinnvoll runden, Schaubilder
4 mathe 3 plusminus-4 | Große Zahlen schriftlich addieren und subtrahieren | Abziehverfahren, mehrere Summanden, Klecksaufgaben
4 mathe 4 mal-einstellig-4 | Schriftlich malnehmen | einstelliger Multiplikator, Überschlag
4 mathe 5 mal-zweistellig-4 | Malnehmen mit zweistelligen Zahlen | auch mit Null, Kommabeträge bei Geld
4 mathe 6 division-4 | Schriftlich teilen | durch 2–10, Probe, Überschlag
4 mathe 7 rest-4 | Teilen mit Rest und Teilbarkeit | Rest deuten, Teiler, Vielfache, Teilbarkeitsregeln 2, 5, 10
4 mathe 7 groessen-4 | Gewichte und Liter | g, kg, t; ml, l; ½, ¼, ¾; umwandeln
4 mathe 8 massstab-4 | Maßstab und Pläne | verkleinern, vergrößern, Karte 1:100, 1:1000 bis 1:100 000 einfach
4 mathe 8 zirkel-4 | Kreis, Zirkel, Geodreieck | Mittelpunkt, Radius, Durchmesser, senkrecht, parallel, rechter Winkel
4 mathe 9 rauminhalt-4 | Netze und Rauminhalt | Würfel-/Quadernetze, Einheitswürfel, Umfang und Fläche durch Auslegen
4 mathe 9 sach-4 | Knifflige Sachaufgaben | mehrschrittig, rückwärts rechnen, Tabellen, je mehr – desto mehr
4 mathe 10 zufall-4 | Zufall und Kombinieren | Glücksrad, Würfel, Chancen, Baumdiagramm
4 mathe 10 fit-5 | Mathe-Rückblick | alles aus Kl. 4 gemischt, Knobelaufgaben
4 hsu 1 gemeinde | Unsere Gemeinde | Bürgermeister, Gemeinde-/Stadtrat, Aufgaben, Wahlen, Steuern einfach
4 hsu 2 kinderrechte | Kinderrechte | UN-Kinderrechtskonvention, Bildung, Spiel, Schutz, Mitbestimmung
4 hsu 3 karten-4 | Karten: Höhen und Maßstab | Höhenlinien (Grafik), Höhenschichten, Maßstab, Kartenarten
4 hsu 3 bayern | Bayern | Regierungsbezirke, Hauptstädte, Flüsse, Gebirge, Staatssymbole, Nachbarn
4 hsu 4 deutschland-europa | Deutschland und Europa | Bundesländer, Berlin, Nachbarländer, EU, Kontinente
4 hsu 5 erfindungen | Erfindungen und Maschinen | Hebel, Zahnrad, Fliehkraft, Werkzeug zur Maschine, Handwerk/Massenproduktion
4 hsu 5 energie | Energie gewinnen und sparen | Wind, Sonne, Wasser, Kohle, Biogas; Vor-/Nachteile; Strom sparen
4 hsu 6 geschichte-4 | Geschichte entdecken | Quellenarten, Zeitleiste, Römer und Mittelalter in Bayern, Sage und Wirklichkeit
4 hsu 6 stark | Stark und achtsam | Gefühle erkennen, Körperbilder in Werbung und Netz, gute und schlechte Geheimnisse, eigene Grenzen, Nein sagen, Hilfe holen. Nur Schutz und Stärkung, ohne Sexualkunde, ohne Schilderung von Übergriffen
4 hsu 7 wasserkreislauf | Wasser: Zustände und Kreislauf | fest/flüssig/gasförmig, Lösen, Auftrieb, Kreislauf (Grafiken)
4 hsu 7 trinkwasser | Trinkwasser und Kläranlage | Weg des Wassers, Reinigung, Wasser sparen
4 hsu 8 teich | Lebensraum Teich | Pflanzenzonen, Tiere, Frosch, Nahrungsnetz, Gewässerschutz
4 hsu 8 radpruefung | Die Fahrradprüfung | Vorfahrt, Verkehrszeichen, Linksabbiegen, toter Winkel, verkehrssicheres Rad
4 hsu 9 erwachsen | Mein Körper verändert sich | eltern | Pubertät sachlich und kindgerecht, Entwicklung vor der Geburt in groben Schritten, Grenzen setzen, Hilfe holen. Ohne Abbildungen von Geschlechtsteilen, ohne Details zum Geschlechtsverkehr, wertschätzend
4 hsu 9 konsum | Woher kommen unsere Sachen? | T-Shirt, regional/saisonal, Verpackung, fairer Handel, Massenproduktion
4 hsu 10 welt | Kinder dieser Welt | Kontinente, Ozeane, Leben anderswo, Klima und Landschaften
4 englisch 1 me-4 | All about me | introduce yourself, age, from, birthday, months
4 englisch 2 house | My home | rooms, furniture, There is/are, in/on/under
4 englisch 3 daily | My day | daily routine, time, o’clock, half past
4 englisch 4 winter-4 | Winter and Christmas | letters, customs, snow, presents
4 englisch 5 town | In town | places, directions, shop
4 englisch 6 shopping | Going shopping | numbers to 100, How much is it?, pounds, clothes
4 englisch 7 zoo | At the zoo | wild animals, describing, Who am I?
4 englisch 8 britain | Great Britain | London sights, UK countries, tea, school uniform
4 englisch 9 story | Story time | short own stories, understanding questions, past words passiv
4 englisch 10 travel | Travel and summer | countries, transport, holiday plans, review
4 musik 2 rondo-4 | Kanon und Rondo | Formen erkennen, Wiederholungszeichen, Takt, mehrstimmig
4 musik 5 programm-4 | Musik, die Geschichten erzählt | Programmmusik (Vivaldi, Grieg, Smetana, Mussorgski), Musiktheater
4 musik 8 hymnen-4 | Hymnen und Musik der Welt | Bayern-, National-, Europahymne, Volksmusik, Musik in Werbung/Film, Notennamen als Zusatz
4 kunst 1 moderne-4 | Moderne Kunst entdecken | Expressionismus, Kubismus, abstrakt; Blauer Reiter in Bayern
4 kunst 5 architektur-4 | Häuser, Türme, Schlösser | Bauwerke, Zweck, Wirkung, Neuschwanstein, Hundertwasser (nur Text)
4 kunst 8 druck-4 | Drucken und Gestalten | Frottage, Hochdruck, Collage, Film- und Fotobegriffe
4 wg 3 draht-4 | Draht, Metall und Ton | biegen, Rundzange, Seitenschneider, Plattentechnik, Glasur
4 wg 7 haekeln-4 | Häkeln, Sticken, Nähen | Luftmasche, feste Masche, Kreuzstich, Zickzackstich, Naht
4 sport 6 ausdauer-4 | Training und Teamgeist | Ausdauer, Sprint, Regeln großer Ballspiele, helfen und sichern
4 sport 10 rettung-4 | Wasser, Eis und Rettung | Selbstrettung, Notruf, Eisregeln, Schwimmabzeichen Silber
4 religion 1 gerecht-4 | Gerechtigkeit und Frieden | z=ket | Kinder in Not, Frieden stiften, Vorbilder
4 religion 2 paulus | Paulus und die ersten Christen | z=ke | Paulus, Ausbreitung, Pfingsten
4 religion 2 lebensfragen-4 | Große Fragen des Lebens | z=ket | Anfang der Welt, Vergänglichkeit, Trost
4 religion 3 vaterunser-4 | Vaterunser und Psalm 23 | z=ke | Beten, Klage und Dank, Fürbitte, Kirchenraum
4 religion 4 licht-4 | Weihnachten weltweit | z=ket | Bräuche in Europa und der Welt, Friedenslicht
4 religion 5 islam | Der Islam | z=ket | Moschee, Koran, fünf Säulen, Feste
4 religion 6 petrus-4 | Petrus und Jesus | z=ke | Berufung, Sturm, Messias, Verleugnung, Kreuz, Neuanfang
4 religion 6 kultur-4 | Schön und wertvoll | z=t | Kultur, Kunst, Bauwerke, Geschmack und Begründung
4 religion 7 luther | Evangelisch und katholisch | z=ke | Martin Luther, Reformation, Gemeinsames und Unterschiede, Ökumene
4 religion 7 medien-4 | Wahrheit und Medien | z=t | Privatsphäre, eigenes Bild, Vorurteile
4 religion 8 umwelt-4 | Eine Erde für alle | z=ket | Lebensgrundlagen, Weg eines T-Shirts, fairer Handel, nachhaltig leben
4 religion 9 abschied-4 | Abschied und Neubeginn | z=ket | Trauer und Trost, Übergang an die neue Schule, Segen/gute Wünsche
`;
export const FAECHER = {
  deutsch: { name: 'Deutsch', bild: 'open-book', farbe: '#e8483f', hell: '#ffe1dc' },
  mathe: { name: 'Mathe', bild: 'input-numbers', farbe: '#2f6fd0', hell: '#dbe8ff' },
  hsu: { name: 'HSU', bild: 'magnifying-glass-tilted-left', farbe: '#2f9a57', hell: '#d9f3dd' },
  englisch: { name: 'Englisch', bild: 'speech-balloon', farbe: '#8a4fbf', hell: '#eedfff' },
  musik: { name: 'Musik', bild: 'musical-notes', farbe: '#d6458c', hell: '#ffdcec' },
  kunst: { name: 'Kunst', bild: 'artist-palette', farbe: '#e27a1b', hell: '#ffe7cc' },
  wg: { name: 'Werken und Gestalten', kurz: 'Werken', bild: 'scissors', farbe: '#a8663f', hell: '#f6e2d2' },
  religion: { name: 'Religion', bild: 'dove', farbe: '#1b8f9c', hell: '#d3f1f2' },
  sport: { name: 'Sport', bild: 'soccer-ball', farbe: '#4b8f1f', hell: '#e6f5cf' },
};
export const PLAN = roh.trim().split('\n').map((z, i) => {
  const t = z.split(' | ').map(x => x.trim()); const [k, fach, b, slug] = t[0].split(' ');
  const o = { id: `k${k}-${fach}-${slug}`, k: +k, fach, b: +b, titel: t[1], nr: i };
  let rest = t.slice(2);
  while (rest.length > 1) { const x = rest.shift(); if (x.startsWith('z=')) o.z = x.slice(2); else if (x === 'eltern') o.eltern = true; else if (x === 'zusatz') o.zusatz = true; }
  o.umfang = rest[0]; return o;
});
export const KERN = ['deutsch', 'mathe', 'hsu'];
