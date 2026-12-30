'use client';

import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { color, font, motion as m } from '../app/tokens';
import { site } from '../lib/site';
import { Container, MonoLabel, SectionHeader, Tag } from './primitives';
import Reveal from './Reveal';

const Wrap = styled.section`
  padding-block: clamp(6rem, 12vw, 11rem);
`;

const List = styled.div`
  border-top: 1px solid ${color.line};
`;

const Row = styled.article<{ $flip: boolean }>`
  display: grid;
  grid-template-columns: 1fr 0.86fr;
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;
  padding-block: clamp(3rem, 6vw, 5rem);
  border-bottom: 1px solid ${color.line};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }

  /* Flip the column order on alternating rows so the eye keeps moving
     down the page instead of snapping back to the left every time. */
  > *:first-child {
    @media (min-width: 901px) {
      order: ${(p) => (p.$flip ? 2 : 1)};
    }
  }
  > *:last-child {
    @media (min-width: 901px) {
      order: ${(p) => (p.$flip ? 1 : 2)};
    }
  }
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const Num = styled.span`
  font-family: ${font.mono};
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  color: ${color.oxide};
`;

const Title = styled.h3`
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.02;
  margin-bottom: 1.1rem;
`;

const Desc = styled.p`
  max-width: 44ch;
  font-size: 1rem;
  line-height: 1.72;
  color: ${color.boneDim};
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1.75rem;
`;

const Links = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-top: 2rem;
`;

const Link = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: ${font.mono};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${color.boneDim};
  transition: color ${m.fast} ${m.ease};

  i {
    font-style: normal;
    color: ${color.oxide};
    transition: transform ${m.fast} ${m.ease};
  }

  &:hover {
    color: ${color.bone};
    i { transform: translate(3px, -3px); }
  }
`;

// --- Specimen plates -------------------------------------------------------
// Hand-drawn SVG marks rather than screenshots. A fake UI mockup at this
// size always looks like a mockup; a geometric mark just looks deliberate.

const LINE = 'rgba(175, 167, 152, 0.26)';
const BONE = 'rgba(233, 225, 211, 0.5)';

const Specimen: React.FC<{ kind: 'commerce' | 'tasks' | 'globe' }> = ({ kind }) => {
  if (kind === 'commerce') {
    return (
      <svg viewBox="0 0 300 220" fill="none" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx="150" cy={158 - i * 12} rx="76" ry="21" stroke={LINE} />
        ))}
        <ellipse cx="150" cy="104" rx="76" ry="21" fill="rgba(233,225,211,0.05)" stroke={BONE} />
        <rect x="124" y="42" width="52" height="52" rx="9" stroke={color.oxide} fill="rgba(194,86,47,0.14)" />
        <path d="M124 68h52" stroke={color.oxide} strokeOpacity="0.45" />
      </svg>
    );
  }

  if (kind === 'tasks') {
    const cols = [
      [0, 1, 2],
      [0, 1],
      [0, 1, 2],
      [1],
    ];
    return (
      <svg viewBox="0 0 300 220" fill="none" aria-hidden="true">
        {cols.map((cards, c) =>
          cards.map((r) => {
            const accent = c === 1 && r === 1;
            return (
              <rect
                key={`${c}-${r}`}
                x={38 + c * 58}
                y={44 + r * 46}
                width="44"
                height="34"
                rx="4"
                stroke={accent ? color.oxide : LINE}
                fill={accent ? 'rgba(194,86,47,0.16)' : 'rgba(233,225,211,0.035)'}
              />
            );
          })
        )}
        <path d="M30 34h240" stroke={LINE} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 300 220" fill="none" aria-hidden="true">
      <circle cx="150" cy="110" r="74" stroke={BONE} />
      {[24, 50].map((ry) => (
        <ellipse key={`h${ry}`} cx="150" cy="110" rx="74" ry={ry} stroke={LINE} />
      ))}
      {[24, 50].map((rx) => (
        <ellipse key={`v${rx}`} cx="150" cy="110" rx={rx} ry="74" stroke={LINE} />
      ))}
      <path d="M76 110h148" stroke={LINE} />
      <circle cx="188" cy="78" r="5.5" fill={color.oxide} />
      <circle cx="188" cy="78" r="13" stroke={color.oxide} strokeOpacity="0.4" />
    </svg>
  );
};

const Plate = styled(motion.div)`
  position: relative;
  aspect-ratio: 4 / 3;
  border: 1px solid ${color.line};
  border-radius: 2px;
  background:
    linear-gradient(rgba(175, 167, 152, 0.05) 1px, transparent 1px) 0 0 / 100% 32px,
    linear-gradient(90deg, rgba(175, 167, 152, 0.05) 1px, transparent 1px) 0 0 / 32px 100%,
    ${color.surface};
  transform-style: preserve-3d;
  perspective: 900px;
  overflow: hidden;

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    padding: 8%;
    transform: translateZ(26px);
  }
