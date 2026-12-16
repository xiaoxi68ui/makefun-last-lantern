// Heroes 6-10: paper whale, cat shrine, star ferris, ink pagoda and
// the dawn ship. Same contract as heroes A: giant, sash across the
// middle, crimson for truth and teal for the lie.
export function drawHeroB(ctx, heroId, cx, base, h, sashColor, kit) {
  const { shape, sash, lantern, INK } = kit;
  const w = h * 0.66;
  if (heroId === 'paper-whale') {
    shape(ctx, '#7fb5d5', () => {
      ctx.moveTo(cx - w * 0.55, base - h * 0.42);
      ctx.quadraticCurveTo(cx - w * 0.5, base - h * 0.78, cx, base - h * 0.8);
      ctx.quadraticCurveTo(cx + w * 0.55, base - h * 0.78, cx + w * 0.5, base - h * 0.45);
      ctx.quadraticCurveTo(cx, base - h * 0.2, cx - w * 0.55, base - h * 0.42);
    });
    shape(ctx, '#5b93b8', () => {
      ctx.moveTo(cx + w * 0.48, base - h * 0.5);
      ctx.lineTo(cx + w * 0.78, base - h * 0.72);
      ctx.lineTo(cx + w * 0.72, base - h * 0.38);
    });
    ctx.fillStyle = '#fff8e7';
    ctx.beginPath(); ctx.ellipse(cx - w * 0.05, base - h * 0.38, w * 0.34, h * 0.1, 0, 0, Math.PI * 2); ctx.fill();
    sash(ctx, cx - w * 0.34, base - h * 0.46, w * 0.68, h * 0.13, sashColor);
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(cx - w * 0.38, base - h * 0.58, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#cfe8ff'; ctx.lineWidth = 6;
    for (const dx of [-0.1, 0.05, 0.2]) {
      ctx.beginPath();
      ctx.moveTo(cx + w * dx, base - h * 0.8);
      ctx.quadraticCurveTo(cx + w * (dx + 0.06), base - h * 0.95, cx + w * (dx + 0.14), base - h * 0.92);
      ctx.stroke();
    }
    lantern(ctx, cx - w * 0.42, base - h * 0.3, 22, '#ffd166');
    return true;
  }
  if (heroId === 'cat-shrine') {
    shape(ctx, '#f4e1c1', () => { ctx.rect(cx - w * 0.44, base - h * 0.5, w * 0.88, h * 0.5); });
    shape(ctx, '#d1495b', () => {
      ctx.moveTo(cx - w * 0.56, base - h * 0.5); ctx.lineTo(cx, base - h * 0.68);
      ctx.lineTo(cx + w * 0.56, base - h * 0.5);
    });
    // the giant cat
    ctx.fillStyle = '#f7f3ea'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(cx, base - h * 0.72, w * 0.3, h * 0.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (const s of [-1, 1]) {
      shape(ctx, '#f7f3ea', () => {
        ctx.moveTo(cx + s * w * 0.1, base - h * 0.88);
        ctx.lineTo(cx + s * w * 0.26, base - h * 1.0);
        ctx.lineTo(cx + s * w * 0.3, base - h * 0.8);
      });
    }
    ctx.fillStyle = INK;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(cx + s * w * 0.12, base - h * 0.74, 7, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#ff8fa3';
    ctx.beginPath(); ctx.arc(cx, base - h * 0.68, 6, 0, Math.PI * 2); ctx.fill();
    sash(ctx, cx - w * 0.3, base - h * 0.46, w * 0.6, h * 0.11, sashColor);
    lantern(ctx, cx - w * 0.5, base - h * 0.34, 24, '#ffd166');
    lantern(ctx, cx + w * 0.5, base - h * 0.34, 24, '#ffd166');
    return true;
  }
  if (heroId === 'star-ferris') {
    ctx.strokeStyle = '#e9e4d8'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(cx, base - h * 0.58, h * 0.36, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      ctx.beginPath();
      ctx.moveTo(cx, base - h * 0.58);
      ctx.lineTo(cx + Math.cos(a) * h * 0.36, base - h * 0.58 + Math.sin(a) * h * 0.36);
      ctx.stroke();
      const gx = cx + Math.cos(a) * h * 0.36, gy = base - h * 0.58 + Math.sin(a) * h * 0.36;
      ctx.fillStyle = ['#ffd166', '#ff8fa3', '#7fe0c3', '#c3a6ff'][i % 4];
      ctx.beginPath(); ctx.roundRect(gx - 20, gy - 6, 40, 34, 10); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = '#e9e4d8'; ctx.lineWidth = 5;
    }
    shape(ctx, '#8a5a44', () => {
      ctx.moveTo(cx - w * 0.34, base); ctx.lineTo(cx, base - h * 0.58); ctx.lineTo(cx + w * 0.34, base);
      ctx.lineTo(cx + w * 0.2, base); ctx.lineTo(cx, base - h * 0.44); ctx.lineTo(cx - w * 0.2, base);
    });
    sash(ctx, cx - w * 0.34, base - h * 0.46, w * 0.68, h * 0.12, sashColor);
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.arc(cx, base - h * 0.58, 20, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    return true;
  }
  if (heroId === 'ink-pagoda') {
    let y = base;
    for (let i = 0; i < 4; i++) {
      const tw = w * (0.78 - i * 0.13), th = h * 0.17;
      shape(ctx, i % 2 ? '#e9e4d8' : '#f7f3ea', () => { ctx.rect(cx - tw / 2, y - th, tw, th); });
      shape(ctx, '#2a1e3f', () => {
        ctx.moveTo(cx - tw * 0.66, y - th);
        ctx.quadraticCurveTo(cx, y - th - h * 0.09, cx + tw * 0.66, y - th);
        ctx.quadraticCurveTo(cx, y - th - h * 0.02, cx - tw * 0.66, y - th);
      });
      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.roundRect(cx - 14, y - th + 14, 28, 34, 5); ctx.fill();
      y -= th + h * 0.045;
    }
    sash(ctx, cx - w * 0.3, base - h * 0.46, w * 0.6, h * 0.12, sashColor);
    lantern(ctx, cx, y - h * 0.06, 22, '#ff8fa3');
    return true;
  }
  if (heroId === 'dawn-ship') {
    shape(ctx, '#8a5a44', () => {
      ctx.moveTo(cx - w * 0.58, base - h * 0.3);
      ctx.lineTo(cx + w * 0.58, base - h * 0.3);
      ctx.lineTo(cx + w * 0.4, base - h * 0.05);
      ctx.lineTo(cx - w * 0.4, base - h * 0.05);
    });
    ctx.strokeStyle = INK; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(cx, base - h * 0.3); ctx.lineTo(cx, base - h * 0.96); ctx.stroke();
    shape(ctx, '#fff3b0', () => {
      ctx.moveTo(cx + 6, base - h * 0.94);
      ctx.quadraticCurveTo(cx + w * 0.52, base - h * 0.66, cx + 6, base - h * 0.4);
    });
    shape(ctx, '#ff8fa3', () => {
      ctx.moveTo(cx - 6, base - h * 0.9);
      ctx.quadraticCurveTo(cx - w * 0.44, base - h * 0.64, cx - 6, base - h * 0.42);
    });
    sash(ctx, cx - w * 0.34, base - h * 0.46, w * 0.68, h * 0.12, sashColor);
    lantern(ctx, cx + w * 0.5, base - h * 0.42, 22, '#ffd166');
    lantern(ctx, cx - w * 0.5, base - h * 0.42, 22, '#ffd166');
    return true;
  }
  return false;
}
