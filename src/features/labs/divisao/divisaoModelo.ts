/** Divisão e resto em C#: inteiros truncam em direção a zero e o resto leva o sinal do dividendo. */
export interface Operacao {
  excecao: boolean;
  quociente: number | null;
  resto: number | null;
  real: string;
}

export function limitarInt(n: number): number {
  return Number.isFinite(n) ? Math.min(99, Math.max(-99, Math.trunc(n))) : 0;
}

export function operar(a: number, b: number): Operacao {
  if (b === 0) {
    return {
      excecao: true,
      quociente: null,
      resto: null,
      real: a > 0 ? '∞ (infinito)' : a < 0 ? '−∞ (infinito negativo)' : 'NaN (indefinido)',
    };
  }
  const q = Math.trunc(a / b);
  const r = a - q * b;
  const real = a / b;
  return {
    excecao: false,
    quociente: q,
    resto: r === 0 ? 0 : r,
    real: Number.isInteger(real) ? String(real) : String(Number(real.toFixed(4))),
  };
}

export type Alvo = 'exata' | 'negativo' | 'excecao';

export const META_DIVISAO =
  'Escolha a e b e guarde três situações: uma divisão exata (resto 0) com quociente de pelo menos 3; uma divisão com quociente −2 e resto −1; e uma divisão por zero. Cada uma só vale uma vez.';

export const DICAS_DIVISAO = [
  'Conceito: com inteiros, a / b descarta a parte decimal (trunca em direção a zero) e a % b é o que sobra, com o sinal de a.',
  'Direção: a = b × quociente + resto. Para quociente −2 e resto −1, a precisa ser negativo.',
  'Valores de partida: 12 e 4 dão 3 e resto 0; −5 e 2 dão −2 e resto −1; qualquer a com b = 0 lança exceção.',
];

export function avaliarDivisao(
  alvo: Alvo,
  a: number,
  b: number,
): { ok: boolean; feedback: string } {
  const o = operar(a, b);
  const resumo = o.excecao
    ? `${a} / ${b}: DivideByZeroException`
    : `${a} / ${b} = ${o.quociente}, ${a} % ${b} = ${o.resto}`;
  const ok =
    alvo === 'exata'
      ? !o.excecao && o.resto === 0 && (o.quociente ?? 0) >= 3
      : alvo === 'negativo'
        ? !o.excecao && o.quociente === -2 && o.resto === -1
        : o.excecao;
  return ok
    ? { ok: true, feedback: `${resumo}. Guardado.` }
    : { ok: false, feedback: `${resumo}: ainda não atende.` };
}
