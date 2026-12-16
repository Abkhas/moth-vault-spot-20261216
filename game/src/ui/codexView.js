// The Pin-Keeper's Codex — all 36 re-pinning kinds on one sheet (C).
import { KINDS } from '../data/kinds/index.js';
import { GOLD, CREAM } from '../core/layout.js';
export function drawCodex(ctx) {
  ctx.save();
  ctx.fillStyle = '#0a100e'; ctx.fillRect(0, 0, 1024, 640);
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD; ctx.font = '700 30px Georgia, serif';
  ctx.fillText("THE PIN-KEEPER'S CODEX", 512, 46);
  ctx.font = 'italic 15px Georgia, serif'; ctx.fillStyle = '#cbbd96';
  ctx.fillText('36 kinds of re-pinning · 648 plates · 8,424 differences · every slip named in the Curator’s Log', 512, 70);
  KINDS.forEach((k, i) => {
    const col = i % 6, row = Math.floor(i / 6);
    const x = 43 + col * 158, y = 88 + row * 86;
    ctx.fillStyle = '#14211c';
    ctx.beginPath(); ctx.roundRect(x, y, 148, 76, 9); ctx.fill();
    ctx.strokeStyle = 'rgba(216,186,114,.45)'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#8a7440'; ctx.font = '700 11px Georgia, serif';
    ctx.fillText(String(i + 1).padStart(2, '0'), x + 10, y + 19);
    ctx.fillStyle = CREAM; ctx.font = '700 14.5px Georgia, serif';
    ctx.fillText(k.name, x + 32, y + 20);
    ctx.font = 'italic 11.5px Georgia, serif'; ctx.fillStyle = '#cbbd96';
    const words = k.log.split(' ');
    let line = '', ly = y + 40;
    for (const word of words) {
      if (ctx.measureText(line + word).width > 128) { ctx.fillText(line, x + 10, ly); ly += 15; line = ''; }
      line += word + ' ';
    }
    ctx.fillText(line, x + 10, ly);
  });
  ctx.textAlign = 'center'; ctx.fillStyle = '#9a8a68'; ctx.font = '13px Georgia, serif';
  ctx.fillText('C or click to return to the plate', 512, 626);
  ctx.restore();
}
