'use client';

import { DOOR_POS, LEVELS, ROOM_SIZE, isWall, samePos, type Vec3 } from '../../lib/grid';
import { useGameStore } from '../../store/useGameStore';

const WALL_HEIGHT = 1.4;
const TORCHES: Vec3[] = [
  [2, 0, 0],
  [7, 0, 0],
  [0, 0, 4],
];

const tiles: { x: number; z: number; wall: boolean }[] = [];
for (let x = 0; x < ROOM_SIZE; x++) {
  for (let z = 0; z < ROOM_SIZE; z++) {
    tiles.push({ x, z, wall: isWall([x, 0, z]) });
  }
}

function Torch({ position }: { position: Vec3 }) {
  const [x, , z] = position;
  // La antorcha se pega a la cara interior de la pared.
  const ox = x === 0 ? 0.5 : 0;
  const oz = z === 0 ? 0.5 : 0;
  return (
    <group position={[x + ox, 0.9, z + oz]}>
      <mesh>
        <boxGeometry args={[0.15, 0.4, 0.15]} />
        <meshStandardMaterial color="#5a3a1a" />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial color="#ffb02e" emissive="#ff8a00" emissiveIntensity={2} />
      </mesh>
      <pointLight position={[0, 0.4, 0]} color="#ffb04a" intensity={3} distance={5} />
    </group>
  );
}

export function DungeonRoom() {
  const level = useGameStore((s) => s.level);
  const rocks = LEVELS[level - 1].rocks;

  return (
    <group>
      {tiles.map(({ x, z, wall }) =>
        wall && !samePos([x, 0, z], DOOR_POS) ? (
          <mesh key={`${x}-${z}`} position={[x, WALL_HEIGHT / 2 - 0.5, z]}>
            <boxGeometry args={[1, WALL_HEIGHT, 1]} />
            <meshStandardMaterial
              color="#3b3f5c"
              transparent={x === ROOM_SIZE - 1 || z === ROOM_SIZE - 1}
              opacity={x === ROOM_SIZE - 1 || z === ROOM_SIZE - 1 ? 0.2 : 1}
              depthWrite={x !== ROOM_SIZE - 1 && z !== ROOM_SIZE - 1}
            />
          </mesh>
        ) : (
          <mesh key={`${x}-${z}`} position={[x, -0.55, z]}>
            <boxGeometry args={[1, 0.1, 1]} />
            <meshStandardMaterial color={(x + z) % 2 === 0 ? '#6b6f8f' : '#5d6180'} />
          </mesh>
        ),
      )}
      {TORCHES.map((p) => (
        <Torch key={p.join(',')} position={p} />
      ))}
      {rocks.map(([x, , z]) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <mesh position={[0, -0.1, 0]} scale={[1.1, 0.3, 1.1]}>
            <dodecahedronGeometry args={[0.48, 0]} />
            <meshStandardMaterial color="#292d39" roughness={1} />
          </mesh>
          <mesh position={[0, 0.2, 0]} rotation={[0.2, 0.4, 0]} scale={[1, 0.8, 0.9]}>
            <dodecahedronGeometry args={[0.4, 0]} />
            <meshStandardMaterial color="#555a66" roughness={1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
