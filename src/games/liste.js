// Verzeichnis der Belohnungsspiele. Die Spiele selbst werden erst beim Start geladen.
import V from './verzeichnis.js'; const F = ['drachenflug', 'rodelspass', 'perlentaucher', 'tortenwerkstatt', 'sternenregen', 'wolkenhopser', 'waldlauf', 'seifenblasen', 'tiermemo', 'klangzauber'];
export const SPIELE = V.slice().sort((a, b) => F.indexOf(a.id) - F.indexOf(b.id));
