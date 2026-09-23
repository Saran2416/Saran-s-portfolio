'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const HeadingWrap = styled.div`
  text-align: center;
  margin-bottom: 3.5rem;
  perspective: 900px;
  position: relative;
  z-index: 2;
`;

const Eyebrow = styled(motion.span)`
  display: inline-block;
  font-size: 0.8rem;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primary};
  border: 1px solid rgba(0, 212, 255, 0.3);
  background: rgba(0, 212, 255, 0.07);
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  margin-bottom: 1.1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 0 24px rgba(0, 212, 255, 0.15), inset 0 1px 0 rgba(255,255,255,0.15);
`;

const Title3D = styled(motion.h2)`
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  font-weight: 800;
  margin: 0;
  line-height: 1.05;
  position: relative;
  transform-style: preserve-3d;
  background: linear-gradient(92deg, #f8fafc 10%, #cbd5e1 40%, #38bdf8 65%, #e2e8f0 90%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 6px 24px rgba(0, 212, 255, 0.35)) drop-shadow(0 2px 0 rgba(0,0,0,0.6));
`;

const Sub = styled(motion.p)`
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 620px;
  margin: 1rem auto 0;
  font-size: 1.05rem;
  line-height: 1.6;
  transform: translateZ(30px);
`;

interface Props {
  eyebrow: string;
  title: string;
  sub?: string;
}

const SectionHeading: React.FC<Props> = ({ eyebrow, title, sub }) => (
  <HeadingWrap>
    <Eyebrow initial={{ opacity: 0, y: 16, rotateX: -30 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
      {eyebrow}
    </Eyebrow>
    <Title3D initial={{ opacity: 0, y: 40, rotateX: -25 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {title}
    </Title3D>
    {sub && (
      <Sub initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>
        {sub}
      </Sub>
    )}
  </HeadingWrap>
);

export default SectionHeading;
