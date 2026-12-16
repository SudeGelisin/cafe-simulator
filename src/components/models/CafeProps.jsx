import React from 'react';

/**
 * Modular 3D Prop Library for Sunny Lilac Café.
 * Each prop is encapsulated in its own component using stylized low-poly Three.js primitives.
 * To swap any prop for a custom .glb asset later, replace the JSX inside that component
 * with: const { scene } = useGLTF('/models/<asset>.glb'); return <primitive object={scene} />;
 */

export function ItemMesh({ itemId, scale = 1 }) {
  switch (itemId) {
    case 'espresso':
      return (
        <group scale={scale}>
          {/* Saucer */}
          <mesh position={[0, 0.02, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.1, 0.03, 14]} />
            <meshStandardMaterial color="#fff8ef" roughness={0.35} />
          </mesh>
          {/* Demitasse cup */}
          <mesh position={[0, 0.09, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.065, 0.12, 14]} />
            <meshStandardMaterial color="#f5ebe0" roughness={0.35} />
          </mesh>
          {/* Dark espresso crema */}
          <mesh position={[0, 0.152, 0]}>
            <cylinderGeometry args={[0.078, 0.078, 0.015, 14]} />
            <meshStandardMaterial color="#4a2c1d" roughness={0.5} />
          </mesh>
        </group>
      );

    case 'americano':
      return (
        <group scale={scale}>
          {/* Tall ceramic mug */}
          <mesh position={[0, 0.11, 0]} castShadow>
            <cylinderGeometry args={[0.095, 0.08, 0.22, 14]} />
            <meshStandardMaterial color="#7b586b" roughness={0.45} />
          </mesh>
          {/* Mug handle */}
          <mesh position={[0.1, 0.11, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <torusGeometry args={[0.055, 0.018, 8, 12, Math.PI]} />
            <meshStandardMaterial color="#7b586b" roughness={0.45} />
          </mesh>
          {/* Coffee surface */}
          <mesh position={[0, 0.215, 0]}>
            <cylinderGeometry args={[0.086, 0.086, 0.015, 14]} />
            <meshStandardMaterial color="#3b2316" roughness={0.4} />
          </mesh>
        </group>
      );

    case 'latte':
      return (
        <group scale={scale}>
          {/* Warm cream latte cup */}
          <mesh position={[0, 0.095, 0]} castShadow>
            <cylinderGeometry args={[0.115, 0.08, 0.17, 16]} />
            <meshStandardMaterial color="#e8dff5" roughness={0.35} />
          </mesh>
          {/* Steamed milk foam */}
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.105, 0.105, 0.02, 16]} />
            <meshStandardMaterial color="#fff8ee" roughness={0.6} />
          </mesh>
          {/* Tiny latte art heart */}
          <mesh position={[0, 0.192, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.008, 12]} />
            <meshStandardMaterial color="#b5835a" roughness={0.6} />
          </mesh>
        </group>
      );

    case 'iced_mocha':
      return (
        <group scale={scale}>
          {/* Clear tall cup */}
          <mesh position={[0, 0.13, 0]} castShadow>
            <cylinderGeometry args={[0.095, 0.072, 0.25, 14]} />
            <meshStandardMaterial color="#d9eef8" transparent opacity={0.85} roughness={0.2} />
          </mesh>
          {/* Mocha drink inside */}
          <mesh position={[0, 0.11, 0]}>
            <cylinderGeometry args={[0.085, 0.066, 0.19, 14]} />
            <meshStandardMaterial color="#7d4e34" roughness={0.4} />
          </mesh>
          {/* Whipped cream dome */}
          <mesh position={[0, 0.25, 0]} castShadow>
            <sphereGeometry args={[0.082, 12, 10]} />
            <meshStandardMaterial color="#fff9f2" roughness={0.5} />
          </mesh>
          {/* Lilac straw */}
          <mesh position={[0.03, 0.31, 0]} rotation={[0, 0, -0.18]} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.18, 8]} />
            <meshStandardMaterial color="#a87bc7" roughness={0.3} />
          </mesh>
        </group>
      );

    case 'croissant':
      return (
        <group scale={scale}>
          {/* Pastry plate */}
          <mesh position={[0, 0.018, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.14, 0.025, 16]} />
            <meshStandardMaterial color="#fffcf7" roughness={0.35} />
          </mesh>
          {/* Golden flaky croissant body */}
          <mesh position={[0, 0.075, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.08, 0.042, 10, 14, Math.PI * 1.25]} />
            <meshStandardMaterial color="#e09a3e" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.085, -0.02]} scale={[1.15, 0.85, 0.9]} castShadow>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshStandardMaterial color="#eda84c" roughness={0.6} />
          </mesh>
        </group>
      );

    case 'cheesecake':
      return (
        <group scale={scale}>
          {/* Dessert plate */}
          <mesh position={[0, 0.018, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.14, 0.025, 16]} />
            <meshStandardMaterial color="#fffcf7" roughness={0.35} />
          </mesh>
          {/* Biscuit crust base */}
          <mesh position={[0, 0.04, 0]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 0.03, 3]} />
            <meshStandardMaterial color="#c48a47" roughness={0.8} />
          </mesh>
          {/* Creamy wedge */}
          <mesh position={[0, 0.09, 0]} castShadow>
            <cylinderGeometry args={[0.108, 0.108, 0.08, 3]} />
            <meshStandardMaterial color="#fff0c2" roughness={0.45} />
          </mesh>
          {/* Berry glaze & strawberry */}
          <mesh position={[0, 0.135, 0]}>
            <cylinderGeometry args={[0.105, 0.105, 0.015, 3]} />
            <meshStandardMaterial color="#d94f6d" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.162, 0.01]} castShadow>
            <sphereGeometry args={[0.028, 10, 10]} />
            <meshStandardMaterial color="#c82d4d" roughness={0.4} />
          </mesh>
        </group>
      );

    case 'brownie':
      return (
        <group scale={scale}>
          {/* Plate */}
          <mesh position={[0, 0.018, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.14, 0.025, 16]} />
            <meshStandardMaterial color="#fffcf7" roughness={0.35} />
          </mesh>
          {/* Rich chocolate brownie square */}
          <mesh position={[0, 0.075, 0]} castShadow>
            <boxGeometry args={[0.16, 0.085, 0.16]} />
            <meshStandardMaterial color="#4a2819" roughness={0.75} />
          </mesh>
          {/* Chocolate fudge drizzle */}
          <mesh position={[0, 0.122, 0]}>
            <boxGeometry args={[0.14, 0.012, 0.14]} />
            <meshStandardMaterial color="#2e160c" roughness={0.35} />
          </mesh>
          {/* Dusting nut accent */}
          <mesh position={[0.02, 0.135, 0.01]} castShadow>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshStandardMaterial color="#c9935b" roughness={0.7} />
          </mesh>
        </group>
      );

    default:
      return null;
  }
}

