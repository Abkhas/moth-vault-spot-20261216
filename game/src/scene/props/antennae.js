// Feathered antennae — mutations: lost curl, trimmed plume barbs.
export function drawAntennae(ctx, mut) {
  const cx = 228, cy = 142;
  ctx.save(); ctx.strokeStyle = '#3a2812'; ctx.lineCap = 'round';
  for (const s of [-1, 1]) {
    const curled = !(mut === 'antenna-curl' && s < 0);
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx + s * 8, cy);
    if (curled) ctx.bezierCurveTo(cx + s * 34, cy - 34, cx + s * 62, cy - 40, cx + s * 70, cy - 18);
    else ctx.lineTo(cx + s * 74, cy - 44);
    ctx.stroke();
    const barbs = mut === 'antenna-plume' ? 6 : 9;
    ctx.lineWidth = 1.6; ctx.strokeStyle = '#6b4a26';
    for (let i = 1; i <= barbs; i++) {
      const t = i / (barbs + 1);
      const x = cx + s * (8 + t * 58), y = cy - t * 34 - Math.sin(t * 3) * 4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * 9, y - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * 10, y + 3); ctx.stroke();
    }
    ctx.strokeStyle = '#3a2812';
  }
  ctx.restore();
}
