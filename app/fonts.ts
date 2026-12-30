import { Hanken_Grotesk, IBM_Plex_Mono, Instrument_Serif } from 'next/font/google';

// Instrument Serif carries the display type. It is a text serif with real
// optical contrast — the opposite of a geometric grotesque, and the single
// biggest thing separating this from a template.
export const displayFont = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

export const bodyFont = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const monoFont = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const fontVariables = [
  displayFont.variable,
  bodyFont.variable,
  monoFont.variable,
].join(' ');