'use client';

import React, { useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';

const drift = keyframes`
  0%,100% { transform: translate3d(0,0,0) scale(1); }
  33% { transform: translate3d(60px,-40px,0) scale(1.15); }
  66% { transform: translate3d(-40px,50px,0) scale(0.95); }
`;

const spinSlow = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const Fixed = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  background:
    radial-gradient(1400px 900px at 15% 10%, rgba(99, 102, 241, 0.18), transparent 65%),
    radial-gradient(1200px 800px at 85% 15%, rgba(168, 85, 247, 0.16), transparent 65%),
    radial-gradient(1000px 1000px at 50% 90%, rgba(236, 72, 153, 0.12), transparent 70%),
    linear-gradient(180deg, #050510 0%, #0a0a1a 50%, #050510 100%);
`;

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.9;
`;

const Orb = styled.div<{ $c1: string; $c2: string; $size: string; $top: string; $left: string; $delay: string }>`
  position: absolute;
  top: ${(p) => p.$top};
  left: ${(p) => p.$left};
  width: ${(p) => p.$size};
  height: ${(p) => p.$size};
  background: radial-gradient(circle at 30% 30%, ${(p) => p.$c1}, ${(p) => p.$c2} 70%);
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.5;
  animation: ${drift} 18s ease-in-out infinite;
  animation-delay: ${(p) => p.$delay};
  transform: translateZ(0);
`;

const GridFloor = styled.div`
  position: absolute;
  left: -25%;
  right: -25%;
  bottom: -12%;
  height: 46%;
  background-image:
    linear-gradient(rgba(129, 140, 248, 0.28) 1px, transparent 1px),
    linear-gradient(90deg, rgba(129, 140, 248, 0.28) 1px, transparent 1px);
  background-size: 56px 56px;
  transform: perspective(700px) rotateX(62deg) translateZ(0);
  transform-origin: center top;
  mask-image: linear-gradient(to top, rgba(0,0,0,0.92) 30%, transparent 95%);
  opacity: 0.4;
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(60% 60% at 50% 0%, rgba(168, 85, 247, 0.38), transparent 72%);
  }
`;

const Ring = styled.div<{ $size: string; $top: string; $left: string; $dur: string }>`
  position: absolute;
  top: ${(p) => p.$top};
  left: ${(p) => p.$left};
  width: ${(p) => p.$size};
  height: ${(p) => p.$size};
  border: 1px solid rgba(129, 140, 248, 0.35);
  border-radius: 50%;
  box-shadow: 0 0 50px rgba(129, 140, 248, 0.22), inset 0 0 50px rgba(168, 85, 247, 0.12);
  animation: ${spinSlow} ${(p) => p.$dur} linear infinite;
  &::before {
    content: '';
    position: absolute;
    top: -4px;
    left: 50%;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #a5b4fc;
    box-shadow: 0 0 18px #a855f7, 0 0 30px rgba(129, 140, 248, 0.8);
  }
`;

// Lightweight 3D starfield + shooting particles, no deps, mouse parallax
const ImmersiveBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let raf = 0;

    type Star = { x: number; y: number; z: number; r: number; hue: number; tw: number };
    const N = Math.min(420, Math.floor((w * h) / 9000));
    const stars: Star[] = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: 0.25 + Math.random() * 0.95,
      r: 0.4 + Math.random() * 1.8,
      hue: Math.random() < 0.7 ? 187 : Math.random() < 0.5 ? 300 : 160,
      tw: Math.random() * Math.PI * 2,
    }));

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const tick = () => {
      mouse.current.x += (mouse.current.tx - mouse.current.x) * 0.05;
      mouse.current.y += (mouse.current.ty - mouse.current.y) * 0.05;
      ctx.clearRect(0, 0, w, h);

      // vignette depth drift
      for (const s of stars) {
        s.tw += 0.03;
        s.y -= 0.12 * s.z;
        if (s.y < -10) {
          s.y = h + 10;
          s.x = Math.random() * w;
        }
        const px = s.x + mouse.current.x * 34 * s.z;
        const py = s.y + mouse.current.y * 34 * s.z;
        const alpha = 0.35 + Math.abs(Math.sin(s.tw)) * 0.55 * s.z;
        ctx.beginPath();
        ctx.arc(px, py, s.r * s.z + 0.3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${s.hue}, 100%, 70%, ${alpha})`;
        ctx.shadowBlur = 12 * s.z;
        ctx.shadowColor = `hsla(${s.hue}, 100%, 60%, 0.8)`;
        ctx.fill();
        ctx.shadowBlur = 0;

        // depth streak for close stars
        if (s.z > 0.85) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px, py + 14 * s.z);
          ctx.strokeStyle = `hsla(${s.hue}, 100%, 65%, ${alpha * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <Fixed aria-hidden>
      <Canvas ref={canvasRef} />
      <Orb $c1="rgba(129, 140, 248, 0.95)" $c2="rgba(129, 140, 248, 0)" $size="580px" $top="-140px" $left="-140px" $delay="0s" />
      <Orb $c1="rgba(168, 85, 247, 0.75)" $c2="rgba(168, 85, 247, 0)" $size="520px" $top="6%" $left="76%" $delay="-6s" />
      <Orb $c1="rgba(236, 72, 153, 0.65)" $c2="rgba(236, 72, 153, 0)" $size="460px" $top="68%" $left="10%" $delay="-12s" />
      <Ring $size="580px" $top="4%" $left="64%" $dur="52s" />
      <Ring $size="380px" $top="56%" $left="4%" $dur="38s" />
      <GridFloor />
    </Fixed>
  );
};

export default ImmersiveBackground;
