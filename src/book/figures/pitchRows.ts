// Rows of harmonics on one line of pitch (log frequency), as Chapter 1's harmonic rows draw one note's: a row per note,
// a tick per harmonic, and between two rows the harmonics that meet (lit) or nearly meet (their gap, with the beat
// drawn as its swell at the true rate, or marked rough when it is too fast to be heard as a swell). Shared by
// two-notes, triad-family and twelve-ties; each pair drawn can be clicked to hear those two harmonics alone.
import { S } from '../../view/svg';
import { LIT_HZ, NEAR_CENTS, SWELL_MAX, ct, type Pair } from '../tuning';
import { lanes, logX, pressable, swell, textW } from './kit';

export interface Row { f: number; n: number; name: string; y: number; /** harmonics left out (1-based) */ off?: Set<number>; cls?: string }
/** two rows compared: every pair that meets or nearly meets, or one pair only (a tie: [i, j]) */
export interface Compare { a: number; b: number; only?: [number, number] }
export interface DrawnPair extends Pair { a: number; b: number }

/** the pairs between rows, as drawn */
export function rowPairs(rows: Row[], cmp: Compare[]): DrawnPair[] {
  const out: DrawnPair[] = [];
  for (const c of cmp) {
    const A = rows[c.a], B = rows[c.b];
    const one = (i: number, j: number) => { const f1 = i * A.f, f2 = j * B.f, gap = ct(f2 / f1);
      return { i, j, f1, f2, gap, lit: Math.abs(f2 - f1) < LIT_HZ, beat: Math.abs(f2 - f1), a: c.a, b: c.b }; };
    if (c.only) { out.push(one(...c.only)); continue; }
    for (let i = 1; i <= A.n; i++) for (let j = 1; j <= B.n; j++) {
      if (A.off?.has(i) || B.off?.has(j)) continue;
      const p = one(i, j);
      if (p.lit || Math.abs(p.gap) < NEAR_CENTS) out.push(p);
    }
  }
  return out;
}

export interface RowsOpts { x0: number; x1: number; f0: number; f1: number; /** label the harmonic numbers of every tick, or only of those in a pair */ numbers: 'all' | 'paired';
  onPair?: (p: DrawnPair) => void; axisY: number; axisHz: number[] }

