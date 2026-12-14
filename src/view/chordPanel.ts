// The chord panel: one layout for any chord, picked on the map or typed in, read in the home key. It asks the same
// questions in the same order at every level, and a higher level only adds rows, sections and terms:
//   what it is · its job in the key · where it goes · what leads here · smoothest moves · stands in for · color it · keys
// "Where it goes" and "What leads here" are function (what the ear expects); "Smoothest moves" is voice leading
// (what the hand does cheaply). Each move is listed once, in the section of the question it answers, with its
// numerals in the home key. A row shows its move on the map and the neck; the card's Go goes there.
import { upperGroup, type ShapeEvents } from './chordShapes';
import { atLeast, readIn, saysLess, type ChordCtx, type Level, type MoveData } from './chordRead';
import { type TypedChord } from './chordText';
import { info } from './info';
import { glyph } from './notePanel';
import { previews, resolveSection, tritoneDiagram, type PanelEvents, type Preview } from './panel';
import { H, warnIcon } from './svg';
import { keysOf } from './theory';
import { borrowsLine, ofNumeral, voiceMoves, type VoiceMove } from './transitions';

export { LEVELS, type ChordCtx, type Level } from './chordRead';
/** how many rows a list shows at each level (Advanced: all) */
const CAP: Record<Level, number> = { beginner: 3, intermediate: 6, advanced: Infinity };
export interface ChordEvents extends PanelEvents { upper: ShapeEvents }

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
const voiceText = (held: string[], mv: VoiceMove[]) =>
  [...(held.length ? [`keeps ${held.join('–')}`] : []), ...(mv.length ? [mv.map(v => `${v.from} → ${v.to} (${v.frets > 0 ? '+' : '−'}${Math.abs(v.frets)})`).join(', ')] : [])].join(' · ');

