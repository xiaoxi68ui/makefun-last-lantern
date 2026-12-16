// Codex (140 charms), help overlay and the win/lose settlement card.
import { CHARMS } from '../state/140-charms-codex.js';

export function drawCodex(ctx, save) {
  ctx.fillStyle = '#171233'; ctx.fillRect(0, 0, 1280, 720);
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = '#ff8fa3';
  ctx.font = '900 54px system-ui, sans-serif';
  ctx.fillText(`140 CHARMS — ${save.charms.length}/140`, 40, 54);
  ctx.fillStyle = '#cfe0ff';
  ctx.font = '800 22px system-ui, sans-serif';
  ctx.fillText('One per scene, one per difference kind mastered, four street honors.', 40, 100);
  CHARMS.forEach((charm, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const x = 40 + col * 244, y = 132 + row * 34;
    const owned = save.charms.includes(charm.id);
    ctx.fillStyle = owned ? '#ffd166' : '#4a4560';
    ctx.beginPath(); ctx.arc(x + 11, y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = owned ? '#fff8e7' : '#8b84ad';
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillText(charm.name, x + 28, y, 208);
  });
}
export function drawHelp(ctx) {
  ctx.fillStyle = 'rgba(10,8,28,.88)'; ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 52px system-ui, sans-serif';
  ctx.fillText('HOW TO KEEP THE STREET LIT', 640, 110);
  const lines = [
    'Two pictures. One lamp lies: 8 differences hide between them.',
    'Tap a difference, then NAME THE LIE: pick its tag from 3 cards.',
    'Tags: RECOLOURED, TURNED, VANISHED, FOLDED, RESHAPED, DARKENED, UNTIED.',
    'Name it right to ring it found. Click a card or press 1, 2, 3.',
    'WRONG TAP OR WRONG NAME = ONE LAMP OUT. Six lanterns, then dark.',
    'Moths are decoys: identical in both pictures, costly to tap.',
    'Every find earns a clue. H spends it on a hint ring.',
    'B banks it instead: +6 seconds and +150 points, hunt on in the dark.',
    '12 tools (T), keyboard cursor (arrows + Enter), M map, C charms, L ledger.',
    'Clear all 120 scenes before dawn. Press any key to play.',
  ];
  ctx.fillStyle = '#fff8e7';
  ctx.font = '700 27px system-ui, sans-serif';
  lines.forEach((line, i) => ctx.fillText(line, 640, 192 + i * 48, 1160));
}
export function drawResult(ctx, state, stars) {
  ctx.fillStyle = 'rgba(10,8,28,.82)'; ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = state.won ? '#37e08b' : '#ff5d5d';
  ctx.font = '900 68px system-ui, sans-serif';
  ctx.fillText(state.won ? 'STREET SAVED!' : 'THE STREET WENT DARK', 640, 210);
  if (state.won) {
    ctx.fillStyle = '#ffd166';
    ctx.font = '900 64px system-ui, sans-serif';
    ctx.fillText('★'.repeat(stars) + '☆'.repeat(3 - stars), 640, 292);
  }
  ctx.fillStyle = '#fff8e7';
  ctx.font = '800 30px system-ui, sans-serif';
  const rows = [
    `Found ${state.found.length}/8 · Lanterns burning ${state.lanterns}`,
    `Score ${state.score} · Best streak x${state.bestStreak}`,
    `Clues banked ${state.cluesBanked} · spent ${state.cluesSpent} · moths caught ${state.caughtMoths}`,
    state.won ? 'Enter: next scene · M: map · R: replay' : 'Enter: try again · M: map',
  ];
  rows.forEach((row, i) => ctx.fillText(row, 640, 380 + i * 54));
}
