'use client';

import React from 'react';
import styled from 'styled-components';
import { color, font, motion as m } from '../app/tokens';
import { Container, MonoLabel } from './primitives';

const Wrap = styled.footer`
  position: relative;
  z-index: 1;
  border-top: 1px solid ${color.line};
  padding-block: clamp(3.5rem, 7vw, 5.5rem) 2rem;
`;

const Top = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 2.5rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Brand = styled.div`
  h2 {
    font-size: clamp(2.25rem, 5vw, 3.25rem);
    line-height: 1;

    i {
      font-style: normal;
      color: ${color.oxide};
    }
  }

  p {
    margin-top: 1rem;
    max-width: 30ch;
    font-size: 0.9375rem;
    line-height: 1.65;
    color: ${color.boneFaint};
  }
`;

const Col = styled.nav`
  h3 {
    font-family: ${font.mono};
    font-size: 0.625rem;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${color.boneFaint};
    margin-bottom: 1.1rem;
  }

  a {
    display: block;
    width: fit-content;
    padding: 0.3rem 0;
    font-size: 0.9375rem;
    color: ${color.boneDim};
    transition: color ${m.fast} ${m.ease}, transform ${m.fast} ${m.ease};

    &:hover {
      color: ${color.bone};
      transform: translateX(4px);
    }
  }
`;

const Bottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-top: clamp(3rem, 6vw, 4.5rem);
  padding-top: 1.5rem;
  border-top: 1px solid ${color.lineSoft};
`;

const Top_link = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: ${font.mono};
  font-size: 0.625rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${color.boneFaint};
  transition: color ${m.fast} ${m.ease};

  i {
    font-style: normal;
    transition: transform ${m.fast} ${m.ease};
  }

  &:hover {
    color: ${color.bone};
    i { transform: translateY(-3px); }
  }
`;

const navigate: Array<[string, string]> = [
  ['About', 'about'],
  ['Work', 'work'],
  ['Stack', 'stack'],
  ['Journey', 'journey'],
  ['Contact', 'contact'],
];

const elsewhere: Array<[string, string]> = [
  ['Email', 'mailto:sarithasaran875@gmail.com'],
  ['Phone', 'tel:+919150689857'],
  ['GitHub', 'https://github.com/Saran2416'],
];

const Footer = () => {
  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Wrap>
      <Container>
        <Top>
          <Brand>
            <h2>
              Saran<i>.</i>
            </h2>
            <p>Full-stack developer building interfaces that hold up — in code and in feel.</p>
          </Brand>

          <Col>
            <h3>Navigate</h3>
            {navigate.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(id);
                }}
              >
                {label}
              </a>
            ))}
          </Col>

          <Col>
            <h3>Elsewhere</h3>
            {elsewhere.map(([label, href]) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {label}
              </a>
            ))}
          </Col>
        </Top>

        <Bottom>
          <MonoLabel>© {new Date().getFullYear()} S. Saran</MonoLabel>
          <Top_link
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            Back to top <i>↑</i>
          </Top_link>
        </Bottom>
      </Container>
    </Wrap>
  );
};

export default Footer;