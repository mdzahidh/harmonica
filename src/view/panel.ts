// The chord panel: what a clicked triangle is, its three one-step moves, the V7 that resolves into
// it and its tritone substitute, and the keys it belongs to. Wording follows the book (Chapters 7–8).
import type { Row } from '../core/cd';
import { info } from './info';
import { dominantOf, functionOf, keysOf, moves, qualityName, stepWords, triadName, type Move, type Triad } from './theory';
import { H, S } from './svg';

export interface PanelEvents { go(m: Move): void; close(): void }

const signed = (f: number) => f === 0 ? 'held' : `${f > 0 ? '+' : '−'}${Math.abs(f)}`;
const closeIcon = () => {
  const s = S('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' });
  s.append(S('path', { d: 'M4 4l8 8M12 4l-8 8', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round' }));
  return s;
};
const sec = (title: string, infoKey: Parameters<typeof info>[0], ...body: Node[]) =>
  H('section', { class: 'psec' }, H('h3', {}, title, info(infoKey)), ...body);

export function renderPanel(box: HTMLElement, t: Triad | null, row: Row | null, ctx: { homeName: string; keyName: string }, ev: PanelEvents) {
  box.replaceChildren();
  if (!t) {
    box.append(H('p', { class: 'hint' }, 'Click a chord on the map to see how it moves.'));
    return;
  }
  const x = H('button', { type: 'button', class: 'pclose', 'aria-label': 'Close' }, closeIcon());
  x.addEventListener('click', ev.close);
  const rn = row?.key || '', fn = rn ? functionOf(rn) : '';
  const roles = t.kind ? ['root', '♭3rd', '5th'] : ['root', '3rd', '5th'];

  // the chord: name, place in the key, notes
  box.append(
    H('div', { class: 'phead' }, H('h2', {}, triadName(t), H('span', { class: 'sub' }, qualityName(t))), x),
    H('p', { class: 'pkey' },
      ...(row?.home ? [`Home chord, ${rn} of ${ctx.keyName}`] : rn ? [`${rn} in ${ctx.keyName}`] : [`Outside ${ctx.keyName}`]),
      ...(fn ? [' · ', H('span', { class: 'fn' }, fn), info('function')] : [])),
    H('p', { class: 'pnotes' }, ...t.names.flatMap((n, i) => [...(i ? [' · '] : []), H('b', {}, n), ` ${roles[i]}`])),
    ...(row && !row.home ? [H('p', { class: 'pdist' }, `From ${ctx.homeName}: `,
      H('b', {}, `VL ${row.vl}`), info('vl'), ' · ', H('b', {}, `TD ${row.td12.toFixed(2)}`), info('td'))] : []));

  // one-step moves, P R L, in the order of the edges' badges on the map
  const mv = moves(t).map(m => {
    const b = H('button', { type: 'button', class: 'move' },
      H('span', { class: 'badge' }, m.key),
      H('span', { class: 'mtxt' }, H('b', {}, `${m.name} → ${triadName(m.target)}`),
        H('small', {}, `keeps ${m.keeps.join('–')} · ${m.from} → ${m.to}, ${stepWords(m.frets)}`)));
    b.addEventListener('click', () => ev.go(m));
    return b;
  });
  box.append(sec('One-step moves', 'moves', H('div', { class: 'moves' }, ...mv)));

  // what resolves into it: V7, voice by voice, and its tritone substitute
  const d = dominantOf(t);
  const tbl = H('table', { class: 'voices' },
    H('thead', {}, H('tr', {}, H('th', {}, `${d.v7}`), H('th', {}, `→ ${triadName(t)}`), H('th', {}, 'frets'))),
    H('tbody', {}, ...d.voices.map(v => H('tr', { class: v.role === '3rd' || v.role === '7th' ? 'tt' : '' },
      H('td', {}, `${v.from} `, H('small', {}, v.role)), H('td', {}, v.to), H('td', {}, signed(v.frets))))));
  box.append(sec(`Resolved by ${d.v7}`, 'v7',
    H('p', {}, `${d.v7} = ${d.notes.join(' ')}. Its tritone `, H('b', { class: 'tt' }, `${d.tritone[0]}–${d.tritone[1]}`),
      ` closes in by two half steps${t.kind ? ' (the 7th falls a whole step into a minor 3rd)' : ''}, the red arrows on the map.`),
    tbl,
    H('p', { class: 'psub' }, H('b', {}, 'Tritone substitute '), info('sub'), H('br', {}),
      `${d.sub} = ${d.subNotes.join(' ')}: the same tritone, and the bass slides ${d.subNotes[0]} → ${t.names[0]} by one fret.`)));

  // the keys it belongs to
  const k = keysOf(t), fmt = (xs: { key: string; numeral: string }[], q: string) =>
    xs.map((x, i) => [...(i ? [' · '] : []), H('b', {}, `${x.key} ${q}`), ` (${x.numeral})`]).flat();
  box.append(sec('Keys with this chord', 'keys',
    H('p', { class: 'keys' }, ...fmt(k.major, 'major')), H('p', { class: 'keys' }, ...fmt(k.minor, 'minor'))));
}
