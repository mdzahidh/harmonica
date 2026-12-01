// The Key Story view's model: what the two diagrams draw, derived from the data in
// reference/key-story/data (bundled at build time by the view and passed in here). Pure: no DOM, no fetch.
// Every label comes from the data; every colour from theme.json; nothing is retyped.
import { NAMES, POS, mod, spell } from './cd';
import { lattice, virtualRootRatio, type Ratio } from './physics';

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
  chords: MajorChord[]; pulls: Pull[];
  families: Record<MajorNote['family'], { label: string; members: string[]; ghost?: string; ghostNote?: string }>;
  narrative: string[];
  sections: Section[];
}
export interface Section { title: string; subtitle: string }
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
  worlds: World[]; exits: Exit[];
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

// ---------------------------------------------------------------- "The Major Scale as a Story"
export interface DynastyNode { name: string; label: string; note?: string; tonic: boolean; chordRoot: boolean; role: RoleName; ratio: Ratio }
export interface ChordMember { name: string; ratio: Ratio; role: RoleName; ghost: boolean; /** under the note: its ratio, or the ghost's note */ caption: string }
export interface ChordBox { id: string; label: string; caption: string; role: RoleName; members: ChordMember[] }
export interface PullArrow { from: string; to: string; label: string; color: string; strongest: boolean;
  /** index of the chord box holding each end: a note's own place, never its ghost */
  fromBox: number; toBox: number }
export interface MajorDiagram {
  title: string; subtitle: string; sections: Section[];
  dynasty: { nodes: DynastyNode[]; step: string; flatward: { text: string; role: RoleName }; sharpward: { text: string; role: RoleName }; footnote: string };
  boxes: ChordBox[]; pulls: PullArrow[];
  legend: { role: RoleName; label: string }[]; ghostNotes: string[]; ghostRole: RoleName; strongestMeaning: string;
  narrative: string[];
}

export function majorDiagram(d: MajorData, theme: Theme): MajorDiagram {
  const by = Object.fromEntries(d.notes.map(n => [n.name, n]));
  const roleOf = (fam: string) => theme.familyToRole[fam];
  // dynasty.nodeColour: the three chord roots take their chord's colour (F = IV, C = I, G = V), the rest neutral
  const rootRole = Object.fromEntries(d.chords.map(c => [c.notes[0], roleOf(c.family)]));
  const nodes = d.dynasty.order.map(nm => ({ name: nm, label: by[nm].dynastyLabel, note: d.dynasty.nodeNotes[nm], tonic: nm === d.tonic,
    chordRoot: nm in rootRole, role: rootRole[nm] ?? 'neutral', ratio: by[nm].ratio }));
  const ti = d.dynasty.order.indexOf(d.tonic);
  // ghostColour: a ghost takes its own family's colour
  const boxes = d.chords.map(c => ({
    id: c.id, label: c.label, caption: c.caption, role: roleOf(c.family),
    members: c.notes.map(nm => ({ name: nm, ratio: by[nm].ratio, role: roleOf(by[nm].family), ghost: !!c.ghosts?.includes(nm),
      caption: c.ghostNote?.[nm] ?? fmtRatio(by[nm].ratio) })),
  }));
  const ghosts = boxes.flatMap(b => b.members.filter(m => m.ghost)), ghostRoles = new Set(ghosts.map(m => m.role));
  const home = (nm: string) => boxes.findIndex(b => b.members.some(m => m.name === nm && !m.ghost));
  return {
    title: d.title, subtitle: d.subtitle, sections: d.sections,
    dynasty: {
      nodes, step: d.dynasty.step.split(',')[0],
      // each direction in the colour of the tonic's neighbour that way: F (away) flat-ward, G (engine) sharp-ward
      flatward: { text: d.dynasty.flatwardLabel, role: nodes[ti - 1]?.role ?? 'neutral' },
      sharpward: { text: d.dynasty.sharpwardLabel, role: nodes[ti + 1]?.role ?? 'neutral' },
      footnote: d.dynasty.footnote,
    },
    boxes,
    pulls: d.pulls.filter(p => p.inDiagram).map(p => ({
      from: p.from, to: p.to, label: p.label, color: arrowColor(theme, p.arrow), strongest: p.strength === 'strongest',
      fromBox: home(p.from), toBox: home(p.to),
    })),
    legend: (Object.keys(d.families) as MajorNote['family'][]).map(f => ({ role: roleOf(f), label: d.families[f].label })),
    ghostNotes: Object.values(d.families).flatMap(f => f.ghostNote ? [f.ghostNote] : []),
    // the legend's ghost swatch: the ghosts' common family colour (both tonic), neutral if they ever differ
    ghostRole: ghostRoles.size === 1 ? [...ghostRoles][0] : 'neutral',
    strongestMeaning: theme.arrows.strongest.meaning ?? '',
    narrative: d.narrative,
  };
}

