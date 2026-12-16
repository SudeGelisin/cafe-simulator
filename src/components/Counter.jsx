import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Html } from '@react-three/drei/web/Html';
import { COUNTER_STATIONS } from '../config/cafeConfig';
import {
  AmericanoStationProp,
  DessertCaseProp,
  EspressoMachineProp,
  IcedMochaStationProp,
  LatteStationProp,
  TrashBinProp,
} from './models/CafeProps';

const TAU = Math.PI * 2;

function StationProp({ station, isHighlighted }) {
  switch (station.id) {
    case 'espresso':
      return <EspressoMachineProp />;
    case 'americano':
      return <AmericanoStationProp />;
    case 'latte':
      return <LatteStationProp />;
    case 'iced_mocha':
      return <IcedMochaStationProp />;
    case 'croissant':
    case 'cheesecake':
    case 'brownie':
      return <DessertCaseProp itemId={station.itemId} />;
    case 'trash':
      return <TrashBinProp isHighlighted={isHighlighted} />;
    default:
      return null;
  }
}

/* ================= Procedural textures ================= */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const f = (c) => Math.max(0, Math.min(255, Math.round(c + amt * (amt > 0 ? 255 - c : c))));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}

function finishTexture(canvas, rx, ry) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = 4;
  if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTileTexture(base, grout, rx, ry) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = grout;
  g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) {
    const off = (r % 2) * 64;
    for (let k = -1; k < 3; k++) {
      const x = k * 128 + off;
      const y = r * 64;
      const col = (((k % 2) + 2) % 2);
      const v = ((r * 7 + col * 13) % 5 - 2) * 0.035;
      g.fillStyle = shade(base, v);
      g.fillRect(x + 3, y + 3, 122, 58);
      g.fillStyle = 'rgba(255,255,255,0.22)';
      g.fillRect(x + 3, y + 3, 122, 14);
      g.fillStyle = 'rgba(0,0,0,0.10)';
      g.fillRect(x + 3, y + 52, 122, 9);
    }
  }
  return finishTexture(c, rx, ry);
}

function makeWoodTexture(base, rx, ry) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 70; i++) {
    const y = Math.random() * 256;
    const dark = Math.random() > 0.4;
    g.strokeStyle = dark ? `rgba(0,0,0,${0.06 + Math.random() * 0.12})` : `rgba(255,220,170,${0.05 + Math.random() * 0.1})`;
    g.lineWidth = 1 + Math.random() * 2;
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(80, y + (Math.random() - 0.5) * 10, 170, y + (Math.random() - 0.5) * 10, 256, y);
    g.stroke();
  }
  return finishTexture(c, rx, ry);
}

function makeMarbleTexture(rx, ry) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#fffdf8';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 7; i++) {
    g.strokeStyle = `rgba(150,160,185,${0.18 + Math.random() * 0.22})`;
    g.lineWidth = 1 + Math.random() * 2;
    g.beginPath();
    const y = Math.random() * 256;
    g.moveTo(0, y);
    g.bezierCurveTo(70, Math.random() * 256, 180, Math.random() * 256, 256, y + (Math.random() - 0.5) * 60);
    g.stroke();
  }
  for (let i = 0; i < 4; i++) {
    g.strokeStyle = 'rgba(190,190,210,0.10)';
    g.lineWidth = 10 + Math.random() * 12;
    g.beginPath();
    const y = Math.random() * 256;
    g.moveTo(0, y);
    g.bezierCurveTo(90, Math.random() * 256, 170, Math.random() * 256, 256, Math.random() * 256);
    g.stroke();
  }
  return finishTexture(c, rx, ry);
}

/* ================= Shelf items ================= */
function BeanJar({ lid = '#ff8a2a', fill = '#4a2615' }) {
  return (
    <group>
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.115, 0.115, 0.24, 16]} />
        <meshStandardMaterial color={fill} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.34, 16]} />
        <meshStandardMaterial color="#eafcff" transparent opacity={0.3} roughness={0.1} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.365, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.05, 16]} />
        <meshStandardMaterial color={lid} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.41, 0]}>
        <sphereGeometry args={[0.035, 10, 8]} />
        <meshStandardMaterial color={lid} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Mug({ color = '#ffffff' }) {
  return (
    <group>
      <mesh position={[0, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.075, 0.16, 16]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.158, 0]}>
        <cylinderGeometry args={[0.078, 0.078, 0.006, 16]} />
        <meshStandardMaterial color="#3b1d0e" roughness={0.5} />
      </mesh>
      <mesh position={[0.1, 0.09, 0]}>
        <torusGeometry args={[0.045, 0.014, 8, 14]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
    </group>
  );
}

