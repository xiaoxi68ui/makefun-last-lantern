// The dilemma in one rule: every wrong tap puts out one of the six
// street lanterns and the street visibly darkens. At zero lanterns the
// hunt ends in the dark. A glass shield or a dawn anchor can save one.
export const MAX_LANTERNS = 6;
export function wrongTap(state, streetName) {
  if (state.anchorUntil > state.now) {
    return { saved: 'anchor', toast: 'DAWN ANCHOR HOLDS — NO LANTERN LOST' };
  }
  if (state.shield) {
    state.shield = false;
    return { saved: 'shield', toast: 'GLASS SHIELD TOOK THE TAP' };
  }
  state.lanterns = Math.max(0, state.lanterns - 1);
  state.darkStreet = streetName;
  state.darkAt = state.now;
  return {
    saved: null,
    toast: `${streetName} WENT DARK — ${state.lanterns} LANTERN${state.lanterns === 1 ? '' : 'S'} LEFT`,
    lost: state.lanterns <= 0,
  };
}
export const darkness = (state) => 1 - state.lanterns / (MAX_LANTERNS + 1);
