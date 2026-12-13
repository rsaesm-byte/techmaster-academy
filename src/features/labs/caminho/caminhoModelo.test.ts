import { describe, expect, it } from 'vitest';
import { avaliarCaminho, calcular, clampDias, DURACAO_INICIAL } from './caminhoModelo';

describe('caminho crítico', () => {
  it('cenário inicial: 11 dias, crítico A-C-E-F', () => {
    const { total, linhas } = calcular(DURACAO_INICIAL);
    expect(total).toBe(11);
    expect(linhas.filter((l) => l.critica).map((l) => l.id)).toEqual(['A', 'C', 'E', 'F']);
    expect(linhas.find((l) => l.id === 'B')?.folga).toBe(3);
    expect(linhas.find((l) => l.id === 'D')?.folga).toBe(1);
  });
  it('encurtar tarefa com folga não reduz o prazo; tarefa crítica reduz', () => {
    expect(calcular({ ...DURACAO_INICIAL, B: 1 }).total).toBe(11);
    expect(calcular({ ...DURACAO_INICIAL, E: 1 }).total).toBe(10);
  });
  it('limites de dias', () => {
    expect(clampDias(0)).toBe(1);
    expect(clampDias(20)).toBe(9);
    expect(clampDias(Number.NaN)).toBe(1);
  });
  it('desafio', () => {
    expect(avaliarCaminho('reduzir', { A: 1, B: 1, C: 2, D: 1, E: 2, F: 1 }).ok).toBe(true);
    expect(avaliarCaminho('reduzir', DURACAO_INICIAL).ok).toBe(false);
    expect(avaliarCaminho('novo', { ...DURACAO_INICIAL, B: 6 }).ok).toBe(true);
    expect(avaliarCaminho('novo', DURACAO_INICIAL).ok).toBe(false);
    expect(avaliarCaminho('atraso', { ...DURACAO_INICIAL, C: 7 }).ok).toBe(true);
    expect(avaliarCaminho('atraso', DURACAO_INICIAL).ok).toBe(false);
  });
});
