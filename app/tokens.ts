// Design tokens.
//
// The palette is warm charcoal + bone, with a single oxide accent. It is
// deliberately not the usual "violet on near-black" — the warmth comes from
// tinting every neutral toward amber rather than blue, so the whole page
// reads like paper under low light instead of a screen.
//
// Restraint rules that keep it from looking generated:
//   - the accent covers well under 5% of any surface
//   - structure is drawn with 1px hairlines, never glowing borders
//   - no gradients on text, no backdrop-blur cards stacked on each other

export const color = {
  // Neutrals — every step carries a little amber so nothing looks grey.
  ink: '#0C0B0A',
  inkSoft: '#131110',
  surface: '#191612',
  raised: '#201C17',

  // Hairlines
  line: '#2B261E',
  lineSoft: '#1E1A15',

  // Type
  bone: '#EFE9DE',
  boneDim: '#AFA798',
  boneFaint: '#78705F',

  // Accent — used sparingly, never as a fill for large areas.
  oxide: '#C2562F',
  oxideLight: '#DB7C52',
  oxideDeep: '#8A3A1D',

  // Status only
  sage: '#93A88A',
} as const;

export const font = {
  display: 'var(--font-display), "Instrument Serif", Georgia, serif',
  body: 'var(--font-body), "Hanken Grotesk", -apple-system, sans-serif',
  mono: 'var(--font-mono), "IBM Plex Mono", ui-monospace, monospace',
} as const;

export const space = {
  section: 'clamp(6rem, 12vw, 11rem)',
  gutter: 'clamp(1.25rem, 4vw, 3.5rem)',
  max: '1240px',
} as const;

export const radius = {
  sm: '3px',
  md: '6px',
  lg: '10px',
} as const;

// Single easing curve for the whole site. One curve, used everywhere, is
// what makes motion feel authored rather than assembled.
export const ease = [0.16, 1, 0.3, 1] as const;

export const motion = {
  fast: '0.22s',
  base: '0.42s',
  slow: '0.8s',
  ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const;

export const breakpoints = {
  sm: '560px',
  md: '860px',
  lg: '1100px',
} as const;