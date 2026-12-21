// Small wooden, brass and iron sounds, made with WebAudio. No files.
let context = null;
function ensureContext() {
  if (!context) context = new (window.AudioContext || window.webkitAudioContext)();
  if (context.state === 'suspended') context.resume();
  return context;
}
function tone(freq, seconds, type = 'sine', gain = 0.12, slideTo = null) {
  try {
    const ctx = ensureContext();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + seconds);
    amp.gain.setValueAtTime(gain, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
    osc.connect(amp).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + seconds);
  } catch { /* sound is decoration; the mill stays silent */ }
}
export function playClick() { tone(660, 0.07, 'triangle', 0.08); }
export function playCreak() { tone(180, 0.4, 'sawtooth', 0.04, 120); }
export function playPickup() { tone(523, 0.12, 'triangle', 0.1, 784); }
export function playUnlock() { tone(392, 0.16, 'square', 0.06, 587); setTimeout(() => tone(880, 0.2, 'triangle', 0.1), 130); }
export function playJam() { tone(140, 0.28, 'sawtooth', 0.09, 90); }
export function playDial() { tone(1046, 0.05, 'square', 0.05); }
export function playMill() {
  for (let i = 0; i < 7; i++) setTimeout(() => tone(90 + i * 14, 0.34, 'sawtooth', 0.07, 70), i * 180);
  setTimeout(() => tone(1318, 0.35, 'triangle', 0.1), 1400);
}
export function playEscape() {
  [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.4, 'triangle', 0.11), i * 170));
}
