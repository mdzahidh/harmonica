// Help cards: a help mark that opens a card of articles and a tip, one thing worth trying with its article in
// the knowledge base. A new tip each visit, and another every 45 seconds while the card is not in use. The map
// has one (floating by its top-left corner) and the neck has one (in its bar): each about itself only.
import { ARTICLES, bookIcon, open as openKB, term } from './kb';
import { H, S } from './svg';

/** a tip: one sentence, the article that says more, the view it belongs to, and its kind: how to use the app
 *  ('app'), or a fact about music or its players ('lore'). The cards show one at a time, the kinds in turn */
interface Tip { text: string; kb: string; view: 'key' | 'blues'; kind: 'app' | 'lore' }
type Pool = Omit<Tip, 'view' | 'kind'>[];
const pool = (view: Tip['view'], kind: Tip['kind'], ts: Pool): Tip[] => ts.map(t => ({ ...t, view, kind }));

// each tip lives in one card and one view only: nothing is said twice
const MAP_TIPS: Tip[] = [
  ...pool('key', 'app', [
    { text: 'Click a chord on the map to see its role in the key: at rest, moving away, or pulling home.', kb: 'function' },
    { text: 'Click a chord, then a P, R or L badge on one of its edges, to step to the neighbor across that edge.', kb: 'moves' },
    { text: 'Type a chord, like G7 or Fmaj7, into the Chord box: the map marks its notes and its triangle.', kb: 'chordText' },
    { text: 'Turn on VL: every chord shows how many frets the hand moves to reach it from home.', kb: 'vl' },
    { text: 'Turn on TD: every chord shows how far it sounds from home.', kb: 'td' },
    { text: 'Color by TD or VL to paint every chord by its distance from home: dark blue is close, yellow is far.', kb: 'color' },
    { text: 'Scale boundary rings the key’s six chords; the red band inside is the key’s tritone.', kb: 'scale' },
    { text: 'Circle of 5ths folds the map into the familiar circle: the key’s chords gather together at the top.', kb: 'circle' },
    { text: 'A faded chord or note is a repeat: click it, and an arrow shows the same frets on the map. The map wraps round like a ring, as the neck repeats every 12 frets.', kb: 'readingMap' },
    { text: 'Scroll to move the map; ⌘ or Ctrl + scroll, or a pinch, zooms where you point. + and − zoom toward the chord you picked.', kb: 'readingMap' },
  ]),
  ...pool('key', 'lore', [
    { text: 'Leonhard Euler drew the first version of this map in 1739: notes laid out by fifths one way and major thirds the other.', kb: 'readingMap' },
    { text: 'P, R and L go back to the 19th-century theorist Hugo Riemann; theorists revived them in the 1980s and 90s as “neo-Riemannian” theory.', kb: 'moves' },
    { text: 'Radiohead’s “Creep” runs G → B → C → Cm. The last step, C → Cm, is a single P move: one note drops a half step.', kb: 'moves' },
    { text: 'Film scores love C major → E major: two steps on the map, one note kept, and a sound of wonder.', kb: 'moves' },
    { text: 'Twelve pure fifths overshoot seven octaves by about a quarter of a half step (23.5¢), so the map never closes on itself.', kb: 'comma' },
    { text: 'A fretted major third is about 14¢ wider than the pure one; barbershop singers and string quartets tune it lower by ear.', kb: 'tuning' },
    { text: 'Close on the map means close to the ear: C and G share many harmonics and blend; C and F♯, far apart here, clash.', kb: 'td' },
  ]),
  ...pool('blues', 'app', [
    { text: 'Click a bar of the 12-bar blues to see how the lead notes change meaning under its chord.', kb: 'twelveBar' },
    { text: 'Lead over the chord badges every pentatonic note: green fits the chord, an orange X rubs.', kb: 'fit' },
    { text: 'Turn on both pentatonics to see where the minor and the major one overlap, and where they part.', kb: 'majorPentatonic' },
    { text: 'Pick the blues’ root above the map: the whole map moves to that key.', kb: 'bluesBasics' },
  ]),
  ...pool('blues', 'lore', [
    { text: 'The blues’ ♭7 lies near the 7th harmonic, about 31¢ flatter than its fret: one reason singers place it low.', kb: 'harmonic7' },
    { text: 'The “quick change”: many blues go to IV in bar 2 and back to I in bar 3, before the usual four bars of I.', kb: 'twelveBar' },
    { text: 'The “Hendrix chord”, E7♯9, holds both G♯ (the 3rd) and G (the ♯9): the blue third’s two sides at once.', kb: 'blue3' },
    { text: 'Over the IV chord, four of the five pentatonic notes fit: the most relaxed stretch of the twelve bars.', kb: 'fit' },
  ]),
];
const NECK_TIPS: Tip[] = [
  ...pool('key', 'app', [
    { text: 'Every number on the neck counts from the 1 of what is shown, filled red; a red star marks the key’s home.', kb: 'keyNeck' },
    { text: 'Drag the neck’s top edge to make it taller or shorter; double-click it for the height it needs.', kb: 'keyNeck' },
    { text: 'Click a box’s name over the neck to see the key, and the chord, under the hand there. All boxes shows the whole neck.', kb: 'boxes' },
    { text: 'Triads 6–4 puts the chord on the three thickest strings, where players look first; then try 5–3, 4–2 and 3–1.', kb: 'closeTriads' },
    { text: 'Where a box holds more than one shape of the chord, the numbers beside Chord Shape switch between them.', kb: 'voicings' },
    { text: 'Fingers shows how players finger the shape: 1 is the index, 4 the little finger; a bar is the index across strings.', kb: 'voicings' },
    { text: 'The chord’s scale, named under the neck, is a button when it is one of the key’s modes: it shows that mode.', kb: 'chordScale' },
    { text: 'Pick another mode beside the neck: the same seven notes, counted from a new home. The key’s own wears a red ring.', kb: 'modes' },
  ]),
  ...pool('key', 'lore', [
    { text: 'The strings are tuned a 4th apart, except G to B, a major 3rd: that is why every shape bends out of line on the B string.', kb: 'boxes' },
    { text: 'Every movable chord shape on the guitar is one of five open chords, C A G E D, slid up the neck.', kb: 'boxes' },
    { text: 'Santana’s “Oye Como Va” vamps Am7 to D9: A Dorian, the minor mode with a major 6th.', kb: 'modes' },
    { text: '“Scarborough Fair” is a classic Dorian tune: minor, but with a raised 6th that keeps it from sounding sad.', kb: 'modes' },
    { text: 'The Simpsons theme is famously Lydian: its ♯4 gives the bright, slightly odd lift.', kb: 'modes' },
    { text: '“Sweet Home Alabama” circles D, C and G: D Mixolydian, the major mode with a ♭7.', kb: 'modes' },
    { text: 'Soul and funk rhythm players comp with small triads on the top strings: they cut through a band where a full barre chord would muddy it.', kb: 'closeTriads' },
    { text: 'In an inversion the 3rd or the 5th is the lowest note: the same chord, lighter on its feet.', kb: 'inversion' },
  ]),
  ...pool('blues', 'app', [
    { text: 'Pick a scale beside the neck: minor pentatonic, blues scale or major pentatonic. The dim backdrop holds all of them at once.', kb: 'pentatonic' },
    { text: 'Pick a chord of the twelve bars, and the neck shows its shape in the box.', kb: 'voicings' },
  ]),
  ...pool('blues', 'lore', [
    { text: 'B.B. King said he could never play slide, so he shook his finger on the string to sound like one: his famous vibrato.', kb: 'bends' },
    { text: 'Albert King played a right-handed guitar flipped over, left-handed, so he bent strings by pulling them down, and bent them farther than almost anyone.', kb: 'bends' },
    { text: 'Stevie Ray Vaughan and Jimi Hendrix often tuned down a half step, to E♭: heavier strings, easier bends, a darker tone.', kb: 'bluesGreats' },
    { text: 'B.B. King named his guitars Lucille, after the woman two men fought over the night he ran back into a burning dance hall to save his guitar.', kb: 'bluesGreats' },
    { text: 'The first box of the minor pentatonic is likely the most played shape in rock and blues: the blues scale adds just one note to it, the ♭5.', kb: 'bluesScale' },
  ]),
];
const EVERY = 45_000;