`;

const PlateTag = styled.span`
  position: absolute;
  left: 0.9rem;
  bottom: 0.8rem;
  font-family: ${font.mono};
  font-size: 0.625rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${color.boneFaint};
  transform: translateZ(14px);
`;

const projects = [
  {
    n: '01',
    year: '2025',
    title: 'Nebula Commerce',
    desc: 'A storefront built around a real-time 3D product viewer — rotate, inspect and configure before anything reaches the cart. Stripe checkout and a MongoDB catalogue behind it.',
    stack: ['Next.js', 'React Three Fiber', 'Stripe', 'MongoDB'],
    kind: 'commerce' as const,
    figure: 'Fig. 02 — Commerce',
  },
  {
    n: '02',
    year: '2024',
    title: 'Orbit Tasks',
    desc: 'A collaboration board where cards carry depth. Live presence, cursors and optimistic updates over Socket.io, with Prisma and Postgres keeping every view identical.',
    stack: ['React', 'Socket.io', 'Prisma', 'PostgreSQL'],
    kind: 'tasks' as const,
    figure: 'Fig. 03 — Collaboration',
  },
  {
    n: '03',
    year: '2024',
    title: 'Atmos Weather',
    desc: 'A forecast drawn on a WebGL globe. Drag the earth, drop a pin, and read the week as layers instead of a list — built because a table of numbers was never the point.',
    stack: ['Three.js', 'Chart.js', 'REST'],
    kind: 'globe' as const,
    figure: 'Fig. 04 — Cartography',
  },
];

const Work = () => (
  <Wrap id="work">
    <Container>
      <SectionHeader
        index="02"
        label="Selected work"
        title="Three things I shipped."
        lede="Live product work, not exercises. Source on request — I am happy to walk through any of them line by line."
      />

      <List>
        {projects.map((p, i) => (
          <Row key={p.title} $flip={i % 2 === 1}>
            <Reveal>
              <Meta>
                <Num>{p.n}</Num>
                <MonoLabel>{p.year}</MonoLabel>
              </Meta>
              <Title>{p.title}</Title>
              <Desc>{p.desc}</Desc>
              <Tags>
                {p.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </Tags>
              <Links>
                <Link href={site.github} target="_blank" rel="noreferrer">
                  Source <i>↗</i>
                </Link>
                <Link
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`About ${p.title}`)}`}
                >
                  Walkthrough <i>→</i>
                </Link>
              </Links>
            </Reveal>

            <Reveal delay={0.08}>
              <TiltPlate>
                <Plate
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Specimen kind={p.kind} />
                  <PlateTag>{p.figure}</PlateTag>
                </Plate>
              </TiltPlate>
            </Reveal>
          </Row>
        ))}
      </List>
    </Container>
  </Wrap>
);

// Pointer-driven parallax on the specimen plate. Layers sit at different
// translateZ depths, so the tilt reads as real parallax rather than a flat
// image being skewed.
const TiltPlate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 140, damping: 20 });
  const sry = useSpring(ry, { stiffness: 140, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 9);
    rx.set((0.5 - (e.clientY - r.top) / r.height) * 9);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ perspective: 900 }}
    >
      <motion.div style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}>
        {children}
      </motion.div>
    </div>
  );
};

export default Work;