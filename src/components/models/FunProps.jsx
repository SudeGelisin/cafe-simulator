import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei/web/Html';

const TAU = Math.PI * 2;

/* ================= NEON SIGN ================= */
function NeonSign({ position = [0, 3.15, -6.86] }) {
  const mats = useRef([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const flick = Math.sin(t * 31) > 0.985 ? -0.9 : 0;
    const v = 1.8 + Math.sin(t * 2.4) * 0.25 + flick;
    mats.current.forEach((m) => {
      if (m) m.emissiveIntensity = v;
    });
  });
  const bars = [
    [[0, 0.4, 0], [2.8, 0.06, 0.06]],
    [[0, -0.4, 0], [2.8, 0.06, 0.06]],
    [[-1.4, 0, 0], [0.06, 0.86, 0.06]],
    [[1.4, 0, 0], [0.06, 0.86, 0.06]],
  ];
  return (
    <group position={position}>
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[2.95, 0.95, 0.05]} />
        <meshStandardMaterial color="#2a1450" roughness={0.6} />
      </mesh>
      {bars.map(([p, s], i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={s} />
          <meshStandardMaterial
            ref={(m) => (mats.current[i] = m)}
            color="#ff2d95"
            emissive="#ff2d95"
            emissiveIntensity={1.8}
          />
        </mesh>
      ))}
      <Html position={[0, 0, 0.05]} center distanceFactor={14} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            color: '#e8ffff',
            fontWeight: 900,
            fontSize: '30px',
            letterSpacing: '6px',
            whiteSpace: 'nowrap',
            textShadow: '0 0 6px #00f0ff, 0 0 14px #00f0ff, 0 0 28px #00c8ff',
          }}
        >
          OPEN
        </div>
      </Html>
    </group>
  );
}

/* ================= CAFE CAT ================= */
function CafeCat({ position = [-8.3, 0, -0.4], rotationY = Math.PI / 2 }) {
  const tail = useRef();
  const body = useRef();
  const head = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (tail.current) tail.current.rotation.y = Math.sin(t * 1.8) * 0.5;
    if (body.current) body.current.scale.y = 0.8 + Math.sin(t * 2) * 0.03;
    if (head.current) head.current.rotation.z = Math.sin(t * 0.7) * 0.06;
  });
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <cylinderGeometry args={[0.45, 0.45, 0.1, 20]} />
        <meshStandardMaterial color="#ff4f9a" roughness={0.6} />
      </mesh>
      <mesh ref={body} position={[0, 0.28, 0]} scale={[1.3, 0.8, 1]} castShadow>
        <sphereGeometry args={[0.22, 20, 16]} />
        <meshStandardMaterial color="#ff8a1f" roughness={0.7} />
      </mesh>
      {[-0.1, 0, 0.1].map((x, i) => (
        <mesh key={i} position={[x, 0.46, 0]}>
          <boxGeometry args={[0.04, 0.02, 0.2]} />
          <meshStandardMaterial color="#d85d00" />
        </mesh>
      ))}
      <mesh position={[0.2, 0.24, 0]}>
        <sphereGeometry args={[0.09, 12, 10]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <group ref={head} position={[0.3, 0.34, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.15, 18, 14]} />
          <meshStandardMaterial color="#ff8a1f" roughness={0.7} />
        </mesh>
        {[-0.08, 0.08].map((z, i) => (
          <mesh key={i} position={[-0.01, 0.15, z]} rotation={[z > 0 ? -0.25 : 0.25, 0, 0]}>
            <coneGeometry args={[0.055, 0.12, 4]} />
            <meshStandardMaterial color="#ff8a1f" />
          </mesh>
        ))}
        {[-0.06, 0.06].map((z, i) => (
          <mesh key={i} position={[0.13, 0.03, z]}>
            <boxGeometry args={[0.01, 0.015, 0.05]} />
            <meshStandardMaterial color="#2b1a10" />
          </mesh>
        ))}
        <mesh position={[0.15, -0.02, 0]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color="#ff5c8a" />
        </mesh>
      </group>
      <group ref={tail} position={[-0.28, 0.2, 0]}>
        <mesh position={[-0.14, 0.04, 0]} rotation={[0, 0, Math.PI / 2.6]}>
          <cylinderGeometry args={[0.035, 0.035, 0.34, 8]} />
          <meshStandardMaterial color="#ff8a1f" />
        </mesh>
      </group>
    </group>
  );
}

