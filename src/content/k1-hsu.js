// HSU Klasse 1 – 13 Kapitel, aufgeteilt auf drei Dateien
import { mit } from './_mehr.js';
import mehr from './_mehr-k1-hsu.js'; import knobel from './_knobel-k1.js';
import a from './_hsu1a.js';
import b from './_hsu1b.js';
import c from './_hsu1c.js';

export default mit(mit([...a, ...b, ...c], mehr), knobel);
