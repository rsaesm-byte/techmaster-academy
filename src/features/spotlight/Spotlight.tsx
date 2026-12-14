import { lazy, Suspense, useEffect, useState } from 'react';

const Painel = lazy(() => import('./PainelSpotlight'));

/** Escuta Ctrl+K / ⌘K e abre a busca rápida (carregada só na primeira vez). */
export function Spotlight() {
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    const aoTecla = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAberto((a) => !a);
      }
    };
    const aoPedir = () => setAberto(true);
    window.addEventListener('keydown', aoTecla);
    window.addEventListener('tm:spotlight', aoPedir);
    return () => {
      window.removeEventListener('keydown', aoTecla);
      window.removeEventListener('tm:spotlight', aoPedir);
    };
  }, []);
  if (!aberto) return null;
  return (
    <Suspense fallback={null}>
      <Painel aoFechar={() => setAberto(false)} />
    </Suspense>
  );
}
