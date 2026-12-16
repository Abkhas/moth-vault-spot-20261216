// Gold dust bursts where a slip is caught.
export class Particles {
  constructor() { this.list = []; }
  burst(x, y) {
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * Math.PI * 2, v = 30 + Math.random() * 90;
      this.list.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 26,
        life: .8 + Math.random() * .5, age: 0, r: 1.4 + Math.random() * 2.4 });
    }
  }
  step(dt) {
    for (const p of this.list) { p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 130 * dt; }
    this.list = this.list.filter((p) => p.age < p.life);
  }
  draw(ctx) {
    ctx.save(); ctx.fillStyle = '#e9cd82';
    for (const p of this.list) {
      ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
}
