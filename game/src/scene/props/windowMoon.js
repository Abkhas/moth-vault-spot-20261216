// Arched vault window, moon and stars — mutations: phase, crater, star count/cross.
export function drawWindow(ctx, mut, seedRand) {
  const cx = 228;
  ctx.save();
  const g = ctx.createLinearGradient(0, 18, 0, 190);
  g.addColorStop(0, '#0d2233'); g.addColorStop(1, '#173a3a');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(cx - 118, 196); ctx.lineTo(cx - 118, 96);
  ctx.arc(cx, 96, 118, Math.PI, 0); ctx.lineTo(cx + 118, 196); ctx.closePath(); ctx.fill();
  ctx.clip();
  // stars
  const stars = mut === 'star-count' ? 5 : 8;
  const pts = [[150,52],[196,34],[262,44],[306,70],[176,84],[286,104],[138,112],[228,66]];
  ctx.fillStyle = '#f6ead0';
  pts.slice(0, stars).forEach(([x, y], i) => {
    ctx.beginPath(); ctx.arc(x, y, i === 3 ? 3 : 2, 0, 7); ctx.fill();
    if (i === 3 && mut !== 'star-cross') {
      ctx.strokeStyle = '#f6ead0'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x + 9, y);
      ctx.moveTo(x, y - 9); ctx.lineTo(x, y + 9); ctx.stroke();
    }
  });
  ctx.restore();
  // the moon hangs over the drawer's top-left corner, clear of the arch
  ctx.save();
  const halo = ctx.createRadialGradient(66, 66, 8, 66, 66, 58);
  halo.addColorStop(0, 'rgba(253,243,216,.35)'); halo.addColorStop(1, 'rgba(253,243,216,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(66, 66, 58, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(66, 66, 27, 0, 7);
  const mg = ctx.createRadialGradient(56, 56, 4, 66, 66, 29);
  mg.addColorStop(0, '#fdf3d8'); mg.addColorStop(1, '#d9bd7e');
  ctx.fillStyle = mg; ctx.fill();
  ctx.fillStyle = 'rgba(140,110,60,.35)';
  ctx.beginPath(); ctx.arc(56, 76, 5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(76, 54, 3.6, 0, 7); ctx.fill();
  if (mut === 'moon-phase') {
    ctx.beginPath(); ctx.arc(82, 58, 24, 0, 7); ctx.fillStyle = '#132b24'; ctx.fill();
  }
  if (mut === 'moon-crater') {
    ctx.fillStyle = 'rgba(140,110,60,.6)';
    ctx.beginPath(); ctx.arc(74, 78, 7, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(58, 52, 4.5, 0, 7); ctx.fill();
  }
  ctx.restore();
  // arch frame + mullions
  ctx.save(); ctx.strokeStyle = '#8a7440'; ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx - 118, 196); ctx.lineTo(cx - 118, 96);
  ctx.arc(cx, 96, 118, Math.PI, 0); ctx.lineTo(cx + 118, 196); ctx.stroke();
  ctx.lineWidth = 2.4; ctx.strokeStyle = 'rgba(138,116,64,.7)';
  ctx.beginPath(); ctx.moveTo(cx, -22 + 44); ctx.lineTo(cx, 196); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - 118, 128); ctx.lineTo(cx + 118, 128); ctx.stroke();
  ctx.restore();
}