export function PlantProp({ variant = 'lilac', scale = 1, position = [0, 0, 0] }) {
  const flowerColor = variant === 'lilac' ? '#b894d8' : '#f4a9c8';
  const potColor = variant === 'lilac' ? '#f5efe6' : '#d8c3a5';

  return (
    <group position={position} scale={scale}>
      {/* Ceramic pot */}
      <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.19, 0.48, 12]} />
        <meshStandardMaterial color={potColor} roughness={0.6} />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.47, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.03, 12]} />
        <meshStandardMaterial color="#4b3626" roughness={0.9} />
      </mesh>
      {/* Lush green foliage */}
      <mesh position={[0, 0.68, 0]} castShadow>
        <dodecahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial color="#6ea877" roughness={0.75} />
      </mesh>
      <mesh position={[-0.16, 0.62, 0.12]} castShadow>
        <dodecahedronGeometry args={[0.19, 0]} />
        <meshStandardMaterial color="#83be8c" roughness={0.75} />
      </mesh>
      <mesh position={[0.16, 0.65, -0.1]} castShadow>
        <dodecahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color="#5d9666" roughness={0.75} />
      </mesh>
      {/* Accent blossoms */}
      {variant !== 'green' && (
        <>
          <mesh position={[0.08, 0.88, 0.1]} castShadow>
            <sphereGeometry args={[0.085, 8, 8]} />
            <meshStandardMaterial color={flowerColor} roughness={0.6} />
          </mesh>
          <mesh position={[-0.14, 0.8, 0.12]} castShadow>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color={flowerColor} roughness={0.6} />
          </mesh>
          <mesh position={[0.12, 0.78, -0.14]} castShadow>
            <sphereGeometry args={[0.075, 8, 8]} />
            <meshStandardMaterial color={flowerColor} roughness={0.6} />
          </mesh>
        </>
      )}
    </group>
  );
}

