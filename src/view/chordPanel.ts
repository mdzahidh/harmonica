// The chord panel: one layout for any chord, picked on the map or typed in, read in the home key. It asks the same
// questions in the same order at every level, and a higher level only adds rows, sections and terms:
//   what it is · its job in the key · where it goes · what leads here · smoothest moves · stands in for · color it · keys
// "Where it goes" and "What leads here" are function (what the ear expects); "Smoothest moves" is voice leading
// (what the hand does cheaply). Each move is listed once, in the section of the question it answers, with its
// numerals in the home key. A row shows its move on the map and the neck; the card's Go goes there.
import { mod, type Row } from '../core/cd';
import { upperGroup, type ShapeEvents } from './chordShapes';
import { readChord, type TypedChord } from './chordText';
import { halfSteps, type HalfStep } from './halfSteps';
import { info } from './info';
import { glyph } from './notePanel';
import { previews, resolveSection, tritoneDiagram, type PanelEvents, type Preview } from './panel';
import { asMotion, chromaticMoves, holdsInKey, resolutions } from './resolutions';
import { H, warnIcon } from './svg';
import { functionOf, keysOf, pcOf, spellUp, triadName, type Triad } from './theory';
import { borrowsLine, chordNotes, numeralFor, ofNumeral, inKey, interpretation, movesIn, movesOut, numeralOf, outsideReadings, roleIn, voiceMoves,
  type Key, type Quality, type Reading, type VoiceMove } from './transitions';

export type Level = 'beginner' | 'intermediate' | 'advanced';
export const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];
const atLeast = (lv: Level, min: Level) => LEVELS.indexOf(lv) >= LEVELS.indexOf(min);
/** how many rows a list shows at each level (Advanced: all) */
const CAP: Record<Level, number> = { beginner: 3, intermediate: 6, advanced: Infinity };

export interface ChordCtx {
  key: Key; keyName: string; homeName: string;
  /** the triangle picked on the map (a plain triad), with its row of the key's neighbourhood */
  triad: Triad | null; row: Row | null;
}
export interface ChordEvents extends PanelEvents { upper: ShapeEvents }

// ---------------------------------------------------------------- the chord read in the key
const QUALITIES: Quality[] = ['', 'm', '7', 'm7', '°', '°7'];
const has = (c: TypedChord, d: string) => c.formula.includes(d);
/** the triad at the chord's core: minor if it has a ♭3, diminished with a ♭5 too, else major */
const coreQ = (c: TypedChord): Quality => (has(c, '♭3') ? (has(c, '♭5') ? '°' : 'm') : '');
/** the chord as one of the moves' qualities: its own, or its family's (a 9th or 13th is a dominant 7th) */
function familyQ(c: TypedChord): Quality {
  const s = c.type?.sym;
  if (s !== undefined && (QUALITIES as string[]).includes(s)) return s as Quality;
  if (has(c, '3') && has(c, '♭7')) return '7';
  if (has(c, '♭3') && has(c, '5') && has(c, '♭7')) return 'm7';
  return coreQ(c);
}
/** a triad as the move tables take it (names and kind; no place on the lattice) */
const bareTriad = (root: string, q: Quality) => ({ names: chordNotes(root, q), kind: q }) as unknown as Triad;
const chordOf = (name: string) => { const r = readChord(name); return r.ok ? r.chord : null; };
const same = (a: { root: string }, qa: Quality, b: { root: string }, qb: Quality) => pcOf(a.root) === pcOf(b.root) && qa === qb;

