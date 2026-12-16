// The great specimen moth — layered wings, eyespots, gold band, fuzzy thorax.
// Mutations: eyespot count/hue, wing band/edge, body bands/crest.
// The Pin-Keeper's gold is one ink across band, eyespots and body bands, so a
// re-pinned copy that loses it anywhere reads as the same single slip.
const PIN_GOLD = '#e9cd82';
export function drawMothHero(ctx, pal, mut) {
  const cx = 228, cy = 212;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  for (const s of [-1, 1]) {
    // upper wing
    let g = ctx.createLinearGradient(cx, cy - 90, cx + s * 150, cy + 30);
    g.addColorStop(0, pal.cream); g.addColorStop(.55, pal.wing); g.addColorStop(1, pal.wingDeep);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 42);
    ctx.bezierCurveTo(cx + s * 70, cy - 108, cx + s * 152, cy - 96, cx + s * 158, cy - 34);
    ctx.bezierCurveTo(cx + s * 160, cy + 18, cx + s * 84, cy + 34, cx, cy + 18);
    ctx.closePath(); ctx.fill();
    // lower wing
    g = ctx.createLinearGradient(cx, cy, cx + s * 120, cy + 110);
    g.addColorStop(0, pal.wing); g.addColorStop(1, pal.wingDeep);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 8);
    ctx.bezierCurveTo(cx + s * 96, cy + 6, cx + s * 132, cy + 52, cx + s * 108, cy + 96);
    ctx.bezierCurveTo(cx + s * 86, cy + 132, cx + s * 30, cy + 118, cx, cy + 74);
    ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    // wing veins
    ctx.strokeStyle = 'rgba(60,35,15,.35)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(cx + s * 8, cy - 30 + i * 6);
      ctx.quadraticCurveTo(cx + s * 80, cy - 66 + i * 22, cx + s * (140 - i * 9), cy - 44 + i * 20);
      ctx.stroke();
    }
    // speckled dusting across both wings, denser toward the rim
    ctx.fillStyle = 'rgba(90,55,25,.4)';
    const dust = [[60,-72],[92,-84],[124,-62],[142,-22],[118,14],[74,-30],[44,6],[96,52],[128,66],[66,84],[104,96],[40,44]];
    for (const [dx, dy] of dust) {
      ctx.beginPath(); ctx.arc(cx + s * dx, cy + dy, 2.6, 0, 7); ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,246,221,.55)';
    for (const [dx, dy] of [[76,-58],[110,-40],[58,26],[88,74]]) {
      ctx.beginPath(); ctx.arc(cx + s * dx, cy + dy, 2, 0, 7); ctx.fill();
    }
    // scalloped rim (mutation: fewer scallops)
    const scallops = mut === 'wing-edge' ? 5 : 7;
    ctx.fillStyle = pal.ink;
    for (let i = 0; i < scallops; i++) {
      const t = i / (scallops - 1);
      ctx.beginPath();
      ctx.arc(cx + s * (146 - t * 34), cy - 52 + t * 96, 5.5, 0, 7); ctx.fill();
    }
    // gold band (mutation: lifted away)
    if (mut !== 'wing-band') {
      ctx.strokeStyle = PIN_GOLD; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx + s * 26, cy + 62);
      ctx.quadraticCurveTo(cx + s * 78, cy + 52, cx + s * 112, cy + 76); ctx.stroke();
      ctx.strokeStyle = 'rgba(90,60,20,.6)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx + s * 26, cy + 67);
      ctx.quadraticCurveTo(cx + s * 78, cy + 57, cx + s * 112, cy + 81); ctx.stroke();
    }
    // eyespots (mutation: count 4->3, or violet rings)
    const eyes = mut === 'eyespot-count' ? 3 : 4;
    const spots = [[104, -46, 17], [128, 2, 13], [82, 34, 11], [52, -66, 9]];
    for (let i = 0; i < eyes; i++) {
      const [dx, dy, r] = spots[i];
      ctx.beginPath(); ctx.arc(cx + s * dx, cy + dy, r, 0, 7);
      ctx.fillStyle = mut === 'eyespot-hue' ? '#8a5fc0' : PIN_GOLD; ctx.fill();
      ctx.beginPath(); ctx.arc(cx + s * dx, cy + dy, r * .66, 0, 7);
      ctx.fillStyle = pal.wingDeep; ctx.fill();
      ctx.beginPath(); ctx.arc(cx + s * dx, cy + dy, r * .34, 0, 7);
      ctx.fillStyle = '#160f08'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx + s * dx - 3, cy + dy - 3, r * .14, 0, 7);
      ctx.fillStyle = '#fff6dd'; ctx.fill();
    }
  }
  // thorax + abdomen (mutations: bands 5->4, crimson crest)
  const bg = ctx.createLinearGradient(cx - 20, cy - 60, cx + 20, cy + 110);
  bg.addColorStop(0, '#6b4a26'); bg.addColorStop(.5, '#4a3016'); bg.addColorStop(1, '#2c1c0c');
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.ellipse(cx, cy + 22, 21, 78, 0, 0, 7); ctx.fill();
  const bands = mut === 'body-bands' ? 4 : 5;
  ctx.strokeStyle = '#e9cd82'; ctx.lineWidth = 3;
  for (let i = 0; i < bands; i++) {
    ctx.beginPath();
    ctx.ellipse(cx, cy - 6 + i * 22, 19 - i, 7, 0, .25, Math.PI - .25); ctx.stroke();
  }
  ctx.fillStyle = mut === 'body-crest' ? '#b03040' : '#8a6a38';
  ctx.beginPath(); ctx.ellipse(cx, cy - 52, 17, 20, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#160f08';
  ctx.beginPath(); ctx.arc(cx - 8, cy - 56, 4.6, 0, 7); ctx.arc(cx + 8, cy - 56, 4.6, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff6dd';
  ctx.beginPath(); ctx.arc(cx - 9.5, cy - 58, 1.6, 0, 7); ctx.arc(cx + 6.5, cy - 58, 1.6, 0, 7); ctx.fill();
  ctx.restore();
}
