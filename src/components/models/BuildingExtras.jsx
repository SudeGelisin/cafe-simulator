import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

function makeTex(draw, rx, ry) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = 4;
  if ('colorSpace' in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function drawRoof(g) {
  g.fillStyle = '#8a2a0e';
  g.fillRect(0, 0, 128, 128);
  for (let r = 0; r < 4; r++) {
    const off = (r % 2) * 32;
    for (let k = -1; k < 3; k++) {
      const x = k * 64 + off;
      const y = r * 32;
      g.fillStyle = (r + k) % 2 ? '#f0561f' : '#ff6a2a';
      g.fillRect(x + 2, y + 2, 60, 28);
      g.fillStyle = 'rgba(255,255,255,0.22)';
      g.fillRect(x + 2, y + 2, 60, 6);
      g.fillStyle = 'rgba(0,0,0,0.28)';
      g.fillRect(x + 2, y + 24, 60, 6);
    }
  }
}

function drawChecker(g) {
  g.fillStyle = '#fff6e6';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#19b8a0';
  g.fillRect(0, 0, 64, 64);
  g.fillRect(64, 64, 64, 64);
}

/* ================= Arka kanat (L'nin kolu) ================= */
const WALL_H = 4.2;
const RISE = 1.4;

function Smoke({ position }) {
  const refs = useRef([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const p = (t * 0.22 + i / 6) % 1;
      m.position.set(Math.sin(p * 5 + i) * 0.22 + p * 0.9, p * 2.4, Math.cos(p * 4 + i) * 0.12);
      m.scale.setScalar(0.22 + p * 0.7);
      m.material.opacity = 0.55 * (1 - p);
    });
  });
  return (
    <group position={position}>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} ref={(m) => (refs.current[i] = m)}>
          <sphereGeometry args={[1, 10, 8]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.4} depthWrite={false} fog={false} />
        </mesh>
      ))}
    </group>
  );
}

