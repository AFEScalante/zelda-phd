'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import type { Group } from 'three';
import { CHEST_POS, isAdjacentToChest } from '../../lib/grid';
import { playKeyFound } from '../../lib/audio';
import { useGameStore } from '../../store/useGameStore';

const LID_OPEN_ANGLE = -Math.PI / 2.2;

export function Chest() {
  const lidRef = useRef<Group>(null);
  const gameState = useGameStore((s) => s.gameState);
  const chestVisible = gameState !== 'PLAYING';
  const hasKey = useGameStore((s) => s.hasKey);
  const [x, , z] = CHEST_POS;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== ' ' && e.key.toLowerCase() !== 'e') return;
      e.preventDefault();
      if (e.repeat) return;
      const { gameState, playerPos, openChest } = useGameStore.getState();
      if (gameState !== 'PUZZLE_SOLVED' || !isAdjacentToChest(playerPos)) return;
      openChest();
      playKeyFound();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useFrame((_, delta) => {
    const lid = lidRef.current;
    if (!lid) return;
    const state = useGameStore.getState().gameState;
    const target = state === 'CHEST_OPENED' || state === 'DOOR_OPENED' ? LID_OPEN_ANGLE : 0;
    lid.rotation.x += (target - lid.rotation.x) * (1 - Math.exp(-8 * delta));
  });

  const body = '#c98a1b';
  const trim = '#ffd23f';
  const glow = '#ffb300';

  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[0.95, 0.4, 0.95]} />
        <meshStandardMaterial color="#4a4e69" />
      </mesh>
      <group visible={chestVisible} position={[0, 0, 0]}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[0.7, 0.3, 0.5]} />
          <meshStandardMaterial color={body} emissive={glow} emissiveIntensity={0.35} />
        </mesh>
        <mesh position={[0, 0.1, 0.255]}>
          <boxGeometry args={[0.1, 0.12, 0.02]} />
          <meshStandardMaterial color={trim} />
        </mesh>
        {/* La tapa gira sobre la bisagra trasera (z = -0.25). */}
        <group ref={lidRef} position={[0, 0.25, -0.25]}>
          <mesh position={[0, 0.07, 0.25]}>
            <boxGeometry args={[0.72, 0.14, 0.52]} />
            <meshStandardMaterial color={body} emissive={glow} emissiveIntensity={0.35} />
          </mesh>
          <mesh position={[0, 0.07, 0.25]}>
            <boxGeometry args={[0.74, 0.04, 0.54]} />
            <meshStandardMaterial color={trim} />
          </mesh>
        </group>
      </group>
      {hasKey && (
        <group position={[0, 0.9, 0]}>
          <mesh>
            <torusGeometry args={[0.12, 0.04, 4, 8]} />
            <meshStandardMaterial color={trim} emissive={glow} emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0, -0.22, 0]}>
            <boxGeometry args={[0.06, 0.28, 0.06]} />
            <meshStandardMaterial color={trim} />
          </mesh>
          <mesh position={[0.06, -0.3, 0]}>
            <boxGeometry args={[0.15, 0.06, 0.06]} />
            <meshStandardMaterial color={trim} />
          </mesh>
        </group>
      )}
      {chestVisible && <pointLight position={[0, 0.6, 0.4]} color="#ffd23f" intensity={2} distance={3} />}
    </group>
  );
}