function Syrup({ color = '#ff3d81' }) {
  return (
    <group>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.26, 14]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.13, 0.07]}>
        <boxGeometry args={[0.09, 0.12, 0.006]} />
        <meshStandardMaterial color="#fff7e6" />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.03, 0.07, 0.08, 14]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.08, 10]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.04, 10]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>
    </group>
  );
}

function Bag({ color = '#c68642' }) {
  return (
    <group>
      <mesh position={[0, 0.17, 0]} castShadow>
        <boxGeometry args={[0.24, 0.34, 0.1]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.17, 0.052]}>
        <boxGeometry args={[0.16, 0.14, 0.005]} />
        <meshStandardMaterial color="#fff7e6" />
      </mesh>
      <mesh position={[0, 0.355, 0]}>
        <boxGeometry args={[0.24, 0.04, 0.1]} />
        <meshStandardMaterial color={shade('#c68642', -0.25)} roughness={0.7} />
      </mesh>
    </group>
  );
}

function CupTower({ accent = '#ffb347' }) {
  return (
    <group>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, 0.06 + i * 0.09, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.075, 0.11, 14]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#ffffff' : accent} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function MiniPlant() {
  return (
    <group>
      <mesh position={[0, 0.07, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.08, 0.14, 14]} />
        <meshStandardMaterial color="#ff7a45" roughness={0.8} />
      </mesh>
      {[[0, 0.22, 0, 0.1], [-0.07, 0.19, 0.02, 0.07], [0.07, 0.2, -0.02, 0.075]].map(([x, y, z, s], i) => (
        <mesh key={i} position={[x, y, z]} scale={[1, 1.15, 1]} castShadow>
          <sphereGeometry args={[s, 12, 10]} />
          <meshStandardMaterial color={i === 0 ? '#2fcf5a' : '#6fe07f'} roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function Cupcake({ wrap = '#ffd400', frost = '#ff3d81' }) {
  return (
    <group>
      <mesh position={[0, 0.045, 0]} castShadow>
        <cylinderGeometry args={[0.085, 0.06, 0.09, 14]} />
        <meshStandardMaterial color={wrap} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.125, 0]} scale={[1, 0.8, 1]} castShadow>
        <sphereGeometry args={[0.09, 14, 10]} />
        <meshStandardMaterial color={frost} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.2, 0]} castShadow>
        <coneGeometry args={[0.045, 0.07, 10]} />
        <meshStandardMaterial color={frost} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.245, 0]}>
        <sphereGeometry args={[0.026, 10, 8]} />
        <meshStandardMaterial color="#ff2d2d" roughness={0.3} />
      </mesh>
    </group>
  );
}

