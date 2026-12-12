'use client';

import { useGameStore } from '../../store/useGameStore';
import { Confetti } from './Confetti';
import { LEVEL_COUNT } from '../../lib/grid';

export default function VictoryModal() {
  const gameState = useGameStore((s) => s.gameState);
  const level = useGameStore((s) => s.level);
  const resetGame = useGameStore((s) => s.resetGame);
  if (gameState !== 'DOOR_OPENED' || level !== LEVEL_COUNT) return null;

  return (
    <>
      <Confetti />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="victory-title"
        className="fixed inset-0 z-20 flex items-center justify-center bg-black/60 p-4"
      >
        <div
          className="max-h-full w-full max-w-lg overflow-y-auto border-4 border-[#d4a017] bg-[#0b1033] p-6 text-center font-mono text-[#f5e6a8]"
          style={{ boxShadow: '0 0 0 4px #0b1033, 0 0 0 8px #8a6a10' }}
        >
          <h1 id="victory-title" className="mb-3 text-2xl font-bold text-[#ffd23f]">
            ¡Felicidades, Doctor!
          </h1>
          <p className="mb-4 text-sm">
            Has superado todos los desafíos académicos y completado el templo de la tesis.
          </p>
          <div className="mx-auto mb-4 w-fit border-4 border-[#d4a017] bg-[#05081f] p-2">
            <img src="/foto-agus-angel.jpg" alt="Foto de graduación" className="block max-h-64 w-full object-cover" />
          </div>
          <p className="mb-5 text-sm">
            Gracias por todo el esfuerzo, la paciencia y las noches de desvelo. Este logro es
            tuyo, y estamos muy orgullosos de ti.
          </p>
          <button
            type="button"
            onClick={resetGame}
            className="cursor-pointer border-2 border-[#d4a017] px-4 py-1 text-sm text-[#ffd23f] hover:bg-[#d4a017] hover:text-[#0b1033]"
          >
            Jugar de nuevo
          </button>
        </div>
      </div>
    </>
  );
}
