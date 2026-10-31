'use client';

import React, { useRef, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import styled, { keyframes } from 'styled-components';
import { motion, useMotionValue, useSpring, useTransform, useAnimationFrame, animate } from 'framer-motion';
import '../app/theme';

const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false });

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const floatY = keyframes`
  0%,100% { transform: translateY(0) translateZ(0) rotateX(0) rotateY(0); }
  50% { transform: translateY(-16px) translateZ(30px) rotateX(4deg) rotateY(-4deg); }
`;

/* Cube spin is now driven by useAnimationFrame (draggable) instead of CSS. */

const spinRing = keyframes`
  from { transform: rotateX(72deg) rotateZ(0deg); }
  to { transform: rotateX(72deg) rotateZ(360deg); }
`;

const pulseGlow = keyframes`
  0%,100% { box-shadow: 0 0 24px rgba(0,212,255,0.35), 0 0 80px rgba(0,212,255,0.12); }
  50% { box-shadow: 0 0 44px rgba(56,189,248,0.5), 0 0 120px rgba(148,163,184,0.2); }
`;

const HeroContainer = styled.section`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 3rem;
  padding: 7rem 4rem 3rem;
  position: relative;
  overflow: hidden;
  perspective: 1400px;
  z-index: 1;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    padding: 6rem 1.5rem 3rem;
    text-align: center;
  }
`;

const Left = styled(motion.div)`
  transform-style: preserve-3d;
  z-index: 3;
  will-change: transform;
`;

const Badge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 1.2rem;
  border-radius: 999px;
  font-size: 0.8rem;
  letter-spacing: 0.12em;
  color: #c7d2fe;
  background: linear-gradient(90deg, rgba(99, 102, 241, 0.18) 0%, rgba(168, 85, 247, 0.14) 100%);
  border: 1px solid rgba(129, 140, 248, 0.4);
  backdrop-filter: blur(16px) saturate(180%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 12px 40px rgba(99, 102, 241, 0.25), 0 0 60px rgba(168, 85, 247, 0.18);
  transform: translateZ(60px);
  margin-bottom: 1.4rem;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.18) 50%, transparent 100%);
    background-size: 200% 100%;
    animation: ${shimmer} 3s linear infinite;
  }
  & > * {
    position: relative;
    z-index: 1;
  }
`;

const Caret = styled(motion.span)`
  color: #00d4ff;
  margin-left: 2px;
  display: inline-block;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #a78bfa;
  box-shadow: 0 0 16px #a855f7, 0 0 32px rgba(168, 85, 247, 0.8);
  animation: ${pulseGlow} 2.2s ease-in-out infinite;
`;

const Name = styled(motion.h1)`
  font-size: clamp(3.2rem, 8vw, 6.2rem);
  line-height: 0.92;
  margin: 0 0 0.8rem 0;
  font-weight: 900;
  letter-spacing: -0.04em;
  transform: translateZ(90px);
  background: linear-gradient(95deg, #f8fafc 0%, #e0e7ff 25%, #a5b4fc 50%, #c084fc 75%, #f8fafc 100%);
  background-size: 280% 280%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${gradientShift} 6s ease infinite;
  filter: drop-shadow(0 20px 60px rgba(99, 102, 241, 0.4)) drop-shadow(0 4px 20px rgba(168, 85, 247, 0.3));
`;

const Role3D = styled.div`
  font-size: clamp(1.5rem, 3.6vw, 2.4rem);
  font-weight: 700;
  margin: 0.6rem 0 1.2rem 0;
  transform: translateZ(65px);
  color: #e0e7ff;
  text-shadow: 0 4px 30px rgba(99, 102, 241, 0.5), 0 0 40px rgba(168, 85, 247, 0.4);
  min-height: 3.2rem;
`;

const Desc = styled(motion.p)`
  font-size: 1.14rem;
  line-height: 1.8;
  color: rgba(226, 232, 240, 0.78);
  max-width: 580px;
  transform: translateZ(45px);
  @media (max-width: 980px) { margin: 0 auto; }
`;

const BtnRow = styled(motion.div)`
  display: flex;
  gap: 1.1rem;
  margin-top: 2rem;
  transform: translateZ(50px);
  @media (max-width: 980px) { justify-content: center; flex-wrap: wrap; }
`;

const BtnPrimary = styled(motion.a)`
  padding: 1rem 2.4rem;
  border-radius: 14px;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: #f8fafc;
  background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
  background-size: 200% 200%;
  border: 1px solid rgba(255,255,255,0.4);
  box-shadow: 0 16px 50px rgba(99, 102, 241, 0.45), 0 0 80px rgba(168, 85, 247, 0.25), inset 0 1px 0 rgba(255,255,255,0.4);
  transform-style: preserve-3d;
  position: relative;
  cursor: pointer;
  overflow: hidden;
  transition: background-position 0.4s ease;
  &:hover {
    background-position: 100% 0%;
  }
  &::after {
    content: '';
    position: absolute;
    inset: 6px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.25);
    pointer-events: none;
  }
