/** Matriz de riscos 5×5: nível = probabilidade × impacto. */
export type Nivel = 'baixo' | 'medio' | 'alto' | 'critico';

export function nivelRisco(prob: number, impacto: number): Nivel {
  const n = prob * impacto;
  if (n <= 4) return 'baixo';
  if (n <= 9) return 'medio';
  if (n <= 16) return 'alto';
  return 'critico';
}

export const ROTULO: Record<Nivel, string> = {
  baixo: 'Baixo',
  medio: 'Médio',
  alto: 'Alto',
  critico: 'Crítico',
};

export const TRATAMENTO: Record<Nivel, string> = {
  baixo: 'Aceitar e monitorar.',
  medio: 'Mitigar com controles simples e revisar.',
  alto: 'Mitigar com prioridade (ou transferir/evitar) e dar um responsável.',
  critico: 'Agir já: mitigar, evitar ou transferir, com aprovação da direção.',
};

export type Alvo = 'baixo' | 'alto' | 'critico';

export const META_RISCOS =
  'Guarde três configurações da matriz: uma de risco baixo, uma de risco alto e uma de risco crítico. Cada nível só vale uma vez.';

export const DICAS_RISCOS = [
  'Conceito: nível = probabilidade × impacto. Os limites são 4, 9 e 16.',
  'Direção: crítico passa de 16; alto vai de 10 a 16; baixo vai até 4.',
  'Valores de partida: baixo 1×2, alto 3×4 e crítico 5×4.',
];

export function avaliarRisco(
  alvo: Alvo,
  prob: number,
  impacto: number,
): { ok: boolean; feedback: string } {
  const nivel = nivelRisco(prob, impacto);
  const n = prob * impacto;
  return nivel === alvo
    ? {
        ok: true,
        feedback: `${prob} × ${impacto} = ${n}: nível ${ROTULO[nivel].toLowerCase()}. Guardado.`,
      }
    : {
        ok: false,
        feedback: `${prob} × ${impacto} = ${n} é nível ${ROTULO[nivel].toLowerCase()}, não ${ROTULO[alvo].toLowerCase()}. Ajuste probabilidade ou impacto.`,
      };
}
