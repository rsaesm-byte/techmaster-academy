/** Resumo estatístico com quartis pelo método das metades (a mediana central fica fora delas). */
export interface Resumo {
  n: number;
  media: number;
  mediana: number;
  q1: number;
  q3: number;
  iqr: number;
  inferior: number;
  superior: number;
  atipicos: number[];
}

export function parseLista(texto: string): number[] {
  return texto
    .split(/[\s,;]+/)
    .filter((t) => t !== '')
    .map((t) => Number(t))
    .filter((v) => Number.isFinite(v))
    .slice(0, 40);
}

function medianaOrdenada(v: readonly number[]): number {
  if (v.length === 0) return 0;
  const m = Math.floor(v.length / 2);
  return v.length % 2 ? (v[m] ?? 0) : ((v[m - 1] ?? 0) + (v[m] ?? 0)) / 2;
}

export function resumir(valores: readonly number[]): Resumo {
  const v = [...valores].sort((a, b) => a - b);
  const n = v.length;
  const meio = Math.floor(n / 2);
  const q1 = medianaOrdenada(v.slice(0, meio));
  const q3 = medianaOrdenada(v.slice(n % 2 ? meio + 1 : meio));
  const iqr = q3 - q1;
  const inferior = q1 - 1.5 * iqr;
  const superior = q3 + 1.5 * iqr;
  return {
    n,
    media: n === 0 ? 0 : v.reduce((s, x) => s + x, 0) / n,
    mediana: medianaOrdenada(v),
    q1,
    q3,
    iqr,
    inferior,
    superior,
    atipicos: valores.filter((x) => x < inferior || x > superior),
  };
}

export type Alvo = 'sem' | 'um' | 'engana';

export const META_OUTLIERS =
  'Guarde três listas: uma com 6 ou mais valores e nenhum atípico, uma com exatamente 1 atípico e uma em que a média difere da mediana em mais de 20% (com 5 ou mais valores). Cada tipo só vale uma vez.';

export const DICAS_OUTLIERS = [
  'Conceito: atípico é o que fica fora de Q1 − 1,5·IQR e Q3 + 1,5·IQR.',
  'Direção: um valor muito maior que os outros vira atípico e puxa a média, mas quase não mexe na mediana.',
  'Valores de partida: 10, 12, 11, 13, 12, 14 (sem atípicos) e 10, 12, 11, 13, 12, 95 (um atípico).',
];

export function avaliarLista(
  alvo: Alvo,
  valores: readonly number[],
): { ok: boolean; feedback: string } {
  const r = resumir(valores);
  if (alvo === 'sem') {
    if (r.n < 6) return { ok: false, feedback: `A lista tem ${r.n} valores; use pelo menos 6.` };
    return r.atipicos.length === 0
      ? { ok: true, feedback: 'Nenhum atípico nos limites calculados. Guardado.' }
      : { ok: false, feedback: `Há ${r.atipicos.length} atípico(s): ${r.atipicos.join(', ')}.` };
  }
  if (alvo === 'um') {
    return r.atipicos.length === 1
      ? { ok: true, feedback: `O valor ${r.atipicos[0]} está fora dos limites. Guardado.` }
      : { ok: false, feedback: `Há ${r.atipicos.length} atípicos; precisa de exatamente 1.` };
  }
  if (r.n < 5) return { ok: false, feedback: `A lista tem ${r.n} valores; use pelo menos 5.` };
  const base = Math.abs(r.mediana);
  const dif = Math.abs(r.media - r.mediana);
  return base > 0 && dif / base > 0.2
    ? {
        ok: true,
        feedback: `Média ${r.media.toFixed(1)} contra mediana ${r.mediana}: a média engana. Guardado.`,
      }
    : {
        ok: false,
        feedback: 'A média e a mediana ainda estão próximas; acrescente um valor extremo.',
      };
}
