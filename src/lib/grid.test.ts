import { beforeEach, describe, expect, it } from 'vitest';
import { useGameStore } from '../store/useGameStore';
import {
  CHEST_POS, DOOR_POS, LEVELS, LEVEL_COUNT, isAdjacentToDoor, tryMove, type Direction, type Vec3,
} from './grid';

describe('tryMove', () => {
  it('mueve al jugador en un tile libre y empuja un bloque', () => {
    const level = LEVELS[0];
    expect(tryMove([4, 0, 7], level.blocksStart, 'up')).toMatchObject({
      playerPos: [4, 0, 6], moved: true, pushedBlockIndex: null,
    });
    expect(tryMove([1, 0, 4], level.blocksStart, 'right')).toMatchObject({
      playerPos: [2, 0, 4], blockPositions: [[3, 0, 4]], moved: true, pushedBlockIndex: 0,
    });
  });

  it('bloquea paredes, el pedestal, las rocas y los bloques adyacentes', () => {
    const level = LEVELS[1];
    expect(tryMove([1, 0, 1], level.blocksStart, 'left', level).moved).toBe(false);
    expect(tryMove([3, 0, 3], [[2, 0, 3]], 'right', level).moved).toBe(false);
    expect(tryMove([4, 0, 2], [[4, 0, 3]], 'down', level).moved).toBe(false);
    expect(tryMove([2, 0, 3], [[3, 0, 3], [4, 0, 3]], 'right', LEVELS[0]).moved).toBe(false);
    expect(tryMove([4, 0, 2], [[4, 0, 3]], 'up', LEVELS[0]).moved).toBe(false);
  });

  it('permite acercarse a la puerta pero no atravesarla ni interactuar en diagonal', () => {
    const position: Vec3 = [DOOR_POS[0], 0, 1];
    expect(tryMove(position, LEVELS[0].blocksStart, 'up').moved).toBe(false);
    expect(isAdjacentToDoor(position)).toBe(true);
    expect(isAdjacentToDoor([DOOR_POS[0] - 1, 0, 1])).toBe(false);
  });
});

describe('progresión de niveles', () => {
  beforeEach(() => useGameStore.getState().resetGame());

  it('requiere abrir cada cofre y su puerta para avanzar por los tres puzzles', () => {
    const walk = (path: Direction[]) => {
      for (const dir of path) {
        const state = useGameStore.getState();
        const result = tryMove(state.playerPos, state.blockPositions, dir, LEVELS[state.level - 1]);
        expect(result.moved, `nivel ${state.level}, movimiento ${dir}`).toBe(true);
        state.setPlayerPos(result.playerPos);
        if (result.pushedBlockIndex !== null) {
          state.moveBlock(result.pushedBlockIndex, result.blockPositions[result.pushedBlockIndex]);
        }
      }
    };
    const openChestAndDoor = () => {
      useGameStore.getState().setPlayerPos([4, 0, 2]);
      useGameStore.getState().openChest();
      expect(useGameStore.getState()).toMatchObject({ gameState: 'CHEST_OPENED', hasKey: true });
      useGameStore.getState().setPlayerPos([DOOR_POS[0], 0, 1]);
      useGameStore.getState().openDoor();
      expect(useGameStore.getState()).toMatchObject({ gameState: 'DOOR_OPENED', hasKey: false });
      if (useGameStore.getState().level < LEVEL_COUNT) {
        useGameStore.getState().advanceLevel();
        expect(useGameStore.getState().gameState).toBe('PLAYING');
      }
    };

    walk(['left', 'left', 'left', 'up', 'up', 'up', 'right', 'right', 'right', 'right']);
    expect(useGameStore.getState()).toMatchObject({ level: 1, gameState: 'PUZZLE_SOLVED' });
    openChestAndDoor();
    expect(useGameStore.getState().level).toBe(2);

    walk(['up', 'up', 'up', 'up', 'left', 'up', 'right', 'right', 'right', 'right', 'up', 'right', 'down']);
    expect(useGameStore.getState()).toMatchObject({ level: 2, gameState: 'PUZZLE_SOLVED' });
    openChestAndDoor();
    expect(useGameStore.getState().level).toBe(3);
    expect(useGameStore.getState().blockPositions).toHaveLength(2);

    walk([
      'up', 'up', 'left', 'up', 'left', 'up', 'up', 'right',
      'down', 'down', 'left', 'down', 'down', 'down', 'right',
      'right', 'right', 'right', 'right', 'up', 'up', 'up',
    ]);
    expect(useGameStore.getState()).toMatchObject({
      level: LEVEL_COUNT, gameState: 'PUZZLE_SOLVED', switchActive: [true, true],
    });
    openChestAndDoor();
    expect(useGameStore.getState().gameState).toBe('DOOR_OPENED');
  });

  it('entrega una llave en cada nivel y reinicia el puzzle al atravesar la puerta', () => {
    for (const level of LEVELS) {
      level.switches.forEach((target, index) => useGameStore.getState().moveBlock(index, target));
      expect(useGameStore.getState().gameState).toBe('PUZZLE_SOLVED');
      useGameStore.getState().setPlayerPos([4, 0, 2]);
      useGameStore.getState().openChest();
      expect(useGameStore.getState().hasKey).toBe(true);
      useGameStore.getState().setPlayerPos([DOOR_POS[0], 0, 1]);
      useGameStore.getState().openDoor();
      expect(useGameStore.getState().hasKey).toBe(false);
      if (useGameStore.getState().level < LEVEL_COUNT) {
        useGameStore.getState().advanceLevel();
        expect(useGameStore.getState().gameState).toBe('PLAYING');
      }
    }
    expect(useGameStore.getState().gameState).toBe('DOOR_OPENED');
    useGameStore.getState().resetGame();
    expect(useGameStore.getState()).toMatchObject({ level: 1, gameState: 'PLAYING', hasKey: false });
    expect(useGameStore.getState().blockPositions).toEqual(LEVELS[0].blocksStart);
  });
});
