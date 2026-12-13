import { describe, expect, it } from 'vitest';
import { avaliarLista, parseLista, resumir } from './outliersModelo';

describe('lab de outliers', () => {
  it('lê listas com vírgula, ponto e vírgula e espaço', () => {
    expect(parseLista('10, 12; 11 13.5 x')).toEqual([10, 12, 11, 13.5]);
    expect(parseLista('')).toEqual([]);
  });
  it('resume como o desafio da aula', () => {
    const r = resumir([10, 12, 11, 13, 12, 95]);
    expect(r.q1).toBe(11);
    expect(r.q3).toBe(13);
    expect(r.iqr).toBe(2);
    expect(r.atipicos).toEqual([95]);
    expect(resumir([1, 2, 3, 4, 5]).atipicos).toEqual([]);
    expect(resumir([]).n).toBe(0);
  });
  it('desafio', () => {
    expect(avaliarLista('sem', [10, 12, 11, 13, 12, 14]).ok).toBe(true);
    expect(avaliarLista('sem', [1, 2, 3]).ok).toBe(false);
    expect(avaliarLista('um', [10, 12, 11, 13, 12, 95]).ok).toBe(true);
    expect(avaliarLista('um', [1, 2, 3, 4, 5]).ok).toBe(false);
    expect(avaliarLista('engana', [10, 12, 11, 13, 12, 95]).ok).toBe(true);
    expect(avaliarLista('engana', [10, 12, 11, 13, 12]).ok).toBe(false);
    expect(avaliarLista('engana', [0, 0, 0, 0, 0]).ok).toBe(false);
  });
});
