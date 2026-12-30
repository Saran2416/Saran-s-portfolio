'use client';

import React from 'react';
import styled from 'styled-components';
import { color, font } from '../app/tokens';
import Reveal from './Reveal';

export const Container = styled.div`
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding-inline: clamp(1.25rem, 4vw, 3.5rem);
`;

export const Rule = styled.hr`
  border: 0;
  height: 1px;
  background: ${color.line};
  margin: 0;
`;

export const MonoLabel = styled.span`
  font-family: ${font.mono};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${color.boneFaint};
`;

/**
 * Section headers are numbered and indexed like a printed contents page.
 * The rule that runs out to the right of the label is what makes the block
 * read as editorial furniture rather than a floating heading.
 */
const HeaderBlock = styled.header`
  margin-bottom: clamp(3rem, 6vw, 5rem);
`;

const HeaderTop = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.75rem;
`;

const Index = styled.span`
  font-family: ${font.mono};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: ${color.oxide};
`;

const Label = styled.span`
  font-family: ${font.mono};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${color.boneFaint};
  white-space: nowrap;
`;

const Trail = styled.span`
  flex: 1;
  height: 1px;
  background: ${color.line};
`;

const Title = styled.h2`
  font-size: clamp(2.5rem, 5.6vw, 4.25rem);
  max-width: 15ch;
  text-wrap: balance;
`;

const Lede = styled.p`
  margin-top: 1.5rem;
  max-width: 52ch;
  font-size: 1.0625rem;
  line-height: 1.7;
  color: ${color.boneDim};
`;

interface SectionHeaderProps {
  index: string;
  label: string;
  title: React.ReactNode;
  lede?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ index, label, title, lede }) => (
  <HeaderBlock>
    <Reveal>
      <HeaderTop>
        <Index>{index}</Index>
        <Label>{label}</Label>
        <Trail />
      </HeaderTop>
    </Reveal>
    <Reveal delay={0.06}>
      <Title>{title}</Title>
    </Reveal>
    {lede && (
      <Reveal delay={0.12}>
        <Lede>{lede}</Lede>
      </Reveal>
    )}
  </HeaderBlock>
);

export const Tag = styled.span`
  font-family: ${font.mono};
  font-size: 0.6875rem;
  font-weight: 400;
  letter-spacing: 0.06em;
  color: ${color.boneDim};
  padding: 0.3rem 0.6rem;
  border: 1px solid ${color.line};
  border-radius: 2px;
  white-space: nowrap;
`;