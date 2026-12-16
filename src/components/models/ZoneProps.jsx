import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei/web/Html';
import { ChairProp, ItemMesh } from './CafeProps';

/**
 * Study desk with open book, stacked notebooks, pencil cup, and warm glowing desk lamp.
 */
export function StudyDeskProp({ table, isHighlighted, servedItem }) {
  return (
    <group position={table.position}>
      {isHighlighted && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.88, 1.08, 32]} />
          <meshBasicMaterial color="#ffd166" transparent opacity={0.85} />
        </mesh>
      )}

      {/* Rectangular oak study tabletop */}
      <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.96, 0.07, 1.24]} />
        <meshStandardMaterial color="#d8af7f" roughness={0.55} />
      </mesh>

      {/* Four desk legs */}
      {[
        [-0.4, -0.52],
        [0.4, -0.52],
        [-0.4, 0.52],
        [0.4, 0.52],
      ].map(([lx, lz], idx) => (
        <mesh key={idx} position={[lx, 0.37, lz]} castShadow>
          <boxGeometry args={[0.07, 0.74, 0.07]} />
          <meshStandardMaterial color="#8d6543" roughness={0.65} />
        </mesh>
      ))}

      {/* Desk Lamp (warm brass base, articulated arm, pastel lilac shade) */}
      <group position={[0.24, 0.795, -0.38]}>
        <mesh position={[0, 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 0.04, 12]} />
          <meshStandardMaterial color="#b88b58" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[0.03, 0.2, 0]} rotation={[0, 0, 0.22]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.36, 8]} />
          <meshStandardMaterial color="#b88b58" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[-0.06, 0.37, 0]} rotation={[0, 0, -0.45]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.22, 8]} />
          <meshStandardMaterial color="#b88b58" metalness={0.4} roughness={0.4} />
        </mesh>
        <mesh position={[-0.14, 0.38, 0]} rotation={[0, 0, 0.35]} castShadow>
          <coneGeometry args={[0.12, 0.14, 12]} />
          <meshStandardMaterial color="#b58fd4" roughness={0.45} />
        </mesh>
        <mesh position={[-0.14, 0.32, 0]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#fff3c4" emissive="#ffd97d" emissiveIntensity={1.6} />
        </mesh>
      </group>

      {/* Open book on desk */}
      <group position={[0.04, 0.805, 0.06]} rotation={[0, 0.12, 0]}>
        <mesh position={[-0.08, 0, 0]} rotation={[0, 0, 0.08]} castShadow>
          <boxGeometry args={[0.16, 0.025, 0.22]} />
          <meshStandardMaterial color="#fffaf2" roughness={0.7} />
        </mesh>
        <mesh position={[0.08, 0, 0]} rotation={[0, 0, -0.08]} castShadow>
          <boxGeometry args={[0.16, 0.025, 0.22]} />
          <meshStandardMaterial color="#fffaf2" roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.01, 0]}>
          <boxGeometry args={[0.34, 0.014, 0.23]} />
          <meshStandardMaterial color="#7d59a8" roughness={0.6} />
        </mesh>
      </group>

      {/* Stacked notebooks */}
      <group position={[0.22, 0.805, 0.38]} rotation={[0, -0.25, 0]}>
        <mesh position={[0, 0.016, 0]} castShadow>
          <boxGeometry args={[0.22, 0.032, 0.28]} />
          <meshStandardMaterial color="#55ad5d" roughness={0.7} />
        </mesh>
        <mesh position={[0.01, 0.045, -0.01]} rotation={[0, 0.15, 0]} castShadow>
          <boxGeometry args={[0.2, 0.026, 0.26]} />
          <meshStandardMaterial color="#f2b880" roughness={0.7} />
        </mesh>
      </group>

      {/* Pencil mug */}
      <group position={[-0.22, 0.835, -0.36]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.045, 0.04, 0.09, 10]} />
          <meshStandardMaterial color="#d4bce8" roughness={0.5} />
        </mesh>
        <mesh position={[0.01, 0.06, 0]} rotation={[0, 0, -0.18]}>
          <cylinderGeometry args={[0.008, 0.008, 0.11, 6]} />
          <meshStandardMaterial color="#f5c25b" />
        </mesh>
        <mesh position={[-0.015, 0.055, 0.01]} rotation={[0.12, 0, 0.2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.1, 6]} />
          <meshStandardMaterial color="#7b59a8" />
        </mesh>
      </group>

      {/* Served drink/pastry on study desk */}
      {servedItem && (
        <group position={[-0.24, 0.8, 0.22]}>
          <ItemMesh itemId={servedItem} scale={1.08} />
        </group>
      )}

      {/* Study chair positioned at seatPos (X - 0.85) facing the desk */}
      <ChairProp position={[-0.85, 0, 0]} rotationY={Math.PI / 2} cushionColor="#55ad5d" />
    </group>
  );
}

