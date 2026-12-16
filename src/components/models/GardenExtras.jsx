import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { tod } from '../../game/timeOfDay';

const sr = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const FLC = ['#ff3d81', '#ffd400', '#ffffff', '#a259ff', '#ff7a00', '#00c2ff'];

/* ================= Pergola ================= */
const PZ = [4.6, 6.65, 8.35, 10.1];
const PH2 = 2.55;

function Pergola() {
  const len = PZ[3] - PZ[0] + 0.6;
  const cz = (PZ[0] + PZ[3]) / 2;
  return (
    <group>
      {PZ.map((z, bi) => (
        <group key={bi}>
          {[-1.75, 1.75].map((x) => (
            <group key={x} position={[x, 0, z]}>
              <mesh position={[0, PH2 / 2, 0]} castShadow>
                <boxGeometry args={[0.22, PH2, 0.22]} />
                <meshStandardMaterial color="#fff6e6" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.08, 0]}>
                <boxGeometry args={[0.34, 0.16, 0.34]} />
                <meshStandardMaterial color="#ff8a1f" />
              </mesh>
            </group>
          ))}
          <mesh position={[0, PH2 + 0.07, z]} castShadow>
            <boxGeometry args={[4.3, 0.14, 0.2]} />
            <meshStandardMaterial color="#d98a3c" roughness={0.7} />
          </mesh>
          {Array.from({ length: 9 }).map((_, k) => {
            const s = bi * 9 + k;
            const col = FLC[Math.floor(sr(s + 3) * 6)];
            return (
              <group key={k} position={[-1.9 + k * 0.475, PH2 + 0.2, z]}>
                <mesh scale={[1, 0.8, 1]}>
                  <sphereGeometry args={[0.17 + sr(s) * 0.08, 8, 6]} />
                  <meshStandardMaterial color={k % 2 ? '#1fbb4c' : '#15a43f'} roughness={0.9} />
                </mesh>
                {k % 2 === 0 && (
                  <mesh position={[0.05, 0.12, 0.1]}>
                    <sphereGeometry args={[0.085, 8, 6]} />
                    <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.25} />
                  </mesh>
                )}
                {k % 3 === 0 && (
                  <group>
                    <mesh position={[0, -0.45, 0]}>
                      <cylinderGeometry args={[0.012, 0.012, 0.6, 4]} />
                      <meshBasicMaterial color="#2e9e3f" />
                    </mesh>
                    <mesh position={[0, -0.8, 0]}>
                      <sphereGeometry args={[0.1, 8, 6]} />
                      <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.25} />
                    </mesh>
                  </group>
                )}
              </group>
            );
          })}
          <mesh position={[0, PH2 - 0.55, z]}>
            <sphereGeometry args={[0.14, 10, 8]} />
            <meshBasicMaterial color="#ffd27a" />
          </mesh>
          <mesh position={[0, PH2 - 0.22, z]}>
            <cylinderGeometry args={[0.008, 0.008, 0.5, 4]} />
            <meshBasicMaterial color="#6b4a2a" />
          </mesh>
        </group>
      ))}
      {[-1.5, -0.5, 0.5, 1.5].map((x) => (
        <mesh key={x} position={[x, PH2 + 0.16, cz]}>
          <boxGeometry args={[0.1, 0.1, len]} />
          <meshStandardMaterial color="#c97a2f" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

/* ================= Sera ================= */
function Pot({ position, color = '#ff7a45', leaf = '#2fcf5a', flower, s = 1 }) {
  return (
    <group position={position} scale={s}>
      <mesh position={[0, 0.1, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.11, 0.2, 12]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
      {[[0, 0.3, 0, 0.16], [-0.1, 0.26, 0.04, 0.11], [0.1, 0.27, -0.03, 0.12]].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} scale={[1, 1.15, 1]} castShadow>
          <sphereGeometry args={[r, 10, 8]} />
          <meshStandardMaterial color={i === 0 ? leaf : '#6fe07f'} roughness={0.85} />
        </mesh>
      ))}
      {flower && (
        <mesh position={[0.04, 0.46, 0.04]}>
          <sphereGeometry args={[0.07, 8, 6]} />
          <meshStandardMaterial color={flower} emissive={flower} emissiveIntensity={0.3} />
        </mesh>
      )}
    </group>
  );
}

function Greenhouse({ position = [12.2, 0, -7.4] }) {
  const W = 4.2;
  const D = 3.4;
  const WH = 1.9;
  const RISE = 1.0;
  const B = 0.35;
  const top = B + WH;
  const run = D / 2 + 0.12;
  const ang = Math.atan2(RISE, run);
  const slope = Math.hypot(run, RISE);
  const light = useRef();
  const mats = useRef([]);
  useFrame(() => {
    const n = tod.night;
    if (light.current) light.current.intensity = 5 * n;
    mats.current.forEach((m) => {
      if (m) m.emissiveIntensity = 0.25 + 1.8 * n;
    });
  });
  const glass = (
    <meshStandardMaterial color="#bff3ff" transparent opacity={0.24} roughness={0.05} depthWrite={false} side={THREE.DoubleSide} />
  );
  const frame = <meshStandardMaterial color="#f4fff7" roughness={0.5} />;
  const triShape = new THREE.Shape();
  triShape.moveTo(-D / 2, 0);
  triShape.lineTo(D / 2, 0);
  triShape.lineTo(0, RISE);
  triShape.closePath();

  const bench = (x, z, w, d, pots) => (
    <group position={[x, B, z]}>
      <mesh position={[0, 0.27, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.08, d]} />
        <meshStandardMaterial color="#d98a3c" roughness={0.7} />
      </mesh>
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * (w / 2 - 0.08), 0.13, 0]}>
          <boxGeometry args={[0.08, 0.26, d - 0.1]} />
          <meshStandardMaterial color="#8a5a2b" />
        </mesh>
      ))}
      {pots.map((p, i) => (
        <Pot key={i} position={[p[0], 0.31, p[1]]} color={p[2]} leaf={p[3]} flower={p[4]} s={0.9} />
      ))}
    </group>
  );

  return (
    <group position={position}>
      {/* taban */}
      <mesh position={[0, B / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[W + 0.2, B, D + 0.2]} />
        <meshStandardMaterial color="#c9853f" roughness={0.85} />
      </mesh>
      <mesh position={[0, B + 0.01, 0]} receiveShadow>
        <boxGeometry args={[W - 0.1, 0.02, D - 0.1]} />
        <meshStandardMaterial color="#f0dcae" roughness={0.8} />
      </mesh>

      {/* cam duvarlar */}
      <mesh position={[0, B + WH / 2, -D / 2]}>
        <boxGeometry args={[W, WH, 0.05]} />
        {glass}
      </mesh>
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * (W / 2), B + WH / 2, 0]}>
          <boxGeometry args={[0.05, WH, D]} />
          {glass}
        </mesh>
      ))}
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * 1.3, B + WH / 2, D / 2]}>
          <boxGeometry args={[1.6, WH, 0.05]} />
          {glass}
        </mesh>
      ))}

      {/* kasa direkleri */}
      {[
        [-W / 2, -D / 2], [W / 2, -D / 2], [-W / 2, D / 2], [W / 2, D / 2],
        [-0.5, D / 2], [0.5, D / 2], [0, -D / 2], [-W / 2, 0], [W / 2, 0],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, B + WH / 2, z]} castShadow>
          <boxGeometry args={[0.1, WH, 0.1]} />
          {frame}
        </mesh>
      ))}
      {/* ust kirisler */}
      <mesh position={[0, top, -D / 2]}><boxGeometry args={[W + 0.1, 0.1, 0.1]} />{frame}</mesh>
      <mesh position={[0, top, D / 2]}><boxGeometry args={[W + 0.1, 0.1, 0.1]} />{frame}</mesh>
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * (W / 2), top, 0]}><boxGeometry args={[0.1, 0.1, D + 0.1]} />{frame}</mesh>
      ))}

      {/* cati */}
      <mesh position={[0, top + RISE / 2, run / 2 - 0.06]} rotation={[ang, 0, 0]}>
        <boxGeometry args={[W + 0.2, 0.05, slope]} />
        {glass}
      </mesh>
      <mesh position={[0, top + RISE / 2, -run / 2 + 0.06]} rotation={[-ang, 0, 0]}>
        <boxGeometry args={[W + 0.2, 0.05, slope]} />
        {glass}
      </mesh>
      {[-1.5, -0.75, 0, 0.75, 1.5].map((x) => (
        <group key={x}>
          <mesh position={[x, top + RISE / 2 + 0.04, run / 2 - 0.06]} rotation={[ang, 0, 0]}>
            <boxGeometry args={[0.06, 0.06, slope]} />
            {frame}
          </mesh>
          <mesh position={[x, top + RISE / 2 + 0.04, -run / 2 + 0.06]} rotation={[-ang, 0, 0]}>
            <boxGeometry args={[0.06, 0.06, slope]} />
            {frame}
          </mesh>
        </group>
      ))}
      <mesh position={[0, top + RISE + 0.04, 0]}>
        <boxGeometry args={[W + 0.25, 0.1, 0.12]} />
        <meshStandardMaterial color="#2fc956" roughness={0.5} />
      </mesh>
      {[-1, 1].map((sx) => (
        <mesh key={sx} position={[sx * (W / 2), top, 0]} rotation={[0, Math.PI / 2, 0]}>
          <shapeGeometry args={[triShape]} />
          {glass}
        </mesh>
      ))}

      {/* ic: raflar ve bitkiler */}
      {bench(0, -D / 2 + 0.5, 3.7, 0.65, [
        [-1.4, 0, '#ff7a45', '#2fcf5a', '#ff3d81'], [-0.7, 0, '#ffd400', '#1fbb4c', '#ffffff'],
        [0, 0, '#00b7ff', '#2fcf5a', '#ffd400'], [0.7, 0, '#ff3d81', '#1fbb4c', '#a259ff'],
        [1.4, 0, '#ff7a45', '#2fcf5a', '#ff7a00'],
      ])}
      {bench(-W / 2 + 0.45, 0.1, 0.6, 1.8, [
        [0, -0.6, '#a259ff', '#2fcf5a', '#ff3d81'], [0, 0, '#ff7a45', '#1fbb4c', '#ffd400'],
        [0, 0.6, '#19c2b1', '#2fcf5a', '#ffffff'],
      ])}
      {bench(W / 2 - 0.45, 0.1, 0.6, 1.8, [
        [0, -0.6, '#ffd400', '#1fbb4c', '#ff7a00'], [0, 0, '#ff3d81', '#2fcf5a', '#ffffff'],
        [0, 0.6, '#00b7ff', '#1fbb4c', '#a259ff'],
      ])}
      <Pot position={[0, B, 0.35]} color="#ff7a45" leaf="#1fbb4c" flower="#ff3d81" s={2.2} />

      {/* asma bitkiler */}
      {[-1.2, 0, 1.2].map((x, i) => (
        <group key={x} position={[x, top + RISE - 0.35, 0]}>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.3, 4]} />
            <meshBasicMaterial color="#8a5a2b" />
          </mesh>
          <mesh position={[0, -0.05, 0]}>
            <sphereGeometry args={[0.17, 10, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            <meshStandardMaterial color="#c9853f" />
          </mesh>
          <mesh position={[0, 0.02, 0]} scale={[1, 0.7, 1]}>
            <sphereGeometry args={[0.2, 10, 8]} />
            <meshStandardMaterial color={i === 1 ? '#6fe07f' : '#1fbb4c'} roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* buyume lambasi seridi (aksam yanar) */}
      <mesh position={[0, top + RISE - 0.1, 0]}>
        <boxGeometry args={[W - 0.8, 0.05, 0.12]} />
        <meshStandardMaterial
          ref={(m) => (mats.current[0] = m)}
          color="#ffd0f4"
          emissive="#ff6fd8"
          emissiveIntensity={0.25}
        />
      </mesh>
      <pointLight ref={light} position={[0, 1.7, 0.3]} color="#ffb4ec" intensity={0} distance={7} />
    </group>
  );
}

