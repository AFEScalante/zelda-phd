'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import type { Group } from 'three';
import { playPuzzleSolved } from '../../lib/audio';
import { tryMove, type Direction } from '../../lib/grid';
import { useGameStore } from '../../store/useGameStore';

const KEY_TO_DIR: Record<string, Direction> = {
  ArrowUp: 'up',
  w: 'up',
  ArrowDown: 'down',
  s: 'down',
  ArrowLeft: 'left',
  a: 'left',
  ArrowRight: 'right',
  d: 'right',
};

// Interpolación visual corta hacia el tile destino.
const SMOOTHING = 18;

export function Player() {
  const ref = useRef<Group>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const dir = KEY_TO_DIR[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (!dir) return;
      e.preventDefault();

      const { gameState, playerPos, blockPos, setPlayerPos, moveBlock } = useGameStore.getState();
      if (gameState === 'CHEST_OPENED') return;

      const result = tryMove(playerPos, blockPos, dir);
      if (!result.moved) return;
      setPlayerPos(result.playerPos);
      if (result.pushed) {
        const wasUnlocked = useGameStore.getState().chestUnlocked;
        moveBlock(result.blockPos);
        if (!wasUnlocked && useGameStore.getState().chestUnlocked) playPuzzleSolved();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useFrame((_, delta) => {
    const group = ref.current;
    if (!group) return;
    const [x, , z] = useGameStore.getState().playerPos;
    const t = 1 - Math.exp(-SMOOTHING * delta);
    group.position.x += (x - group.position.x) * t;
    group.position.z += (z - group.position.z) * t;
  });

  const [x, , z] = useGameStore.getState().playerPos;

  return (
    <group ref={ref} position={[x, 0, z]}>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[0.5, 0.6, 0.4]} />
        <meshStandardMaterial color="#2f9e44" />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial color="#f1c9a0" />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[0.44, 0.15, 0.44]} />
        <meshStandardMaterial color="#2f9e44" />
      </mesh>
    </group>
  );
}
