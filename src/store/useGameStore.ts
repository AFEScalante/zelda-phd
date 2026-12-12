import { create } from 'zustand';
import {
  LEVELS, LEVEL_COUNT, isAdjacentToChest, isAdjacentToDoor, getSwitchesActive,
  isPuzzleSolved, type Vec3,
} from '../lib/grid';

export type GameState = 'PLAYING' | 'PUZZLE_SOLVED' | 'CHEST_OPENED' | 'DOOR_OPENED';

interface GameStore {
  gameState: GameState;
  level: number;
  playerPos: Vec3;
  blockPositions: Vec3[];
  switchActive: boolean[];
  hasKey: boolean;
  setPlayerPos: (pos: Vec3) => void;
  moveBlock: (index: number, newPos: Vec3) => void;
  openChest: () => void;
  openDoor: () => void;
  advanceLevel: () => void;
  resetGame: () => void;
}

const firstLevel = LEVELS[0];
const initialState = {
  gameState: 'PLAYING' as GameState,
  level: 1,
  playerPos: firstLevel.playerStart,
  blockPositions: firstLevel.blocksStart,
  switchActive: firstLevel.switches.map(() => false),
  hasKey: false,
};

export const useGameStore = create<GameStore>((set) => ({
  ...initialState,
  setPlayerPos: (playerPos) => set((s) => s.gameState === 'DOOR_OPENED' ? s : { playerPos }),
  moveBlock: (index, blockPos) =>
    set((s) => {
      if (s.gameState === 'DOOR_OPENED') return s;
      if (!s.blockPositions[index]) return s;
      const blockPositions = [...s.blockPositions];
      blockPositions[index] = blockPos;
      const level = LEVELS[s.level - 1];
      const switchActive = getSwitchesActive(blockPositions, level);
      if (!isPuzzleSolved(blockPositions, level)) return { blockPositions, switchActive };
      return {
        blockPositions,
        switchActive,
        gameState: 'PUZZLE_SOLVED',
      };
    }),
  openChest: () =>
    set((s) => (s.gameState === 'PUZZLE_SOLVED' && isAdjacentToChest(s.playerPos)
      ? { gameState: 'CHEST_OPENED', hasKey: true } : s)),
  openDoor: () =>
    set((s) => (s.gameState === 'CHEST_OPENED' && s.hasKey && isAdjacentToDoor(s.playerPos)
      ? { gameState: 'DOOR_OPENED', hasKey: false } : s)),
  advanceLevel: () =>
    set((s) => {
      if (s.gameState !== 'DOOR_OPENED' || s.level >= LEVEL_COUNT) return s;
      const nextLevel = LEVELS[s.level];
      return {
        gameState: 'PLAYING',
        level: s.level + 1,
        playerPos: nextLevel.playerStart,
        blockPositions: nextLevel.blocksStart,
        switchActive: nextLevel.switches.map(() => false),
      };
    }),
  resetGame: () => set({
    ...initialState,
    blockPositions: firstLevel.blocksStart.map((pos) => [...pos] as Vec3),
    switchActive: firstLevel.switches.map(() => false),
  }),
}));