`;

const BtnGhost = styled(motion.a)`
  padding: 1rem 2.4rem;
  border-radius: 14px;
  font-weight: 700;
  color: #e0e7ff;
  background: linear-gradient(145deg, rgba(129, 140, 248, 0.16) 0%, rgba(168, 85, 247, 0.12) 100%);
  border: 1px solid rgba(129, 140, 248, 0.4);
  backdrop-filter: blur(18px) saturate(180%);
  box-shadow: 0 16px 40px rgba(5, 5, 16, 0.6), inset 0 1px 0 rgba(255,255,255,0.2);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%);
    background-size: 200% 100%;
    animation: ${shimmer} 4s linear infinite;
  }
  & > * {
    position: relative;
    z-index: 1;
  }
`;

const MetaRow = styled(motion.div)`
  display: flex;
  gap: 2.2rem;
  margin-top: 2.4rem;
  transform: translateZ(30px);
  @media (max-width: 980px) { justify-content: center; }
`;

const Meta = styled.div`
  b { display: block; font-size: 1.8rem; color: #f8fafc; text-shadow: 0 0 24px rgba(129, 140, 248, 0.7), 0 0 40px rgba(168, 85, 247, 0.4); }
  span { font-size: 0.82rem; color: rgba(226, 232, 240, 0.68); letter-spacing: 0.08em; }
`;

/* ---- Right 3D stage ---- */
const Stage = styled(motion.div)`
  position: relative;
  height: 560px;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-style: preserve-3d;
  z-index: 2;
  overflow: hidden;
  border-radius: 24px;
  @media (max-width: 980px) { height: 400px; }
  @media (max-width: 560px) { height: 340px; }
`;

/* Plain wrapper so we can CSS-scale the composition on small screens
   without fighting framer-motion's inline transform on Stage. */
const StageScale = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-style: preserve-3d;
  @media (max-width: 980px) { transform: scale(0.82); }
  @media (max-width: 560px) { transform: scale(0.66); }
`;

const CubeScene = styled.div`
  width: 200px;
  height: 200px;
  transform-style: preserve-3d;
  transform: translateZ(50px);
  position: relative;
  z-index: 3;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  &:active { cursor: grabbing; }
`;

const Cube = styled(motion.div)`
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
`;

const Face = styled.div<{ $bg: string; $t: string }>`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  border-radius: 22px;
  background: ${(p) => p.$bg};
  border: 1px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  backface-visibility: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 0 40px rgba(0, 0, 0, 0.28), 0 20px 60px rgba(0, 0, 0, 0.45);
  transform: ${(p) => p.$t};
  .face-icon { font-size: 2.5rem; line-height: 1; filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.4)); }
  .face-label { font-size: 0.72rem; font-weight: 800; letter-spacing: 0.24em; color: rgba(255, 255, 255, 0.92); }
  .face-sub { font-size: 0.68rem; font-weight: 600; letter-spacing: 0.08em; color: rgba(255, 255, 255, 0.65); }
`;

const Halo = styled.div`
  position: absolute;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56,189,248,0.16), rgba(148,163,184,0.08) 45%, transparent 70%);
  filter: blur(12px);
  transform: translateZ(-90px);
  pointer-events: none;
`;

const Orbit = styled.div`
  position: absolute;
  width: 330px;
  height: 330px;
  transform-style: preserve-3d;
  animation: ${spinRing} 14s linear infinite;
  pointer-events: none;
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 1px dashed rgba(0,212,255,0.35);
    box-shadow: 0 0 30px rgba(0,212,255,0.2);
  }
`;

const Chip = styled.div<{ $x: string; $y: string; $z: string; $delay: string }>`
  position: absolute;
  left: ${(p) => p.$x};
  top: ${(p) => p.$y};
  transform: translateZ(${(p) => p.$z});
  padding: 0.6rem 1rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 700;
  color: #eafcff;
  background: linear-gradient(180deg, rgba(10,16,30,0.85), rgba(10,16,30,0.6));
  border: 1px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(16px);
  box-shadow: 0 14px 40px rgba(0,0,0,0.45), 0 0 24px rgba(0,212,255,0.18), inset 0 1px 0 rgba(255,255,255,0.3);
  animation: ${floatY} 5s ease-in-out infinite;
  animation-delay: ${(p) => p.$delay};
  white-space: nowrap;
  z-index: 5;
  pointer-events: none;
`;

const ScrollHint = styled(motion.div)`
  position: absolute;
  bottom: 1.4rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255,255,255,0.55);
  font-size: 0.75rem;
  letter-spacing: 0.28em;
  z-index: 3;
`;

const Mouse = styled.div`
  width: 26px;
  height: 42px;
  border: 2px solid rgba(255,255,255,0.35);
  border-radius: 16px;
  position: relative;
  &::after {
    content: '';
    position: absolute;
    top: 7px;
    left: 50%;
    width: 4px;
    height: 8px;
    margin-left: -2px;
    border-radius: 4px;
    background: #00d4ff;
    box-shadow: 0 0 10px #00d4ff;
    animation: ${floatY} 1.8s ease-in-out infinite;
  }
`;

const Hero = () => {
  const roles = ['Full-Stack Developer', 'React • Next.js • 3D Web', 'Problem Solver', 'UI / UX Crafter'];
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    const role = roles[currentRole];
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < role.length) {
        setDisplayText(role.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setCurrentRole((prev) => (prev + 1) % roles.length);
          setDisplayText('');
        }, 2000);
      }
    }, 55);
    return () => clearInterval(typingInterval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRole]);

  const wrapRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const rY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const rX = useTransform(sy, [-0.5, 0.5], [5, -5]);

  /* ---- Draggable cube: auto-spins when idle, follows pointer on drag ---- */
  const cubeSpin = useMotionValue(0);
  const cubeTilt = useMotionValue(-14);
  const cubeDrag = useRef(false);
  const cubeLast = useRef({ x: 0, y: 0 });
  const cubeIdleSince = useRef(0);
  const snapAnims = useRef<{ stop: () => void }[]>([]);
  const [cubeHeld, setCubeHeld] = useState(false);

  useAnimationFrame((_, delta) => {
    if (!cubeDrag.current && performance.now() - cubeIdleSince.current > 2200) {
      cubeSpin.set(cubeSpin.get() + (delta / 1000) * 24);
    }
  });

  const onCubeDown = (e: React.PointerEvent) => {
    // Cancel any in-flight snap-back so the drag takes over cleanly.
    snapAnims.current.forEach((a) => a.stop());
    snapAnims.current = [];
    cubeDrag.current = true;
    setCubeHeld(true);
    cubeLast.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onCubeMove = (e: React.PointerEvent) => {
    if (!cubeDrag.current) return;
    const dx = e.clientX - cubeLast.current.x;
    const dy = e.clientY - cubeLast.current.y;
    cubeLast.current = { x: e.clientX, y: e.clientY };
    cubeSpin.set(cubeSpin.get() + dx * 0.45);
    cubeTilt.set(Math.max(-65, Math.min(65, cubeTilt.get() - dy * 0.3)));
  };
  const onCubeUp = () => {
    if (!cubeDrag.current) return;
    cubeDrag.current = false;
    setCubeHeld(false);
    // Glide back to the origin pose (nearest full turn + resting tilt),
    // then auto-spin resumes once the idle window passes.
    const homeSpin = Math.round(cubeSpin.get() / 360) * 360;
    snapAnims.current = [
      animate(cubeSpin, homeSpin, { type: 'spring', stiffness: 110, damping: 15 }),
      animate(cubeTilt, -14, { type: 'spring', stiffness: 110, damping: 15 }),
    ];
    cubeIdleSince.current = performance.now();
  };

  const onMouse = (e: React.MouseEvent) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <HeroContainer id="hero" ref={wrapRef} onMouseMove={onMouse}>
      <Left style={{ rotateX: rX, rotateY: rY }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
        <Badge initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
          <Dot /> OPEN TO OPPORTUNITIES • COIMBATORE, IN
        </Badge>
        <Name initial={{ opacity: 0, y: 50, rotateX: -18 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          S.Saran
        </Name>
        <Role3D>
          <span style={{ color: '#00d4ff' }}>&gt;_ </span>{displayText}
          <Caret animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.9, repeat: Infinity }}>▍</Caret>
        </Role3D>
        <Desc initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.8 }}>
          I craft elegant, high-performance web experiences — from robust full-stack applications to immersive 3D interfaces. Focused on scalability, precision, and delightful user experiences.
        </Desc>
        <BtnRow initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <BtnPrimary onClick={() => scrollToSection('projects')} whileHover={{ scale: 1.05, rotateX: -4, y: -4 }} whileTap={{ scale: 0.98 }}>
            ◈ View Projects
          </BtnPrimary>
          <BtnGhost onClick={() => scrollToSection('contact')} whileHover={{ scale: 1.05, y: -4 }} whileTap={{ scale: 0.98 }}>
            ✉ Get In Touch
          </BtnGhost>
        </BtnRow>
        <MetaRow initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <Meta><b>50+</b><span>PROJECTS</span></Meta>
          <Meta><b>2+ yrs</b><span>EXPERIENCE</span></Meta>
          <Meta><b>10+</b><span>TECH STACK</span></Meta>
        </MetaRow>
      </Left>

      <Stage style={{ rotateX: rX, rotateY: rY }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
        <div style={{ position: 'absolute', inset: 0, transform: 'translateZ(-140px)', opacity: 0.85, pointerEvents: 'none' }}>
          <Hero3D />
        </div>
        <StageScale>
          <Halo />
          <Orbit />
          <CubeScene
            onPointerDown={onCubeDown}
            onPointerMove={onCubeMove}
            onPointerUp={onCubeUp}
            onPointerCancel={onCubeUp}
            onPointerLeave={onCubeUp}
            title="Drag to rotate"
          >
            <Cube style={{ rotateX: cubeTilt, rotateY: cubeSpin }}>
              <Face $bg="linear-gradient(135deg, rgba(56,189,248,0.32), rgba(15,35,48,0.72))" $t="translateZ(100px)">
                <span className="face-icon">⚛</span><span className="face-label">REACT</span><span className="face-sub">88% • Frontend</span>
              </Face>
              <Face $bg="linear-gradient(135deg, rgba(148,163,184,0.28), rgba(20,28,38,0.72))" $t="rotateY(90deg) translateZ(100px)">
                <span className="face-icon">▲</span><span className="face-label">NEXT.JS</span><span className="face-sub">Full-stack apps</span>
              </Face>
              <Face $bg="linear-gradient(135deg, rgba(45,212,191,0.3), rgba(12,32,30,0.72))" $t="rotateY(180deg) translateZ(100px)">
                <span className="face-icon">◈</span><span className="face-label">TYPESCRIPT</span><span className="face-sub">78% • Type-safe</span>
              </Face>
              <Face $bg="linear-gradient(135deg, rgba(148,163,184,0.28), rgba(20,28,38,0.72))" $t="rotateY(-90deg) translateZ(100px)">
                <span className="face-icon">⬢</span><span className="face-label">NODE.JS</span><span className="face-sub">74% • Backend</span>
              </Face>
              <Face $bg="linear-gradient(135deg, rgba(56,189,248,0.32), rgba(15,35,48,0.72))" $t="rotateX(90deg) translateZ(100px)">
                <span className="face-icon">✦</span><span className="face-label">2+ YEARS</span><span className="face-sub">Experience</span>
              </Face>
              <Face $bg="linear-gradient(135deg, rgba(148,163,184,0.28), rgba(20,28,38,0.72))" $t="rotateX(-90deg) translateZ(100px)">
                <span className="face-icon">●</span><span className="face-label">50+ PROJECTS</span><span className="face-sub">Shipped</span>
              </Face>
            </Cube>
          </CubeScene>
          <Chip $x="3%" $y="9%" $z="80px" $delay="0s">⚛ React</Chip>
          <Chip $x="65%" $y="5%" $z="100px" $delay="-1.4s">▲ Next.js</Chip>
          <Chip $x="63%" $y="74%" $z="60px" $delay="-2.6s">◈ TypeScript</Chip>
          <Chip $x="3%" $y="74%" $z="90px" $delay="-3.8s">⬢ Node.js</Chip>
        </StageScale>
        <div style={{ position: 'absolute', bottom: 8, fontSize: '0.68rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.4)', transform: `translateZ(20px)` }}>
          {cubeHeld ? 'ROTATING — RELEASE TO RESUME' : '✥ DRAG THE CUBE TO ROTATE'}
        </div>
      </Stage>

      <ScrollHint animate={{ opacity: [0.4, 1, 0.4], y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <Mouse />
        SCROLL TO EXPLORE
      </ScrollHint>
    </HeroContainer>
  );
};

export default Hero;
