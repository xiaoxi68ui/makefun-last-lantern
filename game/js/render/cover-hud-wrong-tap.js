// Cover HUD: the count-and-place title in giant type, the consequence
// under it, the remaining counter, the clock, a bold scene pill and the
// numeric proof strip. Readable at 320px wide: 8 LIES IN KITE HARBOR,
// WRONG TAP = LAMP OUT, 5 LEFT, 0:42, four numbers.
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
  // giant count-and-place title: 8 lies in this scene's street
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffdf6b';
  const title = `8 LIES IN ${state.scene.hero.street}`;
  let titleSize = 47;
  ctx.font = `900 ${titleSize}px system-ui, sans-serif`;
  while (ctx.measureText(title).width > 762 && titleSize > 30) {
    titleSize -= 2;
    ctx.font = `900 ${titleSize}px system-ui, sans-serif`;
  }
  ctx.fillText(title, 18, 30);
  // consequence line, second loudest thing on the cover
  ctx.fillStyle = '#ff6b6b';
  ctx.font = '900 29px system-ui, sans-serif';
  ctx.fillText('WRONG TAP = LAMP OUT', 18, 72);
  // scene pill: where you are in the 120, big enough to read small
  const pill = `SCENE ${state.sceneIndex + 1}/120`;
  ctx.font = '900 25px system-ui, sans-serif';
  const pw = ctx.measureText(pill).width + 36;
  ctx.fillStyle = '#2e2560';
  ctx.beginPath(); ctx.roundRect(392, 54, pw, 36, 12); ctx.fill();
  ctx.strokeStyle = '#8be9fd'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#cfe0ff';
  ctx.textAlign = 'center';
  ctx.fillText(pill, 392 + pw / 2, 73);
  // remaining counter pill
  ctx.fillStyle = '#e0232e';
  ctx.beginPath(); ctx.roundRect(800, 10, 176, 62, 14); ctx.fill();
  ctx.fillStyle = '#fff8e7';
  ctx.font = '900 42px system-ui, sans-serif';
  ctx.fillText(`${left(state)} LEFT`, 888, 42);
  // clock
  const urgent = state.secondsLeft <= 15 && !state.over;
  ctx.fillStyle = urgent ? '#ff5d5d' : '#fff8e7';
  ctx.font = '900 48px system-ui, sans-serif';
  ctx.fillText(fmtClock(state.secondsLeft), 1046, 42);
  if (state.freezeUntil > state.now) {
    ctx.font = '800 17px system-ui, sans-serif';
    ctx.fillStyle = '#8be9fd';
    ctx.fillText('FROZEN', 1046, 80);
  }
  // found count, one line, no small-print cluster
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffd166';
  ctx.font = '900 24px system-ui, sans-serif';
  ctx.fillText(`FOUND ${state.found.length}/8`, 1262, 42);
  // footer strip
  ctx.fillStyle = '#0f0b26';
  ctx.fillRect(0, 656, 1280, 64);
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 30px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(STRIP, 640, 689);
}
