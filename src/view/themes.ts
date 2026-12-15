// The themes (F15): each a set of values for the design tokens in style.css (the others in themes.css). Nouveau is the
// default, Zahid's choice (F22, 2026-12-15); the others are offered by a small switcher in the development build (or with ?themes in the address) until one is
// chosen, when the rest and the switcher go. A theme dresses the app; the colors that carry meaning are not its.
import { H, forgetTokens } from './svg';

export const THEMES = [
  { id: 'studio', name: 'Studio', about: 'Cool white, navy ink, one blue: the base the other themes override' },
  { id: 'score', name: 'Score', about: 'An engraved score: ivory, sepia, Palatino titles, small capitals' },
  { id: 'lamer', name: 'La Mer', about: 'Hokusai’s wave, on Debussy’s La Mer: washi paper, Prussian blue, Mincho titles' },
  { id: 'bauhaus', name: 'Bauhaus', about: 'Kandinsky, who painted music: white, black, cobalt, Futura, square corners' },
  { id: 'nouveau', name: 'Nouveau', about: 'Mucha’s Paris of Debussy and Satie: cream, sage, gold lines, Cochin italics' },
  { id: 'bluenote', name: 'Blue Note', about: 'The jazz covers: cream stock, deep teal, heavy condensed capitals' },
] as const;
export type ThemeId = (typeof THEMES)[number]['id'];
const KEY = 'tonnetz-theme';
/** the theme the app opens on (F22) */
export const DEFAULT_THEME: ThemeId = 'nouveau';

/** whether the switcher is offered: in development, or when the address asks for it */
export const themesOn = (dev: boolean, search: string) => { const q = new URLSearchParams(search); return dev || q.has('themes') || q.has('theme'); };

/** the theme to start with, where the switcher is on: the one the address names (?theme=nouveau), else the one picked
 *  before; else the default */
export function startTheme(on: boolean, stored: string | null, asked: string | null = null): ThemeId {
  const ok = (x: string | null) => THEMES.some(t => t.id === x);
  return !on ? DEFAULT_THEME : ok(asked) ? (asked as ThemeId) : ok(stored) ? (stored as ThemeId) : DEFAULT_THEME;
}

/** show a theme: its tokens take over, and onChange redraws what was drawn with the last theme's values */
export function applyTheme(id: ThemeId, onChange?: () => void) {
  document.documentElement.dataset.theme = id; forgetTokens(); onChange?.();
  try { localStorage.setItem(KEY, id); } catch { /* no storage */ }
}

/** set the theme at start, before anything is drawn (the map reads its tokens' values as it draws); with the switcher
 *  on, return it (a small segmented control, fixed at the bottom right). redraw: called after a pick, never at start */
export function initThemes(dev: boolean, redraw: () => void): HTMLElement | null {
  let stored: string | null = null;
  try { stored = localStorage.getItem(KEY); } catch { /* no storage */ }
  const on = themesOn(dev, location.search), cur = startTheme(on, stored, new URLSearchParams(location.search).get('theme'));
  document.documentElement.dataset.theme = cur; forgetTokens();
  if (!on) return null;
  const btns = THEMES.map(t => {
    const b = H('button', { type: 'button', 'data-theme-id': t.id, 'aria-pressed': String(t.id === cur), title: t.about }, t.name);
    b.addEventListener('click', () => { applyTheme(t.id, redraw); btns.forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
    return b;
  });
  return H('div', { class: 'theme-switch', role: 'group', 'aria-label': 'Theme (development)' }, H('span', { class: 'k' }, 'Theme'), ...btns);
}
