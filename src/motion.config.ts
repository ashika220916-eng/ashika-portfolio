/**
 * Motion system — the ONLY place durations, eases, staggers and motion media queries live.
 * Components import from here; no inline magic numbers for motion.
 *
 * Custom eases are registered once in `lib/gsap.ts` (CustomEase needs the browser),
 * and are referenced by name here so this file stays plain data and server-safe.
 */

/** SVG path data for CustomEase. Registered under the keys of `EASE_NAMES`. */
export const CUSTOM_EASES = {
  /** Strong, editorial in-out — page transitions, wipes, big reveals. */
  "expo.inOut.ab": "M0,0 C0.76,0 0.24,1 1,1",
  /** Fast start, long settle — text reveals, image masks. */
  "expo.out.ab": "M0,0 C0.16,1 0.3,1 1,1",
  /** Gentle — hover states, small UI. */
  "soft.out.ab": "M0,0 C0.25,0.46 0.45,0.94 1,1",
} as const;

export type CustomEaseName = keyof typeof CUSTOM_EASES;

export const EASE = {
  inOut: "expo.inOut.ab",
  out: "expo.out.ab",
  soft: "soft.out.ab",
  /** Built-ins, named so components don't hard-code strings. */
  linear: "none",
  elastic: "elastic.out(1, 0.4)",
} as const satisfies Record<string, CustomEaseName | string>;

/** Seconds. */
export const DURATION = {
  instant: 0.2, // reduced-motion fades
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
  preloaderMax: 1.8,
  holdToSayHi: 1.2,
} as const;

/** Seconds between items. */
export const STAGGER = {
  chars: 0.025,
  words: 0.06,
  items: 0.08,
  rows: 0.12,
} as const;

/** Follow-lag for gsap.quickTo (cursor, hover previews, magnetic). */
export const QUICK_TO = {
  cursorDot: { duration: 0.15, ease: "power3.out" },
  cursorRing: { duration: 0.5, ease: "power3.out" },
  follower: { duration: 0.6, ease: "power3.out" },
  magnetic: { duration: 0.8, ease: "power3.out" },
} as const;

export const MAGNETIC = {
  /** Fraction of the cursor offset an element drifts by. */
  strength: 0.35,
  /** px radius around the element in which it reacts. */
  radius: 120,
} as const;

/** Lenis smooth-scroll settings. */
export const SMOOTH_SCROLL = {
  lerp: 0.1,
  wheelMultiplier: 1,
  /** Back-to-top & anchor jumps. */
  scrollToDuration: 1.6,
} as const;

/** Reveal presets (clip-path image reveals, text masks). */
export const REVEAL = {
  textYPercent: 110,
  textRotate: 4,
  imageScaleFrom: 1.15,
  wordOpacityFrom: 0.15,
} as const;

/**
 * Media queries for `gsap.matchMedia()` and CSS-in-JS checks.
 * Heavy effects (pinning, hover previews, 3D, cursor) are desktop-only.
 */
export const MEDIA = {
  motionOK: "(prefers-reduced-motion: no-preference)",
  reduceMotion: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px) and (hover: hover)",
  touch: "(hover: none), (pointer: coarse)",
  /** Desktop with a fine pointer AND motion allowed — pinning, previews, cursor, 3D. */
  desktopMotion: "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (hover: hover)",
} as const;

/** Marquee speeds (px per frame at 60fps) and velocity response. */
export const MARQUEE = {
  baseSpeed: 0.6,
  velocityFactor: 0.004,
  maxSkew: 8,
  skewFactor: 0.002,
  velocityDecay: 0.9,
} as const;

/** Card tilt (deg) for the workshop card. */
export const TILT = { max: 8, perspective: 900 } as const;

/** Scramble / glitch text. */
export const GLYPHS = "!<>-_\\/[]{}—=+*^?#________ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
export const SCRAMBLE = { durationMs: 450, glitchEveryMs: 2800, glitchFrames: 8, frameMs: 45 } as const;
