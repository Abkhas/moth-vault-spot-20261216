// THE MOTH VAULT — spot the re-pinning across 648 plates, 8,424 differences.
// Click either plate to mark a slip · H UV lamp −10s · Z loupe 2.2x ·
// C codex (36 kinds) · G vault wall (648) · N next plate · P pause.
import { W, H, PANEL, panelX, INK_BG } from './core/layout.js';
import { newHunt, demoHunt, remaining, RIVAL_EVERY } from './hunt/huntState.js';
import { drawFramedPlate } from './scene/renderPlate.js';
import { drawHeader } from './ui/header.js';
import { drawFooter } from './ui/footer.js';
import { drawBanner } from './ui/banner.js';
import { drawCodex } from './ui/codexView.js';
import { drawVault } from './ui/vaultView.js';
import { drawRings } from './hunt/rings.js';
import { drawUvHint } from './hint/uvLamp.js';
import { drawLoupe } from './hint/loupe.js';
import { Particles } from './feel/particles.js';
import { sfx } from './core/audio.js';
import { auditVault } from './validate/proof.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const particles = new Particles();
let plate = 214;
let state;
if (shot === 'cover') {
  // mid-hunt: 6 found, 1 lost to the needle, UV lamp lit, streak x3
  const probe = newHunt(214);
  const uvIdx = probe.data.diffs.findIndex((d, i) => i >= 7);
  state = demoHunt(214, [0, 1, 2, 3, 4, 5], [6],
    { score: 480, streak: 3, timeLeft: 167, rivalIn: 14, uvIndex: uvIdx });
} else if (shot === 'codex') {
  state = demoHunt(214, [0, 1, 2], [], { view: 'codex' });
} else if (shot === 'archive') {
  state = demoHunt(214, [0, 1, 2], [], { view: 'vault' });
} else if (shot === 'second') {
  plate = 517;
  state = demoHunt(517, [0, 1, 2, 3], [4],
    { score: 320, streak: 2, timeLeft: 121, rivalIn: 9 });
} else {
  state = newHunt(plate);
}
console.info('vault audit', auditVault());

function drawScene(c) {
  c.fillStyle = INK_BG; c.fillRect(0, 0, W, H);
  drawHeader(c, state);
  drawFramedPlate(c, state.data, 0, 'THE SPECIMEN');
  drawFramedPlate(c, state.data, 1, 'THE RE-PINNING');
  drawBanner(c, state);
  drawUvHint(c, state, performance.now() / 1000);
  drawRings(c, state, performance.now() / 1000);
  drawFooter(c, state);
  if (state.flash && performance.now() < state.flash.until) {
    c.save(); c.strokeStyle = '#c0392b'; c.lineWidth = 3;
    c.beginPath(); c.arc(state.flash.x, state.flash.y, 20, 0, 7); c.stroke();
    c.beginPath();
    c.moveTo(state.flash.x - 12, state.flash.y - 12); c.lineTo(state.flash.x + 12, state.flash.y + 12);
    c.moveTo(state.flash.x + 12, state.flash.y - 12); c.lineTo(state.flash.x - 12, state.flash.y + 12);
    c.stroke(); c.restore();
  }
  particles.draw(c);
  if (state.paused || state.over) {
    c.save(); c.fillStyle = 'rgba(6,10,8,.72)'; c.fillRect(0, 0, W, H);
    c.textAlign = 'center'; c.fillStyle = '#f2e6c8';
    c.font = '700 40px Georgia, serif';
    const title = state.paused ? 'THE VAULT HOLDS ITS BREATH'
      : state.over === 'win' ? 'PLATE PROVEN — EVERY SLIP NAMED'
      : 'THE VAULT SEALS SHUT';
    c.fillText(title, 512, 300);
    c.font = 'italic 18px Georgia, serif'; c.fillStyle = '#cbbd96';
    const sub = state.paused ? 'P to resume'
      : `${state.found.length} of 13 found · ${state.lost.length} re-pinned away · score ${state.score} · N for the next plate`;
    c.fillText(sub, 512, 338);
    c.restore();
  }
}
function frame() {
  if (state.view === 'codex') drawCodex(ctx);
  else if (state.view === 'vault') drawVault(ctx, state);
  else {
    ctx.save();
    if (state.shake > 0) ctx.translate((Math.random() - .5) * state.shake, (Math.random() - .5) * state.shake);
    drawScene(ctx);
    ctx.restore();
    drawLoupe(ctx, state, drawScene);
  }
}
let last = performance.now();
function tick(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!shot && state.view === 'hunt' && !state.paused && !state.over) {
    state.timeLeft -= dt;
    state.rivalIn -= dt;
    if (state.rivalIn <= 0) {
      state.rivalIn = RIVAL_EVERY;
      const left = remaining(state);
      if (left.length) {
        state.lost.push(left[Math.floor(Math.random() * left.length)]);
        state.streak = 0; sfx.rival();
        if (!remaining(state).length) endHunt();
      }
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; endHunt(); }
  }
  state.shake = Math.max(0, state.shake - dt * 26);
  particles.step(dt);
  frame();
  requestAnimationFrame(tick);
}
function endHunt() {
  state.over = state.lost.length === 0 && state.found.length === 13 ? 'win' : 'sealed';
  if (state.over === 'win') { state.score += Math.ceil(state.timeLeft) * 2; sfx.win(); }
  else sfx.lose();
}
function toCanvas(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
}
canvas.addEventListener('mousemove', (e) => { state.mouse = toCanvas(e); });
canvas.addEventListener('click', (e) => {
  const p = toCanvas(e);
  if (state.view !== 'hunt') { state.view = 'hunt'; return; }
  if (state.paused || state.over) return;
  for (const side of [0, 1]) {
    const lx = p.x - panelX(side), ly = p.y - PANEL.y;
    if (lx < 0 || ly < 0 || lx > PANEL.size || ly > PANEL.size) continue;
    const hit = remaining(state).find((d) => Math.hypot(d.x - lx, d.y - ly) < 38);
    if (hit) {
      state.found.push(hit);
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.score += 80 * Math.max(1, state.streak);
      if (state.uv?.diff === hit) state.uv = null;
      particles.burst(panelX(side) + hit.x, PANEL.y + hit.y);
      sfx.found(state.streak);
      if (!remaining(state).length) endHunt();
    } else {
      state.wrong += 1; state.streak = 0; state.timeLeft = Math.max(0, state.timeLeft - 5);
      state.shake = 7; state.flash = { x: p.x, y: p.y, until: performance.now() + 650 };
      sfx.wrong();
    }
    return;
  }
});
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'c') state.view = state.view === 'codex' ? 'hunt' : 'codex';
  else if (k === 'g') state.view = state.view === 'vault' ? 'hunt' : 'vault';
  else if (k === 'p') state.paused = !state.paused;
  else if (k === 'z') state.loupe = !state.loupe;
  else if (k === 'n') { plate = (plate % 648) + 1; const v = state.view; state = newHunt(plate); state.view = v === 'vault' ? 'vault' : 'hunt'; }
  else if (k === 'h' && state.view === 'hunt' && !state.over) {
    const left = remaining(state);
    if (left.length) {
      state.timeLeft = Math.max(0, state.timeLeft - 10);
      state.uv = { diff: left[Math.floor(Math.random() * left.length)],
        until: performance.now() / 1000 + 4 };
      sfx.uv();
    }
  }
});
requestAnimationFrame(tick);
