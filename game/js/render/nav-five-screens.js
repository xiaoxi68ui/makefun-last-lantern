// Screen keys, always hinted in the footer corner: PLAY / MAP 120 /
// CHARMS 140 / LEDGER / HELP, so the game proves it has five screens.
export const SCREENS = [
  { id: 'play', label: 'PLAY' },
  { id: 'map', label: 'MAP 120' },
  { id: 'codex', label: 'CHARMS 140' },
  { id: 'ledger', label: 'LEDGER' },
  { id: 'help', label: 'HELP' },
];
export function drawNav(ctx, active) {
  ctx.save();
  ctx.font = '800 16px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#8b84ad';
  const label = SCREENS.map((s) => (s.id === active ? `[${s.label}]` : s.label)).join('  ');
  ctx.fillText(label, 1262, 78);
  ctx.restore();
}
export function screenForKey(key) {
  return { m: 'map', c: 'codex', l: 'ledger', '?': 'help' }[key.toLowerCase()] || null;
}