/** what a help card holds: its name, its articles (in order, for one view each), its tips */
interface Spec { name: string; label: string; store: string; links: [string, string, Tip['view'], Lv?][]; tips: Tip[] }
// ---- the learner's level: Beginner sees the first articles and only how-to tips, without the distances
type Lv = 'beginner' | 'intermediate' | 'advanced';
const RANK: Record<Lv, number> = { beginner: 0, intermediate: 1, advanced: 2 };
let level: Lv = 'intermediate';
const guides: (() => void)[] = [];
/** set the level for every help card (the links and tips each shows) */
export function setGuideLevel(lv: Lv) { level = lv; guides.forEach(f => f()); }
/** articles a Beginner's tips should not lead to yet */
const LATER = new Set(['vl', 'td', 'color', 'comma', 'tuning']);
const tipFits = (t: Tip) => level !== 'beginner' || (t.kind === 'app' && !LATER.has(t.kb));
const MAP: Spec = {
  name: 'The map', label: 'Help with the map', store: 'harmonica-tip',
  links: [['readingMap', 'How to read this map', 'key'], ['harmonicsChords', 'Harmonics and chords: the fundamentals', 'key'],
    ['moves', 'The smoothest moves: P, R, L', 'key'], ['kingdoms', 'The major and minor kingdoms', 'key'],
    ['vl', 'Voice-leading distance (VL)', 'key', 'intermediate'], ['td', 'Tonal distance (TD)', 'key', 'intermediate'],
    ['bluesBasics', 'Blues fundamentals: how it is built', 'blues'], ['bends', 'Bends, curls and slides', 'blues'],
    ['bluesLeads', 'Playing leads over the chords', 'blues', 'intermediate'], ['bluesMoves', 'Moves between the blues’ chords', 'blues', 'intermediate'],
    ['bluesGreats', 'How the greats play', 'blues']],
  tips: MAP_TIPS,
};
const NECK: Spec = {
  name: 'On the neck', label: 'Help with the neck', store: 'harmonica-tip-neck',
  links: [['scaleBuilt', 'How a scale is built', 'key'], ['boxes', 'The five boxes (CAGED)', 'key'], ['closeTriads', 'Triads on the neck', 'key', 'intermediate'],
    ['modes', 'Modes and chord scales', 'key', 'intermediate'],
    ['pentatonic', 'The minor pentatonic', 'blues'], ['bluesScale', 'The blues scale', 'blues', 'intermediate'], ['majorPentatonic', 'The major pentatonic', 'blues', 'intermediate'],
    ['blue3', 'The blue third', 'blues']],
  tips: NECK_TIPS,
};
export const mapHelp = () => help(MAP);
export const neckHelp = () => help(NECK, true);