/** the key's own chords, by [letter steps, half steps, quality] from the tonic (a minor key's V too) */
const KEY_CHORDS: Record<'' | 'm', [number, number, Quality][]> = {
  '': [[0, 0, ''], [1, 2, 'm'], [2, 4, 'm'], [3, 5, ''], [4, 7, ''], [5, 9, 'm'], [6, 11, '°']],
  m: [[0, 0, 'm'], [1, 2, '°'], [2, 3, ''], [3, 5, 'm'], [4, 7, 'm'], [4, 7, ''], [5, 8, ''], [6, 10, '']],
};
/** where each chord of the key goes, the commonest first: one ranking per source chord, after the standard tables
 *  of harmonic progression (Piston, Kostka–Payne), with the pop and rock moves (V–vi–IV, VI–VII–i) folded in */
const GOES: Record<'' | 'm', Record<string, string[]>> = {
  '': { I: ['IV', 'V', 'vi', 'ii', 'iii'], ii: ['V', 'vii°', 'IV', 'vi'], iii: ['vi', 'IV', 'ii'], IV: ['V', 'I', 'ii', 'vi'],
    V: ['I', 'vi', 'IV'], vi: ['ii', 'IV', 'V', 'iii'], 'vii°': ['I', 'iii'] },
  m: { i: ['iv', 'V', 'VI', 'VII', 'III', 'ii°', 'v'], 'ii°': ['V', 'i'], III: ['VI', 'iv', 'VII'], iv: ['V', 'i', 'VII', 'ii°'],
    V: ['i', 'VI'], v: ['VI', 'i', 'iv'], VI: ['VII', 'V', 'iv', 'ii°', 'III'], VII: ['III', 'i', 'VI'] },
};
const keyChords = (key: Key) => KEY_CHORDS[key.kind].map(([s, f, q]) => ({ root: spellUp(key.tonic, s, f), q }));

// ---------------------------------------------------------------- plain words for Beginner
const ORD = ['1', '2', '3', '4', '5', '6', '7'];
/** "the 4 chord", "the ♭6 chord": the numeral's degree as a number */
function plainDegree(num: string) {
  const m = num.match(/^([♭♯]*)(VII|VI|V|IV|III|II|I|vii|vi|v|iv|iii|ii|i)/);
  if (!m) return num;
  const deg = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].indexOf(m[2].toUpperCase());
  // "the 7 chord" would read as a 7th chord: the 7th degree is named in words
  return deg === 6 ? `the chord on the ${m[1]}7th degree` : `the ${m[1]}${ORD[deg]} chord`;
}
const PLAIN_FN: Record<string, string> = {
  tonic: 'Restful: home, or a stand-in for it.', subdominant: 'Moves away from home.',
  dominant: 'The tension chord: it pulls you home.',
};
/** a move's standard name in a beginner's words: [the term, said when it lands on home, said when it lands elsewhere];
 *  each pattern anchored to its exact term, and "home" said only of the key's home chord */
