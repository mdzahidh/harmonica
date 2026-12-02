// Guitar voicings of a chord in standard tuning, and their orders. Pure: no DOM.
//
// A voicing plays a block of adjacent strings (at least three, the lowest on the bass note) inside a window of
// four frets; the open position also takes open strings. It holds every chord tone, except that the 5th may be
// left out of a chord of four notes or more (and the 9 of a 13th chord), as guitarists do. It needs at most four
// fingers, where one finger can barre the lowest fret across the strings above it. Each position up the neck
// keeps its fullest, easiest voicing.
import { mod } from '../core/cd';

export const TUNING = [40, 45, 50, 55, 59, 64];       // E2 A2 D3 G3 B3 E4 (MIDI), low string first
export interface Voicing {
  frets: (number | null)[];       // per string, low E first; null is muted
  midi: number[];                 // the notes sounded, low to high
  pos: number;                    // its position: the lowest fretted fret, 0 in the open position
  fingers: number;
  barre: number | null;           // the barred fret, if any
}

/** the chord's pitch classes (0 = C), its bass, and the ones that may be left out */
export function voicings(tones: number[], bass: number, optional: number[] = []): Voicing[] {
  const pcs = [...new Set(tones.map(t => mod(t, 12)))], need = pcs.filter(p => !optional.includes(p));
  const best = new Map<number, [number, Voicing]>();
  for (let p = 0; p <= 12; p++) {
    const lo = p === 0 ? 0 : p, hi = p === 0 ? 3 : p + 3;
    const opts = TUNING.map(t => {
      const o: number[] = [];
      for (let f = lo; f <= hi; f++) if (pcs.includes(mod(t + f, 12))) o.push(f);
      return o;
    });
    const cur: (number | null)[] = [];
    const walk = (s: number, started: boolean, ended: boolean) => {
      if (s === 6) { consider(cur.slice()); return; }
      // mute: before the block, or after it
      cur[s] = null; walk(s + 1, started, started || ended);
      if (ended) return;
      for (const f of opts[s]) {
        if (!started && mod(TUNING[s] + f, 12) !== mod(bass, 12)) continue;   // the lowest note is the bass
        cur[s] = f; walk(s + 1, true, false);
      }
      cur[s] = null;
    };
    const consider = (fr: (number | null)[]) => {
      const played = fr.flatMap((f, s) => (f === null ? [] : [[s, f]]));
      if (played.length < 3) return;
      const got = new Set(played.map(([s, f]) => mod(TUNING[s] + f, 12)));
      if (!need.every(x => got.has(x))) return;
      const fretted = played.filter(([, f]) => f > 0);
      // each position once: the open position rings an open string; another starts on its own fret
      if (p === 0 ? fretted.length === played.length : Math.min(...fretted.map(x => x[1])) !== p) return;
      const fg = fingering(fr);
      if (!fg) return;
      const { fingers, barre } = fg;
      const v: Voicing = { frets: fr, midi: played.map(([s, f]) => TUNING[s] + f), pos: p, fingers, barre };
      // fullest first, then the fewest fingers, then the most chord tones, then the lowest top note
      const score = played.length * 10 - fingers * 3 + got.size * 4 - v.midi[v.midi.length - 1] / 100;
      const had = best.get(v.pos);
      if (!had || score > had[0]) best.set(v.pos, [score, v]);
    };
    walk(0, false, false);
  }
  return [...best.values()].sort((a, b) => b[0] - a[0]).map(x => x[1]);
}

// ---------------------------------------------------------------- the key's five boxes (CAGED)
/** a box: one of the key's five scale positions, named by the open-chord shape its tonic chord takes there */
export interface Box { shape: string; lo: number; hi: number }
// each box's frets from the fret e of the major tonic on the low E string (C major, e = 8: E 7–10, D 9–13,
// C 0–3 (12–15), A 2–6, G 4–8). Each holds an unbroken run of the scale, string to string: the A box takes the
// one-fret stretch it needs (in C, F on the B string's 6th fret, between E and G)
const MAJOR_BOXES: [string, number, number][] = [['E', -1, 2], ['D', 1, 5], ['C', 4, 7], ['A', 6, 10], ['G', 8, 12]];
// the same boxes in the relative minor, named by the minor tonic chord's shape (Am in C's C box is the open Am)
const MINOR_NAME: Record<string, string> = { E: 'D', D: 'C', C: 'A', A: 'G', G: 'E' };

