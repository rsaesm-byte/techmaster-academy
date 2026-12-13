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
    // No celular: dois dedos deslizando de baixo para cima abrem a busca.
    let inicioY = 0;
    let inicioX = 0;
    let armado = false;
    const aoTocar = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const [a, b] = [e.touches[0], e.touches[1]];
        if (!a || !b) return;
        inicioY = (a.clientY + b.clientY) / 2;
        inicioX = (a.clientX + b.clientX) / 2;
        armado = true;
      } else {
        armado = false;
      }
    };
    const aoMover = (e: TouchEvent) => {
      if (!armado || e.touches.length !== 2) return;
      const [a, b] = [e.touches[0], e.touches[1]];
      if (!a || !b) return;
      const dy = inicioY - (a.clientY + b.clientY) / 2;
      const dx = Math.abs(inicioX - (a.clientX + b.clientX) / 2);
      if (dy > 70 && dy > dx * 1.5) {
        armado = false;
        setAberto(true);
      }
    };
    const aoSoltar = () => {
      armado = false;
    };
    window.addEventListener('keydown', aoTecla);
    window.addEventListener('touchstart', aoTocar, { passive: true });
    window.addEventListener('touchmove', aoMover, { passive: true });
    window.addEventListener('touchend', aoSoltar, { passive: true });
    window.addEventListener('touchcancel', aoSoltar, { passive: true });
    window.addEventListener('tm:spotlight', aoPedir);
    return () => {
      window.removeEventListener('keydown', aoTecla);
      window.removeEventListener('touchstart', aoTocar);
      window.removeEventListener('touchmove', aoMover);
      window.removeEventListener('touchend', aoSoltar);
      window.removeEventListener('touchcancel', aoSoltar);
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
