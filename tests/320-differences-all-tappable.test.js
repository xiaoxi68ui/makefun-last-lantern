// Every scene, every difference: tappable, named, non-overlapping.
import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENES } from '../game/js/scenes/40-scenes-10-heroes-4-skies.js';
import { differencesFor, TOTAL_DIFFERENCES, allDifferences } from '../game/js/scenes/320-differences-8-per-scene.js';
import { decoysFor } from '../game/js/scenes/3-moth-decoys-per-scene.js';
import { newHunt, tap } from '../game/js/game-core.js';
import { CHARMS } from '../game/js/state/60-charms-codex.js';
import { TOOLS } from '../game/js/tools/12-tools-all-real.js';

test('scale: 40 scenes, 320 differences, 12 tools, 60 charms', () => {
  assert.equal(SCENES.length, 40);
  assert.equal(TOTAL_DIFFERENCES, 320);
  assert.equal(allDifferences().length, 320);
  assert.equal(TOOLS.length, 12);
  assert.equal(CHARMS.length, 60);
});
test('all 40 scenes clear by tapping their 8 differences', () => {
  for (const scene of SCENES) {
    const s = newHunt(scene.index);
    for (const d of s.diffs) {
      const r = tap(s, d.x, d.y);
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