function Donuts({ icing = '#ff3d81' }) {
  return (
    <group>
      {[0, 1].map((i) => (
        <group key={i} position={[i * 0.012, 0.045 + i * 0.085, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.085, 0.04, 10, 18]} />
            <meshStandardMaterial color="#e0a458" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.012, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.085, 0.043, 10, 18]} />
            <meshStandardMaterial color={i === 0 ? icing : '#00c2ff'} roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Macarons() {
  const cols = ['#ff8fb5', '#9be564', '#ffe066'];
  return (
    <group>
      {cols.map((c, i) => (
        <group key={i} position={[0, i * 0.072, 0]}>
          <mesh position={[0, 0.0125, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.075, 0.025, 16]} />
            <meshStandardMaterial color={c} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.035, 0]}>
            <cylinderGeometry args={[0.068, 0.068, 0.02, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.0575, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.075, 0.025, 16]} />
            <meshStandardMaterial color={c} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CakeStand({ cake = '#ff6fa5', frost = '#fff0f6' }) {
  return (
    <group>
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.02, 16]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.1, 10]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.17, 0.02, 20]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.19, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.11, 0.1, 18]} />
        <meshStandardMaterial color={cake} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.255, 0]}>
        <cylinderGeometry args={[0.115, 0.115, 0.025, 18]} />
        <meshStandardMaterial color={frost} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.292, 0]}>
        <sphereGeometry args={[0.028, 10, 8]} />
        <meshStandardMaterial color="#ff2d2d" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.19, 18, 12, 0, TAU, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#eafcff" transparent opacity={0.2} roughness={0.05} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Item({ it }) {
  switch (it.k) {
    case 'jar':
      return <BeanJar lid={it.c} fill={it.f} />;
    case 'mug':
      return <Mug color={it.c} />;
    case 'syrup':
      return <Syrup color={it.c} />;
    case 'bag':
      return <Bag color={it.c} />;
    case 'tower':
      return <CupTower accent={it.c} />;
    case 'plant':
      return <MiniPlant />;
    case 'cupcake':
      return <Cupcake wrap={it.c} frost={it.c2} />;
    case 'donut':
      return <Donuts icing={it.c} />;
    case 'macaron':
      return <Macarons />;
    case 'stand':
      return <CakeStand cake={it.c} frost={it.c2} />;
    default:
      return null;
  }
}

/* ================= Zone definitions ================= */
const COFFEE_ZONE = {
  cx: -4.975,
  width: 6.45,
  bodyColor: '#b8571f',
  panelColor: '#e8742c',
  slatColor: '#ffb347',
  topType: 'wood',
  topColor: '#7a4320',
  trimColor: '#ffc83d',
  tileBase: '#12b886',
  tileGrout: '#e6fff5',
  frameColor: '#6b3a1a',
  shelfColor: '#d9923f',
  shelfTrim: '#8a4b1f',
  signColor: '#e8501f',
  signText: '☕ COFFEE BAR',
  ledColor: '#ffd27a',
  matColor: '#ff8a2a',
  matStripe: '#ffd27a',
  lamps: [-2.0, 0, 2.0],
  rows: [
    {
      y: 1.35,
      items: [
        { k: 'jar', c: '#ff8a2a' },
        { k: 'jar', c: '#ffd400' },
        { k: 'mug', c: '#ffffff' },
        { k: 'mug', c: '#ff8a2a' },
        { k: 'bag', c: '#c68642' },
        { k: 'syrup', c: '#ff3d81' },
        { k: 'syrup', c: '#7cff4d' },
        { k: 'syrup', c: '#ffd400' },
        { k: 'bag', c: '#8b5a3c' },
      ],
    },
    {
      y: 2.0,
      items: [
        { k: 'plant' },
        { k: 'tower', c: '#ffb347' },
        { k: 'mug', c: '#00c2ff' },
        { k: 'jar', c: '#ff3d81' },
        { k: 'bag', c: '#d9a066' },
        { k: 'plant' },
        { k: 'mug', c: '#ffd400' },
        { k: 'tower', c: '#ff3d81' },
        { k: 'jar', c: '#7cff4d' },
      ],
    },
  ],
};

const DESSERT_ZONE = {
  cx: 4.25,
  width: 5.0,
  bodyColor: '#e0457f',
  panelColor: '#ff8fb5',
  slatColor: '#fff3f8',
  topType: 'marble',
  topColor: '#ffffff',
  trimColor: '#ffc83d',
  tileBase: '#ff8fbd',
  tileGrout: '#fff0f6',
  frameColor: '#ffffff',
  shelfColor: '#fff3e0',
  shelfTrim: '#ff8fb5',
  signColor: '#e0457f',
  signText: '🍰 DESSERTS',
  ledColor: '#fff0a8',
  matColor: '#ff6fa5',
  matStripe: '#fff0f6',
  lamps: [-1.4, 0, 1.4],
  rows: [
    {
      y: 1.35,
      items: [
        { k: 'stand', c: '#ff6fa5', c2: '#fff0f6' },
        { k: 'cupcake', c: '#ffd400', c2: '#ff3d81' },
        { k: 'donut', c: '#ff3d81' },
        { k: 'macaron' },
        { k: 'jar', c: '#ff3d81', f: '#e0a458' },
        { k: 'cupcake', c: '#00c2ff', c2: '#ffffff' },
        { k: 'stand', c: '#a259ff', c2: '#ffe066' },
      ],
    },
    {
      y: 2.0,
      items: [
        { k: 'cupcake', c: '#ff3d81', c2: '#ffe066' },
        { k: 'macaron' },
        { k: 'jar', c: '#a259ff', f: '#e0a458' },
        { k: 'stand', c: '#ffd400', c2: '#ff8fb5' },
        { k: 'donut', c: '#a259ff' },
        { k: 'cupcake', c: '#7cff4d', c2: '#fff0f6' },
      ],
    },
  ],
};