/* ================= AQUARIUM ================= */
function Fish({ x, y, speed, phase, color, len = 0.7 }) {
  const g = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase;
    if (!g.current) return;
    g.current.position.set(x, y + Math.sin(t * 2.3) * 0.05, Math.sin(t) * len);
    g.current.rotation.y = Math.cos(t) >= 0 ? 0 : Math.PI;
  });
  return (
    <group ref={g}>
      <mesh scale={[0.6, 1, 1.5]}>
        <sphereGeometry args={[0.06, 12, 10]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, 0, -0.11]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.05, 0.09, 4]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

function Aquarium({ position = [-8.95, 0, -3.2] }) {
  const fishes = [
    { x: -0.05, y: 1.35, speed: 0.7, phase: 0, color: '#ff7a00' },
    { x: 0.05, y: 1.2, speed: 0.55, phase: 2, color: '#ffe600' },
    { x: -0.08, y: 1.05, speed: 0.9, phase: 4, color: '#ff2d95' },
    { x: 0.08, y: 1.4, speed: 0.45, phase: 1, color: '#7cff4d' },
    { x: 0, y: 0.95, speed: 0.65, phase: 5, color: '#ffffff' },
  ];
  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.55, 0.7, 2.0]} />
        <meshStandardMaterial color="#ff8a3d" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <boxGeometry args={[0.5, 0.9, 1.8]} />
        <meshStandardMaterial color="#bff3ff" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.13, 0]}>
        <boxGeometry args={[0.46, 0.8, 1.74]} />
        <meshStandardMaterial color="#17c8ff" emissive="#0a90d0" emissiveIntensity={0.5} transparent opacity={0.35} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <boxGeometry args={[0.46, 0.06, 1.74]} />
        <meshStandardMaterial color="#ffe08a" />
      </mesh>
      {[-0.6, 0, 0.55].map((z, i) => (
        <mesh key={i} position={[0, 0.95, z]}>
          <coneGeometry args={[0.06, 0.4, 6]} />
          <meshStandardMaterial color="#27d65a" />
        </mesh>
      ))}
      <mesh position={[0, 1.62, 0]}>
        <boxGeometry args={[0.52, 0.04, 1.84]} />
        <meshBasicMaterial color="#e8fbff" />
      </mesh>
      {fishes.map((f, i) => (
        <Fish key={i} {...f} />
      ))}
    </group>
  );
}

/* ================= RECORD PLAYER ================= */
function RecordPlayer({ position = [8.85, 0, -3.4] }) {
  const disc = useRef();
  const note = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (disc.current) disc.current.rotation.y = t * 2.2;
    if (note.current) note.current.position.y = 1.3 + Math.sin(t * 2) * 0.12;
  });
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.8, 0.9]} />
        <meshStandardMaterial color="#ff5a36" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.83, 0]}>
        <boxGeometry args={[0.64, 0.06, 0.8]} />
        <meshStandardMaterial color="#fff4dc" />
      </mesh>
      <group ref={disc} position={[0, 0.88, 0]}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.3, 0.02, 28]} />
          <meshStandardMaterial color="#1b1b24" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.012, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.01, 18]} />
          <meshStandardMaterial color="#ff2d95" />
        </mesh>
        <mesh position={[0.18, 0.015, 0]}>
          <boxGeometry args={[0.05, 0.005, 0.02]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
      <mesh position={[0.2, 0.93, 0.28]} rotation={[0, 0.5, 0]}>
        <boxGeometry args={[0.04, 0.03, 0.32]} />
        <meshStandardMaterial color="#c0c0c8" metalness={0.5} />
      </mesh>
      <group ref={note} position={[0, 1.3, 0]}>
        <Html center distanceFactor={14} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <div style={{ fontSize: '22px', color: '#ff2d95', textShadow: '0 0 6px #ffd400' }}>♪ ♫</div>
        </Html>
      </group>
    </group>
  );
}

