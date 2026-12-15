// A recorded plate: one real spectrogram image, if Zahid supplies it as src/book/plates/<chapter id>.<png|jpg|webp>.
// Bundled at build time; with no file, the figure and its caption are left out (the chapter says less).
const PLATES = import.meta.glob('../plates/*.{png,jpg,jpeg,webp,avif}', { query: '?url', import: 'default', eager: true }) as Record<string, string>;

/** the plate's address for a chapter, or null if there is none */
export const plateFor = (chapter: string) => Object.entries(PLATES).find(([p]) => p.replace(/^.*\/|\.\w+$/g, '') === chapter)?.[1] ?? null;
