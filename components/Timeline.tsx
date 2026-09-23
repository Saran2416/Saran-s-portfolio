'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const Wrap = styled.section`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1200px;
`;

const Line = styled.div`
  position: relative;
  max-width: 860px;
  width: 100%;
  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 3px;
    transform: translateX(-50%);
    background: linear-gradient(#38bdf8, #94a3b8, #2dd4bf);
    box-shadow: 0 0 24px rgba(0,212,255,0.5);
    border-radius: 4px;
    @media (max-width: 768px) { left: 22px; }
  }
`;

const Item = styled(motion.div)<{ $left: boolean }>`
  display: flex;
  justify-content: ${(p) => (p.$left ? 'flex-start' : 'flex-end')};
  padding: ${(p) => (p.$left ? '0 52% 0 0' : '0 0 0 52%')};
  margin-bottom: 1.6rem;
  position: relative;
  transform-style: preserve-3d;
  @media (max-width: 768px) { padding: 0 0 0 58px !important; justify-content: flex-start !important; }
`;

const Card = styled.div`
  border-radius: 18px;
  padding: 1.6rem;
  width: 100%;
  max-width: 380px;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
  transform: translateZ(24px) rotateY(-2deg);
  transition: transform 0.4s ease;
  &:hover { transform: translateZ(46px) rotateY(0deg) scale(1.02); }
`;

const Dot = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  transform: translate(-50%, -50%) translateZ(40px);
  background: radial-gradient(circle at 30% 30%, #fff, #38bdf8 55%, #94a3b8);
  box-shadow: 0 0 0 6px rgba(0,212,255,0.15), 0 0 26px rgba(0,212,255,0.8);
  @media (max-width: 768px) { left: 22px; }
`;

const Timeline = () => {
  const data = [
    { year: '2022 — Origin', title: 'Started building for the web', desc: 'HTML/CSS/JS foundations, first 3D CSS experiments and static sites.' },
    { year: '2023 — Ignition', title: 'React + motion obsession', desc: 'Component architecture, Framer Motion, glassmorphism and micro-interactions.' },
    { year: '2024 — Depth', title: 'Full-stack + real 3D', desc: 'Next.js, Node APIs, Three.js / R3F — products with true spatial depth.' },
    { year: '2025 — Beyond', title: 'Immersive product craft', desc: 'Shipping fast, accessible, WebGL-rich experiences that feel alive.' },
  ];
  return (
    <Wrap id="timeline">
      <SectionHeading eyebrow="04 • Journey" title="Flight path" sub="A glowing 3D timeline — scroll to travel through time." />
      <Line>
        {data.map((d, i) => (
          <Item key={d.year} $left={i % 2 === 0} initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60, rotateY: 12 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6 }}>
            <Card>
              <div style={{ color: '#67e8f9', fontWeight: 800, letterSpacing: '0.08em' }}>{d.year}</div>
              <h4 style={{ margin: '0.5rem 0' }}>{d.title}</h4>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, fontSize: '0.95rem' }}>{d.desc}</p>
            </Card>
            <Dot />
          </Item>
        ))}
      </Line>
    </Wrap>
  );
};

export default Timeline;
