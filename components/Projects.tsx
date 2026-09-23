'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';
import SectionHeading from './SectionHeading';

const Wrap = styled.section`
  padding: 6rem 2rem;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  perspective: 1500px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(330px, 1fr));
  gap: 1.6rem;
  max-width: 1180px;
  width: 100%;
`;

const Card = styled.div`
  border-radius: 22px;
  padding: 0;
  overflow: hidden;
  isolation: isolate;
  height: 100%;
  transform-style: preserve-3d;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.14);
  backdrop-filter: blur(22px);
  box-shadow: 0 28px 70px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
`;

const Thumb = styled.div<{ $g: string }>`
  height: 170px;
  background: ${(p) => p.$g};
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.4rem;
  transform: translateZ(1px);
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(5,6,15,0.85), transparent 60%), radial-gradient(400px 200px at 50% 0%, rgba(255,255,255,0.25), transparent);
  }
  span { transform: translateZ(50px) rotateX(8deg); filter: drop-shadow(0 12px 24px rgba(0,0,0,0.5)); z-index: 1; }
`;

const Body = styled.div`
  padding: 1.7rem;
  transform-style: preserve-3d;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 1rem 0 1.4rem;
  transform: translateZ(24px);
`;

const Tag = styled.span`
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 0.32rem 0.7rem;
  border-radius: 999px;
  color: #a5f3fc;
  background: rgba(0,212,255,0.10);
  border: 1px solid rgba(0,212,255,0.28);
`;

const BtnRow = styled.div`
  display: flex;
  gap: 0.7rem;
  transform: translateZ(32px);
`;

const Btn = styled(motion.a)`
  flex: 1;
  text-align: center;
  padding: 0.75rem;
  border-radius: 12px;
  font-weight: 800;
  font-size: 0.88rem;
  border: 1px solid rgba(0,212,255,0.4);
  color: #d9fbff;
  background: rgba(0,212,255,0.08);
  cursor: pointer;
  &:last-child {
    background: linear-gradient(135deg, #00d4ff, #00ffcc);
    color: #001318;
    border-color: rgba(255,255,255,0.5);
  }
`;

const Projects = () => {
  const data = [
    { title: 'Nebula Commerce 3D', desc: 'Immersive e-commerce with 3D product viewer, cart physics and Stripe checkout.', stack: ['Next.js', 'R3F', 'Stripe', 'MongoDB'], icon: '🛒', g: 'linear-gradient(135deg,#0c4a6e,#164e63 60%,#1e293b)' },
    { title: 'Orbit Tasks', desc: 'Realtime collab board with drag-depth cards, presence and live cursors.', stack: ['React', 'Socket.io', 'Prisma', 'Postgres'], icon: '🛰️', g: 'linear-gradient(135deg,#134e4a,#0f766e 60%,#1e293b)' },
    { title: 'Atmos Weather Sphere', desc: 'Globe-visual weather dashboard with WebGL earth + forecast layers.', stack: ['Three.js', 'API', 'Chart.js'], icon: '🌐', g: 'linear-gradient(135deg,#334155,#475569 60%,#1e293b)' },
  ];
  return (
    <Wrap id="projects">
      <SectionHeading eyebrow="03 • Selected work" title="Projects in orbit" sub="Tilt, shine and layered depth — every card is a tiny 3D scene." />
      <Grid>
        {data.map((p, i) => (
          <TiltCard key={p.title} max={12}>
            <Card>
              <Thumb $g={p.g}><span>{p.icon}</span></Thumb>
              <Body>
                <div style={{ fontSize: '0.78rem', letterSpacing: '0.22em', color: '#67e8f9' }}>0{i + 1} — FEATURED</div>
                <h3 style={{ margin: '0.5rem 0', fontSize: '1.4rem', transform: 'translateZ(30px)' }}>{p.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.68)', lineHeight: 1.6, transform: 'translateZ(18px)' }}>{p.desc}</p>
                <Tags>{p.stack.map((t) => <Tag key={t}>{t}</Tag>)}</Tags>
                <BtnRow>
                  <Btn whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} href="https://github.com" target="_blank">GitHub</Btn>
                  <Btn whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} href="https://demo.com" target="_blank">Live 3D ↗</Btn>
                </BtnRow>
              </Body>
            </Card>
          </TiltCard>
        ))}
      </Grid>
    </Wrap>
  );
};

export default Projects;
