// A chord in a key: its chord scale, its tensions and avoid notes, and the triads over its root. Pure: no DOM.
//
// The chord scale (chord-scale theory, as taught at Berklee): the chord's own notes, and on every other letter
// the key's note. So Dm7 in C is D Dorian, and in B♭ D Phrygian; E7 in A minor takes its G♯ into the key's
// scale (E Phrygian dominant), and A7 in C (V7/ii) is C major with C♯ (A Mixolydian ♭13).
//
// An avoid note is a scale note a half step above a chord tone: voiced over the chord it makes a minor 9th
// (16/15 an octave up), the harshest of the common intervals, and it pulls the chord toward another one (F over
// Cmaj7 is Csus4 waiting to resolve). On a dominant 7th the ♭9 and ♭13 are standard tensions (the chord is
// tense already); only the 11, a half step above its 3rd, is avoided. In a sus chord the 3rd it replaces is
// avoided too.
import { mod } from '../core/cd';
import { typeOf, type TypedChord } from './chordText';
import { pcOf, pretty, spellUp } from './theory';
import type { Key } from './transitions';

const LETTERS = 'CDEFGAB';
const MAJOR = [0, 2, 4, 5, 7, 9, 11], MINOR = [0, 2, 3, 5, 7, 8, 10];
const steps = (root: string, n: string) => mod(LETTERS.indexOf(n[0]) - LETTERS.indexOf(root[0]), 7);
const frets = (root: string, n: string) => mod(pcOf(n) - pcOf(root), 12);
/** an interval named as a chord tone or a tension: [1, 9, 3, 11, 5, 13, 7] by letter steps, with ♭ ♯ against major */
function tensionName(s: number, f: number, asTone = false) {
  const acc = mod(f - MAJOR[s] + 6, 12) - 6, num = asTone ? s + 1 : [1, 9, 3, 11, 5, 13, 7][s];
  return (acc === -2 ? '𝄫' : acc < 0 ? '♭' : acc > 0 ? '♯' : '') + num;
}

/** the key's scale, spelled from its tonic (natural minor for a minor key) */
export const keyScale = (key: Key) => (key.kind ? MINOR : MAJOR).map((f, s) => pretty(spellUp(key.tonic, s, f)));

// the names of the seven-note scales, by their frets above the root
const MODES: Record<string, string> = {
  '0,2,4,5,7,9,11': 'Ionian (major)', '0,2,3,5,7,9,10': 'Dorian', '0,1,3,5,7,8,10': 'Phrygian', '0,2,4,6,7,9,11': 'Lydian',
  '0,2,4,5,7,9,10': 'Mixolydian', '0,2,3,5,7,8,10': 'Aeolian (natural minor)', '0,1,3,5,6,8,10': 'Locrian',
  '0,2,3,5,7,8,11': 'harmonic minor', '0,1,4,5,7,8,10': 'Phrygian dominant', '0,1,3,5,6,9,10': 'Locrian ♮6',
  '0,2,4,5,8,9,11': 'Ionian ♯5', '0,2,3,6,7,9,10': 'Dorian ♯4', '0,3,4,6,7,9,11': 'Lydian ♯2', '0,1,3,4,6,8,9': 'altered 𝄫7',
  '0,2,3,5,7,9,11': 'melodic minor', '0,1,3,5,7,9,10': 'Dorian ♭2', '0,2,4,6,8,9,11': 'Lydian augmented',
  '0,2,4,6,7,9,10': 'Lydian dominant', '0,2,4,5,7,8,10': 'Mixolydian ♭13', '0,2,3,5,6,8,10': 'Locrian ♮2', '0,1,3,4,6,8,10': 'altered',
};

export interface ScaleNote {
  name: string; steps: number; frets: number;
  label: string;          // as a chord tone (1 ♭3 5 ♭7) or a tension (9 ♯11 ♭13)
  tone: boolean;          // a chord tone
  avoid?: string;         // why it is avoided: "a half step above the 3rd"
}
export interface ChordScale {
  name: string;           // "D Dorian", or the notes when the scale has no common name
  how: string;            // "the C major scale from D", "the A minor scale with the chord's G♯"
  notes: ScaleNote[];     // by letter from the root
  outside: boolean;       // the chord has a note off the key's scale: it is not one of the key's own chords
}

