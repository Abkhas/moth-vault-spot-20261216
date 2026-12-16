// Drawer backdrop — deep teal shadow, wood sides, dust motes, shelf lines.
import { rng } from '../core/rng.js';
export function drawBackdrop(ctx, seed) {
  const g = ctx.createLinearGradient(0, 0, 0, 457);
  g.addColorStop(0, '#16302a'); g.addColorStop(.55, '#10241f'); g.addColorStop(1, '#0a1713');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 457, 457);
  const glow = ctx.createRadialGradient(228, 205, 30, 228, 205, 300);
  glow.addColorStop(0, 'rgba(240,205,130,.16)'); glow.addColorStop(1, 'rgba(240,205,130,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 457, 457);
  // drawer wood sides
  for (const x of [0, 441]) {
    const wg = ctx.createLinearGradient(x, 0, x + 16, 0);
    wg.addColorStop(0, '#2c1e10'); wg.addColorStop(.5, '#4a341c'); wg.addColorStop(1, '#241809');
    ctx.fillStyle = wg; ctx.fillRect(x, 0, 16, 457);
  }
  ctx.fillStyle = '#241809'; ctx.fillRect(0, 441, 457, 16);
  ctx.fillStyle = 'rgba(216,186,114,.35)'; ctx.fillRect(16, 0, 1.6, 457); ctx.fillRect(439, 0, 1.6, 457);
  // shelf lines
  ctx.fillStyle = 'rgba(0,0,0,.35)';
  ctx.fillRect(16, 238, 425, 3); ctx.fillRect(16, 418, 425, 3);
  ctx.fillStyle = 'rgba(216,186,114,.14)';
  ctx.fillRect(16, 241, 425, 1.4); ctx.fillRect(16, 421, 425, 1.4);
  // dust motes, seeded per plate, identical on both copies
  const rand = rng(seed);
  ctx.fillStyle = 'rgba(246,234,208,.5)';
  for (let i = 0; i < 46; i++) {
    ctx.globalAlpha = .12 + rand() * .4;
    ctx.beginPath(); ctx.arc(24 + rand() * 409, 16 + rand() * 420, .8 + rand() * 1.5, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // vignette
  const v = ctx.createRadialGradient(228, 228, 190, 228, 228, 340);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.42)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, 457, 457);
}
