// The vault wall — all 648 plates as thumbnails, 36 drawers of 18 (G).
import { DRAWERS } from '../data/drawers/index.js';
import { GOLD, CREAM } from '../core/layout.js';
import { roman } from '../core/format.js';
export function drawVault(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#0a100e'; ctx.fillRect(0, 0, 1024, 640);
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD; ctx.font = '700 30px Georgia, serif';
  ctx.fillText('THE VAULT WALL', 512, 44);
  ctx.font = 'italic 15px Georgia, serif'; ctx.fillStyle = '#cbbd96';
  ctx.fillText('648 plates in 36 drawers · 13 differences on every plate · 8,424 in all · 648 proven by audit', 512, 68);
  // 36 columns (drawers) x 18 rows (plates)
  for (let d = 0; d < 36; d++) {
    const x = 43 + d * 26.2;
    ctx.fillStyle = '#9a8a68'; ctx.font = '8.5px Georgia, serif';
    if (d % 3 === 0) ctx.fillText(roman(d + 1), x + 11, 90);
    for (let r = 0; r < 18; r++) {
      const plate = d * 18 + r + 1;
      const y = 98 + r * 27;
      const cur = plate === state.data.plate;
      ctx.fillStyle = cur ? '#3a2e14' : '#14211c';
      ctx.beginPath(); ctx.roundRect(x, y, 22, 23, 3); ctx.fill();
      ctx.strokeStyle = cur ? '#e9cd82' : 'rgba(216,186,114,.35)';
      ctx.lineWidth = cur ? 2.2 : 1; ctx.stroke();
      // tiny moth
      const pal = DRAWERS[d];
      ctx.fillStyle = pal.wing;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.ellipse(x + 11 + s * 5, y + 10, 5.4, 3.6, s * .6, 0, 7); ctx.fill();
      }
      ctx.fillStyle = pal.ink;
      ctx.beginPath(); ctx.ellipse(x + 11, y + 11, 1.8, 5, 0, 0, 7); ctx.fill();
    }
  }
  ctx.fillStyle = CREAM; ctx.font = '14px Georgia, serif';
  ctx.fillText(`you are hunting Plate ${state.data.plate} — ${state.data.name} · Drawer ${roman(state.data.drawer.n)} (${state.data.drawer.name})`, 512, 606);
  ctx.fillStyle = '#9a8a68'; ctx.font = '13px Georgia, serif';
  ctx.fillText('G or click to return · N next plate', 512, 626);
  ctx.restore();
}
