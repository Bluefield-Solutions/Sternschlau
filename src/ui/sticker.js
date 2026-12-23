// Stationsbild je Kapitel, wird beim Bauen aus den Inhalten gesammelt (build.mjs → start.js)
import EIGEN from './stickerbilder.js';
export const STICKER = ((globalThis.SP ??= {}).kapBild ??= {});
/** Sticker fürs Album: jedes Kapitel hat einen eigenen (tools/sticker.mjs) */
export const stickerBild = (id, sonst) => EIGEN[id] || STICKER[id] || sonst;
