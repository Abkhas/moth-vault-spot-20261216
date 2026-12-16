// Lesser pinned moth and shelf moth — mutations: hue, extra pin, shadow, eyespots.
function miniMoth(ctx, x, y, s, col, deep, eyes, shadow) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const d of [-1, 1]) {
    ctx.fillStyle = shadow ? 'rgba(0,0,0,.45)' : col;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.bezierCurveTo(d * 26, -30, d * 48, -22, d * 44, 2);
    ctx.bezierCurveTo(d * 40, 20, d * 14, 22, 0, 12);
    ctx.closePath(); ctx.fill();
    if (!shadow) {
      for (let i = 0; i < eyes; i++) {
        ctx.beginPath(); ctx.arc(d * (30 - i * 15), -8 + i * 13, 6 - i, 0, 7);
        ctx.fillStyle = '#e9cd82'; ctx.fill();
        ctx.beginPath(); ctx.arc(d * (30 - i * 15), -8 + i * 13, 3 - i * .5, 0, 7);
        ctx.fillStyle = deep; ctx.fill();
      }
    }
  }
  ctx.fillStyle = shadow ? 'rgba(0,0,0,.5)' : '#3a2812';
  ctx.beginPath(); ctx.ellipse(0, 4, 5, 17, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = shadow ? 'rgba(0,0,0,.5)' : '#3a2812'; ctx.lineWidth = 2;
  for (const d of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(d * 3, -12);
    ctx.quadraticCurveTo(d * 16, -26, d * 24, -24); ctx.stroke();
  }
  ctx.restore();
}
export function drawSmallMoth(ctx, mut) {
  const hue = mut === 'smallmoth-hue';
  miniMoth(ctx, 344, 166, .82, hue ? '#b48ae0' : '#e0b868', hue ? '#5a3a8a' : '#8a5a24', 2, false);
  // the pin through it (mutation: a second pin)
  ctx.save(); ctx.strokeStyle = '#d8d8e0'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(344, 128); ctx.lineTo(344, 158); ctx.stroke();
  ctx.beginPath(); ctx.arc(344, 126, 4, 0, 7); ctx.fillStyle = '#c0392b'; ctx.fill();
  if (mut === 'smallmoth-pin') {
    ctx.beginPath(); ctx.moveTo(362, 132); ctx.lineTo(356, 162); ctx.stroke();
    ctx.beginPath(); ctx.arc(363, 130, 4, 0, 7); ctx.fillStyle = '#2471a3'; ctx.fill();
  }
  ctx.restore();
}
export function drawShelfMoth(ctx, mut) {
  miniMoth(ctx, 398, 204, .68, '#a8d8c8', '#2e5a4a',
    mut === 'shelfmoth-eyes' ? 4 : 2, mut === 'shelfmoth-gone');
  ctx.save();
  ctx.fillStyle = '#5a4020'; ctx.fillRect(356, 232, 88, 6);
  ctx.fillStyle = '#7a5a30'; ctx.fillRect(356, 232, 88, 2);
  ctx.restore();
}
