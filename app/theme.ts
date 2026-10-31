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
    border: string;
  };
  fonts: {
    main: string;
    heading: string;
  };
  shadows: {
    glow: string;
    card: string;
    soft: string;
  };
  gradients: {
    hero: string;
    button: string;
    accent: string;
    card: string;
  };
}

declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}

// Professional, refined dark theme with elegant indigo/violet accents
export const theme: Theme = {
  colors: {
    background: '#050510',
    surface: 'rgba(99, 102, 241, 0.06)',
    primary: '#818cf8',
    secondary: '#a5b4fc',
    accent: '#c084fc',
    text: '#f8fafc',
    textSecondary: 'rgba(226, 232, 240, 0.75)',
    border: 'rgba(129, 140, 248, 0.25)',
  },
  fonts: {
    main: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    heading: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  shadows: {
    glow: '0 0 40px rgba(129, 140, 248, 0.35)',
    card: '0 25px 60px rgba(5, 5, 16, 0.6), 0 0 0 1px rgba(129, 140, 248, 0.15)',
    soft: '0 20px 50px rgba(79, 70, 229, 0.25)',
  },
  gradients: {
    hero: 'linear-gradient(180deg, #050510 0%, #0a0a1a 40%, #050510 100%)',
    button: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
    accent: 'linear-gradient(90deg, #6366f1, #a855f7)',
    card: 'linear-gradient(145deg, rgba(99, 102, 241, 0.12) 0%, rgba(168, 85, 247, 0.08) 100%)',
  },
};
