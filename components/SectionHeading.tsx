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
  font-size: 0.78rem;
  letter-spacing: 0.38em;
  text-transform: uppercase;
  color: #c7d2fe;
  border: 1px solid rgba(129, 140, 248, 0.45);
  background: linear-gradient(90deg, rgba(99, 102, 241, 0.18) 0%, rgba(168, 85, 247, 0.16) 100%);
  padding: 0.48rem 1.3rem;
  border-radius: 999px;
  margin-bottom: 1.2rem;
  backdrop-filter: blur(16px) saturate(180%);
  box-shadow: 0 12px 40px rgba(99, 102, 241, 0.28), inset 0 1px 0 rgba(255,255,255,0.22);
`;

const Title3D = styled(motion.h2)`
  font-size: clamp(2.4rem, 5.5vw, 4rem);
  font-weight: 900;
  margin: 0;
  line-height: 1.02;
  position: relative;
  transform-style: preserve-3d;
  letter-spacing: -0.02em;
  background: linear-gradient(95deg, #f8fafc 0%, #e0e7ff 30%, #a5b4fc 60%, #c084fc 90%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 12px 40px rgba(99, 102, 241, 0.4)) drop-shadow(0 4px 20px rgba(168, 85, 247, 0.3));
`;

const Sub = styled(motion.p)`
  color: rgba(226, 232, 240, 0.76);
  max-width: 680px;
  margin: 1.2rem auto 0;
  font-size: 1.08rem;
  line-height: 1.75;
  transform: translateZ(35px);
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
