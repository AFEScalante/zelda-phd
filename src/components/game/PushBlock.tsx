'use client';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { useGameStore } from '../../store/useGameStore';

const SMOOTHING = 18;

export function PushBlock() {
  const blockPositions = useGameStore((s) => s.blockPositions);

  return (
    <>
      {blockPositions.map((_, index) => <Block key={index} index={index} />)}
    </>
  );
}

function Block({ index }: { index: number }) {
  const ref = useRef<Group>(null);
  const [x, , z] = useGameStore((s) => s.blockPositions[index]);

  useFrame((_, delta) => {
    const group = ref.current;
    if (!group) return;
    const [bx, , bz] = useGameStore.getState().blockPositions[index];
    if (bx === undefined || bz === undefined) return;
    const t = 1 - Math.exp(-SMOOTHING * delta);
    group.position.x += (bx - group.position.x) * t;
    group.position.z += (bz - group.position.z) * t;
  });

  return (
    <group ref={ref} position={[x, 0, z]}>
      <mesh>
        <boxGeometry args={[0.9, 0.9, 0.9]} />
        <meshStandardMaterial color="#9a9fb5" />
      </mesh>
      <mesh position={[0, 0.451, 0]}>
        <boxGeometry args={[0.6, 0.02, 0.6]} />
        <meshStandardMaterial color="#7d8299" />
      </mesh>
    </group>
  );
}