export function ChairProp({ position, rotationY = 0, cushionColor = '#b997d6' }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Seat base */}
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.44, 0.06, 0.44]} />
        <meshStandardMaterial color="#c99e6b" roughness={0.65} />
      </mesh>
      {/* Soft cushion */}
      <mesh position={[0, 0.49, 0]} castShadow>
        <boxGeometry args={[0.38, 0.045, 0.38]} />
        <meshStandardMaterial color={cushionColor} roughness={0.8} />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, 0.72, -0.19]} castShadow>
        <boxGeometry args={[0.42, 0.46, 0.055]} />
        <meshStandardMaterial color="#c99e6b" roughness={0.65} />
      </mesh>
      {/* 4 Legs */}
      {[
        [-0.17, -0.17],
        [0.17, -0.17],
        [-0.17, 0.17],
        [0.17, 0.17],
      ].map(([lx, lz], i) => (
        <mesh key={i} position={[lx, 0.22, lz]} castShadow>
          <cylinderGeometry args={[0.028, 0.022, 0.44, 8]} />
          <meshStandardMaterial color="#9e7448" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

export function TableSetProp({ table, isHighlighted, servedItem }) {
  const isGarden = table.area === 'garden';
  const cushionColor = isGarden ? '#8fc1a2' : '#b997d6';

  return (
    <group position={table.position}>
      {/* Interaction highlight ring when barista is holding an item nearby */}
      {isHighlighted && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.85, 1.05, 32]} />
          <meshBasicMaterial color="#ffd166" transparent opacity={0.85} />
        </mesh>
      )}

      {/* Table top */}
      <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.58, 0.56, 0.07, 20]} />
        <meshStandardMaterial color={isGarden ? '#f7f1e3' : '#e0b889'} roughness={0.55} />
      </mesh>

      {/* Center pedestal & base */}
      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 0.74, 12]} />
        <meshStandardMaterial color={isGarden ? '#5d6d64' : '#7b593c'} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.34, 0.06, 16]} />
        <meshStandardMaterial color={isGarden ? '#5d6d64' : '#7b593c'} roughness={0.5} />
      </mesh>

      {/* Tiny decorative flower vase in center of table */}
      <mesh position={[0, 0.86, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.04, 0.13, 10]} />
        <meshStandardMaterial color="#d4bce8" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#8bc494" roughness={0.7} />
      </mesh>

      {/* Briefly show delivered item on the table while customer enjoys it */}
      {servedItem && (
        <group position={[0.22, 0.8, 0.12]}>
          <ItemMesh itemId={servedItem} scale={1.1} />
        </group>
      )}

      {/* Two chairs flanking left and right */}
      <ChairProp position={[-0.85, 0, 0]} rotationY={Math.PI / 2} cushionColor={cushionColor} />
      <ChairProp position={[0.85, 0, 0]} rotationY={-Math.PI / 2} cushionColor={cushionColor} />

      {/* Garden Umbrella */}
      {isGarden && (
        <group position={[0, 0, 0]}>
          {/* Pole */}
          <mesh position={[0, 1.38, 0]} castShadow>
            <cylinderGeometry args={[0.035, 0.035, 2.35, 10]} />
            <meshStandardMaterial color="#d9c6b0" roughness={0.5} />
          </mesh>
          {/* Canopy */}
          <mesh position={[0, 2.48, 0]} castShadow>
            <coneGeometry args={[1.38, 0.56, 8]} />
            <meshStandardMaterial color={table.umbrellaColor || '#b997d6'} roughness={0.75} />
          </mesh>
          {/* Finial tip */}
          <mesh position={[0, 2.79, 0]} castShadow>
            <sphereGeometry args={[0.06, 10, 10]} />
            <meshStandardMaterial color="#f5e6cc" roughness={0.4} />
          </mesh>
        </group>
      )}
    </group>
  );
}

