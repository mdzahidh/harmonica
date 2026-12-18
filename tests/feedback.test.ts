import { describe, expect, it } from 'vitest';
import { FIELD, FORM, briefBrowser, feedbackUrl, pageLine } from '../src/view/feedback';

const SAFARI = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15';
const CHROME = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36';
const EDGE = CHROME + ' Edg/141.0.0.0';
const FIREFOX = 'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 27_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1';

describe('PLAT-7: feedback goes to the form, filled in with what the user was looking at', () => {
  it('the report names the view, the key, the level, what is picked and the address that reopens it', () => {
    expect(pageLine({ view: 'key', level: 'beginner', place: 'G major', picked: 'Em', address: 'https://x/#7' }))
      .toBe('Key view · G major · Beginner · Em · https://x/#7');
    expect(pageLine({ view: 'blues', level: 'advanced', place: 'blues in A', picked: '', address: 'https://x/#9' }))
      .toBe('Blues view · blues in A · Advanced · https://x/#9');
  });
  it('the browser and system in a few words', () => {
    expect(briefBrowser(SAFARI)).toBe('Safari 27.2 on macOS');
    expect(briefBrowser(CHROME)).toBe('Chrome 141 on Windows');
    expect(briefBrowser(EDGE)).toBe('Edge 141 on Windows');
    expect(briefBrowser(FIREFOX)).toBe('Firefox 140 on Linux');
    expect(briefBrowser(IPHONE)).toBe('Safari 27.2 on iOS');
  });
  it('the link is the form with its two answers filled in, and nothing else is sent', () => {
    const u = new URL(feedbackUrl({ view: 'key', level: 'intermediate', place: 'C major', picked: 'Am', address: 'https://x/#0' }, SAFARI, '0.1.0+abc'));
    expect(u.origin + u.pathname).toBe(FORM);
    expect(u.searchParams.get(FIELD.page)).toBe('Key view · C major · Intermediate · Am · https://x/#0');
    expect(u.searchParams.get(FIELD.app)).toBe('Tonnetz 0.1.0+abc · Safari 27.2 on macOS');
    expect([...u.searchParams.keys()].sort()).toEqual([FIELD.app, FIELD.page, 'usp'].sort());
  });
});