const PLAIN_TERM: [RegExp, string, string][] = [
  [/^Authentic cadence/, 'Home: the strongest ending', 'A strong pull: the tension resolves'],
  [/^Deceptive resolution/, 'Surprise: it steps up instead', 'Surprise: it steps up instead'],
  [/^Deceptive/, 'Surprise: sounds like home, but isn’t', 'Surprise: sounds like home, but isn’t'],
  [/^(Plagal|Minor plagal) cadence/, 'The “amen” ending: a soft way home', 'The “amen” move: a soft landing'],
  [/^Plagal motion/, 'The “amen” move: a soft landing', 'The “amen” move: a soft landing'],
  [/^Secondary dominant/, 'Its own pull chord', 'Its own pull chord'],
  [/^Tritone substitute/, 'A jazz pull from a half step above', 'A jazz pull from a half step above'],
  [/^The ii–V|^Predominant to dominant|^Minor ii–V/, 'The run-up to the tension chord', 'The run-up to the tension chord'],
  [/^Descending fifth|^Down a 5th/, 'Falls a 5th: a strong, natural step', 'Falls a 5th: a strong, natural step'],
  [/^Departure/, 'Leaving home', 'Leaving home'],
  [/^Relative (major|minor)$/, 'Its relative: most notes shared, other mood', 'Its relative: most notes shared, other mood'],
  [/^Relative step/, 'A close neighbor: two notes shared', 'A close neighbor: two notes shared'],
  [/^Suspension|^Sus dominant/, 'A held note settles', 'A held note settles'],
  [/^Leading-tone (chord|triad|seventh|diminished|7th)/, 'Steps up into home', 'Steps up into the next chord'],
  [/^Leading-tone exchange/, 'Swap one note: a close neighbor', 'Swap one note: a close neighbor'],
  [/^Parallel (major|minor)/, 'Same root, other mood', 'Same root, other mood'],
  [/^Backdoor|^Mixolydian cadence|^Subtonic cadence/, 'The rock way home: from a step below', 'Up a whole step, rock style'],
  [/^Aeolian rise/, 'Up a whole step, rock style', 'Up a whole step, rock style'],
  [/^To the dominant/, 'Straight to the tension chord', 'Straight to the tension chord'],
  [/^Up a 5th/, 'Rises a 5th: a soft, light step', 'Rises a 5th: a soft, light step'],
  [/^Up a 4th/, 'Up a 4th, onto home', 'Up a 4th: a step away'],
  [/^(Up|Down) a (whole|half) step/, 'One step along', 'One step along'], [/^Tonic substitute/, 'Almost home', 'Almost home'],
  [/^Line cliché/, 'One voice walks inside the chord', 'One voice walks inside the chord'],
  [/^Pachelbel step/, 'A step from Pachelbel’s Canon', 'A step from Pachelbel’s Canon'],
  [/^Within the predominant/, 'Same job, one more step before the tension chord', 'Same job, one more step before the tension chord'],
  [/^Rock cadence/, 'Down to IV, the rock way (V–IV–I)', 'Down to IV, the rock way (V–IV–I)'],
  [/^Natural-minor v/, 'Back home, gently', 'Back home, gently'],
  [/^Step up/, 'One step up', 'One step up'],
];
const plainTerm = (t: string, home = false) => { const p = PLAIN_TERM.find(([re]) => re.test(t)); return p ? p[home ? 1 : 2] : t; };

// ---------------------------------------------------------------- one move: a row
interface MoveRow {
  dir: 'in' | 'out';
  /** the chord at the other end */
  other: { name: string; root: string; notes: string[]; q: Quality | null; shape: TypedChord['shape'] };
  badge?: string; nums?: string; term: string; why?: string; story?: string;
  held: string[]; moves: VoiceMove[]; home?: boolean; extra?: Node[];
  /** a move into the chord shown: it lands on home when that chord is the key's home */
  landsHome?: boolean;
}
const otherOf = (c: TypedChord) => {
  const s = c.type?.sym;
  return { name: c.name, root: c.root, notes: c.notes, shape: c.shape, q: s !== undefined && (QUALITIES as string[]).includes(s) ? s as Quality : null };
};
const voiceText = (held: string[], mv: VoiceMove[]) =>
  [...(held.length ? [`keeps ${held.join('–')}`] : []), ...(mv.length ? [mv.map(v => `${v.from} → ${v.to} (${v.frets > 0 ? '+' : '−'}${Math.abs(v.frets)})`).join(', ')] : [])].join(' · ');

