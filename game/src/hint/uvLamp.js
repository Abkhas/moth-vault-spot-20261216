// The UV lamp (H, −10s) — narrows the hunt to one dashed lavender circle.
import { PANEL, panelX } from '../core/layout.js';
export function drawUvHint(ctx, state, t) {
  if (!state.uv || state.uv.until < t) return;
  const d = state.uv.diff;
  for (const side of [0, 1]) {
    const x = panelX(side) + d.x, y = PANEL.y + d.y;
    ctx.save();
    const g = ctx.createRadialGradient(x, y, 8, x, y, 78);
    g.addColorStop(0, 'rgba(168,140,255,.30)'); g.addColorStop(1, 'rgba(168,140,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 78, 0, 7); ctx.fill();
    ctx.strokeStyle = '#b49ae8'; ctx.lineWidth = 2.6; ctx.setLineDash([9, 7]);
    ctx.lineDashOffset = -t * 22;
    ctx.beginPath(); ctx.arc(x, y, 74, 0, 7); ctx.stroke();
    ctx.restore();
  }
}
