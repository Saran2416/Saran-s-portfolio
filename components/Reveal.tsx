'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ease } from '../app/tokens';

interface RevealProps {
  children: React.ReactNode;
  /** Seconds. Stagger siblings in small increments — 0.06 at most. */
  delay?: number;
  /** Pixels of travel. Small reads as settling, large reads as showing off. */
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}

// One entrance for the whole site: fade up, once, on the shared curve.
// Reusing a single motion signature is what keeps a long page from feeling
// like a pile of unrelated widgets.
const Reveal: React.FC<RevealProps> = ({ children, delay = 0, y = 16, className, style }) => {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={style}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;