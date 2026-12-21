// A hint only once the room has stalled: 40 quiet seconds or 3 wrong turns.
// Early hints point at the room; only the last ones name the answer.
export function hintUnlocked(state, now = Date.now()) {
  return now - state.lastProgressAt > 40000 || state.wrongTurns >= 3;
}
const HINT_LADDER = [
  'Count the tally marks group by group. Four groups, four digits.',
  'The ledger desk holds more than writing. Take what glints on it.',
  'A brass key, a locked tool box, and something the flywheel will need.',
  'Sacks of 9, 14, 19 and 24 kg. Three of them make exactly 47.',
  'The gear belongs in the huller, the oil on its axle.',
  'The tags say: right, right, left, right, left.',
  'Mill the grain and search the rice tray with your fingers.',
  'Dial the tally digits, then turn the iron key.',
];
export function nextHint(state) {
  const hint = HINT_LADDER[Math.min(state.hintsUsed, HINT_LADDER.length - 1)];
  state.hintsUsed += 1;
  state.lastProgressAt = Date.now();
  state.wrongTurns = 0;
  return hint;
}