function moveRow(m: MoveRow, lv: Level, ev: PanelEvents) {
  const beginner = lv === 'beginner', of = (t: string) => ofNumeral(t, lv === 'advanced');
  const b = H('button', { type: 'button', class: 'mrow' },
    ...(m.badge ? [H('span', { class: 'mbadge' }, m.badge)] : []),
    H('span', { class: 'mtxt' },
      H('span', { class: 'mhead' }, H('b', {}, m.other.name), ...(m.nums ? [H('span', { class: 'nums' }, of(m.nums))] : []),
        H('span', { class: 'term' }, beginner ? plainTerm(m.term, m.landsHome ?? m.home) : of(m.term)),
        ...(m.home ? [H('span', { class: 'tag home', title: 'It lands on the key’s home chord' }, 'home')] : [])),
      ...(!beginner && m.why ? [H('span', { class: 'about' }, m.why)] : []),
      // shown when the row is picked: the notes' line, the voices, any diagram
      H('span', { class: 'more' }, ...(!beginner && m.story ? [H('q', { class: 'story' }, m.story)] : []),
        H('small', { class: 'vl' }, voiceText(m.held, m.moves)), ...(beginner ? [] : m.extra ?? []))));
  b.title = ev.go ? 'Click to show this move on the map and the neck; double-click to go there' : 'Click to show this move on the map and the neck';
  // one of the six move shapes by its quality; any other chord by its own tones on the lattice
  const q = m.other.q;
  const p: Preview = { name: m.other.name, root: m.other.root, quality: q ?? '', ...(q === null ? { shape: m.other.shape } : {}),
    dir: m.dir, held: m.held, moves: m.moves };
  return previews(b, p, ev);
}
const section = (title: string, kb: string | null, ...body: (Node | null)[]) =>
  H('section', { class: 'psec csec' }, H('h3', {}, title, ...(kb ? [info(kb)] : [])), ...body.filter((x): x is Node => !!x));
const list = (rows: HTMLElement[], lv: Level, more?: string) => {
  const cap = CAP[lv], box = H('div', { class: 'mrows' }, ...rows.slice(0, cap));
  if (rows.length > cap && more !== undefined) box.append(H('p', { class: 'mmore' }, `${rows.length - cap} more in ${more}`));
  return box;
};

