// The book's one sound source (F30): additive synthesis on the browser's own Web Audio, nothing loaded. Every sound
// is started by the reader's click (Safari allows sound only then), is quiet (peak −18 dBFS: each note's harmonics
// are scaled to sum to at most 1, then the master gain), and ends by itself. One mute for the whole book, remembered.
import { F1, TAU } from './modes';
import { envelope, type Step } from './listen';

const MUTE = 'tonnetz-book-mute', PEAK = 10 ** (-18 / 20);
let ctx: AudioContext | null = null, master: GainNode | null = null;
let muted = (() => { try { return localStorage.getItem(MUTE) === '1'; } catch { return false; } })();
const watchers = new Set<(m: boolean) => void>();

export const isMuted = () => muted;
export function setMuted(m: boolean) {
  muted = m;
  try { localStorage.setItem(MUTE, m ? '1' : '0'); } catch { /* no storage */ }
  if (ctx && master) master.gain.setTargetAtTime(m ? 0 : PEAK, ctx.currentTime, 0.02);
  watchers.forEach(f => f(m));
}
export const onMute = (f: (m: boolean) => void) => { watchers.add(f); return () => watchers.delete(f); };

/** the audio context, made on the first click that asks for sound (call it inside the click handler) */
function audio(): AudioContext | null {
  if (!ctx) {
    const A = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!A) return null;
    ctx = new A();
    master = ctx.createGain(); master.gain.value = muted ? 0 : PEAK;
    // a limiter after the gain, for safety: the scaling below already keeps the peak at −18 dBFS
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -6; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.1;
    master.connect(lim); lim.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}
/** the context's state, for the checks ('none' before the first sound) */
export const audioState = () => ctx?.state ?? 'none';

export interface Playing { stop(): void; sounding: boolean;
  /** a pluck's harmonics switched off (false) or back on while it rings */
  mask(on: boolean[]): void }
const playing = new Set<{ oscs: OscillatorNode[]; gains: GainNode[] }>();

/** play notes in turn over the open A (or f1). Muted: nothing is made, and the figures still show it */
export function play(steps: Step[], f1 = F1): Playing {
  const c = muted ? null : audio();
  if (!c || !master) return { stop() {}, mask() {}, sounding: false };
  const voice = { oscs: [] as OscillatorNode[], gains: [] as GainNode[] }, first: [GainNode, number][] = [];
  let t0 = c.currentTime + 0.03;
  for (const s of steps) {
    const sum = s.amps.reduce((x, a) => x + Math.abs(a), 0);
    if (sum > 0) {
      // the note's loudness curve, sampled (setValueCurveAtTime: in Safari too)
      const pts = Math.max(32, Math.round(s.dur * 200)), curve = new Float32Array(pts);
      for (let i = 0; i < pts; i++) curve[i] = envelope((i / (pts - 1)) * s.dur, s.dur, TAU);
      curve[0] = 0; curve[pts - 1] = 0;
      const env = c.createGain(); env.gain.value = 0; env.gain.setValueCurveAtTime(curve, t0, s.dur); env.connect(master);
      voice.gains.push(env);
      s.amps.forEach((a, i) => {
        if (!a || (i + 1) * f1 > c.sampleRate / 2) return;
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = (i + 1) * f1; g.gain.value = Math.abs(a) / sum * (a < 0 ? -1 : 1);
        o.connect(g); g.connect(env); o.start(t0); o.stop(t0 + s.dur + 0.02);
        if (s === steps[0]) first[i] = [g, g.gain.value];
        voice.oscs.push(o); voice.gains.push(g);
      });
    }
    t0 += s.dur;
  }
  playing.add(voice);
  const end = () => { playing.delete(voice); };
  voice.oscs.at(-1)?.addEventListener('ended', end);
  return {
    sounding: true,
    mask(on) { const now = c.currentTime; first.forEach(([g, v], i) => { if (g) g.gain.setTargetAtTime(on[i] ? v : 0, now, 0.015); }); },
    stop() {
      if (!playing.has(voice)) return;
      const now = c.currentTime;
      // a quick fade, not a cut (no click)
      for (const g of voice.gains) { g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value, now); g.gain.linearRampToValueAtTime(0, now + 0.04); }
      for (const o of voice.oscs) { try { o.stop(now + 0.05); } catch { /* already stopped */ } }
      end();
    },
  };
}
/** stop everything the book is playing */
export function stopAll() { for (const v of [...playing]) { for (const o of v.oscs) { try { o.stop(); } catch { /* done */ } } playing.delete(v); } }