/* ================= Counter body ================= */
function CounterSegment({ zone }) {
  const { cx, width, bodyColor, panelColor, slatColor, trimColor } = zone;
  const slatCount = Math.round(width / 0.35);
  const slatStart = -((slatCount - 1) * 0.35) / 2;
  const topTex = useMemo(
    () => (zone.topType === 'wood' ? makeWoodTexture(zone.topColor, width / 1.6, 1) : makeMarbleTexture(width / 2.2, 1)),
    [zone, width]
  );
  return (
    <group position={[cx, 0, -4.6]}>
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.2, 0.9, 1.15]} />
        <meshStandardMaterial color={bodyColor} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.45, 0.59]} receiveShadow>
        <boxGeometry args={[width - 0.5, 0.68, 0.04]} />
        <meshStandardMaterial color={panelColor} roughness={0.55} />
      </mesh>
      {Array.from({ length: slatCount }).map((_, i) => (
        <mesh key={i} position={[slatStart + i * 0.35, 0.45, 0.62]}>
          <boxGeometry args={[0.08, 0.62, 0.03]} />
          <meshStandardMaterial color={slatColor} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0.04, 0.02]}>
        <boxGeometry args={[width - 0.2, 0.08, 1.2]} />
        <meshStandardMaterial color="#3b2416" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.94, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.09, 1.3]} />
        <meshStandardMaterial map={topTex} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.97, 0.66]}>
        <boxGeometry args={[width, 0.05, 0.05]} />
        <meshStandardMaterial color={trimColor} metalness={0.5} roughness={0.3} />
      </mesh>
      {/* warm under-counter LED strip */}
      <mesh position={[0, 0.89, 0.63]}>
        <boxGeometry args={[width - 0.6, 0.025, 0.03]} />
        <meshBasicMaterial color={zone.ledColor} />
      </mesh>
      {/* rubber floor runner in front of the counter */}
      <mesh position={[0, 0.008, 1.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width - 0.5, 0.9]} />
        <meshStandardMaterial color={zone.matColor} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.009, 1.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width - 0.75, 0.66]} />
        <meshStandardMaterial color={zone.matStripe} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.0095, 1.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width - 0.9, 0.5]} />
        <meshStandardMaterial color={zone.matColor} roughness={0.9} />
      </mesh>
    </group>
  );
}