/* ================= WALL CLOCK (real time) ================= */
function WallClock({ position = [8.0, 2.2, -6.86] }) {
  const hour = useRef();
  const minute = useRef();
  useFrame(() => {
    const d = new Date();
    const m = d.getMinutes() + d.getSeconds() / 60;
    const h = (d.getHours() % 12) + m / 60;
    if (minute.current) minute.current.rotation.z = -(m / 60) * TAU;
    if (hour.current) hour.current.rotation.z = -(h / 12) * TAU;
  });
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.05, 28]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh>
        <torusGeometry args={[0.34, 0.04, 8, 32]} />
        <meshStandardMaterial color="#ff5a36" />
      </mesh>
      <group position={[0, 0, 0.04]}>
        <group ref={hour}>
          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[0.03, 0.2, 0.01]} />
            <meshBasicMaterial color="#2a1450" />
          </mesh>
        </group>
        <group ref={minute}>
          <mesh position={[0, 0.14, 0.01]}>
            <boxGeometry args={[0.02, 0.28, 0.01]} />
            <meshBasicMaterial color="#ff2d95" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* ================= TIP JAR + BELL ================= */
function TipJar({ position = [1.95, 0.985, -4.3] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.32, 16]} />
        <meshStandardMaterial color="#e8fbff" transparent opacity={0.35} depthWrite={false} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[(i - 1) * 0.03, 0.04 + i * 0.045, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.035, 14]} />
          <meshStandardMaterial color="#ffc800" metalness={0.7} roughness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, 0.34, 0]}>
        <cylinderGeometry args={[0.135, 0.135, 0.04, 16]} />
        <meshStandardMaterial color="#ff2d95" />
      </mesh>
      <mesh position={[0.32, 0.03, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.04, 14]} />
        <meshStandardMaterial color="#ffc800" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0.32, 0.09, 0]}>
        <sphereGeometry args={[0.07, 12, 10, 0, TAU, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#ffc800" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ================= FOUNTAIN + PIGEONS ================= */
function Fountain({ position = [2.6, 0, 5.2] }) {
  const drops = useRef([]);
  const N = 14;
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    for (let i = 0; i < N; i++) {
      const m = drops.current[i];
      if (!m) continue;
      const p = (t * 0.9 + i / N) % 1;
      const ang = (i / N) * TAU * 3;
      const rad = 0.1 + 0.7 * p;
      m.position.set(Math.cos(ang) * rad, 1.15 + 0.6 * 4 * p * (1 - p) - 0.85 * p, Math.sin(ang) * rad);
    }
  });
  return (
    <group position={position}>
      <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.95, 0.95, 0.35, 28]} />
        <meshStandardMaterial color="#f4cf8b" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.355, 0]}>
        <cylinderGeometry args={[0.84, 0.84, 0.02, 28]} />
        <meshStandardMaterial color="#1fb8ff" emissive="#0a7bd0" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 0.7, 14]} />
        <meshStandardMaterial color="#f4cf8b" />
      </mesh>
      <mesh position={[0, 1.08, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.2, 0.16, 18]} />
        <meshStandardMaterial color="#f4cf8b" />
      </mesh>
      <mesh position={[0, 1.165, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.01, 18]} />
        <meshStandardMaterial color="#1fb8ff" emissive="#0a7bd0" emissiveIntensity={0.35} />
      </mesh>
      {Array.from({ length: N }).map((_, i) => (
        <mesh key={i} ref={(m) => (drops.current[i] = m)}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#8fe6ff" />
        </mesh>
      ))}
    </group>
  );
}

