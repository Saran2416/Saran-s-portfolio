'use client';

import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import '../app/theme';

// NOTE: HeaderContainer is a motion component, so the CSS
// `translateX(-50%)` centering would be overwritten by framer-motion's
// inline transform. We pass x:'-50%' via the style prop instead so
// motion merges it with its y animation.
const HeaderContainer = styled(motion.header)<{ $scrolled: boolean }>`
  position: fixed;
  top: ${(p) => (p.$scrolled ? '12px' : '0')};
  left: 50%;
  width: ${(p) => (p.$scrolled ? 'min(1180px, calc(100% - 2rem))' : '100%')};
  border-radius: ${(p) => (p.$scrolled ? '18px' : '0')};
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  background: ${(p) => (p.$scrolled ? 'rgba(13, 20, 28, 0.72)' : 'rgba(10, 14, 19, 0.6)')};
  border: 1px solid rgba(148, 163, 184, ${(p) => (p.$scrolled ? '0.18' : '0.1')});
  border-left: none;
  border-right: none;
  box-shadow: ${(p) => (p.$scrolled ? '0 18px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)' : 'none')};
  z-index: 1000;
  padding: 0.85rem 0;
  transition: width 0.35s ease, top 0.35s ease, background 0.35s ease;
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`;

const Logo = styled(motion.div)`
  font-weight: 800;
  font-size: 1.2rem;
  letter-spacing: 0.02em;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  white-space: nowrap;
`;

const LogoCube = styled.span`
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: inline-grid;
  place-items: center;
  font-size: 0.9rem;
  color: #06121a;
  background: linear-gradient(135deg, #38bdf8, #2dd4bf);
  box-shadow: 0 6px 18px rgba(56, 189, 248, 0.35), inset 0 1px 0 rgba(255,255,255,0.5);
`;

const LogoText = styled.span`
  color: #f1f5f9;
  span { color: #38bdf8; }
`;

const Nav = styled.nav`
  display: flex;
  gap: 0.25rem;
  @media (max-width: 900px) { display: none; }
`;

const NavLink = styled(motion.a)<{ $active?: boolean }>`
  color: ${(p) => (p.$active ? '#f1f5f9' : 'rgba(203, 213, 225, 0.75)')};
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.55rem 0.9rem;
  border-radius: 10px;
  background: ${(p) => (p.$active ? 'rgba(56, 189, 248, 0.12)' : 'transparent')};
  border: 1px solid ${(p) => (p.$active ? 'rgba(56, 189, 248, 0.3)' : 'transparent')};
  transition: background 0.25s ease, color 0.25s ease;
  white-space: nowrap;
  &:hover { color: #fff; background: rgba(148, 163, 184, 0.12); }
`;

const CTA = styled(motion.a)`
  padding: 0.6rem 1.2rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.88rem;
  color: #06121a;
  background: linear-gradient(135deg, #38bdf8, #2dd4bf);
  box-shadow: 0 8px 22px rgba(56, 189, 248, 0.32), inset 0 1px 0 rgba(255,255,255,0.5);
  cursor: pointer;
  white-space: nowrap;
  @media (max-width: 900px) { display: none; }
`;

const Burger = styled.button`
  display: none;
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid rgba(148, 163, 184, 0.2);
  color: #f1f5f9;
  border-radius: 10px;
  width: 42px;
  height: 42px;
  font-size: 1.2rem;
  cursor: pointer;
  @media (max-width: 900px) { display: block; }
`;

const MobilePanel = styled(motion.div)`
  position: fixed;
  top: 74px;
  left: 1rem;
  right: 1rem;
  z-index: 999;
  border-radius: 16px;
  padding: 0.8rem;
  background: rgba(13, 20, 28, 0.94);
  border: 1px solid rgba(148, 163, 184, 0.16);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  box-shadow: 0 30px 80px rgba(0,0,0,0.6);
  display: grid;
  gap: 0.3rem;
`;

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const ids = ['hero', 'about', 'skills', 'projects', 'timeline', 'achievements', 'contact'];
      let cur = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    ['hero', 'Home'],
    ['about', 'About'],
    ['skills', 'Skills'],
    ['projects', 'Work'],
    ['timeline', 'Journey'],
    ['achievements', 'Awards'],
    ['contact', 'Contact'],
  ];

  return (
    <>
      <HeaderContainer
        $scrolled={scrolled}
        style={{ x: '-50%' }}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Inner>
          <Logo onClick={() => go('hero')} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <LogoCube>◈</LogoCube>
            <LogoText>SARAN<span>.DEV</span></LogoText>
          </Logo>
          <Nav>
            {links.map(([id, label]) => (
              <NavLink key={id} $active={active === id} onClick={() => go(id)} whileTap={{ scale: 0.96 }}>
                {label}
              </NavLink>
            ))}
          </Nav>
          <CTA onClick={() => go('contact')} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            Hire Me →
          </CTA>
          <Burger onClick={() => setOpen((v) => !v)} aria-label="Menu">{open ? '✕' : '☰'}</Burger>
        </Inner>
      </HeaderContainer>
      <AnimatePresence>
        {open && (
          <MobilePanel initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {links.map(([id, label]) => (
              <NavLink key={id} $active={active === id} onClick={() => go(id)}>{label}</NavLink>
            ))}
          </MobilePanel>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
