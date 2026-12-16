// NAME THE LIE: tapping a difference only makes it pending. Three tag
// cards (true tag + two decoys, seeded order) decide: right rings it
// found with score and clue, wrong puts out a lantern and the lie
// stays tappable. Taps elsewhere while pending are ignored.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newHunt, tap, chooseTag } from '../game/js/game-core.js';
import { SCENES } from '../game/js/scenes/120-scenes-15-heroes-8-skies.js';
import { differencesFor } from '../game/js/scenes/960-differences-8-per-scene.js';
import { TAG_ORDER, tagForKind } from '../game/js/scenes/eight-lies-7-tags-18-kinds.js';
import { tagChoicesFor, tagCardButtons, tagCardAt } from '../game/js/lantern/name-the-lie-3-tag-cards.js';

test('every difference deals 3 distinct cards with exactly one true tag', () => {
  for (const scene of SCENES) {
    for (const d of differencesFor(scene.index)) {
      const choices = tagChoicesFor(scene.index, d);
      assert.equal(choices.length, 3);
      assert.equal(new Set(choices).size, 3, `scene ${scene.index} slot ${d.slot}`);
      assert.equal(choices.filter((c) => c === tagForKind(d.kind)).length, 1);
      for (const c of choices) assert.ok(TAG_ORDER.includes(c), c);
      // deterministic: same scene + slot, same deal, every time
      assert.deepEqual(tagChoicesFor(scene.index, d), choices);
    }
  }
});

test('tap makes a lie pending, naming it right rings it found', () => {
  const s = newHunt(10);
  const d = s.diffs[6]; // the flag lie on the cover scene
  const r = tap(s, d.x, d.y);
  assert.equal(r.kind, 'pending');
  assert.equal(s.found.length, 0);
  assert.equal(s.pending.slot, 6);
  assert.deepEqual(s.pending.choices, ['VANISHED', 'TURNED', 'FOLDED']);
  const clues = s.clues;
  const named = chooseTag(s, 1); // TURNED
  assert.equal(named.kind, 'found');
  assert.equal(named.tag, 'TURNED');
  assert.ok(named.gained > 0);
  assert.deepEqual(s.found, [6]);
  assert.equal(s.clues, clues + 1);
  assert.equal(s.pending, null);
  assert.match(s.toast, /FOUND: THE FLAG FLIPPED/);
});

test('wrong name puts out a lantern, lie stays tappable and nameable', () => {
  const s = newHunt(10);
  const d = s.diffs[6];
  tap(s, d.x, d.y);
  const wrong = s.pending.choices.findIndex((c) => c !== s.pending.correct);
  const r = chooseTag(s, wrong);
  assert.equal(r.kind, 'wrong-name');
  assert.equal(s.lanterns, 5);
  assert.equal(s.found.length, 0);
  assert.equal(s.pending, null);
  assert.equal(s.streak, 0);
  assert.match(s.toast, /WRONG NAME/);
  // same lie, same deal: tap again and name it right this time
  tap(s, d.x, d.y);
  assert.deepEqual(s.pending.choices, ['VANISHED', 'TURNED', 'FOLDED']);
  assert.equal(chooseTag(s, 1).kind, 'found');
  assert.equal(s.lanterns, 5);
});

test('taps elsewhere while pending are ignored, no lantern lost', () => {
  const s = newHunt(3);
  tap(s, s.diffs[0].x, s.diffs[0].y);
  assert.ok(s.pending);
  for (const [x, y] of [[20, 500], [s.diffs[1].x, s.diffs[1].y], [s.decoys[0].x, s.decoys[0].y]]) {
    assert.equal(tap(s, x, y).kind, 'pending');
  }
  assert.equal(s.lanterns, 6);
  assert.equal(s.found.length, 0);
  assert.equal(s.pending.slot, 0);
  // choosing with nothing pending is a no-op
  const t = newHunt(3);
  assert.equal(chooseTag(t, 0).kind, 'ignored');
  assert.equal(t.lanterns, 6);
});

test('wrong name on the last lantern loses in the dark', () => {
  const s = newHunt(0);
  s.lanterns = 1;
  tap(s, s.diffs[2].x, s.diffs[2].y);
  const wrong = s.pending.choices.findIndex((c) => c !== s.pending.correct);
  chooseTag(s, wrong);
  assert.equal(s.lanterns, 0);
  assert.equal(s.over, true);
  assert.equal(s.won, false);
});

test('tag cards hit-test by mouse coordinates, clear of the strip', () => {
  const buttons = tagCardButtons();
  assert.equal(buttons.length, 3);
  buttons.forEach((b, i) => {
    assert.equal(tagCardAt(b.x + b.w / 2, b.y + b.h / 2), i);
    assert.ok(b.y + b.h <= 656, 'card overlaps the numeric strip');
    assert.ok(b.x + b.w <= 1280);
  });
  assert.equal(tagCardAt(100, 620), -1); // NAME THE LIE title zone
  assert.equal(tagCardAt(640, 300), -1); // panels
  assert.equal(tagCardAt(640, 690), -1); // numeric strip
});
