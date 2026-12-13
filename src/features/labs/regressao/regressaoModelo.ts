/** Regressão linear por gradiente descendente: y = w·x + b sobre pontos fictícios. */
export const PONTOS: readonly (readonly [number, number])[] = [
  [0, 1.2],
  [1, 3.1],
  [2, 4.8],
  [3, 7.2],
  [4, 9.1],
  [5, 10.8],
  [6, 13.2],
  [7, 14.9],
];

export const TAXAS = [0.001, 0.01, 0.05, 0.1] as const;

export interface Estado {
  w: number;
  b: number;
}

export const INICIAL: Estado = { w: 0, b: 0 };

/** Erro quadrático médio da reta nos pontos. */
export function perda({ w, b }: Estado): number {
  const soma = PONTOS.reduce((s, [x, y]) => s + (w * x + b - y) ** 2, 0);
  return soma / PONTOS.length;
}

/** Um passo: w e b andam contra o gradiente da perda. */
export function passo(e: Estado, taxa: number): Estado {
  let gw = 0;
  let gb = 0;
  for (const [x, y] of PONTOS) {
    const erro = e.w * x + e.b - y;
    gw += 2 * erro * x;
    gb += 2 * erro;
  }
  const n = PONTOS.length;
  return { w: e.w - (taxa * gw) / n, b: e.b - (taxa * gb) / n };
}

export function passos(e: Estado, taxa: number, quantos: number): Estado {
  let atual = e;
  for (let i = 0; i < quantos; i++) atual = passo(atual, taxa);
  return atual;
}

/** Melhor reta possível (mínimos quadrados), para comparar com o que o treino alcançou. */
export function retaExata(): Estado {
  const n = PONTOS.length;
  const mx = PONTOS.reduce((s, [x]) => s + x, 0) / n;
  const my = PONTOS.reduce((s, [, y]) => s + y, 0) / n;
  let num = 0;
  let den = 0;
  for (const [x, y] of PONTOS) {
    num += (x - mx) * (y - my);
    den += (x - mx) ** 2;
  }
  const w = num / den;
  return { w, b: my - w * mx };
}

export type Alvo = 'convergiu' | 'divergiu';

export const LIMITE_CONVERGIU = 0.2;
export const LIMITE_DIVERGIU = 1000;

export const META_REGRESSAO =
  'Guarde duas situações: uma em que o treino convergiu (perda de até 0,2) e outra em que a taxa de aprendizagem alta fez o erro explodir (perda acima de 1000). Cada uma só vale uma vez.';

export const DICAS_REGRESSAO = [
  'Conceito: cada passo move a reta contra o gradiente da perda; a taxa define o tamanho do passo.',
  'Direção: taxas pequenas aproximam devagar; taxas grandes passam do ponto e o erro cresce a cada passo.',
  'Valores de partida: taxa 0,05 com cerca de 100 passos converge; taxa 0,1 diverge em poucos passos.',
];

export function avaliarRegressao(alvo: Alvo, e: Estado): { ok: boolean; feedback: string } {
  const p = perda(e);
  const txt = Number.isFinite(p) ? p.toFixed(3) : 'infinita';
  const ok =
    alvo === 'convergiu' ? p <= LIMITE_CONVERGIU : !Number.isFinite(p) || p > LIMITE_DIVERGIU;
  if (ok) return { ok: true, feedback: `Perda ${txt}. Guardado.` };
  return {
    ok: false,
    feedback:
      alvo === 'convergiu'
        ? `Perda ${txt}: ainda acima de ${LIMITE_CONVERGIU}. Dê mais passos ou ajuste a taxa.`
        : `Perda ${txt}: ainda não explodiu. Use uma taxa maior e dê alguns passos.`,
  };
}
