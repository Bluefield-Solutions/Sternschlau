// Mathematik Klasse 2 (alle Kapitel in der Reihenfolge des Lehrgangs)
import { mit } from './_mehr.js';
import mehr from './_mehr-k2-mathe.js';
import { teilA } from './_k2-mathe-a.js';
import { teilB } from './_k2-mathe-b.js';
import { teilC } from './_k2-mathe-c.js';
import { teilD } from './_k2-mathe-d.js';

export default mit([...teilA, ...teilB, ...teilC, ...teilD], mehr);
