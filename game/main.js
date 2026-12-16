// EIGHT LIES IN KITE HARBOR: name the lie or lose a lamp — bank the
// clue or hunt in the dark. 60 scenes, 480 differences, 12 tools,
// 80 charms. Static files only, no network, keyboard and mouse.
import { newHunt, tap, chooseTag, tick, useTool, spendClueOnHint, bank, starsFor } from './js/game-core.js';
import { drawNameTheLie, drawPendingRing, tagCardAt } from './js/lantern/name-the-lie-3-tag-cards.js';
import { PANELS, panelAt } from './js/render/layout-1280x720.js';
import { drawHud } from './js/render/cover-hud-wrong-tap.js';
import { drawPanel } from './js/render/panel-renderer.js';
import { drawFoundRings } from './js/feedback/found-ring-overshoot.js';
import { drawToast } from './js/feedback/named-found-toast.js';
import { drawTools, toolButtons, toolAt } from './js/render/tool-drawer.js';
import { drawMagnifier } from './js/tools/magnifier-lens-zoom.js';
import { drawToolOverlays } from './js/render/hint-compass-bell-overlays.js';
import { drawMap, mapCellAt } from './js/render/map-60-scenes.js';
import { drawLedger } from './js/render/ledger-big-numbers.js';
import { drawCodex, drawHelp, drawResult } from './js/render/codex-help-result.js';
import { screenForKey } from './js/render/nav-five-screens.js';
import { drawThumbnailStrip } from './js/render/thumbnail-strip.js';
import { loadSave, storeSave } from './js/state/save-sanitize-never-crash.js';
import { applyWin } from './js/state/stars-and-unlocks.js';
import { HEROES, SKIES } from './js/scenes/60-scenes-15-heroes-4-skies.js';
import { KINDS, differencesFor } from './js/scenes/480-differences-8-per-scene.js';
import { makeCursor, moveCursor, drawCursor } from './js/input/keyboard-cursor-enter-tap.js';
import { sound } from './js/audio/webaudio-lantern-bells.js';
import { TOOLS } from './js/tools/12-tools-all-real.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let save = loadSave(localStorage);
let screen = 'play';
let drawer = false;
let state = newHunt(Math.min(save.unlocked - 1, 59));
let foundAt = {};
let pointer = { x: 640, y: 360 };
const cursor = makeCursor();
let settled = false;

function startScene(i) {
  state = newHunt(i);
  foundAt = {};
  settled = false;
  screen = 'play';
}
function settle() {
  if (settled || !state.over) return;
  settled = true;
  if (state.won) {
    const stars = starsFor(state);
    const { award } = applyWin(save, state.sceneIndex, stars, state);
    const hero = HEROES[Math.floor(state.sceneIndex / 4)];
    const sky = SKIES[state.sceneIndex % 4];
    award(`scene-${hero.id}-${sky.id}`);
    if (state.lanterns >= 6) award('honor-no-dark');
    if (state.bestStreak >= 8) award('honor-streak');
    if (save.scenesWon >= 60) award('honor-dawn');
    for (const slot of state.found) {
      const kind = state.diffs.find((d) => d.slot === slot)?.kind;
      if (kind && KINDS.includes(kind)) {
        save.kindCounts[kind] = (save.kindCounts[kind] || 0) + 1;
        if (save.kindCounts[kind] >= 5) award(`kind-${kind}`);
      }
    }
    sound.win();
  } else sound.lose();
  save.banked += state.cluesBanked;
  if (save.banked >= 10 && !save.charms.includes('honor-banked')) save.charms.push('honor-banked');
  for (const [id, n] of Object.entries(state.toolUses)) {
    save.toolUses[id] = (save.toolUses[id] || 0) + n;
  }
  storeSave(localStorage, save);
}
function doTap(local) {
  const r = tap(state, local.x, local.y);
  if (r.kind === 'pending') sound.tool();
  else if (r.kind === 'miss' || r.kind === 'moth') sound.miss();
  if (state.over) settle();
  return r;
}
function doChoose(index) {
  const before = state.found.length;
  const r = chooseTag(state, index);
  if (r.kind === 'found') {
    foundAt[r.diff.slot] = state.now;
    sound.find(state.streak);
  } else if (r.kind === 'wrong-name') sound.miss();
  if (state.found.length !== before || state.over) settle();
  return r;
}
canvas.addEventListener('pointermove', (e) => {
  const rect = canvas.getBoundingClientRect();
  pointer = {
    x: ((e.clientX - rect.left) / rect.width) * 1280,
    y: ((e.clientY - rect.top) / rect.height) * 720,
  };
});
canvas.addEventListener('pointerdown', (e) => {
  const rect = canvas.getBoundingClientRect();
  const px = ((e.clientX - rect.left) / rect.width) * 1280;
  const py = ((e.clientY - rect.top) / rect.height) * 720;
  if (screen === 'map') {
    const cell = mapCellAt(px, py);
    if (cell >= 0 && cell < save.unlocked) startScene(cell);
    return;
  }
  if (screen !== 'play') { screen = 'play'; return; }
  if (state.over) return;
  if (state.pending) {
    const card = tagCardAt(px, py);
    if (card >= 0) doChoose(card);
    return; // taps elsewhere are ignored while a lie waits to be named
  }
  const toolId = toolAt(toolButtons(drawer), px, py);
  if (toolId) { if (useTool(state, toolId).ok) sound.tool(); return; }
  const local = panelAt(px, py);
  if (local) doTap(local);
});
addEventListener('keydown', (e) => {
  const key = e.key;
  if (screen === 'help') { screen = 'play'; return; }
  const target = screenForKey(key);
  if (target) { screen = screen === target ? 'play' : target; return; }
  if (key === 'Escape') { screen = 'play'; return; }
  if (screen !== 'play') return;
  if (state.pending && (key === '1' || key === '2' || key === '3')) {
    doChoose(Number(key) - 1);
    return;
  }
  if (key === 'p' || key === 'P') { state.paused = !state.paused; return; }
  if (key === 't' || key === 'T') { drawer = !drawer; return; }
  if (key === 'b' || key === 'B') { if (bank(state).ok) sound.bank(); return; }
  if (key === 'h' || key === 'H') { spendClueOnHint(state); return; }
  if (key === 'r' || key === 'R') { startScene(state.sceneIndex); return; }
  const tool = TOOLS.find((t) => t.key === key);
  if (tool) { if (useTool(state, tool.id).ok) sound.tool(); return; }
  if (moveCursor(cursor, key)) { e.preventDefault(); return; }
  if (key === 'Enter') {
    if (state.over) {
      startScene(state.won ? Math.min(59, state.sceneIndex + 1) : state.sceneIndex);
    } else if (cursor.visible) doTap({ x: cursor.x, y: cursor.y });
  }
});

