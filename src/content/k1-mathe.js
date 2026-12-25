// Mathematik Klasse 1: 16 Kapitel, aufgeteilt in Hilfsdateien.
import { mit } from './_mehr.js';
import mehr from './_mehr-k1-mathe.js'; import knobel from './_knobel-k1.js';
import { teilA } from './_k1-mathe-a.js';
import { teilB } from './_k1-mathe-b.js';
import { teilC } from './_k1-mathe-c.js';
import { teilD } from './_k1-mathe-d.js';

export default mit(mit([...teilA, ...teilB, ...teilC, ...teilD], mehr), knobel);
