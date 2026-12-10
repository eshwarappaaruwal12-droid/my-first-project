/**
 * Motion tokens for motion/react (06). Mirrors the CSS variables in
 * app/globals.css; keep the two in sync.
 * TODO(02): confirm against doc 02 §8.
 */
export const ease = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;

/** Durations in seconds (motion/react uses seconds). */
export const duration = {
  press: 0.1,
  fast: 0.15,
  base: 0.2,
  medium: 0.25,
  slow: 0.3,
  enter: 0.5,
  image: 0.6,
  countUp: 1.2,
} as const;

/** Scroll reveals play once (06 §Global rules 3). */
export const revealViewport = { once: true, amount: 0.3 } as const;
