import React from 'react';

function Tree({ position, scale = 1, tone = 0 }) {
  const c1 = tone ? '#22b24c' : '#35c759';
  const c2 = tone ? '#4de06c' : '#6fe07f';
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 1.4, 10]} />
        <meshStandardMaterial color="#8a5a2b" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.9, 0]} castShadow>
        <sphereGeometry args={[1.0, 18, 14]} />
        <meshStandardMaterial color={c1} roughness={0.8} />
      </mesh>
      <mesh position={[0.45, 2.4, 0.2]} castShadow>
        <sphereGeometry args={[0.7, 16, 12]} />
        <meshStandardMaterial color={c2} roughness={0.8} />
      </mesh>
      <mesh position={[-0.5, 2.25, -0.2]} castShadow>
        <sphereGeometry args={[0.6, 16, 12]} />
        <meshStandardMaterial color={c2} roughness={0.8} />
      </mesh>
    </group>
  );
}

function Bench({ position, rotationY = 0 }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.08, 0.5]} />
        <meshStandardMaterial color="#ff8a3d" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.75, -0.22]} castShadow>
        <boxGeometry args={[1.5, 0.4, 0.06]} />
        <meshStandardMaterial color="#ffb347" roughness={0.6} />
      </mesh>
      {[-0.65, 0.65].map((x) => (
        <mesh key={x} position={[x, 0.2, 0]} castShadow>
          <boxGeometry args={[0.08, 0.4, 0.46]} />
          <meshStandardMaterial color="#4a3a30" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function FlowerPatch({ position, radius = 1.0 }) {
  const cols = ['#ff3d81', '#ffd400', '#ffffff', '#a259ff', '#ff7a00', '#00c2ff'];
  const n = 10;
  return (
    <group position={position}>
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <cylinderGeometry args={[radius, radius, 0.12, 24]} />
        <meshStandardMaterial color="#7a4a28" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.125, 0]}>
        <cylinderGeometry args={[radius - 0.08, radius - 0.08, 0.02, 24]} />
        <meshStandardMaterial color="#3fc95a" roughness={0.9} />
      </mesh>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        const r = radius * (i % 2 ? 0.45 : 0.7);
        const c = cols[i % cols.length];
        return (
          <group key={i} position={[Math.cos(a) * r, 0.14, Math.sin(a) * r]}>
            <mesh position={[0, 0.16, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.3, 5]} />
              <meshBasicMaterial color="#2e9e3f" />
            </mesh>
            <mesh position={[0, 0.34, 0]}>
              <sphereGeometry args={[0.1, 10, 8]} />
              <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.2} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function LampPost({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.09, 2.4, 10]} />
        <meshStandardMaterial color="#ff7a00" roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.5, 0]}>
        <sphereGeometry args={[0.26, 14, 12]} />
        <meshStandardMaterial color="#fff2a8" emissive="#ffd400" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function Blanket({ position }) {
  const squares = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if ((i + j) % 2 === 0) squares.push([(i - 1) * 0.66, (j - 1) * 0.66]);
    }
  }
  return (
    <group position={position}>
      <mesh position={[0, 0.012, 0]} receiveShadow>
        <boxGeometry args={[2.0, 0.02, 2.0]} />
        <meshStandardMaterial color="#ff3d4f" roughness={0.9} />
      </mesh>
      {squares.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.026, z]}>
          <boxGeometry args={[0.66, 0.012, 0.66]} />
          <meshStandardMaterial color="#ffffff" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0.3, 0.14, 0.2]} castShadow>
        <boxGeometry args={[0.5, 0.22, 0.34]} />
        <meshStandardMaterial color="#d9a066" roughness={0.8} />
      </mesh>
      {[['#ff3d81', -0.4, -0.3], ['#ffd400', -0.55, 0.1], ['#7cff4d', -0.3, 0.4]].map(([c, x, z], i) => (
        <mesh key={i} position={[x, 0.09, z]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color={c} />
        </mesh>
      ))}
    </group>
  );
}

export default function ParkArea() {
  return (
    <group>
      {/* Canli cimen */}
      <mesh position={[24, -0.005, 7.25]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 10.5]} />
        <meshStandardMaterial color="#58d364" roughness={0.9} />
      </mesh>

      {/* Playground'dan meydana tas yol */}
      <mesh position={[17.6, 0.012, 7.5]} receiveShadow>
        <boxGeometry args={[3.2, 0.02, 1.8]} />
        <meshStandardMaterial color="#f3e3c4" roughness={0.85} />
      </mesh>

      {/* Cesme meydani */}
      <mesh position={[20.0, 0.01, 5.8]} receiveShadow>
        <cylinderGeometry args={[2.7, 2.7, 0.02, 40]} />
        <meshStandardMaterial color="#f3e3c4" roughness={0.85} />
      </mesh>
      <mesh position={[20.0, 0.022, 5.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.55, 2.8, 40]} />
        <meshStandardMaterial color="#ffb347" roughness={0.7} />
      </mesh>

      {/* Waffle truck onu kuyruk alani */}
      <mesh position={[21.9, 0.014, 9.6]} receiveShadow>
        <boxGeometry args={[3.4, 0.02, 4.6]} />
        <meshStandardMaterial color="#ffe3b3" roughness={0.85} />
      </mesh>

      {/* Bankalar */}
      <Bench position={[20.0, 0, 3.0]} rotationY={0} />
      <Bench position={[18.0, 0, 8.6]} rotationY={Math.PI} />

      {/* Agaclar */}
      <Tree position={[29.5, 0, 3.0]} scale={1.2} />
      <Tree position={[29.5, 0, 8.0]} scale={1.3} tone={1} />
      <Tree position={[29.5, 0, 12.0]} scale={1.15} />
      <Tree position={[26.0, 0, 2.5]} scale={1.05} tone={1} />

      {/* Cicek yataklari */}
      <FlowerPatch position={[26.5, 0, 5.0]} radius={1.1} />
      <FlowerPatch position={[17.8, 0, 11.3]} radius={0.9} />
      <FlowerPatch position={[27.2, 0, 11.6]} radius={1.0} />

      {/* Lambalar */}
      <LampPost position={[17.6, 0, 3.4]} />
      <LampPost position={[22.5, 0, 12.2]} />

      {/* Piknik */}
      <Blanket position={[26.5, 0, 8.2]} />
    </group>
  );
}