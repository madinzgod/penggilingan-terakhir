// Drawing the room: full-bleed art, pulsing hotspots, inventory, panels.
import { ITEMS, ROOMS, TALLY_GROUPS } from './config.js';
import { elapsedSeconds, formatClock } from './state.js';
import { hintUnlocked } from './hints.js';
import { nextObjective } from './puzzles.js';

const $ = (id) => document.getElementById(id);

export function renderRoom(state, onHotspot) {
  const room = ROOMS[state.room];
  $('room-art').src = room.art;
  $('room-name').textContent = room.name;
  const box = $('hotspots');
  box.innerHTML = '';
  for (const spot of room.hotspots) {
    const el = document.createElement('button');
    el.className = 'hotspot';
    el.style.left = `${spot.x}%`;
    el.style.top = `${spot.y}%`;
    el.setAttribute('aria-label', spot.label);
    el.innerHTML = `<span>${spot.label}</span>`;
    el.addEventListener('click', () => onHotspot(spot.action));
    box.appendChild(el);
  }
  $('nav-left').style.visibility = state.room > 0 ? 'visible' : 'hidden';
  $('nav-right').style.visibility = state.room < ROOMS.length - 1 ? 'visible' : 'hidden';
  renderInventory(state);
  renderClueCard(state);
  renderLockChain(state);
  $('room-dots').innerHTML = ROOMS.map((_, i) =>
    `<div class="room-dot ${i === state.room ? 'here' : ''}"></div>`).join('');
  $('objective').innerHTML = `<b>NEXT&nbsp;</b> ${nextObjective(state)}`;
}
export function renderLockChain(state) {
  const locks = [
    ['\u{1F512} Tool box', state.oilBoxOpen],
    ['\u2696 Scale drawer', state.scaleBalanced],
    ['\u{1F522} Combination', state.combinationOpen],
    ['\u{1F511} Iron keyhole', state.escaped],
  ];
  $('lock-chain').innerHTML = locks.map(([name, open]) =>
    `<div class="lock-chip ${open ? 'open' : ''}">${open ? '\u2713' : '\u00b7'} ${name}</div>`).join('');
}
export function renderInventory(state) {
  const box = $('inventory-items');
  box.innerHTML = '';
  if (state.inventory.length === 0) {
    box.innerHTML = '<div class="item empty"><span class="glyph">\u00b7</span>empty pockets</div>';
  }
  for (const id of state.inventory) {
    const item = ITEMS[id];
    const el = document.createElement('div');
    el.className = 'item';
    el.innerHTML = `<span class="glyph">${item.glyph}</span>${item.name}`;
    box.appendChild(el);
  }
}
export function renderClueCard(state) {
  $('clue-card').classList.toggle('open', state.tallyRead && !state.combinationOpen);
  $('clue-marks').textContent = TALLY_GROUPS.map((g) => g.marks).join('   ');
}
export function say(text) {
  $('message').textContent = text;
}
export function openPanel(html) {
  const panel = $('panel');
  panel.innerHTML = `<button class="panel-close" aria-label="Close">&times;</button>${html}`;
  panel.classList.add('open');
  panel.querySelector('.panel-close').addEventListener('click', closePanel);
  return panel;
}
export function closePanel() {
  $('panel').classList.remove('open');
}
export function panelIsOpen() {
  return $('panel').classList.contains('open');
}
export function tickClock(state) {
  $('clock').textContent = formatClock(elapsedSeconds(state));
  $('hint-button').disabled = !hintUnlocked(state) || state.escaped;
}
