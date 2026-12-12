'use client';

import { LEVELS } from '../../lib/grid';
import { useGameStore } from '../../store/useGameStore';

export function FloorSwitch() {
  const level = useGameStore((s) => s.level);
  const switches = LEVELS[level - 1].switches;
  const switchActive = useGameStore((s) => s.switchActive);

  return (
    <>
      {switches.map(([x, , z], index) => (
        <group key={`${x}-${z}`} position={[x, -0.48, z]}>
          <mesh>
            <boxGeometry args={[0.8, 0.04, 0.8]} />
            <meshStandardMaterial color="#2a2f4a" />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.6, 0.04, 0.6]} />
            <meshStandardMaterial
              color={switchActive[index] ? '#ffd23f' : '#2f6fed'}
              emissive={switchActive[index] ? '#ffb300' : '#1b3f9c'}
              emissiveIntensity={switchActive[index] ? 1.2 : 0.5}
            />
          </mesh>
        </group>
      ))}
    </>
  );
}
