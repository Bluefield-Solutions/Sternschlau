// Bilder zum Ausmalen und Orte zum Hinstellen. Teile und Plätze heißen genau wie in core/machen.js.
import { FARBE } from '../core/machen.js';

const TI = '#2b2140', LEER = '#fbf4e4', HAUT = '#f3cda5';
const L = { stroke: TI, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
const kreis = (x, y, r, s = r) => `M${x - r} ${y}a${r} ${s} 0 1 0 ${2 * r} 0a${r} ${s} 0 1 0 ${-2 * r} 0z`;

/** Je Bild: Teile in Malreihenfolge [Name, Pfad] oder feste Zeichnung (JSX) */
const BILD = {
  schneemann: [
    ['Himmel', 'M2 2h396v236q-90-22-198-22T2 238z'], <path d="M2 238q90-22 198-22t198 22v60H2z" fill="#fff" {...L} />, <path d={kreis(200, 216, 62, 56)} fill="#fff" {...L} />, <path d={kreis(200, 135, 45, 41)} fill="#fff" {...L} />, <path d={kreis(200, 76, 33, 31)} fill="#fff" {...L} />,
    ['Hut', 'M174 50V10h52v40h16v10h-84V50z'], ['Schal', 'M166 98q34 18 68 0l5 15q-39 20-78 0zM216 112l16 42h-20l-12-38z'], ['Nase', 'M200 74l40 8-40 8z'],
    <g fill={TI}><circle cx="188" cy="68" r="4" /><circle cx="212" cy="68" r="4" /><circle cx="200" cy="146" r="4.500" /><circle cx="200" cy="200" r="5" /><circle cx="200" cy="226" r="5" /></g>, <path d="M244 134l50-20M156 134l-46-22M296 82v176" fill="none" {...L} stroke="#7a4d2b" stroke-width="6" />, ['Besen', 'M280 84q-10-34-8-62h48q2 28-8 62z'],
  ],
  haus: [
    ['Himmel', 'M2 2h396v256H2z'], ['Wiese', 'M2 238q200-26 396 0v60H2z'], ['Schornstein', 'M258 44h28v64h-28z'], ['Wand', 'M108 128h184v120H108z'], ['Dach', 'M82 134 200 40l118 94z'], ['Tür', 'M180 178h42v70h-42z'], ['Fenster', 'M122 152h40v38h-40zM240 152h40v38h-40z'],
    <path d="M142 152v38M122 171h40M260 152v38M240 171h40" fill="none" {...L} stroke-width="3" />, <circle cx="213" cy="215" r="3.500" fill={TI} />,
  ],
  kind: [
    <path d="M176 60q0 52 24 52t24-52z" fill={HAUT} {...L} />, <path d="M190 104h20v16h-20z" fill={HAUT} {...L} stroke-width="3" />, <g fill={TI}><circle cx="191" cy="74" r="3" /><circle cx="209" cy="74" r="3" /><path d="M192 90q8 7 16 0" fill="none" stroke={TI} stroke-width="3" stroke-linecap="round" /></g>,
    ['Mütze', `M168 62q0-42 32-42t32 42z${kreis(200, 16, 9)}`], ['Hose', 'M166 206h68l6 68h-30l-10-44-10 44h-30z'], ['Pullover', 'M166 122h68l44 62-18 14-26-30v44h-68v-44l-26 30-18-14z'], ['Schal', 'M170 112h60v16h-60zM212 128h18v36h-18z'], ['Handschuhe', `${kreis(130, 198, 12)}${kreis(270, 198, 12)}`], ['Schuhe', 'M158 274h34v20h-48q0-16 14-20zM208 274h34q14 4 14 20h-48z'],
  ],
  landschaft: [
    ['Himmel', 'M2 2h396v200H2z'], ['Sonne', kreis(338, 50, 28)], ['Berge', 'M2 170 66 84l44 52 66-94 82 106 48-52 92 92v30H2z'], ['Wiese', 'M2 176q190 30 396 8v114H2z'], ['Wald', 'M262 206l20-60 20 60zM300 212l24-70 24 70zM344 206l20-60 20 60z'], ['See', 'M34 246q82-32 188-8 40 18-8 38-104 24-180-4-22-14 0-26z'], ['Boot', 'M88 242h74l-14 20h-46zM122 238v-54l34 50z'],
  ],
  zug: [
    <path d="M2 232h396" {...L} stroke="#8b7a66" stroke-width="7" />, ['Rauch', `${kreis(62, 60, 20)}${kreis(98, 40, 15)}${kreis(38, 86, 11)}`], ['Lok', 'M12 146h14v-32h20v32h22v-46h46v106H12z'], ['erster Wagen', 'M128 138h78v68h-78z'], ['zweiter Wagen', 'M218 138h78v68h-78z'], ['dritter Wagen', 'M308 138h78v68h-78z'],
    <path d="M114 192h14M206 192h12M296 192h12M78 116h24v24H78z" fill="#fff" {...L} />, ['Räder', [34, 88, 148, 186, 238, 276, 328, 366].map(x => kreis(x, 214, 14)).join('')],
  ],
  schmetterling: [
    ['links oben', 'M192 132C150 26 34 22 44 100c6 46 92 58 148 46z'], ['rechts oben', 'M208 132C250 26 366 22 356 100c-6 46-92 58-148 46z'], ['links unten', 'M192 152c-62 0-124 30-106 84 14 42 88 22 106-60z'], ['rechts unten', 'M208 152c62 0 124 30 106 84-14 42-88 22-106-60z'],
    <path d="M196 98q-8-40-34-50M204 98q8-40 34-50" fill="none" {...L} />, ['Körper', `${kreis(200, 108, 13)}M189 122h22v86q-11 22-22 0z`],
  ],
  gesicht: [
    ['Ohren', `${kreis(92, 160, 20, 26)}${kreis(308, 160, 20, 26)}`], <path d={kreis(200, 160, 106, 118)} fill={HAUT} {...L} />, ['Haare', 'M92 150C70 14 330 14 308 150q-22-58-108-58T92 150z'], <path d={`${kreis(158, 152, 22, 16)}${kreis(242, 152, 22, 16)}`} fill="#fff" {...L} stroke-width="3" />, ['Augen', `${kreis(158, 152, 12)}${kreis(242, 152, 12)}`], ['Nase', 'M200 162l17 34h-34z'], ['Mund', 'M150 214q50 16 100 0-14 40-50 40t-50-40z'],
  ],
  kreise: [['äußerer Ring', `${kreis(200, 150, 138)}${kreis(200, 150, 94)}`], ['mittlerer Ring', `${kreis(200, 150, 94)}${kreis(200, 150, 48)}`], ['innerer Kreis', kreis(200, 150, 48)]],
  streifen: [<path d="M52 8v288" {...L} stroke="#8b5a34" stroke-width="9" />, ['oben', 'M58 24h300v66H58z'], ['Mitte', 'M58 90h300v66H58z'], ['unten', 'M58 156h300v66H58z']],
  ampel: [<path d="M190 268h20v30h-20z" fill="#8b8794" {...L} />, <path d="M142 6h116q12 0 12 12v240q0 12-12 12H142q-12 0-12-12V18q0-12 12-12z" fill="#57515f" {...L} />, ['oben', kreis(200, 54, 36)], ['Mitte', kreis(200, 138, 36)], ['unten', kreis(200, 222, 36)]],
  obst: [
    <path d="M20 236h360q-20 56-180 56T20 236z" fill="#d9a066" {...L} />, ['Banane', 'M246 60q86 34 124 112 6 14-8 18-90-20-126-118-2-14 10-12z'], ['Orange', kreis(206, 184, 46)], ['Apfel', 'M88 122q-52-22-58 34-2 54 34 74 14 4 24-4 10 8 24 4 36-20 34-74-6-56-58-34z'], ['Birne', 'M176 40q20-8 30 12 4 34 20 56 14 40-22 52-40 4-46-34 0-30 10-46 2-30 8-40z'], ['Pflaume', kreis(292, 200, 32, 40)],
    <path d="M88 122q0-24 16-32M190 40q0-18 10-26M206 138v-10M292 160q2-12 10-16" fill="none" {...L} stroke="#5d7a2c" stroke-width="6" />,
  ],
  tier: [
    ['Schwanz', 'M300 154q58-10 56-72 0-14 14-12 16 100-62 116z'], ['Beine', 'M136 214h26v72h-26zM176 220h26v66h-26zM238 220h26v66h-26zM278 210h26v76h-26z'], ['Bauch', kreis(220, 182, 96, 54)], ['Ohren', 'M62 84 54 22l46 34zM142 56l46-34-8 62z'], ['Kopf', kreis(121, 112, 66, 60)],
    <g fill={TI}><circle cx="98" cy="102" r="7" /><circle cx="144" cy="102" r="7" /><path d="M112 124h18l-9 10z" /><path d="M121 134q-10 14-22 6M121 134q10 14 22 6M60 122l-34-6M60 134l-34 6M182 122l34-6M182 134l34 6" fill="none" stroke={TI} stroke-width="3" stroke-linecap="round" /></g>,
  ],
};
/** farben: Teil → Farbname · an(teil): antippen · druck: weiß mit Umriss */
export function Malbild({ id, farben = {}, an, druck, auf }) {
  return <svg class="malbild" viewBox="0 0 400 300" role="img" aria-label="Bild zum Ausmalen">{(BILD[id] || []).map((x, i) => (Array.isArray(x)
    ? <path key={i} d={x[1]} fill={farben[x[0]] ? FARBE[farben[x[0]]] : druck ? '#fff' : LEER} fill-rule="evenodd" {...L} class={(an ? 'mt ' : '') + (farben[x[0]] ? 'voll' : '')} data-teil={x[0]} aria-label={x[0]} role={an ? 'button' : undefined} tabIndex={an ? 0 : undefined} onClick={an ? () => an(x[0]) : undefined} onKeyDown={an ? e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); an(x[0]); } } : undefined} onPointerEnter={auf ? e => auf(x[0], e) : undefined} />
    : <g key={i} style={{ pointerEvents: 'none' }}>{x}</g>))}</svg>;
}
export const malbildTeile = id => (BILD[id] || []).filter(Array.isArray).map(x => x[0]);

