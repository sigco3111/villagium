// Tiny synthesized cues (no audio files). Off by default; the player turns it on.
let ctx: AudioContext | null = null;
export let soundOn = localStorage.getItem('villagium-sound') === '1';
let master: GainNode | null = null;
function ensure() {
  if (!ctx) { try { const C = window.AudioContext || (window as any).webkitAudioContext; ctx = new C(); } catch { ctx = null; } }
  if (ctx && !master) { master = ctx.createGain(); master.connect(ctx.destination); }
  if (master) master.gain.value = soundOn ? 1 : 0;
  if (ctx && soundOn && ctx.state !== 'running') { try { void ctx.resume(); } catch { /* ignore */ } }
}
export function setSound(v: boolean) {
  soundOn = v; localStorage.setItem('villagium-sound', v ? '1' : '0');
  ensure();
  if (!v && master) master.gain.value = 0; // mute at once, including cues already scheduled (no suspend: iOS resume is unreliable)
  if (v) { try { CUES.relief(); } catch { /* ignore */ } } // short confirmation blip
}
// browsers only allow audio after a gesture: when sound is saved as ON, unlock on the first touch/click
const unlock = () => { if (soundOn) ensure(); };
['pointerdown', 'keydown', 'touchend'].forEach((n) => window.addEventListener(n, unlock, { passive: true }));
function tone(f: number, t0: number, dur: number, type: OscillatorType = 'sine', vol = 0.08) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, ctx.currentTime + t0); g.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + dur);
  o.connect(g).connect(master ?? ctx.destination); o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + dur + 0.05);
}
const CUES: Record<string, () => void> = {
  built: () => { tone(392, 0, 0.18); tone(523, 0.16, 0.3); },
  festival: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.14, 0.3, 'triangle')),
  relief: () => { tone(330, 0, 0.3); tone(440, 0.2, 0.4); },
  raidWarn: () => { tone(110, 0, 0.8, 'sawtooth', 0.06); tone(110, 0.9, 0.8, 'sawtooth', 0.06); },
  raidStartT: () => { for (let i = 0; i < 3; i++) tone(180, i * 0.12, 0.1, 'square', 0.08); },
  raidStartA: () => { for (let i = 0; i < 4; i++) tone(110, i * 0.18, 0.16, 'square', 0.1); },
  raidStart: () => { for (let i = 0; i < 4; i++) tone(70, i * 0.22, 0.18, 'square', 0.1); },
  raidWin: () => { tone(523, 0, 0.2); tone(659, 0.18, 0.2); tone(784, 0.36, 0.5); },
  raidLoss: () => { tone(196, 0, 0.5, 'sawtooth', 0.06); tone(147, 0.4, 0.8, 'sawtooth', 0.06); },
  died: () => tone(130, 0, 0.6, 'sine', 0.07),
  left: () => tone(220, 0, 0.5, 'triangle', 0.06),
  migrant: () => { tone(440, 0, 0.15); tone(587, 0.12, 0.3); },
};
export function cue(key: string) { if (!soundOn) return; ensure(); if (ctx) CUES[key]?.(); }
