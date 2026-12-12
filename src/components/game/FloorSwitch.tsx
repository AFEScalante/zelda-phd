'use client';

import { SWITCH_POS } from '../../lib/grid';
import { useGameStore } from '../../store/useGameStore';

export function FloorSwitch() {
  const switchActive = useGameStore((s) => s.switchActive);
  const [x, , z] = SWITCH_POS;

  return (
    <group position={[x, -0.48, z]}>
      <mesh>
        <boxGeometry args={[0.8, 0.04, 0.8]} />
        <meshStandardMaterial color="#2a2f4a" />
      </mesh>
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[0.6, 0.04, 0.6]} />
        <meshStandardMaterial
          color={switchActive ? '#ffd23f' : '#2f6fed'}
          emissive={switchActive ? '#ffb300' : '#1b3f9c'}
          emissiveIntensity={switchActive ? 1.2 : 0.5}
        />
      </mesh>
    </group>
  );
}
