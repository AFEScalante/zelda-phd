import type { Direction } from './grid';

const ROWS: Record<Direction, number> = { up: 0, right: 1, down: 2, left: 3 };

export function getPlayerSpriteFrame(direction: Direction, moving: boolean, elapsed: number) {
  const column = moving ? 1 + Math.floor(elapsed * 8) % 3 : 0;
  return { offsetX: column / 4, offsetY: (3 - ROWS[direction]) / 4 };
}
