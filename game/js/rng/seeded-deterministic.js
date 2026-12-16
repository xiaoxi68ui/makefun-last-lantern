// Tiny seeded RNG so stars, clouds and street windows are identical in
// both panels and across reloads: only the 8 differences may differ.
export function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a * 1664525 + 1013904223) >>> 0;
    return a / 4294967296;
  };
}
export const pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
