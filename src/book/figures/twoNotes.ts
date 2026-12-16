// Figure 2a, two notes: a lower and an upper note's harmonics on one line of pitch. Where a harmonic of one meets a
// harmonic of the other the pair is lit; a near-miss shows its beat, drawn at its true rate. The reader slides the
// upper note from the unison to the octave (it settles on the pure intervals, or on the frets), plays both notes (the
// upper one glides as the slider moves), clicks a pair to hear those two harmonics alone, and can make both notes
// plain tones (harmonic 1 only).
import { H, S } from '../../view/svg';
import { STOPS, ct, ratioText, signed, val, type Stop } from '../tuning';
import { plain, tone, type Voice } from '../listen';
import type { Held } from '../sound';
import { choice, frame, playButton, readout, svgBox, whenHidden, bar } from './kit';
import { drawRows, type Row } from './pitchRows';
import type { BookState } from './state';
import type { Level } from '../book';

/** the lower note: A4, the top string's 5th fret. (Not the open A: from about 330 Hz up the half step is the roughest
 *  of the twelve whatever the number of harmonics, plain tones included; at 110 Hz a whole step is as rough.) */
export const LOW = 440, LOW_NAME = 'A4', N_LOW = 9, N_UP = 8;
const W = 640, HT = 212, X0 = 60, X1 = 620;
/** the upper note's name over A at each stop (the tritone as 45/32 is an augmented 4th: D♯) */
const NAME: Record<string, string> = { unison: 'A', 'half-step': 'B♭', M2: 'B', m3: 'C', M3: 'C♯', '4th': 'D', tritone: 'D♯', '5th': 'E', m6: 'F', M6: 'F♯', m7: 'G', M7: 'G♯', octave: 'A' };
/** abbreviations for the stops, as players write them (from Intermediate: Chapter 5 explains P, M and m; a Beginner
 *  reads the words the chapter uses: 5th, major 3rd, half step) */
const ABBR: Record<string, string> = { unison: 'P1', 'half-step': 'm2', M2: 'M2', m3: 'm3', M3: 'M3', '4th': 'P4', tritone: 'TT', '5th': 'P5', m6: 'm6', M6: 'M6', m7: 'm7', M7: 'M7', octave: 'P8' };

/** the upper note at a stop: pure, or on its fret */
export const upperAt = (s: Stop, pure: boolean) => (pure ? LOW * val(s.ratio) : LOW * 2 ** (s.frets / 12));
/** the stop a slider position (cents) settles on, if one is within 12¢ */
export const settle = (c: number, pure: boolean) => STOPS.find(s => Math.abs((pure ? ct(val(s.ratio)) : s.frets * 100) - c) < 12) ?? null;
/** the two notes' voices: string tones (9 and 8 harmonics), or plain tones */
/** what a stop's button reads at a level */
export const stopLabel = (s: Stop, level: Level) => (level === 'beginner' ? s.name : ABBR[s.id]);
export const twoVoices = (up: number, one: boolean): Voice[] => (one ? [plain(LOW), plain(up)] : [tone(LOW, N_LOW), tone(up, N_UP)]);