/** the key's five boxes up the neck, each at its lowest place. A box that would start at fret −1 is the open
 *  position, frets 0–4: the notes it would have at fret −1 are there 4 frets up on the string below (E major's
 *  G♯: fret 4 of the low E string, not fret −1 of the A string) */
export function boxes(tonic: number, minor: boolean): Box[] {
  const e = mod((minor ? tonic + 3 : tonic) - 4, 12);
  return MAJOR_BOXES.map(([n, a, b]) => {
    const lo = mod(e + a + 1, 12) - 1, hi = lo + b - a;
    return { shape: minor ? MINOR_NAME[n] : n, lo: Math.max(0, lo), hi: lo < 0 ? Math.max(hi, 4) : hi };
  }).sort((x, y) => x.lo - y.lo);
}
/** a shape lies in the box: its fretted notes inside it, open strings only in a box at the nut */
export const inBox = (frets: (number | null)[], b: Box) =>
  frets.every(f => f === null || (f === 0 ? b.lo === 0 : f >= b.lo && f <= b.hi));

/** the chord's shapes inside a box (the rules of voicings(), the hand still within four frets): the fullest,
 *  easiest one for each string the bass can sit on, low E first */
export function boxVoicings(tones: number[], bass: number, optional: number[], b: Box): Voicing[] {
  const pcs = [...new Set(tones.map(t => mod(t, 12)))], need = pcs.filter(p => !optional.includes(p));
  const opts = TUNING.map(t => {
    const o: number[] = [];
    for (let f = b.lo === 0 ? 0 : b.lo; f <= b.hi; f++) if (pcs.includes(mod(t + f, 12))) o.push(f);
    return o;
  });
  const best = new Map<number, [number, Voicing]>();
  blocks(opts, bass, fr => {
    const played = fr.flatMap((f, s) => (f === null ? [] : [[s, f]]));
    if (played.length < 3) return;
    const got = new Set(played.map(([s, f]) => mod(TUNING[s] + f, 12)));
    if (!need.every(x => got.has(x))) return;
    const fretted = played.filter(([, f]) => f > 0).map(x => x[1]);
    if (fretted.length && Math.max(...fretted) - Math.min(...fretted) > 3) return;
    const fg = fingering(fr);
    if (!fg) return;
    const v: Voicing = { frets: fr, midi: played.map(([s, f]) => TUNING[s] + f), pos: fretted.length ? Math.min(...fretted) : 0, ...fg };
    const score = played.length * 10 - fg.fingers * 3 + got.size * 4 - v.midi[v.midi.length - 1] / 100;
    const low = played[0][0], had = best.get(low);
    if (!had || score > had[0]) best.set(low, [score, v]);
  });
  return [...best.entries()].sort((x, y) => x[0] - y[0]).map(x => x[1][1]);
}

/** every block of adjacent strings from the options per string, its lowest note the bass */
function blocks(opts: number[][], bass: number, consider: (fr: (number | null)[]) => void) {
  const cur: (number | null)[] = [];
  const walk = (s: number, started: boolean, ended: boolean) => {
    if (s === 6) { consider(cur.slice()); return; }
    cur[s] = null; walk(s + 1, started, started || ended);
    if (ended) return;
    for (const f of opts[s]) {
      if (!started && mod(TUNING[s] + f, 12) !== mod(bass, 12)) continue;
      cur[s] = f; walk(s + 1, true, false);
    }
    cur[s] = null;
  };
  walk(0, false, false);
}

/** the fingers a shape needs: one per fretted note, or one barre across the lowest fret and one per note above
 *  it; null when it needs more than four, or the index finger across an open string that should ring */
function fingering(fr: (number | null)[]): { fingers: number; barre: number | null } | null {
  const played = fr.flatMap((f, s) => (f === null ? [] : [[s, f]])), fretted = played.filter(([, f]) => f > 0);
  if (!fretted.length) return { fingers: 0, barre: null };
  const minF = Math.min(...fretted.map(x => x[1])), on = fretted.filter(x => x[1] === minF).map(x => x[0]);
  if (played.some(([s, f]) => f === 0 && s > on[0] && s < on[on.length - 1])) return null;
  if (fretted.length <= 4) return { fingers: fretted.length, barre: null };
  if (played.some(([s, f]) => s > on[0] && f < minF)) return null;              // an open string under the barre
  const fingers = 1 + fretted.filter(([, f]) => f > minF).length;
  return fingers > 4 ? null : { fingers, barre: minF };
}

/** a triad over a bass note, as guitarists play an upper-structure triad: the triad on three adjacent strings
 *  (the top three first), the bass on a lower string, the strings between muted, within four frets; the one
 *  nearest the home position */
