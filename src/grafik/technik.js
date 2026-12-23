// Sachbilder Gruppe B: Technik, Wasser, Raum, Verkehr, Musik, Kunst (Teilelisten: spec/grafiken.json)
import kreise from './technik-kreise.js';
import tafeln from './technik-tafeln.js';
import geraete from './technik-geraete.js';
import verkehr from './technik-verkehr.js';
import wasser from './technik-wasser.js';
import plan from './technik-plan.js';
import karten from './technik-karten.js';
import musik from './technik-musik.js';
import religion from './technik-religion.js';
import hsu2 from './technik-hsu2.js';

const alle = { ...kreise, ...tafeln, ...geraete, ...verkehr, ...wasser, ...plan, ...karten, ...musik, ...religion, ...hsu2 };
export default alle;
