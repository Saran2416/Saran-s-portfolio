'use client';

import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Re-render-free 3D tilt: pointer math writes to motion values,
// springs smooth them, and the glare follows via CSS variables.
// No setState per mousemove, so hovering never janks.
const TiltWrapper = styled.div`
  perspective: 1200px;
  width: 100%;
  height: 100%;
`;

const TiltInner = styled(motion.div)<{ $hover: boolean }>`
  transform-style: preserve-3d;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: inherit;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: ${(p) => (p.$hover ? 1 : 0)};
    transition: opacity 0.4s ease;
    background: radial-gradient(
      600px circle at var(--gx, 50%) var(--gy, 50%),
      rgba(255, 255, 255, 0.14),
      rgba(56, 189, 248, 0.06) 40%,
      transparent 65%
    );
    mix-blend-mode: screen;
  }
`;

interface TiltCardProps {
  children: React.ReactNode;
  max?: number;
  className?: string;
  style?: React.CSSProperties;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, max = 12, className, style }) => {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const [hover, setHover] = React.useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const lz = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 22 });
  const sry = useSpring(ry, { stiffness: 220, damping: 22 });
  const slz = useSpring(lz, { stiffness: 220, damping: 22 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    // Coalesce to one update per frame.
    const { clientX, clientY } = e;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (clientX - r.left) / r.width;
      const py = (clientY - r.top) / r.height;
      ry.set((px - 0.5) * max * 2);
      rx.set((0.5 - py) * max * 2);
      el.style.setProperty('--gx', `${px * 100}%`);
      el.style.setProperty('--gy', `${py * 100}%`);
    });
    if (!hover) {
      setHover(true);
      lz.set(12);
    }
  };

  const onLeave = () => {
    cancelAnimationFrame(raf.current);
    setHover(false);
    rx.set(0);
    ry.set(0);
    lz.set(0);
  };

  return (
    <TiltWrapper className={className} style={style} onMouseMove={onMove} onMouseLeave={onLeave}>
      <TiltInner ref={ref} $hover={hover} style={{ rotateX: srx, rotateY: sry, z: slz }}>
        {children}
      </TiltInner>
    </TiltWrapper>
  );
};

export default TiltCard;
