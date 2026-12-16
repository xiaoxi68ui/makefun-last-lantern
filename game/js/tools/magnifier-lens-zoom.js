// Real magnifier: a 2.2x lens that re-renders the panel under the
// pointer, clipped to a brass-rimmed circle. What you see enlarged is
// the game's own drawing, not a picture of it.
export function drawMagnifier(ctx, panel, pointer, drawPanelFn) {
  const R = 68, zoom = 2.2;
  const cx = Math.min(panel.x + panel.w - 10, Math.max(panel.x + 10, pointer.x));
  const cy = Math.min(panel.y + panel.h - 10, Math.max(panel.y + 10, pointer.y));
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  ctx.translate(cx, cy);
  ctx.scale(zoom, zoom);
  ctx.translate(-pointer.x, -pointer.y);
  drawPanelFn();
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#8a5a44'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + R * 0.72, cy + R * 0.72);
  ctx.lineTo(cx + R * 1.25, cy + R * 1.25);
  ctx.stroke();
  ctx.restore();
}
