// The map's help: a help mark that floats by the map's top-left corner and opens a card. All of it is about the
// map: the articles that read it, and a tip, one thing worth trying on the map with its article in the
// knowledge base. A new tip each visit, and another every 45 seconds while the card is not in use. (The neck
// has its own articles: CAGED, chords, modes.)
import { bookIcon, open as openKB, term } from './kb';
import { H, S } from './svg';

/** a tip: what to try on the map, the article that says more, and the view it belongs to (both if none) */
interface Tip { text: string; kb: string; view?: 'key' | 'blues' }
const TIPS: Tip[] = [
  { text: 'Fifths go right, major 3rds up the slant: walk right from C and you meet C G D A E, the circle of fifths in a line.', kb: 'readingMap' },
  { text: 'Every edge is drawn at its true tonal distance: close on the page means close to the ear.', kb: 'readingMap' },
  { text: 'Two triangles that share an edge share two notes: the smoothest change there is. P, R and L name the three.', kb: 'moves' },
  { text: 'A note drawn twice sits a comma apart, two tunings of one note. On a guitar both are the same fret.', kb: 'comma' },
  { text: 'Scroll to move the map; ⌘ or Ctrl + scroll, or a pinch, zooms where you point. + and − zoom toward the chord you picked.', kb: 'readingMap' },
  { text: 'Click a chord on the map to see its role in the key: at rest, moving away, or pulling home.', kb: 'function', view: 'key' },
  { text: 'Type a chord, like G7 or Fmaj7, into the Chord box: the map marks its notes and its triangle.', kb: 'chordText', view: 'key' },
  { text: 'Turn on VL: every chord shows how many frets the hand moves to reach it from home.', kb: 'vl', view: 'key' },
  { text: 'Turn on TD: every chord shows how far it sounds from home. Close under the fingers is not always close to the ear.', kb: 'td', view: 'key' },
  { text: 'Color by TD or VL to paint every chord by its distance from home: dark blue is close, yellow is far.', kb: 'color', view: 'key' },
  { text: 'Scale boundary rings the key’s six chords; the red band inside is the key’s tritone.', kb: 'readingMap', view: 'key' },
  { text: 'Circle of 5ths folds the map into the familiar circle: the key’s chords gather together at the top.', kb: 'circle', view: 'key' },
  { text: 'Click a bar of the 12-bar blues to see how the lead notes change meaning under its chord.', kb: 'twelveBar', view: 'blues' },
  { text: 'A green badge is a lead note that is one of the chord root’s own harmonics; an orange X rubs.', kb: 'fit', view: 'blues' },
];
const TIP_STORE = 'harmonica-tip', EVERY = 45_000;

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

/** a help mark that opens a card (closed at first; a click outside or Esc closes it) */
export function guide(): Guide {
  let blues = false, open = false;
  // the head: a help mark (a ? in a ring, in the text's color); open, the card drops over the legend
  const head = H('button', { type: 'button', class: 'gd-head', 'aria-expanded': String(open), 'aria-label': 'Help with the map', title: 'How to read the map, and a tip' }, helpIcon());
  // the map's articles: how to read it, its colors and distances, its moves; in the blues, the 12 bars on it
  const keyLinks = [term('color', 'Its colors'), term('vl', 'Voice-leading distance (VL)'), term('td', 'Tonal distance (TD)'), term('moves', 'The smoothest moves: P, R, L'), term('circle', 'The circle of 5ths')];
  const bluesLinks = [term('twelveBar', 'The 12-bar blues'), term('fit', 'Which lead notes fit')];
  const links = H('div', { class: 'gd-links' }, term('readingMap', 'How to read the map'), ...keyLinks, ...bluesLinks);
  const text = H('p', { class: 'gd-text' });
  const more = H('button', { type: 'button', class: 'gd-more' }, 'More');
  const next = H('button', { type: 'button', class: 'gd-next', title: 'Another tip', 'aria-label': 'Another tip' }, nextIcon());
  const tip = H('div', { class: 'gd-tip', 'aria-live': 'polite' }, H('div', { class: 'gd-tip-head' }, H('span', { class: 'gd-label' }, 'Tip'), next), text, more);
  // a click outside folds it, as a menu would
  const fold = () => { open = false; sync(); };
  document.addEventListener('pointerdown', e => { if (open && !el.contains(e.target as Node)) fold(); });
  document.addEventListener('keydown', e => { if (open && e.key === 'Escape') { fold(); head.focus(); } });
  const body = H('div', { class: 'gd-body', role: 'dialog', 'aria-label': 'Help with the map' }, H('p', { class: 'gd-title' }, bookIcon(16), 'The map'), links, tip);
  const el = H('div', { class: 'guide' }, head, body);

  // the tips for this view, a different one from last visit's first
  const pool = () => TIPS.map((t, i) => [t, i] as const).filter(([t]) => !t.view || t.view === (blues ? 'blues' : 'key'));
  let at = -1;
  const show = (i: number) => {
    at = i; const t = TIPS[i];
    text.textContent = t.text;
    more.title = `Read more in the knowledge base`;
    try { localStorage.setItem(TIP_STORE, String(i)); } catch { /* private mode */ }
  };
  const step = () => {
    const p = pool(), k = p.findIndex(([, i]) => i === at);
    show(p[(k + 1) % p.length][1]);
  };
  more.addEventListener('click', () => openKB(TIPS[at].kb));
  next.addEventListener('click', step);
  {
    const p = pool(), last = Number(localStorage.getItem(TIP_STORE));
    const choices = p.filter(([, i]) => i !== last);
    show(choices[Math.floor(Math.random() * choices.length)][1]);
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
    el.classList.toggle('folded', !open);
  };
  head.addEventListener('click', () => { open = !open; sync(); });
  sync();
  return {
    el,
    setMode(b) {
      blues = b;
      for (const l of keyLinks) l.hidden = b;
      for (const l of bluesLinks) l.hidden = !b;
      if (TIPS[at]?.view && TIPS[at].view !== (b ? 'blues' : 'key')) step();
    },
  };
}
