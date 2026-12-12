import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import GameExperience from './GameExperience';

it('muestra la bienvenida antes de iniciar el juego', () => {
  const html = renderToStaticMarkup(createElement(GameExperience));
  expect(html).toContain('Bienvenido al templo de la tesis');
  expect(html).toContain('Agustín');
  expect(html).toContain('Comenzar');
  expect(html).not.toContain('Controles');
});
