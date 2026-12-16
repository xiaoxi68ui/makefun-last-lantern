// Core hunt state machine, DOM-free so node tests can play every scene
// to completion: tap a lie, name it from 3 tag cards to ring it found,
// miss or misname and a lantern dies; tools, bank, win and lose.
import { sceneAt } from './scenes/120-scenes-15-heroes-8-skies.js';
import { differencesFor } from './scenes/960-differences-8-per-scene.js';
import { decoysFor } from './scenes/3-moth-decoys-per-scene.js';
import { freshCharges, toolById } from './tools/12-tools-all-real.js';
import { wrongTap, MAX_LANTERNS } from './lantern/wrong-tap-puts-out-a-lantern.js';
import { earnClue, spendClue, bankClue } from './economy/bank-the-clue-or-hunt-dark.js';
import { scoreFind, breakStreak, starsFor } from './economy/combo-streak-scoring.js';
import { pendingFor } from './lantern/name-the-lie-3-tag-cards.js';

export function newHunt(sceneIndex, now = 0) {
  const scene = sceneAt(sceneIndex);
  return {
    scene, sceneIndex: scene.index,
    diffs: differencesFor(scene.index),
    decoys: decoysFor(scene.index),
    found: [], pending: null, caughtMoths: 0, lanterns: MAX_LANTERNS,
    secondsLeft: scene.seconds, now, lastFindAt: now,
    score: 0, streak: 0, bestStreak: 0,
    clues: 1, cluesSpent: 0, cluesBanked: 0,
    charges: freshCharges(), toolUses: {},
    shield: false, anchorUntil: -1, freezeUntil: -1,
    magnifierUntil: -1, hintSlot: -1, hintUntil: -1,
    compassUntil: -1, bellZone: null, report: null,
    toast: '', toastAt: -9, darkStreet: null, darkAt: -9,
    over: false, won: false, paused: false,
  };
}
export const left = (s) => s.diffs.length - s.found.length;
function say(s, toast) { s.toast = toast; s.toastAt = s.now; }
export function tap(s, x, y) {
  if (s.over || s.paused) return { kind: 'ignored' };
  // A lie is waiting to be named: taps elsewhere do nothing, the
  // 3 tag cards (or keys 1/2/3) are the only move that counts.
  if (s.pending) return { kind: 'pending', pending: s.pending };
  const hit = s.diffs.find((d) => !s.found.includes(d.slot)
    && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    s.pending = pendingFor(s.sceneIndex, hit);
    say(s, 'NAME THE LIE — PICK ITS TAG');
    return { kind: 'pending', diff: hit, pending: s.pending };
  }
  const moth = s.decoys.find((d) => Math.hypot(d.x - x, d.y - y) <= d.r);
  breakStreak(s);
  const r = wrongTap(s, s.scene.hero.street);
  say(s, moth ? `MOTH! ${r.toast}` : r.toast);
  if (r.lost) { s.over = true; s.won = false; }
  return { kind: moth ? 'moth' : 'miss', ...r };
}
// Name the pending lie from its 3 tag cards. Right: ring found, score
// and a clue. Wrong: a lantern goes out and the lie stays tappable.
export function chooseTag(s, index) {
  if (s.over || s.paused || !s.pending) return { kind: 'ignored' };
  const pending = s.pending;
  const diff = s.diffs.find((d) => d.slot === pending.slot);
  s.pending = null;
  if (pending.choices[index] === pending.correct) {
    s.found.push(diff.slot);
    const since = s.now - s.lastFindAt;
    const { gained } = scoreFind(s, since);
    earnClue(s);
    say(s, `FOUND: ${diff.name.toUpperCase()} +${gained}`);
    if (s.found.length === s.diffs.length) { s.over = true; s.won = true; }
    return { kind: 'found', diff, gained, tag: pending.correct };
  }
  breakStreak(s);
  const r = wrongTap(s, s.scene.hero.street);
  say(s, `WRONG NAME — ${r.toast}`);
  if (r.lost) { s.over = true; s.won = false; }
  return { kind: 'wrong-name', diff, ...r };
}
export function tick(s, dt) {
  if (s.over || s.paused) return;
  s.now += dt;
  if (s.freezeUntil > s.now) return;
  s.secondsLeft -= dt;
  if (s.secondsLeft <= 0) {
    s.secondsLeft = 0; s.over = true; s.won = false;
    say(s, 'DAWN CAME — THE LIES KEPT THE STREET');
  }
}
export function useTool(s, id) {
  const tool = toolById(id);
  if (!tool || s.over || (s.charges[id] || 0) <= 0) return { ok: false };
  const unfound = s.diffs.filter((d) => !s.found.includes(d.slot));
  s.charges[id] -= 1;
  s.toolUses[id] = (s.toolUses[id] || 0) + 1;
  const done = (toast, extra = {}) => { say(s, toast); return { ok: true, toast, ...extra }; };
  switch (id) {
    case 'hint': {
      if (!unfound.length) return done('NOTHING LEFT TO HINT');
      s.hintSlot = unfound[0].slot; s.hintUntil = s.now + 4;
      return done(`HINT RING: ${unfound[0].zone.toUpperCase()} ZONE`);
    }
    case 'magnifier': s.magnifierUntil = s.now + 20; return done('MAGNIFIER 2.2x — FOLLOW THE LENS');
    case 'freeze': s.freezeUntil = s.now + 8; return done('CLOCK FROZEN 8s');
    case 'relight':
      s.lanterns = Math.min(MAX_LANTERNS + 1, s.lanterns + 1);
      return done(`RELIT — ${s.lanterns} LANTERNS BURNING`);
    case 'shield': s.shield = true; return done('GLASS SHIELD UP — ONE FREE MISS');
    case 'mothnet':
      s.caughtMoths += s.decoys.length; s.decoys = [];
      return done('MOTH NET: 3 DECOYS CAUGHT');
    case 'compass': s.compassUntil = s.now + 6; return done('COMPASS: FOLLOW THE ARROW');
    case 'bell': {
      const zones = {};
      for (const d of unfound) zones[d.zone] = (zones[d.zone] || 0) + 1;
      s.bellZone = Object.entries(zones).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
      return done(`TRUTH BELL: MOST LIES IN THE ${String(s.bellZone).toUpperCase()} ZONE`);
    }
    case 'anchor': s.anchorUntil = s.now + 15; return done('DAWN ANCHOR: LANTERNS SAFE 15s');
    case 'spyglass':
      s.report = unfound.map((d) => d.kind);
      return done(`SPYGLASS: ${s.report.join(' · ').toUpperCase()}`);
    case 'chart': {
      const q = [0, 0, 0, 0];
      for (const d of unfound) q[(d.y > 256 ? 2 : 0) + (d.x > 306 ? 1 : 0)] += 1;
      s.report = q;
      return done(`CHART NW ${q[0]} · NE ${q[1]} · SW ${q[2]} · SE ${q[3]}`);
    }
    case 'lantern':
      s.lanterns += 1;
      return done(`SPARE LANTERN LIT — ${s.lanterns} BURNING`);
    default: return { ok: false };
  }
}
export function spendClueOnHint(s) {
  if (!spendClue(s)) { say(s, 'NO CLUE TO SPEND — FIND ONE FIRST'); return { ok: false }; }
  s.charges.hint += 1;
  return useTool(s, 'hint');
}
export function bank(s) {
  const r = bankClue(s);
  if (!r) { say(s, 'NO CLUE TO BANK'); return { ok: false }; }
  say(s, r.toast);
  return { ok: true, ...r };
}
export { starsFor };
