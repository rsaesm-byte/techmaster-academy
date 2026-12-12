import { describe, expect, it } from 'vitest';
import {
  amostrar,
  avaliarConfiguracao,
  CANDIDATOS,
  distribuicao,
  gerador,
} from './temperaturaModelo';

const pAzul = (t: number, k: number) =>
  distribuicao(CANDIDATOS, t, k).find((d) => d.token === 'azul')?.p ?? 0;

describe('temperatura e top-k', () => {
  it('as probabilidades somam 1', () => {
    for (const [t, k] of [
      [0.1, 6],
      [1, 6],
      [2, 3],
      [0.7, 1],
    ] as const) {
      const soma = distribuicao(CANDIDATOS, t, k).reduce((s, d) => s + d.p, 0);
      expect(soma).toBeCloseTo(1, 10);
    }
  });
  it('temperatura baixa afia e alta achata', () => {
    expect(pAzul(0.3, 6)).toBeGreaterThan(0.9);
    expect(pAzul(1, 6)).toBeCloseTo(0.563, 2);
    expect(pAzul(2, 6)).toBeLessThan(0.4);
    expect(pAzul(0.3, 6)).toBeGreaterThan(pAzul(1, 6));
    expect(pAzul(1, 6)).toBeGreaterThan(pAzul(2, 6));
  });
  it('top-k corta e renormaliza', () => {
    const d = distribuicao(CANDIDATOS, 1, 2);
    expect(d.filter((x) => x.cortado)).toHaveLength(4);
    expect(d.filter((x) => !x.cortado).reduce((s, x) => s + x.p, 0)).toBeCloseTo(1, 10);
    expect(pAzul(1, 1)).toBe(1);
  });
  it('amostras são reproduzíveis e somam n', () => {
    const d = distribuicao(CANDIDATOS, 1, 6);
    const a = amostrar(d, 100, 7);
    const b = amostrar(d, 100, 7);
    expect(a).toEqual(b);
    expect(a.reduce((s, x) => s + x.vezes, 0)).toBe(100);
    expect(a.find((x) => x.token === 'verde')?.vezes ?? 0).toBeLessThan(15);
    const r = gerador(1);
    expect(r()).toBeGreaterThanOrEqual(0);
  });
  it('top-k 1 sempre sorteia a favorita', () => {
    const a = amostrar(distribuicao(CANDIDATOS, 2, 1), 50, 3);
    expect(a.find((x) => x.token === 'azul')?.vezes).toBe(50);
  });
  it('desafio: valida as duas configurações', () => {
    expect(avaliarConfiguracao('previsivel', 0.3, 6).ok).toBe(true);
    expect(avaliarConfiguracao('previsivel', 1, 6).ok).toBe(false);
    expect(avaliarConfiguracao('criativa', 2, 6).ok).toBe(true);
    expect(avaliarConfiguracao('criativa', 2, 2).ok).toBe(false);
    expect(avaliarConfiguracao('criativa', 0.5, 6).ok).toBe(false);
  });
});
