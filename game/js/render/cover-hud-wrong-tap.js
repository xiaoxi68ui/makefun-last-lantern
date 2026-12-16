// Cover HUD: the dilemma in giant type, the remaining counter, the
// clock, the lantern row and the numeric proof strip. Readable at
// 320px wide: WRONG TAP = ONE LAMP OUT, 5 LEFT, 0:42, four numbers.
import { STRIP } from './layout-1280x720.js';
import { left } from '../game-core.js';

export function fmtClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
export function drawHud(ctx, state) {
  ctx.fillStyle = '#171233';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textBaseline = 'middle';
  // giant consequence instruction
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 44px system-ui, sans-serif';
  ctx.fillText('WRONG TAP = ONE LAMP OUT!', 18, 42);
  // remaining counter pill
  ctx.fillStyle = '#e0232e';
  ctx.beginPath(); ctx.roundRect(806, 12, 168, 58, 14); ctx.fill();
  ctx.fillStyle = '#fff8e7';
  ctx.font = '900 40px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${left(state)} LEFT`, 890, 43);
  // clock
  const urgent = state.secondsLeft <= 15 && !state.over;
  ctx.fillStyle = urgent ? '#ff5d5d' : '#fff8e7';
  ctx.font = '900 46px system-ui, sans-serif';
  ctx.fillText(fmtClock(state.secondsLeft), 1032, 43);
  if (state.freezeUntil > state.now) {
    ctx.font = '800 17px system-ui, sans-serif';
    ctx.fillStyle = '#8be9fd';
    ctx.fillText('FROZEN', 1046, 76);
  }
  // found / streak / clues
  ctx.textAlign = 'right';
  ctx.fillStyle = '#cfe0ff';
  ctx.font = '800 21px system-ui, sans-serif';
  ctx.fillText(`FOUND ${state.found.length}/8`, 1262, 28);
  ctx.fillStyle = '#ffd166';
  ctx.font = '800 17px system-ui, sans-serif';
  ctx.fillText(`STREAK x${Math.max(1, state.streak)} · CLUES ${state.clues}`, 1262, 56);
  // scene line
  ctx.textAlign = 'left';
  ctx.fillStyle = '#b8aee0';
  ctx.font = '700 19px system-ui, sans-serif';
  ctx.fillText(`Scene ${state.sceneIndex + 1}/40 · ${state.scene.title} · ${state.scene.hero.street}`, 18, 78);
  // footer strip
  ctx.fillStyle = '#0f0b26';
  ctx.fillRect(0, 656, 1280, 64);
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 30px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(STRIP, 640, 689);
}
