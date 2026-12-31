import { useEffect, useState } from 'react';
import type { Teoria } from '@/domain/teoria';

const nunca = (): boolean => false;

/** Devolve a função "esta aula tem teoria?"; a lista de disciplinas carrega sob demanda. */
export function useTemTeoria(): (aulaId: string) => boolean {
  const [f, setF] = useState<(aulaId: string) => boolean>(() => nunca);
  useEffect(() => {
    let vivo = true;
    void import('@/content/teoria-disciplinas').then((m) => vivo && setF(() => m.temTeoria));
    return () => {
      vivo = false;
    };
  }, []);
  return f;
}

export async function carregarTeoria(aulaId: string): Promise<Teoria | null> {
  const { temTeoria } = await import('@/content/teoria-disciplinas');
  if (!temTeoria(aulaId)) return null;
  return (await import('@/content/teoria-indice')).carregarArquivo(aulaId);
}
