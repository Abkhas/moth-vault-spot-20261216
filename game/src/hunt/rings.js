// Gold rings with numbered badges on found slips, both plates at once.
import { PANEL, panelX } from '../core/layout.js';
export function drawRings(ctx, state, t) {
  state.found.forEach((d, i) => {
    for (const side of [0, 1]) {
      const x = panelX(side) + d.x, y = PANEL.y + d.y;
      const pulse = 1 + Math.sin(t * 3 + i) * .03;
      ctx.save();
      ctx.strokeStyle = '#e9cd82'; ctx.lineWidth = 4;
      ctx.shadowColor = 'rgba(233,205,130,.8)'; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(x, y, 25 * pulse, 0, 7); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(x + 19, y - 19, 10, 0, 7);
      ctx.fillStyle = '#14100a'; ctx.fill();
      ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = '#f2e6c8'; ctx.font = '700 11px Georgia, serif';
      ctx.textAlign = 'center'; ctx.fillText(String(i + 1), x + 19, y - 15);
      ctx.restore();
    }
  });
  // lost slips: a thin red ring where the Pin-Keeper struck
  for (const d of state.lost) {
    for (const side of [0, 1]) {
      const x = panelX(side) + d.x, y = PANEL.y + d.y;
      ctx.save(); ctx.strokeStyle = 'rgba(192,57,43,.85)'; ctx.lineWidth = 2.4;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.arc(x, y, 25, 0, 7); ctx.stroke();
      ctx.restore();
    }
  }
}
