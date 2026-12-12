export type Vec3 = [number, number, number];
export type Direction = 'up' | 'down' | 'left' | 'right';

export const ROOM_SIZE = 9;
export const CHEST_POS: Vec3 = [4, 0, 1];
export const DOOR_POS: Vec3 = [6, 0, 0];

export interface PuzzleLevel {
  playerStart: Vec3;
  blocksStart: Vec3[];
  switches: Vec3[];
  rocks: Vec3[];
}

export const LEVELS: PuzzleLevel[] = [
  {
    playerStart: [4, 0, 7],
    blocksStart: [[2, 0, 4]],
    switches: [[6, 0, 4]],
    rocks: [],
  },
  {
    playerStart: [2, 0, 7],
    blocksStart: [[2, 0, 3]],
    switches: [[6, 0, 3]],
    rocks: [[4, 0, 3], [4, 0, 4], [4, 0, 5], [5, 0, 5]],
  },
  {
    playerStart: [3, 0, 7],
    blocksStart: [[2, 0, 3], [6, 0, 5]],
    switches: [[6, 0, 3], [2, 0, 5]],
    rocks: [
      [3, 0, 2], [3, 0, 3], [3, 0, 4],
      [5, 0, 4], [5, 0, 5], [5, 0, 6],
      [2, 0, 6], [6, 0, 2], [4, 0, 6],
    ],
  },
];

export const LEVEL_COUNT = LEVELS.length;
export const PLAYER_START = LEVELS[0].playerStart;
export const BLOCK_START = LEVELS[0].blocksStart[0];
export const SWITCH_POS = LEVELS[0].switches[0];

const DELTAS: Record<Direction, [number, number]> = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
};

export const samePos = (a: Vec3, b: Vec3) => a[0] === b[0] && a[2] === b[2];

export function isWall([x, , z]: Vec3): boolean {
  return x <= 0 || z <= 0 || x >= ROOM_SIZE - 1 || z >= ROOM_SIZE - 1;
}

const step = (pos: Vec3, dir: Direction): Vec3 => {
  const [dx, dz] = DELTAS[dir];
  return [pos[0] + dx, pos[1], pos[2] + dz];
};

const isObstacle = (pos: Vec3, level: PuzzleLevel) =>
  isWall(pos) || samePos(pos, CHEST_POS) || level.rocks.some((rock) => samePos(pos, rock));

export interface MoveResult {
  playerPos: Vec3;
  blockPositions: Vec3[];
  moved: boolean;
  pushedBlockIndex: number | null;
}

/** Moves one tile, pushing at most one block without crossing fixed or movable obstacles. */
export function tryMove(
  playerPos: Vec3,
  blockPositions: Vec3[],
  dir: Direction,
  level: PuzzleLevel = LEVELS[0],
): MoveResult {
  const target = step(playerPos, dir);
  const blocked: MoveResult = { playerPos, blockPositions, moved: false, pushedBlockIndex: null };
  if (isObstacle(target, level)) return blocked;

  const pushedBlockIndex = blockPositions.findIndex((block) => samePos(target, block));
  if (pushedBlockIndex < 0) return { playerPos: target, blockPositions, moved: true, pushedBlockIndex: null };

  const blockTarget = step(blockPositions[pushedBlockIndex], dir);
  if (isObstacle(blockTarget, level) || blockPositions.some((block) => samePos(blockTarget, block))) return blocked;
  const nextBlocks = [...blockPositions];
  nextBlocks[pushedBlockIndex] = blockTarget;
  return { playerPos: target, blockPositions: nextBlocks, moved: true, pushedBlockIndex };
}

export function getSwitchesActive(blockPositions: Vec3[], level: PuzzleLevel): boolean[] {
  return level.switches.map((target) => blockPositions.some((block) => samePos(block, target)));
}

export function isPuzzleSolved(blockPositions: Vec3[], level: PuzzleLevel): boolean {
  return getSwitchesActive(blockPositions, level).every(Boolean);
}

/** The player can interact with the chest or door from an orthogonally adjacent tile. */
export const isAdjacentToChest = (playerPos: Vec3) =>
  Math.abs(playerPos[0] - CHEST_POS[0]) + Math.abs(playerPos[2] - CHEST_POS[2]) === 1;

export const isAdjacentToDoor = (playerPos: Vec3) =>
  Math.abs(playerPos[0] - DOOR_POS[0]) + Math.abs(playerPos[2] - DOOR_POS[2]) === 1;
