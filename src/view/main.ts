// Harmonica: the key's neighbourhood map, for guitarists. The map, the numbers and the colour code are
// the book's (src/core, locked); everything here is the interactive shell around them.
import { NAMES, chord, fret, mod, name, spell, type Kind, type Row } from '../core/cd';
import { DEFAULT_ENCODING, ORDER, cmapAt, colourOf, inkOf, levelText, levelsShown, type Encoding } from '../core/colour';
import { buildMap, type MapNote, type MapTriangle } from '../core/map';
import { PALETTE, type CmapKey } from '../core/palette';
import { playMidi, playVoicing, rootVoicing, voiceLead, type Voicing } from './audio';
import { fretboard, type Mark } from './fretboard';
import { renderMap, type MapHandle } from './mapView';
import { panZoom } from './panzoom';
import { H, S } from './svg';
import './style.css';

type Home = [number, '' | 'm'];
interface Step { from: Home; to: Home; vl: number; td: number; label: string }

// ---------------------------------------------------------------- state (settings remembered per browser)
const STORE = 'harmonica-settings-v1';
interface Settings { enc: Encoding; scope: number; sound: boolean }
const settings: Settings = { enc: { ...DEFAULT_ENCODING }, scope: 3, sound: true };
try { const s = JSON.parse(localStorage.getItem(STORE) || '{}'); Object.assign(settings.enc, s.enc || {}); if (s.scope != null) settings.scope = s.scope; if (s.sound != null) settings.sound = s.sound; } catch { /* no storage */ }
if (!(settings.enc.cmap in PALETTE.cmaps)) settings.enc.cmap = DEFAULT_ENCODING.cmap;
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(settings)); } catch { /* no storage */ } };