// Screenshot presets: real game state, posed mid-hunt, no save writes.
function preset(name) {
  save = {
    unlocked: 53, stars: {}, charms: [], kindCounts: {}, banked: 14,
    toolUses: { hint: 9, magnifier: 7, freeze: 5, relight: 4, shield: 6, mothnet: 3, compass: 8, bell: 4, anchor: 2, spyglass: 5, chart: 6, lantern: 2 },
    scenesWon: 52, bestScore: 8450,
  };
  for (let i = 0; i < 52; i++) save.stars[i] = 1 + (i % 3);
  for (let i = 0; i < 52; i++) {
    for (const d of differencesFor(i)) {
      save.kindCounts[d.kind] = (save.kindCounts[d.kind] || 0) + 1;
    }
  }
  save.charms = Array.from({ length: 68 }, (_, i) => `preset-${i}`);
  if (name === 'cover') {
    startScene(10); // Paper Whale at Festival
    state.now = 48; state.secondsLeft = 42;
    for (const slot of [0, 2, 4]) { state.found.push(slot); foundAt[slot] = 47.8; }
    state.streak = 4; state.bestStreak = 4; state.score = 1450;
    state.clues = 3; state.lanterns = 5;
    tap(state, state.diffs[6].x, state.diffs[6].y); // flag lie waits to be named
    state.magnifierUntil = 999;
    pointer = { x: 652 + 96, y: 92 + 238 }; // small lens over the kite lie, clear of the whale
  } else if (name === 'map') {
    startScene(52); screen = 'map'; // Giant Octopus at Dusk
  } else if (name === 'dark') {
    startScene(34); // Ink Pagoda at Festival
    state.now = 70; state.secondsLeft = 18;
    for (const slot of [0, 1, 3, 4, 5, 6, 7]) { state.found.push(slot); foundAt[slot] = 69.8; }
    state.streak = 7; state.score = 3900; state.clues = 2;
    state.lanterns = 2;
    state.toast = 'BRUSH HILL WENT DARK — 2 LANTERNS LEFT';
    state.toastAt = 69.9;
    state.hintSlot = 2; state.hintUntil = 999;
  } else if (name === 'ledger') {
    startScene(52); screen = 'ledger';
  }
}
if (shot) {
  preset(shot);
  document.querySelector('main').style.cssText = 'width:1280px;padding:0';
  document.querySelector('.hint').style.display = 'none';
  document.body.style.placeItems = 'start';
}

let last = performance.now();
function frame(tms) {
  const dt = Math.min(0.05, (tms - last) / 1000);
  last = tms;
  const time = tms / 1000;
  if (screen === 'play' && !shot) { tick(state, dt); settle(); }
  if (screen === 'map') {
    drawMap(ctx, save, state.sceneIndex);
    drawThumbnailStrip(ctx, save, state.sceneIndex, 640);
  } else if (screen === 'ledger') drawLedger(ctx, save);
  else if (screen === 'codex') drawCodex(ctx, save);
  else if (screen === 'help') drawHelp(ctx);
  else {
    drawHud(ctx, state);
    PANELS.forEach((panel, i) => {
      drawPanel(ctx, panel, state, i === 1, time);
      drawFoundRings(ctx, panel, state, foundAt, i === 1);
      drawPendingRing(ctx, panel, state, time);
    });
    drawToolOverlays(ctx, PANELS, state, time);
    if (state.magnifierUntil > state.now) {
      const local = panelAt(pointer.x, pointer.y);
      if (local) {
        const panel = PANELS[local.panel];
        drawMagnifier(ctx, panel, pointer, () => {
          drawPanel(ctx, panel, state, local.panel === 1, time);
          drawFoundRings(ctx, panel, state, foundAt, local.panel === 1);
        });
      }
    }
    if (cursor.visible) drawCursor(ctx, PANELS[cursor.panel], cursor);
    if (state.pending) drawNameTheLie(ctx, state);
    else {
      drawTools(ctx, state, drawer);
      drawToast(ctx, state, 1280);
    }
    if (state.paused) drawHelp(ctx);
    if (state.over) drawResult(ctx, state, starsFor(state));
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