function Pigeon({ cx, cz, r, speed, phase, dir }) {
  const g = useRef();
  const head = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const a = t * speed * dir + phase;
    if (g.current) {
      g.current.position.set(cx + Math.cos(a) * r, 0, cz + Math.sin(a) * r);
      g.current.rotation.y = Math.atan2(-Math.sin(a) * dir, Math.cos(a) * dir);
    }
    if (head.current) head.current.position.z = 0.12 + Math.abs(Math.sin(t * speed * 40 + phase)) * 0.03;
  });
  return (
    <group ref={g}>
      <mesh position={[0, 0.14, 0]} scale={[1, 0.9, 1.4]} castShadow>
        <sphereGeometry args={[0.1, 12, 10]} />
        <meshStandardMaterial color="#9fb3d1" />
      </mesh>
      <mesh position={[0, 0.19, 0.08]}>
        <sphereGeometry args={[0.07, 10, 8]} />
        <meshStandardMaterial color="#36c9a2" />
      </mesh>
      <group ref={head} position={[0, 0.25, 0.12]}>
        <mesh>
          <sphereGeometry args={[0.055, 10, 8]} />
          <meshStandardMaterial color="#9fb3d1" />
        </mesh>
        <mesh position={[0, -0.005, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.018, 0.05, 6]} />
          <meshStandardMaterial color="#ff9a1f" />
        </mesh>
      </group>
      <mesh position={[0, 0.13, -0.16]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[0.09, 0.02, 0.12]} />
        <meshStandardMaterial color="#6f84a8" />
      </mesh>
      {[-0.03, 0.03].map((x, i) => (
        <mesh key={i} position={[x, 0.04, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.08, 5]} />
          <meshStandardMaterial color="#ff6f8f" />
        </mesh>
      ))}
    </group>
  );
}

function Pigeons() {
  const list = [
    { cx: 20.0, cz: 5.8, r: 1.5, speed: 0.35, phase: 0, dir: 1 },
    { cx: 20.0, cz: 5.8, r: 1.7, speed: 0.28, phase: 2.2, dir: -1 },
    { cx: 20.0, cz: 5.8, r: 1.45, speed: 0.4, phase: 4.1, dir: 1 },
  ];
  return (
    <group>
      {list.map((p, i) => (
        <Pigeon key={i} {...p} />
      ))}
    </group>
  );
}

/* ================= BUTTERFLIES ================= */
function Butterfly({ cx, cz, radius, speed, phase, baseY, color, color2 }) {
  const g = useRef();
  const wl = useRef();
  const wr = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase;
    const px = (tt) => cx + Math.cos(tt) * radius + Math.sin(tt * 2.3) * 0.6;
    const pz = (tt) => cz + Math.sin(tt * 1.3) * radius * 0.7;
    if (g.current) {
      g.current.position.set(px(t), baseY + Math.sin(t * 3.1) * 0.18, pz(t));
      g.current.rotation.y = Math.atan2(px(t + 0.05) - px(t), pz(t + 0.05) - pz(t));
    }
    const flap = Math.sin(clock.elapsedTime * 18 + phase) * 0.9 + 0.3;
    if (wl.current) wl.current.rotation.z = -flap;
    if (wr.current) wr.current.rotation.z = flap;
  });
  const wing = (side) => (
    <group ref={side < 0 ? wl : wr}>
      <mesh position={[side * 0.09, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.17, 0.2]} />
        <meshBasicMaterial color={color} side={2} />
      </mesh>
      <mesh position={[side * 0.08, 0.001, 0.03]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 0.09]} />
        <meshBasicMaterial color={color2} side={2} />
      </mesh>
    </group>
  );
  return (
    <group ref={g}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
        <meshBasicMaterial color="#2a1a10" />
      </mesh>
      {wing(-1)}
      {wing(1)}
    </group>
  );
}

function Butterflies() {
  const list = [
    { cx: -6, cz: 3.8, radius: 1.5, speed: 0.5, phase: 0, baseY: 1.1, color: '#ff3d81', color2: '#ffe600' },
    { cx: 6, cz: 3.8, radius: 1.6, speed: 0.45, phase: 1.5, baseY: 1.3, color: '#ffd400', color2: '#ff7a00' },
    { cx: -6, cz: 11.3, radius: 1.4, speed: 0.55, phase: 3, baseY: 1.2, color: '#00c2ff', color2: '#ffffff' },
    { cx: 6, cz: 11.3, radius: 1.5, speed: 0.5, phase: 4.5, baseY: 1.0, color: '#a259ff', color2: '#ff9de2' },
    { cx: 0, cz: 7.5, radius: 2.2, speed: 0.4, phase: 2, baseY: 1.5, color: '#ff7a00', color2: '#ffe600' },
    { cx: -4, cz: 7.5, radius: 1.8, speed: 0.6, phase: 5.2, baseY: 1.4, color: '#3ddc84', color2: '#ffffff' },
    { cx: 4.5, cz: 9.5, radius: 1.6, speed: 0.52, phase: 0.8, baseY: 1.2, color: '#ff3d81', color2: '#ffffff' },
    { cx: -11, cz: 11, radius: 1.8, speed: 0.48, phase: 2.7, baseY: 1.3, color: '#00c2ff', color2: '#ffe600' },
  ];
  return (
    <group>
      {list.map((b, i) => (
        <Butterfly key={i} {...b} />
      ))}
    </group>
  );
}