const parseHash = (): Home | null => { const m = location.hash.match(/^#(\d{1,2})(m?)$/); return m && +m[1] < 12 ? [+m[1], m[2] as '' | 'm'] : null; };
let home: Home = parseHash() ?? [0, ''];
let trail: Step[] = [];
let voicing: Voicing = rootVoicing(...home);
let preview: Row | null = null;          // what the inspector shows (hovered or tapped chord)
let noteSel: MapNote | null = null;

// ---------------------------------------------------------------- layout
const app = document.getElementById('app')!;
const rootBtns = H('div', { class: 'roots', role: 'group', 'aria-label': 'Home root' });
const kindBtns = H('div', { class: 'seg', role: 'group', 'aria-label': 'Major or minor' });
const scopeSel = H('select', { 'aria-label': 'Show' });
[['0', 'The key only'], ['1', '+ 1st order (shares an edge)'], ['2', '+ 2nd order (shares a note)'], ['3', '+ 3rd order (everything)']]
  .forEach(([v, l]) => scopeSel.append(H('option', { value: v }, l)));
const settingsBtn = H('button', { class: 'btn ghost', type: 'button', 'aria-expanded': 'false' }, 'Display');
const soundBtn = H('button', { class: 'btn ghost', type: 'button' });
const settingsPanel = H('div', { class: 'panel settings', hidden: '' });
const svg = S('svg', { class: 'map', role: 'img' });
const zoomBar = H('div', { class: 'zoom' },
  H('button', { class: 'btn icon', type: 'button', 'data-z': '1.4', title: 'Zoom in' }, '+'),
  H('button', { class: 'btn icon', type: 'button', 'data-z': '0.714', title: 'Zoom out' }, '−'),
  H('button', { class: 'btn icon', type: 'button', 'data-z': '0', title: 'Fit' }, '⤢'));
const legend = H('div', { class: 'legend' });
const inspector = H('section', { class: 'inspector', 'aria-live': 'polite' });
const trailBox = H('section', { class: 'trail' });

app.append(
  H('header', {},
    H('div', { class: 'brand' }, H('h1', {}, 'Harmonica'), H('span', {}, 'the key’s neighbourhood, for guitar')),
    H('div', { class: 'tools' }, soundBtn, settingsBtn)),
  settingsPanel,
  H('div', { class: 'pick' }, H('span', { class: 'k' }, 'Home'), rootBtns, kindBtns, H('label', { class: 'scope' }, H('span', { class: 'k' }, 'Show'), scopeSel)),
  H('div', { class: 'stage' },
    H('div', { class: 'mapwrap' }, svg, zoomBar),
    H('aside', {}, inspector, trailBox)),
  legend,
  howTo());

// ---------------------------------------------------------------- the map
const pz = panZoom(svg);
let handle: MapHandle;
let lastHome = '';
zoomBar.addEventListener('click', e => { const z = (e.target as HTMLElement).dataset.z; if (z) pz.zoom(+z); });

function draw() {
  const m = buildMap(home[0], home[1], settings.scope);
  svg.setAttribute('aria-label', `Neighbourhood map of ${m.name}`);
  handle = renderMap(svg, m, home, settings.enc, {
    hover: t => { if (t) { noteSel = null; preview = t.row; } else preview = null; handle.highlight(preview); inspect(); },
    pick: onPick,
    note: onNote,
  });
  const key = home.join('|');
  if (key !== lastHome) {
    pz.fit(handle.box); lastHome = key;
    // on a phone the whole map is too small to read: start on the key, pinch or drag for the rest
    const w = svg.clientWidth;
    if (w && w < 640) pz.zoom(Math.min(2.4, 640 / w * 1.1));
  }
  handle.highlight(preview);
}

// a click moves home there (as in the book); on touch the first tap previews, the second moves
function onPick(t: MapTriangle, pointer: string) {
  if (pointer !== 'mouse' && preview !== t.row) {
    preview = t.row; noteSel = null; handle.highlight(preview); inspect();
    if (settings.sound) playMidi([voicing.bass, ...voiceLead(voicing, home, [t.row.root, t.row.kind] as [number, Kind]).voices.map(v => v.midi)]);
    return;
  }
  moveTo(t.row);
}

function moveTo(r: Row) {
  const to: Home = [r.root, r.kind as '' | 'm'];
  const label = r.chord + (r.alt ? ' / ' + r.alt : '');
  trail.push({ from: home, to, vl: r.vl, td: r.td12, label });
  voicing = voiceLead(voicing, home, to);
  if (settings.sound) playVoicing(voicing);
  setHome(to, false);
}

function onNote(n: MapNote) {
  noteSel = n; preview = null; handle.highlight(null); inspect();
  if (settings.sound) { const pc = fret([n.a, n.b]); playMidi([48 + pc + (pc < 4 ? 12 : 0)], 0, 0, 0.4); }
}

function setHome(h: Home, resetTrail: boolean) {
  home = h; preview = null; noteSel = null;
  if (resetTrail) { trail = []; voicing = rootVoicing(...h); }
  history.replaceState(null, '', `#${h[0]}${h[1]}`);
  syncPicker(); draw(); inspect(); showTrail(); showLegend();
}

// ---------------------------------------------------------------- the picker
NAMES.forEach((n, r) => {
  const b = H('button', { type: 'button', class: 'root', 'data-r': r }, n);
  b.addEventListener('click', () => { setHome([r, home[1]], true); if (settings.sound) playVoicing(voicing); });
  rootBtns.append(b);
});
(['', 'm'] as const).forEach(k => {
  const b = H('button', { type: 'button', 'data-k': k }, k ? 'minor' : 'major');
  b.addEventListener('click', () => { setHome([home[0], k], true); if (settings.sound) playVoicing(voicing); });
  kindBtns.append(b);
});
function syncPicker() {
  rootBtns.querySelectorAll<HTMLButtonElement>('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.r! === home[0])));
  kindBtns.querySelectorAll<HTMLButtonElement>('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === home[1])));
  scopeSel.value = String(settings.scope);
}
scopeSel.addEventListener('change', () => { settings.scope = +scopeSel.value; save(); draw(); });

// ---------------------------------------------------------------- the inspector
const fmtSigned = (from: string, to: string, cost: number) => {
  const d = mod(NAMES.indexOf(to) - NAMES.indexOf(from), 12);
  return cost ? `${cost} fret${cost > 1 ? 's' : ''} ${d <= 6 ? 'up' : 'down'}` : 'held';
};
const pcsOf = (h: [number, Kind]) => chord(...h).map(fret);
/** the chord's notes as the grid spells them (E♭m = E♭ G♭ B♭), keyed by pitch class */
const spelled = (h: [number, Kind]) => new Map(chord(...h).map(p => [fret(p), spell(...p)]));
const fbMarks = (h: [number, Kind], to: [number, Kind] | null): Mark[] => {
  const a = spelled(h), b = to ? spelled(to) : new Map<number, string>();
  return [...[...a].filter(([pc]) => !b.has(pc)).map(([pc, label]) => ({ pc, label, role: 'from' as const })),
    ...[...b].map(([pc, label]) => ({ pc, label, role: a.has(pc) ? 'held' as const : 'to' as const }))];
};

function inspect() {
  inspector.replaceChildren();
  const hn = name(...home), keyName = `${NAMES[home[0]]} ${home[1] ? 'minor' : 'major'}`;
  if (noteSel) {
    const n = noteSel, pc = fret([n.a, n.b]);
    inspector.append(
      H('h2', {}, n.names.join(' = ')),
      H('p', { class: 'sub' }, `in ${keyName}: ${n.vl} fret${n.vl === 1 ? '' : 's'} from the home root, tonal distance ${n.td12.toFixed(2)}`),
      fretboard([{ pc, role: 'to', label: n.names[0].split(' ')[0] }, ...fbMarks(home, null).filter(x => x.pc !== pc)], '#d69e2e'),
      H('p', { class: 'hint' }, `● every ${n.names[0].split(' ')[0]} on the neck · ○ the home chord ${hn}`));
    return;
  }
  if (!preview) {
    const keyRow = buildKeyLine();
    inspector.append(
      H('h2', {}, `Home: ${hn}`, H('span', { class: 'chip' }, keyName)),
      H('p', { class: 'sub' }, `Notes ${[...spelled(home).values()].join(' · ')}. The key’s chords: ${keyRow}.`),
      fretboard(fbMarks(home, null), '#fff'),
      H('p', { class: 'hint' }, matchMedia('(hover: hover)').matches
        ? 'Hover a chord to see the move from here; click it to go there and hear it. Click a note to hear it and find it on the neck.'
        : 'Tap a chord to see and hear the move; tap it again to go there. Tap a note to find it on the neck.'),
      playBtn(`Hear ${hn}`, () => playVoicing(voicing)));
    return;
  }
  const r = preview, to: [number, Kind] = [r.root, r.kind];
  const fill = colourOf(r.vl, r.td12, settings.enc), ink = inkOf(fill).startsWith('rgba(255') ? '#fff' : '#111827';
  const from = new Set(pcsOf(home)), toPcs = pcsOf(to), marks = fbMarks(home, to);
  const tdMoves = r.tdMoves.map(m => `${m.from} → ${m.to} (ratio limit ${m.limit}, ${m.cost.toFixed(2)} pure)`);
  inspector.append(
    H('h2', {}, `${hn} → ${r.chord}${r.alt ? ' / ' + r.alt : ''}`, r.key ? H('span', { class: 'chip' }, r.key) : '',
      H('span', { class: 'chip soft' }, ORDER[r.order])),
    H('div', { class: 'nums' },
      H('div', {}, H('b', {}, String(r.vl)), H('span', {}, 'VL · frets the fingers move')),
      H('div', {}, H('b', {}, r.td12.toFixed(2)), H('span', {}, `TD · how far the harmony moves (pure ${r.td.toFixed(2)})`))),
    H('ul', { class: 'moves' }, ...(r.vlMoves.length ? r.vlMoves.map(m => H('li', {}, `${m.from} → ${m.to}`, H('span', {}, fmtSigned(m.from, m.to, m.cost))))
      : [H('li', {}, 'no note moves')]),
      ...[...from].filter(p => toPcs.includes(p)).map(p => H('li', { class: 'held' }, spelled(home).get(p)!, H('span', {}, 'held')))),
    fretboard(marks, fill, ink),
    H('p', { class: 'hint' }, `○ ${hn} · ● ${r.chord} · ◉ held. ${r.group[0].toUpperCase() + r.group.slice(1)}.`),
    H('details', {}, H('summary', {}, 'Why this tonal distance?'),
      H('p', {}, `Each moving voice is priced by its interval’s odd limit on the lattice: ${tdMoves.join('; ') || 'nothing moves'}. `
        + `The map shows the 12-TET price of each fret step (etdFret), ${r.td12.toFixed(2)} in total. The arrows on the map trace these moves.`)),
    H('div', { class: 'row' },
      playBtn('Hear the move', () => { playVoicing(voicing); playVoicing(voiceLead(voicing, home, to), 0.9); }),
      goBtn(r)));
}
function goBtn(r: Row) {
  const b = H('button', { class: 'btn primary', type: 'button' }, `Go to ${r.chord}`);
  b.addEventListener('click', () => moveTo(r));
  return b;
}

function buildKeyLine() {
  return buildMap(home[0], home[1], 0).neighbourhood.filter(r => r.order === 0)
    .sort((a, b) => numOrder(a.key) - numOrder(b.key)).map(r => `${r.chord} (${r.key})`).join(', ');
}
const numOrder = (rn: string) => ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'].indexOf(rn.toLowerCase().replace('°', ''));

function playBtn(label: string, f: () => void) {
  const b = H('button', { class: 'btn play', type: 'button' }, '▶ ' + label);
  b.addEventListener('click', f);
  return b;
}

// ---------------------------------------------------------------- the progression trail
function showTrail() {
  trailBox.replaceChildren(H('h3', {}, 'Your progression'));
  if (!trail.length) { trailBox.append(H('p', { class: 'hint' }, 'Move around the map to build a progression. Each step shows VL | TD.')); return; }
  const tv = trail.reduce((s, x) => s + x.vl, 0), tt = trail.reduce((s, x) => s + x.td, 0);
  const line = H('ol', { class: 'chips' }, H('li', {}, name(...trail[0].from)));
  trail.forEach(s => line.append(H('li', {}, s.label, H('small', {}, `${s.vl} | ${s.td.toFixed(1)}`))));
  const back = H('button', { class: 'btn ghost', type: 'button' }, '↶ Back');
  back.addEventListener('click', () => { const s = trail.pop()!; replayVoicing(); setHome(s.from, false); });
  const clear = H('button', { class: 'btn ghost', type: 'button' }, 'Clear');
  clear.addEventListener('click', () => { trail = []; voicing = rootVoicing(...home); showTrail(); });
  trailBox.append(line, H('p', { class: 'sub' }, `${trail.length} move${trail.length > 1 ? 's' : ''} · total VL ${tv}, TD ${tt.toFixed(1)}`),
    H('div', { class: 'row' }, playBtn('Play it', playTrail), back, clear));
}
function replayVoicing() {          // the voicing after the remaining steps
  voicing = rootVoicing(...(trail[0]?.from ?? home));
  trail.forEach(s => { voicing = voiceLead(voicing, s.from, s.to); });
}
function playTrail() {
  let v = rootVoicing(...trail[0].from), t = 0;
  playVoicing(v, t);
  for (const s of trail) { v = voiceLead(v, s.from, s.to); t += 0.9; playVoicing(v, t); }
}

// ---------------------------------------------------------------- legend and settings
function showLegend() {
  const enc = settings.enc, q = enc.colour_by, [lo, hi] = PALETTE.range[q];
  const grad = Array.from({ length: 21 }, (_, i) => cmapAt(i / 20, enc)).join(', ');
  const bar = H('div', { class: 'bar', style: `background:linear-gradient(90deg, ${grad})` });
  if (q === 'td') ([[0, 5.5, 'near'], [5.5, 7.5, 'far'], [7.5, hi, 'remote']] as const).forEach(([a, b, s]) =>
    bar.append(H('span', { style: `left:${(a - lo) / (hi - lo) * 100}%;width:${(b - a) / (hi - lo) * 100}%` }, s)));
  const ticks = H('div', { class: 'ticks' });
  for (let x = Math.ceil(lo); x <= hi; x += q === 'td' ? 2 : 1) ticks.append(H('span', { style: `left:${(x - lo) / (hi - lo) * 100}%` }, x === hi ? `${x}+` : String(x)));
  const sw = (lv: number) => H('i', { style: lv ? `background:radial-gradient(rgba(0,0,0,.55) 1.1px, transparent 1.5px) 0 0 / ${10 / Math.sqrt(lv)}px ${10 / Math.sqrt(lv)}px, #c9ced6` : 'background:#c9ced6' });
  const lvls = levelsShown(enc);
  legend.replaceChildren(
    H('div', { class: 'cb' }, H('div', { class: 'k' }, q === 'td' ? 'Colour = TD, how far the harmony moves' : 'Colour = VL, how far the fingers move (frets)'), bar, ticks),
    H('div', { class: 'pats' }, H('div', { class: 'k' }, q === 'td' ? 'Dots = VL in frets (none while smooth, ≤ 2)' : 'Dots = TD band'),
      H('div', {}, ...levelText(enc).map((s, i) => H('span', { class: 'sw' }, sw(lvls[i]), s)))),
    H('div', { class: 'keys' },
      H('span', {}, H('b', { style: 'color:#d69e2e' }, '★'), ' home chord and root'),
      H('span', {}, H('i', { class: 'outline' }), ` the key (${home[1] ? 'natural minor' : 'major'})`),
      H('span', {}, H('i', { class: 'tt' }), ' the key’s tritone'),
      H('span', {}, H('i', { class: 'fade' }), ' faded: a repeat of a chord shown elsewhere'),
      H('span', {}, '— 5th or major 3rd · ⋯ minor 3rd'),
      H('span', {}, 'chord: name (numeral), VL | TD · note: name (degree), VL | TD from the root')));
}

function buildSettings() {
  const enc = settings.enc;
  const mk = <K extends keyof Encoding>(key: K, opts: [string, string][]) => {
    const s = H('select', {});
    opts.forEach(([v, l]) => s.append(H('option', { value: v }, l)));
    s.value = String(enc[key]);
    s.addEventListener('change', () => { (enc as unknown as Record<string, unknown>)[key] = s.value === 'true' ? true : s.value === 'false' ? false : s.value; save(); draw(); inspect(); showLegend(); });
    return s;
  };
  const reset = H('button', { class: 'btn ghost', type: 'button' }, 'Reset');
  reset.addEventListener('click', () => { settings.enc = { ...DEFAULT_ENCODING }; save(); buildSettings(); draw(); inspect(); showLegend(); });
  settingsPanel.replaceChildren(
    H('label', {}, 'Colour shows ', mk('colour_by', [['td', 'TD: how far the harmony moves'], ['vl', 'VL: how far the fingers move']])),
    H('label', {}, 'Colour map ', mk('cmap', Object.entries(PALETTE.cmaps).map(([k, v]) => [k as CmapKey, v.label]))),
    H('label', {}, 'Direction ', mk('reverse', [['false', 'near = first colour'], ['true', 'reversed']])),
    H('label', {}, 'Colour the notes ', mk('note_colour', [['false', 'off'], ['true', 'on']])),
    reset);
}
settingsBtn.addEventListener('click', () => {
  const open = settingsPanel.hidden; settingsPanel.hidden = !open; settingsBtn.setAttribute('aria-expanded', String(open));
});
const syncSound = () => { soundBtn.textContent = settings.sound ? '🔊 Sound on' : '🔇 Sound off'; };
soundBtn.addEventListener('click', () => { settings.sound = !settings.sound; save(); syncSound(); });

function howTo() {
  return H('details', { class: 'howto' }, H('summary', {}, 'How to read the map'),
    H('div', {},
      H('p', {}, H('b', {}, 'The grid. '), 'One step right is a perfect fifth (C → G, 7 frets). One step up the slant is a major third (C → E, 4 frets). The dotted slant down is a minor third (C → E♭, 3 frets). Every edge is drawn at its true tonal distance, so close on the page means close to the ear.'),
      H('p', {}, H('b', {}, 'Triangles are chords. '), '▲ is a major triad, ▼ a minor triad. Two triangles that share an edge share two notes: these are the smoothest changes on the guitar.'),
      H('p', {}, H('b', {}, 'The key. '), 'The six triangles inside the bold outline are the key’s chords (I ii iii IV V vi). The red band is its diminished chord, built on the tritone.'),
      H('p', {}, H('b', {}, 'Two distances. '), 'VL counts the frets your fingers move when each note goes to its nearest note in the next chord. TD measures how far the harmony travels on the grid. A move can be easy for the hand but far for the ear (C → A♭: VL 2, TD 4.7 on the guitar) or the reverse.'),
      H('p', {}, H('b', {}, 'Try this. '), 'From C, walk C → Am → F → G → C and watch the total. Then try C → E → A → D → G → C, a chain of secondary dominants. Then the “3rd order” chords, F♯ and E♭m, which share no note with the key.')));
}

// ---------------------------------------------------------------- go
window.addEventListener('hashchange', () => { const h = parseHash(); if (h && (h[0] !== home[0] || h[1] !== home[1])) setHome(h, true); });
window.addEventListener('resize', () => draw());
buildSettings(); syncSound(); setHome(home, true);
