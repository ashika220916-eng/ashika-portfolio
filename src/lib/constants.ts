/** Shared, framework-agnostic constants (safe to import from server and client). */
export const PRELOADER_SESSION_KEY = "ab-preloaded";
export const THEME_STORAGE_KEY = "ab-theme";

/** Case-study hero / work preview aspect ratio — equal so the shared-element flight doesn't distort. */
export const CASE_HERO_RATIO = 16 / 10;

/** `{{TODO}}` values render as an em dash in the UI but stay greppable in code. */
export const display = (value: string): string => (value.includes("{{TODO") ? "—" : value);