/* ================= Golet + kopru ================= */
function Koi({ color, rx, rz, speed, phase, dir }) {
  const g = useRef();
  useFrame(({ clock }) => {
    const a = clock.elapsedTime * speed * dir + phase;
    if (!g.current) return;
    g.current.position.set(Math.cos(a) * rx, 0.065, Math.sin(a) * rz);
    const vx = -Math.sin(a) * rx * dir;
    const vz = Math.cos(a) * rz * dir;
    g.current.rotation.y = Math.atan2(vx, vz);
  });
  return (
    <group ref={g}>
      <mesh scale={[0.55, 0.5, 1.5]}>
        <sphereGeometry args={[0.1, 12, 10]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.07, 0.14, 4]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.045, 0.02]} scale={[0.5, 0.2, 0.9]}>
        <sphereGeometry args={[0.1, 8, 6]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function Ripple({ phase }) {
  const m = useRef();
  useFrame(({ clock }) => {
    const p = (clock.elapsedTime * 0.35 + phase) % 1;
    if (m.current) {
      m.current.scale.setScalar(0.3 + p * 1.1);
      m.current.material.opacity = 0.55 * (1 - p);
    }
  });
  return (
    <mesh ref={m} position={[0.2, 0.115, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.9, 1.0, 32]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.4} depthWrite={false} />
    </mesh>
  );
}

function Pond({ position = [12.2, 0, -2.6] }) {
  const stones = Array.from({ length: 18 }).map((_, i) => {
    const a = (i / 18) * Math.PI * 2;
    return { x: Math.cos(a) * 2.02, z: Math.sin(a) * 1.72, s: 0.9 + sr(i + 40) * 0.5, c: i % 2 ? '#d9c9b0' : '#bfae94' };
  });
  const planks = Array.from({ length: 9 }).map((_, i) => {
    const u = -1 + (2 * i) / 8;
    return { x: u * 2.0, y: 0.14 + 0.6 * (1 - u * u), a: Math.atan(-0.6 * u) };
  });
  return (
    <group position={position}>
      <mesh position={[0, 0.02, 0]} scale={[2.05, 1, 1.75]} receiveShadow>
        <cylinderGeometry args={[1, 1, 0.04, 40]} />
        <meshStandardMaterial color="#0d7fa8" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.095, 0]} scale={[2.0, 1, 1.7]}>
        <cylinderGeometry args={[1, 1, 0.03, 40]} />
        <meshStandardMaterial color="#2fd0ff" emissive="#0a8fc0" emissiveIntensity={0.3} transparent opacity={0.62} roughness={0.1} depthWrite={false} />
      </mesh>
      {stones.map((s, i) => (
        <mesh key={i} position={[s.x, 0.12, s.z]} scale={[0.42 * s.s, 0.24 * s.s, 0.38 * s.s]} castShadow receiveShadow>
          <sphereGeometry args={[1, 10, 8]} />
          <meshStandardMaterial color={s.c} roughness={0.9} />
        </mesh>
      ))}
      {[[-0.9, 0.5], [0.6, -0.6], [1.1, 0.4], [-0.3, -0.5], [0.1, 0.8], [-1.2, -0.3]].map(([x, z], i) => (
        <group key={i} position={[x, 0.112, z]}>
          <mesh>
            <cylinderGeometry args={[0.22, 0.22, 0.015, 14]} />
            <meshStandardMaterial color="#2fcf5a" roughness={0.8} />
          </mesh>
          {i % 2 === 0 && (
            <mesh position={[0, 0.06, 0]}>
              <coneGeometry args={[0.08, 0.12, 8]} />
              <meshStandardMaterial color="#ff6fa5" emissive="#ff6fa5" emissiveIntensity={0.3} />
            </mesh>
          )}
        </group>
      ))}
      {[[-1.9, 0.9], [-1.7, 1.15], [1.8, -1.0], [1.95, -0.75], [-0.4, -1.75]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.9, 5]} />
            <meshBasicMaterial color="#2e9e3f" />
          </mesh>
          <mesh position={[0, 0.95, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.22, 8]} />
            <meshStandardMaterial color="#7a3e1d" />
          </mesh>
        </group>
      ))}
      <Koi color="#ff7a00" rx={1.2} rz={0.95} speed={0.5} phase={0} dir={1} />
      <Koi color="#ffd400" rx={0.9} rz={0.7} speed={0.65} phase={2.4} dir={-1} />
      <Koi color="#ff3d4f" rx={1.4} rz={1.1} speed={0.4} phase={4.2} dir={1} />
      <Ripple phase={0} />
      <Ripple phase={0.5} />

      {/* kemerli kopru */}
      <group>
        {planks.map((p, i) => (
          <group key={i} position={[p.x, p.y, 0]} rotation={[0, 0, p.a]}>
            <mesh castShadow>
              <boxGeometry args={[0.52, 0.07, 1.0]} />
              <meshStandardMaterial color={i % 2 ? '#d98a3c' : '#c97a2f'} roughness={0.7} />
            </mesh>
            {[-1, 1].map((sz) => (
              <group key={sz}>
                <mesh position={[0, 0.5, sz * 0.5]}>
                  <boxGeometry args={[0.52, 0.05, 0.05]} />
                  <meshStandardMaterial color="#ffffff" />
                </mesh>
                {i % 2 === 0 && (
                  <mesh position={[0, 0.25, sz * 0.5]}>
                    <boxGeometry args={[0.07, 0.5, 0.07]} />
                    <meshStandardMaterial color="#ff8a1f" />
                  </mesh>
                )}
              </group>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}

/* ================= Atesbocekleri ================= */
function Fireflies() {
  const refs = useRef([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const n = tod.night;
    refs.current.forEach((m, i) => {
      if (!m) return;
      m.position.set(
        9.8 + sr(i) * 4.8 + Math.sin(t * 0.6 + i) * 0.6,
        0.6 + sr(i + 20) * 1.8 + Math.sin(t * 1.1 + i * 2) * 0.3,
        -9 + sr(i + 50) * 9 + Math.cos(t * 0.5 + i) * 0.6
      );
      m.scale.setScalar(Math.max(0.0001, n * (0.6 + 0.4 * Math.sin(t * 4 + i))));
    });
  });
  return (
    <group>
      {Array.from({ length: 16 }).map((_, i) => (
        <mesh key={i} ref={(m) => (refs.current[i] = m)}>
          <sphereGeometry args={[0.06, 8, 6]} />
          <meshBasicMaterial color="#e8ff6a" fog={false} />
        </mesh>
      ))}
    </group>
  );
}

export default function GardenExtras() {
  return (
    <group>
      <Pergola />
      <Greenhouse />
      <Pond />
      <Fireflies />
      {[-5.65, -4.95].map((z, i) => (
        <mesh key={z} position={[12.2 + (i ? 0.25 : -0.2), 0.02, z]} receiveShadow>
          <boxGeometry args={[0.8, 0.04, 0.5]} />
          <meshStandardMaterial color="#e8d8bd" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}