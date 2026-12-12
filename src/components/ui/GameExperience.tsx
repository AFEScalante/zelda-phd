'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import GameLoader from '../game/GameLoader';
import Hud from './Hud';
import VictoryModal from './VictoryModal';

export default function GameExperience() {
  const [started, setStarted] = useState(false);

  if (!started) {
    return (
      <section className="welcome-screen" aria-labelledby="welcome-title">
        <div className="welcome-card">
          <Sparkles className="welcome-icon" size={32} aria-hidden="true" />
          <p className="welcome-description">
            Agustín (aka serdechocolate)
          </p>
          <h1 id="welcome-title">Bienvenido al templo de la tesis</h1>
          <br />
          
          <button type="button" className="welcome-button" onClick={() => setStarted(true)}>
            Comenzar
          </button>
        </div>
      </section>
    );
  }

  return (
    <>
      <GameLoader />
      <Hud />
      <VictoryModal />
    </>
  );
}
