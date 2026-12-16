// 140 collectible charms: one for every hero x sky pair (120), one for
// every difference kind mastered (16), and four street honors.
import { HEROES, SKIES } from '../scenes/120-scenes-15-heroes-8-skies.js';
import { KINDS } from '../scenes/960-differences-8-per-scene.js';

export const CHARMS = [];
for (const h of HEROES) for (const s of SKIES) {
  CHARMS.push({ id: `scene-${h.id}-${s.id}`, name: `${h.name} ${s.name} Charm`, how: `clear ${h.name} at ${s.name}` });
}
for (const k of KINDS) {
  CHARMS.push({ id: `kind-${k}`, name: `${k[0].toUpperCase()}${k.slice(1)} Charm`, how: `find 5 ${k} differences` });
}
for (const [id, name, how] of [
  ['honor-no-dark', 'No Dark Street', 'clear a scene with all lanterns lit'],
  ['honor-banked', 'Clue Banker', 'bank 10 clues'],
  ['honor-streak', 'Eight in a Row', 'find 8 differences without a miss'],
  ['honor-dawn', 'Dawn Keeper', 'clear all 120 scenes'],
]) CHARMS.push({ id, name, how });
export const TOTAL_CHARMS = CHARMS.length; // 140
