let enabled = false;
let ctx: AudioContext | null = null;

function beep(freq: number, dur: number, type: OscillatorType = 'square', vol = 0.04) {
  if (!enabled || !ctx) return;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  gain.gain.setValueAtTime(vol, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur);
}

export const SoundFX = {
  isEnabled: () => enabled,
  toggle(): boolean {
    enabled = !enabled;
    if (enabled && !ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) ctx = new AC();
    }
    return enabled;
  },
  hit: () => beep(170, 0.07, 'sawtooth', 0.035),
  spell: () => beep(520, 0.14, 'triangle', 0.04),
  heal: () => beep(660, 0.16, 'sine', 0.045),
  coin: () => {
    beep(980, 0.06, 'square', 0.03);
    setTimeout(() => beep(1320, 0.09, 'square', 0.03), 55);
  },
  levelUp: () => {
    beep(440, 0.1, 'triangle', 0.05);
    setTimeout(() => beep(660, 0.12, 'triangle', 0.05), 110);
    setTimeout(() => beep(880, 0.22, 'triangle', 0.06), 220);
  },
};
