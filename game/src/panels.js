// Close-up panels: tally board, brass scale, flywheel, combination dial.
import { FLYWHEEL_SEQUENCE, SACKS, SCALE_TARGET_KG, TALLY_GROUPS } from './config.js';
import { closePanel, openPanel, say } from './render.js';
import { combinationVerdict, dialStep, sackTotal, scaleBeamTilt, scaleVerdict, toggleSack, turnFlywheel } from './puzzles.js';
import { hasItem, markProgress, takeItem } from './state.js';
import { playDial, playJam, playMill, playPickup, playUnlock } from './audio.js';

export function showTallyPanel(state, refresh) {
  state.tallyRead = true;
  markProgress(state);
  const groups = TALLY_GROUPS.map((g) =>
    `<div class="tally-group"><div class="tally-marks">${g.marks}</div><small>${g.label}</small></div>`).join('');
  openPanel(`<h2>The tally board</h2>
    <p>Chalk marks for every sack the miller ground. Four harvests, four groups of marks —
    a clue hidden in plain sight. Count each group: the back-door padlock wants four digits.</p>
    <div class="tally-row">${groups}</div>
    <p>Under the board, in the miller's hand: <em>"First harvest to last, the door remembers."</em></p>`);
  say('Four groups of tally marks. Count them — first harvest to last.');
  refresh();
}
export function showScalePanel(state, refresh) {
  const draw = () => {
    const total = sackTotal(state.sacksOnScale);
    const verdict = scaleVerdict(state.sacksOnScale);
    const tilt = scaleBeamTilt(state.sacksOnScale);
    const buttons = SACKS.map((s) =>
      `<button class="sack ${state.sacksOnScale.includes(s.id) ? 'on' : ''}" data-sack="${s.id}">\u{1F33E} ${s.name}<br>${s.kg} kg</button>`).join('');
    const panel = openPanel(`<h2>The brass scale</h2>
      <p>The drawer under the scale springs open only when the pans balance at exactly
      <strong>${SCALE_TARGET_KG} kg</strong>. Click sacks to load or unload the left pan.</p>
      <div id="scale-beam" style="transform: rotate(${tilt}deg)"></div>
      <div class="scale-pans"><span>\u{1F35A} ${total} kg</span><span>\u2696 ${SCALE_TARGET_KG} kg</span></div>
      <p style="text-align:center;font-size:24px">${total} kg ${verdict === 'balanced' ? '— balanced true!' : verdict === 'light' ? '— too light' : '— too heavy'}</p>
      <div class="sack-row">${buttons}</div>`);
    panel.querySelectorAll('[data-sack]').forEach((btn) => btn.addEventListener('click', () => {
      state.sacksOnScale = toggleSack(state.sacksOnScale, btn.dataset.sack);
      if (scaleVerdict(state.sacksOnScale) === 'balanced' && !state.scaleBalanced) {
        state.scaleBalanced = true;
        markProgress(state);
        playUnlock();
        say('The beam settles level. Under the scale, a drawer clicks open — an iron gear inside!');
      }
      draw();
      refresh();
    }));
  };
  draw();
}
export function showFlywheelPanel(state, refresh) {
  const draw = () => {
    const dots = FLYWHEEL_SEQUENCE.map((_, i) => (i < state.sequenceStep ? '\u25cf' : '\u25cb')).join('');
    const ready = state.gearInstalled && state.flywheelOiled;
    const panel = openPanel(`<h2>The red flywheel</h2>
      <p>${state.gearInstalled ? 'The iron gear sits in its socket.' : 'The gear socket gapes empty.'}
      ${state.flywheelOiled ? 'The axle gleams with oil.' : 'The axle is dry and would seize.'}
      ${state.tagsRead ? 'The tags read: right, right, left, right, left.' : 'Five tags hang by the door, unread.'}</p>
      <div id="flywheel-wheel">\u2733</div>
      <div style="height:14px;background:#191008;border:2px solid #c99b4a;border-radius:8px;overflow:hidden;margin:10px 20px">
        <div style="height:100%;width:${state.sequenceStep * 20}%;background:linear-gradient(90deg,#e0483a,#ffd98a);transition:width .4s"></div>
      </div>
      <div id="seq-dots">${dots}</div>
      <div class="turn-row">
        <button class="turn-button" data-turn="L">&#8634; Turn left</button>
        <button class="turn-button" data-turn="R">Turn right &#8635;</button>
      </div>
      <p style="text-align:center">Turn it in the tags' order. A wrong turn jams the wheel and starts over.</p>`);
    panel.querySelectorAll('[data-turn]').forEach((btn) => btn.addEventListener('click', () => {
      if (!ready) {
        playJam();
        say(state.gearInstalled ? 'It groans and seizes. Oil the axle first.' : 'Nothing engages. The gear socket is empty.');
        return;
      }
      const result = turnFlywheel(state, btn.dataset.turn);
      if (result === 'jammed') { playJam(); say('A wrong turn — the wheel jams. Begin the order again.'); }
      if (result === 'turned') { playDial(); say('The wheel turns with weight. Keep the order.'); }
      if (result === 'milled') {
        state.milled = true;
        markProgress(state);
        playMill();
        say('The huller roars, grain pours, and something iron glints in the rice tray!');
        closePanel();
      }
      draw();
      refresh();
    }));
  };
  draw();
}
export function showCombinationPanel(state, refresh, onOpen) {
  const draw = () => {
    const dials = state.dial.map((digit, i) =>
      `<div class="dial"><button data-dial="${i}" data-delta="1">+</button>
       <div class="dial-digit">${digit}</div>
       <button data-dial="${i}" data-delta="-1">&minus;</button></div>`).join('');
    const panel = openPanel(`<h2>\u{1F512} Combination padlock</h2>
      <p>Four brass dials. The tally board counted the harvests; the door remembers
      first to last. Dial the four digits.</p>
      <div class="dial-row">${dials}</div>
      <p style="text-align:center;font-size:22px;letter-spacing:5px;color:#fff3d6">${TALLY_GROUPS.map((g) => g.marks).join('&nbsp;&nbsp;')}</p>
      <p style="text-align:center;font-size:14px;color:#e8cfa0">count the marks, first harvest to last</p>
      <p style="text-align:center">${state.combinationOpen ? 'The shackle hangs open.' : 'The shackle holds fast.'}</p>`);
    panel.querySelectorAll('[data-dial]').forEach((btn) => btn.addEventListener('click', () => {
      state.dial = dialStep(state.dial, Number(btn.dataset.dial), Number(btn.dataset.delta));
      playDial();
      if (!state.combinationOpen && combinationVerdict(state.dial)) {
        state.combinationOpen = true;
        markProgress(state);
        playUnlock();
        say('Click. The combination padlock falls open. One lock left: the iron keyhole.');
        onOpen();
      }
      draw();
      refresh();
    }));
  };
  draw();
}
export function showLedgerPanel(state, refresh) {
  if (!hasItem(state, 'brassKey')) {
    takeItem(state, 'brassKey');
    playPickup();
    say('You take the brass key from the open ledger.');
  }
  openPanel(`<h2>The miller's ledger</h2>
    <p>Names, sacks, debts paid in rice. The last page is tonight's:
    <em>"47 kilos true on the scale, or the drawer keeps its gear.
    Oil before turning. Tags tell the wheel which way."</em></p>
    <p>The brass key is ${hasItem(state, 'brassKey') ? 'in your pocket now' : 'gone'}.</p>`);
  refresh();
}
