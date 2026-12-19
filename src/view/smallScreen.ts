// The small-screen notice (F86): this version is made for a laptop or a desktop (F21: the phone is not in it). On a
// screen or a window clearly too small for it, a plain notice covers the app at once and says, in one breath, what it
// needs: on a phone or a small tablet, a bigger screen; on a big screen in a narrow window, a bigger window (the notice
// goes as soon as the window is big enough). "Continue anyway" lets a curious visitor in, for the rest of the visit.
import { H, S } from './svg';

/** clearly too small: the app is checked down to 1280 × 690 and 1366 × 650 (a browser's bars take some height), so a
 *  laptop's window never sees the notice */
export const TOO_NARROW = 1100, TOO_SHORT = 560;
const KEY = 'tonnetz-small-screen-ok';

/** a laptop, drawn in the text's color */
const laptop = () => {
  const s = S('svg', { viewBox: '0 0 48 36', width: 56, height: 42, 'aria-hidden': 'true' });
  s.append(S('rect', { x: 8, y: 4, width: 32, height: 22, rx: 2.5, fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4 }),
    S('path', { d: 'M3 30h42l-3 3H6z', fill: 'currentColor' }));
  return s;
};

export function smallScreenNotice() {
  const title = H('h2', { id: 'ss-title' }), text = H('p', {});
  const go = H('button', { type: 'button', class: 'ss-go' }, 'Continue anyway');
  const el = H('div', { class: 'small-screen', role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'ss-title', hidden: '' },
    H('div', { class: 'ss-card' }, laptop(), title, text, go));
  const ok = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; } };
  const sync = () => {
    const small = innerWidth < TOO_NARROW || innerHeight < TOO_SHORT;
    el.hidden = !small || ok();
    document.documentElement.classList.toggle('ss-on', !el.hidden);
    // a big screen in a small window: the window is what to change
    const bigScreen = screen.width >= 1280 && screen.height >= 720;
    title.textContent = bigScreen ? 'Make this window bigger' : 'Tonnetz needs a bigger screen';
    text.textContent = bigScreen ? 'Tonnetz needs at least 1280 × 720.' : 'Open it on a laptop or desktop: at least 1280 × 720, best at 1920 × 1080.';
  };
  go.addEventListener('click', () => { try { sessionStorage.setItem(KEY, '1'); } catch { /* no storage */ } sync(); });
  addEventListener('resize', sync);
  document.body.append(el);
  sync();
}
