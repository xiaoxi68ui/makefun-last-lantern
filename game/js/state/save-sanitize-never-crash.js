// localStorage save, sanitized field by field: a forged or corrupted
// save can never crash the game or unlock nonsense values.
const KEY = 'last-lantern-save-v1';
export function defaultSave() {
  return { unlocked: 1, stars: {}, charms: [], kindCounts: {}, banked: 0, toolUses: {}, scenesWon: 0, bestScore: 0 };
}
const int = (v, lo, hi, d) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.floor(v))) : d);
export function sanitizeSave(raw) {
  const s = defaultSave();
  if (!raw || typeof raw !== 'object') return s;
  s.unlocked = int(raw.unlocked, 1, 120, 1);
  s.banked = int(raw.banked, 0, 99999, 0);
  s.scenesWon = int(raw.scenesWon, 0, 120, 0);
  s.bestScore = int(raw.bestScore, 0, 9999999, 0);
  if (raw.stars && typeof raw.stars === 'object') {
    for (const [k, v] of Object.entries(raw.stars)) {
      const i = int(Number(k), 0, 59, -1);
      if (i >= 0) s.stars[i] = int(v, 0, 3, 0);
    }
  }
  if (Array.isArray(raw.charms)) s.charms = raw.charms.filter((c) => typeof c === 'string').slice(0, 140);
  for (const field of ['kindCounts', 'toolUses']) {
    if (raw[field] && typeof raw[field] === 'object') {
      for (const [k, v] of Object.entries(raw[field])) {
        if (/^[a-z-]+$/.test(k)) s[field][k] = int(v, 0, 99999, 0);
      }
    }
  }
  return s;
}
export function loadSave(storage) {
  try { return sanitizeSave(JSON.parse(storage.getItem(KEY))); }
  catch { return defaultSave(); }
}
export function storeSave(storage, save) {
  try { storage.setItem(KEY, JSON.stringify(sanitizeSave(save))); } catch { /* private mode */ }
}
