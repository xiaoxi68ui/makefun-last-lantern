// Finds in a row build a streak multiplier; a wrong tap breaks it.
// Fast finds under 4 seconds earn a speed bonus on top.
export function scoreFind(state, secondsSinceLast) {
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  const base = 100 * Math.min(state.streak, 8);
  const speed = secondsSinceLast <= 4 ? 50 : 0;
  const gained = base + speed;
  state.score += gained;
  state.lastFindAt = state.now;
  return { gained, streak: state.streak, speed };
}
export function breakStreak(state) { state.streak = 0; }
export function starsFor(state) {
  if (state.found.length < 8) return 0;
  if (state.lanterns >= 6 && state.secondsLeft >= 20) return 3;
  if (state.lanterns >= 4) return 2;
  return 1;
}
