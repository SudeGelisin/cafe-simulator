import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const wrap = (v) => ((((v + 45) % 90) + 90) % 90) - 45;

const SKIN = ['#f7d6ba', '#e5b895', '#c98e6b', '#8d5d43', '#fde2cc'];
const HAIR = ['#3b2a26', '#6b4731', '#c78c48', '#222228', '#8c4b3b', '#ff5a8a'];
const SHIRT = ['#ff3d81', '#ffd400', '#00c2ff', '#7cff4d', '#ff8a1f', '#a259ff', '#ff5a36', '#19c2b1', '#ffffff'];
const PANTS = ['#2b3a67', '#3f4859', '#7a2e4d', '#1f6f5c', '#5a3d8a', '#c9a227'];
const CAR_COLORS = ['#ff3d4f', '#ffd400', '#00b7ff', '#7cff4d', '#ff8a1f', '#a259ff', '#19c2b1', '#ff6fa5', '#ffffff'];

const mkColors = () => ({
  shirt: pick(SHIRT),
  pants: pick(PANTS),
  skin: pick(SKIN),
  hair: pick(HAIR),
});

/* ================= Insan ================= */
function Figure({ c, sitting = false, legL, legR }) {
  const a = sitting ? -1.25 : 0;
  return (
    <>
      <group ref={legL} position={[-0.1, 0.42, 0]} rotation={[a, 0, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <capsuleGeometry args={[0.07, 0.22, 6, 10]} />
          <meshStandardMaterial color={c.pants} roughness={0.8} />
        </mesh>
      </group>
      <group ref={legR} position={[0.1, 0.42, 0]} rotation={[a, 0, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <capsuleGeometry args={[0.07, 0.22, 6, 10]} />
          <meshStandardMaterial color={c.pants} roughness={0.8} />
        </mesh>
      </group>
      <mesh position={[0, 0.72, 0]}>
        <capsuleGeometry args={[0.19, 0.32, 8, 12]} />
        <meshStandardMaterial color={c.shirt} roughness={0.75} />
      </mesh>
      <mesh position={[-0.25, 0.72, 0.05]} rotation={[-0.25, 0, 0.1]}>
        <capsuleGeometry args={[0.055, 0.24, 6, 10]} />
        <meshStandardMaterial color={c.shirt} roughness={0.75} />
      </mesh>
      <mesh position={[0.25, 0.72, 0.05]} rotation={[-0.25, 0, -0.1]}>
        <capsuleGeometry args={[0.055, 0.24, 6, 10]} />
        <meshStandardMaterial color={c.shirt} roughness={0.75} />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.2, 14, 12]} />
        <meshStandardMaterial color={c.skin} roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.28, -0.03]}>
        <sphereGeometry args={[0.21, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
        <meshStandardMaterial color={c.hair} roughness={0.7} />
      </mesh>
      <mesh position={[-0.07, 1.21, 0.175]}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshStandardMaterial color="#2a2427" />
      </mesh>
      <mesh position={[0.07, 1.21, 0.175]}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshStandardMaterial color="#2a2427" />
      </mesh>
    </>
  );
}

/* ================= Yaya yol agi ================= */
const NODES = [
  { x: -40, z: 18.55, side: true }, // 0
  { x: -20, z: 18.55, side: true }, // 1
  { x: 0, z: 18.55, side: true }, // 2
  { x: 22, z: 18.55, side: true }, // 3
  { x: 40, z: 18.55, side: true }, // 4
  { x: 0, z: 12.8 }, // 5 bahce kapisi
  { x: 0, z: 8.2 }, // 6
  { x: 0, z: 4.7 }, // 7 kafe kapisi onu
  { x: 22, z: 12.9 }, // 8 park girisi
  { x: 21, z: 9.5 }, // 9
  { x: 22.5, z: 3.6 }, // 10
  { x: 17.5, z: 7.4 }, // 11
  { x: 19.5, z: 3.15, sit: true, face: 0 }, // 12 banka 1
  { x: 20.5, z: 3.15, sit: true, face: 0 }, // 13 banka 1
  { x: 18, z: 8.5, sit: true, face: Math.PI }, // 14 banka 2
];
const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 7], [3, 8],
  [8, 9], [9, 10], [9, 11], [10, 12], [10, 13], [11, 14],
];
const ADJ = NODES.map(() => []);
EDGES.forEach(([a, b]) => {
  ADJ[a].push(b);
  ADJ[b].push(a);
});
const SEATS = NODES.map(() => false);

