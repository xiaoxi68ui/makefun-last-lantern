// Clearing a scene earns 1-3 stars, unlocks the next scene, and can
// award charms: the scene charm, kind charms at 5 finds, street honors.
export function applyWin(save, sceneIndex, stars, state) {
  save.stars[sceneIndex] = Math.max(save.stars[sceneIndex] || 0, stars);
  save.unlocked = Math.min(120, Math.max(save.unlocked, sceneIndex + 2));
  save.scenesWon = Object.keys(save.stars).filter((k) => save.stars[k] > 0).length;
  save.bestScore = Math.max(save.bestScore, state.score);
  const award = (id) => { if (!save.charms.includes(id)) save.charms.push(id); };
  return { award };
}
export function totalStars(save) {
  return Object.values(save.stars).reduce((a, b) => a + b, 0);
}
