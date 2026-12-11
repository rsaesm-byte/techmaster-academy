import { describe, expect, it } from 'vitest';
import type { CartaoRevisao, ProgressoAula, Tentativa } from '@/domain/progresso';
import { calcularXp, limiteNivel } from './xp';

const t = (aulaId: string, questaoId: string, correta = true, revelada = false): Tentativa => ({
  id: `${aulaId}${questaoId}${Math.random()}`,
  aulaId,
  questaoId,
  correta,
  resposta: null,
  pistasUsadas: 0,
  respostaRevelada: revelada,
  tempoMs: 0,
  em: '2026-12-11T10:00:00.000Z',
});
const p = (status: ProgressoAula['status']): ProgressoAula => ({
  aulaId: `a${Math.random()}`,
  aulaVersao: 1,
  etapaAtual: 0,
  status,
  iniciadaEm: '2026-12-11T10:00:00.000Z',
  atualizadaEm: '2026-12-11T10:00:00.000Z',
});

describe('calcularXp', () => {
  it('sem progresso: 0 XP, nível 1', () => {
    const r = calcularXp([], [], []);
    expect(r).toMatchObject({ xp: 0, nivel: 1, inicioNivel: 0, proximoNivel: 50 });
  });
  it('conta cada questão uma vez e ignora erradas e reveladas', () => {
    const r = calcularXp(
      [],
      [t('a', 'q1'), t('a', 'q1'), t('a', 'q2', false), t('a', 'q3', true, true)],
      [],
    );
    expect(r.xp).toBe(10);
  });
  it('desafio de lab vale 100, aulas e revisões somam', () => {
    const cartao = { historico: [{}, {}] } as unknown as CartaoRevisao;
    const r = calcularXp(
      [p('concluida'), p('dominada'), p('em-andamento')],
      [t('lab:git', 'desafio')],
      [cartao],
      1,
    );
    expect(r.xp).toBe(100 + 40 + 80 + 10);
    expect(r.nivel).toBe(3);
  });
  it('limites de nível', () => {
    expect([1, 2, 3, 4].map(limiteNivel)).toEqual([0, 50, 200, 450]);
    expect(
      calcularXp(
        [],
        Array.from({ length: 5 }, (_, i) => t('a', `q${i}`)),
        [],
      ).nivel,
    ).toBe(2);
  });
});
