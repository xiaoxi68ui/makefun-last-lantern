// 12 tools, every one real: each changes game state when used, none is
// decoration. Charges refill between scenes; the ledger counts uses.
export const TOOLS = [
  { id: 'hint', name: 'Hint Ring', key: '1', charges: 3, blurb: 'ring one unfound difference' },
  { id: 'magnifier', name: 'Magnifier', key: '2', charges: 3, blurb: '2.2x lens follows your pointer' },
  { id: 'freeze', name: 'Freeze Clock', key: '3', charges: 2, blurb: 'stop the clock for 8 seconds' },
  { id: 'relight', name: 'Relight', key: '4', charges: 2, blurb: 'relight one dark lantern' },
  { id: 'shield', name: 'Glass Shield', key: '5', charges: 2, blurb: 'the next wrong tap costs nothing' },
  { id: 'mothnet', name: 'Moth Net', key: '6', charges: 2, blurb: 'catch every moth decoy safely' },
  { id: 'compass', name: 'Compass', key: '7', charges: 3, blurb: 'arrow points at the nearest lie' },
  { id: 'bell', name: 'Truth Bell', key: '8', charges: 2, blurb: 'marks the zone hiding most lies' },
  { id: 'anchor', name: 'Dawn Anchor', key: '9', charges: 1, blurb: 'lanterns cannot go out for 15s' },
  { id: 'spyglass', name: 'Spyglass', key: '0', charges: 2, blurb: 'report the kinds still hidden' },
  { id: 'chart', name: 'Quadrant Chart', key: '-', charges: 2, blurb: 'count lies per quadrant' },
  { id: 'lantern', name: 'Spare Lantern', key: '=', charges: 1, blurb: 'add a seventh lantern' },
];
export const toolById = (id) => TOOLS.find((t) => t.id === id);
export function freshCharges() {
  const out = {};
  for (const t of TOOLS) out[t.id] = t.charges;
  return out;
}
