// Found markers: thick numbered rings with a spring overshoot on the
// newest find (anticipation-free, fast-in, settle) so a find feels hit.
export function ringScale(age) {
  if (age < 0 || age > 0.45) return 1;
  const t = age / 0.45;
  return 1 + Math.sin(t * Math.PI) * 0.35 * (1 - t);
}
export function drawFoundRings(ctx, panel, state, foundAt) {
  state.found.forEach((slot, i) => {
    const d = state.diffs.find((v) => v.slot === slot);
    if (!d) return;
    const scale = ringScale(state.now - (foundAt[slot] ?? -9));
    ctx.save();
    ctx.strokeStyle = '#37e08b'; ctx.lineWidth = 7;
    ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 6;
    ctx.beginPath();
    ctx.arc(panel.x + d.x, panel.y + d.y, d.r * 0.82 * scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#37e08b';
    ctx.beginPath();
    ctx.arc(panel.x + d.x + d.r * 0.62, panel.y + d.y - d.r * 0.62, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#08301c';
    ctx.font = '900 19px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), panel.x + d.x + d.r * 0.62, panel.y + d.y - d.r * 0.62 + 1);
    ctx.restore();
  });
}
