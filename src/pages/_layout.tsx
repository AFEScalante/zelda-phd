import type { ReactNode } from 'react';
import '../styles.css';

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23d4a017'/%3E%3C/svg%3E" />
      {children}
    </>
  );
}

export const getConfig = async () => ({ render: 'static' }) as const;
