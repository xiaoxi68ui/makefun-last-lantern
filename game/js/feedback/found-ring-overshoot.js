// Found markers: big numbered rings with a spring overshoot on the
// newest find (anticipation-free, fast-in, settle) so a find feels hit.
// On the lie panel each ring also wears its lie tag — RECOLOURED,
// FOLDED, TURNED — naming what that difference did.
import { tagForKind } from '../scenes/eight-lies-7-tags-18-kinds.js';

export function ringScale(age) {
  if (age < 0 || age > 0.45) return 1;
  const t = age / 0.45;
  return 1 + Math.sin(t * Math.PI) * 0.35 * (1 - t);
}
export function drawFoundRings(ctx, panel, state, foundAt, showTags = false) {
  state.found.forEach((slot, i) => {
    const d = state.diffs.find((v) => v.slot === slot);
    if (!d) return;
    const scale = ringScale(state.now - (foundAt[slot] ?? -9));
    const cx = panel.x + d.x, cy = panel.y + d.y, r = d.r * 1.04 * scale;
    ctx.save();
    ctx.strokeStyle = '#37e08b'; ctx.lineWidth = 9;
    ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#37e08b';
    ctx.beginPath();
    ctx.arc(cx + r * 0.72, cy - r * 0.72, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#08301c';
    ctx.font = '900 21px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), cx + r * 0.72, cy - r * 0.72 + 1);
    if (showTags) {
      const tag = tagForKind(d.kind);
      ctx.font = '900 19px system-ui, sans-serif';
      const w = ctx.measureText(tag).width + 22;
      // Chip centred on the ring, clamped inside the panel; street-row
      // and sash tags sit above their ring so seven tags never collide.
      const tx = Math.min(panel.x + panel.w - w / 2 - 6, Math.max(panel.x + w / 2 + 6, cx));
      const ty = (d.y > 400 || d.slot === 1) ? cy - r - 20 : cy + r + 20;
      ctx.fillStyle = '#0c3b24';
      ctx.beginPath(); ctx.roundRect(tx - w / 2, ty - 15, w, 30, 9); ctx.fill();
      ctx.strokeStyle = '#37e08b'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#b8ffd9';
      ctx.fillText(tag, tx, ty + 1);
    }
    ctx.restore();
  });
}
