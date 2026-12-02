// ⓘ: a term's quick look-up. A popup with its one-line summary and a fact drawn from what is on screen (the home key
// or the chord selected), and a link to its full article in the knowledge base (kb.ts, src/kb/<term>.md).
import { NAMES, type Row } from '../core/cd';
import { blues, cycle, dominantOf, keysOf, pcOf, spellUp, triadName, type Triad } from './theory';
import { article, open as openKB, setFacts } from './kb';
import { H, S } from './svg';
import { interpretation, movesIn, movesOut, movesToAnyKey } from './transitions';

export interface InfoContext {
  home: [number, '' | 'm'];
  homeName: string;          // "C" or "Am"
  keyName: string;           // "C major"
  rows: Row[];               // the home's whole neighborhood (all 24 triads and the key's diminished chord)
  sel: Triad | null;         // the chord selected on the map
  selRow: Row | null;
}
/** each term's article is in the knowledge base (src/kb/<key>.md); here only its fact: a sentence about what is on
 *  screen, the home key or the chord selected */
interface Entry { fact(c: InfoContext): string }

const triads = (c: InfoContext) => c.rows.filter(r => r.kind !== '°' && !r.home);
const list = (xs: string[]) => xs.length < 3 ? xs.join(' and ') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1];

const none = { fact: () => '' };
export const INFO: Record<string, Entry> = {
  intervals: none, modes: none, boxes: none, voicings: none, closeTriads: none, upperTriads: none,
  vl: {
    fact: c => {
      const ts = triads(c), smooth = ts.filter(r => r.vl <= 2).sort((a, b) => a.vl - b.vl);
      const outside = smooth.filter(r => r.order > 0), far = ts.filter(r => r.order === 0).sort((a, b) => b.vl - a.vl)[0];
      return `From ${c.homeName}, ${smooth.length} chords are within 2 frets: ${list(smooth.map(r => r.chord))}.`
        + (outside.length && far ? ` Some are outside the key (${list(outside.slice(0, 3).map(r => r.chord))}), while ${far.chord} (${far.key}), inside it, is ${far.vl} frets away. Close for the hand is not the same as close in the key.` : '');
    },
  },
  td: {
    fact: c => {
      const ts = triads(c), near = [...ts].sort((a, b) => a.td12 - b.td12)[0];
      const twist = ts.filter(r => r.vl <= 2).sort((a, b) => b.td12 - a.td12)[0];
      return `The chord nearest ${c.homeName} by ear is ${near.chord}${near.key ? ` (${near.key})` : ''}, TD ${near.td12.toFixed(2)}.`
        + (twist ? ` ${c.homeName} → ${twist.chord} moves only ${twist.vl} fret${twist.vl === 1 ? '' : 's'}, yet its TD is ${twist.td12.toFixed(2)}: easy for the hand, far for the ear.` : '');
    },
  },
  scale: {
    fact: c => {
      const [r, k] = c.home, tonic = k ? NAMES[(r + 3) % 12] : NAMES[r];
      const up = spellUp(tonic, 4, 7), sharp = spellUp(tonic, 3, 6);
      const lt = spellUp(tonic, 6, 11), four = spellUp(tonic, 3, 5), v = spellUp(tonic, 4, 7), h = NAMES[r];
      const tt = !k ? `The tritone here is ${lt}–${four}; put ${v} under it and you get ${v}7, the engine of ${v}7 → ${tonic}. `
        : `${c.keyName} (natural minor) has its relative major’s tritone, ${lt}–${four}, in ii°; for a real pull home, minor keys raise the 7th: ${spellUp(h, 4, 7)}7 → ${c.homeName}. `;
      return tt + `Slide the outline one step right and you are in ${up} major${k ? ` (relative of ${NAMES[(r + 7) % 12]} minor)` : ''}: only one note changes, ${spellUp(tonic, 3, 5)} becomes ${sharp}. Neighboring keys on the circle of fifths are neighbors on the map.`;
    },
  },
  circle: {
    fact: c => {
      const [r, k] = c.home, tonic = k ? NAMES[(r + 3) % 12] : NAMES[r];
      const arc = [spellUp(tonic, 3, 5), tonic, spellUp(tonic, 4, 7), spellUp(tonic, 1, 2), spellUp(tonic, 5, 9), spellUp(tonic, 2, 4), spellUp(tonic, 6, 11)];
      return `${c.keyName} is the arc ${arc.join(' ')}: a fifth below the tonic to five above. One step clockwise, ${spellUp(tonic, 4, 7)} major, keeps six of them and sharpens ${arc[0]}.`;
    },
  },
  color: {
    fact: c => {
      const ts = triads(c), near = ts.filter(r => r.td12 < 5.5), out = near.filter(r => r.order > 0);
      return `${near.length} of the 23 other triads are near ${c.homeName} (TD < 5.5)${out.length ? `, and ${out.length} of those are outside the key: ${list(out.map(r => r.chord))}. These are the easiest outside chords to borrow.` : '.'}`;
    },
  },
  moves: {
    fact: c => {
      const t = c.sel;
      if (!t) return 'Alternate L and R from C and you walk the line of fifths: C, Em, G, Bm, D… Alternate P and L and after six chords you are home again: C, Cm, A♭, A♭m, E, Em (the hexatonic cycle, a favorite of film composers).';
      const hex = cycle(pcOf(t.names[0]), t.kind, ['P', 'L']);
      return `Alternate P and L from ${triadName(t)} and after six chords you are back where you started: ${hex.join(' → ')} → ${hex[0]}. This hexatonic cycle is a favorite of film composers.`;
    },
  },
  v7: {
    fact: c => {
      const t = c.sel;
      if (!t) return 'Any major or minor chord can be approached from its own V7.';
      const d = dominantOf(t), rn = c.selRow?.key;
      return rn && rn !== 'I' && rn !== 'i'
        ? `${triadName(t)} is ${rn} in ${c.keyName}, so ${d.v7} → ${triadName(t)} borrows a dominant from outside the key. Musicians call ${d.v7} a secondary dominant, written V7/${rn}.`
        : `${d.v7} → ${triadName(t)} works from anywhere: whatever came before, ${d.v7} announces that ${triadName(t)} is coming.`;
    },
  },
  toAny: {
    fact: c => {
      const t = c.sel;
      if (!t) return 'Click a chord to see the moves that lead to it in any key.';
      const any = movesToAnyKey(t);
      return `${any[0].chord} and ${any[1].chord} lead to ${triadName(t)} in every key, and ${any.slice(2).map(a => a.chord).join(', ')} lead back by one flip. Below them, the home key decides which of these matter most, and adds its own.`;
    },
  },
  readings: {
    fact: c => {
      const t = c.sel;
      if (!t) return 'Click a chord to see which of its moves the key gives a meaning to.';
      const key = { tonic: NAMES[c.home[0]], kind: c.home[1] }, os = movesOut(key, t), n = os.filter(o => interpretation(o)).length;
      return `${n} of ${triadName(t)}’s three moves ${n === 1 ? 'reads' : 'read'} differently in ${c.keyName}.`;
    },
  },
  into: {
    fact: c => {
      const t = c.sel;
      if (!t) return 'Click a chord to see what leads into it in this key.';
      const key = { tonic: NAMES[c.home[0]], kind: c.home[1] }, ins = movesIn(key, t);
      return ins.length ? `In ${c.keyName}, the first move that pulls toward ${triadName(t)} is ${ins[0].chord} (${ins[0].numeral}): ${ins[0].term.toLowerCase()}.` : '';
    },
  },
  sub: {
    fact: c => {
      const t = c.sel;
      if (!t) return 'ii–V–I in C is Dm7 → G7 → C. With the substitute it becomes Dm7 → D♭7 → C, and the bass walks down D, D♭, C.';
      const d = dominantOf(t), two = spellUp(t.names[0], 1, 2);
      return `ii–V–I into ${triadName(t)}: ${two}${t.kind ? 'ø7' : 'm7'} → ${d.v7} → ${triadName(t)}. With the substitute: ${two}${t.kind ? 'ø7' : 'm7'} → ${d.sub} → ${triadName(t)}, and the bass walks down by half steps, ${two}, ${d.subNotes[0]}, ${t.names[0]}.`;
    },
  },
  keys: {
    fact: c => {
      const t = c.sel;
      if (!t) return '';
      const k = keysOf(t).major;
      return `${triadName(t)} links ${k[0].key} major and ${k[1].key} major. They differ by one note, so moving through ${triadName(t)} from one to the other sounds smooth rather than sudden.`;
    },
  },
  function: {
    fact: c => {
      const ts = c.rows.filter(r => r.order === 0 && r.kind !== '°');
      return `In ${c.keyName}: ${ts.map(r => `${r.chord} (${r.key})`).join(', ')}.`;
    },
  },
  bluesScale: {
    fact: c => `The "minor" notes of the blues are not foreign to its major-sounding chords: in ${c.homeName.replace('m', '')} blues the ♭3 and ♭7 are the 7th harmonics of the IV and the I.`,
  },
  twelveBar: {
    fact: () => 'On a guitar in A or E, all three roots are open bass strings, one reason the blues so often sits in those keys.',
  },
  fit: {
    fact: () => 'Take C in a blues in A: over A7 it grinds against the chord’s C♯ (the "♯9" sound), over D7 it is a chord tone, over E7 it pulls. Same note, three meanings.',
  },
  bends: {
    fact: () => 'The ♭3 curl over the I chord is the signature sound of the blues: it lives in the half step between the minor and the major pentatonic.',
  },
  blue3: {
    fact: c => {
      const b = blues(c.homeName.replace('m', ''));
      return `In ${c.homeName.replace('m', '')} it lives between ${b.note('♭3').name} and ${b.note('3').name}: curl ${b.note('♭3').name} over ${b.chords[0].name}, and leave it alone over ${b.chords[1].name}, where ${b.note('♭3').name} is the chord’s own ♭7.`;
    },
  },
  harmonic7: {
    fact: () => 'Bend the 6th (F♯ over A7) up about two thirds of a fret, 69¢, and the beating against the chord stops: that is the Blues Bend, landing on the true 7/4.',
  },
  keyFundamentals: {
    fact: c => {
      const t = NAMES[c.home[1] ? (c.home[0] + 3) % 12 : c.home[0]];
      return `In ${t} major: ${spellUp(t, 3, 5)} → ${t} → ${spellUp(t, 4, 7)}. Two of the three are the IV and V of every 12-bar blues in ${t}.`;
    },
  },
  keyTriads: {
    fact: c => {
      const t = NAMES[c.home[1] ? (c.home[0] + 3) % 12 : c.home[0]];
      return `${spellUp(t, 3, 5)} ${spellUp(t, 5, 9)} ${t}, ${t} ${spellUp(t, 2, 4)} ${spellUp(t, 4, 7)} and ${spellUp(t, 4, 7)} ${spellUp(t, 6, 11)} ${spellUp(t, 1, 2)}: every note of ${t} major, each once (only ${t} and ${spellUp(t, 4, 7)} twice).`;
    },
  },
  keyScale: {
    fact: () => 'The two whole-tone sizes differ by the syntonic comma, 81/80 (22¢): the reason no fixed tuning gets every chord of a key pure.',
  },
  keyChords: {
    fact: c => {
      const t = NAMES[c.home[1] ? (c.home[0] + 3) % 12 : c.home[0]];
      return `In ${t} major, ii is ${spellUp(t, 1, 2)}m: on the map its ${spellUp(t, 1, 2)} is up and to the left of ${spellUp(t, 3, 5)}, not the ${spellUp(t, 1, 2)} to the right of ${spellUp(t, 4, 7)}.`;
    },
  },
  keyNeck: {
    fact: () => '',
  },
  keyRelative: {
    fact: c => c.home[1] ? `${c.keyName} uses the notes of ${NAMES[(c.home[0] + 3) % 12]} major.` : `${c.keyName}’s relative minor is ${spellUp(NAMES[c.home[0]], 5, 9)} minor.`,
  },
  fundamentals: {
    fact: c => {
      const r = c.homeName.replace('m', ''), [I, IV, V] = blues(r).chords;
      return ['A', 'E'].includes(r) ? `In ${r} all three roots, ${IV.root} ${I.root} ${V.root}, are open bass strings on a guitar: one reason the blues so often sits in A and E.`
        : `In ${r} the three roots are ${IV.root} ← ${I.root} → ${V.root}. In A or E all three would be open bass strings, one reason the blues so often sits there.`;
    },
  },
  majorPentatonic: {
    fact: () => 'Between the two pentatonics lie the blues’ gap bends: ♭3 → 3, the blue third, and 6 → ♭7.',
  },
  chordText: {
    fact: () => '',
  },
  chordScale: {
    fact: () => '',
  },
  avoidNote: {
    fact: () => '',
  },
  pentatonic: {
    fact: c => {
      const r = c.homeName.replace('m', '');
      return `Drop the ${r} minor key’s tritone and the pentatonic is what is left: five notes with no half step and no tritone between any two of them.`;
    },
  },
};

