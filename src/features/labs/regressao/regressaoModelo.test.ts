import { describe, expect, it } from 'vitest';
import {
  avaliarRegressao,
  INICIAL,
  passo,
  passos,
  perda,
  PONTOS,
  retaExata,
} from './regressaoModelo';

describe('regressão por gradiente descendente', () => {
  it('a perda inicial é grande e a reta exata é a melhor possível', () => {
    expect(perda(INICIAL)).toBeGreaterThan(80);
    const e = retaExata();
    expect(e.w).toBeCloseTo(1.98, 2);
    expect(e.b).toBeCloseTo(1.11, 2);
    expect(perda(e)).toBeLessThan(0.03);
    expect(PONTOS).toHaveLength(8);
  });
  it('um passo reduz a perda quando a taxa é pequena', () => {
    expect(perda(passo(INICIAL, 0.01))).toBeLessThan(perda(INICIAL));
  });
  it('taxa moderada converge e se aproxima da reta exata', () => {
    const e = passos(INICIAL, 0.05, 300);
    expect(perda(e)).toBeLessThan(0.03);
    expect(e.w).toBeCloseTo(retaExata().w, 1);
  });
  it('taxa alta diverge', () => {
    expect(perda(passos(INICIAL, 0.1, 10))).toBeGreaterThan(1000);
  });
  it('desafio', () => {
    expect(avaliarRegressao('convergiu', passos(INICIAL, 0.05, 100)).ok).toBe(true);
    expect(avaliarRegressao('convergiu', INICIAL).ok).toBe(false);
    expect(avaliarRegressao('divergiu', passos(INICIAL, 0.1, 10)).ok).toBe(true);
    expect(avaliarRegressao('divergiu', passos(INICIAL, 0.01, 10)).ok).toBe(false);
    expect(avaliarRegressao('divergiu', passos(INICIAL, 0.1, 2000)).ok).toBe(true);
  });
});
