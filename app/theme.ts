import 'styled-components';

export interface Theme {
  colors: {
    background: string;
    surface: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    textSecondary: string;
  };
  fonts: {
    main: string;
    heading: string;
  };
  shadows: {
    glow: string;
    card: string;
  };
  gradients: {
    hero: string;
    button: string;
  };
}

declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}

// Simplistic palette: deep slate base, single sky accent, soft neutrals.
// Glassmorphism comes from translucent surfaces + blur in components.
export const theme: Theme = {
  colors: {
    background: '#0a0e13',
    surface: 'rgba(148, 163, 184, 0.08)',
    primary: '#38bdf8',
    secondary: '#94a3b8',
    accent: '#2dd4bf',
    text: '#f1f5f9',
    textSecondary: 'rgba(203, 213, 225, 0.72)',
  },
  fonts: {
    main: "'Inter', sans-serif",
    heading: "'Inter', sans-serif",
  },
  shadows: {
    glow: '0 0 24px rgba(56, 189, 248, 0.28)',
    card: '0 18px 50px rgba(0, 0, 0, 0.42)',
  },
  gradients: {
    hero: 'linear-gradient(180deg, #0a0e13 0%, #0d141c 100%)',
    button: 'linear-gradient(135deg, #38bdf8, #2dd4bf)',
  },
};
