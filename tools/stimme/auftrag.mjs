// Bereitet einen Einsprech-Auftrag vor (läuft in .github/workflows/stimme.yml): liest auftrag.json, sammelt die Sätze, lässt schon vorhandene Aufnahmen weg.
// node tools/stimme/auftrag.mjs <liste.json> [vorhandene.txt]   Felder: name, klassen, runden, teile, probe (nur so viele Sätze, 0 = alle), stunden je Teil, typ, stapel
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [aus, da] = process.argv.slice(2), H = import.meta.dirname, A = JSON.parse(fs.readFileSync(H + '/auftrag.json'));
if (!/^[a-z0-9-]+$/.test(A.name) || !/^[1-4](,[1-4])*$/.test(A.klassen)) throw new Error('auftrag.json: name oder klassen ungültig');
execFileSync('node', [H + '/sammle.mjs', A.klassen, String(A.runden), aus], { stdio: ['ignore', 'inherit', 'inherit'] }); let L = JSON.parse(fs.readFileSync(aus));
if (A.probe) { L.sort((a, b) => (a.k < b.k ? -1 : 1)); L = L.slice(0, A.probe); } fs.writeFileSync(aus.replace('.json', '-ganz.json'), JSON.stringify(L));
// da.txt: je Zeile Schlüssel und Liste des Laufs, aus dem die Aufnahme stammt. Hat sich die Aussprachefassung seitdem geändert, wird neu gesprochen.
const alt = {}, hat = new Map(); if (da && fs.existsSync(da)) for (const z of fs.readFileSync(da, 'utf8').split('\n').filter(Boolean)) { const [k, l] = z.split(' '); alt[l] ??= new Map((fs.existsSync(l) ? JSON.parse(fs.readFileSync(l)) : []).map(x => [x.k, x.t])); hat.set(k, alt[l].get(k)); }
const offen = L.filter(x => hat.get(x.k) !== x.t); fs.writeFileSync(aus, JSON.stringify(offen));
const n = offen.length ? Math.min(A.teile, 50, offen.length) : 0; console.log(`Auftrag ${A.name}: ${L.length} Sätze, ${offen.length} offen, ${n} Teile`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `teile=${JSON.stringify([...Array(n).keys()])}\nanzahl=${n}\nname=${A.name}\nstunden=${+A.stunden}\ntyp=${/^(bf16|f32)$/.test(A.typ) ? A.typ : 'auto'}\nstapel=${+A.stapel}\nprobe=${A.probe ? 1 : 0}\n`);
