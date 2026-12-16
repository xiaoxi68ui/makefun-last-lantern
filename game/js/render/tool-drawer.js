// Footer tool buttons with words: five always visible on the cover,
// the full drawer of 12 opens with T. Charges show as pips.
import { TOOLS } from '../tools/12-tools-all-real.js';

export const COVER_TOOLS = ['hint', 'magnifier', 'freeze', 'relight', 'shield'];
export function toolButtons(drawerOpen) {
  const ids = drawerOpen ? TOOLS.map((t) => t.id) : COVER_TOOLS;
  const w = drawerOpen ? 100 : 150;
  const gap = 8;
  const total = ids.length * w + (ids.length - 1) * gap;
  const x0 = (1280 - total) / 2;
  return ids.map((id, i) => ({
    id, x: x0 + i * (w + gap), y: drawerOpen ? 566 : 610, w, h: 40,
  }));
}
export function drawTools(ctx, state, drawerOpen) {
  for (const b of toolButtons(drawerOpen)) {
    const tool = TOOLS.find((t) => t.id === b.id);
    const charges = state.charges[b.id] || 0;
    ctx.fillStyle = charges > 0 ? '#2e2560' : '#1c1740';
    ctx.strokeStyle = charges > 0 ? '#ffd166' : '#4a4560';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = charges > 0 ? '#fff8e7' : '#8b84ad';
    ctx.font = `800 ${drawerOpen ? 15 : 18}px system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(`${tool.name} ${charges}`, b.x + b.w / 2, b.y + b.h / 2 + 1, b.w - 8);
  }
  if (!drawerOpen) {
    ctx.fillStyle = '#b8aee0';
    ctx.font = '700 17px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('B bank · H hint · T tools', 18, 630);
  }
}
export function toolAt(buttons, px, py) {
  const b = buttons.find((v) => px >= v.x && px <= v.x + v.w && py >= v.y && py <= v.y + v.h);
  return b ? b.id : null;
}
