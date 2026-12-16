// Hanging specimen tag and prize ribbon — mutations: stripe, number, loops, hue.
export function drawTag(ctx, mut, plate) {
  const x = 322, y = 56;
  ctx.save();
  ctx.strokeStyle = 'rgba(216,186,114,.8)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(x, 8); ctx.lineTo(x, y - 20); ctx.stroke();
  ctx.translate(x, y); ctx.rotate(.09);
  ctx.fillStyle = '#e9dcba';
  ctx.beginPath(); ctx.roundRect(-30, -20, 60, 42, 5); ctx.fill();
  ctx.strokeStyle = '#8a7440'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = mut === 'tag-stripe' ? '#a02838' : '#c9a24d';
  ctx.fillRect(-30, -20, 60, 9);
  ctx.fillStyle = '#3a2c14'; ctx.font = '700 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(mut === 'tag-number' ? plate + 27 : plate), 0, 9);
  ctx.font = '8px Georgia, serif'; ctx.fillStyle = '#6b5836';
  ctx.fillText('SPECIMEN', 0, 19);
  ctx.beginPath(); ctx.arc(0, -15, 3.4, 0, 7); ctx.fillStyle = '#8a6a2e'; ctx.fill();
  ctx.restore();
}
export function drawRibbon(ctx, mut) {
  const x = 400, y = 96;
  ctx.save();
  const col = mut === 'ribbon-hue' ? '#1e7a7a' : '#a02838';
  const dark = mut === 'ribbon-hue' ? '#145454' : '#701a26';
  ctx.fillStyle = dark;
  ctx.beginPath(); ctx.moveTo(x - 6, y + 12); ctx.lineTo(x - 20, y + 52);
  ctx.lineTo(x - 8, y + 46); ctx.lineTo(x - 2, y + 56); ctx.lineTo(x + 2, y + 14); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 6, y + 12); ctx.lineTo(x + 20, y + 52);
  ctx.lineTo(x + 8, y + 46); ctx.lineTo(x + 2, y + 56); ctx.lineTo(x - 2, y + 14); ctx.closePath(); ctx.fill();
  const loops = mut === 'ribbon-loops' ? [-1] : [-1, 1];
  for (const s of loops) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(x + s * 19, y - 4, 19, 11, s * .55, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.22)';
    ctx.beginPath(); ctx.ellipse(x + s * 17, y - 8, 11, 5, s * .55, 0, 7); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fillStyle = '#c9a24d'; ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fillStyle = '#e9cd82'; ctx.fill();
  ctx.restore();
}
