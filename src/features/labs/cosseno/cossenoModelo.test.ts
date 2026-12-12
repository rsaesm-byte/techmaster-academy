import { describe, expect, it } from 'vitest';
import { avaliarAlvo, cosseno, escalar, norma, vetor } from './cossenoModelo';

describe('vetores e cosseno', () => {
  it('conversões e normas', () => {
    const v = vetor(90, 5);
    expect(v[0]).toBeCloseTo(0, 10);
    expect(v[1]).toBeCloseTo(5, 10);
    expect(norma([3, 4])).toBe(5);
    expect(escalar([1, 2], [3, 4])).toBe(11);
  });
  it('cosseno depende só do ângulo', () => {
    expect(cosseno(vetor(30, 2), vetor(30, 9))).toBeCloseTo(1, 10);
    expect(cosseno(vetor(0, 3), vetor(90, 1))).toBeCloseTo(0, 10);
    expect(cosseno(vetor(0, 3), vetor(180, 1))).toBeCloseTo(-1, 10);
    expect(cosseno(vetor(0, 1), vetor(60, 1))).toBeCloseTo(0.5, 10);
    expect(cosseno([0, 0], [1, 1])).toBe(0);
  });
  it('desafio valida os três alvos e exige comprimentos diferentes', () => {
    expect(avaliarAlvo('mesma', 30, 2, 30, 5).ok).toBe(true);
    expect(avaliarAlvo('reta', 30, 2, 120, 5).ok).toBe(true);
    expect(avaliarAlvo('oposta', 30, 2, 210, 5).ok).toBe(true);
    expect(avaliarAlvo('mesma', 30, 3, 30, 3).ok).toBe(false);
    expect(avaliarAlvo('reta', 30, 2, 100, 5).ok).toBe(false);
    expect(avaliarAlvo('oposta', 30, 2, 30, 5).ok).toBe(false);
  });
});
