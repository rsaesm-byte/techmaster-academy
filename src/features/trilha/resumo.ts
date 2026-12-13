import type { ProgressoAula } from '@/domain/progresso';

export interface Resumo {
  total: number;
  /** Aulas finalizadas (concluídas ou dominadas). */
  concluidas: number;
  dominadas: number;
  /** 0 a 100, arredondados. */
  pctConcluido: number;
  pctDominado: number;
}

const pct = (parte: number, total: number) => (total === 0 ? 0 : Math.round((parte / total) * 100));

/** Soma o progresso de um conjunto de aulas. "Concluído" inclui o que já está dominado. */
export function resumir(
  aulas: readonly string[],
  progressos: ReadonlyMap<string, ProgressoAula>,
): Resumo {
  let concluidas = 0;
  let dominadas = 0;
  for (const id of aulas) {
    const s = progressos.get(id)?.status;
    if (s === 'dominada') {
      dominadas += 1;
      concluidas += 1;
    } else if (s === 'concluida') {
      concluidas += 1;
    }
  }
  const total = aulas.length;
  return {
    total,
    concluidas,
    dominadas,
    pctConcluido: pct(concluidas, total),
    pctDominado: pct(dominadas, total),
  };
}
