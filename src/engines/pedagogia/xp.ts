/**
 * XP E NÍVEL — derivados do progresso que já existe (nada novo é gravado, então entra no
 * backup e na sincronização sem mudar o schema). Regras simples e visíveis na tela:
 *   questão acertada sem ver a resposta (1ª vez) ........ 10
 *   desafio de laboratório concluído .................... 100
 *   aula concluída ...................................... 40  (dominada: 80)
 *   revisão espaçada feita .............................. 5
 * Nível n começa em 50·(n−1)² XP.
 */
import type { CartaoRevisao, ProgressoAula, Tentativa } from '@/domain/progresso';

export interface ResumoXp {
  xp: number;
  nivel: number;
  /** XP onde o nível atual começou e onde o próximo começa. */
  inicioNivel: number;
  proximoNivel: number;
  partes: { rotulo: string; quantidade: number; xp: number }[];
}

export const XP = { questao: 10, lab: 100, concluida: 40, dominada: 80, revisao: 5 } as const;

export function limiteNivel(nivel: number): number {
  return 50 * (nivel - 1) ** 2;
}

export function calcularXp(
  progressos: Iterable<ProgressoAula>,
  tentativas: readonly Tentativa[],
  cartoes: readonly CartaoRevisao[],
  desafiosLab = 0,
): ResumoXp {
  const acertadas = new Set<string>();
  for (const t of tentativas) {
    if (!t.correta || t.respostaRevelada) continue;
    if (t.aulaId.startsWith('lab:')) continue; // desafios de lab entram por `desafiosLab`
    acertadas.add(`${t.aulaId}#${t.questaoId}`);
  }
  const lista = [...progressos];
  const concluidas = lista.filter((p) => p.status === 'concluida').length;
  const dominadas = lista.filter((p) => p.status === 'dominada').length;
  const revisoes = cartoes.reduce((n, c) => n + c.historico.length, 0);
  const partes = [
    { rotulo: 'Questões acertadas', quantidade: acertadas.size, xp: acertadas.size * XP.questao },
    { rotulo: 'Desafios de laboratório', quantidade: desafiosLab, xp: desafiosLab * XP.lab },
    { rotulo: 'Aulas concluídas', quantidade: concluidas, xp: concluidas * XP.concluida },
    { rotulo: 'Aulas dominadas', quantidade: dominadas, xp: dominadas * XP.dominada },
    { rotulo: 'Revisões feitas', quantidade: revisoes, xp: revisoes * XP.revisao },
  ];
  const xp = partes.reduce((n, p) => n + p.xp, 0);
  let nivel = 1;
  while (xp >= limiteNivel(nivel + 1)) nivel++;
  return {
    xp,
    nivel,
    inicioNivel: limiteNivel(nivel),
    proximoNivel: limiteNivel(nivel + 1),
    partes,
  };
}