export function twoNotes(st: BookState, params: Record<string, string>, level: Level = 'intermediate'): HTMLElement {
  let stop: Stop | null = STOPS.find(s => s.id === (params.upper ?? '5th')) ?? STOPS[7], pure = true, one = false;
  let c = ct(val(stop.ratio));
  let held: Held[] | null = null;
  const up = () => LOW * 2 ** (c / 1200);

  const svg = svgBox(W, HT, 'Two notes’ harmonics on one line of pitch: where they meet, and where they nearly meet and beat', 'book-two');
  const g = S('g'); svg.append(g);
  const slider = H('input', { type: 'range', min: '0', max: '1200', step: '0.1', class: 'book-range', 'aria-label': 'The upper note, in cents above the lower' }) as HTMLInputElement;
  const stops = H('div', { class: 'book-stops', role: 'group', 'aria-label': 'Intervals' });
  const stopBtns = STOPS.map(s => {
    const b = H('button', { type: 'button', 'data-stop': s.id, title: s.name, 'aria-label': s.name }, stopLabel(s, level));
    b.addEventListener('click', () => { stop = s; c = pure ? ct(val(s.ratio)) : s.frets * 100; update(); });
    return b;
  });
  stops.append(...stopBtns);
  const out = readout();
  const playing = () => held !== null;
  const quiet = () => { held?.forEach(h => h.stop()); held = null; pb.sync(); };
  const pb = playButton('Play both', () => {
    if (held) { quiet(); return; }
    st.quiet();
    const [a, b] = twoVoices(up(), one);
    held = [st.drone([a], 0.5), st.drone([b], 0.5)];
    const t = window.setTimeout(quiet, 30000); st.onDispose(() => clearTimeout(t));
    pb.sync();
  }, playing);
  st.onDispose(whenHidden(svg, quiet));
  const mode = choice('Tuning', [['pure', 'Pure'], ['frets', 'On the frets']], 'pure', v => {
    pure = v === 'pure';
    if (stop) c = pure ? ct(val(stop.ratio)) : stop.frets * 100;
    update();
  });
  const plainSw = choice('Harmonics', [['all', 'All harmonics'], ['one', 'One harmonic each']], 'all', v => { one = v === 'one'; if (held) { quiet(); } update(); });
  slider.addEventListener('input', () => {
    const raw = +slider.value, s = settle(raw, pure);
    stop = s; c = s ? (pure ? ct(val(s.ratio)) : s.frets * 100) : raw;
    update();
  });
  // the arrow keys step from stop to stop (a 0.1¢ step would only settle back on the stop it left)
  slider.addEventListener('keydown', e => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const at = (s: Stop) => (pure ? ct(val(s.ratio)) : s.frets * 100);
    const next = dir > 0 ? STOPS.find(s => at(s) > c + 0.05) : [...STOPS].reverse().find(s => at(s) < c - 0.05);
    if (!next) return;
    stop = next; c = at(next);
    update();
  });

  function update() {
    slider.value = c.toFixed(1);
    stopBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(STOPS[i] === stop)));
    const u = up();
    held?.[1].tune(u);
    const rows: Row[] = [
      { f: u, n: one ? 1 : N_UP, name: stop ? NAME[stop.id] : 'upper', y: 52 },
      { f: LOW, n: one ? 1 : N_LOW, name: LOW_NAME, y: 140 },
    ];
    drawRows(g, rows, [{ a: 0, b: 1 }], { x0: X0, x1: X1, f0: LOW / 1.1, f1: LOW * 2 / 0.11, numbers: 'all', axisY: 180, axisHz: [1, 2, 4, 8, 16].map(k => k * LOW),
      onPair: p => { quiet(); st.voice([{ amps: [], dur: 3, voices: [plain(p.f1), plain(p.f2)] }]); } });
    const fret = Math.round(c / 100);
    out.textContent = stop
      ? `${u.toFixed(2)} Hz: ${pure ? `a pure ${stop.name}, ${ratioText(stop.ratio)}, ${ct(val(stop.ratio)).toFixed(1)}¢` : `the ${stop.name} on the frets, ${stop.frets * 100}¢`}`
        + (pure && stop.frets % 12 ? `; its fret is ${stop.frets * 100}¢, pure minus fret ${signed(ct(val(stop.ratio)) - stop.frets * 100)}¢` : '')
      : `${u.toFixed(2)} Hz, ${c.toFixed(1)}¢ above ${LOW_NAME} (nearest fret: ${fret})`;
    pb.sync();
  }
  update();
  return frame('book-fig-twonotes', svg, slider, stops, bar(pb.el, mode.el, plainSw.el), out);
}
