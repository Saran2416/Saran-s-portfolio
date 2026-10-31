'use client';

import { createGlobalStyle, ThemeProvider } from 'styled-components';
import { theme } from './theme';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';
import ScrollProgress from '../components/ScrollProgress';
import LoadingScreen from '../components/LoadingScreen';
import ImmersiveBackground from '../components/ImmersiveBackground';

const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    padding: 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    background: #050510;
    color: #f8fafc;
    overflow-x: hidden;
    min-height: 100vh;
    cursor: none;
    perspective: 1600px;
  }
  @media (pointer: coarse) {
    body { cursor: auto; }
  }
  /* Native cursors stay usable where text is entered */
  input, textarea { cursor: text; }
  select { cursor: auto; }
  input[type='submit'], input[type='button'], button { cursor: pointer; }
  a { text-decoration: none; color: inherit; }
  ::selection { background: rgba(129, 140, 248, 0.4); color: #f8fafc; }

  main {
    position: relative;
    z-index: 1;
    transform-style: preserve-3d;
  }
  section {
    position: relative;
    z-index: 1;
    transform-style: preserve-3d;
  }

  /* 3D utility */
  .preserve-3d { transform-style: preserve-3d; }
  .glass-3d {
    background: linear-gradient(145deg, rgba(129, 140, 248, 0.12) 0%, rgba(168, 85, 247, 0.08) 100%);
    border: 1px solid rgba(129, 140, 248, 0.3);
    backdrop-filter: blur(24px) saturate(180%);
    box-shadow: 0 30px 70px rgba(5, 5, 16, 0.7), inset 0 1px 0 rgba(255,255,255,0.18), 0 0 0 1px rgba(129, 140, 248, 0.12);
  }

  ::-webkit-scrollbar { width: 10px; }
  ::-webkit-scrollbar-track { background: #050510; }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #6366f1, #a855f7);
    border-radius: 6px;
    border: 2px solid #050510;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, #818cf8, #c084fc);
  }
`;

const LayoutProvider = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <ImmersiveBackground />
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main>{children}</main>
      <Footer />
    </ThemeProvider>
  );
};

export default LayoutProvider;
