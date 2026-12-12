# Copilot Instructions

## Current state

The repo is pre-implementation: it contains only `README.md` and `SPEC.md` (written in Spanish). There is no `package.json`, build, test, or lint tooling yet. `SPEC.md` is the source of truth; its roadmap (section 7) defines the 5 implementation phases (setup → 3D scene/movement → puzzle logic → chest/modal → polish/audio). Update this file once tooling exists (build, lint, single-test commands).

## Project

A ALttP-style mini-game web gift (PhD graduation). The player pushes a block onto a floor switch, which unlocks a chest; opening it shows a victory modal with a personalized message and `public/photo.jpg`.

Planned stack: Waku (React Server Components, v0.21+), React Three Fiber + `@react-three/drei`, Zustand, Tailwind CSS / CSS Modules, `lucide-react`, deployed on Vercel.

## Architecture (from SPEC.md)

- **RSC / client split**: `src/pages/index.tsx` is a Server Component (layout, SEO/OpenGraph metadata, container). Everything touching Three.js/R3F, WebGL, `window`, or keyboard listeners must live in Client Components marked `'use client'` (e.g. `src/components/game/GameCanvas.tsx`, which owns the `<Canvas>`, lights, camera, and game loop).
- **Camera**: `OrthographicCamera` from drei at 45° elevation and 45° rotation for a 2.5D top-down look; pixel-art textures on low-poly geometry or billboard planes; dim ambient light plus a golden directional light.
- **Single Zustand store** at `src/store/useGameStore.ts` coordinates the 3D scene and the 2D React UI. Shape: `gameState: 'PLAYING' | 'PUZZLE_SOLVED' | 'CHEST_OPENED'`, `playerPos`, `blockPos`, `switchActive`, `chestUnlocked`, with actions `setPlayerPos`, `moveBlock`, `openChest`, `resetGame`. Keep game state here, outside the Three.js render cycle.
- **Puzzle logic**: the switch activates (`switchActive = true`) when the block's `(x, z)` equals the switch's; that sets `chestUnlocked = true` (switch turns blue → gold, plays puzzle-solved fanfare). Movement is on the XZ plane (WASD/arrows); the chest opens with Space/E only when unlocked.
- **Victory**: when `gameState === 'CHEST_OPENED'`, pause movement and overlay `ui/VictoryModal.tsx` (SNES-style gold border, dark blue/black background, photo frame, title "¡Felicidades, Doctor(a)!"), with confetti and fanfare.
- **Planned layout**: `src/components/game/` (GameCanvas, DungeonRoom, Player, PushBlock, FloorSwitch, Chest), `src/components/ui/` (Hud, VictoryModal), `src/store/`, `src/pages/`, `src/entries.tsx`, assets under `public/assets/{textures,sounds}`.

## Conventions

- User-facing copy and docs are in Spanish; keep the game text in Spanish.
- Audio via Web Audio API or Howler.js.
