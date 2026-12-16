// Keyboard play: arrows move a brass cursor across both panels, Enter
// taps, B banks a clue, H spends one on a hint, P pauses, M map.
export function makeCursor() { return { x: 306, y: 256, panel: 0, visible: false }; }
export function moveCursor(c, key) {
  const step = 26;
  if (key === 'ArrowLeft') c.x -= step;
  else if (key === 'ArrowRight') c.x += step;
  else if (key === 'ArrowUp') c.y -= step;
  else if (key === 'ArrowDown') c.y += step;
  else if (key === 'Tab') c.panel = 1 - c.panel;
  else return false;
  c.x = Math.min(600, Math.max(12, c.x));
  c.y = Math.min(500, Math.max(12, c.y));
  c.visible = true;
  return true;
}
export function drawCursor(ctx, panel, c) {
  if (!c.visible) return;
  ctx.save();
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(panel.x + c.x, panel.y + c.y, 22, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(panel.x + c.x - 30, panel.y + c.y); ctx.lineTo(panel.x + c.x + 30, panel.y + c.y);
  ctx.moveTo(panel.x + c.x, panel.y + c.y - 30); ctx.lineTo(panel.x + c.x, panel.y + c.y + 30);
  ctx.stroke();
  ctx.restore();
}
