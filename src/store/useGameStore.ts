import { create } from 'zustand';
import { BLOCK_START, PLAYER_START, isSwitchPressed, type Vec3 } from '../lib/grid';

export type GameState = 'PLAYING' | 'PUZZLE_SOLVED' | 'CHEST_OPENED';

interface GameStore {
  gameState: GameState;
  playerPos: Vec3;
  blockPos: Vec3;
  switchActive: boolean;
  chestUnlocked: boolean;
  setPlayerPos: (pos: Vec3) => void;
  moveBlock: (newPos: Vec3) => void;
  openChest: () => void;
  resetGame: () => void;
}

const initialState = {
  gameState: 'PLAYING' as GameState,
  playerPos: PLAYER_START,
  blockPos: BLOCK_START,
  switchActive: false,
  chestUnlocked: false,
};

export const useGameStore = create<GameStore>((set) => ({
  ...initialState,
  setPlayerPos: (playerPos) => set({ playerPos }),
  moveBlock: (blockPos) =>
    set((s) => {
      const switchActive = isSwitchPressed(blockPos);
      // Una vez resuelto el puzzle, el cofre permanece desbloqueado.
      const chestUnlocked = s.chestUnlocked || switchActive;
      return {
        blockPos,
        switchActive,
        chestUnlocked,
        gameState: s.gameState === 'PLAYING' && chestUnlocked ? 'PUZZLE_SOLVED' : s.gameState,
      };
    }),
  openChest: () =>
    set((s) => (s.chestUnlocked && s.gameState !== 'CHEST_OPENED' ? { gameState: 'CHEST_OPENED' } : s)),
  resetGame: () => set(initialState),
}));
