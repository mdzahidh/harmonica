// The book's interval table (F37, docs/BOOK_FIGURES-F37.md): thirteen rows, the frets 0 to 12 above a root, in the
// order of a player's questions, each row's numbers from intervalRows() (never retyped). A click on a row (or its play
// button, or Enter / Space on the focused row) plays the root with the pure note, a short gap, then the root with the
// fretted note, lighting the cell each half comes from; a second click stops. Sub-lines play their own ratio against
// the same fret.
import { H, NS } from '../../view/svg';
import { BRIDGE, pluck } from '../modes';
import { play, type Playing } from '../sound';
import type { Step } from '../listen';
import { PLAY, fretSide, intervalRows, type IntervalRow, type Reading } from '../intervals';
import './intervalTable.css';

const svg = (path: string) => {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 16 16'); s.setAttribute('width', '14'); s.setAttribute('height', '14'); s.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', path); p.setAttribute('fill', 'currentColor');
  s.append(p);
  return s;
};
const PLAY_D = 'M4 2.5 L13.5 8 L4 13.5 Z', STOP_D = 'M3.5 3.5 H12.5 V12.5 H3.5 Z';

const tone = () => pluck(BRIDGE);
const silent = (dur: number): Step => ({ amps: tone().map(() => 0), dur });
/** the three voices of one play: the root throughout, the pure note in the first half, the fretted note in the second */
export function voices(r: Reading): { f1: number; steps: Step[] }[] {
  const { half, gap } = PLAY;
  return [
    { f1: r.hz.root, steps: [{ amps: tone(), dur: half }, silent(gap), { amps: tone(), dur: half }] },
    { f1: r.hz.pure, steps: [{ amps: tone(), dur: half }] },
    { f1: r.hz.fret, steps: [silent(half + gap), { amps: tone(), dur: half }] },
  ];
}

const num = (s: string, extra = '') => H('span', { class: `it-num${extra}` }, s);
const pair = ([a, b]: [number, number]) => `${a} : ${b}`;