// x, z, yaricap: cesme, cicek yataklari, truck, otopark arabalari, lambalar
const OBST = [
  [20, 5.8, 1.4], [26.5, 5, 1.3], [17.8, 11.3, 1.1], [27.2, 11.6, 1.2],
  [24.5, 9.6, 2.1], [26.5, 8.2, 1.2], [22.5, 12.2, 0.5],
  [-13.2, 15.9, 1.9], [-5.8, 15.9, 1.9], [6, 15.85, 2], [13.2, 15.9, 1.9],
  [-3.2, 12.8, 0.5], [3.2, 12.8, 0.5],
];

function choose(s) {
  const nb = ADJ[s.node].filter((i) => !(NODES[i].sit && SEATS[i]));
  let c = nb.filter((i) => i !== s.prev);
  if (!c.length) c = nb;
  if (!c.length) c = ADJ[s.node];
  const t = pick(c);
  s.target = t;
  const n = NODES[t];
  if (n.sit) {
    SEATS[t] = true;
    s.tx = n.x;
    s.tz = n.z;
  } else if (n.side) {
    s.tx = n.x + rnd(-3, 3);
    s.tz = n.z + rnd(-0.4, 0.4);
  } else {
    s.tx = n.x + rnd(-0.4, 0.4);
    s.tz = n.z + rnd(-0.4, 0.4);
  }
}

function Walker({ cfg }) {
  const g = useRef();
  const lL = useRef();
  const lR = useRef();
  const s = useRef(null);
  if (!s.current) {
    const n = NODES[cfg.node];
    s.current = {
      x: n.x + (n.side ? rnd(-3, 3) : rnd(-0.4, 0.4)),
      z: n.z + rnd(-0.3, 0.3),
      node: cfg.node,
      prev: -1,
      target: -1,
      tx: 0,
      tz: 0,
      state: 'walk',
      timer: 0,
      cycle: Math.random() * 6,
    };
    choose(s.current);
  }
  const legs = (a, b) => {
    if (lL.current) lL.current.rotation.x = a;
    if (lR.current) lR.current.rotation.x = b;
  };

  useFrame((_, rd) => {
    const dt = Math.min(rd, 0.05);
    const o = s.current;
    const grp = g.current;
    if (!grp) return;

    if (o.state === 'sit') {
      o.timer -= dt;
      const n = NODES[o.node];
      grp.position.set(n.x, 0.02, n.z);
      grp.rotation.y = n.face;
      legs(-1.25, -1.25);
      if (o.timer <= 0) {
        SEATS[o.node] = false;
        o.state = 'walk';
        grp.position.y = 0;
        legs(0, 0);
        choose(o);
      }
      return;
    }
    if (o.state === 'idle') {
      o.timer -= dt;
      legs(0, 0);
      if (o.timer <= 0) {
        o.state = 'walk';
        choose(o);
      }
      return;
    }

    const dx = o.tx - o.x;
    const dz = o.tz - o.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.12) {
      o.prev = o.node;
      o.node = o.target;
      const n = NODES[o.node];
      if (n.sit) {
        o.state = 'sit';
        o.timer = rnd(8, 16);
        o.x = n.x;
        o.z = n.z;
      } else if (Math.random() < 0.18) {
        o.state = 'idle';
        o.timer = rnd(1.2, 4);
      } else {
        choose(o);
      }
    } else {
      const st = Math.min(d, cfg.speed * dt);
      o.x += (dx / d) * st;
      o.z += (dz / d) * st;
      grp.rotation.y = Math.atan2(dx, dz);
      o.cycle += dt * cfg.speed * 6;
      const sw = Math.sin(o.cycle) * 0.5;
      legs(sw, -sw);
    }
    for (let i = 0; i < OBST.length; i++) {
      const [ox, oz, r] = OBST[i];
      const ex = o.x - ox;
      const ez = o.z - oz;
      const dd = Math.hypot(ex, ez);
      const rr = r + 0.25;
      if (dd < rr && dd > 0.001) {
        o.x = ox + (ex / dd) * rr;
        o.z = oz + (ez / dd) * rr;
      }
    }
    grp.position.set(o.x, 0, o.z);
  });

  return (
    <group ref={g} position={[s.current.x, 0, s.current.z]} scale={cfg.scale}>
      <Figure c={cfg.c} legL={lL} legR={lR} />
    </group>
  );
}

