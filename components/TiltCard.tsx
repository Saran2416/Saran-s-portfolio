'use client';

import React, { useRef, useState, useCallback } from 'react';
import styled from 'styled-components';

const TiltWrapper = styled.div<{ $rx: number; $ry: number; $glareX: number; $glareY: number; $hover: boolean }>`
  perspective: 1200px;
  transform-style: preserve-3d;
  width: 100%;
  height: 100%;
`;

const TiltInner = styled.div<{ $rx: number; $ry: number; $glareX: number; $glareY: number; $hover: boolean }>`
  transform: rotateX(${(p) => p.$rx}deg) rotateY(${(p) => p.$ry}deg) ${(p) => (p.$hover ? 'translateZ(12px) scale3d(1.015,1.015,1.015)' : 'translateZ(0)')};
  transform-style: preserve-3d;
  transition: ${(p) => (p.$hover ? 'transform 0.08s linear' : 'transform 0.6s cubic-bezier(0.22,1,0.36,1)')};
  position: relative;
  width: 100%;
  height: 100%;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: ${(p) => (p.$hover ? 1 : 0)};
    transition: opacity 0.4s ease;
    background: radial-gradient(
      600px circle at ${(p) => p.$glareX}% ${(p) => p.$glareY}%,
      rgba(255, 255, 255, 0.14),
      rgba(0, 212, 255, 0.06) 40%,
      transparent 65%
    );
    mix-blend-mode: screen;
  }
`;

interface TiltCardProps {
  children: React.ReactNode;
  max?: number;
  scale?: number;
  className?: string;
  style?: React.CSSProperties;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, max = 12, className, style }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false });

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const ry = (px - 0.5) * max * 2;
      const rx = (0.5 - py) * max * 2;
      setT({ rx, ry, gx: px * 100, gy: py * 100, hover: true });
    },
    [max]
  );

  return (
    <TiltWrapper
      $rx={t.rx}
      $ry={t.ry}
      $glareX={t.gx}
      $glareY={t.gy}
      $hover={t.hover}
      className={className}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={() => setT({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false })}
    >
      <TiltInner ref={ref} $rx={t.rx} $ry={t.ry} $glareX={t.gx} $glareY={t.gy} $hover={t.hover} onMouseMove={onMove} onMouseLeave={() => setT({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false })}>
        {children}
      </TiltInner>
    </TiltWrapper>
  );
};

export default TiltCard;
