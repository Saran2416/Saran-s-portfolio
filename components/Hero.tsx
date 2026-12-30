'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import styled from 'styled-components';
import { motion, useReducedMotion } from 'framer-motion';
import { color, font, motion as m } from '../app/tokens';
import { site } from '../lib/site';
import { Container, MonoLabel } from './primitives';

const HeroScene = dynamic(() => import('./three/HeroScene'), { ssr: false });

const Wrap = styled.section`
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: 72px;
  overflow: hidden;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.02fr 0.98fr;
  align-items: center;
  gap: 2rem;
  flex: 1;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
  }
`;

const Copy = styled.div`
  position: relative;
  z-index: 2;
  padding-block: clamp(3rem, 8vh, 6rem);
`;

const Role = styled(MonoLabel)`
  display: block;
  margin-bottom: 1.75rem;
  color: ${color.boneDim};
`;

const Headline = styled.h1`
  font-size: clamp(3.1rem, 8.2vw, 6.4rem);
  line-height: 0.96;
  letter-spacing: -0.035em;
  max-width: 12ch;

  em {
    font-style: italic;
    color: ${color.oxide};
  }
`;

const Line = styled(motion.span)`
  display: block;
`;

const Lede = styled(motion.p)`
  margin-top: 2rem;
  max-width: 46ch;
  font-size: 1.0625rem;
  line-height: 1.72;
  color: ${color.boneDim};
`;

const Actions = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1.75rem;
  margin-top: 2.75rem;
  flex-wrap: wrap;
`;

const Primary = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.9rem 1.5rem;
  background: ${color.bone};
  color: ${color.ink};
  font-family: ${font.mono};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border-radius: 2px;
  transition: background ${m.fast} ${m.ease};

  &:hover {
    background: #FFFFFF;
  }
`;

const Secondary = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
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
    i { transform: translateX(4px); }
  }
`;

// The sculpture lives in its own grid cell on desktop and drops behind the
// copy on narrow screens, where a full-bleed object would fight the type.
const Stage = styled.div`
  position: relative;
  align-self: stretch;
  min-height: clamp(420px, 74svh, 760px);

  &::before {
    content: '';
    position: absolute;
    inset: 8% 4%;
    background: radial-gradient(
      58% 52% at 50% 46%,
      rgba(194, 86, 47, 0.13),
      rgba(143, 169, 189, 0.05) 45%,
      transparent 72%
    );
    pointer-events: none;
  }

  @media (max-width: 1000px) {
    position: absolute;
    inset: 0;
    min-height: 0;
    opacity: 0.42;
    mask-image: linear-gradient(to bottom, #000 30%, transparent 92%);
    -webkit-mask-image: linear-gradient(to bottom, #000 30%, transparent 92%);
  }
`;

const Meta = styled(motion.div)`
  border-top: 1px solid ${color.line};
`;

const MetaRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);

  @media (max-width: 760px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const MetaCell = styled.div`
  padding: 1.15rem 1.5rem 1.15rem 0;
  border-right: 1px solid ${color.lineSoft};

  &:last-child {
    border-right: 0;
  }

  @media (max-width: 760px) {
    &:nth-child(2n) {
      border-right: 0;
    }
    &:nth-child(-n + 2) {
      border-bottom: 1px solid ${color.lineSoft};
    }
  }
`;

const MetaValue = styled.div`
  margin-top: 0.4rem;
  font-size: 0.9375rem;
  color: ${color.bone};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const StatusDot = styled.i`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${color.sage};
  box-shadow: 0 0 0 0 rgba(147, 168, 138, 0.5);
  animation: pulse 2.8s ease-out infinite;

  @keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(147, 168, 138, 0.45); }
    70% { box-shadow: 0 0 0 7px rgba(147, 168, 138, 0); }
    100% { box-shadow: 0 0 0 0 rgba(147, 168, 138, 0); }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const enter = (delay: number, reduced: boolean) => ({
  initial: reduced ? false : { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const Hero = () => {
  const reduced = useReducedMotion();

  return (
    <Wrap id="top">
      <Container>
        <Grid>
          <Copy>
            <motion.span {...enter(0.15, !!reduced)}>
              <Role>Full-stack developer</Role>
            </motion.span>

            <Headline>
              <Line {...enter(0.25, !!reduced)}>I build interfaces</Line>
              <Line {...enter(0.34, !!reduced)}>
                that feel <em>considered</em>.
              </Line>
            </Headline>

            <Lede {...enter(0.46, !!reduced)}>
              Two years of shipping product work — React and Next.js in front, Node and
              Postgres behind, and the occasional shader when it earns its place.
            </Lede>

            <Actions {...enter(0.56, !!reduced)}>
              <Primary
                href="#work"
                whileHover={reduced ? undefined : { y: -2 }}
                whileTap={reduced ? undefined : { scale: 0.985 }}
              >
                Selected work
              </Primary>
              <Secondary
                href={`mailto:${site.email}`}
                whileHover={reduced ? undefined : { x: 2 }}
              >
                {site.email} <i>→</i>
              </Secondary>
            </Actions>
          </Copy>

          <Stage>
            <HeroScene />
          </Stage>
        </Grid>
      </Container>

      <Meta {...enter(0.75, !!reduced)}>
        <Container>
          <MetaRow>
            <MetaCell>
              <MonoLabel>Based in</MonoLabel>
              <MetaValue>{site.location}</MetaValue>
            </MetaCell>
            <MetaCell>
              <MonoLabel>Local time</MonoLabel>
              <MetaValue>GMT +5:30</MetaValue>
            </MetaCell>
            <MetaCell>
              <MonoLabel>Experience</MonoLabel>
              <MetaValue>2+ years, product teams</MetaValue>
            </MetaCell>
            <MetaCell>
              <MonoLabel>Availability</MonoLabel>
              <MetaValue>
                <StatusDot /> Open to work
              </MetaValue>
            </MetaCell>
          </MetaRow>
        </Container>
      </Meta>
    </Wrap>
  );
};

export default Hero;