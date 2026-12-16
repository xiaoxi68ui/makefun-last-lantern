// Named feedback: every find and every loss is announced in words big
// enough to read in a thumbnail, never a silent score change.
export function drawToast(ctx, state, w) {
  if (!state.toast || state.now - state.toastAt > 3.2) return;
  const bad = /DARK|MOTH|DAWN CAME/.test(state.toast);
  ctx.save();
  ctx.font = '800 25px system-ui, sans-serif';
  const tw = Math.min(w - 40, ctx.measureText(state.toast).width + 44);
  const x = (w - tw) / 2;
  ctx.fillStyle = bad ? '#b3232a' : '#1d7a4f';
  ctx.beginPath(); ctx.roundRect(x, 552, tw, 42, 12); ctx.fill();
  ctx.fillStyle = '#fff8e7';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(state.toast, w / 2, 574, tw - 24);
  ctx.restore();
}
