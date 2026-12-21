// The mill, its four rooms, and every lock that keeps you inside.
// Amber machine room, teal weighing room, red huller, green-gold back door:
// each room answers the next, so no two frames look alike.
export const COMBINATION = [7, 3, 9, 4];
export const TALLY_GROUPS = [
  { marks: '||||| ||', label: 'first harvest' },
  { marks: '|||', label: 'second harvest' },
  { marks: '||||| ||||', label: 'third harvest' },
  { marks: '||||', label: 'last harvest' },
];
export const SACKS = [
  { id: 'sack-a', name: 'Sack A', kg: 9 },
  { id: 'sack-b', name: 'Sack B', kg: 14 },
  { id: 'sack-c', name: 'Sack C', kg: 19 },
  { id: 'sack-d', name: 'Sack D', kg: 24 },
];
export const SCALE_TARGET_KG = 47;
export const FLYWHEEL_SEQUENCE = ['R', 'R', 'L', 'R', 'L'];
export const ITEMS = {
  brassKey: { glyph: '\u{1F5DD}', name: 'Brass key' },
  oilCan: { glyph: '\u{1F6E2}', name: 'Oil can' },
  gear: { glyph: '\u2699', name: 'Iron gear' },
  ironKey: { glyph: '\u{1F511}', name: 'Iron key' },
};
export const ROOMS = [
  {
    id: 'mesin', art: 'assets/room1.jpg', name: 'Ruang Mesin — the machine room',
    intro: 'Dusk. The miller has locked up and gone. The tally board, the ledger and a brass key catch the last light.',
    hotspots: [
      { action: 'tally', x: 70, y: 58, label: 'Tally board — a clue in plain sight' },
      { action: 'ledger', x: 65, y: 79, label: 'Ledger and brass key' },
      { action: 'tags', x: 61, y: 90, label: 'Wooden tags 1 to 5' },
      { action: 'oilBox', x: 25, y: 87, label: 'Locked tool box' },
      { action: 'doorLock', x: 90, y: 44, label: 'Padlocked door' },
    ],
  },
  {
    id: 'timbangan', art: 'assets/room2.jpg', name: 'Ruang Timbangan — the weighing room',
    intro: 'The great brass scale. Its drawer only springs open when the pans balance true.',
    hotspots: [
      { action: 'scale', x: 50, y: 48, label: 'Brass scale — balance 47 kg' },
      { action: 'sacks', x: 16, y: 64, label: 'Grain sacks' },
      { action: 'scaleDrawer', x: 47, y: 82, label: 'Scale drawer' },
      { action: 'tally', x: 79, y: 54, label: 'Tally board' },
    ],
  },
  {
    id: 'huller', art: 'assets/room3.jpg', name: 'Mesin Huller — the huller',
    intro: 'The red flywheel is still. A gear socket gapes empty, and five blank tags hang by the door.',
    hotspots: [
      { action: 'gearSocket', x: 31, y: 46, label: 'Empty gear socket' },
      { action: 'flywheel', x: 53, y: 42, label: 'Red flywheel' },
      { action: 'tags', x: 88, y: 35, label: 'Five hanging tags' },
      { action: 'riceTray', x: 53, y: 89, label: 'Tray of milled rice' },
    ],
  },
  {
    id: 'pintu', art: 'assets/room4.jpg', name: 'Pintu Belakang — the back door',
    intro: 'Terraced fields glow through the gap. Two locks remain: a combination padlock and an iron keyhole.',
    hotspots: [
      { action: 'combination', x: 65, y: 39, label: 'Combination padlock — dial the code' },
      { action: 'keyhole', x: 68, y: 59, label: 'Iron keyhole' },
      { action: 'chest', x: 8, y: 78, label: 'Old chest' },
    ],
  },
];
