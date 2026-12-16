// Three moth decoys per scene: bright moths that look like differences
// but are identical in both panels. Tapping one puts out a lantern,
// exactly like any wrong tap. The moth-net tool catches them safely.
export const DECOY_SLOTS = [
  { x: 210, y: 120, r: 34 },
  { x: 410, y: 150, r: 34 },
  { x: 306, y: 150, r: 32 },
];
export function decoysFor(sceneIndex) {
  return DECOY_SLOTS.map((d, i) => ({
    ...d,
    x: d.x + ((sceneIndex * 37 + i * 53) % 41) - 20,
    kind: 'moth',
    name: 'a moth, not a difference',
  }));
}
