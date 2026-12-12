'use client';

import { Gamepad2, KeyRound, Move } from 'lucide-react';
import { LEVEL_COUNT } from '../../lib/grid';
import { useGameStore } from '../../store/useGameStore';

export default function Hud() {
  const level = useGameStore((s) => s.level);

  return (
    <aside className="retro-panel controls-panel" aria-labelledby="controls-title">
      <div className="controls-heading">
        <h2 id="controls-title" className="retro-heading">
          <Gamepad2 size={18} aria-hidden="true" /> Controles
        </h2>
        <span className="level-counter">Nivel {level} / {LEVEL_COUNT}</span>
      </div>
      <div className="controls-content">
        <div className="control-group">
          <Move size={18} aria-hidden="true" />
          <div>
            <span className="control-label">Mover</span>
            <div className="control-keys">
              <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
              <span className="control-separator">/</span>
              <kbd aria-label="Flechas de dirección">↑ ↓ ← →</kbd>
            </div>
          </div>
        </div>
        <div className="control-group">
          <KeyRound size={18} aria-hidden="true" />
          <div>
            <span className="control-label">Acción</span>
            <div className="control-keys">
              <kbd>Espacio</kbd><span className="control-separator">/</span><kbd>E</kbd>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
