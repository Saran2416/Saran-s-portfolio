'use client';

import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import '../app/theme';

// Diamond glass reticle cursor — slate glass diamond + sky core.
// Position is written straight to the DOM inside a rAF loop, so the
// cursor stays at full frame rate and never re-renders React on move.
// It hides over (or when focus is inside) text-entry elements so the
// native I-beam is always usable, and stays off on touch devices.
const CursorCore = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  background: #38bdf8;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.9);
  will-change: transform;
`;

const CursorDiamond = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 30px;
  height: 30px;
  margin: -15px 0 0 -15px;
  border: 1.5px solid rgba(148, 163, 184, 0.7);
  border-radius: 8px;
  pointer-events: none;
  z-index: 9998;
  background: rgba(56, 189, 248, 0.05);
  backdrop-filter: blur(2px);
  will-change: transform;
  transition: border-color 0.22s ease, background 0.22s ease;
`;

const TrailDot = styled.div<{ opacity: number; size: number }>`
  position: fixed;
  top: 0;
  left: 0;
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;
  background: radial-gradient(circle, rgba(148, 163, 184, ${(props) => props.opacity}), transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9997;
`;

interface TrailPoint {
  x: number;
  y: number;
  id: number;
  opacity: number;
  size: number;
}

const EDITABLE = 'input, textarea, select, [contenteditable="true"]';
const INTERACTIVE = 'a, button, [role="button"]';

const isEditingContext = () => {
  const ae = document.activeElement as HTMLElement | null;
  return !!ae?.closest?.(EDITABLE);
};

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100, size: 30 });
  const hovering = useRef(false);
  const frame = useRef(0);
  const idRef = useRef(0);

  const [enabled, setEnabled] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [hot, setHot] = useState(false);
  const [trail, setTrail] = useState<TrailPoint[]>([]);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    setEnabled(true);
    setHidden(isEditingContext());

    let raf = 0;
    const loop = () => {
      // Dot snaps to the pointer; the diamond trails with a soft lag.
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ring.current.x += (mouse.current.x - ring.current.x) * 0.22;
        ring.current.y += (mouse.current.y - ring.current.y) * 0.22;
        const target = hovering.current ? 44 : 30;
        ring.current.size += (target - ring.current.size) * 0.18;
        const s = ring.current.size;
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) rotate(45deg)`;
        ringRef.current.style.width = `${s}px`;
        ringRef.current.style.height = `${s}px`;
        ringRef.current.style.margin = `${-s / 2}px 0 0 ${-s / 2}px`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      mouse.current = { x: e.clientX, y: e.clientY };
      const editable = !!t?.closest?.(EDITABLE) || isEditingContext();
      setHidden((h) => (h === editable ? h : editable));
      const hov = !!t?.closest?.(INTERACTIVE);
      hovering.current = hov;
      setHot((prev) => (prev === hov ? prev : hov));

      frame.current++;
      if (frame.current % 4 === 0 && !editable) {
        const p: TrailPoint = { x: e.clientX, y: e.clientY, id: idRef.current++, opacity: 0.35, size: 8 };
        setTrail((prev) => [...prev.slice(-7), p]);
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest?.(EDITABLE)) {
        setHidden(true);
        setTrail([]);
      }
    };
    const onFocusOut = () => setHidden(isEditingContext());
    const onLeave = () => setHidden(true);

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    document.documentElement.addEventListener('mouseleave', onLeave);
    const decay = setInterval(() => {
      setTrail((prev) =>
        prev.length === 0
          ? prev
          : prev
              .map((p) => ({ ...p, opacity: p.opacity - 0.12, size: Math.max(2, p.size - 0.8) }))
              .filter((p) => p.opacity > 0.05)
      );
    }, 40);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      clearInterval(decay);
    };
  }, []);

  if (!enabled || hidden) return null;

  return (
    <>
      {trail.map((p) => (
        <TrailDot key={p.id} opacity={p.opacity} size={p.size} style={{ left: p.x - p.size / 2, top: p.y - p.size / 2 }} />
      ))}
      <CursorDiamond
        ref={ringRef}
        style={{
          borderColor: hot ? 'rgba(56,189,248,0.9)' : 'rgba(148,163,184,0.7)',
          background: hot ? 'rgba(56,189,248,0.12)' : 'rgba(56,189,248,0.05)',
        }}
      />
      <CursorCore ref={dotRef} />
    </>
  );
};

export default CustomCursor;