/**
 * Tall wooden bookshelf filled with colorful books for the Study Area.
 */
export function BookshelfProp({ position = [0, 0, 0], rotationY = 0 }) {
  const bookColors = ['#b58fd4', '#55ad5d', '#f2b880', '#7eb5d6', '#e89090', '#e6c875'];

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Frame */}
      <mesh position={[0, 1.05, -0.14]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 2.1, 0.06]} />
        <meshStandardMaterial color="#a97b50" roughness={0.7} />
      </mesh>
      <mesh position={[-1.26, 1.05, 0]} castShadow>
        <boxGeometry args={[0.08, 2.1, 0.34]} />
        <meshStandardMaterial color="#966a42" roughness={0.7} />
      </mesh>
      <mesh position={[1.26, 1.05, 0]} castShadow>
        <boxGeometry args={[0.08, 2.1, 0.34]} />
        <meshStandardMaterial color="#966a42" roughness={0.7} />
      </mesh>

      {/* 4 Shelves with rowed books */}
      {[0.12, 0.68, 1.24, 1.8].map((sy, shelfIdx) => (
        <group key={shelfIdx} position={[0, sy, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.46, 0.06, 0.32]} />
            <meshStandardMaterial color="#bf8e5f" roughness={0.65} />
          </mesh>
          {shelfIdx < 3 &&
            Array.from({ length: 10 }).map((_, bIdx) => {
              const bx = -1.0 + bIdx * 0.21 + (shelfIdx % 2) * 0.04;
              const bh = 0.28 + ((bIdx + shelfIdx) % 3) * 0.05;
              const color = bookColors[(bIdx + shelfIdx * 2) % bookColors.length];
              return (
                <mesh key={bIdx} position={[bx, 0.03 + bh / 2, 0.02]} castShadow>
                  <boxGeometry args={[0.13, bh, 0.22]} />
                  <meshStandardMaterial color={color} roughness={0.65} />
                </mesh>
              );
            })}
        </group>
      ))}
    </group>
  );
}

/**
 * Raised wooden garden flower bed with colorful blossoms.
 */
