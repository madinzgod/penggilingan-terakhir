// Penggilingan Terakhir: escape the last rice mill before dark.
import { ROOMS } from './config.js';
import { createState, escapeStars, formatClock, elapsedSeconds, hasItem, markProgress, takeItem } from './state.js';
import { nextObjective } from './puzzles.js';
import { nextHint } from './hints.js';
import { closePanel, openPanel, renderRoom, say, tickClock } from './render.js';
import { showCombinationPanel, showFlywheelPanel, showLedgerPanel, showScalePanel, showTallyPanel } from './panels.js';
import { applyShotState } from './shots.js';
import { playClick, playCreak, playEscape, playJam, playPickup, playUnlock } from './audio.js';
import { startAmbient } from './ambient.js';

const state = createState();
const shotPanel = applyShotState(state, new URLSearchParams(location.search).get('shot'));

function refresh() {
  renderRoom(state, onHotspot);
  tickClock(state);
}
function goToRoom(index) {
  state.room = Math.max(0, Math.min(ROOMS.length - 1, index));
  closePanel();
  playCreak();
  refresh();
  say(ROOMS[state.room].intro);
}
function showWin() {
  state.escaped = true;
  state.finishedAt = Date.now();
  playEscape();
  const stars = '\u2605'.repeat(escapeStars(state)) + '\u2606'.repeat(3 - escapeStars(state));
  openPanel(`<h2>You are out.</h2>
    <div id="win-stars">${stars}</div>
    <p>The back door swings wide over terraced fields and a violet dusk.
    Behind you the huller ticks as it cools; ahead, the path home smells of rain and ripe grain.</p>
    <p style="text-align:center;font-size:23px">Escaped in ${formatClock(elapsedSeconds(state))}
    &middot; ${state.hintsUsed} hint${state.hintsUsed === 1 ? '' : 's'} used</p>
    <div class="turn-row"><button class="turn-button" id="play-again">Mill again</button></div>`);
  document.getElementById('play-again').addEventListener('click', () => location.reload());
  say('Escaped — into the terraced dusk.');
  refresh();
}
function onHotspot(action) {
  playClick();
  if (action === 'tally') return showTallyPanel(state, refresh);
  if (action === 'ledger') return showLedgerPanel(state, refresh);
  if (action === 'scale' || action === 'sacks') return showScalePanel(state, refresh);
  if (action === 'flywheel') return showFlywheelPanel(state, refresh);
  if (action === 'combination') return showCombinationPanel(state, refresh, refresh);
  if (action === 'tags') {
    state.tagsRead = true;
    markProgress(state);
    openPanel(`<h2>Five wooden tags</h2>
      <p>Each tag is carved with an arrow, worn smooth by the miller's thumb:</p>
      <p style="text-align:center;font-size:34px;letter-spacing:14px">&#8635; &#8635; &#8634; &#8635; &#8634;</p>
      <p>Right, right, left, right, left — the order the flywheel wants to be turned.</p>`);
    say('The tags read: right, right, left, right, left.');
    return refresh();
  }
  if (action === 'oilBox') {
    if (state.oilBoxOpen) { say('The tool box stands open and empty.'); return; }
    if (!hasItem(state, 'brassKey')) { playJam(); say('Locked. A small brass keyhole.'); state.wrongTurns += 1; return; }
    state.oilBoxOpen = true;
    takeItem(state, 'oilCan');
    playUnlock();
    say('The brass key turns. Inside: a can of machine oil.');
    return refresh();
  }
  if (action === 'scaleDrawer') {
    if (!state.scaleBalanced) { playJam(); say('The drawer will not budge. Balance the scale at 47 kg first.'); state.wrongTurns += 1; return; }
    if (!hasItem(state, 'gear') && !state.gearInstalled) {
      takeItem(state, 'gear');
      playPickup();
      say('You lift the heavy iron gear from the drawer.');
    } else say('The drawer is empty now.');
    return refresh();
  }
  if (action === 'gearSocket') {
    if (state.gearInstalled) {
      if (!state.flywheelOiled && hasItem(state, 'oilCan')) {
        state.flywheelOiled = true;
        markProgress(state);
        playPickup();
        say('You oil the axle until it gleams. Now the tags\' order.');
      } else say('The gear sits true in its socket.');
      return refresh();
    }
    if (!hasItem(state, 'gear')) { playJam(); say('An empty socket, gear-shaped. The scale drawer might hold one.'); state.wrongTurns += 1; return; }
    state.gearInstalled = true;
    state.inventory = state.inventory.filter((i) => i !== 'gear');
    markProgress(state);
    playUnlock();
    say('The iron gear drops into its socket with a deep clunk.');
    return refresh();
  }
  if (action === 'riceTray') {
    if (!state.milled) { say('Unmilled grain. Run the huller and see what the rice hides.'); return; }
    if (!hasItem(state, 'ironKey')) {
      takeItem(state, 'ironKey');
      playPickup();
      say('Your fingers close on cold iron: the back-door key, hidden in the rice.');
    } else say('Only warm milled rice now.');
    return refresh();
  }
  if (action === 'doorLock') {
    say('Padlocked from the other side. The back door is the way out.');
    return;
  }
  if (action === 'chest') {
    say('Sacks of seed rice for next season. Nothing to steal but tomorrow.');
    return;
  }
  if (action === 'keyhole') {
    if (!state.combinationOpen) { playJam(); say('The combination padlock still bars the door. Dial the tally code first.'); state.wrongTurns += 1; return; }
    if (!hasItem(state, 'ironKey')) { playJam(); say('An iron keyhole, empty. The key must be hidden in the mill.'); state.wrongTurns += 1; return; }
    playUnlock();
    return showWin();
  }
}

document.getElementById('nav-left').addEventListener('click', () => goToRoom(state.room - 1));
document.getElementById('nav-right').addEventListener('click', () => goToRoom(state.room + 1));
document.getElementById('hint-button').addEventListener('click', () => {
  say(`Hint: ${nextHint(state)}`);
  refresh();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') goToRoom(state.room - 1);
  if (event.key === 'ArrowRight') goToRoom(state.room + 1);
  if (event.key === 'Escape') closePanel();
  if (event.key.toLowerCase() === 'h' && !document.getElementById('hint-button').disabled) {
    say(`Hint: ${nextHint(state)}`);
    refresh();
  }
});

startAmbient(document.getElementById('ambient'));
refresh();
say(shotPanel ? ROOMS[state.room].intro : `${ROOMS[0].intro} ${nextObjective(state)}`);
if (shotPanel === 'combination') showCombinationPanel(state, refresh, refresh);
if (shotPanel === 'tally') showTallyPanel(state, refresh);
if (shotPanel === 'scale') showScalePanel(state, refresh);
if (shotPanel === 'flywheel') showFlywheelPanel(state, refresh);
setInterval(() => tickClock(state), 500);
