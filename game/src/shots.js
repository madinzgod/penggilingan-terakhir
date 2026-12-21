// Deterministic screenshot states: ?shot=cover|tally|scale|huller
// The cover is the back door: padlock and keyhole in frame, dial open,
// tally clue pinned, full inventory along the bottom.
import { COMBINATION } from './config.js';

export function applyShotState(state, shot) {
  if (!shot) return null;
  state.startedAt = Date.now() - 187000;
  state.tallyRead = true;
  state.tagsRead = true;
  state.inventory = ['brassKey', 'oilCan', 'gear'];
  state.oilBoxOpen = true;
  if (shot === 'cover') {
    state.room = 3;
    state.inventory = ['brassKey', 'oilCan', 'gear', 'ironKey'];
    state.dial = [COMBINATION[0], COMBINATION[1], 0, 0];
    state.milled = true;
    state.gearInstalled = true;
    state.flywheelOiled = true;
    state.scaleBalanced = true;
    state.oilBoxOpen = true;
    return 'combination';
  }
  if (shot === 'tally') { state.room = 0; return 'tally'; }
  if (shot === 'scale') {
    state.room = 1;
    state.sacksOnScale = ['sack-a', 'sack-b', 'sack-d'];
    state.scaleBalanced = true;
    return 'scale';
  }
  if (shot === 'huller') {
    state.room = 2;
    state.scaleBalanced = true;
    state.gearInstalled = true;
    state.flywheelOiled = true;
    state.sequenceStep = 3;
    return 'flywheel';
  }
  return null;
}
