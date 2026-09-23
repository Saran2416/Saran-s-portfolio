'use client';

import React from 'react';
import Image from 'next/image';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';
import SectionHeading from './SectionHeading';

const Wrap = styled.section`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  perspective: 1400px;
`;

const Grid = styled.div`
  max-width: 1180px;
  width: 100%;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 2.5rem;
  align-items: stretch;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const Card = styled.div`
  border-radius: 24px;
  padding: 2.6rem;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(24px);
  box-shadow: 0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.22);
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(135deg, rgba(56,189,248,0.45), transparent 30%, transparent 70%, rgba(148,163,184,0.4));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
`;

const Desc = styled.p`
  font-size: 1.06rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.72);
  transform: translateZ(28px);
  b, span { color: #67e8f9; }
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.8rem;
  transform: translateZ(40px);
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

const Stat = styled(motion.div)`
  text-align: center;
  padding: 1.1rem 0.6rem;
  border-radius: 16px;
  background: rgba(0,212,255,0.07);
  border: 1px solid rgba(0,212,255,0.2);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.15), 0 12px 30px rgba(0,0,0,0.3);
  transform: translateZ(30px);
  b { display: block; font-size: 1.7rem; color: #fff; text-shadow: 0 0 18px rgba(0,212,255,0.7); }
  span { font-size: 0.82rem; color: rgba(255,255,255,0.62); letter-spacing: 0.06em; }
`;

const Visual = styled.div`
  border-radius: 24px;
  padding: 1rem;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
  border: 1px solid rgba(255,255,255,0.12);
  backdrop-filter: blur(24px);
  box-shadow: 0 30px 80px rgba(0,0,0,0.5);
  position: relative;
  overflow: hidden;
  min-height: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Frame = styled(motion.div)`
  width: min(320px, 80%);
  height: 430px;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  transform: translateZ(60px) rotateY(-7deg) rotateX(4deg);
  border: 1px solid rgba(255,255,255,0.25);
  box-shadow: 0 30px 70px rgba(0,0,0,0.6), 0 0 50px rgba(0,212,255,0.25);
`;

const FloatTag = styled(motion.div)<{ $t: string; $l: string }>`
  position: absolute;
  top: ${(p) => p.$t};
  left: ${(p) => p.$l};
  padding: 0.6rem 1rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 700;
  background: rgba(8,14,26,0.8);
  border: 1px solid rgba(0,212,255,0.3);
  backdrop-filter: blur(12px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.5);
  transform: translateZ(90px);
  z-index: 3;
  white-space: nowrap;
`;

const About = () => (
  <Wrap id="about">
    <SectionHeading eyebrow="01 • Who I am" title="About, in 3D depth" sub="Full-stack developer crafting dimensional, human-centered web experiences." />
    <Grid>
      <TiltCard max={9}>
        <Card>
          <Desc>
            Hello! I&apos;m <span>Saran</span> — a <b>Full-Stack Developer</b> with 2+ years building
            performant apps with <span>React</span>, <span>Next.js</span>, <span>Node.js</span> and <span>TypeScript</span>.
            I love turning flat ideas into spatial, tactile interfaces with real depth and motion.
          </Desc>
          <Desc style={{ marginTop: '1rem' }}>
            From e-commerce to realtime collab tools — I obsess over clean architecture, buttery interactions,
            and 3D storytelling that makes products unforgettable.
          </Desc>
          <Stats>
            {[{ n: '50+', l: 'PROJECTS' }, { n: '2+ yrs', l: 'EXPERIENCE' }, { n: '10+', l: 'STACK' }].map((s) => (
              <Stat key={s.l} whileHover={{ y: -6, rotateX: 8 }}>{<><b>{s.n}</b><span>{s.l}</span></>}</Stat>
            ))}
          </Stats>
        </Card>
      </TiltCard>
      <TiltCard max={14}>
        <Visual>
          <Frame initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <Image src="/profile.jpg" alt="S.Saran" fill style={{ objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,212,255,0.25), transparent 55%)' }} />
          </Frame>
          <FloatTag $t="12%" $l="8%" animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}>◈ 3D-first mindset</FloatTag>
          <FloatTag $t="72%" $l="58%" animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}>⚛ React • Next.js</FloatTag>
        </Visual>
      </TiltCard>
    </Grid>
  </Wrap>
);

export default About;
