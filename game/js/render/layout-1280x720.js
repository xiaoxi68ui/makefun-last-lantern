// Fixed 1280x720 stage: header, two 612x512 panels side by side (68%
// of the frame), footer with tools and the numeric proof strip.
export const W = 1280;
export const H = 720;
export const PANELS = [
  { x: 16, y: 92, w: 612, h: 512, label: 'THE TRUTH' },
  { x: 652, y: 92, w: 612, h: 512, label: 'ONE LAMP LIES' },
];
export const STRIP = '120 SCENES · 960 DIFFERENCES · 12 TOOLS · 140 CHARMS';
export function panelAt(px, py) {
  for (let i = 0; i < PANELS.length; i++) {
    const p = PANELS[i];
    if (px >= p.x && px <= p.x + p.w && py >= p.y && py <= p.y + p.h) {
      return { panel: i, x: px - p.x, y: py - p.y };
    }
  }
  return null;
}
