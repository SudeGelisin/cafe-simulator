import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { tod } from '../../game/timeOfDay';

const C = (h) => new THREE.Color(h);
const KEYS = [
  { p: 0, bg: C('#4fb8f5'), fog: C('#8fd3fa'), amb: C('#ffffff'), ambI: 0.35, hs: C('#ffffff'), hg: C('#6fc46a'), hI: 0.55, sun: C('#fff4dc'), sI: 2.2, pos: [12, 18, 14] },
  { p: 0.55, bg: C('#ff9a4d'), fog: C('#ffc08a'), amb: C('#ffe3c4'), ambI: 0.4, hs: C('#ffd9a8'), hg: C('#6fc46a'), hI: 0.6, sun: C('#ff9a3c'), sI: 2.4, pos: [-6, 10, 14] },
  { p: 0.9, bg: C('#2b2a96'), fog: C('#5a3fb8'), amb: C('#b9a8ff'), ambI: 0.55, hs: C('#a99bff'), hg: C('#3f9a5a'), hI: 0.75, sun: C('#ff9b4a'), sI: 2.0, pos: [-14, 11, 12] },
];

const BULBS = ['#ff3d81', '#ffd400', '#00e0ff', '#7cff4d', '#ff8a1f', '#c06bff'];

function StringLights({ a, b, sag = 0.5, n = 24, colors, phase = 0 }) {
  const refs = useRef([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (m) m.scale.setScalar(1 + Math.sin(t * 3 + i * 1.3 + phase) * 0.18);
    });
  });
  const pts = Array.from({ length: n + 1 }).map((_, i) => {
    const t = i / n;
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t),
      a[2] + (b[2] - a[2]) * t,
    ];
  });
  return (
    <group>
      {pts.map((p, i) => (
        <mesh key={i} position={p} ref={(m) => (refs.current[i] = m)}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshBasicMaterial color={colors[i % colors.length]} />
        </mesh>
      ))}
    </group>
  );
}

function PoolLights({ position = [-13.0, 0, 7.3] }) {
  const hx = 3.95;
  const hz = 3.2;
  const H = 2.6;
  const corners = [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]];
  const l1 = useRef();
  const l2 = useRef();
  const l3 = useRef();
  useFrame(() => {
    const n = tod.night;
    if (l1.current) l1.current.intensity = 9 * n;
    if (l2.current) l2.current.intensity = 5 * n;
    if (l3.current) l3.current.intensity = 5 * n;
  });
  return (
    <group position={position}>
      {corners.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, H / 2, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.09, H, 10]} />
            <meshStandardMaterial color="#ff7a00" roughness={0.5} />
          </mesh>
          <mesh position={[0, H + 0.05, 0]}>
            <sphereGeometry args={[0.2, 14, 12]} />
            <meshBasicMaterial color="#fff2a8" />
          </mesh>
        </group>
      ))}
      {corners.map(([x, z], i) => {
        const [x2, z2] = corners[(i + 1) % 4];
        return (
          <StringLights key={i} a={[x, H, z]} b={[x2, H, z2]} sag={0.45} n={i % 2 ? 14 : 18} colors={BULBS} phase={i} />
        );
      })}
      <pointLight ref={l1} position={[0, 0.7, 0]} color="#00e5ff" intensity={0} distance={9} />
      <pointLight ref={l2} position={[-hx, 2.4, -hz]} color="#ff4fa0" intensity={0} distance={9} />
      <pointLight ref={l3} position={[hx, 2.4, hz]} color="#ffd400" intensity={0} distance={9} />
    </group>
  );
}

export default function DayNight() {
  const bgRef = useRef();
  const fogRef = useRef();
  const ambRef = useRef();
  const hemiRef = useRef();
  const sunRef = useRef();
  const cur = useRef(tod.target);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'n' && e.key !== 'N') return;
      tod.override = tod.override === null ? 0 : tod.override === 0 ? 1 : null;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useFrame((_, rd) => {
    const dt = Math.min(rd, 0.05);
    const goal = tod.override !== null ? tod.override : tod.target;
    cur.current += (goal - cur.current) * Math.min(1, dt * 1.5);
    const p = cur.current;

    let i = 0;
    while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
    const A = KEYS[i];
    const B = KEYS[i + 1];
    const k = THREE.MathUtils.clamp((p - A.p) / (B.p - A.p), 0, 1);
    const s = k * k * (3 - 2 * k);

    if (bgRef.current) bgRef.current.copy(A.bg).lerp(B.bg, s);
    if (fogRef.current) fogRef.current.color.copy(A.fog).lerp(B.fog, s);
    if (ambRef.current) {
      ambRef.current.color.copy(A.amb).lerp(B.amb, s);
      ambRef.current.intensity = A.ambI + (B.ambI - A.ambI) * s;
    }
    if (hemiRef.current) {
      hemiRef.current.color.copy(A.hs).lerp(B.hs, s);
      hemiRef.current.groundColor.copy(A.hg).lerp(B.hg, s);
      hemiRef.current.intensity = A.hI + (B.hI - A.hI) * s;
    }
    if (sunRef.current) {
      sunRef.current.color.copy(A.sun).lerp(B.sun, s);
      sunRef.current.intensity = A.sI + (B.sI - A.sI) * s;
      sunRef.current.position.set(
        A.pos[0] + (B.pos[0] - A.pos[0]) * s,
        A.pos[1] + (B.pos[1] - A.pos[1]) * s,
        A.pos[2] + (B.pos[2] - A.pos[2]) * s
      );
    }
    const nn = THREE.MathUtils.clamp((p - 0.55) / 0.35, 0, 1);
    tod.night = nn * nn * (3 - 2 * nn);
  });

  return (
    <group>
      <color ref={bgRef} attach="background" args={['#4fb8f5']} />
      <fog ref={fogRef} attach="fog" args={['#8fd3fa', 42, 92]} />
      <ambientLight ref={ambRef} intensity={0.35} color="#ffffff" />
      <hemisphereLight ref={hemiRef} args={['#ffffff', '#6fc46a', 0.55]} />
      <directionalLight
        ref={sunRef}
        position={[12, 18, 14]}
        intensity={2.2}
        color="#fff4dc"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={2}
        shadow-camera-far={60}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={16}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0004}
      />
      <PoolLights />
    </group>
  );
}