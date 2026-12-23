// Ruhige Kulisse hinter Lernkarten und Aufgaben: Hügel in der Farbe des Fachs, dazu Gegenstände am Rand, die leise schweben.
import { Bild } from './basis.jsx';
const DINGE = {
  deutsch: ['open-book', 'pencil', 'books', 'input-latin-letters', 'scroll', 'crayon'], mathe: ['abacus', 'triangular-ruler', 'input-numbers', 'game-die', 'straight-ruler', 'balance-scale'], hsu: ['magnifying-glass-tilted-left', 'globe-showing-europe-africa', 'fallen-leaf', 'compass', 'butterfly', 'seedling'],
  englisch: ['castle', 'teapot', 'crown', 'umbrella', 'teddy-bear', 'red-apple'], musik: ['musical-notes', 'drum', 'violin', 'trumpet', 'musical-score', 'bell'], kunst: ['artist-palette', 'paintbrush', 'framed-picture', 'rainbow', 'crayon', 'thread'], wg: ['scissors', 'yarn', 'thread', 'hammer', 'sewing-needle', 'paperclip'],
  sport: ['soccer-ball', 'running-shoe', 'basketball', 'trophy', 'kite', 'stopwatch'], religion: ['candle', 'dove', 'sparkling-heart', 'glowing-star', 'church', 'rainbow'],
};
const ORT = [[2.5, 14, 74, -10], [90.5, 12, 80, 8], [5, 41, 58, 8], [91, 40, 60, -9], [2, 64, 66, 6], [89, 66, 70, -6]];
export function Kulisse({ fach }) {
  const l = DINGE[fach] || DINGE.deutsch;
  return <div class="kulisse" aria-hidden="true"><svg class="ku-huegel" viewBox="0 0 1200 260" preserveAspectRatio="none"><path class="ku3" d="M0 118C150 40 300 78 460 104S760 30 930 74s200 52 270 26v156H0z" /><path class="ku2" d="M0 158c140-44 270-26 420 8s330-46 480-26 220 40 300 12v108H0z" /><path class="ku1" d="M0 206c200-34 420-14 610 2s380-32 590-6v58H0z" /></svg>
    <svg class="ku-wolke w1" viewBox="0 0 200 80"><path d="M30 70a24 24 0 0 1 4-47 34 34 0 0 1 62-8 28 28 0 0 1 46 12 22 22 0 0 1 22 43z" /></svg><svg class="ku-wolke w2" viewBox="0 0 200 80"><path d="M30 70a24 24 0 0 1 4-47 34 34 0 0 1 62-8 28 28 0 0 1 46 12 22 22 0 0 1 22 43z" /></svg>
    {l.map((n, i) => <span key={n} class="ku-ding" style={{ left: ORT[i][0] + '%', top: ORT[i][1] + '%', '--w': ORT[i][3] + 'deg', '--dl': -i * 1.7 + 's' }}><Bild n={n} g={ORT[i][2]} /></span>)}</div>;
}
