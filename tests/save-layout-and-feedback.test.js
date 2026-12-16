// Forged saves never crash, layout math holds, feedback helpers behave.
import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeSave, defaultSave, loadSave, storeSave } from '../game/js/state/save-sanitize-never-crash.js';
import { PANELS, panelAt, STRIP } from '../game/js/render/layout-1280x720.js';
import { ringScale } from '../game/js/feedback/found-ring-overshoot.js';
import { fmtClock } from '../game/js/render/cover-hud-wrong-tap.js';
import { makeCursor, moveCursor } from '../game/js/input/keyboard-cursor-enter-tap.js';
import { toolButtons, toolAt } from '../game/js/render/tool-drawer.js';
import { mapCellAt } from '../game/js/render/map-120-scenes.js';

test('sanitize clamps forged saves to sane ranges', () => {
  const s = sanitizeSave({ unlocked: 9999, stars: { 0: 99, x: 3, 59: 2, 75: 2 }, charms: [1, 'a'], banked: -5 });
  assert.equal(s.unlocked, 120);
  assert.equal(s.stars[0], 3);
  assert.equal(s.stars[59], 2);
  assert.equal(s.stars[75], undefined);
  assert.deepEqual(s.charms, ['a']);
  assert.equal(s.banked, 0);
  assert.deepEqual(sanitizeSave(null), defaultSave());
  assert.deepEqual(sanitizeSave('junk'), defaultSave());
});
test('save round-trips through storage', () => {
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  const save = defaultSave();
  save.unlocked = 12; save.stars[3] = 2;
  storeSave(storage, save);
  assert.equal(loadSave(storage).unlocked, 12);
  assert.equal(loadSave(storage).stars[3], 2);
});
test('panels cover 68% of the frame and hit-test both sides', () => {
  const area = PANELS.reduce((a, p) => a + p.w * p.h, 0) / (1280 * 720);
  assert.ok(area > 0.65, `panel area ${area}`);
  assert.equal(panelAt(100, 200).panel, 0);
  assert.equal(panelAt(900, 200).panel, 1);
  assert.equal(panelAt(640, 200), null);
  assert.match(STRIP, /120 SCENES · 960 DIFFERENCES · 12 TOOLS · 140 CHARMS/);
});
test('ring overshoot, clock format, cursor clamp, buttons, map cells', () => {
  assert.ok(ringScale(0.1) > 1);
  assert.equal(ringScale(2), 1);
  assert.equal(fmtClock(42), '0:42');
  assert.equal(fmtClock(125), '2:05');
  const c = makeCursor();
  for (let i = 0; i < 40; i++) moveCursor(c, 'ArrowRight');
  assert.ok(c.x <= 600);
  const buttons = toolButtons(false);
  assert.equal(buttons.length, 5);
  assert.equal(toolAt(buttons, buttons[0].x + 5, buttons[0].y + 5), 'hint');
  assert.equal(toolButtons(true).length, 12);
  assert.equal(mapCellAt(42, 125), 0);
  assert.equal(mapCellAt(37 + 14 * 81 + 38, 120 + 7 * 63 + 29), 119);
  assert.equal(mapCellAt(10, 10), -1);
});
