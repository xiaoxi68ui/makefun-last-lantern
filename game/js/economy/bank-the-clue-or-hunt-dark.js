// Every find earns one clue. Spend it now on a hint ring, or bank it
// for +6 seconds and +150 points at the settlement. Banking is greed
// with a price: a wrong tap in the dark costs a lantern either way.
export function earnClue(state) { state.clues += 1; return state.clues; }
export function spendClue(state) {
  if (state.clues <= 0) return false;
  state.clues -= 1;
  state.cluesSpent += 1;
  return true;
}
export function bankClue(state) {
  if (state.clues <= 0) return null;
  state.clues -= 1;
  state.cluesBanked += 1;
  state.secondsLeft += 6;
  state.score += 150;
  return { seconds: 6, points: 150, toast: 'CLUE BANKED +6s +150' };
}
