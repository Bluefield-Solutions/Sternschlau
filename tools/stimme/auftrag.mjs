// Bereitet einen Einsprech-Auftrag vor (läuft in .github/workflows/stimme.yml): liest auftrag.json, sammelt die Sätze, lässt schon vorhandene Aufnahmen weg.
// node tools/stimme/auftrag.mjs <liste.json> [vorhandene.txt]   Felder: name, klassen, runden, teile, probe (nur so viele Sätze, 0 = alle), stunden je Teil, typ, stapel
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [aus, da] = process.argv.slice(2), H = import.meta.dirname, A = JSON.parse(fs.readFileSync(H + '/auftrag.json'));
if (!/^[a-z0-9-]+$/.test(A.name) || !/^[1-4](,[1-4])*$/.test(A.klassen)) throw new Error('auftrag.json: name oder klassen ungültig');
execFileSync('node', [H + '/sammle.mjs', A.klassen, String(A.runden), aus], { stdio: ['ignore', 'inherit', 'inherit'] }); let L = JSON.parse(fs.readFileSync(aus));
if (A.probe) { L.sort((a, b) => (a.k < b.k ? -1 : 1)); L = L.slice(0, A.probe); } fs.writeFileSync(aus.replace('.json', '-ganz.json'), JSON.stringify(L));
const hat = new Set(da && fs.existsSync(da) ? fs.readFileSync(da, 'utf8').split('\n').map(x => x.trim()) : []); const offen = L.filter(x => !hat.has(x.k)); fs.writeFileSync(aus, JSON.stringify(offen));
const n = offen.length ? Math.min(A.teile, 60, offen.length) : 0; console.log(`Auftrag ${A.name}: ${L.length} Sätze, ${offen.length} offen, ${n} Teile`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `teile=${JSON.stringify([...Array(n).keys()])}\nanzahl=${n}\nname=${A.name}\nstunden=${+A.stunden}\ntyp=${/^(bf16|f32)$/.test(A.typ) ? A.typ : 'auto'}\nstapel=${+A.stapel}\nprobe=${A.probe ? 1 : 0}\n`);