export function FlowerBedProp({ position = [0, 0, 0], width = 3.2 }) {
  const count = Math.max(6, Math.floor(width * 2.5));
  const petalColors = ['#f43f5e', '#facc15', '#c084fc', '#fb923c', '#38bdf8', '#f472b6'];

  return (
    <group position={position}>
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.16, 0.72]} />
        <meshStandardMaterial color="#78350f" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.17, 0]} receiveShadow>
        <boxGeometry args={[width - 0.18, 0.04, 0.54]} />
        <meshStandardMaterial color="#55ad5d" roughness={0.9} />
      </mesh>
      {Array.from({ length: count }).map((_, i) => {
        const t = count === 1 ? 0.5 : i / (count - 1);
        const fx = (t - 0.5) * (width - 0.5);
        const fz = (i % 2 === 0 ? -1 : 1) * 0.13;
        const col = petalColors[i % petalColors.length];
        return (
          <group key={i} position={[fx, 0.2, fz]}>
            <mesh position={[0, 0.14, 0]} castShadow>
              <cylinderGeometry args={[0.02, 0.025, 0.28, 6]} />
              <meshStandardMaterial color="#55ad5d" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.3, 0]} castShadow>
              <sphereGeometry args={[0.11, 10, 10]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.22} roughness={0.45} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/**
 * Animated Mini Pool with swimmers, tiled coping, ladder, float ring, and sun loungers.
 */
export function MiniPoolProp({ position = [-13.0, 0, 7.3], rotationY = 0 }) {
  const swimmers = [
    { pos: [-0.8, 0.22, -0.3], shirt: '#f687b3', floatColor: '#fef08a', ring: true },
    { pos: [0.9, 0.22, 0.4], shirt: '#68d391', floatColor: null, ring: false },
    { pos: [0.1, 0.22, -1.1], shirt: '#d6bcfa', floatColor: '#90cdf4', ring: true },
    { pos: [-1.4, 0.22, 1.1], shirt: '#f6ad55', floatColor: null, ring: false },
    { pos: [1.5, 0.22, -0.8], shirt: '#63b3ed', floatColor: '#fbb6ce', ring: true },
  ];

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Genisletilmis havuz guvertesi */}
      <mesh position={[0, 0.05, 0]} receiveShadow castShadow>
        <boxGeometry args={[7.6, 0.1, 6.0]} />
        <meshStandardMaterial color="#c084fc" roughness={0.55} />
      </mesh>
      {/* Buyuk havuz suyu */}
      <mesh position={[0, 0.15, 0]} receiveShadow>
        <boxGeometry args={[6.2, 0.14, 4.6]} />
        <meshStandardMaterial
          color="#0284c7" emissive="#0369a1" emissiveIntensity={0.45} roughness={0.15} metalness={0.2} />
      </mesh>
      {/* Havuz ici isik */}
      <pointLight position={[0, 0.9, 0]} color="#0ea5e9" intensity={2.2} distance={8} />

      {/* Sezlonglar ve lila semsiyeler */}
      {[-2.4, 2.4].map((xSide, idx) => (
        <group key={idx} position={[xSide, 0.12, -2.2]}>
          <mesh position={[0, 0.14, 0]} castShadow>
            <boxGeometry args={[0.75, 0.14, 1.35]} />
            <meshStandardMaterial color="#faf5ff" />
          </mesh>
          <mesh position={[0, 0.95, -0.55]} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 1.7, 10]} />
            <meshStandardMaterial color="#c084fc" />
          </mesh>
          <mesh position={[0, 1.8, -0.55]} castShadow>
            <coneGeometry args={[1.15, 0.45, 16]} />
            <meshStandardMaterial
              color="#d8b4fe"
              emissive="#a855f7"
              emissiveIntensity={0.22}
            />
          </mesh>
        </group>
      ))}

      {/* Havuz icindeki insanlar */}
      {swimmers.map((s, i) => (
        <group key={i} position={s.pos}>
          {s.ring && (
            <mesh position={[0, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <torusGeometry args={[0.36, 0.09, 10, 20]} />
              <meshStandardMaterial color={s.floatColor} roughness={0.4} />
            </mesh>
          )}
          <mesh position={[0, 0.34, 0]} castShadow>
            <cylinderGeometry args={[0.15, 0.18, 0.46, 12]} />
            <meshStandardMaterial color={s.shirt} roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.7, 0]} castShadow>
            <sphereGeometry args={[0.16, 12, 12]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.65} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Children's Playground with slide, animated swing set, animated seesaw, and bench.
 */
export function PlaygroundProp({ position = [13.0, 0, 7.5] }) {
  const swing1Ref = useRef();
  const swing2Ref = useRef();
  const seesawRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (swing1Ref.current) swing1Ref.current.rotation.x = Math.sin(t * 2.0) * 0.28;
    if (swing2Ref.current) swing2Ref.current.rotation.x = Math.sin(t * 2.0 + 1.5) * 0.24;
    if (seesawRef.current) seesawRef.current.rotation.z = Math.sin(t * 1.4) * 0.15;
  });

  return (
    <group position={position}>
      {/* Soft sage playground turf pad */}
      <mesh position={[0, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6.8, 8.8]} />
        <meshStandardMaterial color="#55ad5d" roughness={0.9} />
      </mesh>
      {/* Safety play mat under equipment */}
      <mesh position={[0.2, 0.006, 0.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.9, 6.8]} />
        <meshStandardMaterial color="#f5e6cc" roughness={0.85} />
      </mesh>

      {/* Slide (relative [1.4, 0, -2.5] -> world ~[14.4, 0, 5.0]) */}
      <group position={[1.4, 0, -2.5]}>
        {/* Four support legs */}
        {[
          [-0.38, -0.38],
          [0.38, -0.38],
          [-0.38, 0.38],
          [0.38, 0.38],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.65, lz]} castShadow>
            <cylinderGeometry args={[0.045, 0.045, 1.3, 8]} />
            <meshStandardMaterial color="#c49562" roughness={0.7} />
          </mesh>
        ))}
        {/* Top platform */}
        <mesh position={[0, 1.28, 0]} castShadow>
          <boxGeometry args={[0.9, 0.08, 0.9]} />
          <meshStandardMaterial color="#b58fd4" roughness={0.5} />
        </mesh>
        {/* Slide chute */}
        <mesh position={[-0.78, 0.66, 0]} rotation={[0, 0, 0.68]} castShadow>
          <boxGeometry args={[1.65, 0.08, 0.62]} />
          <meshStandardMaterial color="#ffd166" roughness={0.35} />
        </mesh>
        {/* Ladder rungs on right */}
        {[0.3, 0.6, 0.9, 1.15].map((ry, i) => (
          <mesh key={i} position={[0.42, ry, 0]} castShadow>
            <boxGeometry args={[0.06, 0.05, 0.68]} />
            <meshStandardMaterial color="#e89090" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* Animated Swing Set (relative [1.1, 0, 1.8] -> world ~[14.1, 0, 9.3]) */}
      <group position={[1.1, 0, 1.8]}>
        {/* Left & Right A-frame legs */}
        {[-1.1, 1.1].map((ax, i) => (
          <group key={i} position={[ax, 0, 0]}>
            <mesh position={[0, 0.95, -0.4]} rotation={[0.22, 0, 0]} castShadow>
              <cylinderGeometry args={[0.05, 0.06, 2.0, 8]} />
              <meshStandardMaterial color="#b98a5b" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.95, 0.4]} rotation={[-0.22, 0, 0]} castShadow>
              <cylinderGeometry args={[0.05, 0.06, 2.0, 8]} />
              <meshStandardMaterial color="#b98a5b" roughness={0.7} />
            </mesh>
          </group>
        ))}
        {/* Top crossbeam */}
        <mesh position={[0, 1.9, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 2.45, 10]} />
          <meshStandardMaterial color="#8d5fd3" roughness={0.5} />
        </mesh>

        {/* Swing 1 */}
        <group ref={swing1Ref} position={[-0.45, 1.9, 0]}>
          <mesh position={[-0.18, -0.7, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 1.4, 6]} />
            <meshStandardMaterial color="#687078" metalness={0.5} />
          </mesh>
          <mesh position={[0.18, -0.7, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 1.4, 6]} />
            <meshStandardMaterial color="#687078" metalness={0.5} />
          </mesh>
          <mesh position={[0, -1.4, 0]} castShadow>
            <boxGeometry args={[0.42, 0.05, 0.22]} />
            <meshStandardMaterial color="#f2b880" roughness={0.6} />
          </mesh>
        </group>

        {/* Swing 2 */}
        <group ref={swing2Ref} position={[0.45, 1.9, 0]}>
          <mesh position={[-0.18, -0.7, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 1.4, 6]} />
            <meshStandardMaterial color="#687078" metalness={0.5} />
          </mesh>
          <mesh position={[0.18, -0.7, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 1.4, 6]} />
            <meshStandardMaterial color="#687078" metalness={0.5} />
          </mesh>
          <mesh position={[0, -1.4, 0]} castShadow>
            <boxGeometry args={[0.42, 0.05, 0.22]} />
            <meshStandardMaterial color="#55ad5d" roughness={0.6} />
          </mesh>
        </group>
      </group>

      {/* Animated Seesaw (relative [-1.25, 0, 2.8] -> world ~[11.75, 0, 10.3]) */}
      <group position={[-1.25, 0, 2.8]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <coneGeometry args={[0.24, 0.4, 6]} />
          <meshStandardMaterial color="#7b59a8" roughness={0.6} />
        </mesh>
        <group ref={seesawRef} position={[0, 0.36, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.65, 0.06, 0.26]} />
            <meshStandardMaterial color="#ff9e80" roughness={0.5} />
          </mesh>
          <mesh position={[-0.65, 0.09, 0]} castShadow>
            <boxGeometry args={[0.24, 0.12, 0.22]} />
            <meshStandardMaterial color="#ffd166" roughness={0.5} />
          </mesh>
          <mesh position={[0.65, 0.09, 0]} castShadow>
            <boxGeometry args={[0.24, 0.12, 0.22]} />
            <meshStandardMaterial color="#ffd166" roughness={0.5} />
          </mesh>
        </group>
      </group>

      {/* Parent Park Bench (relative [-1.7, 0, -3.3] -> world ~[11.3, 0, 4.2]) */}
      <group position={[-1.7, 0, -3.3]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[1.45, 0.08, 0.46]} />
          <meshStandardMaterial color="#c49562" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.72, -0.2]} rotation={[-0.12, 0, 0]} castShadow>
          <boxGeometry args={[1.45, 0.34, 0.06]} />
          <meshStandardMaterial color="#c49562" roughness={0.7} />
        </mesh>
        <mesh position={[-0.58, 0.21, 0]} castShadow>
          <boxGeometry args={[0.08, 0.42, 0.4]} />
          <meshStandardMaterial color="#4e565e" roughness={0.6} />
        </mesh>
        <mesh position={[0.58, 0.21, 0]} castShadow>
          <boxGeometry args={[0.08, 0.42, 0.4]} />
          <meshStandardMaterial color="#4e565e" roughness={0.6} />
        </mesh>
      </group>

      {/* Zone sign */}
      <Html position={[0, 1.5, -3.35]} center distanceFactor={16} style={{ pointerEvents: 'none' }}>
        <div className="station-tag">
          <span className="station-tag__name">Kids Playground</span>
        </div>
      </Html>
    </group>
  );
}

