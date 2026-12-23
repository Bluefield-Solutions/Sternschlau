// Sachbilder Gruppe C: Ergänzungen zu Auge, Tieren, Karten und Radfahrprüfung (Teilelisten: spec/grafiken.json)
import auge from './extra-auge.js';
import sehen from './extra-sehen.js';
import kaefer from './extra-kaefer.js';
import karte from './extra-karte.js';
import verkehr from './extra-verkehr.js';

const alle = { ...auge, ...sehen, ...kaefer, ...karte, ...verkehr };
export default alle;
