let ctx: AudioContext | null = null;

function note(freq: number, start: number, duration: number, type: OscillatorType = 'square') {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = ctx.currentTime + start;
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

function play(freqs: number[], step: number, duration: number) {
  if (typeof window === 'undefined') return;
  ctx ??= new AudioContext();
  void ctx.resume();
  freqs.forEach((f, i) => note(f, i * step, duration));
}

// Frecuencias en Hz: G4 B4 D5 G5 / C5 E5 G5 C6 E6.
export const playPuzzleSolved = () => play([392, 494, 587, 784, 988], 0.12, 0.3);
export const playKeyFound = () => play([659, 784, 1047], 0.1, 0.2);
export const playDoorOpen = () => play([392, 494, 587], 0.12, 0.3);
export const playVictory = () => play([523, 659, 784, 1047, 784, 1047, 1319], 0.14, 0.4);