/* ================= Back wall ================= */
function SpotLamp({ x }) {
  return (
    <group position={[x, 0, -6.6]}>
      <mesh position={[0, 2.64, -0.1]}>
        <boxGeometry args={[0.04, 0.04, 0.28]} />
        <meshStandardMaterial color="#2a2a34" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.57, 0.03]}>
        <coneGeometry args={[0.11, 0.12, 14, 1, true]} />
        <meshStandardMaterial color="#2a2a34" metalness={0.4} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.53, 0.03]}>
        <sphereGeometry args={[0.04, 10, 8]} />
        <meshBasicMaterial color="#fff2a8" />
      </mesh>
      <mesh position={[0, 2.03, 0.03]}>
        <coneGeometry args={[0.4, 1.0, 18, 1, true]} />
        <meshBasicMaterial color="#fff1b0" transparent opacity={0.07} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function BackWallZone({ zone }) {
  const { cx, width, frameColor, shelfColor, shelfTrim, signColor, signText, tileBase, tileGrout } = zone;
  const panelW = width - 0.3;
  const shelfW = panelW - 0.4;
  const tileTex = useMemo(
    () => makeTileTexture(tileBase, tileGrout, panelW / 0.6, 2.45 / 0.6),
    [tileBase, tileGrout, panelW]
  );
  return (
    <group>
      {/* tiled backsplash */}
      <mesh position={[cx, 1.425, -6.8]}>
        <boxGeometry args={[panelW, 2.45, 0.03]} />
        <meshBasicMaterial map={tileTex} />
      </mesh>
      {/* frame */}
      <mesh position={[cx, 2.68, -6.77]}>
        <boxGeometry args={[panelW + 0.12, 0.1, 0.08]} />
        <meshStandardMaterial color={frameColor} roughness={0.6} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[cx + s * (panelW / 2 + 0.0), 1.45, -6.77]}>
          <boxGeometry args={[0.12, 2.5, 0.08]} />
          <meshStandardMaterial color={frameColor} roughness={0.6} />
        </mesh>
      ))}

      {/* shelves with items */}
      {zone.rows.map((row, r) => {
        const n = row.items.length;
        const gap = shelfW / (n - 1);
        const x0 = cx - shelfW / 2;
        return (
          <group key={r}>
            <mesh position={[cx, row.y, -6.62]} castShadow>
              <boxGeometry args={[shelfW + 0.2, 0.06, 0.34]} />
              <meshStandardMaterial color={shelfColor} roughness={0.55} />
            </mesh>
            <mesh position={[cx, row.y - 0.005, -6.45]}>
              <boxGeometry args={[shelfW + 0.2, 0.08, 0.025]} />
              <meshStandardMaterial color={shelfTrim} roughness={0.55} />
            </mesh>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[cx + s * (shelfW / 2 - 0.1), row.y - 0.1, -6.67]}>
                <boxGeometry args={[0.05, 0.16, 0.2]} />
                <meshStandardMaterial color="#2a2a34" metalness={0.4} roughness={0.5} />
              </mesh>
            ))}
            {row.items.map((it, i) => (
              <group key={i} position={[x0 + i * gap, row.y + 0.03, -6.62]}>
                <Item it={it} />
              </group>
            ))}
          </group>
        );
      })}

      {/* sign: dark wood frame + colored board */}
      <mesh position={[cx, 2.95, -6.8]} castShadow>
        <boxGeometry args={[3.7, 0.62, 0.12]} />
        <meshStandardMaterial color="#3b2416" roughness={0.7} />
      </mesh>
      <mesh position={[cx, 2.95, -6.78]}>
        <boxGeometry args={[3.45, 0.48, 0.14]} />
        <meshStandardMaterial color={signColor} roughness={0.5} />
      </mesh>
      <Html
        position={[cx, 2.95, -6.66]}
        center
        distanceFactor={14}
        zIndexRange={[10, 0]}
        style={{ pointerEvents: 'none' }}
      >
        <div
          style={{
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '15px',
            letterSpacing: '2px',
            whiteSpace: 'nowrap',
            textShadow: '0 1px 2px rgba(0,0,0,0.35)',
          }}
        >
          {signText}
        </div>
      </Html>

      {/* spot lamps */}
      {zone.lamps.map((dx, i) => (
        <SpotLamp key={i} x={cx + dx} />
      ))}
    </group>
  );
}

/* ================= Chalkboard menu text ================= */
function MenuBoardText() {
  const coffee = ['Espresso', 'Americano', 'Latte', 'Iced Mocha'];
  const sweets = ['Croissant', 'Cheesecake', 'Brownie'];
  const font = "'Segoe Print','Comic Sans MS',cursive";
  return (
    <Html
      position={[0, 2.25, -6.7]}
      center
      distanceFactor={14}
      zIndexRange={[10, 0]}
      style={{ pointerEvents: 'none' }}
    >
      <div
        style={{
          width: 320,
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'flex-start',
          fontFamily: font,
          lineHeight: '13px',
          whiteSpace: 'nowrap',
        }}
      >
        <div>
          <div style={{ color: '#ffd84d', fontSize: 12, fontWeight: 700, letterSpacing: 1 }}>☕ COFFEE</div>
          {coffee.map((n) => (
            <div key={n} style={{ color: '#fff7e6', fontSize: 10 }}>{n}</div>
          ))}
        </div>
        <div style={{ color: '#7cffb2', fontSize: 16, alignSelf: 'center' }}>★</div>
        <div>
          <div style={{ color: '#ff9ccb', fontSize: 12, fontWeight: 700, letterSpacing: 1 }}>🍰 SWEETS</div>
          {sweets.map((n) => (
            <div key={n} style={{ color: '#fff7e6', fontSize: 10 }}>{n}</div>
          ))}
        </div>
      </div>
    </Html>
  );
}

