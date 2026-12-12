/** Lab de vetores: duas setas 2D (ângulo e comprimento), produto escalar e cosseno. */
export type Vec = [number, number];

export function vetor(anguloGraus: number, comprimento: number): Vec {
  const r = (anguloGraus * Math.PI) / 180;
  return [comprimento * Math.cos(r), comprimento * Math.sin(r)];
}

export function escalar(a: Vec, b: Vec): number {
  return a[0] * b[0] + a[1] * b[1];
}

export function norma(a: Vec): number {
  return Math.hypot(a[0], a[1]);
}

export function cosseno(a: Vec, b: Vec): number {
  const n = norma(a) * norma(b);
  return n === 0 ? 0 : escalar(a, b) / n;
}

export type Alvo = 'mesma' | 'reta' | 'oposta';

export const META_COSSENO =
  'Guarde três configurações, sempre com comprimentos diferentes (diferença de pelo menos 1): mesma direção (cosseno ≥ 0,99), ângulo reto (cosseno entre −0,02 e 0,02) e direções opostas (cosseno ≤ −0,99).';

export const DICAS_COSSENO = [
  'Conceito: o cosseno só olha o ângulo entre as setas; o comprimento não entra na conta.',
  'Direção: mesma direção = ângulos iguais; reto = 90° de diferença; oposta = 180° de diferença.',
  'Valores de partida: seta A em 30°; seta B em 30°, 120° e 210°, respectivamente.',
];

export function avaliarAlvo(
  alvo: Alvo,
  angA: number,
  lenA: number,
  angB: number,
  lenB: number,
): { ok: boolean; feedback: string } {
  if (Math.abs(lenA - lenB) < 1)
    return {
      ok: false,
      feedback: 'Deixe as setas com comprimentos diferentes (pelo menos 1 de diferença).',
    };
  const c = cosseno(vetor(angA, lenA), vetor(angB, lenB));
  const txt = c.toFixed(3).replace('.', ',');
  const bom = alvo === 'mesma' ? c >= 0.99 : alvo === 'oposta' ? c <= -0.99 : Math.abs(c) <= 0.02;
  return bom
    ? {
        ok: true,
        feedback: `Cosseno ${txt}: configuração guardada, mesmo com comprimentos diferentes.`,
      }
    : {
        ok: false,
        feedback: `Cosseno ${txt}: ainda não atende ao alvo. Ajuste o ângulo de uma das setas.`,
      };
}