// Counter station props (modularized for future .glb replacement)
export function EspressoMachineProp() {
  return (
    <group>
      <mesh position={[0, 0.24, -0.06]} castShadow>
        <boxGeometry args={[0.56, 0.46, 0.42]} />
        <meshStandardMaterial color="#c9cfd6" metalness={0.55} roughness={0.3} />
      </mesh>
      {/* Top cup warmer accent */}
      <mesh position={[0, 0.49, -0.06]} castShadow>
        <boxGeometry args={[0.52, 0.05, 0.36]} />
        <meshStandardMaterial color="#a87bc7" roughness={0.4} />
      </mesh>
      {/* Group head */}
      <mesh position={[0, 0.28, 0.19]} castShadow>
        <cylinderGeometry args={[0.08, 0.07, 0.1, 12]} />
        <meshStandardMaterial color="#3c3f45" metalness={0.6} roughness={0.35} />
      </mesh>
      <group position={[0, 0.02, 0.2]}>
        <ItemMesh itemId="espresso" scale={0.95} />
      </group>
    </group>
  );
}

export function AmericanoStationProp() {
  return (
    <group>
      {/* Kettle & carafe base */}
      <mesh position={[-0.12, 0.04, -0.04]} castShadow>
        <cylinderGeometry args={[0.17, 0.18, 0.06, 14]} />
        <meshStandardMaterial color="#43474d" roughness={0.4} />
      </mesh>
      <mesh position={[-0.12, 0.22, -0.04]} castShadow>
        <cylinderGeometry args={[0.13, 0.16, 0.3, 14]} />
        <meshStandardMaterial color="#6e5041" roughness={0.35} />
      </mesh>
      <group position={[0.16, 0.02, 0.14]}>
        <ItemMesh itemId="americano" scale={0.95} />
      </group>
    </group>
  );
}

export function LatteStationProp() {
  return (
    <group>
      {/* Steamer machine */}
      <mesh position={[0, 0.22, -0.08]} castShadow>
        <boxGeometry args={[0.44, 0.42, 0.36]} />
        <meshStandardMaterial color="#e8dff5" roughness={0.35} />
      </mesh>
      {/* Milk pitcher */}
      <mesh position={[-0.15, 0.1, 0.16]} castShadow>
        <cylinderGeometry args={[0.07, 0.09, 0.18, 12]} />
        <meshStandardMaterial color="#d8dee4" metalness={0.65} roughness={0.25} />
      </mesh>
      <group position={[0.15, 0.02, 0.16]}>
        <ItemMesh itemId="latte" scale={0.95} />
      </group>
    </group>
  );
}

export function IcedMochaStationProp() {
  return (
    <group>
      {/* Blender base */}
      <mesh position={[-0.12, 0.08, -0.08]} castShadow>
        <cylinderGeometry args={[0.14, 0.16, 0.14, 12]} />
        <meshStandardMaterial color="#7da88d" roughness={0.4} />
      </mesh>
      {/* Ice jar */}
      <mesh position={[-0.12, 0.28, -0.08]} castShadow>
        <cylinderGeometry args={[0.13, 0.1, 0.28, 12]} />
        <meshStandardMaterial color="#d8eef8" transparent opacity={0.75} roughness={0.2} />
      </mesh>
      <group position={[0.16, 0.02, 0.14]}>
        <ItemMesh itemId="iced_mocha" scale={0.95} />
      </group>
    </group>
  );
}

export function DessertCaseProp({ itemId }) {
  return (
    <group>
      {/* Wooden display pedestal */}
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.27, 0.05, 16]} />
        <meshStandardMaterial color="#cfa06e" roughness={0.6} />
      </mesh>
      {/* Item inside */}
      <group position={[0, 0.05, 0]}>
        <ItemMesh itemId={itemId} scale={1.15} />
      </group>
      {/* Clear glass cloche dome */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.22, 0.23, 0.32, 16]} />
        <meshStandardMaterial color="#eef9ff" transparent opacity={0.28} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshStandardMaterial color="#e6c89c" roughness={0.4} />
      </mesh>
    </group>
  );
}

export function TrashBinProp({ isHighlighted }) {
  return (
    <group>
      {isHighlighted && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.42, 0.54, 24]} />
          <meshBasicMaterial color="#ff7b7b" transparent opacity={0.85} />
        </mesh>
      )}
      {/* Bin body */}
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.23, 0.72, 16]} />
        <meshStandardMaterial color="#707980" metalness={0.3} roughness={0.5} />
      </mesh>
      {/* Lid rim */}
      <mesh position={[0, 0.74, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.08, 16]} />
        <meshStandardMaterial color="#555d63" metalness={0.35} roughness={0.45} />
      </mesh>
      {/* Swing top */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[0.26, 0.04, 0.26]} />
        <meshStandardMaterial color="#3c4247" roughness={0.5} />
      </mesh>
    </group>
  );
}
