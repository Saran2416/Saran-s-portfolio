'use client';

import React from 'react';
import styled from 'styled-components';
import { color, font, motion as m } from '../app/tokens';
import { Container, MonoLabel, SectionHeader } from './primitives';
import Reveal from './Reveal';

const Wrap = styled.section`
  padding-block: clamp(6rem, 12vw, 11rem);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(1.5rem, 3vw, 3rem);

  @media (max-width: 980px) {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 3rem;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Group = styled.div``;

const GroupHead = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.7rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid ${color.line};
`;

const GroupIndex = styled.span`
  font-family: ${font.mono};
  font-size: 0.625rem;
  letter-spacing: 0.1em;
  color: ${color.oxide};
`;

const GroupName = styled.h3`
  font-family: ${font.mono};
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${color.bone};
`;

const Note = styled.p`
  margin-top: 0.9rem;
  font-size: 0.875rem;
  line-height: 1.6;
  color: ${color.boneFaint};
  min-height: 2.6em;
`;

const Items = styled.ul`
  list-style: none;
  margin: 1.4rem 0 0;
  padding: 0;
`;

const Item = styled.li`
  font-size: 0.9375rem;
  color: ${color.boneDim};
  padding: 0.55rem 0;
  border-bottom: 1px solid ${color.lineSoft};
  transition: color ${m.fast} ${m.ease}, transform ${m.fast} ${m.ease},
    border-color ${m.fast} ${m.ease};

  &:last-child {
    border-bottom: 0;
  }

  &:hover {
    color: ${color.bone};
    transform: translateX(5px);
    border-color: ${color.line};
  }
`;

const Foot = styled.div`
  margin-top: clamp(3rem, 6vw, 4.5rem);
  padding-top: 1.5rem;
  border-top: 1px solid ${color.line};
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
`;

const groups = [
  {
    name: 'Frontend',
    note: 'Interfaces that stay fast as they grow.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  },
  {
    name: 'Backend & data',
    note: 'APIs, schemas, and the queries behind them.',
    items: ['Node.js', 'MongoDB', 'Prisma / PostgreSQL', 'Python'],
  },
  {
    name: '3D & motion',
    note: 'Depth — and the restraint to leave it out.',
    items: ['Three.js', 'React Three Fiber', 'Framer Motion', 'Shaders'],
  },
  {
    name: 'Tooling',
    note: 'Preview, ship, and not break production.',
    items: ['Git', 'Docker', 'Vercel', 'CI / CD'],
  },
];

const Stack = () => (
  <Wrap id="stack">
    <Container>
      <SectionHeader
        index="03"
        label="Stack"
        title="What I reach for."
        lede="A short list, on purpose. I would rather know a few tools properly than list everything I have once opened a file in."
      />

      <Grid>
        {groups.map((group, i) => (
          <Reveal key={group.name} delay={i * 0.06}>
            <Group>
              <GroupHead>
                <GroupIndex>{String(i + 1).padStart(2, '0')}</GroupIndex>
                <GroupName>{group.name}</GroupName>
              </GroupHead>
              <Note>{group.note}</Note>
              <Items>
                {group.items.map((item) => (
                  <Item key={item}>{item}</Item>
                ))}
              </Items>
            </Group>
          </Reveal>
        ))}
      </Grid>

      <Reveal>
        <Foot>
          <MonoLabel>Also comfortable with</MonoLabel>
          <MonoLabel>REST · Webhooks · Auth · Accessibility · Performance budgets</MonoLabel>
        </Foot>
      </Reveal>
    </Container>
  </Wrap>
);

export default Stack;