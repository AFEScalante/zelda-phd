# Plan de implementación del MVP

Basado en `SPEC.md`. Decisiones tomadas:

| Tema | Decisión |
| :--- | :--- |
| Gestor de paquetes | pnpm |
| Movimiento | Grilla (tile a tile) |
| Arte | Placeholders por código (geometrías y colores planos) |
| Audio | Sintetizado con Web Audio API |
| Texto dedicatorio y foto | Relleno por ahora |
| Estilos | Tailwind CSS |
| Alcance | Fases 1-4 del spec + audio y confeti (la Fase 5 restante queda fuera del MVP) |

## 1. Setup
- [ ] Inicializar Waku con React y Tailwind CSS.
- [ ] Instalar `three`, `@react-three/fiber`, `@react-three/drei`, `zustand`, `lucide-react`.
- [ ] Agregar vitest para la lógica pura.
- [ ] Crear `src/pages/index.tsx` (RSC) y `src/entries.tsx`.
- [ ] Conectar el repo a Vercel y verificar un primer deploy.

## 2. Store y lógica de grilla
- [ ] Crear `src/store/useGameStore.ts` con el shape del spec (`gameState`, `playerPos`, `blockPos`, `switchActive`, `chestUnlocked` y sus acciones).
- [ ] Crear `src/lib/grid.ts` con funciones puras: mapa de la sala (paredes), colisiones y empuje del bloque.
- [ ] Tests con vitest: empuje bloqueado por pared, bloque contra otro obstáculo, `switchActive` al coincidir `(x, z)`.

## 3. Escena
- [ ] `GameCanvas.tsx` (`'use client'`): `OrthographicCamera` a 45° de elevación y 45° de rotación, luz ambiental tenue y luz direccional dorada.
- [ ] `DungeonRoom.tsx`: piso, paredes y antorchas con geometrías y colores planos.
- [ ] `Player.tsx`: WASD y flechas, un tile por pulsación, con interpolación visual corta.

## 4. Puzzle
- [ ] `PushBlock.tsx`: el jugador empuja al avanzar hacia el bloque, validado con `grid.ts`.
- [ ] `FloorSwitch.tsx`: cambia de azul a dorado al activarse.
- [ ] Al resolver, `gameState = 'PUZZLE_SOLVED'` y `chestUnlocked = true`.

## 5. Cofre y victoria
- [ ] `Chest.tsx`: Espacio o E lo abre solo si está desbloqueado y el jugador está adyacente; animación de tapa.
- [ ] `VictoryModal.tsx` estilo SNES: borde dorado, fondo azul oscuro, título "¡Felicidades, Doctor(a)!", subtítulo, texto dedicatorio de relleno y marco para la foto (`public/photo.jpg` de relleno).
- [ ] Confeti en un canvas 2D.
- [ ] `Hud.tsx` con corazones.
- [ ] El movimiento se pausa cuando `gameState === 'CHEST_OPENED'`.

## 6. Audio
- [ ] Módulo Web Audio con sonidos sintetizados: empuje, fanfarria de puzzle resuelto y apertura del cofre.
- [ ] Inicializar el contexto de audio en la primera interacción del usuario (política de autoplay).

## 7. QA y cierre
- [ ] `pnpm build` y tests en verde.
- [ ] Probar el juego completo y la responsividad.
- [ ] Deploy a Vercel.
- [ ] Actualizar `.github/copilot-instructions.md` con los comandos reales de build, lint y test individual.

## Orden y dependencias
1 → 2 → 3 → 4 → 5. El paso 6 puede avanzar en paralelo desde el 4.
