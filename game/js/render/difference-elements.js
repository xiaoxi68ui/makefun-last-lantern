// The 16 rotating difference elements plus moon and moth. Each kind
// draws a truth version and a lie version that differ at giant size:
// a color swap, a missing star, a flipped flag. Never fine print.
const INK = '#2a1e3f';
function base(ctx, x, y, r, color) {
  ctx.fillStyle = color; ctx.strokeStyle = INK; ctx.lineWidth = 4;
}
export function drawMoon(ctx, x, y, r, lie) {
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r);
  g.addColorStop(0, lie ? '#ffb3a0' : '#fff3b0');
  g.addColorStop(1, lie ? '#e4572e' : '#f2b705');
  ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(42,30,63,.18)';
  for (const [dx, dy, rr] of [[-0.3, 0.1, 0.18], [0.25, -0.3, 0.14], [0.1, 0.35, 0.12]]) {
    ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, rr * r, 0, Math.PI * 2); ctx.fill();
  }
}
export function drawMoth(ctx, x, y, r, flap = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#ffe9b8'; ctx.strokeStyle = INK; ctx.lineWidth = 3;
  for (const s of [-1, 1]) {
    ctx.save(); ctx.rotate(s * (0.5 + flap * 0.25));
    ctx.beginPath(); ctx.ellipse(s * r * 0.55, 0, r * 0.62, r * 0.34, s * 0.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke(); ctx.restore();
  }
  ctx.fillStyle = '#8a5a44';
  ctx.beginPath(); ctx.ellipse(0, 0, r * 0.2, r * 0.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}
export function drawDifference(ctx, kind, x, y, r, lie) {
  ctx.save(); ctx.translate(x, y);
  switch (kind) {
    case 'banner': {
      base(ctx, x, y, r, lie ? '#2a9d8f' : '#d1495b');
      ctx.beginPath();
      ctx.moveTo(-r, -r * 0.8); ctx.lineTo(r, -r * 0.8); ctx.lineTo(r * 0.7, 0);
      ctx.lineTo(r, r * 0.8); ctx.lineTo(-r, r * 0.8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (!lie) {
        ctx.fillStyle = '#fff3b0';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const rr = i % 2 ? r * 0.2 : r * 0.45;
          ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath(); ctx.fill();
      }
      break;
    }
    case 'lantern': {
      ctx.strokeStyle = INK; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, -r * 1.3); ctx.lineTo(0, -r * 0.8); ctx.stroke();
      base(ctx, x, y, r, lie ? '#5a5570' : '#ffd166');
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.9, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      if (!lie) { ctx.fillStyle = '#fff8e7'; ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2); ctx.fill(); }
      break;
    }
    case 'window': {
      base(ctx, x, y, r, lie ? '#7fb5d5' : '#ffd166');
      ctx.beginPath();
      if (lie) ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
      else ctx.roundRect(-r * 0.7, -r * 0.85, r * 1.4, r * 1.7, 8);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, -r * 0.85); ctx.lineTo(0, r * 0.85);
      ctx.moveTo(-r * 0.7, 0); ctx.lineTo(r * 0.7, 0); ctx.stroke();
      break;
    }
    case 'flag': {
      ctx.strokeStyle = INK; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-r * 0.6, -r); ctx.lineTo(-r * 0.6, r); ctx.stroke();
      base(ctx, x, y, r, lie ? '#2a9d8f' : '#e4572e');
      const dir = lie ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(-r * 0.6, -r);
      ctx.quadraticCurveTo(-r * 0.6 + dir * r * 0.8, -r * 0.8, -r * 0.6 + dir * r * 1.5, -r * 0.55);
      ctx.quadraticCurveTo(-r * 0.6 + dir * r * 0.8, -r * 0.3, -r * 0.6, -r * 0.25);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'kite': {
      base(ctx, x, y, r, lie ? '#c3a6ff' : '#ff8fa3');
      ctx.beginPath();
      ctx.moveTo(0, -r); ctx.lineTo(r * 0.7, 0); ctx.lineTo(0, r); ctx.lineTo(-r * 0.7, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, r);
      ctx.quadraticCurveTo(r * 0.4, r * 1.4, lie ? -r * 0.5 : r * 0.6, r * 1.7);
      ctx.stroke();
      break;
    }
    case 'bell': {
      base(ctx, x, y, r, lie ? '#c0c6d4' : '#f2b705');
      ctx.beginPath();
      ctx.moveTo(-r * 0.7, r * 0.6);
      ctx.quadraticCurveTo(-r * 0.7, -r * 0.7, 0, -r * 0.8);
      ctx.quadraticCurveTo(r * 0.7, -r * 0.7, r * 0.7, r * 0.6);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      if (!lie) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, r * 0.85, r * 0.22, 0, Math.PI * 2); ctx.fill(); }
      break;
    }
    case 'sign': {
      ctx.strokeStyle = INK; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
      base(ctx, x, y, r, lie ? '#2a9d8f' : '#d1495b');
      ctx.beginPath(); ctx.arc(0, -r * 0.35, r * 0.62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff8e7';
      ctx.beginPath();
      const dir = lie ? -1 : 1;
      ctx.moveTo(dir * r * 0.35, -r * 0.35);
      ctx.lineTo(-dir * r * 0.2, -r * 0.62); ctx.lineTo(-dir * r * 0.2, -r * 0.08);
      ctx.closePath(); ctx.fill();
      break;
    }
    case 'awning': {
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = (i % 2 === 0) !== lie ? '#d1495b' : '#fff3b0';
        ctx.strokeStyle = INK; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-r + (i * 2 * r) / 5, -r * 0.5);
        ctx.lineTo(-r + ((i + 1) * 2 * r) / 5, -r * 0.5);
        ctx.lineTo(-r + ((i + 1) * 2 * r) / 5 - 6, r * 0.45);
        ctx.arc(-r + ((i + 0.5) * 2 * r) / 5 - 3, r * 0.45, r / 5, 0, Math.PI);
        ctx.lineTo(-r + (i * 2 * r) / 5 - 6, r * 0.45);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      break;
    }
    case 'orb': {
      ctx.strokeStyle = INK; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(0, r); ctx.lineTo(0, r * 0.5); ctx.stroke();
      const g = ctx.createRadialGradient(-r * 0.3, -r * 0.5, 4, 0, -r * 0.1, r * 0.85);
      g.addColorStop(0, '#ffffff'); g.addColorStop(1, lie ? '#7c5cff' : '#ffb703');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, -r * 0.1, r * 0.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      break;
    }
    case 'ribbon': {
      base(ctx, x, y, r, lie ? '#2a9d8f' : '#ff5d8f');
      if (lie) {
        ctx.beginPath(); ctx.roundRect(-r * 0.85, -r * 0.22, r * 1.7, r * 0.44, 10);
        ctx.fill(); ctx.stroke();
      } else {
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(0, 0); ctx.lineTo(s * r, -r * 0.6); ctx.lineTo(s * r, r * 0.6);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.fillStyle = '#fff3b0';
        ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      break;
    }
    case 'star': {
      if (!lie) {
        ctx.fillStyle = '#fff3b0'; ctx.strokeStyle = INK; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const rr = i % 2 ? r * 0.42 : r;
          ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(255,243,176,.5)'; ctx.lineWidth = 3;
        ctx.setLineDash([6, 8]);
        ctx.beginPath(); ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }
      break;
    }
    case 'umbrella': {
      ctx.strokeStyle = INK; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, r); ctx.stroke();
      base(ctx, x, y, r, lie ? '#5a5570' : '#e4572e');
      ctx.beginPath();
      if (lie) { ctx.moveTo(-r * 0.28, r * 0.7); ctx.lineTo(0, -r); ctx.lineTo(r * 0.28, r * 0.7); }
      else ctx.arc(0, r * 0.1, r, Math.PI, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      break;
    }
    case 'pot': {
      base(ctx, x, y, r, '#b3541e');
      ctx.beginPath();
      ctx.moveTo(-r * 0.75, -r * 0.2); ctx.lineTo(r * 0.75, -r * 0.2);
      ctx.quadraticCurveTo(r * 0.7, r * 0.85, 0, r * 0.85);
      ctx.quadraticCurveTo(-r * 0.7, r * 0.85, -r * 0.75, -r * 0.2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      if (!lie) {
        ctx.strokeStyle = 'rgba(255,248,231,.9)'; ctx.lineWidth = 6;
        for (const dx of [-0.35, 0, 0.35]) {
          ctx.beginPath();
          ctx.moveTo(dx * r, -r * 0.35);
          ctx.quadraticCurveTo(dx * r + 12, -r * 0.7, dx * r, -r * 1.0);
          ctx.stroke();
        }
      }
      break;
    }
    case 'wheel': {
      ctx.strokeStyle = lie ? '#7fb5d5' : '#f2b705'; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 6;
      const spokes = lie ? 5 : 8;
      for (let i = 0; i < spokes; i++) {
        const a = (i / spokes) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85); ctx.stroke();
      }
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case 'mask': {
      base(ctx, x, y, r, lie ? '#c3a6ff' : '#fff3b0');
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.78, r * 0.95, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        if (lie) ctx.arc(s * r * 0.32, -r * 0.2, r * 0.13, 0, Math.PI * 2);
        else ctx.ellipse(s * r * 0.32, -r * 0.2, r * 0.2, r * 0.08, s * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#d1495b'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(0, r * 0.25, r * 0.38, lie ? Math.PI * 1.15 : Math.PI * 0.15, lie ? Math.PI * 1.85 : Math.PI * 0.85);
      ctx.stroke();
      break;
    }
    default: { // fan
      base(ctx, x, y, r, lie ? '#2a9d8f' : '#ff8fa3');
      if (lie) {
        ctx.beginPath(); ctx.moveTo(0, r * 0.8); ctx.lineTo(-r * 0.2, -r); ctx.lineTo(r * 0.2, -r);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(0, r * 0.8);
        ctx.arc(0, r * 0.8, r * 1.5, Math.PI * 1.2, Math.PI * 1.8);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = INK; ctx.lineWidth = 3;
        for (let i = 0; i <= 4; i++) {
          const a = Math.PI * (1.2 + i * 0.15);
          ctx.beginPath(); ctx.moveTo(0, r * 0.8);
          ctx.lineTo(Math.cos(a) * r * 1.5, r * 0.8 + Math.sin(a) * r * 1.5); ctx.stroke();
        }
      }
    }
  }
  ctx.restore();
}