const helpIcon = () => {
  const s = S('svg', { viewBox: '0 0 20 20', width: 20, height: 20, 'aria-hidden': 'true' });
  s.append(S('circle', { cx: 10, cy: 10, r: 8.2, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8 }),
    S('path', { d: 'M7.6 7.7a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.7v.4', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }),
    S('circle', { cx: 10, cy: 14.6, r: 1.1, fill: 'currentColor' }));
  return s;
};
const nextIcon = () => {
  const s = S('svg', { viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': 'true' });
  s.append(S('path', { d: 'M3 8 H12 M8.5 4.5 L12 8 L8.5 11.5', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
};

export interface Guide { el: HTMLElement; setMode(blues: boolean): void }

/** a help mark that opens a card (closed at first; a click outside or Esc closes it). inBar: a smaller mark set in
 *  a panel (the neck), its card opening up where there is no room below */
function help(spec: Spec, inBar = false): Guide {
  const TIPS = spec.tips, TIP_STORE = spec.store;
  let blues = false, open = false;
  // the head: a help mark (a ? in a ring, in the text's color); open, the card drops over the legend
  const head = H('button', { type: 'button', class: 'gd-head', 'aria-expanded': String(open), 'aria-label': spec.label, title: `${spec.label}: articles, and a tip` }, helpIcon());
  // an article still to be written says so, beside its link
  const linkEls = spec.links.map(([id, t, v, min]) => [ARTICLES.get(id)?.draft
    ? H('span', { class: 'gd-draft' }, term(id, t), H('span', { class: 'gd-soon', title: 'Still being written: a short note and links for now' }, 'soon')) : term(id, t), v, min ?? 'beginner'] as const);
  const links = H('div', { class: 'gd-links' }, ...linkEls.map(([b]) => b));
  const text = H('p', { class: 'gd-text' });
  const more = H('button', { type: 'button', class: 'gd-more' }, 'More');
  const next = H('button', { type: 'button', class: 'gd-next', title: 'Another tip', 'aria-label': 'Another tip' }, nextIcon());
  const label = H('span', { class: 'gd-label' });
  const tip = H('div', { class: 'gd-tip', 'aria-live': 'polite' }, H('div', { class: 'gd-tip-head' }, label, next), text, more);
  // a click outside folds it, as a menu would
  const fold = () => { open = false; sync(); };
  document.addEventListener('pointerdown', e => { if (open && !el.contains(e.target as Node)) fold(); });
  head.addEventListener('pointerdown', e => e.stopPropagation());     // in a bar: the bar's own click (fold) is not this
  document.addEventListener('keydown', e => { if (open && e.key === 'Escape') { fold(); head.focus(); } });
  addEventListener('resize', () => { if (open) fold(); });
  const body = H('div', { class: 'gd-body', role: 'dialog', 'aria-label': spec.label }, H('p', { class: 'gd-title' }, bookIcon(16), spec.name), links, tip);
  const el = H('div', { class: 'guide' + (inBar ? ' in-bar' : '') }, head, body);

  // the tips for this view: the two kinds in turn (how to use the app, then a fact), each kind in its order,
  // starting from a random one that is not last visit's first
  const pool = () => TIPS.map((t, i) => [t, i] as const).filter(([t]) => t.view === (blues ? 'blues' : 'key') && tipFits(t));
  let at = -1;
  const show = (i: number) => {
    at = i; const t = TIPS[i];
    text.textContent = t.text;
    label.textContent = t.kind === 'app' ? 'Tip' : 'Did you know?';
    label.classList.toggle('lore', t.kind === 'lore');
    more.title = `Read more in the knowledge base`;
    try { localStorage.setItem(TIP_STORE, String(i)); } catch { /* private mode */ }
  };
  const lastOf: Record<Tip['kind'], number> = { app: -1, lore: -1 };
  const step = () => {
    const p = pool(), cur = TIPS[at]?.kind ?? 'lore', other = cur === 'app' ? 'lore' : 'app';
    const kind = p.some(([t]) => t.kind === other) ? other : p.some(([t]) => t.kind === cur) ? cur : p[0][0].kind, list = p.filter(([t]) => t.kind === kind);
    const k = list.findIndex(([, i]) => i === lastOf[kind]);
    const i = list[(k + 1) % list.length][1];
    lastOf[kind] = i; show(i);
  };
  more.addEventListener('click', () => openKB(TIPS[at].kb));
  next.addEventListener('click', step);
  {
    const p = pool(), last = Number(localStorage.getItem(TIP_STORE));
    const choices = p.filter(([, i]) => i !== last);
    const i = choices[Math.floor(Math.random() * choices.length)][1];
    lastOf[TIPS[i].kind] = i; show(i);
  }
  // another every so often, but never under the reader's pointer or focus, nor while the tab is hidden
  let busy = false;
  el.addEventListener('pointerenter', () => { busy = true; });
  el.addEventListener('pointerleave', () => { busy = false; });
  setInterval(() => {
    if (busy || el.contains(document.activeElement) || document.hidden) return;
    text.classList.add('fade');
    setTimeout(() => { step(); text.classList.remove('fade'); }, 200);
  }, EVERY);

  const sync = () => {
    body.hidden = !open; head.setAttribute('aria-expanded', String(open));
    // the card floats over the page, so nothing clips or covers it (the neck's scrolling, the dock over the map): under
    // the mark, or over it where there is more room above; it scrolls if even that is too short
    if (open) {
      Object.assign(body.style, { position: '', top: '', bottom: '', left: '', maxHeight: '' });
      const r = head.getBoundingClientRect(), h = body.offsetHeight, below = innerHeight - r.bottom - 18, above = r.top - 18;
      const up = h > below && above > below;
      Object.assign(body.style, { position: 'fixed', left: `${Math.round(Math.min(r.left, innerWidth - body.offsetWidth - 12))}px`,
        top: up ? 'auto' : `${Math.round(r.bottom + 6)}px`, bottom: up ? `${Math.round(innerHeight - r.top + 6)}px` : 'auto',
        maxHeight: `${Math.round(up ? above : below)}px` });
    }
    el.classList.toggle('folded', !open);
  };
  head.addEventListener('click', e => { e.stopPropagation(); open = !open; sync(); });
  sync();
  // the links and the tip for this view and level
  const refresh = () => {
    for (const [l, v, min] of linkEls) l.hidden = (!!v && v !== (blues ? 'blues' : 'key')) || RANK[min] > RANK[level];
    if (TIPS[at] && !pool().some(([, i]) => i === at)) step();
  };
  guides.push(refresh);
  return {
    el,
    setMode(b) { blues = b; refresh(); },
  };
}
