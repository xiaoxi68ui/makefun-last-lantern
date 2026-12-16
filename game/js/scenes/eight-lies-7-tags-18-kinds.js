// Eight lies, seven tags: every one of the 18 difference kinds (moon
// and sash signatures plus 16 rotating kinds) carries one honest tag
// naming what the lie did — recoloured, turned, vanished, folded,
// reshaped, darkened or untied. Found differences wear their tag next
// to the ring, and the ledger counts finds by tag.
export const LIE_TAGS = {
  moon: 'RECOLOURED', sash: 'RECOLOURED', orb: 'RECOLOURED',
  awning: 'RECOLOURED', kite: 'RECOLOURED',
  flag: 'TURNED', sign: 'TURNED',
  banner: 'VANISHED', bell: 'VANISHED', star: 'VANISHED',
  pot: 'VANISHED', wheel: 'VANISHED',
  fan: 'FOLDED', umbrella: 'FOLDED',
  window: 'RESHAPED', mask: 'RESHAPED',
  lantern: 'DARKENED',
  ribbon: 'UNTIED',
};
export const TAG_ORDER = [
  'RECOLOURED', 'TURNED', 'VANISHED', 'FOLDED', 'RESHAPED', 'DARKENED', 'UNTIED',
];
export function tagForKind(kind) {
  return LIE_TAGS[kind] || 'VANISHED';
}
// Aggregate the save's per-kind find counts into per-tag ledger rows,
// in TAG_ORDER, with the grand total of tagged finds.
export function lieLedger(save) {
  const byTag = Object.fromEntries(TAG_ORDER.map((t) => [t, 0]));
  for (const [kind, n] of Object.entries(save?.kindCounts || {})) {
    if (kind in LIE_TAGS && Number.isFinite(n)) byTag[LIE_TAGS[kind]] += n;
  }
  const rows = TAG_ORDER.map((tag) => ({ tag, count: byTag[tag] }));
  return { rows, total: rows.reduce((a, r) => a + r.count, 0) };
}
