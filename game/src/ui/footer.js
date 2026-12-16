// Footer — hero counter, streak, medallions, Curator's Log, tools, scale line.
import { GOLD, CREAM } from '../core/layout.js';
import { commas, roman } from '../core/format.js';
import { TOTAL_PLATES, TOTAL_DIFFS } from '../data/plates.js';
import { drawLog } from '../hunt/curatorsLog.js';
import { drawMedallions } from '../hunt/medallions.js';

export function drawFooter(ctx, state) {
  const left = state.data.diffs.length - state.found.length - state.lost.length;
  ctx.save();
  // hero counter
  ctx.textAlign = 'left';
  ctx.fillStyle = CREAM; ctx.font = '700 62px Georgia, serif';
  ctx.fillText(String(left), 43, 592);
  ctx.fillStyle = GOLD; ctx.font = '700 15px Georgia, serif';
  ctx.fillText('DIFFERENCES', 108, 566);
  ctx.fillText('LEFT', 108, 584);
  ctx.font = '13px Georgia, serif'; ctx.fillStyle = '#cbbd96';
  ctx.fillText(`${state.found.length} of 13 found · ${state.lost.length} re-pinned away`, 44, 616);
  ctx.fillStyle = '#e9cd82'; ctx.font = '700 14px Georgia, serif';
  ctx.fillText(`+${state.score}  ·  streak ×${Math.max(1, state.streak)}`, 44, 636);
  // medallions + log, centre
  drawMedallions(ctx, state, 438, 550);
  drawLog(ctx, state, 262, 578);
  // tool pills, priced in time
  const pill = (x, label, sub) => {
    ctx.fillStyle = '#182420';
    ctx.beginPath(); ctx.roundRect(x, 534, 148, 48, 12); ctx.fill();
    ctx.strokeStyle = '#8a7440'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2e6c8'; ctx.font = '700 16px Georgia, serif';
    ctx.fillText(label, x + 74, 556);
    ctx.fillStyle = '#c9a24d'; ctx.font = '700 13px Georgia, serif';
    ctx.fillText(sub, x + 74, 574);
  };
  pill(660, 'UV LAMP', 'H · −10s');
  pill(820, 'LOUPE', 'Z · 2.2×');
  // scale line — the vault in numbers, legible at a glance
  ctx.textAlign = 'right';
  ctx.fillStyle = GOLD; ctx.font = '700 17px Georgia, serif';
  ctx.fillText(`VAULT · ${TOTAL_PLATES} PLATES`, 980, 606);
  ctx.fillStyle = CREAM; ctx.font = '14px Georgia, serif';
  ctx.fillText(`${commas(TOTAL_DIFFS)} differences · ${TOTAL_PLATES} proven · Drawer ${roman(state.data.drawer.n)}`, 980, 628);
  ctx.restore();
}