export function triadOver(bass: number, triad: number[], home: number): Voicing | null {
  let best: [number, Voicing] | null = null;
  const want = new Set(triad.map(t => mod(t, 12)));
  for (let p = 0; p <= 12; p++) {
    const lo = p === 0 ? 0 : p, hi = p === 0 ? 3 : p + 3;
    const opt = (s: number, pcs: Set<number>) => { const o: number[] = []; for (let f = lo; f <= hi; f++) if (pcs.has(mod(TUNING[s] + f, 12))) o.push(f); return o; };
    for (const top of [3, 2, 1]) for (let b = 0; b < top; b++)
      for (const fb of opt(b, new Set([mod(bass, 12)]))) for (const f1 of opt(top, want)) for (const f2 of opt(top + 1, want)) for (const f3 of opt(top + 2, want)) {
        const got = new Set([f1, f2, f3].map((f, i) => mod(TUNING[top + i] + f, 12)));
        if (got.size !== want.size) continue;
        const fr: (number | null)[] = [null, null, null, null, null, null];
        fr[b] = fb; fr[top] = f1; fr[top + 1] = f2; fr[top + 2] = f3;
        const fretted = fr.filter((f): f is number => f !== null && f > 0);
        if (p === 0 ? fretted.length === 4 : Math.min(...fretted) !== p) continue;
        const fg = fingering(fr);
        if (!fg) continue;
        const v: Voicing = { frets: fr, midi: fr.flatMap((f, s) => (f === null ? [] : [TUNING[s] + f])), pos: p, ...fg };
        const score = Math.abs(p - home) * 10 + (3 - top) * 3 + (top - b - 1) * 2;
        if (!best || score < best[0]) best = [score, v];
      }
  }
  return best?.[1] ?? null;
}

export interface NeckTriad { set: number; inv: number; frets: number[] }
/** a three-note chord in close position on each set of three adjacent strings (0: E A D … 3: G B E), in every
 *  inversion, up the neck to maxFret: the triads guitarists learn string set by string set. cyc: its pitch
 *  classes rising from the root (A C E); inversion i puts cyc[i] lowest. Each shape fits a four-fret window */
export function closeTriads(cyc: number[], maxFret = 15): NeckTriad[] {
  const out: NeckTriad[] = [];
  for (let set = 0; set < 4; set++) for (let inv = 0; inv < 3; inv++) {
    const want = [0, 1, 2].map(i => mod(cyc[(inv + i) % 3], 12));
    for (let f0 = 0; f0 <= maxFret; f0++) {
      if (mod(TUNING[set] + f0, 12) !== want[0]) continue;
      let m = TUNING[set] + f0;
      const fr = [f0];
      for (let i = 1; i < 3; i++) { m += mod(want[i] - m, 12) || 12; fr.push(m - TUNING[set + i]); }   // the next one up
      if (fr.every(f => f >= 0 && f <= maxFret) && Math.max(...fr) - Math.min(...fr) <= 3) out.push({ set, inv, frets: fr });
    }
  }
  return out.sort((a, b) => a.set - b.set || Math.min(...a.frets) - Math.min(...b.frets));
}

/** pick up to n voicings spread along the neck: the best ones, no two within a fret of each other */
export function spread(vs: Voicing[], n = 6) {
  const out: Voicing[] = [];
  for (const v of vs) if (out.length < n && out.every(o => Math.abs(o.pos - v.pos) >= 2)) out.push(v);
  return out;
}

/** how far the hand moves between two voicings, in half steps: each note to the nearest note of the other
 *  voicing, both ways, halved (register matters here, unlike the map's VL, which counts pitch classes) */
export function handMove(a: Voicing, b: Voicing) {
  const near = (x: number, ys: number[]) => Math.min(...ys.map(y => Math.abs(x - y)));
  return (a.midi.reduce((s, x) => s + near(x, b.midi), 0) + b.midi.reduce((s, y) => s + near(y, a.midi), 0)) / 2;
}

/** the key's home position: where its tonic chord is first played, nearest the nut */
export const homePosition = (tonic: number[]) => Math.min(...voicings(tonic, tonic[0]).map(v => v.pos));

/** the frets as a chord chart writes them, low E first: x32010, or with dashes past fret 9 */
export const fretString = (v: Voicing) => {
  const xs = v.frets.map(f => (f === null ? 'x' : String(f)));
  return xs.some(x => x.length > 1) ? xs.join('-') : xs.join('');
};
