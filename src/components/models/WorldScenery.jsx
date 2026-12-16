import React, { useMemo } from 'react';
import * as THREE from 'three';

const TREES = [[-30, -14, 1.3, 0], [-24, -17, 1.1, 1], [-12, -15, 1.2, 0], [0, -17, 1.4, 1], [14, -15, 1.1, 0], [24, -14, 1.3, 1], [32, -8, 1.2, 0], [-31, -4, 1.15, 1], [-32, 14, 1.3, 0], [-28, 30, 1.1, 1], [30, 30, 1.2, 0], [34, 16, 1.25, 1]];
const FLOWER_COLORS = ['#ff3d81', '#ffd400', '#ffffff', '#a259ff', '#ff7a00', '#00c2ff'];

function Ribbon({ points, width, y, color, offset = 0 }) {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)));
    const pts = curve.getPoints(140);
    const pos = [];
    const idx = [];
    pts.forEach((p, i) => {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const tx = b.x - a.x;
      const tz = b.z - a.z;
      const l = Math.hypot(tx, tz) || 1;
      const nx = -tz / l;
      const nz = tx / l;
      const w = width * (0.88 + 0.12 * Math.sin(i * 0.27));
      pos.push(p.x + (nx * w) / 2, y, p.z + (nz * w) / 2, p.x - (nx * w) / 2, y, p.z - (nz * w) / 2);
      if (i < pts.length - 1) {
        const k = i * 2;
        idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, [points, width, y]);
  return (
    <mesh geometry={geo} receiveShadow>
      <meshStandardMaterial
        color={color}
        roughness={0.95}
        side={THREE.DoubleSide}
        polygonOffset
        polygonOffsetFactor={-1 - offset}
        polygonOffsetUnits={-1 - offset}
      />
    </mesh>
  );
}

function Hill({ x, z, rx, rz, h, color }) {
  return (
    <mesh position={[x, 0, z]} scale={[rx, h, rz]} receiveShadow>
      <sphereGeometry args={[1, 36, 18]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  );
}

function Tree({ position, scale = 1, tone = 0 }) {
  const c1 = tone ? '#1fae48' : '#2fc956';
  const c2 = tone ? '#45dd68' : '#62e87a';
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.26, 1.4, 10]} />
        <meshStandardMaterial color="#8a5a2b" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.9, 0]} castShadow>
        <sphereGeometry args={[1.05, 18, 14]} />
        <meshStandardMaterial color={c1} roughness={0.8} />
      </mesh>
      <mesh position={[0.5, 2.45, 0.2]} castShadow>
        <sphereGeometry args={[0.72, 16, 12]} />
        <meshStandardMaterial color={c2} roughness={0.8} />
      </mesh>
      <mesh position={[-0.55, 2.3, -0.2]} castShadow>
        <sphereGeometry args={[0.62, 16, 12]} />
        <meshStandardMaterial color={c2} roughness={0.8} />
      </mesh>
    </group>
  );
}

function Hedge({ x, z, len, alongX = true, h = 1.1, seed = 0 }) {
  const t = 1.1;
  const n = Math.floor(len / 0.75);
  const items = [];
  for (let i = 0; i < n; i++) {
    const u = -len / 2 + 0.4 + (i * (len - 0.8)) / Math.max(1, n - 1);
    items.push(u);
  }
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={alongX ? [len, h, t] : [t, h, len]} />
        <meshStandardMaterial color="#15a43f" roughness={0.9} />
      </mesh>
      {items.map((u, i) => {
        const px = alongX ? u : 0;
        const pz = alongX ? 0 : u;
        const c = FLOWER_COLORS[(i + seed) % FLOWER_COLORS.length];
        return (
          <group key={i} position={[px, 0, pz]}>
            <mesh position={[0, h + 0.05, 0]} castShadow>
              <sphereGeometry args={[0.62, 12, 10]} />
              <meshStandardMaterial color={i % 2 ? '#1fbb4c' : '#18a840'} roughness={0.9} />
            </mesh>
            <mesh position={alongX ? [0.1, h + 0.55, 0.25] : [0.25, h + 0.55, 0.1]}>
              <sphereGeometry args={[0.1, 8, 6]} />
              <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.25} />
            </mesh>
            <mesh position={alongX ? [-0.2, h * 0.7, 0.58] : [0.58, h * 0.7, -0.2]}>
              <sphereGeometry args={[0.09, 8, 6]} />
              <meshStandardMaterial color={FLOWER_COLORS[(i + seed + 2) % FLOWER_COLORS.length]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

const PATH = [
  [-36, -32], [-31, -22], [-26, -11], [-28, 0], [-27, 9], [-24.5, 13.5], [-22.5, 16.3],
];

export default function WorldScenery() {
  return (
    <group>
      {/* dev canli cimen zemin */}
      <mesh position={[0, -0.12, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[260, 260]} />
        <meshStandardMaterial color="#46cf57" roughness={0.95} />
      </mesh>

      {/* yuvarlak tepeler */}
      <Hill x={-30} z={-24} rx={11} rz={9} h={3.0} color="#3fd05a" />
      <Hill x={-14} z={-30} rx={13} rz={9} h={3.6} color="#2fc24b" />
      <Hill x={4} z={-33} rx={15} rz={10} h={4.2} color="#55dc62" />
      <Hill x={22} z={-28} rx={12} rz={9} h={3.2} color="#2fc24b" />
      <Hill x={36} z={-18} rx={9} rz={11} h={2.8} color="#3fd05a" />
      <Hill x={-40} z={-6} rx={8} rz={12} h={2.6} color="#55dc62" />
      <Hill x={40} z={6} rx={8} rz={12} h={2.4} color="#2fc24b" />
      <Hill x={-38} z={33} rx={9} rz={9} h={2.0} color="#3fd05a" />

      {/* kivrimli toprak yol */}
      <Ribbon points={PATH} width={3.0} y={0.012} color="#d98d3c" />
      <Ribbon points={PATH} width={2.2} y={0.016} color="#f6c36b" offset={1} />

      {/* cali citleri (kafenin arkasi ve iki yani) */}
      <Hedge x={0} z={-11} len={32.4} alongX seed={0} />
      <Hedge x={-15.5} z={-4.2} len={12.4} alongX={false} seed={2} />
      <Hedge x={15.5} z={-4.2} len={12.4} alongX={false} seed={4} />

      {TREES.map(([x, z, s, tone], i) => (
        <Tree key={i} position={[x, 0, z]} scale={s} tone={tone} />
      ))}
    </group>
  );
}