/* ================= Araba ================= */
function Car({ cfg }) {
  const g = useRef();
  const prev = useRef(cfg.x0);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: cfg.color, roughness: 0.4 }), []);
  useFrame(({ clock }) => {
    const x = wrap(cfg.x0 + cfg.dir * cfg.speed * clock.elapsedTime);
    if (Math.abs(x - prev.current) > 40) mat.color.set(pick(CAR_COLORS));
    prev.current = x;
    if (g.current) g.current.position.x = x;
  });
  const van = cfg.kind === 'van';
  const wz = van ? 0.95 : 0.7;
  const front = van ? 1.41 : 1.11;
  return (
    <group ref={g} position={[cfg.x0, 0, cfg.z]} rotation={[0, cfg.dir > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
      {van ? (
        <>
          <mesh position={[0, 0.7, 0]}>
            <boxGeometry args={[1.1, 0.95, 2.8]} />
            <primitive object={mat} attach="material" />
          </mesh>
          <mesh position={[0, 0.55, 0]}>
            <boxGeometry args={[1.12, 0.18, 2.82]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0, 1.0, 1.41]}>
            <boxGeometry args={[1.0, 0.4, 0.04]} />
            <meshStandardMaterial color="#9fdcff" roughness={0.2} />
          </mesh>
        </>
      ) : (
        <>
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[1.0, 0.42, 2.2]} />
            <primitive object={mat} attach="material" />
          </mesh>
          <mesh position={[0, 0.8, -0.1]}>
            <boxGeometry args={[0.9, 0.36, 1.1]} />
            <meshStandardMaterial color="#9fdcff" roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.0, -0.1]}>
            <boxGeometry args={[0.94, 0.06, 1.14]} />
            <primitive object={mat} attach="material" />
          </mesh>
        </>
      )}
      {[-0.5, 0.5].map((x) =>
        [-wz, wz].map((z) => (
          <mesh key={`${x}${z}`} position={[x * 1.05, 0.22, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.22, 0.22, 0.14, 14]} />
            <meshStandardMaterial color="#26262e" />
          </mesh>
        ))
      )}
      {[-0.35, 0.35].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.45, front]}>
            <boxGeometry args={[0.18, 0.1, 0.04]} />
            <meshBasicMaterial color="#fff6a8" />
          </mesh>
          <mesh position={[x, 0.45, -front]}>
            <boxGeometry args={[0.18, 0.1, 0.04]} />
            <meshBasicMaterial color="#ff2d2d" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ================= Bisikletli ================= */
