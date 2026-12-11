import { useEffect } from 'react';

/** Avança sozinho enquanto `tocando`; para no último passo. */
export function useAutoplay(
  tocando: boolean,
  indice: number,
  total: number,
  avancar: () => void,
  parar: () => void,
  intervaloMs: number,
) {
  useEffect(() => {
    if (!tocando || total === 0) return;
    if (indice >= total - 1) {
      parar();
      return;
    }
    const t = setTimeout(avancar, intervaloMs);
    return () => clearTimeout(t);
  }, [tocando, indice, total, avancar, parar, intervaloMs]);
}
