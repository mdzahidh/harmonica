// Harmonica: the key's neighborhood map. The map, the numbers and the color code are the book's
// (src/core, locked); everything here is the shell around them. The map starts bare: each mark the
// book draws on top of the lattice is a layer you show or hide, and the legend lists only what is shown.
import { NAMES, degreeOf, fret, mod, name, names, tri, type Pt, type Row } from '../core/cd';
import { DEFAULT_ENCODING, cmapAt, levelText, levelsShown, type Encoding } from '../core/colour';
import { type MapModel, type MapTriangle } from '../core/map';
import { homeMap, mapRoot } from './homeMap';
import { PALETTE } from '../core/palette';
import { info, infoOpen, setInfoContext } from './info';
import { MAJOR_FILL, MINOR_FILL, SCALE_INK, renderMap, type Layers, type MapHandle, type TransitionView } from './mapView';
import { renderPanel, type Preview } from './panel';
import { lineCard } from './lineDiagram';
import { renderNotePanel } from './notePanel';
import { onBox } from './neck';
import { chordInBox, renderChordCard, renderTypedPanel } from './chordShapes';
import { NOTATION_TIP, readChord, type TypedChord } from './chordText';
import { renderKeyBasics, renderScale, showOnNeck } from './keyBasics';
import { FW } from './neck';
import type { Quality } from './transitions';
import { renderBlues } from './bluesPanel';
import { INTERVALS, blues, fitOver, intervalNote, moves, pcOf, triadAt, type Move, type Triad } from './theory';
import { panZoom } from './panzoom';
import { mapBox, ringGeometry, ringModel, tonicK, type RingGeo } from './rings';
import { H, S } from './svg';
import './style.css';

type Home = [number, '' | 'm'];

// ---------------------------------------------------------------- state (remembered per browser)
const STORE = 'harmonica-settings-v2';
const BARE: Layers = { scale: false, vl: false, td: false, color: 'off' };
const settings = { layers: { ...BARE, color: 'mm' } as Layers, mode: 'key' as 'key' | 'blues', penta: false, major: false, lead: false, basicsOpen: false, dockOpen: true, chordOpen: true, circle: false,
  /** the blues' key, A unless changed: the most played blues key on guitar */
  bluesRoot: 9 };
try {
  const s = JSON.parse(localStorage.getItem(STORE) || '{}');
  Object.assign(settings.layers, s.layers || {});
  if (s.mode === 'blues') settings.mode = 'blues';
  settings.penta = !!s.penta; settings.major = !!s.major;
  if (Number.isInteger(s.bluesRoot) && s.bluesRoot >= 0 && s.bluesRoot < 12) settings.bluesRoot = s.bluesRoot; settings.lead = !!s.lead;
  settings.circle = !!s.circle;
  if (typeof s.basicsOpen === 'boolean') settings.basicsOpen = s.basicsOpen;   // folded by default; the user's last choice wins
  if (typeof s.dockOpen === 'boolean') settings.dockOpen = s.dockOpen;
  if (typeof s.chordOpen === 'boolean') settings.chordOpen = s.chordOpen;
  if (s.layers?.colour) settings.layers.color = s.layers.colour;      // saved before the switch to US spelling
  if (settings.layers.color === 'off') settings.layers.color = 'mm';   // "none" became major / minor
  delete (settings.layers as unknown as Partial<Record<string, unknown>>).colour;
} catch { /* no storage */ }
{ // a link can open a view: ?view=key|blues
  const v = new URLSearchParams(location.search).get('view');
  if (v === 'key' || v === 'blues') settings.mode = v;
}
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(settings)); } catch { /* no storage */ } };
/** the book's color code (Parula, TD on [0, 12] or VL), keyed by the color layer */
const enc = (): Encoding => ({ ...DEFAULT_ENCODING, colour_by: settings.layers.color === 'vl' ? 'vl' : 'td' });

