import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

const N = 80;
const T = 4.4;
const LAUNCH = 0.9;
const COLORS = ['#ff3d81', '#ffd400', '#00e0ff', '#7cff4d', '#ff8a1f', '#c06bff'];

function Burst({ seed, color }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    return g;
  }, []);
  const mat = useRef();
  const st = useRef({ cyc: -1, dirs: new Float32Array(N * 3), o: [0, 6, 0] });

  useFrame(({ clock }) => {
    const tt = clock.elapsedTime + seed * 1.1;
    const cyc = Math.floor(tt / T);
    const t = tt - cyc * T;
    const s = st.current;
    if (s.cyc !== cyc) {
      s.cyc = cyc;
      s.o = [(Math.random() - 0.5) * 26, 5 + Math.random() * 3, -2 + Math.random() * 10];
      for (let i = 0; i < N; i++) {
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        const sp = 1.6 + Math.random() * 1.0;
        s.dirs[i * 3] = Math.sin(ph) * Math.cos(th) * sp;
        s.dirs[i * 3 + 1] = Math.cos(ph) * sp;
        s.dirs[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * sp;
      }
    }
    const pos = geo.attributes.position.array;
    const [ox, oy, oz] = s.o;
    let op;
    if (t < LAUNCH) {
      const k = t / LAUNCH;
      const y = 0.5 + (oy - 0.5) * k;
      for (let i = 0; i < N; i++) {
        pos[i * 3] = ox;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = oz;
      }
      op = 0.9;
    } else {
      const e = t - LAUNCH;
      for (let i = 0; i < N; i++) {
        pos[i * 3] = ox + s.dirs[i * 3] * e;
        pos[i * 3 + 1] = oy + s.dirs[i * 3 + 1] * e - 0.35 * e * e;
        pos[i * 3 + 2] = oz + s.dirs[i * 3 + 2] * e;
      }
      op = Math.max(0, 1 - e / (T - LAUNCH - 0.2));
    }
    geo.attributes.position.needsUpdate = true;
    if (mat.current) mat.current.opacity = op;
  });

  return (
    <points geometry={geo} frustumCulled={false}>
      <pointsMaterial
        ref={mat}
        color={color}
        size={0.34}
        sizeAttenuation
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        fog={false}
      />
    </points>
  );
}

export default function Fireworks() {
  return (
    <group>
      {COLORS.map((c, i) => (
        <Burst key={i} seed={i} color={c} />
      ))}
    </group>
  );
}