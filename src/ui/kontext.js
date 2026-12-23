import { createContext } from 'preact'; import { useContext } from 'preact/hooks';
/** {geh(seite, daten), kind, id, kr:{klasse,vorlesen}} */
export const Kontext = createContext(null); export const useK = () => useContext(Kontext);
