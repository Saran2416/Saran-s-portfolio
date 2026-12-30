import 'styled-components';
import { color, font, motion, radius } from './tokens';

export interface Theme {
  colors: {
    background: string;
    surface: string;
    raised: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    textSecondary: string;
    textMuted: string;
    border: string;
    borderSoft: string;
    success: string;
  };
  fonts: {
    main: string;
    heading: string;
    mono: string;
  };
  radii: {
    sm: string;
    md: string;
    lg: string;
  };
  motion: {
    fast: string;
    base: string;
    slow: string;
    ease: string;
  };
}

declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}

export const theme: Theme = {
  colors: {
    background: color.ink,
    surface: color.surface,
    raised: color.raised,
    primary: color.oxide,
    secondary: color.boneDim,
    accent: color.oxideLight,
    text: color.bone,
    textSecondary: color.boneDim,
    textMuted: color.boneFaint,
    border: color.line,
    borderSoft: color.lineSoft,
    success: color.sage,
  },
  fonts: {
    main: font.body,
    heading: font.display,
    mono: font.mono,
  },
  radii: { sm: radius.sm, md: radius.md, lg: radius.lg },
  motion,
};