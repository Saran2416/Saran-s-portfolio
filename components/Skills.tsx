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
  perspective: 1400px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.4rem;
  max-width: 1180px;
  width: 100%;
`;

const Card = styled.div`
  border-radius: 20px;
  padding: 1.8rem;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.13);
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 50px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.2);
  position: relative;
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin-bottom: 1.1rem;
  transform: translateZ(30px);
`;

const Icon = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 1.6rem;
  background: linear-gradient(135deg, rgba(56,189,248,0.22), rgba(148,163,184,0.14));
  border: 1px solid rgba(255,255,255,0.2);
  box-shadow: 0 10px 26px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.3);
  transform: translateZ(40px) rotateX(8deg);
`;

const Bar = styled.div`
  height: 10px;
  border-radius: 8px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.08);
  overflow: hidden;
  transform: translateZ(20px);
  box-shadow: inset 0 2px 6px rgba(0,0,0,0.5);
`;

const Fill = styled(motion.div)`
  height: 100%;
  border-radius: 8px;
  background: linear-gradient(90deg, #38bdf8, #2dd4bf);
  box-shadow: 0 0 18px rgba(0,212,255,0.6);
`;

const Skills = () => {
  const skills = [
    { name: 'JavaScript', level: 85, icon: '🟨', d: 'ES2024 • Async • DOM 3D' },
    { name: 'React / Next.js', level: 88, icon: '⚛️', d: 'RSC • R3F • Framer Motion' },
    { name: 'TypeScript', level: 78, icon: '🔷', d: 'Strict • Generics • Zod' },
    { name: 'Node.js', level: 74, icon: '🟢', d: 'API • Auth • Realtime' },
    { name: 'Three.js / 3D', level: 72, icon: '◈', d: 'R3F • Shaders • Motion' },
    { name: 'CSS / Motion', level: 92, icon: '🎨', d: '3D transforms • Glass' },
    { name: 'Python', level: 65, icon: '🐍', d: 'Scripting • APIs • AI' },
    { name: 'Git / DevOps', level: 80, icon: '📚', d: 'CI • Vercel • Docker' },
  ];
  return (
    <Wrap id="skills">
      <SectionHeading eyebrow="02 • Arsenal" title="Skills with dimension" sub="Hover any card — true 3D tilt, glare and depth-layered UI." />
      <Grid>
        {skills.map((s, i) => (
          <TiltCard key={s.name} max={13}>
            <Card>
              <Top>
                <Icon>{s.icon}</Icon>
                <div>
                  <div style={{ fontWeight: 800, transform: 'translateZ(10px)' }}>{s.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)' }}>{s.d}</div>
                </div>
                <span style={{ marginLeft: 'auto', fontWeight: 800, color: '#67e8f9' }}>{s.level}%</span>
              </Top>
              <Bar>
                <Fill initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 1.1, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }} />
              </Bar>
            </Card>
          </TiltCard>
        ))}
      </Grid>
    </Wrap>
  );
};

export default Skills;
