'use client';

import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import { NearestFilter, SRGBColorSpace, type Group } from 'three';
import { playPuzzleSolved } from '../../lib/audio';
import { LEVELS, tryMove, type Direction } from '../../lib/grid';
import { getPlayerSpriteFrame } from '../../lib/playerSprite';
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
  const facing = useRef<Direction>('down');
  const walkingTime = useRef(0);
  const source = useTexture('/assets/player-sprites.png');
  const texture = useMemo(() => {
    const atlas = source.clone();
    atlas.magFilter = NearestFilter;
    atlas.minFilter = NearestFilter;
    atlas.generateMipmaps = false;
    atlas.colorSpace = SRGBColorSpace;
    atlas.repeat.set(1 / 4, 1 / 4);
    atlas.offset.set(0, 1 / 4);
    atlas.needsUpdate = true;
    return atlas;
  }, [source]);

  useEffect(() => () => texture.dispose(), [texture]);

  useEffect(() => {
    const unsubscribe = useGameStore.subscribe((state, previous) => {
      if (state.level !== previous.level ||
        (state.gameState === 'PLAYING' && previous.gameState !== 'PLAYING')) {
        ref.current?.position.set(state.playerPos[0], 0, state.playerPos[2]);
        facing.current = 'down';
        walkingTime.current = 0;
      }
    });
    const onKeyDown = (e: KeyboardEvent) => {
      const dir = KEY_TO_DIR[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (!dir) return;
      e.preventDefault();

      const { gameState, level, playerPos, blockPositions, setPlayerPos, moveBlock } = useGameStore.getState();
      if (gameState === 'DOOR_OPENED') return;

      const result = tryMove(playerPos, blockPositions, dir, LEVELS[level - 1]);
      facing.current = dir;
      if (!result.moved) return;
      setPlayerPos(result.playerPos);
      if (result.pushedBlockIndex !== null) {
        moveBlock(result.pushedBlockIndex, result.blockPositions[result.pushedBlockIndex]);
        const nextState = useGameStore.getState();
        if (gameState !== 'PUZZLE_SOLVED' && nextState.gameState === 'PUZZLE_SOLVED') playPuzzleSolved();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      unsubscribe();
    };
  }, []);

  useFrame((_, delta) => {
    const group = ref.current;
    if (!group) return;
    const state = useGameStore.getState();
    const [x, , z] = state.playerPos;
    const moving = state.gameState !== 'DOOR_OPENED' &&
      Math.hypot(x - group.position.x, z - group.position.z) > 0.02;
    const t = 1 - Math.exp(-SMOOTHING * delta);
    group.position.x += (x - group.position.x) * t;
    group.position.z += (z - group.position.z) * t;
    walkingTime.current = moving ? walkingTime.current + delta : 0;
    const frame = getPlayerSpriteFrame(facing.current, moving, walkingTime.current);
    texture.offset.set(frame.offsetX, frame.offsetY);
  });

  const [x, , z] = useGameStore.getState().playerPos;

  return (
    <group ref={ref} position={[x, 0, z]}>
      <mesh position={[0, -0.49, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.65, 1]}>
        <circleGeometry args={[0.25, 16]} />
        <meshBasicMaterial color="#05050f" transparent opacity={0.35} depthWrite={false} />
      </mesh>
      {/* Los pies están a 2 píxeles del borde inferior de cada celda de 64 px. */}
      <sprite position={[0, -0.48, 0]} scale={[1.25, 1.25, 1]} center={[0.5, 2 / 64]}>
        <spriteMaterial map={texture} transparent alphaTest={0.1} depthWrite={false} toneMapped={false} />
      </sprite>
    </group>
  );
}
