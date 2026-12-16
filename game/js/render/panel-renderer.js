// One panel of the pair: sky, stars, hero, street, lanterns, moths and
// the difference elements. The lie panel differs only at the 8 slots.
import { rng } from '../rng/seeded-deterministic.js';
import { drawHero, lantern } from '../heroes/10-giant-heroes.js';
import { drawDifference, drawMoon, drawMoth } from './difference-elements.js';
import { darkness } from '../lantern/wrong-tap-puts-out-a-lantern.js';

export function drawPanel(ctx, panel, state, lie, time) {
  const { scene } = state;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 18); ctx.clip();
  const sky = ctx.createLinearGradient(0, panel.y, 0, panel.y + panel.h);
  sky.addColorStop(0, scene.sky.top);
  sky.addColorStop(0.55, scene.sky.mid);
  sky.addColorStop(1, scene.sky.low);
  ctx.fillStyle = sky;
  ctx.fillRect(panel.x, panel.y, panel.w, panel.h);
  // stars, identical in both panels
  const r = rng(1234 + scene.index * 77);
  ctx.fillStyle = 'rgba(255,248,231,.9)';
  for (let i = 0; i < 90; i++) {
    const sx = panel.x + r() * panel.w, sy = panel.y + r() * panel.h * 0.55;
    const sr = 1 + r() * 2.2;
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
  }
  // distant roofs
  ctx.fillStyle = 'rgba(26,18,48,.55)';
  const r2 = rng(555 + scene.index);
  for (let x = 0; x < panel.w; x += 54) {
    const hh = 60 + r2() * 70;
    ctx.fillRect(panel.x + x, panel.y + panel.h - 120 - hh, 50, hh + 40);
    ctx.beginPath();
    ctx.moveTo(panel.x + x - 4, panel.y + panel.h - 120 - hh);
    ctx.lineTo(panel.x + x + 25, panel.y + panel.h - 150 - hh);
    ctx.lineTo(panel.x + x + 54, panel.y + panel.h - 120 - hh);
    ctx.fill();
  }
  // hero, sash is the signature difference
  drawHero(ctx, scene.hero.id, panel.x + 306, panel.y + 478, 440,
    lie ? '#12b5a5' : '#e0232e');
  // street
  ctx.fillStyle = '#3a2b52';
  ctx.fillRect(panel.x, panel.y + 470, panel.w, 42);
  ctx.fillStyle = 'rgba(255,209,102,.35)';
  ctx.fillRect(panel.x, panel.y + 470, panel.w, 5);
  // six street lanterns: wrong taps put them out, left to right
  for (let i = 0; i < 7; i++) {
    const lx = panel.x + 52 + i * 86;
    const lit = i < state.lanterns;
    lantern(ctx, lx, panel.y + 446, 17, lit ? '#ffd166' : '#4a4560');
    if (lit) {
      const g = ctx.createRadialGradient(lx, panel.y + 446, 4, lx, panel.y + 446, 52);
      g.addColorStop(0, 'rgba(255,209,102,.4)');
      g.addColorStop(1, 'rgba(255,209,102,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(lx, panel.y + 446, 52, 0, Math.PI * 2); ctx.fill();
    }
  }
  // difference elements (moon and sash handled specially)
  for (const d of state.diffs) {
    if (d.kind === 'sash') continue;
    if (d.kind === 'moon') drawMoon(ctx, panel.x + d.x, panel.y + d.y, 42, lie);
    else drawDifference(ctx, d.kind, panel.x + d.x, panel.y + d.y, 36, lie);
  }
  // moth decoys, identical in both panels, gently flapping
  for (const m of state.decoys) {
    drawMoth(ctx, panel.x + m.x, panel.y + m.y + Math.sin(time * 2 + m.x) * 5, 26,
      Math.sin(time * 9 + m.x));
  }
  // darkness creeps in as lanterns die
  const dark = darkness(state);
  if (dark > 0.05) {
    ctx.fillStyle = `rgba(8,6,24,${(dark * 0.42).toFixed(3)})`;
    ctx.fillRect(panel.x, panel.y, panel.w, panel.h);
  }
  // panel label
  ctx.fillStyle = lie ? '#b3232a' : '#1d7a4f';
  ctx.beginPath(); ctx.roundRect(panel.x + panel.w / 2 - 92, panel.y + 10, 184, 34, 10); ctx.fill();
  ctx.fillStyle = '#fff8e7';
  ctx.font = '900 20px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(panel.label, panel.x + panel.w / 2, panel.y + 28);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,248,231,.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 18); ctx.stroke();
}