/** draw the rows into g (cleared first); returns the pairs drawn */
export function drawRows(g: SVGGElement, rows: Row[], cmp: Compare[], o: RowsOpts): DrawnPair[] {
  g.replaceChildren();
  const X = logX(o.f0, o.f1, o.x0, o.x1), ps = rowPairs(rows, cmp), inPair = new Set(ps.flatMap(p => [`${p.a}:${p.i}`, `${p.b}:${p.j}`]));
  // the pitch line, its octaves marked in hertz
  g.append(S('line', { x1: o.x0 - 6, y1: o.axisY, x2: o.x1 + 6, y2: o.axisY, class: 'book-axis' }));
  // (hertz said once, on the last label; a label that would touch its neighbor is left out)
  const ax = o.axisHz.map((f, i) => ({ f, t: i === o.axisHz.length - 1 ? `${f} Hz` : String(f), x: X(f), w: 0 }));
  ax.forEach(a => { a.w = textW(a.t, 12); });
  const al = lanes(ax, 1, 4);
  ax.forEach((a, i) => { g.append(S('line', { x1: a.x, y1: o.axisY, x2: a.x, y2: o.axisY + 5, class: 'book-axis' }));
    if (al[i] >= 0) g.append(S('text', { x: a.x, y: o.axisY + 18, 'text-anchor': 'middle', class: 'book-small' }, a.t)); });
  // the pairs: a lit band where two harmonics meet, a bracket with the beat where they nearly meet
  const labels: { x: number; w: number; p: DrawnPair; t: string }[] = [];
  for (const p of ps) {
    const ra = rows[p.a], rb = rows[p.b], xa = X(p.f1), xb = X(p.f2), top = Math.min(ra.y, rb.y), bot = Math.max(ra.y, rb.y);
    const pg = S('g', { class: 'book-pair' + (p.lit ? ' lit' : ' near'), 'data-pair': `${p.a}.${p.i}-${p.b}.${p.j}`, 'data-beat': p.beat.toFixed(2) });
    const [ya, yb] = ra.y < rb.y ? [top, bot] : [bot, top];
    pg.append(S('line', { x1: xa, y1: ya, x2: xb, y2: yb, class: p.lit ? 'book-meet' : 'book-miss' }));
    // (a wide clear stroke takes the click)
    pg.append(S('line', { x1: xa, y1: ya, x2: xb, y2: yb, stroke: 'transparent', 'stroke-width': 14 }));
    if (o.onPair) pressable(pg, `Harmonic ${p.i} of ${ra.name} and harmonic ${p.j} of ${rb.name}: ${p.lit ? 'they meet' : `${p.beat.toFixed(1)} beats a second`}. Play them`, () => o.onPair!(p));
    g.append(pg);
    if (!p.lit) { const t = p.beat < SWELL_MAX ? `${p.beat.toFixed(1)}/s` : 'rough'; labels.push({ x: (xa + xb) / 2, w: Math.max(textW(t, 12), 34), p, t }); }
  }
  // the beats' labels between the rows, in lanes so none overlaps; each with its swell (or a rough mark) under it
  const order = labels.map((l, i) => i).sort((u, v) => labels[u].x - labels[v].x), lane = lanes(order.map(i => labels[i]), 2, 6);
  order.forEach((li, k) => {
    const l = labels[li], L = lane[k]; if (L < 0) return;
    const ra = rows[l.p.a], rb = rows[l.p.b], mid = (ra.y + rb.y) / 2 + (L ? 22 : -8);
    const lg = S('g', { class: 'book-beat', 'pointer-events': 'none' });
    lg.append(S('rect', { x: l.x - l.w / 2 - 3, y: mid - 12, width: l.w + 6, height: 26, rx: 5, class: 'book-labelbg' }),
      S('text', { x: l.x, y: mid, 'text-anchor': 'middle', class: 'book-small book-beatnum' }, l.t));
    if (l.p.beat < SWELL_MAX) lg.append(swell(l.x - l.w / 2, mid + 7, l.w, 8, l.p.beat, 1));
    else lg.append(S('path', { d: Array.from({ length: 5 }, (_, i) => `M${(l.x - l.w / 2 + i * l.w / 5).toFixed(1)} ${mid + 11}l${(l.w / 6).toFixed(1)} -7`).join(''), class: 'book-rough' }));
    g.append(lg);
  });
  // the rows: a tick per harmonic, its number, the note's name at the left
  rows.forEach((r, k) => {
    const rg = S('g', { class: 'book-hrow' + (r.cls ? ` ${r.cls}` : ''), 'data-row': k });
    rg.append(S('text', { x: o.x0 - 12, y: r.y + 4, 'text-anchor': 'end', class: 'book-note' }, r.name));
    rg.append(S('line', { x1: X(r.f) - 2, y1: r.y, x2: o.x1, y2: r.y, class: 'book-rowline' }));
    const nums: { x: number; w: number; n: number }[] = [];
    for (let n = 1; n <= r.n; n++) {
      const x = X(n * r.f); if (x > o.x1 + 1) break;
      const off = r.off?.has(n), on = inPair.has(`${k}:${n}`);
      rg.append(S('line', { x1: x, y1: r.y - 9, x2: x, y2: r.y + 9, class: 'book-htick' + (off ? ' off' : '') + (on ? ' on' : ''), 'data-n': n }));
      if (o.numbers === 'all' || on) nums.push({ x, w: textW(String(n), 11.5), n });
    }
    // (the numbers outside the pair of rows: over the top row, under the others; where two would touch, the higher drops)
    const above = k === 0, ln = lanes(nums, 1, 2);
    nums.forEach((u, i) => { if (ln[i] >= 0) rg.append(S('text', { x: u.x, y: above ? r.y - 14 : r.y + 24, 'text-anchor': 'middle', class: 'book-small book-hnum' + (r.off?.has(u.n) ? ' dim' : '') }, String(u.n))); });
    g.append(rg);
  });
  return ps;
}
