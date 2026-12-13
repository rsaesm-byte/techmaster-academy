import { describe, expect, it } from 'vitest';
import type { ProgressoAula } from '@/domain/progresso';
import { resumir } from './resumo';

const p = (aulaId: string, status: ProgressoAula['status']): [string, ProgressoAula] => [
  aulaId,
  {
    aulaId,
    aulaVersao: 1,
    etapaAtual: 0,
    status,
    iniciadaEm: '2026-12-13T00:00:00.000Z',
    atualizadaEm: '2026-12-13T00:00:00.000Z',
  },
];

describe('resumir', () => {
  it('concluído inclui o dominado; em andamento não conta', () => {
    const mapa = new Map([p('a', 'dominada'), p('b', 'concluida'), p('c', 'em-andamento')]);
    expect(resumir(['a', 'b', 'c', 'd'], mapa)).toEqual({
      total: 4,
      concluidas: 2,
      dominadas: 1,
      pctConcluido: 50,
      pctDominado: 25,
    });
  });

  it('sem aulas ou sem progresso devolve zero, sem dividir por zero', () => {
    expect(resumir([], new Map()).pctConcluido).toBe(0);
    expect(resumir(['x'], new Map()).pctDominado).toBe(0);
  });

  it('arredonda o percentual', () => {
    const mapa = new Map([p('a', 'concluida')]);
    expect(resumir(['a', 'b', 'c'], mapa).pctConcluido).toBe(33);
  });
});
