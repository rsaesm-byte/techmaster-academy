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
    // No celular: tocar a tela com 3 dedos ao mesmo tempo abre a busca.
    const aoTocar = (e: TouchEvent) => {
      if (e.touches.length === 3) setAberto(true);
    };
    window.addEventListener('keydown', aoTecla);
    window.addEventListener('touchstart', aoTocar, { passive: true });
    window.addEventListener('tm:spotlight', aoPedir);
    return () => {
      window.removeEventListener('keydown', aoTecla);
      window.removeEventListener('touchstart', aoTocar);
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
