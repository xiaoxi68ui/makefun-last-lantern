// WebAudio bells: a bright chime ladder for finds, a low thud and a
// sputter for a lantern going out. No audio files, all synthesized.
let ctx = null;
function ac() {
  if (!ctx && typeof AudioContext !== 'undefined') ctx = new AudioContext();
  if (ctx?.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', gain = 0.12) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(); const g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
export const sound = {
  find(streak = 1) { const base = 620 * Math.pow(1.059, Math.min(streak, 8)); tone(base, 0, 0.35); tone(base * 1.5, 0.06, 0.4); },
  miss() { tone(140, 0, 0.3, 'triangle', 0.16); tone(96, 0.05, 0.4, 'sine', 0.14); },
  bank() { tone(880, 0, 0.25); tone(1174, 0.08, 0.35); },
  tool() { tone(520, 0, 0.2, 'triangle'); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.12, 0.5)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.5, 'triangle')); },
};
