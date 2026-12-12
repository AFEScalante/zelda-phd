export type Vec3 = [number, number, number];
export type Direction = 'up' | 'down' | 'left' | 'right';

// Sala de ROOM_SIZE x ROOM_SIZE tiles; el borde son paredes. Plano XZ, y = 0.
export const ROOM_SIZE = 9;

export const PLAYER_START: Vec3 = [4, 0, 7];
export const BLOCK_START: Vec3 = [4, 0, 4];
export const SWITCH_POS: Vec3 = [6, 0, 4];
export const CHEST_POS: Vec3 = [4, 0, 1];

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

// El cofre sobre su pedestal bloquea tanto al jugador como al bloque.
const isObstacle = (pos: Vec3) => isWall(pos) || samePos(pos, CHEST_POS);

export interface MoveResult {
  playerPos: Vec3;
  blockPos: Vec3;
  moved: boolean;
  pushed: boolean;
}

/** Calcula el resultado de mover al jugador un tile, empujando el bloque si corresponde. */
export function tryMove(playerPos: Vec3, blockPos: Vec3, dir: Direction): MoveResult {
  const target = step(playerPos, dir);
  const blocked: MoveResult = { playerPos, blockPos, moved: false, pushed: false };

  if (isObstacle(target)) return blocked;

  if (samePos(target, blockPos)) {
    const blockTarget = step(blockPos, dir);
    if (isObstacle(blockTarget)) return blocked;
    return { playerPos: target, blockPos: blockTarget, moved: true, pushed: true };
  }

  return { playerPos: target, blockPos, moved: true, pushed: false };
}

export const isSwitchPressed = (blockPos: Vec3) => samePos(blockPos, SWITCH_POS);

/** El jugador puede abrir el cofre si está en un tile adyacente (sin diagonales). */
export const isAdjacentToChest = (playerPos: Vec3) =>
  Math.abs(playerPos[0] - CHEST_POS[0]) + Math.abs(playerPos[2] - CHEST_POS[2]) === 1;
