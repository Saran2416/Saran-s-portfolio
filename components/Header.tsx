'use client';

import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { AnimatePresence, motion } from 'framer-motion';
import { color, ease, font, motion as m } from '../app/tokens';
import { NAV_LINKS } from '../lib/site';
import { Container } from './primitives';

const Bar = styled(motion.header)<{ $solid: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  border-bottom: 1px solid ${(p) => (p.$solid ? color.line : 'transparent')};
  background: ${(p) => (p.$solid ? 'rgba(12, 11, 10, 0.82)' : 'transparent')};
  backdrop-filter: ${(p) => (p.$solid ? 'blur(14px) saturate(140%)' : 'none')};
  -webkit-backdrop-filter: ${(p) => (p.$solid ? 'blur(14px) saturate(140%)' : 'none')};
  transition: background ${m.base} ${m.ease}, border-color ${m.base} ${m.ease};
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  height: 72px;
`;

const Wordmark = styled.a`
  display: inline-flex;
  align-items: baseline;
  font-family: ${font.display};
  font-size: 1.4rem;
  line-height: 1;
  color: ${color.bone};
  letter-spacing: -0.01em;

  i {
    color: ${color.oxide};
    font-style: normal;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 860px) {
    display: none;
  }
`;

const NavLink = styled.a<{ $active: boolean }>`
  position: relative;
  font-family: ${font.mono};
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${(p) => (p.$active ? color.bone : color.boneFaint)};
  transition: color ${m.fast} ${m.ease};

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -6px;
    width: 100%;
    height: 1px;
    background: ${color.oxide};
    transform: scaleX(${(p) => (p.$active ? 1 : 0)});
    transform-origin: left;
    transition: transform ${m.base} ${m.ease};
  }

  &:hover {
    color: ${color.bone};
    &::after {
      transform: scaleX(1);
    }
  }
`;

const Burger = styled.button`
  display: none;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border: 1px solid ${color.line};
  border-radius: 2px;
  color: ${color.bone};

  @media (max-width: 860px) {
    display: inline-flex;
  }

  span {
    display: block;
    width: 15px;
    height: 1px;
    background: currentColor;
    position: relative;
    &::before,
    &::after {
      content: '';
      position: absolute;
      left: 0;
      width: 15px;
      height: 1px;
      background: currentColor;
      transition: transform ${m.fast} ${m.ease};
    }
    &::before { top: -4px; }
    &::after { top: 4px; }
  }
`;

const Panel = styled(motion.nav)`
  position: fixed;
  top: 72px;
  left: 0;
  right: 0;
  z-index: 49;
  display: grid;
  gap: 0.25rem;
  padding: 1rem clamp(1.25rem, 4vw, 3.5rem) 1.75rem;
  background: rgba(12, 11, 10, 0.97);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid ${color.line};

  @media (min-width: 861px) {
    display: none;
  }
`;

const PanelLink = styled.a`
  font-family: ${font.mono};
  font-size: 0.8125rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${color.boneDim};
  padding: 0.85rem 0;
  border-bottom: 1px solid ${color.lineSoft};

  &:last-of-type {
    border-bottom: 0;
  }
`;

const Header = () => {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    // Coalesce scroll work to at most one update per animation frame: the
    // handler only schedules, so rapid scroll events never queue up
    // redundant layout queries.
    let frame = 0;
    const update = () => {
      frame = 0;
      setSolid(window.scrollY > 24);

      // Whichever section owns the upper third of the viewport is "current".
      let current = '';
      for (const [, id] of NAV_LINKS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.34) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Bar $solid={solid} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease, delay: 0.1 }}>
        <Container>
          <Row>
            <Wordmark href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              Saran<i>.</i>
            </Wordmark>

            <Nav>
              {NAV_LINKS.map(([label, id]) => (
                <NavLink key={id} href={`#${id}`} $active={active === id} onClick={(e) => { e.preventDefault(); go(id); }}>
                  {label}
                </NavLink>
              ))}
            </Nav>

            <Burger onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
              <span />
            </Burger>
          </Row>
        </Container>
      </Bar>

      <AnimatePresence>
        {open && (
          <Panel
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease }}
          >
            {NAV_LINKS.map(([label, id]) => (
              <PanelLink key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }}>
                {label}
              </PanelLink>
            ))}
          </Panel>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;