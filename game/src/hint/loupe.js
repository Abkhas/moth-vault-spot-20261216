// The loupe (Z, 2.2x) — a brass-rimmed magnifier that follows the mouse.
export function drawLoupe(ctx, state, renderScene) {
  if (!state.loupe || !state.mouse) return;
  const { x, y } = state.mouse, r = 86, zoom = 2.2;
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
  ctx.translate(x, y); ctx.scale(zoom, zoom); ctx.translate(-x, -y);
  renderScene(ctx);
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 6;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#5a4020'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + r * .68, y + r * .68);
  ctx.lineTo(x + r * 1.22, y + r * 1.22); ctx.stroke();
  ctx.fillStyle = '#e9cd82'; ctx.font = '700 12px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('2.2×', x, y - r - 10);
  ctx.restore();
}