const HOLZ = '#c98f5a', HOLZ2 = '#a8703f';
const ORT = {
  zimmer: <><path d="M0 0h400v214H0z" fill="#fdebc8" /><path d="M0 214h400v86H0z" fill="#e0b57e" /><path d="M0 240h400M0 270h400" stroke="#cf9f64" stroke-width="2" /><path d="M0 210h400v7H0z" fill="#fff" />
    <path d="M146 8h92v74h-92z" fill="#bfe6fb" stroke="#fff" stroke-width="8" /><path d="M192 8v74M146 45h92" stroke="#fff" stroke-width="5" /><path d="M138 84h108v8H138z" fill={HOLZ2} />
    <path d="M22 70h94v8H22z" fill={HOLZ2} /><path d="M32 78v12M106 78v12" stroke={HOLZ2} stroke-width="6" />
    <path d="M118 160h142v11H118z" fill={HOLZ2} /><path d="M126 171h11v94h-11zM241 171h11v94h-11z" fill={HOLZ} />
    <path d="M34 122h10v146H34zM92 196h10v72H92z" fill={HOLZ} /><path d="M34 190h68v11H34z" fill={HOLZ2} /><path d="M34 126h10v40H34z" fill={HOLZ2} />
    <path d="M272 120h10v148h-10zM386 146h10v122h-10z" fill={HOLZ2} /><path d="M282 172h104v30H282z" fill="#7fb8e6" /><path d="M282 166h104v12H282z" fill="#fff" /><path d="M282 202h104v10H282z" fill={HOLZ} /></>,
  wiese: <><path d="M0 0h400v170H0z" fill="#c4e8fb" /><path d="M0 160q200-34 400 0v140H0z" fill="#9ed37b" /><path d="M0 220q200-24 400 6v74H0z" fill="#86c465" /><g fill="#fff" opacity=".9"><circle cx="268" cy="38" r="13" /><circle cx="286" cy="32" r="17" /><circle cx="306" cy="40" r="12" /></g>
    <ellipse cx="76" cy="248" rx="66" ry="32" fill="#5fb4e0" stroke="#fff" stroke-opacity=".6" stroke-width="5" /><path d="M40 246q12-7 24 0M86 258q12-7 24 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" />
    <path d="M148 128h88v74h-88z" fill="#ffe9bf" /><path d="M136 132l56-42 56 42z" fill="#d9573f" /><path d="M182 164h24v38h-24z" fill={HOLZ2} /><path d="M156 146h18v18h-18zM212 146h18v18h-18z" fill="#bfe6fb" stroke="#fff" stroke-width="3" />
    <path d="M326 120h20v116h-20z" fill={HOLZ2} /><g fill="#4f9f4a"><circle cx="336" cy="78" r="48" /><circle cx="304" cy="100" r="28" /><circle cx="368" cy="100" r="28" /></g><circle cx="322" cy="66" r="22" fill="#69b75f" /></>,
  regal: <><path d="M6 4h388v292H6z" fill={HOLZ2} /><path d="M18 16h114v82H18zM143 16h114v82H143zM268 16h114v82H268zM18 109h114v82H18zM143 109h114v82H143zM268 109h114v82H268zM18 202h114v82H18zM143 202h114v82H143zM268 202h114v82H268z" fill="#f7e3c2" /><path d="M18 16h114v9H18zM143 16h114v9H143zM268 16h114v9H268zM18 109h114v9H18zM143 109h114v9H143zM268 109h114v9H268zM18 202h114v9H18zM143 202h114v9H143zM268 202h114v9H268z" fill="#e3c594" /></>,
};
export const OrtBild = ({ id }) => <svg class="ortbild" viewBox="0 0 400 300" aria-hidden="true">{ORT[id]}</svg>;
