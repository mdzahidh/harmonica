// What the book remembers of a reader, as it remembers the mute (sound.ts): whether the math is shown, and whether
// everything is open (decision 33). "The math" is closed at every level until the reader opens a math section; from
// then on later math sections start open, until the reader closes one. "Open everything" opens every section of
// every chapter until it is turned off.
const MATH = 'tonnetz-book-math', ALL = 'tonnetz-book-open-all';
const read = (k: string) => { try { return localStorage.getItem(k) === '1'; } catch { return false; } };
const write = (k: string, v: boolean) => { try { localStorage.setItem(k, v ? '1' : '0'); } catch { /* no storage */ } };

export const mathShown = () => read(MATH);
export const setMathShown = (v: boolean) => write(MATH, v);
export const allOpen = () => read(ALL);
export const setAllOpen = (v: boolean) => write(ALL, v);
