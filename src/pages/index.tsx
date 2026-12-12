import GameLoader from '../components/game/GameLoader';
import VictoryModal from '../components/ui/VictoryModal';

export default async function HomePage() {
  return (
    <>
      <title>¡Felicidades, Doctor(a)!</title>
      <meta property="og:title" content="¡Felicidades, Doctor(a)!" />
      <meta property="og:description" content="Una pequeña aventura para celebrar tu doctorado." />
      <main className="h-screen w-screen overflow-hidden">
        <GameLoader />
        <VictoryModal />
      </main>
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
