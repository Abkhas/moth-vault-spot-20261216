// Header — vault title, plate name, the sealing clock.
import { GOLD, CREAM } from '../core/layout.js';
import { clock, roman } from '../core/format.js';
export function drawHeader(ctx, state) {
  ctx.save();
  ctx.textAlign = 'left';
  ctx.fillStyle = GOLD; ctx.font = '700 27px Georgia, serif';
  ctx.fillText('THE MOTH VAULT', 43, 37);
  ctx.font = '11px Georgia, serif'; ctx.fillStyle = '#9a8a68';
  ctx.fillText('spot the re-pinning · 648 plates · 8,424 differences', 44, 52);
  ctx.textAlign = 'center';
  ctx.fillStyle = CREAM; ctx.font = 'italic 700 20px Georgia, serif';
  ctx.fillText(`Plate ${state.data.plate} — ${state.data.name}`, 512, 32);
  ctx.font = '12px Georgia, serif'; ctx.fillStyle = '#9a8a68';
  ctx.fillText(`Drawer ${roman(state.data.drawer.n)} of XXXVI · the ${state.data.drawer.name} drawer · 13 slips hidden`, 512, 50);
  ctx.textAlign = 'right';
  ctx.fillStyle = state.timeLeft < 30 ? '#e06a5a' : CREAM;
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText(clock(state.timeLeft), 980, 37);
  ctx.font = '10px Georgia, serif'; ctx.fillStyle = '#9a8a68';
  ctx.fillText('VAULT SEALS IN', 980, 52);
  ctx.restore();
}
