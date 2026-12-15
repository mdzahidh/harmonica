// Types for changes.mjs (the tests are type-checked).
export interface Kinds { pure: string[]; wiring: string[]; drawing: string[]; kb: string[]; core: boolean; physics: boolean; tests: string[]; process: string[]; other: string[] }
export declare function changedFiles(ref?: string): string[];
export declare function classify(files: string[]): Kinds;
export declare function uiPlan(files: string[], cfg: { ui_smoke?: { scenarios: string[] } }): { kinds: Kinds; scenarios: string[]; browsers: string[] };
