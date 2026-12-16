// Specimen jar and ledger stack — mutations: jar moths, cork seal, spines, tilt.
export function drawJar(ctx, mut) {
  const x = 70, y = 366;
  ctx.save();
  ctx.fillStyle = 'rgba(190,220,205,.16)';
  ctx.strokeStyle = 'rgba(220,235,220,.55)'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x - 30, y - 42); ctx.lineTo(x + 30, y - 42);
  ctx.quadraticCurveTo(x + 36, y + 30, x + 24, y + 46);
  ctx.lineTo(x - 24, y + 46); ctx.quadraticCurveTo(x - 36, y + 30, x - 30, y - 42);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // cork (+ wax seal mutation)
  ctx.fillStyle = '#b08a54'; ctx.fillRect(x - 24, y - 58, 48, 17);
  ctx.fillStyle = '#96703e'; ctx.fillRect(x - 24, y - 58, 48, 5);
  if (mut === 'jar-cork') {
    ctx.fillStyle = '#a02838';
    ctx.beginPath(); ctx.arc(x + 12, y - 49, 8, 0, 7); ctx.fill();
    ctx.fillStyle = '#c84858'; ctx.beginPath(); ctx.arc(x + 10, y - 52, 3, 0, 7); ctx.fill();
  }
  // moths inside (mutation: 3 -> 2)
  const moths = mut === 'jar-moths' ? 2 : 3;
  const spots = [[-13, -14, '#e8c877'], [12, 4, '#c8a8e8'], [-6, 26, '#a8d8c8']];
  for (let i = 0; i < moths; i++) {
    const [dx, dy, col] = spots[i];
    ctx.fillStyle = col;
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(x + dx + s * 9, y + dy, 10, 6, s * .6, 0, 7); ctx.fill();
    }
    ctx.fillStyle = '#3a2812';
    ctx.beginPath(); ctx.ellipse(x + dx, y + dy + 2, 3, 8, 0, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 22, y - 30); ctx.quadraticCurveTo(x - 27, y + 4, x - 20, y + 32); ctx.stroke();
  ctx.restore();
}
export function drawBooks(ctx, mut) {
  const x = 82, y = 448;
  ctx.save();
  const cols = ['#6b2e35', '#2e4a3a', '#31456b', '#7a5a24'];
  const n = mut === 'book-spines' ? 3 : 4;
  for (let i = 0; i < n; i++) {
    const bx = x - 44 + i * 23, bh = 52 - (i % 2) * 7;
    ctx.save();
    if (i === 1 && mut !== 'book-tilt') { ctx.translate(bx + 10, y); ctx.rotate(-.13); ctx.translate(-bx - 10, -y); }
    ctx.fillStyle = cols[i]; ctx.fillRect(bx, y - bh, 20, bh);
    ctx.fillStyle = 'rgba(233,205,130,.85)';
    ctx.fillRect(bx + 3, y - bh + 8, 14, 2.4); ctx.fillRect(bx + 3, y - 14, 14, 2.4);
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(bx + 16, y - bh, 4, bh);
    ctx.restore();
  }
  ctx.restore();
}
