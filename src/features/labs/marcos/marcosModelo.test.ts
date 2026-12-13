import { describe, expect, it } from 'vitest';
import { avaliarMarcos, MARCOS, progresso } from './marcosModelo';

const S = (...ids: string[]) => new Set(ids);

describe('progresso ponderado', () => {
  it('pesos somam 20 e o percentual é ponderado', () => {
    expect(MARCOS.reduce((s, m) => s + m.peso, 0)).toBe(20);
    expect(progresso(S()).percentual).toBe(0);
    expect(progresso(S('tela')).percentual).toBe(40);
    expect(progresso(S('tela')).simples).toBe(17);
    expect(progresso(S(...MARCOS.map((m) => m.id))).percentual).toBe(100);
  });
  it('desafio', () => {
    expect(avaliarMarcos('metade', S('tela', 'estrutura')).ok).toBe(true);
    expect(avaliarMarcos('metade', S('tela')).ok).toBe(false);
    expect(avaliarMarcos('poucos', S('tela', 'cadastro')).ok).toBe(true);
    expect(avaliarMarcos('poucos', S('tela')).ok).toBe(false);
    expect(avaliarMarcos('poucos', S('tela', 'cadastro', 'testes')).ok).toBe(false);
    expect(avaliarMarcos('tudo', S(...MARCOS.map((m) => m.id))).ok).toBe(true);
    expect(avaliarMarcos('tudo', S('tela')).ok).toBe(false);
  });
});
