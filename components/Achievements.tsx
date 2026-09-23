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
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.4rem;
  max-width: 1180px;
  width: 100%;
`;

const Card = styled.div`
  border-radius: 20px;
  padding: 2rem 1.6rem;
  text-align: center;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02));
  border: 1px solid rgba(255,255,255,0.13);
  backdrop-filter: blur(20px);
  box-shadow: 0 22px 55px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.2);
  position: relative;
  overflow: hidden;
`;

const Orb = styled.div`
  width: 84px;
  height: 84px;
  margin: 0 auto 1rem;
  border-radius: 26px;
  display: grid;
  place-items: center;
  font-size: 2.4rem;
  background: linear-gradient(135deg, rgba(56,189,248,0.22), rgba(148,163,184,0.14));
  border: 1px solid rgba(255,255,255,0.25);
  box-shadow: 0 14px 36px rgba(0,0,0,0.45), 0 0 30px rgba(0,212,255,0.25), inset 0 1px 0 #fff;
  transform: translateZ(50px) rotateX(10deg);
`;

const Achievements = () => {
  const list = [
    { icon: '🏆', t: 'Hackathon Winner', d: '1st place — 24h build for local businesses.' },
    { icon: '◈', t: '3D Web Pioneer', d: 'Shipped R3F + motion experiences users remember.' },
    { icon: '📚', t: 'Open Source', d: 'Docs, fixes and 3D starters for the community.' },
    { icon: '🚀', t: 'Startup Impact', d: 'SaaS features used by 1000+ users.' },
    { icon: '🎓', t: 'Certified', d: 'React, Node, cloud — always leveling up.' },
    { icon: '💡', t: 'Innovation Award', d: 'Novel spatial UI recognized for creativity.' },
  ];
  return (
    <Wrap id="achievements">
      <SectionHeading eyebrow="05 • Proof" title="Achievements unlocked" sub="Trophy cards floating in 3D space." />
      <Grid>
        {list.map((a, i) => (
          <TiltCard key={a.t} max={14}>
            <Card>
              <Orb>{a.icon}</Orb>
              <h3 style={{ transform: 'translateZ(30px)', margin: '0 0 0.6rem' }}>{a.t}</h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, transform: 'translateZ(18px)' }}>{a.d}</p>
              <motion.div style={{ marginTop: '1rem', fontSize: '0.8rem', letterSpacing: '0.2em', color: '#67e8f9' }} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
                ◆ ◆ ◆
              </motion.div>
            </Card>
          </TiltCard>
        ))}
      </Grid>
    </Wrap>
  );
};

export default Achievements;