function VehicleProp({ position, bodyColor = '#b58fd4', isSuv = false }) {
  const cabinHeight = isSuv ? 0.56 : 0.46;
  const cabinLength = isSuv ? 1.85 : 1.45;

  return (
    <group position={position}>
      {/* Chassis */}
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.5, 3.05]} />
        <meshStandardMaterial color={bodyColor} roughness={0.4} metalness={0.15} />
      </mesh>
      {/* Cabin */}
      <mesh position={[0, 0.69 + cabinHeight / 2 - 0.04, 0.08]} castShadow>
        <boxGeometry args={[1.42, cabinHeight, cabinLength]} />
        <meshStandardMaterial color={bodyColor} roughness={0.4} metalness={0.15} />
      </mesh>
      {/* Windshields */}
      <mesh position={[0, 0.69 + cabinHeight / 2 - 0.04, 0.08]}>
        <boxGeometry args={[1.44, cabinHeight * 0.68, cabinLength - 0.14]} />
        <meshStandardMaterial color="#bfe5f7" roughness={0.15} metalness={0.2} />
      </mesh>
      {/* Headlights facing the sidewalk (-Z) */}
      <mesh position={[-0.56, 0.46, -1.54]}>
        <boxGeometry args={[0.26, 0.14, 0.04]} />
        <meshStandardMaterial color="#fff7cc" emissive="#ffe58f" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0.56, 0.46, -1.54]}>
        <boxGeometry args={[0.26, 0.14, 0.04]} />
        <meshStandardMaterial color="#fff7cc" emissive="#ffe58f" emissiveIntensity={0.45} />
      </mesh>
      {/* 4 Wheels */}
      {[
        [-0.82, -0.95],
        [0.82, -0.95],
        [-0.82, 0.95],
        [0.82, 0.95],
      ].map(([wx, wz], idx) => (
        <group key={idx} position={[wx, 0.24, wz]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.18, 14]} />
            <meshStandardMaterial color="#2f3238" roughness={0.85} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.13, 0.13, 0.19, 10]} />
            <meshStandardMaterial color="#d8dde3" metalness={0.5} roughness={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Outdoor Parking Lot with sidewalk, crosswalk, stall lines, streetlamps, and parked vehicles.
 */
export function ParkingLotProp() {
  return (
    <group>
      {/* Concrete pedestrian sidewalk between garden/pool/playground and parking bays */}
      <mesh position={[0, 0.01, 12.7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[33.0, 1.4]} />
        <meshStandardMaterial color="#ede4d5" roughness={0.85} />
      </mesh>

      {/* Asphalt parking surface */}
      <mesh position={[0, 0.002, 16.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[33.0, 5.4]} />
        <meshStandardMaterial color="#595e66" roughness={0.9} />
      </mesh>

      {/* Pedestrian crosswalk stripes at center entrance */}
      {[-1.2, -0.4, 0.4, 1.2].map((cx, idx) => (
        <mesh key={idx} position={[cx, 0.008, 14.3]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.42, 1.2]} />
          <meshStandardMaterial color="#f5f3ee" roughness={0.8} />
        </mesh>
      ))}

      {/* Parking bay divider lines */}
      {[-15.2, -11.2, -7.8, -3.8, 3.8, 7.8, 11.2, 15.2].map((lx, idx) => (
        <mesh key={idx} position={[lx, 0.008, 15.8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.12, 3.8]} />
          <meshStandardMaterial color="#f4efe6" roughness={0.8} />
        </mesh>
      ))}

      {/* Warm sidewalk streetlamps */}
      {[-3.2, 3.2].map((sx, idx) => (
        <group key={idx} position={[sx, 0, 12.8]}>
          <mesh position={[0, 1.4, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.1, 2.8, 10]} />
            <meshStandardMaterial color="#3c424a" roughness={0.5} />
          </mesh>
          <mesh position={[0, 2.88, 0]}>
            <sphereGeometry args={[0.19, 12, 10]} />
            <meshStandardMaterial color="#fff3c4" emissive="#ffd97d" emissiveIntensity={1.1} />
          </mesh>
        </group>
      ))}

      {/* 4 Parked Vehicles */}
      <VehicleProp position={[-13.2, 0, 15.85]} bodyColor="#b58fd4" />
      <VehicleProp position={[-5.8, 0, 15.85]} bodyColor="#f2d079" />
      <VehicleProp position={[6.0, 0, 15.85]} bodyColor="#55ad5d" isSuv />
      <VehicleProp position={[13.2, 0, 15.85]} bodyColor="#7eb5d6" />

      {/* Parking sign */}
      <Html position={[0, 1.6, 13.45]} center distanceFactor={16} style={{ pointerEvents: 'none' }}>
        <div className="station-tag">
          <span className="station-tag__name">Café Parking</span>
        </div>
      </Html>
    </group>
  );
}


export function NeighborCafesProp() {
  return (
    <group>
      <group position={[-21.5, 0, 1.5]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0.04, 0]} receiveShadow>
          <boxGeometry args={[9.5, 0.08, 8.5]} />
          <meshStandardMaterial color="#55ad5d" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.2, 2.8, 6.2]} />
          <meshStandardMaterial color="#ecfdf5" roughness={0.7} />
        </mesh>
        <mesh position={[0, 2.95, 0]} castShadow>
          <boxGeometry args={[7.6, 0.25, 6.6]} />
          <meshStandardMaterial color="#55ad5d" roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.35, 3.13]}>
          <boxGeometry args={[4.4, 1.3, 0.05]} />
          <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={0.85} />
        </mesh>
        <pointLight position={[0, 2.2, 3.8]} color="#fbbf24" intensity={4.5} distance={12} />
      </group>
    </group>
  );
}
export function EveningLightingProp() {
  const lampPositions = [
    [-7.5, 0, 8.5],
    [7.5, 0, 8.5],
    [-13.0, 0, 12.5],
    [13.0, 0, 12.5],
    [0, 0, -9.0],
    [-18.0, 0, -4.0],
    [18.0, 0, -4.0],
  ];

  return (
    <group>
      {/* Isiklar Scene.jsx icinde */}

      {lampPositions.map(([lx, ly, lz], idx) => (
        <group key={idx} position={[lx, ly, lz]}>
          <mesh position={[0, 1.2, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.08, 2.4, 10]} />
            <meshStandardMaterial color="#c2410c" metalness={0.2} roughness={0.4} />
          </mesh>
          <mesh position={[0, 2.5, 0]}>
            <sphereGeometry args={[0.25, 12, 12]} />
            <meshStandardMaterial
              color="#fef08a"
              emissive="#facc15"
              emissiveIntensity={1.25}
            />
          </mesh>
          <pointLight
            position={[0, 2.45, 0]}
            color="#fef08a"
            intensity={4.5}
            distance={14}
          />
        </group>
      ))}
    </group>
  );
}


