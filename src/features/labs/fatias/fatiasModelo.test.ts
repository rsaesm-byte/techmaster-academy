import { describe, expect, it } from 'vitest';
import { avaliarFatia, fatiar, lerInteiro, LISTA } from './fatiasModelo';

const v = (a: number | null, b: number | null, c: number | null) =>
  fatiar(LISTA, a, b, c).valores.join('');

describe('fatiamento como no Python', () => {
  it('casos básicos', () => {
    expect(v(null, null, null)).toBe('ABCDEF');
    expect(v(1, 4, null)).toBe('BCD');
    expect(v(null, null, 2)).toBe('ACE');
    expect(v(1, null, 2)).toBe('BDF');
  });
  it('negativos e passo negativo', () => {
    expect(v(-3, null, null)).toBe('DEF');
    expect(v(null, -1, null)).toBe('ABCDE');
    expect(v(null, null, -1)).toBe('FEDCBA');
    expect(v(4, 1, -1)).toBe('EDC');
    expect(v(null, null, -2)).toBe('FDB');
    expect(v(-2, null, -1)).toBe('EDCBA');
  });
  it('limites fora da lista e vazio', () => {
    expect(v(2, 100, null)).toBe('CDEF');
    expect(v(-100, 2, null)).toBe('AB');
    expect(v(4, 1, null)).toBe('');
    expect(v(100, null, -1)).toBe('FEDCBA');
  });
  it('passo zero é erro e leitura de números', () => {
    expect(fatiar(LISTA, null, null, 0).erro).toContain('0');
    expect(lerInteiro('')).toBeNull();
    expect(lerInteiro(' -2 ')).toBe(-2);
    expect(lerInteiro('x')).toBe('invalido');
  });
  it('desafio', () => {
    expect(avaliarFatia('inverter', fatiar(LISTA, null, null, -1)).ok).toBe(true);
    expect(avaliarFatia('pares', fatiar(LISTA, null, null, 2)).ok).toBe(true);
    expect(avaliarFatia('ultimos', fatiar(LISTA, -3, null, null)).ok).toBe(true);
    expect(avaliarFatia('ultimos', fatiar(LISTA, -2, null, null)).ok).toBe(false);
  });
});
