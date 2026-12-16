// Heroes 11-15: turtle inn, paper dragon, clock tower, giant octopus
// and the beacon lighthouse. Same contract as heroes A and B: a giant
// distinct silhouette, sash across the middle, crimson for truth and
// teal for the lie.
export function drawHeroC(ctx, heroId, cx, base, h, sashColor, kit) {
  const { shape, sash, lantern, INK } = kit;
  const w = h * 0.66;
  if (heroId === 'turtle-inn') {
    // shell dome with a little inn riding on top
    shape(ctx, '#2a9d8f', () => {
      ctx.moveTo(cx - w * 0.56, base - h * 0.16);
      ctx.quadraticCurveTo(cx - w * 0.52, base - h * 0.62, cx, base - h * 0.64);
      ctx.quadraticCurveTo(cx + w * 0.52, base - h * 0.62, cx + w * 0.56, base - h * 0.16);
      ctx.lineTo(cx - w * 0.56, base - h * 0.16);
    });
    ctx.strokeStyle = 'rgba(42,30,63,.4)'; ctx.lineWidth = 4;
    for (const f of [-0.32, 0, 0.32]) {
      ctx.beginPath();
      ctx.moveTo(cx + w * f, base - h * 0.62);
      ctx.quadraticCurveTo(cx + w * f * 1.5, base - h * 0.4, cx + w * f * 1.6, base - h * 0.17);
      ctx.stroke();
    }
    shape(ctx, '#f4e1c1', () => { ctx.rect(cx - w * 0.24, base - h * 0.84, w * 0.48, h * 0.22); });
    shape(ctx, '#c7431f', () => {
      ctx.moveTo(cx - w * 0.32, base - h * 0.84); ctx.lineTo(cx, base - h * 0.99);
      ctx.lineTo(cx + w * 0.32, base - h * 0.84);
    });
    ctx.fillStyle = '#ffd166';
    for (const dx of [-0.13, 0.13]) {
      ctx.beginPath(); ctx.roundRect(cx + w * dx - 13, base - h * 0.79, 26, 32, 5); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    }
    // head and feet
    ctx.fillStyle = '#7fc8a9'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(cx + w * 0.62, base - h * 0.3, w * 0.15, h * 0.1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(cx + w * 0.67, base - h * 0.34, 7, 0, Math.PI * 2); ctx.fill();
    for (const dx of [-0.42, 0.42]) {
      shape(ctx, '#7fc8a9', () => { ctx.rect(cx + w * dx - 24, base - h * 0.14, 48, h * 0.14); });
    }
    sash(ctx, cx - w * 0.34, base - h * 0.46, w * 0.68, h * 0.13, sashColor);
    lantern(ctx, cx - w * 0.58, base - h * 0.44, 22, '#ffd166');
    return true;
  }
  if (heroId === 'paper-dragon') {
    // serpent body in an S, horned head up top, paper fins along the back
    ctx.strokeStyle = '#d1495b'; ctx.lineWidth = h * 0.17; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.42, base - h * 0.08);
    ctx.quadraticCurveTo(cx + w * 0.5, base - h * 0.2, cx + w * 0.34, base - h * 0.44);
    ctx.quadraticCurveTo(cx + w * 0.18, base - h * 0.66, cx - w * 0.16, base - h * 0.78);
    ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.42, base - h * 0.08);
    ctx.quadraticCurveTo(cx + w * 0.5, base - h * 0.2, cx + w * 0.34, base - h * 0.44);
    ctx.quadraticCurveTo(cx + w * 0.18, base - h * 0.66, cx - w * 0.16, base - h * 0.78);
    ctx.stroke();
    for (const [fx, fy] of [[0.44, 0.3], [0.36, 0.52], [0.1, 0.7]]) {
      shape(ctx, '#ffd166', () => {
        ctx.moveTo(cx + w * fx, base - h * fy);
        ctx.lineTo(cx + w * (fx + 0.22), base - h * (fy + 0.1));
        ctx.lineTo(cx + w * (fx + 0.04), base - h * (fy - 0.08));
      });
    }
    // head
    shape(ctx, '#e4572e', () => {
      ctx.moveTo(cx - w * 0.34, base - h * 0.72);
      ctx.quadraticCurveTo(cx - w * 0.4, base - h * 0.94, cx - w * 0.08, base - h * 0.95);
      ctx.quadraticCurveTo(cx + w * 0.14, base - h * 0.9, cx + w * 0.08, base - h * 0.76);
      ctx.quadraticCurveTo(cx - w * 0.12, base - h * 0.66, cx - w * 0.34, base - h * 0.72);
    });
    for (const s of [-1, 1]) {
      shape(ctx, '#fff3b0', () => {
        ctx.moveTo(cx + s * w * 0.1 - w * 0.08, base - h * 0.93);
        ctx.lineTo(cx + s * w * 0.16 - w * 0.08, base - h * 1.04);
        ctx.lineTo(cx + s * w * 0.2 - w * 0.08, base - h * 0.9);
      });
    }
    ctx.fillStyle = '#fff8e7'; ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - w * 0.18, base - h * 0.86, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(cx - w * 0.18, base - h * 0.86, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff3b0'; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.34, base - h * 0.78);
    ctx.quadraticCurveTo(cx - w * 0.56, base - h * 0.74, cx - w * 0.58, base - h * 0.62);
    ctx.stroke();
    sash(ctx, cx - w * 0.34, base - h * 0.46, w * 0.68, h * 0.13, sashColor);
    lantern(ctx, cx - w * 0.52, base - h * 0.34, 22, '#ff8fa3');
    return true;
  }
  if (heroId === 'clock-tower') {
    shape(ctx, '#e9e4d8', () => { ctx.rect(cx - w * 0.3, base - h * 0.78, w * 0.6, h * 0.78); });
    shape(ctx, '#2a1e3f', () => {
      ctx.moveTo(cx - w * 0.42, base - h * 0.78); ctx.lineTo(cx, base - h * 1.02);
      ctx.lineTo(cx + w * 0.42, base - h * 0.78);
    });
    // the great clock face
    ctx.fillStyle = '#fff3b0'; ctx.strokeStyle = INK; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(cx, base - h * 0.66, w * 0.24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, base - h * 0.66); ctx.lineTo(cx, base - h * 0.66 - w * 0.17);
    ctx.moveTo(cx, base - h * 0.66); ctx.lineTo(cx + w * 0.13, base - h * 0.66 + w * 0.06);
    ctx.stroke();
    ctx.fillStyle = '#e0232e';
    ctx.beginPath(); ctx.arc(cx, base - h * 0.66, 9, 0, Math.PI * 2); ctx.fill();
    sash(ctx, cx - w * 0.3, base - h * 0.46, w * 0.6, h * 0.13, sashColor);
    ctx.fillStyle = '#ffd166';
    for (const dy of [0.18, 0.3]) {
      ctx.beginPath(); ctx.roundRect(cx - 16, base - h * dy, 32, 40, 6); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    }
    lantern(ctx, cx - w * 0.46, base - h * 0.52, 22, '#ffd166');
    lantern(ctx, cx + w * 0.46, base - h * 0.52, 22, '#ff8fa3');
    return true;
  }
  if (heroId === 'giant-octopus') {
    // dome head, eight curling arms, spots
    shape(ctx, '#9b5de5', () => {
      ctx.moveTo(cx - w * 0.44, base - h * 0.34);
      ctx.quadraticCurveTo(cx - w * 0.46, base - h * 0.9, cx, base - h * 0.94);
      ctx.quadraticCurveTo(cx + w * 0.46, base - h * 0.9, cx + w * 0.44, base - h * 0.34);
      ctx.quadraticCurveTo(cx, base - h * 0.24, cx - w * 0.44, base - h * 0.34);
    });
    ctx.fillStyle = 'rgba(255,248,231,.55)';
    for (const [dx, dy, rr] of [[-0.24, 0.78, 16], [0.18, 0.84, 13], [0.02, 0.68, 11], [-0.3, 0.58, 10]]) {
      ctx.beginPath(); ctx.arc(cx + w * dx, base - h * dy, rr, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#9b5de5'; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const fx = -0.42 + i * 0.168;
      ctx.lineWidth = h * 0.075;
      ctx.beginPath();
      ctx.moveTo(cx + w * fx, base - h * 0.3);
      ctx.quadraticCurveTo(
        cx + w * (fx * 1.35), base - h * 0.12,
        cx + w * (fx * 1.15 + (i % 2 ? 0.1 : -0.1)), base - h * 0.02);
      ctx.stroke();
    }
    ctx.fillStyle = '#fff8e7'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.arc(cx + s * w * 0.17, base - h * 0.6, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.arc(cx + s * w * 0.17, base - h * 0.6, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff8e7';
    }
    sash(ctx, cx - w * 0.34, base - h * 0.46, w * 0.68, h * 0.13, sashColor);
    lantern(ctx, cx + w * 0.56, base - h * 0.62, 22, '#ffd166');
    return true;
  }
  if (heroId === 'beacon-lighthouse') {
    // tapered striped tower, lamp room, twin light beams
    ctx.fillStyle = 'rgba(255,243,176,.35)';
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx, base - h * 0.88);
      ctx.lineTo(cx + s * w * 0.95, base - h * 1.0);
      ctx.lineTo(cx + s * w * 0.95, base - h * 0.72);
      ctx.closePath(); ctx.fill();
    }
    shape(ctx, '#f7f3ea', () => {
      ctx.moveTo(cx - w * 0.34, base); ctx.lineTo(cx - w * 0.2, base - h * 0.78);
      ctx.lineTo(cx + w * 0.2, base - h * 0.78); ctx.lineTo(cx + w * 0.34, base);
    });
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.34, base); ctx.lineTo(cx - w * 0.2, base - h * 0.78);
    ctx.lineTo(cx + w * 0.2, base - h * 0.78); ctx.lineTo(cx + w * 0.34, base);
    ctx.closePath(); ctx.clip();
    ctx.fillStyle = '#d1495b';
    ctx.fillRect(cx - w * 0.36, base - h * 0.68, w * 0.72, h * 0.13);
    ctx.fillRect(cx - w * 0.36, base - h * 0.26, w * 0.72, h * 0.13);
    ctx.restore();
    shape(ctx, '#2a1e3f', () => { ctx.rect(cx - w * 0.26, base - h * 0.84, w * 0.52, h * 0.07); });
    ctx.fillStyle = '#ffd166'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(cx - w * 0.16, base - h * 0.97, w * 0.32, h * 0.13, 6); ctx.fill(); ctx.stroke();
    shape(ctx, '#c7431f', () => {
      ctx.moveTo(cx - w * 0.24, base - h * 0.97); ctx.lineTo(cx, base - h * 1.08);
      ctx.lineTo(cx + w * 0.24, base - h * 0.97);
    });
    sash(ctx, cx - w * 0.34, base - h * 0.46, w * 0.68, h * 0.13, sashColor);
    ctx.fillStyle = '#2a1e3f';
    ctx.beginPath(); ctx.roundRect(cx - 15, base - h * 0.16, 30, h * 0.16, 12); ctx.fill();
    lantern(ctx, cx - w * 0.52, base - h * 0.3, 20, '#ff8fa3');
    return true;
  }
  return false;
}