function moveRow(m: MoveData, lv: Level, ev: PanelEvents) {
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
        H('small', { class: 'vl' }, voiceText(m.held, m.moves)), ...(beginner || !m.tritone ? [] : [tritoneDiagram(m.tritone)]))));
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
  const here = { name: c.name, root: c.root, quality: ctx.triad?.kind ?? '' };
  const ev: PanelEvents = { ...events, preview: p => events.preview(p && { ...p, here }), ...(events.go ? { go: (p: Preview) => events.go!({ ...p, here }) } : {}) };
  const beginner = lv === 'beginner', adv = atLeast(lv, 'advanced'), mid = atLeast(lv, 'intermediate');
  const less = saysLess(c), rd = readIn(c, ctx, lv);
  const more = beginner ? 'Intermediate' : 'Advanced';

  // ---- 1. what it is (notes the app cannot name: the notes and their intervals, at every level, and nothing more)
  box.append(H('div', { class: 'phead' }, H('h2', {}, c.name, H('span', { class: 'sub' }, c.type ? c.type.name : less ? 'notes' : 'chord'))),
    H('div', { class: 'typed' }, glyph(c.shape), H('div', {},
      H('p', { class: 'pnotes' }, ...c.notes.flatMap((n, i) => [...(i ? [' · '] : []), H('b', {}, n), ...(beginner && !less ? [] : [` ${c.formula[i]}`])]),
        ...(c.bass ? [` · bass ${c.bass}`] : [])),
      ...(c.type ? [H('p', { class: 'about' }, c.type.use)] : []))));
  const j = rd.job;
  if (!j) return;

  // ---- 2. its job in the key
  const job = H('div', { class: 'cjob' });
  if (j.inside) {
    job.append(H('p', { class: 'pkey' }, j.isHome ? 'Home chord' : !j.num ? `In ${ctx.keyName}` : beginner ? `In ${ctx.keyName}: ${plainDegree(j.num)}` : `${j.num} in ${ctx.keyName}`,
      ...(beginner && j.num ? [H('span', { class: 'nums' }, `(${j.num})`)] : []),
      ...(j.fn && !beginner ? [' · ', H('span', { class: 'fn' }, j.fn), info('function')] : [])));
    if (beginner) job.append(H('p', { class: 'plain' }, j.isHome ? 'Where the music rests.' : j.core === 'v' || j.core === 'VII' ? 'Leans toward home, without the strong pull of V.' : PLAIN_FN[j.fn] ?? ''));
    if (j.note && mid) job.append(H('p', { class: 'plain' }, j.note));
    if (j.role) job.append(H('p', { class: 'prole' }, H('b', {}, 'Key role: '), `${j.role.role} (${j.role.line})`));
  } else {
    job.append(H('p', { class: 'pkey' }, H('span', { class: 'warn' }, warnIcon(), `Outside ${ctx.keyName}`),
      ...(!j.num ? [] : beginner ? [H('span', { class: 'nums' }, `(${j.num})`)] : [` · ${j.num}`])));
    // a role only where one holds; where none does, nothing is said about it (absence is not a claim)
    if (beginner) job.append(H('p', { class: 'plain' }, j.why.length ? `${j.why[0].head}: ${borrowsLine(ctx.key, c.notes)}.` : 'It uses notes from outside the key.'));
    else if (j.why.length) job.append(H('ul', { class: 'outside' }, ...j.why.map(w => H('li', {}, H('b', {}, w.head), `: ${ofNumeral(w.why, adv)}`))));
  }
  if (mid && ctx.row && !ctx.row.home) job.append(H('p', { class: 'pdist' }, `From ${ctx.homeName}: `,
    H('b', {}, `VL ${ctx.row.vl}`), info('vl'), ' · ', H('b', {}, `TD ${ctx.row.td12.toFixed(2)}`), info('td')));
  box.append(job);

  // ---- 3. where it goes
  if (rd.goes.length) box.append(section('Where it goes', 'function',
    H('p', { class: 'about' }, beginner ? `The chords ${c.name} likes to move to, the most natural first.` : 'What the ear expects next, the strongest and commonest first.'),
    list(rd.goes.map(g => moveRow(g, lv, ev)), lv, more)));

  // ---- 4. what leads here
  if (rd.leads.length) box.append(section('What leads here', 'into',
    H('p', { class: 'about' }, beginner ? `Chords that lead nicely into ${c.name}.` : `Ranked for ${ctx.keyName}: the strongest and commonest first.`),
    list(rd.leads.map(l => moveRow(l, lv, ev)), lv, more)));

  // ---- 5. smoothest moves: P, R, L for a triad on the map; any chord's half-step moves
  if (rd.smooth.length || rd.steps.length) box.append(section('Smoothest moves', ctx.triad ? 'moves' : 'halfSteps',
    H('p', { class: 'about' }, beginner ? 'Keep most fingers where they are and move one note.' : 'Voice leading: one note moves, the rest stay. Smooth for the hand, whatever the key.'),
    H('div', { class: 'mrows' }, ...rd.smooth.map(m => moveRow(m, lv, ev)), ...rd.steps.slice(0, CAP[lv]).map(m => moveRow(m, lv, ev))),
    ...(rd.rare.length ? [H('p', { class: 'shead', title: 'Correct, but players seldom reach for these as a change' }, 'Rarely used'),
      H('div', { class: 'mrows rare' }, ...rd.rare.map(m => moveRow(m, lv, ev)))] : [])));

  // ---- 5b. chromatic moves
  if (rd.chroma.length) box.append(section('Chromatic moves', 'chromatic',
    H('p', { class: 'about' }, 'Color shifts by one or no shared note: the sound of film scores.'),
    H('div', { class: 'mrows' }, ...rd.chroma.map(m => moveRow(m, lv, ev)))));

  // ---- 6. stands in for
  if (rd.subs.length) box.append(section('Stands in for', 'function',
    H('p', { class: 'about' }, 'Chords that can do the same job: swap one in for variety.'),
    H('div', { class: 'mrows' }, ...rd.subs.map(s => moveRow(s, lv, ev)))));

  // ---- 7. color it: the same root as other chord types
  const chips = rd.colors.map(v => {
    const b = H('button', { type: 'button', class: 'mchip', title: `${v.type?.name ?? v.name}: ${v.type?.use ?? ''} Click to show it on the map and the neck` }, v.name);
    const s = v.type?.sym, q = s === '' || s === 'm' || s === '7' || s === 'm7' || s === '°' || s === '°7' ? s : null;
    const vm = voiceMoves(c.notes, v.notes);
    return previews(b, { name: v.name, root: v.root, quality: q ?? '', ...(q === null ? { shape: v.shape } : {}), dir: 'out', ...vm }, ev);
  });
  if (chips.length) box.append(section('Color it', 'tensions',
    H('p', { class: 'about' }, `The same root, other colors: add a 6th, a 7th, a 9th, or suspend the 3rd.`), H('div', { class: 'mchips' }, ...chips)));

  // ---- 8. keys with this chord (a plain triad)
  if (mid && ctx.triad) {
    const k = keysOf(ctx.triad), fmt = (xs: { key: string; numeral: string }[], q: string) =>
      xs.map((x, i) => [...(i ? [' · '] : []), H('b', {}, `${x.key} ${q}`), ` (${x.numeral})`]).flat();
    box.append(section('Keys with this chord', 'keys', H('p', { class: 'keys' }, ...fmt(k.major, 'major')), H('p', { class: 'keys' }, ...fmt(k.minor, 'minor'))));
  }

  // ---- Advanced: the chord scale and upper triads; the chord read from its own root
  if (adv) {
    box.append(upperGroup(c, ctx.key, ctx.keyName, events.upper));
    const own = resolveSection(c, ev);
    if (own) box.append(H('details', { class: 'own' }, H('summary', {}, `${c.name} on its own, in any key`), own));
  }
}
