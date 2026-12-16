// 120 scenes: 15 giant lantern-street heroes x 8 skies. Every scene is
// a full spot-the-difference board with 8 named differences and 3 moth
// decoys, so the campaign holds 960 differences in all.
export const HEROES = [
  { id: 'lantern-arch', name: 'Lantern Arch', street: 'EMBER ROW' },
  { id: 'tea-tower', name: 'Tea Tower', street: 'STEAM ALLEY' },
  { id: 'paper-whale', name: 'Paper Whale', street: 'KITE HARBOR' },
  { id: 'moon-gate', name: 'Moon Gate', street: 'SILVER STEPS' },
  { id: 'drum-bridge', name: 'Drum Bridge', street: 'ECHO CANAL' },
  { id: 'spice-mill', name: 'Spice Mill', street: 'SAFFRON LANE' },
  { id: 'cat-shrine', name: 'Cat Shrine', street: 'WHISKER COURT' },
  { id: 'star-ferris', name: 'Star Ferris', street: 'COMET FAIR' },
  { id: 'ink-pagoda', name: 'Ink Pagoda', street: 'BRUSH HILL' },
  { id: 'dawn-ship', name: 'Dawn Ship', street: 'FIRST LIGHT PIER' },
  { id: 'turtle-inn', name: 'Turtle Inn', street: 'TURTLE LANE' },
  { id: 'paper-dragon', name: 'Paper Dragon', street: 'DRAGON YARD' },
  { id: 'clock-tower', name: 'Clock Tower', street: 'CLOCK SQUARE' },
  { id: 'giant-octopus', name: 'Giant Octopus', street: 'OCTOPUS DOCK' },
  { id: 'beacon-lighthouse', name: 'Beacon Lighthouse', street: 'BEACON POINT' },
];
export const SKIES = [
  { id: 'dusk', name: 'Dusk', top: '#2b2350', mid: '#7a3b69', low: '#e8845c', glow: '#ffd9a0' },
  { id: 'night', name: 'Night', top: '#101736', mid: '#27356e', low: '#4a5fa5', glow: '#cfe0ff' },
  { id: 'festival', name: 'Festival', top: '#3a1454', mid: '#93336b', low: '#f2a65a', glow: '#ffe9b8' },
  { id: 'dawn', name: 'Dawn', top: '#35507a', mid: '#c96f7b', low: '#ffc98a', glow: '#fff3cf' },
  { id: 'rain', name: 'Rain', top: '#1d2b3a', mid: '#37586b', low: '#7fa3a8', glow: '#dff3f0' },
  { id: 'snow', name: 'Snow', top: '#2c3a63', mid: '#7d93c4', low: '#e8eef7', glow: '#ffffff' },
  { id: 'ember', name: 'Ember', top: '#2a1026', mid: '#7a2436', low: '#e05a33', glow: '#ffd166' },
  { id: 'aurora', name: 'Aurora', top: '#0d2436', mid: '#14594f', low: '#3fae8a', glow: '#c8ffe9' },
];
export const SCENES = [];
for (let h = 0; h < HEROES.length; h++) {
  for (let s = 0; s < SKIES.length; s++) {
    const n = h * SKIES.length + s;
    SCENES.push({
      index: n,
      hero: HEROES[h],
      sky: SKIES[s],
      title: `${HEROES[h].name} at ${SKIES[s].name}`,
      seconds: 90 + (n % 5) * 10,
      par: 8,
    });
  }
}
export const sceneAt = (i) => SCENES[((i % SCENES.length) + SCENES.length) % SCENES.length];
