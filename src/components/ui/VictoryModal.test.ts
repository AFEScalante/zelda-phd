import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, expect, it, vi } from 'vitest';
import { DOOR_POS, LEVELS } from '../../lib/grid';
import { useGameStore } from '../../store/useGameStore';
import Hud from './Hud';
import VictoryModal from './VictoryModal';

vi.mock('../../store/useGameStore', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../store/useGameStore')>();
  const store = actual.useGameStore;
  return {
    useGameStore: Object.assign(
      (selector: (state: ReturnType<typeof store.getState>) => unknown) => selector(store.getState()),
      store,
    ),
  };
});

beforeEach(() => {
  useGameStore.getState().resetGame();
});

it('reserva las felicitaciones para la puerta del último nivel', () => {
  for (const [levelIndex, level] of LEVELS.entries()) {
    level.switches.forEach((target, index) => useGameStore.getState().moveBlock(index, target));
    useGameStore.getState().setPlayerPos([4, 0, 2]);
    useGameStore.getState().openChest();
    expect(renderToStaticMarkup(createElement(VictoryModal))).toBe('');
    const controls = renderToStaticMarkup(createElement(Hud));
    expect(controls).toContain('Acción');
    expect(controls).not.toContain('Abrir');
    expect(controls).not.toContain('Llave');

    useGameStore.getState().setPlayerPos([DOOR_POS[0], 0, 1]);
    useGameStore.getState().openDoor();
    if (levelIndex < LEVELS.length - 1) {
      expect(renderToStaticMarkup(createElement(VictoryModal))).toBe('');
      useGameStore.getState().advanceLevel();
      expect(useGameStore.getState().level).toBe(levelIndex + 2);
    }
  }

  const html = renderToStaticMarkup(createElement(VictoryModal));
  expect(html).toContain('role="dialog"');
  expect(html).toContain('¡Felicidades, Doctor!');
  expect(renderToStaticMarkup(createElement(Hud))).not.toContain('Llave');

  useGameStore.getState().resetGame();
  expect(renderToStaticMarkup(createElement(VictoryModal))).toBe('');
});