export function StudyDomeProp() {
  return (
    <group position={[7.2, 0, 0]}>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.04, 6.2]} />
        <meshStandardMaterial color="#fde047" roughness={0.65} />
      </mesh>
      {[
        [-2.2, 1.4, -3.0],
        [2.2, 1.4, -3.0],
        [-2.2, 1.4, 3.0],
        [2.2, 1.4, 3.0],
      ].map(([x, y, zPos], idx) => (
        <mesh key={idx} position={[x, y, zPos]} castShadow>
          <boxGeometry args={[0.07, 2.8, 0.07]} />
          <meshStandardMaterial color="#fb923c" roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[0, 2.82, -3.0]} castShadow>
        <boxGeometry args={[4.47, 0.06, 0.06]} />
        <meshStandardMaterial color="#fb923c" roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.82, 3.0]} castShadow>
        <boxGeometry args={[4.47, 0.06, 0.06]} />
        <meshStandardMaterial color="#fb923c" roughness={0.6} />
      </mesh>
      <mesh position={[-2.2, 2.82, 0]} castShadow>
        <boxGeometry args={[0.06, 0.06, 6.07]} />
        <meshStandardMaterial color="#fb923c" roughness={0.6} />
      </mesh>
      <mesh position={[2.2, 2.82, 0]} castShadow>
        <boxGeometry args={[0.06, 0.06, 6.07]} />
        <meshStandardMaterial color="#fb923c" roughness={0.6} />
      </mesh>
      <mesh position={[-2.2, 1.42, 0]}>
        <boxGeometry args={[0.02, 2.7, 5.85]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.18} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.42, 3.0]}>
        <boxGeometry args={[4.25, 2.7, 0.02]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.18} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.42, -3.0]}>
        <boxGeometry args={[4.25, 2.7, 0.02]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.18} roughness={0.1} />
      </mesh>
      <pointLight position={[0, 2.4, 0]} color="#fde68a" intensity={4.0} distance={9} />
    </group>
  );
}

export function CafeLatticeFrameProp() {
  return null;
}
