'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import type { Group } from 'three';
import { playDoorOpen, playVictory } from '../../lib/audio';
import { DOOR_POS, isAdjacentToDoor, LEVEL_COUNT } from '../../lib/grid';
import { useGameStore } from '../../store/useGameStore';

export function Door() {
  const panel = useRef<Group>(null);
  const hasKey = useGameStore((s) => s.hasKey);
  const [x, , z] = DOOR_POS;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== ' ' && e.key.toLowerCase() !== 'e') return;
      e.preventDefault();
      if (e.repeat) return;
      const state = useGameStore.getState();
      if (state.gameState !== 'CHEST_OPENED' || !state.hasKey || !isAdjacentToDoor(state.playerPos)) return;
      const currentLevel = state.level;
      state.openDoor();
      if (currentLevel < LEVEL_COUNT) playDoorOpen();
      else playVictory();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useFrame((_, delta) => {
    if (!panel.current) return;
    const state = useGameStore.getState();
    const target = state.gameState === 'DOOR_OPENED' ? -Math.PI / 2 : 0;
    panel.current.rotation.y += (target - panel.current.rotation.y) * (1 - Math.exp(-8 * delta));
    if (state.gameState === 'DOOR_OPENED' && state.level < LEVEL_COUNT && panel.current.rotation.y < -1.35) {
      state.advanceLevel();
    }
  });

  return (
    <group position={[x, -0.5, z + 0.45]}>
      <mesh position={[0, 1.55, 0]}>
        <boxGeometry args={[1.05, 0.2, 0.3]} />
        <meshStandardMaterial color="#8a8fa8" />
      </mesh>
      <group ref={panel} position={[-0.45, 0, 0]}>
        <mesh position={[0.45, 0.75, 0]}>
          <boxGeometry args={[0.9, 1.5, 0.15]} />
          <meshStandardMaterial color="#6b4423" />
        </mesh>
        <mesh position={[0.7, 0.7, 0.1]}>
          <boxGeometry args={[0.16, 0.24, 0.06]} />
          <meshStandardMaterial color={hasKey ? '#ffd23f' : '#8a8fa8'} />
        </mesh>
        <mesh position={[0.7, 0.7, 0.14]}>
          <boxGeometry args={[0.04, 0.1, 0.02]} />
          <meshStandardMaterial color="#05050f" />
        </mesh>
      </group>
    </group>
  );
}
