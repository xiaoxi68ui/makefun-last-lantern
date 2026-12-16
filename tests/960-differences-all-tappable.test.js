// Every scene, every difference: tappable, named, non-overlapping.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../game/js/scenes/120-scenes-15-heroes-8-skies.js';
import { differencesFor, TOTAL_DIFFERENCES, allDifferences } from '../game/js/scenes/960-differences-8-per-scene.js';
import { decoysFor } from '../game/js/scenes/3-moth-decoys-per-scene.js';
import { newHunt, tap, chooseTag } from '../game/js/game-core.js';
import { tagForKind } from '../game/js/scenes/eight-lies-7-tags-18-kinds.js';

// Tap a difference, then name it right from its 3 tag cards.
export function tapAndName(s, d) {
  const r = tap(s, d.x, d.y);
  assert.equal(r.kind, 'pending');
  return chooseTag(s, s.pending.choices.indexOf(tagForKind(d.kind)));
}
import { CHARMS } from '../game/js/state/140-charms-codex.js';
import { TOOLS } from '../game/js/tools/12-tools-all-real.js';

test('scale: 120 scenes, 960 differences, 12 tools, 140 charms', () => {
  assert.equal(SCENES.length, 120);
  assert.equal(TOTAL_DIFFERENCES, 960);
  assert.equal(allDifferences().length, 960);
  assert.equal(TOOLS.length, 12);
  assert.equal(CHARMS.length, 140);
  assert.equal(CHARMS.filter((c) => c.id.startsWith('scene-')).length, 120);
  assert.equal(CHARMS.filter((c) => c.id.startsWith('kind-')).length, 16);
  assert.equal(CHARMS.filter((c) => c.id.startsWith('honor-')).length, 4);
});
test('all 120 scenes clear by tapping and naming their 8 differences', () => {
  for (const scene of SCENES) {
    const s = newHunt(scene.index);
    for (const d of s.diffs) {
      const r = tapAndName(s, d);
      assert.equal(r.kind, 'found', `scene ${scene.index} slot ${d.slot}`);
    }
    assert.equal(s.won, true);
    assert.equal(s.found.length, 8);
  }
});
test('differences never overlap and stay inside the panel', () => {
  for (const scene of SCENES) {
    const diffs = differencesFor(scene.index);
    assert.equal(new Set(diffs.map((d) => d.slot)).size, 8);
    for (const d of diffs) {
      assert.ok(d.x - d.r >= 0 && d.x + d.r <= 612, d.kind);
      assert.ok(d.y - d.r >= 0 && d.y + d.r <= 512, d.kind);
      assert.ok(d.name.length > 8);
    }
    for (let i = 0; i < diffs.length; i++) {
      for (let j = i + 1; j < diffs.length; j++) {
        const dist = Math.hypot(diffs[i].x - diffs[j].x, diffs[i].y - diffs[j].y);
        assert.ok(dist > diffs[i].r + diffs[j].r - 30, `slots ${i}/${j} too close`);
      }
    }
  }
});
test('three moth decoys per scene, clear of difference centers', () => {
  for (const scene of SCENES) {
    const decoys = decoysFor(scene.index);
    assert.equal(decoys.length, 3);
    for (const m of decoys) {
      for (const d of differencesFor(scene.index)) {
        assert.ok(Math.hypot(m.x - d.x, m.y - d.y) > d.r, 'moth on a difference');
      }
    }
  }
});
