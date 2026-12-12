import GameExperience from '../components/ui/GameExperience';

export default async function HomePage() {
  return (
    <>
      <title>Templo de la tesis</title>
      <meta property="og:title" content="¡Felicidades, Doctor(a)!" />
      <meta property="og:description" content="Una pequeña aventura para celebrar tu doctorado." />
      <main className="h-screen w-screen overflow-hidden">
        <GameExperience />
      </main>
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