// ---------------------------------------------------------------- the ⓘ button and its popup
let ctx: () => InfoContext;
export const setInfoContext = (f: () => InfoContext) => { ctx = f; };

const pop = H('div', { class: 'info-pop', role: 'dialog', hidden: '' });
document.body.append(pop);
let anchor: HTMLElement | null = null;
const close = () => { pop.hidden = true; anchor?.setAttribute('aria-expanded', 'false'); anchor = null; };
export const infoOpen = () => !pop.hidden;
export const closeInfo = close;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { e.stopImmediatePropagation(); close(); } }, true);
document.addEventListener('pointerdown', e => { if (!pop.hidden && !pop.contains(e.target as Node) && e.target !== anchor && !anchor?.contains(e.target as Node)) close(); });
window.addEventListener('resize', close);

function icon() {
  const s = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' });
  s.append(S('circle', { cx: 8, cy: 8, r: 6.6, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5 }),
    S('circle', { cx: 8, cy: 4.9, r: 1.05, fill: 'currentColor' }),
    S('path', { d: 'M8 7.2v4.6', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round' }));
  return s;
}
function closeIcon() {
  const s = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' });
  s.append(S('path', { d: 'M4 4l8 8M12 4l-8 8', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  return s;
}

/** an ⓘ button for a term: its summary on hover, the popup on click */
export function info(key: keyof typeof INFO) {
  const a = article(key);
  if (!a) throw new Error(`no knowledge-base article for ${key}`);
  const b = H('button', { type: 'button', class: 'info', 'aria-label': `About: ${a.title}`, 'aria-expanded': 'false', title: a.summary });
  b.append(icon());
  b.addEventListener('click', ev => {
    ev.stopPropagation(); ev.preventDefault();
    if (anchor === b) { close(); return; }
    show(key, b);
  });
  return b;
}

/** a term's fact about what is on screen now ('' when it has none, or no context yet) */
const factOf = (key: string) => { try { return (ctx as unknown) && INFO[key] ? INFO[key].fact(ctx()) : ''; } catch { return ''; } };
setFacts(factOf);

function show(key: string, b: HTMLElement) {
  const a = article(key)!, fact = factOf(key);
  const x = H('button', { type: 'button', class: 'info-close', 'aria-label': 'Close' });
  x.append(closeIcon());
  x.addEventListener('click', close);
  const more = H('button', { type: 'button', class: 'info-more' }, 'More in the knowledge base', arrow());
  more.addEventListener('click', () => { close(); openKB(key); });
  pop.replaceChildren(
    H('div', { class: 'info-head' }, H('h3', {}, a.title), x),
    H('p', { class: 'info-lead' }, a.summary),
    ...(fact ? [H('div', { class: 'info-fact' }, H('b', {}, 'Here: '), fact)] : []),
    more);
  pop.hidden = false;
  anchor?.setAttribute('aria-expanded', 'false');
  anchor = b; b.setAttribute('aria-expanded', 'true');
  // below the icon, kept inside the window
  const r = b.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
  let left = r.left + r.width / 2 - w / 2 + scrollX, top = r.bottom + 8 + scrollY;
  left = Math.max(scrollX + 8, Math.min(left, scrollX + innerWidth - w - 8));
  if (r.bottom + 8 + h > innerHeight && r.top - 8 - h > 0) top = r.top - 8 - h + scrollY;
  pop.style.left = `${left}px`; pop.style.top = `${top}px`;
}
function arrow() {
  const s = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' });
  s.append(S('path', { d: 'M3 8h9M8.5 4.5 12 8l-3.5 3.5', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
}
