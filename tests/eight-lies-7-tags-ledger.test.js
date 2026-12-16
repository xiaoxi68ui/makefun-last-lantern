// Eight lies wear seven tags: every kind is tagged, the ledger sums
// per-kind finds by tag, and 104 won scenes tag exactly 832 finds.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LIE_TAGS, TAG_ORDER, tagForKind, lieLedger } from '../game/js/scenes/eight-lies-7-tags-18-kinds.js';
import { KINDS, differencesFor } from '../game/js/scenes/960-differences-8-per-scene.js';

test('all 18 kinds carry one of the 7 lie tags', () => {
  assert.equal(Object.keys(LIE_TAGS).length, 18);
  assert.equal(TAG_ORDER.length, 7);
  for (const kind of ['moon', 'sash', ...KINDS]) {
    assert.ok(TAG_ORDER.includes(tagForKind(kind)), kind);
  }
  assert.equal(tagForKind('moon'), 'RECOLOURED');
  assert.equal(tagForKind('fan'), 'FOLDED');
  assert.equal(tagForKind('ribbon'), 'UNTIED');
  assert.equal(tagForKind('flag'), 'TURNED');
});

test('lie ledger groups kind counts by tag and totals them', () => {
  const save = { kindCounts: { moon: 24, sash: 24, fan: 3, ribbon: 2, junk: 99 } };
  const { rows, total } = lieLedger(save);
  assert.equal(rows.find((r) => r.tag === 'RECOLOURED').count, 48);
  assert.equal(rows.find((r) => r.tag === 'FOLDED').count, 3);
  assert.equal(rows.find((r) => r.tag === 'UNTIED').count, 2);
  assert.equal(total, 53);
  assert.deepEqual(lieLedger(null).total, 0);
  assert.deepEqual(lieLedger({}).rows.map((r) => r.tag), TAG_ORDER);
});

test('104 won scenes tag exactly 832 finds, cover scene tags are true', () => {
  const kindCounts = {};
  for (let i = 0; i < 104; i++) {
    for (const d of differencesFor(i)) kindCounts[d.kind] = (kindCounts[d.kind] || 0) + 1;
  }
  assert.equal(lieLedger({ kindCounts }).total, 832);
  const cover = differencesFor(10);
  assert.deepEqual([0, 2, 4].map((slot) => tagForKind(cover[slot].kind)),
    ['RECOLOURED', 'FOLDED', 'UNTIED']);
});
