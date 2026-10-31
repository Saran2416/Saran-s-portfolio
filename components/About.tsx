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
  padding: 2.8rem;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(145deg, rgba(129, 140, 248, 0.14) 0%, rgba(168, 85, 247, 0.1) 50%, rgba(236, 72, 153, 0.08) 100%);
  border: 1px solid rgba(129, 140, 248, 0.35);
  backdrop-filter: blur(28px) saturate(180%);
  box-shadow: 0 40px 90px rgba(5, 5, 16, 0.75), inset 0 1px 0 rgba(255,255,255,0.22), 0 0 0 1px rgba(129, 140, 248, 0.16);
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    padding: 1px;
    background: linear-gradient(135deg, rgba(129, 140, 248, 0.6), transparent 30%, transparent 70%, rgba(236, 72, 153, 0.5));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
`;

const Desc = styled.p`
  font-size: 1.08rem;
  line-height: 1.8;
  color: rgba(226, 232, 240, 0.78);
  transform: translateZ(32px);
  b { color: #a5b4fc; font-weight: 600; }
  span { color: #c7d2fe; }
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
  padding: 1.2rem 0.6rem;
  border-radius: 16px;
  background: linear-gradient(145deg, rgba(129, 140, 248, 0.18) 0%, rgba(168, 85, 247, 0.14) 100%);
  border: 1px solid rgba(129, 140, 248, 0.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.18), 0 16px 40px rgba(5, 5, 16, 0.6), 0 0 40px rgba(99, 102, 241, 0.2);
  transform: translateZ(35px);
  b { display: block; font-size: 1.9rem; color: #f8fafc; text-shadow: 0 0 24px rgba(129, 140, 248, 0.8), 0 0 40px rgba(168, 85, 247, 0.5); }
  span { font-size: 0.8rem; color: rgba(226, 232, 240, 0.7); letter-spacing: 0.08em; }
`;

const Visual = styled.div`
  border-radius: 24px;
  padding: 1.2rem;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(145deg, rgba(129, 140, 248, 0.14) 0%, rgba(168, 85, 247, 0.1) 100%);
  border: 1px solid rgba(129, 140, 248, 0.35);
  backdrop-filter: blur(28px) saturate(180%);
  box-shadow: 0 40px 90px rgba(5, 5, 16, 0.75), inset 0 1px 0 rgba(255,255,255,0.2);
  position: relative;
  overflow: hidden;
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Frame = styled(motion.div)`
  width: min(340px, 82%);
  height: 460px;
  border-radius: 22px;
  overflow: hidden;
  position: relative;
  transform: translateZ(70px) rotateY(-8deg) rotateX(5deg);
  border: 1px solid rgba(129, 140, 248, 0.45);
  box-shadow: 0 40px 90px rgba(5, 5, 16, 0.8), 0 0 70px rgba(129, 140, 248, 0.35), inset 0 1px 0 rgba(255,255,255,0.25);
`;

const FloatTag = styled(motion.div)<{ $t: string; $l: string }>`
  position: absolute;
  top: ${(p) => p.$t};
  left: ${(p) => p.$l};
  padding: 0.65rem 1.1rem;
  border-radius: 12px;
  font-size: 0.88rem;
  font-weight: 700;
  background: linear-gradient(145deg, rgba(99, 102, 241, 0.22) 0%, rgba(168, 85, 247, 0.18) 100%);
  border: 1px solid rgba(129, 140, 248, 0.5);
  backdrop-filter: blur(16px) saturate(180%);
  box-shadow: 0 16px 40px rgba(5, 5, 16, 0.7), inset 0 1px 0 rgba(255,255,255,0.22);
  transform: translateZ(100px);
  z-index: 3;
  white-space: nowrap;
  color: #e0e7ff;
`;

const About = () => (
  <Wrap id="about">
      <SectionHeading eyebrow="01 • Who I am" title="About Me" sub="Full-stack developer building elegant, high-performance digital experiences." />
    <Grid>
      <TiltCard max={9}>
        <Card>
          <Desc>
            Hello! I&apos;m <span>Saran</span> — a <b>Full-Stack Developer</b> with 2+ years of experience building
            scalable, performant applications using <span>React</span>, <span>Next.js</span>, <span>Node.js</span> and <span>TypeScript</span>.
            I transform ideas into polished, intuitive digital products.
          </Desc>
          <Desc style={{ marginTop: '1rem' }}>
            From e-commerce platforms to real-time collaboration tools, I focus on clean architecture, seamless user experiences,
            and thoughtful design that drives results.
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
