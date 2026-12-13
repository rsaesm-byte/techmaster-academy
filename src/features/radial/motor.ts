/** Motor circular do seletor: índice lógico (infinito) separado do ângulo visual (acumulado). */

/** Módulo seguro para negativos. Só vale para n > 0. */
export const wrap = (indice: number, n: number): number => ((indice % n) + n) % n;

/** Quantidade fixa de segmentos da roda, qualquer que seja o tamanho do catálogo. */
export const SEGMENTOS = 12;
export const PASSO = 360 / SEGMENTOS;

/** Deslocamento (−6..5) do segmento em relação ao ativo. */
export function deslocamento(slot: number, logico: number): number {
  const d = wrap(slot - logico, SEGMENTOS);
  return d >= SEGMENTOS / 2 ? d - SEGMENTOS : d;
}

export interface SlotRoda {
  slot: number;
  deslocamento: number;
  /** Índice no catálogo, ou null se o catálogo está vazio. */
  indice: number | null;
}

/** Janela reciclável: qual item do catálogo cada segmento mostra quando o índice lógico é `logico`. */
export function janela(logico: number, n: number): SlotRoda[] {
  return Array.from({ length: SEGMENTOS }, (_, slot) => {
    const d = deslocamento(slot, logico);
    return { slot, deslocamento: d, indice: n > 0 ? wrap(logico + d, n) : null };
  });
}

/** Menor caminho do índice lógico atual até o item `indice` (sem dar a volta inteira). */
export function logicoPara(indice: number, logico: number, n: number): number {
  if (n <= 0) return logico;
  let delta = wrap(indice - logico, n);
  if (delta > n / 2) delta -= n;
  return logico + delta;
}

/** Depois de a lista mudar, devolve o novo índice lógico preservando a matéria ativa pelo id. */
export function reconciliar(
  idsNovos: readonly string[],
  ativoId: string | undefined,
  logico: number,
): number {
  const n = idsNovos.length;
  if (n === 0) return 0;
  const achado = ativoId === undefined ? -1 : idsNovos.indexOf(ativoId);
  if (achado >= 0) return logicoPara(achado, logico, n);
  return logicoPara(Math.min(wrap(logico, n), n - 1), logico, n);
}
