// Hängt Ergänzungen hinten an. Reihenfolge und Anzahl der vorhandenen Aufgaben bleiben gleich, denn Spielstände merken sich Aufgabennummern.
export const mit = (kapitel, mehr) => kapitel.map(k => { const m = mehr[k.id]; return m ? { ...k, ueben: [...k.ueben, ...(m.ueben || [])], probe: [...k.probe, ...(m.probe || [])] } : k; });
