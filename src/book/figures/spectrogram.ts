// Figure 1c, the spectrogram, computed: time left to right, frequency up (linear, 0 to 1000 Hz), one line per
// harmonic, brighter where it is stronger (on a decibel scale, 48 dB from black to full). It draws what sounds: a
// pluck of the string figure, or a play button's notes, from the same strengths and the same loudness curve the
// sound uses; it runs while the note rings and then holds the finished picture.
import { H } from '../../view/svg';
import { DUR, F1, N, TAU } from '../modes';
import { envelope, length, stepAt, type Step } from '../listen';
import type { BookState } from './state';

const W = 640, HT = 230, L = 44, R = 14, T = 10, B = 30, FMAX = 1000, RANGE = 48;

export function spectrogram(st: BookState): HTMLElement {
  const cv = H('canvas', { class: 'book-spec', role: 'img', 'aria-label': 'A spectrogram of the note: time across, frequency up, one line per harmonic' });
  const box = H('div', { class: 'book-specbox' }, cv);
  // what the picture shows: the last thing that sounded (before any, a pluck where the string was last pulled), painted
  // a column at a time as it sounds, each column with the harmonics sounding then (a switch flipped mid-note shows)
  let steps: Step[] = [], painted = 0, last: unknown = undefined, key = '';
  const dims = () => ({ pw: W - L - R, ph: HT - T - B });
  const ctx = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(W * dpr), h = Math.round(HT * dpr);
    if (cv.width !== w) { cv.width = w; cv.height = h; }
    const g = cv.getContext('2d'); g?.setTransform(dpr, 0, 0, dpr, 0, 0); return g;
  };
  /** a fresh picture: the dark field and its axes */
  const start = (s: Step[]) => {
    steps = s; painted = 0;
    const g = ctx(); if (!g) return;
    const css = getComputedStyle(box), ink = css.getPropertyValue('--ink').trim() || '#2a2a22', mute = css.getPropertyValue('--mute').trim() || '#6b6a5a';
    const { pw, ph } = dims(), total = length(steps);
    g.clearRect(0, 0, W, HT); g.fillStyle = ink; g.fillRect(L, T, pw, ph);
    g.fillStyle = mute; g.font = '12px ' + (css.fontFamily || 'sans-serif'); g.textAlign = 'right'; g.textBaseline = 'middle';
    for (let f = 0; f <= FMAX; f += 250) g.fillText(f ? String(f) : '0 Hz', L - 6, T + ph - (f / FMAX) * ph);
    g.textAlign = 'center'; g.textBaseline = 'top';
    const every = total > 6 ? 2 : 1;
    for (let x = 0; x <= total + 1e-9; x += every) g.fillText(x ? `${x}` : '0 s', L + (x / total) * pw, T + ph + 8);
  };
  /** the columns up to time `upTo`, with `on` the harmonics sounding */
  const paint = (upTo: number, on: (i: number) => boolean) => {
    const g = ctx(); if (!g) return;
    const { pw, ph } = dims(), total = length(steps), scale = Math.max(1e-9, ...steps.flatMap(x => x.amps.map(Math.abs)));
    const cols = Math.min(pw, Math.round((upTo / total) * pw));
    for (let c = painted; c < cols; c++) {
      const t = (c + 0.5) / pw * total, s = stepAt(steps, t); if (!s) continue;
      const env = envelope(t - s.t0, s.step.dur, TAU);
      for (let i = 0; i < N; i++) {
        const a = s.step.amps[i]; if (!a || !on(i)) continue;
        const k = 1 + 20 * Math.log10(Math.abs(a) / scale * env + 1e-12) / RANGE;
        if (k <= 0) continue;
        g.fillStyle = `rgba(250, 236, 196, ${Math.min(1, k).toFixed(3)})`;
        g.fillRect(L + c, T + ph - ((i + 1) * F1 / FMAX) * ph - 1.5, 1.2, 3);
      }
    }
    painted = Math.max(painted, cols);
  };
  const draw = (now: number) => {
    const e = st.event;
    if (e) {
      if (e !== last) { last = e; start(e.steps); }
      const s = st.now(now);
      paint(Math.min(length(e.steps), (now - e.at) / 1000), i => !s || s.amps[i] !== 0);
      return;
    }
    if (last === undefined) {   // nothing has sounded yet: the picture of a pluck where the string is pulled
      const a = st.amps(), k = a.map(x => x.toFixed(6)).join();
      if (k !== key) { key = k; start([{ amps: a, dur: DUR }]); paint(DUR, () => true); }
    }
    // (after a note, the picture holds: a note cut short keeps what it drew)
  };
  st.add({ el: box, draw });
  return box;
}
