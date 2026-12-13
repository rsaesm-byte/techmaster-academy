import { describe, expect, it } from 'vitest';
import { avaliarDivisao, limitarInt, operar } from './divisaoModelo';

describe('divisão e resto como em C#', () => {
  it('positivos', () => {
    expect(operar(17, 5)).toMatchObject({ quociente: 3, resto: 2, real: '3.4' });
    expect(operar(12, 4)).toMatchObject({ quociente: 3, resto: 0, real: '3' });
  });
  it('negativos truncam em direção a zero e o resto leva o sinal do dividendo', () => {
    expect(operar(-5, 2)).toMatchObject({ quociente: -2, resto: -1 });
    expect(operar(5, -2)).toMatchObject({ quociente: -2, resto: 1 });
    expect(operar(-6, 3)).toMatchObject({ quociente: -2, resto: 0 });
    expect(Object.is(operar(-6, 3).resto, -0)).toBe(false);
  });
  it('divisão por zero', () => {
    expect(operar(7, 0)).toMatchObject({ excecao: true, quociente: null });
    expect(operar(7, 0).real).toContain('∞');
    expect(operar(0, 0).real).toContain('NaN');
  });
  it('limites', () => {
    expect(limitarInt(150)).toBe(99);
    expect(limitarInt(-150)).toBe(-99);
    expect(limitarInt(3.9)).toBe(3);
    expect(limitarInt(Number.NaN)).toBe(0);
  });
  it('desafio', () => {
    expect(avaliarDivisao('exata', 12, 4).ok).toBe(true);
    expect(avaliarDivisao('exata', 8, 4).ok).toBe(false);
    expect(avaliarDivisao('exata', 17, 5).ok).toBe(false);
    expect(avaliarDivisao('negativo', -5, 2).ok).toBe(true);
    expect(avaliarDivisao('negativo', 5, 2).ok).toBe(false);
    expect(avaliarDivisao('excecao', 1, 0).ok).toBe(true);
    expect(avaliarDivisao('excecao', 1, 1).ok).toBe(false);
  });
});
