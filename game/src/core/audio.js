// Tiny WebAudio cues — a pin chime, a paper tear, the vault bell. No assets.
let ac = null;
function ctx() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
function tone(freq, dur, type = 'sine', gain = .12, slide = 0) {
  const a = ctx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), a.currentTime + dur);
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + dur);
  o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + dur);
}
export const sfx = {
  found: (streak) => { tone(880 + streak * 90, .18); tone(1320 + streak * 90, .24, 'sine', .07); },
  wrong: () => tone(180, .22, 'sawtooth', .06, -70),
  rival: () => tone(340, .3, 'triangle', .1, -160),
  uv: () => tone(1560, .3, 'sine', .05, 500),
  win: () => [660, 880, 1100, 1320].forEach((f, i) => setTimeout(() => tone(f, .4), i * 130)),
  lose: () => tone(220, .8, 'triangle', .12, -120),
};