// ---------------------------------------------------------------- "A Minor — the home that leans"
export interface WorldBox { id: string; label: string; notes: string[]; caption: string; role: RoleName; row: 0 | 1; col: number }
export interface ExitArrow { from: string; to: string; label: string; caption: string; color: string; labelColor: string }
export interface MinorDiagram {
  title: string; subtitle: string; sections: Section[];
  rootless: {
    chord: string[]; absent: string; bracketLabel: string; removedLabel: string; roles: string[];
    stack: number[]; divisor: number; rootHz: number; rootName: string; caption: string;
  };
  worlds: WorldBox[]; exits: ExitArrow[]; narrative: string[];
}

export function minorDiagram(d: MinorData, theme: Theme): MinorDiagram {
  const rf = d.rootlessFmaj7, home = d.worlds.find(w => w.id === 'i')!;
  // the common fundamental of the stack, for A = 440 Hz: A × gcd/lowest = 440 / 10 = 44 Hz
  const vr = virtualRootRatio(rf.ratios), rootHz = 440 * vr;
  // Step 1 draws only the diagram's own items: no extension worlds or exits
  const worlds = d.worlds.filter(w => !w.extension);
  const exits = d.exits.filter(e => e.inDiagram);
  // layout from the exits: home in the middle of the top row, the worlds that lead into it beside it
  // (in data order: the first on the left), the worlds it opens onto in the row below
  const into = worlds.filter(w => exits.some(e => e.to === home.id && e.from === w.id));
  const outOf = worlds.filter(w => exits.some(e => e.from === home.id && e.to === w.id));
  const half = Math.ceil(into.length / 2);
  const top = [...into.slice(0, half), home, ...into.slice(half)];
  const box = (w: World, row: 0 | 1, col: number): WorldBox =>
    ({ id: w.id, label: w.label, notes: w.notes, caption: w.caption, role: w.color, row, col });
  const textOf = (key?: string) => key && key in theme.roles ? theme.roles[key as RoleName].text : theme.muted;
  return {
    title: d.title, subtitle: d.subtitle, sections: d.sections,
    rootless: {
      chord: rf.fmaj7, absent: rf.absent, bracketLabel: rf.bracketLabel, removedLabel: rf.removedLabel,
      roles: rf.fmaj7.map(n => rf.noteRoles[n]),
      stack: rf.ratios, divisor: 1 / vr, rootHz, rootName: noteName(rootHz), caption: rf.caption,
    },
    worlds: [...top.map((w, i) => box(w, 0, i)), ...outOf.map((w, i) => box(w, 1, i))],
    exits: exits.map(e => ({ from: e.from, to: e.to, label: e.label, caption: e.caption,
      color: arrowColor(theme, e.arrow), labelColor: textOf(e.arrow) })),
    // the diagram prints the first four lines; the fifth (the §4 one-liner) is not in it
    narrative: d.narrative.slice(0, 4),
  };
}
