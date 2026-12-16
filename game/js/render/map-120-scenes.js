// Shot 2 proof: the 120-scene map, 15 heroes x 8 skies in a 15x8 grid,
// stars earned, locked scenes dimmed, current scene ringed in gold.
import { SCENES } from '../scenes/120-scenes-15-heroes-8-skies.js';
import { drawHero } from '../heroes/15-giant-heroes.js';

export function drawMap(ctx, save, current) {
  ctx.fillStyle = '#171233'; ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 54px system-ui, sans-serif';
  ctx.fillText('120 SCENES', 36, 52);
  ctx.fillStyle = '#cfe0ff';
  ctx.font = '800 24px system-ui, sans-serif';
  ctx.fillText('15 heroes x 8 skies · 960 differences · clear a scene to unlock the next', 36, 96);
  const cols = 15, cw = 76, ch = 58, x0 = 37, y0 = 120;
  SCENES.forEach((scene, i) => {
    const x = x0 + (i % cols) * (cw + 5);
    const y = y0 + Math.floor(i / cols) * (ch + 5);
    const locked = i >= save.unlocked;
    const g = ctx.createLinearGradient(0, y, 0, y + ch);
    g.addColorStop(0, scene.sky.top); g.addColorStop(1, scene.sky.low);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 12); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 12); ctx.clip();
    drawHero(ctx, scene.hero.id, x + cw / 2, y + ch - 2, 44, '#e0232e');
    if (locked) { ctx.fillStyle = 'rgba(10,8,28,.72)'; ctx.fillRect(x, y, cw, ch); }
    ctx.restore();
    if (i === current) {
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.roundRect(x, y, cw, ch, 12); ctx.stroke();
    }
    ctx.fillStyle = '#fff8e7';
    ctx.font = '800 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`${i + 1} ${scene.sky.name}`, x + 7, y + 13);
    const stars = save.stars[i] || 0;
    ctx.fillStyle = '#ffd166';
    ctx.font = '900 12px system-ui, sans-serif';
    ctx.fillText(locked ? 'LOCKED' : '★'.repeat(stars) + '☆'.repeat(3 - stars), x + 7, y + ch - 12);
  });
}
export function mapCellAt(px, py) {
  const cols = 15, cw = 76, ch = 58, x0 = 37, y0 = 120;
  const col = Math.floor((px - x0) / (cw + 5));
  const row = Math.floor((py - y0) / (ch + 5));
  if (col < 0 || col >= cols || row < 0 || row >= 8) return -1;
  const i = row * cols + col;
  return i < 120 ? i : -1;
}
