// Wer spielt? Im Quelltext stehen keine echten Namen. Sie werden in der App eingetragen und bleiben auf dem Gerät.
// Eine private Datei familie.json neben build.mjs ([{ "id", "name", "klasse" }, …]) belegt nur dist/web und die Einzeldatei vor. Sie gehört nicht ins Repository.
const EIGEN = typeof __FAMILIE__ === 'undefined' ? null : __FAMILIE__;
export const FAMILIE = EIGEN || [{ id: 'kind1', name: 'Kind 1', klasse: 1 }, { id: 'kind2', name: 'Kind 2', klasse: 3 }];
/** Steht noch der Platzhalter da? Dann fragt die Einrichtung nach dem Namen. */
export const ohneNamen = k => /^Kind \d$/.test(k.name);
