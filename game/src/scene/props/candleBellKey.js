// Candle, bell jar and vault key — mutations: drip, flame lean, cocoons, stand, teeth.
export function drawCandle(ctx, mut) {
  const x = 402, y = 330;
  ctx.save();
  const glow = ctx.createRadialGradient(x, y - 58, 2, x, y - 58, 54);
  glow.addColorStop(0, 'rgba(255,190,100,.45)'); glow.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y - 58, 54, 0, 7); ctx.fill();
  ctx.fillStyle = '#8a6a2e';
  ctx.beginPath(); ctx.ellipse(x, y + 26, 24, 6, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - 3, y + 2, 6, 24);
  const wg = ctx.createLinearGradient(x - 12, 0, x + 12, 0);
  wg.addColorStop(0, '#d9c9a0'); wg.addColorStop(.5, '#f6ecd2'); wg.addColorStop(1, '#c4ae80');
  ctx.fillStyle = wg; ctx.fillRect(x - 12, y - 42, 24, 46);
  ctx.beginPath(); ctx.ellipse(x, y - 42, 12, 4, 0, 0, 7); ctx.fillStyle = '#fbf4de'; ctx.fill();
  if (mut === 'candle-drip') {
    ctx.fillStyle = '#f6ecd2';
    ctx.beginPath(); ctx.ellipse(x + 9, y - 24, 4, 19, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 9, y - 4, 4.6, 0, 7); ctx.fill();
  }
  const lean = mut === 'candle-flame' ? -9 : 2;
  const fg = ctx.createLinearGradient(0, y - 72, 0, y - 42);
  fg.addColorStop(0, '#fff3c0'); fg.addColorStop(.6, '#ffb84d'); fg.addColorStop(1, '#e06a1e');
  ctx.fillStyle = fg;
  ctx.beginPath(); ctx.moveTo(x + lean, y - 72);
  ctx.quadraticCurveTo(x + 8, y - 56, x + 4, y - 44);
  ctx.quadraticCurveTo(x, y - 40, x - 4, y - 44);
  ctx.quadraticCurveTo(x - 7, y - 56, x + lean, y - 72); ctx.fill();
  ctx.restore();
}
export function drawBellJar(ctx, mut) {
  const x = 392, y = 392;
  ctx.save();
  ctx.fillStyle = '#4a3016'; ctx.fillRect(x - 38, y + 34, 76, 9);
  ctx.fillStyle = '#8a6a2e';
  const feet = mut === 'belljar-stand' ? [-30] : [-30, 30];
  for (const dx of feet) { ctx.beginPath(); ctx.arc(x + dx, y + 47, 5, 0, 7); ctx.fill(); }
  const cocoons = mut === 'belljar-cocoons' ? 1 : 2;
  const spots = [[-14, 16, '#c8b088'], [15, 20, '#a8c8b8']];
  for (let i = 0; i < cocoons; i++) {
    const [dx, dy, col] = spots[i];
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(x + dx, y + dy, 12, 17, dx * .01, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(70,50,25,.5)'; ctx.lineWidth = 1.6;
    for (let j = -2; j <= 2; j++) {
      ctx.beginPath(); ctx.ellipse(x + dx, y + dy + j * 6, 11, 3.4, 0, .2, Math.PI - .2); ctx.stroke();
    }
  }
  ctx.strokeStyle = '#5a7a4a'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x - 14, y + 2); ctx.quadraticCurveTo(x - 20, y - 22, x - 8, y - 34); ctx.stroke();
  ctx.fillStyle = 'rgba(190,220,205,.14)';
  ctx.strokeStyle = 'rgba(220,235,220,.6)'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x - 34, y + 34); ctx.lineTo(x - 34, y - 8);
  ctx.arc(x, y - 8, 34, Math.PI, 0); ctx.lineTo(x + 34, y + 34);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - 48, 6, 0, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 24, y - 26); ctx.quadraticCurveTo(x - 28, y + 2, x - 24, y + 24); ctx.stroke();
  ctx.restore();
}
export function drawKey(ctx, mut) {
  const x = 332, y = 428;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.5);
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-26, 0, 13, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(38, 0); ctx.stroke();
  const teeth = mut === 'key-teeth' ? 2 : 3;
  ctx.lineWidth = 5;
  for (let i = 0; i < teeth; i++) {
    ctx.beginPath(); ctx.moveTo(18 + i * 10, 0); ctx.lineTo(18 + i * 10, 13 - i * 2); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,240,200,.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-12, -2); ctx.lineTo(36, -2); ctx.stroke();
  ctx.restore();
}