function Cyclist({ cfg }) {
  const g = useRef();
  const wheels = useRef([]);
  const lA = useRef();
  const lB = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (g.current) g.current.position.x = wrap(cfg.x0 + cfg.dir * cfg.speed * t);
    const spin = (t * cfg.speed) / 0.28;
    wheels.current.forEach((w) => {
      if (w) w.rotation.x = spin;
    });
    const p = t * cfg.speed * 2.2;
    if (lA.current) lA.current.rotation.x = Math.sin(p) * 0.7;
    if (lB.current) lB.current.rotation.x = -Math.sin(p) * 0.7;
  });
  const c = cfg.c;
  return (
    <group ref={g} position={[cfg.x0, 0, cfg.z]} rotation={[0, cfg.dir > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
      {[-0.42, 0.42].map((z, i) => (
        <group key={i} ref={(m) => (wheels.current[i] = m)} position={[0, 0.3, z]}>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.28, 0.035, 8, 20]} />
            <meshStandardMaterial color="#26262e" />
          </mesh>
          <mesh>
            <boxGeometry args={[0.02, 0.54, 0.02]} />
            <meshStandardMaterial color="#c0c0c8" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.46, 0]}>
        <boxGeometry args={[0.05, 0.05, 0.9]} />
        <meshStandardMaterial color={cfg.bike} />
      </mesh>
      <mesh position={[0, 0.62, -0.2]}>
        <boxGeometry args={[0.1, 0.04, 0.2]} />
        <meshStandardMaterial color="#26262e" />
      </mesh>
      <mesh position={[0, 0.8, 0.4]}>
        <boxGeometry args={[0.4, 0.03, 0.03]} />
        <meshStandardMaterial color="#c0c0c8" />
      </mesh>
      {/* surucu */}
      <group ref={lA} position={[-0.1, 0.7, -0.12]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.065, 0.3, 6, 8]} />
          <meshStandardMaterial color={c.pants} />
        </mesh>
      </group>
      <group ref={lB} position={[0.1, 0.7, -0.12]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.065, 0.3, 6, 8]} />
          <meshStandardMaterial color={c.pants} />
        </mesh>
      </group>
      <mesh position={[0, 1.02, 0.02]} rotation={[0.35, 0, 0]}>
        <capsuleGeometry args={[0.17, 0.3, 8, 10]} />
        <meshStandardMaterial color={c.shirt} />
      </mesh>
      <mesh position={[0, 1.42, 0.2]}>
        <sphereGeometry args={[0.18, 12, 10]} />
        <meshStandardMaterial color={c.skin} />
      </mesh>
      <mesh position={[0, 1.5, 0.19]}>
        <sphereGeometry args={[0.2, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color={cfg.helmet} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ================= Yol ================= */
function Road() {
  const dashes = useMemo(() => Array.from({ length: 35 }, (_, i) => -68 + i * 4), []);
  return (
    <group>
      <mesh position={[0, 0.012, 18.55]}>
        <boxGeometry args={[140, 0.024, 1.5]} />
        <meshStandardMaterial color="#f6e7c8" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.01, 22.4]} receiveShadow>
        <boxGeometry args={[140, 0.02, 6.2]} />
        <meshStandardMaterial color="#5a5a62" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.026, 26.15]}>
        <boxGeometry args={[140, 0.052, 1.1]} />
        <meshStandardMaterial color="#f6e7c8" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.03, 19.45]}>
        <boxGeometry args={[140, 0.012, 0.08]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      {dashes.map((x) => (
        <group key={x}>
          <mesh position={[x, 0.03, 21.3]}>
            <boxGeometry args={[2, 0.012, 0.1]} />
            <meshBasicMaterial color="#ffd400" />
          </mesh>
          <mesh position={[x, 0.03, 24.5]}>
            <boxGeometry args={[1.2, 0.012, 0.07]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ================= Sosyal masa ================= */
function AmbientTable({ position, umbrella }) {
  const a = useMemo(() => mkColors(), []);
  const b = useMemo(() => mkColors(), []);
  return (
    <group position={position}>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.05, 20]} />
        <meshStandardMaterial color="#ffe3b3" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.06, 0.1, 0.72, 10]} />
        <meshStandardMaterial color="#8a5a2b" />
      </mesh>
      {[[-0.2, 0.2, '#ffffff'], [0.15, -0.15, '#ff3d81']].map(([x, z, col], i) => (
        <mesh key={i} position={[x, 0.82, z]}>
          <cylinderGeometry args={[0.06, 0.05, 0.12, 12]} />
          <meshStandardMaterial color={col} />
        </mesh>
      ))}
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1.4, 8]} />
        <meshStandardMaterial color="#e8e0d0" />
      </mesh>
      <mesh position={[0, 2.25, 0]}>
        <coneGeometry args={[1.5, 0.45, 14]} />
        <meshStandardMaterial color={umbrella} roughness={0.7} />
      </mesh>
      {[-1, 1].map((s, i) => (
        <group key={s}>
          <mesh position={[s * 0.85, 0.43, 0]}>
            <boxGeometry args={[0.5, 0.06, 0.5]} />
            <meshStandardMaterial color="#d9a066" />
          </mesh>
          <mesh position={[s * 1.1, 0.7, 0]}>
            <boxGeometry args={[0.06, 0.5, 0.5]} />
            <meshStandardMaterial color="#d9a066" />
          </mesh>
          <mesh position={[s * 0.85, 0.2, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
            <meshStandardMaterial color="#8a5a2b" />
          </mesh>
          <group position={[s * 0.85, 0.02, 0]} rotation={[0, s < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
            <Figure c={i === 0 ? a : b} sitting />
          </group>
        </group>
      ))}
    </group>
  );
}

/* ================= Hepsi ================= */
export default function AmbientLife() {
  const walkers = useMemo(() => {
    const free = NODES.map((n, i) => (n.sit ? -1 : i)).filter((i) => i >= 0);
    return Array.from({ length: 18 }, () => ({
      node: pick(free),
      c: mkColors(),
      scale: Math.random() < 0.15 ? 0.78 : rnd(0.95, 1.05),
      speed: rnd(1.0, 1.7),
    }));
  }, []);

  const cars = useMemo(
    () => [
      { z: 20.4, dir: 1, speed: 6.5, x0: -38, kind: 'car' },
      { z: 20.4, dir: 1, speed: 6.5, x0: -8, kind: 'van' },
      { z: 20.4, dir: 1, speed: 6.5, x0: 24, kind: 'car' },
      { z: 22.2, dir: -1, speed: 7.5, x0: 34, kind: 'car' },
      { z: 22.2, dir: -1, speed: 7.5, x0: 4, kind: 'car' },
      { z: 22.2, dir: -1, speed: 7.5, x0: -26, kind: 'van' },
    ].map((c) => ({ ...c, color: pick(CAR_COLORS) })),
    []
  );

  const cyclists = useMemo(
    () => [
      { z: 24.0, dir: 1, speed: 3.4, x0: -30 },
      { z: 24.0, dir: 1, speed: 3.4, x0: 15 },
      { z: 25.0, dir: -1, speed: 3.0, x0: 30 },
      { z: 25.0, dir: -1, speed: 3.0, x0: -12 },
    ].map((c) => ({ ...c, c: mkColors(), bike: pick(CAR_COLORS), helmet: pick(CAR_COLORS) })),
    []
  );

  return (
    <group>
      <Road />
      {walkers.map((w, i) => (
        <Walker key={i} cfg={w} />
      ))}
      {cars.map((c, i) => (
        <Car key={i} cfg={c} />
      ))}
      {cyclists.map((c, i) => (
        <Cyclist key={i} cfg={c} />
      ))}
      <AmbientTable position={[-7.9, 0, 7.4]} umbrella="#ff3d81" />
      <AmbientTable position={[7.9, 0, 9.6]} umbrella="#00b7ff" />
    </group>
  );
}