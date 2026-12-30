'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { color, font } from '../app/tokens';
import { Container, MonoLabel, SectionHeader } from './primitives';
import Reveal from './Reveal';

const Wrap = styled.section`
  padding-block: clamp(6rem, 12vw, 11rem);
`;

const Track = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
`;

// A motion.li rather than a Reveal wrapper: a div inside an ol is invalid,
// and the timeline really is a list.
const Entry = styled(motion.li)`
  display: grid;
  grid-template-columns: 96px 28px 1fr;
  gap: 0 1.75rem;
  padding-block: 2rem;
  border-bottom: 1px solid ${color.lineSoft};

  &:first-of-type {
    padding-top: 0;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
`;

const Year = styled.span`
  font-family: ${font.mono};
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: ${color.boneFaint};
  padding-top: 0.3rem;

  @media (max-width: 700px) {
    padding-top: 0;
  }
`;

const Rail = styled.div`
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 0.6rem;
    bottom: -2rem;
    width: 1px;
    background: ${color.line};
    transform: translateX(-0.5px);
  }

  ${Entry}:last-child &::before {
    bottom: auto;
    height: 0.6rem;
  }

  @media (max-width: 700px) {
    display: none;
  }
`;

const Node = styled.span<{ $current?: boolean }>`
  position: absolute;
  left: 50%;
  top: 0.55rem;
  width: 7px;
  height: 7px;
  margin-left: -3.5px;
  border-radius: 50%;
  background: ${(p) => (p.$current ? color.oxide : color.ink)};
  border: 1px solid ${(p) => (p.$current ? color.oxide : color.boneFaint)};
`;

const Title = styled.h3`
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  margin-bottom: 0.6rem;
`;

const Desc = styled.p`
  max-width: 58ch;
  font-size: 1rem;
  line-height: 1.7;
  color: ${color.boneDim};
`;

const Recognition = styled.div`
  margin-top: clamp(4rem, 8vw, 6rem);
`;

const RecGrid = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0 3rem;
  margin: 1.75rem 0 0;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const RecItem = styled.div`
  padding: 1.1rem 0;
  border-bottom: 1px solid ${color.lineSoft};

  dt {
    font-size: 0.9375rem;
    color: ${color.bone};
  }

  dd {
    margin: 0.3rem 0 0;
    font-size: 0.875rem;
    line-height: 1.6;
    color: ${color.boneFaint};
  }
`;

const entries = [
  {
    year: '2022',
    title: 'Foundations',
    desc: 'HTML, CSS and JavaScript, plus the first 3D experiments — which taught me more about patience than about code.',
    current: false,
  },
  {
    year: '2023',
    title: 'Interface craft',
    desc: 'Component architecture, Framer Motion and micro-interactions. The lesson here was that motion is a budget, not a decoration.',
    current: false,
  },
  {
    year: '2024',
    title: 'Full-stack, properly',
    desc: 'Next.js, Node APIs and real 3D with React Three Fiber. Started shipping products that people actually keep using.',
    current: false,
  },
  {
    year: '2025',
    title: 'Immersive product work',
    desc: 'WebGL-rich interfaces that stay fast and accessible. Current focus: depth without spectacle.',
    current: true,
  },
];

const recognition = [
  ['Hackathon winner', 'First place — a 24-hour build for local businesses.'],
  ['Open source', 'Documentation, fixes and 3D starters contributed back.'],
  ['Product impact', 'SaaS features used by more than a thousand people.'],
  ['Certified', 'React, Node.js and cloud fundamentals.'],
];

const Journey = () => (
  <Wrap id="journey">
    <Container>
      <SectionHeader
        index="04"
        label="Journey"
        title="Four years, compressed."
        lede="Not a straight line, but each year moved one thing forward that the next one needed."
      />

      <Track>
        {entries.map((entry, i) => (
          <Entry
            key={entry.year}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.75, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <Year>{entry.year}</Year>
            <Rail>
              <Node $current={entry.current} />
            </Rail>
            <div>
              <Title>{entry.title}</Title>
              <Desc>{entry.desc}</Desc>
            </div>
          </Entry>
        ))}
      </Track>

      <Recognition>
        <Reveal>
          <MonoLabel>Recognition</MonoLabel>
        </Reveal>
        <Reveal delay={0.06}>
          <RecGrid>
            {recognition.map(([term, detail]) => (
              <RecItem key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </RecItem>
            ))}
          </RecGrid>
        </Reveal>
      </Recognition>
    </Container>
  </Wrap>
);

export default Journey;