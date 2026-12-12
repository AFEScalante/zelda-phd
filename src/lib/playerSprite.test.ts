import { describe, expect, it } from 'vitest';
import { getPlayerSpriteFrame } from './playerSprite';

describe('sprites del personaje', () => {
  it('selecciona las filas del atlas desde arriba y la pose de reposo', () => {
    expect(getPlayerSpriteFrame('up', false, 1)).toEqual({ offsetX: 0, offsetY: 0.75 });
    expect(getPlayerSpriteFrame('right', false, 1)).toEqual({ offsetX: 0, offsetY: 0.5 });
    expect(getPlayerSpriteFrame('down', false, 1)).toEqual({ offsetX: 0, offsetY: 0.25 });
    expect(getPlayerSpriteFrame('left', false, 1)).toEqual({ offsetX: 0, offsetY: 0 });
  });

  it('recorre las tres poses de caminar y vuelve al reposo al detenerse', () => {
    expect([0, 0.125, 0.25, 0.375].map((time) =>
      getPlayerSpriteFrame('down', true, time).offsetX,
    )).toEqual([0.25, 0.5, 0.75, 0.25]);
    expect(getPlayerSpriteFrame('down', false, 0.25).offsetX).toBe(0);
  });
});
