// Hinweis im Safari-Browser: zuerst auf den Home-Bildschirm legen, dann einrichten. Grund: Die App dort hat ihren eigenen Speicher.
import { useState } from 'preact/hooks';
import { Knopf } from './basis.jsx';
import { APPNAME } from '../core/marke.js';
import { alsApp, istApfel, istApp } from '../core/offline.js';

let weg = false; export const sollInstallieren = () => !weg && istApp() && istApfel() && !alsApp();
const Teilen = () => <svg class="teilen" viewBox="0 0 24 24" width="22" height="22" role="img" aria-label="Teilen-Symbol" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3.500M8 7l4-4 4 4M7 10.500H5.500V21h13V10.500H17" /></svg>;
export function Installieren({ fertig }) {
  const [, s] = useState(0);
  return <section class="startkarte sk-app"><img src="./icons/icon-180.png" width="84" height="84" alt="" /><div><h2>Leg {APPNAME} auf den Home-Bildschirm</h2><ol><li>Tippe in Safari auf Teilen <Teilen />. Am iPhone kann es hinter den drei Punkten liegen.</li><li>Wähle „Zum Home-Bildschirm“ und dann „Hinzufügen“.</li><li>Öffne die App ab jetzt über ihr Symbol.</li></ol><p>Richte die App erst dort ein. Was du hier im Browser einträgst, kommt nicht mit.</p></div><div class="sk-knoepfe"><Knopf art="neben" an={() => { weg = true; s(1); fertig(); }}>Im Browser bleiben</Knopf></div></section>;
}
