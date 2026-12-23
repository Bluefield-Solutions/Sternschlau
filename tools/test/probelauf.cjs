// Eine ganze Probe: beginnen, beantworten, abgeben, Auswertung prüfen. node probelauf.cjs <b> <h> <kürzel> <kind> <kapitel> <gut|halb|leer>
const { chromium } = require('playwright'); const [B, H, K, kind, kap, art] = process.argv.slice(2);
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: +B, height: +H }, hasTouch: true, isMobile: +B < 600 }); const p = await c.newPage(); p.setDefaultTimeout(4000); const f = []; p.on('console', m => m.type() === 'error' && f.push(m.text().slice(0, 200))); p.on('pageerror', e => f.push('FEHLER ' + e.message));
  const bild = n => p.screenshot({ path: `${process.cwd()}/tmp/ui/q/pr-${K}-${n}.png` }); const r = { kap, art };
  try { await p.goto('http://localhost:4182/?datum=2026-12-22', { timeout: 30000 }); await p.waitForFunction(() => globalThis.SPTEST?.geh);
    await p.evaluate(([k, kap]) => { SPTEST.aender(k, x => { x.figur = { art: 'fuchs', name: 'Flitzi', an: [] }; x.kap[kap] = { lf: 1, l: 7, u: [3, 3, 0], p: [] }; }); SPTEST.geh('probe', { kind: k, kap }); }, [kind, kap]);
    await p.waitForSelector('.probe-start .knopf'); await p.waitForTimeout(400); await bild('start'); await p.locator('.d-knoepfe .knopf').first().click(); await p.waitForSelector('.p-nav button');
    const n = await p.locator('.p-nav button').count(); r.aufgaben = n; const ueber = [];
    for (let i = 0; i < n; i++) { await p.waitForTimeout(110); if (art !== 'leer' || i < 2) await p.evaluate(x => SPLOESE(x), art === 'halb' && i % 2 === 1); await p.waitForTimeout(70);
      const u = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (u > 1) ueber.push(i + 1); if (i === 0) await bild('a1');
      await p.locator('.sp-fuss .breit').click(); }
    r.ueberlauf = ueber; await p.waitForSelector('.dialog, [role=dialog]'); await bild('abgabe'); r.dialog = (await p.locator('[role=dialog] p').first().innerText()).slice(0, 120); await p.getByText('Jetzt abgeben').click(); await p.waitForTimeout(2300); await bild('erg1');
    const erst = p.getByText('Erst die Lösungen'); r.ticket = await erst.count(); if (r.ticket) { await erst.click(); await p.waitForTimeout(300); }
    r.kopf = (await p.locator('.aus-kopf, .sanft').first().innerText()).replace(/\s+/g, ' ').slice(0, 170); r.stand = await p.evaluate(k => { const z = SPTEST.stand?.().kinder?.[k]; return z ? z : null; }, kind).then(z => z && Object.values(z.kap).flatMap(q => q.p || []).at(-1)).then(z => z && { note: z.note, pkt: z.pkt, max: z.max, dauer: z.dauer, ges: z.ges }).catch(() => null);
    const z = p.locator('.aus-z'); const m = await z.count(); let leer = 0, mitLsg = 0; for (let i = 0; i < m; i++) { await z.nth(i).click(); await p.waitForTimeout(60); const d = await p.locator('.aus-d').count(); if (!d) leer++; if (await p.locator('.aus-d .lsg').count()) mitLsg++; const u = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (u > 1) (r.ausUeber ??= []).push(i + 1); if (i === 1) await bild('erg2'); await z.nth(i).click(); }
    r.zeilen = m; r.leer = leer; r.mitLoesung = mitLsg; await p.locator('.aus-blatt > .d-knoepfe').scrollIntoViewIfNeeded(); await p.waitForTimeout(200); await bild('erg3');
  } catch (e) { r.abbruch = e.message.slice(0, 300); await bild('abbruch'); } r.fehler = [...new Set(f)]; console.log(JSON.stringify(r)); await b.close(); })();