function BackWing() {
  const x0 = -0.8;
  const x1 = 8.25;
  const zf = -7.12;
  const zb = -10.2;
  const w = x1 - x0;
  const cx = (x0 + x1) / 2;
  const d = zf - zb;
  const cz = (zf + zb) / 2;
  const over = 0.45;
  const run = d / 2 + over;
  const ang = Math.atan2(RISE, run);
  const slope = Math.hypot(run, RISE);
  const roofTex = useMemo(() => makeTex(drawRoof, (w + 0.6) / 0.8, slope / 1.0), [w, slope]);
  const gable = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-d / 2, 0);
    s.lineTo(d / 2, 0);
    s.lineTo(0, RISE);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false });
  }, [d]);

  const roofMat = <meshStandardMaterial map={roofTex} roughness={0.7} />;
  return (
    <group>
      {/* duvarlar */}
      <mesh position={[cx, WALL_H / 2, cz]} castShadow receiveShadow>
        <boxGeometry args={[w, WALL_H, d]} />
        <meshStandardMaterial color="#ffc470" roughness={0.8} />
      </mesh>
      <mesh position={[cx, 0.15, cz]}>
        <boxGeometry args={[w + 0.1, 0.3, d + 0.1]} />
        <meshStandardMaterial color="#b8571f" roughness={0.8} />
      </mesh>

      {/* cati yuzeyleri */}
      <mesh position={[cx, WALL_H + RISE / 2, cz + run / 2]} rotation={[ang, 0, 0]} castShadow>
        <boxGeometry args={[w + 0.6, 0.14, slope]} />
        {roofMat}
      </mesh>
      <mesh position={[cx, WALL_H + RISE / 2, cz - run / 2]} rotation={[-ang, 0, 0]} castShadow>
        <boxGeometry args={[w + 0.6, 0.14, slope]} />
        {roofMat}
      </mesh>
      <mesh position={[cx, WALL_H + RISE + 0.06, cz]}>
        <boxGeometry args={[w + 0.65, 0.16, 0.22]} />
        <meshStandardMaterial color="#7a1d08" roughness={0.6} />
      </mesh>
      {/* kapak ucgenleri */}
      <mesh geometry={gable} position={[x0, WALL_H, cz]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <meshStandardMaterial color="#ffc470" roughness={0.8} />
      </mesh>
      <mesh geometry={gable} position={[x1 - 0.3, WALL_H, cz]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <meshStandardMaterial color="#ffc470" roughness={0.8} />
      </mesh>

      {/* cati pencereleri */}
      {[1.8, 6.4].map((x) => (
        <mesh
          key={x}
          position={[x, WALL_H + RISE / 2 + 0.1, cz + run / 2 - 0.1]}
          rotation={[ang, 0, 0]}
        >
          <boxGeometry args={[1.1, 0.06, 0.9]} />
          <meshStandardMaterial color="#8fe3ff" emissive="#2aa8d8" emissiveIntensity={0.35} roughness={0.15} />
        </mesh>
      ))}

      {/* yan cephe pencereleri (sag yuz) */}
      {[-8.1, -9.3].map((z) => (
        <group key={z} position={[x1 + 0.02, 2.4, z]}>
          <mesh>
            <boxGeometry args={[0.08, 1.3, 0.8]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.03, 0, 0]}>
            <boxGeometry args={[0.06, 1.05, 0.58]} />
            <meshStandardMaterial color="#7fdcff" emissive="#2aa8d8" emissiveIntensity={0.3} roughness={0.15} />
          </mesh>
          <mesh position={[0.12, -0.72, 0]}>
            <boxGeometry args={[0.26, 0.16, 0.86]} />
            <meshStandardMaterial color="#ff3d81" />
          </mesh>
          {[-0.28, 0, 0.28].map((dz, i) => (
            <mesh key={i} position={[0.14, -0.58, dz]}>
              <sphereGeometry args={[0.1, 8, 6]} />
              <meshStandardMaterial color={['#ffd400', '#ffffff', '#a259ff'][i]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* baca ve duman */}
      <mesh position={[6.6, WALL_H + RISE - 0.4, cz]} castShadow>
        <boxGeometry args={[0.7, 2.2, 0.7]} />
        <meshStandardMaterial color="#c0392b" roughness={0.85} />
      </mesh>
      <mesh position={[6.6, WALL_H + RISE + 0.75, cz]}>
        <boxGeometry args={[0.9, 0.16, 0.9]} />
        <meshStandardMaterial color="#6b2a1a" />
      </mesh>
      <Smoke position={[6.6, WALL_H + RISE + 0.9, cz]} />
    </group>
  );
}

/* ================= Zemin: fayans seridi + hali ================= */
function Rug({ x, z, w, d, border, base, stripe, round }) {
  if (round) {
    return (
      <group position={[x, 0, z]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh position={[0, 0, 0.007]} receiveShadow>
          <circleGeometry args={[w / 2, 40]} />
          <meshStandardMaterial color={border} roughness={0.95} />
        </mesh>
        <mesh position={[0, 0, 0.0075]}>
          <circleGeometry args={[w / 2 - 0.12, 40]} />
          <meshStandardMaterial color={base} roughness={0.95} />
        </mesh>
        <mesh position={[0, 0, 0.008]}>
          <circleGeometry args={[w / 4, 32]} />
          <meshStandardMaterial color={stripe} roughness={0.95} />
        </mesh>
      </group>
    );
  }
  return (
    <group position={[x, 0, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh position={[0, 0, 0.007]} receiveShadow>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial color={border} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.0075]}>
        <planeGeometry args={[w - 0.25, d - 0.25]} />
        <meshStandardMaterial color={base} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.008]}>
        <planeGeometry args={[w - 0.7, d - 0.7]} />
        <meshStandardMaterial color={stripe} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.0085]}>
        <planeGeometry args={[w - 0.95, d - 0.95]} />
        <meshStandardMaterial color={base} roughness={0.95} />
      </mesh>
    </group>
  );
}

function Floors() {
  const checker = useMemo(() => makeTex(drawChecker, 16.2 / 0.8, 1), []);
  return (
    <group>
      <mesh position={[0, 0.006, -2.7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16.2, 0.8]} />
        <meshStandardMaterial map={checker} roughness={0.5} />
      </mesh>
      <Rug x={-6.0} z={-0.1} w={3.7} d={4.4} border="#ffc83d" base="#ff5a36" stripe="#19c2b1" />
      <Rug x={-2.65} z={-1.5} w={2.6} d={2.2} border="#ffffff" base="#a259ff" stripe="#ffd400" />
      <Rug x={2.8} z={1.0} w={3.0} d={3.0} border="#ffc83d" base="#00b7ff" stripe="#ffffff" round />
    </group>
  );
}

/* ================= Kemerler + cam bolmeler ================= */
const PX = [-7.9, -4.9, -1.9, 1.9, 4.9, 7.9];
const AZ = -3.0;
const PH = 1.5;

function Arches() {
  return (
    <group>
      {PX.map((x) => (
        <group key={x} position={[x, 0, AZ]}>
          <mesh position={[0, PH / 2, 0]} castShadow>
            <boxGeometry args={[0.3, PH, 0.3]} />
            <meshStandardMaterial color="#fff3dc" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.07, 0]}>
            <boxGeometry args={[0.42, 0.14, 0.42]} />
            <meshStandardMaterial color="#ff8a1f" />
          </mesh>
          <mesh position={[0, PH - 0.06, 0]}>
            <boxGeometry args={[0.42, 0.12, 0.42]} />
            <meshStandardMaterial color="#ff8a1f" />
          </mesh>
        </group>
      ))}
      {PX.slice(0, -1).map((x, i) => {
        const x2 = PX[i + 1];
        const cx = (x + x2) / 2;
        const span = x2 - x - 0.3;
        const closed = i === 0 || i === 4;
        return (
          <group key={i}>
            <mesh position={[cx, PH, AZ]} scale={[1, 0.35, 1]} castShadow>
              <torusGeometry args={[span / 2, 0.1, 8, 28, Math.PI]} />
              <meshStandardMaterial color="#ffc83d" metalness={0.3} roughness={0.4} />
            </mesh>
            {closed && (
              <group position={[cx, 0, AZ]}>
                <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
                  <boxGeometry args={[span, 0.8, 0.2]} />
                  <meshStandardMaterial color="#b8571f" roughness={0.7} />
                </mesh>
                <mesh position={[0, 0.83, 0]}>
                  <boxGeometry args={[span + 0.1, 0.06, 0.26]} />
                  <meshStandardMaterial color="#ffc83d" metalness={0.4} roughness={0.35} />
                </mesh>
                <mesh position={[0, 1.17, 0]}>
                  <boxGeometry args={[span, 0.62, 0.04]} />
                  <meshStandardMaterial color="#cfefff" transparent opacity={0.25} roughness={0.05} depthWrite={false} />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function BuildingExtras() {
  return (
    <group>
      <BackWing />
      <Floors />
      <Arches />
    </group>
  );
}