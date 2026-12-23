// Ziehen und Ablegen mit Finger und Maus. Antippen bleibt immer als einfacher Weg erhalten.
export function zieh(e, { fertig, tippen, inhalt }) {
  if (e.button) return; const el = e.currentTarget; const x0 = e.clientX, y0 = e.clientY; const id = e.pointerId; let geist = null, ziel = null;
  const mv = ev => { if (ev.pointerId !== id) return; const dx = ev.clientX - x0, dy = ev.clientY - y0; if (!geist && Math.hypot(dx, dy) > 9) { const r = el.getBoundingClientRect(); geist = el.cloneNode(true); geist.classList.add('geist'); Object.assign(geist.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0, zIndex: 999, pointerEvents: 'none' }); document.body.append(geist); el.classList.add('wird-gezogen'); }
    if (!geist) return; ev.preventDefault(); geist.style.transform = `translate(${dx}px,${dy}px) rotate(${Math.max(-6, Math.min(6, dx / 14))}deg) scale(1.05)`; const z = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-ziel]'); if (z !== ziel) { ziel?.classList.remove('ueber'); ziel = z; ziel?.classList.add('ueber'); } };
  const up = ev => { if (ev.pointerId !== id) return; weg(); if (geist) { if (ziel) fertig?.(ziel.dataset.ziel); } else if (ev.type === 'pointerup') tippen?.(); };
  const weg = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); geist?.remove(); el.classList.remove('wird-gezogen'); ziel?.classList.remove('ueber'); };
  addEventListener('pointermove', mv, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
/** Eigenschaften für ein ziehbares Kärtchen, das auch per Tastatur bedienbar ist. */
export const ziehbar = o => ({ onPointerDown: e => zieh(e, o), onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); o.tippen?.(); } }, style: { touchAction: 'none' } });
