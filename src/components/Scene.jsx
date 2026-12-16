import BuildingExtras from './models/BuildingExtras';
import GardenExtras from './models/GardenExtras';
import AmbientLife from './models/AmbientLife';
import BeanBloomSign from './models/BeanBloomSign';
import WorldScenery from './models/WorldScenery';
import DayNight from './models/DayNight';
import FunProps from './models/FunProps';
import ParkArea from './models/ParkArea';
import React from 'react';
import { TABLES } from '../config/cafeConfig';
import { PlantProp, TableSetProp } from './models/CafeProps';
import { StudyDeskProp, BookshelfProp, FlowerBedProp, MiniPoolProp, PlaygroundProp, ParkingLotProp, NeighborCafesProp, EveningLightingProp, StudyDomeProp, CafeLatticeFrameProp } from './models/ZoneProps';

// Helper for windowed wall sections (keeps walls airy and bright)
function WindowedWall({ position, rotationY = 0, width = 5.0, height = 3.6 }) {
  const frameColor = '#d8b48a';
  const wallColor = '#fbf2e3';
  const trimColor = '#c4986c';

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Lower wainscot wall */}
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, 1.1, 0.28]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} />
      </mesh>
      {/* Baseboard trim */}
      <mesh position={[0, 0.09, 0]} receiveShadow>
        <boxGeometry args={[width + 0.02, 0.18, 0.31]} />
        <meshStandardMaterial color={trimColor} roughness={0.7} />
      </mesh>
      {/* Upper header */}
      <mesh position={[0, height - 0.35, 0]} castShadow>
        <boxGeometry args={[width, 0.7, 0.28]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} />
      </mesh>
      {/* Left & Right pillars */}
      <mesh position={[-width / 2 + 0.3, height / 2, 0]} castShadow>
        <boxGeometry args={[0.6, height, 0.28]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} />
      </mesh>
      <mesh position={[width / 2 - 0.3, height / 2, 0]} castShadow>
        <boxGeometry args={[0.6, height, 0.28]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} />
      </mesh>
      {/* Window wooden frame */}
      <mesh position={[0, 1.12, 0]}>
        <boxGeometry args={[width - 1.1, 0.08, 0.34]} />
        <meshStandardMaterial color={frameColor} roughness={0.6} />
      </mesh>
      <mesh position={[0, height - 0.72, 0]}>
        <boxGeometry args={[width - 1.1, 0.08, 0.34]} />
        <meshStandardMaterial color={frameColor} roughness={0.6} />
      </mesh>
      {/* Center mullion */}
      <mesh position={[0, 2.0, 0]}>
        <boxGeometry args={[0.07, 1.75, 0.2]} />
        <meshStandardMaterial color={frameColor} roughness={0.6} />
      </mesh>
      {/* Glass pane */}
      <mesh position={[0, 2.0, 0]}>
        <boxGeometry args={[width - 1.2, 1.75, 0.05]} />
        <meshStandardMaterial color="#d8f0ff" transparent opacity={0.28} roughness={0.1} />
      </mesh>
    </group>
  );
}

// Low wooden garden fence segment with posts and rails
function GardenFenceSegment({ start, end }) {
  const dx = end[0] - start[0];
  const dz = end[1] - start[1];
  const length = Math.sqrt(dx * dx + dz * dz);
  const midX = (start[0] + end[0]) / 2;
  const midZ = (start[1] + end[1]) / 2;
  const angle = Math.atan2(dx, dz);
  const postCount = Math.max(2, Math.floor(length / 1.4) + 1);

  return (
    <group position={[midX, 0, midZ]} rotation={[0, angle, 0]}>
      {/* Horizontal rails */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.08, 0.09, length]} />
        <meshStandardMaterial color="#d9b384" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.68, 0]} castShadow>
        <boxGeometry args={[0.08, 0.09, length]} />
        <meshStandardMaterial color="#d9b384" roughness={0.75} />
      </mesh>
      {/* Vertical posts */}
      {Array.from({ length: postCount }).map((_, idx) => {
        const t = postCount === 1 ? 0.5 : idx / (postCount - 1);
        const pz = (t - 0.5) * length;
        return (
          <mesh key={idx} position={[0, 0.44, pz]} castShadow receiveShadow>
            <boxGeometry args={[0.14, 0.88, 0.14]} />
            <meshStandardMaterial color="#c99c68" roughness={0.75} />
          </mesh>
        );
      })}
    </group>
  );
}

