// Fifteen giant heroes, each drawn picture-book style at ~47% of a panel's
// width and 86% of its height. The sash band across every hero is the
// signature difference: crimson in the truth, teal in the lie.
import { drawHeroB } from './heroes-b-whale-to-ship.js';
import { drawHeroC } from './heroes-c-turtle-to-lighthouse.js';

const INK = '#2a1e3f';
function shape(ctx, fill, path) {
  ctx.fillStyle = fill; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  ctx.beginPath(); path(); ctx.closePath(); ctx.fill(); ctx.stroke();
}
function sash(ctx, x, y, w, h, color) {
  ctx.fillStyle = color; ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,248,231,.85)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.arc(x + w * (0.14 + i * 0.18), y + h / 2, 7, 0, Math.PI * 2); ctx.fill();
  }
}
function lantern(ctx, x, y, r, color) {
  ctx.strokeStyle = INK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y - r - 26); ctx.lineTo(x, y - r); ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, r * 0.78, r, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(42,30,63,.35)'; ctx.lineWidth = 2;
  for (const f of [-0.45, 0, 0.45]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(f) * r + 2, r, 0, 0, Math.PI * 2); ctx.stroke();
  }
}
export { lantern, sash, shape, INK };

export function drawHero(ctx, heroId, cx, base, h, sashColor) {
  const kit = { shape, sash, lantern, INK };
  if (drawHeroC(ctx, heroId, cx, base, h, sashColor, kit)) return;
  if (drawHeroB(ctx, heroId, cx, base, h, sashColor, kit)) return;
  const w = h * 0.66;
  if (heroId === 'lantern-arch') {
    shape(ctx, '#e4572e', () => { ctx.rect(cx - w / 2, base - h * 0.72, w * 0.2, h * 0.72); });
    shape(ctx, '#e4572e', () => { ctx.rect(cx + w * 0.3, base - h * 0.72, w * 0.2, h * 0.72); });
    shape(ctx, '#f2a65a', () => { ctx.rect(cx - w * 0.62, base - h * 0.86, w * 1.24, h * 0.16); });
    shape(ctx, '#c7431f', () => {
      ctx.moveTo(cx - w * 0.7, base - h * 0.86); ctx.lineTo(cx, base - h);
      ctx.lineTo(cx + w * 0.7, base - h * 0.86);
    });
    sash(ctx, cx - w * 0.34, base - h * 0.46, w * 0.68, h * 0.14, sashColor);
    lantern(ctx, cx - w * 0.4, base - h * 0.58, 26, '#ffd166');
    lantern(ctx, cx + w * 0.4, base - h * 0.58, 26, '#ff8fa3');
    lantern(ctx, cx, base - h * 0.52, 32, '#fff3b0');
  } else if (heroId === 'tea-tower') {
    shape(ctx, '#f4e1c1', () => { ctx.rect(cx - w * 0.34, base - h * 0.8, w * 0.68, h * 0.8); });
    for (let i = 0; i < 3; i++) {
      const y = base - h * (0.8 - i * 0.26);
      shape(ctx, '#2a9d8f', () => {
        ctx.moveTo(cx - w * (0.52 - i * 0.05), y);
        ctx.lineTo(cx, y - h * 0.13);
        ctx.lineTo(cx + w * (0.52 - i * 0.05), y);
      });
    }
    sash(ctx, cx - w * 0.34, base - h * 0.46, w * 0.68, h * 0.14, sashColor);
    ctx.fillStyle = '#ffd166';
    for (const dx of [-0.18, 0.18]) for (const dy of [0.3, 0.68]) {
      ctx.beginPath(); ctx.roundRect(cx + w * dx - 16, base - h * dy, 32, 40, 6); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    }
    lantern(ctx, cx, base - h * 0.94, 24, '#ff8fa3');
  } else if (heroId === 'moon-gate') {
    shape(ctx, '#e9e4d8', () => { ctx.rect(cx - w * 0.52, base - h * 0.82, w * 1.04, h * 0.82); });
    ctx.fillStyle = '#27356e';
    ctx.beginPath(); ctx.arc(cx, base - h * 0.42, w * 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.arc(cx + w * 0.08, base - h * 0.48, w * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#27356e';
    ctx.beginPath(); ctx.arc(cx + w * 0.15, base - h * 0.52, w * 0.11, 0, Math.PI * 2); ctx.fill();
    sash(ctx, cx - w * 0.52, base - h * 0.46, w * 1.04, h * 0.13, sashColor);
    shape(ctx, '#c7431f', () => {
      ctx.moveTo(cx - w * 0.62, base - h * 0.9); ctx.lineTo(cx, base - h * 1.02);
      ctx.lineTo(cx + w * 0.62, base - h * 0.9);
    });
  } else if (heroId === 'drum-bridge') {
    shape(ctx, '#d1495b', () => {
      ctx.moveTo(cx - w * 0.62, base - h * 0.18);
      ctx.quadraticCurveTo(cx, base - h * 0.62, cx + w * 0.62, base - h * 0.18);
      ctx.lineTo(cx + w * 0.62, base); ctx.lineTo(cx - w * 0.62, base);
    });
    ctx.fillStyle = '#f4e1c1';
    ctx.beginPath(); ctx.arc(cx, base - h * 0.34, w * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = '#d1495b';
    ctx.beginPath(); ctx.arc(cx, base - h * 0.34, w * 0.1, 0, Math.PI * 2); ctx.fill();
    sash(ctx, cx - w * 0.4, base - h * 0.46, w * 0.8, h * 0.13, sashColor);
    for (const dx of [-0.45, -0.22, 0, 0.22, 0.45]) {
      lantern(ctx, cx + w * dx, base - h * (0.66 - Math.abs(dx) * 0.3), 20, '#ffd166');
    }
    shape(ctx, '#8a5a44', () => { ctx.rect(cx - w * 0.08, base - h * 0.98, w * 0.16, h * 0.2); });
  } else { // spice-mill
    shape(ctx, '#f2c078', () => {
      ctx.moveTo(cx - w * 0.36, base); ctx.lineTo(cx - w * 0.24, base - h * 0.78);
      ctx.lineTo(cx + w * 0.24, base - h * 0.78); ctx.lineTo(cx + w * 0.36, base);
    });
    shape(ctx, '#b3541e', () => {
      ctx.moveTo(cx - w * 0.34, base - h * 0.78); ctx.lineTo(cx, base - h * 0.94);
      ctx.lineTo(cx + w * 0.34, base - h * 0.78);
    });
    sash(ctx, cx - w * 0.3, base - h * 0.46, w * 0.6, h * 0.14, sashColor);
    ctx.save(); ctx.translate(cx, base - h * 0.86); ctx.rotate(0.4);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      shape(ctx, '#fff3b0', () => { ctx.rect(-14, -h * 0.3, 28, h * 0.3); });
    }
    ctx.restore();
    ctx.fillStyle = '#d1495b';
    ctx.beginPath(); ctx.arc(cx, base - h * 0.86, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
  }
}
