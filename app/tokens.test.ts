import { describe, expect, it } from 'vitest';
import { color, ease, font, motion, radius, space } from './tokens';

// These values are the design system. Components are being refactored to
// reference the tokens instead of inlining identical literals; these tests
// pin the literal values so any accidental drift is caught.
describe('design tokens', () => {
  it('locks the palette', () => {
    expect(color).toEqual({
      ink: '#0C0B0A',
      inkSoft: '#131110',
      surface: '#191612',
      raised: '#201C17',
      line: '#2B261E',
      lineSoft: '#1E1A15',
      bone: '#EFE9DE',
      boneDim: '#AFA798',
      boneFaint: '#78705F',
      oxide: '#C2562F',
      oxideLight: '#DB7C52',
      oxideDeep: '#8A3A1D',
      sage: '#93A88A',
    });
  });

  it('locks the font stacks', () => {
    expect(font).toEqual({
      display: 'var(--font-display), "Instrument Serif", Georgia, serif',
      body: 'var(--font-body), "Hanken Grotesk", -apple-system, sans-serif',
      mono: 'var(--font-mono), "IBM Plex Mono", ui-monospace, monospace',
    });
  });

  it('locks spacing, radii and motion values', () => {
    expect(space).toEqual({
      section: 'clamp(6rem, 12vw, 11rem)',
      gutter: 'clamp(1.25rem, 4vw, 3.5rem)',
      max: '1240px',
    });
    expect(radius).toEqual({ sm: '3px', md: '6px', lg: '10px' });
    expect(ease).toEqual([0.16, 1, 0.3, 1]);
    expect(motion).toEqual({
      fast: '0.22s',
      base: '0.42s',
      slow: '0.8s',
      ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
    });
  });
});