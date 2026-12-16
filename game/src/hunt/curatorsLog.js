// The Curator's Log — every slip named as it is found; lost ones struck red.
export function logLines(state) {
  const lines = state.found.map((d) => ({ text: d.log, lost: false }));
  for (const d of state.lost) lines.push({ text: d.log, lost: true });
  return lines.slice(-3);
}
export function drawLog(ctx, state, x, y) {
  ctx.save(); ctx.textAlign = 'left';
  ctx.font = '700 11px Georgia, serif'; ctx.fillStyle = '#c9a24d';
  ctx.fillText("CURATOR'S LOG", x, y);
  ctx.font = 'italic 13px Georgia, serif';
  logLines(state).forEach((line, i) => {
    const ly = y + 17 + i * 16;
    ctx.fillStyle = line.lost ? '#c0392b' : '#e8dcc0';
    ctx.fillText(`· ${line.text}`, x, ly);
    if (line.lost) {
      const w = ctx.measureText(`· ${line.text}`).width;
      ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x, ly - 4); ctx.lineTo(x + w, ly - 4); ctx.stroke();
    }
  });
  ctx.restore();
}