export default function Scene({ highlightedTableId, servedTableItems }) {
  return (
    <group>
      {/* Bright, sunny, warm cafe lighting */}
      <DayNight />

      <WorldScenery />
      <FunProps />
      <BuildingExtras />
      <GardenExtras />
      <AmbientLife />
      <BeanBloomSign />
      {/* Cozy interior fill light over counter and tables */}
      <pointLight position={[0, 3.6, -2.2]} intensity={0.8} distance={16} color="#ffe7c2" />

      {/* ==================== OUTDOOR SURROUNDINGS & GARDEN ==================== */}
      {/* Wide sunny grass ground */}
      <mesh position={[0, -0.04, 3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[64, 64]} />
        <meshStandardMaterial color="#46cf57" roughness={0.95} />
      </mesh>

      {/* Cozy garden lawn patch */}
      <mesh position={[0, -0.015, 7.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[36, 9.2]} />
        <meshStandardMaterial color="#38c24b" roughness={0.9} />
      </mesh>

      {/* Stone garden walkway leading to front door */}
      <mesh position={[0, 0.004, 7.6]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.9, 9.4]} />
        <meshStandardMaterial color="#efe3cf" roughness={0.85} />
      </mesh>
      {/* Stepping stone accents */}
      {[4.2, 5.7, 7.2, 8.7, 10.2, 11.7].map((sz, i) => (
        <mesh key={i} position={[0, 0.012, sz]} receiveShadow>
          <boxGeometry args={[2.2, 0.02, 0.85]} />
          <meshStandardMaterial color="#e0cfb6" roughness={0.85} />
        </mesh>
      ))}

      {/* Low wooden garden fencing */}
      <GardenFenceSegment start={[-17.5, 12]} end={[-1.65, 12]} />
      <GardenFenceSegment start={[1.65, 12]} end={[17.5, 12]} />

      {/* Potted flowers & lilac shrubs in garden */}
      <PlantProp variant="lilac" scale={1.05} position={[-2.1, 0, 3.65]} />
      <PlantProp variant="pink" scale={1.05} position={[2.1, 0, 3.65]} />
      <PlantProp variant="lilac" scale={1.15} position={[-8.2, 0, 3.8]} />
      <PlantProp variant="green" scale={1.1} position={[8.2, 0, 3.8]} />
      <PlantProp variant="pink" scale={1.05} position={[-8.2, 0, 11.3]} />
      <PlantProp variant="lilac" scale={1.05} position={[8.2, 0, 11.3]} />
      <PlantProp variant="lilac" scale={0.95} position={[-2.1, 0, 11.5]} />
      <PlantProp variant="pink" scale={0.95} position={[2.1, 0, 11.5]} />

      {/* ==================== INDOOR CAFE STRUCTURE ==================== */}
      {/* Light wood indoor floor */}
      <mesh position={[0, 0, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 10]} />
        <meshStandardMaterial color="#ecd1aa" roughness={0.7} />
      </mesh>
      {/* Subtle wood plank accent strips */}
      {[-5.6, -3.2, -0.8, 1.6].map((pz, idx) => (
        <mesh key={idx} position={[0, 0.002, pz]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[15.8, 0.06]} />
          <meshStandardMaterial color="#dcb98a" roughness={0.75} />
        </mesh>
      ))}

      {/* Back wall (warm cream) */}
      <mesh position={[0, 1.85, -7]} castShadow receiveShadow>
        <boxGeometry args={[16.3, 3.7, 0.3]} />
        <meshStandardMaterial color="#fbf2e3" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.1, -6.84]} receiveShadow>
        <boxGeometry args={[16.1, 0.2, 0.05]} />
        <meshStandardMaterial color="#c4986c" roughness={0.7} />
      </mesh>

      {/* Back wall decorative shelving & menu board */}
      <group position={[0, 2.25, -6.78]}>
        <mesh castShadow>
          <boxGeometry args={[5.4, 1.35, 0.08]} />
          <meshStandardMaterial color="#4e3d42" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <boxGeometry args={[5.15, 1.12, 0.02]} />
          <meshStandardMaterial color="#675563" roughness={0.8} />
        </mesh>
        {/* Pastel lilac & cream floating shelves flanking the menu board */}
        <mesh position={[-4.5, 0.1, 0.14]} castShadow>
          <boxGeometry args={[2.2, 0.08, 0.32]} />
          <meshStandardMaterial color="#d4b5e3" roughness={0.5} />
        </mesh>
        <mesh position={[4.5, 0.1, 0.14]} castShadow>
          <boxGeometry args={[2.2, 0.08, 0.32]} />
          <meshStandardMaterial color="#a6d1b0" roughness={0.5} />
        </mesh>
      </group>

      {/* Left & Right windowed walls */}
      <WindowedWall position={[-8, 0, -2]} rotationY={Math.PI / 2} width={10.2} height={3.7} />
      <WindowedWall position={[8, 0, -2]} rotationY={-Math.PI / 2} width={10.2} height={3.7} />

      {/* Front walls flanking the central doorway */}
      <WindowedWall position={[-4.85, 0, 3]} width={6.5} height={3.7} />
      <WindowedWall position={[4.85, 0, 3]} width={6.5} height={3.7} />

      {/* Doorway frame & cozy lilac striped awning */}
      <group position={[0, 0, 3]}>
        {/* Header lintel */}
        <mesh position={[0, 3.2, 0]} castShadow>
          <boxGeometry args={[3.5, 1.0, 0.3]} />
          <meshStandardMaterial color="#fbf2e3" roughness={0.85} />
        </mesh>
        {/* Left & right door jambs */}
        <mesh position={[-1.65, 1.4, 0]} castShadow>
          <boxGeometry args={[0.16, 2.8, 0.34]} />
          <meshStandardMaterial color="#b98a5b" roughness={0.65} />
        </mesh>
        <mesh position={[1.65, 1.4, 0]} castShadow>
          <boxGeometry args={[0.16, 2.8, 0.34]} />
          <meshStandardMaterial color="#b98a5b" roughness={0.65} />
        </mesh>
        {/* Welcome mat */}
        <mesh position={[0, 0.014, 0.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[2.2, 1.0]} />
          <meshStandardMaterial color="#b997d6" roughness={0.95} />
        </mesh>
        {/* Cozy outdoor awning above doorway */}
        <mesh position={[0, 2.9, 0.55]} rotation={[0.28, 0, 0]} castShadow>
          <boxGeometry args={[3.9, 0.12, 1.1]} />
          <meshStandardMaterial color="#b58fd4" roughness={0.7} />
        </mesh>
      </group>
      <StudyDeskProp table={{ id: 'study-1', pos: [6.6, 0, -1.4], seatPos: [5.75, 0, -1.4], rotationY: Math.PI / 2 }} isHighlighted={highlightedTableId === 'study-1'} servedItem={servedTableItems['study-1'] || null} />
      <StudyDeskProp table={{ id: 'study-2', pos: [6.6, 0, 1.1], seatPos: [5.75, 0, 1.1], rotationY: Math.PI / 2 }} isHighlighted={highlightedTableId === 'study-2'} servedItem={servedTableItems['study-2'] || null} />
      <BookshelfProp position={[8.95, 0, 0]} rotationY={-Math.PI / 2} />
      <FlowerBedProp position={[-6.0, 0, 3.72]} width={3.6} />
      <FlowerBedProp position={[6.0, 0, 3.72]} width={3.6} />
      <FlowerBedProp position={[-6.0, 0, 11.35]} width={3.6} />
      <FlowerBedProp position={[6.0, 0, 11.35]} width={3.6} />
      <FlowerBedProp position={[-13.0, 0, 11.35]} width={3.6} />
      <FlowerBedProp position={[13.0, 0, 11.35]} width={3.6} />
      <MiniPoolProp position={[-13.0, 0, 7.3]} />
      <StudyDomeProp />
      <CafeLatticeFrameProp />
      <NeighborCafesProp />
      <EveningLightingProp />
      <PlaygroundProp position={[13.0, 0, 7.5]} />
      <ParkArea />
      <ParkingLotProp />
      {/* Indoor decorative lilac & green plants */}
      <PlantProp variant="lilac" scale={1.1} position={[-7.1, 0, -6.0]} />
      <PlantProp variant="green" scale={1.15} position={[7.1, 0, -6.0]} />
      <PlantProp variant="green" scale={0.95} position={[-7.15, 0, 2.2]} />
      <PlantProp variant="lilac" scale={0.95} position={[7.15, 0, 2.2]} />

      {/* ==================== ALL 7 TABLES (4 INDOOR + 3 GARDEN) ==================== */}
      {TABLES.map((table) => (
        <TableSetProp
          key={table.id}
          table={table}
          isHighlighted={highlightedTableId === table.id}
          servedItem={servedTableItems[table.id] || null}
        />
      ))}
    </group>
  );
}
