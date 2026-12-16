import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

// Start ekraninda kamera sahnenin ustunde yavasca salinir, oyun baslayinca eski haline doner.
export default function IntroCamera({ gamePhase }) {
  const camera = useThree((s) => s.camera);
  const saved = useRef(null);
  const clock = useRef(0);

  useFrame((_, rd) => {
    if (gamePhase === 'start') {
      if (!saved.current) {
        saved.current = { pos: camera.position.clone(), quat: camera.quaternion.clone() };
      }
      clock.current += Math.min(rd, 0.05);
      const t = clock.current;
      const a = Math.sin(t * 0.11) * 0.95;
      const r = 27 - Math.sin(t * 0.07) * 4;
      const h = 14 + Math.sin(t * 0.15) * 3;
      camera.position.set(Math.sin(a) * r, h, 5 + Math.cos(a) * r);
      camera.lookAt(Math.sin(t * 0.09) * 4, 0.5, 3);
    } else if (saved.current) {
      camera.position.copy(saved.current.pos);
      camera.quaternion.copy(saved.current.quat);
      saved.current = null;
    }
  });
  return null;
}