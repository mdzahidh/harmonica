// The Key Story data (reference/key-story/data, Zahid's harmony notes): its shapes and small helpers.
// The data is bundled at build time by the view and passed in here. Pure: no DOM, no fetch.
import { NAMES, POS, mod, spell } from './cd';
import { lattice, type Ratio } from './physics';

// ---------------------------------------------------------------- the data's shapes
export type RoleName = 'home' | 'engine' | 'away' | 'parent' | 'sibling' | 'neutral';
export interface Role { fill: string; stroke: string; text: string; used_for: string }
export interface Theme {
  background: string; text: string; muted: string;
  roles: Record<RoleName, Role>;
  arrows: Record<string, { color: string; meaning?: string }>;
  familyToRole: Record<string, RoleName>;
}
interface NoteBase { deg: string; name: string; pc: number; ratio: Ratio; pedigree: string }
export interface MajorNote extends NoteBase {
  family: 'tonic' | 'dominant' | 'subdominant'; series: 'root' | 'overtone' | 'undertone';
  homeChords: string[]; fifthsFromTonic: number; dynastyLabel: string; role: string;
}
export interface MajorChord { id: string; name: string; notes: string[]; ratioToRoot: number[]; family: MajorNote['family']; label: string; caption: string; ghosts?: string[]; ghostNote?: Record<string, string> }
export interface Pull { from: string; to: string; deg: string; semitones: number; strength: string; label: string; arrow: string; inDiagram: boolean; extension?: boolean }
export interface MajorData {
  id: 'major'; title: string; subtitle: string; tonic: string; tonicPc: number;
  notes: MajorNote[];
  dynasty: { order: string[]; step: string; flatward: string; sharpward: string; footnote: string; commaNote: string;
    nodeNotes: Record<string, string>; flatwardLabel: string; sharpwardLabel: string };
  chords: MajorChord[]; pulls: Pull[]; progressions: Progression[];
  families: Record<MajorNote['family'], { label: string; members: string[]; ghost?: string; ghostNote?: string }>;
  narrative: string[];
  sections: Section[];
}
export interface Section { title: string; subtitle: string }
export interface Progression { id: string; chords: string[]; story: string }
export interface MinorNote extends NoteBase { caste: 'rest' | 'homeward' | 'away'; owner: string }
export interface World { id: string; name: string; notes: string[]; color: RoleName; label: string; caption: string; extension?: boolean; harmonics?: number[]; jiNote?: string }
export interface Exit { from: string; to: string; label: string; caption: string; arrow?: string; inDiagram: boolean; extension?: boolean; voiceLeading?: [string, string][]; held?: string[] }
export interface MinorData {
  id: 'minor'; title: string; subtitle: string; tonic: string; tonicPc: number;
  notes: MinorNote[];
  harmonicMinor: { replaces: string; note: MinorNote };
  rootlessFmaj7: { fmaj7: string[]; am: string[]; absent: string; ratios: number[];
    virtualRoot: { name: string; hzForA440: number }; noteRoles: Record<string, string>; caption: string;
    bracketLabel: string; removedLabel: string };
  worlds: World[]; exits: Exit[]; progressions: Progression[];
  powerlessV: { caption: string };
  narrative: string[];
  sections: Section[];
}

// ---------------------------------------------------------------- shared helpers
/** p/q as written in the diagrams: "5/4", and "1" for the root */
export const fmtRatio = ([p, q]: Ratio) => (q === 1 ? String(p) : `${p}/${q}`);
/** an arrow's colour: every `arrow` value is a key of theme.arrows (check.mjs §11) */
export const arrowColor = (theme: Theme, key = 'normal') => theme.arrows[key].color;
/** a note's spelling from its ratio, by the Tonnetz view's own rule: the tonic at its place on row 0, plus (a, b) */
export function spellFrom(tonicPc: number, r: Ratio) {
  const l = lattice(r);
  return l ? spell(POS[tonicPc] + l.a, l.b) : null;
}
/** a frequency as the nearest 12-TET note with its octave number (44 Hz → F1) */
export function noteName(hz: number) {
  const midi = Math.round(69 + 12 * Math.log2(hz / 440));
  return NAMES[mod(midi, 12)] + (Math.floor(midi / 12) - 1);
}
