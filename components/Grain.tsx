'use client';

import React from 'react';
import styled from 'styled-components';

// A fixed film-grain layer. This is the cheapest thing on the page and the
// single biggest departure from the usual "clean vector" web look — it gives
// the flat charcoal somewhere to land, the way paper does.
const Layer = styled.div`
  position: fixed;
  inset: -50%;
  width: 200%;
  height: 200%;
  pointer-events: none;
  z-index: 60;
  opacity: 0.038;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  will-change: transform;
  animation: grain-shift 7s steps(6) infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    inset: 0;
    width: 100%;
    height: 100%;
  }
`;

// Slow, stepped drift so the grain never sits perfectly still — static noise
// reads as a compression artifact, moving noise reads as film.
const keyframes = `
@keyframes grain-shift {
  0%   { transform: translate(0, 0); }
  17%  { transform: translate(-3%, 2%); }
  34%  { transform: translate(2%, -4%); }
  51%  { transform: translate(-2%, 3%); }
  68%  { transform: translate(3%, 1%); }
  85%  { transform: translate(-1%, -2%); }
  100% { transform: translate(0, 0); }
}
`;

const Grain = () => (
  <>
    <style>{keyframes}</style>
    <Layer aria-hidden="true" />
  </>
);

export default Grain;