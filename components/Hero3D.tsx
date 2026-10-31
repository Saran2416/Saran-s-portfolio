'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Sparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function Knot() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.18;
    ref.current.rotation.y += delta * 0.26;
    const s = 0.82 + Math.sin(state.clock.elapsedTime * 1.1) * 0.03;
    ref.current.scale.setScalar(s);
  });
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.9}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[0.82, 0.24, 160, 24]} />
        <meshStandardMaterial
          color="#10102a"
          emissive="#818cf8"
          emissiveIntensity={0.6}
          roughness={0.18}
          metalness={0.92}
        />
      </mesh>
    </Float>
  );
}

function WireIco({ position, scale = 1, color = '#94a3b8', speed = 0.5 }: { position: [number, number, number]; scale?: number; color?: string; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y += delta * speed * 1.3;
  });
  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={ref} position={position} scale={scale}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.75} />
      </mesh>
    </Float>
  );
}

function Rig() {
  useFrame((state) => {
    const x = state.pointer.x * 0.35;
    const y = state.pointer.y * 0.25;
    state.camera.position.x += (x - state.camera.position.x) * 0.05;
    state.camera.position.y += (y - state.camera.position.y) * 0.05;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

const Hero3D = () => {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.4], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 4]} intensity={2} color="#e0e7ff" />
      <pointLight position={[-5, -3, 2]} intensity={18} color="#a78bfa" />
      <pointLight position={[5, 3, 2]} intensity={32} color="#818cf8" />
      <pointLight position={[0, 2, -4]} intensity={16} color="#ec4899" />
      <Stars radius={70} depth={40} count={2000} factor={4} saturation={0.8} fade speed={1.2} />
      <Sparkles count={70} scale={[9, 6, 5]} size={4} speed={0.5} color="#c7d2fe" opacity={0.7} />
      <Knot />
      <WireIco position={[-2.3, 1.1, 0]} scale={0.75} color="#a78bfa" speed={0.5} />
      <WireIco position={[2.3, -1, -0.3]} scale={0.65} color="#c084fc" speed={0.7} />
      <WireIco position={[1.9, 1.5, -1.2]} scale={0.38} color="#ec4899" speed={0.9} />
      <ContactShadows position={[0, -2, 0]} opacity={0.6} scale={12} blur={3} far={5} color="#818cf8" />
      <Rig />
    </Canvas>
  );
};

export default Hero3D;