// ---------------------------------------------------------------- the panel
export function renderChordPanel(box: HTMLElement, c: TypedChord, ctx: ChordCtx, lv: Level, events: ChordEvents) {
  box.replaceChildren();
  const { key } = ctx, here = { name: c.name, root: c.root, quality: (ctx.triad?.kind ?? '') as Quality };
  const ev: PanelEvents = { ...events, preview: p => events.preview(p && { ...p, here }), ...(events.go ? { go: (p: Preview) => events.go!({ ...p, here }) } : {}) };
  const fq = familyQ(c), cq = coreQ(c), num = numeralFor(key, c), core = numeralOf(key, c.root, cq);
  const tonic = { root: key.tonic }, isHome = same(c, fq, tonic, key.kind) && !c.bass;
  const inside = inKey(key, c.notes), fn = inside ? functionOf(core) : '';
  const beginner = lv === 'beginner', adv = atLeast(lv, 'advanced'), mid = atLeast(lv, 'intermediate');

  // ---- 1. what it is
  box.append(H('div', { class: 'phead' }, H('h2', {}, c.name, H('span', { class: 'sub' }, c.type ? c.type.name : 'chord'))),
    H('div', { class: 'typed' }, glyph(c.shape), H('div', {},
      H('p', { class: 'pnotes' }, ...c.notes.flatMap((n, i) => [...(i ? [' · '] : []), H('b', {}, n), ...(beginner ? [] : [` ${c.formula[i]}`])]),
        ...(c.bass ? [` · bass ${c.bass}`] : [])),
      ...(c.type ? [H('p', { class: 'about' }, c.type.use)] : []))));

  // ---- 2. its job in the key
  const why: Reading[] = !inside || (ctx.row && !ctx.row.home && !ctx.row.key)
    ? outsideReadings(key, ctx.triad ?? bareTriad(c.root, cq), !!ctx.row?.group.includes('near'), ctx.row?.td12 ?? 99, ctx.homeName) : [];
  const job = H('div', { class: 'cjob' });
  if (inside) {
    job.append(H('p', { class: 'pkey' }, isHome ? 'Home chord' : beginner ? `In ${ctx.keyName}: ${plainDegree(num)}` : `${num} in ${ctx.keyName}`,
      ...(beginner ? [H('span', { class: 'nums' }, isHome ? `(${num})` : `(${num})`)] : []),
      ...(fn && !beginner ? [' · ', H('span', { class: 'fn' }, fn), info('function')] : [])));
    if (beginner) job.append(H('p', { class: 'plain' }, isHome ? 'Where the music rests.' : core === 'v' || core === 'VII' ? 'Leans toward home, without the strong pull of V.' : PLAIN_FN[fn] ?? ''));
    const r = mid ? roleIn(key, core) : undefined;
    if (r?.role && r.line && !isHome) job.append(H('p', { class: 'prole' }, H('b', {}, 'Key role: '), `${r.role} (${r.line})`));
  } else {
    job.append(H('p', { class: 'pkey' }, H('span', { class: 'warn' }, warnIcon(), `Outside ${ctx.keyName}`),
      ...(beginner ? [H('span', { class: 'nums' }, `(${num})`)] : [` · ${num}`])));
    if (beginner) job.append(H('p', { class: 'plain' }, why.length ? `${why[0].head}: ${borrowsLine(key, c.notes)}.` : 'It uses notes from outside the key.'));
    else if (why.length) job.append(H('ul', { class: 'outside' }, ...why.map(w => H('li', {}, H('b', {}, w.head), `: ${ofNumeral(w.why, lv === 'advanced')}`))));
    else job.append(H('p', { class: 'plain' }, `No standard role in ${ctx.keyName}: the moves below get here, but nothing in the key leads here naturally.`));
  }
  if (mid && ctx.row && !ctx.row.home) job.append(H('p', { class: 'pdist' }, `From ${ctx.homeName}: `,
    H('b', {}, `VL ${ctx.row.vl}`), info('vl'), ' · ', H('b', {}, `TD ${ctx.row.td12.toFixed(2)}`), info('td')));
  box.append(job);

  // ---- 3. where it goes: the key's own moves out of it (the move tables read backward), then the chord's
  // resolutions, the one onto home first
  const goes: (MoveRow & { rank: number })[] = [];
  for (const y of keyChords(key)) {
    const yt = bareTriad(y.root, y.q);
    for (const i of movesIn(key, yt)) if (same(i, i.quality, c, fq)) {
      const yc = chordOf(y.root + y.q);
      if (!yc || goes.some(g => g.other.name === yc.name)) continue;
      const to = numeralOf(key, y.root, y.q), at = GOES[key.kind][core]?.indexOf(to) ?? -1;
      goes.push({ dir: 'out', other: otherOf(yc), nums: `${num} → ${to}`, term: i.term, why: i.why, story: i.story,
        ...voiceMoves(c.notes, yc.notes), home: same(y, y.q, tonic, key.kind), rank: at >= 0 ? at : 20 + i.rank });
    }
  }
  // (the tritone sub's own resolution, down a half step to a chord outside the key, is for Advanced)
  for (const r of resolutions(c)) {
    // (G7 read as ♭II7 of F♯ is not where G7 goes in C: only a substitute that lands in the key, D♭7 → C)
    if (r.term === 'Tritone substitute' && (!adv || !inKey(key, r.chord.notes))) continue;
    // a cadence that leaves the key (D♭ → G♭ read in C) only at Advanced; onto the tonic's root (V7 → i) at every level
    const leaves = !inKey(key, r.chord.notes) && pcOf(r.chord.root) !== pcOf(key.tonic);
    if (!adv && leaves) continue;
    if (beginner && !inKey(key, r.chord.notes)) continue;      // G7 → Cm in C: the parallel minor is not for Beginner
    if (goes.some(g => pcOf(g.other.root) === pcOf(r.chord.root) && g.other.name.slice(g.other.root.length) === r.chord.name.slice(r.chord.root.length))) continue;
    // its name where the numerals hold in the key (G7 → C in C: V7 → I); else what holds in any key (C → G in
    // A minor is III → VII: up a 5th, no plagal cadence)
    const holds = holdsInKey(r, key.tonic, key.kind === 'm');
    // a move out of the key is worth a row when it lands in the parallel key (C → Fm, E → A in A minor) or its
    // cadence holds; one named only by its root motion (C → D♭: up a half step) is not where the chord goes
    if (leaves && !holds && !inKey({ tonic: key.tonic, kind: key.kind ? '' : 'm' }, r.chord.notes)) continue;
    const to = numeralFor(key, r.chord), named = holds
      ? { term: key.kind === 'm' ? r.term.replace(' to ♭VI', '') : r.term, about: r.about } : asMotion(c, r);
    const at = GOES[key.kind][core]?.indexOf(to.replace(/7$/, '')) ?? -1;
    goes.push({ dir: 'out', other: otherOf(r.chord), nums: `${num} → ${to}`, term: named.term, why: named.about,
      ...voiceMoves(c.notes, r.chord.notes), home: same(r.chord, familyQ(r.chord), tonic, key.kind), rank: (at >= 0 && inKey(key, r.chord.notes) ? at : 50 + goes.length) + (leaves ? 100 : 0) });
  }
  // the two classical predominants with an altered note, where the chord is one: the Neapolitan (♭II) and the
  // German sixth (sounds as the dominant 7th on ♭6), both to V (Advanced)
  const V = chordOf(spellUp(key.tonic, 4, 7)), sharp4 = spellUp(key.tonic, 3, 6);
  if (adv && V && num === '♭II') goes.push({ dir: 'out', other: otherOf(V), nums: `${num} → V`, term: 'Neapolitan to dominant',
    why: `A predominant a half step above home, usually in first inversion: its ♭2 (${c.root}) falls to the leading tone (${V.notes[1]}) and its ♭6 to 5 (${V.root}). Dark and dramatic, mostly in minor keys.`,
    ...voiceMoves(c.notes, V.notes), rank: 40 });
  if (adv && V && c.type?.sym === '7' && (num === '♭VI7' || num === 'VI7')) {
    // the same sound as the tritone sub of V7/V, which the resolutions list already: one row, both names
    const k = goes.findIndex(g => g.other.name === V.name);
    if (k >= 0) goes.splice(k, 1);
    goes.push({ dir: 'out', other: otherOf(V), nums: `Ger+6 → V`, term: 'German augmented 6th (= subV7/V)',
      why: `Heard as ${c.name}, but its ${c.notes[3]} is spelled ${sharp4}: the augmented 6th ${c.root}–${sharp4} spreads outward by half steps onto the octave ${V.root}, the dominant. Classical harmony’s strongest approach to V; jazz hears the same chord as the tritone substitute of V7/V.`,
      ...voiceMoves(c.notes, V.notes), rank: 40 });
  }
  goes.sort((a, b) => a.rank - b.rank);
  if (goes.length) box.append(section('Where it goes', 'function',
    H('p', { class: 'about' }, beginner ? `The chords ${c.name} likes to move to, the most natural first.` : 'What the ear expects next, the strongest and commonest first.'),
    list(goes.map(g => moveRow(g, lv, ev)), lv, lv === 'beginner' ? 'Intermediate' : 'Advanced')));

  // ---- 4. what leads here: the key's ranked moves into its core triad, to this chord's own notes
  // the dominant 7th's tritone, for its row's diagram: its 3rd rises to the root, its 7th falls to the 3rd
  const v7 = chordNotes(spellUp(c.root, 4, 7), '7'), tt = { lt: v7[1], sev: v7[3], root: c.root, third: chordNotes(c.root, cq)[1], to3rd: cq === 'm' ? 3 : 4 };
  const leads = movesIn(key, bareTriad(c.root, cq)).filter(i => !same(i, i.quality, c, fq)).map(i => {
    const vm = voiceMoves(chordNotes(i.root, i.quality), c.notes), oc = chordOf(i.chord);
    const dom = i.quality === '7' && pcOf(i.root) === mod(pcOf(c.root) + 7, 12);
    return oc ? [{ dir: 'in' as const, other: otherOf(oc), nums: `${i.numeral} → ${num}`, term: i.term, why: i.why, story: i.story, ...vm, landsHome: isHome,
      extra: dom && tt && cq !== '°' ? [tritoneDiagram(tt)] : [] }] : [];
  }).flat();
  if (leads.length) box.append(section('What leads here', 'into',
    H('p', { class: 'about' }, beginner ? `Chords that lead nicely into ${c.name}.` : `Ranked for ${ctx.keyName}: the strongest and commonest first.`),
    list(leads.map(l => moveRow(l, lv, ev)), lv, lv === 'beginner' ? 'Intermediate' : 'Advanced')));

  // ---- 5. smoothest moves: P, R, L for a triad on the map; any chord's half-step moves
  const smooth: HTMLElement[] = [];
  const shown = new Set<string>();
  if (ctx.triad) for (const o of movesOut(key, ctx.triad)) {
    const tg = o.move.target, oc = chordOf(triadName(tg));
    if (!oc) continue;
    shown.add(oc.name);
    const r = interpretation(o);
    smooth.push(moveRow({ dir: 'out', other: otherOf(oc), badge: o.move.key, nums: mid ? `${o.from} → ${o.to}` : undefined,
      term: o.move.name, why: mid ? o.about : undefined, story: r?.fwd, ...voiceMoves(c.notes, oc.notes) }, lv, ev));
  }
  const steps = halfSteps(c).filter(m => !shown.has(m.chord.name));
  const known = steps.filter(m => m.use), rare = steps.filter(m => !m.use);
  const stepRows = (ms: HalfStep[]) => ms.map(m => moveRow({ dir: 'out', other: otherOf(m.chord), badge: m.dir > 0 ? '↑' : '↓',
    nums: mid ? `${m.from} → ${m.to}` : undefined, term: m.use ? m.use.name + (m.use.as ? ` (${m.use.as})` : '') : m.kind,
    why: m.use?.about, held: c.notes.filter(n => pcOf(n) !== pcOf(m.from)), moves: [{ from: m.from, to: m.to, frets: m.dir }] }, lv, ev));
  // a triad's P and L are its half-step moves already: its other ones from Intermediate; any other chord's at every level
  const knownRows = ctx.triad && beginner ? [] : stepRows(known);
  if (smooth.length || knownRows.length) box.append(section('Smoothest moves', ctx.triad ? 'moves' : 'halfSteps',
    H('p', { class: 'about' }, beginner ? 'Keep most fingers where they are and move one note.' : 'Voice leading: one note moves, the rest stay. Smooth for the hand, whatever the key.'),
    H('div', { class: 'mrows' }, ...smooth, ...knownRows.slice(0, ctx.triad ? CAP[lv] : CAP[lv])),
    ...(adv && rare.length ? [H('p', { class: 'shead', title: 'Correct, but players seldom reach for these as a change' }, 'Rarely used'),
      H('div', { class: 'mrows rare' }, ...stepRows(rare))] : [])));

  // ---- 5b. chromatic moves: a triad's mediants (Intermediate), its slide and hexatonic pole (Advanced)
  const chroma = mid ? chromaticMoves(c).filter(m => m.level === 'intermediate' || adv) : [];
  if (chroma.length) box.append(section('Chromatic moves', 'chromatic',
    H('p', { class: 'about' }, 'Color shifts by one or no shared note: the sound of film scores.'),
    H('div', { class: 'mrows' }, ...chroma.map(m => moveRow({ dir: 'out', other: otherOf(m.chord), nums: numeralFor(key, m.chord),
      term: m.term, why: m.about + (inKey(key, m.chord.notes) ? '' : ' It leaves the key behind.'), ...voiceMoves(c.notes, m.chord.notes) }, lv, ev)))));

  // ---- 6. stands in for: the key's chords with the same job and two notes in common; a dominant's tritone sub
  if (mid && inside && fn) {
    const subs: MoveRow[] = [];
    for (const y of keyChords(key)) {
      const yn = chordNotes(y.root, y.q), yc = chordOf(y.root + y.q);
      if (!yc || same(y, y.q, c, cq)) continue;
      const shared = yn.filter(n => c.notes.some(m => pcOf(m) === pcOf(n))).length;
      const yf = functionOf(numeralOf(key, y.root, y.q));
      if (shared >= 2 && yf === fn) subs.push({ dir: 'out', other: otherOf(yc), nums: numeralOf(key, y.root, y.q),
        term: `Also ${fn}, ${shared} notes shared`, ...voiceMoves(c.notes, yc.notes) });
    }
    if (adv && fq === '7') {
      const sc = chordOf(spellUp(c.root, 4, 6) + '7');
      if (sc) subs.push({ dir: 'out', other: otherOf(sc), nums: numeralFor(key, sc), term: 'Tritone substitute',
        why: `The same tritone (${c.notes[1]}–${c.notes[3]}) over a root a tritone away: it resolves to the same chord.`,
        ...voiceMoves(c.notes, sc.notes) });
    }
    if (subs.length) box.append(section('Stands in for', 'function',
      H('p', { class: 'about' }, 'Chords that can do the same job: swap one in for variety.'),
      H('div', { class: 'mrows' }, ...subs.map(s => moveRow(s, lv, ev)))));
  }

  // ---- 7. color it: the same root as other chord types
  if (mid) {
    const fam = has(c, '♭3') ? (has(c, '♭5') ? [] : ['m', 'm6', 'm7', 'm9', 'mMaj7']) : has(c, '♭7') && has(c, '3') ? ['7', '9', '13', '7♭9', '7sus4']
      : has(c, '3') ? ['', '6', 'add9', 'maj7', 'maj9', '7', 'sus4', 'sus2'] : [];
    const chips = fam.map(s => chordOf(c.root + s)).filter((x): x is TypedChord => !!x && x.name !== c.name).map(v => {
      const b = H('button', { type: 'button', class: 'mchip', title: `${v.type?.name ?? v.name}: ${v.type?.use ?? ''} Click to show it on the map and the neck` }, v.name);
      const o = otherOf(v), vm = voiceMoves(c.notes, v.notes);
      return previews(b, { name: v.name, root: v.root, quality: o.q ?? '', ...(o.q === null ? { shape: v.shape } : {}), dir: 'out', ...vm }, ev);
    });
    if (chips.length) box.append(section('Color it', 'tensions',
      H('p', { class: 'about' }, `The same root, other colors: add a 6th, a 7th, a 9th, or suspend the 3rd.`), H('div', { class: 'mchips' }, ...chips)));
  }

  // ---- 8. keys with this chord (a plain triad)
  if (mid && ctx.triad) {
    const k = keysOf(ctx.triad), fmt = (xs: { key: string; numeral: string }[], q: string) =>
      xs.map((x, i) => [...(i ? [' · '] : []), H('b', {}, `${x.key} ${q}`), ` (${x.numeral})`]).flat();
    box.append(section('Keys with this chord', 'keys', H('p', { class: 'keys' }, ...fmt(k.major, 'major')), H('p', { class: 'keys' }, ...fmt(k.minor, 'minor'))));
  }

  // ---- Advanced: the chord scale and upper triads; the chord read from its own root
  if (adv) {
    box.append(upperGroup(c, key, ctx.keyName, events.upper));
    const own = resolveSection(c, ev);
    if (own) box.append(H('details', { class: 'own' }, H('summary', {}, `${c.name} on its own, in any key`), own));
  }
}
