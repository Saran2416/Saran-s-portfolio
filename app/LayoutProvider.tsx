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
    font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: #0a0e13;
    color: #f1f5f9;
    overflow-x: hidden;
    min-height: 100vh;
    cursor: none;
    perspective: 1400px;
  }
  @media (pointer: coarse) {
    body { cursor: auto; }
  }
  /* Native cursors stay usable where text is entered */
  input, textarea { cursor: text; }
  select { cursor: auto; }
  input[type='submit'], input[type='button'], button { cursor: pointer; }
  a { text-decoration: none; color: inherit; }
  ::selection { background: rgba(56,189,248,0.3); }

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
    background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
    border: 1px solid rgba(255,255,255,0.14);
    backdrop-filter: blur(22px);
    box-shadow: 0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.14), 0 0 0 1px rgba(56,189,248,0.06);
  }

  ::-webkit-scrollbar { width: 9px; }
  ::-webkit-scrollbar-track { background: #0a0e13; }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #38bdf8, #475569);
    border-radius: 6px;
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
