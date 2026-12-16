// Scene thumbnail strip along the footer of the map screen: eight
// upcoming scenes at a glance, current one ringed.
import { SCENES } from '../scenes/120-scenes-15-heroes-8-skies.js';
import { drawHero } from '../heroes/15-giant-heroes.js';

export function drawThumbnailStrip(ctx, save, current, y = 612) {
  for (let i = 0; i < 8; i++) {
    const idx = Math.min(119, Math.max(0, current - 2) + i);
    const scene = SCENES[idx];
    const x = 36 + i * 152;
    const g = ctx.createLinearGradient(0, y, 0, y + 72);
    g.addColorStop(0, scene.sky.top); g.addColorStop(1, scene.sky.low);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.roundRect(x, y, 140, 72, 10); ctx.fill();
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, y, 140, 72, 10); ctx.clip();
    drawHero(ctx, scene.hero.id, x + 70, y + 70, 62, '#e0232e');
    if (idx >= save.unlocked) { ctx.fillStyle = 'rgba(10,8,28,.7)'; ctx.fillRect(x, y, 140, 72); }
    ctx.restore();
    if (idx === current) {
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.roundRect(x, y, 140, 72, 10); ctx.stroke();
    }
    ctx.fillStyle = '#fff8e7';
    ctx.font = '800 14px system-ui, sans-serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(`${idx + 1} ${scene.hero.name}`, x + 7, y + 13, 128);
  }
}
