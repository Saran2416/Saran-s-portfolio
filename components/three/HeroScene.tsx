'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// ---------------------------------------------------------------------------
// The sculpture
//
// A contour-slice object: an implied vase shape cut into eleven plates, each
// one rotated a little further than the last. Read from the side it is a
// stack; read from the front it is a twisted vessel. That second reading is
// the point — it only resolves as it turns.
//
// Everything here is deliberately slow. The object is lit like a product
// photograph (large soft key, cool bounce, one warm rim) and framed on a long
// lens, because short lenses make 3D look like a screensaver.
// ---------------------------------------------------------------------------

const PLATE_COUNT = 11;
const PLATE_THICKNESS = 0.13;
const STACK_HEIGHT = 3.05;
const ACCENT_INDEX = 6;

type Plate = {
  y: number;
  size: number;
  twist: number;
  accent: boolean;
};

const buildPlates = (): Plate[] =>
  Array.from({ length: PLATE_COUNT }, (_, i) => {
    const t = i / (PLATE_COUNT - 1);
    // Skewing the sine pushes the widest plate above centre, so the silhouette
    // leans instead of sitting perfectly symmetric.
    const bulge = Math.sin(Math.pow(t, 0.86) * Math.PI);
    return {
      y: (t - 0.5) * STACK_HEIGHT,
      size: 0.78 + bulge * 1.62,
      twist: i * 0.152,
      accent: i === ACCENT_INDEX,
    };
  });

type MotionState = {
  /** Normalised pointer, -1..1 on both axes. */
  pointer: { x: number; y: number };
  /** Page scroll progress through the hero, 0..1. */
  scroll: number;
  reduced: boolean;
};

function Sculpture({ state }: { state: React.MutableRefObject<MotionState> }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const plateRefs = useRef<Array<THREE.Mesh | null>>([]);
  const plates = useMemo(() => buildPlates(), []);

  // Two shared materials beat eleven private ones: fewer state changes and the
  // glaze stays identical across the whole stack.
  const [glaze, accentGlaze] = useMemo(
    () => [
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#E9E1D3'),
        roughness: 0.52,
        metalness: 0,
        clearcoat: 0.65,
        clearcoatRoughness: 0.3,
        sheen: 0.5,
        sheenRoughness: 0.7,
        sheenColor: new THREE.Color('#FFE7CB'),
      }),
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#C2562F'),
        roughness: 0.34,
        metalness: 0,
        clearcoat: 0.85,
        clearcoatRoughness: 0.22,
      }),
    ],
    []
  );

  useEffect(
    () => () => {
      glaze.dispose();
      accentGlaze.dispose();
    },
    [glaze, accentGlaze]
  );

  useFrame((root, delta) => {
    const { pointer, scroll, reduced } = state.current;
    const t = root.clock.elapsedTime;

    if (inner.current) {
      // Absolute assignment rather than +=, so pointer parallax and the idle
      // spin never fight each other or drift out of sync.
      inner.current.rotation.y = reduced ? 0.4 : t * 0.1 + scroll * 1.5;
    }

    if (outer.current) {
      const targetX = reduced ? 0 : pointer.y * 0.13;
      const targetZ = reduced ? 0 : -pointer.x * 0.07;
      const targetY = reduced ? 0 : pointer.x * 0.16;
      // Frame-rate independent smoothing.
      const k = 1 - Math.pow(0.001, delta);
      outer.current.rotation.x += (targetX - outer.current.rotation.x) * k;
      outer.current.rotation.z += (targetZ - outer.current.rotation.z) * k;
      outer.current.position.x += (targetY - outer.current.position.x) * k;
      outer.current.position.y += ((reduced ? 0 : -scroll * 0.5) - outer.current.position.y) * k;
    }

    if (reduced) return;

    // Each plate breathes on its own phase. Small enough to read as weight
    // settling rather than as animation.
    for (let i = 0; i < plateRefs.current.length; i++) {
      const mesh = plateRefs.current[i];
      if (!mesh) continue;
      mesh.position.y = plates[i].y + Math.sin(t * 0.45 + i * 0.6) * 0.028;
    }
  });

  return (
    <group ref={outer}>
      <group ref={inner} position={[0, 0.1, 0]}>
        {plates.map((plate, i) => (
          <RoundedBox
            key={i}
            ref={(mesh: THREE.Mesh | null) => {
              plateRefs.current[i] = mesh;
            }}
            args={[plate.size, PLATE_THICKNESS, plate.size]}
            radius={0.05}
            smoothness={4}
            creaseAngle={0.35}
            material={plate.accent ? accentGlaze : glaze}
            rotation={[0, plate.twist, 0]}
            position={[0, plate.y, 0]}
            castShadow
            receiveShadow
          />
        ))}
      </group>
    </group>
  );
}

function Studio() {
  return (
    <>
      <ambientLight intensity={0.35} />
      {/* Key: large, warm, from high front-left — the reason it reads as ceramic. */}
      <directionalLight position={[-3, 5, 4]} intensity={1.1} color="#FFF0DA" />
      {/* Rim: cool, from behind right, separates the silhouette from the page. */}
      <directionalLight position={[4, 1.5, -4]} intensity={0.7} color="#9FB6C9" />

      {/* Baked once. Lightformers give the glaze something real to reflect
          without shipping an HDR file or hitting a CDN at runtime. */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.6} position={[0, 4, 3]} scale={[9, 4, 1]} color="#FFF3E2" />
        <Lightformer intensity={1.1} position={[-5, 1, -2]} scale={[6, 7, 1]} color="#8FA9BD" />
        <Lightformer intensity={1.7} position={[5, -0.5, 2]} scale={[5, 5, 1]} color="#C2562F" />
        <Lightformer intensity={0.5} position={[0, -4, 0]} scale={[9, 9, 1]} color="#241D16" />
      </Environment>

      <ContactShadows
        position={[0, -1.95, 0]}
        opacity={0.5}
        scale={11}
        blur={2.8}
        far={4.5}
        resolution={512}
        color="#000000"
      />
    </>
  );
}

function Rig({ state }: { state: React.MutableRefObject<MotionState> }) {
  const invalidate = useThree((s) => s.invalidate);

  // Pointer and scroll live outside the canvas: the canvas itself is
  // pointer-events:none so it never eats a click meant for the page.
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      state.current.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      state.current.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      if (state.current.reduced) invalidate();
    };
    const onScroll = () => {
      const progress = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      // `state` is a shared mutable ref by design: it lives outside React's
      // render cycle so the R3F frame loop can read pointer/scroll values
      // without triggering re-renders.
      // eslint-disable-next-line react-hooks/immutability
      state.current.scroll = progress;
      if (state.current.reduced) invalidate();
    };
    onScroll();
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [state, invalidate]);

  return null;
}

export default function HeroScene() {
  const host = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [reduced, setReduced] = useState(false);

  const state = useRef<MotionState>({
    pointer: { x: 0, y: 0 },
    scroll: 0,
    reduced: false,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReduced(mq.matches);
      state.current.reduced = mq.matches;
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  // Nothing should be burning frames in a tab the visitor has scrolled past.
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '120px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const frameloop = !inView ? 'never' : reduced ? 'demand' : 'always';

  return (
    <div ref={host} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        frameloop={frameloop}
        dpr={[1, 1.75]}
        shadows
        camera={{ position: [0, 0.55, 7.4], fov: 30 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        style={{ pointerEvents: 'none' }}
      >
        <fog attach="fog" args={['#0C0B0A', 9, 19]} />
        <Studio />
        <Sculpture state={state} />
        <Rig state={state} />
      </Canvas>
    </div>
  );
}