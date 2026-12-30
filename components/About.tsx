'use client';

import React from 'react';
import Image from 'next/image';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { color, font, motion as m } from '../app/tokens';
import { Container, MonoLabel, SectionHeader } from './primitives';
import Reveal from './Reveal';

const Wrap = styled.section`
  padding-block: clamp(6rem, 12vw, 11rem);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.82fr 1.18fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Figure = styled.figure`
  margin: 0;
  position: relative;
`;

const Frame = styled(motion.div)`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 1px solid ${color.line};
  border-radius: 2px;
  background: ${color.surface};

  img {
    filter: grayscale(0.5) contrast(1.02);
    transition: filter ${m.slow} ${m.ease}, transform ${m.slow} ${m.ease};
  }

  &:hover img {
    filter: grayscale(0) contrast(1);
    transform: scale(1.015);
  }

  /* A single warm wash keeps the photo in the same family as the page. */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      200deg,
      rgba(194, 86, 47, 0.1),
      transparent 45%,
      rgba(12, 11, 10, 0.45)
    );
    pointer-events: none;
  }
`;

const Caption = styled.figcaption`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 0.9rem;
  font-family: ${font.mono};
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  color: ${color.boneFaint};

  i {
    width: 14px;
    height: 1px;
    background: ${color.oxide};
  }
`;

const Body = styled.div`
  p {
    font-size: 1.125rem;
    line-height: 1.72;
    color: ${color.boneDim};

    & + p {
      margin-top: 1.4rem;
    }

    strong {
      font-weight: 500;
      color: ${color.bone};
    }
  }
`;

const Facts = styled.dl`
  margin: 3rem 0 0;
  border-top: 1px solid ${color.line};
`;

const Fact = styled.div`
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 1.5rem;
  padding: 1.05rem 0;
  border-bottom: 1px solid ${color.lineSoft};

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 0.3rem;
  }
`;

const FactValue = styled.dd`
  margin: 0;
  font-size: 0.9375rem;
  color: ${color.bone};
`;

const About = () => (
  <Wrap id="about">
    <Container>
      <SectionHeader
        index="01"
        label="About"
        title={<>A developer who cares how it <em style={{ fontStyle: 'italic', color: color.oxide }}>feels</em>.</>}
        lede="Design and implementation are the same job to me. The gap between them is where most products lose their edge."
      />

      <Grid>
        <Reveal>
          <Figure>
            <Frame
              initial={{ opacity: 0, scale: 0.985 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image src="/profile.jpg" alt="Portrait of S. Saran" fill sizes="(max-width: 900px) 90vw, 380px" style={{ objectFit: 'cover' }} />
            </Frame>
            <Caption>
              <i /> Fig. 01 — S. Saran
            </Caption>
          </Figure>
        </Reveal>

        <Reveal delay={0.08}>
          <Body>
            <p>
              I&apos;m Saran — a full-stack developer with over two years of experience
              building scalable, performant applications. Most of my work sits where design
              meets implementation: taking an interface from a rough idea to something
              shipped, accessible and genuinely fast.
            </p>
            <p>
              I&apos;ve built e-commerce platforms with real-time 3D product viewers,
              collaboration tools that sync across devices, and the unglamorous plumbing
              that holds them together. I care about clean architecture, but I care more
              about how a thing feels to use.
            </p>
          </Body>

          <Facts>
            {[
              ['Based in', 'Coimbatore, Tamil Nadu — working with teams anywhere'],
              ['Experience', '2+ years across product teams and client work'],
              ['Focus', 'Product interfaces, full-stack features, real-time systems'],
              ['Open to', 'Freelance projects and full-time roles'],
            ].map(([label, value]) => (
              <Fact key={label}>
                <MonoLabel>{label}</MonoLabel>
                <FactValue>{value}</FactValue>
              </Fact>
            ))}
          </Facts>
        </Reveal>
      </Grid>
    </Container>
  </Wrap>
);

export default About;