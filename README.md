# Penggilingan Terakhir — The Last Mill

![make.fun](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)
![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/madinzgod/penggilingan-terakhir/rank.svg)
![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/madinzgod/penggilingan-terakhir/reward.svg)

An escape room in an old village rice mill at dusk, entered in
[make.fun's best escape room game bounty](https://make.fun/bounty/best-escape-room-game-20261221-1600).

The miller has locked up and gone. Four rooms — machine room, weighing room,
huller, back door — and a chain of locks that answer each other:

1. **The tally board** counts four harvests in chalk marks: a clue in plain
   sight, and the combination padlock's four digits.
2. **The brass scale** springs its drawer open only at exactly 47 kg of sacks,
   revealing the iron gear the huller is missing.
3. **The red flywheel**, oiled and geared, turns in the order five wooden tags
   prescribe — right, right, left, right, left — and mills the grain that hides
   the iron key.
4. **The back door** wants both: the tally code on its combination dial, and
   the iron key in its keyhole.

Point and click, or arrow keys between rooms. A soft clock, an inventory of
what you have found, and a hint only once the room has stalled. Escape fast
with few hints for three stars over the terraces.

## Play

Serve `game/` with any static HTTP server and open `game/index.html`.
No network requests, no build step.

## Layout

- `game/src/config.js` — rooms, hotspots, locks, items
- `game/src/state.js` — one run: room, inventory, progress
- `game/src/puzzles.js` — tally code, scale, flywheel order, dial
- `game/src/panels.js` — close-ups: tally, scale, flywheel, combination
- `game/src/render.js` — room art, hotspots, inventory, panels
- `game/src/hints.js` — a hint only once the room has stalled
- `game/src/audio.js` — wooden, brass and iron sounds, no files
- `game/src/shots.js` — deterministic screenshot states
- `game/src/main.js` — wiring: hotspots, navigation, the escape