/* ================= FOOD TRUCK ================= */
function FoodTruck({ position = [-9.5, 0, 15.8] }) {
  const stripes = [0, 1, 2, 3, 4, 5];
  return (
    <group position={position}>
      <mesh position={[0, 1.25, 0.3]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 1.5, 2.6]} />
        <meshStandardMaterial color="#19c2b1" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.95, -1.45]} castShadow>
        <boxGeometry args={[1.9, 0.95, 0.9]} />
        <meshStandardMaterial color="#ff5a36" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.15, -1.9]}>
        <boxGeometry args={[1.7, 0.4, 0.04]} />
        <meshStandardMaterial color="#cfefff" transparent opacity={0.7} />
      </mesh>
      <mesh position={[0, 2.03, 0.3]}>
        <boxGeometry args={[2.05, 0.06, 2.65]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {[[-1.0, -1.3], [1.0, -1.3], [-1.0, 0.9], [1.0, 0.9]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.3, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.22, 16]} />
          <meshStandardMaterial color="#2a2a34" />
        </mesh>
      ))}
      <mesh position={[1.01, 1.55, 0.3]}>
        <boxGeometry args={[0.02, 0.7, 1.7]} />
        <meshStandardMaterial color="#1d2a3a" />
      </mesh>
      <mesh position={[1.2, 1.15, 0.3]}>
        <boxGeometry args={[0.4, 0.06, 1.9]} />
        <meshStandardMaterial color="#ffd166" />
      </mesh>
      {stripes.map((i) => (
        <mesh key={i} position={[1.4, 2.0, 0.3 + (i - 2.5) * 0.32]} rotation={[0, 0, -0.4]}>
          <boxGeometry args={[0.75, 0.04, 0.32]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#ff4f9a' : '#ffffff'} />
        </mesh>
      ))}
      <Html position={[0.2, 2.45, 0.3]} center distanceFactor={14} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            background: '#ff4f9a',
            color: '#fff',
            fontWeight: 800,
            fontSize: '12px',
            letterSpacing: '1.5px',
            padding: '3px 9px',
            borderRadius: '8px',
            whiteSpace: 'nowrap',
          }}
        >
          WAFFLE TRUCK
        </div>
      </Html>
    </group>
  );
}

/* ================= BIKE RACK ================= */
function Bike({ x, color, basket }) {
  return (
    <group position={[x, 0, 0]}>
      {[-0.42, 0.42].map((z, i) => (
        <mesh key={i} position={[0, 0.3, z]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.28, 0.03, 8, 20]} />
          <meshStandardMaterial color="#26262e" />
        </mesh>
      ))}
      <mesh position={[0, 0.46, 0]}>
        <boxGeometry args={[0.05, 0.05, 0.9]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.58, -0.25]}>
        <boxGeometry args={[0.1, 0.04, 0.2]} />
        <meshStandardMaterial color="#26262e" />
      </mesh>
      <mesh position={[0, 0.58, 0.4]}>
        <boxGeometry args={[0.4, 0.03, 0.03]} />
        <meshStandardMaterial color="#c0c0c8" metalness={0.5} />
      </mesh>
      {basket && (
        <group position={[0, 0.62, 0.55]}>
          <mesh>
            <boxGeometry args={[0.3, 0.16, 0.2]} />
            <meshStandardMaterial color="#d9a066" />
          </mesh>
          {[['#ff3d81', -0.08], ['#ffd400', 0], ['#ffffff', 0.08]].map(([c, x2], i) => (
            <mesh key={i} position={[x2, 0.12, 0]}>
              <sphereGeometry args={[0.06, 10, 8]} />
              <meshStandardMaterial color={c} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

function BikeRack({ position = [9.5, 0, 15.8] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[1.9, 0.05, 0.12]} />
        <meshStandardMaterial color="#6a6a78" />
      </mesh>
      <Bike x={-0.6} color="#ff3d81" />
      <Bike x={0} color="#ffd400" basket />
      <Bike x={0.6} color="#00a8ff" />
    </group>
  );
}

/* ================= BALLOONS ================= */
function Balloon({ x, z, h, color, phase }) {
  const g = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + phase;
    if (g.current) {
      g.current.rotation.z = Math.sin(t * 1.1) * 0.08;
      g.current.rotation.x = Math.cos(t * 0.9) * 0.08;
    }
  });
  return (
    <group ref={g} position={[x, 0, z]}>
      <mesh position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.006, 0.006, h, 4]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, h + 0.28, 0]} scale={[1, 1.2, 1]} castShadow>
        <sphereGeometry args={[0.27, 16, 14]} />
        <meshStandardMaterial color={color} roughness={0.25} emissive={color} emissiveIntensity={0.15} />
      </mesh>
    </group>
  );
}

