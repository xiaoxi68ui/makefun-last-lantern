// The dilemma rules: wrong taps kill lanterns, moths cost the same,
// shields and anchors save one, banking pays time and points, and all
// 12 tools really change state.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newHunt, tap, chooseTag, tick, useTool, bank, spendClueOnHint, starsFor } from '../game/js/game-core.js';
import { TOOLS } from '../game/js/tools/12-tools-all-real.js';
import { tagForKind } from '../game/js/scenes/eight-lies-7-tags-18-kinds.js';

// Tap a difference, then name it right from its 3 tag cards.
function tapAndName(s, d) {
  tap(s, d.x, d.y);
  return chooseTag(s, s.pending.choices.indexOf(tagForKind(d.kind)));
}

test('six wrong taps put out six lanterns and lose', () => {
  const s = newHunt(0);
  for (let i = 0; i < 6; i++) tap(s, 20, 500);
  assert.equal(s.lanterns, 0);
  assert.equal(s.over, true);
  assert.equal(s.won, false);
});
test('tapping a moth costs a lantern and names the street', () => {
  const s = newHunt(3);
  const m = s.decoys[0];
  const r = tap(s, m.x, m.y);
  assert.equal(r.kind, 'moth');
  assert.equal(s.lanterns, 5);
  assert.match(s.toast, /WENT DARK/);
});
test('shield and anchor each save a lantern', () => {
  const s = newHunt(1);
  useTool(s, 'shield');
  tap(s, 20, 500);
  assert.equal(s.lanterns, 6);
  useTool(s, 'anchor');
  tap(s, 20, 500);
  assert.equal(s.lanterns, 6);
});
test('banking a clue pays +6s and +150, spending rings a hint', () => {
  const s = newHunt(2);
  const before = s.secondsLeft;
  assert.equal(bank(s).ok, true);
  assert.equal(s.secondsLeft, before + 6);
  assert.equal(s.score, 150);
  assert.equal(bank(s).ok, false); // no clues left
  tapAndName(s, s.diffs[0]); // earn one back
  assert.equal(spendClueOnHint(s).ok, true);
  assert.ok(s.hintUntil > s.now);
});
test('every one of the 12 tools changes state', () => {
  for (const tool of TOOLS) {
    const s = newHunt(5);
    s.lanterns = 3;
    const snapshot = JSON.stringify([s.lanterns, s.shield, s.decoys.length,
      s.hintUntil, s.magnifierUntil, s.freezeUntil, s.anchorUntil,
      s.compassUntil, s.bellZone, s.report]);
    const r = useTool(s, tool.id);
    assert.equal(r.ok, true, tool.id);
    const after = JSON.stringify([s.lanterns, s.shield, s.decoys.length,
      s.hintUntil, s.magnifierUntil, s.freezeUntil, s.anchorUntil,
      s.compassUntil, s.bellZone, s.report]);
    assert.notEqual(after, snapshot, `${tool.id} did nothing`);
    assert.equal(s.toolUses[tool.id], 1);
  }
});
test('freeze stops the clock, timeout loses, stars grade the win', () => {
  const s = newHunt(0);
  useTool(s, 'freeze');
  const left0 = s.secondsLeft;
  tick(s, 5);
  assert.equal(s.secondsLeft, left0);
  const t = newHunt(0);
  tick(t, 999);
  assert.equal(t.over, true);
  assert.equal(t.won, false);
  const w = newHunt(0);
  for (const d of w.diffs) tapAndName(w, d);
  assert.equal(starsFor(w), 3);
});
test('streak scoring rewards fast consecutive finds', () => {
  const s = newHunt(0);
  tapAndName(s, s.diffs[0]);
  const first = s.score;
  s.now += 1;
  tapAndName(s, s.diffs[1]);
  assert.ok(s.score - first > first, 'second find pays more');
  tap(s, 20, 500);
  assert.equal(s.streak, 0);
});
