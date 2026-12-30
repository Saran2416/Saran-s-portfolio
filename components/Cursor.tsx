'use client';

import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { color } from '../app/tokens';

// A restrained two-part cursor: a 4px dot that tracks exactly, and a thin
// ring that trails it. No trail particles, no colour cycling — the ring only
// grows and takes the accent over something clickable.
//
// Position is written straight to the DOM inside a rAF loop, so moving the
// mouse never re-renders React. The native cursor is only hidden once this
// component has confirmed it can run, so a JS failure can never leave a
// visitor without a pointer.

const EDITABLE = 'input, textarea, select, [contenteditable="true"]';
const INTERACTIVE = 'a, button, [role="button"], summary, label';

const styles = `
  .cursor-hidden, .cursor-hidden * { cursor: none !important; }
  .cursor-hidden input, .cursor-hidden textarea,
  .cursor-hidden select, .cursor-hidden [contenteditable="true"] { cursor: text !important; }
`;

const Dot = styled.span`
  position: fixed;
  top: 0;
  left: 0;
  width: 4px;
  height: 4px;
  margin: -2px 0 0 -2px;
  border-radius: 50%;
  background: ${color.bone};
  pointer-events: none;
  z-index: 9999;
  will-change: transform;
`;

const Ring = styled.span<{ $hot: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 28px;
  height: 28px;
  margin: -14px 0 0 -14px;
  border-radius: 50%;
  border: 1px solid ${(p) => (p.$hot ? color.oxide : 'rgba(175, 167, 152, 0.45)')};
  pointer-events: none;
  z-index: 9998;
  will-change: transform;
  transition: border-color 0.25s ease;
`;

const Cursor = () => {
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const pointer = useRef({ x: -200, y: -200 });
  const ring = useRef({ x: -200, y: -200, size: 28 });
  const hot = useRef(false);
  const [active, setActive] = useState(false);
  const [isHot, setIsHot] = useState(false);

  useEffect(() => {
    // Touch and pen devices keep their native behaviour.
    if (window.matchMedia('(pointer: coarse)').matches) return;

    // The custom cursor is enabled only after mount, once matchMedia can
    // confirm the pointer is fine; it is unavailable during SSR, so this
    // cannot be state initialisation.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(true);
    document.documentElement.classList.add('cursor-hidden');

    let frame = 0;
    const loop = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pointer.current.x}px, ${pointer.current.y}px, 0)`;
      }
      const r = ring.current;
      r.x += (pointer.current.x - r.x) * 0.18;
      r.y += (pointer.current.y - r.y) * 0.18;
      const target = hot.current ? 46 : 28;
      r.size += (target - r.size) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
        ringRef.current.style.width = `${r.size}px`;
        ringRef.current.style.height = `${r.size}px`;
        ringRef.current.style.margin = `${-r.size / 2}px 0 0 ${-r.size / 2}px`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY };
      const target = e.target as HTMLElement | null;
      const next = !!target?.closest?.(INTERACTIVE);
      if (next !== hot.current) {
        hot.current = next;
        setIsHot(next);
      }
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };
    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = '1';
      if (ringRef.current) ringRef.current.style.opacity = '1';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      document.documentElement.classList.remove('cursor-hidden');
    };
  }, []);

  if (!active) return null;

  return (
    <>
      <style>{styles}</style>
      <Ring ref={ringRef} $hot={isHot} aria-hidden="true" />
      <Dot ref={dotRef} aria-hidden="true" />
    </>
  );
};

export default Cursor;