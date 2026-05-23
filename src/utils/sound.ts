/** Lightweight UI sounds via Web Audio — no asset files required */

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

function tone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.08) {
  const audio = getCtx();
  if (!audio) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = volume;
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + duration);
}

export const sounds = {
  xp: () => {
    tone(880, 0.08, 'sine', 0.06);
    setTimeout(() => tone(1100, 0.1, 'sine', 0.05), 80);
  },
  levelUp: () => {
    [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.15, 'triangle', 0.07), i * 100));
  },
  achievement: () => {
    tone(600, 0.1, 'square', 0.04);
    setTimeout(() => tone(900, 0.2, 'sine', 0.06), 120);
  },
  click: () => tone(400, 0.04, 'sine', 0.03),
  success: () => {
    tone(500, 0.08);
    setTimeout(() => tone(700, 0.12), 90);
  },
  error: () => tone(200, 0.15, 'sawtooth', 0.04),
};
