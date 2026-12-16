// Renders one plate (original or re-pinned copy) into its gold frame.
// The copy differs only where the plate's 13 named kinds say it does.
import { PANEL, panelX } from '../core/layout.js';
import { mutationOf } from '../data/plates.js';
import { drawBackdrop } from './backdrop.js';
import { drawMothHero } from './props/mothHero.js';
import { drawAntennae } from './props/antennae.js';
import { drawWindow } from './props/windowMoon.js';
import { drawLamp, drawFern } from './props/lampFern.js';
import { drawJar, drawBooks } from './props/jarsBooks.js';
import { drawCandle, drawBellJar, drawKey } from './props/candleBellKey.js';
import { drawTag, drawRibbon } from './props/tagRibbon.js';
import { drawSmallMoth, drawShelfMoth } from './props/smallMoths.js';
import { drawLabel, drawPinRow, drawCocoonSprig, drawLeafSprig } from './props/labelPinsSprigs.js';

export function drawPlateScene(ctx, data, isCopy) {
  const mut = (el) => (isCopy ? mutationOf(data, el) : null);
  const pal = { wing: data.drawer.wing, wingDeep: data.drawer.wingDeep,
    ink: data.drawer.ink, cream: data.drawer.cream };
  drawBackdrop(ctx, data.seed);
  drawWindow(ctx, mut('moon') || mut('stars'));
  drawTag(ctx, mut('tag'), data.plate);
  drawRibbon(ctx, mut('ribbon'));
  drawLamp(ctx, mut('lamp'));
  drawFern(ctx, mut('fern'));
  drawJar(ctx, mut('jar'));
  drawBooks(ctx, mut('books'));
  drawCocoonSprig(ctx, null);
  drawLeafSprig(ctx, mut('leaf'));
  drawBellJar(ctx, mut('belljar'));
  drawCandle(ctx, mut('candle'));
  drawShelfMoth(ctx, mut('shelfmoth'));
  drawSmallMoth(ctx, mut('smallmoth'));
  drawMothHero(ctx, pal, mut('eyespots') || mut('wingband') || mut('body'));
  drawAntennae(ctx, mut('antenna'));
  drawLabel(ctx, mut('label'), data);
  drawPinRow(ctx, mut('pinrow'));
  drawKey(ctx, mut('key'));
}

export function drawFramedPlate(ctx, data, side, plaque) {
  const x = panelX(side), y = PANEL.y, s = PANEL.size;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#0a100e'; ctx.fillRect(x - 5, y - 5, s + 10, s + 10);
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, s, s); ctx.clip();
  ctx.translate(x, y);
  drawPlateScene(ctx, data, side === 1);
  ctx.restore();
  // double gold frame with corner ornaments
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 4; ctx.strokeRect(x - 3, y - 3, s + 6, s + 6);
  ctx.strokeStyle = 'rgba(216,186,114,.55)'; ctx.lineWidth = 1.6;
  ctx.strokeRect(x + 3, y + 3, s - 6, s - 6);
  ctx.fillStyle = '#e9cd82';
  for (const [cx, cy] of [[x - 3, y - 3], [x + s + 3, y - 3], [x - 3, y + s + 3], [x + s + 3, y + s + 3]]) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI / 4);
    ctx.fillRect(-5, -5, 10, 10); ctx.restore();
  }
  // plaque over the lower border
  ctx.font = '700 12px Georgia, serif';
  const tw = ctx.measureText(plaque).width + 30;
  const px = x + s / 2 - tw / 2, py = y + s - 9;
  ctx.fillStyle = '#14100a';
  ctx.beginPath(); ctx.roundRect(px, py, tw, 19, 4); ctx.fill();
  ctx.strokeStyle = '#8a7440'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#e9cd82'; ctx.textAlign = 'center';
  ctx.fillText(plaque, x + s / 2, py + 14);
  ctx.restore();
}
