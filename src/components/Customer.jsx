import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei/web/Html';
import { GAME_CONSTANTS, MENU_ITEMS, TABLES } from '../config/cafeConfig';

/**
 * Stylized 3D Customer component.
 * Handles waypoint walking into the cafe/garden, sitting down, displaying the order bubble
 * with a live patience bar, and walking back out when served or timed out.
 */
export default function Customer({ customer, isServeHighlighted, onStateAdvance }) {
  const groupRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const walkCycleRef = useRef(0);

  const table = TABLES.find((t) => t.id === customer.tableId);
  const item = MENU_ITEMS[customer.orderItemId];

  useFrame((_, rawDelta) => {
    if (!groupRef.current || !table) return;
    const delta = Math.min(rawDelta, 0.05);

    if (customer.status === 'walking_in' || customer.status === 'leaving') {
      const waypoints =
        customer.status === 'walking_in'
          ? table.entryWaypoints
          : [...table.entryWaypoints].reverse();

      const targetWp = waypoints[customer.waypointIndex];
      if (!targetWp) return;

      const cur = customer.position;
      const dx = targetWp[0] - cur[0];
      const dz = targetWp[1] - cur[1];
      const dist = Math.hypot(dx, dz);

      if (dist < 0.09) {
        cur[0] = targetWp[0];
        cur[1] = targetWp[1];
        onStateAdvance(customer.id, 'waypoint_reached');
      } else {
        const step = Math.min(dist, GAME_CONSTANTS.CUSTOMER_SPEED * delta);
        cur[0] += (dx / dist) * step;
        cur[1] += (dz / dist) * step;
        groupRef.current.rotation.y = Math.atan2(dx, dz);
      }

      groupRef.current.position.set(cur[0], 0, cur[1]);
      walkCycleRef.current += delta * 10;
      const swing = Math.sin(walkCycleRef.current) * 0.48;
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
    } else if (customer.status === 'seated') {
      // Seated neatly on the chair facing the table
      groupRef.current.position.set(table.seatPos[0], -0.18, table.seatPos[2]);
      groupRef.current.rotation.y = table.seatRotationY;
      if (leftLegRef.current) leftLegRef.current.rotation.x = -1.25;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -1.25;
    }
  });

  const patienceRatio = Math.max(0, Math.min(1, customer.patienceLeft / customer.maxPatience));
  let barColor = '#56c271';
  if (patienceRatio < 0.32) {
    barColor = '#e95f5c';
  } else if (patienceRatio < 0.62) {
    barColor = '#f2b144';
  }

  return (
    <group
      ref={groupRef}
      position={[customer.position[0], customer.status === 'seated' ? -0.18 : 0, customer.position[1]]}
    >
      {/* Legs */}
      <group ref={leftLegRef} position={[-0.1, 0.42, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.22, 6, 10]} />
          <meshStandardMaterial color={customer.pantsColor} roughness={0.8} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.1, 0.42, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.22, 6, 10]} />
          <meshStandardMaterial color={customer.pantsColor} roughness={0.8} />
        </mesh>
      </group>

      {/* Torso */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <capsuleGeometry args={[0.19, 0.32, 8, 12]} />
        <meshStandardMaterial color={customer.shirtColor} roughness={0.75} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.25, 0.72, 0.05]} rotation={[-0.25, 0, 0.1]} castShadow>
        <capsuleGeometry args={[0.055, 0.24, 6, 10]} />
        <meshStandardMaterial color={customer.shirtColor} roughness={0.75} />
      </mesh>
      <mesh position={[0.25, 0.72, 0.05]} rotation={[-0.25, 0, -0.1]} castShadow>
        <capsuleGeometry args={[0.055, 0.24, 6, 10]} />
        <meshStandardMaterial color={customer.shirtColor} roughness={0.75} />
      </mesh>

      {/* Head & Hair */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <sphereGeometry args={[0.2, 14, 12]} />
        <meshStandardMaterial color={customer.skinColor} roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.28, -0.03]} castShadow>
        <sphereGeometry args={[0.21, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
        <meshStandardMaterial color={customer.hairColor} roughness={0.7} />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.07, 1.21, 0.175]}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshStandardMaterial color="#2a2427" />
      </mesh>
      <mesh position={[0.07, 1.21, 0.175]}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshStandardMaterial color="#2a2427" />
      </mesh>

      {/* Floating Order Bubble & Patience Bar while seated */}
      {customer.status === 'seated' && item && (
        <Html position={[0, 2.05, 0]} center zIndexRange={[15, 0]} style={{ pointerEvents: 'none' }}>
          <div className={`order-bubble ${isServeHighlighted ? 'order-bubble--ready' : ''}`}>
            <div className="order-bubble__row">
              <span
                className="order-bubble__dot"
                style={{ backgroundColor: item.badgeBg }}
              />
              <span className="order-bubble__label">{item.label}</span>
            </div>
            {patienceRatio < 0.25 && <div className="react-angry">💢</div>}
            <div className="order-bubble__patience-track">
              <div
                className="order-bubble__patience-fill"
                style={{
                  width: `${Math.round(patienceRatio * 100)}%`,
                  backgroundColor: barColor,
                }}
              />
            </div>
            {isServeHighlighted && (
              <div className="order-bubble__serve">Serve [E / Space]</div>
            )}
          </div>
        </Html>
      )}

      {customer.status === 'leaving' && customer.outcome === 'happy' && (
        <Html position={[0, 2.35, 0]} center zIndexRange={[14, 0]} style={{ pointerEvents: 'none' }}>
          <div className="react-hearts">
            <span style={{ animationDelay: '0s' }}>❤️</span>
            <span style={{ animationDelay: '0.25s' }}>💖</span>
            <span style={{ animationDelay: '0.5s' }}>❤️</span>
          </div>
          {customer.reward && customer.reward.mult >= 3 && <div className="react-clap">👏✨</div>}
        </Html>
      )}
      {customer.status === 'leaving' && customer.outcome === 'upset' && (
        <Html position={[0, 2.35, 0]} center zIndexRange={[14, 0]} style={{ pointerEvents: 'none' }}>
          <div className="react-storm">😡💢</div>
        </Html>
      )}
      {/* Brief Floating Feedback when leaving */}
      {customer.status === 'leaving' && customer.outcome && (
        <Html position={[0, 1.85, 0]} center zIndexRange={[15, 0]} style={{ pointerEvents: 'none' }}>
          <div
            className={`outcome-tag ${
              customer.outcome === 'happy' ? 'outcome-tag--happy' : 'outcome-tag--upset'
            }`}
          >
            {customer.outcome === 'happy'
              ? customer.reward
                ? `+${customer.reward.points} Lovely!${customer.reward.tip ? ` +$${customer.reward.tip} tip` : ''}${customer.reward.mult > 1 ? ` x${customer.reward.mult}` : ''}`
                : '+100 Lovely!'
              : '-50 Oh no!'}
          </div>
        </Html>
      )}
    </group>
  );
}
