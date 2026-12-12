'use client';

import { OrthographicCamera } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { ROOM_SIZE } from '../../lib/grid';
import { Chest } from './Chest';
import { DungeonRoom } from './DungeonRoom';
import { Door } from './Door';
import { FloorSwitch } from './FloorSwitch';
import { Player } from './Player';
import { PushBlock } from './PushBlock';

const CENTER = (ROOM_SIZE - 1) / 2;
// Elevación de 45° (altura = distancia horizontal) y rotación de 45° sobre Y.
const DISTANCE = 12;
const CAMERA_POS: [number, number, number] = [
  CENTER + DISTANCE * Math.SQRT1_2,
  DISTANCE,
  CENTER + DISTANCE * Math.SQRT1_2,
];

export default function GameCanvas() {
  return (
    <Canvas shadows className="!h-full !w-full" gl={{ antialias: false }}>
      <color attach="background" args={['#05050f']} />
      <OrthographicCamera
        makeDefault
        position={CAMERA_POS}
        zoom={60}
        near={0.1}
        far={100}
        onUpdate={(cam) => cam.lookAt(CENTER, 0, CENTER)}
      />
      <ambientLight intensity={0.6} color="#8a8fd6" />
      <directionalLight position={[6, 10, 4]} intensity={1.4} color="#ffd36e" />
      <DungeonRoom />
      <Door />
      <Chest />
      <FloorSwitch />
      <PushBlock />
      <Player />
    </Canvas>
  );
}
