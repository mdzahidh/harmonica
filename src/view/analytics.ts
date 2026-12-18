// Anonymous visit counts (Zahid, 2026-12-17): Umami Cloud, which sets no cookie and keeps nothing personal, so no
// consent banner is needed. It loads on the published site only: a local run, a test or a build served here sends
// nothing. One page view per visit (auto-tracking off: the map's address changes with every key, and that is not a
// visit), and a handful of named actions, for engagement.
export const PUBLISHED_HOST = 'mdzahidh.github.io';
export const UMAMI_SRC = 'https://cloud.umami.is/script.js';
export const UMAMI_ID = '4ebd4912-f238-42c8-b467-c32ce226011d';
/** The actions counted; nothing typed, picked or played is sent with them. */
export type Action = 'open-book' | 'view-key' | 'view-blues' | 'level-beginner' | 'level-intermediate' | 'level-advanced';

type Umami = { track: (event?: string) => void };
const umami = () => (globalThis as { umami?: Umami }).umami;

export function startCounting(host = location.hostname, doc: Document = document): boolean {
  if (host !== PUBLISHED_HOST || doc.querySelector(`script[src="${UMAMI_SRC}"]`)) return false;
  const s = doc.createElement('script');
  s.defer = true; s.src = UMAMI_SRC;
  s.setAttribute('data-website-id', UMAMI_ID);
  s.setAttribute('data-auto-track', 'false');
  s.setAttribute('data-domains', PUBLISHED_HOST);
  s.addEventListener('load', () => umami()?.track());
  doc.head.append(s);
  return true;
}

/** Counts an action; does nothing where the counter is not loaded (a local run, a test, a blocker). */
export function count(a: Action): void {
  try { umami()?.track(a); } catch { /* the counter never breaks the app */ }
}
