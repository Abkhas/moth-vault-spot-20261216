// Hunt state — one plate, 13 slips, the sealing clock, the Pin-Keeper's needle.
import { plateData } from '../data/plates.js';
export const HUNT_SECONDS = 180;
export const RIVAL_EVERY = 20;
export function newHunt(plate) {
  return {
    data: plateData(plate), found: [], lost: [],
    timeLeft: HUNT_SECONDS, rivalIn: RIVAL_EVERY,
    score: 0, streak: 0, bestStreak: 0, wrong: 0,
    view: 'hunt', paused: false, over: null,
    uv: null, loupe: false, mouse: null, shake: 0, flash: null,
  };
}
export const remaining = (s) =>
  s.data.diffs.filter((d) => !s.found.includes(d) && !s.lost.includes(d));
export function demoHunt(plate, foundIdx, lostIdx, opts = {}) {
  const s = newHunt(plate);
  s.found = foundIdx.map((i) => s.data.diffs[i]);
  s.lost = lostIdx.map((i) => s.data.diffs[i]);
  s.score = opts.score ?? 480; s.streak = opts.streak ?? 3;
  s.timeLeft = opts.timeLeft ?? 167; s.rivalIn = opts.rivalIn ?? 14;
  if (opts.uvIndex != null) s.uv = { diff: s.data.diffs[opts.uvIndex], until: 1e9 };
  if (opts.view) s.view = opts.view;
  return s;
}
