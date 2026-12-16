// The Pin-Keeper banner — his needle passes, and one unfound slip is lost.
import { PANEL } from '../core/layout.js';
export function drawBanner(ctx, state) {
  const x = PANEL.rightX + PANEL.size / 2, y = PANEL.y + 34;
  ctx.save(); ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(10,8,6,.82)';
  ctx.beginPath(); ctx.roundRect(x - 192, y - 25, 384, 50, 25); ctx.fill();
  ctx.strokeStyle = 'rgba(216,186,114,.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#f2e6c8'; ctx.font = '700 15px Georgia, serif';
  ctx.fillText('THE PIN-KEEPER RE-PINS THE COPY', x, y - 3);
  ctx.font = 'italic 12.5px Georgia, serif'; ctx.fillStyle = '#cbbd96';
  ctx.fillText(`slips his needle passes are lost · next in 0:${String(Math.max(0, Math.ceil(state.rivalIn))).padStart(2, '0')}`, x, y + 16);
  ctx.restore();
}