const parseHash = (): Home | null => { const m = location.hash.match(/^#(\d{1,2})(m?)$/); return m && +m[1] < 12 ? [+m[1], m[2] as '' | 'm'] : null; };
let home: Home = parseHash() ?? [0, ''];
let model!: MapModel, handle: MapHandle;   // set by draw(), which runs before any use
let selected: MapTriangle | null = null;          // the chord clicked on the map
let selNote: Pt | null = null;                    // or the note clicked on it
let typed: TypedChord | null = null;              // or the chord typed in the toolbar
let chordBoxEl: HTMLElement | null = null;        // the toolbar's Chord box (set below)
let bluesChord: number | null = null, bluesBarIdx: number | null = null;   // the blues view: I7 / IV7 / V7 picked out, and the bar clicked

// ---------------------------------------------------------------- layout
const app = document.getElementById('app')!;
const rootBtns = H('div', { class: 'roots', role: 'group', 'aria-label': 'Home root' });
/** the Key view's picker: each major key above its relative minor, one column per map, in fifths from C */
const keyGrid = H('div', { class: 'keygrid', role: 'group', 'aria-label': 'Home key' });
const layerBar = H('div', { class: 'layers', role: 'group', 'aria-label': 'Layers' });
const bluesBar = H('div', { class: 'layers', role: 'group', 'aria-label': 'Blues' });
const modeSeg = H('div', { class: 'tabs', role: 'tablist', 'aria-label': 'View' });
const subtitle = H('span', { class: 'tagline' });
const svg = S('svg', { class: 'map', role: 'img' });
const lineSlot = H('div', { class: 'line-slot' });
/** the chord panel: the chord on display in the key's boxes, its triads; under the right panel */
const cardBox = H('section', { class: 'chord-card' });
const zoomBar = H('div', { class: 'zoom' },
  H('button', { class: 'btn icon', type: 'button', 'data-z': '1.4', title: 'Zoom in' }, '+'),
  H('button', { class: 'btn icon', type: 'button', 'data-z': '0.714', title: 'Zoom out' }, '−'),
  H('button', { class: 'btn icon', type: 'button', 'data-z': '0', title: 'Fit' }, '⤢'));
const legend = H('div', { class: 'legend' });
const panel = H('aside', { class: 'panel', 'aria-live': 'polite' });
/** the left panel: what holds for the whole view (the blues' ideas), while the right one follows the selection */
const side = H('aside', { class: 'panel side' });
// the basics panel folds to a strip at the map's left edge: a chevron and its name, written down the strip
const chevron = (dir: 'left' | 'right') => {
  const s = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' });
  s.append(S('path', { d: dir === 'left' ? 'M10 3 L5 8 L10 13' : 'M6 3 L11 8 L6 13', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
};
// the left column: the basics, folding by a rail down its whole right edge (so it folds at any scroll position) to
// a strip with its name
type Fold = 'basicsOpen' | 'dockOpen' | 'chordOpen';
const toggle = (k: Fold) => { settings[k] = !settings[k]; save(); draw(); };
const basicsRail = H('button', { type: 'button', class: 'rail' });
basicsRail.addEventListener('click', () => toggle('basicsOpen'));
const basicsBox = H('div', { class: 'lpanel' }, side, basicsRail);
const colScroll = H('div', { class: 'lc-scroll' }, basicsBox);
const strip = H('div', { class: 'lc-strip' });
const leftCol = H('div', { class: 'leftcol' }, colScroll, strip);
/** a folded panel: a bar with a chevron and its name, which opens it */
const bar = (k: Fold, title: string, vertical = false) => {
  const b = H('button', { type: 'button', class: 'pbar' + (vertical ? ' v' : ''), 'aria-expanded': 'false', title: `Open ${title}` }, chevron('right'), H('span', { class: 'vlabel' }, title));
  b.addEventListener('click', () => toggle(k));
  return b;
};
function sideChrome() {
  const bTitle = side.querySelector('.phead h2')?.textContent ?? 'Basics', open = settings.basicsOpen;
  leftCol.classList.toggle('collapsed', !open);
  stage.classList.toggle('side-collapsed', !open);
  strip.replaceChildren(...(open ? [] : [bar('basicsOpen', bTitle, true)]));
  side.hidden = !open;
  basicsRail.replaceChildren(chevron('left'));
  basicsRail.hidden = !open;
  basicsRail.setAttribute('aria-label', `Fold ${bTitle}`); basicsRail.title = `Fold ${bTitle}`;
}

// ---------------------------------------------------------------- the dock
// under the map and the left column: the scale on the neck (its notes and modes in the key's boxes). Its
// bar stays when it folds
const scaleBox = H('section', { class: 'dock-pane' });
const chevronV = (up: boolean) => {
  const s = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' });
  s.append(S('path', { d: up ? 'M3 10 L8 5 L13 10' : 'M3 6 L8 11 L13 6', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
};
/** a fold bar: the whole bar a button, its name and a chevron at the right (up opens, down folds) */
function foldBar(k: Fold, cls: string) {
  const name = H('span', { class: 'fb-name' }), chev = H('span', { class: 'fb-chev' });
  const b = H('button', { type: 'button', class: 'foldbar ' + cls }, name, chev);
  b.addEventListener('click', () => toggle(k));
  return { el: b, set(title: string, open: boolean) {
    name.textContent = title; chev.replaceChildren(chevronV(!open));
    b.setAttribute('aria-expanded', String(open)); b.title = `${open ? 'Fold' : 'Open'} ${title}`;
  } };
}
const dockBar = foldBar('dockOpen', 'dock-bar');
const dockBody = H('div', { class: 'dock-body' }, scaleBox);
const dock = H('section', { class: 'dock', 'aria-label': 'On the neck' }, dockBar.el, dockBody);

// the chord's shapes in the key's boxes: the right column's lower part, under the panel; each scrolls by itself
const chordBar = foldBar('chordOpen', 'chord-bar');
const chordBody = H('div', { class: 'chord-body' }, cardBox);
const chordPane = H('section', { class: 'chord-pane', 'aria-label': 'Triads' }, chordBar.el, chordBody);
const rightCol = H('div', { class: 'rightcol' }, panel, chordPane);

function dockChrome() {
  const blues = settings.mode === 'blues';
  dock.hidden = blues; chordPane.hidden = blues;
  dock.classList.toggle('folded', !settings.dockOpen); dockBody.hidden = !settings.dockOpen;
  dockBar.set(`On the neck · ${keyName()}`, settings.dockOpen);
  chordPane.classList.toggle('folded', !settings.chordOpen); chordBody.hidden = !settings.chordOpen;
  chordBar.set(cardChord ? `Triads · ${cardChord.name}` : 'Triads', settings.chordOpen);
}
// the neck under the map: the key's scale in the picked box, or the chord on display in it
const drawScale = () => {
  const c = cardChord, key = { tonic: NAMES[home[0]], kind: home[1] };
  renderScale(scaleBox, NAMES[mapRoot(...home)], { name: NAMES[home[0]], minor: home[1] === 'm' },
    c ? { name: c.name, draw: redraw => chordInBox(c, key, keyName(), FW, redraw) } : null);
};
const drawBasics = () => renderKeyBasics(side, NAMES[mapRoot(...home)], { name: NAMES[home[0]], minor: home[1] === 'm' });
// the key's box, picked under the map or in the chord shapes: both redraw
onBox(() => { if (settings.mode !== 'key') return; showCard(cardChord); });
const homePick = H('span', { class: 'k' }, 'Home');
const stage = H('div', { class: 'stage three' }, leftCol,
  H('section', { class: 'diagram' }, layerBar, bluesBar, H('div', { class: 'mapwrap' }, svg, zoomBar, lineSlot), legend),
  rightCol, dock);

app.append(
  H('header', {}, H('div', { class: 'brand' }, H('h1', {}, 'Harmonica'), modeSeg, subtitle)),
  H('div', { class: 'pick' }, homePick, rootBtns, keyGrid),
  stage,
  howTo());

// side by side (wide screens), each panel scrolls by itself and is never taller than the window below its
// top, so its end is always reachable while the map stays in view; stacked, the page scrolls as usual
const wide = matchMedia('(min-width: 1101px)'), threeCols = matchMedia('(min-width: 1351px)');
function fitPanels() {
  // the dock sits under the map and the left column (wide screens): they end above it; the right column runs
  // the window's height beside it
  const dh = wide.matches && !dock.hidden ? dock.offsetHeight + 12 : 0;
  document.documentElement.style.setProperty('--dock-h', `${dh}px`);
  // (the right column takes that height whole: the panel over the chord shapes, each scrolling by itself)
  for (const p of [rightCol, leftCol]) {
    const prop = p === rightCol ? 'height' : 'maxHeight';
    if (!(p === leftCol ? threeCols : wide).matches || p.hidden) { p.style[prop] = ''; continue; }
    p.style[prop] = `${Math.round(innerHeight - Math.max(12, p.getBoundingClientRect().top) - 12 - (p === leftCol ? dh : 0))}px`;
  }
}
new ResizeObserver(fitPanels).observe(dock);
addEventListener('scroll', fitPanels, { passive: true });
addEventListener('resize', fitPanels);
wide.addEventListener('change', fitPanels);
threeCols.addEventListener('change', fitPanels);
requestAnimationFrame(fitPanels);

// ---------------------------------------------------------------- the map
const pz = panZoom(svg);
let lastHome = '';
zoomBar.addEventListener('click', e => { const z = (e.target as HTMLElement).dataset.z; if (z) pz.zoom(+z); });

function draw() {
  const isBlues = settings.mode === 'blues';
  layerBar.hidden = isBlues; bluesBar.hidden = !isBlues; keyGrid.hidden = isBlues; rootBtns.hidden = !isBlues;
  requestAnimationFrame(fitPanels);
  if (isBlues) { drawBlues(); sideChrome(); dockChrome(); return; }
  drawBasics();
  drawScale();
  sideChrome();
  dockChrome();
  const m = drawKeyMap();
  svg.setAttribute('aria-label', `${ringMode ? 'Circle of fifths' : 'Neighborhood map'} of ${m.name}`);
  const box = handle.box;
  // keep the selection across a redraw (a layer toggled): the same place on the new map
  selected = selected && m.triangles.find(t => t.place.join() === selected!.place.join()) || null;
  showSelection();
  fitOnce(box);
  showLegend(m.tritone.ends);
  if (settings.circle && !ringMode) handle.circle(3, false);    // redrawn while still folding: the plain circle
}
// ---------------------------------------------------------------- the circle of fifths
// The flat map, or the three rings: the same model and renderer on another geometry (src/view/rings.ts), so a
// chord, a note, a badge, a move from the panel all work there as on the map. Getting there: the flat map folds
// its top three rows into the circle of fifths (mapView's circle()), then the rings grow out of it, redrawn live.
let ringMode = settings.circle, ringGrow = 1, ringGeo: RingGeo | null = null, growRaf = 0;
const smooth = (t: number) => t * t * (3 - 2 * t);
/** the Key view's map (a minor home is drawn on its relative major's map; one row more below), flat or on the rings */
function drawKeyMap() {
  const flat = homeMap(home[0], home[1], 1);
  ringGeo = ringMode ? ringGeometry(mapBox(flat), tonicK(flat), smooth(ringGrow)) : null;
  model = ringGeo ? ringModel(flat, home[0], home[1], ringGeo) : flat;
  handle = renderMap(svg, model, enc(), settings.layers, t => select(t), p => selectNote(p), ringGeo ?? undefined);
  return model;
}
function growTo(to: number, done: () => void) {
  cancelAnimationFrame(growRaf);
  const t0 = performance.now(), g0 = ringGrow;
  const step = (now: number) => {
    const dt = (now - t0) / 1000;
    ringGrow = to > g0 ? Math.min(to, g0 + dt) : Math.max(to, g0 - dt * 1.5);
    drawKeyMap();
    if (ringGrow !== to) growRaf = requestAnimationFrame(step); else done();
  };
  growRaf = requestAnimationFrame(step);
}
/** the same place on the map: on the rings, a place and its copy twelve fifths along are one */
const wrapped = (w: MapTriangle['place']) => tri(...w).map(p => (ringGeo ? ringGeo.wrap(p) : p).join()).sort().join('|');
const samePlace = (u: MapTriangle['place'], v: MapTriangle['place']) => u[0] === v[0] && wrapped(u) === wrapped(v);
/** fit the view when the map itself changes (a new home, or the other view) */
function fitOnce(box: [number, number, number, number]) {
  const key = settings.mode + mapRoot(...home);     // a key and its relative minor: one map, no refit
  if (key !== lastHome) {
    pz.fit(box); lastHome = key;
    // on a phone the whole map is too small to read: start on the key, pinch or drag for the rest
    const w = svg.clientWidth;
    if (w && w < 640) pz.zoom(Math.min(2.4, 640 / w * 1.1));
  }
}

// ---------------------------------------------------------------- the blues view
// Home is the blues' minor key, drawn on its relative major's map (A minor: C major's). On it: the three
// fundamentals' dominant 7ths, and as a layer the minor pentatonic, the fundamentals plus their 7th harmonics.
const bluesRoot = () => NAMES[home[0]];
function drawBlues() {
  // the notes are named as intervals from the blues' root against its major scale (1 ♭3 4 5 ♭7, 3, 6…),
  // the guitarist's system, as in the panel: unlike the key's degrees (3̂), it needs only the root
  const base = homeMap(home[0], 'm');
  // one name per note, spelled from the root as the panel spells it, with its interval number (1 ♭3 4 5 ♭7 …)
  const m = model = { ...base, notes: base.notes.map(n => {
    const k = mod(fret([n.a, n.b]) - home[0], 12);
    return { ...n, names: [`${intervalNote(NAMES[home[0]], k)} (${INTERVALS[k]})`] };
  }) };
  svg.setAttribute('aria-label', `Blues in ${bluesRoot()} on the map`);
  const b = blues(bluesRoot()), n = m.notes.find(x => x.root)!, R: Pt = [n.a, n.b];
  const at = (step: number): Pt => [R[0] + step, R[1]], sev = (p: Pt): Pt => [p[0] + 2, p[1] - 1];
  handle = renderMap(svg, m, enc(), BARE, t => {                 // click one of the three chords to pick it out
    const i = b.chords.findIndex(x => pcOf(x.root) === t.row.root && t.place.join() === ['up', ...at(x.step)].join());
    bluesChord = i >= 0 && i !== bluesChord ? i : null; bluesBarIdx = null; draw();
  });
  const roots = [-1, 0, 1].map(at);                              // IV ← I → V along the fifths
  // the lead's notes on the map: the fundamentals (D A E) and the ♭7s they reach (C G D), as in the pentatonic layer
  const cur = b.chords[bluesChord ?? 0], deg = [['4', '1', '5'], ['♭3', '♭7', '4']] as const;
  const lead = settings.lead ? [roots, roots.map(sev)].flatMap((run, k) => run.map((pt, i) => {
    const h = fitOver(b.note(deg[k][i]), cur);
    return { pt, label: h ? String(h) : 'X', fit: h !== null };
  })) : null;
  handle.blues({
    chords: b.chords.map((x, i) => ({ root: at(x.step), name: x.name, numeral: x.numeral, current: i === (settings.lead ? bluesChord ?? 0 : bluesChord) })),
    pentatonic: settings.penta ? [roots, roots.map(sev)] : null,
    major: settings.major ? [[0, 1, 2].map(at), [[R[0] - 1, R[1] + 1], [R[0], R[1] + 1]]] : null,   // A E B; F♯ C♯
    lead,
  });
  renderBlues(panel, side, { root: bluesRoot(), relMajor: NAMES[mapRoot(home[0], 'm')], chord: bluesChord, bar: bluesBarIdx, lead: settings.lead }, {
    bar: i => { const c = b.chords.indexOf(b.form[i]); [bluesBarIdx, bluesChord] = bluesBarIdx === i ? [null, null] : [i, c]; draw(); },
  });
  syncBluesBar();
  fitOnce(handle.box);
  showBluesLegend();
}
const pentaBtn = H('button', { type: 'button', class: 'toggle' }, H('i', { 'aria-hidden': 'true' }), 'Minor pentatonic');
pentaBtn.addEventListener('click', () => { settings.penta = !settings.penta; save(); draw(); });
const majorBtn = H('button', { type: 'button', class: 'toggle' }, H('i', { 'aria-hidden': 'true' }), 'Major pentatonic');
majorBtn.addEventListener('click', () => { settings.major = !settings.major; save(); draw(); });
const leadBtn = H('button', { type: 'button', class: 'toggle' }, H('i', { 'aria-hidden': 'true' }), 'Lead over the chord');
leadBtn.addEventListener('click', () => { settings.lead = !settings.lead; save(); draw(); });
const chordSeg = H('div', { class: 'seg', role: 'group', 'aria-label': 'Chord under the lead' });
bluesBar.append(H('span', { class: 'tg' }, pentaBtn, info('pentatonic')), H('span', { class: 'tg' }, leadBtn, info('fit')), chordSeg, H('span', { class: 'tg' }, majorBtn, info('majorPentatonic')));
function syncBluesBar() {
  pentaBtn.setAttribute('aria-pressed', String(settings.penta));
  majorBtn.setAttribute('aria-pressed', String(settings.major));
  leadBtn.setAttribute('aria-pressed', String(settings.lead));
  chordSeg.hidden = !settings.lead;
  chordSeg.replaceChildren(...blues(bluesRoot()).chords.map((x, i) => {
    const btn = H('button', { type: 'button', 'aria-pressed': String(i === (bluesChord ?? 0)) }, H('b', {}, x.name), ` ${x.numeral}`);
    btn.addEventListener('click', () => { bluesChord = i; bluesBarIdx = null; draw(); });
    return btn;
  }));
}
function showBluesLegend() {
  const r = bluesRoot(), b = blues(r), items: Node[] = [
    item(swatch(S('text', { x: 14, y: 13, 'font-size': 15, 'text-anchor': 'middle', fill: '#d69e2e' }, '★')), `home: ${r} minor, the blues’ root`),
    item(swatch(S('polygon', { points: '3,14 10,2 17,14', fill: '#fdf3e1', stroke: '#111827', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }),
      S('line', { x1: 17, y1: 14, x2: 25, y2: 4, stroke: '#111827', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-dasharray': '0 4.5' })),
      'a dominant 7th: its major triad, and the dotted minor 3rd out to the ♭7'),
  ];
  if (settings.penta) items.push(item(swatch(S('line', { x1: 5, y1: 8, x2: 23, y2: 8, stroke: '#2563eb', 'stroke-opacity': 0.22, 'stroke-width': 9, 'stroke-linecap': 'round' }),
    S('circle', { cx: 5, cy: 8, r: 4, fill: '#fff', stroke: '#2563eb', 'stroke-width': 1.6 }), S('circle', { cx: 23, cy: 8, r: 4, fill: '#fff', stroke: '#2563eb', 'stroke-width': 1.6 })),
    `the ${r} minor pentatonic: the fundamentals ${[1, 0, 2].map(i => b.chords[i].root).join(' ')} and their ♭7s ${[1, 0, 2].map(i => b.chords[i].tones[3]).join(' ')}`));
  if (settings.lead) {
    const badge = (col: string, t: string) => swatch(S('circle', { cx: 14, cy: 8, r: 7, fill: col }),
      S('text', { x: 14, y: 11.5, 'font-size': 10, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle' }, t));
    items.push(item(badge('#15803d', '3'), `fits ${b.chords[bluesChord ?? 0].name}: the note’s harmonic number`), item(badge('#c2410c', 'X'), 'rubs: a note to bend from'));
  }
  if (settings.major) items.push(item(swatch(S('line', { x1: 5, y1: 8, x2: 23, y2: 8, stroke: '#db2777', 'stroke-opacity': 0.2, 'stroke-width': 9, 'stroke-linecap': 'round' }),
    S('circle', { cx: 5, cy: 8, r: 4, fill: '#fff', stroke: '#db2777', 'stroke-width': 1.6 }), S('circle', { cx: 23, cy: 8, r: 4, fill: '#fff', stroke: '#db2777', 'stroke-width': 1.6 })),
    `the ${r} major pentatonic: ${(['1', '2', '3', '5', '6'] as const).map(d => intervalNote(r, INTERVALS.indexOf(d))).join(' ')}, borrowed over ${b.chords[0].name}`));
  items.push(...EDGES.map(e => item(edgeSwatch(e), e[5])));
  legend.replaceChildren(H('div', { class: 'keys' }, ...items));
}

function setHome(h: Home) {
  if (mapRoot(...h) !== mapRoot(...home)) { selected = null; selNote = null; }   // to the relative key the map, and the selection, stay
  home = h;
  if (settings.mode === 'blues' && h[0] !== settings.bluesRoot) { settings.bluesRoot = h[0]; save(); }
  history.replaceState(null, '', `#${h[0]}${h[1]}`);
  syncPicker(); draw();
}

// ---------------------------------------------------------------- the selected chord
const keyName = () => `${NAMES[home[0]]} ${home[1] ? 'minor' : 'major'}`;
const triadOf = (t: MapTriangle): Triad => triadAt(t.place[0], t.place[1], t.place[2]);
function select(t: MapTriangle | null) { selected = t; selNote = null; typed = null; showSelection(); }
function selectNote(p: Pt | null) { selNote = p; selected = null; typed = null; showSelection(); }
/** P, R or L: the reflected triangle if it is drawn, else the nearest drawn copy of that chord */
function follow(mv: Move) {
  const want = mv.target.place.join(), [, ta, tb] = mv.target.place;
  const same = model.triangles.filter(t => t.row.root === pcOf(mv.target.names[0]) && t.row.kind === mv.target.kind);
  select(model.triangles.find(t => samePlace(t.place, mv.target.place))
    ?? same.sort((u, w) => Math.hypot(u.place[1] - ta, u.place[2] - tb) - Math.hypot(w.place[1] - ta, w.place[2] - tb))[0] ?? null);
}
/** the drawn copy of a chord nearest a lattice place (a chord can appear more than once), unfaded first */
function nearest(name: string, kind: '' | 'm', a: number, b: number) {
  const same = model.triangles.filter(t => t.row.root === pcOf(name) && t.row.kind === kind && !t.faded);
  const all = same.length ? same : model.triangles.filter(t => t.row.root === pcOf(name) && t.row.kind === kind);
  return all.sort((u, w) => Math.hypot(u.place[1] - a, u.place[2] - b) - Math.hypot(w.place[1] - a, w.place[2] - b))[0] ?? null;
}
/** a chord named in the panel (a move into the selection): select its nearest copy */
function goChord(name: string, kind: '' | 'm') {
  const [, a, b] = selected?.place ?? ['up', 0, 0];
  select(nearest(name, kind, a, b));
}
/** a move from the panel, for the map: the other chord's shape on the lattice, and its voices as pitch classes */
const SHAPE: Record<Quality, Pt[]> = {
  '': [[0, 0], [0, 1], [1, 0]], m: [[0, 0], [1, -1], [1, 0]], '7': [[0, 0], [0, 1], [1, 0], [2, -1]],
  '°': [[0, 0], [1, -1], [2, -2]], '°7': [[0, 0], [1, -1], [2, -2], [3, -3]],
};
const transitionView = (p: Preview): TransitionView => ({
  name: p.name, root: pcOf(p.root), shape: SHAPE[p.quality], dir: p.dir, held: p.held.map(pcOf),
  moves: p.moves.map(v => ({ from: pcOf(v.from), to: pcOf(v.to), frets: v.frets })),
});
let shownFor = '';
/** a move picked in the panel: drawn on the map, and as a line diagram in a card on it */
function showMove(p: Preview | null) {
  handle.transition(p && transitionView(p));
  showCard(p ? p.name : baseChord());
  if (!p || !p.here) { lineSlot.replaceChildren(); return; }
  const other = { name: p.name, root: p.root, quality: p.quality };
  const [src, dst] = p.dir === 'in' ? [other, p.here] : [p.here, other];
  const card = lineCard({ src, dst, held: p.held, moves: p.moves }, () => {
    panel.querySelectorAll('[aria-pressed="true"]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    showMove(null);
  });
  lineSlot.replaceChildren(card);
  draggable(card);
  requestAnimationFrame(() => moveCard(0, 0));   // a card of another size keeps the place, inside the map
}
// the transition card starts at the map's bottom right, out of the way; dragged by its head, it keeps its place
// for the next one, always inside the map
let cardAt = { x: 0, y: 0 };
function moveCard(dx: number, dy: number) {
  const card = lineSlot.firstElementChild as HTMLElement | null;
  if (!card) return;
  const wrap = lineSlot.parentElement!.getBoundingClientRect(), r = card.getBoundingClientRect();
  const home = { left: r.left - cardAt.x, top: r.top - cardAt.y };   // where it sits undragged
  const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  cardAt = { x: clamp(cardAt.x + dx, wrap.left + 4 - home.left, wrap.right - 4 - r.width - home.left),
    y: clamp(cardAt.y + dy, wrap.top + 4 - home.top, wrap.bottom - 4 - r.height - home.top) };
  lineSlot.style.transform = `translate(${cardAt.x}px, ${cardAt.y}px)`;
}
function draggable(card: HTMLElement) {
  const head = card.querySelector<HTMLElement>('.lc-head')!;
  head.addEventListener('pointerdown', e => {
    if ((e.target as Element).closest('button') || e.button !== 0) return;
    e.preventDefault();
    head.setPointerCapture(e.pointerId);
    let lx = e.clientX, ly = e.clientY;
    const move = (ev: PointerEvent) => { moveCard(ev.clientX - lx, ev.clientY - ly); lx = ev.clientX; ly = ev.clientY; };
    const up = () => { head.removeEventListener('pointermove', move); head.classList.remove('dragging'); };
    head.classList.add('dragging');
    head.addEventListener('pointermove', move);
    head.addEventListener('pointerup', up, { once: true });
    head.addEventListener('pointercancel', up, { once: true });
  });
}
function showSelection() {
  lineSlot.replaceChildren();
  const t = selected, tr = t ? triadOf(t) : null;
  // a new chord, note or key starts at the top of the panel; a redraw of the same one keeps its scroll
  const now = `${home.join()}|${typed ? 'typed ' + typed.name : tr ? tr.names.join() + tr.kind : selNote ? 'note ' + selNote.join() : ''}`;
  if (now !== shownFor) { panel.scrollTop = 0; shownFor = now; }
  if (typed) {   // a chord typed in the toolbar: drawn on the map from the tonic, its own panel
    renderTypedPanel(panel, typed, { close: () => select(null) });
    handle.select(null);
    handle.chord(typedShape(typed));
    showCard(typed);
    return;
  }
  if (selNote) {   // a note: its own panel; a chord row draws the chord on the map from it
    const [nm, alt] = names(selNote);
    renderNotePanel(panel, nm, alt, degreeOf(nm, fret(selNote), home[0], home[1]), { tonic: NAMES[home[0]], kind: home[1] }, keyName(),
      { chord: c => { handle.chord(c); showCard(c?.name ?? null); }, close: () => selectNote(null) });
    handle.selectNote(selNote);
    showCard(null);
    return;
  }
  renderPanel(panel, tr, t?.row ?? null, { homeName: name(...home), keyName: keyName(), key: { tonic: NAMES[home[0]], kind: home[1] } },
    { preview: showMove, close: () => select(null) });
  if (!t || !tr) { handle.select(null); showCard(null); return; }
  handle.select({
    place: t.place,
    edges: moves(tr).map(m => ({ edge: m.edge, label: m.key, go: () => follow(m) })),
  });
  showCard(tr.names[0] + tr.kind);
}

// ---------------------------------------------------------------- one chord on display
// One chord is shown at a time: typed in the toolbar, clicked on the map, or picked in a panel (a row there, or a
// triad in the chord window). The chord window follows it, and whatever put it there is outlined in the map's
// chord color: the Chord box, the panel's head, or the row.
const typedShape = (c: TypedChord) => ({ name: c.name, root: pcOf(c.root), shape: c.shape });
const readName = (n: string) => { const r = readChord(n); return r.ok ? r.chord : null; };
/** the chord the selection itself shows, when no row is picked */
const baseChord = (): TypedChord | string | null => typed ?? (selected ? triadOf(selected).names[0] + triadOf(selected).kind : null);
let cardChord: TypedChord | null = null;
function showCard(c: TypedChord | string | null) {
  const chord = typeof c === 'string' ? readName(c) : c;
  if (chord && chord.name !== cardChord?.name) showOnNeck('chord');     // a new chord: the neck shows it
  cardChord = chord;
  renderChordCard(cardBox, chord, { tonic: NAMES[home[0]], kind: home[1] }, keyName(), {
    chord: s => {   // a triad over the root, picked in the window: the one chord on the map; off, the selection's own
      panel.querySelectorAll('[aria-pressed="true"]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      lineSlot.replaceChildren();
      handle.chord(s ?? (typed ? typedShape(typed) : null));
      syncShowing();
    },
  });
  syncShowing();
  if (settings.mode === 'key') drawScale();
  dockChrome();
}
function syncShowing() {
  document.querySelectorAll('.showing').forEach(e => e.classList.remove('showing'));
  const row = cardBox.querySelector('.trow[aria-pressed="true"]') ?? panel.querySelector('.move[aria-pressed="true"], .irow[aria-pressed="true"]');
  (row ?? (typed ? chordBoxEl : selected ? panel.querySelector('.phead') : null))?.classList.add('showing');
}
// a click on the map's background (not on a chord or a badge) clears the selection
svg.addEventListener('click', e => { if (!(e.target as Element).closest('.tri, .badge, .note')) select(null); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !infoOpen() && (selected || selNote || typed)) select(null); });
setInfoContext(() => {
  const rows: Row[] = homeMap(home[0], home[1]).neighbourhood;
  return { home, homeName: name(...home), keyName: keyName(), rows, sel: selected ? triadOf(selected) : null, selRow: selected?.row ?? null };
});

// ---------------------------------------------------------------- the view switch
([['key', 'Key'], ['blues', 'Blues']] as const).forEach(([v, l]) => {
  const btn = H('button', { type: 'button', role: 'tab', 'data-m': v }, l);
  btn.addEventListener('click', () => {
    settings.mode = v; selected = null; typed = null; bluesChord = bluesBarIdx = null; save(); syncMode();
    // the blues opens in its own key: A, or the last one picked in this view
    if (v === 'blues') setHome([settings.bluesRoot, 'm']); else draw();
  });
  modeSeg.append(btn);
});
const syncMode = () => {
  modeSeg.querySelectorAll<HTMLButtonElement>('button').forEach(x => x.setAttribute('aria-selected', String(x.dataset.m === settings.mode)));
  subtitle.textContent = settings.mode === 'blues' ? 'the blues on the map' : 'the key’s neighborhood';
};

// ---------------------------------------------------------------- the picker
NAMES.forEach((n, r) => {
  const b = H('button', { type: 'button', class: 'root', 'data-r': r }, n);
  b.addEventListener('click', () => setHome([r, settings.mode === 'blues' ? 'm' : home[1]]));
  rootBtns.append(b);
});
for (let i = 0; i < 12; i++) {
  const r = mod(7 * i, 12), m = mod(r + 9, 12);
  const key = (root: number, k: '' | 'm') => {
    const b = H('button', { type: 'button', 'data-r': root, 'data-k': k }, NAMES[root] + k);
    b.addEventListener('click', () => setHome([root, k]));
    return b;
  };
  keyGrid.append(H('div', { class: 'pair', 'data-map': r }, key(r, ''), key(m, 'm')));
}
function syncPicker() {
  rootBtns.querySelectorAll<HTMLButtonElement>('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.r! === home[0])));
  keyGrid.querySelectorAll<HTMLButtonElement>('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.r! === home[0] && b.dataset.k === home[1])));
  keyGrid.querySelectorAll<HTMLElement>('.pair').forEach(p => p.classList.toggle('on', +p.dataset.map! === mapRoot(...home)));
}

// ---------------------------------------------------------------- the layers
const toggles: [keyof Omit<Layers, 'color'>, string][] = [
  ['scale', 'Scale boundary'], ['vl', 'Voice-leading distance'], ['td', 'Tonal distance']];
const colorSeg = H('div', { class: 'seg', role: 'group', 'aria-label': 'Color code' });
([['mm', 'major/minor'], ['td', 'tonal'], ['vl', 'voice-leading']] as const).forEach(([v, l]) => {
  const b = H('button', { type: 'button', 'data-c': v }, l);
  b.addEventListener('click', () => { settings.layers.color = v; changed(); });
  colorSeg.append(b);
});
toggles.forEach(([k, label]) => {
  const b = H('button', { type: 'button', class: 'toggle', 'data-l': k }, H('i', { 'aria-hidden': 'true' }), label);
  b.addEventListener('click', () => { settings.layers[k] = !settings.layers[k]; changed(); });
  layerBar.append(H('span', { class: 'tg' }, b, info(k)));
});
// the circle of fifths: the map's top three rows morph into it (and back), then the rings grow out of it
const circleBtn = H('button', { type: 'button', class: 'toggle', 'data-circle': '' }, H('i', { 'aria-hidden': 'true' }), 'Circle of 5ths');
circleBtn.addEventListener('click', () => {
  settings.circle = !settings.circle; save(); syncLayers(); select(null);
  cancelAnimationFrame(growRaf);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ringMode = settings.circle; ringGrow = 1; draw(); return; }
  if (settings.circle) {
    if (ringMode) growTo(1, draw);                     // turned back while the rings were folding away
    else { pz.fit(handle.box); handle.circle(3, true, () => { ringMode = true; ringGrow = 0; growTo(1, draw); }); }
  } else if (ringMode) growTo(0, () => { ringMode = false; drawKeyMap(); handle.circle(3, false); handle.circle(0, true, draw); });
  else handle.circle(0, true, draw);
});
layerBar.append(H('span', { class: 'tg' }, circleBtn, info('circle')));
// a chord typed in: read as you type and shown at once; the map and panel keep the last chord read while the
// text cannot be read, and the message below says why. A click on the map selects something else instead.
const chordIn = H('input', { type: 'text', class: 'cinput', id: 'chord-in', placeholder: 'Cmaj7, G7/B …', title: NOTATION_TIP,
  spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off' });
const chordErr = H('p', { class: 'cerr bar-err', 'aria-live': 'polite' });
function readTyped() {
  const r = readChord(chordIn.value);
  chordIn.classList.toggle('bad', !r.ok && !!r.error);
  chordErr.replaceChildren(...(!r.ok && r.error ? [r.error] : []));
  if (r.ok) { typed = r.chord; selected = null; selNote = null; showSelection(); }
  else if (!chordIn.value.trim() && typed) select(null);
}
chordIn.addEventListener('input', readTyped);
chordIn.addEventListener('keydown', e => { if (e.key === 'Enter') readTyped(); });
chordBoxEl = H('span', { class: 'chordbox' }, H('label', { class: 'k', for: 'chord-in' }, 'Chord'), chordIn, info('chordText'), chordErr);
layerBar.append(H('span', { class: 'chordgroup' }, H('span', { class: 'vsep', 'aria-hidden': 'true' }), chordBoxEl));   // wraps with its divider
layerBar.append(H('span', { class: 'color' }, H('span', { class: 'k' }, 'Color'), info('color'), colorSeg));
function syncLayers() {
  layerBar.querySelectorAll<HTMLButtonElement>('.toggle[data-l]').forEach(b => b.setAttribute('aria-pressed', String(settings.layers[b.dataset.l as keyof Omit<Layers, 'color'>])));
  circleBtn.setAttribute('aria-pressed', String(settings.circle));
  colorSeg.querySelectorAll<HTMLButtonElement>('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === settings.layers.color)));
}
function changed() { save(); syncLayers(); draw(); }

// ---------------------------------------------------------------- the legend: only what is drawn
const swatch = (...kids: SVGElement[]) => { const s = S('svg', { class: 'sw', viewBox: '0 0 28 16', 'aria-hidden': 'true' }); s.append(...kids); return s; };
const item = (sw: Node | null, ...text: (Node | string)[]) => H('span', { class: 'item' }, ...(sw ? [sw] : []), H('span', {}, ...text));

// the three edge directions as drawn: → solid, ↗ solid at the lattice's 70°, ↘ dotted. Along the arrow
// each goes up (×3/2, ×5/4, ×6/5 after an octave); right to left gives the inversion (P4, m6, M6).
const EDGES: [number, number, number, number, boolean, string][] = [
  [2, 8, 26, 8, false, 'perfect 5th'],
  [10.5, 15, 17.5, 1, false, 'major 3rd'],
  [10.5, 1, 17.5, 15, true, 'minor 3rd'],
];
/** an edge swatch with its arrowhead: the arrow points to the note the interval above */
function edgeSwatch([x1, y1, x2, y2, dot]: typeof EDGES[number]) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = 5.5, w = 3.2;
  const bx = x2 - ux * h, by = y2 - uy * h;               // the arrowhead's base, on the line
  return swatch(
    S('line', { x1, y1, x2: bx, y2: by, stroke: '#2d3748', 'stroke-width': dot ? 2.4 : 1.4, 'stroke-linecap': 'round', 'stroke-dasharray': dot ? '0 4.5' : 'none' }),
    S('polygon', { points: `${x2},${y2} ${bx - uy * w},${by + ux * w} ${bx + uy * w},${by - ux * w}`, fill: '#2d3748' }));
}

function showLegend(ends: [string, string]) {
  const L = settings.layers;
  const items: Node[] = [
    item(swatch(S('text', { x: 14, y: 13, 'font-size': 15, 'text-anchor': 'middle', fill: '#d69e2e' }, '★')), 'home chord and root'),
    ...EDGES.map(e => item(edgeSwatch(e), e[5])),
    item(H('b', { class: 'eg faded' }, 'Gm'), 'faded: a repeat of a chord shown elsewhere'),
  ];
  if (L.scale) items.push(item(swatch(S('line', { x1: 3, y1: 8, x2: 25, y2: 8, stroke: SCALE_INK, 'stroke-width': 3, 'stroke-linecap': 'round' })), 'the scale boundary: the key’s chords'));
  if (L.scale) items.push(item(swatch(S('line', { x1: 5, y1: 8, x2: 23, y2: 8, stroke: '#e53e3e', 'stroke-opacity': 0.32, 'stroke-width': 9, 'stroke-linecap': 'round' }),
    S('circle', { cx: 5, cy: 8, r: 4, fill: '#fff', stroke: '#e53e3e', 'stroke-width': 1.6 }), S('circle', { cx: 23, cy: 8, r: 4, fill: '#fff', stroke: '#e53e3e', 'stroke-width': 1.6 })),
    `the scale’s tritone ${ends[0]}–${ends[1]} and its diminished chord`));
  if (L.color === 'mm') items.push(
    item(swatch(S('polygon', { points: '6,14 14,2 22,14', fill: MAJOR_FILL, stroke: '#2d3748', 'stroke-width': 1.2, 'stroke-linejoin': 'round' })), 'major'),
    item(swatch(S('polygon', { points: '6,2 22,2 14,14', fill: MINOR_FILL, stroke: '#2d3748', 'stroke-width': 1.2, 'stroke-linejoin': 'round' })), 'minor'));
  legend.replaceChildren(H('div', { class: 'keys' }, ...items));
  if (L.color === 'td' || L.color === 'vl') legend.append(colorKey());
}

function colorKey() {
  const e = enc(), q = e.colour_by, [lo, hi] = PALETTE.range[q];
  const grad = Array.from({ length: 21 }, (_, i) => cmapAt(i / 20, e)).join(', ');
  const bar = H('div', { class: 'bar', style: `background:linear-gradient(90deg, ${grad})` });
  if (q === 'td') ([[0, 5.5, 'near'], [5.5, 7.5, 'far'], [7.5, hi, 'remote']] as const).forEach(([a, b, s]) =>
    bar.append(H('span', { style: `left:${(a - lo) / (hi - lo) * 100}%;width:${(b - a) / (hi - lo) * 100}%` }, s)));
  const ticks = H('div', { class: 'ticks' });
  for (let x = Math.ceil(lo); x <= hi; x += q === 'td' ? 2 : 1) ticks.append(H('span', { style: `left:${(x - lo) / (hi - lo) * 100}%` }, x === hi ? `${x}+` : String(x)));
  const dot = (lv: number) => H('i', { style: lv ? `background:radial-gradient(rgba(0,0,0,.55) 1.1px, transparent 1.5px) 0 0 / ${10 / Math.sqrt(lv)}px ${10 / Math.sqrt(lv)}px, #c9ced6` : 'background:#c9ced6' });
  const lvls = levelsShown(e);
  return H('div', { class: 'ckey' },
    H('div', { class: 'cb' }, H('div', { class: 'k' }, q === 'td' ? 'Color = tonal distance (TD)' : 'Color = voice-leading distance (VL, frets)'), bar, ticks),
    H('div', { class: 'pats' }, H('div', { class: 'k' }, q === 'td' ? 'Dots = voice-leading distance in frets (none while smooth, ≤ 2)' : 'Dots = tonal distance band'),
      H('div', {}, ...levelText(e).map((s, i) => H('span', { class: 'dot' }, dot(lvls[i]), s)))));
}

function howTo() {
  return H('details', { class: 'howto' }, H('summary', {}, 'How to read the map'),
    H('div', {},
      H('p', {}, H('b', {}, 'The grid. '), 'Read left to right, every edge goes up. One step right is a perfect fifth, 3:2 (C → G). One step up the slant is a major third, 5:4 (C → E). The dotted slant down is a minor third, 6:5 (C → E♭). Read right to left, each gives its inversion: a perfect fourth, a minor sixth, a major sixth. Every edge is drawn at its true tonal distance, so close on the page means close to the ear.'),
      H('p', {}, H('b', {}, 'Triangles are chords. '), '▲ is a major triad, ▼ a minor triad. Two triangles that share an edge share two notes: these are the smoothest changes.'),
      H('p', {}, H('b', {}, 'The key. '), 'Show the scale boundary: the six triangles inside it are the key’s chords (I ii iii IV V vi). Show the tritone to see its diminished chord, the red band.'),
      H('p', {}, H('b', {}, 'Two distances. '), 'The voice-leading distance (VL) counts the frets your fingers move when each note goes to its nearest note in the next chord. The tonal distance (TD) measures how far the harmony travels on the grid. A move can be easy for the hand but far for the ear (C → A♭: VL 2, TD 4.7) or the reverse.')));
}

// ---------------------------------------------------------------- go
window.addEventListener('hashchange', () => { const h = parseHash(); if (h && (h[0] !== home[0] || h[1] !== home[1])) setHome(h); });
window.addEventListener('resize', () => draw());
syncLayers(); syncMode(); setHome(settings.mode === 'blues' && home[1] === '' ? [settings.bluesRoot, 'm'] : home);
{ // a link can open a chord: ?chord=Am selects it on the map (Key view)
  const c = new URLSearchParams(location.search).get('chord')?.match(/^([A-G][♯♭#b]?)(m?)$/);
  if (c && settings.mode === 'key') goChord(c[1].replace('#', '♯').replace(/(?<=.)b$/, '♭'), c[2] as '' | 'm');
  // ?note=C selects the drawn copy of that note nearest the home chord (Key view)
  const nq = new URLSearchParams(location.search).get('note')?.match(/^([A-G][♯♭#b]?)$/);
  const mm = settings.mode === 'key' ? model : undefined;   // drawn by setHome above
  if (nq && mm) {
    const pc = pcOf(nq[1].replace('#', '♯').replace(/(?<=.)b$/, '♭')), star = mm.triangles.find(t => t.star)?.place;
    const [, a0, b0] = star ?? ['up', 0, 0];
    const best = mm.notes.filter(n => fret([n.a, n.b]) === pc).sort((u, w) => Math.hypot(u.a - a0, u.b - b0) - Math.hypot(w.a - a0, w.b - b0))[0];
    if (best) selectNote([best.a, best.b]);
  }
}
