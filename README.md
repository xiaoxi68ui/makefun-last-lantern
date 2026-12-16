# Eight Lies in Kite Harbor: name the lie or lose a lamp — bank the clue or hunt in the dark. 120 scenes, 960 differences, 12 tools, 140 charms

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/xiaoxi68ui/makefun-last-lantern/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/xiaoxi68ui/makefun-last-lantern/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Two pictures of a lantern street. One lamp lies: 8 differences hide
between THE TRUTH and ONE LAMP LIES — a moon that changed color, a
crimson sash turned teal, a fan folded shut. Tap a difference in
either picture and it is not found yet: NAME THE LIE. Three tag cards
rise — the true tag and two decoys — and only naming it right
(RECOLOURED, TURNED, VANISHED, FOLDED, RESHAPED, DARKENED or UNTIED)
rings it found. The counter counts down from 8 LEFT, and the lie
ledger counts your finds by tag across all 120 scenes.

**WRONG TAP OR WRONG NAME = ONE LAMP OUT.** Six street lanterns burn
under each picture. Every miss, every moth decoy (identical in both
pictures) and every misnamed lie puts one out and the street visibly
darkens; the misnamed lie stays in play to be tapped and named again. At zero, the
hunt ends in the dark. Every find earns a clue: spend it on a hint
ring (H), or bank it (B) for +6 seconds and +150 points and keep
hunting in the dark. That choice is the game.

## Scale

- **120 scenes** — 15 giant heroes (Lantern Arch, Tea Tower, Paper
  Whale, Moon Gate, Drum Bridge, Spice Mill, Cat Shrine, Star Ferris,
  Ink Pagoda, Dawn Ship, Turtle Inn, Paper Dragon, Clock Tower, Giant
  Octopus, Beacon Lighthouse) x 8 skies (Dusk, Night, Festival, Dawn, Rain, Snow, Ember, Aurora)
- **960 differences** — 8 named differences per scene, 16 rotating
  kinds plus the moon and sash signatures, 3 moth decoys per scene,
  every kind tagged (7 lie tags), named from 3 tag cards to ring
  found, and counted in the ledger
- **12 tools, all real** — Hint Ring, Magnifier 2.2x, Freeze Clock,
  Relight, Glass Shield, Moth Net, Compass, Truth Bell, Dawn Anchor,
  Spyglass, Quadrant Chart, Spare Lantern
- **140 charms** — one per scene, one per difference kind mastered,
  four street honors; stars, unlocks, a ledger of tool uses

## Play

Open `game/index.html` in a desktop browser (serve the folder with any
static server for ES modules). Mouse or keyboard: arrows move the
brass cursor, Enter taps, 1/2/3 name the pending lie, B banks a clue,
H spends one, T opens all 12 tools, M map, C charms, L ledger,
P pause. No network, no build step, synthesized WebAudio bells.

## Develop

`node main.ts` copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` with the
kit's `buildDossier`. Tests: `node --test "tests/*.test.js"` — all 120
scenes cleared by tapping and naming, every tool proven to change
state, forged saves sanitized.