export function intervalTable(params: Record<string, string> = {}): HTMLElement & { dispose(): void } {
  const rows = intervalRows(params.root || 'C');
  const table = H('table', { class: 'it-table' });
  const head = ['Frets', 'Degree', 'Interval', 'Pure ratio', 'Tie', 'The fret', 'TD₁₂', 'Scale'];
  table.append(H('thead', {}, H('tr', {}, ...head.map((h, i) => H('th', {
    scope: 'col', class: `it-c${i + 1}`,
    ...(h === 'TD₁₂' ? { title: 'the app’s own measure, not a standard unit' } : {}),
  }, h)))));
  const body = H('tbody', {});
  table.append(body);

  type Line = { tr: HTMLTableRowElement; btn: HTMLButtonElement; say: HTMLElement; ratioCell: HTMLElement; fretCell: HTMLElement; r: Reading; exact: boolean };
  const lines: Line[] = [];
  let current: { line: Line; handles: Playing[]; timers: number[] } | null = null;

  const setIcon = (b: HTMLButtonElement, on: boolean) => { b.replaceChildren(svg(on ? STOP_D : PLAY_D)); b.setAttribute('aria-label', on ? 'Stop' : 'Play'); b.title = on ? 'Stop' : 'Play'; };
  const light = (l: Line, phase: 'pure' | 'fret' | null) => {
    l.ratioCell.classList.toggle('it-lit', phase === 'pure');
    l.fretCell.classList.toggle('it-lit', phase === 'fret');
    l.say.textContent = phase ? (l.exact ? 'exact' : phase) : '';
    l.say.classList.toggle('on', !!phase);
  };
  const stop = () => {
    if (!current) return;
    const { line, handles, timers } = current;
    timers.forEach(t => clearTimeout(t)); handles.forEach(h => h.stop());
    light(line, null); setIcon(line.btn, false); line.tr.classList.remove('it-playing'); line.tr.setAttribute('aria-pressed', 'false');
    current = null;
  };
  const start = (l: Line) => {
    const handles = voices(l.r).map(v => play(v.steps, v.f1));
    const ms = (s: number) => Math.round(s * 1000), { half, gap } = PLAY;
    const timers = [
      window.setTimeout(() => light(l, null), ms(half)),
      window.setTimeout(() => light(l, 'fret'), ms(half + gap)),
      window.setTimeout(stop, ms(2 * half + gap)),
    ];
    current = { line: l, handles, timers };
    light(l, 'pure'); setIcon(l.btn, true); l.tr.classList.add('it-playing'); l.tr.setAttribute('aria-pressed', 'true');
  };
  const toggle = (l: Line) => { const again = current?.line === l; stop(); if (!again) start(l); };

  const line = (tr: HTMLTableRowElement, btn: HTMLButtonElement, say: HTMLElement, ratioCell: HTMLElement, fretCell: HTMLElement, r: Reading, exact: boolean) => {
    const l: Line = { tr, btn, say, ratioCell, fretCell, r, exact };
    lines.push(l);
    tr.tabIndex = 0;
    tr.setAttribute('aria-pressed', 'false');
    tr.addEventListener('click', () => toggle(l));
    tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(l); } });
    return l;
  };
  const playCell = (fretText: string | null) => {
    const btn = H('button', { type: 'button', class: 'it-play', tabindex: '-1' });
    setIcon(btn, false);
    const say = H('span', { class: 'it-say', 'aria-live': 'polite' });
    const td = H('td', { class: 'it-c1' }, H('span', { class: 'it-fretbox' }, btn, fretText !== null ? num(fretText) : ''), say);
    return { td, btn, say };
  };
  const ratioTd = (r: Reading) => H('td', { class: 'it-c4 it-r' }, num(`${r.ratio[0]}/${r.ratio[1]}`), H('small', { class: 'it-cents' }, `${r.cents.toFixed(1)}¢`));
  const tieTd = (r: Reading) => H('td', { class: 'it-c5' }, H('span', { class: 'it-num it-pair' }, pair(r.folded)), H('small', { class: 'it-mark' }, r.mark));
  const fretTd = (r: Reading) => H('td', { class: `it-c6 it-r it-${fretSide(r.gap)}` }, r.fretWords);

  for (const row of rows as IntervalRow[]) {
    const span = String(1 + row.subs.length), tint = row.scale ? ` it-${row.scale}` : '';
    const tr = H('tr', { class: `it-row${tint}`, 'data-fret': row.fret });
    const { td: c1, btn, say } = playCell(String(row.fret));
    tr.append(c1,
      H('td', { class: 'it-c2' }, H('span', { class: 'it-deg' }, row.degree), row.note ? H('small', { class: 'it-note' }, row.note) : ''),
      H('td', { class: 'it-c3' }, row.interval),
      ratioTd(row), tieTd(row), fretTd(row),
      H('td', { class: 'it-c7 it-r', rowspan: span }, num(row.td12)),
      H('td', { class: 'it-c8', rowspan: span }, row.scale));
    body.append(tr);
    const main = line(tr, btn, say, tr.children[3] as HTMLElement, c1, row, Math.abs(row.gap) < 0.05);
    for (const s of row.subs) {
      const sr = H('tr', { class: `it-sub${tint}`, 'data-fret': row.fret });
      const p = playCell(null);
      sr.append(p.td, H('td', { class: 'it-c2 it-label', colspan: '2' }, s.label), ratioTd(s), tieTd(s), fretTd(s));
      body.append(sr);
      line(sr, p.btn, p.say, sr.children[2] as HTMLElement, main.fretCell, s, false);
    }
  }

  const swatch = (k: string) => H('span', { class: `it-swatch it-${k}`, 'aria-hidden': 'true' });
  const legend = H('p', { class: 'it-legend' },
    H('span', {}, swatch('both'), 'both scales'), H('span', {}, swatch('major'), 'major only'), H('span', {}, swatch('minor'), 'natural minor only'));
  const el = Object.assign(H('div', { class: 'it-fig' }, H('div', { class: 'it-scroll' }, table), legend), { dispose: stop });
  return el;
}
