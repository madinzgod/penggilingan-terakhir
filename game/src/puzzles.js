// The four chained puzzles: tally code, balanced scale, flywheel order, dial.
import { COMBINATION, FLYWHEEL_SEQUENCE, SACKS, SCALE_TARGET_KG } from './config.js';

export function tallyCode(groups) {
  return groups.map((g) => g.marks.replace(/[^|]/g, '').length);
}
export function sackTotal(ids) {
  return SACKS.filter((s) => ids.includes(s.id)).reduce((sum, s) => sum + s.kg, 0);
}
export function scaleVerdict(ids) {
  const total = sackTotal(ids);
  if (total === SCALE_TARGET_KG) return 'balanced';
  return total < SCALE_TARGET_KG ? 'light' : 'heavy';
}
export function toggleSack(ids, id) {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}
export function turnFlywheel(state, direction) {
  const expected = FLYWHEEL_SEQUENCE[state.sequenceStep];
  if (direction !== expected) {
    state.sequenceStep = 0;
    state.wrongTurns += 1;
    return 'jammed';
  }
  state.sequenceStep += 1;
  return state.sequenceStep >= FLYWHEEL_SEQUENCE.length ? 'milled' : 'turned';
}
export function combinationVerdict(dial) {
  return dial.every((digit, i) => digit === COMBINATION[i]);
}
export function dialStep(dial, index, delta) {
  const next = [...dial];
  next[index] = (next[index] + delta + 10) % 10;
  return next;
}
export function scaleBeamTilt(ids) {
  const verdict = scaleVerdict(ids);
  return verdict === 'balanced' ? 0 : verdict === 'light' ? -4 : 4;
}
export function nextObjective(state) {
  if (state.escaped) return 'You are out, into the terraced dusk.';
  if (!state.tallyRead) return 'Read the tally board. Its marks are a clue in plain sight.';
  if (!state.inventory.includes('brassKey')) return 'Take the brass key from the ledger desk.';
  if (!state.oilBoxOpen) return 'The brass key fits the locked tool box in the machine room.';
  if (!state.scaleBalanced) return 'Balance exactly 47 kg of sacks on the brass scale.';
  if (!state.inventory.includes('gear') && !state.gearInstalled) return 'The scale drawer has sprung open. Take what is inside.';
  if (!state.gearInstalled) return 'Fit the iron gear into the huller socket.';
  if (!state.flywheelOiled) return 'The flywheel is dry. Oil it before you turn it.';
  if (!state.milled) return 'Read the five tags, then turn the flywheel in their order.';
  if (!state.inventory.includes('ironKey')) return 'Something glints in the tray of milled rice.';
  if (!state.combinationOpen) return 'Dial the tally code into the combination padlock.';
  return 'Turn the iron key in the back door.';
}
