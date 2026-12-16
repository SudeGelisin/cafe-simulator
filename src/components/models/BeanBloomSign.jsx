import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei/web/Html';

function Bean({ position, rot = 0 }) {
  return (
    <group position={position} rotation={[0, 0, rot]}>
      <mesh scale={[0.6, 1, 0.5]} castShadow>
        <sphereGeometry args={[0.2, 16, 12]} />
        <meshStandardMaterial color="#5a2e14" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.055]} scale={[0.07, 1.6, 0.3]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color="#2a1408" />
      </mesh>
    </group>
  );
}

function Flower({ position }) {
  const petals = [0, 1, 2, 3, 4, 5];
  return (
    <group position={position}>
      {petals.map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0]} scale={[1, 1, 0.5]}>
            <sphereGeometry args={[0.09, 10, 8]} />
            <meshStandardMaterial color="#ff3d81" emissive="#ff3d81" emissiveIntensity={0.2} />
          </mesh>
        );
      })}
      <mesh position={[0, 0, 0.03]}>
        <sphereGeometry args={[0.08, 10, 8]} />
        <meshStandardMaterial color="#ffd400" emissive="#ffd400" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

export default function BeanBloomSign({ position = [0, 4.22, 3.2] }) {
  const glow = useRef();
  useFrame(({ clock }) => {
    if (glow.current) glow.current.emissiveIntensity = 0.9 + Math.sin(clock.elapsedTime * 1.6) * 0.15;
  });
  return (
    <group position={position}>
      {/* koyu ahsap cerceve */}
      <mesh castShadow>
        <boxGeometry args={[4.5, 0.95, 0.2]} />
        <meshStandardMaterial color="#4a2814" roughness={0.7} />
      </mesh>
      {/* canli turuncu levha */}
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[4.26, 0.75, 0.12]} />
        <meshStandardMaterial ref={glow} color="#ff9a1f" emissive="#ff8a00" emissiveIntensity={0.9} roughness={0.5} />
      </mesh>
      {/* sari ic cizgi */}
      <mesh position={[0, 0.34, 0.125]}>
        <boxGeometry args={[4.1, 0.03, 0.02]} />
        <meshBasicMaterial color="#ffe14d" />
      </mesh>
      <mesh position={[0, -0.34, 0.125]}>
        <boxGeometry args={[4.1, 0.03, 0.02]} />
        <meshBasicMaterial color="#ffe14d" />
      </mesh>
      {/* yan susler */}
      <Bean position={[-2.0, 0, 0.15]} rot={0.5} />
      <Bean position={[-1.7, 0.02, 0.15]} rot={-0.4} />
      <Flower position={[2.0, 0, 0.15]} />
      <Html position={[0, 0, 0.2]} center distanceFactor={14} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            color: '#ffffff',
            fontWeight: 900,
            fontSize: '26px',
            letterSpacing: '4px',
            whiteSpace: 'nowrap',
            textShadow: '0 2px 0 #7a3b00, 0 0 10px rgba(255,220,100,0.9)',
          }}
        >
          BEAN &amp; BLOOM
        </div>
      </Html>
    </group>
  );
}