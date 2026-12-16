import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei/web/Html';
import * as THREE from 'three';
import {
  COLLIDERS,
  GAME_CONSTANTS,
  MENU_ITEMS,
  WORLD_BOUNDS,
} from '../config/cafeConfig';
import { resolveMovement } from '../utils/collision';
import { ItemMesh } from './models/CafeProps';

/**
 * Stylized 3D Barista player controller + smooth elevated isometric camera follow.
 * Replace inner character meshes with a rigged .glb avatar later if desired.
 */
export default function Barista({
  isPlaying,
  heldItem,
  prepState,
  baristaPosRef,
  onInteract,
  onPositionSample,
}) {
  const groupRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  const keysRef = useRef({});
  const walkCycleRef = useRef(0);
  const facingRef = useRef(0);
  const { camera } = useThree();

  const camTargetRef = useRef(new THREE.Vector3(0, 0.7, -2.5));
  const camPosGoalRef = useRef(new THREE.Vector3(0, 11.4, 8.8));

  // Reset position when a new shift begins
  useEffect(() => {
    if (isPlaying && groupRef.current) {
      baristaPosRef.current = { x: 0, z: -2.4 };
      groupRef.current.position.set(0, 0, -2.4);
      facingRef.current = 0;
      groupRef.current.rotation.y = 0;
    }
  }, [isPlaying, baristaPosRef]);

  // Keyboard listeners for WASD / Arrow movement and E / Space interaction
  useEffect(() => {
    const handleKeyDown = (e) => {
      const code = e.code;
      if (
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight' ||
        code === 'Space'
      ) {
        e.preventDefault();
      }
      keysRef.current[code] = true;

      if ((code === 'KeyE' || code === 'Space') && !e.repeat && isPlaying) {
        onInteract();
      }
    };

    const handleKeyUp = (e) => {
      keysRef.current[e.code] = false;
    };

    const handleBlur = () => {
      keysRef.current = {};
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [isPlaying, onInteract]);

  useFrame((_, rawDelta) => {
    if (!groupRef.current) return;
    const delta = Math.min(rawDelta, 0.05);

    const pos = baristaPosRef.current;
    let moveX = 0;
    let moveZ = 0;

    // Allow movement when playing and not actively mid-preparation
    if (isPlaying && !prepState) {
      const k = keysRef.current;
      if (k.KeyW || k.ArrowUp) moveZ -= 1;
      if (k.KeyS || k.ArrowDown) moveZ += 1;
      if (k.KeyA || k.ArrowLeft) moveX -= 1;
      if (k.KeyD || k.ArrowRight) moveX += 1;
    }

    const isMoving = moveX !== 0 || moveZ !== 0;

    if (isMoving) {
      const len = Math.hypot(moveX, moveZ);
      const nx = moveX / len;
      const nz = moveZ / len;

      const targetX = pos.x + nx * GAME_CONSTANTS.BARISTA_SPEED * delta;
      const targetZ = pos.z + nz * GAME_CONSTANTS.BARISTA_SPEED * delta;

      const resolved = resolveMovement(
        pos.x,
        pos.z,
        targetX,
        targetZ,
        GAME_CONSTANTS.BARISTA_RADIUS,
        COLLIDERS,
        WORLD_BOUNDS
      );

      pos.x = resolved.x;
      pos.z = resolved.z;

      // Smoothly rotate barista toward movement direction
      const targetAngle = Math.atan2(nx, nz);
      let diff = targetAngle - facingRef.current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      facingRef.current += diff * Math.min(1, delta * 14);

      walkCycleRef.current += delta * 12;
    } else {
      walkCycleRef.current = 0;
    }

    // Apply position & facing
    groupRef.current.position.set(pos.x, 0, pos.z);
    groupRef.current.rotation.y = facingRef.current;

    // Subtle limb swing animation
    const swing = isMoving ? Math.sin(walkCycleRef.current) * 0.55 : 0;
    if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
    if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;

    if (heldItem) {
      // Arms raised forward to carry drink or pastry
      if (leftArmRef.current) leftArmRef.current.rotation.x = -0.9;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -0.9;
    } else {
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.7;
      if (rightArmRef.current) rightArmRef.current.rotation.x = swing * 0.7;
    }

    // Smooth elevated isometric-style camera follow
    camPosGoalRef.current.set(pos.x * 0.85, 11.4, pos.z + 10.6);
    camTargetRef.current.set(pos.x * 0.9, 0.7, pos.z - 0.5);
    camera.position.lerp(camPosGoalRef.current, Math.min(1, delta * 5.2));
    camera.lookAt(camTargetRef.current);

    if (isPlaying) {
      onPositionSample(pos.x, pos.z);
    }
  });

  const prepProgress = prepState
    ? Math.min(1, prepState.elapsed / GAME_CONSTANTS.PREP_DURATION_SECONDS)
    : 0;
  const prepLabel = prepState ? MENU_ITEMS[prepState.itemId]?.label : '';

  return (
    <group ref={groupRef} position={[0, 0, -2.4]}>
      {/* Ground selection shadow ring */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.35, 20]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.14} />
      </mesh>

      {/* Legs */}
      <group ref={leftLegRef} position={[-0.12, 0.42, 0]}>
        <mesh position={[0, -0.21, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.24, 6, 10]} />
          <meshStandardMaterial color="#3c414d" roughness={0.8} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.12, 0.42, 0]}>
        <mesh position={[0, -0.21, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.24, 6, 10]} />
          <meshStandardMaterial color="#3c414d" roughness={0.8} />
        </mesh>
      </group>

      {/* Torso + Lilac Cafe Apron */}
      <mesh position={[0, 0.74, 0]} castShadow>
        <capsuleGeometry args={[0.21, 0.34, 8, 12]} />
        <meshStandardMaterial color="#fff7ec" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.68, 0.13]} castShadow>
        <boxGeometry args={[0.34, 0.48, 0.18]} />
        <meshStandardMaterial color="#a67dc9" roughness={0.75} />
      </mesh>

      {/* Arms */}
      <group ref={leftArmRef} position={[-0.27, 0.88, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.24, 6, 10]} />
          <meshStandardMaterial color="#f6d5b8" roughness={0.65} />
        </mesh>
      </group>
      <group ref={rightArmRef} position={[0.27, 0.88, 0]}>
        <mesh position={[0, -0.18, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.24, 6, 10]} />
          <meshStandardMaterial color="#f6d5b8" roughness={0.65} />
        </mesh>
      </group>

      {/* Head & Barista Cap */}
      <mesh position={[0, 1.24, 0]} castShadow>
        <sphereGeometry args={[0.22, 16, 14]} />
        <meshStandardMaterial color="#f6d5b8" roughness={0.6} />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.075, 1.25, 0.195]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#2a2427" />
      </mesh>
      <mesh position={[0.075, 1.25, 0.195]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#2a2427" />
      </mesh>
      {/* Warm brown hair & lilac visor cap */}
      <mesh position={[0, 1.37, -0.02]} castShadow>
        <sphereGeometry args={[0.225, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
        <meshStandardMaterial color="#7d59a8" roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.35, 0.19]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.28, 0.04, 0.16]} />
        <meshStandardMaterial color="#7d59a8" roughness={0.65} />
      </mesh>

      {/* Item visibly carried in barista's hands */}
      {heldItem && (
        <group position={[0, 0.78, 0.44]}>
          <ItemMesh itemId={heldItem} scale={1.15} />
        </group>
      )}

      {/* Preparation Timer Progress Bubble */}
      {prepState && (
        <Html position={[0, 2.0, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div className="prep-bubble">
            <div className="prep-bubble__text">Preparing {prepLabel}...</div>
            <div className="prep-bubble__track">
              <div
                className="prep-bubble__fill"
                style={{ width: `${Math.round(prepProgress * 100)}%` }}
              />
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
