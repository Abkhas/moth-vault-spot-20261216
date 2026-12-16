// Plate label, brass pin row, cocoon sprig, leaf sprig — seal/count mutations.
export function drawLabel(ctx, mut, data) {
  const x = 228, y = 398;
  ctx.save();
  ctx.fillStyle = '#e9dcba';
  ctx.beginPath(); ctx.roundRect(x - 86, y - 24, 172, 50, 6); ctx.fill();
  ctx.strokeStyle = '#8a7440'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(138,116,64,.55)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect(x - 80, y - 18, 160, 38, 4); ctx.stroke();
  ctx.fillStyle = '#3a2c14'; ctx.textAlign = 'center';
  ctx.font = 'italic 700 15px Georgia, serif';
  ctx.fillText(data.name, x - 14, y - 2);
  ctx.font = '10px Georgia, serif'; ctx.fillStyle = '#6b5836';
  ctx.fillText(`Plate ${data.plate} · ${data.drawer.name} drawer`, x - 14, y + 15);
  // wax seal (mutation: blackened)
  ctx.beginPath(); ctx.arc(x + 66, y + 2, 13, 0, 7);
  ctx.fillStyle = mut === 'label-seal' ? '#1c1c22' : '#a02838'; ctx.fill();
  ctx.beginPath(); ctx.arc(x + 66, y + 2, 9, 0, 7);
  ctx.strokeStyle = 'rgba(255,220,180,.65)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#f2e6c8'; ctx.font = '700 11px Georgia, serif';
  ctx.fillText('M', x + 66, y + 6);
  ctx.restore();
}
export function drawPinRow(ctx, mut) {
  const y = 436;
  ctx.save();
  ctx.fillStyle = '#3c2a16'; ctx.fillRect(158, y + 8, 140, 7);
  const n = mut === 'pinrow-count' ? 5 : 6;
  const cols = ['#c0392b', '#e9cd82', '#2471a3', '#27ae60', '#e9cd82', '#8e44ad'];
  for (let i = 0; i < n; i++) {
    const x = 172 + i * 23;
    ctx.strokeStyle = '#d8d8e0'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.lineTo(x, y + 10); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y - 15, 5.4, 0, 7); ctx.fillStyle = cols[i]; ctx.fill();
    ctx.beginPath(); ctx.arc(x - 1.8, y - 17, 1.8, 0, 7); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
  }
  ctx.restore();
}
export function drawCocoonSprig(ctx, mut) {
  const x = 148, y = 352;
  ctx.save();
  ctx.strokeStyle = '#5a7a4a'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 26, y + 44);
  ctx.quadraticCurveTo(x - 6, y, x + 18, y - 42); ctx.stroke();
  const spots = [[-12, 18], [2, -8], [14, -30]];
  for (const [dx, dy] of spots) {
    ctx.fillStyle = '#d8c096';
    ctx.beginPath(); ctx.ellipse(x + dx, y + dy, 10, 15, .4, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(70,50,25,.5)'; ctx.lineWidth = 1.4;
    for (let j = -2; j <= 2; j++) {
      ctx.beginPath(); ctx.ellipse(x + dx, y + dy + j * 5.4, 9, 3, .4, .2, Math.PI - .2); ctx.stroke();
    }
  }
  ctx.fillStyle = '#57a06a';
  ctx.beginPath(); ctx.ellipse(x - 24, y + 26, 15, 7, -.7, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 26, y - 18, 14, 6.4, .7, 0, 7); ctx.fill();
  ctx.restore();
}
export function drawLeafSprig(ctx, mut) {
  const x = 330, y = 324;
  ctx.save();
  ctx.strokeStyle = '#4a6a3a'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y + 48);
  ctx.quadraticCurveTo(x - 6, y, x + 4, y - 48); ctx.stroke();
  const n = mut === 'leaf-count' ? 3 : 4;
  const spots = [[-24, -30, -.8], [24, -16, .8], [-24, 2, -.8], [24, 16, .8]];
  for (let i = 0; i < n; i++) {
    const [dx, dy, rot] = spots[i];
    const g = ctx.createLinearGradient(x, y + dy - 12, x + dx, y + dy + 12);
    g.addColorStop(0, '#6ab07a'); g.addColorStop(1, '#2e5a3a');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x + dx, y + dy, 24, 11, rot, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(220,240,210,.5)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x + dx - Math.cos(rot) * 20, y + dy - Math.sin(rot) * 20);
    ctx.lineTo(x + dx + Math.cos(rot) * 20, y + dy + Math.sin(rot) * 20); ctx.stroke();
  }
  ctx.restore();
}
