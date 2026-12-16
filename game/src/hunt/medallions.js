// Thirteen slip medallions — found kinds named, the rest still question marks.
const SHORT = { eyespots: 'EYES', antenna: 'ANT.', wingband: 'BAND', body: 'BODY',
  moon: 'MOON', stars: 'STAR', tag: 'TAG', ribbon: 'RIB.', lamp: 'LAMP', fern: 'FERN',
  jar: 'JAR', books: 'BOOK', smallmoth: 'MOTH', shelfmoth: 'SHELF', candle: 'WAX',
  belljar: 'GLASS', key: 'KEY', label: 'SEAL', pinrow: 'PINS', leaf: 'LEAF' };
export function drawMedallions(ctx, state, cx, y) {
  const r = 14, gap = 32, total = state.data.diffs.length;
  const x0 = cx - ((total - 1) * gap) / 2;
  ctx.save(); ctx.textAlign = 'center';
  state.data.diffs.forEach((d, i) => {
    const x = x0 + i * gap;
    const found = state.found.includes(d), lost = state.lost.includes(d);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = found ? '#2e4a3a' : lost ? '#4a1e1e' : '#1a2420'; ctx.fill();
    ctx.strokeStyle = found ? '#e9cd82' : lost ? '#c0392b' : '#5a6a60';
    ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = found ? '#f2e6c8' : lost ? '#e08a7a' : '#8a9a8e';
    ctx.font = found ? '700 7.5px Georgia, serif' : '700 13px Georgia, serif';
    ctx.fillText(found ? (SHORT[d.element] || 'FOUND') : lost ? '✕' : '?', x, y + 3);
  });
  ctx.restore();
}
