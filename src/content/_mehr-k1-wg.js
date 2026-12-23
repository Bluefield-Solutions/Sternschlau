// Ergänzungen zu k1-wg.js: Kapitel-ID → { ueben: […], probe: […] }, wird hinten angehängt.
export default {
  'k1-wg-papier-1': {
    ueben: [
      { s: 1, t: 'hinstellen', f: 'Räum das Regal ein! Schere oben links, Bleistift oben rechts, Lineal unten links.', ort: 'regal', stell: [['scissors', 'oben links'], ['pencil', 'oben rechts'], ['straight-ruler', 'unten links']], tipp: 'Zeig erst mit dem Finger nach links und nach rechts.', e: 'Alles hat seinen Platz. So findest du dein Werkzeug sofort wieder.' },
      { s: 1, t: 'ausmalen', f: 'Aus Papier? Male gelb. Aus Metall? Male grau.', felder: [[':rolled-up-newspaper:', 'Papier'], [':envelope:', 'Papier'], [':package:', 'Papier'], [':key:', 'Metall'], [':bell:', 'Metall'], [':paperclip:', 'Metall']], legende: { Papier: 'gelb', Metall: 'grau' }, tipp: 'Metall ist hart und fühlt sich kalt an. Papier kannst du reißen.', e: 'Zeitung, Brief und Schachtel sind aus Papier oder Karton. Schlüssel, Glocke und Büroklammer sind aus Metall.' },
      { s: 1, t: 'ordnen', f: 'So faltest du genau. Ordne die Schritte!', reihe: ['Papier hinlegen', 'Ecke auf Ecke legen', 'Knick glatt streichen'], tipp: 'Der Knick kommt ganz am Schluss.', e: 'Hinlegen, Ecke auf Ecke, glatt streichen. So wird der Knick schön gerade.' },
      { s: 2, t: 'zeichnen', f: 'Male einen Faltstern! Was du malst, erscheint auf allen Seiten.', spiegel: 8, tipp: 'Fang in der Mitte an und male kleine Zacken nach außen.', e: 'Genau so entsteht ein Faltschnitt: Ein Schnitt wird beim Aufklappen zu vielen.' },
      { s: 3, t: 'zeichnen', f: 'Das Blatt ist in der Mitte gefaltet. Male einen halben Schmetterling!', spiegel: 2, tipp: 'Male nur einen Flügel. Der andere kommt von selbst.', e: 'Beide Hälften sind gleich. So ist es auch, wenn du am Knick ausschneidest und aufklappst.' },
      { s: 3, t: 'paare', f: 'Oje! Was hilft? Verbinde.', paare: [['Das Papier ist wellig.', 'weniger Kleber nehmen'], ['Der Stern ist schief.', 'vorher aufmalen'], ['Der Knick ist krumm.', 'Ecke auf Ecke legen']], tipp: 'Was macht das Papier nass?', e: 'Zu viel Kleber macht nass. Aufmalen hilft beim Schneiden, Ecke auf Ecke beim Falten.' },
      { s: 2, t: 'einstellen', f: 'Der Papierstreifen soll von der 0 bis zur 5 reichen. Stell ein!', geraet: 'lineal', bis: 10, schritt: 1, ziel: 5, tipp: 'Such am Lineal die Zahl 5. Der rote Streifen muss genau dort aufhören.', e: 'Beim Messen fängst du immer bei der 0 an.' },
      { s: 3, t: 'ordnen', f: 'Ein Muster in Silberfolie! Ordne.', reihe: ['Zeitung unterlegen', 'Folie darauflegen', 'Punkte eindrücken', 'umdrehen und fühlen'], tipp: 'Die weiche Zeitung liegt ganz unten.', e: 'Die Zeitung gibt nach. Darum steht das Muster auf der anderen Seite heraus.' },
    ],
  },
  'k1-wg-weben-1': {
    ueben: [
      { s: 1, t: 'ausmalen', f: 'Der Teppich hat drei Streifen: oben rot, Mitte gelb, unten blau.', szene: 'streifen', auftrag: { oben: 'rot', Mitte: 'gelb', unten: 'blau' }, tipp: 'Fang oben an.', e: 'Rot, gelb, blau. Beim Weben wechselst du für jeden Streifen den Schussfaden.' },
      { s: 1, t: 'klatschen', f: 'Klatsche das Wort: Webrahmen!', silben: 'Web-rah-men', tipp: 'Sprich ganz langsam. Bei jedem Stück klatschst du einmal.', e: 'Web-rah-men: drei Silben. Im Webrahmen sind die Kettfäden gespannt.' },
      { s: 1, t: 'bewegen', f: 'Web mit deinem Arm in der Luft: drüber, drunter, drüber, drunter!', dauer: 20, tipp: 'Beweg die Hand wie eine Welle: hoch und runter, immer ein Stück weiter.', e: 'Dein Arm war der Schussfaden. Er wandert drüber und drunter.' },
      { s: 1, t: 'ordnen', f: 'Vom Schaf zum Schal. Ordne die Bilder!', reihe: [':ewe: Schaf', ':yarn: Wolle', ':scarf: Schal'], tipp: 'Wo wächst die Wolle?', e: 'Vom Schaf kommt die Wolle. Aus der Wolle wird der Schal.' },
      { s: 2, t: 'zeichnen', f: 'Denk dir ein Webmuster aus! Male bunte Streifen.', tipp: 'Welche zwei Farben gefallen dir nebeneinander?', e: 'Das ist dein Entwurf. So planen auch Weberinnen und Weber ihre Teppiche.' },
      { s: 3, t: 'suchgitter', f: 'Such vier Dinge aus vielen Fäden!', woerter: ['ZOPF', 'BAND', 'GARN', 'SEIL'], tipp: 'Schau von links nach rechts und von oben nach unten.', e: 'Zopf, Band, Garn und Seil: Viele dünne Fäden zusammen werden stark.' },
      { s: 3, t: 'ordnen', f: 'So flichtst du einen Zopf. Fang rechts an. Ordne!', reihe: ['drei Stränge hinlegen', 'den rechten über die Mitte legen', 'den linken über die Mitte legen', 'unten zubinden'], tipp: 'Erst kommt rechts, dann links. Was machst du ganz zum Schluss?', e: 'Rechts, links, rechts, links. Am Ende bindest du den Zopf zu. Sonst geht er wieder auf.' },
    ],
  },
};
