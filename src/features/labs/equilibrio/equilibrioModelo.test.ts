import { describe, expect, it } from 'vitest';
import { avaliarEquilibrio, calcular, INICIAL, limitar } from './equilibrioModelo';

describe('ponto de equilíbrio', () => {
  it('cálculo inicial', () => {
    const r = calcular(INICIAL);
    expect(r.margem).toBe(5);
    expect(r.equilibrio).toBe(180);
    expect(r.lucro).toBe(-400);
  });
  it('sem margem não há equilíbrio', () => {
    expect(calcular({ preco: 10, variavel: 10, fixo: 100 }).equilibrio).toBeNull();
    expect(calcular({ preco: 8, variavel: 10, fixo: 0 }).lucro).toBe(-200);
  });
  it('limites', () => {
    expect(limitar(-5)).toBe(0);
    expect(limitar(100000)).toBe(9999);
    expect(limitar(Number.NaN)).toBe(0);
  });
  it('desafio', () => {
    expect(avaliarEquilibrio('cinquenta', { preco: 15, variavel: 10, fixo: 250 }).ok).toBe(true);
    expect(avaliarEquilibrio('cinquenta', INICIAL).ok).toBe(false);
    expect(avaliarEquilibrio('lucro', { preco: 20, variavel: 10, fixo: 400 }).ok).toBe(true);
    expect(avaliarEquilibrio('lucro', INICIAL).ok).toBe(false);
    expect(avaliarEquilibrio('inviavel', { preco: 9, variavel: 10, fixo: 100 }).ok).toBe(true);
    expect(avaliarEquilibrio('inviavel', INICIAL).ok).toBe(false);
  });
});
