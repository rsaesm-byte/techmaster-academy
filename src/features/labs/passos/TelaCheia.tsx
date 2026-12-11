import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Envolve uma cena e oferece o botão de tela cheia (quando o navegador permite). */
export function TelaCheia({ children, rotulo }: { children: ReactNode; rotulo: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [cheia, setCheia] = useState(false);
  const suporta = typeof document !== 'undefined' && document.fullscreenEnabled === true;

  useEffect(() => {
    const f = () => setCheia(document.fullscreenElement === ref.current);
    document.addEventListener('fullscreenchange', f);
    return () => document.removeEventListener('fullscreenchange', f);
  }, []);

  async function alternar() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await ref.current?.requestFullscreen();
    } catch {
      /* o navegador recusou: segue na tela normal */
    }
  }

  return (
    <div ref={ref} className={`relative ${cheia ? 'overflow-auto bg-bg p-4' : ''}`}>
      {suporta && (
        <button
          type="button"
          onClick={alternar}
          aria-pressed={cheia}
          aria-label={cheia ? `Sair da tela cheia: ${rotulo}` : `Tela cheia: ${rotulo}`}
          className="absolute top-2 right-2 z-10 min-h-11 min-w-11 rounded-lg border border-border bg-surface/90 px-2 text-sm"
        >
          {cheia ? '⤡' : '⤢'}
        </button>
      )}
      {children}
    </div>
  );
}
