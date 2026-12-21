// One run through the mill: where you stand, what you carry, what is open.
export function createState(now = Date.now()) {
  return {
    room: 0,
    inventory: [],
    tallyRead: false,
    tagsRead: false,
    oilBoxOpen: false,
    scaleBalanced: false,
    sacksOnScale: [],
    gearInstalled: false,
    flywheelOiled: false,
    sequenceStep: 0,
    milled: false,
    dial: [0, 0, 0, 0],
    combinationOpen: false,
    escaped: false,
    hintsUsed: 0,
    wrongTurns: 0,
    startedAt: now,
    lastProgressAt: now,
    finishedAt: null,
  };
}
export function hasItem(state, item) {
  return state.inventory.includes(item);
}
export function takeItem(state, item) {
  if (!hasItem(state, item)) state.inventory.push(item);
  markProgress(state);
}
export function markProgress(state) {
  state.lastProgressAt = Date.now();
  state.wrongTurns = 0;
}
export function elapsedSeconds(state, now = Date.now()) {
  return Math.floor(((state.finishedAt ?? now) - state.startedAt) / 1000);
}
export function formatClock(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}
export function locksRemaining(state) {
  return [state.oilBoxOpen, state.scaleBalanced, state.combinationOpen, state.escaped]
    .filter((open) => !open).length;
}
export function escapeStars(state) {
  const seconds = elapsedSeconds(state);
  if (seconds <= 240 && state.hintsUsed === 0) return 3;
  if (seconds <= 480 && state.hintsUsed <= 2) return 2;
  return 1;
}
