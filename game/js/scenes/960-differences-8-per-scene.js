// 960 differences: 8 per scene on fixed, well-separated slots so every
// difference is tappable and never overlaps another. Two signature
// differences (the moon and the hero sash) appear in every scene at
// giant size; the other six rotate through 16 named kinds.
import { SCENES } from './120-scenes-15-heroes-8-skies.js';

export const SLOTS = [
  { x: 86, y: 74, r: 44, zone: 'sky' },      // moon (signature)
  { x: 306, y: 300, r: 52, zone: 'hero' },   // sash (signature)
  { x: 520, y: 84, r: 40, zone: 'sky' },
  { x: 96, y: 238, r: 42, zone: 'left' },
  { x: 516, y: 240, r: 42, zone: 'right' },
  { x: 150, y: 430, r: 42, zone: 'street' },
  { x: 462, y: 432, r: 42, zone: 'street' },
  { x: 306, y: 452, r: 40, zone: 'street' },
];
export const KINDS = [
  'banner', 'lantern', 'window', 'flag', 'kite', 'bell', 'sign', 'awning',
  'orb', 'ribbon', 'star', 'umbrella', 'pot', 'wheel', 'mask', 'fan',
];
export const KIND_NAMES = {
  moon: 'the moon changed color', sash: 'the sash changed color',
  banner: 'the banner lost its star', lantern: 'a lantern went dark',
  window: 'the window changed shape', flag: 'the flag flipped',
  kite: 'the kite changed tail', bell: 'the bell lost its clapper',
  sign: 'the sign turned round', awning: 'the awning changed stripes',
  orb: 'the orb changed color', ribbon: 'the ribbon untied',
  star: 'a star vanished', umbrella: 'the umbrella closed',
  pot: 'the pot lost its steam', wheel: 'the wheel lost a spoke',
  mask: 'the mask changed eyes', fan: 'the fan folded shut',
};
export function differencesFor(sceneIndex) {
  const out = [
    { slot: 0, kind: 'moon', ...SLOTS[0], name: KIND_NAMES.moon },
    { slot: 1, kind: 'sash', ...SLOTS[1], name: KIND_NAMES.sash },
  ];
  for (let i = 2; i < 8; i++) {
    const kind = KINDS[(sceneIndex * 6 + (i - 2) * 5 + 3) % KINDS.length];
    out.push({ slot: i, kind, ...SLOTS[i], name: KIND_NAMES[kind] });
  }
  return out;
}
export const TOTAL_DIFFERENCES = SCENES.length * 8; // 960
export function allDifferences() {
  return SCENES.flatMap((s) => differencesFor(s.index).map((d) => ({ scene: s.index, ...d })));
}
