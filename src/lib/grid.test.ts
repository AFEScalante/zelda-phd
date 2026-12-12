import { describe, expect, it } from 'vitest';
import { useGameStore } from '../store/useGameStore';
import { BLOCK_START, CHEST_POS, SWITCH_POS, tryMove, type Vec3 } from './grid';

describe('tryMove', () => {
  it('mueve al jugador en un tile libre', () => {
    const r = tryMove([4, 0, 7], BLOCK_START, 'up');
    expect(r).toMatchObject({ playerPos: [4, 0, 6], moved: true, pushed: false });
  });

  it('empuja el bloque al avanzar hacia él', () => {
    const r = tryMove([3, 0, 4], BLOCK_START, 'right');
    expect(r).toMatchObject({ playerPos: [4, 0, 4], blockPos: [5, 0, 4], pushed: true });
  });

  it('bloquea el empuje contra una pared', () => {
    const block: Vec3 = [7, 0, 4];
    const r = tryMove([6, 0, 4], block, 'right');
    expect(r).toMatchObject({ playerPos: [6, 0, 4], blockPos: block, moved: false });
  });

  it('bloquea el empuje contra otro obstáculo (cofre)', () => {
    const block: Vec3 = [CHEST_POS[0], 0, CHEST_POS[2] + 1];
    const r = tryMove([block[0], 0, block[2] + 1], block, 'up');
    expect(r.moved).toBe(false);
  });

  it('no permite atravesar paredes ni el cofre', () => {
    expect(tryMove([1, 0, 1], BLOCK_START, 'left').moved).toBe(false);
    expect(tryMove([CHEST_POS[0], 0, 2], BLOCK_START, 'up').moved).toBe(false);
  });
});

describe('useGameStore', () => {
  it('activa el switch y desbloquea el cofre cuando (x, z) coinciden', () => {
    useGameStore.getState().resetGame();
    useGameStore.getState().moveBlock(SWITCH_POS);
    expect(useGameStore.getState()).toMatchObject({
      switchActive: true,
      chestUnlocked: true,
      gameState: 'PUZZLE_SOLVED',
    });
  });

  it('no abre el cofre si está bloqueado', () => {
    useGameStore.getState().resetGame();
    useGameStore.getState().openChest();
    expect(useGameStore.getState().gameState).toBe('PLAYING');
  });
});
