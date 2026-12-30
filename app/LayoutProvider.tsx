'use client';

import React from 'react';
import styled, { createGlobalStyle, ThemeProvider } from 'styled-components';
import { theme } from './theme';
import { color, font } from './tokens';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Cursor from '../components/Cursor';
import Grain from '../components/Grain';

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }

  html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    background-color: ${color.ink};
    color: ${color.bone};
    font-family: ${font.body};
    font-size: 1.0625rem;
    line-height: 1.65;
    font-weight: 400;
    letter-spacing: -0.006em;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    overflow-x: hidden;
  }

  /* Display type is serif by default. It is the loudest single decision on
     the page, so it is also the one that has to be earned — see Hero. */
  h1, h2, h3, h4, h5 {
    margin: 0;
    font-family: ${font.display};
    font-weight: 400;
    line-height: 1.04;
    letter-spacing: -0.022em;
    color: ${color.bone};
  }

  p { margin: 0; }

  a { color: inherit; text-decoration: none; }

  /* The header is fixed, so anchored sections need room to land. */
  section[id] { scroll-margin-top: 88px; }

  button { font: inherit; color: inherit; background: none; border: none; padding: 0; }

  img, svg, canvas { display: block; max-width: 100%; }

  ::selection { background: ${color.oxide}; color: ${color.bone}; }

  :focus-visible {
    outline: 1px solid ${color.oxide};
    outline-offset: 4px;
    border-radius: 2px;
  }

  ::-webkit-scrollbar { width: 10px; height: 10px; }
  ::-webkit-scrollbar-track { background: ${color.ink}; }
  ::-webkit-scrollbar-thumb {
    background: ${color.line};
    border: 3px solid ${color.ink};
    border-radius: 6px;
  }
  ::-webkit-scrollbar-thumb:hover { background: #3A3327; }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

// Barely-there warmth in the corners. Two very low alpha radials, nothing
// that reads as a "glow" — it only stops the charcoal from looking flat.
const Ambient = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(1100px 620px at 82% -8%, rgba(194, 86, 47, 0.075), transparent 62%),
    radial-gradient(900px 560px at 4% 4%, rgba(143, 169, 189, 0.05), transparent 60%),
    radial-gradient(1200px 800px at 50% 108%, rgba(194, 86, 47, 0.045), transparent 65%);
`;

const LayoutProvider = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider theme={theme}>
    <GlobalStyle />
    <Ambient aria-hidden="true" />
    <Grain />
    <Cursor />
    <Header />
    <main style={{ position: 'relative', zIndex: 1 }}>{children}</main>
    <Footer />
  </ThemeProvider>
);

export default LayoutProvider;