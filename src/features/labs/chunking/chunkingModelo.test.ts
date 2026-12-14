import { describe, expect, it } from 'vitest';
import { avaliarChunking, dividir, fatoInteiro, TEXTO } from './chunkingModelo';

describe('chunking', () => {
  it('divide com sobreposição e cobre o texto todo', () => {
    const c = dividir(TEXTO, 10, 2);
    expect(c[0]?.split(' ')).toHaveLength(10);
    expect(c.join(' ')).toContain('duas horas.');
  });
  it('corta o fato em pedaços pequenos e preserva com sobreposição', () => {
    expect(fatoInteiro(dividir(TEXTO, 6, 0))).toBe(false);
    expect(fatoInteiro(dividir(TEXTO, 14, 0))).toBe(false);
    expect(fatoInteiro(dividir(TEXTO, 14, 2))).toBe(true);
    expect(fatoInteiro(dividir(TEXTO, 30, 0))).toBe(true);
  });
  it('avalia as duas situações', () => {
    expect(avaliarChunking('inteiro', 14, 2).ok).toBe(true);
    expect(avaliarChunking('inteiro', 6, 0).ok).toBe(false);
    expect(avaliarChunking('cortado', 6, 0).ok).toBe(true);
    expect(avaliarChunking('cortado', 30, 0).ok).toBe(false);
  });
});