function Balloons({ position = [-11.8, 0, 14.0] }) {
  const list = [
    { x: 0, z: 0, h: 2.0, color: '#ff3d81', phase: 0 },
    { x: 0.3, z: 0.1, h: 2.4, color: '#ffd400', phase: 1 },
    { x: -0.25, z: 0.15, h: 2.2, color: '#00c2ff', phase: 2 },
    { x: 0.1, z: -0.2, h: 2.7, color: '#a259ff', phase: 3 },
    { x: -0.1, z: 0.3, h: 1.8, color: '#3ddc84', phase: 4 },
    { x: 0.4, z: -0.1, h: 2.0, color: '#ff7a00', phase: 5 },
  ];
  return (
    <group position={position}>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.3, 0.12, 0.3]} />
        <meshStandardMaterial color="#6a6a78" />
      </mesh>
      {list.map((b, i) => (
        <Balloon key={i} {...b} />
      ))}
    </group>
  );
}

/* ================= RAINBOW ================= */
function Rainbow({ position = [-13.2, 0, 3.8] }) {
  const colors = ['#ff2d2d', '#ff8a00', '#ffe600', '#2ee05a', '#12b5ff', '#7a4dff'];
  return (
    <group position={position}>
      {colors.map((c, i) => (
        <mesh key={i}>
          <torusGeometry args={[3.6 - i * 0.2, 0.1, 8, 64, Math.PI]} />
          <meshBasicMaterial color={c} fog={false} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
}

/* ================= CLOUD SHADOWS ================= */
function CloudShadow({ z, speed, offset, scale }) {
  const g = useRef();
  useFrame(({ clock }) => {
    if (g.current) g.current.position.x = ((clock.elapsedTime * speed + offset) % 90) - 45;
  });
  return (
    <group ref={g} position={[0, 0.07, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[scale, scale, 1]}>
      {[[0, 0, 3.2, 1.9], [-2.4, 0.4, 2.2, 1.4], [2.5, -0.3, 2.4, 1.5]].map(([x, y, sx, sy], i) => (
        <mesh key={i} position={[x, y, 0]} scale={[sx, sy, 1]} renderOrder={2}>
          <circleGeometry args={[1, 24]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.07} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function CloudShadows() {
  return (
    <group>
      <CloudShadow z={7} speed={0.7} offset={0} scale={1.2} />
      <CloudShadow z={16} speed={0.5} offset={30} scale={1.5} />
      <CloudShadow z={25} speed={0.6} offset={60} scale={1.3} />
      <CloudShadow z={11} speed={0.4} offset={15} scale={1.0} />
    </group>
  );
}

/* ================= EXPORT ================= */
export default function FunProps() {
  return (
    <group>
      <NeonSign />
      <CafeCat />
      <Aquarium />
      <RecordPlayer />
      <WallClock />
      <TipJar />
      <Fountain position={[20.0, 0, 5.8]} />
      <Pigeons />
      <Butterflies />
      <group position={[24.5, 0, 9.5]} rotation={[0, Math.PI, 0]}><FoodTruck position={[0, 0, 0]} /></group>
      <BikeRack />
      <Balloons />
      
      <CloudShadows />
    </group>
  );
}