/* ================= Glass display front for desserts ================= */
function DessertGlass({ zone }) {
  const w = zone.width - 0.3;
  return (
    <group position={[zone.cx, 0, -4.7]}>
      <mesh position={[0, 1.38, 0]}>
        <boxGeometry args={[w, 0.7, 0.03]} />
        <meshStandardMaterial color="#e8fbff" transparent opacity={0.14} roughness={0.05} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.74, 0]}>
        <boxGeometry args={[w + 0.06, 0.05, 0.07]} />
        <meshStandardMaterial color={zone.trimColor} metalness={0.5} roughness={0.3} />
      </mesh>
      {[-w / 2, w / 2].map((px, i) => (
        <mesh key={i} position={[px, 1.38, 0]}>
          <boxGeometry args={[0.05, 0.72, 0.07]} />
          <meshStandardMaterial color={zone.trimColor} metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function CupStack({ position }) {
  return (
    <group position={position}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.07 + i * 0.1, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.075, 0.12, 14]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#ffffff' : '#ffb347'} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export default function Counter({ activeStationId, heldItem, isPreparing, showLabels }) {
  return (
    <group>
      <CounterSegment zone={COFFEE_ZONE} />
      <CounterSegment zone={DESSERT_ZONE} />
      <BackWallZone zone={COFFEE_ZONE} />
      <BackWallZone zone={DESSERT_ZONE} />
      <DessertGlass zone={DESSERT_ZONE} />
      <MenuBoardText />
      <CupStack position={[-2.0, 0.985, -5.0]} />

      {COUNTER_STATIONS.map((station) => {
        const isHighlighted = activeStationId === station.id;
        const isTrash = station.type === 'trash';
        const yOffset = isTrash ? 0 : 0.985;

        let promptText = null;
        let promptTone = 'neutral';
        if (isHighlighted && !isPreparing) {
          if (isTrash) {
            if (heldItem) {
              promptText = 'Discard [E / Space]';
              promptTone = 'danger';
            } else {
              promptText = 'Trash Bin';
              promptTone = 'muted';
            }
          } else if (heldItem) {
            promptText = 'Hands Full!';
            promptTone = 'muted';
          } else {
            promptText = 'Prepare / Take [E]';
            promptTone = 'action';
          }
        }

        return (
          <group key={station.id}>
            <group position={[station.position[0], yOffset, station.position[2]]}>
              <StationProp station={station} isHighlighted={isHighlighted} />
            </group>

            {!isTrash && isHighlighted && (
              <mesh
                position={[station.interactPos[0], 0.02, station.interactPos[2]]}
                rotation={[-Math.PI / 2, 0, 0]}
              >
                <ringGeometry args={[0.38, 0.5, 24]} />
                <meshBasicMaterial
                  color={heldItem ? '#b8b2c2' : '#9c6ade'}
                  transparent
                  opacity={0.85}
                />
              </mesh>
            )}

            {showLabels && (
              <Html
                position={[
                  station.position[0],
                  isTrash ? 1.15 : 1.75,
                  station.position[2],
                ]}
                center
                distanceFactor={14}
                zIndexRange={[10, 0]}
                style={{ pointerEvents: 'none' }}
              >
                <div className={`station-tag ${isHighlighted ? 'station-tag--active' : ''}`}>
                  <span className="station-tag__name">{station.label}</span>
                  {promptText && (
                    <span className={`station-tag__prompt station-tag__prompt--${promptTone}`}>
                      {promptText}
                    </span>
                  )}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}