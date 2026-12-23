// Ergänzungen zu k1-sport.js: Kapitel-ID → { ueben: […], probe: […] }, wird hinten angehängt.
export default {
  'k1-sport-sport-1': {
    ueben: [
      { s: 1, t: 'ordnen', f: 'Das Stopp-Zeichen! Was passiert nacheinander?', reihe: [':raised-hand: Zeichen', ':person-standing: stehen bleiben', ':ear: zuhören'], tipp: 'Zuerst gibt die Lehrerin das Zeichen.', e: 'Zeichen, stehen bleiben, zuhören. So kann nichts passieren.' },
      { s: 1, t: 'ausmalen', f: 'Wer hüpft? Male grün. Wer kriecht? Male braun.', felder: [[':kangaroo:', 'hüpft'], [':frog:', 'hüpft'], [':rabbit:', 'hüpft'], [':snail:', 'kriecht'], [':snake:', 'kriecht'], [':worm:', 'kriecht']], legende: { hüpft: 'grün', kriecht: 'braun' }, tipp: 'Wer hüpft, hat starke Hinterbeine.', e: 'Känguru, Frosch und Hase hüpfen. Schnecke, Schlange und Wurm haben gar keine Beine. Sie kriechen.' },
      { s: 1, t: 'klatschen', f: 'Der Bär geht langsam. Trommle seine vier Schritte!', werte: '4 4 4 4', tempo: 60, tipp: 'Lass zwischen den Schlägen immer gleich viel Zeit.', e: 'Vier Schritte, alle gleich langsam. So geht ein Bär.' },
      { s: 1, t: 'hinstellen', f: 'Räum auf! Ball unter den Tisch, Schuhe unters Bett, Hemd auf den Stuhl.', ort: 'zimmer', stell: [['soccer-ball', 'unter dem Tisch'], ['running-shoe', 'unter dem Bett'], ['running-shirt', 'auf dem Stuhl']], tipp: 'Hör dir die Aufgabe noch einmal an. Stell nach jedem Satzteil ein Ding hin.', e: 'Aufgeräumt! Jetzt stolpert niemand, und du findest alles wieder.' },
      { s: 1, t: 'bewegen', f: 'Steh wie ein Flamingo auf einem Bein. Dann wechsle das Bein.', dauer: 20, tipp: 'Schau auf einen festen Punkt. Halte dich an der Wand fest, wenn du wackelst.', e: 'Dein Körper hält das Gleichgewicht. Das wird mit Üben immer leichter.' },
      { s: 2, t: 'klatschen', f: 'Erst zwei langsame Bärenschritte, dann vier schnelle Mäuseschritte. Trommle!', werte: '4 4 8 8 8 8', tempo: 76, tipp: 'Sprich mit: Bär, Bär, Mau-se-mau-se.', e: 'Langsam, langsam, dann viermal schnell. Du hörst den Unterschied!' },
    ],
  },
  'k1-sport-baden-1': {
    ueben: [
      { s: 1, t: 'ausmalen', f: 'Ein Badetag! Male den See blau, die Sonne gelb, das Boot rot.', szene: 'landschaft', auftrag: { See: 'blau', Sonne: 'gelb', Boot: 'rot' }, tipp: 'Das Boot schwimmt auf dem See.', e: 'Blauer See, gelbe Sonne, rotes Boot. Bei so viel Sonne brauchst du Sonnencreme!' },
      { s: 1, t: 'hinstellen', f: 'Ente in den Teich, Sonne an den Himmel, Rucksack unter den Baum!', ort: 'wiese', stell: [['duck', 'im Teich'], ['sun', 'am Himmel'], ['backpack', 'unter dem Baum']], tipp: 'Unter dem Baum ist Schatten. Oben im Bild ist der Himmel.', e: 'Der Rucksack steht im Schatten. Dort bleibt auch dein Trinken kühl.' },
      { s: 1, t: 'klatschen', f: 'Klatsche das Wort: Badehose!', silben: 'Ba-de-ho-se', tipp: 'Sprich langsam. Klatsche bei jedem Stück einmal.', e: 'Ba-de-ho-se: Das sind vier Silben.' },
      { s: 1, t: 'bewegen', f: 'Leg dich wie ein Seestern auf den Boden. Atme ganz ruhig.', dauer: 20, tipp: 'Arme und Beine weit auseinander. Werde ganz weich.', e: 'So liegst du auch auf dem Wasser. Es trägt dich!' },
      { s: 1, t: 'ordnen', f: 'Was machst du zuerst? Ordne die Bilder.', reihe: [':toilet:', ':shower:', ':person-swimming:'], tipp: 'Zuletzt darfst du ins Wasser.', e: 'Erst aufs Klo, dann duschen, dann baden.' },
      { s: 3, t: 'ordnen', f: 'Ein Kind ist in Not. Was passiert nacheinander?', reihe: ['Ich rufe laut: Hilfe!', 'Ein Erwachsener kommt.', 'Er wirft den Rettungsring.', 'Das Kind hält sich fest.'], tipp: 'Was kannst du selbst sofort tun?', e: 'Rufen und Erwachsene holen: So hilfst du richtig. Du springst nicht hinterher.' },
      { s: 3, t: 'suchgitter', f: 'Such vier Wörter vom Baden!', woerter: ['SEE', 'BAD', 'BOOT', 'NASS'], tipp: 'Such von links nach rechts. Such auch von oben nach unten.', e: 'See, Bad, Boot, nass. Du liest schon wie ein Profi!' },
      { s: 3, t: 'zeichnen', f: 'Male ein Schild für das Schwimmbad: Hier nicht rennen!', farben: ['rot', 'schwarz', 'blau', 'gelb'], tipp: 'Viele Verbots-Schilder haben einen roten Kreis und einen Strich.', e: 'Ein gutes Schild versteht jeder, auch ohne zu lesen. Am Becken ist es nass und rutschig.' },
    ],
  },
};
