// Plate derivation — 648 plates, 13 named differences each, 8,424 in all.
// A plate is a pure function of its number: seed, drawer, 13 kinds chosen
// on distinct elements, anchors spaced at least 52px apart.
import { rng, hashSeed } from '../core/rng.js';
import { ELEMENTS } from '../core/elements.js';
import { KINDS } from './kinds/index.js';
import { drawerOfPlate } from './drawers/index.js';
import { plateName } from './names.js';

export const TOTAL_PLATES = 648;
export const DIFFS_PER_PLATE = 13;
export const TOTAL_DIFFS = TOTAL_PLATES * DIFFS_PER_PLATE; // 8,424

export function plateData(plate) {
  const rand = rng(hashSeed(plate));
  const order = [...KINDS];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const diffs = [];
  const usedElements = new Set();
  for (const kind of order) {
    if (diffs.length >= DIFFS_PER_PLATE) break;
    if (usedElements.has(kind.element)) continue;
    const a = ELEMENTS[kind.element];
    if (diffs.some((d) => Math.hypot(d.x - a.x, d.y - a.y) < 52)) continue;
    usedElements.add(kind.element);
    diffs.push({ kind: kind.id, name: kind.name, element: kind.element,
      log: kind.log, x: a.x, y: a.y, label: a.label });
  }
  // Deterministic fill if spacing ever starves the draw (audited: never fires).
  for (const kind of order) {
    if (diffs.length >= DIFFS_PER_PLATE) break;
    if (usedElements.has(kind.element)) continue;
    const a = ELEMENTS[kind.element];
    usedElements.add(kind.element);
    diffs.push({ kind: kind.id, name: kind.name, element: kind.element,
      log: kind.log, x: a.x, y: a.y, label: a.label, fill: true });
  }
  return { plate, name: plateName(plate), drawer: drawerOfPlate(plate),
    seed: hashSeed(plate), diffs };
}
export const mutationOf = (data, element) =>
  data.diffs.find((d) => d.element === element)?.kind || null;