export function chordScale(c: TypedChord, key: Key): ChordScale {
  const root = c.root, ks = keyScale(key);
  const tonePcs = new Set(c.notes.map(pcOf)), toneFrets = [...tonePcs].map(p => mod(p - pcOf(root), 12));
  // by letter: the chord's note, or the key's
  const byLetter = new Map<number, string>();
  for (const n of ks) byLetter.set(steps(root, n), n);
  const changed: string[] = [];
  for (const n of c.notes) {
    const s = steps(root, n), was = byLetter.get(s)!;
    if (pcOf(was) !== pcOf(n)) changed.push(n);
    byLetter.set(s, n);
  }
  const dominant = toneFrets.includes(4) && toneFrets.includes(10);
  const sus = !toneFrets.includes(3) && !toneFrets.includes(4) && (toneFrets.includes(5) || toneFrets.includes(2));
  const labelOf = (n: string) => c.formula[c.notes.findIndex(x => pcOf(x) === pcOf(n))];
  const notes: ScaleNote[] = [...byLetter.entries()].sort((a, b) => a[0] - b[0]).map(([s, n]) => {
    const f = frets(root, n), tone = tonePcs.has(pcOf(n));
    const out: ScaleNote = { name: n, steps: s, frets: f, label: tone ? labelOf(n) : tensionName(s, f), tone };
    if (tone) return out;
    const below = c.notes.find(x => mod(f - frets(root, x), 12) === 1);
    if (sus && s === 2) out.avoid = 'it would cancel the suspension';
    else if (below && (!dominant || f === 5)) out.avoid = `a half step above the ${labelOf(below) === '1' ? 'root' : labelOf(below)}`;
    return out;
  });
  const set = notes.map(n => n.frets).sort((a, b) => a - b).join();
  const mode = notes.length === 7 ? MODES[set] : undefined;
  const keyName = `${pretty(key.tonic)} ${key.kind ? 'minor' : 'major'}`;
  const how = changed.length
    ? `the ${keyName} scale with the chord’s ${changed.map(pretty).join(' and ')}`
    : pcOf(root) === pcOf(key.tonic) ? `the ${keyName} scale` : `the ${keyName} scale from ${pretty(root)}`;
  return { name: mode ? `${pretty(root)} ${mode}` : notes.map(n => pretty(n.name)).join(' '), how, notes, outside: changed.length > 0 };
}

export interface OverTriad {
  name: string;           // the triad: "Am"
  notes: string[];
  labels: string[];       // its notes over the chord's root: ["5", "♭7", "9"]
  adds: string[];         // the tensions it adds to the chord
  inside: boolean;        // all its notes are chord tones
  result: string;         // the chord it makes over the root: "Dm9", or "Dm7(9, 11)"
  avoid?: { label: string; why: string };
  /** the result's notes as [letter steps, frets] above the chord's root, the chord's first */
  tones: [number, number][];
}
const QUALITY: Record<string, string> = { '4,7': '', '3,7': 'm', '3,6': '°', '4,8': '+' };

/** the scale's triads over the chord's root, stacked in thirds from it: on 1, 3, 5, 7, 9, 11, 13 */
export function triadsOver(c: TypedChord, sc: ChordScale): OverTriad[] {
  if (sc.notes.length !== 7) return [];
  const at = (s: number) => sc.notes[mod(s, 7)], root = c.root;
  const chordTones = c.notes.map(n => [steps(root, n), frets(root, n)] as [number, number]);
  const base = c.name.split('/')[0];
  return [0, 2, 4, 6, 1, 3, 5].flatMap(s => {
    const ns = [at(s), at(s + 2), at(s + 4)];
    const q = QUALITY[`${mod(ns[1].frets - ns[0].frets, 12)},${mod(ns[2].frets - ns[0].frets, 12)}`];
    if (q === undefined) return [];
    const extra = ns.filter(n => !n.tone);
    const tones = [...chordTones, ...extra.map(n => [n.steps, n.frets] as [number, number])];
    const type = typeOf(tones.map(t => t[1]));
    const adds = extra.map(n => n.label);
    const bad = extra.find(n => n.avoid);
    return [{
      name: pretty(ns[0].name) + q, notes: ns.map(n => pretty(n.name)), labels: ns.map(n => n.label), adds, inside: !extra.length,
      result: !extra.length ? c.name : type ? pretty(root) + type.sym : `${base}(${adds.join(', ')})`,
      ...(bad ? { avoid: { label: bad.label, why: bad.avoid! } } : {}), tones,
    }];
  });
}
