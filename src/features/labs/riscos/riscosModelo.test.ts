import { describe, expect, it } from 'vitest';
import { avaliarRisco, nivelRisco, TRATAMENTO } from './riscosModelo';

describe('matriz de riscos', () => {
  it('limites 4, 9 e 16', () => {
    expect(nivelRisco(1, 1)).toBe('baixo');
    expect(nivelRisco(2, 2)).toBe('baixo');
    expect(nivelRisco(2, 3)).toBe('medio');
    expect(nivelRisco(3, 3)).toBe('medio');
    expect(nivelRisco(2, 5)).toBe('alto');
    expect(nivelRisco(4, 4)).toBe('alto');
    expect(nivelRisco(4, 5)).toBe('critico');
    expect(nivelRisco(5, 5)).toBe('critico');
  });
  it('simétrica e todo nível tem tratamento', () => {
    for (let p = 1; p <= 5; p++)
      for (let i = 1; i <= 5; i++) {
        expect(nivelRisco(p, i)).toBe(nivelRisco(i, p));
        expect(TRATAMENTO[nivelRisco(p, i)].length).toBeGreaterThan(5);
      }
  });
  it('desafio', () => {
    expect(avaliarRisco('baixo', 1, 2).ok).toBe(true);
    expect(avaliarRisco('alto', 3, 4).ok).toBe(true);
    expect(avaliarRisco('critico', 5, 4).ok).toBe(true);
    expect(avaliarRisco('alto', 5, 5).ok).toBe(false);
    expect(avaliarRisco('baixo', 3, 3).feedback).toContain('médio');
  });
});
