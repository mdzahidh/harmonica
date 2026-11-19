// Plucked-string playback (Karplus–Strong), 12-TET. Chords are voice-led: each voice moves by the
// pairing VL found, the short way round, so you hear the same motion the map scores.
import { chord, fret, mod, vl, type Kind } from '../core/cd';

let ctx: AudioContext | null = null;
let master: GainNode;
const cache = new Map<number, AudioBuffer>();
const SR_LEN = 2.6;                       // seconds per note

function ac() {
  if (!ctx) {
    ctx = new AudioContext();
    const comp = ctx.createDynamicsCompressor();
    master = ctx.createGain(); master.gain.value = 0.5;
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

// one KS buffer per integer period N (true period N + ½); playbackRate makes the pitch exact
function pluckBuffer(c: AudioContext, N: number) {
  let b = cache.get(N);
  if (b) return b;
  const len = Math.floor(c.sampleRate * SR_LEN), y = new Float32Array(len);
  let seed = 1234567;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x3fffffff) - 1;
  let prev = 0;
  for (let i = 0; i < N; i++) { const v = rnd(); y[i] = 0.6 * v + 0.4 * prev; prev = y[i]; }   // softened pick
  for (let i = N; i < len; i++) y[i] = 0.4985 * (y[i - N] + y[i - N - 1 >= 0 ? i - N - 1 : 0]);
  b = c.createBuffer(1, len, c.sampleRate);
  b.copyToChannel(y, 0);
  cache.set(N, b);
  return b;
}

export const midiHz = (m: number) => 440 * 2 ** ((m - 69) / 12);

export function playMidi(notes: number[], when = 0, strum = 0.035, gain = 0.32) {
  const c = ac(), t0 = c.currentTime + 0.02 + when;
  [...notes].sort((a, b) => a - b).forEach((m, i) => {
    const f = midiHz(m), N = Math.max(8, Math.round(c.sampleRate / f));
    const src = c.createBufferSource(), g = c.createGain();
    src.buffer = pluckBuffer(c, N);
    src.playbackRate.value = f * (N + 0.5) / c.sampleRate;   // the two-point average makes the period N + ½
    g.gain.setValueAtTime(gain, t0 + i * strum);
    g.gain.setTargetAtTime(0, t0 + i * strum + 1.6, 0.3);
    src.connect(g).connect(master);
    src.start(t0 + i * strum);
    src.stop(t0 + i * strum + SR_LEN);
  });
}

// ---------------------------------------------------------------- voice-led chord voicings
export interface Voicing { bass: number; voices: { pc: number; midi: number }[] }

/** close root position: root in C3–B3, the bass an octave below */
export function rootVoicing(root: number, kind: Kind): Voicing {
  const base = 48 + root, pcs = chord(root, kind).map(fret);
  const voices = pcs.map(pc => ({ pc, midi: base + mod(pc - root, 12) }));
  return { bass: base - 12, voices };
}

const signedShort = (from: number, to: number) => { const d = mod(to - from, 12); return d > 6 ? d - 12 : d; };

/** move a voicing to the target chord along VL's pairing (each voice the short way round) */
export function voiceLead(v: Voicing, from: [number, Kind], to: [number, Kind]): Voicing {
  const r = vl(chord(...from), chord(...to));
  const byPc = new Map(v.voices.map(x => [x.pc, x.midi]));
  let voices = r.pairs.map(([a, b]) => ({ pc: b, midi: (byPc.get(a) ?? 60) + signedShort(a, b) }));
  // keep the hand in one place: recentre by an octave if the voicing drifts
  const mean = voices.reduce((s, x) => s + x.midi, 0) / 3;
  if (mean > 66) voices = voices.map(x => ({ ...x, midi: x.midi - 12 }));
  if (mean < 50) voices = voices.map(x => ({ ...x, midi: x.midi + 12 }));
  let bass = v.bass + signedShort(mod(v.bass, 12), to[0]);
  if (bass > 47) bass -= 12; if (bass < 36) bass += 12;
  return { bass, voices };
}

export const playVoicing = (v: Voicing, when = 0) => playMidi([v.bass, ...v.voices.map(x => x.midi)], when);
