// Brass lamp and pressed fern — mutations: flame, glass rings, fronds, spores.
export function drawLamp(ctx, mut) {
  const x = 58, y = 172;
  ctx.save();
  const glow = ctx.createRadialGradient(x, y - 26, 2, x, y - 26, 62);
  glow.addColorStop(0, 'rgba(255,196,96,.5)'); glow.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y - 26, 62, 0, 7); ctx.fill();
  ctx.fillStyle = '#8a6a2e';
  ctx.beginPath(); ctx.ellipse(x, y + 44, 26, 7, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - 4, y + 6, 8, 38);
  ctx.beginPath(); ctx.ellipse(x, y + 8, 20, 9, 0, 0, 7); ctx.fillStyle = '#a8823c'; ctx.fill();
  // glass chimney with rings
  ctx.fillStyle = 'rgba(240,220,170,.28)';
  ctx.beginPath(); ctx.moveTo(x - 13, y + 4); ctx.quadraticCurveTo(x - 17, y - 34, x - 8, y - 52);
  ctx.lineTo(x + 8, y - 52); ctx.quadraticCurveTo(x + 17, y - 34, x + 13, y + 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(233,205,130,.8)'; ctx.lineWidth = 2;
  const rings = mut === 'lamp-glass' ? 2 : 3;
  for (let i = 0; i < rings; i++) {
    ctx.beginPath(); ctx.ellipse(x, y - 8 - i * 15, 14 - i * 1.5, 4, 0, 0, 7); ctx.stroke();
  }
  // flame (mutation: shrunk)
  const fh = mut === 'lamp-flame' ? 13 : 26;
  const fg = ctx.createLinearGradient(0, y - 4 - fh, 0, y);
  fg.addColorStop(0, '#fff3c0'); fg.addColorStop(.6, '#ffb84d'); fg.addColorStop(1, '#e06a1e');
  ctx.fillStyle = fg;
  ctx.beginPath(); ctx.moveTo(x, y - 6 - fh);
  ctx.quadraticCurveTo(x + 8, y - 14, x + 4, y - 2);
  ctx.quadraticCurveTo(x, y + 3, x - 4, y - 2);
  ctx.quadraticCurveTo(x - 8, y - 14, x, y - 6 - fh); ctx.fill();
  ctx.restore();
}
export function drawFern(ctx, mut) {
  const x = 62, y = 300;
  ctx.save(); ctx.lineCap = 'round';
  // clay pot
  ctx.fillStyle = '#7a4230';
  ctx.beginPath(); ctx.moveTo(x - 24, y + 6); ctx.lineTo(x + 24, y + 6);
  ctx.lineTo(x + 17, y + 44); ctx.lineTo(x - 17, y + 44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#96604a'; ctx.fillRect(x - 27, y - 2, 54, 10);
  const fronds = mut === 'fern-fronds' ? 3 : 5;
  for (let i = 0; i < fronds; i++) {
    const ang = -Math.PI / 2 + (i - (fronds - 1) / 2) * .42;
    const len = 66 - Math.abs(i - (fronds - 1) / 2) * 9;
    const tx = x + Math.cos(ang) * len, ty = y - 4 + Math.sin(ang) * len;
    ctx.strokeStyle = '#3f7d4e'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x, y - 2);
    ctx.quadraticCurveTo(x + Math.cos(ang) * len * .6, y - 4 + Math.sin(ang) * len * .72, tx, ty); ctx.stroke();
    ctx.lineWidth = 1.7; ctx.strokeStyle = '#57a06a';
    for (let j = 2; j < 8; j++) {
      const t = j / 8, px = x + Math.cos(ang) * len * t, py = y - 4 + Math.sin(ang) * len * t * .96;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 10 + t * 4, py - 5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 10 - t * 4, py - 5); ctx.stroke();
      if (mut === 'fern-spores') {
        ctx.fillStyle = '#8a5a30';
        ctx.beginPath(); ctx.arc(px - 7, py - 4, 2, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(px + 7, py - 4, 2, 0, 7); ctx.fill();
      }
    }
  }
  ctx.restore();
}
