# Lizenzen

## Karten und Bildbeigaben der Sachbilder Gruppe B (src/grafik/technik*.js)

| Verwendung | Quelle | Lizenz / Bedingung |
|---|---|---|
| Bayern: 7 Regierungsbezirke und Umriss (`bayern`, `bayern-staedte`, `bayern-fluesse`) | © GeoBasis-DE / BKG (2021), Verwaltungsgebiete 1:250 000 (VG250), Stand 01.01.2021, bezogen über das npm-Paket `german-administrative-areas`; Grenzen vereinfacht | Datenlizenz Deutschland, Namensnennung, Version 2.0 (www.govdata.de/dl-de/by-2-0): auch gewerblich erlaubt, Quelle und Veränderung müssen genannt werden |
| Deutschland: 16 Bundesländer (`deutschland`) | Natural Earth 1:10m, `ne_10m_admin_1_states_provinces` (github.com/nvkelso/natural-earth-vector) | gemeinfrei |
| Nachbarländer (`nachbarn`) | Natural Earth 1:10m, `ne_10m_admin_0_countries` | gemeinfrei |
| Flüsse Donau, Inn, Main, Isar, Naab, Salzach, Regnitz; Seen | Natural Earth 1:10m, `ne_10m_rivers_lake_centerlines`, `ne_10m_rivers_europe`, `ne_10m_lakes`, `ne_10m_lakes_europe` | gemeinfrei |
| Flüsse Lech, Iller, Altmühl | eigene Stützpunkte entlang realer Orte (in `tools/karten.mjs`) | eigenes Werk |
| Kleine Beigaben (Lebensmittel, Monatszeichen, Sonne, Schneeflocke) in `src/grafik/technik-emoji.js` | Fluent Emoji Flat, © Microsoft Corporation (github.com/microsoft/fluentui-emoji), bezogen über `@iconify-json/fluent-emoji-flat` | MIT; der Urheberhinweis muss mitgeliefert werden |
| Verkehrszeichen | nach StVO, Anlagen 1–3, selbst nachgezeichnet | amtliche Werke |
| Alle übrigen Zeichnungen | für dieses Projekt als SVG gezeichnet | eigenes Werk |

Karten neu erzeugen: `node tools/karten.mjs tmp/geo-download <Ordner node_modules mit topojson-server, topojson-simplify, topojson-client>` schreibt `src/grafik/technik-geo.js`.

## Weitere Bestandteile der App

| Verwendung | Quelle | Lizenz / Bedingung |
|---|---|---|
| Bilder in Aufgaben und Oberfläche | Fluent Emoji (3D), © Microsoft Corporation (github.com/microsoft/fluentui-emoji), bezogen über `@iconify-json/fluent-emoji` bzw. das Repository | MIT; Urheberhinweis mitliefern |
| Schriften Andika, Grandstander, Playwrite DE SAS, Playwrite DE Grund | bezogen über `@fontsource` | SIL Open Font License 1.1 |
| Programmbibliotheken preact, three.js; Bauwerkzeug esbuild | npm | MIT |
| Vorlesestimme | mit Qwen3-TTS erzeugt (`Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign` für die Stimmvorlage, `…-0.6B-Base` zum Einsprechen, huggingface.co); keine echte Person als Vorbild | Apache License 2.0 |
| Tonwiedergabe `opus-decoder` (enthält libopus) | npm | MIT; libopus BSD-3-Clause |
| Gegenhören beim Einsprechen (nicht in der App enthalten) | `Systran/faster-whisper-small` | MIT |

## Ergänzungen der Sachbilder (src/grafik/extra*.js)

| Verwendung | Quelle | Lizenz / Bedingung |
|---|---|---|
| Weltkarte mit sieben Kontinenten (`weltkarte`) | Natural Earth 1:10m, `ne_10m_admin_0_countries`, `ne_10m_admin_1_states_provinces` (nur zur Kontrolle der Lage von Westneuguinea), `ne_10m_lakes` | gemeinfrei |
| Grenze Europa/Asien (Ural-Hauptkamm, Fluss Ural, Kaspisches Meer; Kaukasus entlang der russischen Südgrenze), Trennung Afrika/Asien am Suezkanal | eigene Stützpunkte in `tools/weltkarte.mjs` | eigenes Werk |
| Übrige Bilder (`pupille`, `sehvorgang`, `taeuschung`, `marienkaefer`, `toterwinkel`, `linksabbiegen`) | für dieses Projekt als SVG gezeichnet | eigenes Werk |

Karte neu erzeugen: `node tools/weltkarte.mjs tmp/geo-download <Ordner node_modules mit topojson-server, topojson-simplify, topojson-client, polygon-clipping>` schreibt `src/grafik/extra-geo.js`.

## Musik und Klänge

| Verwendung | Quelle | Lizenz / Bedingung |
|---|---|---|
| Instrumente (Klavier, Harfe, Marimba, Vibraphon, Streicher, Holz- und Blechbläser, Orgel, Schlagwerk) | Versilian Community Sample Library (github.com/sgossner/VCSL) und VSCO 2 Community Edition (github.com/sgossner/VSCO-2-CE), Versilian Studios | CC0 1.0; keine Bedingung, Nennung freiwillig |
| Bedienklänge (Klick, Umblättern, Tropfen, Schalter) | Kenney Interface Sounds (kenney.nl), bezogen über github.com/calinou/kenney-interface-sounds | CC0 1.0; keine Bedingung, Nennung freiwillig |
| Wetter- und Tiergeräusche (Regen, Donner, Wind, Vogel, Biene, Klingel, Wasser, Uhr) | im Programm berechnet (`src/core/audio.js`) | eigenes Werk |
| Musikstücke der App und der Spiele (`src/core/stuecke.js`, Spieldateien) | eigene Kompositionen; im Winterstück „Jingle Bells“ (James Lord Pierpont, 1857), Volksliedmelodien | eigenes Werk bzw. gemeinfrei |

Klangpakete neu erzeugen: `python3 -I tools/klang/bank.py` schreibt `assets/ton/*.mp3` und `*.json` (braucht Kopien der drei Quellen).

## Name, App-Symbol und Startbilder

| Verwendung | Quelle | Lizenz / Bedingung |
|---|---|---|
| Stern mit Brille, Schweif, Funken (`assets/marke/`, `assets/bilder/marke-stern.webp`) | mit eigenem Skript gerendert (`tools/icon/`), ohne fremde Vorlagen oder Modelle | eigenes Werk |

## Lehrplan

| Verwendung | Quelle | Lizenz / Bedingung |
|---|---|---|
| Kompetenzerwartungen in `research/lehrplan.json` und `research/lehrplan-abgleich.md` | LehrplanPLUS Grundschule Bayern, Staatsinstitut für Schulqualität und Bildungsforschung (ISB), lehrplanplus.bayern.de | Lehrplantext des Freistaats Bayern, unverändert zitiert; die Zuordnung zu Kapiteln ist eigene Arbeit. Nutzungsbedingungen vor einer gewerblichen Verwendung prüfen |
