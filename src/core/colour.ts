// The shared colour code (SPEC §7): a port of the colour half of CD, with the encoding passed in
// explicitly instead of read from a global. Locked defaults live in PALETTE.
import { PALETTE, type CmapKey } from './palette';

export interface Encoding {
  cmap: CmapKey;
  colour_by: 'td' | 'vl';
  reverse: boolean;
  note_colour: boolean;
}
export const DEFAULT_ENCODING: Encoding = {
  cmap: PALETTE.default.cmap as CmapKey, colour_by: PALETTE.default.colour_by as 'td' | 'vl',
  reverse: PALETTE.default.reverse, note_colour: PALETTE.default.note_colour,
};

const BANDS: [number, string][] = PALETTE.bands.map(([hi, b]) => [hi == null ? Infinity : hi, b]);
export const band = (t: number) => BANDS.find(([hi]) => t < hi)![1];
const hex2rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgb2hex = (c: number[]) => '#' + c.map(x => Math.round(x).toString(16).padStart(2, '0')).join('');

/** x in [0, 1] -> hex on the chosen map, linear in RGB between the 33 stops */
export function cmapAt(x: number, enc: Encoding): string {
  const st = PALETTE.cmaps[enc.cmap].stops, f = Math.min(1, Math.max(0, enc.reverse ? 1 - x : x)) * (st.length - 1);
  const i = Math.min(Math.floor(f), st.length - 2), c0 = hex2rgb(st[i]), c1 = hex2rgb(st[i + 1]);
  return rgb2hex(c0.map((v, j) => v + (c1[j] - v) * (f - i)));
}
const norm = (q: 'td' | 'vl', val: number) => { const [lo, hi] = PALETTE.range[q]; return (val - lo) / (hi - lo); };
export const colourOf = (v: number, t: number, enc: Encoding) =>
  cmapAt(norm(enc.colour_by, enc.colour_by === 'td' ? t : v), enc);
/** dot level 0–6: VL through vlDots (none while smooth), or the TD band (near 0, far 3, remote 6) in swap mode */
export const level = (v: number, t: number, enc: Encoding) => enc.colour_by === 'td'
  ? PALETTE.vlDots[Math.max(0, Math.min(PALETTE.vlDots.length - 1, Math.round(v)))]
  : [0, 3, 6][BANDS.findIndex(([hi]) => t < hi)];
const lum = (h: string) => { const [r, g, b] = hex2rgb(h).map(x => x / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const DARK_INK = 'rgba(0,0,0,0.42)', LIGHT_INK = 'rgba(255,255,255,0.62)';
export const inkOf = (h: string) => lum(h) > 0.45 ? DARK_INK : LIGHT_INK;
/** WCAG relative luminance, used for the note text on coloured notes */
export const relLum = (h: string) => {
  const c = hex2rgb(h).map(x => x / 255).map(u => u <= 0.03928 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const levelText = (enc: Encoding) => enc.colour_by === 'td'
  ? [`0–${PALETTE.smoothMax}`, ...PALETTE.vlDots.slice(PALETTE.smoothMax + 1).map((_, i) => String(PALETTE.smoothMax + 1 + i))]
  : ['near (TD₁₂ < 5.5)', 'far (TD₁₂ 5.5–7.5)', 'remote (TD₁₂ ≥ 7.5)'];
export const levelsShown = (enc: Encoding) => enc.colour_by === 'td' ? PALETTE.vlDots.slice(PALETTE.smoothMax) : [0, 3, 6];
export const ORDER = ['key', '1st order: shares an edge', '2nd order: shares a note', '3rd order: shares no note'];
