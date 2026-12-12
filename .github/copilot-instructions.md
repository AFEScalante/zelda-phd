# Copilot Instructions

## Current state

The game is implemented with Waku, React Three Fiber, Zustand and Tailwind. `SPEC.md` is the source of truth. Validation: `npm run build`, `npm run typecheck`, `npm test`; a single test file: `npm test -- src/lib/grid.test.ts`. There is no lint script configured.

## Project

A ALttP-style mini-game web gift (PhD graduation). Three block-pushing levels (the last with two blocks and fixed rocks) lead to a chest with a key. The key opens a locked door; opening the door shows the victory modal with a personalized message and `public/photo.jpg`.

Planned stack: Waku (React Server Components, v0.21+), React Three Fiber + `@react-three/drei`, Zustand, Tailwind CSS / CSS Modules, `lucide-react`, deployed on Vercel.

## Architecture (from SPEC.md)

- **RSC / client split**: `src/pages/index.tsx` is a Server Component (layout, SEO/OpenGraph metadata, container). Everything touching Three.js/R3F, WebGL, `window`, or keyboard listeners must live in Client Components marked `'use client'` (e.g. `src/components/game/GameCanvas.tsx`, which owns the `<Canvas>`, lights, camera, and game loop).
- **Camera**: `OrthographicCamera` from drei at 45° elevation and 45° rotation for a 2.5D top-down look; pixel-art textures on low-poly geometry or billboard planes; dim ambient light plus a golden directional light.
- **Single Zustand store** at `src/store/useGameStore.ts` coordinates the 3D scene and the 2D React UI. It tracks `gameState`, 1-based `level`, `playerPos`, `blockPositions`, `switchActive`, and `hasKey`, with actions `setPlayerPos`, `moveBlock`, `openChest`, `openDoor`, `resetGame`. Keep game state here, outside the Three.js render cycle.
- **Puzzle logic**: room layouts live in `src/lib/grid.ts`; pushing blocks into all target switches auto-advances the first two levels, while the third reveals the chest. Rocks, walls, the pedestal, and other blocks block movement. Movement is on the XZ plane (WASD/arrows). Space/E opens an adjacent chest to grant the key, then an adjacent door to consume it. Store actions enforce progression and adjacency.
- **Victory**: only when `gameState === 'DOOR_OPENED'`, pause movement and overlay `ui/VictoryModal.tsx` (SNES-style gold border, dark blue/black background, photo frame, title "¡Felicidades, Doctor(a)!"), with confetti and fanfare.
- **Layout**: `src/components/game/` (GameCanvas, DungeonRoom, Player, PushBlock, FloorSwitch, Chest, Door), `src/components/ui/` (Hud, VictoryModal), `src/store/`, `src/pages/`, assets under `public/assets/{textures,sounds}`.

## Conventions

- User-facing copy and docs are in Spanish; keep the game text in Spanish.
- Audio via Web Audio API or Howler.js.
