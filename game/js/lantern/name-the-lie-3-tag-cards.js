// NAME THE LIE: tapping a difference does not ring it. It goes pending
// and three tag cards rise at the foot of the stage — the true tag and
// two decoys, dealt in a seeded order. Name it right (click a card or
// press 1/2/3) and the lie rings found with its clue; name it wrong
// and a lantern goes out, exactly like a wrong tap, while the lie
// itself stays in play to be tapped and named again. Taps elsewhere
// while a lie is pending are ignored: the name is the move.
import { TAG_ORDER, tagForKind } from '../scenes/eight-lies-7-tags-18-kinds.js';
import { rng } from '../rng/seeded-deterministic.js';

// Deterministic deal: same scene + slot always offers the same three
// cards in the same order, so a retry after a wrong name is a memory
// test the player can actually learn from, never a reshuffled guess.
export function tagChoicesFor(sceneIndex, diff) {
  const correct = tagForKind(diff.kind);
  const r = rng(7919 + sceneIndex * 131 + diff.slot * 17 + diff.kind.length * 7);
  const decoys = TAG_ORDER.filter((t) => t !== correct);
  for (let i = decoys.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [decoys[i], decoys[j]] = [decoys[j], decoys[i]];
  }
  const choices = [correct, decoys[0], decoys[1]];
  for (let i = choices.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  return choices;
}
export function pendingFor(sceneIndex, diff) {
  return {
    slot: diff.slot, kind: diff.kind, name: diff.name,
    correct: tagForKind(diff.kind),
    choices: tagChoicesFor(sceneIndex, diff),
  };
}

// Card geometry: the band replaces the tool row (panels end at y 604,
// the numeric strip starts at 656), so the cards never cover the hero.
export const NAME_BAND = { y: 584, h: 72 };
export function tagCardButtons() {
  return [0, 1, 2].map((i) => ({ index: i, x: 372 + i * 302, y: 592, w: 288, h: 56 }));
}
export function tagCardAt(px, py) {
  const b = tagCardButtons().find((v) => px >= v.x && px <= v.x + v.w && py >= v.y && py <= v.y + v.h);
  return b ? b.index : -1;
}

const CARD_COLORS = ['#ffd166', '#8be9fd', '#ff8fa3'];
export function drawNameTheLie(ctx, state) {
  if (!state.pending) return;
  ctx.save();
  ctx.fillStyle = '#241457';
  ctx.fillRect(0, NAME_BAND.y, 1280, NAME_BAND.h);
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(0, NAME_BAND.y, 1280, 4);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffdf6b';
  ctx.font = '900 38px system-ui, sans-serif';
  ctx.fillText('NAME THE LIE', 22, 612);
  ctx.fillStyle = '#ff8fa3';
  ctx.font = '800 17px system-ui, sans-serif';
  ctx.fillText('wrong name = lamp out', 24, 642);
  tagCardButtons().forEach((b, i) => {
    ctx.fillStyle = '#171233';
    ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 14); ctx.fill();
    ctx.strokeStyle = CARD_COLORS[i]; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = CARD_COLORS[i];
    ctx.beginPath(); ctx.arc(b.x + 34, b.y + b.h / 2, 19, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#171233';
    ctx.font = '900 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), b.x + 34, b.y + b.h / 2 + 1);
    ctx.fillStyle = '#fff8e7';
    ctx.font = '900 31px system-ui, sans-serif';
    ctx.fillText(state.pending.choices[i], b.x + 62 + (b.w - 62) / 2, b.y + b.h / 2 + 1, b.w - 72);
    ctx.textAlign = 'left';
  });
  ctx.restore();
}
// Pulsing amber ring + "?" badge on the pending lie in both panels:
// the thing to name, marked before it is rung.
export function drawPendingRing(ctx, panel, state, time) {
  if (!state.pending) return;
  const d = state.diffs.find((v) => v.slot === state.pending.slot);
  if (!d) return;
  const pulse = 1 + Math.sin(time * 5) * 0.07;
  const cx = panel.x + d.x, cy = panel.y + d.y, r = d.r * 1.08 * pulse;
  ctx.save();
  ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 9;
  ctx.setLineDash([20, 12]);
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 6;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffb703';
  ctx.beginPath(); ctx.arc(cx + r * 0.72, cy - r * 0.72, 19, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#171233';
  ctx.font = '900 26px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('?', cx + r * 0.72, cy - r * 0.72 + 1);
  ctx.restore();
}
