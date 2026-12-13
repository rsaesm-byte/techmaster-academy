/** Ponto de equilíbrio: unidades vendidas em que o lucro deixa de ser negativo. */
export interface Entrada {
  preco: number;
  variavel: number;
  fixo: number;
}

export const VENDAS = 100;
export const INICIAL: Entrada = { preco: 15, variavel: 10, fixo: 900 };

export function limitar(n: number): number {
  return Number.isFinite(n) ? Math.min(9999, Math.max(0, n)) : 0;
}

export function calcular(e: Entrada, vendas = VENDAS) {
  const margem = e.preco - e.variavel;
  return {
    margem,
    equilibrio: margem > 0 ? e.fixo / margem : null,
    lucro: margem * vendas - e.fixo,
  };
}

export type Alvo = 'cinquenta' | 'lucro' | 'inviavel';

export const META_EQUILIBRIO = `Mude preço, custo variável e custo fixo e guarde três situações: ponto de equilíbrio de exatamente 50 unidades; lucro de pelo menos 500 reais vendendo ${VENDAS} unidades; e um negócio inviável (preço que não cobre o custo variável). Cada uma só vale uma vez.`;

export const DICAS_EQUILIBRIO = [
  'Conceito: ponto de equilíbrio = custo fixo ÷ (preço − custo variável por unidade).',
  'Direção: para o equilíbrio cair, reduza o custo fixo ou aumente a margem por unidade.',
  'Valores de partida: preço 15, variável 10 e fixo 250 dão equilíbrio de 50 unidades.',
];

export function avaliarEquilibrio(alvo: Alvo, e: Entrada): { ok: boolean; feedback: string } {
  const r = calcular(e);
  const resumo =
    r.equilibrio === null
      ? `Margem de ${r.margem} por unidade: nunca se paga`
      : `Equilíbrio em ${Number(r.equilibrio.toFixed(2))} unidades; lucro de ${r.lucro} em ${VENDAS} vendas`;
  const ok =
    alvo === 'cinquenta'
      ? r.equilibrio !== null && Math.abs(r.equilibrio - 50) < 1e-9
      : alvo === 'lucro'
        ? r.lucro >= 500
        : r.margem <= 0;
  return ok
    ? { ok: true, feedback: `${resumo}. Guardado.` }
    : { ok: false, feedback: `${resumo}: ainda não atende.` };
}
