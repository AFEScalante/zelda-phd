'use client';

import { lazy, Suspense, useEffect, useState } from 'react';

// drei no se puede evaluar en SSR (dependencias CommonJS) y WebGL solo existe en el navegador.
const GameCanvas = lazy(() => import('./GameCanvas'));

export default function GameLoader() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <Suspense fallback={null}>
      {mounted ? <GameCanvas /> : null}
    </Suspense>
  );
}
